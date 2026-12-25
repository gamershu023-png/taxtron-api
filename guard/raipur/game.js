/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var dp=0,Vu=1,pp=2;var wr=1,mp=2,uo=3,Vs=0,Sn=1,rn=2,Er=0,Ws=1,Di=2,Wu=3,Xu=4,gp=5;var Tr=100,xp=101,vp=102,_p=103,yp=104,Mp=200,bp=201,Sp=202,wp=203,qu=204,Yu=205,Ep=206,Tp=207,Ap=208,Rp=209,Cp=210,Ip=211,Pp=212,Lp=213,Dp=214,Cl=0,Il=1,Pl=2,jr=3,Ll=4,Dl=5,Nl=6,Ul=7,hc=0,Np=1,Up=2,es=0,$u=1,Zu=2,Ju=3,xa=4,Ku=5,ju=6,Qu=7;var tf=300,xs=301,Xs=302,va=303,_a=304,pr=1e3,Yi=1001,zl=1002,Qe=1003,uc=1004;var ef=1005;var bn=1006,zp=1007;var vs=1008;var Xn=1009,nf=1010,sf=1011,fo=1012,fc=1013,ti=1014,ei=1015,ni=1016,dc=1017,pc=1018,Ar=1020,rf=35902,of=35899,af=1021,lf=1022,Ni=1023,Zi=1026,ns=1027,mc=1028,gc=1029,qs=1030,xc=1031;var vc=1033,ya=33776,Ma=33777,ba=33778,Sa=33779,_c=35840,yc=35841,Mc=35842,bc=35843,Sc=36196,wc=37492,Ec=37496,Tc=37488,Ac=37489,wa=37490,Rc=37491,Cc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,zc=37815,Fc=37816,Oc=37817,Bc=37818,kc=37819,Hc=37820,Gc=37821,Vc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Ea=36285,$c=36286;var Go=2300,Fl=2301,Al=2302,Iu=2303,Pu=2400,Lu=2401,Du=2402;var Fp=3200,cf=3201;var Ta=0,Op=1,_s="",vn="srgb",zs="srgb-linear",Vo="linear",Ie="srgb";var Rl=7680;var Bp=519,kp=512,Hp=513,Gp=514,hf=515,Vp=516,Wp=517,uf=518,ff=519,Xp=35044;var df="300 es",di=2e3,Qr=2001;function cg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hg.Float16Array=Float16Array);function ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){let i=Wo("canvas");return i.style.display="block",i}var Ad={},to=null;function pf(...i){let t="THREE."+i.shift();to?to("log",t,...i):console.log(t,...i)}function Yp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Yp(i);let t="THREE."+i.shift();if(to)to("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Yp(i);let t="THREE."+i.shift();if(to)to("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $i(...i){let t=i.join(" ");t in Ad||(Ad[t]=!0,Kt(...i))}function $p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zp={[Cl]:Cl,[Pl]:Nl,[Ll]:Ll,[jr]:Dl,[Il]:Il,[Nl]:Pl,[Ul]:Ul,[Dl]:jr},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,Xo=180/Math.PI;function po(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function fg(i,t){return(i%t+t)%t}function iu(i,t,e){return(1-e)*i+e*t}function Zc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ki=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(u!==m||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*m;g<0&&(d=-d,f=-f,p=-p,m=-m,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);x=Math.sin(x*_)/w,a=Math.sin(a*_)/w,l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+m*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+m*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new H,Rd=new Ki,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=s[0],g=s[3],x=s[6],_=s[1],w=s[4],y=s[7],S=s[2],M=s[5],v=s[8];return r[0]=o*m+a*_+l*S,r[3]=o*g+a*w+l*M,r[6]=o*x+a*y+l*v,r[1]=c*m+h*_+u*S,r[4]=c*g+h*w+u*M,r[7]=c*x+h*y+u*v,r[2]=d*m+f*_+p*S,r[5]=d*g+f*w+p*M,r[8]=d*x+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(s*c-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=d*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=f*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new le,Cd=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var ye=mg();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,Ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=Wo("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gg=0,eo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var xg=0,au=new H,Fn=class i extends Ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=bn,o=vs,a=Ni,l=Xn,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=po(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=tf;Fn.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,S=(x+1)/2,M=(h+d)/4,v=(u+m)/4,b=(p+g)/4;return w>y&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=v/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-m)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new eo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mr=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,m,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),o=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d-m*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+m,e[1]=l*u,e[5]=m*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+m,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vg,t,_g)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ls.crossVectors(n,Jn),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ls.crossVectors(n,Jn)),Ls.normalize(),Za.crossVectors(Jn,Ls),s[0]=Ls.x,s[4]=Za.x,s[8]=Jn.x,s[1]=Ls.y,s[5]=Za.y,s[9]=Jn.y,s[2]=Ls.z,s[6]=Za.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],_=n[3],w=n[7],y=n[11],S=n[15],M=s[0],v=s[4],b=s[8],A=s[12],E=s[1],I=s[5],N=s[9],D=s[13],z=s[2],W=s[6],X=s[10],B=s[14],F=s[3],O=s[7],G=s[11],K=s[15];return r[0]=o*M+a*E+l*z+c*F,r[4]=o*v+a*I+l*W+c*O,r[8]=o*b+a*N+l*X+c*G,r[12]=o*A+a*D+l*B+c*K,r[1]=h*M+u*E+d*z+f*F,r[5]=h*v+u*I+d*W+f*O,r[9]=h*b+u*N+d*X+f*G,r[13]=h*A+u*D+d*B+f*K,r[2]=p*M+m*E+g*z+x*F,r[6]=p*v+m*I+g*W+x*O,r[10]=p*b+m*N+g*X+x*G,r[14]=p*A+m*D+g*B+x*K,r[3]=_*M+w*E+y*z+S*F,r[7]=_*v+w*I+y*W+S*O,r[11]=_*b+w*N+y*X+S*G,r[15]=_*A+w*D+y*B+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],g=t[11],x=t[15],_=l*f-c*d,w=a*f-c*u,y=a*d-l*u,S=o*f-c*h,M=o*d-l*h,v=o*u-a*h;return e*(m*_-g*w+x*y)-n*(p*_-g*S+x*M)+s*(p*w-m*S+x*v)-r*(p*y-m*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=e*a-n*o,w=e*l-s*o,y=e*c-r*o,S=n*l-s*a,M=n*c-r*a,v=s*c-r*l,b=h*m-u*p,A=h*g-d*p,E=h*x-f*p,I=u*g-d*m,N=u*x-f*m,D=d*x-f*g,z=_*D-w*N+y*I+S*E-M*A+v*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(a*D-l*N+c*I)*W,t[1]=(s*N-n*D-r*I)*W,t[2]=(m*v-g*M+x*S)*W,t[3]=(d*M-u*v-f*S)*W,t[4]=(l*E-o*D-c*A)*W,t[5]=(e*D-s*E+r*A)*W,t[6]=(g*y-p*v-x*w)*W,t[7]=(h*v-d*y+f*w)*W,t[8]=(o*N-a*E+c*b)*W,t[9]=(n*E-e*N-r*b)*W,t[10]=(p*M-m*y+x*_)*W,t[11]=(u*y-h*M-f*_)*W,t[12]=(a*A-o*I-l*b)*W,t[13]=(e*I-n*A+s*b)*W,t[14]=(m*w-p*S-g*_)*W,t[15]=(h*S-u*w+d*_)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,m=o*h,g=o*u,x=a*u,_=l*c,w=l*h,y=l*u,S=n.x,M=n.y,v=n.z;return s[0]=(1-(m+x))*S,s[1]=(f+y)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+x))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+w)*v,s[9]=(g-_)*v,s[10]=(1-(d+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===di)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===di)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Qr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new H,Ei=new Se,vg=new H(0,0,0),_g=new H(1,1,1),Ls=new H,Za=new H,Jn=new H,Pd=new Se,Ld=new Ki,ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yg=0,Dd=new H,Br=new Ki,hs=new Se,Ja=new H,Lo=new H,Mg=new H,bg=new Ki,Nd=new H(1,0,0),Ud=new H(0,1,0),zd=new H(0,0,1),Fd={type:"added"},Sg={type:"removed"},kr={type:"childadded",child:null},lu={type:"childremoved",child:null},cu=!0,hu=!0,Oe=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ji,n=new Ki,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new le}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=cu,this.matrixWorldAutoUpdate=hu,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Lo,Ja,this.up):hs.lookAt(Ja,Lo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(hs),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),kr.child=t,this.dispatchEvent(kr),kr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sg),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,Mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,bg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu=t}};Oe.DEFAULT_UP=new H(0,1,0);var Mn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},cr={h:0,s:0,l:0};function uu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=fg(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uu(o,r,t+1/3),this.g=uu(o,r,t),this.b=uu(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ye.workingToColorSpace(Cn.copy(this),t),Math.round(ve(Cn.r*255,0,255))*65536+Math.round(ve(Cn.g*255,0,255))*256+Math.round(ve(Cn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=vn){ye.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(cr),Ti.s===0&&(Ti.h=cr.h),cr.s===0&&(cr.h=Ti.h);let n=iu(Ti.h,cr.h,e),s=iu(Ti.s,cr.s,e),r=iu(Ti.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ut;Ut.NAMES=Jp;var Yo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new H,us=new H,fu=new H,fs=new H,Hr=new H,Gr=new H,Od=new H,du=new H,pu=new H,mu=new H,gu=new We,xu=new We,vu=new We,$o=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),us.subVectors(n,e),fu.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(us),l=Ai.dot(fu),c=us.dot(us),h=us.dot(fu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return gu.setScalar(0),xu.setScalar(0),vu.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,n),vu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gu,r.x),o.addScaledVector(xu,r.y),o.addScaledVector(vu,r.z),o}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),us.subVectors(t,e),Ai.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ai.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,n),Gr.subVectors(r,n),du.subVectors(t,n);let l=Hr.dot(du),c=Gr.dot(du);if(l<=0&&c<=0)return e.copy(n);pu.subVectors(t,s);let h=Hr.dot(pu),u=Gr.dot(pu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Hr,o);mu.subVectors(t,r);let f=Hr.dot(mu),p=Gr.dot(mu);if(p>=0&&f<=p)return e.copy(r);let m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Gr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Od.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Od,a);let x=1/(g+m+d);return o=m*x,a=d*x,e.copy(n).addScaledVector(Hr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Do),ja.subVectors(this.max,Do),Vr.subVectors(t.a,Do),Wr.subVectors(t.b,Do),Xr.subVectors(t.c,Do),!_u(Eg,Vr,Wr,Xr,ja)))return!1;Ds.subVectors(Wr,Vr),Ns.subVectors(Xr,Wr),hr.subVectors(Vr,Xr);let e=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-hr.z,hr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,hr.z,0,-hr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-hr.y,hr.x,0];return _u(e,Vr,Wr,Xr,ja)?(Qa.crossVectors(Ds,Ns),e=[Qa.x,Qa.y,Qa.z],_u(e,Vr,Wr,Xr,ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new H,new H,new H,new H,new H,new H,new H,new H],Ri=new H,Ka=new Qi,Vr=new H,Wr=new H,Xr=new H,Ds=new H,Ns=new H,hr=new H,Do=new H,ja=new H,Qa=new H,ur=new H,Eg=[1,0,0,0,1,0,0,0,1];function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new H,tl=new gt,Tg=0,He=class extends Ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xp,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?mf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pg(t,this.array)}};var Zo=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ag=new Qi,No=new H,yu=new H,ts=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ag.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(yu)),this.expandByPoint(No.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rg=0,fi=new Se,Mu=new Oe,qr=new H,Kn=new Qi,Uo=new Qi,Xi=new H,el=new H,nl=new H,Ee=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cg(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,Kn.min),nl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(nl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(el.addVectors(Kn.min,Uo.min),nl.addVectors(Kn.max,Uo.max),Kn.expandByPoint(el),Kn.expandByPoint(nl)):(Kn.expandByPoint(Uo.min),Kn.expandByPoint(Uo.max))}Kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xi.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(t,c),Xi.add(qr)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new H,l[A]=new H;let h=new H,u=new H,d=new H,f=new gt,p=new gt,m=new gt,g=new H,x=new H;function _(A,E,I){c[A]=c[E]=c[I]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),m.sub(f);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(N),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(N),a[A].add(g),a[E].add(g),a[I].add(g),l[A].add(x),l[E].add(x),l[I].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,E=w.length;A<E;++A){let I=w[A],N=I.start,D=I.count;for(let z=N,W=Math.min(t.count,N+D);z<W;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new H,S=new H,M=new H,v=new H;function b(A){M.fromBufferAttribute(s,A),v.copy(M);let E=a[A];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),S.crossVectors(v,E);let N=S.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,N)}for(let A=0,E=n.count;A<E;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new He(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bu=new H,Cg=new H,Ig=new le,Ci=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(Cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ig.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pg=0,Pi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=po(),this.name="",this.type="Material",this.blending=Ws,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ps=new H,Su=new H,il=new H,sl=new H,io=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Su.copy(t).add(e).multiplyScalar(.5),il.copy(e).sub(t).normalize(),sl.copy(this.origin).sub(Su);let r=t.distanceTo(e)*.5,o=-this.direction.dot(il),a=sl.dot(this.direction),l=-sl.dot(il),c=sl.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Su).addScaledVector(il,d),f}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,w=n.z-o.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),v,b,A,E,I,N,D,z,W,X,B,F;if(y>=S&&y>=M?(A=l,N=u,W=p,F=x,l>=0?(v=c,b=h,E=d,I=f,D=m,z=g,X=_,B=w):(v=h,b=c,E=f,I=d,D=g,z=m,X=w,B=_)):S>=M?(A=c,N=d,W=m,F=_,c>=0?(v=h,b=l,E=f,I=u,D=g,z=p,X=w,B=x):(v=l,b=h,E=u,I=f,D=p,z=g,X=x,B=w)):(A=h,N=f,W=g,F=w,h>=0?(v=l,b=c,E=u,I=d,D=p,z=m,X=x,B=_):(v=c,b=l,E=d,I=u,D=m,z=p,X=_,B=x)),A===0)return null;let O=v/A,G=b/A,K=1/A,Q=E-O*N,ot=I-G*N,q=D-O*W,tt=z-G*W,lt=X-O*F,dt=B-G*F,at=lt*tt-dt*q,At=Q*dt-ot*lt,kt=q*ot-tt*Q;if(s){if(at<0||At<0||kt<0)return null}else if((at<0||At<0||kt<0)&&(at>0||At>0||kt>0))return null;let Dt=at+At+kt;if(Dt===0)return null;let $t=K*(at*N+At*W+kt*F);return(Dt>0?$t<0:$t>0)?null:this.at($t/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bd=new Se,fr=new io,rl=new ts,kd=new H,ol=new H,al=new H,ll=new H,Hd=new H,Gd=new H,Vd=new H,cl=new gt,hl=new gt,ul=new gt,wu=new We,fl=new We,Wd=new H,dl=new H,re=class extends Oe{constructor(t=new Ee,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){fl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(wu.fromBufferAttribute(o[c],e),a?fl.addScaledVector(wu,u):fl.addScaledVector(wu.sub(n),u))}n.add(fl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(rl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(rl,kd)===null||fr.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(Bd.copy(r).invert(),fr.copy(t.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,S=w;y<S;y+=3){let M=a.getX(y),v=a.getX(y+1),b=a.getX(y+2);s=pl(this,x,t,n,c,h,u,M,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let _=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);s=pl(this,o,t,n,c,h,u,_,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,S=w;y<S;y+=3){let M=y,v=y+1,b=y+2;s=pl(this,x,t,n,c,h,u,M,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let _=g,w=g+1,y=g+2;s=pl(this,o,t,n,c,h,u,_,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lg(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vs,a),l===null)return null;dl.copy(a),dl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dl);return c<e.near||c>e.far?null:{distance:c,point:dl.clone(),object:i}}function pl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ol),i.getVertexAttribute("position",l,al),i.getVertexAttribute("position",c,ll);let h=Lg(i,t,e,n,ol,al,ll,Wd);if(h){let u=new H;$o.getBarycoord(Wd,ol,al,ll,u),s&&(i.getVertexAttribute("uv",a,cl),i.getVertexAttribute("uv",l,hl),i.getVertexAttribute("uv",c,ul),h.uv=new gt().addScaledVector(cl,u.x).addScaledVector(hl,u.y).addScaledVector(ul,u.z)),r&&(i.getVertexAttribute("uv1",a,cl),i.getVertexAttribute("uv1",l,hl),i.getVertexAttribute("uv1",c,ul),h.uv1=new gt().addScaledVector(cl,u.x).addScaledVector(hl,u.y).addScaledVector(ul,u.z)),o&&(i.getVertexAttribute("normal",a,Hd),i.getVertexAttribute("normal",l,Gd),i.getVertexAttribute("normal",c,Vd),h.normal=new H().addScaledVector(Hd,u.x).addScaledVector(Gd,u.y).addScaledVector(Vd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};$o.getNormal(ol,al,ll,d.normal),h.face=d,h.barycoord=u}return h}var Ko=class extends Fn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Qe,h=Qe,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new Se,Xd=new Se,ml=[],qd=new Qi,Dg=new Se,zo=new re,Fo=new ts,tn=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),qd.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),Fo.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),Xd.multiplyMatrices(n,Yr),zo.matrixWorld=Xd,zo.raycast(t,ml);for(let o=0,a=ml.length;o<a;o++){let l=ml[o];l.instanceId=r,l.object=this,e.push(l)}ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ko(new Float32Array(s*this.count),s,this.count,mc,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dr=new ts,Ng=new gt(.5,.5),gl=new H,Fs=class{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],g=r[10],x=r[11],_=r[12],w=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,x-p,S-_).normalize(),s[1].setComponents(c+o,f+h,x+p,S+_).normalize(),s[2].setComponents(c+a,f+u,x+m,S+w).normalize(),s[3].setComponents(c-a,f-u,x-m,S-w).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,x-g,S-y).normalize();else if(s[4].setComponents(c-l,f-d,x-g,S-y).normalize(),e===di)s[5].setComponents(c+l,f+d,x+g,S+y).normalize();else if(e===Qr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=Ng.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gl.x=s.normal.x>0?t.max.x:t.min.x,gl.y=s.normal.y>0?t.max.y:t.min.y,gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new Se,Hl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var so=class extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gl=new H,Vl=new H,$d=new Se,Oo=new io,xl=new ts,Eu=new H,Zd=new H,Wl=class extends Oe{constructor(t=new Ee,e=new so){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Gl.fromBufferAttribute(e,s-1),Vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Gl.distanceTo(Vl);t.setAttribute("lineDistance",new ue(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;$d.copy(s).invert(),Oo.copy(t.ray).applyMatrix4($d);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,g=p-1;m<g;m+=c){let x=h.getX(m),_=h.getX(m+1),w=vl(this,t,Oo,l,x,_,m);w&&e.push(w)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(f),x=vl(this,t,Oo,l,m,g,p-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=f,g=p-1;m<g;m+=c){let x=vl(this,t,Oo,l,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=vl(this,t,Oo,l,p-1,f,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Gl.fromBufferAttribute(a,s),Vl.fromBufferAttribute(a,r),e.distanceSqToSegment(Gl,Vl,Eu,Zd)>n)return;Eu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eu);if(!(c<t.near||c>t.far))return{distance:c,point:Zd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jd=new H,Kd=new H,xr=class extends Wl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Jd.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jd.distanceTo(Kd);t.setAttribute("lineDistance",new ue(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Os=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jd=new Se,Nu=new io,_l=new ts,yl=new H,vr=class extends Oe{constructor(t=new Ee,e=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,t.ray.intersectsSphere(_l)===!1)return;jd.copy(s).invert(),Nu.copy(t.ray).applyMatrix4(jd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,m=f;p<m;p++){let g=c.getX(p);yl.fromBufferAttribute(u,g),Qd(yl,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,m=f;p<m;p++)yl.fromBufferAttribute(u,p),Qd(yl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(i,t,e,n,s,r,o){let a=Nu.distanceSqToPoint(i);if(a<e){let l=new H;Nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jo=class extends Fn{constructor(t=[],e=xs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends Fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Fn{constructor(t,e,n=ti,s,r,o,a=Qe,l=Qe,c,h=Zi,u=1){if(h!==Zi&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qo=class extends Li{constructor(t,e=ti,n=xs,s,r,o=Qe,a=Qe,l,c=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ro=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function p(m,g,x,_,w,y,S,M,v,b,A){let E=y/v,I=S/b,N=y/2,D=S/2,z=M/2,W=v+1,X=b+1,B=0,F=0,O=new H;for(let G=0;G<X;G++){let K=G*I-D;for(let Q=0;Q<W;Q++){let ot=Q*E-N;O[m]=ot*_,O[g]=K*w,O[x]=z,c.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[x]=M>0?1:-1,h.push(O.x,O.y,O.z),u.push(Q/v),u.push(1-G/b),B+=1}}for(let G=0;G<b;G++)for(let K=0;K<v;K++){let Q=d+K+W*G,ot=d+K+W*(G+1),q=d+(K+1)+W*(G+1),tt=d+(K+1)+W*G;l.push(Q,ot,tt),l.push(ot,q,tt),F+=6}a.addGroup(f,F,A),f+=F,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ea=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},na=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,m=[],g=n/2,x=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function _(){let y=new H,S=new H,M=0,v=(e-t)/n;for(let b=0;b<=r;b++){let A=[],E=b/r,I=E*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,z=D*l+a,W=Math.sin(z),X=Math.cos(z);S.x=I*W,S.y=-E*n+g,S.z=I*X,u.push(S.x,S.y,S.z),y.set(W,v,X).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-E),A.push(p++)}m.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let E=m[A][b],I=m[A+1][b],N=m[A+1][b+1],D=m[A][b+1];(t>0||A!==0)&&(h.push(E,I,D),M+=3),(e>0||A!==r-1)&&(h.push(I,N,D),M+=3)}c.addGroup(x,M,0),x+=M}function w(y){let S=p,M=new gt,v=new H,b=0,A=y===!0?t:e,E=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let z=N/s*l+a,W=Math.cos(z),X=Math.sin(z);v.x=A*X,v.y=g*E,v.z=A*W,u.push(v.x,v.y,v.z),d.push(0,E,0),M.x=W*.5+.5,M.y=X*.5*E+.5,f.push(M.x,M.y),p++}for(let N=0;N<s;N++){let D=S+N,z=I+N;y===!0?h.push(z,z+1,D):h.push(z+1,z,D),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Se;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oo=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends oo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var tp=new H,ep=new H,Tu=new gf,Au=new gf,Ru=new gf,ql=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ep.subVectors(s[0],s[1]).add(s[0]),c=ep);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(tp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Tu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,m,g),Au.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,m,g),Ru.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Au.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ru.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Tu.calc(l),Au.calc(l),Ru.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function np(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ug(i,t){let e=1-i;return e*e*t}function zg(i,t){return 2*(1-i)*i*t}function Fg(i,t){return i*i*t}function ko(i,t,e,n){return Ug(i,t)+zg(i,e)+Fg(i,n)}function Og(i,t){let e=1-i;return e*e*e*t}function Bg(i,t){let e=1-i;return 3*e*e*i*t}function kg(i,t){return 3*(1-i)*i*i*t}function Hg(i,t){return i*i*i*t}function Ho(i,t,e,n,s){return Og(i,t)+Bg(i,e)+kg(i,n)+Hg(i,s)}var ia=class extends jn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ho(t,s.x,r.x,o.x,a.x),Ho(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends jn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ho(t,s.x,r.x,o.x,a.x),Ho(t,s.y,r.y,o.y,a.y),Ho(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends jn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends jn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends jn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends jn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y),ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(np(a,l.x,c.x,h.x,u.x),np(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Uu=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:ql,CubicBezierCurve:ia,CubicBezierCurve3:Yl,EllipseCurve:oo,LineCurve:sa,LineCurve3:$l,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Zl,SplineCurve:oa}),Jl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},aa=class extends Jl{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ia(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new oo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bs=class extends aa{constructor(t){super(t),this.uuid=po(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}};function Gg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Yg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return la(r,o,e,a,l,c,0),o}function Kp(i,t,e,n,s){let r;if(s===s1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ip(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ip(o/n|0,i[o],i[o+1],r);return r&&ao(r,r.next)&&(ha(r),r=r.next),r}function _r(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ao(e,e.next)||je(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,o){if(!i)return;!o&&r&&jg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wg(i,n,s,r):Vg(i)){t.push(l.i,i.i,c.i),ha(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xg(_r(i),t),la(i,t,e,n,s,r,2)):o===2&&qg(i,t,e,n,s,r):la(_r(i),t,e,n,s,r,1);break}}}function Vg(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Bo(s,a,r,l,o,c,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),m=Math.max(a,l,c),g=Math.max(h,u,d),x=zu(f,p,t,e,n),_=zu(m,g,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=x&&y&&y.z<=_;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Bo(a,h,l,u,c,d,w.x,w.y)&&je(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Bo(a,h,l,u,c,d,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Bo(a,h,l,u,c,d,w.x,w.y)&&je(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Bo(a,h,l,u,c,d,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ao(n,s)&&Qp(n,e,e.next,s)&&ca(n,s)&&ca(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return _r(e)}function qg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e1(o,a)){let l=tm(o,a);o=_r(o,o.next),l=_r(l,l.next),la(o,t,e,n,s,r,0),la(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Yg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Kp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(t1(c))}s.sort($g);for(let r=0;r<s.length;r++)e=Zg(s[r],e);return e}function $g(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zg(i,t){let e=Jg(i,t);if(!e)return t;let n=tm(e,i);return _r(n,n.next),_r(e,e.next)}function Jg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ao(i,e))return e;do{if(ao(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ca(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Kg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Kg(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function jg(i,t,e,n){let s=i;do s.z===0&&(s.z=zu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qg(s)}function Qg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Bo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jp(i,t,e,n,s,r,o,a)}function e1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n1(i,t)&&(ca(i,t)&&ca(t,i)&&i1(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||ao(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function Qp(i,t,e,n){let s=bl(je(i,t,e)),r=bl(je(i,t,n)),o=bl(je(e,n,i)),a=bl(je(e,n,t));return!!(s!==r&&o!==a||s===0&&Ml(i,e,t)||r===0&&Ml(i,n,t)||o===0&&Ml(e,i,n)||a===0&&Ml(e,t,n))}function Ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bl(i){return i>0?1:i<0?-1:0}function n1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function i1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function tm(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ip(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ou=class{static triangulate(t,e,n=2){return Gg(t,e,n)}},Ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sp(t),rp(n,t);let o=t.length;e.forEach(sp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rp(n,e[l]);let a=Ou.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yr=class i extends Ee{constructor(t=new Bs([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:r1,w,y=!1,S,M,v,b;if(x){w=x.getSpacedPoints(h),y=!0,d=!1;let nt=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(h,nt),M=new H,v=new H,b=new H}d||(g=0,f=0,p=0,m=0);let A=a.extractPoints(c),E=A.shape,I=A.holes;!Ii.isClockWise(E)&&(E=E.reverse());for(let nt=0,pt=I.length;nt<pt;nt++){let mt=I[nt];Ii.isClockWise(mt)&&(I[nt]=mt.reverse())}function D(nt){let mt=10000000000000001e-36,bt=nt[0];for(let ft=1;ft<=nt.length;ft++){let Nt=ft%nt.length,Ct=nt[Nt],ne=Ct.x-bt.x,qt=Ct.y-bt.y,ae=ne*ne+qt*qt,k=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(bt.x),Math.abs(bt.y)),ze=mt*k*k;if(ae<=ze){nt.splice(Nt,1),ft--;continue}bt=Ct}}D(E),I.forEach(D);let z=I.length,W=E;for(let nt=0;nt<z;nt++){let pt=I[nt];E=E.concat(pt)}function X(nt,pt,mt){return pt||Qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,mt)}let B=E.length;function F(nt,pt,mt){let bt,ft,Nt,Ct=nt.x-pt.x,ne=nt.y-pt.y,qt=mt.x-nt.x,ae=mt.y-nt.y,k=Ct*Ct+ne*ne,ze=Ct*ae-ne*qt;if(Math.abs(ze)>Number.EPSILON){let ie=Math.sqrt(k),be=Math.sqrt(qt*qt+ae*ae),xt=pt.x-ne/ie,Fe=pt.y+Ct/ie,Ft=mt.x-ae/be,jt=mt.y+qt/be,P=((Ft-xt)*ae-(jt-Fe)*qt)/(Ct*ae-ne*qt);bt=xt+Ct*P-nt.x,ft=Fe+ne*P-nt.y;let R=bt*bt+ft*ft;if(R<=2)return new gt(bt,ft);Nt=Math.sqrt(R/2)}else{let ie=!1;Ct>Number.EPSILON?qt>Number.EPSILON&&(ie=!0):Ct<-Number.EPSILON?qt<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(ae)&&(ie=!0),ie?(bt=-ne,ft=Ct,Nt=Math.sqrt(k)):(bt=Ct,ft=ne,Nt=Math.sqrt(k/2))}return new gt(bt/Nt,ft/Nt)}let O=[];for(let nt=0,pt=W.length,mt=pt-1,bt=nt+1;nt<pt;nt++,mt++,bt++)mt===pt&&(mt=0),bt===pt&&(bt=0),O[nt]=F(W[nt],W[mt],W[bt]);let G=[],K,Q=O.concat();for(let nt=0,pt=z;nt<pt;nt++){let mt=I[nt];K=[];for(let bt=0,ft=mt.length,Nt=ft-1,Ct=bt+1;bt<ft;bt++,Nt++,Ct++)Nt===ft&&(Nt=0),Ct===ft&&(Ct=0),K[bt]=F(mt[bt],mt[Nt],mt[Ct]);G.push(K),Q=Q.concat(K)}let ot;if(g===0)ot=Ii.triangulateShape(W,I);else{let nt=[],pt=[];for(let mt=0;mt<g;mt++){let bt=mt/g,ft=f*Math.cos(bt*Math.PI/2),Nt=p*Math.sin(bt*Math.PI/2)+m;for(let Ct=0,ne=W.length;Ct<ne;Ct++){let qt=X(W[Ct],O[Ct],Nt);At(qt.x,qt.y,-ft),bt===0&&nt.push(qt)}for(let Ct=0,ne=z;Ct<ne;Ct++){let qt=I[Ct];K=G[Ct];let ae=[];for(let k=0,ze=qt.length;k<ze;k++){let ie=X(qt[k],K[k],Nt);At(ie.x,ie.y,-ft),bt===0&&ae.push(ie)}bt===0&&pt.push(ae)}}ot=Ii.triangulateShape(nt,pt)}let q=ot.length,tt=p+m;for(let nt=0;nt<B;nt++){let pt=d?X(E[nt],Q[nt],tt):E[nt];y?(v.copy(S.normals[0]).multiplyScalar(pt.x),M.copy(S.binormals[0]).multiplyScalar(pt.y),b.copy(w[0]).add(v).add(M),At(b.x,b.y,b.z)):At(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<B;pt++){let mt=d?X(E[pt],Q[pt],tt):E[pt];y?(v.copy(S.normals[nt]).multiplyScalar(mt.x),M.copy(S.binormals[nt]).multiplyScalar(mt.y),b.copy(w[nt]).add(v).add(M),At(b.x,b.y,b.z)):At(mt.x,mt.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){let pt=nt/g,mt=f*Math.cos(pt*Math.PI/2),bt=p*Math.sin(pt*Math.PI/2)+m;for(let ft=0,Nt=W.length;ft<Nt;ft++){let Ct=X(W[ft],O[ft],bt);At(Ct.x,Ct.y,u+mt)}for(let ft=0,Nt=I.length;ft<Nt;ft++){let Ct=I[ft];K=G[ft];for(let ne=0,qt=Ct.length;ne<qt;ne++){let ae=X(Ct[ne],K[ne],bt);y?At(ae.x,ae.y+w[h-1].y,w[h-1].x+mt):At(ae.x,ae.y,u+mt)}}}lt(),dt();function lt(){let nt=s.length/3;if(d){let pt=0,mt=B*pt;for(let bt=0;bt<q;bt++){let ft=ot[bt];kt(ft[2]+mt,ft[1]+mt,ft[0]+mt)}pt=h+g*2,mt=B*pt;for(let bt=0;bt<q;bt++){let ft=ot[bt];kt(ft[0]+mt,ft[1]+mt,ft[2]+mt)}}else{for(let pt=0;pt<q;pt++){let mt=ot[pt];kt(mt[2],mt[1],mt[0])}for(let pt=0;pt<q;pt++){let mt=ot[pt];kt(mt[0]+B*h,mt[1]+B*h,mt[2]+B*h)}}n.addGroup(nt,s.length/3-nt,0)}function dt(){let nt=s.length/3,pt=0;at(W,pt),pt+=W.length;for(let mt=0,bt=I.length;mt<bt;mt++){let ft=I[mt];at(ft,pt),pt+=ft.length}n.addGroup(nt,s.length/3-nt,1)}function at(nt,pt){let mt=nt.length;for(;--mt>=0;){let bt=mt,ft=mt-1;ft<0&&(ft=nt.length-1);for(let Nt=0,Ct=h+g*2;Nt<Ct;Nt++){let ne=B*Nt,qt=B*(Nt+1),ae=pt+bt+ne,k=pt+ft+ne,ze=pt+ft+qt,ie=pt+bt+qt;Dt(ae,k,ze,ie)}}}function At(nt,pt,mt){l.push(nt),l.push(pt),l.push(mt)}function kt(nt,pt,mt){$t(nt),$t(pt),$t(mt);let bt=s.length/3,ft=_.generateTopUV(n,s,bt-3,bt-2,bt-1);Wt(ft[0]),Wt(ft[1]),Wt(ft[2])}function Dt(nt,pt,mt,bt){$t(nt),$t(pt),$t(bt),$t(pt),$t(mt),$t(bt);let ft=s.length/3,Nt=_.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Wt(Nt[0]),Wt(Nt[1]),Wt(Nt[3]),Wt(Nt[1]),Wt(Nt[2]),Wt(Nt[3])}function $t(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Wt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return o1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uu[s.type]().fromJSON(s)),new i(n,t.options)}},r1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],m=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-u),new gt(d,1-p),new gt(m,1-x)]:[new gt(a,1-l),new gt(h,1-u),new gt(f,1-p),new gt(g,1-x)]}};function o1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _n=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],m=[],g=[];for(let x=0;x<h;x++){let _=x*d-o;for(let w=0;w<c;w++){let y=w*u-r;p.push(y,-_,0),m.push(0,0,1),g.push(w/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let w=_+c*x,y=_+c*(x+1),S=_+1+c*(x+1),M=_+1+c*x;f.push(w,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mr=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,d=new H,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let _=[],w=x/n,y=o+w*a,S=t*Math.cos(y),M=Math.sqrt(t*t-S*S),v=0;x===0&&o===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let A=b/e,E=s+A*r;u.x=-M*Math.cos(E),u.y=S,u.z=M*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(A+v,1-w),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let w=h[x][_+1],y=h[x][_],S=h[x+1][_],M=h[x+1][_+1];(x!==0||o>0)&&f.push(w,y,M),(x!==n-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(op(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Rr(i[e]);for(let s in n)t[s]=n[s]}return t}function op(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Jc={clone:Rr,merge:Pn},l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=a1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends en{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},br=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ae=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lo=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,a=2*e-n;break;case Du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:o=t,l=2*n-e;break;case Du:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,_=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let S=0;S!==a;++S)r[S]=x*o[h+S]+_*o[c+S]+w*o[l+S]+y*o[u+S];return r}},tc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ec=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nc=class extends ks{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*m+o[l+g]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let m=o[c+p],g=o[l+p],x=f*d+p*2,_=u[x],w=u[x+1],y=t*d+p*2,S=h[y],M=h[y+1],v=u1(n,e,_,S,s);r[p]=em(v,m,w,M,g)}return r}};function em(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function h1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function u1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=em(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=h1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Sl(t.settings)&&(n.settings={inTangents:$r(t.settings.inTangents,Array),outTangents:$r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break;case Iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Sl(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Sl(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ug(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Al,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Fl;var Hs=class extends Qn{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Go;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ki.slerpFlat(r,0,o,c-a,o,c,l);return r}},ua=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Qn{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Go;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="vector";var ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new ac,lc=class{constructor(t){this.manager=t!==void 0?t:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fa=class extends co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new Se,cp=new H,hp=new H,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wl=new H,El=new Ki,qi=new H,pa=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wl,El,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,El,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wl,El,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,El,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new H,up=new gt,fp=new gt,In=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,up,fp),e.subVectors(fp,up)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bu=class extends da{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Xo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ma=class extends co{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Sr=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends da{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=-90,Jr=1,ho=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Zr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new In(Zr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new In(Zr,Jr,t,e);o.layers=this.layers,this.add(o);let a=new In(Zr,Jr,t,e);a.layers=this.layers,this.add(a);let l=new In(Zr,Jr,t,e);l.layers=this.layers,this.add(l);let c=new In(Zr,Jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cc=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vf="\\[\\]\\.:\\/",f1=new RegExp("["+vf+"]","g"),_f="[^"+vf+"]",d1="[^"+vf.replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",_f),m1=/(WCOD+)?/.source.replace("WCOD",d1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),x1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),v1=new RegExp("^"+p1+m1+g1+x1+"$"),_1=["material","materials","bones","map"],Tl=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f1,"")}static parseTrackName(t){let e=v1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tl.includes(n)||Tl.includes(e.objectIndex)||Tl.includes(s)||Tl.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Hu;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o2=new Float32Array(1);var Gu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yf(i,t,e,n){let s=y1(n);switch(e){case af:return i*t;case mc:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case lf:return i*t*3/s.components*s.byteLength;case Ni:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case Mc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case wc:case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:case wa:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y1(i){switch(i){case Xn:case nf:return{byteLength:1,components:1};case fo:case sf:case ni:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case ti:case fc:case ei:return{byteLength:4,components:1};case rf:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b1(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let m=d[f],g=d[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,q1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Y1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,yx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,av=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`#include <common>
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
}`,Cv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Iv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,kv=`#define MATCAP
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
}`,Hv=`#define MATCAP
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
}`,Gv=`#define NORMAL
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
}`,Vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wv=`#define PHONG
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
}`,Xv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,$v=`#define TOON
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
}`,Zv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Jv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,t_=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:S1,alphahash_pars_fragment:w1,alphamap_fragment:E1,alphamap_pars_fragment:T1,alphatest_fragment:A1,alphatest_pars_fragment:R1,aomap_fragment:C1,aomap_pars_fragment:I1,batching_pars_vertex:P1,batching_vertex:L1,begin_vertex:D1,beginnormal_vertex:N1,bsdfs:U1,iridescence_fragment:z1,bumpmap_pars_fragment:F1,clipping_planes_fragment:O1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:H1,color_fragment:G1,color_pars_fragment:V1,color_pars_vertex:W1,color_vertex:X1,common:q1,defaultnormal_vertex:Y1,displacementmap_pars_vertex:$1,displacementmap_vertex:Z1,emissivemap_fragment:J1,emissivemap_pars_fragment:K1,colorspace_fragment:j1,colorspace_pars_fragment:Q1,envmap_fragment:tx,envmap_common_pars_fragment:ex,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:fx,lights_pars_begin:dx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:vx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:Mx,lights_fragment_maps:bx,lights_fragment_end:Sx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Rx,map_fragment:Cx,map_pars_fragment:Ix,map_particle_fragment:Px,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Ux,morphcolor_vertex:zx,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:kx,normal_fragment_maps:Hx,normal_pars_fragment:Gx,normal_pars_vertex:Vx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Zx,opaque_fragment:Jx,packing:Kx,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:tv,dithering_pars_fragment:ev,roughnessmap_fragment:nv,roughnessmap_pars_fragment:iv,shadowmap_pars_fragment:sv,shadowmap_pars_vertex:rv,shadowmap_vertex:ov,shadowmask_pars_fragment:av,skinbase_vertex:lv,skinning_pars_vertex:cv,skinning_vertex:hv,skinnormal_vertex:uv,specularmap_fragment:fv,specularmap_pars_fragment:dv,tonemapping_fragment:pv,tonemapping_pars_fragment:mv,transmission_fragment:gv,transmission_pars_fragment:xv,uv_pars_fragment:vv,uv_pars_vertex:_v,uv_vertex:yv,worldpos_vertex:Mv,background_vert:bv,background_frag:Sv,backgroundCube_vert:wv,backgroundCube_frag:Ev,cube_vert:Tv,cube_frag:Av,depth_vert:Rv,depth_frag:Cv,distance_vert:Iv,distance_frag:Pv,equirect_vert:Lv,equirect_frag:Dv,linedashed_vert:Nv,linedashed_frag:Uv,meshbasic_vert:zv,meshbasic_frag:Fv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:kv,meshmatcap_frag:Hv,meshnormal_vert:Gv,meshnormal_frag:Vv,meshphong_vert:Wv,meshphong_frag:Xv,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:$v,meshtoon_frag:Zv,points_vert:Jv,points_frag:Kv,shadow_vert:jv,shadow_frag:Qv,sprite_vert:t_,sprite_frag:e_},Ca=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ro(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Er});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=bn),new ho(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ho(1,10,null),this._boxMesh=new re(new ro(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function th(i,t,e){return new Ca(i,{minFilter:vs,generateMipmaps:t,type:ni,colorSpace:zs,depthBuffer:e})}function xo(i,t,e){return new en({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Sn,blending:Er,depthTest:!1,depthWrite:!1})}function im(i){return xo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sm(i){return xo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n_=256,rm=256,i_=512,Sf=class{constructor(t){this._cubeMapGenerator=new Qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zc(6/r),16),n_),a=Math.min(2*o,rm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=th(o,!1,!1),n.texture.minFilter=bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===Xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zc(s),rm),i_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function s_(){return xo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Rt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ss={basic:{uniforms:Pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Pn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Pn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Pn([Rt.points,Rt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Pn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Pn([Rt.common,Rt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Pn([Rt.sprite,Rt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Pn([Rt.common,Rt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Pn([Rt.lights,Rt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ss.physical={uniforms:Pn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Kc={r:0,b:0,g:0},r_=new Se,Em=new le;Em.set(-1,0,0,0,1,0,0,0,1);function o_(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function m(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let v=M.mapping;(v===xs||v===Xs||v===va||v===_a)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=t.get(M)}return M}function g(S){let M=S.background,v=f.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(S,v));let b=S.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==b){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Sf(i)),v.renderTarget=p.fromTexture(M,b,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function x(S){let M=!1,v=m(S);v===null?w(o,a):v&&v.isColor&&(w(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,M){let v=m(M);v&&v.isCubeTexture?(c===void 0&&(c=new re(new ro(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Rr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ie,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new re(new _n(2,2),new en({name:"BackgroundMaterial",uniforms:Rr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,M){S.getRGB(Kc,xf(i)),e.buffers.color.setClear(Kc.r,Kc.g,Kc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,w(o,a)},render:x,addToRenderList:_,dispose:y}}function a_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,N,D,z,W){let X=!1,B=u(I,z,D,N);r!==B&&(r=B,c(r.object)),X=f(I,z,D,W),X&&p(I,z,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(I,N,D,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,N,D,z){let W=z.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let B=I.isInstancedMesh===!0?I.id:0,F=X[B];F===void 0&&(F={},X[B]=F);let O=F[D.id];O===void 0&&(O={},F[D.id]=O);let G=O[W];return G===void 0&&(G=d(l()),O[W]=G),G}function d(I){let N=[],D=[],z=[];for(let W=0;W<e;W++)N[W]=0,D[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:z,object:I,attributes:{},index:null}}function f(I,N,D,z){let W=r.attributes,X=N.attributes,B=0,F=D.getAttributes();for(let O in F)if(F[O].location>=0){let K=W[O],Q=X[O];if(Q===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function p(I,N,D,z){let W={},X=N.attributes,B=0,F=D.getAttributes();for(let O in F)if(F[O].location>=0){let K=X[O];K===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),W[O]=Q,B++}r.attributes=W,r.attributesNum=B,r.index=z}function m(){let I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function g(I){x(I,0)}function x(I,N){let D=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;D[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),W[I]!==N&&(i.vertexAttribDivisor(I,N),W[I]=N)}function _(){let I=r.newAttributes,N=r.enabledAttributes;for(let D=0,z=N.length;D<z;D++)N[D]!==I[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function w(I,N,D,z,W,X,B){B===!0?i.vertexAttribIPointer(I,N,D,W,X):i.vertexAttribPointer(I,N,D,z,W,X)}function y(I,N,D,z){m();let W=z.attributes,X=D.getAttributes(),B=N.defaultAttributeValues;for(let F in X){let O=X[F];if(O.location>=0){let G=W[F];if(G===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let K=G.normalized,Q=G.itemSize,ot=t.get(G);if(ot===void 0)continue;let q=ot.buffer,tt=ot.type,lt=ot.bytesPerElement,dt=tt===i.INT||tt===i.UNSIGNED_INT||G.gpuType===fc;if(G.isInterleavedBufferAttribute){let at=G.data,At=at.isInterleavedBuffer===!0?at.stride:at.itemSize,kt=G.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Dt=0;Dt<O.locationSize;Dt++)x(O.location+Dt,at.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Dt=0;Dt<O.locationSize;Dt++)g(O.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Dt=0;Dt<O.locationSize;Dt++)w(O.location+Dt,Q/O.locationSize,tt,K,At*lt,(kt+Q/O.locationSize*Dt)*lt,dt)}else{if(G.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)x(O.location+at,G.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let at=0;at<O.locationSize;at++)g(O.location+at);i.bindBuffer(i.ARRAY_BUFFER,q);for(let at=0;at<O.locationSize;at++)w(O.location+at,Q/O.locationSize,tt,K,Q*lt,Q/O.locationSize*at*lt,dt)}}else if(B!==void 0){let K=B[F];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}_()}function S(){A();for(let I in n){let N=n[I];for(let D in N){let z=N[D];for(let W in z){let X=z[W];for(let B in X)h(X[B].object),delete X[B];delete z[W]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let D in N){let z=N[D];for(let W in z){let X=z[W];for(let B in X)h(X[B].object),delete X[B];delete z[W]}}delete n[I.id]}function v(I){for(let N in n){let D=n[N];for(let z in D){let W=D[z];if(W[I.id]===void 0)continue;let X=W[I.id];for(let B in X)h(X[B].object),delete X[B];delete W[I.id]}}}function b(I){for(let N in n){let D=n[N],z=I.isInstancedMesh===!0?I.id:0,W=D[z];if(W!==void 0){for(let X in W){let B=W[X];for(let F in B)h(B[F].object),delete B[F];delete W[X]}delete D[z],Object.keys(D).length===0&&delete n[N]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function l_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function c_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ni&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Xn&&v!==ei&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:S,samples:M}}function h_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ci,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,w=_*4,y=x.clippingState||null;l.value=y,y=h(p,d,w,f);for(let S=0;S!==w;++S)y[S]=e[S];x.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let x=f+m*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,y=f;w!==m;++w,y+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var om=256,u_=3,f_=20,Tm=256,Am=16,d_=3,p_=new H,m_=new Ut,go=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=p_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(m_));let g=new ho(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(om,Zc(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Xs?this._setSize(t.image.length===0?om:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=th(t,!1,!1),n=Math.log2(t)-u_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=th(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=x_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Am);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-d_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Tm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function g_(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x_(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Am}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v_(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function __(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===va||f===_a)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let m=new Ca(p.height);return m.fromEquirectangularTexture(i,d),t.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===va||f===_a,m=f===xs||f===Xs;if(p||m){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new go(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||m&&_&&l(_)?(n===null&&(n=new go(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===va?d.mapping=xs:f===_a&&(d.mapping=Xs),d}function l(d){let f=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function h(p){let m=p.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER)}function u(p){let m=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let _=m!==null?m.count:g.count-1,w=g.count>=65535?Jo:Zo,y=new w(Math.ceil(_/3)*6,1),S=y.array;if(m!==null){let v=m.array;x=m.version;for(let b=0,A=0;b<_;b+=3){let E=v[b+0],I=v[b+1],N=v[b+2];S[A++]=E,S[A++]=I,S[A++]=I,S[A++]=N,S[A++]=N,S[A++]=E}}else{x=g.version;for(let v=0,b=0;v<_;v+=3){let A=v+0,E=v+1,I=v+2;S[b++]=A,S[b++]=E,S[b++]=E,S[b++]=I,S[b++]=I,S[b++]=A}}y.version=x;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function d(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let m=s[p].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function b_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let m=0;for(let g=0;g<f;g++)m+=d[g];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,t,e){let n=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),m===!0&&(w=3);let y=a.attributes.position.count*w,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*u),v=new mr(M,y,S,u);v.type=ei,v.needsUpdate=!0;let b=w*4;for(let E=0;E<u;E++){let I=g[E],N=x[E],D=_[E],z=y*S*4*E;for(let W=0;W<I.count;W++){let X=W*b;f===!0&&(s.fromBufferAttribute(I,W),M[z+X+0]=s.x,M[z+X+1]=s.y,M[z+X+2]=s.z,M[z+X+3]=0),p===!0&&(s.fromBufferAttribute(N,W),M[z+X+4]=s.x,M[z+X+5]=s.y,M[z+X+6]=s.z,M[z+X+7]=0),m===!0&&(s.fromBufferAttribute(D,W),M[z+X+8]=s.x,M[z+X+9]=s.y,M[z+X+10]=s.z,M[z+X+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new gt(y,S)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function E_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var T_={[$u]:"LINEAR_TONE_MAPPING",[Zu]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Qu]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function A_(i,t,e,n,s,r){let o=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ee;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new re(h,u),f=new Sr(-1,1,1,-1,0,1),p=null,m=null,g=!1,x,_=null,w=[],y=!1,S=performance.now();this.setSize=function(M,v){o.setSize(M,v),a!==null&&a.setSize(M,v),l!==null&&l.setSize(M,v);for(let b=0;b<w.length;b++){let A=w[b];A.setSize&&A.setSize(M,v)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let v=o.width,b=o.height;w.length>0&&a===null&&(a=new On(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new On(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(E=>E.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Li(v,b),r===!0&&(c.format=ns,c.type=Ar)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let E=0;E<w.length;E++){let I=w[E];I.setSize&&I.setSize(v,b),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,v){if(g||M.toneMapping===es&&w.length===0)return!1;if(_=v,v!==null){let b=v.width,A=v.height;(o.width!==b||o.height!==A)&&this.setSize(b,A)}return y===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=es,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=x,g=!0;let v=performance.now(),b=(v-S)/1e3;S=v;let A=o,E=a;for(let I=0;I<w.length;I++){let N=w[I];N.enabled!==!1&&(N.render(M,E,A,b),N.needsSwap!==!1&&(A=E,E=E===a?l:a))}if(p!==M.outputColorSpace||m!==M.toneMapping){p=M.outputColorSpace,m=M.toneMapping,u.defines={},ye.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let I=T_[m];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(_),M.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rm=new Fn,Cm=new Li(1,1),Im=new Qo(1),Pm=new mr,Lm=new kl,Dm=new jo,am=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function vo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=am[s];if(r===void 0&&(r=new Float32Array(s),am[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nh(i,t){let e=lm[t];e===void 0&&(e=new Int32Array(t),lm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;um.set(n),i.uniformMatrix2fv(this.addr,!1,um),pn(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;hm.set(n),i.uniformMatrix3fv(this.addr,!1,hm),pn(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;cm.set(n),i.uniformMatrix4fv(this.addr,!1,cm),pn(e,n)}}function U_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function ih(i){return i.version===0&&(i.compareFunction=ff,i.needsUpdate=!0),i}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ih(Cm):r=Rm,e.setTexture2D(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lm,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ih(Im):r=Dm,e.setTextureCube(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pm,s)}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return z_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return k_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function $_(i,t){i.uniform1fv(this.addr,t)}function Z_(i,t){let e=vo(t,this.size,2);i.uniform2fv(this.addr,e)}function J_(i,t){let e=vo(t,this.size,3);i.uniform3fv(this.addr,e)}function K_(i,t){let e=vo(t,this.size,4);i.uniform4fv(this.addr,e)}function j_(i,t){let e=vo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q_(i,t){let e=vo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ty(i,t){let e=vo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ey(i,t){i.uniform1iv(this.addr,t)}function ny(i,t){i.uniform2iv(this.addr,t)}function iy(i,t){i.uniform3iv(this.addr,t)}function sy(i,t){i.uniform4iv(this.addr,t)}function ry(i,t){i.uniform1uiv(this.addr,t)}function oy(i,t){i.uniform2uiv(this.addr,t)}function ay(i,t){i.uniform3uiv(this.addr,t)}function ly(i,t){i.uniform4uiv(this.addr,t)}function cy(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ih(Cm):o=Rm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function hy(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lm,r[o])}function uy(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ih(Im):o=Dm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function fy(i,t,e){let n=this.cache,s=t.length,r=nh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pm,r[o])}function dy(i){switch(i){case 5126:return $_;case 35664:return Z_;case 35665:return J_;case 35666:return K_;case 35674:return j_;case 35675:return Q_;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}var wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y_(e.type)}},Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dy(e.type)}},Tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function fm(i,t){i.seq.push(t),i.map[t.id]=t}function py(i,t,e){let n=i.name,s=n.length;for(Mf.lastIndex=0;;){let r=Mf.exec(n),o=Mf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fm(e,c===void 0?new wf(a,i,t):new Ef(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Tf(a),fm(e,u)),e=u}}}var mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);py(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var my=37297,gy=0;function xy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pm=new le;function vy(i){ye._getMatrix(pm,ye.workingColorSpace,i);let t=`mat3( ${pm.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xy(i.getShaderSource(t),a)}else return r}function _y(i,t){let e=vy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[$u]:"Linear",[Zu]:"Reinhard",[Ju]:"Cineon",[xa]:"ACESFilmic",[ju]:"AgX",[Qu]:"Neutral",[Ku]:"Custom"};function My(i,t){let e=yy[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new H;function by(){ye.getLuminanceCoefficients(jc);let i=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function wy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ey(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ra(i){return i!==""}function gm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(i){return i.replace(Ty,Ay)}function Ay(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Af(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(i){return i.replace(Ry,Cy)}function Cy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _m(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Iy={[wr]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function Py(i){return Iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[Xs]:"ENVMAP_MODE_REFRACTION"};function Dy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ny={[hc]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[i.combine]||"ENVMAP_BLENDING_NONE"}function zy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Py(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dy(e),u=Uy(e),d=Sy(e),f=wy(r),p=s.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(m=[_m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[_m(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?me.tonemapping_pars_fragment:"",e.toneMapping!==es?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,_y("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Af(o),o=gm(o,e),o=xm(o,e),a=Af(a),a=gm(a,e),a=xm(a,e),o=vm(o),a=vm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+o,w=x+g+a,y=dm(s,s.VERTEX_SHADER,_),S=dm(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(S)||"",z=I.trim(),W=N.trim(),X=D.trim(),B=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let O=mm(s,y,"vertex"),G=mm(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+O+`
`+G)}else z!==""?Kt("WebGLProgram: Program Info Log:",z):(W===""||X==="")&&(F=!1);F&&(E.diagnostics={runnable:B,programLog:z,vertexShader:{log:W,prefix:m},fragmentShader:{log:X,prefix:g}})}s.deleteShader(y),s.deleteShader(S),v=new mo(s,p),b=Ey(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,my)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var Fy=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cf(t),e.set(t,n)),n}},Cf=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function Oy(i){return i===qs||i===wa||i===Ea}function By(i,t,e,n,s,r){let o=new qo,a=new Rf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,A,E,I,N){let D=E.fog,z=I.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||W,X),F=d[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K=G!==void 0?G.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let ot,q,tt,lt;if(F){let Pt=ss[F];ot=Pt.vertexShader,q=Pt.fragmentShader}else{ot=v.vertexShader,q=v.fragmentShader;let Pt=a.getVertexShaderStage(v),pe=a.getFragmentShaderStage(v);a.update(v,Pt,pe),tt=Pt.id,lt=pe.id}let dt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Dt=!!v.map,$t=!!v.matcap,Wt=!!B,nt=Wt&&B.isPMREMTexture===!0,pt=!!v.aoMap,mt=!!v.lightMap,bt=!!v.bumpMap&&v.wireframe===!1,ft=!!v.normalMap,Nt=!!v.displacementMap,Ct=!!v.emissiveMap,ne=!!v.metalnessMap,qt=!!v.roughnessMap,ae=v.anisotropy>0,k=v.clearcoat>0,ze=v.diffuseRoughness>0,ie=v.dispersion>0,be=v.retroreflectivity>0,xt=v.iridescence>0,Fe=v.sheen>0,Ft=v.transmission>0,jt=ae&&!!v.anisotropyMap,P=k&&!!v.clearcoatMap,R=k&&!!v.clearcoatNormalMap,$=k&&!!v.clearcoatRoughnessMap,ct=ze&&!!v.diffuseRoughnessMap,rt=xt&&!!v.iridescenceMap,yt=xt&&!!v.iridescenceThicknessMap,St=Fe&&!!v.sheenColorMap,it=Fe&&!!v.sheenRoughnessMap,st=!!v.specularMap,Mt=!!v.specularColorMap,zt=!!v.specularIntensityMap,U=Ft&&!!v.transmissionMap,et=Ft&&!!v.thicknessMap,ht=!!v.gradientMap,vt=!!v.alphaMap,Tt=v.alphaTest>0,It=!!v.alphaHash,te=!!v.extensions,ut=es;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let de=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Xt={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:ot,fragmentShader:q,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:$t,envMap:Wt,envMapMode:Wt&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?de.length-1:null,envMapSize:nt?de[0].width:null,aoMap:pt,lightMap:mt,bumpMap:bt,normalMap:ft,displacementMap:Nt,emissiveMap:Ct,normalMapObjectSpace:ft&&v.normalMapType===Op,normalMapTangentSpace:ft&&v.normalMapType===Ta,packedNormalMap:ft&&v.normalMapType===Ta&&Oy(v.normalMap.format),metalnessMap:ne,roughnessMap:qt,anisotropy:ae,anisotropyMap:jt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:ze,diffuseRoughnessMap:ct,dispersion:ie,retroreflection:be,iridescence:xt,iridescenceMap:rt,iridescenceThicknessMap:yt,sheen:Fe,sheenColorMap:St,sheenRoughnessMap:it,specularMap:st,specularColorMap:Mt,specularIntensityMap:zt,transmission:Ft,transmissionMap:U,thicknessMap:et,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Ws&&v.alphaToCoverage===!1,alphaMap:vt,alphaTest:Tt,alphaHash:It,combine:v.combine,mapUv:Dt&&f(v.map.channel),aoMapUv:pt&&f(v.aoMap.channel),lightMapUv:mt&&f(v.lightMap.channel),bumpMapUv:bt&&f(v.bumpMap.channel),normalMapUv:ft&&f(v.normalMap.channel),displacementMapUv:Nt&&f(v.displacementMap.channel),emissiveMapUv:Ct&&f(v.emissiveMap.channel),metalnessMapUv:ne&&f(v.metalnessMap.channel),roughnessMapUv:qt&&f(v.roughnessMap.channel),anisotropyMapUv:jt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(v.sheenRoughnessMap.channel),specularMapUv:st&&f(v.specularMap.channel),specularColorMapUv:Mt&&f(v.specularColorMap.channel),specularIntensityMapUv:zt&&f(v.specularIntensityMap.channel),transmissionMapUv:U&&f(v.transmissionMap.channel),thicknessMapUv:et&&f(v.thicknessMap.channel),alphaMapUv:vt&&f(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ft||ae),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Dt||vt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&ft===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ct&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===rn,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(b,v),x(b,v)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let b=d[v.type],A;if(b){let E=ss[b];A=Jc.clone(E.uniforms)}else A=v.uniforms;return A}function w(v,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new zy(i,b,v,s),c.push(A),h.set(b,A)),A}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function ky(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ym(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,m,g,x){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:g,group:x},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=m,_.renderOrder=d.renderOrder,_.z=g,_.group=x),t++,_}function l(d,f,p,m,g,x,_){_.reversedDepth===!0&&(g=-g);let w=a(d,f,p,m,g,x);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,f,p,m,g,x){let _=a(d,f,p,m,g,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Hy),n.length>1&&n.sort(f||ym),s.length>1&&s.sort(f||ym)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Gy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mm,i.set(n,[o])):s>=r.length?(o=new Mm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ut};break;case"SpotLight":e={position:new H,direction:new H,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xy=0;function qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yy(i){let t=new Vy,e=Wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Se,o=new Se;function a(c){let h=0,u=0,d=0,f=0,p=0,m=0,g=0,x=0,_=0,w=0,y=0,S=0,M=0,v=0,b=0,A=0;c.sort(qy);for(let I=0,N=c.length;I<N;I++){let D=c[I],z=D.color,W=D.intensity,X=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===qs?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*W,u+=z.g*W,d+=z.b*W;else if(D.isSunLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,G=e.get(D);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=B;let K=O.getViewportCount();for(let Q=0;Q<K;Q++)n.sunShadowMatrix[m+Q]=O.getMatrix(Q),n.sunShadowCascade[m+Q]=O._cascadeData[Q];m+=K,p++}n.sun[f]=F,f++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,G=e.get(D);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=D.shadow.matrix,S++}n.directional[g]=F,g++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(z).multiplyScalar(W),F.distance=X,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[_]=F;let O=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,O.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[_]=O.matrix,D.castShadow){let G=e.get(D);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=B,v++}_++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(z).multiplyScalar(W),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=F,w++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let O=D.shadow,G=e.get(D);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=D.shadow.matrix,M++}n.point[x]=F,x++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(W),F.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[y]=F,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==x||E.spotLength!==_||E.rectAreaLength!==w||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=w,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,E.sunLength=f,E.directionalLength=g,E.pointLength=x,E.spotLength=_,E.rectAreaLength=w,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=b,n.version=Xy++)}function l(c,h){let u=0,d=0,f=0,p=0,m=0,g=0,x=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),d++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let S=n.rectArea[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function bm(i){let t=new Yy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $y(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bm(i),t.set(s,[a])):r>=o.length?(a=new bm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ky=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],jy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Sm=new Se,Aa=new H,bf=new H;function Qy(i,t,e){let n=new Fs,s=new gt,r=new gt,o=new We,a=new lo,l=new jl,c={},h=e.maxTextureSize,u={[Vs]:Sn,[Sn]:Vs,[rn]:rn},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let x=this.type;this.render=function(M,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===mp&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Er),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=M.length;z<W;z++){let X=M[z],B=X.shadow;if(B===void 0){Kt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let F=B.getFrameExtents();s.multiply(F),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,B.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===uo){if(X.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new On(s.x,s.y,{format:qs,type:ni,minFilter:bn,magFilter:bn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Li(s.x,s.y,ei),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Zi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe}else X.isPointLight?(B.map=new Ca(s.x),B.map.depthTexture=new Qo(s.x,ti)):(B.map=new On(s.x,s.y),B.map.depthTexture=new Li(s.x,s.y,ti)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Zi,this.type===wr?(B.map.depthTexture.compareFunction=O?uf:hf,B.map.depthTexture.minFilter=bn,B.map.depthTexture.magFilter=bn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,b);let K=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Q=0;Q<G;Q++){let ot=B.getCamera(Q);if(X.isPointLight){let q=B.camera,tt=B.matrix,lt=X.distance||q.far;lt!==q.far&&(q.far=lt,q.updateProjectionMatrix()),Aa.setFromMatrixPosition(X.matrixWorld),q.position.copy(Aa),bf.copy(q.position),bf.add(Ky[Q]),q.up.copy(jy[Q]),q.lookAt(bf),q.updateMatrixWorld(),tt.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Sm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Sm,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(Q);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(o)}n=B.getFrustum(Q),y(v,b,ot,X,K,this.type)}B.isPointLightShadow!==!0&&this.type===uo&&_(B,b),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(A,E,I)};function _(M,v){let b=t.update(m);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new On(s.x,s.y,{format:qs,type:ni}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,b,d,m,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,b,f,m,null)}function w(M,v,b,A){let E=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=E.uuid,D=v.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let W=z[D];W===void 0&&(W=E.clone(),z[D]=W,v.addEventListener("dispose",S)),E=W}if(E.visible=v.visible,E.wireframe=v.wireframe,A===uo?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:u[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=b}return E}function y(M,v,b,A,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===uo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let z=t.update(M),W=M.material;if(Array.isArray(W)){let X=z.groups;for(let B=0,F=X.length;B<F;B++){let O=X[B],G=W[O.materialIndex];if(G&&G.visible){let K=w(M,G,A,I);M.onBeforeShadow(i,M,v,b,z,K,O),i.renderBufferDirect(b,null,z,K,M,O),M.onAfterShadow(i,M,v,b,z,K,O)}}}else if(W.visible){let X=w(M,W,A,I);M.onBeforeShadow(i,M,v,b,z,X,null),i.renderBufferDirect(b,null,z,X,M,null),M.onAfterShadow(i,M,v,b,z,X,null)}}let D=M.children;for(let z=0,W=D.length;z<W;z++)y(D[z],v,b,A,E,I)}function S(M){M.target.removeEventListener("dispose",S);for(let b in c){let A=c[b],E=M.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function tM(i,t){function e(){let U=!1,et=new We,ht=null,vt=new We(0,0,0,0);return{setMask:function(Tt){ht!==Tt&&!U&&(i.colorMask(Tt,Tt,Tt,Tt),ht=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,It,te,ut,de){de===!0&&(Tt*=ut,It*=ut,te*=ut),et.set(Tt,It,te,ut),vt.equals(et)===!1&&(i.clearColor(Tt,It,te,ut),vt.copy(et))},reset:function(){U=!1,ht=null,vt.set(-1,0,0,0)}}}function n(){let U=!1,et=!1,ht=null,vt=null,Tt=null;return{setReversed:function(It){if(et!==It){let te=t.get("EXT_clip_control");It?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),et=It;let ut=Tt;Tt=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(It){It?at(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(It){ht!==It&&!U&&(i.depthMask(It),ht=It)},setFunc:function(It){if(et&&(It=Zp[It]),vt!==It){switch(It){case Cl:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Nl:i.depthFunc(i.GREATER);break;case Ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=It}},setLocked:function(It){U=It},setClear:function(It){Tt!==It&&(Tt=It,et&&(It=1-It),i.clearDepth(It))},reset:function(){U=!1,ht=null,vt=null,Tt=null,et=!1}}}function s(){let U=!1,et=null,ht=null,vt=null,Tt=null,It=null,te=null,ut=null,de=null;return{setTest:function(Xt){U||(Xt?at(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Xt){et!==Xt&&!U&&(i.stencilMask(Xt),et=Xt)},setFunc:function(Xt,Pt,pe){(ht!==Xt||vt!==Pt||Tt!==pe)&&(i.stencilFunc(Xt,Pt,pe),ht=Xt,vt=Pt,Tt=pe)},setOp:function(Xt,Pt,pe){(It!==Xt||te!==Pt||ut!==pe)&&(i.stencilOp(Xt,Pt,pe),It=Xt,te=Pt,ut=pe)},setLocked:function(Xt){U=Xt},setClear:function(Xt){de!==Xt&&(i.clearStencil(Xt),de=Xt)},reset:function(){U=!1,et=null,ht=null,vt=null,Tt=null,It=null,te=null,ut=null,de=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],m=null,g=!1,x=null,_=null,w=null,y=null,S=null,M=null,v=null,b=new Ut(0,0,0),A=0,E=!1,I=null,N=null,D=null,z=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,F=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=F>=2);let G=null,K={},Q=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),q=new We().fromArray(Q),tt=new We().fromArray(ot);function lt(U,et,ht,vt){let Tt=new Uint8Array(4),It=i.createTexture();i.bindTexture(U,It),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ht;te++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(et+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return It}let dt={};dt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(jr),ft(!1),Nt(Vu),at(i.CULL_FACE),mt(Er);function at(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function At(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function kt(U,et){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===et&&d[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),d[i.DRAW_FRAMEBUFFER]=et,d[i.READ_FRAMEBUFFER]=et,!0):d[U]===et?!1:(i.bindFramebuffer(U,et),d[U]=et,!0)}function Dt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function $t(U,et){let ht=p,vt=!1;if(U){ht=f.get(et),ht===void 0&&(ht=[],f.set(et,ht));let Tt=U.textures;if(ht.length!==Tt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let It=0,te=Tt.length;It<te;It++)ht[It]=i.COLOR_ATTACHMENT0+It;ht.length=Tt.length,vt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ht)}function Wt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let nt={[Tr]:i.FUNC_ADD,[xp]:i.FUNC_SUBTRACT,[vp]:i.FUNC_REVERSE_SUBTRACT};nt[_p]=i.MIN,nt[yp]=i.MAX;let pt={[Mp]:i.ZERO,[bp]:i.ONE,[Sp]:i.SRC_COLOR,[qu]:i.SRC_ALPHA,[Cp]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[Ep]:i.DST_ALPHA,[wp]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[Rp]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Pp]:i.ONE_MINUS_CONSTANT_COLOR,[Lp]:i.CONSTANT_ALPHA,[Dp]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(U,et,ht,vt,Tt,It,te,ut,de,Xt){if(U===Er){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(at(i.BLEND),g=!0),U!==gp){if(U!==x||Xt!==E){if((_!==Tr||S!==Tr)&&(i.blendEquation(i.FUNC_ADD),_=Tr,S=Tr),Xt)switch(U){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}w=null,y=null,M=null,v=null,b.set(0,0,0),A=0,x=U,E=Xt}return}Tt=Tt||et,It=It||ht,te=te||vt,(et!==_||Tt!==S)&&(i.blendEquationSeparate(nt[et],nt[Tt]),_=et,S=Tt),(ht!==w||vt!==y||It!==M||te!==v)&&(i.blendFuncSeparate(pt[ht],pt[vt],pt[It],pt[te]),w=ht,y=vt,M=It,v=te),(ut.equals(b)===!1||de!==A)&&(i.blendColor(ut.r,ut.g,ut.b,de),b.copy(ut),A=de),x=U,E=!1}function bt(U,et){U.side===rn?At(i.CULL_FACE):at(i.CULL_FACE);let ht=U.side===Sn;et&&(ht=!ht),ft(ht),U.blending===Ws&&U.transparent===!1?mt(Er):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let vt=U.stencilWrite;a.setTest(vt),vt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Nt(U){U!==dp?(at(i.CULL_FACE),U!==N&&(U===Vu?i.cullFace(i.BACK):U===pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),N=U}function Ct(U){U!==D&&(B&&i.lineWidth(U),D=U)}function ne(U,et,ht){U?(at(i.POLYGON_OFFSET_FILL),(z!==et||W!==ht)&&(z=et,W=ht,o.getReversed()&&(et=-et,ht=-ht),i.polygonOffset(et,ht))):At(i.POLYGON_OFFSET_FILL)}function qt(U){U?at(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function ae(U){U===void 0&&(U=i.TEXTURE0+X-1),G!==U&&(i.activeTexture(U),G=U)}function k(U,et,ht){ht===void 0&&(G===null?ht=i.TEXTURE0+X-1:ht=G);let vt=K[ht];vt===void 0&&(vt={type:void 0,texture:void 0},K[ht]=vt),(vt.type!==U||vt.texture!==et)&&(G!==ht&&(i.activeTexture(ht),G=ht),i.bindTexture(U,et||dt[U]),vt.type=U,vt.texture=et)}function ze(){let U=K[G];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function xt(){try{i.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function $(){try{i.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ct(){try{i.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function rt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function yt(U,et){u[U]!==et&&(i.pixelStorei(U,et),u[U]=et)}function St(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function it(U){tt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),tt.copy(U))}function st(U,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let vt=ht.get(U);vt===void 0&&(vt=i.getUniformBlockIndex(et,U.name),i.uniformBlockBinding(et,vt,vt),ht.set(U,vt))}function Mt(U,et,ht){let Tt=c.get(et).get(U);l[Tt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ht),l[Tt]=ht)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,K={},d={},l={},f=new WeakMap,p=[],m=null,g=!1,x=null,_=null,w=null,y=null,S=null,M=null,v=null,b=new Ut(0,0,0),A=0,E=!1,I=null,N=null,D=null,z=null,W=null,q.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:At,bindFramebuffer:kt,getBoundFramebuffer:Dt,drawBuffers:$t,useProgram:Wt,setBlending:mt,setMaterial:bt,setFlipSided:ft,setCullFace:Nt,setLineWidth:Ct,setPolygonOffset:ne,setScissorTest:qt,activeTexture:ae,bindTexture:k,unbindTexture:ze,compressedTexImage2D:ie,compressedTexImage3D:be,texImage2D:$,texImage3D:ct,pixelStorei:yt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:Mt,texStorage2D:P,texStorage3D:R,texSubImage2D:xt,texSubImage3D:Fe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:jt,scissor:St,viewport:it,reset:zt}}function eM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,m=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,R){return g?new OffscreenCanvas(P,R):Wo("canvas")}function _(P,R,$){let ct=1,rt=jt(P);if((rt.width>$||rt.height>$)&&(ct=$/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let yt=Math.floor(ct*rt.width),St=Math.floor(ct*rt.height);d===void 0&&(d=x(yt,St));let it=R?x(yt,St):d;return it.width=yt,it.height=St,it.getContext("2d").drawImage(P,0,0,yt,St),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+yt+"x"+St+")."),it}else return"data"in P&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function w(P){return P.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,R,$,ct,rt,yt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=R;if(R===i.RED&&($===i.FLOAT&&(it=i.R32F),$===i.HALF_FLOAT&&(it=i.R16F),$===i.UNSIGNED_BYTE&&(it=i.R8),$===i.UNSIGNED_SHORT&&St&&(it=St.R16_EXT),$===i.SHORT&&St&&(it=St.R16_SNORM_EXT)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.R8UI),$===i.UNSIGNED_SHORT&&(it=i.R16UI),$===i.UNSIGNED_INT&&(it=i.R32UI),$===i.BYTE&&(it=i.R8I),$===i.SHORT&&(it=i.R16I),$===i.INT&&(it=i.R32I)),R===i.RG&&($===i.FLOAT&&(it=i.RG32F),$===i.HALF_FLOAT&&(it=i.RG16F),$===i.UNSIGNED_BYTE&&(it=i.RG8),$===i.UNSIGNED_SHORT&&St&&(it=St.RG16_EXT),$===i.SHORT&&St&&(it=St.RG16_SNORM_EXT)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RG8UI),$===i.UNSIGNED_SHORT&&(it=i.RG16UI),$===i.UNSIGNED_INT&&(it=i.RG32UI),$===i.BYTE&&(it=i.RG8I),$===i.SHORT&&(it=i.RG16I),$===i.INT&&(it=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGB8UI),$===i.UNSIGNED_SHORT&&(it=i.RGB16UI),$===i.UNSIGNED_INT&&(it=i.RGB32UI),$===i.BYTE&&(it=i.RGB8I),$===i.SHORT&&(it=i.RGB16I),$===i.INT&&(it=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),$===i.UNSIGNED_INT&&(it=i.RGBA32UI),$===i.BYTE&&(it=i.RGBA8I),$===i.SHORT&&(it=i.RGBA16I),$===i.INT&&(it=i.RGBA32I)),R===i.RGB&&($===i.UNSIGNED_SHORT&&St&&(it=St.RGB16_EXT),$===i.SHORT&&St&&(it=St.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),R===i.RGBA){let st=yt?Vo:ye.getTransfer(rt);$===i.FLOAT&&(it=i.RGBA32F),$===i.HALF_FLOAT&&(it=i.RGBA16F),$===i.UNSIGNED_BYTE&&(it=st===Ie?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&St&&(it=St.RGBA16_EXT),$===i.SHORT&&St&&(it=St.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(P,R){let $;return P?R===null||R===ti||R===Ar?$=i.DEPTH24_STENCIL8:R===ei?$=i.DEPTH32F_STENCIL8:R===fo&&($=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ti||R===Ar?$=i.DEPTH_COMPONENT24:R===ei?$=i.DEPTH_COMPONENT32F:R===fo&&($=i.DEPTH_COMPONENT16),$}function b(P,R){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==bn?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function A(P){let R=new WeakRef(P);n.get(P).__ref=R,p.add(R),m.register(P,R,R)}function E(P){let R=n.get(P).__ref;R!==void 0&&(p.delete(R),m.unregister(R))}function I(P){D(P.target)}function N(P){z(P.target)}function D(P){P.removeEventListener("dispose",I),E(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function z(P){P.removeEventListener("dispose",N),E(P),F(P)}function W(){for(let P of p){let R=P.deref();R!==void 0&&(R.isRenderTarget===!0?z(R):D(R))}p.clear(),u.clear()}function X(P){let R=n.get(P);if(R.__webglInit===void 0)return;let $=P.source,ct=f.get($);if(ct){let rt=ct[R.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&B(P),Object.keys(ct).length===0&&f.delete($)}n.remove(P)}function B(P){let R=n.get(P);i.deleteTexture(R.__webglTexture);let $=P.source,ct=f.get($);delete ct[R.__cacheKey],o.memory.textures--}function F(P){let R=n.get(P);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&D($),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(R.__webglFramebuffer[rt]))for(let yt=0;yt<R.__webglFramebuffer[rt].length;yt++)i.deleteFramebuffer(R.__webglFramebuffer[rt][yt]);else i.deleteFramebuffer(R.__webglFramebuffer[rt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[rt])}else{if(Array.isArray(R.__webglFramebuffer))for(let rt=0;rt<R.__webglFramebuffer.length;rt++)i.deleteFramebuffer(R.__webglFramebuffer[rt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let rt=0;rt<R.__webglColorRenderbuffer.length;rt++)R.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[rt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ct=P.textures;for(let rt=0,yt=ct.length;rt<yt;rt++){let St=n.get(ct[rt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(P)}let O=0;function G(){O=0}function K(){return O}function Q(P){O=P}function ot(){let P=O;return P>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function q(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.mipmapsAutoUpdate),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function tt(P,R){let $=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let ct=P.image;if(ct===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt($,P,R);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function lt(P,R){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){mt($,P,R);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function dt(P,R){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){mt($,P,R);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function at(P,R){let $=n.get(P);if(P.version>0&&$.__version!==P.version){bt($,P,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let At={[pr]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},kt={[Qe]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[ef]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[zp]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Dt={[kp]:i.NEVER,[ff]:i.ALWAYS,[Hp]:i.LESS,[hf]:i.LEQUAL,[Gp]:i.EQUAL,[uf]:i.GEQUAL,[Vp]:i.GREATER,[Wp]:i.NOTEQUAL};function $t(P,R){let $=R.magFilter,ct=R.minFilter;if(R.type===ei&&R.format!==Zi&&R.format!==ns&&t.has("OES_texture_float_linear")===!1&&(($!==Qe||ct!==Qe&&ct!==uc)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Qe,ct=ct!==Qe&&ct!==bn&&R.mipmaps.length>0?uc:Qe),i.texParameteri(P,i.TEXTURE_WRAP_S,At[R.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,At[R.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,At[R.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,kt[$]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,kt[ct]),R.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qe||R.minFilter!==ef&&R.minFilter!==vs||R.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Wt(P,R){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",I),A(R));let ct=R.source,rt=f.get(ct);rt===void 0&&(rt={},f.set(ct,rt));let yt=q(R);if(yt!==P.__cacheKey){rt[yt]===void 0&&(rt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),rt[yt].usedTimes++;let St=rt[P.__cacheKey];St!==void 0&&(rt[P.__cacheKey].usedTimes--,St.usedTimes===0&&B(R)),P.__cacheKey=yt,P.__webglTexture=rt[yt].texture}return $}function nt(P,R,$){return Math.floor(Math.floor(P/$)/R)}function pt(P,R,$,ct){let yt=P.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,$,ct,R.data);else{yt.sort((zt,U)=>zt.start-U.start);let St=0;for(let zt=1;zt<yt.length;zt++){let U=yt[St],et=yt[zt],ht=U.start+U.count,vt=nt(et.start,R.width,4),Tt=nt(U.start,R.width,4);et.start<=ht+1&&vt===Tt&&nt(et.start+et.count-1,R.width,4)===vt?U.count=Math.max(U.count,et.start+et.count-U.start):(++St,yt[St]=et)}yt.length=St+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let zt=0,U=yt.length;zt<U;zt++){let et=yt[zt],ht=Math.floor(et.start/4),vt=Math.ceil(et.count/4),Tt=ht%R.width,It=Math.floor(ht/R.width),te=vt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Tt,It,te,ut,$,ct,R.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function mt(P,R,$){let ct=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=Wt(P,R),yt=R.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+$);let St=n.get(yt);if(yt.version!==St.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ut=ye.getPrimaries(ye.workingColorSpace),de=R.colorSpace===_s?null:ye.getPrimaries(R.colorSpace),Xt=R.colorSpace===_s||ut===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let st=_(R.image,!1,s.maxTextureSize);st=Ft(R,st);let Mt=r.convert(R.format,R.colorSpace),zt=r.convert(R.type),U=M(R.internalFormat,Mt,zt,R.normalized,R.colorSpace,R.isVideoTexture);$t(ct,R);let et,ht=R.mipmaps,vt=R.isVideoTexture!==!0,Tt=St.__version===void 0||rt===!0,It=yt.dataReady,te=b(R,st);if(R.isDepthTexture)U=v(R.format===ns,R.type),Tt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,U,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,U,st.width,st.height,0,Mt,zt,null));else if(R.isDataTexture)if(ht.length>0){vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,te,U,ht[0].width,ht[0].height);for(let ut=0,de=ht.length;ut<de;ut++)et=ht[ut],vt?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,Mt,zt,et.data):e.texImage2D(i.TEXTURE_2D,ut,U,et.width,et.height,0,Mt,zt,et.data);R.generateMipmaps=!1}else vt?(Tt&&e.texStorage2D(i.TEXTURE_2D,te,U,st.width,st.height),It&&pt(R,st,Mt,zt)):e.texImage2D(i.TEXTURE_2D,0,U,st.width,st.height,0,Mt,zt,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){vt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,U,ht[0].width,ht[0].height,st.depth);for(let ut=0,de=ht.length;ut<de;ut++)if(et=ht[ut],R.format!==Ni)if(Mt!==null)if(vt){if(It)if(R.layerUpdates.size>0){let Xt=yf(et.width,et.height,R.format,R.type);for(let Pt of R.layerUpdates){let pe=et.data.subarray(Pt*Xt/et.data.BYTES_PER_ELEMENT,(Pt+1)*Xt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Pt,et.width,et.height,1,Mt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,Mt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,U,et.width,et.height,st.depth,0,et.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,Mt,zt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,U,et.width,et.height,st.depth,0,Mt,zt,et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,te,U,ht[0].width,ht[0].height);for(let ut=0,de=ht.length;ut<de;ut++)et=ht[ut],R.format!==Ni?Mt!==null?vt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,Mt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,U,et.width,et.height,0,et.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,Mt,zt,et.data):e.texImage2D(i.TEXTURE_2D,ut,U,et.width,et.height,0,Mt,zt,et.data)}else if(R.isDataArrayTexture)if(vt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,U,st.width,st.height,st.depth),It)if(R.layerUpdates.size>0){let ut=yf(st.width,st.height,R.format,R.type);for(let de of R.layerUpdates){let Xt=st.data.subarray(de*ut/st.data.BYTES_PER_ELEMENT,(de+1)*ut/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,st.width,st.height,1,Mt,zt,Xt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,zt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,st.width,st.height,st.depth,0,Mt,zt,st.data);else if(R.isData3DTexture)vt?(Tt&&e.texStorage3D(i.TEXTURE_3D,te,U,st.width,st.height,st.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,zt,st.data)):e.texImage3D(i.TEXTURE_3D,0,U,st.width,st.height,st.depth,0,Mt,zt,st.data);else if(R.isFramebufferTexture){if(Tt)if(vt)e.texStorage2D(i.TEXTURE_2D,te,U,st.width,st.height);else{let ut=st.width,de=st.height;for(let Xt=0;Xt<te;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,U,ut,de,0,Mt,zt,null),ut>>=1,de>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ut){ut.appendChild(st),u.add(R),ut.onpaint=pe=>{let cn=pe.changedElements;for(let Si of u)cn.includes(Si.image)&&(Si.needsUpdate=!0)},ut.requestPaint();return}let de;try{de=ut.getElementImageDefaultSize(st)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ut.requestPaint();return}let Xt=Math.ceil(de.width),Pt=Math.ceil(de.height);if(Xt===0||Pt===0)return;(Tt||P.__width!==Xt||P.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Xt,P.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Xt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(vt&&Tt){let ut=jt(ht[0]);e.texStorage2D(i.TEXTURE_2D,te,U,ut.width,ut.height)}for(let ut=0,de=ht.length;ut<de;ut++)et=ht[ut],vt?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt,zt,et):e.texImage2D(i.TEXTURE_2D,ut,U,Mt,zt,et);R.generateMipmaps=!1}else if(vt){if(Tt){let ut=jt(st);e.texStorage2D(i.TEXTURE_2D,te,U,ut.width,ut.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,zt,st)}else e.texImage2D(i.TEXTURE_2D,0,U,Mt,zt,st);w(R)&&R.mipmapsAutoUpdate===!0&&y(ct),St.__version=yt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function bt(P,R,$){if(R.image.length!==6)return;let ct=Wt(P,R),rt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let yt=n.get(rt);if(rt.version!==yt.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let St=ye.getPrimaries(ye.workingColorSpace),it=R.colorSpace===_s?null:ye.getPrimaries(R.colorSpace),st=R.colorSpace===_s||St===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=R.isCompressedTexture||R.image[0].isCompressedTexture,zt=R.image[0]&&R.image[0].isDataTexture,U=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!zt?U[Pt]=_(R.image[Pt],!0,s.maxCubemapSize):U[Pt]=zt?R.image[Pt].image:R.image[Pt],U[Pt]=Ft(R,U[Pt]);let et=U[0],ht=r.convert(R.format,R.colorSpace),vt=r.convert(R.type),Tt=M(R.internalFormat,ht,vt,R.normalized,R.colorSpace),It=R.isVideoTexture!==!0,te=yt.__version===void 0||ct===!0,ut=rt.dataReady,de=b(R,et);$t(i.TEXTURE_CUBE_MAP,R);let Xt;if(R.isDepthTexture){if(Tt=v(R.format===ns,R.type),te)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,et.width,et.height,0,ht,vt,null)}else if(Mt){It&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Tt,et.width,et.height);for(let Pt=0;Pt<6;Pt++){Xt=U[Pt].mipmaps;for(let pe=0;pe<Xt.length;pe++){let cn=Xt[pe];R.format!==Ni?ht!==null?It?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,0,0,cn.width,cn.height,ht,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,Tt,cn.width,cn.height,0,cn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,0,0,cn.width,cn.height,ht,vt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe,Tt,cn.width,cn.height,0,ht,vt,cn.data)}}}else{if(Xt=R.mipmaps,It&&te){Xt.length>0&&de++;let Pt=jt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Tt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(zt){It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,U[Pt].width,U[Pt].height,ht,vt,U[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,U[Pt].width,U[Pt].height,0,ht,vt,U[Pt].data);for(let pe=0;pe<Xt.length;pe++){let Si=Xt[pe].image[Pt].image;It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,0,0,Si.width,Si.height,ht,vt,Si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,Tt,Si.width,Si.height,0,ht,vt,Si.data)}}else{It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ht,vt,U[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,ht,vt,U[Pt]);for(let pe=0;pe<Xt.length;pe++){let cn=Xt[pe];It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,0,0,ht,vt,cn.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,pe+1,Tt,ht,vt,cn.image[Pt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),yt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ft(P,R,$,ct,rt,yt){let St=r.convert($.format,$.colorSpace),it=r.convert($.type),st=M($.internalFormat,St,it,$.normalized,$.colorSpace),Mt=n.get(R),zt=n.get($);if(zt.__renderTarget=R,!Mt.__hasExternalTextures){let U=Math.max(1,R.width>>yt),et=Math.max(1,R.height>>yt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,yt,st,U,et,R.depth,0,St,it,null):e.texImage2D(rt,yt,st,U,et,0,St,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),xt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,zt.__webglTexture,0,be(R)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,zt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(P,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),R.depthBuffer){let ct=R.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,yt=v(R.stencilBuffer,rt),St=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),yt,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),yt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,yt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let ct=R.textures;for(let rt=0;rt<ct.length;rt++){let yt=ct[rt],St=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),st=M(yt.internalFormat,St,it,yt.normalized,yt.colorSpace);xt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),st,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),st,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,st,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(P,R,$){let ct=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(R.depthTexture);rt.__renderTarget=R;let yt=ct?R.depthTexture.image[0]:R.depthTexture.image;(!rt.__webglTexture||yt.width!==R.width||yt.height!==R.height)&&(yt.width=R.width,yt.height=R.height,R.depthTexture.needsUpdate=!0),ct?at(R.depthTexture,0):tt(R.depthTexture,0);let St=rt.__webglTexture,it=be(R),st=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Mt=R.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Zi)xt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else if(R.depthTexture.format===ns)xt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(P){let R=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ct){let rt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),R.__depthDisposeCallback=rt}R.__boundDepthTexture=ct}if(P.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let ct=0;ct<6;ct++)Ct(R.__webglFramebuffer[ct],P,ct);else P.texture.mipmaps.length>0?Ct(R.__webglFramebuffer[0],P,0):Ct(R.__webglFramebuffer,P,0);else if($){R.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ct]),R.__webglDepthbuffer[ct]===void 0)R.__webglDepthbuffer[ct]=i.createRenderbuffer(),Nt(R.__webglDepthbuffer[ct],P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=R.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,yt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Nt(R.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(P,R,$){let ct=n.get(P);R!==void 0&&ft(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ne(P)}function ae(P){let R=P.texture,$=n.get(P),ct=n.get(R);P.addEventListener("dispose",N),A(P);let rt=P.textures,yt=P.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=R.version,o.memory.textures++),yt){$.__webglFramebuffer=[];for(let it=0;it<6;it++)if(R.mipmaps.length>0){$.__webglFramebuffer[it]=[];for(let st=0;st<R.mipmaps.length;st++)$.__webglFramebuffer[it][st]=i.createFramebuffer()}else $.__webglFramebuffer[it]=i.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let it=0;it<R.mipmaps.length;it++)$.__webglFramebuffer[it]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(St)for(let it=0,st=rt.length;it<st;it++){let Mt=n.get(rt[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];$.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[it]);let Mt=r.convert(st.format,st.colorSpace),zt=r.convert(st.type),U=M(st.internalFormat,Mt,zt,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),et=be(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,$.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),$t(i.TEXTURE_CUBE_MAP,R);for(let it=0;it<6;it++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)ft($.__webglFramebuffer[it][st],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else ft($.__webglFramebuffer[it],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(R)?y(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(St){for(let it=0,st=rt.length;it<st;it++){let Mt=rt[it],zt=n.get(Mt),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,zt.__webglTexture),$t(U,Mt),ft($.__webglFramebuffer,P,Mt,i.COLOR_ATTACHMENT0+it,U,0),w(Mt)&&y(U)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),$t(it,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)ft($.__webglFramebuffer[st],P,R,i.COLOR_ATTACHMENT0,it,st);else ft($.__webglFramebuffer,P,R,i.COLOR_ATTACHMENT0,it,0);w(R)?y(it):R.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ne(P)}function k(P){let R=P.textures;for(let $=0,ct=R.length;$<ct;$++){let rt=R[$];if(w(rt)&&rt.mipmapsAutoUpdate===!0){let yt=S(P),St=n.get(rt).__webglTexture;e.bindTexture(yt,St),y(yt),e.unbindTexture()}}}let ze=[];function ie(P){if(P.samples>0){if(xt(P)===!1){let R=P.textures,$=P.width,ct=P.height,rt=i.COLOR_BUFFER_BIT,yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),it=R.length>1;if(it)for(let Mt=0;Mt<R.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<R.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let zt=n.get(R[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,rt,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ze.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<R.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let zt=n.get(R[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let R=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function be(P){return Math.min(s.maxSamples,P.samples)}function xt(P){let R=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Fe(P){let R=o.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function Ft(P,R){let $=P.colorSpace,ct=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==zs&&$!==_s&&(ye.getTransfer($)===Ie?(ct!==Ni||rt!==Xn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",$)),R}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=Q,this.setTexture2D=tt,this.setTexture2DArray=lt,this.setTexture3D=dt,this.setTextureCube=at,this.rebindTextures=qt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xt,this.dispose=W}function nM(i,t){function e(n,s=_s){let r,o=ye.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===lf)return i.RGB;if(n===Ni)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===ba||n===Sa)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===yc||n===Mc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===wa||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===wc)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===zc||n===Fc||n===Oc||n===Bc||n===kc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===Ea||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pf=class extends Ji{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<"u",g=new If,x={},_=e.getContextAttributes(),w=null,y=null,S=[],M=[],v=new gt,b=null,A=null,E=new In;E.viewport=new We;let I=new In;I.viewport=new We;let N=[E,I],D=new cc,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=S[q];return tt===void 0&&(tt=new no,S[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=S[q];return tt===void 0&&(tt=new no,S[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=S[q];return tt===void 0&&(tt=new no,S[q]=tt),tt.getHandSpace()};function X(q){let tt=M.indexOf(q.inputSource);if(tt===-1)return;let lt=S[tt];lt!==void 0&&(lt.update(q.inputSource,q.frame,c||o),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",F);for(let q=0;q<S.length;q++){let tt=M[q];tt!==null&&(M[q]=null,S[q].disconnect(tt))}z=null,W=null,g.reset();for(let q in x)delete x[q];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,y=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,dt=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?ns:Zi,dt=_.stencil?Ar:ti);let At={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new On(d.textureWidth,d.textureHeight,{format:Ni,type:Xn,depthTexture:new Li(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new On(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(q){for(let tt=0;tt<q.removed.length;tt++){let lt=q.removed[tt],dt=M.indexOf(lt);dt>=0&&(M[dt]=null,S[dt].disconnect(lt))}for(let tt=0;tt<q.added.length;tt++){let lt=q.added[tt],dt=M.indexOf(lt);if(dt===-1){for(let At=0;At<S.length;At++)if(At>=M.length){M.push(lt),dt=At;break}else if(M[At]===null){M[At]=lt,dt=At;break}if(dt===-1)break}let at=S[dt];at&&at.connect(lt)}}function O(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,lt=q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),D.near=I.near=E.near=tt,D.far=I.far=E.far=lt,(z!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,W=D.far),D.layers.mask=q.layers.mask|6,E.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let dt=q.parent,at=D.cameras;O(D,dt);for(let At=0;At<at.length;At++)O(at[At],dt);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),G(q,D,dt)};function G(q,tt,lt){lt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return x[q]};let K=null;function Q(q,tt){if(h=tt.getViewerPose(c||o),p=tt,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let dt=!1;lt.length!==D.cameras.length&&(D.cameras.length=0,dt=!0);for(let Dt=0;Dt<lt.length;Dt++){let $t=lt[Dt],Wt=null;if(f!==null)Wt=f.getViewport($t);else{let pt=u.getViewSubImage(d,$t);Wt=pt.viewport,Dt===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let nt=N[Dt];nt===void 0&&(nt=new In,nt.layers.enable(Dt),nt.viewport=new We,N[Dt]=nt),nt.matrix.fromArray($t.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray($t.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Dt===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),dt===!0&&D.cameras.push(nt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let Dt=u.getDepthInformation(lt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(at&&at.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let Dt=0;Dt<lt.length;Dt++){let $t=lt[Dt].camera;if($t){let Wt=x[$t];Wt||(Wt=new ta,x[$t]=Wt);let nt=u.getCameraImage($t);Wt.sourceTexture=nt}}}}for(let lt=0;lt<S.length;lt++){let dt=M[lt],at=S[lt];dt!==null&&at!==void 0&&at.update(dt,tt,c||o)}K&&K(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let ot=new wm;ot.setAnimationLoop(Q),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},rM=new Se,Nm=new le;Nm.set(-1,0,0,0,1,0,0,0,1);function oM(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,xf(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,w,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Sn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Sn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),w=_.envMap,y=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Nm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=w*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function aM(i,t,e,n){let s={},r={};function o(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,w){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let S=w.program;n.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,v=y.length;M<v;M++){let b=y[M];if(Array.isArray(b))for(let A=0,E=b.length;A<E;A++)h(b[A],M,A,S);else h(b,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,y,S){if(d(_,w,y,S)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let A=0;A<v.length;A++){let E=v[A],I=m(E,!0);u(E,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function u(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function d(_,w,y,S){let M=_.value,v=w+"_"+y;if(Array.isArray(M)){S[v]===void 0&&(S[v]=[]);let b=S[v],A=!1;for(let E=0;E<M.length;E++)f(M[E],b,E)===!0&&(A=!0);return A}return f(M,S,v)}function f(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let S=w[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let w=_.uniforms,y=0,S=16;for(let v=0,b=w.length;v<b;v++){let A=Array.isArray(w[v])?w[v]:[w[v]];for(let E=0,I=A.length;E<I;E++){let N=A[E],D=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(w[v])||Array.isArray(N.value),W=y;for(let B=0,F=D.length;B<F;B++){let O=D[B],G=m(O,z),K=y%S,Q=K%G.boundary,ot=K+Q;y+=Q,ot!==0&&S-ot<G.storage&&(y+=S-ot),B===0&&(W=y),y+=G.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((y-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function m(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let w=_.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var lM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function cM(){return is===null&&(is=new Ko(lM,16,16,qs,ni),is.name="DFG_LUT",is.minFilter=bn,is.magFilter=bn,is.wrapS=Yi,is.wrapT=Yi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var eh=class{constructor(t={}){let{canvas:e=qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=f,g=new Set([vc,xc,gc]),x=new Set([Xn,ti,fo,Ar,dc,pc]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,v=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,D=null,z=null,W=null;this._outputColorSpace=vn;let X=0,B=0,F=null,O=-1,G=null,K=new We,Q=new We,ot=null,q=new Ut(0),tt=0,lt=e.width,dt=e.height,at=1,At=null,kt=null,Dt=new We(0,0,lt,dt),$t=new We(0,0,lt,dt),Wt=!1,nt=new Fs,pt=new Hl,mt=!1,bt=!1,ft=new Se,Nt=new H,Ct=new We,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ae(){return F===null?at:1}let k=n;function ze(C,V){return e.getContext(C,V)}let ie,be,xt,Fe,Ft,jt,P,R,$,ct,rt,yt,St,it,st,Mt,zt,U,et,ht,vt,Tt,It;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),k===null){let V="webgl2";if(k=ze(V,C),k===null)throw ze(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(C){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Qt("WebGLRenderer: "+C.message),C}function te(){ie=new y_(k),ie.init(),vt=new nM(k,ie),be=new c_(k,ie,t,vt),xt=new tM(k,ie),be.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),D=k.createFramebuffer(),z=k.createFramebuffer(),W=k.createFramebuffer(),Fe=new S_(k),Ft=new ky,jt=new eM(k,ie,xt,Ft,be,vt,Fe),P=new __(E),R=new b1(k),Tt=new a_(k,R),$=new M_(k,R,Fe,Tt),ct=new E_(k,$,R,Tt,Fe),U=new w_(k,be,jt),st=new h_(Ft),rt=new By(E,P,ie,be,Tt,st),yt=new oM(E,Ft),St=new Gy,it=new $y(ie),zt=new o_(E,P,xt,ct,p,l),Mt=new Qy(E,ct,be),It=new aM(k,Fe,be,xt),et=new l_(k,ie,Fe),ht=new b_(k,ie,Fe),Fe.programs=rt.programs,E.capabilities=be,E.extensions=ie,E.properties=Ft,E.renderLists=St,E.shadowMap=Mt,E.state=xt,E.info=Fe}m!==Xn&&(A=new A_(m,e.width,e.height,a,s,r));let ut=new Pf(E,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(C){C===void 0||C===at||(at=C,this.setSize(lt,dt,!1))},this.getSize=function(C){return C.set(lt,dt)},this.setSize=function(C,V,j=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=C,dt=V,e.width=Math.floor(C*at),e.height=Math.floor(V*at),j===!0&&(e.style.width=C+"px",e.style.height=V+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(lt*at,dt*at).floor()},this.setDrawingBufferSize=function(C,V,j){lt=C,dt=V,at=j,e.width=Math.floor(C*j),e.height=Math.floor(V*j),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(m===Xn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(K)},this.getViewport=function(C){return C.copy(Dt)},this.setViewport=function(C,V,j,Z){C.isVector4?Dt.set(C.x,C.y,C.z,C.w):Dt.set(C,V,j,Z),xt.viewport(K.copy(Dt).multiplyScalar(ae()).round())},this.getScissor=function(C){return C.copy($t)},this.setScissor=function(C,V,j,Z){C.isVector4?$t.set(C.x,C.y,C.z,C.w):$t.set(C,V,j,Z),xt.scissor(Q.copy($t).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){xt.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){At=C},this.setTransparentSort=function(C){kt=C},this.getClearColor=function(C){return C.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,j=!0){let Z=0;if(C){let J=!1;if(F!==null){let wt=F.texture.format;J=g.has(wt)}if(J){let wt=F.texture.type,Ot=x.has(wt),Et=zt.getClearColor(),Lt=zt.getClearAlpha(),Zt=Et.r,se=Et.g,_e=Et.b;Ot?(_[0]=Zt,_[1]=se,_[2]=_e,_[3]=Lt,k.clearBufferuiv(k.COLOR,0,_)):(w[0]=Zt,w[1]=se,w[2]=_e,w[3]=Lt,k.clearBufferiv(k.COLOR,0,w))}else Z|=k.COLOR_BUFFER_BIT}V&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),A!==null&&A.dispose(),zt.dispose(),St.dispose(),it.dispose(),jt.dispose(),Ft.dispose(),P.dispose(),ct.dispose(),$.dispose(),Tt.dispose(),It.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",xd),ut.removeEventListener("sessionend",vd),or.stop()};function de(C){C.preventDefault(),pf("WebGLRenderer: Context Lost."),I=!0}function Xt(){pf("WebGLRenderer: Context Restored."),I=!1;let C=Fe.autoReset,V=Mt.enabled,j=Mt.autoUpdate,Z=Mt.needsUpdate,J=Mt.type;te(),Fe.autoReset=C,Mt.enabled=V,Mt.autoUpdate=j,Mt.needsUpdate=Z,Mt.type=J}function Pt(C){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pe(C){let V=C.target;V.removeEventListener("dispose",pe),cn(V)}function cn(C){Si(C),Ft.remove(C)}function Si(C){let V=Ft.get(C).programs;V!==void 0&&(V.forEach(function(j){rt.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,Z,J,wt){V===null&&(V=ne);let Ot=J.isMesh&&J.matrixWorld.determinantAffine()<0,Et=og(C,V,j,Z,J);xt.setMaterial(Z,Ot);let Lt=j.index,Zt=1;if(Z.wireframe===!0){if(Lt=$.getWireframeAttribute(j),Lt===void 0)return;Zt=2}let se=j.drawRange,_e=j.attributes.position,Gt=se.start*Zt,xe=(se.start+se.count)*Zt;wt!==null&&(Gt=Math.max(Gt,wt.start*Zt),xe=Math.min(xe,(wt.start+wt.count)*Zt)),Lt!==null?(Gt=Math.max(Gt,0),xe=Math.min(xe,Lt.count)):_e!=null&&(Gt=Math.max(Gt,0),xe=Math.min(xe,_e.count));let nn=xe-Gt;if(nn<0||nn===1/0)return;Tt.setup(J,Z,Et,j,Lt);let Ve,ke=et;if(Lt!==null&&(Ve=R.get(Lt),ke=ht,ke.setIndex(Ve)),J.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*ae()),ke.setMode(k.LINES)):ke.setMode(k.TRIANGLES);else if(J.isLine){let Tn=Z.linewidth;Tn===void 0&&(Tn=1),xt.setLineWidth(Tn*ae()),J.isLineSegments?ke.setMode(k.LINES):J.isLineLoop?ke.setMode(k.LINE_LOOP):ke.setMode(k.LINE_STRIP)}else J.isPoints?ke.setMode(k.POINTS):J.isSprite&&ke.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ke.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Tn=J._multiDrawStarts,Bt=J._multiDrawCounts,zn=J._multiDrawCount,Ce=Lt?R.get(Lt).bytesPerElement:1,ar=Ft.get(Z).currentProgram.getUniforms();for(let An=0;An<zn;An++)ar.setValue(k,"_gl_DrawID",An),ke.render(Tn[An]/Ce,Bt[An])}else if(J.isInstancedMesh)ke.renderInstances(Gt,nn,J.count);else if(j.isInstancedBufferGeometry){let Tn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Bt=Math.min(j.instanceCount,Tn);ke.renderInstances(Gt,nn,Bt)}else ke.render(Gt,nn)};function gd(C,V,j,Z){N!==null&&C.isNodeMaterial&&N.setObject(Z,C),mt===!0&&st.setState(C,j,!1),C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,Po(C,V,Z),C.side=Vs,C.needsUpdate=!0,Po(C,V,Z),C.side=rn):Po(C,V,Z)}this.compile=function(C,V,j=null){j===null&&(j=C),N!==null&&N.renderStart(C,V,j),M=it.get(j),M.init(V),b.push(M),j.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),C!==j&&C.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),bt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,bt),mt===!0&&st.setGlobalState(this.clippingPlanes,V),N!==null&&Mt.render(M.state.shadowsArray,j,V);let Z=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let wt=J.material;if(wt)if(Array.isArray(wt))for(let Ot=0;Ot<wt.length;Ot++){let Et=wt[Ot];gd(Et,j,V,J),Z.add(Et)}else gd(wt,j,V,J),Z.add(wt)}),M=b.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(C,V,j=null){let Z=this.compile(C,V,j);return new Promise(J=>{function wt(){if(Z.forEach(function(Ot){let Lt=Ft.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(Ot)}),Z.size===0){J(C);return}setTimeout(wt,10)}ie.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let tu=null;function sg(C){tu&&tu(C)}function xd(){or.stop()}function vd(){or.start()}let or=new wm;or.setAnimationLoop(sg),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(C){tu=C,ut.setAnimationLoop(C),C===null?or.stop():or.start()},ut.addEventListener("sessionstart",xd),ut.addEventListener("sessionend",vd),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(C,V);let j=ut.enabled===!0&&ut.isPresenting===!0,Z=A!==null&&(F===null||j)&&A.begin(E,F);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,V,F),M=it.get(C,b.length),M.init(V),M.state.textureUnits=jt.getTextureUnits(),b.push(M),ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?pt.setFromArrayCamera(V):nt.setFromProjectionMatrix(ft,di,V.reversedDepth),bt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,bt),S=St.get(C,v.length),S.init(),v.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ot=E.xr.getDepthSensingMesh();Ot!==null&&eu(Ot,V,-1/0,E.sortObjects)}eu(C,V,0,E.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),E.sortObjects===!0&&S.sort(At,kt),qt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,qt&&zt.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),mt===!0&&st.beginShadows();let J=M.state.shadowsArray;if(Mt.render(J,C,V),mt===!0&&st.endShadows(),(Z&&A.hasRenderPass())===!1){let Ot=S.opaque,Et=S.transmissive;if(M.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(Et.length>0)for(let Zt=0,se=Lt.length;Zt<se;Zt++){let _e=Lt[Zt];yd(Ot,Et,C,_e)}qt&&zt.render(C);for(let Zt=0,se=Lt.length;Zt<se;Zt++){let _e=Lt[Zt];_d(S,C,_e,_e.viewport)}}else Et.length>0&&yd(Ot,Et,C,V),qt&&zt.render(C),_d(S,C,V)}F!==null&&B===0&&(jt.updateMultisampleRenderTarget(F),jt.updateRenderTargetMipmap(F)),Z&&A.end(E),C.isScene===!0&&C.onAfterRender(E,C,V),Tt.resetDefaultState(),O=-1,G=null,b.pop(),b.length>0?(M=b[b.length-1],jt.setTextureUnits(M.state.textureUnits),mt===!0&&st.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,N!==null&&N.renderEnd()};function eu(C,V,j,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Ot=V.isArrayCamera?pt:nt;if(!C.frustumCulled||C.intersectsFrustum(Ot)){Z&&Ct.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ft);let Et=ct.update(C),Lt=C.material;Lt.visible&&S.push(C,Et,Lt,j,Ct.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Ot=V.isArrayCamera?pt:nt;if(!C.frustumCulled||C.intersectsFrustum(Ot)){let Et=ct.update(C),Lt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ct.copy(C.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ct.copy(Et.boundingSphere.center)),Ct.applyMatrix4(C.matrixWorld).applyMatrix4(ft)),Array.isArray(Lt)){let Zt=Et.groups;for(let se=0,_e=Zt.length;se<_e;se++){let Gt=Zt[se],xe=Lt[Gt.materialIndex];xe&&xe.visible&&S.push(C,Et,xe,j,Ct.z,Gt,V)}}else Lt.visible&&S.push(C,Et,Lt,j,Ct.z,null,V)}}}let wt=C.children;for(let Ot=0,Et=wt.length;Ot<Et;Ot++)eu(wt[Ot],V,j,Z)}function _d(C,V,j,Z){let{opaque:J,transmissive:wt,transparent:Ot}=C;M.setupLightsView(j),mt===!0&&st.setGlobalState(E.clippingPlanes,j),Z&&xt.viewport(K.copy(Z)),J.length>0&&Ya(J,V,j),wt.length>0&&Ya(wt,V,j),Ot.length>0&&Ya(Ot,V,j),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function yd(C,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Gt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new On(1,1,{generateMipmaps:!0,type:Gt?ni:Xn,minFilter:vs,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let wt=M.state.transmissionRenderTarget[Z.id],Ot=Z.viewport||K;wt.setSize(Ot.z*E.transmissionResolutionScale,Ot.w*E.transmissionResolutionScale);let Et=E.getRenderTarget(),Lt=E.getActiveCubeFace(),Zt=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(q),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),qt&&zt.render(j);let se=E.toneMapping;E.toneMapping=es;let _e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),mt===!0&&st.setGlobalState(E.clippingPlanes,Z),Ya(C,j,Z),jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let xe=0,nn=V.length;xe<nn;xe++){let Ve=V[xe],{object:ke,geometry:Tn,material:Bt,group:zn}=Ve;if(Bt.side===rn&&ke.layers.test(Z.layers)){let Ce=Bt.side;Bt.side=Sn,Bt.needsUpdate=!0,Md(ke,j,Z,Tn,Bt,zn),Bt.side=Ce,Bt.needsUpdate=!0,Gt=!0}}Gt===!0&&(jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt))}E.setRenderTarget(Et,Lt,Zt),E.setClearColor(q,tt),_e!==void 0&&(Z.viewport=_e),E.toneMapping=se}function Ya(C,V,j){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,wt=C.length;J<wt;J++){let Ot=C[J],{object:Et,geometry:Lt,group:Zt}=Ot,se=Ot.material;se.allowOverride===!0&&Z!==null&&(se=Z),Et.layers.test(j.layers)&&Md(Et,V,j,Lt,se,Zt)}}function Md(C,V,j,Z,J,wt){N!==null&&J.isNodeMaterial&&N.setObject(C,J),C.onBeforeRender(E,V,j,Z,J,wt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(E,V,j,Z,C,wt),J.transparent===!0&&J.side===rn&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,E.renderBufferDirect(j,V,Z,J,C,wt),J.side=Vs,J.needsUpdate=!0,E.renderBufferDirect(j,V,Z,J,C,wt),J.side=rn):E.renderBufferDirect(j,V,Z,J,C,wt),C.onAfterRender(E,V,j,Z,J,wt)}function bd(C){let V=0;for(let j of C)j.texture!==null&&V++;return V}function Po(C,V,j){V.isScene!==!0&&(V=ne);let Z=Ft.get(C),J=M.state.lights,wt=M.state.shadowsArray,Ot=J.state.version,Et=rt.getParameters(C,J.state,wt,V,j,M.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(Et),Zt=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let se=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=P.get(C.envMap||Z.environment,se),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",pe),Zt=new Map,Z.programs=Zt,Z.programVariants=new Map);let _e=Zt.get(Lt);if(_e!==void 0){if(Z.currentProgram===_e&&Z.lightsStateVersion===Ot)return wd(C,Et),_e}else Et.uniforms=rt.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,j,Et),C.onBeforeCompile(Et,E),_e=rt.acquireProgram(Et,Lt),Zt.set(Lt,_e),Z.uniforms=Et.uniforms;let Gt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Gt.clippingPlanes=st.uniform),wd(C,Et),Z.needsLights=lg(C),Z.lightsStateVersion=Ot,Z.needsLights&&(Gt.ambientLightColor.value=J.state.ambient,Gt.sunLights.value=J.state.sun,Gt.sunLightShadows.value=J.state.sunShadow,Gt.directionalLights.value=J.state.directional,Gt.directionalLightShadows.value=J.state.directionalShadow,Gt.spotLights.value=J.state.spot,Gt.spotLightShadows.value=J.state.spotShadow,Gt.rectAreaLights.value=J.state.rectArea,Gt.ltc_1.value=J.state.rectAreaLTC1,Gt.ltc_2.value=J.state.rectAreaLTC2,Gt.pointLights.value=J.state.point,Gt.pointLightShadows.value=J.state.pointShadow,Gt.hemisphereLights.value=J.state.hemi,Gt.sunShadowMatrix.value=J.state.sunShadowMatrix,Gt.sunShadowCascade.value=J.state.sunShadowCascade,Gt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Gt.spotLightMatrix.value=J.state.spotLightMatrix,Gt.spotLightMap.value=J.state.spotLightMap,Gt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=bd(M.state.lightProbeGridArray),Z.currentProgram=_e,Z.uniformsList=null,_e}function rg(C,V,j,Z,J){let wt=Ft.get(C),Ot=wt.currentProgram.id+","+Z+","+J,Et=wt.programVariants.get(Ot);return Et===void 0?(Et=Po(C,V,j),wt.programVariants.set(Ot,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=Z,wt.toneMapping=J),Et}function Sd(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=mo.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function wd(C,V){let j=Ft.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function og(C,V,j,Z,J){V.isScene!==!0&&(V=ne),jt.resetTextureUnits();let wt=V.fog,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Et=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ye.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Zt=P.get(Z.envMap||Ot,Lt),se=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,_e=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Gt=!!j.morphAttributes.position,xe=!!j.morphAttributes.normal,nn=!!j.morphAttributes.color,Ve=es;Z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ve=E.toneMapping);let ke=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tn=ke!==void 0?ke.length:0,Bt=Ft.get(Z),zn=M.state.lights;if(mt===!0&&(bt===!0||C!==G)){let qe=C===G&&Z.id===O;st.setState(Z,C,qe)}let Ce=!1,ar=!1;Z.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==zn.state.version||J.isBatchedMesh&&Bt.batching===!1||!J.isBatchedMesh&&Bt.batching===!0||J.isBatchedMesh&&Bt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Bt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Bt.instancing===!1||!J.isInstancedMesh&&Bt.instancing===!0||J.isSkinnedMesh&&Bt.skinning===!1||!J.isSkinnedMesh&&Bt.skinning===!0||J.isInstancedMesh&&Bt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Bt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Bt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Bt.instancingMorph===!1&&J.morphTexture!==null||Bt.envMap!==Zt||Z.fog===!0&&Bt.fog!==wt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==st.numPlanes||Bt.numIntersection!==st.numIntersection)||Bt.vertexAlphas!==se||Bt.vertexTangents!==_e||Bt.morphTargets!==Gt||Bt.morphNormals!==xe||Bt.morphColors!==nn||Bt.morphTargetsCount!==Tn||Bt.numLightProbeGrids!==bd(M.state.lightProbeGridArray)?Ce=!0:(Bt.outputColorSpace!==Et||Bt.toneMapping!==Ve)&&(ar=!0):(Ce=!0,Bt.__version=Z.version);let An=Bt.currentProgram;(Ce===!0||ar===!0)&&(An=ar===!0?rg(Z,V,J,Et,Ve):Po(Z,V,J),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,An,Bt));let $a=!1,Ps=!1,lr=!1,we=An.getUniforms(),xn=Bt.uniforms;if(xt.useProgram(An.program)&&($a=!0,Ps=!0,lr=!0),Z.id!==O&&(O=Z.id,Ps=!0),$a||G!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(k,"projectionMatrix",C.projectionMatrix),we.setValue(k,"viewMatrix",C.matrixWorldInverse);let un=we.map.cameraPosition;un!==void 0&&un.setValue(k,Nt.setFromMatrixPosition(C.matrixWorld)),be.logarithmicDepthBuffer&&we.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&we.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,Ps=!0,lr=!0)}if(Bt.needsLights&&(zn.state.sunShadowMap.length>0&&we.setValue(k,"sunShadowMap",zn.state.sunShadowMap,jt),zn.state.directionalShadowMap.length>0&&we.setValue(k,"directionalShadowMap",zn.state.directionalShadowMap,jt),zn.state.spotShadowMap.length>0&&we.setValue(k,"spotShadowMap",zn.state.spotShadowMap,jt),zn.state.pointShadowMap.length>0&&we.setValue(k,"pointShadowMap",zn.state.pointShadowMap,jt)),J.isSkinnedMesh){we.setOptional(k,J,"bindMatrix"),we.setOptional(k,J,"bindMatrixInverse");let qe=J.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),we.setValue(k,"boneTexture",qe.boneTexture,jt))}J.isBatchedMesh&&(we.setOptional(k,J,"batchingTexture"),we.setValue(k,"batchingTexture",J._matricesTexture,jt),we.setOptional(k,J,"batchingIdTexture"),we.setValue(k,"batchingIdTexture",J._indirectTexture,jt),we.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&we.setValue(k,"batchingColorTexture",J._colorsTexture,jt));let wi=j.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&U.update(J,j,An),(Ps||Bt.receiveShadow!==J.receiveShadow)&&(Bt.receiveShadow=J.receiveShadow,we.setValue(k,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(xn.envMapIntensity.value=V.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=cM()),Ps){if(we.setValue(k,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&ag(xn,lr),wt&&Z.fog===!0&&yt.refreshFogUniforms(xn,wt),yt.refreshMaterialUniforms(xn,Z,at,dt,M.state.transmissionRenderTarget[C.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let qe=y,un=0;for(let Wi of M.state.lightProbeGridArray)Wi.texture!==null&&(qe.textures[un]=Wi.texture,qe.min[un]=Wi.boundingBox.min,qe.max[un]=Wi.boundingBox.max,qe.resolution[un]=Wi.resolution,qe.intensity[un]=Wi.intensity,un++);for(let Wi in qe)qe[Wi].length=un;xn.probesSH.value=qe.textures,xn.probesMin.value=qe.min,xn.probesMax.value=qe.max,xn.probesResolution.value=qe.resolution,xn.probesIntensity.value=qe.intensity}mo.upload(k,Sd(Bt),xn,jt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(mo.upload(k,Sd(Bt),xn,jt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&we.setValue(k,"center",J.center),we.setValue(k,"modelViewMatrix",J.modelViewMatrix),we.setValue(k,"normalMatrix",J.normalMatrix),we.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let qe=Z.uniformsGroups;for(let un=0,Wi=qe.length;un<Wi;un++){let Td=qe[un];It.update(Td,An),It.bind(Td,An)}}return An}function ag(C,V){C.ambientLightColor.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function lg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,V,j){let Z=Ft.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ft.get(C.texture).__webglTexture=V,Ft.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let j=Ft.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,j=0){F=C,X=V,B=j;let Z=null,J=!1,wt=!1;if(C){let Et=Ft.get(C);if(Et.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(k.FRAMEBUFFER,Et.__webglFramebuffer),K.copy(C.viewport),Q.copy(C.scissor),ot=C.scissorTest,xt.viewport(K),xt.scissor(Q),xt.setScissorTest(ot),O=-1;return}else if(Et.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(Et.__hasExternalTextures)jt.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let se=C.depthTexture;if(Et.__boundDepthTexture!==se){if(se!==null&&Ft.has(se)&&(C.width!==se.image.width||C.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(wt=!0);let Zt=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[V])?Z=Zt[V][j]:Z=Zt[V],J=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?Z=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?Z=Zt[j]:Z=Zt,K.copy(C.viewport),Q.copy(C.scissor),ot=C.scissorTest}else K.copy(Dt).multiplyScalar(at).round(),Q.copy($t).multiplyScalar(at).round(),ot=Wt;if(j!==0&&(Z=D),xt.bindFramebuffer(k.FRAMEBUFFER,Z)&&xt.drawBuffers(C,Z),xt.viewport(K),xt.scissor(Q),xt.setScissorTest(ot),J){let Et=Ft.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Et.__webglTexture,j)}else if(wt){let Et=V;for(let Lt=0;Lt<C.textures.length;Lt++){let Zt=Ft.get(C.textures[Lt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Lt,Zt.__webglTexture,j,Et)}}else if(C!==null&&j!==0){let Et=Ft.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Et.__webglTexture,j)}O=-1};function Ed(C){let V=Ft.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=be.textureFormatReadable(C.format),V.__typeReadable=be.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,j,Z,J,wt,Ot,Et=0){if(!(C&&C.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Zt=xt.getBoundFramebuffer(k.READ_FRAMEBUFFER);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);try{let se=C.textures[Et],_e=se.format,Gt=se.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Et);let xe=Ed(se);if(xe.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-J&&k.readPixels(V,j,Z,J,vt.convert(_e),vt.convert(Gt),wt)}finally{xt.bindFramebuffer(k.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,V,j,Z,J,wt,Ot,Et=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-J){let Zt=xt.getBoundFramebuffer(k.READ_FRAMEBUFFER);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);let se=C.textures[Et],_e=se.format,Gt=se.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Et);let xe=Ed(se);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,nn),k.bufferData(k.PIXEL_PACK_BUFFER,wt.byteLength,k.STREAM_READ),k.readPixels(V,j,Z,J,vt.convert(_e),vt.convert(Gt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(k.READ_FRAMEBUFFER,Zt);let Ve=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await $p(k,Ve,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,nn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,wt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(nn),k.deleteSync(Ve),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(C.image.width*Z),wt=Math.floor(C.image.height*Z),Ot=V!==null?V.x:0,Et=V!==null?V.y:0;jt.setTexture2D(C,0),xt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Ot,Et,J,wt),xt.unbindTexture()},this.copyTextureToTexture=function(C,V,j=null,Z=null,J=0,wt=0){let Ot,Et,Lt,Zt,se,_e,Gt,xe,nn,Ve=C.isCompressedTexture?C.mipmaps[wt]:C.image;if(j!==null)Ot=j.max.x-j.min.x,Et=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Zt=j.min.x,se=j.min.y,_e=j.isBox3?j.min.z:0;else{let we=Math.pow(2,-J);Ot=Math.floor(C.width*we),Et=Math.floor(C.height*we),C.isDataArrayTexture?Lt=Ve.depth:C.isData3DTexture?Lt=Math.floor(Ve.depth*we):Lt=1,Zt=0,se=0,_e=0}Z!==null?(Gt=Z.x,xe=Z.y,nn=Z.z):(Gt=0,xe=0,nn=0);let ke=vt.convert(V.format),Tn=vt.convert(V.type),Bt;V.isData3DTexture?(jt.setTexture3D(V,0),Bt=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(jt.setTexture2DArray(V,0),Bt=k.TEXTURE_2D_ARRAY):(jt.setTexture2D(V,0),Bt=k.TEXTURE_2D),xt.activeTexture(k.TEXTURE0),xt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),xt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xt.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let zn=xt.getParameter(k.UNPACK_ROW_LENGTH),Ce=xt.getParameter(k.UNPACK_IMAGE_HEIGHT),ar=xt.getParameter(k.UNPACK_SKIP_PIXELS),An=xt.getParameter(k.UNPACK_SKIP_ROWS),$a=xt.getParameter(k.UNPACK_SKIP_IMAGES);xt.pixelStorei(k.UNPACK_ROW_LENGTH,Ve.width),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ve.height),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,Zt),xt.pixelStorei(k.UNPACK_SKIP_ROWS,se),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,_e);let Ps=C.isDataArrayTexture||C.isData3DTexture,lr=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let we=Ft.get(C),xn=Ft.get(V),wi=Ft.get(we.__renderTarget),qe=Ft.get(xn.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,wi.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let un=0;un<Lt;un++)Ps&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,J,_e+un),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(V).__webglTexture,wt,nn+un)),k.blitFramebuffer(Zt,se,Zt+Ot,se+Et,Gt,xe,Gt+Ot,xe+Et,k.DEPTH_BUFFER_BIT,k.NEAREST);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Ft.has(C)){let we=Ft.get(C),xn=Ft.get(V);xt.bindFramebuffer(k.READ_FRAMEBUFFER,z),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let wi=0;wi<Lt;wi++)Ps?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,we.__webglTexture,J,_e+wi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,J),lr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xn.__webglTexture,wt,nn+wi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xn.__webglTexture,wt),J!==0?k.blitFramebuffer(Zt,se,Zt+Ot,se+Et,Gt,xe,Gt+Ot,xe+Et,k.COLOR_BUFFER_BIT,k.NEAREST):lr?k.copyTexSubImage3D(Bt,wt,Gt,xe,nn+wi,Zt,se,Ot,Et):k.copyTexSubImage2D(Bt,wt,Gt,xe,Zt,se,Ot,Et);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else lr?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Bt,wt,Gt,xe,nn,Ot,Et,Lt,ke,Tn,Ve.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Bt,wt,Gt,xe,nn,Ve.width,Ve.height,Lt,ke,Ve.data):k.texSubImage3D(Bt,wt,Gt,xe,nn,Ot,Et,Lt,ke,Tn,Ve):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,wt,Gt,xe,Ot,Et,ke,Tn,Ve.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,wt,Gt,xe,Ve.width,Ve.height,ke,Ve.data):k.texSubImage2D(k.TEXTURE_2D,wt,Gt,xe,Ot,Et,ke,Tn,Ve);xt.pixelStorei(k.UNPACK_ROW_LENGTH,zn),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,ar),xt.pixelStorei(k.UNPACK_SKIP_ROWS,An),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,$a),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(Bt),xt.unbindTexture()},this.initRenderTarget=function(C){Ft.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){X=0,B=0,F=null,xt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Jt={time:{value:0},night:{value:0},wet:{value:0},hor:{value:new Ut},top:{value:new Ut},sun:{value:new H(0,1,0)},sunc:{value:new Ut}},sh=new Ut,Pe={v:0},Um={},L=i=>Um[i]||(sh.set(i),Um[i]=[sh.r,sh.g,sh.b]);function wn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ee=class{constructor(t=!1,e=!1){this.p=[],this.n=[],this.c=[],this.f=t?[]:null,this.l=e?[]:null,this.i=[],this.lw=[0,0]}v(t,e,n,s,r,o,a,l=0,c=0,h=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.f&&this.f.push(l,c,h),this.l&&this.l.push(this.lw[0],this.lw[1]),this.p.length/3-1}quad(t,e,n,s,r,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],u=s[0]-t[0],d=s[1]-t[1],f=s[2]-t[2];o=[c*f-h*d,h*u-l*f,l*d-c*u];let p=Math.hypot(...o)||1;o=o.map(m=>m/p)}let a=[t,e,n,s].map(l=>this.v(l[0],l[1],l[2],o[0],o[1],o[2],r));this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}box(t,e,n,s,r,o,a,l=0,c=1,h=1,u=!1){let d=Math.cos(l),f=Math.sin(l),p=s/2,m=o/2,g=(w,y,S)=>[t+w*d+S*f,y,n-w*f+S*d],x=[g(-p,e,-m),g(p,e,-m),g(p,e,m),g(-p,e,m)],_=[g(-p*c,e+r,-m*h),g(p*c,e+r,-m*h),g(p*c,e+r,m*h),g(-p*c,e+r,m*h)];for(let w=0;w<4;w++){let y=(w+1)%4;this.quad(x[y],x[w],_[w],_[y],a)}this.quad(_[3],_[2],_[1],_[0],a),u&&this.quad(x[0],x[1],x[2],x[3],a)}cyl(t,e,n,s,r,o,a=8,l="y",c=s,h=o){let u=[],d=l==="x";for(let f=0;f<=a;f++){let p=f/a*Math.PI*2,m=Math.cos(p),g=Math.sin(p);d?u.push(this.v(t,e+m*s,n+g*s,0,m,g,o),this.v(t+r,e+m*c,n+g*c,0,m,g,o)):u.push(this.v(t+g*s,e,n+m*s,g,0,m,o),this.v(t+g*c,e+r,n+m*c,g,0,m,o))}for(let f=0;f<a;f++){let p=f*2;this.i.push(u[p],u[p+2],u[p+1],u[p+1],u[p+2],u[p+3])}for(let f of d?[0,1]:[1]){let p=f?c:s;if(p<.01)continue;let m=d?[f?1:-1,0,0]:[0,1,0],g=d?this.v(t+f*r,e,n,...m,h):this.v(t,e+r,n,...m,h),x=[];for(let _=0;_<=a;_++){let w=_/a*Math.PI*2,y=Math.cos(w)*p,S=Math.sin(w)*p;x.push(d?this.v(t+f*r,e+y,n+S,...m,h):this.v(t+S,e+r,n+y,...m,h))}for(let _=0;_<a;_++)f?this.i.push(g,x[_],x[_+1]):this.i.push(g,x[_+1],x[_])}}ball(t,e,n,s,r,o,a,l=a,c=7,h=5,u=0,d=Math.random){let f=[],p=[];for(let m=0;m<=h;m++)for(let g=0;g<=c;g++)p.push(g===c?p[p.length-c]:1+(d()-.5)*u);for(let m=0;m<=h;m++){let g=m/h*Math.PI,x=Math.cos(g),_=Math.sin(g);for(let w=0;w<=c;w++){let y=w/c*Math.PI*2,S=p[m*(c+1)+w],M=(x+1)/2,v=[0,1,2].map(b=>l[b]+(a[b]-l[b])*M);f.push(this.v(t+Math.sin(y)*_*s*S,e+x*r*S,n+Math.cos(y)*_*o*S,Math.sin(y)*_,x,Math.cos(y)*_,v))}}for(let m=0;m<h;m++)for(let g=0;g<c;g++){let x=m*(c+1)+g,_=x+c+1;this.i.push(f[x],f[_],f[x+1],f[x+1],f[_],f[_+1])}}loft(t,e,n=!0){let s=t.map(([h,u])=>[...u.map(([d,f])=>[d,f,h]),...u.slice().reverse().map(([d,f])=>[-d,f,h])]),r=s[0].length,o=s.map(h=>h.map(()=>[0,0,0])),a=[];for(let h=0;h<s.length-1;h++)for(let u=0;u<r;u++){let d=(u+1)%r;a.push([[h,u],[h,d],[h+1,u]],[[h+1,u],[h,d],[h+1,d]])}let l=h=>s[h].reduce((u,d)=>u+d[1],0)/r;for(let h of a){let[u,d,f]=h.map(([w,y])=>s[w][y]),p=[0,1,2].map(w=>d[w]-u[w]),m=[0,1,2].map(w=>f[w]-u[w]),g=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]],x=l(h[0][0]);g[0]*(u[0]+d[0]+f[0])+g[1]*(u[1]+d[1]+f[1]-3*x)<0&&(g=g.map(w=>-w),h.reverse());for(let[w,y]of h)for(let S=0;S<3;S++)o[w][y][S]+=g[S]}let c=s.map((h,u)=>h.map((d,f)=>{let p=o[u][f],m=Math.hypot(...p)||1;return this.v(d[0],d[1],d[2],p[0]/m,p[1]/m,p[2]/m,e)}));for(let h of a)this.i.push(...h.map(([u,d])=>c[u][d]));if(n)for(let h of[0,s.length-1]){let u=[0,0,s[h][0][2]>s[s.length-1-h][0][2]?1:-1],d=s[h].map(f=>this.v(f[0],f[1],f[2],...u,e));for(let f=1;f<r-1;f++)u[2]>0?this.i.push(d[0],d[f],d[f+1]):this.i.push(d[0],d[f+1],d[f])}}geo(){let t=new Ee,e=(n,s,r)=>t.setAttribute(n,new He(new Float32Array(s),r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.f&&e("fuv",this.f,3),this.l&&e("limb",this.l,2),t.setIndex(this.p.length/3>65535?new He(new Uint32Array(this.i),1):new He(new Uint16Array(this.i),1)),t}},sn='"Baloo 2","Noto Sans Devanagari",sans-serif';function Bn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n}function si(i,t){let e=new pi(i);return e.colorSpace=vn,e.anisotropy=4,t&&(e.wrapS=e.wrapT=pr),e}function km(i,t){let e=new Uint8Array(i*i*4*t.length);t.forEach((s,r)=>{let o=Bn(i,i,h=>{h.fillStyle="#000",h.fillRect(0,0,i,i),h.scale(i/256,i/256)}),l=Bn(i,i,h=>{h.scale(i/256,i/256),s(h,o.getContext("2d"),wn(r*77+5))}).getContext("2d").getImageData(0,0,i,i).data,c=o.getContext("2d").getImageData(0,0,i,i).data;for(let h=0;h<i;h++)for(let u=0;u<i;u++){let d=(h*i+u)*4,f=(r*i*i+(i-1-h)*i+u)*4;e[f]=l[d],e[f+1]=l[d+1],e[f+2]=l[d+2],e[f+3]=c[d]}});let n=new mr(e,i,i,t.length);return n.colorSpace=vn,n.wrapS=n.wrapT=pr,n.minFilter=vs,n.magFilter=bn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var hM=`varying vec3 vW, vNw; uniform vec3 hor, top, sunD, sunc; uniform float night, wet;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec3 skyAt(vec3 r){ vec3 c = mix(hor, top, pow(clamp(r.y * 1.5, 0., 1.), .6)); float s = max(dot(r, sunD), 0.); return c + sunc * (pow(s, 40.) * .35 + pow(s, 500.) * 4.) * (1. - night) * step(0., sunD.y); }
`,Hm=i=>{Object.assign(i.uniforms,{hor:Jt.hor,top:Jt.top,sunD:Jt.sun,sunc:Jt.sunc,night:Jt.night,wet:Jt.wet}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+hM)},Gm="if (wet > .01) { vec3 V = normalize(cameraPosition - vW); float pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float t = time * 1.4; vec2 q = fract(vW.xz * .9) - .5; float id = h2(floor(vW.xz * .9)), rg = fract(t + id); float rr = sin((length(q) - rg * .5) * 40.) * exp(-14. * abs(length(q) - rg * .5)) * (1. - rg); vec3 N = normalize(vec3(rr * q.x * 1.2, 1., rr * q.y * 1.2)); float f = pow(1. - max(dot(N, V), 0.), 4.); totalEmissiveRadiance += skyAt(reflect(-V, N)) * (.03 + .8 * f) * mix(.28, 1., pd) * wet * (1. - night * .3); }";function Nf(i){return Pe.v||(i.onBeforeCompile=t=>{Hm(t),t.uniforms.time=Jt.time,t.fragmentShader=t.fragmentShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= (.8 + .4 * n2(vW.xz * .045)) * (.9 + .2 * n2(vW.xz * .31)) * mix(1., .62, wet);`).replace("#include <emissivemap_fragment>",Gm)}),i}function Uf(i,t=!1,e=!1){let n=new Ae({vertexColors:!0});return n.customProgramCacheKey=()=>`city${Pe.v}${t?"w":"r"}${e?1:0}`,Pe.v?(n.onBeforeCompile=s=>{s.uniforms.night=Jt.night,s.uniforms.wet=Jt.wet,i&&(s.uniforms.tA={value:i}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`);let r=i?"tx = texture(tA, vec3(vF.xy, floor(vF.z + .5)));":t?"vec2 c = fract(vF.xy * 2.); float shop = step(9.5, vF.z), w = shop > .5 ? step(.08, c.x) * step(c.x, .92) * step(.05, vF.y) * step(vF.y, .68) : step(.25, c.x) * step(c.x, .72) * step(.32, c.y) * step(c.y, .74); tx = vec4(mix(vec3(.9), shop > .5 ? vec3(.14, .09, .06) : vec3(.1, .15, .19), w), w);":"float l = floor(vF.z + .5); tx = vec4(l < 3.5 ? vec3(.14) : l < 4.5 ? vec3(.42, .26, .19) : l < 5.5 ? vec3(.2, .17, .14) : l < 6.5 ? vec3(.32, .26, .08) : l < 7.5 ? vec3(.46, .44, .39) : vec3(.5), 0.);";s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${i?"uniform highp sampler2DArray tA; ":""}uniform float night, wet; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>",`{ ${r} } diffuseColor.rgb *= tx.rgb * mix(1., ${t?".85":".7"}, wet);`),t&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>","if (night > .01) { vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; totalEmissiveRadiance += mix(vec3(1., .8, .5) * .5, tx.rgb, .5) * tx.a * night * (.2 + 1.2 * step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5))); }"))},n):(n.onBeforeCompile=s=>{Hm(s),s.uniforms.tA={value:i},s.uniforms.time=Jt.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray tA; uniform float time; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>","tx = texture(tA, vec3(vF.xy, floor(vF.z + .5))); diffuseColor.rgb *= tx.rgb; "+(t?"{ float g = n2(vec2(vW.x + vW.z, vW.y) * vec2(.55, .16)), g2 = n2(vec2(vW.x - vW.z, vW.y * .5) * 1.7); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .75, .67), smoothstep(.5, .95, g) * .55) * (.92 + .16 * g2) * mix(1., .8, wet); }":"diffuseColor.rgb *= (.84 + .32 * n2(vW.xz * .07)) * (.93 + .14 * n2(vW.xz * .8)) * mix(1., .5, wet);")).replace("#include <normal_fragment_maps>",t&&e?"{ vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition); float l = dot(tx.rgb, vec3(.33)); vec2 dl = vec2(dFdx(l), dFdy(l)) * .1 * (1. - smoothstep(25., 60., length(vViewPosition))); vec3 r1 = cross(dp2, normal), r2 = cross(normal, dp1); float dt = dot(dp1, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dl.x * r1 + dl.y * r2)); }":"").replace("#include <emissivemap_fragment>",t?`vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; float on = step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5));
        totalEmissiveRadiance += tx.rgb * tx.a * night * (.25 + 1.9 * on);
        if (vF.z < 7.5) { float gl = smoothstep(.8, .95, tx.a); if (gl > 0.) { vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(vNw)); R = normalize(R + (vec3(h2(cell), h2(cell + 3.), h2(cell + 5.)) - .5) * .07); vec3 c = R.y > 0. ? skyAt(R) : hor * vec3(.42, .36, .28); float f = .1 + .75 * pow(1. - max(dot(vNw, V), 0.), 3.); totalEmissiveRadiance += c * f * gl * (1. - night * .75); diffuseColor.rgb *= 1. - gl * f * .6; } }`:Gm)},n)}var Cr=(i,t,e,n,s=.12,r=3)=>{i.globalAlpha=s;for(let o=0;o<e;o++)i.fillStyle=n[o%n.length],i.fillRect(t()*256,t()*256,1+t()*r,1+t()*r);i.globalAlpha=1};function ys(i,t,e="#f2ede2"){i.fillStyle=e,i.fillRect(0,0,256,256),Cr(i,t,500,["#fff","#b5a88f","#8d8371"],.1,5);for(let n=0;n<7;n++){let s=t()*256,r=i.createLinearGradient(0,0,0,200);r.addColorStop(0,"rgba(70,58,42,.13)"),r.addColorStop(1,"rgba(70,58,42,0)"),i.fillStyle=r,i.fillRect(s,0,4+t()*12,90+t()*110)}}function ii(i,t,e,n,s,r,o={}){i.fillStyle="rgba(40,30,20,.35)",i.fillRect(e-3,n+r,s+10,7),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e-4,n-4,s+8,r+8);let a=i.createLinearGradient(e,n,e+s,n+r);if(a.addColorStop(0,"#2c3a44"),a.addColorStop(.5,"#5c7482"),a.addColorStop(1,"#22303a"),i.fillStyle=a,i.fillRect(e,n,s,r),o.curtain&&(i.fillStyle=o.curtain,i.globalAlpha=.65,i.fillRect(e,n,s*.33,r),i.globalAlpha=1),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e+s/2-1.5,n,3,r),o.grill!==!1){i.strokeStyle="#d9d3c6",i.lineWidth=1.2,i.beginPath();for(let l=1;l<6;l++)i.moveTo(e,n+r*l/6),i.lineTo(e+s,n+r*l/6);i.stroke()}o.chajja!==!1&&(i.fillStyle="#cfc6b4",i.fillRect(e-12,n-16,s+24,8),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(e-12,n-8,s+24,7)),t.fillStyle="#fff",t.fillRect(e,n,s,r)}function Lf(i){i.fillStyle="#d6cdbb",i.fillRect(0,0,256,6),i.fillRect(0,128,256,6),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,6,256,4),i.fillRect(0,134,256,4)}function zm(i,t,e){i.fillStyle="#e8e8e4",i.fillRect(t,e,26,17),i.fillStyle="#7d8080",i.beginPath(),i.arc(t+10,e+8.5,6.5,0,7),i.fill(),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(t,e+17,26,4)}var uM=[(i,t,e)=>{ys(i,e),Lf(i);for(let n of[40,168])ii(i,t,32,n,56,56,{curtain:"#c9784a"}),ii(i,t,164,n,56,56,{curtain:"#7a9a6a"})},(i,t,e)=>{ys(i,e);for(let n of[0,128]){i.fillStyle="rgba(30,24,18,.35)",i.fillRect(8,n+14,240,78),i.fillStyle="#5a3c26",i.fillRect(38,n+26,40,68),ii(i,t,120,n+30,90,44,{chajja:!1,grill:!1}),i.fillStyle="#e6dfd0",i.fillRect(0,n+92,256,10),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(0,n+102,256,6),i.strokeStyle="#4a4e52",i.lineWidth=2,i.beginPath();for(let s=4;s<256;s+=9)i.moveTo(s,n+62),i.lineTo(s,n+92);i.moveTo(0,n+62),i.lineTo(256,n+62),i.stroke()}i.fillStyle="#c4524a",i.fillRect(150,66,16,24),i.fillStyle="#3f7fae",i.fillRect(172,66,20,18),i.fillStyle="#e8b93c",i.fillRect(60,194,18,22)},(i,t,e)=>{ys(i,e),i.fillStyle="rgba(150,72,40,.55)",i.fillRect(0,0,36,256),i.fillRect(120,0,16,256),Lf(i);for(let n of[40,168])ii(i,t,48,n,60,50,{frame:"#f4f4f0"}),ii(i,t,156,n,60,50,{frame:"#f4f4f0"});zm(i,60,104),zm(i,178,232)},(i,t,e)=>{ys(i,e),Lf(i);for(let n of[36,164])for(let s of[18,104,190])ii(i,t,s,n,44,62,{frame:"#3d5c78",chajja:!1})},(i,t,e)=>{i.fillStyle="#b9c2c6",i.fillRect(0,0,256,256);for(let n of[16,144]){for(let s=0;s<256;s+=32){let r=i.createLinearGradient(s,n,s+32,n+86);r.addColorStop(0,"#6f97ab"),r.addColorStop(.5,"#36566a"),r.addColorStop(1,"#4d7487"),i.fillStyle=r,i.fillRect(s+1,n,30,86),t.fillStyle="#ddd",t.fillRect(s+1,n,30,86)}i.fillStyle="#dfe3e4",i.fillRect(0,n+90,256,12)}},(i,t,e)=>{ys(i,e,"#efe3cc"),i.fillStyle="#a4502f",i.fillRect(0,0,256,18),i.fillRect(0,128,256,18),i.fillRect(120,0,14,256);for(let n of[40,168])ii(i,t,16,n,88,58,{frame:"#f4f4f0",grill:!1}),ii(i,t,150,n,88,58,{frame:"#f4f4f0",grill:!1})},(i,t,e)=>{ys(i,e,"#e6dfd0"),Cr(i,e,60,["#8b8171","#6f685a"],.05,40),i.fillStyle="#8b8f8e",i.fillRect(200,0,5,256),i.fillRect(196,80,13,4),i.fillRect(196,210,13,4),ii(i,t,70,44,34,34,{chajja:!1})},(i,t,e)=>{i.fillStyle="#a65a3a",i.fillRect(0,0,256,256);for(let n=0;n<32;n++)for(let s=-1;s<16;s++)i.fillStyle=["#b4653f","#9c4f31","#a85c3b","#bb7048"][e()*4|0],i.fillRect(s*17+n%2*8,n*8,15.5,6.6);i.fillStyle="#a59c8d",i.fillRect(0,0,256,9),i.fillRect(0,128,256,9),i.fillRect(0,0,10,256),ii(i,t,90,44,60,52,{chajja:!1}),ii(i,t,90,172,60,52,{chajja:!1})}];function Fm(i,t,e,n,s,r,o,a){i.fillStyle="#cfc7b6",i.fillRect(e,0,128,256),i.fillStyle=s,i.fillRect(e+3,14,122,58),i.strokeStyle=r,i.lineWidth=2.5,i.strokeRect(e+7,18,114,50),t.fillStyle="#999",t.fillRect(e+3,14,122,58),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle";let l=34;do i.font=`700 ${l}px ${sn}`,l-=2;while(i.measureText(n).width>104&&l>10);if(i.fillText(n,e+64,46),a){i.fillStyle="#8f9aa0",i.fillRect(e+8,80,112,164),i.fillStyle="rgba(30,40,46,.4)";for(let c=80;c<244;c+=8)i.fillRect(e+8,c,112,3)}else{let c=i.createLinearGradient(0,80,0,244);c.addColorStop(0,"#5b4630"),c.addColorStop(1,"#2a2019"),i.fillStyle=c,i.fillRect(e+8,80,112,164),t.fillStyle="#e8e8e8",t.fillRect(e+8,80,112,130);let h=["#d6453d","#f0b429","#3f8f5f","#3b78b5","#eee","#c96fa0","#e67e35"],u=o()*3|0,d=e+8;if(u===0)for(let f=0;f<4;f++){let p=112+f*26;i.fillStyle="#7a5a3a",i.fillRect(d,p,112,3);for(let m=0;m<9;m++){let g=11+o()*9,x=h[o()*7|0],_=7+o()*4;o()<.12||(i.fillStyle=x,i.globalAlpha=.8,i.fillRect(d+3+m*12.2,p-g,_,g),i.fillStyle="#fff",i.globalAlpha=.35,i.fillRect(d+4+m*12.2,p-g*.7,_-2,g*.3),i.globalAlpha=1)}}else if(u===1){for(let f=0;f<8;f++){let p=h[o()*7|0],m=48+o()*48;i.fillStyle=p,i.globalAlpha=.82,i.fillRect(d+3+f*13.6,86,11.5,m),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(d+10+f*13.6,86,4,m),i.fillStyle="#ffe9a8",i.fillRect(d+3+f*13.6,82+m,11.5,3),i.globalAlpha=1}i.fillStyle="rgba(20,14,10,.45)",i.fillRect(d,182,112,22)}else{for(let f=0;f<14;f++){i.fillStyle=h[f*3%7];for(let p=0;p<5;p++)i.fillRect(d+2+f*8,84+p*7,6,5.5)}i.fillStyle="#e8d9b8",i.beginPath(),i.arc(d+78,148,8,0,7),i.fill(),i.fillStyle="#8a5a3c",i.beginPath(),i.arc(d+78,147,7,0,7),i.fill(),i.fillStyle=h[o()*4|0],i.fillRect(d+64,156,28,48);for(let f=0;f<4;f++)i.fillStyle=["#d9b36a","#c98a4a","#e9dcc0","#b9803f"][f],i.beginPath(),i.ellipse(d+10+f*13,194,7,10,0,0,7),i.fill()}i.fillStyle="#8a6a48",i.fillRect(e+8,204,112,40),i.fillStyle="#b08a5e",i.fillRect(e+8,200,112,7)}i.fillStyle="#9a9284",i.fillRect(e,244,128,12)}var Om=[["\u0938\u0902\u0917\u0935\u093E\u0930\u0940 \u0915\u093F\u0930\u093E\u0928\u093E","#c62f2b","#fff7dd"],["\u0926\u0935\u0908 \u0926\u0941\u0915\u093E\u0928","#fff","#138a4b"],["\u092C\u0941\u0927\u093E\u0930\u0942 \u091A\u093E\u0939\u093E","#f3b21b","#7c1f14"],["\u092E\u094B\u092C\u093E\u0907\u0932 \u0938\u0941\u0927\u093E\u0930","#1f3f8f","#ffe14d"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E","#e8621d","#fff6d8"],["\u092A\u093E\u0928 \u0920\u0947\u0932\u093E","#17603a","#ffe14d"],["\u0932\u0941\u0917\u0930\u093E \u0926\u0941\u0915\u093E\u0928","#a3195b","#fff"],["\u0920\u0947\u0920\u0930\u0940 \u0916\u0941\u0930\u092E\u0940","#ffd23d","#b3201c"],["\u092A\u0928\u0939\u0940 \u0926\u0941\u0915\u093E\u0928","#28577a","#fff"],["\u0917\u0941\u092A\u091A\u0941\u092A","#23232b","#7fe0ff"],["\u092E\u0939\u0924\u093E\u0930\u0940 \u092D\u094B\u091C\u0928\u093E\u0932\u092F","#f0f0ea","#c0261f"],["\u0938\u093E\u0917 \u092D\u093E\u091C\u0940","#e9f5ff","#1f7a3d"]],fM=[(i,t,e)=>{ys(i,e),i.fillStyle="#b8a98d",i.fillRect(0,150,256,106),ii(i,t,26,70,62,74,{curtain:"#c9a24a"}),i.fillStyle="#5a3a22",i.fillRect(150,62,62,194),i.fillStyle="#7a5233",i.fillRect(156,70,23,180),i.fillRect(183,70,23,180),i.fillStyle="#cfc6b4",i.fillRect(136,44,90,9)},(i,t,e)=>{ys(i,e,"#e9e0cf"),i.fillStyle="#2f4a62",i.fillRect(40,96,130,160),i.strokeStyle="#8fa9bd",i.lineWidth=3,i.beginPath();for(let n=48;n<170;n+=13)i.moveTo(n,100),i.lineTo(n,250);i.stroke(),i.fillStyle="#b05c3a",i.fillRect(24,76,16,180),i.fillRect(170,76,16,180),ii(i,t,200,96,40,60),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,0,256,20)},...[0,2,4,6,8,10].map(i=>(t,e,n)=>{Fm(t,e,0,...Om[i],n),Fm(t,e,128,...Om[i+1],n,i%4===2)}),(i,t,e)=>{ys(i,e,"#efe3cc"),i.fillStyle="rgba(50,40,34,.8)";for(let n of[20,148])i.fillRect(n,90,88,166),i.beginPath(),i.arc(n+44,90,44,Math.PI,0),i.fill(),t.fillStyle="#888",t.fillRect(n,90,88,130);i.fillStyle="#a4502f",i.fillRect(0,0,256,22),i.fillRect(118,22,20,234)}],Vm=i=>km(i,[...uM,...fM]),Ia=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,256,256),Cr(i,t,2600,["#2b2b2d","#8d8a84","#55534f","#a8a29a"],.16,2.4),i.strokeStyle="rgba(25,25,26,.28)",i.lineWidth=1.2;for(let n=0;n<4;n++){i.beginPath();let s=40+t()*176,r=t()*256;i.moveTo(s,r);for(let o=0;o<7;o++)i.lineTo(s+=(t()-.5)*34,r+=t()*22);i.stroke()}i.fillStyle="rgba(35,35,37,.22)";for(let n=0;n<3;n++)i.fillRect(30+t()*150,t()*200,26+t()*34,20+t()*34)},Df=(i,t,e=.9)=>{for(let n of[0,1]){let s=i.createLinearGradient(n?256:0,0,n?256-t:t,0);s.addColorStop(0,`rgba(186,160,120,${e})`),s.addColorStop(1,"rgba(186,160,120,0)"),i.fillStyle=s,i.fillRect(n?256-t:0,0,t,256)}},Bm=i=>{for(let t of[70,186]){let e=i.createLinearGradient(t-26,0,t+26,0);e.addColorStop(0,"rgba(30,30,32,0)"),e.addColorStop(.5,"rgba(30,30,32,.2)"),e.addColorStop(1,"rgba(30,30,32,0)"),i.fillStyle=e,i.fillRect(t-26,0,52,256)}},Wm=i=>km(i,[(t,e,n)=>{Ia(t,n,"#6a6967"),Bm(t),Df(t,16),t.fillStyle="#e9dfb8",t.globalAlpha=.85,t.fillRect(124,0,7,128),t.fillStyle="#efece2",t.fillRect(12,0,4,256),t.fillRect(240,0,4,256),t.globalAlpha=1},(t,e,n)=>{Ia(t,n,"#646362"),Bm(t),Df(t,12),t.fillStyle="#efece2",t.globalAlpha=.85,t.fillRect(125,0,6,100),t.fillRect(10,0,5,256),t.fillStyle="#e8c34a",t.fillRect(241,0,5,256),t.globalAlpha=1},(t,e,n)=>{Ia(t,n,"#6f6d69"),Df(t,26,.8)},(t,e,n)=>Ia(t,n,"#646362"),(t,e,n)=>{t.fillStyle="#b9a893",t.fillRect(0,0,256,256);for(let s=0;s<16;s++)for(let r=0;r<8;r++)t.fillStyle=(r+s)%2?["#b8674a","#ad5e43","#c07152"][n()*3|0]:["#c3b7a2","#b5a993"][n()*2|0],t.fillRect(r*32+1,s*16+1,30,14)},(t,e,n)=>{t.fillStyle="#8b8074",t.fillRect(0,0,256,256),Cr(t,n,4200,["#5d554c","#b5aa9b","#75695c"],.5,5);for(let s=0;s<10;s++)t.fillStyle="#b3aea4",t.fillRect(48,s*25.6+6,160,9);for(let s of[76,172])t.fillStyle="#5b3a28",t.fillRect(s,0,8,256),t.fillStyle="#d5d2cc",t.fillRect(s+2,0,3.4,256)},t=>{for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8b81f":"#26262a",t.fillRect(0,e*64,256,64)},(t,e,n)=>{t.fillStyle="#b9b4a9",t.fillRect(0,0,256,256),Cr(t,n,900,["#8f8a80","#d8d4ca","#6d695f"],.16,7),t.fillStyle="rgba(60,56,50,.4)",t.fillRect(0,0,256,2)},(t,e,n)=>{Ia(t,n,"#646362"),t.fillStyle="#efece2",t.globalAlpha=.82;for(let s=0;s<8;s++)t.fillRect(s*32+6,0,18,256);t.globalAlpha=1}]),Xm=()=>si(Bn(512,512,i=>{i.scale(2,2);let t=wn(9);i.fillStyle="#b8a283",i.fillRect(0,0,256,256),Cr(i,t,5200,["#9b8566","#cdb999","#ab9474","#857457"],.2,1.8);for(let e=0;e<900;e++){i.fillStyle=["#8d9656","#7d8748","#a3a066"][t()*3|0],i.globalAlpha=.13;let n=t()*256,s=t()*256,r=1+t()*13;i.beginPath(),i.arc(n,s,r,0,7),i.fill()}i.globalAlpha=1}),!0),qm=()=>si(Bn(256,256,i=>{let t=wn(4);i.fillStyle="#728a43",i.fillRect(0,0,256,256),Cr(i,t,5e3,["#4f6b2c","#8fa556","#a3a864","#5f7a36"],.35,4)}),!0);function Ms(i,t={}){let e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.); vColor.rgb = color;
#ifdef USE_INSTANCING_COLOR
if (min(color.r, min(color.g, color.b)) > .98) vColor.rgb *= instanceColor.rgb;
#endif`),t.glow&&(n.uniforms.night=Jt.night,n.uniforms.brake=t.brake||{value:0},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float night, brake;`).replace("#include <emissivemap_fragment>","if (vColor.r > .97 && vColor.b > .6 && vColor.b < .75) totalEmissiveRadiance += vec3(1., .84, .5) * night * 5.; else if (vColor.r > .6 && vColor.r < .66 && vColor.g < .012 && vColor.b < .012) totalEmissiveRadiance += vec3(1., .03, .02) * (.1 + night * 1.6 + brake * 3.);"))},i}function dM(){return si(Bn(256,256,t=>{let e=wn(21);for(let n=0;n<230;n++){let s=e()*6.283,r=Math.sqrt(e())*104,o=120+e()*135|0;t.save(),t.translate(128+Math.cos(s)*r,128+Math.sin(s)*r),t.rotate(e()*6.283),t.fillStyle=`rgb(${o},${o},${o})`,t.beginPath(),t.ellipse(0,0,15+e()*8,6+e()*3,0,0,7),t.fill(),t.strokeStyle="rgba(40,40,40,.35)",t.lineWidth=1,t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke(),t.restore()}t.fillStyle="#fff",t.fillRect(0,226,30,30)}))}function Ym(){let i=new Ae({map:dM(),alphaTest:.38,vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Jt.time,t.uniforms.wet=Jt.wet,t.vertexShader=`uniform float time, wet;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; { float k = max(0., position.y - 1.6) * (.012 + wet * .02), p = time * 1.7 + instanceMatrix[3].x + position.y * .8; transformed.x += sin(p) * k; transformed.z += cos(p * .83) * k; }")},i}var Te=L("#17181b"),Ui=L("#1c2a33"),ah=L("#1a1a1c"),as=L("#b9bdc0"),$e=L("#ffffff"),bs=L("#d01818"),gw=L("#ff9a1f"),zi=L("#fff6d8"),os=L("#8a5a3c"),Ys=L("#15100d");function Jm(i=.31,t=.2){let e=new ee;if(t<.06)return Km(e,0,0,0,i,t),e.geo();e.cyl(-t/2,0,0,i,t,ah,14,"x"),e.cyl(-t/2-.012,0,0,i*.62,t+.024,as,10,"x"),e.cyl(-t/2-.02,0,0,i*.2,t+.04,Te,6,"x");for(let n=0;n<5;n++){let s=n/5*6.283;e.box(0,Math.cos(s)*i*.4-.03,Math.sin(s)*i*.4,t+.03,.06,.06,Te)}return e.geo()}function Km(i,t,e,n,s,r){let a=(l,c,h)=>[t+h,e+Math.cos(l)*c,n+Math.sin(l)*c];for(let l=0;l<18;l++){let c=l/18*6.283,h=(l+1)/18*6.283;for(let[u,d,f]of[[s,r/2,ah],[s*.9,r*.3,as]]){let p=u*.92;for(let m of[1,-1]){let g=[a(c,u,m*d),a(h,u,m*d),a(h,p,m*d),a(c,p,m*d)];m<0&&g.reverse(),i.quad(...g,f)}i.quad(a(c,u,-d),a(h,u,-d),a(h,u,d),a(c,u,d),f),i.quad(a(h,p,-d),a(c,p,-d),a(c,p,d),a(h,p,d),f)}if(l%2)for(let u of[.004,-.004]){let d=.006/s,f=[a(c-d,s*.85,u),a(c+d,s*.85,u),a(c+.3,.02,u),a(c-.3,.02,u)];u<0&&f.reverse(),i.quad(...f,as)}}i.cyl(t-.04,e,n,.028,.08,as,6,"x")}var ri=(i,t,e,n,s,r=.2)=>{if(r<.045)return Km(i,t,e,n,s,r);i.cyl(t-r/2,e,n,s,r,ah,12,"x"),i.cyl(t-r/2-.012,e,n,s*.6,r+.024,as,8,"x")},Re=(i,t,e,n=.1)=>[[i*.8,t],[i,t+n],[i,(t+e)/2],[i*.985,e-n],[i*.88,e]],rh=(i,t,e,n)=>[[i,t],[e+(i-e)*.12,n-.07],[e-.07,n]];function oh(i,t,e,n,s,r={}){i.box(t,e,n,.38,.55,.24,s,0,.9,.8),i.ball(t,e+.72,n,.115,.14,.125,r.helmet||Ys,r.helmet||os,8,6),i.box(t,e+.62,n+.07,.15,.12,.1,os),r.legs!==!1&&(i.box(t,e-.06,n+.22,.36,.16,.46,r.pants||L("#2d3444")),i.box(t,e-.42,n+.42,.32,.42,.14,r.pants||L("#2d3444")));for(let o of[-1,1])i.box(t+o*.23,e+.2,n+.17,.09,.1,.42,r.arms||s)}var rs=(i,t,e)=>{let n=e-t;return[[i*.8,t],[i*.955,t+n*.07],[i*.992,t+n*.26],[i,t+n*.55],[i*.985,t+n*.78],[i*.945,t+n*.92],[i*.84,e]]},zf=(i,t,e,n,s,r,o)=>{let a=[[t[0],t[1],t[2]-n],[t[0],t[1],t[2]+n],[e[0],e[1],e[2]+s],[e[0],e[1],e[2]-s]];r>0&&a.reverse(),i.quad(...a,o)};function $m(i,t,e){let n=t.w/2,s=t.l/2,r=.24,o=t.belt,a=$e,l=t.cab,c=t.box?1:0,h=L("#c9cdd0");i.loft([[-s,rs(n*.84,r+.16,o-.16)],[-s+.05,rs(n*.92,r+.06,o-.06)],[-s+.2,rs(n*.98,r,o)],[-s*.5,rs(n,r-.02,o+.02)],[s*.3,rs(n,r-.02,o+.01)],[l[3]+.02,rs(n*.995,r-.01,o-.02)],[s*.78,rs(n*.975,r,o-.08-(1-c)*.04)],[s-.2,rs(n*.93,r+.02,o-.15-(1-c)*.06)],[s-.06,rs(n*.86,r+.06,o-.19-(1-c)*.04)],[s,rs(n*.8,r+.12,o-.26-(1-c)*.02)]],a);let u=n*.9,d=n*.73,f=t.h-.05;i.loft([[l[0],rh(n*.86,o-.06,n*.7,o)],[l[1],rh(u+.02,o-.06,d+.01,f)],[l[2],rh(u+.02,o-.06,d+.01,f)],[l[3],rh(n*.88,o-.14,n*.74,o-.02)]],Ui);let p=(m,g)=>[[d*m+.035,g-.075],[d*m+.02,g-.02],[d*m*.8,g+.012],[d*m*.4,g+.03]];i.loft([[l[1]-.16,p(.94,f-.035)],[l[1]+.05,p(1,f+.01)],[(l[1]+l[2])/2,p(1.01,f+.035)],[l[2]-.1,p(1,f+.01)],[l[2]+.1,p(.95,f-.05)]],a);for(let m of[-1,1]){let g=y=>m*(u+.045+(d-u)*y),x=l[1],_=l[2],w=(x+_)/2+.12;zf(i,[g(0),o-.03,l[3]-.1],[g(1),f-.03,_+.02],.055,.05,m,a),zf(i,[g(0),o-.03,w],[g(1),f-.03,w-.04],.05,.045,m,Te),zf(i,[g(0),o-.03,x-.02+(c?-.05:.1)],[g(1),f-.03,x+.1],c?.15:.24,.16,m,a),i.box(m*(u+.035),o-.035,(l[3]+x)/2,.03,.035,l[3]-x+.1,Te);for(let y of[t.wz,-t.wz])i.cyl(m*n-(m>0?.1:-.085),.33,y,.4,.017,Te,18,"x"),e&&ri(i,m*(n-.09),.31,y,.31);i.box(m*n*.74,o-.47,s-.065,.36,.18,.17,Te,m*.42),i.box(m*n*.75,o-.445,s-.055,.29,.13,.17,zi,m*.42),i.box(m*n*.62,r+.14,s-.035,.13,.07,.1,zi,m*.1),i.box(m*(n-.17),o-.44,-s+.075,.2,.32,.13,bs,-m*.3),i.box(m*(n-.17),o-.3,-s+.07,.21,.05,.135,$e,-m*.3),i.box(m*(n+.1),o+0,l[2]+.16,.2,.14,.1,a),i.box(m*(n+.1),o+.015,l[2]+.105,.16,.1,.02,Ui),i.box(m*(n+.02),o+.02,l[2]+.17,.12,.04,.05,Te);for(let y of[w-.06,l[2]+.28,x+.18])i.box(m*n*.994,r+.2,y,.018,o-r-.28,.014,Te);for(let y of[w+.1,x+.34])i.box(m*(n+.002),o-.2,y,.025,.035,.17,h);i.box(m*n*.985,r+.03,0,.05,.1,t.wz*1.38,Te),i.box(m*n*.998,r+.3,0,.02,.05,t.wz*1.32,Te)}i.box(0,o-.47,s-.035,t.w*.56,.17,.1,Te),i.box(0,o-.32,s-.03,t.w*.54,.022,.1,h),i.box(0,r+.12,s-.04,t.w*.48,.1,.1,Te),i.box(0,r+0,s-.12,t.w*.8,.07,.16,Te),i.box(0,r+.03,-s+.09,t.w*.82,.13,.17,Te),i.box(0,o-.2,-s+.02,t.w*.36,.03,.06,h),i.box(0,f-.03,l[1]-.16,n*1.2,.035,.16,a),i.box(0,f-.055,l[1]-.235,.3,.022,.02,bs),i.box(0,r+.26,s+0,.44,.1,.03,$e),i.box(0,r+.3,-s-.005,.44,.1,.03,$e),i.cyl(-.3,f+.02,l[1]+.12,.008,.32,Te,4)}var jm={car(i,t){$m(i,{w:1.66,l:3.75,belt:.92,h:1.5,wz:1.16,cab:[-1.8,-1.35,.3,1.02]},t)},suv(i,t){$m(i,{w:1.8,l:4.25,belt:1.06,h:1.74,wz:1.32,cab:[-2.02,-1.8,.4,1.05],box:1},t);for(let e of[-1,1])i.box(e*.62,1.75,-.7,.05,.06,1.7,Te)},police(i,t){jm.suv(i,t),i.box(0,1.76,-.1,1.2,.07,.22,Te),i.box(-.36,1.83,-.1,.42,.13,.2,L("#ff2020")),i.box(.36,1.83,-.1,.42,.13,.2,L("#2050ff"));for(let e of[-1,1])i.box(e*.905,.62,-.1,.012,.2,2.6,L("#1c3f9e"))},ambulance(i,t){let e=L("#c81e28"),n=L("#2050ff"),s=.95,r=2.45;i.loft([[-r,Re(s*.97,.34,2.18,.12)],[-r+.1,Re(s,.3,2.24,.14)],[.95,Re(s,.3,2.24,.14)],[1.45,Re(s*.99,.3,1.75,.12)],[1.62,Re(s*.98,.3,1.2,.12)],[r-.1,Re(s*.92,.34,1.02,.12)],[r,Re(s*.82,.4,.9,.1)]],$e),i.quad([-.78,1.24,1.62],[.78,1.24,1.62],[.74,2.02,1.16],[-.74,2.02,1.16],Ui);for(let o of[-1,1]){i.box(o*(s+.004),1.3,.95,.02,.5,.7,Ui),i.box(o*(s+.004),1,-.6,.015,.16,3.5,e),i.box(o*.7,.72,r-.06,.3,.18,.1,zi),i.box(o*.8,.9,-r,.16,.4,.05,bs),i.box(o*.42,2.24,.5,.5,.16,.24,o>0?n:e);for(let a of[1.5,-1.5])i.cyl(o*s-(o>0?.1:-.085),.36,a,.42,.015,Te,14,"x"),t&&ri(i,o*(s-.09),.34,a,.34)}i.box(0,1.35,-r,1.5,.55,.04,Ui),i.box(0,.3,r-.04,1.6,.14,.12,Te),i.box(0,.3,-r,1.7,.14,.1,Te)},auto(i,t){let e=$e,n=L("#f2c313"),s=L("#1d1e20");i.loft([[1.28,Re(.2,.42,.86,.05)],[1.1,Re(.38,.34,1.02)],[.72,Re(.6,.3,1.08)],[.55,Re(.64,.28,1.06)]],e),i.box(0,.28,-.25,1.24,.1,1.7,s),i.loft([[-.35,Re(.65,.3,.86)],[-1.28,Re(.64,.34,.92)],[-1.36,Re(.55,.42,.86)]],e),i.box(0,.86,-.72,1.12,.12,.5,s),i.box(0,.95,-1,1.12,.5,.12,s),i.box(0,.62,.22,.52,.1,.36,s),i.loft([[.86,[[.5,1.58],[.52,1.66],[.42,1.74]]],[.3,[[.64,1.6],[.65,1.72],[.5,1.84]]],[-1.1,[[.65,1.55],[.65,1.7],[.5,1.84]]],[-1.4,[[.6,1.3],[.58,1.5],[.46,1.64]]]],n),i.quad([-.52,1.06,.74],[.52,1.06,.74],[.47,1.6,.84],[-.47,1.6,.84],Ui),i.quad([.5,.9,-1.345],[-.5,.9,-1.345],[-.5,1.35,-1.41],[.5,1.35,-1.41],s);for(let r of[-1,1])i.box(r*.56,1,.75,.05,.62,.05,s,0),i.box(r*.62,.84,-.36,.05,.78,.05,s),i.box(r*.62,.84,-1.24,.05,.72,.08,n),i.box(r*.45,.5,-1.36,.16,.12,.05,bs),t&&ri(i,r*.56,.23,-.95,.23,.14);t&&ri(i,0,.23,1.02,.23,.12),i.cyl(-.02,.86,1.24,.12,.04,zi,8,"x"),i.box(0,.8,1.27,.2,.16,.05,zi),t&&oh(i,0,.74,.18,L("#a8875a"),{pants:L("#8a7049")})},bike(i,t){i.box(0,.5,.02,.22,.22,.55,Te),i.loft([[.42,Re(.1,.74,.98,.04)],[.15,Re(.17,.7,1.02,.05)],[-.15,Re(.14,.72,.92,.04)]],$e),i.loft([[-.1,Re(.13,.76,.88,.03)],[-.85,Re(.11,.84,.97,.03)]],Zm),i.loft([[-.35,Re(.12,.56,.78,.03)],[-.98,Re(.06,.78,.9,.03)]],$e),t&&(i.box(0,.34,.62,.08,.7,.08,as,0),i.box(0,1.03,.5,.64,.05,.05,Te),i.box(0,.82,.7,.18,.2,.1,zi)),i.box(0,.8,-1,.12,.08,.05,bs),i.cyl(-.17,.36,-.5,.055,.06,as,8,"x"),i.box(.16,.32,-.45,.08,.09,.7,as),t&&(ri(i,0,.3,.68,.3,.1),ri(i,0,.3,-.62,.3,.12))},cycle(i,t){let e=(n,s,r,o)=>{let a=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],l=Math.hypot(...a),c=6,h=[],u=[1,0,0],d=[0,a[2]/l,-a[1]/l];for(let f=0;f<=c;f++){let p=f/c*6.283,m=Math.cos(p),g=Math.sin(p),x=[u[0]*m,d[1]*g,d[2]*g];for(let _ of[n,s])h.push(i.v(_[0]+x[0]*r,_[1]+x[1]*r,_[2]+x[2]*r,...x,o))}for(let f=0;f<c;f++){let p=f*2;i.i.push(h[p],h[p+1],h[p+2],h[p+1],h[p+3],h[p+2],h[p],h[p+2],h[p+1],h[p+1],h[p+2],h[p+3])}};e([0,.32,.02],[0,.86,-.24],.02,$e),e([0,.32,.02],[0,.8,.42],.02,$e),e([0,.82,-.22],[0,.84,.42],.02,$e);for(let n of[-1,1])e([n*.05,.32,.02],[n*.06,.33,-.52],.012,$e),e([n*.04,.82,-.22],[n*.06,.33,-.52],.012,$e),i.box(n*.07,.68,-.62,.015,.02,.44,Te);i.box(0,.69,-.62,.16,.02,.44,Te),i.box(0,.88,-.3,.15,.07,.26,Te,0,.8,.8),i.box(0,.56,-.86,.07,.06,.03,bs),i.box(0,.64,-.52,.07,.02,.4,Zm),t&&(ri(i,0,.33,.56,.33,.04),ri(i,0,.33,-.52,.33,.04),i.box(0,.33,.54,.05,.72,.05,as),i.box(0,1.02,.4,.5,.03,.03,Te),oh(i,0,.94,-.28,L("#4f7f5a"),{pants:L("#c9bda0")}))},jeep(i,t){let s=$e,r=L("#c9cdd0"),o=L("#1d1e20"),a=L("#6b4a34");i.loft([[.62,Re(.84*.8,.42,1,.06)],[.8,Re(.84*.8,.42,1.04,.08)],[1.85-.1,Re(.84*.72,.42,.98,.08)],[1.85,Re(.84*.7,.46,.94,.06)]],s),i.box(0,.38,-.45,.84*1.9,.1,2.3,o);for(let l of[-1,1])if(i.box(l*(.84-.03),.46,-1.2,.07,.56,1.2,s),i.box(l*(.84-.03),.46,-.32,.07,.3,.7,s),i.box(l*(.84-.03),.46,.34,.07,.56,.62,s),i.box(l*.84*.9,.8,1.28,.34,.07,.92,s),i.box(l*.84*.9,.62,.84,.34,.24,.08,s),i.box(l*.84*.9,.84,-1.2,.3,.06,.95,s),i.cyl(l*.42-.1,.78,1.85-.02,.12,0,zi,10,"x"),i.box(l*.4,.68,1.85+.005,.2,.2,.04,zi),i.box(l*(.84-.1),.56,-1.85+.04,.16,.2,.06,bs),i.box(l*.72,1.02,.6,.05,.56,.05,o),i.box(l*.72,1,-.95,.06,.72,.06,o),i.box(l*.72,1.36,-1.34,.06,.06,.84,o),i.box(l*.72,1,-1.74,.06,.4,.06,o),i.box(l*.36,.48,-.32,.5,.24,.5,a),i.box(l*.36,.7,-.62,.5,.58,.13,a),t)for(let c of[1.18,-1.18])ri(i,l*(.84-.06),.36,c,.36,.22);i.box(0,.46,-1.85+.06,.84*1.9,.56,.07,s),i.box(0,.72,-1.5,1.4,.1,.4,a),i.box(0,1.55,.6,1.49,.05,.05,o),i.box(0,1.02,.6,1.49,.05,.05,o),i.box(0,1.67,-.95,1.5,.06,.06,o),i.box(0,.96,.5,1.44,.14,.26,o);for(let l=-3;l<=3;l++)i.box(l*.08,.6,1.85+.005,.035,.26,.03,o);i.box(0,.4,1.85+.06,1.5,.13,.1,r),i.box(0,.4,-1.85-.02,1.5,.13,.1,r),i.cyl(-.09,.82,-1.85-.06,.33,.18,ah,14,"x"),t&&oh(i,-.36,.74,-.3,L("#e9e4d6"))},bus(i,t){let s=$e;i.loft([[-4.9,Re(1.2*.97,.38,2.95,.2)],[-4.9+.15,Re(1.2,.34,3.05,.2)],[4.9-.3,Re(1.2,.34,3.05,.2)],[4.9,Re(1.2*.95,.4,2.9,.25)]],s);for(let r of[-1,1]){i.box(r*(1.2+.003),1.45,-.2,.02,.95,8.9,Ui);for(let o=-4.2;o<4.4;o+=1.42)i.box(r*(1.2+.01),1.45,o,.02,.95,.1,s);i.box(r*(1.2+.006),.95,0,.02,.22,9.4,L("#e9e4d6"));for(let o of[3.1,-2.9])i.cyl(r*1.2-(r>0?.1:-.085),.5,o,.58,.015,Te,14,"x"),t&&ri(i,r*(1.2-.14),.48,o,.48,.26);i.box(r*.85,.7,4.9+0,.3,.2,.06,zi),i.box(r*.95,.9,-4.9,.2,.4,.05,bs)}i.box(0,1.35,4.9-.03,2.05,1.15,.06,Ui),i.box(0,2.56,4.9-.06,1.7,.28,.1,L("#ffb02e")),i.box(0,1.6,-4.9+.01,1.8,.9,.05,Ui)},truck(i,t){let e=$e,n=L("#7a4a2a");i.loft([[3.6,Re(1,.55,2.25,.15)],[3.45,Re(1.1,.5,2.4,.15)],[2.1,Re(1.1,.5,2.45,.15)]],e),i.box(0,1.45,3.58,1.85,.72,.06,Ui),i.box(0,2.45,2.75,2.1,.45,1.2,L("#f0c020"),0,.96,.8),i.box(0,.55,-.8,.9,.25,6,Te),i.box(0,.8,-.95,2.3,.15,5.6,Te);for(let s of[-1,1]){i.box(s*1.13,.95,-.95,.08,1.35,5.6,n);for(let r=-3.4;r<1.8;r+=.86)i.box(s*1.18,.9,r,.06,1.45,.1,L("#e2b13c"));i.box(s*1.112,1.5,2.8,.02,.6,.8,Ui),i.box(s*.8,.75,3.6,.3,.22,.08,zi),i.box(s*.95,.7,-3.78,.22,.16,.06,bs);for(let r of[2.8,-1.7,-2.8])ri(i,s*.95,.48,r,.48,.3)}i.box(0,.95,-3.75,2.3,1.35,.08,L("#d4552a")),i.box(0,.95,1.82,2.3,1.35,.08,n),i.box(0,1.9,-.95,2.16,.3,5.4,L("#b79a6a"),0,.7,.92)}},Zm=L("#202124"),Le={car:{n:"Hatchback",hw:.83,hl:1.88,top:33,acc:8.2,grip:8,wb:2.32,r:.31,track:.74,ch:1.35,cd:6.2,tone:1,cols:["#d8dadc","#c5342b","#2f5f9e","#e9e6dd","#6f7478","#e0a21c","#1f2a36","#8c2f39"]},suv:{n:"SUV",hw:.9,hl:2.13,top:36,acc:8.6,grip:6.6,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f1f1ee","#23262a","#5a2d2d","#4c5a48","#a7adb2"]},auto:{n:"Auto",hw:.65,hl:1.33,top:17.5,acc:5.2,grip:7,wb:2,r:.23,track:.56,ch:1.4,cd:5.2,tone:1.7,cols:["#1f7a3d","#1f7a3d","#262729","#2b6cb0"]},bike:{n:"Bike",hw:.33,hl:1,top:35,acc:11,grip:9,wb:1.3,r:.3,track:0,ch:1.35,cd:4.6,tone:1.5,cols:["#b3201c","#1d1f24","#2353a5","#e07b1a"]},cycle:{n:"Cycle",hw:.28,hl:.92,top:9.5,acc:4.2,grip:10,wb:1.08,r:.33,track:0,ch:1.4,cd:4,tone:0,cols:["#1f2a36","#a3231d","#1f6a3d","#2353a5"]},jeep:{n:"Jeep",hw:.84,hl:1.9,top:31,acc:8,grip:6.4,wb:2.36,r:.36,track:.78,ch:1.55,cd:6,tone:.8,cols:["#4c5a38","#b03a26","#e0a21c","#d8d2c0","#2b4f6e"]},bus:{n:"City bus",hw:1.2,hl:4.95,top:21,acc:3.6,grip:6,wb:6,r:.48,track:1.06,ch:2.9,cd:13,tone:.5,cols:["#2f8fc4","#c94436","#3d8f5a"]},truck:{n:"Truck",hw:1.18,hl:3.8,top:20,acc:3.4,grip:6,wb:4.6,r:.48,track:.95,ch:2.6,cd:11,tone:.45,cols:["#e06a1f","#c23a2a","#d99a1c"]},ambulance:{n:"Ambulance",hw:.95,hl:2.45,top:34,acc:8,grip:6.8,wb:3,r:.34,track:.86,ch:2,cd:7.6,tone:.75,cols:["#f7f7f5"]},police:{n:"Police",hw:.9,hl:2.13,top:34,acc:9.4,grip:7.4,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f4f5f7"]}},Ff={};function Pa(i,t,e){let n=i+(t?1:0)+(e?"p":"");if(!Ff[n]){let s=new ee;jm[i](s,t||i==="truck"),i==="bike"&&t&&!e&&oh(s,0,.92,-.3,L("#4a6a8a"),{helmet:L("#c9c9c9")}),Ff[n]=s.geo()}return Ff[n]}function lh(i){let t=new ee(!1,!0),e=i==="sari"?$e:L({kurta:"#e6e0d2",kurti:"#f2c14e"}[i]||"#2b3345"),n=i==="shirt"?os:$e,s=i==="kurta"||i==="kurti";if(i==="sari"){t.cyl(0,.07,0,.25,.42,$e,12,"y",.225),t.cyl(0,.49,0,.225,.56,$e,12,"y",.165);for(let r of[-1,1])t.lw=[r,.86],t.box(r*.09,.02,.07,.1,.07,.24,os)}else for(let r of[-1,1])t.lw=[r,.86],t.cyl(r*.1,.1,0,.058,.37,e,7,"y",.078),t.cyl(r*.1,.47,0,.078,.41,e,7,"y",.1),t.ball(r*.1,.47,0,.078,.07,.078,e,e,7,4),t.box(r*.1,.02,.05,.12,.09,.26,Te);t.lw=[0,0];{let r=s?.62:i==="sari"?.97:.84;t.loft([[-.125,[[.1,r+.03],[.15,1.2],[.1,1.38]]],[-.09,[[.17,r],[.19,1.18],[.15,1.41]]],[.09,[[.17,r],[.19,1.18],[.15,1.41]]],[.125,[[.1,r+.03],[.15,1.2],[.1,1.38]]]],$e)}t.cyl(0,1.38,0,.05,.12,os,7),t.ball(0,1.565,.012,.098,.135,.11,os,os,9,7),t.ball(0,1.615,-.022,.108,.115,.115,Ys,Ys,9,6),t.box(0,1.535,.112,.024,.045,.026,os);for(let r of[-1,1])t.box(r*.04,1.572,.103,.024,.014,.014,Te);if(t.box(0,1.49,.098,.045,.01,.014,L("#5a2e22")),i==="sari"&&(t.ball(0,1.6,-.06,.13,.16,.11,Ys,Ys,7,5),t.box(.08,.9,.13,.16,.52,.05,L("#f0c84a"))),i==="kurti"){let r=L("#f2c14e");t.ball(0,1.6,-.05,.125,.15,.11,Ys,Ys,8,6),t.cyl(0,1.02,-.17,.02,.5,Ys,6,"y",.042),t.ball(0,1,-.17,.034,.05,.034,r,r,6,4);for(let o of[-1,1])t.box(o*.1,.92,.155,.085,.5,.03,r),t.box(o*.1,1.36,.03,.09,.06,.2,r),t.ball(o*.1,1.53,0,.014,.024,.014,L("#e8b53a"),L("#e8b53a"),5,4);t.ball(0,1.615,.115,.011,.011,.008,L("#b3201c"),L("#b3201c"),5,4)}for(let r of[-1,1])t.lw=[-r,1.38],t.cyl(r*.215,.84,0,.036,.26,n,7,"y",.046),t.cyl(r*.215,1.1,0,.046,.28,n,7,"y",.058),t.ball(r*.2,1.37,0,.066,.05,.07,$e,$e,7,5),t.ball(r*.215,.81,0,.042,.06,.045,os,os,6,4),i==="shirt"&&t.cyl(r*.215,1.17,0,.068,.22,$e,7,"y",.062);return t.geo()}function Qm(){let i=new ee,t=L("#e9e0d0"),e=L("#bda88a"),n=(s,r,o)=>[[s*.5,r],[s,r+(o-r)*.3],[s,r+(o-r)*.7],[s*.45,o]];i.loft([[.75,n(.2,.85,1.35)],[.45,n(.3,.68,1.42)],[-.4,n(.32,.62,1.36)],[-.85,n(.26,.74,1.36)],[-.98,n(.12,.95,1.3)]],t),i.ball(0,1.42,.4,.16,.17,.22,t,t),i.loft([[1.3,n(.09,1.2,1.38)],[1.05,n(.14,1.2,1.52)],[.7,n(.16,1,1.42)]],t),i.box(0,1.18,1.32,.15,.14,.08,e);for(let s of[-1,1])i.box(s*.17,0,.5,.12,.8,.14,e),i.box(s*.18,0,-.68,.13,.85,.16,e),i.box(s*.22,1.4,1.02,.2,.05,.1,e),i.cyl(s*.1,1.5,1,.035,.22,L("#4a4038"),5,"y",.005),i.box(s*.1,1.36,1.17,.04,.05,.04,Te);return i.box(0,.55,-.98,.05,.75,.05,e),i.box(0,.45,-.98,.09,.16,.08,Te),i.geo()}function Of(i){let t=new ee,e=wn(i*31+3),n=L("#5d4632");if(i===2){for(let a=0;a<7;a++)t.cyl(Math.sin(a*.3)*.16,a*1,a*.06,.17-a*.008,1.05,L(a%2?"#7d6a52":"#8a765c"),6);for(let a=0;a<11;a++){let l=a/11*6.283+e()*.3,c=Math.sin(l),h=Math.cos(l),u=2.5+e()*.6,d=.15,f=7,p=.12;for(let m=1;m<=4;m++){let g=m/4,x=.15+g*u,_=7+Math.sin(g*2.4)*.75-g*g*1.5,w=m===4?.02:.34,y=(M,v,b,A)=>[c*M+h*b*A,v-b*.35,h*M-c*b*A+.36],S=L(m%2?"#5f8a34":"#6f9a3e");for(let M of[1,-1]){let v=[c*d,f,h*d+.36],b=y(d,f,p,M),A=y(x,_,w,M),E=[c*x,_,h*x+.36];t.quad(v,b,A,E,S,[0,1,0]),t.quad(E,A,b,v,S,[0,1,0])}d=x,f=_,p=w}}return t.geo()}let s=[["#7f9c3f","#3c5422"],["#8fae49","#465f26"],0,["#e2562a","#6b6a28"]][i].map(L),r=[3.1,2.5,0,2.7][i];t.cyl(0,0,0,.2,r,n,6,"y",.13);for(let a of[.6,2.7,4.7]){let l=Math.sin(a)*.5,c=Math.cos(a)*.5;t.quad([-.06,r-.7,0],[.06,r-.7,0],[l+.05,r+.6,c],[l-.05,r+.6,c],n,[0,0,1]),t.quad([l-.05,r+.6,c],[l+.05,r+.6,c],[.06,r-.7,0],[-.06,r-.7,0],n,[0,0,1])}let o=i===3?8:9;for(let a=0;a<o;a++){let l=a*2.4,c=a?.55+e()*1.25:0,h=r+.5+(a?e()*1.5:1.5)*(i===3?.55:1),u=.85+e()*.55,d=.8+e()*.35;t.ball(Math.sin(l)*c,h,Math.cos(l)*c,u*1.08,u*.74,u*1.08,s[0].map(f=>f*d),s[1].map(f=>f*d),8,5,.34,e)}return t.geo()}function ch(i,t=!1){let e=new ee(!0),n=wn(i*31+5),s=L("#6a5340"),r=i===4,o=[["#93b04a","#34491c"],["#a5c257","#3d5820"],0,["#f0693a","#74601f"],["#90ab50","#3b5022"]][i].map(L),a=[3.2,2.6,0,2.7,.1][i],l=[2.5,2.1,0,2.5,.85][i],c=[1.75,1.9,0,1.15,.6][i],h=r?.45:a+c*.62,u=(_,w,y,S,M,v,b)=>{let A=[_,w,y,S].map((E,I)=>e.v(E[0],E[1],E[2],M[0],M[1],M[2],v[I],b[I][0],b[I][1]));e.i.push(A[0],A[1],A[2],A[0],A[2],A[3],A[0],A[2],A[1],A[0],A[3],A[2])},d=[[.03,.03],[.06,.03],[.06,.06],[.03,.06]];if(!r){let _=e.p.length/3;if(e.cyl(0,0,0,.21,a+.5,s,t?4:7,"y",.12),!t)for(let w of[.6,2.7,4.7]){let y=Math.sin(w)*1.1,S=Math.cos(w)*1.1;u([-.07,a-.7,0],[.07,a-.7,0],[y+.04,a+.9,S],[y-.04,a+.9,S],[0,.3,1],[s,s,s,s],d)}for(let w=_;w<e.p.length/3;w++)e.f[w*3]=.04,e.f[w*3+1]=.04}{let _=e.p.length/3;e.ball(0,h,0,l*.62,c*.62,l*.62,o[1].map(w=>w*1.25),o[1].map(w=>w*.6),7,5,.4,n);for(let w=_;w<e.p.length/3;w++)e.f[w*3]=.04,e.f[w*3+1]=.04}let f=r?t?4:9:t?9:30,p=r?.75:t?2.1:1.35;for(let _=0;_<f;_++){let w=1-(_+.5)/f*1.8,y=Math.sqrt(Math.max(0,1-w*w)),S=_*2.39996+n()*.4,M=[Math.sin(S)*y,w,Math.cos(S)*y],v=.72+n()*.2,b=[M[0]*l*v,h+M[1]*c*v,M[2]*l*v],A=p*(.8+n()*.5),E=[M[0]+(n()-.5)*.9,M[1]+(n()-.5)*.9+.25,M[2]+(n()-.5)*.9],I=Math.hypot(...E)||1;E=E.map(tt=>tt/I);let N=[E[2],0,-E[0]],D=Math.hypot(...N)||1;N=N.map(tt=>tt/D);let z=[E[1]*N[2]-E[2]*N[1],E[2]*N[0]-E[0]*N[2],E[0]*N[1]-E[1]*N[0]],W=(tt,lt)=>[0,1,2].map(dt=>b[dt]+(N[dt]*tt+z[dt]*lt)*A),X=[M[0]*.8,M[1]*.7+.45,M[2]*.8],B=Math.hypot(...X),F=X.map(tt=>tt/B),O=.85+n()*.3,G=tt=>{let lt=Math.max(0,Math.min(1,(tt-h+c)/(2*c)));return[0,1,2].map(dt=>(o[1][dt]+(o[0][dt]-o[1][dt])*lt)*O*1.25)},K=W(-1,-1),Q=W(1,-1),ot=W(1,1),q=W(-1,1);u(K,Q,ot,q,F,[G(K[1]),G(Q[1]),G(ot[1]),G(q[1])],[[.12,.12],[.96,.06],[.96,.96],[.06,.96]])}let m=e.geo(),g=m.attributes.fuv,x=new Float32Array(g.count*2);for(let _=0;_<g.count;_++)x[_*2]=g.getX(_),x[_*2+1]=g.getY(_);return m.deleteAttribute("fuv"),m.setAttribute("uv",new He(x,2)),m}function t0(){let i=new ee,t=L("#8f979c");i.cyl(0,0,0,.1,7.4,t,6,"y",.06);for(let e of[-1,1])i.quad([0,7.2,-.04],[e*1.7,7.75,-.04],[e*1.7,7.83,-.04],[0,7.3,-.04],t),i.quad([e*1.7,7.75,.04],[0,7.2,.04],[0,7.3,.04],[e*1.7,7.83,.04],t),i.box(e*1.85,7.7,0,.7,.12,.24,t),i.box(e*1.85,7.66,0,.6,.05,.2,zi,0,1,1,!0);return i.geo()}function e0(){let i=new ee,t=L("#a39c90");i.cyl(0,0,0,.13,7.6,t,6,"y",.09),i.box(0,7,0,1.5,.1,.1,L("#55504a")),i.box(0,6.3,0,1.1,.1,.1,L("#55504a"));for(let e of[-.65,0,.65])i.cyl(e,7.1,0,.05,.16,L("#f0ece4"),5);return i.geo()}function n0(){let i=new ee,t=L("#9a6a3c");i.box(0,.72,0,1.1,.1,1.9,t);for(let s of[-1,1])i.box(s*.52,.8,0,.05,.22,1.9,L("#c23a2a")),ri(i,s*.5,.36,.5,.36,.05),ri(i,s*.5,.36,-.5,.36,.05);let e=wn(3),n=["#e8b53a","#d9682c","#7fae3d","#c93b32","#f0e3c0"].map(L);for(let s=0;s<24;s++)i.ball((s%4-1.5)*.25,.88+e()*.06,(Math.floor(s/4)-2.5)*.29,.12,.11,.12,n[s/5|0],void 0,5,4);i.cyl(0,.8,0,.025,1.6,as,5);for(let s=0;s<8;s++){let r=s/8*6.283,o=(s+1)/8*6.283,a=L(s%2?"#f6f0e0":"#e2632b"),l=(c,h,u)=>[Math.sin(c)*h,u,Math.cos(c)*h];i.quad(l(r,1.35,2.05),l(o,1.35,2.05),l(o,.02,2.5),l(r,.02,2.5),$e.map((c,h)=>a[h])),i.quad(l(o,1.35,2.05),l(r,1.35,2.05),l(r,.02,2.48),l(o,.02,2.48),a.map(c=>c*.6))}return i.geo()}var qn=L("#17181b"),Ir=L("#ffffff"),Ss=L("#8a5a3c"),La=L("#15100d"),Bf=L("#b9bdc0"),mM=i=>`attribute vec2 limb; uniform float time; ${i?"attribute vec3 act;":"uniform vec3 act;"}
mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void walk(inout vec3 p, inout vec3 n, bool nrm) {
  float ph = act.x, am = act.y, pose = act.z, y0 = p.y, run = max(0., am - 1.);
  if (limb.y > 0.) {
    bool leg = limb.y < 1.; float q = ph + (limb.x < 0. ? 3.1416 : 0.), hip = .5 * sin(q) * am, knee = 0., j = leg ? .47 : 1.1;
    if (leg) knee = (.08 + .85 * max(0., cos(q))) * min(am, 1.4);
    else { hip *= .85; knee = -(.18 + .12 * am + run * 2.2 + .25 * am * max(0., sin(q)));
      if (pose > .5 && limb.x > 0.) { if (pose < 1.5) { float g = sin(time * 1.1 + ph) * .5 + .5; hip = .15 + .5 * g; knee = -(.5 + g * (1. + .35 * sin(time * 5. + ph))); } else { hip = 2.75; knee = -.25; } } }
    vec2 v = p.zy, m = n.zy; if (y0 < j - .001) { v -= vec2(0., j); v = turn(-knee) * v; m = turn(-knee) * m; v += vec2(0., j); }
    v -= vec2(0., limb.y); v = turn(hip) * v; m = turn(hip) * m; v += vec2(0., limb.y); p.zy = v; n.zy = m;
    if (pose > 1.5 && limb.x > 0. && !leg) p.x += sin(time * 7.) * .16 * max(0., p.y - 1.5);
  } else if (y0 < .8) { p.z += sin(ph) * .09 * (.95 - y0) * am; p.x += cos(ph) * .03 * (.95 - y0) * am; }
  float up = smoothstep(.8, 1.35, p.y); if (limb.y < .01 || limb.y > 1.) { p.xz = turn(sin(ph) * .13 * am * up) * p.xz; p.z += (p.y - .86) * (.03 * am + run * .3) * step(.86, p.y); }
  if (pose > .5) { float w = sin(time * .8 + ph * 3.) * .02; p.x += w * p.y; if (y0 > 1.4 && limb.y < .01) p.xz = turn(sin(time * .6 + ph) * .35) * p.xz; }
  p.y -= .86 * (1. - cos(.5 * sin(ph) * am)) - run * .12 * abs(cos(ph)); p.x += cos(ph) * .02 * min(am, 1.);
}`,gM="attribute vec2 limb; attribute vec3 act; uniform float time; void walk(inout vec3 p, inout vec3 n, bool nrm) { if (limb.y > 0.) { float a = sin(act.x + (limb.x < 0. ? 3.1416 : 0.)) * .6 * min(act.y, 1.); float d = limb.y - p.y; p.z += d * sin(a); p.y = limb.y - d * cos(a); } else { float t = max(0., -p.z - .3); p.x += sin(time * 11.) * t * .5; p.y += abs(cos(act.x)) * .025 * min(act.y, 1.); if (p.z > .3) p.y += sin(time * 1.7 + act.x * .3) * .03; } }";function dh(i,t){let e={act:{value:new H},time:Jt.time},n=t?gM:mM(i),s=(r,o)=>(r.onBeforeCompile=a=>{Object.assign(a.uniforms,e),a.vertexShader=n+`
`+a.vertexShader.replace("#include <beginnormal_vertex>",o?`#include <beginnormal_vertex>
{ vec3 q = position; walk(q, objectNormal, true); }`:"#include <beginnormal_vertex>").replace("#include <begin_vertex>","vec3 transformed = position; { vec3 q = vec3(0., 1., 0.); walk(transformed, q, false); }")},r.customProgramCacheKey=()=>`body${i?1:0}${t?1:0}${o?1:0}`,r);return{m:Ms(s(new Ae({vertexColors:!0}),!0)),depth:s(new lo({depthPacking:cf}),!1),u:e}}function s0(){let i=new Ae({vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Jt.time,t.vertexShader=`uniform float time;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; { float k = instanceMatrix[3].x * .7 + instanceMatrix[3].z, h = smoothstep(.62, 1.15, position.z), t = step(position.z, -.94) * step(position.x * position.x, .003);
    transformed.y += h * (sin(time * .7 + k) * .1 - .05 + sin(time * 5. + k) * .008); transformed.x += h * sin(time * .45 + k) * .12; transformed.x += t * sin(time * 2.6 + k) * .32 * max(0., 1.3 - position.y); }`)},Ms(i)}function r0(){let i=new ee(!1,!0),t=(e,n,s)=>[[e*.5,n],[e,n+(s-n)*.35],[e,n+(s-n)*.7],[e*.45,s]];i.loft([[.3,t(.09,.34,.6)],[.12,t(.115,.3,.6)],[-.2,t(.09,.36,.58)],[-.34,t(.06,.42,.56)]],Ir),i.loft([[.5,t(.075,.56,.76)],[.4,t(.085,.52,.78)],[.24,t(.07,.42,.64)]],Ir),i.box(0,.57,.55,.075,.08,.16,Ir),i.box(0,.62,.635,.04,.035,.03,qn);for(let e of[-1,1])i.box(e*.06,.74,.4,.045,.1,.03,Ir,0,.3,1),i.box(e*.045,.68,.497,.02,.02,.02,qn);i.quad([-.02,.54,-.32],[.02,.54,-.32],[.012,.78,-.52],[-.012,.78,-.52],Ir),i.quad([.02,.54,-.32],[-.02,.54,-.32],[-.012,.78,-.52],[.012,.78,-.52],Ir);for(let[e,n,s]of[[.07,.2,1],[-.07,.2,-1],[.06,-.25,-1],[-.06,-.25,1]])i.lw=[s,.4],i.cyl(e,0,n,.022,.42,Ir,5,"y",.042);return i.geo()}var i0=new H(0,1,0),hh=new H,Pr=new H,$s=new H,_o=new H,Zs=new H,uh=(i,t,e,n,s)=>{let r=new ee;return r.cyl(0,0,0,t,i,n,7,"y",e),r.ball(0,0,0,t,t,t,n,n,7,4),s&&s(r,i),r.geo()},xM=(i,t)=>i.ball(0,t+.02,0,.045,.055,.045,Ss,Ss,6,4),vM=(i,t)=>i.box(0,t-.03,.05,.1,.08,.24,qn),kf={bike:{hip:[0,.9,-.3],lean:.3,bar:[0,1.04,.46],grip:[.31,0,-.06],peg:[.17,.36,-.12],ground:1,helmet:1},cycle:{hip:[0,.98,-.34],lean:.34,bar:[0,1.02,.42],grip:[.24,0,-.1],crank:[.12,.32,.02,.16],ground:1},auto:{hip:[0,.78,.14],lean:.12,bar:[0,1,.66],grip:[.26,0,-.06],peg:[.16,.4,.52]},jeep:{hip:[-.36,.72,-.22],lean:-.06,wheel:[-.36,1.06,.32,.17],peg:[.12,.42,.52]}},Hf={m:"#d9482b",f:"#c21f7a"},fh=class{constructor(t,e,n,s="m"){let r=this.s=kf[t];this.g=new Mn,this.t=0,this.crank=0,this.stand=0,this.ax=0;let o=p=>{let m=new re(p,e);return m.castShadow=n,m},a=s==="f",l=L(Hf[s]),c=L(a?"#f2c14e":"#29405e");{let p=new ee;if(p.loft([[-.12,[[.1,0],[.14,.3],[.09,.5]]],[-.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.12,[[.1,0],[.14,.3],[.09,.5]]]],l),p.cyl(0,.5,0,.05,.1,Ss,7),a){p.cyl(0,.16,-.17,.02,.46,La,6,"y",.04),p.ball(0,.14,-.17,.032,.05,.032,c,c,6,4);for(let m of[-1,1])p.box(m*.1,.12,.15,.08,.4,.03,c)}this.torso=o(p.geo())}{let p=new ee;p.ball(0,.14,.012,.098,.135,.11,Ss,Ss,9,7);let m=L("#e8b53a");r.helmet?(p.ball(0,.18,-.02,.135,.14,.15,m,m,10,7),p.box(0,.13,.1,.17,.07,.05,L("#1c2a33"))):p.ball(0,.19,-.022,.108,.115,.115,La,La,9,6),p.box(0,.11,.112,.024,.045,.026,Ss),this.head=o(p.geo()),this.head.position.y=.57,this.torso.add(this.head)}this.torso.rotation.order=this.head.rotation.order="YXZ",this.g.add(this.torso);let h=uh(.29,.058,.046,l),u=uh(.27,.043,.034,Ss,xM),d=uh(.42,.092,.068,c),f=uh(.42,.066,.05,c,vM);this.limbs=[1,-1].flatMap(p=>[{s:p,arm:1,a:o(h),b:o(u),l:.29,k:.29},{s:p,arm:0,a:o(d),b:o(f),l:.42,k:.42}]);for(let p of this.limbs)this.g.add(p.a,p.b);if(r.bar){let p=new ee,m=r.grip[0];p.cyl(-m-.06,0,r.grip[2],.02,m*2+.12,qn,6,"x");for(let g of[-1,1])p.cyl(g*m-.06,0,r.grip[2],.03,.12,qn,6,"x");if(t!=="auto"){if(p.box(0,-.72,.17,.07,.74,.07,Bf),t==="bike"){p.box(0,-.22,.25,.18,.2,.1,L("#fff6d8"));for(let g of[-1,1])p.cyl(g*.26,.02,-.02,.008,.16,qn,4),p.ball(g*.27,.2,-.02,.06,.04,.015,qn,qn,6,4)}}else p.box(0,-.4,0,.07,.42,.07,qn);this.bar=o(p.geo()),this.bar.position.set(...r.bar)}if(r.wheel){let p=new ee,m=r.wheel[3];for(let g=0;g<14;g++){let x=g/14*6.283;p.ball(Math.sin(x)*m,Math.cos(x)*m,0,.038,.038,.02,qn,qn,5,3)}p.box(0,-.012,0,m*1.9,.03,.02,qn),p.box(0,-m,0,.03,m,.02,qn),this.bar=o(p.geo()),this.bar.position.set(...r.wheel.slice(0,3)),this.bar.rotation.order="ZYX"}if(this.g.add(this.bar),r.crank){let p=new ee,m=r.crank[3];for(let g of[-1,1])p.box(g*.07,g>0?0:-m,0,.02,m,.025,Bf),p.box(g*.12,g*m-.012,0,.1,.025,.07,qn);p.cyl(-.06,0,0,.09,.012,Bf,12,"x"),this.pedal=o(p.geo()),this.pedal.position.set(0,r.crank[1],r.crank[2]),this.g.add(this.pedal)}}reach(t,e,n,s){$s.subVectors(n,e);let r=$s.length()||.01,o=t.l+t.k-.004;r>o&&(n.copy(e).addScaledVector($s,o/r),$s.subVectors(n,e),r=o),$s.divideScalar(r);let a=(t.l*t.l-t.k*t.k+r*r)/(2*r),l=Math.sqrt(Math.max(0,t.l*t.l-a*a));if(Zs.copy(s).addScaledVector($s,-s.dot($s)).normalize(),_o.copy(e).addScaledVector($s,a).addScaledVector(Zs,l),t.a.position.copy(e),t.a.quaternion.setFromUnitVectors(i0,Zs.subVectors(_o,e).normalize()),t.b.position.copy(_o),Zs.subVectors(n,_o).normalize(),t.arm)t.b.quaternion.setFromUnitVectors(i0,Zs);else{let c=Zs.clone(),h=new H().crossVectors(c,new H(0,0,1)).normalize(),u=new H().crossVectors(h,c);t.b.quaternion.setFromRotationMatrix(new Se().makeBasis(h,c,u))}}update(t,e){let n=this.s,s=e.vf||0,r=Math.min(1,t*7),o=e.steer||0;this.t+=t,this.ax+=((e.ax||0)-this.ax)*r;let a=Math.abs(s)<1.3?1:0;this.stand+=(a*(n.ground||0)-this.stand)*Math.min(1,t*6),n.crank&&(this.crank+=s*t*1.25,this.pedal.rotation.x=this.crank);let l=e.lean||0,c=n.crank?Math.sin(this.crank)*.05*Math.min(1,Math.abs(s)/4):0,h=this.torso;h.position.set(...n.hip),h.position.y+=Math.sin(this.t*1.7)*.004+(e.hv||0)*.02,h.rotation.set(n.lean+Math.min(.28,Math.max(0,s)*.009)*(n.ground||.2)-this.ax*.011,-o*.12,-l*.35+c-(n.ground?0:(e.roll||0)*1.6)),this.head.rotation.set(-h.rotation.x*.85+Math.sin(this.t*.5)*.03,o*.9+(a?Math.sin(this.t*.7)*.35:Math.sin(this.t*.33)*.08),-l*.4-c),n.wheel?this.bar.rotation.set(-.45,0,-o*3.2):this.bar.rotation.y=o*(n.ground?.8:1.1),this.torso.updateMatrix(),this.bar.updateMatrix();for(let u of this.limbs){let d=u.s;if(u.arm)hh.set(d*.17,.47,0).applyMatrix4(h.matrix),n.wheel?Pr.set(d*n.wheel[3]*.96,.05,-.02).applyMatrix4(this.bar.matrix):Pr.set(d*n.grip[0],n.grip[1]+.03,n.grip[2]).applyMatrix4(this.bar.matrix),this.reach(u,hh,Pr,Zs.set(d*.8,-.7,-.35).clone());else{if(hh.set(n.hip[0]+d*.1,n.hip[1],n.hip[2]+.04),n.crank){let f=this.crank+(d>0?0:Math.PI);Pr.set(d*n.crank[0],n.crank[1]+Math.cos(f)*n.crank[3]+.05,n.crank[2]+Math.sin(f)*n.crank[3])}else Pr.set((n.wheel?n.hip[0]:0)+d*n.peg[0],n.peg[1]+.04,n.peg[2]+(n.wheel&&d<0?Math.max(0,this.ax)*.004:0));d>0&&n.ground&&(_o.set(.36,.07/Math.max(.2,1),n.hip[2]+.12),Pr.lerp(_o,this.stand)),this.reach(u,hh,Pr,Zs.set(d*.25,.5,1).clone())}}}};function o0(){let i=new ee,t=L("#c04a8a");i.box(.26,.98,-.7,.36,.55,.24,t,0,.9,.8),i.ball(.26,1.68,-.68,.1,.135,.11,Ss,Ss,8,6),i.ball(.26,1.73,-.71,.112,.12,.12,La,La,8,5),i.box(.26,.92,-.46,.34,.16,.5,t),i.box(.26,.5,-.24,.3,.44,.14,t);for(let e of[-1,1])i.box(.26+e*.21,1.16,-.54,.08,.1,.36,t);return i.geo()}var Js=L("#efe6d2"),Ks=L("#f4f1ea"),ws=L("#22262a"),kn=L("#b9b2a4"),Lr=L("#1c2f3b"),mn=L("#c9cdd0"),yo=L("#fff6d8"),Da=L("#d9a62e"),Na=L("#b3201c"),ph=L("#1f7a46"),_M=L("#e3a08a"),Ln=L("#fbf7ee"),Gf=L("#b5563a"),Fi=L("#a5793a"),ls=L("#6b4a20"),mh=336,gi=76,yM=[["\u0938\u0947\u0932","50% \u0924\u0915 \u091B\u0942\u091F","#e4572e","#fff3d0"],["\u0928\u0935\u093E \u0938\u093F\u0928\u0947\u092E\u093E","\u0930\u094B\u091C 4 \u0936\u094B","#2b2350","#ffd27a"],["\u092B\u0942\u0921 \u0915\u094B\u0930\u094D\u091F","\u092B\u0930\u093E, \u091A\u0940\u0932\u093E, \u0921\u094B\u0938\u093E","#1f7a46","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"]],gh=class{constructor(t,e){this.W=t,this.m=new ee,this.g=new ee,this.q={p:[],uv:[],ix:[]},this.folk=[],this.signs=[],this.faces=[];let n=(r,o,a,l)=>this.sign(r,o,a,l);if(t.reg.id==="raipur"){let r="#7a1420",o="#ffffff";for(let[a,l,c,h,u,d,f,p,m]of[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","CITY CENTER MALL",r,"#ffe7b0",58,17,24,"#a3323a"],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","LALGANGA SHOPPING MALL","#17365c",o,36,14.5,14,"#2f5f8e"],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","MAGNETO THE MALL","#2a2140","#ffd27a",64,19,28,"#6a4a9a"],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","CITY MALL 36","#0f4f6a",o,46,16,20,"#2f8fae"],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","AMBUJA CITY CENTRE","#7a3a12","#fff0d0",60,18,26,"#c9803a"],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","ZORA THE MALL","#1b1c22","#ffe08a",60,19,26,"#c9a03a"],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","COLORS MALL","#a3195b",o,44,15,18,"#e4572e"]])this.mall(e[a],n(l,c,h,u),{w:d,h:f,bay:p,trim:m});this.dmart(e.dmart),this.vishal(e.vishal1),this.vishal(e.vishal2),this.jai(e.jai),this.clock(e.ghadi),this.statue(e.statue),this.temple(e.ram),this.portal(e.radiant,n("\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","THE RADIANT WAY SCHOOL","#14407a","#ffe08a"),"#e9e2d0","#14407a"),this.block(e.radiant,{sign:[0,mh+12*gi,1024,gi]}),this.portal(e.samta,n("\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","SAMTA COLONY","#8a1c2c",o),"#efe6d2","#8a1c2c"),this.portal(e.shankar,n("\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","SHANKAR NAGAR","#1f6a4a",o),"#efe6d2","#1f6a4a"),this.portal(e.brahman,n("\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","BRAHMANPARA","#c9681c","#fff6dc"),"#f3ead8","#c9681c"),this.portal(e.aiims,n("\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS RAIPUR","#1b4f8a",o),"#f4f1ea","#1b4f8a"),this.portal(e.energy,n("\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","ENERGY PARK","#2f7a2f","#fff6b0"),"#e8e2d2","#2f7a2f"),this.mall(e.airport,n("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","SWAMI VIVEKANANDA AIRPORT","#1c3f6a",o),{w:70,h:15,bay:44,trim:"#8fa3b0",plain:1})}else{this.mall(e.surya,n("\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","SURYA TREASURE ISLAND","#8a3a12","#ffe9a8"),{w:60,h:18,bay:26,trim:"#d98a2e"}),this.portal(e.bsp,n("\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","BHILAI STEEL PLANT","#1c3f6a","#ffffff"),"#d9d2c4","#1c3f6a",1.5,[.77,.63]),this.works(e.bsp);{let r=n("\u0906\u0908\u0906\u0908\u091F\u0940 \u092D\u093F\u0932\u093E\u0908","IIT BHILAI","#5a1f2a","#ffffff");this.portal(e.iit,r,"#c9805a","#5a1f2a",1.5),this.block(e.iit,{w:56,d:15,floors:4,wall:"#d9a27c",trim:"#5a1f2a",sign:r,far:110})}{let r=n("\u0938\u0940\u090F\u0938\u0935\u0940\u091F\u0940\u092F\u0942 \u092D\u093F\u0932\u093E\u0908","CSVTU BHILAI","#7a1420","#ffe7b0");this.portal(e.csvtu,r,"#efe6d2","#7a1420",1.3),this.block(e.csvtu,{w:54,d:15,floors:3,wall:"#ead9b8",trim:"#7a1420",sign:r,far:110})}this.portal(e.maitri,n("\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","MAITRI BAGH ZOO","#2f6a2f","#fff6b0"),"#e8d9b0","#2f6a2f"),this.portal(e.bit,n("BIT \u0926\u0941\u0930\u094D\u0917","BIT DURG","#14407a","#ffffff"),"#efe6d2","#14407a"),this.portal(e.rungta,n("\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","RUNGTA UNIVERSITY","#7a1420","#ffffff"),"#efe6d2","#7a1420");{let r=n("\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","SECTOR 9 HOSPITAL","#b3201c","#ffffff");this.portal(e.sector9,r,"#f4f1ea","#b3201c"),this.block(e.sector9,{w:52,floors:4,wall:"#f4f1ea",trim:"#b3201c",sign:r})}this.portal(e.jayanti,n("\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","JAYANTI STADIUM","#1f5a7a","#ffffff"),"#efe6d2","#1f5a7a")}this.gate(e.gate),t.homes=t.reg.id==="raipur"?[this.home("m",81.5985,21.2212),this.home("f",81.6632,21.2398)]:[];let s=Pe.v?.5:1;this.tex=si(Bn(1024*s,2048*s,r=>{r.scale(s,s),this.paint(r)})),this.tex.anisotropy=8,t.addPlain(this.m,!0),this.pane=new Ae({vertexColors:!0}),Pe.v||(this.pane.onBeforeCompile=r=>{Object.assign(r.uniforms,{uh:Jt.hor,ut:Jt.top,un:Jt.night}),r.fragmentShader=`uniform vec3 uh, ut; uniform float un;
`+r.fragmentShader.replace("#include <opaque_fragment>",`vec3 rv = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float fr = .16 + .5 * pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.); outgoingLight += mix(uh, ut, smoothstep(.02, .55, rv.y)) * (rv.y < 0. ? .45 : 1.) * fr * (1. - un * .85);
#include <opaque_fragment>`)}),this.pane.emissive=new Ut("#ffd890"),t.split(this.g.geo(),this.pane),this.ink=new Ae({map:this.tex,emissive:16777215,emissiveMap:this.tex,emissiveIntensity:.3}),t.split(t.flatGeo(this.q),this.ink)}sign(t,e,n,s){this.signs.push([t,e,n,s]);let r=mh+(this.signs.length-1)*gi;if(r>2048-gi)throw new Error("sign picture is full");return[0,r,1024,gi]}paint(t){t.textAlign="center",t.textBaseline="middle";let e=(n,s,r,o=700)=>{do t.font=`${o} ${n--}px ${sn}`;while(t.measureText(s).width>r)};this.signs.forEach(([n,s,r,o],a)=>{let l=mh+a*gi;t.save(),t.beginPath(),t.rect(0,l,1024,gi),t.clip(),t.fillStyle=r,t.fillRect(0,l,1024,gi),t.fillStyle=o,e(54,n,480),t.fillText(n,262,l+gi*.55),e(47,s,460),t.fillText(s,772,l+gi*.54),t.restore()}),t.translate(0,-696),yM.forEach(([n,s,r,o],a)=>{let l=a*256;if(t.fillStyle=r,t.fillRect(l,704,256,320),t.strokeStyle=o,t.lineWidth=5,t.strokeRect(l+12,716,232,296),t.fillStyle=o,a<3){if(t.beginPath(),a===0)for(let c=0;c<16;c++){let h=c%2?44:62,u=c/16*6.283;t.lineTo(l+128+Math.sin(u)*h,800+Math.cos(u)*h)}else a===1?t.arc(l+128,800,52,0,7):t.ellipse(l+128,812,66,34,0,0,7);t.fill(),t.fillStyle=r,a===1&&(t.beginPath(),t.moveTo(l+112,772),t.lineTo(l+156,800),t.lineTo(l+112,828),t.fill()),a===0&&(t.font=`700 58px ${sn}`,t.fillText("%",l+128,806)),t.fillStyle=o}e(58,n,214),t.fillText(n,l+128,a<3?910:830),e(34,s,214,600),t.fillText(s,l+128,a<3?966:890)})}pic(t,e,n,s,r,o,a){let l=Math.cos(o),c=Math.sin(o),h=this.q,u=h.p.length/3;for(let[d,f]of[[-1,0],[1,0],[1,1],[-1,1]])h.p.push(t+l*d*s/2,e+f*r,n-c*d*s/2),h.uv.push((a[0]+(d+1)/2*a[2])/1024,1-(a[1]+(1-f)*a[3])/2048);h.ix.push(u,u+1,u+2,u,u+2,u+3)}wall(t,e,n=4){let s=this.W,r=s.dry(t.x,t.z,150,n)||s.nearest(t.x,t.z,200),o=t.x-r.x,a=t.z-r.z,l=Math.hypot(o,a)||1;if(l<14){let A=t.side||1;o=r.dz*A,a=-r.dx*A}else o/=l,a/=l;let c=r.e.w/2+1,h=null,u=r.x+r.dx*(t.along||0),d=r.z+r.dz*(t.along||0);for(;c<l+60&&(h=s.hit(u+o*c,d+a*c,.1),!(h&&!h[3]));c+=.25);if(!h)return null;let f=h[0],p=h[1],m=Math.atan2(f,p),g=Math.cos(m),x=-Math.sin(m),_=u+o*c+f*h[2],w=d+a*c+p*h[2],y=A=>s.hit(_+g*A-f*.7,w+x*A-p*.7,.05)&&!s.hit(_+g*A+f*1.6,w+x*A+p*1.6,.05),S=0,M=0;for(;S>-70&&y(S-1);)S--;for(;M<70&&y(M+1);)M++;let v=Math.min(e,M-S-.4),b=Math.max(S+v/2+.2,Math.min(M-v/2-.2,0));return _+=g*b,w+=x*b,this.frame(t,_,w,m,v,r)}frame(t,e,n,s,r,o){let a=Math.sin(s),l=Math.cos(s),c=Math.cos(s),h=-Math.sin(s),u=(f,p)=>[e+c*f+a*p,n+h*f+l*p],d={at:u,a:s,w:r,nx:a,nz:l,box:(f,p,m,g,x,_,w,y,...S)=>{let[M,v]=u(f,m);(y?this.g:this.m).box(M,p,v,g,x,_,w,s,...S)},pic:(f,p,m,g,x,_)=>{let[w,y]=u(f,m);this.pic(w,p,y,g,x,s,_)},man:(f,p,m,g,x=0)=>{let[_,w]=u(f,p);this.W.hit(_,w,.3)||this.folk.push({x:_,z:w,k:m,c:g,h:s+x,ph:f*3,sv:0,talk:1,jump:0})},car:(f,p,m,g=0)=>{let[x,_]=u(p,m);if(!this.W.free(x,_,1.2,.4))return;let w=Le[f].cols;this.W.place({items:this.W.parked},f,x,_,s+g,1,0,w[Math.abs(Math.round(p*7))%w.length]),this.W.solid(x,_,1)}};t.x=e+a*4,t.z=n+l*4,t.rx=o.x,t.rz=o.z,t.dx=o.dx,t.dz=o.dz,t.e=o.e,t.w=o.e.w;for(let f=-r/2;f<=r/2;f+=1.6){let[p,m]=u(f,.5);this.W.solid(p,m,.9)}return d}glass(t,e,n,s,r,o,a,l){t.box(e,n,s,r,o,.16,Lr,1);for(let c=0;c<=a;c++)t.box(e-r/2+r*c/a,n,s+.08,.1,o,.12,mn);for(let c=0;c<=l;c++)t.box(e,n+(o-.1)*c/l,s+.08,r,.1,.12,mn)}mall(t,e,n){let s=t.x,r=t.z,o=Math.min(30,n.w*.6),a=this.wall(t,n.w);(!a||a.w<o)&&(t.x=s,t.z=r,a=this.wall(t,n.w,9)),(!a||a.w<o)&&(t.x=s,t.z=r,a=this.stand(t,n.w,24));let l=a.w,c=n.h,h=this.W;{let p=1;for(;p<26&&[-.3,0,.3].every(m=>{let[g,x]=a.at(l*m,-p-1);return h.hit(g,x,.05)});)p++;a.box(0,0,-p/2-.4,l-.1,c-2.3,p+.8,Js),a.box(0,c-2.3,-p/2-.4,l+.1,.5,p+1,Ks);for(let m of[-1,1])a.box(m*l*.3,c-1.8,-p*.5,3,1.4,2.4,kn)}let u=Math.min(n.bay,l*.5),d=L(n.trim),f=(l-u)/2;a.box(0,0,.55,l,c-2,1.1,Js),a.box(0,c-2,.65,l+.4,.5,1.5,d),a.box(0,0,1,u+2.4,c+1.2,1.4,d),this.glass(a,0,4.9,1.75,u,c-8.4,Math.round(u/2),4),a.box(0,c-3.1,1.9,u+.6,3.2,.3,L(this.signs[(e[1]-mh)/gi][2]));{let p=Math.min(u,34);a.pic(0,c-1.5-p*.04,2.07,p,p*.08,e)}this.glass(a,0,.2,1.75,u*.62,3.5,6,1),a.box(0,3.9,3.4,u*.8,.45,4.6,Ks),a.box(0,3.84,3.4,u*.7,.06,3.6,yo,1,1,1,!0);for(let p of[-1,1]){a.box(p*u*.36,0,5.2,.5,3.9,.5,mn);let[m,g]=a.at(p*u*.36,5.2);this.W.solid(m,g,.4)}a.box(0,0,3.6,u*.86,.12,5,kn);for(let p of[-1,1]){let m=Math.max(1,Math.floor(f/7.5));for(let g=0;g<m;g++){let x=p*(u/2+1.4+(f-1.4)*(g+.5)/m),_=Math.min(5.6,(f-1.4)/m-1);this.glass(a,x,.3,1.2,_,3.2,3,1),a.box(x,3.7,1.7,_+.5,.16,1.3,d),n.plain||a.box(x,5.2,1.18,_*.74+.3,_*.92+.3,.14,ws),n.plain||a.pic(x,5.35,1.27,_*.74,_*.92,[(g+(p>0?2:0))%4*256,8,256,320]),a.box(x,c-4.2,1.18,_,.3,.2,d),a.box(x-p*_*.62,0,1.35,.45,c-2,.7,Ks)}}for(let p=-2;p<=2;p++)if(p){let[m,g]=a.at(p*u*.22,7);this.m.cyl(m,0,g,.55,.6,L("#b5654a"),10,"y",.7),this.m.ball(m,1,g,.75,.6,.75,L("#6f9a3a"),L("#3f5e25"),7,5),this.W.solid(m,g,.7)}[["shirt","#2f6fae"],["sari","#c04a8a"],["kurta","#e8b53a"],["shirt","#3f8f5f"],["sari","#d9482b"],["shirt","#f0ece0"]].forEach(([,p],m)=>a.man((m-2.5)*2.1,5.8+m%3*.9,[0,2,1,0,2,0][m],p,m%2?1.3:-1.6));for(let p=0;p<8;p++)a.car(p%3?"bike":p%2?"car":"suv",(p<4?-1:1)*(u*.55+3+p%4*3),8.5,p%2?.1:Math.PI)}stand(t,e,n){let s=this.W,r=s.dry(t.x,t.z,150,5)||s.nearest(t.x,t.z,200),o=Math.atan2(r.x-t.x,r.z-t.z),a=Math.sin(o),l=Math.cos(o),c=t.x,h=t.z,u=(f,p)=>{for(let m=-e/2;m<=e/2;m+=4)for(let g=-n;g<=12;g+=4)if(s.hit(f+Math.cos(o)*m+a*g,p-Math.sin(o)*m+l*g,1.5)||(s.nearest(f+Math.cos(o)*m+a*g,p-Math.sin(o)*m+l*g,20)?.d??99)<7)return!1;return!0};t:for(let f=0;f<70;f+=4)for(let p=0;p<16;p++){let m=p/16*6.283,g=t.x+Math.sin(m)*f,x=t.z+Math.cos(m)*f;if(u(g,x)){c=g,h=x;break t}}let d=this.frame(t,c,h,o,e,r);for(let f=-e/2+2;f<e/2;f+=3.4)for(let p=-n+2;p<0;p+=3.4){let[m,g]=d.at(f,p);s.solid(m,g,2.5)}return d}dmart(t){let r=this.W,o=this.stand(t,38,24),a=o.a;o.box(0,0,-24/2,38,10.5,24,Ks),o.box(0,10.5,-24/2,38+.5,.5,24+.5,ph),o.box(0,10.5-2.9,.15,38,.5,.4,L("#e98a1f")),o.box(0,10.5-2.2,.2,19,2.3,.5,L("#f4f1ea")),o.pic(0,10.5-2,.47,18,1.8,this.sign("\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D MART","#f4f1ea","#1d6b3c")),this.glass(o,0,.2,.2,13,3.6,7,1),o.box(0,4,2.2,16,.4,4.4,ph),o.box(0,3.95,2.2,14,.05,3.6,yo,1,1,1,!0);for(let h of[-1,1])o.box(h*7.6,0,4,.4,4,.4,mn),this.glass(o,h*13,1,.15,8,2.6,4,1),o.box(h*13,4.3,.15,2.6,3,.1,ws),o.pic(h*13,4.4,.23,2.24,2.8,[h>0?512:0,8,256,320]),o.box(h*38*.47,0,.1,1.2,10.5,.5,ph);let l=this.m,c=L("#aeb4b8");for(let h=0;h<7;h++){let[u,d]=o.at(9.4+h*.42,2.2);l.box(u,.45,d,.3,.5,.95,h%2?c:mn,a,1.25,1.1),l.box(u,.98,d,.34,.05,.1,Na,a);for(let f of[-.35,.35]){let[p,m]=o.at(9.4+h*.42,2.2+f);l.box(p,.05,m,.2,.4,.06,c,a)}}o.box(0,0,9,38,.05,14,L("#8f8b84"));for(let h=-38/2+1;h<38/2;h+=3)o.box(h,.05,12,.1,.02,5,Ks);for(let h=0;h<9;h++)o.car(["car","suv","car","auto","car"][h%5],-38/2+2.5+h*3+(h>4?6:0),12,h%3?0:Math.PI);for(let h=0;h<6;h++)o.car("bike",-16+h*1.3,4,.2);[[-3,5,0,"#2f6fae",1.2],[-1.9,5.4,2,"#c04a8a",-1.5],[2.4,6,1,"#e8b53a",.4],[5,5,0,"#d9482b",2],[8.4,4.2,2,"#1f8a8a",-.6]].forEach(h=>o.man(...h))}vishal(t){let e=this.wall(t,26);if(!e)return;let n=e.w,s=9.6,r=L("#f3c62c");e.box(0,0,.5,n,s,1,L("#a3141c")),e.box(0,s-3.1,.8,n-.6,2.5,.8,r);let o=Math.min(n-1.4,21);e.pic(0,s-3,1.22,o,o*.11,this.vs||=this.sign("\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","VISHAL MEGA MART","#f3c62c","#a3141c"));let a=Math.max(2,Math.round((n-6)/6)),l=(n-6)/a;this.glass(e,0,.15,1.05,4.6,3.3,4,1),e.box(0,3.6,2,6,.3,2.4,r),e.box(0,3.55,2,5,.05,1.8,yo,1,1,1,!0);for(let c=0;c<a;c++){let h=(c<a/2?-1:1)*(3+l*((c<a/2?c:c-Math.ceil(a/2))+.5));this.glass(e,h,.5,1.05,l-.8,2.9,3,1),e.box(h,3.9,1.03,2.1,2.4,.1,ws),e.pic(h,3.98,1.1,1.8,2.25,[c%3*256,8,256,320]);for(let u of[-.8,.8]){let[d,f]=e.at(h+u,1.2);this.m.cyl(d,.7,f,.16,.95,L(["#e4572e","#2f6fae","#3f8f5f","#c04a8a"][(c+(u>0?1:0))%4]),7,"y",.13),this.m.ball(d,1.82,f,.1,.13,.1,kn,kn,7,5)}}e.man(-1.6,3.6,0,"#e8b53a",1.4),e.man(-.5,3.8,2,"#1f8a8a",-1.6),e.man(4,3.2,1,"#f0ece0",.3);for(let c=0;c<5;c++)e.car("bike",-n/2+1.5+c*1.3,3.6,.15)}jai(t){let e=this.m,n=this.W,s=t.x,r=t.z,o=L("#f0b51f"),a=L("#17181a"),l=L("#c98f74"),c=L("#f3efe8");e.cyl(s,0,r,5.9,.09,L("#b9a99c"),40),e.cyl(s,.09,r,5,.5,L("#b8876c"),32),e.cyl(s,.59,r,4.1,.06,L("#b79a55"),28),e.cyl(s,.65,r,2.3,.22,l,8),e.cyl(s,.87,r,1.75,.22,L("#9c5f49"),8);for(let f=0;f<44;f++){let p=f/44*6.283,m=f%2?o:a;e.box(s+Math.sin(p)*5.02,.06,r+Math.cos(p)*5.02,.72,.42,.3,m,p,1,.7)}for(let f=0;f<14;f++){let p=(f+.5)/14*6.283,m=4.5,g=Math.sin(p),x=Math.cos(p),_=s+g*m,w=r+x*m,y=Math.PI/14,S=s+Math.sin(p+y)*4.6,M=r+Math.cos(p+y)*4.6;e.box(_,.66,w,1.5,.82,.09,c,p),e.box(_+g*.06,.78,w+x*.06,1.15,.56,.03,L("#d9b8a6"),p),e.box(S,.55,M,.16,1.5,.16,a,p+y);for(let v of[1.62,1.86])e.box(_,v,w,2,.05,.05,a,p)}e.box(s,1.09,r,2,5.4,2,c,0,.66,.66),e.box(s,6.49,r,1.32,.5,1.32,c,0,.45,.45),e.cyl(s,6.99,r,.2,.16,c,8),e.ball(s,7.24,r,.17,.2,.17,c,c,8,6);for(let f=0;f<4;f++){let p=f*Math.PI/2,m=Math.sin(p),g=Math.cos(p);e.box(s+m*.985,1.35,r+g*.985,.92,.62,.06,L("#3a3230"),p);for(let x=0;x<4;x++)e.box(s+m*1.02,1.46+x*.11,r+g*1.02,.7-x%2*.16,.035,.04,L("#c9b27a"),p);e.cyl(s+m*.79,4.9,r+g*.79,.2,.07,L("#d8d0c2"),12,f%2?"x":"z")}let h=this.sign("\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","JAISTAMBH CHOWK","#0f8a63","#ffffff"),u=[];for(let f of new Set([...n.near(s,r,40)].map(p=>p[0])))if(f.o&&f.k<=2)for(let p=0;p<f.N-1;p++){let m=Math.hypot(f.x[p]-s,f.z[p]-r),g=Math.hypot(f.x[p+1]-s,f.z[p+1]-r);if((m-24)*(g-24)>=0)continue;let x=(24-m)/(g-m),_=Math.hypot(f.x[p+1]-f.x[p],f.z[p+1]-f.z[p]);u.push([f.x[p]+(f.x[p+1]-f.x[p])*x,f.z[p]+(f.z[p+1]-f.z[p])*x,(f.x[p+1]-f.x[p])/_,(f.z[p+1]-f.z[p])/_])}this.frames=0;let d=new Set;u.forEach((f,p)=>{if(d.has(p))return;let m=u.findIndex((S,M)=>M>p&&!d.has(M)&&f[2]*S[2]+f[3]*S[3]<-.7&&Math.hypot(f[0]-S[0],f[1]-S[1])<18);if(m<0)return;d.add(m),this.frames++;let g=(f[0]+u[m][0])/2,x=(f[1]+u[m][1])/2,_=Math.atan2(g-s,x-r),w=Math.cos(_),y=Math.sin(_);e.box(g,0,x,.5,5.6,.5,o,_),e.box(g,5.2,x,8.4,.16,.16,o,_),e.box(g,5.7,x,8.4,.16,.16,o,_),e.box(g,0,x,.9,.7,.9,a,_),n.solid(g,x,.45);for(let S of[-2.6,2.6]){let M=g+w*S,v=x-y*S;e.box(M,5.05,v,2.9,.95,.1,o,_);for(let b of[1,-1])this.pic(M+y*.07*b,5.12,v+w*.07*b,2.75,.8,b>0?_:_+Math.PI,[S>0==b>0?512:0,h[1],512,gi])}})}clock(t){let e=this.m,[n,s]=t.tower,r=L("#a4452c"),o=this.faces;for(let[l,c,h,u]of[[0,5.2,.35,kn],[.35,4.3,.35,kn],[.7,3.4,1.2,r],[1.9,2.5,7.4,Js],[9.3,3,.3,r],[9.6,2.7,2.7,Ks],[12.3,3.1,.3,r],[14.2,2.5,.22,r],[14.42,2.1,.9,Js]])e.box(n,l,s,c,h,c,u,0,l>14.3?.15:1,l>14.3?.15:1);for(let l of[-1,1])for(let c of[-1,1])e.box(n+l*.95,12.6,s+c*.95,.3,1.6,.3,Js),e.box(n+l*1.2,1.9,s+c*1.2,.28,7.4,.28,r);e.cyl(n,13,s,.55,.75,Da,12,"y",.28),e.ball(n,12.95,s,.13,.13,.13,ws,ws,6,4),e.cyl(n,15.3,s,.05,.7,Da,5);for(let l=0;l<4;l++){let c=l*Math.PI/2,h=Math.sin(c),u=Math.cos(c),d=(m,g,x)=>[n+h*x+u*m,10.95+g,s+u*x-h*m],f=[h,0,u],p=(m,g,x)=>{for(let _=0;_<24;_+=2){let w=S=>(_+S)/24*6.283,y=S=>d(Math.sin(w(S))*m,Math.cos(w(S))*m,g);e.quad(d(0,0,g),y(2),y(1),y(0),x,f)}};p(1.06,1.37,r),p(.93,1.39,L("#fffdf4"));for(let m=0;m<12;m++){let g=m/12*6.283,x=m%3?.78:.7,_=m%3?.02:.04,w=Math.sin(g),y=Math.cos(g);e.quad(d(w*x+y*-_,y*x+w*_,1.4),d(w*x+y*_,y*x-w*_,1.4),d(w*.88+y*_,y*.88-w*_,1.4),d(w*.88-y*_,y*.88+w*_,1.4),ws,f)}o.push([n+h*1.42,10.95,s+u*1.42,c])}let a=new _n(1,1).translate(0,.42,0);this.hands=new tn(a,new fn({color:1380365,side:rn}),8),this.hands.frustumCulled=!1,this.W.scene.add(this.hands),this.o=new Oe,this.o.rotation.order="YXZ",this.min=-1}gate(t){let e=this.W,n=Math.sign(t.x),s=e.nearest(t.x,t.z,200,1),r=[...e.near(s.x,s.z,40)].map(([m,g])=>m!==s.e&&m.k<=1&&!m.br?e.proj(m,g,s.x,s.z):null).filter(Boolean).sort((m,g)=>m.d-g.d)[0]||s,o=(s.x+r.x)/2,a=(s.z+r.z)/2,l=s.dx,c=s.dz;l*n<0&&(l=-l,c=-c);let h=Math.atan2(-l,-c),u=Math.hypot(s.x-r.x,s.z-r.z)/2+5.4,d=(m,g)=>[o+Math.cos(h)*m-l*g,a-Math.sin(h)*m-c*g],f=this.m,p=(m,g,x,_,w,y,S,M=0)=>{let[v,b]=d(m,x);f.box(v,g,b,_,w,y,S,h+M)};t.x=o-l*6,t.z=a-c*6;{let[m,g]=d(5,36),x=e.nearest(m,g,40,1)||s;Object.assign(t,{rx:x.x,rz:x.z,dx:x.dx,dz:x.dz,e:x.e,w:x.e.w})}this.gateAt={x:o,z:a,dx:l,dz:c,half:u};for(let m of[-1,1]){p(m*u,0,0,1.6,9.2,1.6,Js),p(m*u,0,0,2,.9,2,Na),p(m*u,9.2,0,2,.4,2,Na);for(let g=1.6;g<26;g+=2.4){p(m*(u+g),0,0,.12,2.6,.12,mn),p(m*(u+g+1.2),2.4,0,2.4,.08,.06,mn),p(m*(u+g+1.2),.5,0,2.4,.08,.06,mn);for(let x=.3;x<2.4;x+=.4)p(m*(u+g+x),.5,0,.03,1.9,.03,mn)}}p(0,7.4,0,u*2,1.8,1.1,Js),p(0,9.2,0,u*2+1.4,.3,1.5,Na);{let[m,g]=d(0,.58),x=Math.min(17,u*2-3);this.pic(m,7.5,g,x,1.6,h,this.sign(...e.reg.gate,"#0b5a3c","#ffffff"));let[_,w]=d(0,.2);f.box(_,5.9,w,7,1.1,.16,ph,h);let[y,S]=d(0,.3);this.pic(y,5.98,S,6.8,.92,h,this.sign("\u091A\u0932\u0935, \u0930\u0926\u094D\u0926\u093E \u0916\u0941\u0932 \u0917\u0947 \u0939\u0947","DRIVE THROUGH","#1f7a46","#ffffff"));for(let M of[-3,3])p(M,6.9,.2,.08,.6,.08,ws)}for(let m of[-1,1]){let g=u-.9;p(m*(u-1),0,1.4,.5,1.25,.5,ws);for(let x=0;x<10;x++)p(m*(u-1-x*.1),1.1+x*g/11,1.4,.16,g/11,.1,x%2?Na:Ks)}{let m=u+5,[g,x]=d(m,4);f.box(g,0,x,2.6,2.6,2.4,L("#3f6f9a"),h),f.box(g,2.6,x,3.2,.16,3,Ks,h);let[_,w]=d(m,5.23);f.box(_,1.1,w,1.7,1.1,.06,Lr,h),e.solid(g,x,1.7),this.folk.push({x:d(u+2.6,4)[0],z:d(u+2.6,4)[1],k:0,c:"#b59a62",h,ph:1,sv:0,talk:1,jump:0},{x:d(-u-1.8,3)[0],z:d(-u-1.8,3)[1],k:0,c:"#b59a62",h:h-.5,ph:3,sv:0,talk:1,jump:0})}for(let m=-u-26;m<=u+26;m+=.9)if(Math.abs(m)>u-.5){let[g,x]=d(m,0);e.solid(g,x,.6,"gate")}}lot(t,e,n){let s=this.W,r=t.x,o=t.z;for(let a=0;a<600;a+=9)for(let l=0;l<Math.max(1,a/6);l++){let c=l/Math.max(1,a/6)*6.283,h=r+Math.sin(c)*a,u=o+Math.cos(c)*a,d=s.dry(h,u,34,5);if(!d||d.e.k<3||d.d<14)continue;let f=Math.atan2(d.x-h,d.z-u),p=Math.cos(f),m=Math.sin(f),g=!0;for(let x=-e/2-2;x<=e/2+2&&g;x+=3)for(let _=-n-2;_<=9;_+=3){let w=h+p*x+m*_,y=u-m*x+p*_,S=s.nearest(w,y,16);if(s.hit(w,y,1.6)||S&&S.d<S.e.w/2+1||s.inWater(w,y)){g=!1;break}}if(g)return t.x=h,t.z=u,t}return t}home(t,e,n){let s=this.W,[r,o]=s.at(e,n),a=this.lot({id:"home_"+t,k:t,x:r,z:o},15,13),l=s.dry(a.x,a.z,60,5)||s.nearest(a.x,a.z,200),c=this.frame(a,a.x,a.z,Math.atan2(l.x-a.x,l.z-a.z),12,l),h=(...y)=>c.box(...y),u=this.m,d=(y,S,M)=>{let[v,b]=c.at(y,S);u.cyl(v,0,b,.2,.34,Gf,8,"y",.27),u.ball(v,.55,b,.34,.32,.34,L(M),L("#4f7a2c"),7,5)};for(let y=-4.5;y<6;y+=3)for(let S=-9;S<0;S+=3){let[M,v]=c.at(y,S);s.solid(M,v,2.2)}if(t==="m"){let y=L("#7fb7dc"),S=L("#3f6f9a"),M=L("#a8512f");h(0,0,-5.6,13.6,.5,11.6,kn),h(0,.5,-6.6,12,3.1,8.8,y),h(0,.5,-6.6,12.1,.7,8.9,S),h(0,3.5,-5.7,14,2.5,12,M,0,.96,.05),h(0,5.9,-5.7,13.5,.18,.5,L("#8a3f24"));for(let v=-6.5;v<6.6;v+=.65)h(v,3.44,.28,.5,.14,.3,L("#c0633c"));for(let v of[-6,-2,2,6])h(v,.5,-.5,.28,3,.28,mn);h(0,.5,-2.16,1.3,2.3,.1,L("#5a3c26"));for(let v of[-3.9,3.9])h(v,1.4,-2.16,1.7,1.3,.1,mn),h(v,1.5,-2.12,1.4,1.1,.1,Lr,!0);h(0,0,.6,2.4,.25,1,kn);{let[v,b]=c.at(4.6,3.6);u.box(v,0,b,1,.3,1,S,c.a),u.box(v,.3,b,.62,.8,.62,Ln,c.a,.85,.85),u.ball(v,1.4,b,.34,.42,.34,L("#6f9a3a"),L("#3f5e25"),7,5),s.solid(v,b,.6)}{let v=L("#7a5232");for(let[b,A]of[[-5.6,2.4],[-3.7,2.4],[-5.6,3.4],[-3.7,3.4]])h(b,0,A,.09,.5,.09,v);h(-4.65,.42,2.9,2,.08,1.1,L("#d9c9a0"))}c.car("bike",2.4,2.6,1.3),d(-1.7,1,"#d9482b"),d(1.7,1,"#f0b51f")}else{let y=L("#f0b7c4"),S=L("#b3476a");h(0,0,-5,11.4,.4,9.6,kn),h(0,.4,-5.2,10.4,6.6,8.6,y),h(0,3.6,-5,10.8,.25,9.2,Ln),h(0,7,-5.2,10.9,.25,9.1,S);for(let M of[-1,1])h(M*5.3,7.25,-5.2,.2,.7,8.9,Ln);h(0,7.25,-.8,10.6,.7,.2,Ln),h(3,7.25,-7,3,2.2,3,y),h(3,9.45,-7,3.4,.2,3.4,S),h(-3,7.6,-7,1.3,1.1,1.3,L("#1d1f22")),h(-2.6,3.7,0,4.6,.18,1.9,Ln),h(-2.6,4.6,.9,4.6,.08,.08,mn);for(let M=-4.8;M<-.3;M+=.3)h(M,3.85,.9,.04,.8,.04,mn);for(let M of[-4.7,-.5])h(M,.4,.75,.24,3.3,.24,Ln);h(-2.6,.4,-.86,1.3,2.3,.1,L("#6b3a22")),h(-2.6,3.85,-.86,1.6,2.2,.1,Lr,!0);for(let M of[1.3,4.6])h(2.7,M-.1,-.88,2.3,1.6,.1,Ln),h(2.7,M,-.84,2,1.4,.1,Lr,!0),h(2.7,M+1.55,-.5,2.7,.12,.9,S);{let M=L("#c9302c");for(let A of[-1,1])h(4.3+A*1.1,0,3,.1,2.2,.1,M);h(4.3,2.2,3,2.4,.1,.1,M);for(let A of[-1,1])h(4.3+A*.6,.6,3,.03,1.6,.03,mn);h(4.3,.55,3,1.4,.08,.5,L("#8a5a34"));let[v,b]=c.at(4.3,3);s.solid(v,b,1)}{let[M,v]=c.at(-2.6,3.4);["#ffffff","#e23d6d","#f2c14e","#2f9e6a","#ffffff"].forEach((b,A)=>u.cyl(M,.02+A*.012,v,1.25-A*.25,.012,L(b),14))}d(-4.9,1.8,"#e23d6d"),d(-.4,1.8,"#f2c14e"),d(1.4,.9,"#e23d6d"),c.car("bike",1.6,3.2,1.2)}for(let y of[-1,1]){h(y*4.7,0,6.2,5.6,1,.22,t==="m"?Js:Ln),h(y*1.8,0,6.2,.5,1.7,.5,t==="m"?L("#3f6f9a"):L("#b3476a"));for(let S of[2,3.6,5.2,6.8]){let[M,v]=c.at(y*S,6.2);s.solid(M,v,.7)}}let f=Bn(512,96,()=>{}),p=si(f),[m,g]=c.at(t==="m"?0:2.7,t==="m"?.34:-.7),x=new re(new _n(3.4,.64),new Ae({map:p,emissive:16777215,emissiveMap:p,emissiveIntensity:.25}));x.position.set(m,t==="m"?3.3:3.28,g),x.rotation.y=c.a,s.scene.add(x),t==="m"?h(0,2.96,.28,3.6,.7,.08,mn):h(2.7,2.94,-.76,3.6,.7,.08,mn),a.sign=y=>{let S=f.getContext("2d");S.fillStyle=t==="m"?"#0f3d63":"#7a1f45",S.fillRect(0,0,512,96),S.fillStyle="#fff3cf",S.textAlign="center",S.textBaseline="middle";let M=58;do S.font=`700 ${M--}px ${sn}`;while(M>16&&S.measureText(y+" \u0915\u0947 \u0918\u0930").width>480);S.fillText(y+" \u0915\u0947 \u0918\u0930",256,52),p.needsUpdate=!0};let[_,w]=c.at(0,4);return Object.assign(a,{hi:"\u0918\u0930",en:"Home",yx:_,yz:w,face:[c.nx,c.nz]}),s.open.push([_,w,11]),a}through(t){let e=this.gateAt,n=(t.x-e.x)*e.dx+(t.z-e.z)*e.dz,s=Math.abs((t.x-e.x)*e.dz-(t.z-e.z)*e.dx);return n>12&&n<60&&s<e.half}portal(t,e,n,s,r=1,o=null){let a=this.W,l=this.m,c={x:t.rx,z:t.rz,dx:t.dx,dz:t.dz,e:t.e},h=(t.x-c.x)*c.dz-(t.z-c.z)*c.dx>=0?1:-1,u=o?t.w+5:9*r,d=L(n),f=L(s),p=null;if(o){let b=c.dx*o[0]+c.dz*o[1]>0?1:-1,A=[-c.dz*b,c.dx*b];[c.dx,c.dz]=A,p=[c.x,c.z,1]}else t:for(let b of[h,-h])for(let A=0;A<90;A+=4)for(let E of[1,-1])for(let I=t.w/2+3.6;I<t.w/2+12;I+=2){let N=c.x+c.dz*I*b+c.dx*A*E,D=c.z-c.dx*I*b+c.dz*A*E,z=!0;for(let W=-u/2-1;W<=u/2+1&&z;W+=1.5)for(let X of[0,1.6]){let B=N+c.dx*W+c.dz*X*b,F=D+c.dz*W-c.dx*X*b,O=a.nearest(B,F,14);if(a.hit(B,F,.8)||O&&O.d<O.e.w/2+1||a.inWater(B,F)){z=!1;break}}if(z){p=[N,D,b];break t}}if(!p)return;let[m,g,x]=p,_=Math.atan2(-c.dz*x,c.dx*x),w=Math.cos(_),y=Math.sin(_),S=(b,A)=>[m+w*b+y*A,g-y*b+w*A],M=(b,A,E,I,N,D,z,...W)=>{let[X,B]=S(b,E);l.box(X,A,B,I,N,D,z,_,...W)},v=5.4*r;for(let b of[-1,1]){M(b*u/2,0,0,1.5*r,v,1.5*r,d),M(b*u/2,0,0,1.8*r,.8,1.8*r,f),M(b*u/2,v,0,1.8*r,.35,1.8*r,f),M(b*u/2,v+.35,0,1.2*r,.9,1.2*r,d,.3,.3),o||M(b*u*.27,0,-.1,.08,1.9,u*.42,mn);let[A,E]=S(b*u/2,0);a.solid(A,E,1.1*r);for(let D=0;D<4;D++)M(b*(u/2+1.6+D*1.7),0,0,1.7,1.7,.3,D%2?d:Ln);let[I,N]=S(b*(u/2+4.2),0);for(let D of[-2.4,-.8,.8,2.4]){let[z,W]=S(b*(u/2+4.2)+D,0);a.solid(z,W,.6)}}M(0,v-1.7*r,0,u,1.7*r,1,f),M(0,v,0,u+1,.3,1.4,d);for(let b of[1,-1]){let[A,E]=S(0,.53*b);this.pic(A,v-1.45*r,E,u-1.7*r,Math.min(1.2*r,(u-1.7*r)*.14),b>0?_:_+Math.PI,e)}this.folk.push({x:S(u/2+1.4,1.6)[0],z:S(u/2+1.4,1.6)[1],k:0,c:"#8a7a4a",h:_,ph:2,sv:0,talk:1,jump:0}),t.x=m,t.z=g,t.face=[-c.dz*x,c.dx*x],a.open.push([m-c.dz*x*5,g+c.dx*x*5,13])}block(t,{w:e=44,d:n=13,floors:s=3,wall:r="#efe6d2",trim:o="#14407a",sign:a,far:l=70}){if(!t.face)return;let c=this.W,h=this.m,[u,d]=t.face,f=Math.atan2(u,d),p=Math.cos(f),m=Math.sin(f),g=s*3.4+.8,x=L(r),_=L(o),w=null;t:for(let I=16;I<l;I+=3)for(let N of[0,6,-6,12,-12,20,-20,30,-30]){let D=t.x-u*I+p*N,z=t.z-d*I-m*N,W=!0;for(let X=-e/2;X<=e/2&&W;X+=4)for(let B of[-n/2-1,0,n/2+3]){let F=D+p*X+m*B,O=z-m*X+p*B,G=c.nearest(F,O,16);if(c.hit(F,O,1.5)||G&&G.d<G.e.w/2+2||c.inWater(F,O)){W=!1;break}}if(W){w=[D,z];break t}}if(!w)return;let[y,S]=w,M=(I,N)=>[y+p*I+m*N,S-m*I+p*N],v=(I,N,D,z,W,X,B,F)=>{let[O,G]=M(I,D);(F?this.g:h).box(O,N,G,z,W,X,B,f)},b=n/2;v(0,0,0,e,g,n,x),v(0,0,.1,e+.5,.7,n+.8,_),v(0,g,0,e+.8,.4,n+.8,_);for(let I=1;I<s;I++)v(0,I*3.4+.5,.1,e+.1,.3,n+.7,_);for(let I=0;I<s;I++)for(let N=-e/2+2.6;N<e/2-1;N+=3.4)if(Math.abs(N)>4)for(let D of[1,-1])v(N,I*3.4+1.5,D*(b+.02),2.2,1.5,.08,mn),v(N,I*3.4+1.6,D*(b+.05),2,1.3,.08,Lr,!0),v(N,I*3.4+3.05,D*(b+.3),2.6,.1,.7,x);v(0,0,b+1,8,g+1.8,2.4,x),v(0,g+1.8,b+1,8.6,.4,3,_);for(let I=1;I<s;I++)v(0,I*3.4+1.2,b+2.22,5.4,2,.1,Lr,!0);v(0,.3,b+2.22,3.6,2.6,.1,ws),v(0,3.2,b+3.4,7,.3,4,_);for(let I of[-3,3])v(I,0,b+5,.35,3.2,.35,x);if(a){let[I,N]=M(0,b+2.26);this.pic(I,g+.3,N,7.8,.95,f,a)}for(let I=-e/2+2;I<e/2;I+=3.6)for(let N of[-b+2,b-2]){let[D,z]=M(I,N);c.solid(D,z,2.3)}let[A,E]=M(e/2-5,b+6);h.cyl(A,0,E,.06,8,kn,6);for(let I=0;I<3;I++)h.box(A+.75,7.6-I*.33,E,1.5,.33,.03,[L("#e8751a"),Ln,L("#1f7a3d")][I]);t.block=w}statue(t){let e=this.W,n=this.m,s=t.x,r=t.z,o=Math.atan2(t.rx-s,t.rz-r),a=new ee,l=L("#c79a52");n.cyl(s,0,r,13,.55,L("#c9b79a"),32),n.cyl(s,.55,r,12.2,.1,L("#7a9a48"),32),n.cyl(s,.5,r,8.4,.5,kn,28),n.cyl(s,1,r,7.2,.45,Gf,28),n.box(s,1.45,r,9,2.2,7.4,_M,o,.94,.94),n.box(s,3.6,r,8.9,.35,7.3,Ln,o),e.solid(s,r,12.6);let c=(S,M,v,b,A,E,I=Fi,N=ls,D=18,z=12)=>a.ball(S,M,v,b,A,E,I,N,D,z),h=3.95;c(0,h+.85,.1,3.5,.95,2.3);for(let S of[-1,1]){c(S*2.35,h+.95,.55,1.55,.85,1.35),c(S*.95,h+.62,1.75,1.75,.55,.75,l,ls);{let M=[[1.55,5.15,0,.78],[1.8,4.75,.02,.74],[1.98,4.3,.06,.68],[2.08,3.85,.12,.62],[2.12,3.4,.22,.58],[2.06,2.95,.4,.55],[1.86,2.55,.72,.52],[1.55,2.25,1.05,.47],[1.2,2.05,1.32,.42],[.85,1.92,1.5,.36]];for(let v=0;v<M.length-1;v++)for(let b=0;b<1;b+=.25){let[A,E,I,N]=M[v].map((D,z)=>D+(M[v+1][z]-D)*b);c(S*A,h+E,I,N,N,N,Fi,Fi,11,7)}}}a.loft([[-1.15,[[1.3,h+.8],[1.65,h+3],[1.75,h+5],[.7,h+6.1]]],[-.5,[[1.7,h+.7],[1.95,h+3],[2.15,h+5],[.8,h+6.35]]],[.55,[[1.65,h+.7],[1.85,h+3],[2.05,h+4.9],[.75,h+6.2]]],[1.2,[[1.1,h+.9],[1.3,h+3],[1.45,h+4.7],[.5,h+5.8]]]],Fi),c(0,h+1.75,1.6,1.05,.32,.6,l,ls),a.cyl(0,h+5.9,.05,.62,.9,l,14,"y",.55),c(0,h+7.6,.12,.92,1.22,1.02,l,Fi,20,14),c(0,h+7.05,.45,.68,.6,.62,l,Fi),c(0,h+7.45,1.12,.15,.3,.2,l,Fi,10,8);for(let S of[-1,1])c(S*.9,h+7.5,.05,.13,.3,.2,l,Fi,8,6),c(S*.36,h+7.7,.98,.2,.09,.12,ls,ls,8,6),a.box(S*.36,h+7.88,1,.42,.07,.14,ls);a.box(0,h+6.98,1.03,.42,.07,.1,ls),c(0,h+8.35,0,1.18,.62,1.22,Fi,ls,20,10),c(0,h+8.75,-.05,1,.5,1.05,l,ls,20,10),c(.55,h+8.45,.75,.5,.32,.5,l,ls,10,8),a.box(1.05,h+6.6,-.35,.3,2.6,.5,Fi,0,.8,.7);for(let[S,M,v]of[[.62,4.95,0],[.36,4.4,1],[.08,3.85,2],[-.2,3.3,3],[-.48,2.75,4]])c(S,h+M,1.32+v*.05,.34,.5,.14,l,Fi,10,6);let u=n.p.length/3,d=Math.cos(o),f=Math.sin(o),p=.985;for(let S=0;S<a.p.length;S+=3){let M=a.p[S]*p,v=a.p[S+2]*p;n.p.push(s+M*d+v*f,a.p[S+1],r-M*f+v*d),n.n.push(a.n[S]*d+a.n[S+2]*f,a.n[S+1],-a.n[S]*f+a.n[S+2]*d),n.c.push(a.c[S],a.c[S+1],a.c[S+2])}for(let S of a.i)n.i.push(S+u);for(let S=0;S<40;S++){let M=S/40*6.283;n.cyl(s+Math.sin(M)*12.4,.6,r+Math.cos(M)*12.4,.05,.95,Ln,5),n.box(s+Math.sin(M)*12.4,1.5,r+Math.cos(M)*12.4,1.96,.07,.07,mn,M),S%5===0&&this.g.ball(s+Math.sin(M)*9,1.15,r+Math.cos(M)*9,.26,.22,.26,yo,yo,7,5)}for(let S=0;S<10;S++){let M=S/10*6.283+.3;n.ball(s+Math.sin(M)*10.6,1.1,r+Math.cos(M)*10.6,.8,.7,.8,L("#6f9a3a"),L("#3f5e25"),7,5)}let m=this.sign("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926","SWAMI VIVEKANANDA","#5a2a16","#ffe7b0");this.pic(s+f*3.67,2,r+d*3.67,6.6,1,o,m);let g=e.nearest(s,r,260)||{x:t.rx,z:t.rz},x=Math.hypot(g.x-s,g.z-r),_=(g.x-s)/x,w=(g.z-r)/x,y=13;for(;y<x-3&&(e.inWater(s+_*y,r+w*y)||y<16);)y+=1;for(let S=12;S<y+1;S+=3){let M=s+_*(S+1.5),v=r+w*(S+1.5),b=Math.atan2(_,w);n.box(M,.55,v,2.6,.22,3.05,kn,b);for(let A of[-1,1])n.box(M+w*1.25*A,.75,v-_*1.25*A,.06,.9,3.05,Gf,b),n.cyl(M+w*1.1*A,-.2,v-_*1.1*A,.14,.8,kn,6);e.solid(M,v,1.2)}}temple(t){let e=this.W,n=this.m,s=t.x,r=t.z;for(let f=0;f<300;f++){let p=f*.7,m=f*.16,g=t.x+Math.sin(p)*m,x=t.z+Math.cos(p)*m,_=!0;for(let w=0;w<12&&_;w++)e.free(g+Math.sin(w*.524)*11,x+Math.cos(w*.524)*11,1,1)||(_=!1);if(_&&e.free(g,x,5,3)){s=g,r=x;break}}let o=Math.atan2(t.rx-s,t.rz-r),a=Math.cos(o),l=Math.sin(o),c=(f,p,m,g,x,_,w,...y)=>n.box(s+a*f+l*m,p,r-l*f+a*m,g,x,_,w,o,...y),h=L("#f0dcc0"),u=L("#d9a07a");c(0,0,0,20,.5,22,kn),c(0,.5,0,18,.5,20,h),c(0,1,0,16.4,.4,18.4,u);let d=(f,p,m,g)=>{let x=1.4,_=9;c(f,x,p,m,g*.28,m,h),x+=g*.28;for(let S=0;S<_;S++){let M=1-(S/_)**1.7*.8,v=1-((S+1)/_)**1.7*.8,b=g*.62/_;c(f,x,p,m*M,b,m*M,S%2?h:Ln,v/M,v/M),c(f,x,p,m*M*.5,b,m*M*1.1,u,v/M,v/M),c(f,x,p,m*M*1.1,b,m*M*.5,u,v/M,v/M),x+=b}let w=s+a*f+l*p,y=r-l*f+a*p;n.ball(w,x+.3,y,m*.17,m*.1,m*.17,Da,Da,12,6),n.cyl(w,x+.4,y,.12,g*.12,Da,6),n.box(w+.7,x+g*.1,y,1.4,.8,.05,L("#e8751a"),0,.4)};d(0,-4,6.6,21),d(-5.6,-5,3.4,11),d(5.6,-5,3.4,11),c(0,1.4,4.4,11,4.4,8.4,h),c(0,5.8,4.4,12,.4,9.4,u),c(0,6.2,4.4,9,2.4,7,Ln,.3,.3);for(let f of[-5,-2.6,2.6,5])n.cyl(s+a*f+l*9,1.4,r-l*f+a*9,.32,4.2,Ln,10);this.g.box(s+l*8.62,1.6,r+a*8.62,2.6,3,.1,yo,o);for(let f=0;f<4;f++)c(0,0,10.4+f*.5,7,1.4-f*.35,.5,kn);this.pic(s+l*9.14,5.05,r+a*9.14,7,.7,o,this.sign("\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","SHREE RAM MANDIR","#8a2a16","#ffe7b0"));for(let f of[-6,0,6])for(let p of[-6,0,6])e.solid(s+a*f+l*p,r-l*f+a*p,4.4);t.x=s,t.z=r}works(t){let e=this.W,n=this.m,s=t.x-t.face[0]*230,r=t.z-t.face[1]*230,o=Math.atan2(t.rx-s,t.rz-r),a=Math.cos(o),l=Math.sin(o),c=230/Math.hypot(s-t.rx,r-t.rz),h=t.rx+(s-t.rx)*c,u=t.rz+(r-t.rz)*c,d=(x,_)=>[h+a*x+l*_,u-l*x+a*_],f=L("#c0392b"),p=L("#8a5a44"),m=L("#8d9499"),g=(x,_,w,y)=>{let[S,M]=d(x,_);for(let v=0;v<12&&(e.nearest(S,M,w+6)?.d??99)<w+5;v++)[S,M]=d(x+(v%2?1:-1)*(v+1)*5,_-v*4);y(S,M),e.hit(S,M,w)||e.solid(S,M,w)};for(let[x,_,w]of[[-70,0,95],[-38,-30,80],[30,-20,110],[85,10,85]])g(x,_,4.5,(y,S)=>{for(let M=0;M<6;M++)n.cyl(y,w*M/6,S,4.2-M*.4,w/6,M>2&&M%2?f:Ln,14,"y",3.8-M*.4)});for(let x of[-10,55])g(x,20,9,(_,w)=>{n.cyl(_,0,w,8,14,p,16,"y",6.5),n.cyl(_,14,w,6.5,16,m,16,"y",4.2),n.cyl(_,30,w,3,8,p,12);for(let y=0;y<3;y++)n.cyl(_+12,0,w-9+y*9,3.2,26,m,14);n.box(_+6,27,w,16,1.6,2.4,p,o),n.box(_-9,0,w,3,36,3,m,o)});for(let x of[-110,125])g(x,0,16,(_,w)=>{n.cyl(_,0,w,15,18,L("#a9b0ad"),24),n.ball(_,18,w,15,4,15,L("#b9c0bd"),m,24,6)})}update(t){let e=Jt.night.value;this.pane.emissiveIntensity=e*.8,this.ink.emissiveIntensity=.3+e*.45;let n=new Date(Date.now()+198e5),s=n.getUTCMinutes();if(s===this.min||!this.hands)return;this.min=s;let r=n.getUTCHours()%12+s/60;this.faces.forEach(([o,a,l,c],h)=>{[[r/12,.52,.09],[s/60,.76,.06]].forEach(([u,d,f],p)=>{let m=this.o;m.position.set(o+Math.sin(c)*p*.01,a,l+Math.cos(c)*p*.01),m.rotation.set(0,c,-u*6.283),m.scale.set(f,d,1),m.updateMatrix(),this.hands.setMatrixAt(h*2+p,m.matrix)})}),this.hands.instanceMatrix.needsUpdate=!0}};var Vf=3.3,a0=3.2,Be=25,Dn=8,l0=[.15,.14,.125,.11,.095,.08],Wf=["#f3ead8","#efe0bd","#f0cfae","#e8b99a","#d9a27a","#f2d98c","#cfe0cf","#b9d4c4","#c5dbe6","#a9c6da","#e7c4cb","#f7f4ec","#f7f4ec","#d8cfc2","#dfb7a0","#e9d3b0"].map(L),MM=(i,t,e,n)=>i.cyl(t,0,e,.13,6,n,6),js=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Xf=class{constructor(t,e,n,s,r,o,a,l,c,h){this.id=e,this.a=n,this.b=s,this.k=r&7,this.w=o,this.o=r>>3&1,this.n=a,this.N=l,this.br=!!(r&16),this.len=0,this.shut=0,this.sg=null,this.R=t,this.p=c,this.h=h,this._x=this._z=this._y=this._s=null}get x(){return this._x||this.un()._x}get z(){return this._z||this.un()._z}get y(){return this._y||this.un()._y}get s(){return this._s||this.un()._s}trace(t,e,n){let{R:s,p:r}=this,o=s.nx[this.a]+s.dx[r],a=s.nz[this.a]+s.dz[r];t.moveTo(e(o/5),n(a/5));for(let l=1;l<this.N;l++)o+=s.dx[r+l],a+=s.dz[r+l],t.lineTo(e(o/5),n(a/5))}un(){let{R:t,N:e,p:n}=this,s=new Float32Array(e),r=new Float32Array(e),o=new Float32Array(e),a=new Float32Array(e),l=t.nx[this.a],c=t.nz[this.a];for(let h=0;h<e;h++)l+=t.dx[n+h],c+=t.dz[n+h],s[h]=l/5,r[h]=c/5,this.br&&(o[h]=t.h[this.h+h]/10),h&&(a[h]=a[h-1]+Math.hypot(s[h]-s[h-1],r[h]-r[h-1]));return this._x=s,this._z=r,this._y=o,this._s=a,this.len=a[e-1],this}},xh=class i{constructor(t,e,n,s,r,o){Object.assign(this,{map:t,scene:s,q:r,reg:o,hx:t.hx,hz:t.hz,chunks:new Map,items:{},tiles:[],open:[],parked:[],solids:new Map,queue:[]}),this.readRoads(n),this.readBuildings(e),this.water=t.water.flatMap(([a,l])=>l.map(c=>{let h=c.map(m=>m.map(g=>g/5)),u=1e9,d=-1e9,f=1e9,p=-1e9;for(let m=0;m<h[0].length;m+=2)u=Math.min(u,h[0][m]),d=Math.max(d,h[0][m]),f=Math.min(f,h[0][m+1]),p=Math.max(p,h[0][m+1]);return{n:a,r:h,x0:u,x1:d,z0:f,z1:p}})),this.green=t.green.flatMap(([a,l,c])=>c.map(h=>({k:a,r:h.map(u=>u.map(d=>d/5))}))),this.fac=Uf(r.tex?Vm(r.tex):null,!0,r.tex>200),this.leaf=r.leaf?Ym():null,this.road=Uf(r.tex?Wm(256):null),this.plain=Ms(new Ae({vertexColors:!0})),this.shiny=r.shine?Ms(new br({vertexColors:!0,roughness:.36,metalness:.12,envMapIntensity:.8}),{glow:!0}):Ms(new Ae({vertexColors:!0}),{glow:!0}),this.wire=new so({color:1776413,transparent:!0,opacity:.75}),this.group=new Mn,s.add(this.group),this.fixed(),this.instancers(),this.landmarks()}at(t,e){let n=this.map;return[(t-n.lon0)*n.kx,-(e-n.lat0)*n.kz]}readRoads(t){let e=this.map,n=new Uint32Array(t,0,4),[s,r,o]=n,a=16,l=(S,M)=>{let v=new S(t,a,M);return a+=v.byteLength,v},c=l(Int32Array,s),h=l(Int32Array,s),u=l(Uint16Array,r),d=l(Uint16Array,r),f=l(Uint16Array,r),p=this.raw={dx:l(Int16Array,o),dz:l(Int16Array,o),nx:c,nz:h},m=l(Uint8Array,r),g=l(Uint8Array,r),x=l(Uint8Array,r);p.h=new Uint8Array(t,a),this.nodes=new Array(s);for(let S=0;S<s;S++)this.nodes[S]={x:c[S]/5,z:h[S]/5,e:[],w:0};this.segs=new Map,this.segT=new Map,this.segD=new Set,this.edges=new Array(r);let _=Be*Dn,w=0,y=0;for(let S=0;S<r;S++){let M=this.edges[S]=new Xf(p,S,u[S],d[S],m[S],g[S]/10,e.names[f[S]],x[S],w,y),v=M.w/2+2,b=c[M.a]+p.dx[w],A=h[M.a]+p.dz[w],E=0,I=null;for(let N=1;N<M.N;N++){let D=b+p.dx[w+N],z=A+p.dz[w+N];E+=Math.hypot(D-b,z-A);let W=Math.floor((Math.min(b,D)/5-v)/_),X=Math.floor((Math.max(b,D)/5+v)/_),B=Math.floor((Math.min(A,z)/5-v)/_),F=Math.floor((Math.max(A,z)/5+v)/_);for(let O=W;O<=X;O++)for(let G=B;G<=F;G++){let K=O*4096+G;if(K===I&&W===X&&B===F)continue;I=K;let Q=this.segT.get(K);Q||this.segT.set(K,Q=[]),Q[Q.length-1]!==S&&!(Q.length>1&&Q.indexOf(S,Math.max(0,Q.length-12))>=0)&&Q.push(S)}b=D,A=z}M.len=E/5,w+=M.N,M.br&&(y+=M.N),this.nodes[M.a].e.push(M),M.b!==M.a&&this.nodes[M.b].e.push(M);for(let N of[M.a,M.b])this.nodes[N].w=Math.max(this.nodes[N].w,M.w)}}seg(t,e){let n=Math.floor(t/Dn),s=Math.floor(e/Dn),r=n*4096+s,o=this.segT.get(r);if(o&&!this.segD.has(r)){this.segD.add(r);let a=n*Dn,l=s*Dn;for(let c of o){let h=this.edges[c],u=h.w/2+2,{x:d,z:f}=h;for(let p=0;p<h.N-1;p++){let m=Math.max(a,Math.floor((Math.min(d[p],d[p+1])-u)/Be)),g=Math.min(a+Dn-1,Math.floor((Math.max(d[p],d[p+1])+u)/Be)),x=Math.max(l,Math.floor((Math.min(f[p],f[p+1])-u)/Be)),_=Math.min(l+Dn-1,Math.floor((Math.max(f[p],f[p+1])+u)/Be));for(let w=m;w<=g;w++)for(let y=x;y<=_;y++){let S=w*4096+y,M=this.segs.get(S);M||this.segs.set(S,M=[]),M.push(h,p)}}}}return this.segs.get(t*4096+e)}within(t,e,n,s){let r=new Set,o=Be*Dn;for(let a=Math.floor(t/o);a<=Math.floor(n/o);a++)for(let l=Math.floor(e/o);l<=Math.floor(s/o);l++)for(let c of this.segT.get(a*4096+l)||[])r.add(this.edges[c]);return r}*near(t,e,n){let s=new Set;for(let r=Math.floor((t-n)/Be);r<=Math.floor((t+n)/Be);r++)for(let o=Math.floor((e-n)/Be);o<=Math.floor((e+n)/Be);o++){let a=this.seg(r,o);if(a)for(let l=0;l<a.length;l+=2){let c=a[l].id*512+a[l+1];s.has(c)||(s.add(c),yield[a[l],a[l+1]])}}}proj(t,e,n,s){let r=t.x[e],o=t.z[e],a=t.x[e+1]-r,l=t.z[e+1]-o,c=a*a+l*l||1e-6,h=Math.max(0,Math.min(1,((n-r)*a+(s-o)*l)/c)),u=r+a*h,d=o+l*h,f=Math.sqrt(c);return{e:t,i:e,t:h,x:u,z:d,d:Math.hypot(n-u,s-d),dx:a/f,dz:l/f,y:t.y[e]+(t.y[e+1]-t.y[e])*h,s:t.s[e]+f*h}}nearest(t,e,n=40,s=9,r=null){let o=null;for(let[a,l]of this.near(t,e,n)){if(a.k>s)continue;let c=this.proj(a,l,t,e);if(r!==null&&Math.abs(c.y-r)>2.2)continue;let h=c.d-a.w*.3;c.d<n&&(!o||h<o.sc)&&(c.sc=h,o=c)}return o}height(t,e,n){let s=0,r=this.seg(Math.floor(t/Be),Math.floor(e/Be));if(r){for(let o=0;o<r.length;o+=2)if(r[o].br){let a=this.proj(r[o],r[o+1],t,e);a.d<r[o].w/2+.7&&a.y<n+1.5&&a.y>s&&(s=a.y)}}return s}dry(t,e,n,s){let r=null;for(let[o,a]of this.near(t,e,n)){if(o.k>s||o.br)continue;let l=this.proj(o,a,t,e);l.d<n&&(!r||l.d<r.d)&&!this.inWater(l.x,l.z)&&(r=l)}return r}readBuildings(t){let e=this.map,n=new Uint8Array(t),s=new DataView(t).getUint32(0,!0),r=e.nx*e.nz;this.start=new Uint32Array(r+1);let o=new DataView(t,4);for(let c=0;c<r;c++)this.start[c+1]=this.start[c]+o.getUint16(c*2,!0);let a=4+r*2,l=this.b={n:s,x:new Float32Array(s),z:new Float32Array(s),w:new Float32Array(s),d:new Float32Array(s),c:new Float32Array(s),s:new Float32Array(s),f:new Uint8Array(s),k:new Uint8Array(s)};for(let c=0;c<s;c++){l.x[c]=(n[a+c]+n[a+s+c]*256)/65535*2*e.hx-e.hx,l.z[c]=(n[a+2*s+c]+n[a+3*s+c]*256)/65535*2*e.hz-e.hz,l.w[c]=n[a+4*s+c]/8,l.d[c]=n[a+5*s+c]/8;let h=n[a+6*s+c]/256*Math.PI;l.c[c]=Math.cos(h),l.s[c]=Math.sin(h);let u=n[a+7*s+c];l.f[c]=u&15,l.k[c]=u>>4}this.bg=new Map,this.bgT=new Set}cell(t,e){let n=Math.floor(t/Dn),s=Math.floor(e/Dn),r=n*4096+s;if(!this.bgT.has(r)){this.bgT.add(r);let o=this.map,a=this.b,l=o.ch,c=n*Dn,h=s*Dn,u=(d,f,p)=>Math.max(0,Math.min(p-1,Math.floor((d+f)/l)));for(let d=u(h*Be-34,o.hz,o.nz);d<=u((h+Dn)*Be+34,o.hz,o.nz);d++)for(let f=u(c*Be-34,o.hx,o.nx);f<=u((c+Dn)*Be+34,o.hx,o.nx);f++)for(let p=this.start[d*o.nx+f];p<this.start[d*o.nx+f+1];p++){let m=Math.abs(a.w[p]*a.c[p])+Math.abs(a.d[p]*a.s[p]),g=Math.abs(a.w[p]*a.s[p])+Math.abs(a.d[p]*a.c[p]);for(let x=Math.max(c,Math.floor((a.x[p]-m)/Be));x<=Math.min(c+Dn-1,Math.floor((a.x[p]+m)/Be));x++)for(let _=Math.max(h,Math.floor((a.z[p]-g)/Be));_<=Math.min(h+Dn-1,Math.floor((a.z[p]+g)/Be));_++){let w=x*4096+_,y=this.bg.get(w);y||this.bg.set(w,y=[]),y.push(p)}}}return this.bg.get(t*4096+e)}bh(t){return Vf+(this.b.f[t]-1)*a0+.7}hit(t,e,n,s=0){let r=this.b,o=null;for(let a=Math.floor((t-n)/Be);a<=Math.floor((t+n)/Be);a++)for(let l=Math.floor((e-n)/Be);l<=Math.floor((e+n)/Be);l++){for(let c of this.cell(a,l)||[]){if(this.bh(c)<s)continue;let h=t-r.x[c],u=e-r.z[c],d=h*r.c[c]+u*r.s[c],f=-h*r.s[c]+u*r.c[c],p=r.w[c],m=r.d[c];if(Math.abs(d)>p+n||Math.abs(f)>m+n)continue;let g=Math.max(-p,Math.min(p,d)),x=Math.max(-m,Math.min(m,f)),_=d-g,w=f-x,y=Math.hypot(_,w),S;if(!(y>n)){if(y>1e-4)S=n-y,_/=y,w/=y;else{let M=p-Math.abs(d),v=m-Math.abs(f);M<v?(_=Math.sign(d)||1,w=0,S=M+n):(_=0,w=Math.sign(f)||1,S=v+n)}(!o||S>o[2])&&(o=[_*r.c[c]-w*r.s[c],_*r.s[c]+w*r.c[c],S])}}if(s<1.5)for(let c of this.solids.get(a*4096+l)||[]){let h=t-c[0],u=e-c[1],d=Math.hypot(h,u),f=n+c[2]-d;f>0&&(!o||f>o[2])&&(o=[h/(d||1),u/(d||1),f,c[3]])}}return o}byGate(t,e){for(let s of this.open)if(Math.hypot(s[0]-t,s[1]-e)<s[2])return!0;let n=this.sites?.gateAt;return n&&Math.hypot(n.x-n.dx*12-t,n.z-n.dz*12-e)<34}solid(t,e,n,s){let r=[t,e,n,s];r.in=[];for(let o=Math.floor((t-n)/Be);o<=Math.floor((t+n)/Be);o++)for(let a=Math.floor((e-n)/Be);a<=Math.floor((e+n)/Be);a++){let l=o*4096+a,c=this.solids.get(l);c||this.solids.set(l,c=[]),c.push(r),r.in.push(c)}return r}static pip(t,e,n){let s=!1;for(let r of t)for(let o=0,a=r.length-2;o<r.length;a=o,o+=2)r[o+1]>n!=r[a+1]>n&&e<(r[a]-r[o])*(n-r[o+1])/(r[a+1]-r[o+1])+r[o]&&(s=!s);return s}inWater(t,e){for(let n of this.water)if(t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1&&i.pip(n.r,t,e))return n;return null}free(t,e,n,s=1){if(this.byGate(t,e)||this.hit(t,e,n))return!1;let r=this.nearest(t,e,14);return r&&r.d<r.e.w/2+s?!1:!this.inWater(t,e)}fixed(){let t=this.ground=new re(new _n(2400,2400,48,48).rotateX(-Math.PI/2),Nf(new Ae({map:Xm()})));t.material.map.repeat.set(240,240),t.receiveShadow=!0,this.scene.add(t);let e=(l,c,h)=>{let u=[],d=[],f=[],p=[];for(let g of l){let x=v=>{let b=[];for(let A=0;A<v.length;A+=2)b.push(new gt(v[A],v[A+1]));return b},_=x(g.r[0]);Ii.isClockWise(_)&&_.reverse();let w=g.r.slice(1).map(v=>{let b=x(v);return Ii.isClockWise(b)||b.reverse(),b}),y=u.length/3,S=[_,...w].flat(),M=h(g);for(let v of S)u.push(v.x,c,v.y),d.push(v.x/9,v.y/9),f.push(...M);for(let v of Ii.triangulateShape(_,w))p.push(y+v[0],y+v[2],y+v[1])}let m=new Ee;return m.setAttribute("position",new ue(u,3)),m.setAttribute("uv",new ue(d,2)),m.setAttribute("color",new ue(f,3)),m.setIndex(p),m.computeVertexNormals(),m},n=[L("#ffffff"),L("#f0d09a"),L("#e8d8a4")];this.split(e(this.green,.035,l=>n[l.k]),Nf(new Ae({map:qm(),vertexColors:!0}))),this.waterMat=new en({fog:!0,uniforms:Jc.merge([Rt.fog,{time:{value:0},sky:{value:new Ut},deep:{value:new Ut},sun:{value:new H},sunc:{value:new Ut}}]),vertexShader:`#include <common>
#include <fog_pars_vertex>
varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; vec4 mvPosition = viewMatrix * q; gl_Position = projectionMatrix * mvPosition; #include <fog_vertex>
}`.replace("; #include <fog",`;
#include <fog`),fragmentShader:`#include <common>
#include <fog_pars_fragment>
uniform float time; uniform vec3 sky, deep, sun, sunc; varying vec3 w;
        vec2 rip(vec2 p, float t){ return vec2(sin(p.x*1.1+t+sin(p.y*.7+t*.6)*1.4), cos(p.y*1.3-t*.8+cos(p.x*.6-t*.5)*1.5)); }
        void main(){ vec3 v = normalize(cameraPosition - w); float d = length(cameraPosition - w); vec2 r = (rip(w.xz, time) * .5 + rip(w.zx*2.7+3., time*1.6) * .35 + rip(w.xz*6.1, time*2.3) * .15) * .07 / (1. + d*.006);
        vec3 n = normalize(vec3(r.x, 1., r.y)); float f = .06 + .94 * pow(1. - max(dot(n, v), 0.), 4.); vec3 c = mix(deep, sky, clamp(f, 0., .62)); vec3 h = normalize(v + sun); c += sunc * pow(max(dot(n, h), 0.), 260.) * 2.5; gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`}),this.waterLite=Pe.v?new Ae({color:"#3f7f8c"}):null,this.scene.add(new re(e(this.water,.05,()=>[1,1,1]),this.waterLite||this.waterMat));let s=new ee,r=L("#c9b79a"),o=L("#a8583c");for(let l of this.water)for(let c of l.r)for(let h=0;h<c.length;h+=2){let u=(h+2)%c.length,d=c[h],f=c[h+1],p=c[u],m=c[u+1],g=Math.hypot(p-d,m-f);if(g<.5)continue;let x=Math.atan2(-(m-f),p-d),_=Math.ceil(g/6);for(let w=0;w<_;w++){let y=(w+.5)/_,S=d+(p-d)*y,M=f+(m-f)*y,v=this.nearest(S,M,8);v&&v.d<v.e.w/2+.6||(s.box(S,0,M,g/_+.1,.3,1.5,r,x),s.box(S,.3,M,g/_+.1,.42,.22,o,x))}}this.addPlain(s);let a=new ee(!0);for(let l of this.map.rail)this.ribbon(a,l.map(c=>c/5),3.2,.06,5,5);this.split(a.geo(),this.road)}addPlain(t,e=!1){this.split(t.geo(),this.plain,e)}split(t,e,n=!1){let s=Object.entries(t.attributes),r=t.attributes.position.array,o=t.index.array,a=600,l=new Map;for(let c=0;c<o.length;c+=3){let h=Math.floor(r[o[c]*3]/a)*4096+Math.floor(r[o[c]*3+2]/a),u=l.get(h);u||l.set(h,u=[]),u.push(o[c],o[c+1],o[c+2])}for(let c of l.values()){let h=new Map,u=[],d=c.map(g=>{let x=h.get(g);return x===void 0&&(h.set(g,x=u.length),u.push(g)),x}),f=new Ee;for(let[g,x]of s){let _=x.itemSize,w=new x.array.constructor(u.length*_);u.forEach((y,S)=>{for(let M=0;M<_;M++)w[S*_+M]=x.array[y*_+M]}),f.setAttribute(g,new He(w,_,x.normalized))}f.setIndex(d),f.computeBoundingSphere();let p=new re(f,e);p.receiveShadow=!0,p.castShadow=n&&this.q.shadow>0;let m=f.boundingSphere;this.scene.add(p),this.tiles.push([p,m.center.x,m.center.z,m.radius])}t.dispose()}ribbon(t,e,n,s,r,o){let a=0;for(let l=0;l<e.length-2;l+=2){let c=e[l+2]-e[l],h=e[l+3]-e[l+1],u=Math.hypot(c,h);if(u<.01)continue;let d=h/u*n/2,f=-c/u*n/2,p=[1,1,1],m=t.v(e[l]-d,s,e[l+1]-f,0,1,0,p,1,a/o,r),g=t.v(e[l]+d,s,e[l+1]+f,0,1,0,p,0,a/o,r),x=t.v(e[l+2]+d,s,e[l+3]+f,0,1,0,p,0,(a+u)/o,r),_=t.v(e[l+2]-d,s,e[l+3]-f,0,1,0,p,1,(a+u)/o,r);t.i.push(m,_,g,g,_,x),a+=u}}instancers(){let t={},e=(f,p,m,g,x)=>{let _=w=>{let y=new tn(w,w.attributes.uv?this.leaf:Le[f]?this.shiny:this.plain,m);return y.frustumCulled=!1,y.count=0,y.receiveShadow=!1,y.castShadow=!x&&this.q.shadow>0,this.scene.add(y),y};t[f]={m:_(p),dist:g,max:m,list:[],far:x&&{m:_(x),dist:this.q.view}},x&&(t[f].m.castShadow=this.q.shadow>0)},n=(f,p,m)=>{let g=new ee;return g.cyl(0,0,0,.18,m,L("#5d4632"),4),g.ball(0,m+1.1,0,2,1.5,2,L(f),L(p),6,4,.3,wn(3)),g.geo()},s=this.q.treeNear,r=(f,p,m,g)=>this.leaf?[ch(f),ch(f,!0)]:[Of(f),n(p,m,g)],[o,a]=r(0,"#7f9c3f","#3c5422",3),[l,c]=r(1,"#8fae49","#465f26",2.4),[h,u]=r(3,"#d9582c","#6b6a28",2.7);e("t0",o,160,s,a),e("t1",l,160,s,c),e("t2",Of(2),100,this.q.view*.7),e("t3",h,80,s,u);for(let f of["t0","t1","t3"]){t[f].far.max=700;let p=t[f].far.m,m=new tn(p.geometry,p.material,700);m.frustumCulled=!1,this.scene.remove(p),this.scene.add(m),t[f].far.m=m}{let f=new ee,p=wn(8),m=L("#7f9a45"),g=L("#44592a");for(let x=0;x<4;x++)f.ball((p()-.5)*1.1,.3+p()*.25,(p()-.5)*1.1,.55,.5,.55,m,g,6,4,.4,p);e("bush",this.leaf?ch(4):f.geo(),260,s*1.5)}e("lamp",t0(),160,this.q.view*.8),e("pole",e0(),260,this.q.view*.55),e("thela",n0(),30,180),e("cow",Qm(),24,200),t.cow.m.material=s0();for(let f of["car","suv","auto","bike"])e(f,Pa(f,!0,!0),60,this.q.view*.45);this.T=t;let d=si(Bn(64,64,f=>{let p=f.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,214,140,1)"),p.addColorStop(.25,"rgba(255,190,100,.45)"),p.addColorStop(1,"rgba(255,170,80,0)"),f.fillStyle=p,f.fillRect(0,0,64,64)}));this.glow=new tn(new _n(17,17).rotateX(-Math.PI/2),new fn({map:d,transparent:!0,blending:Di,depthWrite:!1,opacity:.5,fog:!1}),160),this.glow.frustumCulled=!1,this.glow.count=0,this.scene.add(this.glow),this.halo=new vr(new Ee().setAttribute("position",new He(new Float32Array(960),3)),new Os({map:d,size:3.4,transparent:!0,blending:Di,depthWrite:!1,fog:!1})),this.halo.frustumCulled=!1,this.scene.add(this.halo)}place(t,e,n,s,r=0,o=1,a=0,l=null){let c=Math.cos(r)*o,h=Math.sin(r)*o,u={x:n,z:s,y:a,a:r,m:[c,0,-h,0,0,o,0,0,h,0,c,0,n,a,s,1],col:l&&L(l),t:e,c:l};return t.items.push(u),u}refill(t,e,n,s){for(let c in this.T)this.T[c].list.length=0;for(let c of this.parked){let h=c.x-t,u=c.z-e;c.d=h*h+u*u,c.d<9e4&&h*n+u*s>-14&&this.T[c.t].list.push(c)}for(let c of this.chunks.values())if(c.done){if((c.cx-t)*n+(c.cz-e)*s<-190)continue;for(let h of c.items)if(!h.gone){let u=h.x-t,d=h.z-e;if(u*n+d*s<-14)continue;h.d=u*u+d*d,this.T[h.t].list.push(h)}}for(let c in this.T){let h=this.T[c],u=0,d=0,f=h.dist*h.dist;h.list.length>h.max&&h.list.sort((p,m)=>p.d-m.d);for(let p of h.list)p.d<f&&u<h.max?(h.m.instanceMatrix.array.set(p.m,u*16),p.col&&(h.m.instanceColor||h.m.setColorAt(0,new Ut),h.m.instanceColor.array.set(p.col,u*3)),u++):h.far&&d<h.far.max&&(h.far.m.instanceMatrix.array.set(p.m,d*16),d++);h.m.count=u,h.m.instanceMatrix.needsUpdate=!0,h.m.instanceColor&&(h.m.instanceColor.needsUpdate=!0),h.far&&(h.far.m.count=d,h.far.m.instanceMatrix.needsUpdate=!0)}let r=this.T.lamp.list,o=Jt.night.value>.3,a=0,l=this.halo.geometry.attributes.position;if(o)for(let c of r){if(a>=160)break;for(let h of[-1,1]){if(a>=160)break;let u=c.m,d=u[12]+u[0]*1.85*h,f=u[14]+u[2]*1.85*h;this.glow.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,d,c.y+.24,f,1],a*16),l.setXYZ(a,d,c.y+7.7,f),a++}}this.glow.count=a,this.glow.instanceMatrix.needsUpdate=!0,l.needsUpdate=!0,this.halo.geometry.setDrawRange(0,a)}update(t,e,n=1){let s=this.map,r=this.q.view+60,o=s.ch;for(let[u,d,f,p]of this.tiles)u.visible=Math.hypot(d-t,f-e)-p<r+60;this.ground.position.set(Math.round(t/10)*10,0,Math.round(e/10)*10);let a=Math.floor((t+s.hx)/o),l=Math.floor((e+s.hz)/o),c=Math.ceil(r/o),h=[];for(let u=a-c;u<=a+c;u++)for(let d=l-c;d<=l+c;d++){if(u<0||d<0||u>=s.nx||d>=s.nz)continue;let f=(u+.5)*o-s.hx,p=(d+.5)*o-s.hz,m=Math.hypot(f-t,p-e);if(m<r+100){let g=d*s.nx+u;this.chunks.has(g)||h.push([m,g,f,p])}}for(let[u,d]of this.chunks)Math.hypot(d.cx-t,d.cz-e)>r+260&&(this.drop(d),this.chunks.delete(u));h.sort((u,d)=>u[0]-d[0]);for(let[,u,d,f]of h.slice(0,n))this.chunks.set(u,this.build(u,d,f));return h.length}drop(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose();for(let e of t.solids)for(let n of e.in){let s=n.indexOf(e);s>=0&&n.splice(s,1)}}build(t,e,n){let s={cx:e,cz:n,items:[],meshes:[],solids:[],done:!0},r=this.map.ch/2,o=wn(t*7919+13),a=new ee(!0),l=new ee,c=new ee(!0),h=[],u={p:[],uv:[],ix:[]};for(let p=this.start[t];p<this.start[t+1];p++)this.house(p,a,l);let d=new Set;for(let[p,m]of this.near(e,n,r)){let g=(p.x[m]+p.x[m+1])/2,x=(p.z[m]+p.z[m+1])/2;Math.abs(g-e)<=r&&Math.abs(x-n)<=r&&(this.roadSeg(p,m,c,l,s,o,h),p.k<=1&&!p.br&&p.len>90&&m===Math.floor(p.N/2)-1&&p.id*7%5<2&&this.hoarding(p,l,s,u));for(let _ of[p.a,p.b])if(!d.has(_)){d.add(_);let w=this.nodes[_];Math.abs(w.x-e)<=r&&Math.abs(w.z-n)<=r&&this.junction(w,c)}}this.nature(s,e,n,r,o);let f=(p,m,g)=>{if(!p.p.length)return;let x=new re(p.geo(),m);x.castShadow=g&&this.q.shadow>0,x.receiveShadow=!0,x.geometry.computeBoundingSphere(),this.group.add(x),s.meshes.push(x)};if(u.p.length){let p=new re(this.flatGeo(u),this.boardMat);this.group.add(p),s.meshes.push(p)}if(f(a,this.fac,!0),f(l,this.plain,!0),f(c,this.road,!1),h.length){let p=new Ee;p.setAttribute("position",new ue(h,3));let m=new xr(p,this.wire);this.group.add(m),s.meshes.push(m)}return s}house(t,e,n){let s=this.b,r=s.x[t],o=s.z[t],a=s.w[t],l=s.d[t],c=s.c[t],h=s.s[t],u=s.f[t],d=s.k[t],f=wn(t*131+7),p=a*l*4,m=this.bh(t),g=d===2?L("#fff6e2"):p>500&&d===1?L("#eef1f0"):f()<.06?L("#ffffff"):Wf[f()*Wf.length|0],x=g===Wf[13]&&f()<.5,_=d===2?5:d===1?p>420&&u>2?4:[0,2,3,2,1][f()*5|0]:d===3?3:[0,1,1,2,0,3][f()*6|0];(x||d===0&&f()<.07)&&(_=7);let w=this.nearest(r,o,45,d===1?3:9),y=0,S=1;if(w){let X=w.d||1;y=(w.x-r)/X,S=(w.z-o)/X}let M=[[-a,-l],[a,-l],[a,l],[-a,l]].map(([X,B])=>[r+X*c-B*h,o+X*h+B*c]),v=[1,1,1],b=_===7?[1,1,1]:g,A=_===7?[1,1,1]:g,E=Vf,I=10+(f()*6|0);for(let X=0;X<4;X++){let B=M[(X+1)%4],F=M[X],O=Math.hypot(B[0]-F[0],B[1]-F[1]),G=-(B[1]-F[1])/O*-1,K=(B[0]-F[0])/O*-1,Q=G*y+K*S,ot=Q>.6||d===1&&Q>-.25&&O>5.5,q=Math.max(1,Math.round(O/3.2))/2,tt=t%5/2,lt=d===2?16:d===1&&ot?I+0:ot?8+(t&1):(O<2.4||!(Q>-.3),6),dt=O<2.2?6:ot||d>1||_===4?_:f()<.34?6:_===1?0:_,at=d===1&&ot?v:b,At=js(at,.62),kt=d===1&&ot?Math.max(1,Math.round(O/3.6))/2:q;if(d===1&&ot){let bt=Math.ceil(kt);for(let ft=0;ft<bt;ft++){let Nt=ft/kt,Ct=Math.min(1,(ft+1)/kt),ne=Ft=>[F[0]+(B[0]-F[0])*Ft,F[1]+(B[1]-F[1])*Ft],qt=ne(Ct),ae=ne(Nt),k=10+(I+ft*5+X*2+t)%6,ze=(Ct-Nt)*kt,ie=e.v(qt[0],0,qt[1],G,0,K,At,0,0,k),be=e.v(ae[0],0,ae[1],G,0,K,At,ze,0,k),xt=e.v(ae[0],E,ae[1],G,0,K,at,ze,1,k),Fe=e.v(qt[0],E,qt[1],G,0,K,at,0,1,k);e.i.push(ie,be,xt,ie,xt,Fe)}}else{let bt=e.v(B[0],0,B[1],G,0,K,At,tt,0,lt),ft=e.v(F[0],0,F[1],G,0,K,At,tt+kt,0,lt),Nt=e.v(F[0],E,F[1],G,0,K,at,tt+kt,lt===6?.5:1,lt),Ct=e.v(B[0],E,B[1],G,0,K,at,tt,lt===6?.5:1,lt);e.i.push(bt,ft,Nt,bt,Nt,Ct)}if(ot&&O>4&&this.q.detail){let bt=(B[0]+F[0])/2,ft=(B[1]+F[1])/2,Nt=Math.atan2(G,K),Ct=qt=>[bt+G*qt,ft+K*qt];if(d===1){let qt=kt*2,ae=O/qt,k=(B[0]-F[0])/O,ze=(B[1]-F[1])/O;for(let ie=0;ie<qt;ie++){let be=f();if(be>.55)continue;let xt=L(["#c8402f","#2f7f5a","#2d65a0","#e0a02a","#efe7d2"][be*1e3%5|0]),Fe=(jt,P,R)=>[F[0]+k*ae*(ie+jt)+G*P,R,F[1]+ze*ae*(ie+jt)+K*P],Ft=[Fe(.05,.02,2.42),Fe(.95,.02,2.42),Fe(.95,1.15,2.08),Fe(.05,1.15,2.08)];n.quad(Ft[0],Ft[3],Ft[2],Ft[1],xt,[G*.3,.95,K*.3]),n.quad(Ft[1],Ft[2],Ft[3],Ft[0],js(xt,.55),[0,-1,0])}}let ne=d===0&&u>1&&f()<.62&&!(w&&w.d<w.e.w/2+1.5);for(let qt=1;qt<u;qt++){let ae=Vf+(qt-1)*a0;if(ne){let[k,ze]=Ct(.5),[ie,be]=Ct(.98),xt=O*.92;n.box(k,ae-.12,ze,xt,.14,1,js(g,.95),Nt,1,1,!0),n.box(ie,ae,be,xt,.82,.06,f()<.5?js(g,.85):L("#7b7f82"),Nt)}else if(qt%2){let[k,ze]=Ct(.12);n.box(k,ae-.1,ze,O,.14,.28,js(A,.97),Nt,1,1,!0)}}}let Dt=(m-E)/6.4,$t=js(A,.9),Wt=e.v(B[0],E,B[1],G,0,K,$t,tt,0,dt),nt=e.v(F[0],E,F[1],G,0,K,$t,tt+q,0,dt),pt=e.v(F[0],m,F[1],G,0,K,A,tt+q,Dt,dt),mt=e.v(B[0],m,B[1],G,0,K,A,tt,Dt,dt);e.i.push(Wt,nt,pt,Wt,pt,mt)}let N=Math.atan2(-h,c),D=L(["#a99f90","#b8ad9c","#9c8f80","#a8604a"][f()*4|0]),z=(X,B)=>[r+X*c-B*h,o+X*h+B*c],W=m-.75;{let X=M.map(F=>n.v(F[0],W,F[1],0,1,0,D));n.i.push(X[0],X[2],X[1],X[0],X[3],X[2]);let B=js(g,.7);for(let F=0;F<4;F++){let O=M[F],G=M[(F+1)%4];n.quad([O[0],W,O[1]],[G[0],W,G[1]],[G[0],m,G[1]],[O[0],m,O[1]],B)}}if(p>45){if(f()<.6){let[B,F]=z((f()-.5)*a,(f()-.5)*l);n.box(B,W,F,2.6,2.3,2.9,js(g,.92),N)}let X=p>260?3:1;for(let B=0;B<X;B++)if(f()<.75){let[F,O]=z((f()-.5)*a*1.4,(f()-.5)*l*1.4),G=L(["#1b1c1e","#1b1c1e","#e8e8e4","#2d6fa8"][f()*4|0]);n.box(F,W,O,1.1,.6,1.1,L("#b0a797"),N),n.cyl(F,W+.6,O,.56,1.05,G,8,"y",.56),n.cyl(F,W+1.65,O,.56,.22,G,8,"y",.2)}if(d!==1&&u<4&&f()<.35)for(let[B,F]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[O,G]=z(B*(a-.3),F*(l-.3));n.box(O,W,G,.28,.9,.28,L("#a59c8d"),N)}}}roadSeg(t,e,n,s,r,o,a){let l=t.x[e],c=t.z[e],h=t.x[e+1],u=t.z[e+1],d=t.s[e+1]-t.s[e];if(d<.01)return;let f=(h-l)/d,p=(u-c)/d,m=t.w/2,g=l0[t.k],x=F=>{if(F<=0||F>=t.N-1)return[(F<=0,p),-f];let O=Math.hypot(t.x[F]-t.x[F-1],t.z[F]-t.z[F-1])||1,G=Math.hypot(t.x[F+1]-t.x[F],t.z[F+1]-t.z[F])||1,K=(t.z[F]-t.z[F-1])/O+(t.z[F+1]-t.z[F])/G,Q=-(t.x[F]-t.x[F-1])/O-(t.x[F+1]-t.x[F])/G,ot=Math.hypot(K,Q)||1;K/=ot,Q/=ot;let q=Math.min(1.8,1/Math.max(.4,K*p-Q*f));return[K*q,Q*q]},_=x(e),w=x(e+1),y=t.y[e]+g,S=t.y[e+1]+g,M=t.k<=3?t.o?1:0:t.k===5&&this.concrete(t.x[0],t.z[0])?7:2,v=M===7?[.92,.88,.82]:[1,1,1],b=8,A=(F,O,G,K,Q,ot=0,q=1,tt=b,lt=1,dt=0)=>{let at=(Ct,ne)=>{let qt=[_[0]+(w[0]-_[0])*Ct,_[1]+(w[1]-_[1])*Ct];return[l+(h-l)*Ct+qt[0]*ne,y+(S-y)*Ct,c+(u-c)*Ct+qt[1]*ne]},At=at(ot,F),kt=at(ot,O),Dt=at(q,O),$t=at(q,F),Wt=(t.s[e]+d*ot)/tt,nt=(t.s[e]+d*q)/tt,pt=(Ct,ne,qt,ae)=>n.v(Ct[0],Ct[1]+ne,Ct[2],0,1,0,v,qt,ae,Q),mt=pt(At,G,lt,Wt),bt=pt(kt,K,dt,Wt),ft=pt(Dt,K,dt,nt),Nt=pt($t,G,lt,nt);n.i.push(mt,Nt,bt,bt,Nt,ft)};A(-m,m,0,0,M);let E=this.nodes[t.a].e.length>2,I=this.nodes[t.b].e.length>2,N=F=>{let O=E?Math.max(0,F-t.s[e]):0,G=I?Math.max(0,F-(t.len-t.s[e+1])):0;return O+G>=d-.5?null:[O/d,1-G/d]},D=t.y[e]>.3||t.y[e+1]>.3;if(t.k<=2&&!D){let F=N(6.5);if(F)for(let O of t.o?[1]:[1,-1]){let G=O*(m+.1),K=O*(m+2);O>0?A(G,K,.14,.14,4,F[0],F[1],2):A(K,G,.14,.14,4,F[0],F[1],2),O>0?A(G-.2,G,-.05,.14,6,F[0],F[1],6):A(G,G+.2,.14,-.05,6,F[0],F[1],6)}if(t.o&&t.k<=1&&!this.twin(t,e,m,f,p)){let O=N(9);O&&(A(-m-.55,-m-.5,-.1,.32,6,O[0],O[1],6),A(-m-.5,-m+.1,.32,.32,6,O[0],O[1],6),A(-m+.1,-m+.15,.32,-.1,6,O[0],O[1],6))}if(t.k<=2){for(let[O,G,K]of[[E,e===0,0],[I,e===t.N-2,1]])if(O&&G&&d>14){let Q=this.nodes[K?t.b:t.a];if(Q.e.some(ot=>ot.k<=3&&ot!==t&&Math.abs(this.dirAt(ot,Q)[0]*f+this.dirAt(ot,Q)[1]*p)<.6)){let ot=7/d,q=10/d,tt=K?[1-q,1-ot]:[ot,q],lt=y;A(-m+.3,m-.3,.015,.015,8,tt[0],tt[1],8)}}}}let z=(F,O,G=0)=>{for(let K=Math.ceil((t.s[e]-G)/F)*F+G;K<t.s[e+1];K+=F){let Q=(K-t.s[e])/d;O(l+f*d*Q,c+p*d*Q,K,t.y[e]+(t.y[e+1]-t.y[e])*Q)}},W=Math.atan2(f,p),X=p,B=-f;if(t.br){let F=L("#b3aca0"),O=L("#8f887d"),G=[t.y[e],t.y[e+1]];for(let Q of[1,-1]){let ot=(Wt,nt)=>Wt?[h+w[0]*nt,u+w[1]*nt]:[l+_[0]*nt,c+_[1]*nt],q=ot(0,Q*m),tt=ot(1,Q*m),lt=ot(0,Q*(m-.28)),dt=ot(1,Q*(m-.28)),at=G.map(Wt=>Wt<3.2?-.1:Wt-1.1),At=G.map(Wt=>Wt>.25?Wt+1:Wt+.1),kt=[X*Q,0,B*Q],Dt=[-X*Q,0,-B*Q],$t=(Wt,nt,pt,mt,bt,ft)=>{let Nt=[s.v(Wt[0],pt[0],Wt[1],...bt,ft),s.v(nt[0],pt[1],nt[1],...bt,ft),s.v(nt[0],mt[1],nt[1],...bt,ft),s.v(Wt[0],mt[0],Wt[1],...bt,ft)];s.i.push(Nt[0],Nt[1],Nt[2],Nt[0],Nt[2],Nt[3],Nt[0],Nt[2],Nt[1],Nt[0],Nt[3],Nt[2])};$t(q,tt,at,At,kt,F),!(E&&e<1)&&!(I&&e>t.N-3)&&$t(lt,dt,G,At,Dt,L("#d9d2c4"))}let K=[[l-_[0]*m,G[0]-1.1,c-_[1]*m],[l+_[0]*m,G[0]-1.1,c+_[1]*m],[h+w[0]*m,G[1]-1.1,u+w[1]*m],[h-w[0]*m,G[1]-1.1,u-w[1]*m]];Math.max(...G)>3.2&&s.quad(K[0],K[1],K[2],K[3],O,[0,-1,0]),z(26,(Q,ot,q,tt)=>{if(tt>3.6){let lt=this.nearest(Q,ot,9,5,0);if(lt&&lt.d<lt.e.w/2+.3)return;s.box(Q,0,ot,1.3,tt-1.6,1.7,F,W),s.box(Q,tt-1.8,ot,t.w*.9,.7,1.5,O,W),r.solids.push(this.solid(Q,ot,.95))}}),t.k<=1&&z(34,(Q,ot,q,tt)=>{tt>2&&t.o&&!this.byGate(Q,ot)&&this.place(r,"lamp",Q-X*(m-.1),ot-B*(m-.1),W,1,tt)});return}if(t.k<=2&&t.len>30&&z(36,(F,O,G)=>{if(G<10||G>t.len-10)return;let K=t.o?-m-.25:m+1.5,Q=F+X*K,ot=O+B*K;this.hit(Q,ot,.3)||this.byGate(Q,ot)||(this.place(r,"lamp",Q,ot,W),r.solids.push(this.solid(Q,ot,.14)))},12),t.k>=3&&t.len>34){let F=null,O=m+.75;z(31,(G,K,Q)=>{let ot=G+X*O,q=K+B*O;if(Q<3||Q>t.len-3||this.hit(ot,q,.2)||this.byGate(ot,q)||this.inWater(ot,q)){F=null;return}if(this.place(r,"pole",ot,q,W),r.solids.push(this.solid(ot,q,.14)),F&&Math.hypot(F[0]-ot,F[1]-q)<36)for(let[tt,lt]of[[-.65,7.2],[0,7.2],[.65,7.2],[-.4,6.4]]){let dt=F[0]+X*tt,at=F[1]+B*tt,At=ot+X*tt,kt=q+B*tt;for(let Dt=0;Dt<5;Dt++){let $t=Dt/5,Wt=(Dt+1)/5;a.push(dt+(At-dt)*$t,lt-3*$t*(1-$t),at+(kt-at)*$t,dt+(At-dt)*Wt,lt-3*Wt*(1-Wt),at+(kt-at)*Wt)}}F=[ot,q]},6)}(t.k>=3||!t.o)&&z(23,(F,O,G)=>{let K=o();if(G<9||G>t.len-9||K>.5)return;let Q=o()<.5?1:-1,ot=["bike","bike","car","auto","bike","suv","car"][o()*7|0],q=Le[ot].hw,tt=t.k<=3?m+(t.k<=2?1:.7):m-q*.2,lt=F+X*tt*Q,dt=O+B*tt*Q;if(t.w<5&&ot!=="bike"||this.hit(lt,dt,q+.15)||this.inWater(lt,dt))return;let at=Le[ot].cols,At=ot==="bike"?W+1.2*Q:W+(Q<0?Math.PI:0),kt=this.place(r,ot,lt,dt,At,1,0,at[o()*at.length|0]);kt.solid=this.solid(lt,dt,q*.95),r.solids.push(kt.solid)}),t.k<=4&&z(74,(F,O,G)=>{if(G<14||G>t.len-14||o()>.5)return;let K=m+(t.k<=2?3:1.7),Q=F+X*K,ot=O+B*K;this.free(Q,ot,.9,.6)&&(this.place(r,"thela",Q,ot,W),r.solids.push(this.solid(Q,ot,.8)))},20),t.k>=2&&z(170,(F,O,G)=>{if(G<12||G>t.len-12||o()>.5)return;let K=(o()<.5?-1:1)*t.w*(.38+o()*.2),Q=F+X*K,ot=O+B*K;this.hit(Q,ot,.5)||(this.place(r,"cow",Q,ot,o()*6.3),r.solids.push(this.solid(Q,ot,.75,"cow")))},70)}twin(t,e,n,s,r){let o=-n-.2,a=(t.x[e]+t.x[e+1])/2+r*o,l=(t.z[e]+t.z[e+1])/2-s*o;for(let[c,h]of this.near(a,l,2))if(c.id<t.id&&c.o&&c.k<=1&&!c.br){let u=this.proj(c,h,a,l);if(u.d<c.w/2+.9&&u.dx*s+u.dz*r<-.7)return!0}return!1}dirAt(t,e){let n=this.nodes[t.a]===e,s=n?0:t.N-1,r=n?1:t.N-2,o=t.x[r]-t.x[s],a=t.z[r]-t.z[s],l=Math.hypot(o,a)||1;return[o/l,a/l]}concrete(t,e){let n=Math.sin(Math.floor(t/420)*12.9+Math.floor(e/420)*78.2)*43758.5;return n-Math.floor(n)<.4}junction(t,e){if(t.e.length<3)return;let n=t.e.slice().sort((h,u)=>h.k-u.k);if(n[2].k>n[0].k+1&&n[2].k>3||n[0].br||t.e.some(h=>h.br))return;let s=n[Math.min(2,n.length-1)].w*.52,r=l0[n[0].k]+.008,o=n[0].k===5?this.concrete(n[0].x[0],n[0].z[0])?7:2:3,a=o===7?[.92,.88,.82]:[1,1,1],l=e.v(t.x,r,t.z,0,1,0,a,.5,.5,o),c=[];for(let h=0;h<=12;h++){let u=h/12*6.2832;c.push(e.v(t.x+Math.sin(u)*s,r,t.z+Math.cos(u)*s,0,1,0,a,.5+Math.sin(u)*.3,.5+Math.cos(u)*.3,o))}for(let h=0;h<12;h++)e.i.push(l,c[h],c[h+1])}nature(t,e,n,s,r){let o=this.green.filter(h=>{let u=h.r[0];for(let d=0;d<u.length;d+=2)if(Math.abs(u[d]-e)<s*2.2&&Math.abs(u[d+1]-n)<s*2.2)return!0;return i.pip(h.r,e,n)}),a=this.map.rail.filter(h=>{let u=1e9,d=-1e9,f=1e9,p=-1e9;for(let m=0;m<h.length;m+=2)u=Math.min(u,h[m]),d=Math.max(d,h[m]),f=Math.min(f,h[m+1]),p=Math.max(p,h[m+1]);return u/5<e+s+6&&d/5>e-s-6&&f/5<n+s+6&&p/5>n-s-6}),l=(h,u)=>a.some(d=>{for(let f=0;f<d.length-2;f+=2){let p=d[f]/5,m=d[f+1]/5,g=d[f+2]/5-p,x=d[f+3]/5-m,_=g*g+x*x||1,w=Math.max(0,Math.min(1,((h-p)*g+(u-m)*x)/_));if(Math.hypot(h-p-g*w,u-m-x*w)<5)return!0}return!1}),c=(h,u)=>this.places.some(d=>d.kind&&Math.hypot((d.x+d.rx)/2-h,(d.z+d.rz)/2-u)<(d.kind==="big"?26:10))||this.places.some(d=>d.kind==="big"&&Math.hypot(d.x-h,d.z-u)<28);for(let h=0;h<this.q.trees;h++){let u=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,f=o.find(x=>i.pip(x.r,u,d)),p=r();if((f?f.k===1||f.k===2&&p>.5:p>.62)||!this.free(u,d,1.5,.9)||l(u,d)||c(u,d))continue;let m=r(),g=m<.45?"t0":m<.8?"t1":m<.9?"t2":"t3";this.place(t,g,u,d,r()*6.3,.75+r()*.6),t.solids.push(this.solid(u,d,.22))}for(let h=0;h<this.q.trees;h++){let u=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,f=.6+r()*.8;this.free(u,d,.7,.5)&&!l(u,d)&&!c(u,d)&&this.place(t,"bush",u,d,r()*6.3,f)}}landmarks(){let t=this.reg,e=t.places[0];this.places=[...t.places,...t.more.map(s=>[...s.slice(0,5),"","","","","",1]),...t.shops,...t.local.map(([s,r,o,,,a,l,c,h])=>[s,r,o,e[3],e[4],"",l,c,h,a]),...t.big.map(([s,r,o,a,l])=>[s,r,o,a,l,"","","","big","big"])].map(([s,r,o,a,l,c,h,u,d,f,p])=>{let[m,g]=this.at(a,l),x=this.dry(m,g,120,s==="gol"?9:4)||this.nearest(m,g,200)||this.nearest(m,g,500);return{id:s,hi:r,en:o,old:c,tag:f,bg:h,fg:u,kind:d,more:p,x:m,z:g,rx:x.x,rz:x.z,dx:x.dx,dz:x.dz,w:x.e.w,e:x.e,y:x.y}});let n=Object.fromEntries(this.places.map(s=>[s.id,s]));for(let s of t.big)n[s[0]].side=s[5],n[s[0]].along=s[6];this.hub=n[t.hub],this.stars=[],t.id==="raipur"&&this.raipur(n),this.boards(n),this.oldShops(),this.sites=new gh(this,n)}raipur(t){let e=new ee,n=this.reg.local,s=L("#efe9dc"),r=L("#b9ab95"),o=L("#c79a3a"),a=L("#a4452c"),l=L("#5f8a34"),c=(d,f,p)=>{e.cyl(d,0,f,p,.34,L("#e6d9bd"),24),e.cyl(d,.34,f,p-.35,.1,l,24);for(let m=0;m<12;m++){let g=m/12*6.283;e.ball(d+Math.sin(g)*(p-1),.6,f+Math.cos(g)*(p-1),.45,.4,.45,L(m%2?"#d8436a":"#f0b52e"),l,6,4)}this.solid(d,f,p)},h=d=>{let f=d.flatMap(g=>[...g.x].map((x,_)=>[x,g.z[_]])),p=f.map(g=>g[0]),m=f.map(g=>g[1]);return[(Math.min(...p)+Math.max(...p))/2,(Math.min(...m)+Math.max(...m))/2]};{let[d,f]=h(this.edges.filter(E=>E.n==="Goal chowk"));t.gol.x=d,t.gol.z=f;for(let[E,,,I,N]of n)t[E].x=t[E].rx=d+I,t[E].z=t[E].rz=f+N;let p=L("#8f6a3a"),m=L("#54391c"),g=L("#efe6d2"),x=L("#d9cfbb");e.cyl(d,0,f,10.8,.13,L("#8c8780"),40),e.cyl(d,.13,f,2.6,.06,L("#b5654a"),28),e.cyl(d,0,f,1.62,.94,g,32),e.cyl(d,.94,f,1.7,.1,a,32),e.cyl(d,1.04,f,1.5,.05,L("#6f9a3a"),32);let _=wn(77);for(let E=0;E<150;E++){let I=_()*6.283,N=.5+Math.sqrt(_())*.95,D=d+Math.sin(I)*N,z=f+Math.cos(I)*N,W=_()*6.28,X=.1+_()*.1,B=L(["#5f8a30","#7ba53f","#88b04a"][E%3]),F=Math.sin(W)*.04,O=Math.cos(W)*.04;if(!(N>1.45))for(let G of[1,-1])e.quad([D-F*G,1.08,z-O*G],[D+F*G,1.08,z+O*G],[D+F*G*.2,1.08+X,z],[D-F*G*.2,1.08+X,z],B,[0,1,0])}e.box(d,1.05,f,.92,.16,.92,x),e.box(d,1.21,f,.72,1.25,.72,g,0,.92,.92),e.box(d,2.46,f,.86,.12,.86,x);let w=this.edges.filter(E=>E.n==="Goal chowk")[0],y=Math.atan2(w.x[0]-d,w.z[0]-f),S=Math.cos(y),M=Math.sin(y),v=new ee,b=(E,I,N,D,z,W,X=p,B=p)=>v.ball(E,I,N,D,z,W,X,B,14,10);v.loft([[-.2,[[.2,2.6],[.33,2.78],[.27,2.98],[.08,3.06]]],[-.1,[[.3,2.58],[.45,2.78],[.36,3.03],[.1,3.14]]],[.06,[[.3,2.58],[.45,2.78],[.35,3.02],[.1,3.12]]],[.2,[[.2,2.6],[.32,2.76],[.22,2.94],[.06,3]]]],p),v.cyl(0,3,0,.115,.2,p,12,"y",.1),b(0,3.36,0,.165,.225,.19,p,m),b(0,3.24,.06,.125,.12,.12),b(0,3.5,-.03,.172,.11,.185,m,m),b(0,3.335,.185,.026,.05,.032);for(let E of[-1,1])b(E*.165,3.35,-.01,.022,.05,.035),v.box(E*.068,3.375,.172,.085,.058,.02,m),v.box(E*.068,3.383,.177,.062,.04,.02,L("#b98f56")),v.box(E*.13,3.4,.1,.012,.014,.17,m);v.box(0,3.4,.186,.05,.012,.012,m),b(0,3.268,.172,.062,.02,.025,m,m),v.box(0,3.222,.165,.06,.012,.02,m),v.box(0,2.72,.2,.02,.3,.02,m);for(let E of[-1,1])v.box(E*.07,3.02,.13,.1,.05,.06,m,E*.5);let A=e.p.length/3;for(let E=0;E<v.p.length;E+=3){let I=v.p[E],N=v.p[E+2],D=v.n[E],z=v.n[E+2];e.p.push(d+I*S+N*M,v.p[E+1],f-I*M+N*S),e.n.push(D*S+z*M,v.n[E+1],-D*M+z*S),e.c.push(v.c[E],v.c[E+1],v.c[E+2])}for(let E of v.i)e.i.push(E+A);this.solid(d,f,1.7),this.golBoard={x:d+M*.368,z:f+S*.368,a:y};for(let E=0;E<4;E++){let I=y+.785+E*1.571,N=d+Math.sin(I)*9.6,D=f+Math.cos(I)*9.6;e.cyl(N,0,D,.07,5.2,L("#3c4448"),7),e.ball(N,5.35,D,.24,.24,.24,L("#fff2c4"),L("#fff2c4"),8,6),this.solid(N,D,.15)}}{let[d,f]=h(this.edges.filter(p=>p.n==="Jaistambh Chowk"));t.jai.x=d,t.jai.z=f,this.solid(d,f,5.5)}let u=(d,f,p=60)=>{for(let m=6;m<p;m+=2)for(let g=0;g<20;g++){let x=g/20*6.283,_=d.x+Math.sin(x)*m,w=d.z+Math.cos(x)*m;if(this.free(_,w,f,f+1.5))return[_,w]}return[d.x,d.z]};{let[d,f]=u(t.ghadi,2.4);t.ghadi.tower=[d,f],this.solid(d,f,2.5)}{let d=t.tanki,f=d.x,p=d.z,m=L("#d9d2c2");for(let g=0;g<8;g++){let x=g/8*6.283;e.cyl(f+Math.sin(x)*5,0,p+Math.cos(x)*5,.35,15,m,6)}for(let g of[5,10])e.cyl(f,g,p,5.3,.4,r,16);e.cyl(f,15,p,5.4,1.6,m,20,"y",7.4),e.cyl(f,16.6,p,7.4,4.2,L("#e8e2d2"),20),e.cyl(f,18,p,7.44,.9,L("#2f7fb8"),20),e.cyl(f,20.8,p,7.6,1.6,m,20,"y",1),this.solid(f,p,5.6)}{let d=t.station,f=[d.dz,-d.dx],p=(d.x-d.rx)*f[0]+(d.z-d.rz)*f[1]>0?1:-1;this.stationAt=[d.x,d.z]}{let[d,f]=this.at(81.60375,21.24815),[p,m]=u({x:d,z:f},1,40),g=t.nit,x=Math.atan2(g.dx,g.dz),_=g.dz,w=-g.dx,y=(d-g.rx)*_+(f-g.rz)*w>=0?1:-1,S=g.w/2+6,M=g.rx+_*y*S,v=g.rz+w*y*S;for(let b of[-1,1]){let A=M+g.dx*6*b,E=v+g.dz*6*b;e.box(A,0,E,1.4,6.4,1.4,L("#b5563a"),x),this.solid(A,E,1)}e.box(M,6.4,v,1.6,1.7,14.6,L("#f1e6cc"),x),this.nitBoard={x:M,z:v,a:x+Math.PI/2,o:y}}this.addPlain(e,!0);{let d=t.marine,f=this.water.filter(E=>E.n==="Telibandha Talab")[0],p=null,m=f.r[0];for(let E=0;E<m.length;E+=2){let I=Math.hypot(m[E]-d.x,m[E+1]-d.z);(!p||I<p[0])&&(p=[I,m[E],m[E+1]])}let g=(f.x0+f.x1)/2,x=(f.z0+f.z1)/2,_=Math.hypot(g-p[1],x-p[2]),w=p[1]+(g-p[1])/_*7,y=p[2]+(x-p[2])/_*7,S=new ee;S.cyl(w,0,y,5,1.1,s,20),S.cyl(w,1.1,y,.75,81,L("#dfe3e5"),10,"y",.3),this.addPlain(S,!0),this.solid(w,y,5);let M=si(Bn(384,256,E=>{E.fillStyle="#ff9933",E.fillRect(0,0,384,86),E.fillStyle="#fff",E.fillRect(0,85,384,86),E.fillStyle="#138808",E.fillRect(0,171,384,85),E.strokeStyle="#000080",E.lineWidth=4,E.beginPath(),E.arc(192,128,36,0,7),E.stroke(),E.lineWidth=1.6;for(let I=0;I<24;I++){let N=I/24*6.283;E.beginPath(),E.moveTo(192,128),E.lineTo(192+Math.sin(N)*35,128+Math.cos(N)*35),E.stroke()}})),v=new _n(32,21.3,24,8).translate(16,0,0),b=new Ae({map:M,side:rn});b.onBeforeCompile=E=>{E.uniforms.time=Jt.time,E.vertexShader=`uniform float time;
`+E.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; float k = position.x / 32.; transformed.z += sin(position.x * .42 - time * 3.2) * 1.7 * k + sin(position.x * .19 + position.y * .2 - time * 2.) * 1.3 * k; transformed.y -= k * k * 1.6;")};let A=this.flag=new re(v,b);A.position.set(w,70.5,y),A.rotation.y=.5,A.frustumCulled=!1,this.scene.add(A),t.marine.flag=[w,y]}}oldShops(){let t=this.places.filter(f=>f.kind&&f.kind!=="big");if(!t.length)return;let e=new ee,n=new ee,s=wn(5),r=L("#6c7378"),o=[],a=[],l=[],c=Bn(1024,1024,f=>{f.textAlign="center",f.textBaseline="middle",t.forEach((p,m)=>{let g=m*110;f.fillStyle=p.bg,f.fillRect(0,g,1024,110),f.strokeStyle=p.fg,f.lineWidth=6,f.strokeRect(9,g+8,1006,94),f.fillStyle=p.fg;let x=68;do f.font=`700 ${x--}px ${sn}`;while(f.measureText(p.hi).width>650);f.fillText(p.hi,360,g+60),f.fillRect(716,g+22,4,66),x=44;do f.font=`700 ${x--}px ${sn}`;while(f.measureText(p.old||p.tag).width>250);f.fillText(p.old||p.tag,866,g+58)}),f.fillStyle="#efe6d2",f.fillRect(0,880,1024,144),f.fillStyle="#3a2a1c",f.font=`700 72px ${sn}`,f.fillText("\u092A\u0902. \u0926\u0940\u0928\u0926\u092F\u093E\u0932 \u0909\u092A\u093E\u0927\u094D\u092F\u093E\u092F",512,958)}),h=(f,p,m,g,x,_,w,y)=>{let S=Math.cos(_),M=Math.sin(_),v=o.length/3;for(let[b,A]of[[-1,0],[1,0],[1,1],[-1,1]])o.push(f+S*b*g/2,p+A*x,m-M*b*g/2),a.push((b+1)/2,1-(w+(1-A)*y)/1024);l.push(v,v+1,v+2,v,v+2,v+3)};t.forEach((f,p)=>{let m=this.dry(f.x,f.z,60,5)||f,g=f.x-m.x,x=f.z-m.z,_=Math.hypot(g,x)||1,w=g/_,y=x/_;f.rx=m.x,f.rz=m.z,m.e&&(f.e=m.e,f.dx=m.dx,f.dz=m.dz,f.w=m.e.w);let S=f.w/2+.6,M=null;for(;S<_+14&&(M=this.hit(m.x+w*S,m.z+y*S,.1),!M);S+=.25);let v=-w,b=-y,A=m.x+w*S,E=m.z+y*S;M?(v=M[0],b=M[1],A+=v*M[2],E+=b*M[2]):(A=f.x,E=f.z,e.box(f.x-v*2.5,0,f.z-b*2.5,7,4.6,5,L("#e9dcc0"),Math.atan2(v,b)),this.solid(f.x-v*2.5,f.z-b*2.5,2.6));let I=Math.atan2(v,b),N=Math.cos(I),D=-Math.sin(I),z=(q,tt)=>[A+N*q+v*tt,E+D*q+b*tt],W=f.kind==="bank"?1.2:0,[X,B]=z(0,.32+W/2);e.box(X,3,B,7.5,1.15,.3+W,L(f.bg),I,1,1,!0);let[F,O]=z(0,.48+W);if(h(F,3.05,O,7.4,.9*1.17,I,p*110,110),f.kind==="bank"){let q=L("#1c2a33"),tt=L("#c9cdd0");for(let at of[-2.4,0,2.4]){let[At,kt]=z(at,.06);e.box(At,.35,kt,2.2,2.45,.1,tt,I);let[Dt,$t]=z(at,.1);e.box(Dt,.45,$t,2,2.25,.1,q,I)}let[lt,dt]=z(0,.9);e.box(lt,0,dt,3,.18,1.6,L("#b9b2a4"),I)}else for(let q=0;q<9;q++){let tt=-3.6+q*.8,lt=q%2?L("#fff6e0"):L(f.kind==="gold"?"#8a1c2c":"#c8402f"),dt=z(tt,.1),at=z(tt+.8,.1),At=z(tt+.8,1.7),kt=z(tt,1.7);e.quad([dt[0],2.95,dt[1]],[kt[0],2.5,kt[1]],[At[0],2.5,At[1]],[at[0],2.95,at[1]],lt,[v*.3,.95,b*.3]),e.quad([at[0],2.95,at[1]],[At[0],2.5,At[1]],[kt[0],2.5,kt[1]],[dt[0],2.95,dt[1]],lt.map(Dt=>Dt*.5),[0,-1,0])}if(f.kind!=="bank"){let[q,tt]=z(-1.1,.75);e.box(q,0,tt,4,.95,.7,L("#8a5a34"),I),e.box(q,.95,tt,4.1,.06,.8,L("#d9d2c4"),I);let lt={sweet:["#f0a52a","#e9e2d0","#d9742a","#c9b04a"],food:["#e8b53a","#c9542a","#efe6d0","#8fae49"],book:["#c0392b","#2f6fae","#2e8b57","#e0a21c"],gold:["#ffcf4a","#ffdf7a","#e8b030","#fff0b0"]}[f.kind].map(L);for(let dt=0;dt<9;dt++){let[at,At]=z(-2.9+dt*.44,.75);if(f.kind==="book")for(let kt=0;kt<4;kt++)e.box(at,1.01+kt*.07,At,.3,.06,.4,lt[(dt+kt)%4],I+(s()-.5)*.3);else for(let kt=0;kt<3;kt++)for(let Dt=0;Dt<3-kt;Dt++)e.ball(at+(Dt-(2-kt)/2)*.13*N,1.08+kt*.11,At+(Dt-(2-kt)/2)*.13*D,.075,.065,.075,lt[dt%4],lt[dt%4],6,4)}}if(!f.old)return;let G=new Bs;for(let q=0;q<10;q++){let tt=q%2?.42:1,lt=q/10*6.283;G[q?"lineTo":"moveTo"](Math.sin(lt)*tt,Math.cos(lt)*tt)}this.starG||(this.starG=new yr(G,{depth:.24,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1}).translate(0,0,-.12),this.starM=new Ae({color:16758812,emissive:16751104,emissiveIntensity:.55}));let K=new re(this.starG,this.starM),[Q,ot]=z(0,2.2);K.position.set(Q,6.6,ot),K.scale.setScalar(.8),this.scene.add(K),this.stars.push(K)});{let f=this.golBoard;h(f.x,1.75,f.z,.66,.16,f.a,884,136)}let u=new Ee;u.setAttribute("position",new ue(o,3)),u.setAttribute("uv",new ue(a,2)),u.setIndex(l),u.computeVertexNormals();let d=si(c);d.anisotropy=8,this.scene.add(new re(u,new Ae({map:d,emissive:16777215,emissiveMap:d,emissiveIntensity:.28}))),this.addPlain(e,!0)}boards(t){let n=Pe.v?.5:1,s=this.places.filter(u=>!u.kind),r=Bn(1024*n,2048*n,u=>{u.scale(n,n),s.forEach((f,p)=>{let m=p%4*256,g=Math.floor(p/4)*96;u.fillStyle="#0b5a3c",u.fillRect(m,g,256,96),u.strokeStyle="#fff",u.lineWidth=4,u.strokeRect(m+6,g+6,244,84),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle";let x=38;do u.font=`700 ${x--}px ${sn}`;while(u.measureText(f.hi).width>226);u.fillText(f.hi,m+128,g+36),x=23;do u.font=`600 ${x--}px ${sn}`;while(u.measureText(f.en).width>226);u.fillText(f.en,m+128,g+70)}),[["\u0939\u0949\u0930\u094D\u0928 \u0927\u0940\u0930\u0947 \u092C\u091C\u093E\u0935\u0935","\u0917\u093E\u092F \u0938\u0941\u0924\u0924 \u0939\u0947","#f7c62f","#3a1a10"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E \u0916\u093E\u0935\u0935","\u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E\u0935","#e4572e","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"],["Excel \u0932\u0947 \u0932\u0947\u092C\u0932 \u091B\u093E\u092A\u0935","belvoid.com/labels","#fff3dc","#8a2a16"],["\u092A\u0939\u093F\u0932\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F, \u20B9199","belvoid.com/website-kit","#234f3c","#ffe9a8"],["\u091B\u0924\u094D\u0924\u0940\u0938\u0917\u0922\u093C\u093F\u092F\u093E","\u0938\u092C\u0932\u0947 \u092C\u0922\u093C\u093F\u092F\u093E","#2d4b8e","#ffffff"]].forEach((f,p)=>{let m=p%3*341,g=1600+Math.floor(p/3)*190;u.fillStyle=f[2],u.fillRect(m,g,341,188),u.strokeStyle=f[3],u.lineWidth=5,u.strokeRect(m+10,g+10,321,168),u.fillStyle=f[3];let x=60;do u.font=`700 ${x--}px ${sn}`;while(u.measureText(f[0]).width>290);u.fillText(f[0],m+170,g+72),x=34;do u.font=`600 ${x--}px ${sn}`;while(u.measureText(f[1]).width>290);u.fillText(f[1],m+170,g+130)}),u.fillStyle="#f5c51c",u.fillRect(0,1984,700,40),u.fillStyle="#111",u.font=`700 30px ${sn}`,u.fillText(this.reg.rail,350,2005),u.fillStyle="#f1e6cc",u.fillRect(700,1984,324,40),u.fillStyle="#7a2a18",u.font=`700 28px ${sn}`,u.fillText("NIT \u0930\u093E\u092F\u092A\u0941\u0930",862,2005)}),o={p:[],uv:[],ix:[]},a=new ee,l=L("#6c7378"),c=this.board=(u,d,f,p,m,g,x,{p:_,uv:w,ix:y}=o)=>{let S=Math.cos(g),M=Math.sin(g);for(let v of[1,-1]){let b=_.length/3;for(let[A,E]of[[-1,0],[1,0],[1,1],[-1,1]])_.push(u+(S*A*p/2+M*.08)*v,d+E*m,f+(-M*A*p/2+S*.08)*v),w.push((x[0]+(A+1)/2*x[2])/1024,1-(x[1]+(1-E)*x[3])/2048);y.push(b,b+1,b+2,b,b+2,b+3)}};s.forEach((u,d)=>{for(let f of[1,-1]){let p=u.w/2+1.6,m=u.rx+u.dz*p*f+u.dx*9,g=u.rz-u.dx*p*f+u.dz*9;if(this.hit(m,g,.5)||this.inWater(m,g))continue;let x=Math.atan2(u.dx,u.dz);for(let _ of[-1.2,1.2])a.cyl(m+Math.cos(x)*_,0,g-Math.sin(x)*_,.06,3.6,l,5);c(m,2.3,g,3.4,1.28,x,[d%4*256,Math.floor(d/4)*96,256,96]);break}});{let u=t[this.reg.stn],d=Math.atan2(u.dx,u.dz),[f,p]=[u.rx+u.dz*(u.w/2+5)*-1+u.dx*22,u.rz-u.dx*(u.w/2+5)*-1+u.dz*22];for(let m of[-3.2,3.2])a.box(f+Math.cos(d)*m,0,p-Math.sin(d)*m,.3,3.2,.3,l,d);c(f,1.6,p,8,1.5,d,[0,1984,700,40])}if(this.nitBoard){let u=this.nitBoard;c(u.x+Math.sin(u.a)*.85,6.55,u.z+Math.cos(u.a)*.85,9,1.35,u.a,[700,1984,324,40]),c(u.x-Math.sin(u.a)*.85,6.55,u.z-Math.cos(u.a)*.85,9,1.35,u.a,[700,1984,324,40])}let h=si(r);h.anisotropy=8,this.boardMat=new Ae({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.12}),this.split(this.flatGeo(o),this.boardMat),this.addPlain(a,!0)}flatGeo({p:t,uv:e,ix:n}){let s=new Ee;return s.setAttribute("position",new ue(t,3)),s.setAttribute("uv",new ue(e,2)),s.setIndex(n),s.computeVertexNormals(),s}hoarding(t,e,n,s){let r=Math.floor(t.N/2)-1,o=(t.x[r]+t.x[r+1])/2,a=(t.z[r]+t.z[r+1])/2,l=Math.hypot(t.x[r+1]-t.x[r],t.z[r+1]-t.z[r])||1,c=(t.x[r+1]-t.x[r])/l,h=(t.z[r+1]-t.z[r])/l,u=t.w/2+6.5,d=o+h*u,f=a-c*u,p=L("#6c7378");if(!this.free(d,f,3,2)||this.byGate(d,f)||this.hit(d,f,9))return;let m=Math.atan2(-c,-h)+.25,g=t.id;for(let x of[-2.6,2.6])MM(e,d+Math.cos(m)*x,f-Math.sin(m)*x,p),n.solids.push(this.solid(d+Math.cos(m)*x,f-Math.sin(m)*x,.2));e.box(d,4.9,f,8.2,4.7,.1,p,m,1,1,!0),this.board(d,5,f,8,4.4,m,[g%3*341,1600+Math.floor(g%6/3)*190,341,188],s)}};var bM=[["gol","\u0917\u094B\u0932 \u091A\u094C\u0915, DD \u0928\u0917\u0930","Gole Chowk, DD Nagar",81.60116,21.23673],["tanki","\u092A\u093E\u0928\u0940 \u091F\u0902\u0915\u0940, \u0938\u0947\u0915\u094D\u091F\u0930 1","Water Tank, Sector 1",81.5978,21.2337],["raipura","\u0930\u093E\u092F\u092A\u0941\u0930\u093E \u091A\u094C\u0915","Raipura Chowk",81.6021,21.2317],["nit","NIT \u0930\u093E\u092F\u092A\u0941\u0930","NIT Main Gate",81.60375,21.24805],["science","\u0938\u093E\u0907\u0902\u0938 \u0915\u0949\u0932\u0947\u091C","Science College",81.6016,21.2469],["nalanda","\u0928\u093E\u0932\u0902\u0926\u093E \u092A\u0930\u093F\u0938\u0930","Nalanda Parisar",81.6055,21.2466],["anupam","\u0905\u0928\u0941\u092A\u092E \u0917\u093E\u0930\u094D\u0921\u0928","Anupam Garden",81.6092,21.2442],["ashram","\u0906\u0936\u094D\u0930\u092E \u091A\u094C\u0915","Ashram Chowk",81.6215,21.2407],["tatya","\u0924\u093E\u0924\u094D\u092F\u093E\u092A\u093E\u0930\u093E \u091A\u094C\u0915","Tatyapara Chowk",81.6305,21.2407],["sharda","\u0936\u093E\u0930\u0926\u093E \u091A\u094C\u0915","Sharda Chowk",81.63435,21.24314],["jai","\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","Jaistambh Chowk",81.63562,21.24353],["ghadi","\u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Ghadi Chowk",81.6432,21.245],["gudi","\u0917\u094B\u0932 \u092C\u093E\u091C\u093C\u093E\u0930","Gol Bazar",81.6365,21.24],["budha","\u092C\u0942\u0922\u093C\u093E \u0924\u093E\u0932\u093E\u092C","Budha Talab",81.633,21.2351],["mahamaya","\u092E\u0939\u093E\u092E\u093E\u092F\u093E \u092E\u0902\u0926\u093F\u0930","Mahamaya Mandir",81.6286,21.2319],["station","\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928","Railway Station",81.6305,21.256],["fafadih","\u092B\u093E\u092B\u093E\u0921\u0940\u0939 \u091A\u094C\u0915","Fafadih Chowk",81.6361,21.2565],["mekahara","\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Ambedkar Hospital",81.6412,21.2487],["oxy","\u0911\u0915\u094D\u0938\u0940\u091C\u093C\u094B\u0928","Oxyzone Park",81.6452,21.2465],["raja","\u0930\u093E\u091C\u093E \u0924\u093E\u0932\u093E\u092C","Raja Talab",81.6528,21.247],["gandhi","\u0917\u093E\u0902\u0927\u0940 \u0909\u0926\u094D\u092F\u093E\u0928","Gandhi Udyan",81.653,21.2428],["katora","\u0915\u091F\u094B\u0930\u093E \u0924\u093E\u0932\u093E\u092C","Katora Talab",81.6547,21.2368],["marine","\u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E","Marine Drive, Telibandha",81.6592,21.2412],["kali","\u0915\u093E\u0932\u0940\u092C\u093E\u0921\u093C\u0940","Kalibadi",81.6385,21.2341]],SM=[["netaji","\u0928\u0947\u0924\u093E\u091C\u0940 \u0939\u094B\u091F\u0932","Netaji Hotel, Katora Talab",81.65115,21.23465,"1956 \u0932\u0947","#b3201c","#fff3d6","sweet"],["central","\u0938\u0947\u0902\u091F\u094D\u0930\u0932 \u092C\u0941\u0915 \u0939\u093E\u0909\u0938","Central Book House, Sadar Bazar",81.63268,21.23829,"1965 \u0932\u0947","#1f4f7f","#ffffff","book"],["girnar","\u0917\u093F\u0930\u0928\u093E\u0930 \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Girnar Restaurant, Jaistambh Chowk",81.63533,21.24373,"1971 \u0932\u0947","#17603a","#ffe9a8","food"],["mamta","\u092E\u0902\u091C\u0942 \u092E\u092E\u0924\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Manju Mamta Restaurant, MG Road",81.6338,21.24417,"1977 \u0932\u0947","#f6efe0","#a3195b","food"],["madhu","\u092E\u0927\u0941 \u0938\u094D\u0935\u0940\u091F\u094D\u0938","Madhu Sweets, opposite Raj Talkies",81.63643,21.24419,"40 \u0938\u093E\u0932 \u0932\u0947","#e8621d","#fff6d8","sweet"],["atj","\u0905\u0928\u094B\u092A\u091A\u0902\u0926 \u0924\u093F\u0932\u094B\u0915\u091A\u0902\u0926 \u091C\u094D\u0935\u0947\u0932\u0930\u094D\u0938","Anopchand Tilokchand Jewellers, Sadar Bazar",81.63349,21.23818,"60 \u0938\u093E\u0932 \u0932\u0947 \u091C\u093E\u0926\u093E","#3a1a10","#ffd27a","gold"]],wM=[["bikaner","\u092C\u0940\u0915\u093E\u0928\u0947\u0930","Bikaner, Gole Chowk",25,11,"\u092E\u093F\u0920\u093E\u0908, \u0928\u092E\u0915\u0940\u0928","#c22a1e","#fff3cf","sweet"],["ibank","\u0907\u0902\u0921\u093F\u092F\u0928 \u092C\u0948\u0902\u0915","Indian Bank, Gole Chowk",25,-1.5,"DD \u0928\u0917\u0930 \u0936\u093E\u0916\u093E","#f4f1e6","#1d3f7a","bank"]],EM=[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","City Center Mall, Pandri",81.64642,21.25488],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","Lalganga Shopping Mall, GE Road",81.63938,21.24493],["dmart","\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D Mart, DD Nagar side of Ring Road",81.59231,21.23561],["vishal1","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","Vishal Mega Mart, Guru Ghasidas Plaza",81.62506,21.24038,-1,0],["vishal2","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F, \u092A\u0902\u0921\u0930\u0940","Vishal Mega Mart, Pandri",81.65325,21.25676,1,0],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","Magneto The Mall",81.68421,21.24067],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","City Mall 36",81.68575,21.23645],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","Ambuja City Centre",81.68768,21.2753],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","Zora The Mall",81.71441,21.23849],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","Colors Mall",81.65655,21.21717],["gate","\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917 \u0930\u0926\u094D\u0926\u093E","Ring Road, way to Bhilai and Durg",81.5505,21.2542]],TM=[["radiant","\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","The Radiant Way School",81.59148,21.25177],["statue","\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u092E\u0942\u0930\u094D\u0924\u093F","Vivekananda statue, Budha Talab",81.6335,21.2327],["samta","\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","Samta Colony",81.62453,21.24614],["shankar","\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","Shankar Nagar",81.6632,21.2523],["brahman","\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","Brahmanpara",81.62727,21.23878],["telibandha","\u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E \u091A\u094C\u0915","Telibandha Chowk",81.6721,21.2381],["ram","\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","Shree Ram Mandir",81.67988,21.23727],["aiims","\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS Raipur",81.5795,21.2564],["tatibandh","\u091F\u093E\u091F\u0940\u092C\u0902\u0927 \u091A\u094C\u0915","Tatibandh Chowk",81.5706,21.2594],["devendra","\u0926\u0947\u0935\u0947\u0902\u0926\u094D\u0930 \u0928\u0917\u0930","Devendra Nagar",81.64993,21.25795],["mowa","\u092E\u094B\u0935\u093E","Mowa",81.6743,21.2691],["gudhiyari","\u092D\u093E\u0930\u0924 \u092E\u093E\u0924\u093E \u091A\u094C\u0915, \u0917\u0941\u0922\u093C\u093F\u092F\u093E\u0930\u0940","Bharat Mata Chowk, Gudhiyari",81.62019,21.26078],["pachpedi","\u092A\u091A\u092A\u0947\u0921\u093C\u0940 \u0928\u093E\u0915\u093E","Pachpedi Naka",81.6498,21.2212],["bhatagaon","\u092D\u093E\u091F\u093E\u0917\u093E\u0902\u0935 \u091A\u094C\u0915","Bhatagaon",81.6207,21.2189],["mahadev","\u092E\u0939\u093E\u0926\u0947\u0935 \u0918\u093E\u091F","Mahadev Ghat",81.59182,21.21915],["energy","\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","Energy Park",81.69679,21.21403],["airport","\u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","Swami Vivekananda Airport",81.74026,21.18591],["khamtarai","\u0916\u092E\u0924\u0930\u093E\u0908","Khamtarai",81.6365,21.2835]],AM=[["civic","\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930","Civic Centre, Bhilai",81.34248,21.18689],["globe","\u0917\u094D\u0932\u094B\u092C \u091A\u094C\u0915","Globe Chowk",81.33879,21.18744],["jayanti","\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","Jayanti Stadium",81.34435,21.17925],["maitri","\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","Maitri Bagh Zoo",81.35313,21.17408],["bsp","\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","Bhilai Steel Plant, main gate",81.38462,21.19555],["equip","\u0907\u0915\u094D\u0935\u093F\u092A\u092E\u0947\u0902\u091F \u091A\u094C\u0915","Equipment Chowk",81.37796,21.2018],["power","\u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938","Power House",81.37586,21.2082],["khursipar","\u0916\u0941\u0930\u094D\u0938\u0940\u092A\u093E\u0930","Khursipar",81.40097,21.20771],["supela","\u0938\u0941\u092A\u0947\u0932\u093E \u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Supela Ghadi Chowk",81.34962,21.20641],["akash","\u0906\u0915\u093E\u0936 \u0917\u0902\u0917\u093E","Akash Ganga, Supela",81.35062,21.20536],["nehru","\u0928\u0947\u0939\u0930\u0942 \u0928\u0917\u0930","Nehru Nagar",81.32673,21.20658],["bhstn","\u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u0938\u094D\u091F\u0947\u0936\u0928","Bhilai Nagar Station",81.33485,21.20107],["sector9","\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Sector 9 Hospital",81.3163,21.18837],["risali","\u0930\u093F\u0938\u093E\u0932\u0940","Risali",81.33566,21.15858],["hudco","\u0939\u0941\u0921\u0915\u094B","Hudco",81.30801,21.1865],["bit","BIT \u0926\u0941\u0930\u094D\u0917","BIT Durg",81.2988,21.1924],["durg","\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928","Durg Junction",81.29187,21.19998],["busdurg","\u0926\u0941\u0930\u094D\u0917 \u092C\u0938 \u0938\u094D\u091F\u0948\u0902\u0921","Durg Bus Stand",81.28263,21.18674],["gandhid","\u0917\u093E\u0902\u0927\u0940 \u091A\u094C\u0915, \u0926\u0941\u0930\u094D\u0917","Gandhi Chowk, Durg",81.27551,21.18789],["rungta","\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","Rungta University",81.3463,21.23419],["csvtu","CSVTU \u092D\u093F\u0932\u093E\u0908","CSVTU, Newai",81.36945,21.1361],["iit","IIT \u092D\u093F\u0932\u093E\u0908","IIT Bhilai",81.318,21.2446]],RM=[["surya","\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","Surya Treasure Island Mall",81.32287,21.21864],["gate","\u0930\u0907\u092A\u0941\u0930 \u0930\u0926\u094D\u0926\u093E","Way to Raipur",81.4175,21.2061]],Ua={raipur:{id:"raipur",dir:"",size:[68e3,1761e3,1133e3],hi:"\u0930\u0907\u092A\u0941\u0930",en:"Raipur",to:"bhilai",hub:"gol",stn:"station",rail:"\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928  RAIPUR JN",hosp:"mekahara",hospHi:"\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Ambedkar Hospital",taxi:"station",race:["jai","ghadi","gandhi","marine"],raceHi:"\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",bus:["station","fafadih","sharda","jai","ghadi","oxy","gandhi","marine"],busHi:"\u091F\u0947\u0938\u0928 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",busEn:"station to Marine Drive",gate:["\u092D\u093F\u0932\u093E\u0908 - \u0926\u0941\u0930\u094D\u0917","BHILAI - DURG"],places:bM,more:TM,shops:SM,local:wM,big:EM},bhilai:{id:"bhilai",dir:"bhilai/",size:[111e3,1516e3,989e3],hi:"\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917",en:"Bhilai-Durg",to:"raipur",hub:"civic",stn:"durg",rail:"\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928  DURG JN",hosp:"sector9",hospHi:"\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Sector 9 Hospital",taxi:"civic",race:["jayanti","civic","globe","bhstn"],raceHi:"\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E \u0932\u0947 \u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u091F\u0947\u0938\u0928",bus:["durg","bit","hudco","sector9","globe","civic","supela","power"],busHi:"\u0926\u0941\u0930\u094D\u0917 \u091F\u0947\u0938\u0928 \u0932\u0947 \u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938",busEn:"Durg station to Power House",gate:["\u0930\u0907\u092A\u0941\u0930","RAIPUR"],places:AM,more:[],shops:[],local:[],big:RM}};var Ge=(i,t,e)=>Math.max(t,Math.min(e,i)),Yn=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var vh=class{constructor(t,e,n){this.w=t,this.scene=e,this.x=this.z=this.y=this.h=this.vx=this.vz=this.vy=0,this.steer=0,this.onFoot=!1,this.roll=this.pitch=0,this.root=new Mn,this.body=new Mn,this.root.add(this.body),e.add(this.root),this.mat=t.q.shine?new br({vertexColors:!0,roughness:.34,metalness:.15,envMapIntensity:1}):new Ae({vertexColors:!0}),this.brake={value:0},Ms(this.mat,{glow:!0,brake:this.brake}),this.shadow=t.q.shadow>0,this.walkMat=dh(),this.man=new re(lh("shirt"),this.walkMat.m),this.man.customDepthMaterial=this.walkMat.depth,this.man.visible=!1,this.man.castShadow=!0,e.add(this.man),this.phase=0,this.hero="m",this.setHero("m"),this.setVehicle("car","#c5342b")}setHero(t){this.hero=t;let e=lh(t==="f"?"kurti":"shirt"),n=e.attributes.color,s=L(Hf[t]);for(let r=0;r<n.count;r++)n.getX(r)>.98&&n.getY(r)>.98&&n.getZ(r)>.98&&n.setXYZ(r,...s);this.man.geometry.dispose(),this.man.geometry=e,this.rider&&this.setVehicle(this.type,this.col)}setVehicle(t,e){this.type=t,this.col=e;let n=this.S=Le[t];this.shell?.dispose(),this.body.clear(),this.root.children.filter(l=>l!==this.body).forEach(l=>this.root.remove(l)),this.wheels=[];let s=Pa(t,!1).clone(),r=s.attributes.color,o=L(e);for(let l=0;l<r.count;l++)r.getX(l)>.98&&r.getY(l)>.98&&r.getZ(l)>.98&&r.setXYZ(l,...o);this.shell=s;let a=new re(s,this.mat);if(a.castShadow=!0,this.body.add(a),t!=="bus"&&t!=="truck"&&t!=="cycle"){let l={car:.58,suv:.59,police:.59,ambulance:.5,auto:.62,bike:.72,jeep:.44}[t];for(let c of t==="bike"||t==="auto"?[-1]:[1,-1]){let h=new re(new _n(t==="bike"?.26:.5,.13),CM());h.position.set(0,l,c*(n.hl+(t==="jeep"?.08:t==="auto"?.04:t==="bike"?.06:.035))),h.rotation.y=c<0?Math.PI:0,this.body.add(h)}}if(this.rider=kf[t]?new fh(t,this.w.plain,this.shadow,this.hero):null,this.rider&&(this.body.add(this.rider.g),this.rider.update(1,{vf:0})),this.guest=null,t==="auto"&&(this.guest=new re(o0(),this.w.plain),this.guest.visible=!1,this.body.add(this.guest)),t!=="truck"){let l=Jm(n.r,t==="cycle"?.045:t==="bike"?.11:t==="bus"?.26:t==="auto"?.14:.2),c=t==="cycle"?[[0,.56],[0,-.52]]:t==="bike"?[[0,.68],[0,-.62]]:t==="auto"?[[0,1.02],[.56,-.95],[-.56,-.95]]:t==="bus"?[[1.06,3.1],[-1.06,3.1],[1.06,-2.9],[-1.06,-2.9]]:[[n.track,n.wb/2],[-n.track,n.wb/2],[n.track,-n.wb/2],[-n.track,-n.wb/2]];for(let[h,u]of c){let d=new Mn,f=new re(l,this.w.plain);d.position.set(h,n.r,u),d.add(f),d.front=u>0,this.root.add(d),this.wheels.push(d),f.castShadow=!0}}}get speed(){return Math.hypot(this.vx,this.vz)}put(t,e,n,s=0){Object.assign(this,{x:t,z:e,h:n,y:s,vx:0,vz:0,vy:0,steer:0,yr:0,vf0:0,pv:0,rv:0,hv:0,roll:0,pitch:0,heave:0,lean:0}),this.w.height(t,e,s)}step(t,e,n){this.onFoot?this.walk(t,e):this.drive(t,e,n)}drive(t,e,n){let s=this.S,r=Math.sin(this.h),o=Math.cos(this.h),a=this.vx*r+this.vz*o,l=this.vx*o-this.vz*r,c=this.y>this.gy+.25,h=Math.min(.62,9.5*s.wb/(a*a+4)+.035),u=e.steer*h;this.steer+=Ge(u-this.steer,-3.4*t,3.4*t)*(Math.abs(u)<Math.abs(this.steer)?1.7:1),this.road=this.w.nearest(this.x,this.z,16,9,this.y);let d=!this.road||this.road.d>this.road.e.w/2+1.4,f=s.top*(d?.5:1);if(c)this.slip=0;else{e.gas>0&&(a+=(a<0?16:s.acc*(1-Math.max(0,a)/f))*e.gas*t),e.brake>0&&(a+=(a>.4?-19:a>-8?-s.acc*.7:0)*e.brake*t),e.gas<=0&&e.brake<=0&&(a-=Math.sign(a)*Math.min(Math.abs(a),(1.6+Math.abs(a)*.1)*t)),a>f&&(a-=(a-f)*2*t),e.hand&&(a-=Math.sign(a)*Math.min(Math.abs(a),5.5*t));let A=e.hand&&Math.abs(a)>5,E=A?1.5:Math.abs(l)>3.4?s.grip*.42:s.grip;l*=Math.exp(-E*t);let I=a*Math.tan(this.steer)/s.wb;A&&(I=I*1.45+e.steer*.55*Math.sign(a)),I=Ge(I,-2.5,2.5),this.yr=(this.yr||0)+(I-(this.yr||0))*Math.min(1,t*11),this.h=Yn(this.h+this.yr*t),this.slip=Math.abs(l)>2.6||A&&Math.abs(this.steer)>.05?Math.min(1,Math.abs(l)/6+.25):0}let p=Math.sin(this.h),m=Math.cos(this.h),g=r*a+o*l,x=o*a-r*l;a=g*p+x*m,l=g*m-x*p;let _=(this.yr||0)*a;this.vx=p*a+m*l,this.vz=m*a-p*l;let w=this.x,y=this.z;this.x+=this.vx*t,this.z+=this.vz*t,this.vf=a,this.collide(s,n,w,y),this.ground(t,w,y);let S=Math.min(1,t*8),M=this.type==="bike"||this.type==="cycle";this.spin=(this.spin||0)+a*t/s.r,this.springs(t,a,M?0:_,d),this.lean=(this.lean||0)+(M?Ge(-_*.055,-.62,.62)-(this.lean||0):-(this.lean||0))*S,this.brake.value+=((e.brake>0&&a>.5?1:0)-this.brake.value)*Math.min(1,t*14),this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.h,0);let v=(this.w.height(this.x+p*1.4,this.z+m*1.4,this.y+.2)-this.w.height(this.x-p*1.4,this.z-m*1.4,this.y+.2))/2.8;this.tilt=(this.tilt||0)+(Ge(-Math.atan(v),-.12,.12)-(this.tilt||0))*S,this.root.rotateX(this.tilt);let b=M?this.lean:0;this.body.rotation.set(this.pitch,0,M?b:this.roll),this.body.position.y=this.heave;for(let A of this.wheels)A.x0??=A.position.x,A.rotation.set(0,A.front?this.steer*1.1:0,b),M&&(A.position.x=-Math.sin(b)*s.r,A.position.y=Math.cos(b)*s.r),A.children[0].rotation.x=this.spin;this.rider?.update(t,this),this.off=d}springs(t,e,n,s){let r={bus:1.5,truck:1.4,auto:1.9,jeep:1.7,suv:1.25,police:1,ambulance:1.35,bike:.9,cycle:.3}[this.type]||1,o=Ge((e-(this.vf0??e))/t,-24,14);this.vf0=e,this.ax=(this.ax||0)+(o-(this.ax||0))*Math.min(1,t*12);let a=95/r,l=6.2/Math.sqrt(r),c=Math.min(1,Math.abs(e)/14),h=this.spin*.33,u=(Math.sin(h*1.9)+Math.sin(h*4.7+1))*c*(s?1.5:.22),d=Math.sin(h*2.6+2)*c*(s?1.3:.16),f=this.type==="cycle"?0:Math.sin(this.hum=(this.hum||0)+t*75)*(1-c)*.04;this.pv=(this.pv||0)+((-this.ax*.0036*r-this.pitch)*a+u*.8-(this.pv||0)*l)*t,this.rv=(this.rv||0)+((n*.0085*r-this.roll)*a+d*1.1+f-(this.rv||0)*l)*t,this.heave||=0,this.hv=(this.hv||0)+(-this.heave*a+u*2+f-(this.hv||0)*l)*t,this.pitch=Ge(this.pitch+this.pv*t,-.11,.11),this.roll=Ge(this.roll+this.rv*t,-.17,.17),this.heave=Ge(this.heave+this.hv*t,-.09,.12)}collide(t,e,n,s){let r=Math.max(1,Math.round(t.hl/t.hw)),o=Math.sin(this.h),a=Math.cos(this.h);for(let h=0;h<2;h++)for(let u=0;u<=r;u++){let d=(u/r*2-1)*(t.hl-t.hw*.9),f=this.w.hit(this.x+o*d,this.z+a*d,t.hw,this.y);if(!f)continue;this.x+=f[0]*f[2],this.z+=f[1]*f[2];let p=this.vx*f[0]+this.vz*f[1];if(p<0){this.vx-=f[0]*p*1.25,this.vz-=f[1]*p*1.25;let m=Math.min(1,-p*.05);if(this.vx*=1-m,this.vz*=1-m,this.yr=(this.yr||0)+Ge((f[0]*a-f[1]*o)*Math.sign(d)*-p*.05,-1,1),-p>2.2){let g=Math.min(1.6,-p*.13);this.pv=(this.pv||0)+(f[0]*o+f[1]*a)*-g,this.rv=(this.rv||0)+(f[0]*a-f[1]*o)*g,this.hv=(this.hv||0)+g*.5,e.crash?.(-p,f[3])}}}this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=n,this.z=s,this.speed>3&&e.crash?.(4,"water"),this.vx*=-.35,this.vz*=-.35);let l=this.w.hx-8,c=this.w.hz-8;(Math.abs(this.x)>l||Math.abs(this.z)>c)&&(this.x=Ge(this.x,-l,l),this.z=Ge(this.z,-c,c),this.vx*=.8,this.vz*=.8,e.edge?.())}ground(t,e,n){let s=this.w.height(this.x,this.z,this.y);if(this.y>1.2&&s<this.y-1.2&&!this.vy){let r=this.w.nearest(e,n,14,9,this.y);if(r&&r.y>.6){let o=Math.max(0,r.e.w/2-1),a=r.d||1;this.x=r.x+(e-r.x)/a*Math.min(a,o),this.z=r.z+(n-r.z)/a*Math.min(a,o);let l=this.vx*r.dx+this.vz*r.dz;this.vx=r.dx*l*.97,this.vz=r.dz*l*.97,s=this.w.height(this.x,this.z,this.y)}}this.gy=s,this.y>s+.3?(this.vy=(this.vy||0)-22*t,this.y=Math.max(s,this.y+this.vy*t),this.y===s&&(this.hv=Math.max(-1.4,this.vy*.16),this.vy=0)):(this.vy=0,this.y+=(s-this.y)*Math.min(1,t*16))}walk(t,e){this.h=Yn(this.h+e.steer*2.6*t);let n=e.gas>0?e.hand?7.2:4.6:e.brake>0?-2:0;this.wv=(this.wv||0)+(n-(this.wv||0))*Math.min(1,t*9);let s=this.x,r=this.z;this.vx=Math.sin(this.h)*this.wv,this.vz=Math.cos(this.h)*this.wv,this.x+=this.vx*t,this.z+=this.vz*t;let o=this.w.hit(this.x,this.z,.35,this.y);o&&(this.x+=o[0]*o[2],this.z+=o[1]*o[2]),this.road=this.w.nearest(this.x,this.z,16,9,this.y),this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=s,this.z=r),this.ground(t,s,r),this.slip=0,this.vf=this.wv;let a=Math.abs(this.wv);this.phase+=this.wv*t*(3.5-Math.min(1.5,a*.3)),this.idle=a>.3?0:(this.idle||0)+t,this.walkMat.u.act.value.set(this.phase,a<.15?0:Math.min(1.5,.55+a*.16),this.idle>1.5?1:0),this.man.position.set(this.x,this.y+.12,this.z),this.man.rotation.y=this.h}exit(){this.onFoot=!0;let t=this.S.hw+.7,e=this.x-Math.cos(this.h)*t,n=this.z+Math.sin(this.h)*t;this.w.hit(e,n,.4)&&(e=this.x+Math.cos(this.h)*t,n=this.z-Math.sin(this.h)*t),this.left={t:this.type,c:this.col,x:this.x,z:this.z,h:this.h,y:this.y},this.x=e,this.z=n,this.vx=this.vz=this.wv=0,this.man.visible=!0}enter(t,e,n,s,r,o){this.onFoot=!1,this.man.visible=!1,this.root.visible=!0,this.setVehicle(t,e),this.put(n,s,r,o)}},qf;function CM(){return qf||(qf=new Ae({map:si(Bn(256,64,i=>{i.fillStyle="#fff",i.fillRect(0,0,256,64),i.strokeStyle=i.fillStyle="#111",i.lineWidth=5,i.strokeRect(4,4,248,56),i.font="700 40px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("CG04 R 0001",128,35)}))})),qf}var c0=["car","bike","auto","bike","car","suv","auto","bike","bus","truck","car","auto","jeep","cycle","bike","cycle"],_h=class{constructor(t,e,n){this.w=t,this.q=n,this.a=[],this.M={},this.cops=[];for(let c of Object.keys(Le)){let h=new tn(Pa(c,!0),t.shiny,c==="police"?4:n.traffic);h.setColorAt(0,new Ut(1,1,1)),h.frustumCulled=!1,h.count=0,h.castShadow=n.shadow>0,e.add(h),this.M[c]=h}let s=dh(!0),r=dh(!0,!0);this.P=["shirt","kurta","sari","dog"].map(c=>{let h=c==="dog"?r:s,u=c==="dog"?r0():lh(c),d=new tn(u,h.m,n.peds+14);return d.act=new gr(new Float32Array((n.peds+14)*3),3),u.setAttribute("act",d.act),d.customDepthMaterial=h.depth,d.setColorAt(0,new Ut(1,1,1)),d.frustumCulled=!1,d.count=0,d.castShadow=n.shadow>0,e.add(d),d}),this.peds=[];let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,6,32,32,32);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.6,"rgba(0,0,0,.4)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),this.sh=new tn(new _n(1,1).rotateX(-Math.PI/2),new fn({map:new pi(o),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n.traffic+10),this.sh.frustumCulled=!1,this.sh.renderOrder=1,e.add(this.sh),this.li=new tn(new _n(1,1).rotateX(-Math.PI/2),new fn({map:IM(),transparent:!0,blending:Di,depthWrite:!1,fog:!1,opacity:.55}),n.traffic+6),this.li.frustumCulled=!1,this.li.renderOrder=2,e.add(this.li),this.o=new Oe,this.o.rotation.order="YXZ",this.c=new Ut,this.copT=0}path(t,e,n,s){n=Ge(n,0,t.len);let r=e>0?n:t.len-n,o=0;for(;o<t.N-2&&t.s[o+1]<r;)o++;let a=t.s[o+1]-t.s[o]||1,l=Ge((r-t.s[o])/a,0,1),c=(t.x[o+1]-t.x[o])/a*e,h=(t.z[o+1]-t.z[o])/a*e;return[t.x[o]+(t.x[o+1]-t.x[o])*l+h*s,t.z[o]+(t.z[o+1]-t.z[o])*l-c*s,c,h,t.y[o]+(t.y[o+1]-t.y[o])*l]}lane(t,e){let n=Le[e].hw;return e==="cycle"?t.w/2-.75:t.o?(Math.random()-.35)*(t.w/2-n-.5)*1.1:Ge(t.w/4+(Math.random()-.3)*.8,.2,t.w/2-n)}spawn(t,e){for(let n=0;n<14;n++){let s=Math.random()*6.283,r=e?25+Math.random()*200:120+Math.random()*130,o=t.x+Math.sin(s)*r,a=t.z+Math.cos(s)*r;if(!e&&Math.cos(s-this.camH)>.55&&r<190)continue;let l=this.w.nearest(o,a,60,Math.random()<.75?3:5)||this.w.nearest(o,a,40,5);if(!l||l.e.shut||l.e.len<14||l.e.w<4.7||Math.hypot(l.x-t.x,l.z-t.z)<(e?28:70)||this.a.some(m=>Math.hypot(m.x-l.x,m.z-l.z)<13))continue;let c=c0[Math.random()*c0.length|0];l.e.k>3&&(c==="bus"||c==="truck")&&(c="bike"),c==="cycle"&&l.e.k<2&&(c="bike");let h=l.e.o||Math.random()<.5?1:-1,u=h>0?l.s:l.e.len-l.s,d=this.lane(l.e,c),f=this.path(l.e,h,u,d),p=Le[c].cols;return{t:c,c:p[Math.random()*p.length|0],e:l.e,dir:h,s:u,off:d,x:f[0],z:f[1],y:f[4],h:Math.atan2(f[2],f[3]),v:4,vm:.75+Math.random()*.45,stun:0,block:0,kx:0,kz:0}}return null}next(t){let e=this.w.nodes[t.dir>0?t.e.b:t.e.a],n=this.w.dirAt(t.e,e),s=t.t==="bus"||t.t==="truck",r=null,o=-1e9;for(let a of e.e){if(a===t.e)continue;let l=this.w.nodes[a.a]===e?1:-1;if(a.o&&l<0||a.w<4.5||a.shut)continue;let c=this.w.dirAt(a,e),h=-(c[0]*n[0]+c[1]*n[1]);if(h<-.75)continue;let u=h*1.4-Math.abs(a.k-Math.min(t.e.k,3))*.5-(s&&a.k>3?6:0)-(a.len<9&&a.k>3?2:0)+Math.random()*1.7;u>o&&(o=u,r=[a,l])}if(!r){if(t.e.o)return!1;r=[t.e,-t.dir]}return t.e=r[0],t.dir=r[1],t.s=0,t.off=this.lane(t.e,t.t),!0}update(t,e,n,s,r){this.camH=s;let o=this.a,a=e.speed;if(o.length<this.q.traffic){let l=this.spawn(e,this.fresh>0);l&&o.push(l),this.fresh>0&&this.fresh--}for(let l=o.length-1;l>=0;l--){let c=o[l],h=Le[c.t],u=Math.hypot(c.x-e.x,c.z-e.z);if(u>290||c.block>9&&u>60){o.splice(l,1);continue}let d=Math.sin(c.h),f=Math.cos(c.h),p=Math.min(h.top*.62,[15,13,11,9.5,7,6][c.e.k])*c.vm,m=c.e.len-c.s;m<14&&(p=Math.min(p,5+m*.35));{let b=c.e.sg?.[c.dir>0?1:0];c.wait=0,b&&m<34&&m>b.back+h.hl-1.5&&this.lights.state(b)<2&&(m-b.back-h.hl>c.v*.55||c.v<3)&&(c.wait=1,p=Math.min(p,Math.max(0,(m-b.back-h.hl-.3)*.75)))}let g=1e9,x=null,_=(b,A,E,I)=>{let N=b-c.x,D=A-c.z,z=N*d+D*f,W=Math.abs(N*f-D*d);if(z>0&&z<24&&W<h.hw+E+.25){let X=z-h.hl-E;X<g&&(g=X,x=I)}};for(let b of o)if(b!==c&&Math.abs(b.y-c.y)<2){if(Math.cos(b.h-c.h)<-.3&&Math.hypot(b.x-c.x,b.z-c.z)<12&&l<o.indexOf(b))continue;_(b.x,b.z,Le[b.t].hw+(Math.cos(b.h-c.h)>.7?Le[b.t].hl*.8:0),b)}if(Math.abs(e.y-c.y)<2&&_(e.x,e.z,e.onFoot?.5:e.S.hw+.5,e),u<90)for(let b of this.w.solids.get(Math.floor((c.x+d*5)/25)*4096+Math.floor((c.z+f*5)/25))||[])b[3]==="cow"&&_(b[0],b[1],.7,"cow");if(g<16&&(p=Math.min(p,Math.max(0,(g-1.6)*1.1))),c.stun>0&&(c.stun-=t,p=0),x?.wait&&g<5&&(c.wait=1),g<4&&c.v<.6&&!c.wait?(c.block+=t,x===e&&!c.honk&&c.block>1.4&&(c.honk=1,n.honk?.(c,u)),c.block>4&&x!==e&&(c.off+=(Math.random()-.5)*2,c.s+=.6,c.block>6&&(c.block=2),(u>30||x==="cow")&&(c.x+=d*.8*t,c.z+=f*.8*t,p=Math.max(p,1.4)))):(c.block=0,g>8&&(c.honk=0)),x&&g<13&&m>22&&h.hl<3&&x.x!==void 0&&(x===e?e.speed<2&&!e.onFoot:x.v<5&&!x.wait&&!x.stun)){let b=(x.x-c.x)*f-(x.z-c.z)*d,A=h.hw+(x===e?e.S:Le[x.t]).hw+.55,E=c.e.w/2-h.hw-.1,I=c.e.o?-E:h.hw+.1,N=c.off+b-A,D=c.off+b+A,z=N>=I-.3?N:D<=E+.3?D:null;z!==null&&Math.abs(z-c.off)>.05&&Math.abs(b)<A&&(c.off+=Ge(z-c.off,-1.5*t,1.5*t),g<3&&(p=Math.max(p,1.2)),g<.8&&(p=Math.min(p,.5)))}if(c.v+=Ge(p-c.v,-13*t,h.acc*.5*t),c.s+=c.v*t,c.s>=c.e.len&&!this.next(c)){o.splice(l,1);continue}e.type==="ambulance"&&!e.onFoot&&u<34&&(c.off+=(Math.max(c.off,c.e.w/2-h.hw*.7)-c.off)*Math.min(1,t*1.6),c.v=Math.min(c.v,5));let w=this.path(c.e,c.dir,c.s,c.off),y=this.path(c.e,c.dir,c.s+3+c.v*.35,c.off),S=Math.min(1,t*(1.5+c.v*.35)),M=c.x,v=c.z;if(c.x+=(w[0]-c.x)*S+w[2]*c.v*t*(1-S),c.z+=(w[1]-c.z)*S+w[3]*c.v*t*(1-S),c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=Math.exp(-3*t),c.kz*=Math.exp(-3*t),c.y+=(w[4]-c.y)*Math.min(1,t*6),c.v>.3){let b=c.x-M,A=c.z-v,E=Math.hypot(b,A)>.004?Math.atan2(b*.5+(y[0]-c.x)*.5*c.v*t/4,A*.5+(y[1]-c.z)*.5*c.v*t/4):c.h;c.h=Yn(c.h+Ge(Yn(E-c.h),-2.6*t,2.6*t))}!e.onFoot&&Math.abs(e.y-c.y)<2&&u<9&&this.bump(e,c,h,n)}this.police(t,e,n,r),this.people(t,e,n,a);for(let l of o)this.sway(l,t);for(let l of this.cops)this.sway(l,t);this.draw(e)}sway(t,e){let n=t.t==="bike"||t.t==="cycle",s=Yn(t.h-(t.h0??t.h))/e,r=(t.v-(t.v0??t.v))/e,o=Math.min(1,e*6);t.h0=t.h,t.v0=t.v,t.roll=(t.roll||0)+(Ge(s*t.v*(n?-.07:.011),n?-.42:-.1,n?.42:.1)-(t.roll||0))*o,t.pitch=(t.pitch||0)+(Ge(-r*.006,-.05,.06)-(t.pitch||0))*o}bump(t,e,n,s){let r=[Math.sin(t.h),Math.cos(t.h)],o=[Math.sin(e.h),Math.cos(e.h)],a=t.S.hw*1.02,l=n.hw*1.02,c=t.S.hl-a*.9,h=n.hl-l*.9;for(let u of[-1,0,1])for(let d of n.hl>3?[-1,-.5,0,.5,1]:[-1,0,1]){let f=t.x+r[0]*c*u-e.x-o[0]*h*d,p=t.z+r[1]*c*u-e.z-o[1]*h*d,m=Math.hypot(f,p)||.01,g=a+l-m;if(g<=0)continue;let x=f/m,_=p/m,w=n.hl>3||e.cop?.85:n.hw<.5?.25:.55;t.x+=x*g*w,t.z+=_*g*w,e.cop||(e.x-=x*g*(1-w),e.z-=_*g*(1-w));let y=(t.vx-o[0]*e.v)*x+(t.vz-o[1]*e.v)*_;y<0&&(t.vx-=x*y*w*1.15,t.vz-=_*y*w*1.15,e.kx=(e.kx||0)+x*y*(1-w)*1.6,e.kz=(e.kz||0)+_*y*(1-w)*1.6,y<-2.5&&(e.stun=1.6,e.v*=.3,s.crash?.(-y,e.cop?"police":"vehicle",e)))}}police(t,e,n,s){let r=e.heat>=3?3:e.heat>=2?2:e.heat>=1?1:0;if(this.copT-=t,this.cops.length<r&&this.copT<=0){let a=Math.random()*6.283,l=this.w.nearest(e.x+Math.sin(a)*130,e.z+Math.cos(a)*130,70,5);l&&Math.hypot(l.x-e.x,l.z-e.z)>60?(this.cops.push({cop:1,x:l.x,z:l.z,y:l.y,h:Math.atan2(l.dx,l.dz),v:6,t:"police",c:"#f4f5f7",route:null,rt:0,off:0}),this.copT=3,n.siren?.()):this.copT=.4}!r&&this.cops.length&&this.cops.every(a=>Math.hypot(a.x-e.x,a.z-e.z)>60)&&(this.cops.length=0);let o=1e9;for(let a=this.cops.length-1;a>=0;a--){let l=this.cops[a],c=Math.hypot(e.x-l.x,e.z-l.z),h=Le.police;if(o=Math.min(o,c),c>330){this.cops.splice(a,1),this.copT=4;continue}let u=e.x+e.vx*.4,d=e.z+e.vz*.4;if(l.rt-=t,r&&c>26){l.rt<=0&&(l.route=this.route(l.x,l.z,e.x,e.z,l.y),l.ri=0,l.rt=1.6+Math.random()*.6);let x=l.route;if(x&&x.length>2){for(;l.ri<x.length-1&&Math.hypot(x[l.ri][0]-l.x,x[l.ri][1]-l.z)<7+l.v*.3;)l.ri++;u=x[l.ri][0],d=x[l.ri][1]}}let f=Yn(Math.atan2(u-l.x,d-l.z)-l.h),p=r?Math.min(h.top*.92,9+c*.35+e.speed*.9):5;Math.abs(f)>.5&&(p=Math.min(p,9)),c<9&&(p=Math.min(p,e.speed+1.5)),r||(f=0),l.back>0&&(l.back-=t,p=-5,f=-f),l.v+=Ge(p-l.v,-16*t,h.acc*t),l.h=Yn(l.h+Ge(f*3,-2.1,2.1)*t*Ge(Math.abs(l.v)/5,0,1)*Math.sign(l.v||1));let m=l.x,g=l.z;l.x+=Math.sin(l.h)*l.v*t,l.z+=Math.cos(l.h)*l.v*t;for(let x of[-1.2,1.2]){let _=this.w.hit(l.x+Math.sin(l.h)*x,l.z+Math.cos(l.h)*x,.85,l.y);_&&(l.x+=_[0]*_[2],l.z+=_[1]*_[2],l.v*=.93)}Math.hypot(l.x-m,l.z-g)<.25*Math.abs(l.v)*t+.002&&c>8?(l.stuck=(l.stuck||0)+t,l.stuck>.8&&(l.back=1.1,l.stuck=0)):l.stuck=0,l.y+=(this.w.height(l.x,l.z,l.y+.4)-l.y)*Math.min(1,t*10);for(let x of this.cops)if(x!==l){let _=l.x-x.x,w=l.z-x.z,y=Math.hypot(_,w);y<3&&y>.01&&(l.x+=_/y*(3-y)*.5,l.z+=w/y*(3-y)*.5)}!e.onFoot&&c<9&&Math.abs(e.y-l.y)<2&&this.bump(e,l,h,{crash:(x,_)=>n.crash?.(x*.5,"police")})}this.copD=o}route(t,e,n,s,r=0){let o=this.w,a=o.nearest(t,e,120,9,r)||o.nearest(t,e,200),l=o.nearest(n,s,120);if(!a||!l)return null;let c=new Map,h=new Map,u=[],d=(b,A)=>{let E=u.length;for(u.push([b,A]);E;){let I=E-1>>1;if(u[I][0]<=b)break;u[E]=u[I],E=I}u[E]=[b,A]},f=()=>{let b=u[0],A=u.pop();if(u.length){let E=0;for(;;){let I=E*2+1;if(I>=u.length||(I+1<u.length&&u[I+1][0]<u[I][0]&&I++,u[I][0]>=A[0]))break;u[E]=u[I],E=I}u[E]=A}return b},p=b=>Math.hypot(o.nodes[b].x-l.x,o.nodes[b].z-l.z),m=(b,A)=>{A<(c.get(b)??1e9)&&(c.set(b,A),h.set(b,null),d(A+p(b),b))};m(a.e.b,a.e.len-a.s),a.e.o||m(a.e.a,a.s);let g=new Set,x=null,_=l.e.a,w=l.e.o?-1:l.e.b,y=0;if(a.e===l.e&&(!a.e.o||l.s>a.s))return this.cut(a.e,a.s,l.s);for(;u.length&&y++<4e4;){let[,b]=f();if(g.has(b))continue;if(g.add(b),b===_||b===w){x=b;break}let A=c.get(b);for(let E of o.nodes[b].e){let I=E.a===b;if(!I&&E.o)continue;let N=I?E.b:E.a,D=A+E.len*[1,1,1.05,1.1,1.4,1.7][E.k];D<(c.get(N)??1e9)&&(c.set(N,D),h.set(N,[b,E,I]),d(D+p(N),N))}}if(x===null)return null;let S=[],M=x;for(;;){let b=h.get(M);if(!b)break;let A=[];for(let E=0;E<b[1].N;E++){let I=b[2]?E:b[1].N-1-E;A.push([b[1].x[I],b[1].z[I]])}S.push(A),M=b[0]}let v=this.cut(a.e,a.s,M===a.e.b?a.e.len:0);return S.reverse().forEach(b=>v.push(...b)),v.push(...this.cut(l.e,x===l.e.a?0:l.e.len,l.s)),v}cut(t,e,n){let s=[],r=this.path(t,1,e,0),o=this.path(t,1,n,0);s.push([r[0],r[1]]);let a=[...Array(t.N).keys()].filter(l=>t.s[l]>Math.min(e,n)&&t.s[l]<Math.max(e,n));e>n&&a.reverse();for(let l of a)s.push([t.x[l],t.z[l]]);return s.push([o[0],o[1]]),s}people(t,e,n,s){let r=this.peds;if(r.length<this.q.peds){let o=Math.random()*6.283,a=25+Math.random()*60,l=this.w.nearest(e.x+Math.sin(o)*a,e.z+Math.cos(o)*a,30,5);if(l&&!l.e.br&&l.e.len>10){let c=Math.random()<.5?1:-1,h=l.e.o?c:Math.random()<.5?1:-1;r.push({e:l.e,dir:c,s:c>0?l.s:l.e.len-l.s,off:h*(l.e.w/2+(l.e.k<=2?1:.3)),k:Math.random()<.1?3:Math.random()*3|0,ph:Math.random()*6,c:["#d9482b","#2f6fae","#e8b53a","#3f8f5f","#c04a8a","#f0ece0","#6a4a9a","#1f8a8a"][Math.random()*8|0],v:1+Math.random()*.5,jump:0,x:l.x,z:l.z,jx:0,jz:0,new:1});let u=r[r.length-1];if(u.k===3)u.c=["#a8784a","#d8c4a0","#3a2c24","#e8e2d6"][Math.random()*4|0],u.v=1.3+Math.random()*1.2;else if(Math.random()<.28&&r.length<this.q.peds){u.talk=1;let d=this.path(u.e,u.dir,u.s,u.off);this.w.hit(d[0],d[1],.3)||r.push({...u,k:(u.k+1)%3,c:"#2f6fae",ph:u.ph+2,talk:-1})}}}for(let o=r.length-1;o>=0;o--){let a=r[o],l=a.x,c=a.z;a.talk||(a.s+=a.v*t*(a.jump>0?0:1)),a.s>a.e.len&&(a.dir*=-1,a.s=0,a.off*=-1);let h=this.path(a.e,a.dir,a.s,a.off);if(a.jump>0){a.jump-=t,a.x+=a.jx*t,a.z+=a.jz*t;let x=this.w.hit(a.x,a.z,.4);x&&(a.x+=x[0]*x[2],a.z+=x[1]*x[2])}else{let x=a.new?1:Math.min(1,t*3);a.new=0;let _=(a.talk||0)*.42;a.x+=(h[0]+h[2]*_-a.x)*x,a.z+=(h[1]+h[3]*_-a.z)*x;let w=Math.atan2(h[2],h[3])+(a.talk>0?Math.PI:0);if(a.h=a.h===void 0?w:Yn(a.h+Yn(w-a.h)*Math.min(1,t*7)),this.w.hit(a.x,a.z,.1)){r.splice(o,1);continue}}let u=a.x-e.x,d=a.z-e.z,f=Math.hypot(u,d);if(f>105){r.splice(o,1);continue}if(!e.onFoot&&s>3.5&&a.jump<=0&&f<3+s*.42){let x=e.vx/s,_=e.vz/s,w=u*x+d*_,y=u*_-d*x;if(w>-1&&Math.abs(y)<e.S.hw+1.1){let S=y>=0?1:-1,M=(e.S.hw+1.7-Math.abs(y))/Math.max(.18,Math.min(.5,w/s));a.jump=.55,a.jx=_*S*Math.min(14,M),a.jz=-x*S*Math.min(14,M),a.h=Math.atan2(a.jx,a.jz),w<5&&n.scare?.(a)}}let p=e.onFoot?.6:e.S.hw+.35;f<p&&!e.onFoot&&(a.x+=u/(f||1)*(p-f+.3),a.z+=d/(f||1)*(p-f+.3));let m=Math.min(7,Math.hypot(a.x-l,a.z-c)/t),g=a.k===3;a.sv=(a.sv||0)+(m-(a.sv||0))*Math.min(1,t*10),a.ph+=a.sv*t*(g?7:a.sv>2.5?2:3.5)}}blocks(t){let e=this.eye;if(!e)return!1;let n=Le[t.t],s=t.x-e.x,r=t.z-e.z,o=Math.sin(t.h),a=Math.cos(t.h);if(Math.abs(s*o+r*a)<n.hl+1.6&&Math.abs(s*a-r*o)<n.hw+1)return!0;let l=this.at.x-e.x,c=this.at.z-e.z,h=Math.hypot(l,c)||1,u=(s*l+r*c)/h;return n.ch>1.7&&u>0&&u<h-1&&Math.abs(s*c-r*l)/h<n.hw+1.2}draw(t){let e={},n=this.o;for(let u in this.M)e[u]=0;let s=0,r=0,o=Jt.night.value>.3,a=(u,d,f,p,m)=>{n.position.set(u,d+.19,f),n.rotation.set(0,p,0),n.scale.set(m.hw*2.7,1,m.hl*2.35),n.updateMatrix(),this.sh.setMatrixAt(s++,n.matrix),o&&(n.position.set(u+Math.sin(p)*(m.hl+13/2-.4),d+.22,f+Math.cos(p)*(m.hl+13/2-.4)),n.scale.set(8,1,13),n.updateMatrix(),this.li.setMatrixAt(r++,n.matrix))};for(let u of[...this.a,...this.cops]){let d=this.M[u.t];if(e[u.t]>=d.instanceMatrix.count||this.blocks(u))continue;n.position.set(u.x,u.y,u.z),n.rotation.set(u.pitch||0,u.h,(u.roll||0)+(u.t==="cycle"?Math.sin(Jt.time.value*5+u.vm*40)*.025:0)),n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(e[u.t],n.matrix);let f=L(u.c);this.c.setRGB(f[0],f[1],f[2],zs),d.setColorAt(e[u.t]++,this.c),s<this.q.traffic+9&&a(u.x,u.y,u.z,u.h,Le[u.t])}(!t.onFoot||t.root.visible)&&a(t.root.position.x,t.root.position.y,t.root.position.z,t.root.rotation.y,t.S);for(let u in this.M){let d=this.M[u];d.count=e[u],d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0}this.sh.count=s,this.sh.instanceMatrix.needsUpdate=!0,this.li.count=r,this.li.instanceMatrix.needsUpdate=!0;let l=[0,0,0,0],c=this.hail,h=this.w.sites.folk.filter(u=>Math.abs(u.x-t.x)<95&&Math.abs(u.z-t.z)<95).slice(0,13);c&&h.unshift(c);for(let u of[...this.peds,...h]){let d=this.P[u.k];d.act.setXYZ(l[u.k],u.ph,u.sv<.15?0:Math.min(1.5,.55+u.sv*.2),u===c?2:u.talk?1:0),n.position.set(u.x,.12+(u.jump>0?Math.sin((.55-u.jump)/.55*3.14)*.5:0),u.z),n.rotation.set(0,u.h||0,0),n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(l[u.k],n.matrix);let f=L(u.c);this.c.setRGB(f[0],f[1],f[2],zs),d.setColorAt(l[u.k]++,this.c)}this.P.forEach((u,d)=>{u.count=l[d],u.act.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0})}};function IM(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d"),e=t.createImageData(64,128);for(let n=0;n<128;n++)for(let s=0;s<64;s++){let r=n/127,o=.16+r*.8,a=Math.abs(s/31.5-1)/o,l=Math.max(0,1-a*a)*Math.min(1,r*9)*(1-r)**1.3,c=(n*64+s)*4;e.data[c]=255,e.data[c+1]=232,e.data[c+2]=180,e.data[c+3]=l*255}return t.putImageData(e,0,0),new pi(i)}var Yf={morning:{hi:"\u092C\u093F\u0939\u0928\u093F\u092F\u093E",el:38,az:120,top:"#3f86c9",hor:"#d9e6ea",sun:"#fff1d8",si:3.6,sky:"#bcd8f0",gr:"#a58c66",hi_:1.6,fog:"#cfdde2",night:0,exp:1.08,cloud:.55},evening:{hi:"\u0938\u0902\u091D\u093E",el:21,az:248,top:"#3f86d6",hor:"#ffd9a0",sun:"#ffd09a",si:4.4,sky:"#b9d2f2",gr:"#c09a70",hi_:1.5,fog:"#f3d0a2",night:0,exp:1.16,cloud:.6},night:{hi:"\u0930\u0924\u093F\u0939\u093E",el:48,az:200,top:"#0a1230",hor:"#3a3550",sun:"#9fb4ff",si:1.1,sky:"#6474b0",gr:"#5a4a50",hi_:1.7,fog:"#2c2a40",night:1,exp:1.3,cloud:.25}};Yf.rain={hi:"\u092A\u093E\u0928\u0940 \u0917\u093F\u0930\u0924 \u0939\u0947",el:52,az:150,top:"#6d7c88",hor:"#a9b4b8",sun:"#dfe6ea",si:.7,sky:"#aebcc6",gr:"#6f675c",hi_:1.75,fog:"#a3afb4",night:0,wet:1,exp:1,cloud:1.1};var Qs=Object.keys(Yf),yh=class{constructor(t,e,n){if(Object.assign(this,{scene:t,ren:e,q:n}),this.hemi=new fa,this.sun=new ga,t.add(this.hemi,this.sun,this.sun.target),this.dir=new H,n.shadow){let s=this.sun;s.castShadow=!0,s.shadow.mapSize.set(n.shadow,n.shadow);let r=s.shadow.camera,o=this.r=n.shadow>1500?95:62;r.left=r.bottom=-o,r.right=r.top=o,r.near=10,r.far=420,s.shadow.bias=-6e-4,s.shadow.normalBias=.06}this.mat=new en({side:Sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ut},hor:{value:new Ut},sunc:{value:new Ut},sun:{value:this.dir},time:Jt.time,night:Jt.night,cl:{value:.5},wet:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top, hor, sunc, sun; uniform float time, night, cl, wet;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d); float y = max(v.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, y), .62)); float s = max(dot(v, sun), 0.); c += sunc * (pow(s, 9.) * .22 * (1. - night) + (1. - wet) * pow(s, 900.) * (night > .5 ? 2.5 : 9.) + pow(s, 60.) * .22);
        if (v.y > .02) { vec2 p = v.xz / (v.y + .16) * 1.5 + time * .004; float f = n(p) * .55 + n(p * 2.3) * .28 + n(p * 5.1) * .17; float k = smoothstep(.52 - wet * .35, .86, f) * cl * smoothstep(.02, .2, v.y); c = mix(c, mix(hor * 1.05, vec3(1.) * (1. - night * .8) * (1. - wet * .72), .55) + sunc * pow(s, 4.) * .3, k); }
        if (night > .5 && v.y > .05) { vec2 g = floor(v.xz / (v.y + .3) * 130.); c += step(.9965, h(g)) * h(g + 3.) * .9; } gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.dome=new re(new Mr(1,24,14),this.mat),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,Pe.v<2?t.add(this.dome):t.background=new Ut,this.pm=n.shine?new go(e):null,t.fog=new Yo(16777215,n.view*.28,n.view)}set(t,e){let n=Yf[this.name=t],s=n.el*Math.PI/180,r=n.az*Math.PI/180;this.dir.set(Math.cos(s)*Math.sin(r),Math.sin(s),-Math.cos(s)*Math.cos(r));let o=this.mat.uniforms;if(o.top.value.set(n.top),o.hor.value.set(n.hor),o.sunc.value.set(n.sun),o.cl.value=n.cloud,Jt.night.value=n.night,Jt.wet.value=n.wet||0,Jt.hor.value.set(n.hor),Jt.top.value.set(n.top),Jt.sun.value.copy(this.dir),Jt.sunc.value.set(n.sun).multiplyScalar(n.wet?0:1),o.wet.value=n.wet||0,this.sun.color.set(n.sun),this.sun.intensity=n.si,this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.gr),this.hemi.intensity=n.hi_*1.5,this.scene.fog.color.set(n.fog),this.ren.toneMappingExposure=n.exp,e){let h=e.waterMat.uniforms;h.sky.value.set(n.hor).lerp(new Ut(n.top),.72),h.deep.value.set(n.night?"#0a1220":"#1f4a48"),h.sun.value.copy(this.dir),h.sunc.value.set(n.sun).multiplyScalar(n.night?.25:1),e.boardMat.emissiveIntensity=n.night?.8:.1}if(this.scene.background&&this.scene.background.set(n.fog),!this.pm)return this.env=null,n.hi;let a=new gs,l=this.dome.clone();l.material=this.mat,a.add(l);let c=new re(new ea(.98,24).rotateX(-Math.PI/2).translate(0,-.12,0),new fn({color:n.night?"#141420":"#8d7758"}));return a.add(c),this.rt?.dispose(),this.rt=this.pm.fromScene(a,.02,.1,5),this.scene.environment=null,this.env=this.rt.texture,e?.shiny.isMeshStandardMaterial&&(e.shiny.envMap=this.env,e.shiny.needsUpdate=!0),n.hi}follow(t,e,n){if(this.sun.castShadow){let s=this.r*2/this.q.shadow*8;t=Math.round(t/s)*s,n=Math.round(n/s)*s}this.sun.target.position.set(t,e,n),this.sun.position.set(t,e,n).addScaledVector(this.dir,210)}};var Mh=class{constructor(){this.on=!0}start(){if(this.ac){this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t,n=(u,d)=>{let f=e.createGain();return f.gain.value=u,f.connect(d),f};this.out=n(this.on?.5:0,e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=500,this.eg=n(0,this.out),this.lp.connect(this.eg),this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="square";let s=n(.35,this.lp);this.o1.connect(this.lp),this.o2.connect(s),this.o1.start(),this.o2.start();let r=this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate),o=r.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=r,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=1.4,this.sg=n(0,this.out),a.connect(l),l.connect(this.sg);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=420,this.wg=n(0,this.out),a.connect(c),c.connect(this.wg);let h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2200,this.rg=n(0,this.out),a.connect(h),h.connect(this.rg),a.start(),this.si=e.createOscillator(),this.si.type="triangle",this.ig=n(0,this.out),this.si.connect(this.ig),this.si.start()}mute(t){this.on=!t,this.out&&(this.out.gain.value=t?0:.5)}engine(t,e,n,s,r,o,a){if(!this.ac)return;let l=this.ac.currentTime,c=(d,f)=>d.setTargetAtTime(f,l,.06),h=Math.min(4,Math.floor(t/7.5)),u=r?0:.28+(t-h*7.5)/7.5*.55+h*.05+e*.1;c(this.o1.frequency,(38+u*92)*n),c(this.o2.frequency,(19+u*46)*n),c(this.lp.frequency,260+u*900+e*500),c(this.eg.gain,r?0:.05+e*.055+u*.03),c(this.sg.gain,s*.16),c(this.wg.gain,Math.min(.12,t*.0035)),c(this.ig.gain,o<150?.07*(1-o/150):0),this.si.frequency.value=760+Math.sin(a*5)*260}tone(t,e,n=.15,s="square",r=t,o=0){if(!this.ac)return;let a=this.ac,l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=s,c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(r,l+e),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(n,l+.015),h.gain.setValueAtTime(n,l+e*.7),h.gain.linearRampToValueAtTime(0,l+e),c.connect(h),h.connect(this.out),c.start(l),c.stop(l+e+.02)}horn(t){t==="bus"||t==="truck"?[392,494,587,494,659].forEach((e,n)=>this.tone(e,.13,.13,"sawtooth",e,n*.13)):t==="ambulance"?[660,880,660,880].forEach((e,n)=>this.tone(e,.2,.1,"triangle",e,n*.22)):t==="bike"?this.tone(620,.16,.1):t==="auto"?(this.tone(300,.12,.12),this.tone(300,.2,.12,"square",290,.16)):(this.tone(420,.28,.08),this.tone(530,.28,.08))}crash(t){if(!this.ac)return;let e=this.ac,n=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.buffer=this.nb,s.gain.setValueAtTime(Math.min(.55,t*.045),e.currentTime),s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.32),n.connect(r),r.connect(s),s.connect(this.out),n.start(),n.stop(e.currentTime+.34),this.tone(90,.14,Math.min(.3,t*.03),"sine",45)}moo(){this.tone(170,.9,.16,"sawtooth",115),this.tone(173,.9,.1,"triangle",118)}win(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.16,.12,"triangle",t,e*.09))}chime(){[587,659,784,880,784,659,587].forEach((t,e)=>this.tone(t,.26,.06,"triangle",t,e*.24));for(let t=0;t<3;t++)for(let[e,n]of[[392,.09],[784,.04],[1046,.025]])this.tone(e,1.5,n,"sine",e,2+t*1.5)}ding(){[784,659,523].forEach((t,e)=>this.tone(t,.5,.08,"sine",t,e*.32))}tick(){this.tone(880,.07,.09,"triangle")}lose(){this.tone(330,.22,.12,"triangle",300),this.tone(220,.4,.12,"triangle",180,.2)}};var PM="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",bh=class{constructor(t,e){this.ren=t,this.ao=e;let n=(r={})=>new On(4,4,{type:ni,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:4,depthTexture:new Li(4,4,ti)}),this.a=n(),this.b1=n(),this.b2=n(),this.c1=n(),this.c2=n(),this.cam=new Sr(-1,1,1,-1,0,1),this.quad=new re(new _n(2,2)),this.quad.frustumCulled=!1,this.sc=new gs,this.sc.add(this.quad);let s=(r,o,a=!1)=>new en({vertexShader:PM,fragmentShader:`varying vec2 u;
`+r,uniforms:Object.fromEntries(Object.entries(o).map(([l,c])=>[l,{value:c}])),depthTest:!1,depthWrite:!1,toneMapped:a});this.mAo=s(`uniform highp sampler2D d; uniform vec2 px, nf, tn;
      vec3 P(vec2 q){ q = (floor(q / px) + .5) * px; float z = texture2D(d, q).r * 2. - 1.; float e = 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); return vec3((q * 2. - 1.) * tn * e, -e); }
      void main(){ vec3 p = P(u); if (-p.z > 130.) { gl_FragColor = vec4(1.); return; } vec2 c = (floor(u / px) + .5) * px; vec3 a = P(c + vec2(px.x, 0.)) - p, a2 = p - P(c - vec2(px.x, 0.)), b = P(c + vec2(0., px.y)) - p, b2 = p - P(c - vec2(0., px.y)); if (abs(a2.z) < abs(a.z)) a = a2; if (abs(b2.z) < abs(b.z)) b = b2; vec3 n = normalize(cross(a, b));
        float r = 1.5, o = 0., w = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283; vec2 s = min(vec2(.16), r / (-p.z) / tn * .5);
        for (int i = 0; i < 10; i++) { float t = (float(i) + .6) / 10., g = w + float(i) * 2.4; vec3 v = P(u + vec2(cos(g), sin(g)) * s * t) - p; float l = dot(v, v); o += max(0., dot(v, n) - .03 + p.z * .002) / (l + .12) * step(l, r * r * 2.2); }
        gl_FragColor = vec4(mix(clamp(1. - o * .2, .25, 1.), 1., smoothstep(70., 130., -p.z))); }`,{d:this.main.depthTexture,px:new gt,nf:new gt,tn:new gt}),this.mBr=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) c += min(texture2D(t, u + vec2(i, j) * px).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.05, 2.6, l), 1.); }",{t:null,px:new gt}),this.mBl=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + px * 1.385).rgb + texture2D(t, u - px * 1.385).rgb) * .316; c += (texture2D(t, u + px * 3.23).rgb + texture2D(t, u - px * 3.23).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:null,px:new gt}),this.mOut=s(`uniform sampler2D t, ao, b, c; uniform vec2 px; uniform float useAo;
      void main(){ vec3 k = texture2D(t, u).rgb; if (useAo > .5) { float o = 0.; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) o += texture2D(ao, u + (vec2(i, j) - 1.5) * px).r; k *= o / 16.; }
        k += texture2D(b, u).rgb * .22 + texture2D(c, u).rgb * .28; gl_FragColor = vec4(k, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`,{t:this.main.texture,ao:this.a.texture,b:this.b1.texture,c:this.c1.texture,px:new gt,useAo:e?1:0},!0)}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e),this.a.setSize(t>>1,e>>1);for(let n of[this.b1,this.b2])n.setSize(t>>2,e>>2);for(let n of[this.c1,this.c2])n.setSize(t>>4||1,e>>4||1)}pass(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.sc,this.cam)}blur(t,e,n,s,r){let o=this.mBl.uniforms;o.t.value=t,o.px.value.set(1/s,0),this.pass(this.mBl,n),o.t.value=n.texture,o.px.value.set(0,1/r),this.pass(this.mBl,e)}render(t,e){let n=this.ren,s=n.getDrawingBufferSize(new gt);(s.x!==this.w||s.y!==this.h)&&this.size(s.x,s.y);let{w:r,h:o}=this,a=n.shadowMap.autoUpdate;if(n.setRenderTarget(this.main),n.render(t,e),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.shadowMap.autoUpdate=!1,this.ao){let l=this.mAo.uniforms,c=Math.tan(e.fov*Math.PI/360);l.px.value.set(1/r,1/o),l.nf.value.set(e.near,e.far),l.tn.value.set(c*e.aspect,c),this.pass(this.mAo,this.a),this.mOut.uniforms.px.value.set(2/r,2/o)}this.mBr.uniforms.t.value=this.main.texture,this.mBr.uniforms.px.value.set(1/r,1/o),this.pass(this.mBr,this.b1),this.blur(this.b1.texture,this.b1,this.b2,r>>2,o>>2),this.blur(this.b1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.blur(this.c1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.pass(this.mOut,null),n.shadowMap.autoUpdate=a}};var Sh=class{constructor(t,e){let n=new Float32Array(e*6);for(let o=0;o<e;o++){let a=Math.random()*44,l=Math.random()*24,c=Math.random()*44;n.set([a,l,c,a,l,c],o*6)}let s=new Float32Array(e*2);for(let o=0;o<e;o++)s[o*2+1]=1;let r=new Ee;r.setAttribute("position",new He(n,3)),r.setAttribute("end",new He(s,1)),this.m=new xr(r,new en({transparent:!0,depthWrite:!1,uniforms:{time:Jt.time,c:{value:new H},vel:{value:new gt}},vertexShader:"attribute float end; uniform float time; uniform vec3 c; uniform vec2 vel; varying float a; void main(){ vec3 q = position; q.y -= time * 21.; q = mod(q - c, vec3(44., 24., 44.)) + c - vec3(22., 9., 22.); vec3 d = vec3(.05 - vel.x * .012, .62, .02 - vel.y * .012); q += d * end; a = .34 * (1. - end * .8) * smoothstep(1., 4., distance(q, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(.8, .86, .92, a); }"})),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m)}update(t,e){this.m.visible=Jt.wet.value>0,this.m.visible&&(this.m.material.uniforms.c.value.copy(t.position),this.m.material.uniforms.vel.value.set(e.vx,e.vz))}},wh=class{constructor(t,e){let n=t.map.rail.map(a=>{let l=[];for(let c=0;c<a.length;c+=2)l.push([a[c]/5,a[c+1]/5]);return l}),s=(a,l)=>Math.hypot(a[0]-l[0],a[1]-l[1]);for(let a=!0;a;){a=!1,n.sort((l,c)=>c.length-l.length);t:for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++)for(let[h,u]of[[0,0],[0,1],[1,0],[1,1]]){let d=n[l],f=n[c];h||(d=d.slice().reverse()),u&&(f=f.slice().reverse());let p=d[d.length-1],m=d[d.length-2],g=f[0],x=f[1];if(!(s(p,g)>1||((p[0]-m[0])*(x[0]-g[0])+(p[1]-m[1])*(x[1]-g[1]))/(s(p,m)*s(g,x)||1)<.8)){n.splice(c,1),n[l]=[...d,...f.slice(1)],a=!0;break t}}}let r=a=>a.reduce((l,c,h)=>l+(h?s(c,a[h-1]):0),0);this.l=n.sort((a,l)=>r(l)-r(a))[0],this.s=[0];for(let a=1;a<this.l.length;a++)this.s.push(this.s[a-1]+s(this.l[a],this.l[a-1]));this.len=this.s[this.s.length-1],this.p=this.len*.35,this.v=17,this.n=Math.max(4,Math.min(11,Math.floor(this.len/60)));let o=a=>{let l=new ee,c=L(a?"#c4452e":"#2c5fa3"),h=L("#e9c84a"),u=L("#1b1d20"),d=L("#22303a"),f=L("#dfe5ea");l.box(0,.75,0,2.9,2.6,20,c),l.box(0,3.35,0,2.9,.5,20,f,0,.7,.99),l.box(0,1.35,0,2.94,.14,20.02,h),l.box(0,.35,0,2.2,.45,18,u);for(let p of[-7.4,-5,5,7.4])for(let m of[-.75,.75])l.cyl(m-.06,.48,p,.46,.12,u,10,"x");if(a){for(let p of[1,-1])l.box(0,2.1,p*10,2.3,.95,.06,d),l.box(0,3.2,p*10.02,.5,.25,.06,L("#fff6d8"));for(let p of[-1,1])for(let m of[-4,0,4])l.box(p*1.46,1.9,m,.03,.9,2.6,u)}else for(let p of[-1,1]){for(let m=-8;m<=8;m+=1.6)l.box(p*1.46,2.05,m,.03,.78,1,d);for(let m of[-9.2,9.2])l.box(p*1.46,1,m,.03,2.1,.8,L("#1d4276"))}return l.geo()};this.loco=new re(o(!0),t.shiny),this.co=new tn(o(!1),t.shiny,this.n);for(let a of[this.loco,this.co])a.frustumCulled=!1,a.castShadow=t.q.shadow>0,e.add(a);this.o=new Oe,this.cars=[]}at(t){let e=this.s,n=e.length;t=Math.max(0,Math.min(this.len,t));let s=0;for(;s<n-2&&e[s+1]<t;)s++;let r=this.l[s],o=this.l[s+1],a=(t-e[s])/(e[s+1]-e[s]||1);return[r[0]+(o[0]-r[0])*a,r[1]+(o[1]-r[1])*a]}update(t){let n=this.n*21;this.p+=this.v*t,this.p>this.len+260&&(this.p=n+20),this.cars.length=0;let s=this.o;for(let r=0;r<=this.n;r++){let o=this.p-r*21,a=this.at(o+8),l=this.at(o-8),c=o>10&&o<this.len-10,h=(a[0]+l[0])/2,u=(a[1]+l[1])/2;s.position.set(h,c?.12:-60,u),s.rotation.set(0,Math.atan2(a[0]-l[0],a[1]-l[1]),0),s.updateMatrix(),c&&this.cars.push([h,u,s.rotation.y]),r?this.co.setMatrixAt(r-1,s.matrix):(this.loco.position.copy(s.position),this.loco.rotation.copy(s.rotation))}this.co.instanceMatrix.needsUpdate=!0}push(t){if(t.y>3)return 0;for(let[e,n,s]of this.cars){let r=t.x-e,o=t.z-n;if(r*r+o*o>200)continue;let a=Math.sin(s)*r+Math.cos(s)*o,l=Math.cos(s)*r-Math.sin(s)*o,c=1.6+(t.onFoot?.4:t.S.hw);if(Math.abs(a)<10.5+c&&Math.abs(l)<c){let h=l>=0?1:-1,u=(c-Math.abs(l))*h+h*.1;return t.x+=Math.cos(s)*u,t.z-=Math.sin(s)*u,t.vx=Math.cos(s)*h*4,t.vz=-Math.sin(s)*h*4,7}}return 0}},LM=[0,2,4,7,9,12,14,16],Eh=class{constructor(t){this.snd=t,this.on=!1,this.t=0,this.i=0,this.n=3,this.sta=0}toggle(){this.on=!this.on;let t=this.snd.ac;return this.on&&t&&(this.t=t.currentTime+.08,this.i=0,this.sta=Math.random()*3|0),this.on}update(){let t=this.snd.ac;if(!this.on||!t)return;let e=[104,92,118][this.sta],n=60/e/4,s=[220,196,247][this.sta];for(this.t<t.currentTime&&(this.t=t.currentTime+.05);this.t<t.currentTime+.25;)this.note(this.i++,this.t,n,s),this.t+=n}hit(t,e,n,s,r,o="sine"){let a=this.snd.ac,l=a.createOscillator(),c=a.createGain();l.type=o,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(e,r+n*.7),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(.001,r+n),l.connect(c),c.connect(this.snd.out),l.start(r),l.stop(r+n+.02)}note(t,e,n,s){let r=t%16,o=Math.floor(t/16);if([0,6,8,11].includes(r)&&this.hit(128,62,.24,r?.2:.3,e),[2,4,7,10,12,14,15].includes(r)&&this.hit(430,330,.07,r%4?.07:.11,e,"triangle"),r%2===0&&this.hit(5200,4200,.025,.018,e,"square"),r===0)for(let a of[.5,.75]){let l=this.snd.ac,c=l.createOscillator(),h=l.createGain();c.type="triangle",c.frequency.value=s*a,h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(.035,e+.2),h.gain.linearRampToValueAtTime(0,e+n*16),c.connect(h),h.connect(this.snd.out),c.start(e),c.stop(e+n*16+.05)}if(o%4<3&&r%2===0&&Math.random()<(r%4?.38:.75)){this.n=Math.max(0,Math.min(7,this.n+[-2,-1,-1,1,1,2][Math.random()*6|0])),r===0&&o%4===0&&(this.n=5);let a=this.snd.ac,l=a.createOscillator(),c=a.createOscillator(),h=a.createGain(),u=a.createGain(),d=n*(Math.random()<.4?4:2),f=s*2*2**(LM[this.n]/12);l.type="sine",l.frequency.setValueAtTime(f*.97,e),l.frequency.linearRampToValueAtTime(f,e+.05),c.frequency.value=5.5,h.gain.value=f*.009,c.connect(h),h.connect(l.frequency),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(.075,e+.04),u.gain.setValueAtTime(.06,e+d*.7),u.gain.linearRampToValueAtTime(0,e+d),l.connect(u),u.connect(this.snd.out),l.start(e),c.start(e),l.stop(e+d+.02),c.stop(e+d+.02)}}},Th=class{constructor(t,e){this.ap=[];let n=new ee,s=L("#3d4347"),r=L("#e8b820"),o=e.nodes.filter(p=>p.e.length>2&&!p.e.some(m=>m.br)&&p.e.filter(m=>m.k<=2).length>1),a=[],l=p=>p.e.reduce((m,g)=>m+(g.k<=2?4-g.k:0),0);o.sort((p,m)=>l(m)-l(p));let c=new Map,h=(p,m)=>Math.floor(p/50)*4096+Math.floor(m/50);for(let p of e.nodes){let m=h(p.x,p.z),g=c.get(m);g?g.push(p):c.set(m,[p])}for(let p of o){if(a.length>=(Pe.v?70:110))break;if(a.some(y=>Math.hypot(y.x-p.x,y.z-p.z)<210))continue;let m=[-50,0,50].flatMap(y=>[-50,0,50].flatMap(S=>c.get(h(p.x+y,p.z+S))||[])).filter(y=>Math.hypot(y.x-p.x,y.z-p.z)<42),g=new Set(m),x=[];for(let y of m)for(let S of y.e){if(S.br||S.k>3||S.len<38)continue;let M=e.nodes[S.a],v=e.nodes[S.b],b=v===y;if(g.has(M)&&g.has(v)||!b&&S.o||y.e.length<3)continue;let A=e.dirAt(S,y),E=-A[0],I=-A[1],N=11.5,D=S.w/2;x.push({e:S,end:b,dx:E,dz:I,w:S.w,two:!S.o,k:S.k,x:y.x+A[0]*N,z:y.z+A[1]*N,back:N})}if(x.filter(y=>y.k<=2).length<3)continue;let _=x[0];for(let y of x)y.ph=Math.abs(y.dx*_.dx+y.dz*_.dz)>.7?0:1;if(!x.some(y=>y.ph))continue;let w={x:p.x,z:p.z,off:p.x*7+p.z*3&31};a.push(w);for(let y of x){y.g=w;let S=y.w/2+.7,M=y.x+y.dz*S,v=y.z-y.dx*S;if(e.hit(M,v,.3)){y.g=null;continue}e.solid(M,v,.2);let b=Math.atan2(-y.dx,-y.dz),A=Math.min(4.2,y.w/(y.two?2:1));n.cyl(M,0,v,.1,5.7,s,7,"y",.07);for(let E=0;E<3;E++)n.box(M,E*.5,v,.24,.25,.24,E%2?s:r);n.box(M-y.dz*A/2,5.5,v+y.dx*A/2,A,.1,.1,s,b),y.L=[[M-y.dx*.16,3,v-y.dz*.16],[M-y.dz*A-y.dx*.16,4.75,v+y.dx*A-y.dz*.16]];for(let E of y.L)n.box(E[0]+y.dx*.16,E[1]-.16,E[2]+y.dz*.16,.42,1.22,.26,s,b);(y.e.sg||=[null,null])[y.end?1:0]=y,this.ap.push(y)}}this.used=a,this.ap=this.ap.filter(p=>p.g);let u=this.ap.length*6;u&&e.split(n.geo(),e.plain),this.I=new tn(new Mr(.145,8,6),new fn({toneMapped:!1}),Math.max(1,u)),this.I.frustumCulled=!1,this.I.count=u;let d=new Se,f=0;for(let p of this.ap)for(let m of p.L)for(let g=0;g<3;g++)d.makeTranslation(m[0],m[1]+.82-g*.37,m[2]),this.I.setMatrixAt(f,d),this.I.setColorAt(f++,new Ut(.05,.05,.05));t.add(this.I),this.t=-1,this.now=0}state(t){let e=(this.now+t.g.off)%30;return t.ph&&(e=(e+15)%30),e<12.5?2:e<14.5?1:0}update(t){if(this.now=t,t-this.t<.25&&t>=this.t)return;this.t=t;let e=this.C||=[[2.6,.12,.06],[2.4,1.2,.08],[.1,2.2,.55]].map(r=>new Ut(...r)),n=this.D||=[[.16,.02,.02],[.14,.08,.01],[.01,.12,.04]].map(r=>new Ut(...r)),s=0;for(let r of this.ap){let o=this.state(r);for(let a=0;a<2;a++)for(let l=0;l<3;l++)this.I.setColorAt(s++,l===o?e[l]:n[l])}this.I.instanceColor.needsUpdate=!0}jumped(t){let e=null;for(let n of this.ap){let s=t.x-n.x,r=t.z-n.z;if(Math.abs(s)>25||Math.abs(r)>25){n.p=null;continue}let o=s*n.dx+r*n.dz,a=s*n.dz-r*n.dx,l=n.p;n.p=o,l!=null&&l<0&&o>=0&&o-l<3&&a>(n.two?-.3:-n.w/2-.5)&&a<n.w/2+1&&this.state(n)===0&&(e=n)}return e}};var DM={raipur:["tatibandh","aiims","nit","ashram","jai","ghadi","marine","telibandha","magneto","zora"],bhilai:["khursipar","power","supela","nehru","bit","busdurg"]},Oi=10,Ah=24,ce=12.2,Rh=1.95,Nn=4.3,xi=58,h0=18.6,NM=38,$f=3,u0='"Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif',Zf="#12707a",Mo=(i,t,e)=>i+(t-i)*e,Ch=class{constructor(t,e){this.W=t,this.scene=e,this.segs=new Map,this.piers=new Map,this.o=new Oe;let n=DM[t.reg.id].map(a=>t.places.find(l=>l.id===a));this.course(n),this.stations(n),this.clear(),this.boards(),this.trains=[];let s=this.len,r=3;for(let a=0;a<r;a++)this.trains.push(this.train(1,s*(a+.3)/r),this.train(-1,s*(a+.7)/r));let o=a=>{let l=new ee,c=L("#e6ecef"),h=L(Zf),u=L("#1c2a33"),d=L("#26292c"),f=L("#f08a24"),p=h0-.5;l.box(0,.55,0,2.8,1.25,p,c),l.box(0,1.8,0,2.8,1.05,p,u),l.box(0,2.85,0,2.8,.55,p,c,0,.82,.99),l.box(0,.95,0,2.84,.3,p+.02,h),l.box(0,1.28,0,2.84,.07,p+.02,f),l.box(0,.1,0,2.2,.5,p-2,d),l.box(0,3.4,0,1.5,.25,5,L("#b9c2c6"));for(let m of[-1,1])for(let g of[-6.6,-2.2,2.2,6.6])l.box(m*1.4,.62,g,.05,2.25,1.5,c),l.box(m*1.42,1.65,g,.05,1.05,1.1,u);for(let m of[-1,1])for(let g of[-4.4,0,4.4])l.box(m*1.4,1.8,g,.04,1.05,.16,c);if(a){let m=p/2;l.box(0,.55,m+.3,2.7,1.2,.7,h,0,.94,.5),l.box(0,1.75,m+.2,2.5,1.25,.5,u,0,.9,.3),l.box(0,3,m+.1,1.7,.34,.3,f);for(let g of[-1,1])l.box(g*.95,.95,m+.64,.42,.2,.1,L("#fff6d8"))}return l.geo()};this.mid=new tn(o(!1),t.shiny,r*2),this.cab=new tn(o(!0),t.shiny,r*4);for(let a of[this.mid,this.cab])a.frustumCulled=!1,a.castShadow=t.q.shadow>0,e.add(a)}train(t,e){let n=this.stn.findIndex(s=>s.s>e);return n<0&&(n=this.stn.length-1),t<0&&(n=Math.max(0,n-1)),{dir:t,s:e,v:0,i:n,wait:0}}course(t){let e=this.W,n=c=>{for(let h of[120,300,700])for(let u of[1,2]){let d=e.nearest(c.x,c.z,h,u);if(d)return d}},s=t.map(n),r=[];for(let c=0;c+1<s.length;c++){let h=this.way(s[c],s[c+1]);r.push(...h||[[s[c].x,s[c].z],[s[c+1].x,s[c+1].z]])}let o=c=>{let h=[c[0]],u=Oi;for(let d=1;d<c.length;d++){let[f,p]=c[d-1],m=Math.hypot(c[d][0]-f,c[d][1]-p);for(;m>=u;){let g=u/m;f=Mo(f,c[d][0],g),p=Mo(p,c[d][1],g),h.push([f,p]),m-=u,u=Oi}u-=m}return h},a=o(r);for(let c=0;c<a.length;c++)for(let h=Math.min(a.length-1,c+160);h>c+5;h--)if(Math.hypot(a[c][0]-a[h][0],a[c][1]-a[h][1])<28){a.splice(c+1,h-c-1);break}a=a.map(([c,h],u)=>{let d=a[Math.max(0,u-2)],f=a[Math.min(a.length-1,u+2)],p=Math.hypot(f[0]-d[0],f[1]-d[1])||1,m=(f[0]-d[0])/p,g=(f[1]-d[1])/p,x=e.nearest(c,h,12,2);if(!x||!x.e.o)return x?[x.x,x.z]:[c,h];let _=null;for(let[w,y]of e.near(c,h,32)){if(w.k>2||!w.o||w===x.e)continue;let S=e.proj(w,y,c,h),M=Math.abs((S.x-c)*m+(S.z-h)*g);S.dx*x.dx+S.dz*x.dz>-.85||S.d>30||M>6||(!_||S.d<_.d)&&(_=S)}return _?[(x.x+_.x)/2,(x.z+_.z)/2]:[x.x,x.z]});for(let c=0;c<9;c++)a=a.map((h,u)=>{let d=0,f=0,p=0,m=Math.min(4,u,a.length-1-u);for(let g=u-m;g<=u+m;g++)d+=a[g][0],f+=a[g][1],p++;return[d/p,f/p]});this.l=o(a),this.len=(this.l.length-1)*Oi}way(t,e){let n=this.W,s=new Map,r=new Map,o=new Map,a=c=>Math.hypot(n.nodes[c].x-e.x,n.nodes[c].z-e.z),l=(c,h,u)=>{h<(s.get(c)??1e9)&&(s.set(c,h),r.set(c,u),o.set(c,h+a(c)))};l(t.e.a,t.s,null),l(t.e.b,t.e.len-t.s,null);for(let c=0;c<9e3&&o.size;c++){let h=-1,u=1e9;for(let[d,f]of o)f<u&&(u=f,h=d);if(o.delete(h),h===e.e.a||h===e.e.b){let d=[[e.x,e.z]];for(let f=h;;){let p=r.get(f);if(d.push([n.nodes[f].x,n.nodes[f].z]),!p)break;let m=p[1],g=[...Array(m.N).keys()].map(x=>[m.x[x],m.z[x]]);m.a===f?d.push(...g):d.push(...g.reverse()),f=p[0]}return d.push([t.x,t.z]),d.reverse()}for(let d of n.nodes[h].e)d.k<=3&&l(d.a===h?d.b:d.a,s.get(h)+d.len*[1,1,1.25,2.2][d.k],[h,d])}return null}at(t,e=0){let n=this.l,s=Math.max(0,Math.min(this.len-.01,t))/Oi,r=Math.floor(s),o=s-r,a=f=>{let p=n[Math.max(0,f-1)],m=n[Math.min(n.length-1,f+1)],g=Math.hypot(m[0]-p[0],m[1]-p[1])||1;return[(m[0]-p[0])/g,(m[1]-p[1])/g]},l=a(r),c=a(r+1),h=Mo(l[0],c[0],o),u=Mo(l[1],c[1],o),d=Math.hypot(h,u)||1;return h/=d,u/=d,[Mo(n[r][0],n[r+1][0],o)+u*e,Mo(n[r][1],n[r+1][1],o)-h*e,h,u]}stations(t){let e=this.W;this.stn=t.map(n=>{let s=0,r=1e9;this.l.forEach((u,d)=>{let f=Math.hypot(u[0]-n.x,u[1]-n.z);f<r&&(r=f,s=d*Oi)}),s=Math.max(xi/2+45,Math.min(this.len-xi/2-45,s));let o=null;for(let u=-240;u<=240;u+=10){let d=s+u;if(d<xi/2+40||d>this.len-xi/2-40)continue;let f=this.at(d),p=this.at(d-30),m=this.at(d+30),g=Math.abs(u)*.02+(1-(p[2]*m[2]+p[3]*m[3]))*900;for(let _=-28;_<=28;_+=7)for(let w of[-7,7]){let y=e.hit(f[0]+f[2]*_+f[3]*w,f[1]+f[3]*_-f[2]*w,1.5,ce-3);y&&!y[3]&&(g+=6)}let x=this.tower(f);g+=x?Math.abs(x.o)*.12:60,(!o||g<o.sc)&&(o={sc:g,s:d,m:f,t:x})}let{s:a,m:l,t:c}=o,h={id:n.id,hi:n.hi.split(",")[0],en:n.en.split(",")[0],s:a,m:l,h:Math.atan2(l[2],l[3]),t:c};return c?(e.solid(c.x,c.z,2.9),e.open.push([c.x,c.z,9]),h.x=c.fx,h.z=c.fz):(h.x=l[0]+l[3]*9,h.z=l[1]-l[2]*9),h}).sort((n,s)=>n.s-s.s)}tower(t){let e=this.W;for(let n=9.5;n<=25;n+=1.5)for(let s of[0,8,-8,16,-16,24,-24])for(let r of[1,-1]){let o=t[0]+t[2]*s+t[3]*n*r,a=t[1]+t[3]*s-t[2]*n*r;if(e.hit(o,a,3.3)||e.inWater(o,a))continue;let l=!0;for(let[c,h]of e.near(o,a,14))if(e.proj(c,h,o,a).d<c.w/2+3){l=!1;break}if(l)return{x:o,z:a,u:s,o:n*r,fx:o+t[2]*4.6,fz:a+t[3]*4.6}}return null}boards(){let t=this.stn.length,e=document.createElement("canvas"),n=Pe.v?.5:1,s=1024*n,r=100*n;e.width=s,e.height=r*(t+1);let o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle";let a=(c,h,u,d)=>{o.fillStyle=d,o.fillRect(0,c*r,s,r),o.fillStyle="#f08a24",o.fillRect(0,c*r+r*.9,s,r*.1),o.fillStyle="#fff",o.font=`700 ${46*n}px ${u0}`,o.fillText(h,s/2,c*r+r*.32,s*.95),o.font=`600 ${27*n}px ${u0}`,o.fillText(u,s/2,c*r+r*.71,s*.95)};this.stn.forEach((c,h)=>a(h,c.hi,c.en,Zf)),a(t,"\u092E\u0947\u091F\u094D\u0930\u094B","Imagined metro","#b3401c");let l=new pi(e);l.colorSpace=vn,l.anisotropy=4,this.ink=new fn({map:l,color:14540253}),this.rows=t+1}sign(t,e,n,s,r,o,a,l){let c=Math.cos(l),h=Math.sin(l),u=1-(e+1)/this.rows,d=1-e/this.rows,f=t.p.length/3;for(let[p,m]of[[-1,0],[1,0],[1,1],[-1,1]])t.p.push(n+c*p*o/2,s+m*a,r-h*p*o/2),t.u.push((p+1)/2,m?d:u);t.i.push(f,f+1,f+2,f,f+2,f+3)}clear(){let t=this.W,e=t.b;for(let n=0;n<=this.len;n+=Oi){let[s,r]=this.at(n),o=this.stn.some(a=>Math.abs(a.s-n)<xi/2+12)?9.5:5.5;for(let a=Math.floor((s-o)/25);a<=Math.floor((s+o)/25);a++)for(let l=Math.floor((r-o)/25);l<=Math.floor((r+o)/25);l++)for(let c of t.cell(a,l)||[]){if(t.bh(c)<ce-3.2)continue;let h=s-e.x[c],u=r-e.z[c],d=Math.abs(h*e.c[c]+u*e.s[c]),f=Math.abs(u*e.c[c]-h*e.s[c]);if(d<e.w[c]+o&&f<e.d[c]+o)for(;e.f[c]>1&&t.bh(c)>=ce-3.2;)e.f[c]--}}}pier(t){if(this.piers.has(t))return this.piers.get(t);let e=this.W,n=(r,o)=>{if(e.inWater(r,o)||e.hit(r,o,.8))return!1;for(let[a,l]of e.near(r,o,16))if(e.proj(a,l,r,o).d<a.w/2+.75)return!1;return!0},s=null;for(let r of[0,5,-5,9,-9]){let o=this.at(t*30+15+r),a=d=>[o[0]+o[3]*d,o[1]-o[2]*d],l=d=>n(...a(d)),c=null;for(let d of[0,.8,-.8,1.6,-1.6,2.4,-2.4])if(l(d)){c=d;break}if(c!==null){s={q:o,o:[c]};break}let h=null,u=null;for(let d=3;d<=19&&(h===null||u===null);d++)h===null&&l(d)&&(h=d),u===null&&l(-d)&&(u=-d);h!==null&&u!==null&&(!s||h-u<s.o[0]-s.o[1])&&(s={q:o,o:[h,u]})}if(s)for(let r of s.o)e.solid(s.q[0]+s.q[3]*r,s.q[1]-s.q[2]*r,.85);return this.piers.set(t,s),s}build(t){let e=new ee,n=L("#b9b6ad"),s=L("#a29f97"),r=L("#77756f"),o=L("#5b4636"),a=L("#c9ccd0"),l=L(Zf),c=t*Ah*Oi/2,h=Math.min(this.len,c+Ah*Oi/2),u=[];for(let x=c;x<h+.01;x+=Oi/2*(Pe.v?2:1))u.push(this.at(x));let d=(x,_,w,y,S)=>{for(let M=0;M+1<u.length;M++){let v=u[M],b=u[M+1],A=(E,I,N)=>[E[0]+E[3]*I,N,E[1]-E[2]*I];e.quad(A(v,x,_),A(b,x,_),A(b,w,y),A(v,w,y),S)}},f=ce-1.7;d(2.3,f,-2.3,f,r),d(Nn,ce-.35,2.3,f,s),d(-2.3,f,-Nn,ce-.35,s),d(Nn,ce+.75,Nn,ce-.35,n),d(-Nn,ce-.35,-Nn,ce+.75,n),d(Nn-.25,ce,Nn-.25,ce+.75,s),d(-Nn+.25,ce+.75,-Nn+.25,ce,s),d(Nn-.25,ce+.75,Nn,ce+.75,n),d(-Nn,ce+.75,-Nn+.25,ce+.75,n),d(-Nn+.25,ce,Nn-.25,ce,r);for(let x of[-Rh,Rh]){d(x-.95,ce+.04,x+.95,ce+.04,o);for(let _ of[-.75,.75])d(x+_-.06,ce+.13,x+_+.06,ce+.13,a)}for(let x=Math.ceil((c-15)/30);x*30+15<h;x++){let _=this.pier(x);if(!_)continue;let[w,y,S,M]=_.q,v=Math.atan2(S,M);if(_.o.length===1){let b=_.o[0],A=w+M*b,E=y-S*b;e.cyl(A,0,E,.8,f-1.5,n,Pe.v?8:12),e.box(A,0,E,2,.5,2,s,v),e.box(w+M*b/2,f-1.5,y-S*b/2,2.4+Math.abs(b),1.5,1.7,n,v),e.box(w,f-.5,y,5.4,.5,1.7,n,v)}else{for(let A of _.o)e.cyl(w+M*A,0,y-S*A,.72,f-1.4,n,Pe.v?8:12);let b=(_.o[0]+_.o[1])/2;e.box(w+M*b,f-1.4,y-S*b,_.o[0]-_.o[1]+1.7,1.4,1.6,n,v)}}let p={p:[],u:[],i:[]};this.stn.forEach((x,_)=>{x.s>=c&&x.s<c+Ah*Oi/2&&this.station(e,p,x,_,l)});let m=new re(e.geo(),this.W.plain);m.castShadow=m.receiveShadow=this.W.q.shadow>0;let g=new Mn;if(g.add(m),p.i.length){let x=new Ee;x.setAttribute("position",new ue(p.p,3)),x.setAttribute("uv",new ue(p.u,2)),x.setIndex(p.i),g.add(new re(x,this.ink))}return this.scene.add(g),g}station(t,e,n,s,r){let[o,a,l,c]=n.m,h=n.h,u=(S,M)=>[o+l*S+c*M,a+c*S-l*M],d=L("#d5d1c6"),f=L("#b4b0a6"),p=L("#c9b48c"),m=L("#f0c22e"),g=L("#dfe6e8"),x=L("#5d6a70"),_=L("#35535c"),w=ce+5.6,y=(S,M,v,b,A,E,I,N=1)=>{let[D,z]=u(S,v);t.box(D,M,z,b,A,E,I,h,N,1,!0)};for(let S of[-1,1]){y(0,ce-.5,S*6.05,3.7,1.35,xi,f),y(0,ce+.85,S*6.05,3.7,.08,xi,p),y(0,ce+.93,S*4.55,.4,.03,xi,m),y(0,ce+.9,S*7.95,.18,1.15,xi,d),y(0,ce+2.05,S*7.95,.24,.12,xi,r);for(let M=-24;M<=24;M+=12)y(M,ce+.9,S*7.4,.3,4.7,.3,x),M!==0&&y(M+6,ce+.93,S*7,.7,.45,2.4,r);for(let M=-21;M<=21;M+=21){let[v,b]=u(M,S*7.84);this.sign(e,s,v,ce+2.35,b,9,.9,h+(S>0?-Math.PI/2:Math.PI/2));let[A,E]=u(M,S*8.1);this.sign(e,s,A,ce+2.35,E,9,.9,h+(S>0?Math.PI/2:-Math.PI/2)),y(M,ce+2.3,S*7.97,.16,1,9.2,x)}}{let S=(b,A,E)=>{let[I,N]=u(b,A);return[I,E,N]},M=xi/2+2,v=[[8.8,w-.5],[5,w+.7],[0,w+1.2],[-5,w+.7],[-8.8,w-.5]];for(let b=0;b<4;b++){let[A,E]=v[b],[I,N]=v[b+1],D=b===0||b===3?r:g;t.quad(S(-M,A,E),S(M,A,E),S(M,I,N),S(-M,I,N),D),t.quad(S(-M,I,N-.12),S(M,I,N-.12),S(M,A,E-.12),S(-M,A,E-.12),g)}for(let b=-24;b<=24;b+=12)y(b,w-.35,0,15,.3,.3,x)}for(let S of[-1,1]){let[M,v]=u(S*(xi/2+2.05),0);this.sign(e,s,M,w-.5,v,9.4,1.15,h+(S>0?0:Math.PI))}if(n.t){let{u:S,o:M}=n.t,v=Math.sign(M);y(S,0,M,5,ce+4,5,_);for(let[A,E]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])y(S+A,0,M+E,.5,ce+4.1,.5,d);for(let A=3.6;A<ce+3;A+=3.1)y(S,A,M,5.2,.35,5.2,d);y(S,ce+4.05,M,5.8,.3,5.8,r);let b=Math.abs(M)-2.4-7.8;if(b>0){y(S,ce+.4,v*(7.8+b/2),b+.3,.5,3,f);for(let A of[-1.5,1.5])y(S+A,ce+.9,v*(7.8+b/2),b+.3,1.1,.1,r);y(S,ce+3.4,v*(7.8+b/2),b+.4,.2,3.4,r)}y(S+2.55,0,M,2.6,2.7,.15,L("#141c20")),y(S+3.3,2.9,M,4.4,.16,1.8,r);for(let A of[1,-1]){let[E,I]=u(S+A*2.68,M);this.sign(e,this.rows-1,E,3.7,I,4.6,1.5,h+(A>0?0:Math.PI))}}}near(t,e,n=!1){let s=this.W.q.view+60,r=Ah*Oi/2,o=Math.ceil(this.len/r),a=null;for(let l=0;l<o;l++){let c=this.at((l+.5)*r),h=Math.hypot(c[0]-t,c[1]-e)-r/2,u=this.segs.get(l);u?h>s+120&&(this.scene.remove(u),u.traverse(d=>d.geometry?.dispose()),this.segs.delete(l)):h<s&&(n?this.segs.set(l,this.build(l)):(!a||h<a[0])&&(a=[h,l]))}a&&this.segs.set(a[1],this.build(a[1]))}drive(t,e){if(t.wait>0){t.wait-=e,t.wait<=0&&(t.i+=t.dir,this.stn[t.i]||(t.dir*=-1,t.i+=t.dir*2));return}let n=this.stn[t.i].s,s=(n-t.s)*t.dir,r=Math.min(NM,Math.sqrt(Math.max(0,2*$f*.8*(s-.05))));t.v+=Math.max(-$f*1.6*e,Math.min($f*e,r-t.v)),t.s+=t.v*e*t.dir,s<.5&&(t.s=n,t.v=0,t.wait=t.hold||4,t.here=t.i)}update(t,e){if(t)for(let a of this.trains)this.drive(a,t);let n=this.o,s=0,r=0,o=this.W.q.view+40;for(let a of this.trains){let l=this.at(a.s),c=Math.hypot(l[0]-e.x,l[1]-e.z)<o;for(let h of[1,0,-1]){let u=this.at(a.s+h*h0*a.dir,Rh*a.dir);n.position.set(u[0],c?ce+.1:-80,u[1]),n.rotation.set(0,Math.atan2(u[2],u[3])+(h*a.dir<0?Math.PI:0),0),n.updateMatrix(),h?this.cab.setMatrixAt(s++,n.matrix):this.mid.setMatrixAt(r++,n.matrix)}}this.cab.instanceMatrix.needsUpdate=this.mid.instanceMatrix.needsUpdate=!0}pos(t,e=0){let n=this.at(t.s+e*t.dir,Rh*t.dir);return[n[0],ce+.1,n[1],Math.atan2(n[2]*t.dir,n[3]*t.dir)]}stand(t,e){let[n,s,r,o]=this.stn[t].m;return[n+o*5.4*e,ce+.93,s-r*5.4*e]}call(t,e){let n=this.stn[t].s,s=this.trains.filter(a=>a.dir===e),r=a=>(n-a.s)*e,o=s.find(a=>a.here===t&&a.wait>1);return o?(o.wait=Math.max(o.wait,5),o):(o=s.filter(a=>r(a)>40&&r(a)<420).sort((a,l)=>r(a)-r(l))[0]||s.sort((a,l)=>Math.abs(r(l))-Math.abs(r(a)))[0],r(o)>40&&r(o)<420||(o.s=Math.max(20,Math.min(this.len-20,n-e*300)),o.v=22),o.i=t,o.wait=0,o.here=-1,o)}close(t,e,n){let s=-1,r=n;return this.stn.forEach((o,a)=>{let l=Math.hypot(o.x-t,o.z-e);l<r&&(r=l,s=a)}),s}};var Ih=class{constructor(t,e){let n=new ee;n.cyl(-.05,0,0,.42,.1,L("#ffc21f"),18,"x"),n.cyl(-.062,0,0,.3,.124,L("#ffe27a"),14,"x"),this.w=t,this.n=36,this.a=[],this.t=0,this.o=new Oe,this.m=new tn(n.geo(),new Ae({vertexColors:!0,emissive:16752640,emissiveIntensity:.4}),this.n),this.m.frustumCulled=!1,e.add(this.m)}update(t,e,n,s,r){this.t-=t;for(let a=this.a.length-1;a>=0;a--){let l=this.a[a],c=Math.hypot(l.x-e.x,l.z-e.z);c>190?this.a.splice(a,1):c<(e.onFoot?1.2:e.S.hw+1.1)&&Math.abs(l.y-e.y)<2.5&&(this.a.splice(a,1),r(l))}if(this.t<0&&this.a.length<=this.n-6){this.t=.5;let a=e.h+(Math.random()-.5)*2.6,l=55+Math.random()*90,c=this.w.nearest(e.x+Math.sin(a)*l,e.z+Math.cos(a)*l,40,5);if(c&&!c.e.br&&c.e.len>50&&c.e.w>4&&!this.a.some(h=>Math.hypot(h.x-c.x,h.z-c.z)<60)){let h=Math.max(12,Math.min(c.e.len-42,c.s)),u=c.e.o?0:c.e.w/4;for(let d=0;d<6;d++){let f=s(c.e,1,h+d*5,u);this.a.push({x:f[0],z:f[1],y:f[4]})}}}let o=this.o;this.a.forEach((a,l)=>{o.position.set(a.x,a.y+.95+Math.sin(n*3+l)*.08,a.z),o.rotation.y=n*3+l*.4,o.updateMatrix(),this.m.setMatrixAt(l,o.matrix)}),this.m.count=this.a.length,this.m.instanceMatrix.needsUpdate=!0}},Ph=class{constructor(t,e=16){let n=[],s=[],r=[];for(let a=0;a<e;a++)for(let l of[[[0,0,.3,0],[0,0,-.25,0],[.62,.02,-.1,1]],[[0,0,-.25,0],[0,0,.3,0],[-.62,.02,-.1,1]],[[-.05,0,-.2,0],[.05,0,-.2,0],[0,.02,-.5,0]]])for(let c of l)n.push(c[0],c[1],c[2]),s.push(c[3]),r.push(a);let o=new Ee;o.setAttribute("position",new ue(n,3)),o.setAttribute("w",new ue(s,1)),o.setAttribute("k",new ue(r,1)),this.c=new H,this.m=new re(o,new en({side:rn,uniforms:{time:Jt.time,night:Jt.night,c:{value:this.c},hor:Jt.hor},vertexShader:"attribute float w, k; uniform float time; uniform vec3 c; varying float d; void main(){ float r = 26. + mod(k * 7.3, 17.), a = time * (.26 + mod(k, 3.) * .012) + k * .23, g = sin(time * .4 + k); vec3 p = position * 1.15; p.y += w * (.12 + .5 * sin(time * 9. + k * 1.9) * smoothstep(-.4, .3, g)); float h = -a, s = sin(h), q = cos(h); p.xz = vec2(p.x * q + p.z * s, -p.x * s + p.z * q); vec3 o = c + vec3(cos(a) * r, 19. + mod(k * 3.7, 8.) + g * 1.5, sin(a) * r) ; vec4 m = viewMatrix * vec4(o + p, 1.); d = clamp(-m.z / 260., 0., 1.); gl_Position = projectionMatrix * m; }",fragmentShader:`uniform vec3 hor; varying float d; void main(){ gl_FragColor = vec4(mix(vec3(.05, .05, .06), hor, d * .8), 1.);
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,t.add(this.m),this.t=0}update(t,e){this.m.visible=Jt.night.value<.5&&!Jt.wet.value;let n=this.c;Math.hypot(n.x-e.x,n.z-e.z)>150?n.set(e.x+Math.sin(e.h)*70,0,e.z+Math.cos(e.h)*70):(n.x+=(e.x+Math.sin(e.h)*45-n.x)*t*.05,n.z+=(e.z+Math.cos(e.h)*45-n.z)*t*.05)}},Lh=class{constructor(t,e=260){this.n=e,this.i=0,this.last=[];let n=this.g=new Ee,s=[];for(let r=0;r<e;r++)s.push(r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2);n.setAttribute("position",new He(new Float32Array(e*12),3)),n.setIndex(s),this.m=new re(n,new fn({color:789258,transparent:!0,opacity:.42,depthWrite:!1,side:rn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}update(t){if(!(t.slip>.28)||t.onFoot||t.off){this.last.length=0;return}let e=Math.sin(t.h),n=Math.cos(t.h),s=-t.S.wb/2,r=this.g.attributes.position,o=0;for(let a of t.S.track?[t.S.track,-t.S.track]:[0]){let l=t.x+e*s+n*a,c=t.z+n*s-e*a,h=this.last[o];if(h){let u=l-h[0],d=c-h[1],f=Math.hypot(u,d);if(f<.35){o++;continue}if(f<4){let p=d/f*.09,m=-u/f*.09,g=this.i*4,x=t.y+.2,_=h[2]||[h[0]+p,h[3],h[1]+m,h[0]-p,h[3],h[1]-m],w=[l+p,x,c+m,l-p,x,c-m];r.array.set(_,g*3),r.array.set(w,g*3+6),this.i=(this.i+1)%this.n,r.needsUpdate=!0,this.last[o++]=[l,c,w,x];continue}}this.last[o++]=[l,c,null,t.y+.2]}}},Dh=class{constructor(t,e,n){let s=new ee,r=L("#7d7a3c"),o=L("#c3b56e");for(let h=0;h<7;h++){let u=h*.9,d=.05+h%3*.06,f=.22+h%4*.07,p=Math.sin(u)*d,m=Math.cos(u)*d,g=Math.cos(u)*.035,x=-Math.sin(u)*.035;s.quad([p-g,0,m-x],[p+g,0,m+x],[p*2.4+g*.2,f,m*2.4+x*.2],[p*2.4-g*.2,f,m*2.4-x*.2],h%2?r:o,[0,1,0])}let a=new ee;a.ball(0,.02,0,.16,.1,.13,L("#a89c86"),L("#7c7264"),6,4),a.ball(.24,.01,.1,.08,.05,.07,L("#9a8f7b"),L("#7c7264"),5,3);let l=new Ae({vertexColors:!0,side:rn});Pe.v||(l.onBeforeCompile=h=>{h.uniforms.time=Jt.time,h.vertexShader=h.vertexShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3; transformed.x += position.y * position.y * sin(time * 1.9 + ph) * .55; transformed.z += position.y * position.y * cos(time * 1.4 + ph) * .3;`)}),this.w=t,this.n=n,this.c=new Map,this.q=[],this.o=new Oe,this.k=null;let c=(h,u)=>{let d=new tn(h,u,n);return d.count=0,d.frustumCulled=!1,e.add(d),d};this.g=c(s.geo(),l),this.s=c(a.geo(),new Ae({vertexColors:!0})),this.big=t.places.filter(h=>h.kind==="big"),this.isl=t.places.filter(h=>["gol","jai"].includes(h.id))}update(t,e){let s=Pe.v?10:15,r=Math.floor(t/2.6),o=Math.floor(e/2.6),a=r+","+o;if(a!==this.k){this.k=a;for(let[u,d]of this.c)(Math.abs(d.i-r)>s||Math.abs(d.j-o)>s)&&this.c.delete(u);this.q.length=0;for(let u=-s;u<=s;u++)for(let d=-s;d<=s;d++){let f=(r+u)*65536+o+d;u*u+d*d<=s*s&&!this.c.has(f)&&this.q.push([f,r+u,o+d])}this.dirty=1}if(this.q.length){for(let u=0;u<(Pe.v?24:70)&&this.q.length;u++){let[d,f,p]=this.q.pop(),m=y=>{let S=Math.sin(f*127.1+p*311.7+y*74.7)*43758.5453;return S-Math.floor(S)},g=(f+m(1))*2.6,x=(p+m(2))*2.6,_=Math.sin(g*.11)+Math.cos(x*.13+g*.05),w={i:f,j:p,x:g,z:x,a:m(3)*6.28,s:0,t:0};m(4)<.44+_*.3&&this.w.free(g,x,.4,3.3)&&!this.big.some(y=>Math.hypot(y.x-g,y.z-x)<34)&&!this.isl.some(y=>Math.hypot(y.x-g,y.z-x)<12)&&(w.s=.9+m(5)*1.3,w.t=m(6)<.82?1:2),this.c.set(d,w)}this.dirty=1}if(!this.dirty)return;this.dirty=0;let l=this.o,c=0,h=0;for(let u of this.c.values())!u.t||(u.t===1?c:h)>=this.n||(l.position.set(u.x,.02,u.z),l.rotation.y=u.a,l.scale.setScalar(u.s),l.updateMatrix(),u.t===1?this.g.setMatrixAt(c++,l.matrix):this.s.setMatrixAt(h++,l.matrix));this.g.count=c,this.s.count=h,this.g.instanceMatrix.needsUpdate=this.s.instanceMatrix.needsUpdate=!0}},Nh=class{constructor(t){let e=[],n=[],s=[],r=["#e4572e","#f3c62c","#2f6fae","#d8436a","#3f8f5f"].map(l=>L(l)),o=L("#fff6dc");for(let l=0;l<5;l++){let c=r[l],h=(u,d)=>{for(let f of u)e.push(...f),n.push(...d),s.push(l)};h([[0,1,0],[-.8,.1,0],[0,.1,.06]],c),h([[0,1,0],[0,.1,.06],[.8,.1,0]],o),h([[-.8,.1,0],[0,-.9,0],[0,.1,.06]],o),h([[0,.1,.06],[0,-.9,0],[.8,.1,0]],c);for(let u=0;u<4;u++)h([[-.12,-.95-u*.45,0],[.12,-.95-u*.45,0],[0,-1.3-u*.45,0]],u%2?o:c)}let a=new Ee;a.setAttribute("position",new ue(e,3)),a.setAttribute("c",new ue(n,3)),a.setAttribute("k",new ue(s,1)),this.c=new H,this.m=new re(a,new en({side:rn,uniforms:{time:Jt.time,c:{value:this.c},hor:Jt.hor},vertexShader:"attribute vec3 c; attribute float k; uniform float time; uniform vec3 hor; varying vec3 v; varying float d; void main(){ float t = time * .5 + k * 2.1, a = k * 1.257 + .5; vec3 p = position * 2.6; if (p.y < -2.4) p.x += sin(time * 5. + p.y * 1.6 + k) * .28; float r = sin(t * 1.7) * .45, q = cos(r), s = sin(r); p.xy = vec2(p.x * q - p.y * s, p.x * s + p.y * q); vec3 o = cc + vec3(cos(a) * (70. + k * 9.) + sin(t) * 7., 34. + k * 4. + sin(t * 1.3) * 3.5, sin(a) * (70. + k * 9.) + cos(t * .8) * 5.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec4 m = viewMatrix * vec4(o + right * p.x + vec3(0., p.y, 0.), 1.); v = c; d = clamp(-m.z / 320., 0., .7); gl_Position = projectionMatrix * m; }".replace("uniform vec3 hor;","uniform vec3 cc;"),fragmentShader:`uniform vec3 hor; varying vec3 v; varying float d; void main(){ gl_FragColor = vec4(mix(v, hor, d), 1.);
#include <colorspace_fragment>
}`})),this.m.material.uniforms.cc={value:this.c},delete this.m.material.uniforms.c,this.m.frustumCulled=!1,t.add(this.m)}update(t,e){this.m.visible=Jt.night.value<.3&&!Jt.wet.value;let n=190,s=(Math.floor(t/n)+.5)*n,r=(Math.floor(e/n)+.5)*n;(Math.abs(this.c.x-t)>n*.8||Math.abs(this.c.z-e)>n*.8)&&this.c.set(s,0,r)}};var oe=i=>document.querySelector(i),UM=document.documentElement.dataset.base||"./",Gi=new URLSearchParams(location.search),ed="https://belvoid.com/raipur",hi=matchMedia("(pointer: coarse)").matches||Gi.has("touch");hi&&document.body.classList.add("touch");var Kh={basic:{view:230,tex:0,shadow:0,trees:34,treeNear:32,traffic:9,peds:5,pr:1,rain:200},low:{view:300,tex:128,shadow:0,trees:60,treeNear:45,traffic:14,peds:8,pr:1.25},mid:{view:440,tex:256,shadow:1024,trees:95,treeNear:70,traffic:20,peds:14,lamp:1,pr:1.5,leaf:1,shine:1,detail:1,rain:900,post:hi?0:1},high:{view:760,tex:512,shadow:2048,trees:150,treeNear:130,traffic:34,peds:26,lamp:1,pr:hi?1.75:2,leaf:1,shine:1,detail:1,rain:1800,post:2}},fe={get(i,t){try{return JSON.parse(localStorage.getItem("raftaar_"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("raftaar_"+i,JSON.stringify(t))}catch{}}},he=Ua[Gi.get("city")]||Ua[fe.get("reg","")]||Ua.raipur,L0=he.id==="raipur"?"found":"found_"+he.id,D0=he.id==="raipur"?"best":"best_"+he.id,f0=he.id==="raipur"?"day":"day_"+he.id,d0=["high","mid","low","basic"],N0=i=>d0[Math.min(3,d0.indexOf(i)+1)],Un=Kh[Gi.get("q")]?Gi.get("q"):fe.get("q",null);Kh[Un]||(Un=hi?"low":"high");fe.get("run",null)===Un&&!Kh[Gi.get("q")]&&(Un=N0(Un),fe.set("q",Un)),Gi.has("test")||fe.set("run",Un);var Gn={...Kh[Un]};Pe.v=Un==="basic"?2:Un==="low"?1:0;var zr=()=>fe.set("run",null);addEventListener("pagehide",zr);document.addEventListener("visibilitychange",()=>{document.hidden&&zr()});async function zM(){let i=oe("#bar i"),t=document.documentElement.dataset.v,e=t?"?v="+t:"",n=["map.json","buildings.bin","roads.bin"],s=he.size.reduce((u,d)=>u+d),r=[0,0,0],o=async u=>{for(let d=0;;d++)try{return await a(u)}catch(f){if(d>3)throw f;await new Promise(p=>setTimeout(p,500*2**d))}},a=async u=>{let d=await fetch(`${UM}${he.dir}${u}${e}`);if(!d.ok)throw new Error(u+" "+d.status);let f=d.body?.getReader();if(!f)return d.arrayBuffer();let p=[],m=0;for(;;){let{done:x,value:_}=await f.read();if(x)break;p.push(_),m+=_.length,r[n.indexOf(u)]=m,i.style.width=5+80*Math.min(1,r.reduce((w,y)=>w+y)/s)+"%"}let g=new Uint8Array(m);m=0;for(let x of p)g.set(x,m),m+=x.length;return g.buffer},[l,c,h]=await Promise.all([...n.map(o),document.fonts.load('700 30px "Baloo 2"',"\u0930\u093E\u092F\u092A\u0941\u0930 A").catch(()=>{})]);return i.style.width="88%",await new Promise(u=>setTimeout(u,30)),[JSON.parse(new TextDecoder().decode(l)),c,h]}var U0=new Mh,p0=["\u0938\u094B\u092E\u093E\u0930\u0942","\u092C\u093F\u0938\u093E\u0932\u093F\u0915","\u0926\u0941\u0932\u093E\u0930\u0940","\u092B\u0941\u0932\u0917\u091C\u0930\u093E","\u0930\u092E\u094C\u0924\u0940\u0928","\u092E\u0928\u091F\u094B\u0930\u093E","\u092E\u0902\u0917\u0932\u0942"],yi=new Set(fe.get("own",["car"])),Mi=fe.get("cols",{car:"#eceae2"}),cs=fe.get("ups",{}),gn=fe.get("mine","car"),Vn=null,z0,Vh,Wh=new Eh(U0),Ze={a:0,p:.2,d:9},ki=null,Bi="car",Ne,Yt=null,Xh,nd,F0,O0,B0,k0,m0=0,g0=-9,En,Ke,Ht,bi,_t,T,Me,Ue=U0,De="title",Xe=0,ka=0,Je=0,za=0,Dr=1,Wn=0,Ao=0,oi=0;var Y=null,an=null,on=null,id=0,Zn=fe.get("cash",0),ui=new Set(fe.get(L0,[])),So=fe.get(D0,null),Nr,_i,hd,qh,Xa={m:"\u092C\u0941\u0927\u093E\u0930\u0942",f:"\u0938\u0941\u0915\u0935\u093E\u0930\u094B"},ln={g:"m",n:"",...fe.get("hero",{})};Xa[ln.g]||(ln.g="m");var Wa=()=>ln.n||Xa[ln.g],Hn={steer:0,gas:0,brake:0,hand:!1},$n={},Is={},Jf={crash(i,t){ka=Math.min(1,i*.06),Ue.crash(i),t==="cow"?(Ue.moo(),ge("\u0905\u0930\u0947! \u0917\u090A \u092E\u093E\u0924\u093E \u0939\u0947","Slow down for cows")):t==="vehicle"&&i>5?sd(.22+i*.02):t==="police"&&i>4?sd(.08):t==="water"&&ge("\u0906\u0918\u0942 \u0924\u0930\u093F\u092F\u093E \u0939\u0947!","Water ahead"),n2(i),Y?.type==="sawari"&&Y.on&&i>5&&(Y.fare=Math.max(10,Y.fare-5)),Y?.type==="rescue"&&Y.i&&i>4&&(Y.left-=4,ge("\u0927\u0940\u0930\u0947! \u092E\u0930\u0940\u091C \u0939\u0947","-4 s"))},scare(){Math.random()<.5&&OM(["\u090F \u092D\u0907\u092F\u093E!","\u0926\u0947\u0916 \u0915\u0947 \u0917\u093E!","\u0905\u0930\u0947 \u0926\u0926\u093E!","\u0927\u0940\u0930\u0947 \u091A\u0932\u0935!"][Math.random()*4|0])},honk(i,t){t<60&&Ue.horn(i.t)},siren(){ge("\u092A\u0941\u0932\u093F\u0938 \u092A\u093E\u091B\u0942 \u092A\u0930\u0947 \u0939\u0947!","Lose them or pay the challan")},edge(){ge("\u0928\u0915\u094D\u0938\u093E \u0938\u093F\u0930\u093E\u0917\u0947","The map ends here")}},Yh=-99,x0=-99,Co=()=>Ua[he.to];function FM(){let i=_t.sites.gateAt,t=vi("ghadi")?.tower;if(Math.hypot(T.x-i.x,T.z-i.z)<90&&(Xe-Yh>25&&ge(`${Co().hi} \u0915\u0947 \u0930\u0926\u094D\u0926\u093E`,`Drive through the gate to ${Co().en}`,3e3),Yh=Xe),!Y&&!T.onFoot&&_t.sites.through(T))return ud(1);t&&Math.hypot(T.x-t[0],T.z-t[1])<70&&(Xe-x0>90&&Ue.chime(),x0=Xe)}function ud(i){if(Io)return;Io=!0,fe.set("reg",he.to);try{i&&(sessionStorage.go=JSON.stringify([T.type,T.col,Math.max(0,T.vf||0),bi.name]))}catch{}zr(),Ue.win(),oe("#load p").textContent=`${Co().hi} \u091C\u093E\u0935\u0924 \u0939\u0928\u2026 On the way to ${Co().en}`,oe("#bar i").style.width="0",document.body.classList.remove("ready");let t=new URL(location.href);t.searchParams.has("city")&&t.searchParams.set("city",he.to),setTimeout(()=>{t.href===location.href?location.reload():location.replace(t.href)},350)}function sd(i){let t=Math.floor(T.heat);T.heat=Math.min(3,T.heat+i),Math.floor(T.heat)>t&&Ue.tick()}var v0;function ge(i,t="",e=2300){let n=oe("#toast");n.querySelector("b").textContent=i,n.querySelector("span").textContent=t,n.classList.toggle("mid",e<1e3),n.classList.add("on"),clearTimeout(v0),v0=setTimeout(()=>n.classList.remove("on"),hi?Math.min(e,1900):e)}var _0;function OM(i){let t=oe("#bubble");t.textContent=i,t.classList.add("on"),clearTimeout(_0),_0=setTimeout(()=>t.classList.remove("on"),900)}function ai(i){Zn=Math.max(0,Zn+i),fe.set("cash",Zn);let t=oe("#cash");t.textContent="\u20B9"+Zn.toLocaleString("en-IN"),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}var wo=oe("#mini"),Vt=wo.getContext("2d"),Ha=document.createElement("canvas"),Es=420;Ha.width=Ha.height=Pe.v?640:1024;var bo=null;function H0(i,t,e,n,s,r){let o=u=>(u-e)*t,a=u=>(u-n)*t,l=u=>{let d=1e9,f=-1e9,p=1e9,m=-1e9;for(let g=0;g<u.length;g+=2)d=Math.min(d,u[g]),f=Math.max(f,u[g]),p=Math.min(p,u[g+1]),m=Math.max(m,u[g+1]);return f<e||d>s||m<n||p>r},c=[[],[],[],[],[],[]];for(let u of s-e<3e3?_t.within(e,n,s,r):_t.edges)c[Math.min(5,u.k)].push(u);i.fillStyle="#e9dcc2",i.fillRect(0,0,(s-e)*t,(r-n)*t);let h=u=>{i.beginPath();for(let d of u){for(let f=0;f<d.length;f+=2)f?i.lineTo(o(d[f]),a(d[f+1])):i.moveTo(o(d[f]),a(d[f+1]));i.closePath()}i.fill("evenodd")};for(let u of _t.green)l(u.r[0])||(i.fillStyle=["#a9c77c","#d8cf94","#ddd3a6"][u.k],h(u.r));i.fillStyle="#6fb0cf";for(let u of _t.water)l(u.r[0])||h(u.r);i.strokeStyle="#7b6d60",i.lineWidth=Math.max(1,3*t),i.setLineDash([4,3]);for(let u of _t.map.rail){i.beginPath();for(let d=0;d<u.length;d+=2)i.lineTo(o(u[d]/5),a(u[d+1]/5));i.stroke()}i.setLineDash([]),i.lineCap=i.lineJoin="round";for(let u of[0,1])for(let d of[5,4,3,2,1,0]){if(!u&&d>3&&t<.3)continue;i.beginPath();for(let p of c[d])p.trace(i,o,a);let f=[12,12,10,8,5,4.4][d]*t;u?(i.strokeStyle=d<=1?"#f2b134":d<=3?"#fff6e0":"#fbf5e8",i.lineWidth=Math.max(d>3?.5:1,f)):(i.strokeStyle="#a08a68",i.lineWidth=Math.max(d>3?.5:1,f)+(d>3?t<.3?0:1.2:1.6)),i.stroke()}}function BM(){let i=wo.width,t=T.speed>15?.9:1.25,e=devicePixelRatio>1?1.4:1;Vt.save(),Vt.clearRect(0,0,i,i),Vt.beginPath(),Vt.arc(i/2,i/2,i/2,0,7),Vt.clip(),Vt.fillStyle="#cdbd9b",Vt.fillRect(0,0,i,i),Vt.translate(i/2,i*.62),Vt.rotate(Je+Math.PI);let n=t*e/1.15;Vt.scale(n,n),(!bo||Math.hypot(bo[0]-T.x,bo[1]-T.z)>190)&&(bo=[T.x,T.z],H0(Ha.getContext("2d"),Ha.width/2/Es,T.x-Es,T.z-Es,T.x+Es,T.z+Es)),Vt.drawImage(Ha,bo[0]-Es-T.x,bo[1]-Es-T.z,2*Es,2*Es);{Vt.strokeStyle="#12707a",Vt.lineWidth=4,Vt.lineJoin="round",Vt.beginPath();let o=0;for(let a of Ne.l){let l=a[0]-T.x,c=a[1]-T.z;if(Math.abs(l)>260||Math.abs(c)>260){o=0;continue}o?Vt.lineTo(l,c):Vt.moveTo(l,c),o=1}Vt.stroke()}if(on){Vt.strokeStyle="#7a1fd0",Vt.lineWidth=7,Vt.lineJoin=Vt.lineCap="round",Vt.beginPath();for(let o of on)Vt.lineTo(o[0]-T.x,o[1]-T.z);Vt.stroke()}let s=(o,a,l,c)=>{Vt.fillStyle=l,Vt.strokeStyle="#fff",Vt.lineWidth=1.6,Vt.beginPath(),Vt.arc(o-T.x,a-T.z,c,0,7),Vt.fill(),Vt.stroke()};for(let o of _t.places)Math.hypot(o.x-T.x,o.z-T.z)<200&&s(o.x,o.z,ui.has(o.id)?"#1f8a4d":o.old?"#ffb81c":"#e4572e",5);for(let o of Ne.stn)Math.hypot(o.x-T.x,o.z-T.z)<200&&(Vt.fillStyle="#12707a",Vt.strokeStyle="#fff",Vt.lineWidth=1.6,Vt.fillRect(o.x-T.x-6,o.z-T.z-6,12,12),Vt.strokeRect(o.x-T.x-6,o.z-T.z-6,12,12));for(let o of Me.cops)s(o.x,o.z,Math.floor(Xe*5)%2?"#e02020":"#2050e0",5);Vt.restore(),Vt.save();let r=Ur();if(r){let o=r.x-T.x,a=r.z-T.z,l=Je+Math.PI,c=Math.cos(l),h=Math.sin(l),u=(o*c-a*h)*n,d=(o*h+a*c)*n+i*.12,f=Math.hypot(u,d),p=i/2-9;f>p&&(u*=p/f,d*=p/f),Vt.fillStyle="#7a1fd0",Vt.strokeStyle="#fff",Vt.lineWidth=2.5,Vt.beginPath(),Vt.arc(i/2+u,i/2+d,7,0,7),Vt.fill(),Vt.stroke()}Vt.translate(i/2,i*.62),Vt.rotate(-(T.h-Je)),Vt.fillStyle="#c1121f",Vt.strokeStyle="#fff",Vt.lineWidth=2,Vt.beginPath(),Vt.moveTo(0,-10),Vt.lineTo(7,8),Vt.lineTo(0,4),Vt.lineTo(-7,8),Vt.closePath(),Vt.fill(),Vt.stroke(),Vt.restore()}var Ur=()=>Y?Y.stops[Y.i]:an;function ir(){let i=Ur();on=i?Me.route(T.x,T.z,i.x,i.z,T.y):null,id=1.5}var Vi=i=>{let t=_t.nearest(i.rx??i.x,i.rz??i.z,80,i.id&&i.id!=="gol"?4:9)||_t.nearest(i.x,i.z,200);return{x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz,name:i.hi||"",en:i.en||"",w:t.e.w}},vi=i=>_t.places.find(t=>t.id===i);function kM(){let i=Y&&(Y.type==="sawari"&&!Y.on||Y.type==="rescue"&&!Y.i||Y.type==="poha")?Y.stops[Y.i]:null;if(T.guest&&(T.guest.visible=Y?.type==="sawari"&&!!Y.on),!i){Me.hail=null;return}if(Me.hail?.g!==i){let e=_t.nearest(i.x,i.z,30,5)||{dx:0,dz:1,e:{w:5}},n=(e.e.w||5)/2+.7,s=1;_t.hit(i.x+e.dz*n,i.z-e.dx*n,.4)&&(s=-1),Me.hail={g:i,k:Y.i%3,c:["#e8b53a","#d9482b","#c04a8a"][Y.i%3],ph:0,sv:0,jump:0,x:i.x+e.dz*n*s,z:i.z-e.dx*n*s,h:0}}let t=Me.hail;t.h=Math.atan2(T.x-t.x,T.z-t.z)}function rd(i,t){let e=null;for(let n=0;n<9;n++){let s=G0(T,i,t);if(s.len=Hi(T,s),(!e||s.len<e.len)&&(e=s),s.len>60&&s.len<260)break}return e}function G0(i,t,e){for(let n=0;n<60;n++){let s=Math.random()*6.283,r=t+Math.random()*(e-t),o=_t.nearest(i.x+Math.sin(s)*r,i.z+Math.cos(s)*r,40,5);if(o&&!o.e.br&&o.e.w>4.5&&o.e.len>20)return{x:o.x,z:o.z,name:o.e.n||"",en:"",w:o.e.w}}return Vi(_t.hub)}function HM(i){if(i.id!=="gol"&&i.id!=="jai")return Vi(i);let t=null;for(let r of new Set([..._t.near(i.x,i.z,40)].map(o=>o[0])))if(!r.br&&r.len>45)for(let o of[0,1]){if(o&&r.o)continue;let a=o?0:r.N-1,l=Math.hypot(r.x[a]-i.x,r.z[a]-i.z);l<(i.id==="gol"?26:19)&&(!t||r.k*100+l<t[0])&&(t=[r.k*100+l,r,o])}if(!t)return Vi(i);let[,e,n]=t,s=Me.path(e,n?-1:1,e.len-34,0);return{x:s[0],z:s[1],e,dx:s[2],dz:s[3],w:e.w}}function li(i,t,e){Yt=null;let n=i.id?HM(i):i,s=n.e,r=s.o?0:s.w/4,o=Math.atan2(n.dx,n.dz);T.enter(t||(T.onFoot?gn:T.type),e||(T.onFoot?Mi[gn]:T.col),n.x+n.dz*r,n.z-n.dx*r,o,0),T.heat=0,Me.cops.length=0,Me.a.length=0,Me.peds.length=0,Me.fresh=Gn.traffic,Je=o;for(let a=0;a<40&&_t.update(T.x,T.z,4);a++);Ne.near(T.x,T.z,!0),qa()}var Hi=(i,t)=>{let e=Me.route(i.x,i.z,t.x,t.z),n=0;if(e)for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n||Math.hypot(i.x-t.x,i.z-t.z)*1.4},Kf={poha:()=>{li(_t.hub,"bike","#e07b1a");let i=T,t=[];for(let e=0;e<5;e++){let n=null,s=1e9;for(let r=0;r<7&&s>750;r++){let o=G0(i,200,440),a=Hi(i,o);a<s&&(n=o,s=a)}t.push(n),i=n}Y={type:"poha",stops:t,i:0,left:14+Hi(T,t[0])/7.5,sum:0,r:8,stop:4},ge("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, 5 \u0918\u0930!","Deliver before it gets cold")},race:()=>{li(vi(he.race[0]),...kh("car","#c5342b")),Y={type:"race",stops:he.race.slice(1).map(e=>Vi(vi(e))),i:0,t:0,r:16,go:3};let i=0,t=T;for(let e of Y.stops)i+=Hi(t,e),t=e;Y.par=i,ge(he.raceHi,"As fast as you can",3200)},sawari:()=>{li(vi(he.taxi),"auto","#1f7a3d"),Y={type:"sawari",stops:[rd(60,170)],i:0,n:0,sum:0,left:70,r:8,stop:3.5,on:!1},ge("\u0938\u0935\u093E\u0930\u0940 \u092C\u0907\u0920\u093E\u0930\u0935","Pick up the passenger")},daily:()=>{let i=GM(),t=wn(i.n*7919),e=_t.places.filter(s=>!s.kind&&!s.more&&!["tanki","gudi"].includes(s.id)),n=[e[t()*e.length|0]];for(;n.length<4;){let s=n[n.length-1],r=e.filter(o=>{let a=Math.hypot(o.x-s.x,o.z-s.z);return!n.includes(o)&&a>450&&a<(he.id==="raipur"?1700:3200)});if(!r.length)break;n.push(r[t()*r.length|0])}li(n[0],...kh("car","#2f5f9e")),Y={type:"race",day:i.k,from:n[0].hi,stops:n.slice(1).map(Vi),i:0,t:0,r:16,go:3},ge("\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C",n.map(s=>s.en).join(" \u2192 "),4200)},rescue:()=>{let i=_t.places.filter(s=>{let r=Math.hypot(s.x-vi(he.hosp).x,s.z-vi(he.hosp).z);return r>900&&r<3200&&s.id!=="gate"}),t=i[Math.random()*i.length|0];li(t,"ambulance","#f7f7f5");let e=rd(150,420),n=Vi(vi(he.hosp));n.name=he.hospHi,Y={type:"rescue",stops:[e,n],i:0,left:12+Hi(T,e)/11,r:8,stop:4,sum:0},ge("\u092E\u0930\u0940\u091C \u0932\u093E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935",`Fetch the patient, then ${he.hospEn}`,3600)},bus:()=>{let i=he.bus;li(vi(i[0]),"bus","#2f8fc4"),Y={type:"bus",stops:i.slice(1).map(t=>Vi(vi(t))),i:0,sum:0,n:6,left:40,r:13,stop:3},Y.left+=Hi(T,Y.stops[0])/8,ge("\u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u093E\u0932\u0942!",`Stop at every board, ${he.busEn}`,3600)},chase:()=>{let i=_t.places.filter(e=>e.e.k<4&&e.id!=="gate"),t=i[Math.random()*i.length|0];li(t,...kh("car","#1f2a36")),T.heat=2,Y={type:"chase",stops:[],i:0,t:0,sum:0},ge("\u092A\u0941\u0932\u093F\u0938 \u0932\u0947 \u092D\u093E\u0917\u0935!","Stay free for 90 seconds",3400)}},kh=(i,t)=>["bus","truck","auto"].includes(gn)?[i,t]:[gn,Mi[gn]||Le[gn].cols[0]],GM=()=>{let i=new Date(Date.now()+198e5);return{n:Math.floor(i/864e5),k:i.toISOString().slice(0,10)}},Uh=fe.get("coach",0),Rs=0,er=(i,t,e)=>{let n=oe("#coach");n.dataset.k!==i&&(n.dataset.k=i,n.hidden=!i,n.querySelector("b").textContent=i,n.querySelector("span").textContent=t||"",document.querySelectorAll(".pulse").forEach(s=>s.classList.remove("pulse")),e&&oe(e).classList.add("pulse"))};function V0(){let i=_t.places.filter(t=>!ui.has(t.id)&&!t.tag).map(t=>({p:t,d:Math.hypot(t.rx-T.x,t.rz-T.z)})).filter(t=>t.d>60).sort((t,e)=>t.d-e.d).slice(0,4).map(t=>({p:t.p,d:Hi(T,Vi(t.p))})).sort((t,e)=>t.d-e.d)[0];return i?(an={...Vi(i.p),auto:1},ir(),`${i.p.en}, ${i.d<950?Math.round(i.d/10)*10+" m":(i.d/1e3).toFixed(1)+" km"}`):""}function VM(i){if(Y||T.onFoot){er("");return}if(Rs+=i,Uh===0)er(hi?"\u0930\u0947\u0938 \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935":"W \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935",hi?"Hold the green button to drive":"Hold W or the up arrow to drive","#right .go"),T.speed>6&&(Uh=1,Rs=0);else if(Uh===1){if(er(hi?"\u092A\u093F\u0902\u092F\u0930 \u0917\u094B\u0932\u093E \u0932\u093E \u0916\u093F\u0938\u0915\u093E\u0935\u0935":"A \u0905\u0909 D \u0932\u0947 \u092E\u094B\u0921\u093C\u0935",hi?"Slide the yellow circle to steer":"Steer with A and D or the arrows","#steer"),Math.abs(Hn.steer)<.25&&(Rs-=i*.8),Rs>.7){Uh=2,Rs=0;let t=V0();er("\u0924\u0940\u0930 \u0915\u0947 \u092A\u093E\u091B\u0942 \u091A\u0932\u0935","Next: "+t),fe.set("coach",2)}}else Rs>(hi?3.2:5)&&er("")}function WM(){if(!(Y||!an?.auto))if(an=null,on=null,ui.size<6){let i=V0();i&&setTimeout(()=>{!Y&&an?.auto&&(er("\u0905\u092C \u0907\u0939\u093E\u0901 \u091A\u0932\u0935",i),Rs=0)},3300)}else setTimeout(()=>{Y||(er("\u0905\u092C \u0924\u094B\u0930 \u092E\u0928!","Go anywhere, or pick a job from the menu","#tools [data-do=menu]"),Rs=0)},3300)}var W0=0;function sr(i){er(""),Rs=0,W0=Kf[i]?Xe:-9,pd.text="",yn(),De="play",document.body.classList.add("play"),Ue.start(),an=null,Y=null,Kf[i]&&Kf[i](),ir(),rr()}function tr(i,t,e,n){Ue[i?"win":"lose"]();let s=Y;Y=null,on=null,an=null,De="over",oe("#end h2").textContent=t,oe("#end p").textContent=e,oe("#end .again").dataset.job=s.type,pd.text=n,yn("end"),rr()}var As=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`;function XM(i){if(!Y){an&&!an.auto&&Math.hypot(T.x-an.x,T.z-an.z)<18&&(ge("\u092A\u0939\u0941\u0901\u091A \u0917\u0947\u0935!",an.en||""),an=null,on=null,Ue.win());return}if(Y.type==="chase"){Y.t+=i,T.heat=Math.max(T.heat,Y.t>45?3:2),Y.t>=90&&(T.heat=0,ai(700),tr(!0,"\u092C\u093E\u0901\u091A \u0917\u0947\u0935!","90 s, \u0907\u0928\u093E\u092E \u20B9700",`${he.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 90 \u0938\u0947\u0915\u0902\u0921 \u092C\u093E\u0901\u091A \u0915\u0947 \u092D\u093E\u0917 \u0917\u0947\u0902\u0935!`));return}let t=Y.stops[Y.i],e=Math.hypot(T.x-t.x,T.z-t.z),n=e<Y.r+t.w*.3&&(!Y.stop||T.speed<Y.stop);if(Y.type==="race"){if(Y.go>0){let s=Math.ceil(Y.go);Y.go-=i,T.vx=T.vz=0,Math.ceil(Y.go)!==s&&(Y.go>0?(ge(String(s-1),"",700),Ue.tick()):(ge("\u091A\u0932\u0935!","",900),Ue.win()));return}if(Y.t+=i,n){if(Y.i++,Ue.win(),Y.i>=Y.stops.length&&Y.day){let s=Y.t,r=fe.get(f0,{}),o=r.k!==Y.day||s<r.t,a=o?s:r.t,l=o?500:200;return o&&fe.set(f0,{k:Y.day,t:s}),ai(l),tr(!0,"\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${As(s)}, \u0907\u0928\u093E\u092E \u20B9${l}. Today's best: ${As(a)}`,`\u0906\u091C \u0915\u0947 ${he.hi} \u0926\u0909\u0921\u093C: ${Y.from} \u0932\u0947 ${t.name}, ${As(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}if(Y.i>=Y.stops.length){let s=Y.t,r=!So||s<So;r&&(So=s,fe.set(D0,s));let o=s<Y.par/23?1e3:s<Y.par/17?600:300;return ai(o),tr(!0,r?"\u0928\u0935\u093E \u0930\u093F\u0915\u0949\u0930\u094D\u0921!":"\u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${As(s)}, \u0907\u0928\u093E\u092E \u20B9${o}. Best: ${As(So)}`,`${he.raceHi}, ${As(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}ge(t.name,`${Y.i}/${Y.stops.length}  ${As(Y.t)}`),ir()}return}if(Y.left-=i,Y.left<=0)return tr(Y.sum>0,"\u0938\u092E\u0947 \u0938\u093F\u0930\u093E\u0917\u0947!",Y.type==="rescue"?"\u092B\u0947\u0930 \u0915\u094B\u0938\u093F\u0938 \u0915\u0930\u0935":Y.type==="bus"?`${Y.i} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`:Y.type==="poha"?`${Y.i}/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`:`${Y.n} \u0938\u0935\u093E\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,Y.type==="rescue"?"":Y.type==="bus"?`${he.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:Y.type==="poha"?`${he.hi} \u092E ${Y.i} \u0918\u0930 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:`${he.hi} \u092E \u0911\u091F\u094B \u091A\u0932\u093E\u090F\u0902\u0935, ${Y.n} \u0938\u0935\u093E\u0930\u0940, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);if(n){if(Ue.win(),Y.type==="rescue"){if(!Y.i)return Y.i=1,Y.left+=8+Hi(T,Y.stops[1])/12,ge("\u0905\u092C \u0905\u0938\u094D\u092A\u0924\u093E\u0932!","Gently: every crash costs time",2600),ir();let s=300+Math.round(Y.left)*8;return ai(s),tr(!0,"\u092E\u0930\u0940\u091C \u092C\u093E\u0901\u091A \u0917\u0947!",`\u0915\u092E\u093E\u0908 \u20B9${s}`,`${he.hi} \u092E \u090F\u092E\u094D\u092C\u0941\u0932\u0947\u0902\u0938 \u091A\u0932\u093E\u0915\u0947 \u092E\u0930\u0940\u091C \u0932\u093E \u091F\u0947\u092E \u092E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935!`)}if(Y.type==="bus"){let s=Math.min(Y.n,1+Math.random()*6|0),r=2+Math.random()*8|0,o=s*10+40;return Y.sum+=o,ai(o),Y.i++,Y.i>=Y.stops.length?tr(!0,"\u092C\u0938 \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`${Y.stops.length} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,`${he.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, ${he.busHi}, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`):(Y.n+=r-s,Y.left=Math.min(Y.left,45)+8+Hi(T,Y.stops[Y.i])/8,ge(t.name,`-${s} +${r}, \u20B9${o}`),ir())}if(Y.type==="poha"){let s=60+Math.round(Y.left)*4;if(Y.sum+=s,ai(s),Y.i++,Y.i>=5)return tr(!0,"\u091C\u092E\u094D\u092E\u094B \u092B\u0930\u093E \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`5/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,`${he.hi} \u092E 5 \u0918\u0930 \u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);Y.left+=6+Hi(T,Y.stops[Y.i])/8.5,ge(`\u0921\u093F\u0932\u0940\u0935\u0930\u0940 ${Y.i}/5`,`+\u20B9${s}`)}else if(Y.on)Y.n++,Y.sum+=Y.fare,ai(Y.fare),ge(`\u092D\u093E\u0921\u093C\u093E \u20B9${Y.fare}`,`${Y.n} \u0938\u0935\u093E\u0930\u0940 \u0939\u094B\u0917\u0947`),Y.on=!1,Y.stops=[rd(70,200)],Y.i=0,Y.left+=8+Y.stops[0].len/8;else{let s=_t.places.filter(l=>{let c=Math.hypot(l.x-T.x,l.z-T.z);return c>350&&c<1500&&l.id!=="gate"}),r=s[Math.random()*s.length|0]||_t.hub,o=Vi(r),a=Hi(T,o);Y.on=!0,Y.stops=[o],Y.i=0,Y.fare=Math.round(20+a*.06),Y.left+=a/8.5+4,Y.who=p0[Math.random()*p0.length|0],ge(`${Y.who}: ${r.hi} \u091A\u0932\u0935!`,`${r.en}, fare \u20B9${Y.fare}`,3e3)}ir()}}function qM(){for(let i of _t.places)if(!ui.has(i.id)&&Math.min(Math.hypot(i.x-T.x,i.z-T.z),Math.hypot(i.rx-T.x,i.rz-T.z))<(i.old?20:i.kind==="big"?36:i.kind?16:34)){ui.add(i.id),fe.set(L0,[...ui]);let t=i.old?100:50;ai(t),Ue.win(),ge(i.hi,i.old?`\u092A\u0941\u0930\u093E\u0928\u093E \u0926\u0941\u0915\u093E\u0928, ${i.old}. ${i.en}, +\u20B9${t}`:`${i.en}: ${ui.size}/${_t.places.length} \u091C\u0917\u093E \u092E\u093F\u0932\u093F\u0938, +\u20B9${t}`,3200),rr(),ui.size===_t.places.length&&ge(`\u092A\u0942\u0930\u093E ${he.hi} \u0918\u0942\u092E \u0921\u093E\u0930\u0947\u0935!`,`All ${_t.places.length} places found`,5e3),an?.auto&&(an.en===i.en||Math.hypot(T.x-an.x,T.z-an.z)<60)&&WM();break}}function yn(i){ki==="hero"&&i!=="hero"&&(fd(),T.man.visible=T.onFoot),ki==="garage"&&i!=="garage"&&(T.setVehicle(nr[0],nr[1]),T.root.visible=!nr[2],T.man.visible=nr[2]),i==="garage"&&(nr=[T.type,T.col,T.onFoot],T.root.visible=!0),ki=i,document.body.classList.toggle("photo",i==="photo"||i==="garage"||i==="hero"),document.querySelectorAll(".panel").forEach(t=>{t.hidden=t.id!==i}),document.body.classList.toggle("paneled",!!i),!i&&De!=="title"?De="play":i&&De==="play"&&i!=="title"&&(De="pause")}var nr,Ga={car:0,cycle:200,bike:800,auto:1200,jeep:2500,suv:3e3,bus:5e3,truck:6e3},YM={car:"\u0915\u093E\u0930",cycle:"\u0938\u093E\u0907\u0915\u093F\u0932",jeep:"\u091C\u0940\u092A",bike:"\u092B\u091F\u092B\u091F\u0940",auto:"\u0911\u091F\u094B",suv:"\u092C\u0921\u093C\u0947 \u0917\u093E\u0921\u093C\u0940",bus:"\u092C\u0938",truck:"\u091F\u094D\u0930\u0915"},y0=Object.fromEntries(Object.entries(Le).map(([i,t])=>[i,{top:t.top,acc:t.acc}])),$h=()=>{for(let i in Ga){let t=yi.has(i)&&cs[i]||0;Le[i].top=y0[i].top*(1+t*.06),Le[i].acc=y0[i].acc*(1+t*.1)}};$h();var $M=i=>[...String(i||"").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .'\u200c\u200d-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("");function jh(){T.setHero(ln.g);for(let i of _t.homes)i.sign(i.k===ln.g?Wa():Xa[i.k]);document.querySelectorAll("[data-me]").forEach(i=>{i.textContent=Wa()})}function Zh(){if(oe("#hname").value=ln.n,oe("#hname").placeholder=Xa[ln.g],document.querySelectorAll("[data-do=he]").forEach(i=>i.classList.toggle("sel",i.dataset.v===ln.g)),q0(),!T.onFoot){let i=T.S.hw+1,t=[1,-1].find(e=>!_t.hit(T.x+Math.cos(T.h)*i*e,T.z-Math.sin(T.h)*i*e,.4))||1;T.man.position.set(T.x+Math.cos(T.h)*i*t,T.y+.12,T.z-Math.sin(T.h)*i*t),T.man.rotation.y=T.h,T.walkMat.u.act.value.set(0,0,1),T.man.visible=!0}}function fd(){let i=$M(oe("#hname").value);i!==ln.n&&(ln.n=i,fe.set("hero",ln),jh(),Qh())}var X0=()=>_t.homes.find(i=>i.k===ln.g);function od(){let i=X0();if(!i){try{sessionStorage.home=1}catch{}return ud()}Y=null,an=null,on=null,document.body.classList.contains("play")||sr("free");let t=_t.nearest(i.yx,i.yz,60,5);li({id:null,x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz},...kh("car","#eceae2")),T.h=Je=Math.atan2(i.yx-T.x,i.yz-T.z),yn()}var jf=!1;function ZM(){let i=X0();if(!i)return;let t=Math.hypot(T.x-i.yx,T.z-i.yz);if(t>40&&(jf=!1),t<17&&T.speed<7&&!jf){if(jf=!0,Y)return;let e=T.heat>0;T.heat=0,Me.cops.length=0,Ue.win(),ge(`\u0918\u0930 \u0906 \u0917\u0947\u0935, ${Wa()}!`,e?"Home. The police have given up":"Welcome home",3200),Qh()}}var ci=fe.get("code",""),Va="",Qf=0,ad=()=>({n:ln.n,g:ln.g,c:Zn,own:[...yi],ups:cs,cols:Mi});async function Hh(i){let t=await fetch("/api/game-save",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}),e=await t.json().catch(()=>({}));if(!t.ok)throw Object.assign(new Error(e.error||"No answer"),{code:e.code});return e}function q0(i=""){let t=!!ci;oe("#con").hidden=!t,oe("#coff").hidden=t,oe("#ccode").textContent=ci,oe("#cmsg").textContent=i}function Qh(i){if(!ci||Qf&&!i)return;let t=async()=>{Qf=0;let e=JSON.stringify(ad());if(!(e===Va||!ci))try{await Hh({do:"put",code:ci,d:JSON.parse(e)}),Va=e}catch(n){n.code==="NO_SAVE"&&(ci="",fe.set("code",""))}};if(i)return t();Qf=setTimeout(t,2e4)}async function JM(i){let t=e=>q0(e);try{if(i==="cnew"){t("..."),fd();let e=ad();ci=(await Hh({do:"new",d:e})).code,Va=JSON.stringify(e),fe.set("code",ci),t("\u092C\u093E\u0901\u091A \u0917\u0947! Saved. Write the code down or take a picture of it.")}else if(i==="cload"){let e=oe("#cin").value.toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/(.{4})(?=.)/g,"$1-");if(e.length!==14)return t("The code has 12 letters and numbers.");t("...");let{d:n}=await Hh({do:"get",code:e});ci=e,fe.set("code",e),ln={n:n.n,g:n.g},fe.set("hero",ln),Zn=n.c,fe.set("cash",Zn),yi.clear();for(let s of n.own)yi.add(s);fe.set("own",[...yi]);for(let s in cs)delete cs[s];Object.assign(cs,n.ups),fe.set("ups",cs),Object.assign(Mi,n.cols),fe.set("cols",Mi),yi.has(gn)||(gn="car",fe.set("mine",gn)),$h(),Va=JSON.stringify(ad()),jh(),Zh(),rr(),t(`Welcome back, ${Wa()}!`)}else i==="cdel"?(t("..."),await Hh({do:"del",code:ci}),ci="",Va="",fe.set("code",""),t("\u092E\u0947\u091F\u093E \u0917\u0947. The online copy is deleted. The game on this phone stays.")):i==="ccopy"&&(await navigator.clipboard.writeText(ci),t("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947. Copied."))}catch(e){t(e.code==="NO_SAVE"?"No game has this code.":"\u0928\u0907 \u0939\u094B\u0907\u0938\u0964 It did not work. Try again in a while.")}}var zh=(i,t,e,n)=>`<button data-do="${i}" data-v="${t}"><b></b><small></small></button>`.replace("<b></b>",`<b>${e}</b>`).replace("<small></small>",`<small>${n}</small>`),M0="";function qa(){let i=Ne.stn,t="";if(Yt){let e=Yt.t,n=i[Yt.on?e.wait>0?e.here:e.i:Yt.i];t=Yt.on?`<p><b>${e.wait>0?"\u091F\u0947\u0938\u0928":"\u0905\u0917\u0932\u093E \u091F\u0947\u0938\u0928"}: ${n.hi}</b><small>${e.wait>0?"Now at":"Next stop"}: ${n.en}</small></p>`+(Yt.out?"<p><small>\u0924\u0948\u0902 \u0907\u0939\u093E\u0902 \u0909\u0924\u0930\u092C\u0947. You get down here</small></p>":zh("mx","","\u0907\u0939\u093E\u0902 \u0909\u0924\u0930\u0935","Get down here")):"<p><b>\u092E\u0947\u091F\u094D\u0930\u094B \u0906\u0935\u0924 \u0939\u0947\u2026</b><small>Your train is coming</small></p>"+zh("mx","","\u0932\u0939\u0941\u091F\u0935","Go back")}else if(De==="play"&&!Y&&T.speed<5&&T.y<3){let e=Ne.close(T.x,T.z,24);e>=0&&(t=`<p><b>${i[e].hi} \u092E\u0947\u091F\u094D\u0930\u094B</b><small>Imagined, no metro runs here yet</small></p>`+(i[e+1]?zh("mb",1,i[i.length-1].hi+" \u0921\u0939\u0930","Towards "+i[i.length-1].en):"")+(e?zh("mb",-1,i[0].hi+" \u0921\u0939\u0930","Towards "+i[0].en):""))}t!==M0&&(M0=t,oe("#metro").innerHTML=t,oe("#metro").hidden=!t),document.body.classList.toggle("riding",!!Yt)}function Y0(i){let t=Ne.close(T.x,T.z,40);if(t<0||Yt)return;let e=T.onFoot&&T.left;Yt={i:t,dir:i,on:!1,out:!1,n:0,car:e?[e.t,e.c]:T.onFoot?["car",Mi.car]:[T.type,T.col],t:Ne.call(t,i)},an=null,on=null,T.heat=0,Me.cops.length=0,T.onFoot=!0,T.left=null,T.root.visible=!1,T.slip=0,T.vx=T.vz=T.wv=0,[T.x,T.y,T.z]=Ne.stand(t,i),Wn=0,ge(`${Ne.stn[t].hi} \u092E\u0947\u091F\u094D\u0930\u094B`,"An imagined line. No metro runs here yet",3600),qa()}function Jh(i){let t=Ne.stn[i],e=Yt.car,n=_t.nearest(t.x,t.z,60,5)||_t.nearest(t.x,t.z,200);li({id:null,x:n.x,z:n.z,e:n.e,dx:n.dx,dz:n.dz},...e),ge(`${t.hi} \u091F\u0947\u0938\u0928`,`${t.en}. Your vehicle is here`,2600),rr()}var b0=()=>{Yt&&Jh(Yt.on?Yt.t.here>=0&&Yt.t.wait>0?Yt.t.here:Yt.t.i:Yt.i)};function dd(){Yt.on?Yt.t.wait>0?Jh(Yt.t.here):(Yt.out=!0,qa()):Jh(Yt.i)}function KM(i){let t=Yt.t;if(!Yt.on){let[n,s,r]=Ne.stand(Yt.i,Yt.dir),o=Ne.stn[Yt.i].m;T.x=n,T.y=s,T.z=r,T.h=Math.atan2(-o[3]*Yt.dir,o[2]*Yt.dir),T.man.visible=!0,T.man.position.set(n,s,r),T.man.rotation.y=T.h,T.walkMat.u.act.value.set(0,0,1),t.here===Yt.i&&t.wait>0&&(Yt.n+=i,Yt.n>1.3&&(Yt.on=!0,Yt.at=t.here,t.wait=1.6,T.man.visible=!1,Ue.ding()));return}let e=Ne.pos(t);if(T.x=e[0],T.y=e[1],T.z=e[2],T.h=e[3],T.vx=Math.sin(T.h)*t.v,T.vz=Math.cos(T.h)*t.v,t.wait>0&&t.here!==Yt.at&&(Yt.at=t.here,Yt.n=0,Ue.ding(),ge(Ne.stn[t.here].hi,Ne.stn[t.here].en)),t.wait>0){Yt.n+=i;let n=!Ne.stn[t.here+Yt.dir];(Yt.out||n)&&Yt.n>1.2&&Jh(t.here)}}function jM(i){Ao>0?Ao-=i:Wn+=(0-Wn)*Math.min(1,i*3);let t=Ne.stn[Yt.i].m,e=Ht.aspect<.8;if(Yt.on)if(oi===2){let s=Ne.pos(Yt.t,29);Ht.position.set(s[0],s[1]+2.7,s[2]),Ht.lookAt(s[0]+Math.sin(s[3]+Wn)*20,s[1]+1.4,s[2]+Math.cos(s[3]+Wn)*20),Je=s[3]}else{let s=T.h+Wn+(oi?1.75:.32),r=(oi?30:46)*(e?1.25:1);Ht.position.set(T.x-Math.sin(s)*r,T.y+(oi?8:13),T.z-Math.cos(s)*r),Ht.lookAt(T.x+Math.sin(T.h)*(oi?0:12),T.y+1,T.z+Math.cos(T.h)*(oi?0:12)),Je=Yn(s-(oi?0:.32))}else{let s=Yt.dir,r=Math.atan2(t[2]*s,t[3]*s)+Wn,o=e?7:5.5;Ht.position.set(T.x+Math.sin(r)*o,T.y+2.1,T.z+Math.cos(r)*o),Ht.lookAt(T.x-Math.sin(r)*6-Math.sin(T.h)*-.9,T.y+1.3,T.z-Math.cos(r)*6-Math.cos(T.h)*-.9),Je=r+Math.PI}let n=e?72:60;Math.abs(Ht.fov-n)>.1&&(Ht.fov=n,Ht.updateProjectionMatrix())}function $0(){Y&&(Y=null),document.body.classList.contains("play")||sr("free");let i=0;Ne.stn.forEach((n,s)=>{Math.hypot(n.x-T.x,n.z-T.z)<Math.hypot(Ne.stn[i].x-T.x,Ne.stn[i].z-T.z)&&(i=s)});let t=Ne.stn[i],e=_t.nearest(t.x,t.z,60,5);li({id:null,x:e.x,z:e.z,e:e.e,dx:e.dx,dz:e.dz}),T.h=Je=Math.atan2(t.m[0]-T.x,t.m[1]-T.z),yn(),qa()}function Eo(i=gn){Bi=i;let t=yi.has(i),e=Mi[i]||Le[i].cols[0],n=cs[i]||0,s=oe("#gar");T.setVehicle(i,e);let r=o=>{let a=document.createElement("div");return a.innerHTML=o,a};s.replaceChildren(r(`<div class="tabs">${Object.keys(Ga).map(o=>`<button data-do="gt" data-v="${o}" class="${o===i?"sel":""}">${YM[o]}${yi.has(o)?"":`<small>\u20B9${Ga[o].toLocaleString("en-IN")}</small>`}</button>`).join("")}</div>`),r(`<div class="sw">${Le[i].cols.concat(["#c21f7a","#0f8f86","#f2c313"]).filter((o,a,l)=>l.indexOf(o)===a).map(o=>`<button data-do="gc" data-v="${o}" aria-label="\u0930\u0902\u0917 ${o}" style="background:${o}" class="${o===e?"sel":""}"></button>`).join("")}</div>`),r(`<p class="fine">Top speed ${Math.round(Le[i].top*3.6)} km/h. \u0907\u0902\u091C\u0928 ${n}/3. \u0924\u094B\u0930 \u0924\u0940\u0930 \u20B9${Zn.toLocaleString("en-IN")}</p>`),r(t?`<div class="two"><button data-do="gu" ${n>2?"disabled":""}>${n>2?"\u0907\u0902\u091C\u0928 \u092A\u0942\u0930\u093E":`\u0907\u0902\u091C\u0928 \u092C\u0922\u093C\u093E\u0935\u0935 \u20B9${600*(n+1)}`}</button><button class="main" data-do="gs">\u090F\u0932\u093E \u091A\u0932\u093E\u0935\u0935</button></div>`:`<button class="main" data-do="gb">\u092C\u093F\u0938\u093E\u0935\u0935 \u20B9${Ga[i].toLocaleString("en-IN")}</button>`))}var S0=i=>Zn<i?(ge("\u092A\u0907\u0938\u093E \u0915\u092E\u0924\u0940 \u0939\u0947",`\u20B9${i-Zn} more needed`),!1):(ai(-i),Ue.win(),!0),w0={gt:i=>Eo(i),gc:i=>{Mi[Bi]=i,yi.has(Bi)&&fe.set("cols",Mi),Eo(Bi)},gb:()=>{S0(Ga[Bi])&&(yi.add(Bi),fe.set("own",[...yi]),fe.set("cols",Mi),$h(),Eo(Bi))},gu:()=>{let i=cs[Bi]||0;i<3&&S0(600*(i+1))&&(cs[Bi]=i+1,fe.set("ups",cs),$h(),Eo(Bi))},gs:()=>{gn=Bi,fe.set("mine",gn),nr=[gn,Mi[gn]||Le[gn].cols[0],!1];let i=T.onFoot,t=T.x,e=T.z,n=T.h,s=T.y;yn(),(i||De==="play")&&T.enter(nr[0],nr[1],t,e,n,s),document.body.classList.contains("play")||sr("free")}};async function QM(){md();let i=oe("#view"),t=Math.min(1,1600/Math.max(i.width,i.height)),e=document.createElement("canvas");e.width=i.width*t,e.height=i.height*t;let n=e.getContext("2d");n.drawImage(i,0,0,e.width,e.height);let s=Math.min(e.width,e.height*1.2)/100,r=13*s;n.fillStyle="#c1272d",n.fillRect(0,e.height-r,e.width,r),n.fillStyle="#fff",n.textBaseline="middle",n.font=`700 ${8*s}px ${sn}`,n.fillText("\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E",4*s,e.height-r*.47),n.textAlign="right",n.font=`600 ${4.4*s}px ${sn}`,n.fillText(ed.replace("https://",""),e.width-4*s,e.height-r*.47),n.font=`600 ${2.2*s}px ${sn}`,n.fillStyle="#ffffffc8",n.fillText("Map \xA9 OpenStreetMap contributors",e.width-2*s,e.height-r-2.4*s);let o=await new Promise(c=>e.toBlob(c,"image/jpeg",.9)),a=new File([o],"raipuriha.jpg",{type:"image/jpeg"});if(Ue.tick(),hi&&navigator.canShare?.({files:[a]}))try{await navigator.share({files:[a],text:`\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: ${ed}`});return}catch(c){if(c.name==="AbortError")return}let l=document.createElement("a");l.href=URL.createObjectURL(o),l.download=a.name,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),ge("\u092B\u094B\u091F\u094B \u092C\u0928 \u0917\u0947!","Saved to your downloads")}var pd={text:""};function Z0(){return`${pd.text||`${he.hi} \u092E ${ui.size}/${_t.places.length} \u091C\u0917\u093E \u0916\u094B\u091C \u0921\u093E\u0930\u0947\u0902\u0935, \u20B9${Zn} \u0915\u092E\u093E\u090F\u0902\u0935!`}
\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: \u0905\u092A\u0928 \u0930\u0907\u092A\u0941\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u091A\u0932\u093E\u0935\u0935, \u092B\u094D\u0930\u0940 \u092E: ${ed}`}function Ro(){let i=oe("#mapbox"),t=oe("#mapc"),e=Math.max((i.clientHeight||innerHeight*.6)/(2*_t.hz),i.clientWidth/(2*_t.hx),.13),n=2*_t.hz*e,s=Math.min(2,devicePixelRatio||1,Math.sqrt((Pe.v?5e6:14e6)/(4*_t.hx*_t.hz*e*e)));t.width=2*_t.hx*e*s,t.height=n*s,t.style.width=2*_t.hx*e+"px",t.style.height=n+"px";let r=t.getContext("2d");r.scale(s,s),H0(r,e,-_t.hx,-_t.hz,_t.hx,_t.hz);let o=h=>(h+_t.hx)*e,a=h=>(h+_t.hz)*e,l=Ur()&&Me.route(T.x,T.z,Ur().x,Ur().z);if(l){r.strokeStyle="#7a1fd0",r.lineWidth=4,r.beginPath();for(let h of l)r.lineTo(o(h[0]),a(h[1]));r.stroke()}r.strokeStyle="#12707a",r.lineWidth=3.5,r.beginPath();for(let h of Ne.l)r.lineTo(o(h[0]),a(h[1]));r.stroke(),r.textAlign="center",r.lineJoin="round";for(let h of Ne.stn){let u=o(h.m[0]),d=a(h.m[1]);r.fillStyle="#12707a",r.strokeStyle="#fff",r.lineWidth=2,r.fillRect(u-8,d-8,16,16),r.strokeRect(u-8,d-8,16,16),r.fillStyle="#fff",r.font=`700 12px ${sn}`,r.fillText("M",u,d+4.5)}let c=[];for(let h of _t.places){r.fillStyle=ui.has(h.id)?"#1f8a4d":h.old?"#ffb81c":"#e4572e",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.arc(o(h.x),a(h.z),5,0,7),r.fill(),r.stroke(),h.id==="gate"&&(r.fillStyle="#0b5a3c",r.fillRect(o(h.x)-11,a(h.z)-8,22,16),r.strokeRect(o(h.x)-11,a(h.z)-8,22,16)),r.font=`700 13px ${sn}`;let u=r.measureText(h.hi).width,d=[[0,-9],[0,19],[u/2+9,5],[-u/2-9,5],[0,-23],[0,32]].map(([m,g])=>[o(h.x)+m,a(h.z)+g]).find(([m,g])=>!c.some(x=>Math.abs(x[0]-m)<(x[2]+u)/2+3&&Math.abs(x[1]-g)<14));if(!d)continue;let[f,p]=d;c.push([f,p,u]),r.lineWidth=4,r.strokeStyle="#fffaf0",r.strokeText(h.hi,f,p),r.fillStyle="#2b1a10",r.fillText(h.hi,f,p)}for(let h of _t.homes){let u=o(h.x),d=a(h.z);r.fillStyle=h.k==="m"?"#1f6fae":"#c21f7a",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(u-10,d-1),r.lineTo(u,d-11),r.lineTo(u+10,d-1),r.lineTo(u+7,d-1),r.lineTo(u+7,d+8),r.lineTo(u-7,d+8),r.lineTo(u-7,d-1),r.closePath(),r.fill(),r.stroke(),r.font=`700 13px ${sn}`,r.lineWidth=4,r.strokeStyle="#fffaf0";let f=(h.k===ln.g?Wa():Xa[h.k])+" \u0915\u0947 \u0918\u0930";r.strokeText(f,u,d+22),r.fillStyle="#2b1a10",r.fillText(f,u,d+22)}r.save(),r.translate(o(T.x),a(T.z)),r.rotate(Math.PI-T.h),r.fillStyle="#c1121f",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-12),r.lineTo(8,9),r.lineTo(0,5),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore(),i.scrollLeft=o(T.x)-i.clientWidth/2,i.scrollTop=a(T.z)-i.clientHeight/2,oe("#mapgo").hidden=!0,t.onclick=h=>{let u=t.getBoundingClientRect(),d=(h.clientX-u.left)/e-_t.hx,f=(h.clientY-u.top)/e-_t.hz,p=Ne.stn.find(x=>Math.hypot(x.m[0]-d,x.m[1]-f)*e<10)||_t.places.find(x=>Math.hypot(x.x-d,x.z-f)*e<20),m=p||_t.nearest(d,f,160,5);if(!m)return;let g=p?Vi(p):{x:m.x,z:m.z,e:m.e,dx:m.dx,dz:m.dz,w:m.e.w,name:m.e.n,en:m.e.n};Ro.t=g,oe("#mapgo").hidden=!1,oe("#mapgo b").textContent=p?p.hi+(p.m?" \u092E\u0947\u091F\u094D\u0930\u094B":""):m.e.n||"\u090F \u0938\u0921\u093C\u0915"}}document.addEventListener("click",i=>{let t=i.target.closest("[data-do]");if(!t)return;let e=t.dataset.do;if(Ue.start(),e==="job")P0(),sr(t.dataset.job);else if(e==="free")P0(),sr("free");else if(e==="menu")Y=null,on=null,yn("menu"),rr();else if(e==="close")De==="over"&&(De="pause"),yn();else if(e==="map")yn("map"),Ro();else if(e==="time"){let n=(Qs.indexOf(bi.name)+1)%Qs.length;To(Qs[n])}else e==="cam"?oi=(oi+1)%3:e==="horn"?K0():e==="exit"?j0():e==="mute"?(Ue.mute(Ue.on),t.classList.toggle("off",!Ue.on)):w0[e]?w0[e](t.dataset.v):e==="garage"?(b0(),Y=null,on=null,yn("garage"),Eo(T.onFoot||!yi.has(T.type)?gn:T.type)):e==="travel"?ud():e==="hero"?(b0(),yn("hero"),Zh()):e==="he"?(fd(),ln.g=t.dataset.v,fe.set("hero",ln),jh(),Zh(),Qh()):e==="home"?od():e==="metro"?$0():e==="mb"?Y0(+t.dataset.v):e==="mx"?dd():/^c(new|load|del|copy)$/.test(e)?JM(e):e==="photo"?J0():e==="snap"?QM():e==="radio"?document.querySelectorAll("[data-do=radio]").forEach(n=>n.classList.toggle("sel",Wh.toggle()||Wh.on)):e==="gps"?(Y=null,an=Ro.t,yn(),ir()):e==="jump"?(Y=null,an=null,on=null,li(Ro.t),yn()):e==="copy"?navigator.clipboard?.writeText(Z0()).then(()=>ge("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947","Paste it anywhere")).catch(()=>{}):e==="q"?(fe.set("q",t.dataset.q),zr(),location.reload()):e==="reload"&&(zr(),location.reload())});document.querySelectorAll(".wa").forEach(i=>i.addEventListener("click",()=>{i.href="https://wa.me/?text="+encodeURIComponent(Z0())}));function J0(){Ze={a:T.h+2.5,p:.16,d:Yt?.on?34:T.onFoot?4:T.S.cd*1.15},yn("photo")}function K0(){Ue.horn(T.type);for(let i of Me.peds)Math.hypot(i.x-T.x,i.z-T.z)<14&&i.jump<=0&&(i.v=2.6)}function j0(){if(Yt)return dd();if(T.onFoot){let i=null,t=(e,n)=>{e<4.6&&(!i||e<i[0])&&(i=[e,n])};T.left&&t(Math.hypot(T.left.x-T.x,T.left.z-T.z)-1,()=>T.enter(T.left.t,T.left.c,T.left.x,T.left.z,T.left.h,T.left.y));for(let e of Me.a)t(Math.hypot(e.x-T.x,e.z-T.z)-1,()=>{Me.a.splice(Me.a.indexOf(e),1),T.enter(e.t,e.c,e.x,e.z,e.h,e.y),sd(.3)});for(let e of _t.chunks.values())if(Math.hypot(e.cx-T.x,e.cz-T.z)<190)for(let n of e.items)Le[n.t]&&!n.gone&&t(Math.hypot(n.x-T.x,n.z-T.z),()=>{n.gone=!0;let s=n.solid;s&&(s[2]=-9),T.enter(n.t,n.c,n.x,n.z,n.a,0)});i?(i[1](),ge(Le[T.type].n,""),T.left&&(T.left=null)):ge("\u0924\u0940\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u0928\u0907 \u0939\u0947","Walk up to any vehicle")}else T.speed<5?(T.exit(),ge("\u0930\u0947\u0902\u0917\u0924 \u091A\u0932\u0935","Walk up to any vehicle to take it")):ge("\u092A\u0939\u093F\u0932\u0940 \u0930\u0941\u0915\u0935","Stop first")}var Cs;function To(i){Gn.lamp&&!Cs&&(Cs=new ma(16769712,0,48,.62,.7,1.1),Ke.add(Cs,Cs.target)),Cs&&(Cs.intensity=i==="night"?46:0);let t=bi.set(i,_t);bi.env&&(T.mat.envMap=bi.env,T.mat.needsUpdate=!0),_t.waterLite&&_t.waterLite.color.set(i==="night"?"#14263a":i==="rain"?"#5b757c":"#3f7f8c"),(De==="play"||ki==="photo")&&ge(t,""),cd=0}addEventListener("keydown",i=>{if(i.repeat||i.target.tagName==="INPUT")return;let t=i.code;$n[t]=1,De==="play"?(t==="KeyH"&&K0(),(t==="KeyF"||t==="Enter")&&j0(),t==="KeyC"&&(oi=(oi+1)%3),t==="KeyT"&&To(Qs[(Qs.indexOf(bi.name)+1)%Qs.length]),t==="KeyM"&&(yn("map"),Ro()),(t==="Escape"||t==="KeyP")&&yn("menu"),/Arrow|Space/.test(t)&&i.preventDefault()):(t==="Escape"||t==="KeyM")&&De==="pause"&&yn(),t==="KeyN"&&Wh.toggle(),t==="KeyG"&&De==="play"&&J0()});addEventListener("keyup",i=>{delete $n[i.code]});addEventListener("blur",()=>{for(let i in $n)delete $n[i];for(let i in Is)Is[i]=0});document.querySelectorAll("[data-hold]").forEach(i=>{let t=i.dataset.hold,e=n=>s=>{if(s.preventDefault(),Is[t]=n,i.classList.toggle("dn",!!n),n&&i.setPointerCapture)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0))});{let i=oe("#steer"),t=i.querySelector("i"),e=null,n=r=>{let o=i.getBoundingClientRect(),a=Ge(((r.clientX-o.left)/o.width-.5)*2.5,-1,1);Is.st=-Math.sign(a)*Math.abs(a)**1.25,t.style.transform=`translateX(${a*o.width*.32}px)`},s=()=>{e=null,Is.st=0,t.style.transform=""};i.addEventListener("pointerdown",r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}n(r)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&n(r)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,s)}{let i=oe("#view"),t=new Map,e=n=>{let s=t.get(n.pointerId);if(!(!s||ki!=="photo")){if(t.size>1){let r=[...t].find(([l])=>l!==n.pointerId)[1],o=Math.hypot(s[0]-r[0],s[1]-r[1]),a=Math.hypot(n.clientX-r[0],n.clientY-r[1]);Ze.d=Ge(Ze.d*o/(a||1),2.5,40)}else Ze.a-=(n.clientX-s[0])*.007,Ze.p=Ge(Ze.p+(n.clientY-s[1])*.005,-.05,1.3);s[0]=n.clientX,s[1]=n.clientY}};i.addEventListener("pointerdown",n=>t.set(n.pointerId,[n.clientX,n.clientY])),addEventListener("pointermove",e);for(let n of["pointerup","pointercancel"])addEventListener(n,s=>t.delete(s.pointerId));addEventListener("wheel",n=>{ki==="photo"&&(Ze.d=Ge(Ze.d*(1+n.deltaY*.001),2.5,40))},{passive:!0})}{let i=oe("#view"),t=null,e=0;i.addEventListener("pointerdown",n=>{t=n.pointerId,e=n.clientX}),addEventListener("pointermove",n=>{n.pointerId===t&&(Wn-=(n.clientX-e)*.006,e=n.clientX,Ao=1.6)}),addEventListener("pointerup",n=>{n.pointerId===t&&(t=null)})}document.addEventListener("contextmenu",i=>{De==="play"&&i.preventDefault()});function t2(){let i=$n.ArrowLeft||$n.KeyA,t=$n.ArrowRight||$n.KeyD,e=(i?1:0)-(t?1:0)||Is.st||0,n=navigator.getGamepads?.()[0];Hn.gas=$n.ArrowUp||$n.KeyW||Is.gas?1:0,Hn.brake=$n.ArrowDown||$n.KeyS||Is.brake?1:0,Hn.hand=!!($n.Space||Is.hand),n&&(Math.abs(n.axes[0])>.12&&(e=-n.axes[0]),Hn.gas=Math.max(Hn.gas,n.buttons[7]?.value||0),Hn.brake=Math.max(Hn.brake,n.buttons[6]?.value||0),Hn.hand||=!!n.buttons[0]?.pressed),Hn.steer=e}function e2(){let i=(e,n,s,r)=>{let o=new Ee;o.setAttribute("position",new He(new Float32Array(e*3).fill(-99),3));let a=document.createElement("canvas");a.width=a.height=32;let l=a.getContext("2d"),c=l.createRadialGradient(16,16,0,16,16,16);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,32);let h=new vr(o,new Os({map:new pi(a),color:n,size:s,transparent:!0,depthWrite:!1,opacity:r?1:.34,blending:r?Di:Ws}));return h.frustumCulled=!1,Ke.add(h),{p:h,n:e,i:0,v:new Float32Array(e*3),life:new Float32Array(e),up:r?-12:1.2}};hd=i(40,16760928,.28,!0),qh=i(70,14207150,2.4,!1),Nr=new re(new na(1,1,1,28,1,!0).translate(0,.5,0),new en({transparent:!0,depthWrite:!1,side:rn,blending:Di,uniforms:{time:Jt.time},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float time; varying vec2 u; void main(){ float a = pow(1. - u.y, 2.2) * (.55 + .25 * sin(u.y * 26. - time * 6.)); gl_FragColor = vec4(1., .62, .08, a * .8); }"})),Nr.visible=!1,Nr.renderOrder=3,Ke.add(Nr);let t=new Bs;t.moveTo(0,1.1),t.lineTo(.75,-.1),t.lineTo(.28,-.1),t.lineTo(.28,-.9),t.lineTo(-.28,-.9),t.lineTo(-.28,-.1),t.lineTo(-.75,-.1),_i=new re(new yr(t,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).rotateX(Math.PI/2).translate(0,.08,0),new Ae({color:16753951,emissive:16742912,emissiveIntensity:.45,fog:!1})),_i.scale.setScalar(.62),_i.rotation.order="YXZ",_i.rotation.x=-.75,_i.visible=!1,Ke.add(_i)}function ld(i,t,e,n,s,r,o,a){let l=i.i=(i.i+1)%i.n;i.p.geometry.attributes.position.setXYZ(l,t,e,n),i.v.set([s,r,o],l*3),i.life[l]=a}function n2(i){for(let t=0;t<Math.min(16,i*1.5);t++)ld(hd,T.x+Math.sin(T.h)*T.S.hl,T.y+.6,T.z+Math.cos(T.h)*T.S.hl,(Math.random()-.5)*9,Math.random()*6,(Math.random()-.5)*9,.5)}function i2(i){for(let t of[hd,qh]){let e=t.p.geometry.attributes.position;for(let n=0;n<t.n;n++)t.life[n]>0&&(t.life[n]-=i,t.v[n*3+1]+=t.up*i,e.setXYZ(n,e.getX(n)+t.v[n*3]*i,e.getY(n)+t.v[n*3+1]*i,e.getZ(n)+t.v[n*3+2]*i),t.life[n]<=0&&e.setY(n,-99));e.needsUpdate=!0}}var E0=new H,Fh=new H;function Q0(i,t){let e=T.S,n=T.onFoot,s=T.vf<-1.5&&!n,r=T.h,o=Math.min(1,i*(n?5:3.2+T.speed*.07));t&&(o=1),Ao>0?Ao-=i:Wn+=(0-Wn)*Math.min(1,i*4),Je=Yn(Je+Yn(r-Je)*o);let a=Je+Wn+(s&&Ao<=0&&T.vf<-5,0),l=T.speed,c=oi,h=(n?4.2:c===1?e.cd*1.6:e.cd)+l*.035,u=n?2.3:c===1?e.ch*2.6+1.6:e.ch*1.15+.95,d=n?1.55:e.ch*.95;za+=(T.y-za)*(t?1:Math.min(1,i*7));let f=Ht.aspect<.8,p=h*(f?1.25:1);if(c===2&&!n)Ht.position.set(T.x+Math.sin(T.h)*(e.hl*.35),T.y+e.ch*.98+.1,T.z+Math.cos(T.h)*e.hl*.35),Fh.set(T.x+Math.sin(T.h+Wn)*20,T.y+e.ch*.9,T.z+Math.cos(T.h+Wn)*20),Ht.lookAt(Fh);else{Fh.set(T.x+Math.sin(a)*(n?0:1.6),za+d,T.z+Math.cos(a)*(n?0:1.6));let g=1;for(let x=1;x<=8;x++){let _=x/8,w=T.x-Math.sin(a)*p*_,y=T.z-Math.cos(a)*p*_,S=_t.hit(w,y,.35,za+d+(u-d)*_);if(S&&!S[3]&&S[2]>.02){let M=_-.125;g=Math.max(.22,M);break}}Dr+=(g-Dr)*(t?1:Math.min(1,i*(g<Dr?14:2.5))),E0.set(T.x-Math.sin(a)*p*Dr,za+d+(u-d)*Dr+(1-Dr)*1.2,T.z-Math.cos(a)*p*Dr),Ht.position.copy(E0),Ht.lookAt(Fh)}ka>.01&&(Ht.position.x+=(Math.random()-.5)*ka*.3,Ht.position.y+=(Math.random()-.5)*ka*.3,ka*=Math.exp(-7*i));let m=(f?72:58)+Math.min(16,l*.42);Math.abs(m-Ht.fov)>.1&&(Ht.fov+=(m-Ht.fov)*Math.min(1,i*4),Ht.updateProjectionMatrix())}var Oh=20,cd=0,Ts=0,Fa=0,T0="";function rr(){oe("#cash").textContent="\u20B9"+Zn.toLocaleString("en-IN"),oe("#found").textContent=`${ui.size}/${_t.places.length}`;let i=Math.floor(T.heat+.02);document.querySelectorAll("#heat i").forEach((a,l)=>a.classList.toggle("on",l<i)),oe("#kmh").textContent=Math.round(T.speed*3.6*(T.onFoot&&!Yt?.4:1));let t=oe("#job");if(t.hidden=!Y,Y){let a=Y.type==="chase"?Math.ceil(90-Y.t)+"s":Y.type==="race"?As(Y.t):Math.max(0,Math.ceil(Y.left))+"s",l=Y.stops[Y.i],c=l?Math.round(Math.hypot(l.x-T.x,l.z-T.z)/10)*10:0;t.querySelector("b").textContent=a,t.classList.toggle("hot",Y.left<10),t.querySelector("span").textContent=Y.type==="chase"?"\u092D\u093E\u0917\u0935!":Y.type==="rescue"?`${Y.i?"\u0905\u0938\u094D\u092A\u0924\u093E\u0932":"\u092E\u0930\u0940\u091C"}, ${c} m`:Y.type==="bus"?`${l.name}, ${c} m`:Y.type==="poha"?`\u092B\u0930\u093E-\u091A\u0940\u0932\u093E ${Y.i+1}/5, ${c} m`:Y.type==="race"?`${l?.name}, ${c} m`:Y.on?`${l?.name}, ${c} m`:`\u0938\u0935\u093E\u0930\u0940 ${c} m`}let e=T.road&&T.road.d<14?T.road.e.n:"",n=/cho?wk/i.test(e)?"":e,s=260,r=null;for(let a of _t.places){let l=Math.hypot(a.x-T.x,a.z-T.z);l<s&&(s=l,r=a)}let o=r?r.hi+(n&&n!==r.en?" \xB7 "+n:""):n||he.hi;o!==T0&&(oe("#road").textContent=T0=o)}function tg(i){Xe+=i,Jt.time.value=Xe,Wh.update(),Vh.update(i),Ne.update(De==="pause"?0:i,De==="title"?Ht.position:T),Ts%10===5&&Ne.near(De==="title"?Ht.position.x:T.x,De==="title"?Ht.position.z:T.z),Xh.update(Xe);{let n=De==="play"&&!Yt?Vh.push(T):0;n&&Jf.crash(n,"train")}if(_t.waterMat.uniforms.time.value=Xe,De==="play"){t2(),Y?.go>0&&(Hn.gas=Hn.brake=0);let n=Math.ceil(i/.02);if(Yt)KM(i);else for(let s=0;s<n;s++)T.step(i/n,Hn,Jf);if(Xh.jumped(T)&&!T.onFoot&&T.speed>2.5&&T.type!=="ambulance"&&!(T.heat>0)&&!["race","chase"].includes(Y?.type)&&Xe-g0>6){g0=Xe;let r=Math.min(Zn,20);r&&ai(-r),ge("\u0938\u093F\u0917\u094D\u0928\u0932 \u0924\u094B\u0921\u093C \u0926\u0947\u0935!",r?"Red light, fine \u20B920":"Red light. Stop next time")}if(Me.at=T,Me.eye=Ht.position,kM(),O0.update(T),nd.update(i,T,Xe,(...s)=>Me.path(...s),()=>{m0++,ai(5),Ue.tick(),m0===1&&ge("\u0938\u093F\u0915\u094D\u0915\u093E!","\u20B95 each. Collect them on the road")}),Me.update(i,T,Jf,Je,Xe),XM(i),VM(i),Ts%12===0&&Xe-W0>4&&(Yt||(qM(),FM(),ZM()),ci&&Ts%600<12&&Qh()),T.heat>0)if(Me.copD>95&&(T.heat=Math.max(0,T.heat-i*.045)),Me.cops.length&&Me.copD<8.5&&T.speed<2.6){if(Fa+=i,Fa>1.8){let s=Math.min(Zn,200*Math.max(1,Math.ceil(T.heat)));ai(-s),ge("\u091A\u093E\u0932\u093E\u0928 \u0915\u091F \u0917\u0947!",s?`Fine \u20B9${s}`:"Warning only, wallet empty",3500),Ue.lose(),T.heat=0,Me.cops.forEach(r=>{r.back=0}),Me.copD=1e9,Fa=0,Y?.type==="chase"&&tr(!1,"\u092A\u0915\u0921\u093C\u093E \u0917\u0947\u0935!",`${Math.floor(Y.t)} s`,`${he.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 ${Math.floor(Y.t)} \u0938\u0947\u0915\u0902\u0921 \u092D\u093E\u0917\u0947\u0902\u0935!`)}}else Fa=Math.max(0,Fa-i);if(T.slip>0&&!T.onFoot){let s=-T.S.hl*.7;ld(qh,T.x+Math.sin(T.h)*s+(Math.random()-.5),T.y+.3,T.z+Math.cos(T.h)*s+(Math.random()-.5),T.vx*.12,.5,T.vz*.12,.7)}else T.off&&T.speed>7&&Ts%3===0&&ld(qh,T.x-Math.sin(T.h)*T.S.hl,.3,T.z-Math.cos(T.h)*T.S.hl,0,.6,0,.8);id-=i,Ur()&&id<0&&ir(),Yt?jM(i):Q0(i),Ts%6===0&&qa(),Ue.engine(T.speed,Hn.gas,T.S.tone,T.slip,T.onFoot,Me.cops.length?Me.copD:1e9,Xe)}else if(De==="title"){Me.eye=null;let n=Xe*.07+2.2,s=_t.places[0];T.root.visible=!0,Me.update(i,T,{},n+Math.PI,Xe);let r=36,o=13+Math.sin(Xe*.2)*2;for(;r>12&&_t.hit(s.x+Math.sin(n)*r,s.z+Math.cos(n)*r,3,o-2);)r-=1.5;Oh+=(r-Oh)*Math.min(1,i*1.2),Ht.position.set(s.x+Math.sin(n)*Oh,o,s.z+Math.cos(n)*Oh),Ht.lookAt(s.x,4,s.z),Je=n+Math.PI}else Ue.engine(0,0,1,0,!0,1e9,Xe);if(ki==="hero"){let n=T.man.position,s=T.man.rotation.y+Math.sin(Xe*.5)*.55,r=Ht.aspect>1.1,o=r?3.1:4.4,a=1;for(let l=2;l<=6;l++){let c=_t.hit(n.x+Math.sin(s)*o*l/6,n.z+Math.cos(s)*o*l/6,.2,1.4);if(c&&!c[3]){a=(l-1)/6;break}}Ht.position.set(n.x+Math.sin(s)*o*a,n.y+1.35,n.z+Math.cos(s)*o*a),Ht.lookAt(n.x,n.y+.95,n.z),Ht.translateX(r?-o*a*.42:0),Ht.translateY(r?0:-o*a*.24),Je=s+Math.PI,Ht.fov!==50&&(Ht.fov=50,Ht.updateProjectionMatrix())}if(ki==="garage"||ki==="photo"){let n=ki==="garage";n&&(Ze.a=Xe*.35,Ze.p=.2,Ze.d=T.S.cd*(Ht.aspect<.8?2:1.25),T.onFoot&&T.root.position.set(T.x,T.y,T.z));let s=T.x,r=T.y+(T.onFoot&&!n?1.2:T.S.ch*.55),o=T.z,a=Ze.d;for(let h=2;h<=8;h++){let u=h/8,d=_t.hit(s+Math.sin(Ze.a)*Ze.d*u,o+Math.cos(Ze.a)*Ze.d*u,.3,r+Ze.d*u*Math.sin(Ze.p));if(d&&!d[3]&&d[2]>.02){a=Math.max(2.2,Ze.d*(u-.16));break}}let l=Math.cos(Ze.p);Ht.position.set(s+Math.sin(Ze.a)*a*l,Math.max(T.y+.35,r+Math.sin(Ze.p)*a),o+Math.cos(Ze.a)*a*l);let c=Ht.aspect>1.1;if(Ht.lookAt(s,r,o),n){let h=Ht.position.distanceTo(new H(s,r,o));Ht.translateX(c?h*.24:0),Ht.translateY(c?0:-h*.2)}Je=Ze.a+Math.PI,Ht.fov!==50&&(Ht.fov=50,Ht.updateProjectionMatrix())}if(_t.sites.update(Xe,T),B0?.update(Ht.position.x,Ht.position.z),k0?.update(Ht.position.x,Ht.position.z),F0.update(i,De==="title"?{x:_t.places[0].x,z:_t.places[0].z,h:Je}:T),z0.update(Ht,T),Ue.rg&&(Ue.rg.gain.value=Jt.wet.value*.11),Cs){let n=Math.sin(T.h),s=Math.cos(T.h),r=T.onFoot?0:T.S.hl;Cs.position.set(T.x+n*r,T.y+1.15,T.z+s*r),Cs.target.position.set(T.x+n*(r+14),T.y+.1,T.z+s*(r+14))}for(let n of _t.stars)n.rotation.y=Xe*1.6;i2(i);let t=Ur(),e=De==="play";if(Nr.visible=_i.visible=!!t&&e,t){let n=Y?Y.r*.62:6;Nr.position.set(t.x,_t.height(t.x,t.z,0),t.z),Nr.scale.set(n,26,n);let s=t.x,r=t.z;if(on){let a=0,l=1e9;for(let c=0;c<on.length;c++){let h=Math.hypot(on[c][0]-T.x,on[c][1]-T.z);h<l&&(l=h,a=c)}for(let c=a;c<on.length;c++)if(Math.hypot(on[c][0]-T.x,on[c][1]-T.z)>22){s=on[c][0],r=on[c][1];break}}_i.position.set(T.x,T.y+(T.onFoot?2.6:T.S.ch+1.15)+Math.sin(Xe*4)*.07,T.z);let o=Math.atan2(s-T.x,r-T.z);_i.rotation.y=_i.rotation.y+Yn(o-_i.rotation.y)*Math.min(1,i*8),oi===2&&(_i.visible=!1)}Ts%10===0&&_t.update(De==="title"?Ht.position.x:T.x,De==="title"?Ht.position.z:T.z,1),--cd<=0&&(_t.refill(Ht.position.x,Ht.position.z,Math.sin(Je+Wn),Math.cos(Je+Wn)),cd=ki==="photo"?2:6),bi.follow(T.x+Math.sin(Je)*24,T.y,T.z+Math.cos(Je)*24),e&&Ts%(Pe.v?4:2)===0&&BM(),Ts%6===0&&e&&rr(),Ts++}var md=()=>{Vn?Vn.render(Ke,Ht):En.render(Ke,Ht)},Io=!1,Bh=0,A0=0,Oa=0,td=0,Ba=0,R0=oe("#fps");function eg(i){requestAnimationFrame(eg);let t=(i-A0)/1e3;if(A0=i,document.hidden||Io)return;let e=Math.min(.05,t||.016);if(tg(e),md(),Bh++,(Bh===12||Bh===90)&&r2(),Bh===900){zr();try{sessionStorage.removeItem("gl")}catch{}}if(td++,Ba+=t,Ba>2){let n=td/Ba;Gi.has("fps")&&(R0.hidden=!1,R0.textContent=`${n.toFixed(0)} fps, ${Vn?Vn.calls:En.info.render.calls} calls, ${((Vn?Vn.tris:En.info.render.triangles)/1e3).toFixed(0)}k`),De==="play"&&Ba<8&&(Oa=n<27?Oa+1:Math.max(0,Oa-1),Oa>=3&&(Oa=0,s2())),td=0,Ba=0}}function s2(){let i=En.getPixelRatio();Vn?Vn.ao?(Vn.ao=0,Vn.mOut.uniforms.useAo.value=0):(Vn.main.dispose(),Vn=null):i>.85?(En.setPixelRatio(Math.max(.8,i*.8)),Gh()):bi.sun.castShadow?(bi.sun.castShadow=!1,Ke.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})):Gn.view>240&&(Gn.view=Math.max(230,Gn.view*.8),Ke.fog.far=Gn.view,Ke.fog.near=Gn.view*.28)}var C0=0,I0=0;function Gh(){let i=oe("#view"),t=i.clientWidth||innerWidth,e=i.clientHeight||innerHeight;if(t===C0&&e===I0)return;C0=t,I0=e,En.setSize(t,e,!1),Ht.aspect=t/e,Ht.updateProjectionMatrix();let n=Math.round((wo.clientWidth||150)*Math.min(2,devicePixelRatio||1));wo.width!==n&&(wo.width=wo.height=n)}function ng(i){if(Io)return;Io=!0;let t=document.hidden,e=0;try{if(e=+sessionStorage.gl||0,sessionStorage.gl=e+1,Yt&&T){let s=Ne.stn[Yt.i],r=_t.nearest(s.x,s.z,60,5);sessionStorage.at=JSON.stringify([...Yt.car,r.x,r.z,Math.atan2(r.dx,r.dz),0,bi.name])}else De!=="title"&&T&&(sessionStorage.at=JSON.stringify([T.onFoot&&T.left?T.left.t:T.type,T.onFoot&&T.left?T.left.c:T.col,T.x,T.z,T.h,T.y,bi.name]))}catch{}!t&&i!=="back"&&fe.set("q",N0(Un)),zr();let n=()=>{e<4?location.reload():ig()};t?document.addEventListener("visibilitychange",()=>{document.hidden||n()}):(oe("#load p").textContent="\u0939\u0932\u094D\u0915\u093E \u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u092E \u0916\u0941\u0932\u0924 \u0939\u0947\u2026 Opening with lighter graphics",document.body.classList.remove("ready"),setTimeout(n,700))}function ig(i="\u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u0930\u0941\u0915 \u0917\u0947\u0964 Tap to open again. If it keeps failing, close other apps or open in Chrome."){document.body.classList.remove("ready","play"),oe("#load p").textContent=i,oe("#bar").hidden=!0,oe("#retry").hidden=!1;try{sessionStorage.removeItem("gl")}catch{}}function r2(){if(document.hidden)return;let i=En.getContext(),t=i.drawingBufferWidth,e=new Uint8Array(t*4);for(let n of[.35,.5,.62]){i.readPixels(0,i.drawingBufferHeight*n|0,t,1,i.RGBA,i.UNSIGNED_BYTE,e);for(let s=4;s<e.length;s+=4)if(Math.abs(e[s]-e[0])+Math.abs(e[s+1]-e[1])+Math.abs(e[s+2]-e[2])>12)return}Un!=="basic"&&ng("blank")}function P0(){if(!(!hi||document.fullscreenElement))try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{})}catch{}}(async()=>{try{document.querySelectorAll("[data-t]").forEach(n=>{n.textContent={race:he.raceHi,bus:he.busHi,map:`${he.hi} \u0915\u0947 \u0928\u0915\u094D\u0938\u093E`,free:`Free drive in ${he.en}`,to:`${Co().hi} \u091A\u0932\u0935`,toEn:`Go to ${Co().en}`,taxi:he.id==="raipur"?"\u091F\u0947\u0938\u0928 \u0932\u0947 \u0938\u0941\u0930\u0942":"\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930 \u0932\u0947 \u0938\u0941\u0930\u0942"}[n.dataset.t]});let[i,t,e]=await zM();En=new eh({canvas:oe("#view"),antialias:!Pe.v,powerPreference:hi?"default":"high-performance",preserveDrawingBuffer:Gi.has("test")}),oe("#view").addEventListener("webglcontextlost",n=>{n.preventDefault(),ng("lost")}),En.setPixelRatio(Math.min(devicePixelRatio||1,Gn.pr)),En.toneMapping=xa,En.shadowMap.enabled=Gn.shadow>0,En.shadowMap.type=wr,Ke=new gs,Ht=new In(58,1,.4,1600),Gh(),addEventListener("resize",Gh),new ResizeObserver(Gh).observe(oe("#view")),_t=new xh(i,t,e,Ke,Gn,he),Ne=new Ch(_t,Ke),bi=new yh(Ke,En,Gn),T=new vh(_t,Ke),T.heat=0,Me=new _h(_t,Ke,Gn),e2(),z0=new Sh(Ke,Gn.rain||500),Vh=new wh(_t,Ke),Me.lights=Xh=new Th(Ke,_t),nd=new Ih(_t,Ke),Pe.v<2&&(B0=new Dh(_t,Ke,{high:420,mid:300}[Un]||110)),Pe.v||(k0=new Nh(Ke)),F0=new Ph(Ke),O0=new Lh(Ke);for(let n of[...ui])vi(n)||ui.delete(n);Gn.post&&(Vn=new bh(En,Gn.post>1)),jh(),li(_t.hub,gn,Mi[gn]||Le[gn].cols[0]),To(Qs.includes(Gi.get("t"))?Gi.get("t"):"evening"),document.querySelectorAll(".lvl").forEach(n=>n.classList.toggle("sel",n.dataset.q===(Un==="basic"?"low":Un))),oe("#best").textContent=So?`Best ${As(So)}`:"",rr(),oe("#bar i").style.width="100%",_t.refill(T.x,T.z,0,0);try{await Promise.race([En.compileAsync(Ke,Ht),new Promise(n=>setTimeout(n,6e3))])}catch{}if(Io)return;document.body.classList.add("ready"),yn("title");try{let n=JSON.parse(sessionStorage.go||"null");if(sessionStorage.removeItem("go"),n){let s=vi("gate"),r=_t.sites.gateAt;sr("free"),T.enter(n[0],n[1],s.rx,s.rz,Math.atan2(-r.dx,-r.dz),0),T.vx=-r.dx*n[2]*.6,T.vz=-r.dz*n[2]*.6,Je=T.h,Yh=1e9;for(let o=0;o<40&&_t.update(T.x,T.z,4);o++);To(n[3]),setTimeout(()=>ge(he.hi,`Welcome to ${he.en}`,3500),600),Yh=Xe}}catch{}try{sessionStorage.home&&(sessionStorage.removeItem("home"),od())}catch{}try{let n=JSON.parse(sessionStorage.at||"null");if(sessionStorage.removeItem("at"),n){sr("free"),T.enter(...n.slice(0,6)),Je=T.h;for(let s=0;s<40&&_t.update(T.x,T.z,4);s++);To(n[6])}}catch{}window.RAFTAAR={get P(){return T},get W(){return _t},get T(){return Me},step:tg,camera:Q0,jump:li,get metro(){return Ne},get ride(){return Yt},board:Y0,toMetro:$0,getDown:dd,goHome:od,hero:Zh,get me(){return ln},begin:sr,setTime:To,panel:yn,fullMap:Ro,inp:Hn,keys:$n,get cam(){return Ht},draw:md,get orb(){return Ze},garage:Eo,get train(){return Vh},get lights(){return Xh},get coins(){return nd},earn:ai,setV:(n,s)=>T.setVehicle(n,s),info2:()=>({calls:Vn?.calls,tris:Vn?.tris}),get job(){return Y},set state(n){De=n},get state(){return De},info:()=>({...En.info.render,geo:En.info.memory.geometries}),byId:vi,set camH(n){Je=n},get route(){return on},level:Un},Gi.has("test")||requestAnimationFrame(eg)}catch(i){console.error(i);try{if(/\d{3}$|fetch|network/i.test(i.message)&&!sessionStorage.rl){sessionStorage.rl=1,location.reload();return}}catch{}ig(/webgl/i.test(i.message)?"3D \u0938\u0941\u0930\u0942 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Tap to try again, or open this page in Chrome.":"\u0932\u094B\u0921 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Check the internet and try again.")}})();
