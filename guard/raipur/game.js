/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kd=0,Iu=1,jd=2;var pr=1,Qd=2,sa=3,Ns=0,_n=1,je=2,mr=0,Us=1,Mi=2,Pu=3,Lu=4,tp=5;var gr=100,ep=101,np=102,ip=103,sp=104,rp=200,ap=201,op=202,lp=203,Du=204,Nu=205,cp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,xp=214,yl=0,Ml=1,bl=2,Xr=3,Sl=4,wl=5,El=6,Tl=7,ec=0,_p=1,vp=2,Yi=0,Uu=1,Fu=2,zu=3,lo=4,Ou=5,Bu=6,ku=7;var Hu=300,cs=301,Fs=302,co=303,ho=304,sr=1e3,Oi=1001,Al=1002,$e=1003,nc=1004;var Gu=1005;var gn=1006,yp=1007;var hs=1008;var kn=1009,Vu=1010,Wu=1011,ra=1012,ic=1013,$n=1014,Zn=1015,Jn=1016,sc=1017,rc=1018,xr=1020,Xu=35902,qu=35899,Yu=1021,$u=1022,bi=1023,ki=1026,$i=1027,ac=1028,oc=1029,zs=1030,lc=1031;var cc=1033,uo=33776,fo=33777,po=33778,mo=33779,hc=35840,uc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,xc=37488,_c=37489,go=37490,vc=37491,yc=37808,Mc=37809,bc=37810,Sc=37811,wc=37812,Ec=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,zc=36283,Oc=36284,xo=36285,Bc=36286;var Da=2300,Rl=2301,_l=2302,xu=2303,_u=2400,vu=2401,yu=2402;var Mp=3200,Zu=3201;var _o=0,bp=1,us="",En="srgb",As="srgb-linear",Na="linear",Re="srgb";var vl=7680;var Sp=519,wp=512,Ep=513,Tp=514,Ju=515,Ap=516,Rp=517,Ku=518,ju=519,Cp=35044;var Qu="300 es",ai=2e3,qr=2001;function k0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var H0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(H0.Float16Array=Float16Array);function G0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=Ua("canvas");return i.style.display="block",i}var ud={},Yr=null;function tf(...i){let t="THREE."+i.shift();Yr?Yr("log",t,...i):console.log(t,...i)}function Pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Pp(i);let t="THREE."+i.shift();if(Yr)Yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Pp(i);let t="THREE."+i.shift();if(Yr)Yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bi(...i){let t=i.join(" ");t in ud||(ud[t]=!0,$t(...i))}function Lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dp={[yl]:yl,[bl]:El,[Sl]:Sl,[Xr]:wl,[Ml]:Ml,[El]:bl,[Tl]:Tl,[wl]:Xr},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vh=Math.PI/180,Fa=180/Math.PI;function aa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function V0(i,t){return(i%t+t)%t}function Wh(i,t,e){return(1-e)*i+e*t}function kc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ef(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ef(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function X0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ef(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],m=r[a+3];if(u!==m||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*m;g<0&&(d=-d,f=-f,p=-p,m=-m,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);x=Math.sin(x*v)/S,o=Math.sin(o*v)/S,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+m*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+m*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new H,fd=new Gi,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=s[0],g=s[3],x=s[6],v=s[1],S=s[4],y=s[7],w=s[2],M=s[5],_=s[8];return r[0]=a*m+o*v+l*w,r[3]=a*g+o*S+l*M,r[6]=a*x+o*y+l*_,r[1]=c*m+h*v+u*w,r[4]=c*g+h*S+u*M,r[7]=c*x+h*y+u*_,r[2]=d*m+f*v+p*w,r[5]=d*g+f*S+p*M,r[8]=d*x+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(s*c-h*n)*m,t[2]=(o*n-s*a)*m,t[3]=d*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-o*e)*m,t[6]=f*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(t,e)),this}rotate(t){return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qh=new se,dd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:Na,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var _e=q0();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ir===void 0&&(Ir=Ua("canvas")),Ir.width=t.width,Ir.height=t.height;let s=Ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,$r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yh(s[a].image)):r.push(Yh(s[a]))}else r=Yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var $0=0,$h=new H,Dn=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=gn,a=hs,o=bi,l=kn,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=aa(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Hu;Dn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,w=(x+1)/2,M=(h+d)/4,_=(u+m)/4,b=(p+g)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-m)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,m,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),a=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-m*c,e[9]=-o*l,e[2]=m-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d+m*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=m+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d-m*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=m-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,m=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+m,e[1]=l*u,e[5]=m*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,m=o*c;e[0]=l*h,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+m,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,J0)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ss.crossVectors(n,Wn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ss.crossVectors(n,Wn)),Ss.normalize(),ko.crossVectors(Wn,Ss),s[0]=Ss.x,s[4]=ko.x,s[8]=Wn.x,s[1]=Ss.y,s[5]=ko.y,s[9]=Wn.y,s[2]=Ss.z,s[6]=ko.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],S=n[7],y=n[11],w=n[15],M=s[0],_=s[4],b=s[8],R=s[12],E=s[1],I=s[5],D=s[9],L=s[13],z=s[2],W=s[6],X=s[10],B=s[14],F=s[3],O=s[7],G=s[11],K=s[15];return r[0]=a*M+o*E+l*z+c*F,r[4]=a*_+o*I+l*W+c*O,r[8]=a*b+o*D+l*X+c*G,r[12]=a*R+o*L+l*B+c*K,r[1]=h*M+u*E+d*z+f*F,r[5]=h*_+u*I+d*W+f*O,r[9]=h*b+u*D+d*X+f*G,r[13]=h*R+u*L+d*B+f*K,r[2]=p*M+m*E+g*z+x*F,r[6]=p*_+m*I+g*W+x*O,r[10]=p*b+m*D+g*X+x*G,r[14]=p*R+m*L+g*B+x*K,r[3]=v*M+S*E+y*z+w*F,r[7]=v*_+S*I+y*W+w*O,r[11]=v*b+S*D+y*X+w*G,r[15]=v*R+S*L+y*B+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],g=t[11],x=t[15],v=l*f-c*d,S=o*f-c*u,y=o*d-l*u,w=a*f-c*h,M=a*d-l*h,_=a*u-o*h;return e*(m*v-g*S+x*y)-n*(p*v-g*w+x*M)+s*(p*S-m*w+x*_)-r*(p*y-m*M+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],g=t[14],x=t[15],v=e*o-n*a,S=e*l-s*a,y=e*c-r*a,w=n*l-s*o,M=n*c-r*o,_=s*c-r*l,b=h*m-u*p,R=h*g-d*p,E=h*x-f*p,I=u*g-d*m,D=u*x-f*m,L=d*x-f*g,z=v*L-S*D+y*I+w*E-M*R+_*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*L-l*D+c*I)*W,t[1]=(s*D-n*L-r*I)*W,t[2]=(m*_-g*M+x*w)*W,t[3]=(d*M-u*_-f*w)*W,t[4]=(l*E-a*L-c*R)*W,t[5]=(e*L-s*E+r*R)*W,t[6]=(g*y-p*_-x*S)*W,t[7]=(h*_-d*y+f*S)*W,t[8]=(a*D-o*E+c*b)*W,t[9]=(n*E-e*D-r*b)*W,t[10]=(p*M-m*y+x*v)*W,t[11]=(u*y-h*M-f*v)*W,t[12]=(o*R-a*I-l*b)*W,t[13]=(e*I-n*R+s*b)*W,t[14]=(m*S-p*w-g*v)*W,t[15]=(h*w-u*S+d*v)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,m=a*h,g=a*u,x=o*u,v=l*c,S=l*h,y=l*u,w=n.x,M=n.y,_=n.z;return s[0]=(1-(m+x))*w,s[1]=(f+y)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+x))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+S)*_,s[9]=(g-v)*_,s[10]=(1-(d+m))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),l=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,m;if(l)p=r/(a-r),m=a*r/(a-r);else if(o===ai)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===qr)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,m;if(l)p=1/(a-r),m=a/(a-r);else if(o===ai)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===qr)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new H,di=new ye,Z0=new H(0,0,0),J0=new H(1,1,1),Ss=new H,ko=new H,Wn=new H,md=new ye,gd=new Gi,Vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,xd=new H,Lr=new Gi,ns=new ye,Ho=new H,Sa=new H,j0=new H,Q0=new Gi,_d=new H(1,0,0),vd=new H(0,1,0),yd=new H(0,0,1),Md={type:"added"},tg={type:"removed"},Dr={type:"childadded",child:null},Zh={type:"childremoved",child:null},Jh=!0,Kh=!0,Fe=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Vi,n=new Gi,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new se}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Jh,this.matrixWorldAutoUpdate=Kh,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(_d,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(yd,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_d,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ho.copy(t):Ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Sa,Ho,this.up):ns.lookAt(Ho,Sa,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(ns),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh=t}};Fe.DEFAULT_UP=new H(0,1,0);var Ln=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=V0(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jh(a,r,t+1/3),this.g=jh(a,r,t),this.b=jh(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=Np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return _e.workingToColorSpace(wn.copy(this),t),Math.round(me(wn.r*255,0,255))*65536+Math.round(me(wn.g*255,0,255))*256+Math.round(me(wn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=En){_e.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Qs),pi.s===0&&(pi.h=Qs.h),Qs.s===0&&(Qs.h=pi.h);let n=Wh(pi.h,Qs.h,e),s=Wh(pi.s,Qs.s,e),r=Wh(pi.l,Qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ut;Ut.NAMES=Np;var Oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new H,is=new H,Qh=new H,ss=new H,Nr=new H,Ur=new H,bd=new H,tu=new H,eu=new H,nu=new H,iu=new Be,su=new Be,ru=new Be,Ba=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),is.subVectors(n,e),Qh.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(is),l=mi.dot(Qh),c=is.dot(is),h=is.dot(Qh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(t,e),su.fromBufferAttribute(t,n),ru.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),is.subVectors(t,e),mi.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),mi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,n),Ur.subVectors(r,n),tu.subVectors(t,n);let l=Nr.dot(tu),c=Ur.dot(tu);if(l<=0&&c<=0)return e.copy(n);eu.subVectors(t,s);let h=Nr.dot(eu),u=Ur.dot(eu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Nr,a);nu.subVectors(t,r);let f=Nr.dot(nu),p=Ur.dot(nu);if(p>=0&&f<=p)return e.copy(r);let m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ur,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return bd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(bd,o);let x=1/(g+m+d);return a=m*x,o=d*x,e.copy(n).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wa),Vo.subVectors(this.max,wa),Fr.subVectors(t.a,wa),zr.subVectors(t.b,wa),Or.subVectors(t.c,wa),!au(ng,Fr,zr,Or,Vo)))return!1;ws.subVectors(zr,Fr),Es.subVectors(Or,zr),tr.subVectors(Fr,Or);let e=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-tr.z,tr.y,ws.z,0,-ws.x,Es.z,0,-Es.x,tr.z,0,-tr.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-tr.y,tr.x,0];return au(e,Fr,zr,Or,Vo)?(Wo.crossVectors(ws,Es),e=[Wo.x,Wo.y,Wo.z],au(e,Fr,zr,Or,Vo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new H,new H,new H,new H,new H,new H,new H,new H],gi=new H,Go=new Wi,Fr=new H,zr=new H,Or=new H,ws=new H,Es=new H,tr=new H,wa=new H,Vo=new H,Wo=new H,er=new H,ng=[1,0,0,0,1,0,0,0,1];function au(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){er.fromArray(i,r);let o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new H,Xo=new gt,ig=0,Ue=class extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cp,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?ef(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):W0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):X0(t,this.array)}};var ka=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ha=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},sg=new Wi,Ea=new H,ou=new H,Xi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(ou)),this.expandByPoint(Ea.copy(t.center).sub(ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rg=0,ri=new ye,lu=new Fe,Br=new H,Xn=new Wi,Ta=new Wi,Fi=new H,qo=new H,Yo=new H,Ae=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k0(t)?Ha:ka)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,Xn.min),Yo.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(qo.addVectors(Xn.min,Ta.min),Yo.addVectors(Xn.max,Ta.max),Xn.expandByPoint(qo),Xn.expandByPoint(Yo)):(Xn.expandByPoint(Ta.min),Xn.expandByPoint(Ta.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fi.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(t,c),Fi.add(Br)),s=Math.max(s,n.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new H,l[R]=new H;let h=new H,u=new H,d=new H,f=new gt,p=new gt,m=new gt,g=new H,x=new H;function v(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),m.sub(f);let D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(D),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(D),o[R].add(g),o[E].add(g),o[I].add(g),l[R].add(x),l[E].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,E=S.length;R<E;++R){let I=S[R],D=I.start,L=I.count;for(let z=D,W=Math.min(t.count,D+L);z<W;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new H,w=new H,M=new H,_=new H;function b(R){M.fromBufferAttribute(s,R),_.copy(M);let E=o[R];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,E);let D=w.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fi.fromBufferAttribute(t,e),Fi.normalize(),t.setXYZ(e,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Ue(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cu=new H,ag=new H,og=new se,xi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cu.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||og.getNormalMatrix(t),s=this.coplanarPoint(cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lg=0,vi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=Us,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Nu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new H,hu=new H,$o=new H,Zo=new H,Jr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hu.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(hu);let r=t.distanceTo(e)*.5,a=-this.direction.dot($o),o=Zo.dot(this.direction),l=-Zo.dot($o),c=Zo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hu).addScaledVector($o,d),f}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,m=e.y-a.y,g=e.z-a.z,x=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),_,b,R,E,I,D,L,z,W,X,B,F;if(y>=w&&y>=M?(R=l,D=u,W=p,F=x,l>=0?(_=c,b=h,E=d,I=f,L=m,z=g,X=v,B=S):(_=h,b=c,E=f,I=d,L=g,z=m,X=S,B=v)):w>=M?(R=c,D=d,W=m,F=v,c>=0?(_=h,b=l,E=f,I=u,L=g,z=p,X=S,B=x):(_=l,b=h,E=u,I=f,L=p,z=g,X=x,B=S)):(R=h,D=f,W=g,F=S,h>=0?(_=l,b=c,E=u,I=d,L=p,z=m,X=x,B=v):(_=c,b=l,E=d,I=u,L=m,z=p,X=v,B=x)),R===0)return null;let O=_/R,G=b/R,K=1/R,Q=E-O*D,at=I-G*D,q=L-O*W,tt=z-G*W,lt=X-O*F,dt=B-G*F,ot=lt*tt-dt*q,At=Q*dt-at*lt,kt=q*at-tt*Q;if(s){if(ot<0||At<0||kt<0)return null}else if((ot<0||At<0||kt<0)&&(ot>0||At>0||kt>0))return null;let Dt=ot+At+kt;if(Dt===0)return null;let Xt=K*(ot*D+At*W+kt*F);return(Dt>0?Xt<0:Xt>0)?null:this.at(Xt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sd=new ye,nr=new Jr,Jo=new Xi,wd=new H,Ko=new H,jo=new H,Qo=new H,Ed=new H,Td=new H,Ad=new H,tl=new gt,el=new gt,nl=new gt,uu=new Be,il=new Be,Rd=new H,sl=new H,oe=class extends Fe{constructor(t=new Ae,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){il.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(uu.fromBufferAttribute(a[c],e),o?il.addScaledVector(uu,u):il.addScaledVector(uu.sub(n),u))}n.add(il)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Jo.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Jo,wd)===null||nr.origin.distanceToSquared(wd)>(t.far-t.near)**2))&&(Sd.copy(r).invert(),nr.copy(t.ray).applyMatrix4(Sd),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=S;y<w;y+=3){let M=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=rl(this,x,t,n,c,h,u,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=rl(this,a,t,n,c,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=S;y<w;y+=3){let M=y,_=y+1,b=y+2;s=rl(this,x,t,n,c,h,u,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=g,S=g+1,y=g+2;s=rl(this,a,t,n,c,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function cg(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ns,o),l===null)return null;sl.copy(o),sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:i}}function rl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ko),i.getVertexAttribute("position",l,jo),i.getVertexAttribute("position",c,Qo);let h=cg(i,t,e,n,Ko,jo,Qo,Rd);if(h){let u=new H;Ba.getBarycoord(Rd,Ko,jo,Qo,u),s&&(i.getVertexAttribute("uv",o,tl),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,nl),h.uv=new gt().addScaledVector(tl,u.x).addScaledVector(el,u.y).addScaledVector(nl,u.z)),r&&(i.getVertexAttribute("uv1",o,tl),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,nl),h.uv1=new gt().addScaledVector(tl,u.x).addScaledVector(el,u.y).addScaledVector(nl,u.z)),a&&(i.getVertexAttribute("normal",o,Ed),i.getVertexAttribute("normal",l,Td),i.getVertexAttribute("normal",c,Ad),h.normal=new H().addScaledVector(Ed,u.x).addScaledVector(Td,u.y).addScaledVector(Ad,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};Ba.getNormal(Ko,jo,Qo,d.normal),h.face=d,h.barycoord=u}return h}var Ga=class extends Dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,h=$e,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new ye,Cd=new ye,al=[],Id=new Wi,hg=new ye,Aa=new oe,Ra=new Xi,rn=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Id.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Ra.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Cd.multiplyMatrices(n,kr),Aa.matrixWorld=Cd,Aa.raycast(t,al);for(let a=0,o=al.length;a<o;a++){let l=al[a];l.instanceId=r,l.object=this,e.push(l)}al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,ac,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new Xi,ug=new gt(.5,.5),ol=new H,Rs=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],g=r[10],x=r[11],v=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,x-p,w-v).normalize(),s[1].setComponents(c+a,f+h,x+p,w+v).normalize(),s[2].setComponents(c+o,f+u,x+m,w+S).normalize(),s[3].setComponents(c-o,f-u,x-m,w-S).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,x-g,w-y).normalize();else if(s[4].setComponents(c-l,f-d,x-g,w-y).normalize(),e===ai)s[5].setComponents(c+l,f+d,x+g,w+y).normalize();else if(e===qr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=ug.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new ye,Ll=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kr=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new H,Nl=new H,Ld=new ye,Ca=new Jr,ll=new Xi,fu=new H,Dd=new H,Ul=class extends Fe{constructor(t=new Ae,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Nl);t.setAttribute("lineDistance",new ue(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;Ld.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(Ld);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=f,g=p-1;m<g;m+=c){let x=h.getX(m),v=h.getX(m+1),S=cl(this,t,Ca,l,x,v,m);S&&e.push(S)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(f),x=cl(this,t,Ca,l,m,g,p-1);x&&e.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=f,g=p-1;m<g;m+=c){let x=cl(this,t,Ca,l,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=cl(this,t,Ca,l,p-1,f,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Dl.fromBufferAttribute(o,s),Nl.fromBufferAttribute(o,r),e.distanceSqToSegment(Dl,Nl,fu,Dd)>n)return;fu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fu);if(!(c<t.near||c>t.far))return{distance:c,point:Dd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Nd=new H,Ud=new H,or=class extends Ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nd.fromBufferAttribute(e,s),Ud.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nd.distanceTo(Ud);t.setAttribute("lineDistance",new ue(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cs=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new ye,Mu=new Jr,hl=new Xi,ul=new H,lr=class extends Fe{constructor(t=new Ae,e=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;Fd.copy(s).invert(),Mu.copy(t.ray).applyMatrix4(Fd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,m=f;p<m;p++){let g=c.getX(p);ul.fromBufferAttribute(u,g),zd(ul,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,m=f;p<m;p++)ul.fromBufferAttribute(u,p),zd(ul,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zd(i,t,e,n,s,r,a){let o=Mu.distanceSqToPoint(i);if(o<e){let l=new H;Mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Va=class extends Dn{constructor(t=[],e=cs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends Dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Dn{constructor(t,e,n=$n,s,r,a,o=$e,l=$e,c,h=ki,u=1){if(h!==ki&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wa=class extends yi{constructor(t,e=$n,n=cs,s,r,a=$e,o=$e,l,c=ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xa=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jr=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function p(m,g,x,v,S,y,w,M,_,b,R){let E=y/_,I=w/b,D=y/2,L=w/2,z=M/2,W=_+1,X=b+1,B=0,F=0,O=new H;for(let G=0;G<X;G++){let K=G*I-L;for(let Q=0;Q<W;Q++){let at=Q*E-D;O[m]=at*v,O[g]=K*S,O[x]=z,c.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[x]=M>0?1:-1,h.push(O.x,O.y,O.z),u.push(Q/_),u.push(1-G/b),B+=1}}for(let G=0;G<b;G++)for(let K=0;K<_;K++){let Q=d+K+W*G,at=d+K+W*(G+1),q=d+(K+1)+W*(G+1),tt=d+(K+1)+W*G;l.push(Q,at,tt),l.push(at,q,tt),F+=6}o.addGroup(f,F,R),f+=F,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qa=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ya=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,m=[],g=n/2,x=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function v(){let y=new H,w=new H,M=0,_=(e-t)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,I=E*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,z=L*l+o,W=Math.sin(z),X=Math.cos(z);w.x=I*W,w.y=-E*n+g,w.z=I*X,u.push(w.x,w.y,w.z),y.set(W,_,X).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-E),R.push(p++)}m.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=m[R][b],I=m[R+1][b],D=m[R+1][b+1],L=m[R][b+1];(t>0||R!==0)&&(h.push(E,I,L),M+=3),(e>0||R!==r-1)&&(h.push(I,D,L),M+=3)}c.addGroup(x,M,0),x+=M}function S(y){let w=p,M=new gt,_=new H,b=0,R=y===!0?t:e,E=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let D=0;D<=s;D++){let z=D/s*l+o,W=Math.cos(z),X=Math.sin(z);_.x=R*X,_.y=g*E,_.z=R*W,u.push(_.x,_.y,_.z),d.push(0,E,0),M.x=W*.5+.5,M.y=X*.5*E+.5,f.push(M.x,M.y),p++}for(let D=0;D<s;D++){let L=w+D,z=I+D;y===!0?h.push(z,z+1,L):h.push(z+1,z,L),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new ye;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Qr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Od=new H,Bd=new H,du=new nf,pu=new nf,mu=new nf,zl=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bd.subVectors(s[0],s[1]).add(s[0]),c=Bd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),du.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,m,g),pu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,m,g),mu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(du.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(du.calc(l),pu.calc(l),mu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function fg(i,t){let e=1-i;return e*e*t}function dg(i,t){return 2*(1-i)*i*t}function pg(i,t){return i*i*t}function Pa(i,t,e,n){return fg(i,t)+dg(i,e)+pg(i,n)}function mg(i,t){let e=1-i;return e*e*e*t}function gg(i,t){let e=1-i;return 3*e*e*i*t}function xg(i,t){return 3*(1-i)*i*i*t}function _g(i,t){return i*i*i*t}function La(i,t,e,n,s){return mg(i,t)+gg(i,e)+xg(i,n)+_g(i,s)}var $a=class extends qn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(t,s.x,r.x,a.x,o.x),La(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends qn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(t,s.x,r.x,a.x,o.x),La(t,s.y,r.y,a.y,o.y),La(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends qn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends qn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends qn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends qn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y),Pa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kd(o,l.x,c.x,h.x,u.x),kd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},bu=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:zl,CubicBezierCurve:$a,CubicBezierCurve3:Ol,EllipseCurve:Qr,LineCurve:Za,LineCurve3:Bl,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:kl,SplineCurve:Ka}),Hl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ja=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Za(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ja(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new $a(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Qr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Is=class extends ja{constructor(t){super(t),this.uuid=aa(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ja().fromJSON(s))}return this}};function vg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Up(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Qa(r,a,e,o,l,c,0),a}function Up(i,t,e,n,s){let r;if(s===Ug(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Hd(a/n|0,i[a],i[a+1],r);return r&&ta(r,r.next)&&(eo(r),r=r.next),r}function cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ta(e,e.next)||Ye(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Cg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mg(i,n,s,r):yg(i)){t.push(l.i,i.i,c.i),eo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bg(cr(i),t),Qa(i,t,e,n,s,r,2)):a===2&&Sg(i,t,e,n,s,r):Qa(cr(i),t,e,n,s,r,1);break}}}function yg(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ia(s,o,r,l,a,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),m=Math.max(o,l,c),g=Math.max(h,u,d),x=Su(f,p,t,e,n),v=Su(m,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=x&&y&&y.z<=v;){if(S.x>=f&&S.x<=m&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ia(o,h,l,u,c,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ia(o,h,l,u,c,d,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=x;){if(S.x>=f&&S.x<=m&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Ia(o,h,l,u,c,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ia(o,h,l,u,c,d,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ta(n,s)&&zp(n,e,e.next,s)&&to(n,s)&&to(s,n)&&(t.push(n.i,e.i,s.i),eo(e),eo(e.next),e=i=s),e=e.next}while(e!==i);return cr(e)}function Sg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lg(a,o)){let l=Op(a,o);a=cr(a,a.next),l=cr(l,l.next),Qa(a,t,e,n,s,r,0),Qa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Up(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Pg(c))}s.sort(Eg);for(let r=0;r<s.length;r++)e=Tg(s[r],e);return e}function Eg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Tg(i,t){let e=Ag(i,t);if(!e)return t;let n=Op(e,i);return cr(n,n.next),cr(e,e.next)}function Ag(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ta(i,e))return e;do{if(ta(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);to(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Rg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Rg(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function Cg(i,t,e,n){let s=i;do s.z===0&&(s.z=Su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ia(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fp(i,t,e,n,s,r,a,o)}function Lg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dg(i,t)&&(to(i,t)&&to(t,i)&&Ng(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||ta(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ta(i,t){return i.x===t.x&&i.y===t.y}function zp(i,t,e,n){let s=dl(Ye(i,t,e)),r=dl(Ye(i,t,n)),a=dl(Ye(e,n,i)),o=dl(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&fl(i,e,t)||r===0&&fl(i,n,t)||a===0&&fl(e,i,n)||o===0&&fl(e,t,n))}function fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dl(i){return i>0?1:i<0?-1:0}function Dg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function to(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function Ng(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Op(i,t){let e=wu(i.i,i.x,i.y),n=wu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hd(i,t,e,n){let s=wu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ug(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Eu=class{static triangulate(t,e,n=2){return vg(t,e,n)}},_i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gd(t),Vd(n,t);let a=t.length;e.forEach(Gd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vd(n,e[l]);let o=Eu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hr=class i extends Ae{constructor(t=new Is([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Fg,S,y=!1,w,M,_,b;if(x){S=x.getSpacedPoints(h),y=!0,d=!1;let nt=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,nt),M=new H,_=new H,b=new H}d||(g=0,f=0,p=0,m=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!_i.isClockWise(E)&&(E=E.reverse());for(let nt=0,pt=I.length;nt<pt;nt++){let mt=I[nt];_i.isClockWise(mt)&&(I[nt]=mt.reverse())}function L(nt){let mt=10000000000000001e-36,bt=nt[0];for(let ft=1;ft<=nt.length;ft++){let Nt=ft%nt.length,Ct=nt[Nt],jt=Ct.x-bt.x,Wt=Ct.y-bt.y,ie=jt*jt+Wt*Wt,k=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(bt.x),Math.abs(bt.y)),Ie=mt*k*k;if(ie<=Ie){nt.splice(Nt,1),ft--;continue}bt=Ct}}L(E),I.forEach(L);let z=I.length,W=E;for(let nt=0;nt<z;nt++){let pt=I[nt];E=E.concat(pt)}function X(nt,pt,mt){return pt||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,mt)}let B=E.length;function F(nt,pt,mt){let bt,ft,Nt,Ct=nt.x-pt.x,jt=nt.y-pt.y,Wt=mt.x-nt.x,ie=mt.y-nt.y,k=Ct*Ct+jt*jt,Ie=Ct*ie-jt*Wt;if(Math.abs(Ie)>Number.EPSILON){let Qt=Math.sqrt(k),ve=Math.sqrt(Wt*Wt+ie*ie),xt=pt.x-jt/Qt,Pe=pt.y+Ct/Qt,zt=mt.x-ie/ve,Zt=mt.y+Wt/ve,P=((zt-xt)*ie-(Zt-Pe)*Wt)/(Ct*ie-jt*Wt);bt=xt+Ct*P-nt.x,ft=Pe+jt*P-nt.y;let T=bt*bt+ft*ft;if(T<=2)return new gt(bt,ft);Nt=Math.sqrt(T/2)}else{let Qt=!1;Ct>Number.EPSILON?Wt>Number.EPSILON&&(Qt=!0):Ct<-Number.EPSILON?Wt<-Number.EPSILON&&(Qt=!0):Math.sign(jt)===Math.sign(ie)&&(Qt=!0),Qt?(bt=-jt,ft=Ct,Nt=Math.sqrt(k)):(bt=Ct,ft=jt,Nt=Math.sqrt(k/2))}return new gt(bt/Nt,ft/Nt)}let O=[];for(let nt=0,pt=W.length,mt=pt-1,bt=nt+1;nt<pt;nt++,mt++,bt++)mt===pt&&(mt=0),bt===pt&&(bt=0),O[nt]=F(W[nt],W[mt],W[bt]);let G=[],K,Q=O.concat();for(let nt=0,pt=z;nt<pt;nt++){let mt=I[nt];K=[];for(let bt=0,ft=mt.length,Nt=ft-1,Ct=bt+1;bt<ft;bt++,Nt++,Ct++)Nt===ft&&(Nt=0),Ct===ft&&(Ct=0),K[bt]=F(mt[bt],mt[Nt],mt[Ct]);G.push(K),Q=Q.concat(K)}let at;if(g===0)at=_i.triangulateShape(W,I);else{let nt=[],pt=[];for(let mt=0;mt<g;mt++){let bt=mt/g,ft=f*Math.cos(bt*Math.PI/2),Nt=p*Math.sin(bt*Math.PI/2)+m;for(let Ct=0,jt=W.length;Ct<jt;Ct++){let Wt=X(W[Ct],O[Ct],Nt);At(Wt.x,Wt.y,-ft),bt===0&&nt.push(Wt)}for(let Ct=0,jt=z;Ct<jt;Ct++){let Wt=I[Ct];K=G[Ct];let ie=[];for(let k=0,Ie=Wt.length;k<Ie;k++){let Qt=X(Wt[k],K[k],Nt);At(Qt.x,Qt.y,-ft),bt===0&&ie.push(Qt)}bt===0&&pt.push(ie)}}at=_i.triangulateShape(nt,pt)}let q=at.length,tt=p+m;for(let nt=0;nt<B;nt++){let pt=d?X(E[nt],Q[nt],tt):E[nt];y?(_.copy(w.normals[0]).multiplyScalar(pt.x),M.copy(w.binormals[0]).multiplyScalar(pt.y),b.copy(S[0]).add(_).add(M),At(b.x,b.y,b.z)):At(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<B;pt++){let mt=d?X(E[pt],Q[pt],tt):E[pt];y?(_.copy(w.normals[nt]).multiplyScalar(mt.x),M.copy(w.binormals[nt]).multiplyScalar(mt.y),b.copy(S[nt]).add(_).add(M),At(b.x,b.y,b.z)):At(mt.x,mt.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){let pt=nt/g,mt=f*Math.cos(pt*Math.PI/2),bt=p*Math.sin(pt*Math.PI/2)+m;for(let ft=0,Nt=W.length;ft<Nt;ft++){let Ct=X(W[ft],O[ft],bt);At(Ct.x,Ct.y,u+mt)}for(let ft=0,Nt=I.length;ft<Nt;ft++){let Ct=I[ft];K=G[ft];for(let jt=0,Wt=Ct.length;jt<Wt;jt++){let ie=X(Ct[jt],K[jt],bt);y?At(ie.x,ie.y+S[h-1].y,S[h-1].x+mt):At(ie.x,ie.y,u+mt)}}}lt(),dt();function lt(){let nt=s.length/3;if(d){let pt=0,mt=B*pt;for(let bt=0;bt<q;bt++){let ft=at[bt];kt(ft[2]+mt,ft[1]+mt,ft[0]+mt)}pt=h+g*2,mt=B*pt;for(let bt=0;bt<q;bt++){let ft=at[bt];kt(ft[0]+mt,ft[1]+mt,ft[2]+mt)}}else{for(let pt=0;pt<q;pt++){let mt=at[pt];kt(mt[2],mt[1],mt[0])}for(let pt=0;pt<q;pt++){let mt=at[pt];kt(mt[0]+B*h,mt[1]+B*h,mt[2]+B*h)}}n.addGroup(nt,s.length/3-nt,0)}function dt(){let nt=s.length/3,pt=0;ot(W,pt),pt+=W.length;for(let mt=0,bt=I.length;mt<bt;mt++){let ft=I[mt];ot(ft,pt),pt+=ft.length}n.addGroup(nt,s.length/3-nt,1)}function ot(nt,pt){let mt=nt.length;for(;--mt>=0;){let bt=mt,ft=mt-1;ft<0&&(ft=nt.length-1);for(let Nt=0,Ct=h+g*2;Nt<Ct;Nt++){let jt=B*Nt,Wt=B*(Nt+1),ie=pt+bt+jt,k=pt+ft+jt,Ie=pt+ft+Wt,Qt=pt+bt+Wt;Dt(ie,k,Ie,Qt)}}}function At(nt,pt,mt){l.push(nt),l.push(pt),l.push(mt)}function kt(nt,pt,mt){Xt(nt),Xt(pt),Xt(mt);let bt=s.length/3,ft=v.generateTopUV(n,s,bt-3,bt-2,bt-1);Gt(ft[0]),Gt(ft[1]),Gt(ft[2])}function Dt(nt,pt,mt,bt){Xt(nt),Xt(pt),Xt(bt),Xt(pt),Xt(mt),Xt(bt);let ft=s.length/3,Nt=v.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Gt(Nt[0]),Gt(Nt[1]),Gt(Nt[3]),Gt(Nt[1]),Gt(Nt[2]),Gt(Nt[3])}function Xt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Gt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bu[s.type]().fromJSON(s)),new i(n,t.options)}},Fg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],m=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(d,1-p),new gt(m,1-x)]:[new gt(o,1-l),new gt(h,1-u),new gt(f,1-p),new gt(g,1-x)]}};function zg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],m=[],g=[];for(let x=0;x<h;x++){let v=x*d-a;for(let S=0;S<c;S++){let y=S*u-r;p.push(y,-v,0),m.push(0,0,1),g.push(S/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let S=v+c*x,y=v+c*(x+1),w=v+1+c*(x+1),M=v+1+c*x;f.push(S,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,d=new H,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let v=[],S=x/n,y=a+S*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),_=0;x===0&&a===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let R=b/e,E=s+R*r;u.x=-M*Math.cos(E),u.y=w,u.z=M*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(R+_,1-S),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let S=h[x][v+1],y=h[x][v],w=h[x+1][v],M=h[x+1][v+1];(x!==0||a>0)&&f.push(S,y,M),(x!==n-1||l<Math.PI)&&f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wd(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function Wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Og(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Hc={clone:_r,merge:An},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gl=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fr=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var we=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ea=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=t,o=2*e-n;break;case yu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=t,l=2*n-e;break;case yu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+v*a[c+w]+S*a[l+w]+y*a[u+w];return r}},Xl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ql=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yl=class extends Ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),m=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let m=a[c+p],g=a[l+p],x=f*d+p*2,v=u[x],S=u[x+1],y=t*d+p*2,w=h[y],M=h[y+1],_=Gg(n,e,v,w,s);r[p]=Bp(_,m,S,M,g)}return r}};function Bp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Bp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Hg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pl(t.settings)&&(n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break;case xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pl(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pl(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&G0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Rl;var Ls=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Da;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="color";var Zl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},no=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Da;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new jl,Ql=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},io=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gu=new ye,Yd=new H,$d=new H,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yd),$d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ml=new H,gl=new Gi,zi=new H,ro=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ml,gl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ml,gl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new H,Zd=new gt,Jd=new gt,Tn=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,Jd),e.subVectors(Jd,Zd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tu=class extends so{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Fa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ao=class extends na{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var dr=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Au=class extends so{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Gr=-90,Vr=1,ia=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Gr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Gr,Vr,t,e);r.layers=this.layers,this.add(r);let a=new Tn(Gr,Vr,t,e);a.layers=this.layers,this.add(a);let o=new Tn(Gr,Vr,t,e);o.layers=this.layers,this.add(o);let l=new Tn(Gr,Vr,t,e);l.layers=this.layers,this.add(l);let c=new Tn(Gr,Vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tc=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rf="\\[\\]\\.:\\/",Vg=new RegExp("["+rf+"]","g"),af="[^"+rf+"]",Wg="[^"+rf.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",af),qg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),Zg=new RegExp("^"+Xg+qg+Yg+$g+"$"),Jg=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],Ru=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=Zg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(n)||xl.includes(e.objectIndex)||xl.includes(s)||xl.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Ru;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function of(i,t,e,n){let s=Kg(n);switch(e){case Yu:return i*t;case ac:return i*t/s.components*s.byteLength;case oc:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case $u:return i*t*3/s.components*s.byteLength;case bi:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:case dc:return Math.max(i,16)*Math.max(t,8)/4;case hc:case fc:return Math.max(i,8)*Math.max(t,8)/2;case pc:case mc:case xc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gc:case go:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xo:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kg(i){switch(i){case kn:case Vu:return{byteLength:1,components:1};case ra:case Wu:case Jn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case $n:case ic:case Zn:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let m=d[f],g=d[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var t1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e1=`#ifdef USE_ALPHAHASH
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
#endif`,n1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,o1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,c1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d1=`#ifdef USE_IRIDESCENCE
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
#endif`,p1=`#ifdef USE_BUMPMAP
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S1=`#define PI 3.141592653589793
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
} // validated`,w1=`vec3 transformedNormal = objectNormal;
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
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X1=`#ifdef USE_ANISOTROPY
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,K1=`uniform sampler2D dfgLUT;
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
}`,j1=`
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform float backgroundBlurriness;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,__=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,y_=`#define NORMAL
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
}`,M_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,T_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,I_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:t1,alphahash_pars_fragment:e1,alphamap_fragment:n1,alphamap_pars_fragment:i1,alphatest_fragment:s1,alphatest_pars_fragment:r1,aomap_fragment:a1,aomap_pars_fragment:o1,batching_pars_vertex:l1,batching_vertex:c1,begin_vertex:h1,beginnormal_vertex:u1,bsdfs:f1,iridescence_fragment:d1,bumpmap_pars_fragment:p1,clipping_planes_fragment:m1,clipping_planes_pars_fragment:g1,clipping_planes_pars_vertex:x1,clipping_planes_vertex:_1,color_fragment:v1,color_pars_fragment:y1,color_pars_vertex:M1,color_vertex:b1,common:S1,defaultnormal_vertex:w1,displacementmap_pars_vertex:E1,displacementmap_vertex:T1,emissivemap_fragment:A1,emissivemap_pars_fragment:R1,colorspace_fragment:C1,colorspace_pars_fragment:I1,envmap_fragment:P1,envmap_common_pars_fragment:L1,envmap_pars_fragment:D1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:X1,envmap_vertex:U1,fog_vertex:F1,fog_pars_vertex:z1,fog_fragment:O1,fog_pars_fragment:B1,gradientmap_pars_fragment:k1,lightmap_pars_fragment:H1,lights_lambert_fragment:G1,lights_lambert_pars_fragment:V1,lights_pars_begin:W1,lights_toon_fragment:q1,lights_toon_pars_fragment:Y1,lights_phong_fragment:$1,lights_phong_pars_fragment:Z1,lights_physical_fragment:J1,lights_physical_pars_fragment:K1,lights_fragment_begin:j1,lights_fragment_maps:Q1,lights_fragment_end:tx,lightprobes_pars_fragment:ex,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ax,map_pars_fragment:ox,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:_x,normal_pars_fragment:vx,normal_pars_vertex:yx,normal_vertex:Mx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:zx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:kx,skinning_vertex:Hx,skinnormal_vertex:Gx,specularmap_fragment:Vx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Yx,transmission_pars_fragment:$x,uv_pars_fragment:Zx,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:jx,background_vert:Qx,background_frag:t_,backgroundCube_vert:e_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:a_,distance_vert:o_,distance_frag:l_,equirect_vert:c_,equirect_frag:h_,linedashed_vert:u_,linedashed_frag:f_,meshbasic_vert:d_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:x_,meshmatcap_frag:__,meshnormal_vert:v_,meshnormal_frag:y_,meshphong_vert:M_,meshphong_frag:b_,meshphysical_vert:S_,meshphysical_frag:w_,meshtoon_vert:E_,meshtoon_frag:T_,points_vert:A_,points_frag:R_,shadow_vert:C_,shadow_frag:I_,sprite_vert:P_,sprite_frag:L_},Mo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:mr});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=gn),new ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ia(1,10,null),this._boxMesh=new oe(new jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===cs||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xc(i,t,e){return new Mo(i,{minFilter:hs,generateMipmaps:t,type:Jn,colorSpace:As,depthBuffer:e})}function ca(i,t,e){return new Ze({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:_n,blending:mr,depthTest:!1,depthWrite:!1})}function Hp(i){return ca(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gp(i){return ca(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D_=256,Vp=256,N_=512,hf=class{constructor(t){this._cubeMapGenerator=new Wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kc(6/r),16),D_),o=Math.min(2*a,Vp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xc(a,!1,!1),n.texture.minFilter=gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=U_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===cs||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(kc(s),Vp),N_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function U_(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ji={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ji.physical={uniforms:An([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Gc={r:0,b:0,g:0},F_=new ye,cm=new se;cm.set(-1,0,0,0,1,0,0,0,1);function z_(i,t,e,n,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function m(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=M.mapping;(_===cs||_===Fs||_===co||_===ho)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=t.get(M)}return M}function g(w){let M=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new hf(i)),_.renderTarget=p.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function x(w){let M=!1,_=m(w);_===null?S(a,o):_&&_.isColor&&(S(_,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,M){let _=m(M);_&&_.isCubeTexture?(c===void 0&&(c=new oe(new jr(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:_r(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cm),c.material.toneMapped=_e.getTransfer(_.colorSpace)!==Re,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new pn(2,2),new Ze({name:"BackgroundMaterial",uniforms:_r(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_e.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,M){w.getRGB(Gc,sf(i)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:x,addToRenderList:v,dispose:y}}function O_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,D,L,z,W){let X=!1,B=u(I,z,L,D);r!==B&&(r=B,c(r.object)),X=f(I,z,L,W),X&&p(I,z,L,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(I,D,L,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,D,L,z){let W=z.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let B=I.isInstancedMesh===!0?I.id:0,F=X[B];F===void 0&&(F={},X[B]=F);let O=F[L.id];O===void 0&&(O={},F[L.id]=O);let G=O[W];return G===void 0&&(G=d(l()),O[W]=G),G}function d(I){let D=[],L=[],z=[];for(let W=0;W<e;W++)D[W]=0,L[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:z,object:I,attributes:{},index:null}}function f(I,D,L,z){let W=r.attributes,X=D.attributes,B=0,F=L.getAttributes();for(let O in F)if(F[O].location>=0){let K=W[O],Q=X[O];if(Q===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function p(I,D,L,z){let W={},X=D.attributes,B=0,F=L.getAttributes();for(let O in F)if(F[O].location>=0){let K=X[O];K===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),W[O]=Q,B++}r.attributes=W,r.attributesNum=B,r.index=z}function m(){let I=r.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function g(I){x(I,0)}function x(I,D){let L=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;L[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),W[I]!==D&&(i.vertexAttribDivisor(I,D),W[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let L=0,z=D.length;L<z;L++)D[L]!==I[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function S(I,D,L,z,W,X,B){B===!0?i.vertexAttribIPointer(I,D,L,W,X):i.vertexAttribPointer(I,D,L,z,W,X)}function y(I,D,L,z){m();let W=z.attributes,X=L.getAttributes(),B=D.defaultAttributeValues;for(let F in X){let O=X[F];if(O.location>=0){let G=W[F];if(G===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let K=G.normalized,Q=G.itemSize,at=t.get(G);if(at===void 0)continue;let q=at.buffer,tt=at.type,lt=at.bytesPerElement,dt=tt===i.INT||tt===i.UNSIGNED_INT||G.gpuType===ic;if(G.isInterleavedBufferAttribute){let ot=G.data,At=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,kt=G.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Dt=0;Dt<O.locationSize;Dt++)x(O.location+Dt,ot.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Dt=0;Dt<O.locationSize;Dt++)g(O.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Dt=0;Dt<O.locationSize;Dt++)S(O.location+Dt,Q/O.locationSize,tt,K,At*lt,(kt+Q/O.locationSize*Dt)*lt,dt)}else{if(G.isInstancedBufferAttribute){for(let ot=0;ot<O.locationSize;ot++)x(O.location+ot,G.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ot=0;ot<O.locationSize;ot++)g(O.location+ot);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ot=0;ot<O.locationSize;ot++)S(O.location+ot,Q/O.locationSize,tt,K,Q*lt,Q/O.locationSize*ot*lt,dt)}}else if(B!==void 0){let K=B[F];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}v()}function w(){R();for(let I in n){let D=n[I];for(let L in D){let z=D[L];for(let W in z){let X=z[W];for(let B in X)h(X[B].object),delete X[B];delete z[W]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let L in D){let z=D[L];for(let W in z){let X=z[W];for(let B in X)h(X[B].object),delete X[B];delete z[W]}}delete n[I.id]}function _(I){for(let D in n){let L=n[D];for(let z in L){let W=L[z];if(W[I.id]===void 0)continue;let X=W[I.id];for(let B in X)h(X[B].object),delete X[B];delete W[I.id]}}}function b(I){for(let D in n){let L=n[D],z=I.isInstancedMesh===!0?I.id:0,W=L[z];if(W!==void 0){for(let X in W){let B=W[X];for(let F in B)h(B[F].object),delete B[F];delete W[X]}delete L[z],Object.keys(L).length===0&&delete n[D]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function B_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==bi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==kn&&_!==Zn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:M}}function H_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xi,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,S=v*4,y=x.clippingState||null;l.value=y,y=h(p,d,S,f);for(let w=0;w!==S;++w)y[w]=e[w];x.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let x=f+m*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,y=f;S!==m;++S,y+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var Wp=256,G_=3,V_=20,hm=256,um=16,W_=3,X_=new H,q_=new Ut,la=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=X_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(q_));let g=new ia(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wp,kc(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Fs?this._setSize(t.image.length===0?Wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xc(t,!1,!1),n=Math.log2(t)-G_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y_(),this._integrationMaterial=$_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/um);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-W_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Y_(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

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
	`)}function $_(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function Z_(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V_}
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
	`)}function J_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===co||f===ho)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let m=new Mo(p.height);return m.fromEquirectangularTexture(i,d),t.set(d,m),d.addEventListener("dispose",c),o(m.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===co||f===ho,m=f===cs||f===Fs;if(p||m){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new la(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||m&&v&&l(v)?(n===null&&(n=new la(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===co?d.mapping=cs:f===ho&&(d.mapping=Fs),d}function l(d){let f=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function K_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bi("WebGLRenderer: "+n+" extension not supported."),s}}}function j_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function h(p){let m=p.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER)}function u(p){let m=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let v=m!==null?m.count:g.count-1,S=g.count>=65535?Ha:ka,y=new S(Math.ceil(v/3)*6,1),w=y.array;if(m!==null){let _=m.array;x=m.version;for(let b=0,R=0;b<v;b+=3){let E=_[b+0],I=_[b+1],D=_[b+2];w[R++]=E,w[R++]=I,w[R++]=I,w[R++]=D,w[R++]=D,w[R++]=E}}else{x=g.version;for(let _=0,b=0;_<v;_+=3){let R=_+0,E=_+1,I=_+2;w[b++]=R,w[b++]=E,w[b++]=E,w[b++]=I,w[b++]=I,w[b++]=R}}y.version=x;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function d(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let m=s[p].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Q_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let m=0;for(let g=0;g<f;g++)m+=d[g];e.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ev(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),m===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*u),_=new rr(M,y,w,u);_.type=Zn,_.needsUpdate=!0;let b=S*4;for(let E=0;E<u;E++){let I=g[E],D=x[E],L=v[E],z=y*w*4*E;for(let W=0;W<I.count;W++){let X=W*b;f===!0&&(s.fromBufferAttribute(I,W),M[z+X+0]=s.x,M[z+X+1]=s.y,M[z+X+2]=s.z,M[z+X+3]=0),p===!0&&(s.fromBufferAttribute(D,W),M[z+X+4]=s.x,M[z+X+5]=s.y,M[z+X+6]=s.z,M[z+X+7]=0),m===!0&&(s.fromBufferAttribute(L,W),M[z+X+8]=s.x,M[z+X+9]=s.y,M[z+X+10]=s.z,M[z+X+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new gt(y,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function nv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var iv={[Uu]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[zu]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function sv(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(h,u),f=new dr(-1,1,1,-1,0,1),p=null,m=null,g=!1,x,v=null,S=[],y=!1,w=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,b=a.height;S.length>0&&o===null&&(o=new Nn(_,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(_,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new yi(_,b),r===!0&&(c.format=$i,c.type=xr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(_,b),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,_){if(g||M.toneMapping===Yi&&S.length===0)return!1;if(v=_,_!==null){let b=_.width,R=_.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return y===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Yi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=x,g=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let R=a,E=o;for(let I=0;I<S.length;I++){let D=S[I];D.enabled!==!1&&(D.render(M,E,R,b),D.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==M.outputColorSpace||m!==M.toneMapping){p=M.outputColorSpace,m=M.toneMapping,u.defines={},_e.getTransfer(p)===Re&&(u.defines.SRGB_TRANSFER="");let I=iv[m];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var fm=new Dn,dm=new yi(1,1),pm=new Wa(1),mm=new rr,gm=new Pl,xm=new Va,Xp=[],qp=[],Yp=new Float32Array(16),$p=new Float32Array(9),Zp=new Float32Array(4);function ha(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xp[s];if(r===void 0&&(r=new Float32Array(s),Xp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yc(i,t){let e=qp[t];e===void 0&&(e=new Int32Array(t),qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Zp.set(n),i.uniformMatrix2fv(this.addr,!1,Zp),hn(e,n)}}function hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;$p.set(n),i.uniformMatrix3fv(this.addr,!1,$p),hn(e,n)}}function uv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Yp.set(n),i.uniformMatrix4fv(this.addr,!1,Yp),hn(e,n)}}function fv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function gv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function $c(i){return i.version===0&&(i.compareFunction=ju,i.needsUpdate=!0),i}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(dm):r=fm,e.setTexture2D(t||r,s)}function Mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gm,s)}function bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(pm):r=xm,e.setTextureCube(t||r,s)}function Sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mm,s)}function wv(i){switch(i){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Ev(i,t){i.uniform1fv(this.addr,t)}function Tv(i,t){let e=ha(t,this.size,2);i.uniform2fv(this.addr,e)}function Av(i,t){let e=ha(t,this.size,3);i.uniform3fv(this.addr,e)}function Rv(i,t){let e=ha(t,this.size,4);i.uniform4fv(this.addr,e)}function Cv(i,t){let e=ha(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Iv(i,t){let e=ha(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pv(i,t){let e=ha(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lv(i,t){i.uniform1iv(this.addr,t)}function Dv(i,t){i.uniform2iv(this.addr,t)}function Nv(i,t){i.uniform3iv(this.addr,t)}function Uv(i,t){i.uniform4iv(this.addr,t)}function Fv(i,t){i.uniform1uiv(this.addr,t)}function zv(i,t){i.uniform2uiv(this.addr,t)}function Ov(i,t){i.uniform3uiv(this.addr,t)}function Bv(i,t){i.uniform4uiv(this.addr,t)}function kv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$c(dm):a=fm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Hv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gm,r[a])}function Gv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$c(pm):a=xm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Vv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mm,r[a])}function Wv(i){switch(i){case 5126:return Ev;case 35664:return Tv;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return zv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}var uf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}},ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function Jp(i,t){i.seq.push(t),i.map[t.id]=t}function Xv(i,t,e){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),a=lf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jp(e,c===void 0?new uf(o,i,t):new ff(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new df(o),Jp(e,u)),e=u}}}var oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Xv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qv=37297,Yv=0;function $v(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jp=new se;function Zv(i){_e._getMatrix(jp,_e.workingColorSpace,i);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$v(i.getShaderSource(t),o)}else return r}function Jv(i,t){let e=Zv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kv={[Uu]:"Linear",[Fu]:"Reinhard",[zu]:"Cineon",[lo]:"ACESFilmic",[Bu]:"AgX",[ku]:"Neutral",[Ou]:"Custom"};function jv(i,t){let e=Kv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new H;function Qv(){_e.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function ey(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ny(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function yo(i){return i!==""}function tm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function em(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(i){return i.replace(iy,sy)}function sy(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pf(e)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(i){return i.replace(ry,ay)}function ay(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function im(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var oy={[pr]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function ly(i){return oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cy={[Fs]:"ENVMAP_MODE_REFRACTION"};function hy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uy={[ec]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uy[i.combine]||"ENVMAP_BLENDING_NONE"}function dy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ly(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hy(e),u=fy(e),d=ty(e),f=ey(r),p=s.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(m=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?de.tonemapping_pars_fragment:"",e.toneMapping!==Yi?jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),Qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),a=pf(a),a=tm(a,e),a=em(a,e),o=pf(o),o=tm(o,e),o=em(o,e),a=nm(a),o=nm(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+m+a,S=x+g+o,y=Kp(s,s.VERTEX_SHADER,v),w=Kp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",z=I.trim(),W=D.trim(),X=L.trim(),B=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let O=Qp(s,y,"vertex"),G=Qp(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+O+`
`+G)}else z!==""?$t("WebGLProgram: Program Info Log:",z):(W===""||X==="")&&(F=!1);F&&(E.diagnostics={runnable:B,programLog:z,vertexShader:{log:W,prefix:m},fragmentShader:{log:X,prefix:g}})}s.deleteShader(y),s.deleteShader(w),_=new oa(s,p),b=ny(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,qv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var py=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gf(t),e.set(t,n)),n}},gf=class{constructor(t){this.id=py++,this.code=t,this.usedTimes=0}};function my(i){return i===zs||i===go||i===xo}function gy(i,t,e,n,s,r){let a=new za,o=new mf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,R,E,I,D){let L=E.fog,z=I.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||W,X),F=d[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K=G!==void 0?G.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let at,q,tt,lt;if(F){let Pt=Ji[F];at=Pt.vertexShader,q=Pt.fragmentShader}else{at=_.vertexShader,q=_.fragmentShader;let Pt=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,Pt,fe),tt=Pt.id,lt=fe.id}let dt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Dt=!!_.map,Xt=!!_.matcap,Gt=!!B,nt=Gt&&B.isPMREMTexture===!0,pt=!!_.aoMap,mt=!!_.lightMap,bt=!!_.bumpMap&&_.wireframe===!1,ft=!!_.normalMap,Nt=!!_.displacementMap,Ct=!!_.emissiveMap,jt=!!_.metalnessMap,Wt=!!_.roughnessMap,ie=_.anisotropy>0,k=_.clearcoat>0,Ie=_.diffuseRoughness>0,Qt=_.dispersion>0,ve=_.retroreflectivity>0,xt=_.iridescence>0,Pe=_.sheen>0,zt=_.transmission>0,Zt=ie&&!!_.anisotropyMap,P=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,$=k&&!!_.clearcoatRoughnessMap,ct=Ie&&!!_.diffuseRoughnessMap,rt=xt&&!!_.iridescenceMap,vt=xt&&!!_.iridescenceThicknessMap,St=Pe&&!!_.sheenColorMap,it=Pe&&!!_.sheenRoughnessMap,st=!!_.specularMap,Mt=!!_.specularColorMap,Ft=!!_.specularIntensityMap,U=zt&&!!_.transmissionMap,et=zt&&!!_.thicknessMap,ht=!!_.gradientMap,_t=!!_.alphaMap,Tt=_.alphaTest>0,It=!!_.alphaHash,Kt=!!_.extensions,ut=Yi;_.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let he=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Vt={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:at,fragmentShader:q,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:Xt,envMap:Gt,envMapMode:Gt&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?he.length-1:null,envMapSize:nt?he[0].width:null,aoMap:pt,lightMap:mt,bumpMap:bt,normalMap:ft,displacementMap:Nt,emissiveMap:Ct,normalMapObjectSpace:ft&&_.normalMapType===bp,normalMapTangentSpace:ft&&_.normalMapType===_o,packedNormalMap:ft&&_.normalMapType===_o&&my(_.normalMap.format),metalnessMap:jt,roughnessMap:Wt,anisotropy:ie,anisotropyMap:Zt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:Ie,diffuseRoughnessMap:ct,dispersion:Qt,retroreflection:ve,iridescence:xt,iridescenceMap:rt,iridescenceThicknessMap:vt,sheen:Pe,sheenColorMap:St,sheenRoughnessMap:it,specularMap:st,specularColorMap:Mt,specularIntensityMap:Ft,transmission:zt,transmissionMap:U,thicknessMap:et,gradientMap:ht,opaque:_.transparent===!1&&_.blending===Us&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Tt,alphaHash:It,combine:_.combine,mapUv:Dt&&f(_.map.channel),aoMapUv:pt&&f(_.aoMap.channel),lightMapUv:mt&&f(_.lightMap.channel),bumpMapUv:bt&&f(_.bumpMap.channel),normalMapUv:ft&&f(_.normalMap.channel),displacementMapUv:Nt&&f(_.displacementMap.channel),emissiveMapUv:Ct&&f(_.emissiveMap.channel),metalnessMapUv:jt&&f(_.metalnessMap.channel),roughnessMapUv:Wt&&f(_.roughnessMap.channel),anisotropyMapUv:Zt&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(_.sheenRoughnessMap.channel),specularMapUv:st&&f(_.specularMap.channel),specularColorMapUv:Mt&&f(_.specularColorMap.channel),specularIntensityMapUv:Ft&&f(_.specularIntensityMap.channel),transmissionMapUv:U&&f(_.transmissionMap.channel),thicknessMapUv:et&&f(_.thicknessMap.channel),alphaMapUv:_t&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ft||ie),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Dt||_t),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:Ct&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===je,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function m(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(b,_),x(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function x(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=d[_.type],R;if(b){let E=Ji[b];R=Hc.clone(E.uniforms)}else R=_.uniforms;return R}function S(_,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new dy(i,b,_,s),c.push(R),h.set(b,R)),R}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function xy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _y(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,m,g,x){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:m,renderOrder:d.renderOrder,z:g,group:x},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=m,v.renderOrder=d.renderOrder,v.z=g,v.group=x),t++,v}function l(d,f,p,m,g,x,v){v.reversedDepth===!0&&(g=-g);let S=o(d,f,p,m,g,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,m,g,x){let v=o(d,f,p,m,g,x);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||_y),n.length>1&&n.sort(f||sm),s.length>1&&s.sort(f||sm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function vy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rm,i.set(n,[a])):s>=r.length?(a=new rm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ut};break;case"SpotLight":e={position:new H,direction:new H,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function My(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var by=0;function Sy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wy(i){let t=new yy,e=My(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ye,a=new ye;function o(c){let h=0,u=0,d=0,f=0,p=0,m=0,g=0,x=0,v=0,S=0,y=0,w=0,M=0,_=0,b=0,R=0;c.sort(Sy);for(let I=0,D=c.length;I<D;I++){let L=c[I],z=L.color,W=L.intensity,X=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zs?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*W,u+=z.g*W,d+=z.b*W;else if(L.isSunLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,G=e.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=B;let K=O.getViewportCount();for(let Q=0;Q<K;Q++)n.sunShadowMatrix[m+Q]=O.getMatrix(Q),n.sunShadowCascade[m+Q]=O._cascadeData[Q];m+=K,p++}n.sun[f]=F,f++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,G=e.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=L.shadow.matrix,w++}n.directional[g]=F,g++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(z).multiplyScalar(W),F.distance=X,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[v]=F;let O=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,O.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=O.matrix,L.castShadow){let G=e.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=B,_++}v++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(z).multiplyScalar(W),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=F,S++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let O=L.shadow,G=e.get(L);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=L.shadow.matrix,M++}n.point[x]=F,x++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(W),F.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[y]=F,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==x||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=x,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=b,n.version=by++)}function l(c,h){let u=0,d=0,f=0,p=0,m=0,g=0,x=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function am(i){let t=new wy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ey(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new am(i),t.set(s,[o])):r>=a.length?(o=new am(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
}`,Ry=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Cy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],om=new ye,vo=new H,cf=new H;function Iy(i,t,e){let n=new Rs,s=new gt,r=new gt,a=new Be,o=new ea,l=new Vl,c={},h=e.maxTextureSize,u={[Ns]:_n,[_n]:Ns,[je]:je},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new oe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let x=this.type;this.render=function(M,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Qd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(mr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=x!==this.type;L&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=M.length;z<W;z++){let X=M[z],B=X.shadow;if(B===void 0){$t("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let F=B.getFrameExtents();s.multiply(F),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,B.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===sa){if(X.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Nn(s.x,s.y,{format:zs,type:Jn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new yi(s.x,s.y,Zn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=ki,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else X.isPointLight?(B.map=new Mo(s.x),B.map.depthTexture=new Wa(s.x,$n)):(B.map=new Nn(s.x,s.y),B.map.depthTexture=new yi(s.x,s.y,$n)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=ki,this.type===pr?(B.map.depthTexture.compareFunction=O?Ku:Ju,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,b);let K=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Q=0;Q<G;Q++){let at=B.getCamera(Q);if(X.isPointLight){let q=B.camera,tt=B.matrix,lt=X.distance||q.far;lt!==q.far&&(q.far=lt,q.updateProjectionMatrix()),vo.setFromMatrixPosition(X.matrixWorld),q.position.copy(vo),cf.copy(q.position),cf.add(Ry[Q]),q.up.copy(Cy[Q]),q.lookAt(cf),q.updateMatrixWorld(),tt.makeTranslation(-vo.x,-vo.y,-vo.z),om.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(om,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(Q);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(a)}n=B.getFrustum(Q),y(_,b,at,X,K,this.type)}B.isPointLightShadow!==!0&&this.type===sa&&v(B,b),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,I)};function v(M,_){let b=t.update(m);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Nn(s.x,s.y,{format:zs,type:Jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,m,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,b,f,m,null)}function S(M,_,b,R){let E=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=E.uuid,L=_.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let W=z[L];W===void 0&&(W=E.clone(),z[L]=W,_.addEventListener("dispose",w)),E=W}if(E.visible=_.visible,E.wireframe=_.wireframe,R===sa?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=b}return E}function y(M,_,b,R,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===sa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let z=t.update(M),W=M.material;if(Array.isArray(W)){let X=z.groups;for(let B=0,F=X.length;B<F;B++){let O=X[B],G=W[O.materialIndex];if(G&&G.visible){let K=S(M,G,R,I);M.onBeforeShadow(i,M,_,b,z,K,O),i.renderBufferDirect(b,null,z,K,M,O),M.onAfterShadow(i,M,_,b,z,K,O)}}}else if(W.visible){let X=S(M,W,R,I);M.onBeforeShadow(i,M,_,b,z,X,null),i.renderBufferDirect(b,null,z,X,M,null),M.onAfterShadow(i,M,_,b,z,X,null)}}let L=M.children;for(let z=0,W=L.length;z<W;z++)y(L[z],_,b,R,E,I)}function w(M){M.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Py(i,t){function e(){let U=!1,et=new Be,ht=null,_t=new Be(0,0,0,0);return{setMask:function(Tt){ht!==Tt&&!U&&(i.colorMask(Tt,Tt,Tt,Tt),ht=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,It,Kt,ut,he){he===!0&&(Tt*=ut,It*=ut,Kt*=ut),et.set(Tt,It,Kt,ut),_t.equals(et)===!1&&(i.clearColor(Tt,It,Kt,ut),_t.copy(et))},reset:function(){U=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let U=!1,et=!1,ht=null,_t=null,Tt=null;return{setReversed:function(It){if(et!==It){let Kt=t.get("EXT_clip_control");It?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),et=It;let ut=Tt;Tt=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(It){It?ot(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(It){ht!==It&&!U&&(i.depthMask(It),ht=It)},setFunc:function(It){if(et&&(It=Dp[It]),_t!==It){switch(It){case yl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=It}},setLocked:function(It){U=It},setClear:function(It){Tt!==It&&(Tt=It,et&&(It=1-It),i.clearDepth(It))},reset:function(){U=!1,ht=null,_t=null,Tt=null,et=!1}}}function s(){let U=!1,et=null,ht=null,_t=null,Tt=null,It=null,Kt=null,ut=null,he=null;return{setTest:function(Vt){U||(Vt?ot(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Vt){et!==Vt&&!U&&(i.stencilMask(Vt),et=Vt)},setFunc:function(Vt,Pt,fe){(ht!==Vt||_t!==Pt||Tt!==fe)&&(i.stencilFunc(Vt,Pt,fe),ht=Vt,_t=Pt,Tt=fe)},setOp:function(Vt,Pt,fe){(It!==Vt||Kt!==Pt||ut!==fe)&&(i.stencilOp(Vt,Pt,fe),It=Vt,Kt=Pt,ut=fe)},setLocked:function(Vt){U=Vt},setClear:function(Vt){he!==Vt&&(i.clearStencil(Vt),he=Vt)},reset:function(){U=!1,et=null,ht=null,_t=null,Tt=null,It=null,Kt=null,ut=null,he=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],m=null,g=!1,x=null,v=null,S=null,y=null,w=null,M=null,_=null,b=new Ut(0,0,0),R=0,E=!1,I=null,D=null,L=null,z=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,F=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=F>=2);let G=null,K={},Q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),q=new Be().fromArray(Q),tt=new Be().fromArray(at);function lt(U,et,ht,_t){let Tt=new Uint8Array(4),It=i.createTexture();i.bindTexture(U,It),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ht;Kt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(et+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return It}let dt={};dt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(Xr),ft(!1),Nt(Iu),ot(i.CULL_FACE),mt(mr);function ot(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function At(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function kt(U,et){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===et&&d[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),d[i.DRAW_FRAMEBUFFER]=et,d[i.READ_FRAMEBUFFER]=et,!0):d[U]===et?!1:(i.bindFramebuffer(U,et),d[U]=et,!0)}function Dt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function Xt(U,et){let ht=p,_t=!1;if(U){ht=f.get(et),ht===void 0&&(ht=[],f.set(et,ht));let Tt=U.textures;if(ht.length!==Tt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Kt=Tt.length;It<Kt;It++)ht[It]=i.COLOR_ATTACHMENT0+It;ht.length=Tt.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function Gt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let nt={[gr]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};nt[ip]=i.MIN,nt[sp]=i.MAX;let pt={[rp]:i.ZERO,[ap]:i.ONE,[op]:i.SRC_COLOR,[Du]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[Nu]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(U,et,ht,_t,Tt,It,Kt,ut,he,Vt){if(U===mr){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(ot(i.BLEND),g=!0),U!==tp){if(U!==x||Vt!==E){if((v!==gr||w!==gr)&&(i.blendEquation(i.FUNC_ADD),v=gr,w=gr),Vt)switch(U){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",U);break}else switch(U){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pu:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",U);break}S=null,y=null,M=null,_=null,b.set(0,0,0),R=0,x=U,E=Vt}return}Tt=Tt||et,It=It||ht,Kt=Kt||_t,(et!==v||Tt!==w)&&(i.blendEquationSeparate(nt[et],nt[Tt]),v=et,w=Tt),(ht!==S||_t!==y||It!==M||Kt!==_)&&(i.blendFuncSeparate(pt[ht],pt[_t],pt[It],pt[Kt]),S=ht,y=_t,M=It,_=Kt),(ut.equals(b)===!1||he!==R)&&(i.blendColor(ut.r,ut.g,ut.b,he),b.copy(ut),R=he),x=U,E=!1}function bt(U,et){U.side===je?At(i.CULL_FACE):ot(i.CULL_FACE);let ht=U.side===_n;et&&(ht=!ht),ft(ht),U.blending===Us&&U.transparent===!1?mt(mr):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),jt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Nt(U){U!==Kd?(ot(i.CULL_FACE),U!==D&&(U===Iu?i.cullFace(i.BACK):U===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=U}function Ct(U){U!==L&&(B&&i.lineWidth(U),L=U)}function jt(U,et,ht){U?(ot(i.POLYGON_OFFSET_FILL),(z!==et||W!==ht)&&(z=et,W=ht,a.getReversed()&&(et=-et,ht=-ht),i.polygonOffset(et,ht))):At(i.POLYGON_OFFSET_FILL)}function Wt(U){U?ot(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function ie(U){U===void 0&&(U=i.TEXTURE0+X-1),G!==U&&(i.activeTexture(U),G=U)}function k(U,et,ht){ht===void 0&&(G===null?ht=i.TEXTURE0+X-1:ht=G);let _t=K[ht];_t===void 0&&(_t={type:void 0,texture:void 0},K[ht]=_t),(_t.type!==U||_t.texture!==et)&&(G!==ht&&(i.activeTexture(ht),G=ht),i.bindTexture(U,et||dt[U]),_t.type=U,_t.texture=et)}function Ie(){let U=K[G];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function xt(){try{i.texSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function $(){try{i.texImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function ct(){try{i.texImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function rt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function vt(U,et){u[U]!==et&&(i.pixelStorei(U,et),u[U]=et)}function St(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function it(U){tt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),tt.copy(U))}function st(U,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let _t=ht.get(U);_t===void 0&&(_t=i.getUniformBlockIndex(et,U.name),i.uniformBlockBinding(et,_t,_t),ht.set(U,_t))}function Mt(U,et,ht){let Tt=c.get(et).get(U);l[Tt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ht),l[Tt]=ht)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,K={},d={},l={},f=new WeakMap,p=[],m=null,g=!1,x=null,v=null,S=null,y=null,w=null,M=null,_=null,b=new Ut(0,0,0),R=0,E=!1,I=null,D=null,L=null,z=null,W=null,q.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:At,bindFramebuffer:kt,getBoundFramebuffer:Dt,drawBuffers:Xt,useProgram:Gt,setBlending:mt,setMaterial:bt,setFlipSided:ft,setCullFace:Nt,setLineWidth:Ct,setPolygonOffset:jt,setScissorTest:Wt,activeTexture:ie,bindTexture:k,unbindTexture:Ie,compressedTexImage2D:Qt,compressedTexImage3D:ve,texImage2D:$,texImage3D:ct,pixelStorei:vt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:Mt,texStorage2D:P,texStorage3D:T,texSubImage2D:xt,texSubImage3D:Pe,compressedTexSubImage2D:zt,compressedTexSubImage3D:Zt,scissor:St,viewport:it,reset:Ft}}function Ly(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,m=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return g?new OffscreenCanvas(P,T):Ua("canvas")}function v(P,T,$){let ct=1,rt=Zt(P);if((rt.width>$||rt.height>$)&&(ct=$/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let vt=Math.floor(ct*rt.width),St=Math.floor(ct*rt.height);d===void 0&&(d=x(vt,St));let it=T?x(vt,St):d;return it.width=vt,it.height=St,it.getContext("2d").drawImage(P,0,0,vt,St),$t("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+vt+"x"+St+")."),it}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function S(P){return P.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,$,ct,rt,vt=!1){if(P!==null){if(i[P]!==void 0)return i[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===i.RED&&($===i.FLOAT&&(it=i.R32F),$===i.HALF_FLOAT&&(it=i.R16F),$===i.UNSIGNED_BYTE&&(it=i.R8),$===i.UNSIGNED_SHORT&&St&&(it=St.R16_EXT),$===i.SHORT&&St&&(it=St.R16_SNORM_EXT)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.R8UI),$===i.UNSIGNED_SHORT&&(it=i.R16UI),$===i.UNSIGNED_INT&&(it=i.R32UI),$===i.BYTE&&(it=i.R8I),$===i.SHORT&&(it=i.R16I),$===i.INT&&(it=i.R32I)),T===i.RG&&($===i.FLOAT&&(it=i.RG32F),$===i.HALF_FLOAT&&(it=i.RG16F),$===i.UNSIGNED_BYTE&&(it=i.RG8),$===i.UNSIGNED_SHORT&&St&&(it=St.RG16_EXT),$===i.SHORT&&St&&(it=St.RG16_SNORM_EXT)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RG8UI),$===i.UNSIGNED_SHORT&&(it=i.RG16UI),$===i.UNSIGNED_INT&&(it=i.RG32UI),$===i.BYTE&&(it=i.RG8I),$===i.SHORT&&(it=i.RG16I),$===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGB8UI),$===i.UNSIGNED_SHORT&&(it=i.RGB16UI),$===i.UNSIGNED_INT&&(it=i.RGB32UI),$===i.BYTE&&(it=i.RGB8I),$===i.SHORT&&(it=i.RGB16I),$===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),$===i.UNSIGNED_INT&&(it=i.RGBA32UI),$===i.BYTE&&(it=i.RGBA8I),$===i.SHORT&&(it=i.RGBA16I),$===i.INT&&(it=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_SHORT&&St&&(it=St.RGB16_EXT),$===i.SHORT&&St&&(it=St.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),T===i.RGBA){let st=vt?Na:_e.getTransfer(rt);$===i.FLOAT&&(it=i.RGBA32F),$===i.HALF_FLOAT&&(it=i.RGBA16F),$===i.UNSIGNED_BYTE&&(it=st===Re?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&St&&(it=St.RGBA16_EXT),$===i.SHORT&&St&&(it=St.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(P,T){let $;return P?T===null||T===$n||T===xr?$=i.DEPTH24_STENCIL8:T===Zn?$=i.DEPTH32F_STENCIL8:T===ra&&($=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===xr?$=i.DEPTH_COMPONENT24:T===Zn?$=i.DEPTH_COMPONENT32F:T===ra&&($=i.DEPTH_COMPONENT16),$}function b(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==$e&&P.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),m.register(P,T,T)}function E(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),m.unregister(T))}function I(P){L(P.target)}function D(P){z(P.target)}function L(P){P.removeEventListener("dispose",I),E(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function z(P){P.removeEventListener("dispose",D),E(P),F(P)}function W(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):L(T))}p.clear(),u.clear()}function X(P){let T=n.get(P);if(T.__webglInit===void 0)return;let $=P.source,ct=f.get($);if(ct){let rt=ct[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&B(P),Object.keys(ct).length===0&&f.delete($)}n.remove(P)}function B(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let $=P.source,ct=f.get($);delete ct[T.__cacheKey],a.memory.textures--}function F(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&L($),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let vt=0;vt<T.__webglFramebuffer[rt].length;vt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][vt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=P.textures;for(let rt=0,vt=ct.length;rt<vt;rt++){let St=n.get(ct[rt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ct[rt])}n.remove(P)}let O=0;function G(){O=0}function K(){return O}function Q(P){O=P}function at(){let P=O;return P>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function q(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function tt(P,T){let $=n.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let ct=P.image;if(ct===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{mt($,P,T);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function lt(P,T){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){mt($,P,T);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function dt(P,T){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){mt($,P,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function ot(P,T){let $=n.get(P);if(P.version>0&&$.__version!==P.version){bt($,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let At={[sr]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},kt={[$e]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[Gu]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[yp]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Dt={[wp]:i.NEVER,[ju]:i.ALWAYS,[Ep]:i.LESS,[Ju]:i.LEQUAL,[Tp]:i.EQUAL,[Ku]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function Xt(P,T){let $=T.magFilter,ct=T.minFilter;if(T.type===Zn&&T.format!==ki&&T.format!==$i&&t.has("OES_texture_float_linear")===!1&&(($!==$e||ct!==$e&&ct!==nc)&&Bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=$e,ct=ct!==$e&&ct!==gn&&T.mipmaps.length>0?nc:$e),i.texParameteri(P,i.TEXTURE_WRAP_S,At[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,At[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,At[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,kt[$]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,kt[ct]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==Gu&&T.minFilter!==hs||T.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Gt(P,T){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),R(T));let ct=T.source,rt=f.get(ct);rt===void 0&&(rt={},f.set(ct,rt));let vt=q(T);if(vt!==P.__cacheKey){rt[vt]===void 0&&(rt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),rt[vt].usedTimes++;let St=rt[P.__cacheKey];St!==void 0&&(rt[P.__cacheKey].usedTimes--,St.usedTimes===0&&B(T)),P.__cacheKey=vt,P.__webglTexture=rt[vt].texture}return $}function nt(P,T,$){return Math.floor(Math.floor(P/$)/T)}function pt(P,T,$,ct){let vt=P.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,ct,T.data);else{vt.sort((Ft,U)=>Ft.start-U.start);let St=0;for(let Ft=1;Ft<vt.length;Ft++){let U=vt[St],et=vt[Ft],ht=U.start+U.count,_t=nt(et.start,T.width,4),Tt=nt(U.start,T.width,4);et.start<=ht+1&&_t===Tt&&nt(et.start+et.count-1,T.width,4)===_t?U.count=Math.max(U.count,et.start+et.count-U.start):(++St,vt[St]=et)}vt.length=St+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ft=0,U=vt.length;Ft<U;Ft++){let et=vt[Ft],ht=Math.floor(et.start/4),_t=Math.ceil(et.count/4),Tt=ht%T.width,It=Math.floor(ht/T.width),Kt=_t,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Tt,It,Kt,ut,$,ct,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function mt(P,T,$){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=Gt(P,T),vt=T.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+$);let St=n.get(vt);if(vt.version!==St.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ut=_e.getPrimaries(_e.workingColorSpace),he=T.colorSpace===us?null:_e.getPrimaries(T.colorSpace),Vt=T.colorSpace===us||ut===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let st=v(T.image,!1,s.maxTextureSize);st=zt(T,st);let Mt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),U=M(T.internalFormat,Mt,Ft,T.normalized,T.colorSpace,T.isVideoTexture);Xt(ct,T);let et,ht=T.mipmaps,_t=T.isVideoTexture!==!0,Tt=St.__version===void 0||rt===!0,It=vt.dataReady,Kt=b(T,st);if(T.isDepthTexture)U=_(T.format===$i,T.type),Tt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,U,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,U,st.width,st.height,0,Mt,Ft,null));else if(T.isDataTexture)if(ht.length>0){_t&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,U,ht[0].width,ht[0].height);for(let ut=0,he=ht.length;ut<he;ut++)et=ht[ut],_t?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,Mt,Ft,et.data):e.texImage2D(i.TEXTURE_2D,ut,U,et.width,et.height,0,Mt,Ft,et.data);T.generateMipmaps=!1}else _t?(Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,U,st.width,st.height),It&&pt(T,st,Mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,U,st.width,st.height,0,Mt,Ft,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,U,ht[0].width,ht[0].height,st.depth);for(let ut=0,he=ht.length;ut<he;ut++)if(et=ht[ut],T.format!==bi)if(Mt!==null)if(_t){if(It)if(T.layerUpdates.size>0){let Vt=of(et.width,et.height,T.format,T.type);for(let Pt of T.layerUpdates){let fe=et.data.subarray(Pt*Vt/et.data.BYTES_PER_ELEMENT,(Pt+1)*Vt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Pt,et.width,et.height,1,Mt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,Mt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,U,et.width,et.height,st.depth,0,et.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,Mt,Ft,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,U,et.width,et.height,st.depth,0,Mt,Ft,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,U,ht[0].width,ht[0].height);for(let ut=0,he=ht.length;ut<he;ut++)et=ht[ut],T.format!==bi?Mt!==null?_t?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,Mt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,U,et.width,et.height,0,et.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,Mt,Ft,et.data):e.texImage2D(i.TEXTURE_2D,ut,U,et.width,et.height,0,Mt,Ft,et.data)}else if(T.isDataArrayTexture)if(_t){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,U,st.width,st.height,st.depth),It)if(T.layerUpdates.size>0){let ut=of(st.width,st.height,T.format,T.type);for(let he of T.layerUpdates){let Vt=st.data.subarray(he*ut/st.data.BYTES_PER_ELEMENT,(he+1)*ut/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,st.width,st.height,1,Mt,Ft,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,st.width,st.height,st.depth,0,Mt,Ft,st.data);else if(T.isData3DTexture)_t?(Tt&&e.texStorage3D(i.TEXTURE_3D,Kt,U,st.width,st.height,st.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,U,st.width,st.height,st.depth,0,Mt,Ft,st.data);else if(T.isFramebufferTexture){if(Tt)if(_t)e.texStorage2D(i.TEXTURE_2D,Kt,U,st.width,st.height);else{let ut=st.width,he=st.height;for(let Vt=0;Vt<Kt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,U,ut,he,0,Mt,Ft,null),ut>>=1,he>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ut){ut.appendChild(st),u.add(T),ut.onpaint=fe=>{let nn=fe.changedElements;for(let ui of u)nn.includes(ui.image)&&(ui.needsUpdate=!0)},ut.requestPaint();return}let he;try{he=ut.getElementImageDefaultSize(st)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ut.requestPaint();return}let Vt=Math.ceil(he.width),Pt=Math.ceil(he.height);if(Vt===0||Pt===0)return;(Tt||P.__width!==Vt||P.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Vt,P.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Vt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(_t&&Tt){let ut=Zt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Kt,U,ut.width,ut.height)}for(let ut=0,he=ht.length;ut<he;ut++)et=ht[ut],_t?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt,Ft,et):e.texImage2D(i.TEXTURE_2D,ut,U,Mt,Ft,et);T.generateMipmaps=!1}else if(_t){if(Tt){let ut=Zt(st);e.texStorage2D(i.TEXTURE_2D,Kt,U,ut.width,ut.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,U,Mt,Ft,st);S(T)&&T.mipmapsAutoUpdate===!0&&y(ct),St.__version=vt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function bt(P,T,$){if(T.image.length!==6)return;let ct=Gt(P,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let vt=n.get(rt);if(rt.version!==vt.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let St=_e.getPrimaries(_e.workingColorSpace),it=T.colorSpace===us?null:_e.getPrimaries(T.colorSpace),st=T.colorSpace===us||St===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ft=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!Ft?U[Pt]=v(T.image[Pt],!0,s.maxCubemapSize):U[Pt]=Ft?T.image[Pt].image:T.image[Pt],U[Pt]=zt(T,U[Pt]);let et=U[0],ht=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),Tt=M(T.internalFormat,ht,_t,T.normalized,T.colorSpace),It=T.isVideoTexture!==!0,Kt=vt.__version===void 0||ct===!0,ut=rt.dataReady,he=b(T,et);Xt(i.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(Tt=_(T.format===$i,T.type),Kt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,et.width,et.height,0,ht,_t,null)}else if(Mt){It&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Tt,et.width,et.height);for(let Pt=0;Pt<6;Pt++){Vt=U[Pt].mipmaps;for(let fe=0;fe<Vt.length;fe++){let nn=Vt[fe];T.format!==bi?ht!==null?It?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,nn.width,nn.height,ht,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Tt,nn.width,nn.height,0,nn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,nn.width,nn.height,ht,_t,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Tt,nn.width,nn.height,0,ht,_t,nn.data)}}}else{if(Vt=T.mipmaps,It&&Kt){Vt.length>0&&he++;let Pt=Zt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Tt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ft){It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,U[Pt].width,U[Pt].height,ht,_t,U[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,U[Pt].width,U[Pt].height,0,ht,_t,U[Pt].data);for(let fe=0;fe<Vt.length;fe++){let ui=Vt[fe].image[Pt].image;It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,ui.width,ui.height,ht,_t,ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Tt,ui.width,ui.height,0,ht,_t,ui.data)}}else{It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ht,_t,U[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,ht,_t,U[Pt]);for(let fe=0;fe<Vt.length;fe++){let nn=Vt[fe];It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,ht,_t,nn.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Tt,ht,_t,nn.image[Pt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),vt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ft(P,T,$,ct,rt,vt){let St=r.convert($.format,$.colorSpace),it=r.convert($.type),st=M($.internalFormat,St,it,$.normalized,$.colorSpace),Mt=n.get(T),Ft=n.get($);if(Ft.__renderTarget=T,!Mt.__hasExternalTextures){let U=Math.max(1,T.width>>vt),et=Math.max(1,T.height>>vt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,vt,st,U,et,T.depth,0,St,it,null):e.texImage2D(rt,vt,st,U,et,0,St,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),xt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,Ft.__webglTexture,0,ve(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,Ft.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(P,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ct=T.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,vt=_(T.stencilBuffer,rt),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(T),vt,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(T),vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let ct=T.textures;for(let rt=0;rt<ct.length;rt++){let vt=ct[rt],St=r.convert(vt.format,vt.colorSpace),it=r.convert(vt.type),st=M(vt.internalFormat,St,it,vt.normalized,vt.colorSpace);xt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(T),st,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(T),st,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,st,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(P,T,$){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let vt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||vt.width!==T.width||vt.height!==T.height)&&(vt.width=T.width,vt.height=T.height,T.depthTexture.needsUpdate=!0),ct?ot(T.depthTexture,0):tt(T.depthTexture,0);let St=rt.__webglTexture,it=ve(T),st=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Mt=T.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ki)xt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else if(T.depthTexture.format===$i)xt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,st,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,st,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(P){let T=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=ct}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let ct=0;ct<6;ct++)Ct(T.__webglFramebuffer[ct],P,ct);else P.texture.mipmaps.length>0?Ct(T.__webglFramebuffer[0],P,0):Ct(T.__webglFramebuffer,P,0);else if($){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),Nt(T.__webglDepthbuffer[ct],P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,vt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Nt(T.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,T,$){let ct=n.get(P);T!==void 0&&ft(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&jt(P)}function ie(P){let T=P.texture,$=n.get(P),ct=n.get(T);P.addEventListener("dispose",D),R(P);let rt=P.textures,vt=P.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,a.memory.textures++),vt){$.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){$.__webglFramebuffer[it]=[];for(let st=0;st<T.mipmaps.length;st++)$.__webglFramebuffer[it][st]=i.createFramebuffer()}else $.__webglFramebuffer[it]=i.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)$.__webglFramebuffer[it]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(St)for(let it=0,st=rt.length;it<st;it++){let Mt=n.get(rt[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&xt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];$.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[it]);let Mt=r.convert(st.format,st.colorSpace),Ft=r.convert(st.type),U=M(st.internalFormat,Mt,Ft,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),et=ve(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,$.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)ft($.__webglFramebuffer[it][st],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else ft($.__webglFramebuffer[it],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(St){for(let it=0,st=rt.length;it<st;it++){let Mt=rt[it],Ft=n.get(Mt),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ft.__webglTexture),Xt(U,Mt),ft($.__webglFramebuffer,P,Mt,i.COLOR_ATTACHMENT0+it,U,0),S(Mt)&&y(U)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),Xt(it,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)ft($.__webglFramebuffer[st],P,T,i.COLOR_ATTACHMENT0,it,st);else ft($.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,it,0);S(T)?y(it):T.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&jt(P)}function k(P){let T=P.textures;for(let $=0,ct=T.length;$<ct;$++){let rt=T[$];if(S(rt)&&rt.mipmapsAutoUpdate===!0){let vt=w(P),St=n.get(rt).__webglTexture;e.bindTexture(vt,St),y(vt),e.unbindTexture()}}}let Ie=[];function Qt(P){if(P.samples>0){if(xt(P)===!1){let T=P.textures,$=P.width,ct=P.height,rt=i.COLOR_BUFFER_BIT,vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),it=T.length>1;if(it)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ft=n.get(T[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,rt,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ie.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ft=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ve(P){return Math.min(s.maxSamples,P.samples)}function xt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function zt(P,T){let $=P.colorSpace,ct=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==As&&$!==us&&(_e.getTransfer($)===Re?(ct!==bi||rt!==kn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",$)),T}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=Q,this.setTexture2D=tt,this.setTexture2DArray=lt,this.setTexture3D=dt,this.setTextureCube=ot,this.rebindTextures=Wt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xt,this.dispose=W}function Dy(i,t){function e(n,s=us){let r,a=_e.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===$u)return i.RGB;if(n===bi)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===go||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Oc||n===xo||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:Ny,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<"u",g=new xf,x={},v=e.getContextAttributes(),S=null,y=null,w=[],M=[],_=new gt,b=null,R=null,E=new Tn;E.viewport=new Be;let I=new Tn;I.viewport=new Be;let D=[E,I],L=new tc,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=w[q];return tt===void 0&&(tt=new Zr,w[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=w[q];return tt===void 0&&(tt=new Zr,w[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=w[q];return tt===void 0&&(tt=new Zr,w[q]=tt),tt.getHandSpace()};function X(q){let tt=M.indexOf(q.inputSource);if(tt===-1)return;let lt=w[tt];lt!==void 0&&(lt.update(q.inputSource,q.frame,c||a),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",F);for(let q=0;q<w.length;q++){let tt=M[q];tt!==null&&(M[q]=null,w[q].disconnect(tt))}z=null,W=null,g.reset();for(let q in x)delete x[q];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,y=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,dt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?$i:ki,dt=v.stencil?xr:$n);let At={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Nn(d.textureWidth,d.textureHeight,{format:bi,type:kn,depthTexture:new yi(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Nn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(q){for(let tt=0;tt<q.removed.length;tt++){let lt=q.removed[tt],dt=M.indexOf(lt);dt>=0&&(M[dt]=null,w[dt].disconnect(lt))}for(let tt=0;tt<q.added.length;tt++){let lt=q.added[tt],dt=M.indexOf(lt);if(dt===-1){for(let At=0;At<w.length;At++)if(At>=M.length){M.push(lt),dt=At;break}else if(M[At]===null){M[At]=lt,dt=At;break}if(dt===-1)break}let ot=w[dt];ot&&ot.connect(lt)}}function O(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,lt=q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),L.near=I.near=E.near=tt,L.far=I.far=E.far=lt,(z!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,W=L.far),L.layers.mask=q.layers.mask|6,E.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let dt=q.parent,ot=L.cameras;O(L,dt);for(let At=0;At<ot.length;At++)O(ot[At],dt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),G(q,L,dt)};function G(q,tt,lt){lt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(q){return x[q]};let K=null;function Q(q,tt){if(h=tt.getViewerPose(c||a),p=tt,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let dt=!1;lt.length!==L.cameras.length&&(L.cameras.length=0,dt=!0);for(let Dt=0;Dt<lt.length;Dt++){let Xt=lt[Dt],Gt=null;if(f!==null)Gt=f.getViewport(Xt);else{let pt=u.getViewSubImage(d,Xt);Gt=pt.viewport,Dt===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let nt=D[Dt];nt===void 0&&(nt=new Tn,nt.layers.enable(Dt),nt.viewport=new Be,D[Dt]=nt),nt.matrix.fromArray(Xt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Xt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Dt===0&&(L.matrix.copy(nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),dt===!0&&L.cameras.push(nt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let Dt=u.getDepthInformation(lt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(ot&&ot.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let Dt=0;Dt<lt.length;Dt++){let Xt=lt[Dt].camera;if(Xt){let Gt=x[Xt];Gt||(Gt=new Xa,x[Xt]=Gt);let nt=u.getCameraImage(Xt);Gt.sourceTexture=nt}}}}for(let lt=0;lt<w.length;lt++){let dt=M[lt],ot=w[lt];dt!==null&&ot!==void 0&&ot.update(dt,tt,c||a)}K&&K(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let at=new lm;at.setAnimationLoop(Q),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},Fy=new ye,_m=new se;_m.set(-1,0,0,0,1,0,0,0,1);function zy(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,sf(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,S,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,v,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===_n&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===_n&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_m),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_n&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Oy(i,t,e,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],M,R,w);else h(b,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,w){if(d(v,S,y,w)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let E=_[R],I=m(E,!0);u(E,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,w){let M=v.value,_=S+"_"+y;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);let b=w[_],R=!1;for(let E=0;E<M.length;E++)f(M[E],b,E)===!0&&(R=!0);return R}return f(M,w,_)}function f(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let w=S[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,w=16;for(let _=0,b=S.length;_<b;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,I=R.length;E<I;E++){let D=R[E],L=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(S[_])||Array.isArray(D.value),W=y;for(let B=0,F=L.length;B<F;B++){let O=L[B],G=m(O,z),K=y%w,Q=K%G.boundary,at=K+Q;y+=Q,at!==0&&w-at<G.storage&&(y+=w-at),B===0&&(W=y),y+=G.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((y-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function m(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var By=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function ky(){return Zi===null&&(Zi=new Ga(By,16,16,zs,Jn),Zi.name="DFG_LUT",Zi.minFilter=gn,Zi.magFilter=gn,Zi.wrapS=Oi,Zi.wrapT=Oi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var qc=class{constructor(t={}){let{canvas:e=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=f,g=new Set([cc,lc,oc]),x=new Set([kn,$n,ra,xr,sc,rc]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,_=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,L=null,z=null,W=null;this._outputColorSpace=En;let X=0,B=0,F=null,O=-1,G=null,K=new Be,Q=new Be,at=null,q=new Ut(0),tt=0,lt=e.width,dt=e.height,ot=1,At=null,kt=null,Dt=new Be(0,0,lt,dt),Xt=new Be(0,0,lt,dt),Gt=!1,nt=new Rs,pt=new Ll,mt=!1,bt=!1,ft=new ye,Nt=new H,Ct=new Be,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function ie(){return F===null?ot:1}let k=n;function Ie(A,V){return e.getContext(A,V)}let Qt,ve,xt,Pe,zt,Zt,P,T,$,ct,rt,vt,St,it,st,Mt,Ft,U,et,ht,_t,Tt,It;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),k===null){let V="webgl2";if(k=Ie(V,A),k===null)throw Ie(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(A){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Jt("WebGLRenderer: "+A.message),A}function Kt(){Qt=new K_(k),Qt.init(),_t=new Dy(k,Qt),ve=new k_(k,Qt,t,_t),xt=new Py(k,Qt),ve.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),z=k.createFramebuffer(),W=k.createFramebuffer(),Pe=new tv(k),zt=new xy,Zt=new Ly(k,Qt,xt,zt,ve,_t,Pe),P=new J_(E),T=new Qg(k),Tt=new O_(k,T),$=new j_(k,T,Pe,Tt),ct=new nv(k,$,T,Tt,Pe),U=new ev(k,ve,Zt),st=new H_(zt),rt=new gy(E,P,Qt,ve,Tt,st),vt=new zy(E,zt),St=new vy,it=new Ey(Qt),Ft=new z_(E,P,xt,ct,p,l),Mt=new Iy(E,ct,ve),It=new Oy(k,Pe,ve,xt),et=new B_(k,Qt,Pe),ht=new Q_(k,Qt,Pe),Pe.programs=rt.programs,E.capabilities=ve,E.extensions=Qt,E.properties=zt,E.renderLists=St,E.shadowMap=Mt,E.state=xt,E.info=Pe}m!==kn&&(R=new sv(m,e.width,e.height,o,s,r));let ut=new _f(E,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(A){A===void 0||A===ot||(ot=A,this.setSize(lt,dt,!1))},this.getSize=function(A){return A.set(lt,dt)},this.setSize=function(A,V,j=!0){if(ut.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=A,dt=V,e.width=Math.floor(A*ot),e.height=Math.floor(V*ot),j===!0&&(e.style.width=A+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(lt*ot,dt*ot).floor()},this.setDrawingBufferSize=function(A,V,j){lt=A,dt=V,ot=j,e.width=Math.floor(A*j),e.height=Math.floor(V*j),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(m===kn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,V,j,Z){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,V,j,Z),xt.viewport(K.copy(Dt).multiplyScalar(ie()).round())},this.getScissor=function(A){return A.copy(Xt)},this.setScissor=function(A,V,j,Z){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,V,j,Z),xt.scissor(Q.copy(Xt).multiplyScalar(ie()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(A){xt.setScissorTest(Gt=A)},this.setOpaqueSort=function(A){At=A},this.setTransparentSort=function(A){kt=A},this.getClearColor=function(A){return A.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,j=!0){let Z=0;if(A){let J=!1;if(F!==null){let wt=F.texture.format;J=g.has(wt)}if(J){let wt=F.texture.type,Ot=x.has(wt),Et=Ft.getClearColor(),Lt=Ft.getClearAlpha(),qt=Et.r,te=Et.g,xe=Et.b;Ot?(v[0]=qt,v[1]=te,v[2]=xe,v[3]=Lt,k.clearBufferuiv(k.COLOR,0,v)):(S[0]=qt,S[1]=te,S[2]=xe,S[3]=Lt,k.clearBufferiv(k.COLOR,0,S))}else Z|=k.COLOR_BUFFER_BIT}V&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),R!==null&&R.dispose(),Ft.dispose(),St.dispose(),it.dispose(),Zt.dispose(),zt.dispose(),P.dispose(),ct.dispose(),$.dispose(),Tt.dispose(),It.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",ed),ut.removeEventListener("sessionend",nd),Js.stop()};function he(A){A.preventDefault(),tf("WebGLRenderer: Context Lost."),I=!0}function Vt(){tf("WebGLRenderer: Context Restored."),I=!1;let A=Pe.autoReset,V=Mt.enabled,j=Mt.autoUpdate,Z=Mt.needsUpdate,J=Mt.type;Kt(),Pe.autoReset=A,Mt.enabled=V,Mt.autoUpdate=j,Mt.needsUpdate=Z,Mt.type=J}function Pt(A){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fe(A){let V=A.target;V.removeEventListener("dispose",fe),nn(V)}function nn(A){ui(A),zt.remove(A)}function ui(A){let V=zt.get(A).programs;V!==void 0&&(V.forEach(function(j){rt.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,j,Z,J,wt){V===null&&(V=jt);let Ot=J.isMesh&&J.matrixWorld.determinantAffine()<0,Et=z0(A,V,j,Z,J);xt.setMaterial(Z,Ot);let Lt=j.index,qt=1;if(Z.wireframe===!0){if(Lt=$.getWireframeAttribute(j),Lt===void 0)return;qt=2}let te=j.drawRange,xe=j.attributes.position,Ht=te.start*qt,pe=(te.start+te.count)*qt;wt!==null&&(Ht=Math.max(Ht,wt.start*qt),pe=Math.min(pe,(wt.start+wt.count)*qt)),Lt!==null?(Ht=Math.max(Ht,0),pe=Math.min(pe,Lt.count)):xe!=null&&(Ht=Math.max(Ht,0),pe=Math.min(pe,xe.count));let Ke=pe-Ht;if(Ke<0||Ke===1/0)return;Tt.setup(J,Z,Et,j,Lt);let Oe,Ne=et;if(Lt!==null&&(Oe=T.get(Lt),Ne=ht,Ne.setIndex(Oe)),J.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*ie()),Ne.setMode(k.LINES)):Ne.setMode(k.TRIANGLES);else if(J.isLine){let Mn=Z.linewidth;Mn===void 0&&(Mn=1),xt.setLineWidth(Mn*ie()),J.isLineSegments?Ne.setMode(k.LINES):J.isLineLoop?Ne.setMode(k.LINE_LOOP):Ne.setMode(k.LINE_STRIP)}else J.isPoints?Ne.setMode(k.POINTS):J.isSprite&&Ne.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Mn=J._multiDrawStarts,Bt=J._multiDrawCounts,Pn=J._multiDrawCount,Te=Lt?T.get(Lt).bytesPerElement:1,Ks=zt.get(Z).currentProgram.getUniforms();for(let bn=0;bn<Pn;bn++)Ks.setValue(k,"_gl_DrawID",bn),Ne.render(Mn[bn]/Te,Bt[bn])}else if(J.isInstancedMesh)Ne.renderInstances(Ht,Ke,J.count);else if(j.isInstancedBufferGeometry){let Mn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Bt=Math.min(j.instanceCount,Mn);Ne.renderInstances(Ht,Ke,Bt)}else Ne.render(Ht,Ke)};function td(A,V,j,Z){D!==null&&A.isNodeMaterial&&D.setObject(Z,A),mt===!0&&st.setState(A,j,!1),A.transparent===!0&&A.side===je&&A.forceSinglePass===!1?(A.side=_n,A.needsUpdate=!0,ba(A,V,Z),A.side=Ns,A.needsUpdate=!0,ba(A,V,Z),A.side=je):ba(A,V,Z)}this.compile=function(A,V,j=null){j===null&&(j=A),D!==null&&D.renderStart(A,V,j),M=it.get(j),M.init(V),b.push(M),j.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),A!==j&&A.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),bt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,bt),mt===!0&&st.setGlobalState(this.clippingPlanes,V),D!==null&&Mt.render(M.state.shadowsArray,j,V);let Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let wt=J.material;if(wt)if(Array.isArray(wt))for(let Ot=0;Ot<wt.length;Ot++){let Et=wt[Ot];td(Et,j,V,J),Z.add(Et)}else td(wt,j,V,J),Z.add(wt)}),M=b.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(A,V,j=null){let Z=this.compile(A,V,j);return new Promise(J=>{function wt(){if(Z.forEach(function(Ot){let Lt=zt.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(Ot)}),Z.size===0){J(A);return}setTimeout(wt,10)}Qt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Hh=null;function U0(A){Hh&&Hh(A)}function ed(){Js.stop()}function nd(){Js.start()}let Js=new lm;Js.setAnimationLoop(U0),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(A){Hh=A,ut.setAnimationLoop(A),A===null?Js.stop():Js.start()},ut.addEventListener("sessionstart",ed),ut.addEventListener("sessionend",nd),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,V);let j=ut.enabled===!0&&ut.isPresenting===!0,Z=R!==null&&(F===null||j)&&R.begin(E,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,V,F),M=it.get(A,b.length),M.init(V),M.state.textureUnits=Zt.getTextureUnits(),b.push(M),ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?pt.setFromArrayCamera(V):nt.setFromProjectionMatrix(ft,ai,V.reversedDepth),bt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,bt),w=St.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ot=E.xr.getDepthSensingMesh();Ot!==null&&Gh(Ot,V,-1/0,E.sortObjects)}Gh(A,V,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(M.state.lightsArray),E.sortObjects===!0&&w.sort(At,kt),Wt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Wt&&Ft.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&st.beginShadows();let J=M.state.shadowsArray;if(Mt.render(J,A,V),mt===!0&&st.endShadows(),(Z&&R.hasRenderPass())===!1){let Ot=w.opaque,Et=w.transmissive;if(M.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(Et.length>0)for(let qt=0,te=Lt.length;qt<te;qt++){let xe=Lt[qt];sd(Ot,Et,A,xe)}Wt&&Ft.render(A);for(let qt=0,te=Lt.length;qt<te;qt++){let xe=Lt[qt];id(w,A,xe,xe.viewport)}}else Et.length>0&&sd(Ot,Et,A,V),Wt&&Ft.render(A),id(w,A,V)}F!==null&&B===0&&(Zt.updateMultisampleRenderTarget(F),Zt.updateRenderTargetMipmap(F)),Z&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,V),Tt.resetDefaultState(),O=-1,G=null,b.pop(),b.length>0?(M=b[b.length-1],Zt.setTextureUnits(M.state.textureUnits),mt===!0&&st.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,D!==null&&D.renderEnd()};function Gh(A,V,j,Z){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ot=V.isArrayCamera?pt:nt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){Z&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ft);let Et=ct.update(A),Lt=A.material;Lt.visible&&w.push(A,Et,Lt,j,Ct.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Ot=V.isArrayCamera?pt:nt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){let Et=ct.update(A),Lt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ct.copy(Et.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(ft)),Array.isArray(Lt)){let qt=Et.groups;for(let te=0,xe=qt.length;te<xe;te++){let Ht=qt[te],pe=Lt[Ht.materialIndex];pe&&pe.visible&&w.push(A,Et,pe,j,Ct.z,Ht,V)}}else Lt.visible&&w.push(A,Et,Lt,j,Ct.z,null,V)}}}let wt=A.children;for(let Ot=0,Et=wt.length;Ot<Et;Ot++)Gh(wt[Ot],V,j,Z)}function id(A,V,j,Z){let{opaque:J,transmissive:wt,transparent:Ot}=A;M.setupLightsView(j),mt===!0&&st.setGlobalState(E.clippingPlanes,j),Z&&xt.viewport(K.copy(Z)),J.length>0&&Oo(J,V,j),wt.length>0&&Oo(wt,V,j),Ot.length>0&&Oo(Ot,V,j),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function sd(A,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ht=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new Nn(1,1,{generateMipmaps:!0,type:Ht?Jn:kn,minFilter:hs,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let wt=M.state.transmissionRenderTarget[Z.id],Ot=Z.viewport||K;wt.setSize(Ot.z*E.transmissionResolutionScale,Ot.w*E.transmissionResolutionScale);let Et=E.getRenderTarget(),Lt=E.getActiveCubeFace(),qt=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(q),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),Wt&&Ft.render(j);let te=E.toneMapping;E.toneMapping=Yi;let xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),mt===!0&&st.setGlobalState(E.clippingPlanes,Z),Oo(A,j,Z),Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let pe=0,Ke=V.length;pe<Ke;pe++){let Oe=V[pe],{object:Ne,geometry:Mn,material:Bt,group:Pn}=Oe;if(Bt.side===je&&Ne.layers.test(Z.layers)){let Te=Bt.side;Bt.side=_n,Bt.needsUpdate=!0,rd(Ne,j,Z,Mn,Bt,Pn),Bt.side=Te,Bt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt))}E.setRenderTarget(Et,Lt,qt),E.setClearColor(q,tt),xe!==void 0&&(Z.viewport=xe),E.toneMapping=te}function Oo(A,V,j){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,wt=A.length;J<wt;J++){let Ot=A[J],{object:Et,geometry:Lt,group:qt}=Ot,te=Ot.material;te.allowOverride===!0&&Z!==null&&(te=Z),Et.layers.test(j.layers)&&rd(Et,V,j,Lt,te,qt)}}function rd(A,V,j,Z,J,wt){D!==null&&J.isNodeMaterial&&D.setObject(A,J),A.onBeforeRender(E,V,j,Z,J,wt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(E,V,j,Z,A,wt),J.transparent===!0&&J.side===je&&J.forceSinglePass===!1?(J.side=_n,J.needsUpdate=!0,E.renderBufferDirect(j,V,Z,J,A,wt),J.side=Ns,J.needsUpdate=!0,E.renderBufferDirect(j,V,Z,J,A,wt),J.side=je):E.renderBufferDirect(j,V,Z,J,A,wt),A.onAfterRender(E,V,j,Z,J,wt)}function ad(A){let V=0;for(let j of A)j.texture!==null&&V++;return V}function ba(A,V,j){V.isScene!==!0&&(V=jt);let Z=zt.get(A),J=M.state.lights,wt=M.state.shadowsArray,Ot=J.state.version,Et=rt.getParameters(A,J.state,wt,V,j,M.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(Et),qt=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=P.get(A.envMap||Z.environment,te),Z.envMapRotation=Z.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",fe),qt=new Map,Z.programs=qt,Z.programVariants=new Map);let xe=qt.get(Lt);if(xe!==void 0){if(Z.currentProgram===xe&&Z.lightsStateVersion===Ot)return ld(A,Et),xe}else Et.uniforms=rt.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,j,Et),A.onBeforeCompile(Et,E),xe=rt.acquireProgram(Et,Lt),qt.set(Lt,xe),Z.uniforms=Et.uniforms;let Ht=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=st.uniform),ld(A,Et),Z.needsLights=B0(A),Z.lightsStateVersion=Ot,Z.needsLights&&(Ht.ambientLightColor.value=J.state.ambient,Ht.sunLights.value=J.state.sun,Ht.sunLightShadows.value=J.state.sunShadow,Ht.directionalLights.value=J.state.directional,Ht.directionalLightShadows.value=J.state.directionalShadow,Ht.spotLights.value=J.state.spot,Ht.spotLightShadows.value=J.state.spotShadow,Ht.rectAreaLights.value=J.state.rectArea,Ht.ltc_1.value=J.state.rectAreaLTC1,Ht.ltc_2.value=J.state.rectAreaLTC2,Ht.pointLights.value=J.state.point,Ht.pointLightShadows.value=J.state.pointShadow,Ht.hemisphereLights.value=J.state.hemi,Ht.sunShadowMatrix.value=J.state.sunShadowMatrix,Ht.sunShadowCascade.value=J.state.sunShadowCascade,Ht.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ht.spotLightMatrix.value=J.state.spotLightMatrix,Ht.spotLightMap.value=J.state.spotLightMap,Ht.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=ad(M.state.lightProbeGridArray),Z.currentProgram=xe,Z.uniformsList=null,xe}function F0(A,V,j,Z,J){let wt=zt.get(A),Ot=wt.currentProgram.id+","+Z+","+J,Et=wt.programVariants.get(Ot);return Et===void 0?(Et=ba(A,V,j),wt.programVariants.set(Ot,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=Z,wt.toneMapping=J),Et}function od(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=oa.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function ld(A,V){let j=zt.get(A);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function z0(A,V,j,Z,J){V.isScene!==!0&&(V=jt),Zt.resetTextureUnits();let wt=V.fog,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Et=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:_e.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qt=P.get(Z.envMap||Ot,Lt),te=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xe=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,Ke=!!j.morphAttributes.color,Oe=Yi;Z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Oe=E.toneMapping);let Ne=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Mn=Ne!==void 0?Ne.length:0,Bt=zt.get(Z),Pn=M.state.lights;if(mt===!0&&(bt===!0||A!==G)){let Ge=A===G&&Z.id===O;st.setState(Z,A,Ge)}let Te=!1,Ks=!1;Z.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Pn.state.version||J.isBatchedMesh&&Bt.batching===!1||!J.isBatchedMesh&&Bt.batching===!0||J.isBatchedMesh&&Bt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Bt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Bt.instancing===!1||!J.isInstancedMesh&&Bt.instancing===!0||J.isSkinnedMesh&&Bt.skinning===!1||!J.isSkinnedMesh&&Bt.skinning===!0||J.isInstancedMesh&&Bt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Bt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Bt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Bt.instancingMorph===!1&&J.morphTexture!==null||Bt.envMap!==qt||Z.fog===!0&&Bt.fog!==wt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==st.numPlanes||Bt.numIntersection!==st.numIntersection)||Bt.vertexAlphas!==te||Bt.vertexTangents!==xe||Bt.morphTargets!==Ht||Bt.morphNormals!==pe||Bt.morphColors!==Ke||Bt.morphTargetsCount!==Mn||Bt.numLightProbeGrids!==ad(M.state.lightProbeGridArray)?Te=!0:(Bt.outputColorSpace!==Et||Bt.toneMapping!==Oe)&&(Ks=!0):(Te=!0,Bt.__version=Z.version);let bn=Bt.currentProgram;(Te===!0||Ks===!0)&&(bn=Ks===!0?F0(Z,V,J,Et,Oe):ba(Z,V,J),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,bn,Bt));let Bo=!1,bs=!1,js=!1,be=bn.getUniforms(),dn=Bt.uniforms;if(xt.useProgram(bn.program)&&(Bo=!0,bs=!0,js=!0),Z.id!==O&&(O=Z.id,bs=!0),Bo||G!==A){xt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),be.setValue(k,"projectionMatrix",A.projectionMatrix),be.setValue(k,"viewMatrix",A.matrixWorldInverse);let ln=be.map.cameraPosition;ln!==void 0&&ln.setValue(k,Nt.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&be.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&be.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,bs=!0,js=!0)}if(Bt.needsLights&&(Pn.state.sunShadowMap.length>0&&be.setValue(k,"sunShadowMap",Pn.state.sunShadowMap,Zt),Pn.state.directionalShadowMap.length>0&&be.setValue(k,"directionalShadowMap",Pn.state.directionalShadowMap,Zt),Pn.state.spotShadowMap.length>0&&be.setValue(k,"spotShadowMap",Pn.state.spotShadowMap,Zt),Pn.state.pointShadowMap.length>0&&be.setValue(k,"pointShadowMap",Pn.state.pointShadowMap,Zt)),J.isSkinnedMesh){be.setOptional(k,J,"bindMatrix"),be.setOptional(k,J,"bindMatrixInverse");let Ge=J.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),be.setValue(k,"boneTexture",Ge.boneTexture,Zt))}J.isBatchedMesh&&(be.setOptional(k,J,"batchingTexture"),be.setValue(k,"batchingTexture",J._matricesTexture,Zt),be.setOptional(k,J,"batchingIdTexture"),be.setValue(k,"batchingIdTexture",J._indirectTexture,Zt),be.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&be.setValue(k,"batchingColorTexture",J._colorsTexture,Zt));let fi=j.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&U.update(J,j,bn),(bs||Bt.receiveShadow!==J.receiveShadow)&&(Bt.receiveShadow=J.receiveShadow,be.setValue(k,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(dn.envMapIntensity.value=V.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=ky()),bs){if(be.setValue(k,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&O0(dn,js),wt&&Z.fog===!0&&vt.refreshFogUniforms(dn,wt),vt.refreshMaterialUniforms(dn,Z,ot,dt,M.state.transmissionRenderTarget[A.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ge=y,ln=0;for(let Ui of M.state.lightProbeGridArray)Ui.texture!==null&&(Ge.textures[ln]=Ui.texture,Ge.min[ln]=Ui.boundingBox.min,Ge.max[ln]=Ui.boundingBox.max,Ge.resolution[ln]=Ui.resolution,Ge.intensity[ln]=Ui.intensity,ln++);for(let Ui in Ge)Ge[Ui].length=ln;dn.probesSH.value=Ge.textures,dn.probesMin.value=Ge.min,dn.probesMax.value=Ge.max,dn.probesResolution.value=Ge.resolution,dn.probesIntensity.value=Ge.intensity}oa.upload(k,od(Bt),dn,Zt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(oa.upload(k,od(Bt),dn,Zt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&be.setValue(k,"center",J.center),be.setValue(k,"modelViewMatrix",J.modelViewMatrix),be.setValue(k,"normalMatrix",J.normalMatrix),be.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ge=Z.uniformsGroups;for(let ln=0,Ui=Ge.length;ln<Ui;ln++){let hd=Ge[ln];It.update(hd,bn),It.bind(hd,bn)}}return bn}function O0(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function B0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,V,j){let Z=zt.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=V,zt.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let j=zt.get(A);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,j=0){F=A,X=V,B=j;let Z=null,J=!1,wt=!1;if(A){let Et=zt.get(A);if(Et.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(k.FRAMEBUFFER,Et.__webglFramebuffer),K.copy(A.viewport),Q.copy(A.scissor),at=A.scissorTest,xt.viewport(K),xt.scissor(Q),xt.setScissorTest(at),O=-1;return}else if(Et.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(Et.__hasExternalTextures)Zt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let te=A.depthTexture;if(Et.__boundDepthTexture!==te){if(te!==null&&zt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(wt=!0);let qt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?Z=qt[V][j]:Z=qt[V],J=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?Z=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[j]:Z=qt,K.copy(A.viewport),Q.copy(A.scissor),at=A.scissorTest}else K.copy(Dt).multiplyScalar(ot).round(),Q.copy(Xt).multiplyScalar(ot).round(),at=Gt;if(j!==0&&(Z=L),xt.bindFramebuffer(k.FRAMEBUFFER,Z)&&xt.drawBuffers(A,Z),xt.viewport(K),xt.scissor(Q),xt.setScissorTest(at),J){let Et=zt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Et.__webglTexture,j)}else if(wt){let Et=V;for(let Lt=0;Lt<A.textures.length;Lt++){let qt=zt.get(A.textures[Lt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,j,Et)}}else if(A!==null&&j!==0){let Et=zt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Et.__webglTexture,j)}O=-1};function cd(A){let V=zt.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ve.textureFormatReadable(A.format),V.__typeReadable=ve.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,j,Z,J,wt,Ot,Et=0){if(!(A&&A.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=xt.getBoundFramebuffer(k.READ_FRAMEBUFFER);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);try{let te=A.textures[Et],xe=te.format,Ht=te.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Et);let pe=cd(te);if(pe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Z&&j>=0&&j<=A.height-J&&k.readPixels(V,j,Z,J,_t.convert(xe),_t.convert(Ht),wt)}finally{xt.bindFramebuffer(k.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,V,j,Z,J,wt,Ot,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(V>=0&&V<=A.width-Z&&j>=0&&j<=A.height-J){let qt=xt.getBoundFramebuffer(k.READ_FRAMEBUFFER);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);let te=A.textures[Et],xe=te.format,Ht=te.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Et);let pe=cd(te);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.bufferData(k.PIXEL_PACK_BUFFER,wt.byteLength,k.STREAM_READ),k.readPixels(V,j,Z,J,_t.convert(xe),_t.convert(Ht),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(k.READ_FRAMEBUFFER,qt);let Oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Lp(k,Oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,wt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ke),k.deleteSync(Oe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(A.image.width*Z),wt=Math.floor(A.image.height*Z),Ot=V!==null?V.x:0,Et=V!==null?V.y:0;Zt.setTexture2D(A,0),xt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Ot,Et,J,wt),xt.unbindTexture()},this.copyTextureToTexture=function(A,V,j=null,Z=null,J=0,wt=0){let Ot,Et,Lt,qt,te,xe,Ht,pe,Ke,Oe=A.isCompressedTexture?A.mipmaps[wt]:A.image;if(j!==null)Ot=j.max.x-j.min.x,Et=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,qt=j.min.x,te=j.min.y,xe=j.isBox3?j.min.z:0;else{let be=Math.pow(2,-J);Ot=Math.floor(A.width*be),Et=Math.floor(A.height*be),A.isDataArrayTexture?Lt=Oe.depth:A.isData3DTexture?Lt=Math.floor(Oe.depth*be):Lt=1,qt=0,te=0,xe=0}Z!==null?(Ht=Z.x,pe=Z.y,Ke=Z.z):(Ht=0,pe=0,Ke=0);let Ne=_t.convert(V.format),Mn=_t.convert(V.type),Bt;V.isData3DTexture?(Zt.setTexture3D(V,0),Bt=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Zt.setTexture2DArray(V,0),Bt=k.TEXTURE_2D_ARRAY):(Zt.setTexture2D(V,0),Bt=k.TEXTURE_2D),xt.activeTexture(k.TEXTURE0),xt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),xt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xt.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let Pn=xt.getParameter(k.UNPACK_ROW_LENGTH),Te=xt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ks=xt.getParameter(k.UNPACK_SKIP_PIXELS),bn=xt.getParameter(k.UNPACK_SKIP_ROWS),Bo=xt.getParameter(k.UNPACK_SKIP_IMAGES);xt.pixelStorei(k.UNPACK_ROW_LENGTH,Oe.width),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Oe.height),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,qt),xt.pixelStorei(k.UNPACK_SKIP_ROWS,te),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,xe);let bs=A.isDataArrayTexture||A.isData3DTexture,js=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let be=zt.get(A),dn=zt.get(V),fi=zt.get(be.__renderTarget),Ge=zt.get(dn.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,fi.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let ln=0;ln<Lt;ln++)bs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,J,xe+ln),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(V).__webglTexture,wt,Ke+ln)),k.blitFramebuffer(qt,te,qt+Ot,te+Et,Ht,pe,Ht+Ot,pe+Et,k.DEPTH_BUFFER_BIT,k.NEAREST);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||zt.has(A)){let be=zt.get(A),dn=zt.get(V);xt.bindFramebuffer(k.READ_FRAMEBUFFER,z),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let fi=0;fi<Lt;fi++)bs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.__webglTexture,J,xe+fi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,J),js?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,wt,Ke+fi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,wt),J!==0?k.blitFramebuffer(qt,te,qt+Ot,te+Et,Ht,pe,Ht+Ot,pe+Et,k.COLOR_BUFFER_BIT,k.NEAREST):js?k.copyTexSubImage3D(Bt,wt,Ht,pe,Ke+fi,qt,te,Ot,Et):k.copyTexSubImage2D(Bt,wt,Ht,pe,qt,te,Ot,Et);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else js?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Bt,wt,Ht,pe,Ke,Ot,Et,Lt,Ne,Mn,Oe.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Bt,wt,Ht,pe,Ke,Oe.width,Oe.height,Lt,Ne,Oe.data):k.texSubImage3D(Bt,wt,Ht,pe,Ke,Ot,Et,Lt,Ne,Mn,Oe):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,wt,Ht,pe,Ot,Et,Ne,Mn,Oe.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,wt,Ht,pe,Oe.width,Oe.height,Ne,Oe.data):k.texSubImage2D(k.TEXTURE_2D,wt,Ht,pe,Ot,Et,Ne,Mn,Oe);xt.pixelStorei(k.UNPACK_ROW_LENGTH,Pn),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ks),xt.pixelStorei(k.UNPACK_SKIP_ROWS,bn),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,Bo),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(Bt),xt.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),xt.unbindTexture()},this.resetState=function(){X=0,B=0,F=null,xt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Yt={time:{value:0},night:{value:0},wet:{value:0},hor:{value:new Ut},top:{value:new Ut},sun:{value:new H(0,1,0)},sunc:{value:new Ut}},Zc=new Ut,We={v:0},vm={},N=i=>vm[i]||(Zc.set(i),vm[i]=[Zc.r,Zc.g,Zc.b]);function vn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var re=class{constructor(t=!1,e=!1){this.p=[],this.n=[],this.c=[],this.f=t?[]:null,this.l=e?[]:null,this.i=[],this.lw=[0,0]}v(t,e,n,s,r,a,o,l=0,c=0,h=0){return this.p.push(t,e,n),this.n.push(s,r,a),this.c.push(o[0],o[1],o[2]),this.f&&this.f.push(l,c,h),this.l&&this.l.push(this.lw[0],this.lw[1]),this.p.length/3-1}quad(t,e,n,s,r,a){if(!a){let l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],u=s[0]-t[0],d=s[1]-t[1],f=s[2]-t[2];a=[c*f-h*d,h*u-l*f,l*d-c*u];let p=Math.hypot(...a)||1;a=a.map(m=>m/p)}let o=[t,e,n,s].map(l=>this.v(l[0],l[1],l[2],a[0],a[1],a[2],r));this.i.push(o[0],o[1],o[2],o[0],o[2],o[3])}box(t,e,n,s,r,a,o,l=0,c=1,h=1,u=!1){let d=Math.cos(l),f=Math.sin(l),p=s/2,m=a/2,g=(S,y,w)=>[t+S*d+w*f,y,n-S*f+w*d],x=[g(-p,e,-m),g(p,e,-m),g(p,e,m),g(-p,e,m)],v=[g(-p*c,e+r,-m*h),g(p*c,e+r,-m*h),g(p*c,e+r,m*h),g(-p*c,e+r,m*h)];for(let S=0;S<4;S++){let y=(S+1)%4;this.quad(x[y],x[S],v[S],v[y],o)}this.quad(v[3],v[2],v[1],v[0],o),u&&this.quad(x[0],x[1],x[2],x[3],o)}cyl(t,e,n,s,r,a,o=8,l="y",c=s,h=a){let u=[],d=l==="x";for(let f=0;f<=o;f++){let p=f/o*Math.PI*2,m=Math.cos(p),g=Math.sin(p);d?u.push(this.v(t,e+m*s,n+g*s,0,m,g,a),this.v(t+r,e+m*c,n+g*c,0,m,g,a)):u.push(this.v(t+g*s,e,n+m*s,g,0,m,a),this.v(t+g*c,e+r,n+m*c,g,0,m,a))}for(let f=0;f<o;f++){let p=f*2;this.i.push(u[p],u[p+2],u[p+1],u[p+1],u[p+2],u[p+3])}for(let f of d?[0,1]:[1]){let p=f?c:s;if(p<.01)continue;let m=d?[f?1:-1,0,0]:[0,1,0],g=d?this.v(t+f*r,e,n,...m,h):this.v(t,e+r,n,...m,h),x=[];for(let v=0;v<=o;v++){let S=v/o*Math.PI*2,y=Math.cos(S)*p,w=Math.sin(S)*p;x.push(d?this.v(t+f*r,e+y,n+w,...m,h):this.v(t+w,e+r,n+y,...m,h))}for(let v=0;v<o;v++)f?this.i.push(g,x[v],x[v+1]):this.i.push(g,x[v+1],x[v])}}ball(t,e,n,s,r,a,o,l=o,c=7,h=5,u=0,d=Math.random){let f=[],p=[];for(let m=0;m<=h;m++)for(let g=0;g<=c;g++)p.push(g===c?p[p.length-c]:1+(d()-.5)*u);for(let m=0;m<=h;m++){let g=m/h*Math.PI,x=Math.cos(g),v=Math.sin(g);for(let S=0;S<=c;S++){let y=S/c*Math.PI*2,w=p[m*(c+1)+S],M=(x+1)/2,_=[0,1,2].map(b=>l[b]+(o[b]-l[b])*M);f.push(this.v(t+Math.sin(y)*v*s*w,e+x*r*w,n+Math.cos(y)*v*a*w,Math.sin(y)*v,x,Math.cos(y)*v,_))}}for(let m=0;m<h;m++)for(let g=0;g<c;g++){let x=m*(c+1)+g,v=x+c+1;this.i.push(f[x],f[v],f[x+1],f[x+1],f[v],f[v+1])}}loft(t,e,n=!0){let s=t.map(([h,u])=>[...u.map(([d,f])=>[d,f,h]),...u.slice().reverse().map(([d,f])=>[-d,f,h])]),r=s[0].length,a=s.map(h=>h.map(()=>[0,0,0])),o=[];for(let h=0;h<s.length-1;h++)for(let u=0;u<r;u++){let d=(u+1)%r;o.push([[h,u],[h,d],[h+1,u]],[[h+1,u],[h,d],[h+1,d]])}let l=h=>s[h].reduce((u,d)=>u+d[1],0)/r;for(let h of o){let[u,d,f]=h.map(([S,y])=>s[S][y]),p=[0,1,2].map(S=>d[S]-u[S]),m=[0,1,2].map(S=>f[S]-u[S]),g=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]],x=l(h[0][0]);g[0]*(u[0]+d[0]+f[0])+g[1]*(u[1]+d[1]+f[1]-3*x)<0&&(g=g.map(S=>-S),h.reverse());for(let[S,y]of h)for(let w=0;w<3;w++)a[S][y][w]+=g[w]}let c=s.map((h,u)=>h.map((d,f)=>{let p=a[u][f],m=Math.hypot(...p)||1;return this.v(d[0],d[1],d[2],p[0]/m,p[1]/m,p[2]/m,e)}));for(let h of o)this.i.push(...h.map(([u,d])=>c[u][d]));if(n)for(let h of[0,s.length-1]){let u=[0,0,s[h][0][2]>s[s.length-1-h][0][2]?1:-1],d=s[h].map(f=>this.v(f[0],f[1],f[2],...u,e));for(let f=1;f<r-1;f++)u[2]>0?this.i.push(d[0],d[f],d[f+1]):this.i.push(d[0],d[f+1],d[f])}}geo(){let t=new Ae,e=(n,s,r)=>t.setAttribute(n,new Ue(new Float32Array(s),r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.f&&e("fuv",this.f,3),this.l&&e("limb",this.l,2),t.setIndex(this.p.length/3>65535?new Ue(new Uint32Array(this.i),1):new Ue(new Uint16Array(this.i),1)),t}},Qe='"Baloo 2","Noto Sans Devanagari",sans-serif';function Un(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n}function jn(i,t){let e=new qi(i);return e.colorSpace=En,e.anisotropy=4,t&&(e.wrapS=e.wrapT=sr),e}function wm(i,t){let e=new Uint8Array(i*i*4*t.length);t.forEach((s,r)=>{let a=Un(i,i,h=>{h.fillStyle="#000",h.fillRect(0,0,i,i),h.scale(i/256,i/256)}),l=Un(i,i,h=>{h.scale(i/256,i/256),s(h,a.getContext("2d"),vn(r*77+5))}).getContext("2d").getImageData(0,0,i,i).data,c=a.getContext("2d").getImageData(0,0,i,i).data;for(let h=0;h<i;h++)for(let u=0;u<i;u++){let d=(h*i+u)*4,f=(r*i*i+(i-1-h)*i+u)*4;e[f]=l[d],e[f+1]=l[d+1],e[f+2]=l[d+2],e[f+3]=c[d]}});let n=new rr(e,i,i,t.length);return n.colorSpace=En,n.wrapS=n.wrapT=sr,n.minFilter=hs,n.magFilter=gn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var Hy=`varying vec3 vW, vNw; uniform vec3 hor, top, sunD, sunc; uniform float night, wet;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec3 skyAt(vec3 r){ vec3 c = mix(hor, top, pow(clamp(r.y * 1.5, 0., 1.), .6)); float s = max(dot(r, sunD), 0.); return c + sunc * (pow(s, 40.) * .35 + pow(s, 500.) * 4.) * (1. - night) * step(0., sunD.y); }
`,Em=i=>{Object.assign(i.uniforms,{hor:Yt.hor,top:Yt.top,sunD:Yt.sun,sunc:Yt.sunc,night:Yt.night,wet:Yt.wet}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Hy)},Tm="if (wet > .01) { vec3 V = normalize(cameraPosition - vW); float pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float t = time * 1.4; vec2 q = fract(vW.xz * .9) - .5; float id = h2(floor(vW.xz * .9)), rg = fract(t + id); float rr = sin((length(q) - rg * .5) * 40.) * exp(-14. * abs(length(q) - rg * .5)) * (1. - rg); vec3 N = normalize(vec3(rr * q.x * 1.2, 1., rr * q.y * 1.2)); float f = pow(1. - max(dot(N, V), 0.), 4.); totalEmissiveRadiance += skyAt(reflect(-V, N)) * (.03 + .8 * f) * mix(.28, 1., pd) * wet * (1. - night * .3); }";function Mf(i){return We.v||(i.onBeforeCompile=t=>{Em(t),t.uniforms.time=Yt.time,t.fragmentShader=t.fragmentShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= (.8 + .4 * n2(vW.xz * .045)) * (.9 + .2 * n2(vW.xz * .31)) * mix(1., .62, wet);`).replace("#include <emissivemap_fragment>",Tm)}),i}function bf(i,t=!1,e=!1){let n=new we({vertexColors:!0});return n.customProgramCacheKey=()=>`city${We.v}${t?"w":"r"}${e?1:0}`,We.v?(n.onBeforeCompile=s=>{s.uniforms.night=Yt.night,s.uniforms.wet=Yt.wet,i&&(s.uniforms.tA={value:i}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`);let r=i?"tx = texture(tA, vec3(vF.xy, floor(vF.z + .5)));":t?"vec2 c = fract(vF.xy * 2.); float shop = step(9.5, vF.z), w = shop > .5 ? step(.08, c.x) * step(c.x, .92) * step(.05, vF.y) * step(vF.y, .68) : step(.25, c.x) * step(c.x, .72) * step(.32, c.y) * step(c.y, .74); tx = vec4(mix(vec3(.9), shop > .5 ? vec3(.14, .09, .06) : vec3(.1, .15, .19), w), w);":"float l = floor(vF.z + .5); tx = vec4(l < 3.5 ? vec3(.14) : l < 4.5 ? vec3(.42, .26, .19) : l < 5.5 ? vec3(.2, .17, .14) : l < 6.5 ? vec3(.32, .26, .08) : l < 7.5 ? vec3(.46, .44, .39) : vec3(.5), 0.);";s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${i?"uniform highp sampler2DArray tA; ":""}uniform float night, wet; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>",`{ ${r} } diffuseColor.rgb *= tx.rgb * mix(1., ${t?".85":".7"}, wet);`),t&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>","if (night > .01) { vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; totalEmissiveRadiance += mix(vec3(1., .8, .5) * .5, tx.rgb, .5) * tx.a * night * (.2 + 1.2 * step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5))); }"))},n):(n.onBeforeCompile=s=>{Em(s),s.uniforms.tA={value:i},s.uniforms.time=Yt.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray tA; uniform float time; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>","tx = texture(tA, vec3(vF.xy, floor(vF.z + .5))); diffuseColor.rgb *= tx.rgb; "+(t?"{ float g = n2(vec2(vW.x + vW.z, vW.y) * vec2(.55, .16)), g2 = n2(vec2(vW.x - vW.z, vW.y * .5) * 1.7); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .75, .67), smoothstep(.5, .95, g) * .55) * (.92 + .16 * g2) * mix(1., .8, wet); }":"diffuseColor.rgb *= (.84 + .32 * n2(vW.xz * .07)) * (.93 + .14 * n2(vW.xz * .8)) * mix(1., .5, wet);")).replace("#include <normal_fragment_maps>",t&&e?"{ vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition); float l = dot(tx.rgb, vec3(.33)); vec2 dl = vec2(dFdx(l), dFdy(l)) * .1 * (1. - smoothstep(25., 60., length(vViewPosition))); vec3 r1 = cross(dp2, normal), r2 = cross(normal, dp1); float dt = dot(dp1, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dl.x * r1 + dl.y * r2)); }":"").replace("#include <emissivemap_fragment>",t?`vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; float on = step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5));
        totalEmissiveRadiance += tx.rgb * tx.a * night * (.25 + 1.9 * on);
        if (vF.z < 7.5) { float gl = smoothstep(.8, .95, tx.a); if (gl > 0.) { vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(vNw)); R = normalize(R + (vec3(h2(cell), h2(cell + 3.), h2(cell + 5.)) - .5) * .07); vec3 c = R.y > 0. ? skyAt(R) : hor * vec3(.42, .36, .28); float f = .1 + .75 * pow(1. - max(dot(vNw, V), 0.), 3.); totalEmissiveRadiance += c * f * gl * (1. - night * .75); diffuseColor.rgb *= 1. - gl * f * .6; } }`:Tm)},n)}var vr=(i,t,e,n,s=.12,r=3)=>{i.globalAlpha=s;for(let a=0;a<e;a++)i.fillStyle=n[a%n.length],i.fillRect(t()*256,t()*256,1+t()*r,1+t()*r);i.globalAlpha=1};function fs(i,t,e="#f2ede2"){i.fillStyle=e,i.fillRect(0,0,256,256),vr(i,t,500,["#fff","#b5a88f","#8d8371"],.1,5);for(let n=0;n<7;n++){let s=t()*256,r=i.createLinearGradient(0,0,0,200);r.addColorStop(0,"rgba(70,58,42,.13)"),r.addColorStop(1,"rgba(70,58,42,0)"),i.fillStyle=r,i.fillRect(s,0,4+t()*12,90+t()*110)}}function Kn(i,t,e,n,s,r,a={}){i.fillStyle="rgba(40,30,20,.35)",i.fillRect(e-3,n+r,s+10,7),i.fillStyle=a.frame||"#6b4a30",i.fillRect(e-4,n-4,s+8,r+8);let o=i.createLinearGradient(e,n,e+s,n+r);if(o.addColorStop(0,"#2c3a44"),o.addColorStop(.5,"#5c7482"),o.addColorStop(1,"#22303a"),i.fillStyle=o,i.fillRect(e,n,s,r),a.curtain&&(i.fillStyle=a.curtain,i.globalAlpha=.65,i.fillRect(e,n,s*.33,r),i.globalAlpha=1),i.fillStyle=a.frame||"#6b4a30",i.fillRect(e+s/2-1.5,n,3,r),a.grill!==!1){i.strokeStyle="#d9d3c6",i.lineWidth=1.2,i.beginPath();for(let l=1;l<6;l++)i.moveTo(e,n+r*l/6),i.lineTo(e+s,n+r*l/6);i.stroke()}a.chajja!==!1&&(i.fillStyle="#cfc6b4",i.fillRect(e-12,n-16,s+24,8),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(e-12,n-8,s+24,7)),t.fillStyle="#fff",t.fillRect(e,n,s,r)}function vf(i){i.fillStyle="#d6cdbb",i.fillRect(0,0,256,6),i.fillRect(0,128,256,6),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,6,256,4),i.fillRect(0,134,256,4)}function ym(i,t,e){i.fillStyle="#e8e8e4",i.fillRect(t,e,26,17),i.fillStyle="#7d8080",i.beginPath(),i.arc(t+10,e+8.5,6.5,0,7),i.fill(),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(t,e+17,26,4)}var Gy=[(i,t,e)=>{fs(i,e),vf(i);for(let n of[40,168])Kn(i,t,32,n,56,56,{curtain:"#c9784a"}),Kn(i,t,164,n,56,56,{curtain:"#7a9a6a"})},(i,t,e)=>{fs(i,e);for(let n of[0,128]){i.fillStyle="rgba(30,24,18,.35)",i.fillRect(8,n+14,240,78),i.fillStyle="#5a3c26",i.fillRect(38,n+26,40,68),Kn(i,t,120,n+30,90,44,{chajja:!1,grill:!1}),i.fillStyle="#e6dfd0",i.fillRect(0,n+92,256,10),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(0,n+102,256,6),i.strokeStyle="#4a4e52",i.lineWidth=2,i.beginPath();for(let s=4;s<256;s+=9)i.moveTo(s,n+62),i.lineTo(s,n+92);i.moveTo(0,n+62),i.lineTo(256,n+62),i.stroke()}i.fillStyle="#c4524a",i.fillRect(150,66,16,24),i.fillStyle="#3f7fae",i.fillRect(172,66,20,18),i.fillStyle="#e8b93c",i.fillRect(60,194,18,22)},(i,t,e)=>{fs(i,e),i.fillStyle="rgba(150,72,40,.55)",i.fillRect(0,0,36,256),i.fillRect(120,0,16,256),vf(i);for(let n of[40,168])Kn(i,t,48,n,60,50,{frame:"#f4f4f0"}),Kn(i,t,156,n,60,50,{frame:"#f4f4f0"});ym(i,60,104),ym(i,178,232)},(i,t,e)=>{fs(i,e),vf(i);for(let n of[36,164])for(let s of[18,104,190])Kn(i,t,s,n,44,62,{frame:"#3d5c78",chajja:!1})},(i,t,e)=>{i.fillStyle="#b9c2c6",i.fillRect(0,0,256,256);for(let n of[16,144]){for(let s=0;s<256;s+=32){let r=i.createLinearGradient(s,n,s+32,n+86);r.addColorStop(0,"#6f97ab"),r.addColorStop(.5,"#36566a"),r.addColorStop(1,"#4d7487"),i.fillStyle=r,i.fillRect(s+1,n,30,86),t.fillStyle="#ddd",t.fillRect(s+1,n,30,86)}i.fillStyle="#dfe3e4",i.fillRect(0,n+90,256,12)}},(i,t,e)=>{fs(i,e,"#efe3cc"),i.fillStyle="#a4502f",i.fillRect(0,0,256,18),i.fillRect(0,128,256,18),i.fillRect(120,0,14,256);for(let n of[40,168])Kn(i,t,16,n,88,58,{frame:"#f4f4f0",grill:!1}),Kn(i,t,150,n,88,58,{frame:"#f4f4f0",grill:!1})},(i,t,e)=>{fs(i,e,"#e6dfd0"),vr(i,e,60,["#8b8171","#6f685a"],.05,40),i.fillStyle="#8b8f8e",i.fillRect(200,0,5,256),i.fillRect(196,80,13,4),i.fillRect(196,210,13,4),Kn(i,t,70,44,34,34,{chajja:!1})},(i,t,e)=>{i.fillStyle="#a65a3a",i.fillRect(0,0,256,256);for(let n=0;n<32;n++)for(let s=-1;s<16;s++)i.fillStyle=["#b4653f","#9c4f31","#a85c3b","#bb7048"][e()*4|0],i.fillRect(s*17+n%2*8,n*8,15.5,6.6);i.fillStyle="#a59c8d",i.fillRect(0,0,256,9),i.fillRect(0,128,256,9),i.fillRect(0,0,10,256),Kn(i,t,90,44,60,52,{chajja:!1}),Kn(i,t,90,172,60,52,{chajja:!1})}];function Mm(i,t,e,n,s,r,a,o){i.fillStyle="#cfc7b6",i.fillRect(e,0,128,256),i.fillStyle=s,i.fillRect(e+3,14,122,58),i.strokeStyle=r,i.lineWidth=2.5,i.strokeRect(e+7,18,114,50),t.fillStyle="#999",t.fillRect(e+3,14,122,58),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle";let l=34;do i.font=`700 ${l}px ${Qe}`,l-=2;while(i.measureText(n).width>104&&l>10);if(i.fillText(n,e+64,46),o){i.fillStyle="#8f9aa0",i.fillRect(e+8,80,112,164),i.fillStyle="rgba(30,40,46,.4)";for(let c=80;c<244;c+=8)i.fillRect(e+8,c,112,3)}else{let c=i.createLinearGradient(0,80,0,244);c.addColorStop(0,"#5b4630"),c.addColorStop(1,"#2a2019"),i.fillStyle=c,i.fillRect(e+8,80,112,164),t.fillStyle="#e8e8e8",t.fillRect(e+8,80,112,130);let h=["#d6453d","#f0b429","#3f8f5f","#3b78b5","#eee","#c96fa0","#e67e35"],u=a()*3|0,d=e+8;if(u===0)for(let f=0;f<4;f++){let p=112+f*26;i.fillStyle="#7a5a3a",i.fillRect(d,p,112,3);for(let m=0;m<9;m++){let g=11+a()*9,x=h[a()*7|0],v=7+a()*4;a()<.12||(i.fillStyle=x,i.globalAlpha=.8,i.fillRect(d+3+m*12.2,p-g,v,g),i.fillStyle="#fff",i.globalAlpha=.35,i.fillRect(d+4+m*12.2,p-g*.7,v-2,g*.3),i.globalAlpha=1)}}else if(u===1){for(let f=0;f<8;f++){let p=h[a()*7|0],m=48+a()*48;i.fillStyle=p,i.globalAlpha=.82,i.fillRect(d+3+f*13.6,86,11.5,m),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(d+10+f*13.6,86,4,m),i.fillStyle="#ffe9a8",i.fillRect(d+3+f*13.6,82+m,11.5,3),i.globalAlpha=1}i.fillStyle="rgba(20,14,10,.45)",i.fillRect(d,182,112,22)}else{for(let f=0;f<14;f++){i.fillStyle=h[f*3%7];for(let p=0;p<5;p++)i.fillRect(d+2+f*8,84+p*7,6,5.5)}i.fillStyle="#e8d9b8",i.beginPath(),i.arc(d+78,148,8,0,7),i.fill(),i.fillStyle="#8a5a3c",i.beginPath(),i.arc(d+78,147,7,0,7),i.fill(),i.fillStyle=h[a()*4|0],i.fillRect(d+64,156,28,48);for(let f=0;f<4;f++)i.fillStyle=["#d9b36a","#c98a4a","#e9dcc0","#b9803f"][f],i.beginPath(),i.ellipse(d+10+f*13,194,7,10,0,0,7),i.fill()}i.fillStyle="#8a6a48",i.fillRect(e+8,204,112,40),i.fillStyle="#b08a5e",i.fillRect(e+8,200,112,7)}i.fillStyle="#9a9284",i.fillRect(e,244,128,12)}var bm=[["\u0938\u0902\u0917\u0935\u093E\u0930\u0940 \u0915\u093F\u0930\u093E\u0928\u093E","#c62f2b","#fff7dd"],["\u0926\u0935\u0908 \u0926\u0941\u0915\u093E\u0928","#fff","#138a4b"],["\u092C\u0941\u0927\u093E\u0930\u0942 \u091A\u093E\u0939\u093E","#f3b21b","#7c1f14"],["\u092E\u094B\u092C\u093E\u0907\u0932 \u0938\u0941\u0927\u093E\u0930","#1f3f8f","#ffe14d"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E","#e8621d","#fff6d8"],["\u092A\u093E\u0928 \u0920\u0947\u0932\u093E","#17603a","#ffe14d"],["\u0932\u0941\u0917\u0930\u093E \u0926\u0941\u0915\u093E\u0928","#a3195b","#fff"],["\u0920\u0947\u0920\u0930\u0940 \u0916\u0941\u0930\u092E\u0940","#ffd23d","#b3201c"],["\u092A\u0928\u0939\u0940 \u0926\u0941\u0915\u093E\u0928","#28577a","#fff"],["\u0917\u0941\u092A\u091A\u0941\u092A","#23232b","#7fe0ff"],["\u092E\u0939\u0924\u093E\u0930\u0940 \u092D\u094B\u091C\u0928\u093E\u0932\u092F","#f0f0ea","#c0261f"],["\u0938\u093E\u0917 \u092D\u093E\u091C\u0940","#e9f5ff","#1f7a3d"]],Vy=[(i,t,e)=>{fs(i,e),i.fillStyle="#b8a98d",i.fillRect(0,150,256,106),Kn(i,t,26,70,62,74,{curtain:"#c9a24a"}),i.fillStyle="#5a3a22",i.fillRect(150,62,62,194),i.fillStyle="#7a5233",i.fillRect(156,70,23,180),i.fillRect(183,70,23,180),i.fillStyle="#cfc6b4",i.fillRect(136,44,90,9)},(i,t,e)=>{fs(i,e,"#e9e0cf"),i.fillStyle="#2f4a62",i.fillRect(40,96,130,160),i.strokeStyle="#8fa9bd",i.lineWidth=3,i.beginPath();for(let n=48;n<170;n+=13)i.moveTo(n,100),i.lineTo(n,250);i.stroke(),i.fillStyle="#b05c3a",i.fillRect(24,76,16,180),i.fillRect(170,76,16,180),Kn(i,t,200,96,40,60),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,0,256,20)},...[0,2,4,6,8,10].map(i=>(t,e,n)=>{Mm(t,e,0,...bm[i],n),Mm(t,e,128,...bm[i+1],n,i%4===2)}),(i,t,e)=>{fs(i,e,"#efe3cc"),i.fillStyle="rgba(50,40,34,.8)";for(let n of[20,148])i.fillRect(n,90,88,166),i.beginPath(),i.arc(n+44,90,44,Math.PI,0),i.fill(),t.fillStyle="#888",t.fillRect(n,90,88,130);i.fillStyle="#a4502f",i.fillRect(0,0,256,22),i.fillRect(118,22,20,234)}],Am=i=>wm(i,[...Gy,...Vy]),bo=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,256,256),vr(i,t,2600,["#2b2b2d","#8d8a84","#55534f","#a8a29a"],.16,2.4),i.strokeStyle="rgba(25,25,26,.28)",i.lineWidth=1.2;for(let n=0;n<4;n++){i.beginPath();let s=40+t()*176,r=t()*256;i.moveTo(s,r);for(let a=0;a<7;a++)i.lineTo(s+=(t()-.5)*34,r+=t()*22);i.stroke()}i.fillStyle="rgba(35,35,37,.22)";for(let n=0;n<3;n++)i.fillRect(30+t()*150,t()*200,26+t()*34,20+t()*34)},yf=(i,t,e=.9)=>{for(let n of[0,1]){let s=i.createLinearGradient(n?256:0,0,n?256-t:t,0);s.addColorStop(0,`rgba(186,160,120,${e})`),s.addColorStop(1,"rgba(186,160,120,0)"),i.fillStyle=s,i.fillRect(n?256-t:0,0,t,256)}},Sm=i=>{for(let t of[70,186]){let e=i.createLinearGradient(t-26,0,t+26,0);e.addColorStop(0,"rgba(30,30,32,0)"),e.addColorStop(.5,"rgba(30,30,32,.2)"),e.addColorStop(1,"rgba(30,30,32,0)"),i.fillStyle=e,i.fillRect(t-26,0,52,256)}},Rm=i=>wm(i,[(t,e,n)=>{bo(t,n,"#6a6967"),Sm(t),yf(t,16),t.fillStyle="#e9dfb8",t.globalAlpha=.85,t.fillRect(124,0,7,128),t.fillStyle="#efece2",t.fillRect(12,0,4,256),t.fillRect(240,0,4,256),t.globalAlpha=1},(t,e,n)=>{bo(t,n,"#646362"),Sm(t),yf(t,12),t.fillStyle="#efece2",t.globalAlpha=.85,t.fillRect(125,0,6,100),t.fillRect(10,0,5,256),t.fillStyle="#e8c34a",t.fillRect(241,0,5,256),t.globalAlpha=1},(t,e,n)=>{bo(t,n,"#6f6d69"),yf(t,26,.8)},(t,e,n)=>bo(t,n,"#646362"),(t,e,n)=>{t.fillStyle="#b9a893",t.fillRect(0,0,256,256);for(let s=0;s<16;s++)for(let r=0;r<8;r++)t.fillStyle=(r+s)%2?["#b8674a","#ad5e43","#c07152"][n()*3|0]:["#c3b7a2","#b5a993"][n()*2|0],t.fillRect(r*32+1,s*16+1,30,14)},(t,e,n)=>{t.fillStyle="#8b8074",t.fillRect(0,0,256,256),vr(t,n,4200,["#5d554c","#b5aa9b","#75695c"],.5,5);for(let s=0;s<10;s++)t.fillStyle="#b3aea4",t.fillRect(48,s*25.6+6,160,9);for(let s of[76,172])t.fillStyle="#5b3a28",t.fillRect(s,0,8,256),t.fillStyle="#d5d2cc",t.fillRect(s+2,0,3.4,256)},t=>{for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8b81f":"#26262a",t.fillRect(0,e*64,256,64)},(t,e,n)=>{t.fillStyle="#b9b4a9",t.fillRect(0,0,256,256),vr(t,n,900,["#8f8a80","#d8d4ca","#6d695f"],.16,7),t.fillStyle="rgba(60,56,50,.4)",t.fillRect(0,0,256,2)},(t,e,n)=>{bo(t,n,"#646362"),t.fillStyle="#efece2",t.globalAlpha=.82;for(let s=0;s<8;s++)t.fillRect(s*32+6,0,18,256);t.globalAlpha=1}]),Cm=()=>jn(Un(512,512,i=>{i.scale(2,2);let t=vn(9);i.fillStyle="#b8a283",i.fillRect(0,0,256,256),vr(i,t,5200,["#9b8566","#cdb999","#ab9474","#857457"],.2,1.8);for(let e=0;e<900;e++){i.fillStyle=["#8d9656","#7d8748","#a3a066"][t()*3|0],i.globalAlpha=.13;let n=t()*256,s=t()*256,r=1+t()*13;i.beginPath(),i.arc(n,s,r,0,7),i.fill()}i.globalAlpha=1}),!0),Im=()=>jn(Un(256,256,i=>{let t=vn(4);i.fillStyle="#728a43",i.fillRect(0,0,256,256),vr(i,t,5e3,["#4f6b2c","#8fa556","#a3a864","#5f7a36"],.35,4)}),!0);function ds(i,t={}){let e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.); vColor.rgb = color;
#ifdef USE_INSTANCING_COLOR
if (min(color.r, min(color.g, color.b)) > .98) vColor.rgb *= instanceColor.rgb;
#endif`),t.glow&&(n.uniforms.night=Yt.night,n.uniforms.brake=t.brake||{value:0},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float night, brake;`).replace("#include <emissivemap_fragment>","if (vColor.r > .97 && vColor.b > .6 && vColor.b < .75) totalEmissiveRadiance += vec3(1., .84, .5) * night * 5.; else if (vColor.r > .6 && vColor.r < .66 && vColor.g < .012 && vColor.b < .012) totalEmissiveRadiance += vec3(1., .03, .02) * (.1 + night * 1.6 + brake * 3.);"))},i}function Wy(){return jn(Un(256,256,t=>{let e=vn(21);for(let n=0;n<230;n++){let s=e()*6.283,r=Math.sqrt(e())*104,a=120+e()*135|0;t.save(),t.translate(128+Math.cos(s)*r,128+Math.sin(s)*r),t.rotate(e()*6.283),t.fillStyle=`rgb(${a},${a},${a})`,t.beginPath(),t.ellipse(0,0,15+e()*8,6+e()*3,0,0,7),t.fill(),t.strokeStyle="rgba(40,40,40,.35)",t.lineWidth=1,t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke(),t.restore()}t.fillStyle="#fff",t.fillRect(0,226,30,30)}))}function Pm(){let i=new we({map:Wy(),alphaTest:.38,vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Yt.time,t.uniforms.wet=Yt.wet,t.vertexShader=`uniform float time, wet;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; { float k = max(0., position.y - 1.6) * (.012 + wet * .02), p = time * 1.7 + instanceMatrix[3].x + position.y * .8; transformed.x += sin(p) * k; transformed.z += cos(p * .83) * k; }")},i}var Se=N("#17181b"),wi=N("#1c2a33"),jc=N("#1a1a1c"),Qi=N("#b9bdc0"),Xe=N("#ffffff"),ps=N("#d01818"),VS=N("#ff9a1f"),Ei=N("#fff6d8"),ji=N("#8a5a3c"),Os=N("#15100d");function Nm(i=.31,t=.2){let e=new re;if(t<.06)return Um(e,0,0,0,i,t),e.geo();e.cyl(-t/2,0,0,i,t,jc,14,"x"),e.cyl(-t/2-.012,0,0,i*.62,t+.024,Qi,10,"x"),e.cyl(-t/2-.02,0,0,i*.2,t+.04,Se,6,"x");for(let n=0;n<5;n++){let s=n/5*6.283;e.box(0,Math.cos(s)*i*.4-.03,Math.sin(s)*i*.4,t+.03,.06,.06,Se)}return e.geo()}function Um(i,t,e,n,s,r){let o=(l,c,h)=>[t+h,e+Math.cos(l)*c,n+Math.sin(l)*c];for(let l=0;l<18;l++){let c=l/18*6.283,h=(l+1)/18*6.283;for(let[u,d,f]of[[s,r/2,jc],[s*.9,r*.3,Qi]]){let p=u*.92;for(let m of[1,-1]){let g=[o(c,u,m*d),o(h,u,m*d),o(h,p,m*d),o(c,p,m*d)];m<0&&g.reverse(),i.quad(...g,f)}i.quad(o(c,u,-d),o(h,u,-d),o(h,u,d),o(c,u,d),f),i.quad(o(h,p,-d),o(c,p,-d),o(c,p,d),o(h,p,d),f)}if(l%2)for(let u of[.004,-.004]){let d=.006/s,f=[o(c-d,s*.85,u),o(c+d,s*.85,u),o(c+.3,.02,u),o(c-.3,.02,u)];u<0&&f.reverse(),i.quad(...f,Qi)}}i.cyl(t-.04,e,n,.028,.08,Qi,6,"x")}var Qn=(i,t,e,n,s,r=.2)=>{if(r<.045)return Um(i,t,e,n,s,r);i.cyl(t-r/2,e,n,s,r,jc,12,"x"),i.cyl(t-r/2-.012,e,n,s*.6,r+.024,Qi,8,"x")},Ee=(i,t,e,n=.1)=>[[i*.8,t],[i,t+n],[i,(t+e)/2],[i*.985,e-n],[i*.88,e]],Jc=(i,t,e,n)=>[[i,t],[e+(i-e)*.12,n-.07],[e-.07,n]];function Kc(i,t,e,n,s,r={}){i.box(t,e,n,.38,.55,.24,s,0,.9,.8),i.ball(t,e+.72,n,.115,.14,.125,r.helmet||Os,r.helmet||ji,8,6),i.box(t,e+.62,n+.07,.15,.12,.1,ji),r.legs!==!1&&(i.box(t,e-.06,n+.22,.36,.16,.46,r.pants||N("#2d3444")),i.box(t,e-.42,n+.42,.32,.42,.14,r.pants||N("#2d3444")));for(let a of[-1,1])i.box(t+a*.23,e+.2,n+.17,.09,.1,.42,r.arms||s)}var Ki=(i,t,e)=>{let n=e-t;return[[i*.8,t],[i*.955,t+n*.07],[i*.992,t+n*.26],[i,t+n*.55],[i*.985,t+n*.78],[i*.945,t+n*.92],[i*.84,e]]},Sf=(i,t,e,n,s,r,a)=>{let o=[[t[0],t[1],t[2]-n],[t[0],t[1],t[2]+n],[e[0],e[1],e[2]+s],[e[0],e[1],e[2]-s]];r>0&&o.reverse(),i.quad(...o,a)};function Lm(i,t,e){let n=t.w/2,s=t.l/2,r=.24,a=t.belt,o=Xe,l=t.cab,c=t.box?1:0,h=N("#c9cdd0");i.loft([[-s,Ki(n*.84,r+.16,a-.16)],[-s+.05,Ki(n*.92,r+.06,a-.06)],[-s+.2,Ki(n*.98,r,a)],[-s*.5,Ki(n,r-.02,a+.02)],[s*.3,Ki(n,r-.02,a+.01)],[l[3]+.02,Ki(n*.995,r-.01,a-.02)],[s*.78,Ki(n*.975,r,a-.08-(1-c)*.04)],[s-.2,Ki(n*.93,r+.02,a-.15-(1-c)*.06)],[s-.06,Ki(n*.86,r+.06,a-.19-(1-c)*.04)],[s,Ki(n*.8,r+.12,a-.26-(1-c)*.02)]],o);let u=n*.9,d=n*.73,f=t.h-.05;i.loft([[l[0],Jc(n*.86,a-.06,n*.7,a)],[l[1],Jc(u+.02,a-.06,d+.01,f)],[l[2],Jc(u+.02,a-.06,d+.01,f)],[l[3],Jc(n*.88,a-.14,n*.74,a-.02)]],wi);let p=(m,g)=>[[d*m+.035,g-.075],[d*m+.02,g-.02],[d*m*.8,g+.012],[d*m*.4,g+.03]];i.loft([[l[1]-.16,p(.94,f-.035)],[l[1]+.05,p(1,f+.01)],[(l[1]+l[2])/2,p(1.01,f+.035)],[l[2]-.1,p(1,f+.01)],[l[2]+.1,p(.95,f-.05)]],o);for(let m of[-1,1]){let g=y=>m*(u+.045+(d-u)*y),x=l[1],v=l[2],S=(x+v)/2+.12;Sf(i,[g(0),a-.03,l[3]-.1],[g(1),f-.03,v+.02],.055,.05,m,o),Sf(i,[g(0),a-.03,S],[g(1),f-.03,S-.04],.05,.045,m,Se),Sf(i,[g(0),a-.03,x-.02+(c?-.05:.1)],[g(1),f-.03,x+.1],c?.15:.24,.16,m,o),i.box(m*(u+.035),a-.035,(l[3]+x)/2,.03,.035,l[3]-x+.1,Se);for(let y of[t.wz,-t.wz])i.cyl(m*n-(m>0?.1:-.085),.33,y,.4,.017,Se,18,"x"),e&&Qn(i,m*(n-.09),.31,y,.31);i.box(m*n*.74,a-.47,s-.065,.36,.18,.17,Se,m*.42),i.box(m*n*.75,a-.445,s-.055,.29,.13,.17,Ei,m*.42),i.box(m*n*.62,r+.14,s-.035,.13,.07,.1,Ei,m*.1),i.box(m*(n-.17),a-.44,-s+.075,.2,.32,.13,ps,-m*.3),i.box(m*(n-.17),a-.3,-s+.07,.21,.05,.135,Xe,-m*.3),i.box(m*(n+.1),a+0,l[2]+.16,.2,.14,.1,o),i.box(m*(n+.1),a+.015,l[2]+.105,.16,.1,.02,wi),i.box(m*(n+.02),a+.02,l[2]+.17,.12,.04,.05,Se);for(let y of[S-.06,l[2]+.28,x+.18])i.box(m*n*.994,r+.2,y,.018,a-r-.28,.014,Se);for(let y of[S+.1,x+.34])i.box(m*(n+.002),a-.2,y,.025,.035,.17,h);i.box(m*n*.985,r+.03,0,.05,.1,t.wz*1.38,Se),i.box(m*n*.998,r+.3,0,.02,.05,t.wz*1.32,Se)}i.box(0,a-.47,s-.035,t.w*.56,.17,.1,Se),i.box(0,a-.32,s-.03,t.w*.54,.022,.1,h),i.box(0,r+.12,s-.04,t.w*.48,.1,.1,Se),i.box(0,r+0,s-.12,t.w*.8,.07,.16,Se),i.box(0,r+.03,-s+.09,t.w*.82,.13,.17,Se),i.box(0,a-.2,-s+.02,t.w*.36,.03,.06,h),i.box(0,f-.03,l[1]-.16,n*1.2,.035,.16,o),i.box(0,f-.055,l[1]-.235,.3,.022,.02,ps),i.box(0,r+.26,s+0,.44,.1,.03,Xe),i.box(0,r+.3,-s-.005,.44,.1,.03,Xe),i.cyl(-.3,f+.02,l[1]+.12,.008,.32,Se,4)}var Fm={car(i,t){Lm(i,{w:1.66,l:3.75,belt:.92,h:1.5,wz:1.16,cab:[-1.8,-1.35,.3,1.02]},t)},suv(i,t){Lm(i,{w:1.8,l:4.25,belt:1.06,h:1.74,wz:1.32,cab:[-2.02,-1.8,.4,1.05],box:1},t);for(let e of[-1,1])i.box(e*.62,1.75,-.7,.05,.06,1.7,Se)},police(i,t){Fm.suv(i,t),i.box(0,1.76,-.1,1.2,.07,.22,Se),i.box(-.36,1.83,-.1,.42,.13,.2,N("#ff2020")),i.box(.36,1.83,-.1,.42,.13,.2,N("#2050ff"));for(let e of[-1,1])i.box(e*.905,.62,-.1,.012,.2,2.6,N("#1c3f9e"))},ambulance(i,t){let e=N("#c81e28"),n=N("#2050ff"),s=.95,r=2.45;i.loft([[-r,Ee(s*.97,.34,2.18,.12)],[-r+.1,Ee(s,.3,2.24,.14)],[.95,Ee(s,.3,2.24,.14)],[1.45,Ee(s*.99,.3,1.75,.12)],[1.62,Ee(s*.98,.3,1.2,.12)],[r-.1,Ee(s*.92,.34,1.02,.12)],[r,Ee(s*.82,.4,.9,.1)]],Xe),i.quad([-.78,1.24,1.62],[.78,1.24,1.62],[.74,2.02,1.16],[-.74,2.02,1.16],wi);for(let a of[-1,1]){i.box(a*(s+.004),1.3,.95,.02,.5,.7,wi),i.box(a*(s+.004),1,-.6,.015,.16,3.5,e),i.box(a*.7,.72,r-.06,.3,.18,.1,Ei),i.box(a*.8,.9,-r,.16,.4,.05,ps),i.box(a*.42,2.24,.5,.5,.16,.24,a>0?n:e);for(let o of[1.5,-1.5])i.cyl(a*s-(a>0?.1:-.085),.36,o,.42,.015,Se,14,"x"),t&&Qn(i,a*(s-.09),.34,o,.34)}i.box(0,1.35,-r,1.5,.55,.04,wi),i.box(0,.3,r-.04,1.6,.14,.12,Se),i.box(0,.3,-r,1.7,.14,.1,Se)},auto(i,t){let e=Xe,n=N("#f2c313"),s=N("#1d1e20");i.loft([[1.28,Ee(.2,.42,.86,.05)],[1.1,Ee(.38,.34,1.02)],[.72,Ee(.6,.3,1.08)],[.55,Ee(.64,.28,1.06)]],e),i.box(0,.28,-.25,1.24,.1,1.7,s),i.loft([[-.35,Ee(.65,.3,.86)],[-1.28,Ee(.64,.34,.92)],[-1.36,Ee(.55,.42,.86)]],e),i.box(0,.86,-.72,1.12,.12,.5,s),i.box(0,.95,-1,1.12,.5,.12,s),i.box(0,.62,.22,.52,.1,.36,s),i.loft([[.86,[[.5,1.58],[.52,1.66],[.42,1.74]]],[.3,[[.64,1.6],[.65,1.72],[.5,1.84]]],[-1.1,[[.65,1.55],[.65,1.7],[.5,1.84]]],[-1.4,[[.6,1.3],[.58,1.5],[.46,1.64]]]],n),i.quad([-.52,1.06,.74],[.52,1.06,.74],[.47,1.6,.84],[-.47,1.6,.84],wi),i.quad([.5,.9,-1.345],[-.5,.9,-1.345],[-.5,1.35,-1.41],[.5,1.35,-1.41],s);for(let r of[-1,1])i.box(r*.56,1,.75,.05,.62,.05,s,0),i.box(r*.62,.84,-.36,.05,.78,.05,s),i.box(r*.62,.84,-1.24,.05,.72,.08,n),i.box(r*.45,.5,-1.36,.16,.12,.05,ps),t&&Qn(i,r*.56,.23,-.95,.23,.14);t&&Qn(i,0,.23,1.02,.23,.12),i.cyl(-.02,.86,1.24,.12,.04,Ei,8,"x"),i.box(0,.8,1.27,.2,.16,.05,Ei),t&&Kc(i,0,.74,.18,N("#a8875a"),{pants:N("#8a7049")})},bike(i,t){i.box(0,.5,.02,.22,.22,.55,Se),i.loft([[.42,Ee(.1,.74,.98,.04)],[.15,Ee(.17,.7,1.02,.05)],[-.15,Ee(.14,.72,.92,.04)]],Xe),i.loft([[-.1,Ee(.13,.76,.88,.03)],[-.85,Ee(.11,.84,.97,.03)]],Dm),i.loft([[-.35,Ee(.12,.56,.78,.03)],[-.98,Ee(.06,.78,.9,.03)]],Xe),t&&(i.box(0,.34,.62,.08,.7,.08,Qi,0),i.box(0,1.03,.5,.64,.05,.05,Se),i.box(0,.82,.7,.18,.2,.1,Ei)),i.box(0,.8,-1,.12,.08,.05,ps),i.cyl(-.17,.36,-.5,.055,.06,Qi,8,"x"),i.box(.16,.32,-.45,.08,.09,.7,Qi),t&&(Qn(i,0,.3,.68,.3,.1),Qn(i,0,.3,-.62,.3,.12))},cycle(i,t){let e=(n,s,r,a)=>{let o=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],l=Math.hypot(...o),c=6,h=[],u=[1,0,0],d=[0,o[2]/l,-o[1]/l];for(let f=0;f<=c;f++){let p=f/c*6.283,m=Math.cos(p),g=Math.sin(p),x=[u[0]*m,d[1]*g,d[2]*g];for(let v of[n,s])h.push(i.v(v[0]+x[0]*r,v[1]+x[1]*r,v[2]+x[2]*r,...x,a))}for(let f=0;f<c;f++){let p=f*2;i.i.push(h[p],h[p+1],h[p+2],h[p+1],h[p+3],h[p+2],h[p],h[p+2],h[p+1],h[p+1],h[p+2],h[p+3])}};e([0,.32,.02],[0,.86,-.24],.02,Xe),e([0,.32,.02],[0,.8,.42],.02,Xe),e([0,.82,-.22],[0,.84,.42],.02,Xe);for(let n of[-1,1])e([n*.05,.32,.02],[n*.06,.33,-.52],.012,Xe),e([n*.04,.82,-.22],[n*.06,.33,-.52],.012,Xe),i.box(n*.07,.68,-.62,.015,.02,.44,Se);i.box(0,.69,-.62,.16,.02,.44,Se),i.box(0,.88,-.3,.15,.07,.26,Se,0,.8,.8),i.box(0,.56,-.86,.07,.06,.03,ps),i.box(0,.64,-.52,.07,.02,.4,Dm),t&&(Qn(i,0,.33,.56,.33,.04),Qn(i,0,.33,-.52,.33,.04),i.box(0,.33,.54,.05,.72,.05,Qi),i.box(0,1.02,.4,.5,.03,.03,Se),Kc(i,0,.94,-.28,N("#4f7f5a"),{pants:N("#c9bda0")}))},jeep(i,t){let s=Xe,r=N("#c9cdd0"),a=N("#1d1e20"),o=N("#6b4a34");i.loft([[.62,Ee(.84*.8,.42,1,.06)],[.8,Ee(.84*.8,.42,1.04,.08)],[1.85-.1,Ee(.84*.72,.42,.98,.08)],[1.85,Ee(.84*.7,.46,.94,.06)]],s),i.box(0,.38,-.45,.84*1.9,.1,2.3,a);for(let l of[-1,1])if(i.box(l*(.84-.03),.46,-1.2,.07,.56,1.2,s),i.box(l*(.84-.03),.46,-.32,.07,.3,.7,s),i.box(l*(.84-.03),.46,.34,.07,.56,.62,s),i.box(l*.84*.9,.8,1.28,.34,.07,.92,s),i.box(l*.84*.9,.62,.84,.34,.24,.08,s),i.box(l*.84*.9,.84,-1.2,.3,.06,.95,s),i.cyl(l*.42-.1,.78,1.85-.02,.12,0,Ei,10,"x"),i.box(l*.4,.68,1.85+.005,.2,.2,.04,Ei),i.box(l*(.84-.1),.56,-1.85+.04,.16,.2,.06,ps),i.box(l*.72,1.02,.6,.05,.56,.05,a),i.box(l*.72,1,-.95,.06,.72,.06,a),i.box(l*.72,1.36,-1.34,.06,.06,.84,a),i.box(l*.72,1,-1.74,.06,.4,.06,a),i.box(l*.36,.48,-.32,.5,.24,.5,o),i.box(l*.36,.7,-.62,.5,.58,.13,o),t)for(let c of[1.18,-1.18])Qn(i,l*(.84-.06),.36,c,.36,.22);i.box(0,.46,-1.85+.06,.84*1.9,.56,.07,s),i.box(0,.72,-1.5,1.4,.1,.4,o),i.box(0,1.55,.6,1.49,.05,.05,a),i.box(0,1.02,.6,1.49,.05,.05,a),i.box(0,1.67,-.95,1.5,.06,.06,a),i.box(0,.96,.5,1.44,.14,.26,a);for(let l=-3;l<=3;l++)i.box(l*.08,.6,1.85+.005,.035,.26,.03,a);i.box(0,.4,1.85+.06,1.5,.13,.1,r),i.box(0,.4,-1.85-.02,1.5,.13,.1,r),i.cyl(-.09,.82,-1.85-.06,.33,.18,jc,14,"x"),t&&Kc(i,-.36,.74,-.3,N("#e9e4d6"))},bus(i,t){let s=Xe;i.loft([[-4.9,Ee(1.2*.97,.38,2.95,.2)],[-4.9+.15,Ee(1.2,.34,3.05,.2)],[4.9-.3,Ee(1.2,.34,3.05,.2)],[4.9,Ee(1.2*.95,.4,2.9,.25)]],s);for(let r of[-1,1]){i.box(r*(1.2+.003),1.45,-.2,.02,.95,8.9,wi);for(let a=-4.2;a<4.4;a+=1.42)i.box(r*(1.2+.01),1.45,a,.02,.95,.1,s);i.box(r*(1.2+.006),.95,0,.02,.22,9.4,N("#e9e4d6"));for(let a of[3.1,-2.9])i.cyl(r*1.2-(r>0?.1:-.085),.5,a,.58,.015,Se,14,"x"),t&&Qn(i,r*(1.2-.14),.48,a,.48,.26);i.box(r*.85,.7,4.9+0,.3,.2,.06,Ei),i.box(r*.95,.9,-4.9,.2,.4,.05,ps)}i.box(0,1.35,4.9-.03,2.05,1.15,.06,wi),i.box(0,2.56,4.9-.06,1.7,.28,.1,N("#ffb02e")),i.box(0,1.6,-4.9+.01,1.8,.9,.05,wi)},truck(i,t){let e=Xe,n=N("#7a4a2a");i.loft([[3.6,Ee(1,.55,2.25,.15)],[3.45,Ee(1.1,.5,2.4,.15)],[2.1,Ee(1.1,.5,2.45,.15)]],e),i.box(0,1.45,3.58,1.85,.72,.06,wi),i.box(0,2.45,2.75,2.1,.45,1.2,N("#f0c020"),0,.96,.8),i.box(0,.55,-.8,.9,.25,6,Se),i.box(0,.8,-.95,2.3,.15,5.6,Se);for(let s of[-1,1]){i.box(s*1.13,.95,-.95,.08,1.35,5.6,n);for(let r=-3.4;r<1.8;r+=.86)i.box(s*1.18,.9,r,.06,1.45,.1,N("#e2b13c"));i.box(s*1.112,1.5,2.8,.02,.6,.8,wi),i.box(s*.8,.75,3.6,.3,.22,.08,Ei),i.box(s*.95,.7,-3.78,.22,.16,.06,ps);for(let r of[2.8,-1.7,-2.8])Qn(i,s*.95,.48,r,.48,.3)}i.box(0,.95,-3.75,2.3,1.35,.08,N("#d4552a")),i.box(0,.95,1.82,2.3,1.35,.08,n),i.box(0,1.9,-.95,2.16,.3,5.4,N("#b79a6a"),0,.7,.92)}},Dm=N("#202124"),Ce={car:{n:"Hatchback",hw:.83,hl:1.88,top:33,acc:8.2,grip:8,wb:2.32,r:.31,track:.74,ch:1.35,cd:6.2,tone:1,cols:["#d8dadc","#c5342b","#2f5f9e","#e9e6dd","#6f7478","#e0a21c","#1f2a36","#8c2f39"]},suv:{n:"SUV",hw:.9,hl:2.13,top:36,acc:8.6,grip:6.6,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f1f1ee","#23262a","#5a2d2d","#4c5a48","#a7adb2"]},auto:{n:"Auto",hw:.65,hl:1.33,top:17.5,acc:5.2,grip:7,wb:2,r:.23,track:.56,ch:1.4,cd:5.2,tone:1.7,cols:["#1f7a3d","#1f7a3d","#262729","#2b6cb0"]},bike:{n:"Bike",hw:.33,hl:1,top:35,acc:11,grip:9,wb:1.3,r:.3,track:0,ch:1.35,cd:4.6,tone:1.5,cols:["#b3201c","#1d1f24","#2353a5","#e07b1a"]},cycle:{n:"Cycle",hw:.28,hl:.92,top:9.5,acc:4.2,grip:10,wb:1.08,r:.33,track:0,ch:1.4,cd:4,tone:0,cols:["#1f2a36","#a3231d","#1f6a3d","#2353a5"]},jeep:{n:"Jeep",hw:.84,hl:1.9,top:31,acc:8,grip:6.4,wb:2.36,r:.36,track:.78,ch:1.55,cd:6,tone:.8,cols:["#4c5a38","#b03a26","#e0a21c","#d8d2c0","#2b4f6e"]},bus:{n:"City bus",hw:1.2,hl:4.95,top:21,acc:3.6,grip:6,wb:6,r:.48,track:1.06,ch:2.9,cd:13,tone:.5,cols:["#2f8fc4","#c94436","#3d8f5a"]},truck:{n:"Truck",hw:1.18,hl:3.8,top:20,acc:3.4,grip:6,wb:4.6,r:.48,track:.95,ch:2.6,cd:11,tone:.45,cols:["#e06a1f","#c23a2a","#d99a1c"]},ambulance:{n:"Ambulance",hw:.95,hl:2.45,top:34,acc:8,grip:6.8,wb:3,r:.34,track:.86,ch:2,cd:7.6,tone:.75,cols:["#f7f7f5"]},police:{n:"Police",hw:.9,hl:2.13,top:34,acc:9.4,grip:7.4,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f4f5f7"]}},wf={};function So(i,t,e){let n=i+(t?1:0)+(e?"p":"");if(!wf[n]){let s=new re;Fm[i](s,t||i==="truck"),i==="bike"&&t&&!e&&Kc(s,0,.92,-.3,N("#4a6a8a"),{helmet:N("#c9c9c9")}),wf[n]=s.geo()}return wf[n]}function Qc(i){let t=new re(!1,!0),e=i==="sari"?Xe:N({kurta:"#e6e0d2",kurti:"#f2c14e"}[i]||"#2b3345"),n=i==="shirt"?ji:Xe,s=i==="kurta"||i==="kurti";if(i==="sari"){t.cyl(0,.07,0,.25,.42,Xe,12,"y",.225),t.cyl(0,.49,0,.225,.56,Xe,12,"y",.165);for(let r of[-1,1])t.lw=[r,.86],t.box(r*.09,.02,.07,.1,.07,.24,ji)}else for(let r of[-1,1])t.lw=[r,.86],t.cyl(r*.1,.1,0,.058,.37,e,7,"y",.078),t.cyl(r*.1,.47,0,.078,.41,e,7,"y",.1),t.ball(r*.1,.47,0,.078,.07,.078,e,e,7,4),t.box(r*.1,.02,.05,.12,.09,.26,Se);t.lw=[0,0];{let r=s?.62:i==="sari"?.97:.84;t.loft([[-.125,[[.1,r+.03],[.15,1.2],[.1,1.38]]],[-.09,[[.17,r],[.19,1.18],[.15,1.41]]],[.09,[[.17,r],[.19,1.18],[.15,1.41]]],[.125,[[.1,r+.03],[.15,1.2],[.1,1.38]]]],Xe)}t.cyl(0,1.38,0,.05,.12,ji,7),t.ball(0,1.565,.012,.098,.135,.11,ji,ji,9,7),t.ball(0,1.615,-.022,.108,.115,.115,Os,Os,9,6),t.box(0,1.535,.112,.024,.045,.026,ji);for(let r of[-1,1])t.box(r*.04,1.572,.103,.024,.014,.014,Se);if(t.box(0,1.49,.098,.045,.01,.014,N("#5a2e22")),i==="sari"&&(t.ball(0,1.6,-.06,.13,.16,.11,Os,Os,7,5),t.box(.08,.9,.13,.16,.52,.05,N("#f0c84a"))),i==="kurti"){let r=N("#f2c14e");t.ball(0,1.6,-.05,.125,.15,.11,Os,Os,8,6),t.cyl(0,1.02,-.17,.02,.5,Os,6,"y",.042),t.ball(0,1,-.17,.034,.05,.034,r,r,6,4);for(let a of[-1,1])t.box(a*.1,.92,.155,.085,.5,.03,r),t.box(a*.1,1.36,.03,.09,.06,.2,r),t.ball(a*.1,1.53,0,.014,.024,.014,N("#e8b53a"),N("#e8b53a"),5,4);t.ball(0,1.615,.115,.011,.011,.008,N("#b3201c"),N("#b3201c"),5,4)}for(let r of[-1,1])t.lw=[-r,1.38],t.cyl(r*.215,.84,0,.036,.26,n,7,"y",.046),t.cyl(r*.215,1.1,0,.046,.28,n,7,"y",.058),t.ball(r*.2,1.37,0,.066,.05,.07,Xe,Xe,7,5),t.ball(r*.215,.81,0,.042,.06,.045,ji,ji,6,4),i==="shirt"&&t.cyl(r*.215,1.17,0,.068,.22,Xe,7,"y",.062);return t.geo()}function zm(){let i=new re,t=N("#e9e0d0"),e=N("#bda88a"),n=(s,r,a)=>[[s*.5,r],[s,r+(a-r)*.3],[s,r+(a-r)*.7],[s*.45,a]];i.loft([[.75,n(.2,.85,1.35)],[.45,n(.3,.68,1.42)],[-.4,n(.32,.62,1.36)],[-.85,n(.26,.74,1.36)],[-.98,n(.12,.95,1.3)]],t),i.ball(0,1.42,.4,.16,.17,.22,t,t),i.loft([[1.3,n(.09,1.2,1.38)],[1.05,n(.14,1.2,1.52)],[.7,n(.16,1,1.42)]],t),i.box(0,1.18,1.32,.15,.14,.08,e);for(let s of[-1,1])i.box(s*.17,0,.5,.12,.8,.14,e),i.box(s*.18,0,-.68,.13,.85,.16,e),i.box(s*.22,1.4,1.02,.2,.05,.1,e),i.cyl(s*.1,1.5,1,.035,.22,N("#4a4038"),5,"y",.005),i.box(s*.1,1.36,1.17,.04,.05,.04,Se);return i.box(0,.55,-.98,.05,.75,.05,e),i.box(0,.45,-.98,.09,.16,.08,Se),i.geo()}function Ef(i){let t=new re,e=vn(i*31+3),n=N("#5d4632");if(i===2){for(let o=0;o<7;o++)t.cyl(Math.sin(o*.3)*.16,o*1,o*.06,.17-o*.008,1.05,N(o%2?"#7d6a52":"#8a765c"),6);for(let o=0;o<11;o++){let l=o/11*6.283+e()*.3,c=Math.sin(l),h=Math.cos(l),u=2.5+e()*.6,d=.15,f=7,p=.12;for(let m=1;m<=4;m++){let g=m/4,x=.15+g*u,v=7+Math.sin(g*2.4)*.75-g*g*1.5,S=m===4?.02:.34,y=(M,_,b,R)=>[c*M+h*b*R,_-b*.35,h*M-c*b*R+.36],w=N(m%2?"#5f8a34":"#6f9a3e");for(let M of[1,-1]){let _=[c*d,f,h*d+.36],b=y(d,f,p,M),R=y(x,v,S,M),E=[c*x,v,h*x+.36];t.quad(_,b,R,E,w,[0,1,0]),t.quad(E,R,b,_,w,[0,1,0])}d=x,f=v,p=S}}return t.geo()}let s=[["#7f9c3f","#3c5422"],["#8fae49","#465f26"],0,["#e2562a","#6b6a28"]][i].map(N),r=[3.1,2.5,0,2.7][i];t.cyl(0,0,0,.2,r,n,6,"y",.13);for(let o of[.6,2.7,4.7]){let l=Math.sin(o)*.5,c=Math.cos(o)*.5;t.quad([-.06,r-.7,0],[.06,r-.7,0],[l+.05,r+.6,c],[l-.05,r+.6,c],n,[0,0,1]),t.quad([l-.05,r+.6,c],[l+.05,r+.6,c],[.06,r-.7,0],[-.06,r-.7,0],n,[0,0,1])}let a=i===3?8:9;for(let o=0;o<a;o++){let l=o*2.4,c=o?.55+e()*1.25:0,h=r+.5+(o?e()*1.5:1.5)*(i===3?.55:1),u=.85+e()*.55,d=.8+e()*.35;t.ball(Math.sin(l)*c,h,Math.cos(l)*c,u*1.08,u*.74,u*1.08,s[0].map(f=>f*d),s[1].map(f=>f*d),8,5,.34,e)}return t.geo()}function th(i,t=!1){let e=new re(!0),n=vn(i*31+5),s=N("#6a5340"),r=i===4,a=[["#93b04a","#34491c"],["#a5c257","#3d5820"],0,["#f0693a","#74601f"],["#90ab50","#3b5022"]][i].map(N),o=[3.2,2.6,0,2.7,.1][i],l=[2.5,2.1,0,2.5,.85][i],c=[1.75,1.9,0,1.15,.6][i],h=r?.45:o+c*.62,u=(v,S,y,w,M,_,b)=>{let R=[v,S,y,w].map((E,I)=>e.v(E[0],E[1],E[2],M[0],M[1],M[2],_[I],b[I][0],b[I][1]));e.i.push(R[0],R[1],R[2],R[0],R[2],R[3],R[0],R[2],R[1],R[0],R[3],R[2])},d=[[.03,.03],[.06,.03],[.06,.06],[.03,.06]];if(!r){let v=e.p.length/3;if(e.cyl(0,0,0,.21,o+.5,s,t?4:7,"y",.12),!t)for(let S of[.6,2.7,4.7]){let y=Math.sin(S)*1.1,w=Math.cos(S)*1.1;u([-.07,o-.7,0],[.07,o-.7,0],[y+.04,o+.9,w],[y-.04,o+.9,w],[0,.3,1],[s,s,s,s],d)}for(let S=v;S<e.p.length/3;S++)e.f[S*3]=.04,e.f[S*3+1]=.04}{let v=e.p.length/3;e.ball(0,h,0,l*.62,c*.62,l*.62,a[1].map(S=>S*1.25),a[1].map(S=>S*.6),7,5,.4,n);for(let S=v;S<e.p.length/3;S++)e.f[S*3]=.04,e.f[S*3+1]=.04}let f=r?t?4:9:t?9:30,p=r?.75:t?2.1:1.35;for(let v=0;v<f;v++){let S=1-(v+.5)/f*1.8,y=Math.sqrt(Math.max(0,1-S*S)),w=v*2.39996+n()*.4,M=[Math.sin(w)*y,S,Math.cos(w)*y],_=.72+n()*.2,b=[M[0]*l*_,h+M[1]*c*_,M[2]*l*_],R=p*(.8+n()*.5),E=[M[0]+(n()-.5)*.9,M[1]+(n()-.5)*.9+.25,M[2]+(n()-.5)*.9],I=Math.hypot(...E)||1;E=E.map(tt=>tt/I);let D=[E[2],0,-E[0]],L=Math.hypot(...D)||1;D=D.map(tt=>tt/L);let z=[E[1]*D[2]-E[2]*D[1],E[2]*D[0]-E[0]*D[2],E[0]*D[1]-E[1]*D[0]],W=(tt,lt)=>[0,1,2].map(dt=>b[dt]+(D[dt]*tt+z[dt]*lt)*R),X=[M[0]*.8,M[1]*.7+.45,M[2]*.8],B=Math.hypot(...X),F=X.map(tt=>tt/B),O=.85+n()*.3,G=tt=>{let lt=Math.max(0,Math.min(1,(tt-h+c)/(2*c)));return[0,1,2].map(dt=>(a[1][dt]+(a[0][dt]-a[1][dt])*lt)*O*1.25)},K=W(-1,-1),Q=W(1,-1),at=W(1,1),q=W(-1,1);u(K,Q,at,q,F,[G(K[1]),G(Q[1]),G(at[1]),G(q[1])],[[.12,.12],[.96,.06],[.96,.96],[.06,.96]])}let m=e.geo(),g=m.attributes.fuv,x=new Float32Array(g.count*2);for(let v=0;v<g.count;v++)x[v*2]=g.getX(v),x[v*2+1]=g.getY(v);return m.deleteAttribute("fuv"),m.setAttribute("uv",new Ue(x,2)),m}function Om(){let i=new re,t=N("#8f979c");i.cyl(0,0,0,.1,7.4,t,6,"y",.06);for(let e of[-1,1])i.quad([0,7.2,-.04],[e*1.7,7.75,-.04],[e*1.7,7.83,-.04],[0,7.3,-.04],t),i.quad([e*1.7,7.75,.04],[0,7.2,.04],[0,7.3,.04],[e*1.7,7.83,.04],t),i.box(e*1.85,7.7,0,.7,.12,.24,t),i.box(e*1.85,7.66,0,.6,.05,.2,Ei,0,1,1,!0);return i.geo()}function Bm(){let i=new re,t=N("#a39c90");i.cyl(0,0,0,.13,7.6,t,6,"y",.09),i.box(0,7,0,1.5,.1,.1,N("#55504a")),i.box(0,6.3,0,1.1,.1,.1,N("#55504a"));for(let e of[-.65,0,.65])i.cyl(e,7.1,0,.05,.16,N("#f0ece4"),5);return i.geo()}function km(){let i=new re,t=N("#9a6a3c");i.box(0,.72,0,1.1,.1,1.9,t);for(let s of[-1,1])i.box(s*.52,.8,0,.05,.22,1.9,N("#c23a2a")),Qn(i,s*.5,.36,.5,.36,.05),Qn(i,s*.5,.36,-.5,.36,.05);let e=vn(3),n=["#e8b53a","#d9682c","#7fae3d","#c93b32","#f0e3c0"].map(N);for(let s=0;s<24;s++)i.ball((s%4-1.5)*.25,.88+e()*.06,(Math.floor(s/4)-2.5)*.29,.12,.11,.12,n[s/5|0],void 0,5,4);i.cyl(0,.8,0,.025,1.6,Qi,5);for(let s=0;s<8;s++){let r=s/8*6.283,a=(s+1)/8*6.283,o=N(s%2?"#f6f0e0":"#e2632b"),l=(c,h,u)=>[Math.sin(c)*h,u,Math.cos(c)*h];i.quad(l(r,1.35,2.05),l(a,1.35,2.05),l(a,.02,2.5),l(r,.02,2.5),Xe.map((c,h)=>o[h])),i.quad(l(a,1.35,2.05),l(r,1.35,2.05),l(r,.02,2.48),l(a,.02,2.48),o.map(c=>c*.6))}return i.geo()}var Hn=N("#17181b"),yr=N("#ffffff"),ms=N("#8a5a3c"),wo=N("#15100d"),Tf=N("#b9bdc0"),qy=i=>`attribute vec2 limb; uniform float time; ${i?"attribute vec3 act;":"uniform vec3 act;"}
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
}`,Yy="attribute vec2 limb; attribute vec3 act; uniform float time; void walk(inout vec3 p, inout vec3 n, bool nrm) { if (limb.y > 0.) { float a = sin(act.x + (limb.x < 0. ? 3.1416 : 0.)) * .6 * min(act.y, 1.); float d = limb.y - p.y; p.z += d * sin(a); p.y = limb.y - d * cos(a); } else { float t = max(0., -p.z - .3); p.x += sin(time * 11.) * t * .5; p.y += abs(cos(act.x)) * .025 * min(act.y, 1.); if (p.z > .3) p.y += sin(time * 1.7 + act.x * .3) * .03; } }";function sh(i,t){let e={act:{value:new H},time:Yt.time},n=t?Yy:qy(i),s=(r,a)=>(r.onBeforeCompile=o=>{Object.assign(o.uniforms,e),o.vertexShader=n+`
`+o.vertexShader.replace("#include <beginnormal_vertex>",a?`#include <beginnormal_vertex>
{ vec3 q = position; walk(q, objectNormal, true); }`:"#include <beginnormal_vertex>").replace("#include <begin_vertex>","vec3 transformed = position; { vec3 q = vec3(0., 1., 0.); walk(transformed, q, false); }")},r.customProgramCacheKey=()=>`body${i?1:0}${t?1:0}${a?1:0}`,r);return{m:ds(s(new we({vertexColors:!0}),!0)),depth:s(new ea({depthPacking:Zu}),!1),u:e}}function Gm(){let i=new we({vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Yt.time,t.vertexShader=`uniform float time;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; { float k = instanceMatrix[3].x * .7 + instanceMatrix[3].z, h = smoothstep(.62, 1.15, position.z), t = step(position.z, -.94) * step(position.x * position.x, .003);
    transformed.y += h * (sin(time * .7 + k) * .1 - .05 + sin(time * 5. + k) * .008); transformed.x += h * sin(time * .45 + k) * .12; transformed.x += t * sin(time * 2.6 + k) * .32 * max(0., 1.3 - position.y); }`)},ds(i)}function Vm(){let i=new re(!1,!0),t=(e,n,s)=>[[e*.5,n],[e,n+(s-n)*.35],[e,n+(s-n)*.7],[e*.45,s]];i.loft([[.3,t(.09,.34,.6)],[.12,t(.115,.3,.6)],[-.2,t(.09,.36,.58)],[-.34,t(.06,.42,.56)]],yr),i.loft([[.5,t(.075,.56,.76)],[.4,t(.085,.52,.78)],[.24,t(.07,.42,.64)]],yr),i.box(0,.57,.55,.075,.08,.16,yr),i.box(0,.62,.635,.04,.035,.03,Hn);for(let e of[-1,1])i.box(e*.06,.74,.4,.045,.1,.03,yr,0,.3,1),i.box(e*.045,.68,.497,.02,.02,.02,Hn);i.quad([-.02,.54,-.32],[.02,.54,-.32],[.012,.78,-.52],[-.012,.78,-.52],yr),i.quad([.02,.54,-.32],[-.02,.54,-.32],[-.012,.78,-.52],[.012,.78,-.52],yr);for(let[e,n,s]of[[.07,.2,1],[-.07,.2,-1],[.06,-.25,-1],[-.06,-.25,1]])i.lw=[s,.4],i.cyl(e,0,n,.022,.42,yr,5,"y",.042);return i.geo()}var Hm=new H(0,1,0),eh=new H,Mr=new H,Bs=new H,ua=new H,ks=new H,nh=(i,t,e,n,s)=>{let r=new re;return r.cyl(0,0,0,t,i,n,7,"y",e),r.ball(0,0,0,t,t,t,n,n,7,4),s&&s(r,i),r.geo()},$y=(i,t)=>i.ball(0,t+.02,0,.045,.055,.045,ms,ms,6,4),Zy=(i,t)=>i.box(0,t-.03,.05,.1,.08,.24,Hn),Af={bike:{hip:[0,.9,-.3],lean:.3,bar:[0,1.04,.46],grip:[.31,0,-.06],peg:[.17,.36,-.12],ground:1,helmet:1},cycle:{hip:[0,.98,-.34],lean:.34,bar:[0,1.02,.42],grip:[.24,0,-.1],crank:[.12,.32,.02,.16],ground:1},auto:{hip:[0,.78,.14],lean:.12,bar:[0,1,.66],grip:[.26,0,-.06],peg:[.16,.4,.52]},jeep:{hip:[-.36,.72,-.22],lean:-.06,wheel:[-.36,1.06,.32,.17],peg:[.12,.42,.52]}},Rf={m:"#d9482b",f:"#c21f7a"},ih=class{constructor(t,e,n,s="m"){let r=this.s=Af[t];this.g=new Ln,this.t=0,this.crank=0,this.stand=0,this.ax=0;let a=p=>{let m=new oe(p,e);return m.castShadow=n,m},o=s==="f",l=N(Rf[s]),c=N(o?"#f2c14e":"#29405e");{let p=new re;if(p.loft([[-.12,[[.1,0],[.14,.3],[.09,.5]]],[-.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.12,[[.1,0],[.14,.3],[.09,.5]]]],l),p.cyl(0,.5,0,.05,.1,ms,7),o){p.cyl(0,.16,-.17,.02,.46,wo,6,"y",.04),p.ball(0,.14,-.17,.032,.05,.032,c,c,6,4);for(let m of[-1,1])p.box(m*.1,.12,.15,.08,.4,.03,c)}this.torso=a(p.geo())}{let p=new re;p.ball(0,.14,.012,.098,.135,.11,ms,ms,9,7);let m=N("#e8b53a");r.helmet?(p.ball(0,.18,-.02,.135,.14,.15,m,m,10,7),p.box(0,.13,.1,.17,.07,.05,N("#1c2a33"))):p.ball(0,.19,-.022,.108,.115,.115,wo,wo,9,6),p.box(0,.11,.112,.024,.045,.026,ms),this.head=a(p.geo()),this.head.position.y=.57,this.torso.add(this.head)}this.torso.rotation.order=this.head.rotation.order="YXZ",this.g.add(this.torso);let h=nh(.29,.058,.046,l),u=nh(.27,.043,.034,ms,$y),d=nh(.42,.092,.068,c),f=nh(.42,.066,.05,c,Zy);this.limbs=[1,-1].flatMap(p=>[{s:p,arm:1,a:a(h),b:a(u),l:.29,k:.29},{s:p,arm:0,a:a(d),b:a(f),l:.42,k:.42}]);for(let p of this.limbs)this.g.add(p.a,p.b);if(r.bar){let p=new re,m=r.grip[0];p.cyl(-m-.06,0,r.grip[2],.02,m*2+.12,Hn,6,"x");for(let g of[-1,1])p.cyl(g*m-.06,0,r.grip[2],.03,.12,Hn,6,"x");if(t!=="auto"){if(p.box(0,-.72,.17,.07,.74,.07,Tf),t==="bike"){p.box(0,-.22,.25,.18,.2,.1,N("#fff6d8"));for(let g of[-1,1])p.cyl(g*.26,.02,-.02,.008,.16,Hn,4),p.ball(g*.27,.2,-.02,.06,.04,.015,Hn,Hn,6,4)}}else p.box(0,-.4,0,.07,.42,.07,Hn);this.bar=a(p.geo()),this.bar.position.set(...r.bar)}if(r.wheel){let p=new re,m=r.wheel[3];for(let g=0;g<14;g++){let x=g/14*6.283;p.ball(Math.sin(x)*m,Math.cos(x)*m,0,.038,.038,.02,Hn,Hn,5,3)}p.box(0,-.012,0,m*1.9,.03,.02,Hn),p.box(0,-m,0,.03,m,.02,Hn),this.bar=a(p.geo()),this.bar.position.set(...r.wheel.slice(0,3)),this.bar.rotation.order="ZYX"}if(this.g.add(this.bar),r.crank){let p=new re,m=r.crank[3];for(let g of[-1,1])p.box(g*.07,g>0?0:-m,0,.02,m,.025,Tf),p.box(g*.12,g*m-.012,0,.1,.025,.07,Hn);p.cyl(-.06,0,0,.09,.012,Tf,12,"x"),this.pedal=a(p.geo()),this.pedal.position.set(0,r.crank[1],r.crank[2]),this.g.add(this.pedal)}}reach(t,e,n,s){Bs.subVectors(n,e);let r=Bs.length()||.01,a=t.l+t.k-.004;r>a&&(n.copy(e).addScaledVector(Bs,a/r),Bs.subVectors(n,e),r=a),Bs.divideScalar(r);let o=(t.l*t.l-t.k*t.k+r*r)/(2*r),l=Math.sqrt(Math.max(0,t.l*t.l-o*o));if(ks.copy(s).addScaledVector(Bs,-s.dot(Bs)).normalize(),ua.copy(e).addScaledVector(Bs,o).addScaledVector(ks,l),t.a.position.copy(e),t.a.quaternion.setFromUnitVectors(Hm,ks.subVectors(ua,e).normalize()),t.b.position.copy(ua),ks.subVectors(n,ua).normalize(),t.arm)t.b.quaternion.setFromUnitVectors(Hm,ks);else{let c=ks.clone(),h=new H().crossVectors(c,new H(0,0,1)).normalize(),u=new H().crossVectors(h,c);t.b.quaternion.setFromRotationMatrix(new ye().makeBasis(h,c,u))}}update(t,e){let n=this.s,s=e.vf||0,r=Math.min(1,t*7),a=e.steer||0;this.t+=t,this.ax+=((e.ax||0)-this.ax)*r;let o=Math.abs(s)<1.3?1:0;this.stand+=(o*(n.ground||0)-this.stand)*Math.min(1,t*6),n.crank&&(this.crank+=s*t*1.25,this.pedal.rotation.x=this.crank);let l=e.lean||0,c=n.crank?Math.sin(this.crank)*.05*Math.min(1,Math.abs(s)/4):0,h=this.torso;h.position.set(...n.hip),h.position.y+=Math.sin(this.t*1.7)*.004+(e.hv||0)*.02,h.rotation.set(n.lean+Math.min(.28,Math.max(0,s)*.009)*(n.ground||.2)-this.ax*.011,-a*.12,-l*.35+c-(n.ground?0:(e.roll||0)*1.6)),this.head.rotation.set(-h.rotation.x*.85+Math.sin(this.t*.5)*.03,a*.9+(o?Math.sin(this.t*.7)*.35:Math.sin(this.t*.33)*.08),-l*.4-c),n.wheel?this.bar.rotation.set(-.45,0,-a*3.2):this.bar.rotation.y=a*(n.ground?.8:1.1),this.torso.updateMatrix(),this.bar.updateMatrix();for(let u of this.limbs){let d=u.s;if(u.arm)eh.set(d*.17,.47,0).applyMatrix4(h.matrix),n.wheel?Mr.set(d*n.wheel[3]*.96,.05,-.02).applyMatrix4(this.bar.matrix):Mr.set(d*n.grip[0],n.grip[1]+.03,n.grip[2]).applyMatrix4(this.bar.matrix),this.reach(u,eh,Mr,ks.set(d*.8,-.7,-.35).clone());else{if(eh.set(n.hip[0]+d*.1,n.hip[1],n.hip[2]+.04),n.crank){let f=this.crank+(d>0?0:Math.PI);Mr.set(d*n.crank[0],n.crank[1]+Math.cos(f)*n.crank[3]+.05,n.crank[2]+Math.sin(f)*n.crank[3])}else Mr.set((n.wheel?n.hip[0]:0)+d*n.peg[0],n.peg[1]+.04,n.peg[2]+(n.wheel&&d<0?Math.max(0,this.ax)*.004:0));d>0&&n.ground&&(ua.set(.36,.07/Math.max(.2,1),n.hip[2]+.12),Mr.lerp(ua,this.stand)),this.reach(u,eh,Mr,ks.set(d*.25,.5,1).clone())}}}};function Wm(){let i=new re,t=N("#c04a8a");i.box(.26,.98,-.7,.36,.55,.24,t,0,.9,.8),i.ball(.26,1.68,-.68,.1,.135,.11,ms,ms,8,6),i.ball(.26,1.73,-.71,.112,.12,.12,wo,wo,8,5),i.box(.26,.92,-.46,.34,.16,.5,t),i.box(.26,.5,-.24,.3,.44,.14,t);for(let e of[-1,1])i.box(.26+e*.21,1.16,-.54,.08,.1,.36,t);return i.geo()}var Hs=N("#efe6d2"),Gs=N("#f4f1ea"),gs=N("#22262a"),Fn=N("#b9b2a4"),br=N("#1c2f3b"),un=N("#c9cdd0"),fa=N("#fff6d8"),Eo=N("#d9a62e"),To=N("#b3201c"),rh=N("#1f7a46"),Jy=N("#e3a08a"),Rn=N("#fbf7ee"),Cf=N("#b5563a"),Ti=N("#a5793a"),ts=N("#6b4a20"),ah=336,oi=76,Ky=[["\u0938\u0947\u0932","50% \u0924\u0915 \u091B\u0942\u091F","#e4572e","#fff3d0"],["\u0928\u0935\u093E \u0938\u093F\u0928\u0947\u092E\u093E","\u0930\u094B\u091C 4 \u0936\u094B","#2b2350","#ffd27a"],["\u092B\u0942\u0921 \u0915\u094B\u0930\u094D\u091F","\u092B\u0930\u093E, \u091A\u0940\u0932\u093E, \u0921\u094B\u0938\u093E","#1f7a46","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"]],oh=class{constructor(t,e){this.W=t,this.m=new re,this.g=new re,this.q={p:[],uv:[],ix:[]},this.folk=[],this.signs=[],this.faces=[];let n=(r,a,o,l)=>this.sign(r,a,o,l);if(t.reg.id==="raipur"){let r="#7a1420",a="#ffffff";for(let[o,l,c,h,u,d,f,p,m]of[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","CITY CENTER MALL",r,"#ffe7b0",58,17,24,"#a3323a"],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","LALGANGA SHOPPING MALL","#17365c",a,36,14.5,14,"#2f5f8e"],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","MAGNETO THE MALL","#2a2140","#ffd27a",64,19,28,"#6a4a9a"],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","CITY MALL 36","#0f4f6a",a,46,16,20,"#2f8fae"],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","AMBUJA CITY CENTRE","#7a3a12","#fff0d0",60,18,26,"#c9803a"],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","ZORA THE MALL","#1b1c22","#ffe08a",60,19,26,"#c9a03a"],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","COLORS MALL","#a3195b",a,44,15,18,"#e4572e"]])this.mall(e[o],n(l,c,h,u),{w:d,h:f,bay:p,trim:m});this.dmart(e.dmart),this.vishal(e.vishal1),this.vishal(e.vishal2),this.jai(e.jai),this.clock(e.ghadi),this.statue(e.statue),this.temple(e.ram),this.portal(e.radiant,n("\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","THE RADIANT WAY SCHOOL","#14407a","#ffe08a"),"#e9e2d0","#14407a"),this.block(e.radiant,{sign:[0,ah+12*oi,1024,oi]}),this.portal(e.samta,n("\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","SAMTA COLONY","#8a1c2c",a),"#efe6d2","#8a1c2c"),this.portal(e.shankar,n("\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","SHANKAR NAGAR","#1f6a4a",a),"#efe6d2","#1f6a4a"),this.portal(e.brahman,n("\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","BRAHMANPARA","#c9681c","#fff6dc"),"#f3ead8","#c9681c"),this.portal(e.aiims,n("\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS RAIPUR","#1b4f8a",a),"#f4f1ea","#1b4f8a"),this.portal(e.energy,n("\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","ENERGY PARK","#2f7a2f","#fff6b0"),"#e8e2d2","#2f7a2f"),this.mall(e.airport,n("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","SWAMI VIVEKANANDA AIRPORT","#1c3f6a",a),{w:70,h:15,bay:44,trim:"#8fa3b0",plain:1})}else{this.mall(e.surya,n("\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","SURYA TREASURE ISLAND","#8a3a12","#ffe9a8"),{w:60,h:18,bay:26,trim:"#d98a2e"}),this.portal(e.bsp,n("\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","BHILAI STEEL PLANT","#1c3f6a","#ffffff"),"#d9d2c4","#1c3f6a",1.5,[.77,.63]),this.works(e.bsp);{let r=n("\u0906\u0908\u0906\u0908\u091F\u0940 \u092D\u093F\u0932\u093E\u0908","IIT BHILAI","#5a1f2a","#ffffff");this.portal(e.iit,r,"#c9805a","#5a1f2a",1.5),this.block(e.iit,{w:56,d:15,floors:4,wall:"#d9a27c",trim:"#5a1f2a",sign:r,far:110})}{let r=n("\u0938\u0940\u090F\u0938\u0935\u0940\u091F\u0940\u092F\u0942 \u092D\u093F\u0932\u093E\u0908","CSVTU BHILAI","#7a1420","#ffe7b0");this.portal(e.csvtu,r,"#efe6d2","#7a1420",1.3),this.block(e.csvtu,{w:54,d:15,floors:3,wall:"#ead9b8",trim:"#7a1420",sign:r,far:110})}this.portal(e.maitri,n("\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","MAITRI BAGH ZOO","#2f6a2f","#fff6b0"),"#e8d9b0","#2f6a2f"),this.portal(e.bit,n("BIT \u0926\u0941\u0930\u094D\u0917","BIT DURG","#14407a","#ffffff"),"#efe6d2","#14407a"),this.portal(e.rungta,n("\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","RUNGTA UNIVERSITY","#7a1420","#ffffff"),"#efe6d2","#7a1420");{let r=n("\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","SECTOR 9 HOSPITAL","#b3201c","#ffffff");this.portal(e.sector9,r,"#f4f1ea","#b3201c"),this.block(e.sector9,{w:52,floors:4,wall:"#f4f1ea",trim:"#b3201c",sign:r})}this.portal(e.jayanti,n("\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","JAYANTI STADIUM","#1f5a7a","#ffffff"),"#efe6d2","#1f5a7a")}this.gate(e.gate),t.homes=t.reg.id==="raipur"?[this.home("m",81.5985,21.2212),this.home("f",81.6632,21.2398)]:[];let s=We.v?.5:1;this.tex=jn(Un(1024*s,2048*s,r=>{r.scale(s,s),this.paint(r)})),this.tex.anisotropy=8,t.addPlain(this.m,!0),this.pane=new we({vertexColors:!0}),We.v||(this.pane.onBeforeCompile=r=>{Object.assign(r.uniforms,{uh:Yt.hor,ut:Yt.top,un:Yt.night}),r.fragmentShader=`uniform vec3 uh, ut; uniform float un;
`+r.fragmentShader.replace("#include <opaque_fragment>",`vec3 rv = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float fr = .16 + .5 * pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.); outgoingLight += mix(uh, ut, smoothstep(.02, .55, rv.y)) * (rv.y < 0. ? .45 : 1.) * fr * (1. - un * .85);
#include <opaque_fragment>`)}),this.pane.emissive=new Ut("#ffd890"),t.split(this.g.geo(),this.pane),this.ink=new we({map:this.tex,emissive:16777215,emissiveMap:this.tex,emissiveIntensity:.3}),t.split(t.flatGeo(this.q),this.ink)}sign(t,e,n,s){this.signs.push([t,e,n,s]);let r=ah+(this.signs.length-1)*oi;if(r>2048-oi)throw new Error("sign picture is full");return[0,r,1024,oi]}paint(t){t.textAlign="center",t.textBaseline="middle";let e=(n,s,r,a=700)=>{do t.font=`${a} ${n--}px ${Qe}`;while(t.measureText(s).width>r)};this.signs.forEach(([n,s,r,a],o)=>{let l=ah+o*oi;t.save(),t.beginPath(),t.rect(0,l,1024,oi),t.clip(),t.fillStyle=r,t.fillRect(0,l,1024,oi),t.fillStyle=a,e(54,n,480),t.fillText(n,262,l+oi*.55),e(47,s,460),t.fillText(s,772,l+oi*.54),t.restore()}),t.translate(0,-696),Ky.forEach(([n,s,r,a],o)=>{let l=o*256;if(t.fillStyle=r,t.fillRect(l,704,256,320),t.strokeStyle=a,t.lineWidth=5,t.strokeRect(l+12,716,232,296),t.fillStyle=a,o<3){if(t.beginPath(),o===0)for(let c=0;c<16;c++){let h=c%2?44:62,u=c/16*6.283;t.lineTo(l+128+Math.sin(u)*h,800+Math.cos(u)*h)}else o===1?t.arc(l+128,800,52,0,7):t.ellipse(l+128,812,66,34,0,0,7);t.fill(),t.fillStyle=r,o===1&&(t.beginPath(),t.moveTo(l+112,772),t.lineTo(l+156,800),t.lineTo(l+112,828),t.fill()),o===0&&(t.font=`700 58px ${Qe}`,t.fillText("%",l+128,806)),t.fillStyle=a}e(58,n,214),t.fillText(n,l+128,o<3?910:830),e(34,s,214,600),t.fillText(s,l+128,o<3?966:890)})}pic(t,e,n,s,r,a,o){let l=Math.cos(a),c=Math.sin(a),h=this.q,u=h.p.length/3;for(let[d,f]of[[-1,0],[1,0],[1,1],[-1,1]])h.p.push(t+l*d*s/2,e+f*r,n-c*d*s/2),h.uv.push((o[0]+(d+1)/2*o[2])/1024,1-(o[1]+(1-f)*o[3])/2048);h.ix.push(u,u+1,u+2,u,u+2,u+3)}wall(t,e,n=4){let s=this.W,r=s.dry(t.x,t.z,150,n)||s.nearest(t.x,t.z,200),a=t.x-r.x,o=t.z-r.z,l=Math.hypot(a,o)||1;if(l<14){let R=t.side||1;a=r.dz*R,o=-r.dx*R}else a/=l,o/=l;let c=r.e.w/2+1,h=null,u=r.x+r.dx*(t.along||0),d=r.z+r.dz*(t.along||0);for(;c<l+60&&(h=s.hit(u+a*c,d+o*c,.1),!(h&&!h[3]));c+=.25);if(!h)return null;let f=h[0],p=h[1],m=Math.atan2(f,p),g=Math.cos(m),x=-Math.sin(m),v=u+a*c+f*h[2],S=d+o*c+p*h[2],y=R=>s.hit(v+g*R-f*.7,S+x*R-p*.7,.05)&&!s.hit(v+g*R+f*1.6,S+x*R+p*1.6,.05),w=0,M=0;for(;w>-70&&y(w-1);)w--;for(;M<70&&y(M+1);)M++;let _=Math.min(e,M-w-.4),b=Math.max(w+_/2+.2,Math.min(M-_/2-.2,0));return v+=g*b,S+=x*b,this.frame(t,v,S,m,_,r)}frame(t,e,n,s,r,a){let o=Math.sin(s),l=Math.cos(s),c=Math.cos(s),h=-Math.sin(s),u=(f,p)=>[e+c*f+o*p,n+h*f+l*p],d={at:u,a:s,w:r,nx:o,nz:l,box:(f,p,m,g,x,v,S,y,...w)=>{let[M,_]=u(f,m);(y?this.g:this.m).box(M,p,_,g,x,v,S,s,...w)},pic:(f,p,m,g,x,v)=>{let[S,y]=u(f,m);this.pic(S,p,y,g,x,s,v)},man:(f,p,m,g,x=0)=>{let[v,S]=u(f,p);this.W.hit(v,S,.3)||this.folk.push({x:v,z:S,k:m,c:g,h:s+x,ph:f*3,sv:0,talk:1,jump:0})},car:(f,p,m,g=0)=>{let[x,v]=u(p,m);if(!this.W.free(x,v,1.2,.4))return;let S=Ce[f].cols;this.W.place({items:this.W.parked},f,x,v,s+g,1,0,S[Math.abs(Math.round(p*7))%S.length]),this.W.solid(x,v,1)}};t.x=e+o*4,t.z=n+l*4,t.rx=a.x,t.rz=a.z,t.dx=a.dx,t.dz=a.dz,t.e=a.e,t.w=a.e.w;for(let f=-r/2;f<=r/2;f+=1.6){let[p,m]=u(f,.5);this.W.solid(p,m,.9)}return d}glass(t,e,n,s,r,a,o,l){t.box(e,n,s,r,a,.16,br,1);for(let c=0;c<=o;c++)t.box(e-r/2+r*c/o,n,s+.08,.1,a,.12,un);for(let c=0;c<=l;c++)t.box(e,n+(a-.1)*c/l,s+.08,r,.1,.12,un)}mall(t,e,n){let s=t.x,r=t.z,a=Math.min(30,n.w*.6),o=this.wall(t,n.w);(!o||o.w<a)&&(t.x=s,t.z=r,o=this.wall(t,n.w,9)),(!o||o.w<a)&&(t.x=s,t.z=r,o=this.stand(t,n.w,24));let l=o.w,c=n.h,h=this.W;{let p=1;for(;p<26&&[-.3,0,.3].every(m=>{let[g,x]=o.at(l*m,-p-1);return h.hit(g,x,.05)});)p++;o.box(0,0,-p/2-.4,l-.1,c-2.3,p+.8,Hs),o.box(0,c-2.3,-p/2-.4,l+.1,.5,p+1,Gs);for(let m of[-1,1])o.box(m*l*.3,c-1.8,-p*.5,3,1.4,2.4,Fn)}let u=Math.min(n.bay,l*.5),d=N(n.trim),f=(l-u)/2;o.box(0,0,.55,l,c-2,1.1,Hs),o.box(0,c-2,.65,l+.4,.5,1.5,d),o.box(0,0,1,u+2.4,c+1.2,1.4,d),this.glass(o,0,4.9,1.75,u,c-8.4,Math.round(u/2),4),o.box(0,c-3.1,1.9,u+.6,3.2,.3,N(this.signs[(e[1]-ah)/oi][2]));{let p=Math.min(u,34);o.pic(0,c-1.5-p*.04,2.07,p,p*.08,e)}this.glass(o,0,.2,1.75,u*.62,3.5,6,1),o.box(0,3.9,3.4,u*.8,.45,4.6,Gs),o.box(0,3.84,3.4,u*.7,.06,3.6,fa,1,1,1,!0);for(let p of[-1,1]){o.box(p*u*.36,0,5.2,.5,3.9,.5,un);let[m,g]=o.at(p*u*.36,5.2);this.W.solid(m,g,.4)}o.box(0,0,3.6,u*.86,.12,5,Fn);for(let p of[-1,1]){let m=Math.max(1,Math.floor(f/7.5));for(let g=0;g<m;g++){let x=p*(u/2+1.4+(f-1.4)*(g+.5)/m),v=Math.min(5.6,(f-1.4)/m-1);this.glass(o,x,.3,1.2,v,3.2,3,1),o.box(x,3.7,1.7,v+.5,.16,1.3,d),n.plain||o.box(x,5.2,1.18,v*.74+.3,v*.92+.3,.14,gs),n.plain||o.pic(x,5.35,1.27,v*.74,v*.92,[(g+(p>0?2:0))%4*256,8,256,320]),o.box(x,c-4.2,1.18,v,.3,.2,d),o.box(x-p*v*.62,0,1.35,.45,c-2,.7,Gs)}}for(let p=-2;p<=2;p++)if(p){let[m,g]=o.at(p*u*.22,7);this.m.cyl(m,0,g,.55,.6,N("#b5654a"),10,"y",.7),this.m.ball(m,1,g,.75,.6,.75,N("#6f9a3a"),N("#3f5e25"),7,5),this.W.solid(m,g,.7)}[["shirt","#2f6fae"],["sari","#c04a8a"],["kurta","#e8b53a"],["shirt","#3f8f5f"],["sari","#d9482b"],["shirt","#f0ece0"]].forEach(([,p],m)=>o.man((m-2.5)*2.1,5.8+m%3*.9,[0,2,1,0,2,0][m],p,m%2?1.3:-1.6));for(let p=0;p<8;p++)o.car(p%3?"bike":p%2?"car":"suv",(p<4?-1:1)*(u*.55+3+p%4*3),8.5,p%2?.1:Math.PI)}stand(t,e,n){let s=this.W,r=s.dry(t.x,t.z,150,5)||s.nearest(t.x,t.z,200),a=Math.atan2(r.x-t.x,r.z-t.z),o=Math.sin(a),l=Math.cos(a),c=t.x,h=t.z,u=(f,p)=>{for(let m=-e/2;m<=e/2;m+=4)for(let g=-n;g<=12;g+=4)if(s.hit(f+Math.cos(a)*m+o*g,p-Math.sin(a)*m+l*g,1.5)||(s.nearest(f+Math.cos(a)*m+o*g,p-Math.sin(a)*m+l*g,20)?.d??99)<7)return!1;return!0};t:for(let f=0;f<70;f+=4)for(let p=0;p<16;p++){let m=p/16*6.283,g=t.x+Math.sin(m)*f,x=t.z+Math.cos(m)*f;if(u(g,x)){c=g,h=x;break t}}let d=this.frame(t,c,h,a,e,r);for(let f=-e/2+2;f<e/2;f+=3.4)for(let p=-n+2;p<0;p+=3.4){let[m,g]=d.at(f,p);s.solid(m,g,2.5)}return d}dmart(t){let r=this.W,a=this.stand(t,38,24),o=a.a;a.box(0,0,-24/2,38,10.5,24,Gs),a.box(0,10.5,-24/2,38+.5,.5,24+.5,rh),a.box(0,10.5-2.9,.15,38,.5,.4,N("#e98a1f")),a.box(0,10.5-2.2,.2,19,2.3,.5,N("#f4f1ea")),a.pic(0,10.5-2,.47,18,1.8,this.sign("\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D MART","#f4f1ea","#1d6b3c")),this.glass(a,0,.2,.2,13,3.6,7,1),a.box(0,4,2.2,16,.4,4.4,rh),a.box(0,3.95,2.2,14,.05,3.6,fa,1,1,1,!0);for(let h of[-1,1])a.box(h*7.6,0,4,.4,4,.4,un),this.glass(a,h*13,1,.15,8,2.6,4,1),a.box(h*13,4.3,.15,2.6,3,.1,gs),a.pic(h*13,4.4,.23,2.24,2.8,[h>0?512:0,8,256,320]),a.box(h*38*.47,0,.1,1.2,10.5,.5,rh);let l=this.m,c=N("#aeb4b8");for(let h=0;h<7;h++){let[u,d]=a.at(9.4+h*.42,2.2);l.box(u,.45,d,.3,.5,.95,h%2?c:un,o,1.25,1.1),l.box(u,.98,d,.34,.05,.1,To,o);for(let f of[-.35,.35]){let[p,m]=a.at(9.4+h*.42,2.2+f);l.box(p,.05,m,.2,.4,.06,c,o)}}a.box(0,0,9,38,.05,14,N("#8f8b84"));for(let h=-38/2+1;h<38/2;h+=3)a.box(h,.05,12,.1,.02,5,Gs);for(let h=0;h<9;h++)a.car(["car","suv","car","auto","car"][h%5],-38/2+2.5+h*3+(h>4?6:0),12,h%3?0:Math.PI);for(let h=0;h<6;h++)a.car("bike",-16+h*1.3,4,.2);[[-3,5,0,"#2f6fae",1.2],[-1.9,5.4,2,"#c04a8a",-1.5],[2.4,6,1,"#e8b53a",.4],[5,5,0,"#d9482b",2],[8.4,4.2,2,"#1f8a8a",-.6]].forEach(h=>a.man(...h))}vishal(t){let e=this.wall(t,26);if(!e)return;let n=e.w,s=9.6,r=N("#f3c62c");e.box(0,0,.5,n,s,1,N("#a3141c")),e.box(0,s-3.1,.8,n-.6,2.5,.8,r);let a=Math.min(n-1.4,21);e.pic(0,s-3,1.22,a,a*.11,this.vs||=this.sign("\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","VISHAL MEGA MART","#f3c62c","#a3141c"));let o=Math.max(2,Math.round((n-6)/6)),l=(n-6)/o;this.glass(e,0,.15,1.05,4.6,3.3,4,1),e.box(0,3.6,2,6,.3,2.4,r),e.box(0,3.55,2,5,.05,1.8,fa,1,1,1,!0);for(let c=0;c<o;c++){let h=(c<o/2?-1:1)*(3+l*((c<o/2?c:c-Math.ceil(o/2))+.5));this.glass(e,h,.5,1.05,l-.8,2.9,3,1),e.box(h,3.9,1.03,2.1,2.4,.1,gs),e.pic(h,3.98,1.1,1.8,2.25,[c%3*256,8,256,320]);for(let u of[-.8,.8]){let[d,f]=e.at(h+u,1.2);this.m.cyl(d,.7,f,.16,.95,N(["#e4572e","#2f6fae","#3f8f5f","#c04a8a"][(c+(u>0?1:0))%4]),7,"y",.13),this.m.ball(d,1.82,f,.1,.13,.1,Fn,Fn,7,5)}}e.man(-1.6,3.6,0,"#e8b53a",1.4),e.man(-.5,3.8,2,"#1f8a8a",-1.6),e.man(4,3.2,1,"#f0ece0",.3);for(let c=0;c<5;c++)e.car("bike",-n/2+1.5+c*1.3,3.6,.15)}jai(t){let e=this.m,n=this.W,s=t.x,r=t.z,a=N("#f0b51f"),o=N("#17181a"),l=N("#c98f74"),c=N("#f3efe8");e.cyl(s,0,r,5.9,.09,N("#b9a99c"),40),e.cyl(s,.09,r,5,.5,N("#b8876c"),32),e.cyl(s,.59,r,4.1,.06,N("#b79a55"),28),e.cyl(s,.65,r,2.3,.22,l,8),e.cyl(s,.87,r,1.75,.22,N("#9c5f49"),8);for(let f=0;f<44;f++){let p=f/44*6.283,m=f%2?a:o;e.box(s+Math.sin(p)*5.02,.06,r+Math.cos(p)*5.02,.72,.42,.3,m,p,1,.7)}for(let f=0;f<14;f++){let p=(f+.5)/14*6.283,m=4.5,g=Math.sin(p),x=Math.cos(p),v=s+g*m,S=r+x*m,y=Math.PI/14,w=s+Math.sin(p+y)*4.6,M=r+Math.cos(p+y)*4.6;e.box(v,.66,S,1.5,.82,.09,c,p),e.box(v+g*.06,.78,S+x*.06,1.15,.56,.03,N("#d9b8a6"),p),e.box(w,.55,M,.16,1.5,.16,o,p+y);for(let _ of[1.62,1.86])e.box(v,_,S,2,.05,.05,o,p)}e.box(s,1.09,r,2,5.4,2,c,0,.66,.66),e.box(s,6.49,r,1.32,.5,1.32,c,0,.45,.45),e.cyl(s,6.99,r,.2,.16,c,8),e.ball(s,7.24,r,.17,.2,.17,c,c,8,6);for(let f=0;f<4;f++){let p=f*Math.PI/2,m=Math.sin(p),g=Math.cos(p);e.box(s+m*.985,1.35,r+g*.985,.92,.62,.06,N("#3a3230"),p);for(let x=0;x<4;x++)e.box(s+m*1.02,1.46+x*.11,r+g*1.02,.7-x%2*.16,.035,.04,N("#c9b27a"),p);e.cyl(s+m*.79,4.9,r+g*.79,.2,.07,N("#d8d0c2"),12,f%2?"x":"z")}let h=this.sign("\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","JAISTAMBH CHOWK","#0f8a63","#ffffff"),u=[];for(let f of new Set([...n.near(s,r,40)].map(p=>p[0])))if(f.o&&f.k<=2)for(let p=0;p<f.N-1;p++){let m=Math.hypot(f.x[p]-s,f.z[p]-r),g=Math.hypot(f.x[p+1]-s,f.z[p+1]-r);if((m-24)*(g-24)>=0)continue;let x=(24-m)/(g-m),v=Math.hypot(f.x[p+1]-f.x[p],f.z[p+1]-f.z[p]);u.push([f.x[p]+(f.x[p+1]-f.x[p])*x,f.z[p]+(f.z[p+1]-f.z[p])*x,(f.x[p+1]-f.x[p])/v,(f.z[p+1]-f.z[p])/v])}this.frames=0;let d=new Set;u.forEach((f,p)=>{if(d.has(p))return;let m=u.findIndex((w,M)=>M>p&&!d.has(M)&&f[2]*w[2]+f[3]*w[3]<-.7&&Math.hypot(f[0]-w[0],f[1]-w[1])<18);if(m<0)return;d.add(m),this.frames++;let g=(f[0]+u[m][0])/2,x=(f[1]+u[m][1])/2,v=Math.atan2(g-s,x-r),S=Math.cos(v),y=Math.sin(v);e.box(g,0,x,.5,5.6,.5,a,v),e.box(g,5.2,x,8.4,.16,.16,a,v),e.box(g,5.7,x,8.4,.16,.16,a,v),e.box(g,0,x,.9,.7,.9,o,v),n.solid(g,x,.45);for(let w of[-2.6,2.6]){let M=g+S*w,_=x-y*w;e.box(M,5.05,_,2.9,.95,.1,a,v);for(let b of[1,-1])this.pic(M+y*.07*b,5.12,_+S*.07*b,2.75,.8,b>0?v:v+Math.PI,[w>0==b>0?512:0,h[1],512,oi])}})}clock(t){let e=this.m,[n,s]=t.tower,r=N("#a4452c"),a=this.faces;for(let[l,c,h,u]of[[0,5.2,.35,Fn],[.35,4.3,.35,Fn],[.7,3.4,1.2,r],[1.9,2.5,7.4,Hs],[9.3,3,.3,r],[9.6,2.7,2.7,Gs],[12.3,3.1,.3,r],[14.2,2.5,.22,r],[14.42,2.1,.9,Hs]])e.box(n,l,s,c,h,c,u,0,l>14.3?.15:1,l>14.3?.15:1);for(let l of[-1,1])for(let c of[-1,1])e.box(n+l*.95,12.6,s+c*.95,.3,1.6,.3,Hs),e.box(n+l*1.2,1.9,s+c*1.2,.28,7.4,.28,r);e.cyl(n,13,s,.55,.75,Eo,12,"y",.28),e.ball(n,12.95,s,.13,.13,.13,gs,gs,6,4),e.cyl(n,15.3,s,.05,.7,Eo,5);for(let l=0;l<4;l++){let c=l*Math.PI/2,h=Math.sin(c),u=Math.cos(c),d=(m,g,x)=>[n+h*x+u*m,10.95+g,s+u*x-h*m],f=[h,0,u],p=(m,g,x)=>{for(let v=0;v<24;v+=2){let S=w=>(v+w)/24*6.283,y=w=>d(Math.sin(S(w))*m,Math.cos(S(w))*m,g);e.quad(d(0,0,g),y(2),y(1),y(0),x,f)}};p(1.06,1.37,r),p(.93,1.39,N("#fffdf4"));for(let m=0;m<12;m++){let g=m/12*6.283,x=m%3?.78:.7,v=m%3?.02:.04,S=Math.sin(g),y=Math.cos(g);e.quad(d(S*x+y*-v,y*x+S*v,1.4),d(S*x+y*v,y*x-S*v,1.4),d(S*.88+y*v,y*.88-S*v,1.4),d(S*.88-y*v,y*.88+S*v,1.4),gs,f)}a.push([n+h*1.42,10.95,s+u*1.42,c])}let o=new pn(1,1).translate(0,.42,0);this.hands=new rn(o,new xn({color:1380365,side:je}),8),this.hands.frustumCulled=!1,this.W.scene.add(this.hands),this.o=new Fe,this.o.rotation.order="YXZ",this.min=-1}gate(t){let e=this.W,n=Math.sign(t.x),s=e.nearest(t.x,t.z,200,1),r=[...e.near(s.x,s.z,40)].map(([m,g])=>m!==s.e&&m.k<=1&&!m.br?e.proj(m,g,s.x,s.z):null).filter(Boolean).sort((m,g)=>m.d-g.d)[0]||s,a=(s.x+r.x)/2,o=(s.z+r.z)/2,l=s.dx,c=s.dz;l*n<0&&(l=-l,c=-c);let h=Math.atan2(-l,-c),u=Math.hypot(s.x-r.x,s.z-r.z)/2+5.4,d=(m,g)=>[a+Math.cos(h)*m-l*g,o-Math.sin(h)*m-c*g],f=this.m,p=(m,g,x,v,S,y,w,M=0)=>{let[_,b]=d(m,x);f.box(_,g,b,v,S,y,w,h+M)};t.x=a-l*6,t.z=o-c*6;{let[m,g]=d(5,36),x=e.nearest(m,g,40,1)||s;Object.assign(t,{rx:x.x,rz:x.z,dx:x.dx,dz:x.dz,e:x.e,w:x.e.w})}this.gateAt={x:a,z:o,dx:l,dz:c,half:u};for(let m of[-1,1]){p(m*u,0,0,1.6,9.2,1.6,Hs),p(m*u,0,0,2,.9,2,To),p(m*u,9.2,0,2,.4,2,To);for(let g=1.6;g<26;g+=2.4){p(m*(u+g),0,0,.12,2.6,.12,un),p(m*(u+g+1.2),2.4,0,2.4,.08,.06,un),p(m*(u+g+1.2),.5,0,2.4,.08,.06,un);for(let x=.3;x<2.4;x+=.4)p(m*(u+g+x),.5,0,.03,1.9,.03,un)}}p(0,7.4,0,u*2,1.8,1.1,Hs),p(0,9.2,0,u*2+1.4,.3,1.5,To);{let[m,g]=d(0,.58),x=Math.min(17,u*2-3);this.pic(m,7.5,g,x,1.6,h,this.sign(...e.reg.gate,"#0b5a3c","#ffffff"));let[v,S]=d(0,.2);f.box(v,5.9,S,7,1.1,.16,rh,h);let[y,w]=d(0,.3);this.pic(y,5.98,w,6.8,.92,h,this.sign("\u091A\u0932\u0935, \u0930\u0926\u094D\u0926\u093E \u0916\u0941\u0932 \u0917\u0947 \u0939\u0947","DRIVE THROUGH","#1f7a46","#ffffff"));for(let M of[-3,3])p(M,6.9,.2,.08,.6,.08,gs)}for(let m of[-1,1]){let g=u-.9;p(m*(u-1),0,1.4,.5,1.25,.5,gs);for(let x=0;x<10;x++)p(m*(u-1-x*.1),1.1+x*g/11,1.4,.16,g/11,.1,x%2?To:Gs)}{let m=u+5,[g,x]=d(m,4);f.box(g,0,x,2.6,2.6,2.4,N("#3f6f9a"),h),f.box(g,2.6,x,3.2,.16,3,Gs,h);let[v,S]=d(m,5.23);f.box(v,1.1,S,1.7,1.1,.06,br,h),e.solid(g,x,1.7),this.folk.push({x:d(u+2.6,4)[0],z:d(u+2.6,4)[1],k:0,c:"#b59a62",h,ph:1,sv:0,talk:1,jump:0},{x:d(-u-1.8,3)[0],z:d(-u-1.8,3)[1],k:0,c:"#b59a62",h:h-.5,ph:3,sv:0,talk:1,jump:0})}for(let m=-u-26;m<=u+26;m+=.9)if(Math.abs(m)>u-.5){let[g,x]=d(m,0);e.solid(g,x,.6,"gate")}}lot(t,e,n){let s=this.W,r=t.x,a=t.z;for(let o=0;o<600;o+=9)for(let l=0;l<Math.max(1,o/6);l++){let c=l/Math.max(1,o/6)*6.283,h=r+Math.sin(c)*o,u=a+Math.cos(c)*o,d=s.dry(h,u,34,5);if(!d||d.e.k<3||d.d<14)continue;let f=Math.atan2(d.x-h,d.z-u),p=Math.cos(f),m=Math.sin(f),g=!0;for(let x=-e/2-2;x<=e/2+2&&g;x+=3)for(let v=-n-2;v<=9;v+=3){let S=h+p*x+m*v,y=u-m*x+p*v,w=s.nearest(S,y,16);if(s.hit(S,y,1.6)||w&&w.d<w.e.w/2+1||s.inWater(S,y)){g=!1;break}}if(g)return t.x=h,t.z=u,t}return t}home(t,e,n){let s=this.W,[r,a]=s.at(e,n),o=this.lot({id:"home_"+t,k:t,x:r,z:a},15,13),l=s.dry(o.x,o.z,60,5)||s.nearest(o.x,o.z,200),c=this.frame(o,o.x,o.z,Math.atan2(l.x-o.x,l.z-o.z),12,l),h=(...y)=>c.box(...y),u=this.m,d=(y,w,M)=>{let[_,b]=c.at(y,w);u.cyl(_,0,b,.2,.34,Cf,8,"y",.27),u.ball(_,.55,b,.34,.32,.34,N(M),N("#4f7a2c"),7,5)};for(let y=-4.5;y<6;y+=3)for(let w=-9;w<0;w+=3){let[M,_]=c.at(y,w);s.solid(M,_,2.2)}if(t==="m"){let y=N("#7fb7dc"),w=N("#3f6f9a"),M=N("#a8512f");h(0,0,-5.6,13.6,.5,11.6,Fn),h(0,.5,-6.6,12,3.1,8.8,y),h(0,.5,-6.6,12.1,.7,8.9,w),h(0,3.5,-5.7,14,2.5,12,M,0,.96,.05),h(0,5.9,-5.7,13.5,.18,.5,N("#8a3f24"));for(let _=-6.5;_<6.6;_+=.65)h(_,3.44,.28,.5,.14,.3,N("#c0633c"));for(let _ of[-6,-2,2,6])h(_,.5,-.5,.28,3,.28,un);h(0,.5,-2.16,1.3,2.3,.1,N("#5a3c26"));for(let _ of[-3.9,3.9])h(_,1.4,-2.16,1.7,1.3,.1,un),h(_,1.5,-2.12,1.4,1.1,.1,br,!0);h(0,0,.6,2.4,.25,1,Fn);{let[_,b]=c.at(4.6,3.6);u.box(_,0,b,1,.3,1,w,c.a),u.box(_,.3,b,.62,.8,.62,Rn,c.a,.85,.85),u.ball(_,1.4,b,.34,.42,.34,N("#6f9a3a"),N("#3f5e25"),7,5),s.solid(_,b,.6)}{let _=N("#7a5232");for(let[b,R]of[[-5.6,2.4],[-3.7,2.4],[-5.6,3.4],[-3.7,3.4]])h(b,0,R,.09,.5,.09,_);h(-4.65,.42,2.9,2,.08,1.1,N("#d9c9a0"))}c.car("bike",2.4,2.6,1.3),d(-1.7,1,"#d9482b"),d(1.7,1,"#f0b51f")}else{let y=N("#f0b7c4"),w=N("#b3476a");h(0,0,-5,11.4,.4,9.6,Fn),h(0,.4,-5.2,10.4,6.6,8.6,y),h(0,3.6,-5,10.8,.25,9.2,Rn),h(0,7,-5.2,10.9,.25,9.1,w);for(let M of[-1,1])h(M*5.3,7.25,-5.2,.2,.7,8.9,Rn);h(0,7.25,-.8,10.6,.7,.2,Rn),h(3,7.25,-7,3,2.2,3,y),h(3,9.45,-7,3.4,.2,3.4,w),h(-3,7.6,-7,1.3,1.1,1.3,N("#1d1f22")),h(-2.6,3.7,0,4.6,.18,1.9,Rn),h(-2.6,4.6,.9,4.6,.08,.08,un);for(let M=-4.8;M<-.3;M+=.3)h(M,3.85,.9,.04,.8,.04,un);for(let M of[-4.7,-.5])h(M,.4,.75,.24,3.3,.24,Rn);h(-2.6,.4,-.86,1.3,2.3,.1,N("#6b3a22")),h(-2.6,3.85,-.86,1.6,2.2,.1,br,!0);for(let M of[1.3,4.6])h(2.7,M-.1,-.88,2.3,1.6,.1,Rn),h(2.7,M,-.84,2,1.4,.1,br,!0),h(2.7,M+1.55,-.5,2.7,.12,.9,w);{let M=N("#c9302c");for(let R of[-1,1])h(4.3+R*1.1,0,3,.1,2.2,.1,M);h(4.3,2.2,3,2.4,.1,.1,M);for(let R of[-1,1])h(4.3+R*.6,.6,3,.03,1.6,.03,un);h(4.3,.55,3,1.4,.08,.5,N("#8a5a34"));let[_,b]=c.at(4.3,3);s.solid(_,b,1)}{let[M,_]=c.at(-2.6,3.4);["#ffffff","#e23d6d","#f2c14e","#2f9e6a","#ffffff"].forEach((b,R)=>u.cyl(M,.02+R*.012,_,1.25-R*.25,.012,N(b),14))}d(-4.9,1.8,"#e23d6d"),d(-.4,1.8,"#f2c14e"),d(1.4,.9,"#e23d6d"),c.car("bike",1.6,3.2,1.2)}for(let y of[-1,1]){h(y*4.7,0,6.2,5.6,1,.22,t==="m"?Hs:Rn),h(y*1.8,0,6.2,.5,1.7,.5,t==="m"?N("#3f6f9a"):N("#b3476a"));for(let w of[2,3.6,5.2,6.8]){let[M,_]=c.at(y*w,6.2);s.solid(M,_,.7)}}let f=Un(512,96,()=>{}),p=jn(f),[m,g]=c.at(t==="m"?0:2.7,t==="m"?.34:-.7),x=new oe(new pn(3.4,.64),new we({map:p,emissive:16777215,emissiveMap:p,emissiveIntensity:.25}));x.position.set(m,t==="m"?3.3:3.28,g),x.rotation.y=c.a,s.scene.add(x),t==="m"?h(0,2.96,.28,3.6,.7,.08,un):h(2.7,2.94,-.76,3.6,.7,.08,un),o.sign=y=>{let w=f.getContext("2d");w.fillStyle=t==="m"?"#0f3d63":"#7a1f45",w.fillRect(0,0,512,96),w.fillStyle="#fff3cf",w.textAlign="center",w.textBaseline="middle";let M=58;do w.font=`700 ${M--}px ${Qe}`;while(M>16&&w.measureText(y+" \u0915\u0947 \u0918\u0930").width>480);w.fillText(y+" \u0915\u0947 \u0918\u0930",256,52),p.needsUpdate=!0};let[v,S]=c.at(0,4);return Object.assign(o,{hi:"\u0918\u0930",en:"Home",yx:v,yz:S,face:[c.nx,c.nz]}),s.open.push([v,S,11]),o}through(t){let e=this.gateAt,n=(t.x-e.x)*e.dx+(t.z-e.z)*e.dz,s=Math.abs((t.x-e.x)*e.dz-(t.z-e.z)*e.dx);return n>12&&n<60&&s<e.half}portal(t,e,n,s,r=1,a=null){let o=this.W,l=this.m,c={x:t.rx,z:t.rz,dx:t.dx,dz:t.dz,e:t.e},h=(t.x-c.x)*c.dz-(t.z-c.z)*c.dx>=0?1:-1,u=a?t.w+5:9*r,d=N(n),f=N(s),p=null;if(a){let b=c.dx*a[0]+c.dz*a[1]>0?1:-1,R=[-c.dz*b,c.dx*b];[c.dx,c.dz]=R,p=[c.x,c.z,1]}else t:for(let b of[h,-h])for(let R=0;R<90;R+=4)for(let E of[1,-1])for(let I=t.w/2+3.6;I<t.w/2+12;I+=2){let D=c.x+c.dz*I*b+c.dx*R*E,L=c.z-c.dx*I*b+c.dz*R*E,z=!0;for(let W=-u/2-1;W<=u/2+1&&z;W+=1.5)for(let X of[0,1.6]){let B=D+c.dx*W+c.dz*X*b,F=L+c.dz*W-c.dx*X*b,O=o.nearest(B,F,14);if(o.hit(B,F,.8)||O&&O.d<O.e.w/2+1||o.inWater(B,F)){z=!1;break}}if(z){p=[D,L,b];break t}}if(!p)return;let[m,g,x]=p,v=Math.atan2(-c.dz*x,c.dx*x),S=Math.cos(v),y=Math.sin(v),w=(b,R)=>[m+S*b+y*R,g-y*b+S*R],M=(b,R,E,I,D,L,z,...W)=>{let[X,B]=w(b,E);l.box(X,R,B,I,D,L,z,v,...W)},_=5.4*r;for(let b of[-1,1]){M(b*u/2,0,0,1.5*r,_,1.5*r,d),M(b*u/2,0,0,1.8*r,.8,1.8*r,f),M(b*u/2,_,0,1.8*r,.35,1.8*r,f),M(b*u/2,_+.35,0,1.2*r,.9,1.2*r,d,.3,.3),a||M(b*u*.27,0,-.1,.08,1.9,u*.42,un);let[R,E]=w(b*u/2,0);o.solid(R,E,1.1*r);for(let L=0;L<4;L++)M(b*(u/2+1.6+L*1.7),0,0,1.7,1.7,.3,L%2?d:Rn);let[I,D]=w(b*(u/2+4.2),0);for(let L of[-2.4,-.8,.8,2.4]){let[z,W]=w(b*(u/2+4.2)+L,0);o.solid(z,W,.6)}}M(0,_-1.7*r,0,u,1.7*r,1,f),M(0,_,0,u+1,.3,1.4,d);for(let b of[1,-1]){let[R,E]=w(0,.53*b);this.pic(R,_-1.45*r,E,u-1.7*r,Math.min(1.2*r,(u-1.7*r)*.14),b>0?v:v+Math.PI,e)}this.folk.push({x:w(u/2+1.4,1.6)[0],z:w(u/2+1.4,1.6)[1],k:0,c:"#8a7a4a",h:v,ph:2,sv:0,talk:1,jump:0}),t.x=m,t.z=g,t.face=[-c.dz*x,c.dx*x],o.open.push([m-c.dz*x*5,g+c.dx*x*5,13])}block(t,{w:e=44,d:n=13,floors:s=3,wall:r="#efe6d2",trim:a="#14407a",sign:o,far:l=70}){if(!t.face)return;let c=this.W,h=this.m,[u,d]=t.face,f=Math.atan2(u,d),p=Math.cos(f),m=Math.sin(f),g=s*3.4+.8,x=N(r),v=N(a),S=null;t:for(let I=16;I<l;I+=3)for(let D of[0,6,-6,12,-12,20,-20,30,-30]){let L=t.x-u*I+p*D,z=t.z-d*I-m*D,W=!0;for(let X=-e/2;X<=e/2&&W;X+=4)for(let B of[-n/2-1,0,n/2+3]){let F=L+p*X+m*B,O=z-m*X+p*B,G=c.nearest(F,O,16);if(c.hit(F,O,1.5)||G&&G.d<G.e.w/2+2||c.inWater(F,O)){W=!1;break}}if(W){S=[L,z];break t}}if(!S)return;let[y,w]=S,M=(I,D)=>[y+p*I+m*D,w-m*I+p*D],_=(I,D,L,z,W,X,B,F)=>{let[O,G]=M(I,L);(F?this.g:h).box(O,D,G,z,W,X,B,f)},b=n/2;_(0,0,0,e,g,n,x),_(0,0,.1,e+.5,.7,n+.8,v),_(0,g,0,e+.8,.4,n+.8,v);for(let I=1;I<s;I++)_(0,I*3.4+.5,.1,e+.1,.3,n+.7,v);for(let I=0;I<s;I++)for(let D=-e/2+2.6;D<e/2-1;D+=3.4)if(Math.abs(D)>4)for(let L of[1,-1])_(D,I*3.4+1.5,L*(b+.02),2.2,1.5,.08,un),_(D,I*3.4+1.6,L*(b+.05),2,1.3,.08,br,!0),_(D,I*3.4+3.05,L*(b+.3),2.6,.1,.7,x);_(0,0,b+1,8,g+1.8,2.4,x),_(0,g+1.8,b+1,8.6,.4,3,v);for(let I=1;I<s;I++)_(0,I*3.4+1.2,b+2.22,5.4,2,.1,br,!0);_(0,.3,b+2.22,3.6,2.6,.1,gs),_(0,3.2,b+3.4,7,.3,4,v);for(let I of[-3,3])_(I,0,b+5,.35,3.2,.35,x);if(o){let[I,D]=M(0,b+2.26);this.pic(I,g+.3,D,7.8,.95,f,o)}for(let I=-e/2+2;I<e/2;I+=3.6)for(let D of[-b+2,b-2]){let[L,z]=M(I,D);c.solid(L,z,2.3)}let[R,E]=M(e/2-5,b+6);h.cyl(R,0,E,.06,8,Fn,6);for(let I=0;I<3;I++)h.box(R+.75,7.6-I*.33,E,1.5,.33,.03,[N("#e8751a"),Rn,N("#1f7a3d")][I]);t.block=S}statue(t){let e=this.W,n=this.m,s=t.x,r=t.z,a=Math.atan2(t.rx-s,t.rz-r),o=new re,l=N("#c79a52");n.cyl(s,0,r,13,.55,N("#c9b79a"),32),n.cyl(s,.55,r,12.2,.1,N("#7a9a48"),32),n.cyl(s,.5,r,8.4,.5,Fn,28),n.cyl(s,1,r,7.2,.45,Cf,28),n.box(s,1.45,r,9,2.2,7.4,Jy,a,.94,.94),n.box(s,3.6,r,8.9,.35,7.3,Rn,a),e.solid(s,r,12.6);let c=(w,M,_,b,R,E,I=Ti,D=ts,L=18,z=12)=>o.ball(w,M,_,b,R,E,I,D,L,z),h=3.95;c(0,h+.85,.1,3.5,.95,2.3);for(let w of[-1,1]){c(w*2.35,h+.95,.55,1.55,.85,1.35),c(w*.95,h+.62,1.75,1.75,.55,.75,l,ts);{let M=[[1.55,5.15,0,.78],[1.8,4.75,.02,.74],[1.98,4.3,.06,.68],[2.08,3.85,.12,.62],[2.12,3.4,.22,.58],[2.06,2.95,.4,.55],[1.86,2.55,.72,.52],[1.55,2.25,1.05,.47],[1.2,2.05,1.32,.42],[.85,1.92,1.5,.36]];for(let _=0;_<M.length-1;_++)for(let b=0;b<1;b+=.25){let[R,E,I,D]=M[_].map((L,z)=>L+(M[_+1][z]-L)*b);c(w*R,h+E,I,D,D,D,Ti,Ti,11,7)}}}o.loft([[-1.15,[[1.3,h+.8],[1.65,h+3],[1.75,h+5],[.7,h+6.1]]],[-.5,[[1.7,h+.7],[1.95,h+3],[2.15,h+5],[.8,h+6.35]]],[.55,[[1.65,h+.7],[1.85,h+3],[2.05,h+4.9],[.75,h+6.2]]],[1.2,[[1.1,h+.9],[1.3,h+3],[1.45,h+4.7],[.5,h+5.8]]]],Ti),c(0,h+1.75,1.6,1.05,.32,.6,l,ts),o.cyl(0,h+5.9,.05,.62,.9,l,14,"y",.55),c(0,h+7.6,.12,.92,1.22,1.02,l,Ti,20,14),c(0,h+7.05,.45,.68,.6,.62,l,Ti),c(0,h+7.45,1.12,.15,.3,.2,l,Ti,10,8);for(let w of[-1,1])c(w*.9,h+7.5,.05,.13,.3,.2,l,Ti,8,6),c(w*.36,h+7.7,.98,.2,.09,.12,ts,ts,8,6),o.box(w*.36,h+7.88,1,.42,.07,.14,ts);o.box(0,h+6.98,1.03,.42,.07,.1,ts),c(0,h+8.35,0,1.18,.62,1.22,Ti,ts,20,10),c(0,h+8.75,-.05,1,.5,1.05,l,ts,20,10),c(.55,h+8.45,.75,.5,.32,.5,l,ts,10,8),o.box(1.05,h+6.6,-.35,.3,2.6,.5,Ti,0,.8,.7);for(let[w,M,_]of[[.62,4.95,0],[.36,4.4,1],[.08,3.85,2],[-.2,3.3,3],[-.48,2.75,4]])c(w,h+M,1.32+_*.05,.34,.5,.14,l,Ti,10,6);let u=n.p.length/3,d=Math.cos(a),f=Math.sin(a),p=.985;for(let w=0;w<o.p.length;w+=3){let M=o.p[w]*p,_=o.p[w+2]*p;n.p.push(s+M*d+_*f,o.p[w+1],r-M*f+_*d),n.n.push(o.n[w]*d+o.n[w+2]*f,o.n[w+1],-o.n[w]*f+o.n[w+2]*d),n.c.push(o.c[w],o.c[w+1],o.c[w+2])}for(let w of o.i)n.i.push(w+u);for(let w=0;w<40;w++){let M=w/40*6.283;n.cyl(s+Math.sin(M)*12.4,.6,r+Math.cos(M)*12.4,.05,.95,Rn,5),n.box(s+Math.sin(M)*12.4,1.5,r+Math.cos(M)*12.4,1.96,.07,.07,un,M),w%5===0&&this.g.ball(s+Math.sin(M)*9,1.15,r+Math.cos(M)*9,.26,.22,.26,fa,fa,7,5)}for(let w=0;w<10;w++){let M=w/10*6.283+.3;n.ball(s+Math.sin(M)*10.6,1.1,r+Math.cos(M)*10.6,.8,.7,.8,N("#6f9a3a"),N("#3f5e25"),7,5)}let m=this.sign("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926","SWAMI VIVEKANANDA","#5a2a16","#ffe7b0");this.pic(s+f*3.67,2,r+d*3.67,6.6,1,a,m);let g=e.nearest(s,r,260)||{x:t.rx,z:t.rz},x=Math.hypot(g.x-s,g.z-r),v=(g.x-s)/x,S=(g.z-r)/x,y=13;for(;y<x-3&&(e.inWater(s+v*y,r+S*y)||y<16);)y+=1;for(let w=12;w<y+1;w+=3){let M=s+v*(w+1.5),_=r+S*(w+1.5),b=Math.atan2(v,S);n.box(M,.55,_,2.6,.22,3.05,Fn,b);for(let R of[-1,1])n.box(M+S*1.25*R,.75,_-v*1.25*R,.06,.9,3.05,Cf,b),n.cyl(M+S*1.1*R,-.2,_-v*1.1*R,.14,.8,Fn,6);e.solid(M,_,1.2)}}temple(t){let e=this.W,n=this.m,s=t.x,r=t.z;for(let f=0;f<300;f++){let p=f*.7,m=f*.16,g=t.x+Math.sin(p)*m,x=t.z+Math.cos(p)*m,v=!0;for(let S=0;S<12&&v;S++)e.free(g+Math.sin(S*.524)*11,x+Math.cos(S*.524)*11,1,1)||(v=!1);if(v&&e.free(g,x,5,3)){s=g,r=x;break}}let a=Math.atan2(t.rx-s,t.rz-r),o=Math.cos(a),l=Math.sin(a),c=(f,p,m,g,x,v,S,...y)=>n.box(s+o*f+l*m,p,r-l*f+o*m,g,x,v,S,a,...y),h=N("#f0dcc0"),u=N("#d9a07a");c(0,0,0,20,.5,22,Fn),c(0,.5,0,18,.5,20,h),c(0,1,0,16.4,.4,18.4,u);let d=(f,p,m,g)=>{let x=1.4,v=9;c(f,x,p,m,g*.28,m,h),x+=g*.28;for(let w=0;w<v;w++){let M=1-(w/v)**1.7*.8,_=1-((w+1)/v)**1.7*.8,b=g*.62/v;c(f,x,p,m*M,b,m*M,w%2?h:Rn,_/M,_/M),c(f,x,p,m*M*.5,b,m*M*1.1,u,_/M,_/M),c(f,x,p,m*M*1.1,b,m*M*.5,u,_/M,_/M),x+=b}let S=s+o*f+l*p,y=r-l*f+o*p;n.ball(S,x+.3,y,m*.17,m*.1,m*.17,Eo,Eo,12,6),n.cyl(S,x+.4,y,.12,g*.12,Eo,6),n.box(S+.7,x+g*.1,y,1.4,.8,.05,N("#e8751a"),0,.4)};d(0,-4,6.6,21),d(-5.6,-5,3.4,11),d(5.6,-5,3.4,11),c(0,1.4,4.4,11,4.4,8.4,h),c(0,5.8,4.4,12,.4,9.4,u),c(0,6.2,4.4,9,2.4,7,Rn,.3,.3);for(let f of[-5,-2.6,2.6,5])n.cyl(s+o*f+l*9,1.4,r-l*f+o*9,.32,4.2,Rn,10);this.g.box(s+l*8.62,1.6,r+o*8.62,2.6,3,.1,fa,a);for(let f=0;f<4;f++)c(0,0,10.4+f*.5,7,1.4-f*.35,.5,Fn);this.pic(s+l*9.14,5.05,r+o*9.14,7,.7,a,this.sign("\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","SHREE RAM MANDIR","#8a2a16","#ffe7b0"));for(let f of[-6,0,6])for(let p of[-6,0,6])e.solid(s+o*f+l*p,r-l*f+o*p,4.4);t.x=s,t.z=r}works(t){let e=this.W,n=this.m,s=t.x-t.face[0]*230,r=t.z-t.face[1]*230,a=Math.atan2(t.rx-s,t.rz-r),o=Math.cos(a),l=Math.sin(a),c=230/Math.hypot(s-t.rx,r-t.rz),h=t.rx+(s-t.rx)*c,u=t.rz+(r-t.rz)*c,d=(x,v)=>[h+o*x+l*v,u-l*x+o*v],f=N("#c0392b"),p=N("#8a5a44"),m=N("#8d9499"),g=(x,v,S,y)=>{let[w,M]=d(x,v);for(let _=0;_<12&&(e.nearest(w,M,S+6)?.d??99)<S+5;_++)[w,M]=d(x+(_%2?1:-1)*(_+1)*5,v-_*4);y(w,M),e.hit(w,M,S)||e.solid(w,M,S)};for(let[x,v,S]of[[-70,0,95],[-38,-30,80],[30,-20,110],[85,10,85]])g(x,v,4.5,(y,w)=>{for(let M=0;M<6;M++)n.cyl(y,S*M/6,w,4.2-M*.4,S/6,M>2&&M%2?f:Rn,14,"y",3.8-M*.4)});for(let x of[-10,55])g(x,20,9,(v,S)=>{n.cyl(v,0,S,8,14,p,16,"y",6.5),n.cyl(v,14,S,6.5,16,m,16,"y",4.2),n.cyl(v,30,S,3,8,p,12);for(let y=0;y<3;y++)n.cyl(v+12,0,S-9+y*9,3.2,26,m,14);n.box(v+6,27,S,16,1.6,2.4,p,a),n.box(v-9,0,S,3,36,3,m,a)});for(let x of[-110,125])g(x,0,16,(v,S)=>{n.cyl(v,0,S,15,18,N("#a9b0ad"),24),n.ball(v,18,S,15,4,15,N("#b9c0bd"),m,24,6)})}update(t){let e=Yt.night.value;this.pane.emissiveIntensity=e*.8,this.ink.emissiveIntensity=.3+e*.45;let n=new Date(Date.now()+198e5),s=n.getUTCMinutes();if(s===this.min||!this.hands)return;this.min=s;let r=n.getUTCHours()%12+s/60;this.faces.forEach(([a,o,l,c],h)=>{[[r/12,.52,.09],[s/60,.76,.06]].forEach(([u,d,f],p)=>{let m=this.o;m.position.set(a+Math.sin(c)*p*.01,o,l+Math.cos(c)*p*.01),m.rotation.set(0,c,-u*6.283),m.scale.set(f,d,1),m.updateMatrix(),this.hands.setMatrixAt(h*2+p,m.matrix)})}),this.hands.instanceMatrix.needsUpdate=!0}};var If=3.3,Xm=3.2,Le=25,Cn=8,qm=[.15,.14,.125,.11,.095,.08],Pf=["#f3ead8","#efe0bd","#f0cfae","#e8b99a","#d9a27a","#f2d98c","#cfe0cf","#b9d4c4","#c5dbe6","#a9c6da","#e7c4cb","#f7f4ec","#f7f4ec","#d8cfc2","#dfb7a0","#e9d3b0"].map(N),jy=(i,t,e,n)=>i.cyl(t,0,e,.13,6,n,6),Vs=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Lf=class{constructor(t,e,n,s,r,a,o,l,c,h){this.id=e,this.a=n,this.b=s,this.k=r&7,this.w=a,this.o=r>>3&1,this.n=o,this.N=l,this.br=!!(r&16),this.len=0,this.shut=0,this.sg=null,this.R=t,this.p=c,this.h=h,this._x=this._z=this._y=this._s=null}get x(){return this._x||this.un()._x}get z(){return this._z||this.un()._z}get y(){return this._y||this.un()._y}get s(){return this._s||this.un()._s}trace(t,e,n){let{R:s,p:r}=this,a=s.nx[this.a]+s.dx[r],o=s.nz[this.a]+s.dz[r];t.moveTo(e(a/5),n(o/5));for(let l=1;l<this.N;l++)a+=s.dx[r+l],o+=s.dz[r+l],t.lineTo(e(a/5),n(o/5))}un(){let{R:t,N:e,p:n}=this,s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),l=t.nx[this.a],c=t.nz[this.a];for(let h=0;h<e;h++)l+=t.dx[n+h],c+=t.dz[n+h],s[h]=l/5,r[h]=c/5,this.br&&(a[h]=t.h[this.h+h]/10),h&&(o[h]=o[h-1]+Math.hypot(s[h]-s[h-1],r[h]-r[h-1]));return this._x=s,this._z=r,this._y=a,this._s=o,this.len=o[e-1],this}},lh=class i{constructor(t,e,n,s,r,a){Object.assign(this,{map:t,scene:s,q:r,reg:a,hx:t.hx,hz:t.hz,chunks:new Map,items:{},tiles:[],open:[],parked:[],solids:new Map,queue:[]}),this.readRoads(n),this.readBuildings(e),this.water=t.water.flatMap(([o,l])=>l.map(c=>{let h=c.map(m=>m.map(g=>g/5)),u=1e9,d=-1e9,f=1e9,p=-1e9;for(let m=0;m<h[0].length;m+=2)u=Math.min(u,h[0][m]),d=Math.max(d,h[0][m]),f=Math.min(f,h[0][m+1]),p=Math.max(p,h[0][m+1]);return{n:o,r:h,x0:u,x1:d,z0:f,z1:p}})),this.green=t.green.flatMap(([o,l,c])=>c.map(h=>({k:o,r:h.map(u=>u.map(d=>d/5))}))),this.fac=bf(r.tex?Am(r.tex):null,!0,r.tex>200),this.leaf=r.leaf?Pm():null,this.road=bf(r.tex?Rm(256):null),this.plain=ds(new we({vertexColors:!0})),this.shiny=r.shine?ds(new fr({vertexColors:!0,roughness:.36,metalness:.12,envMapIntensity:.8}),{glow:!0}):ds(new we({vertexColors:!0}),{glow:!0}),this.wire=new Kr({color:1776413,transparent:!0,opacity:.75}),this.group=new Ln,s.add(this.group),this.fixed(),this.instancers(),this.landmarks()}at(t,e){let n=this.map;return[(t-n.lon0)*n.kx,-(e-n.lat0)*n.kz]}readRoads(t){let e=this.map,n=new Uint32Array(t,0,4),[s,r,a]=n,o=16,l=(w,M)=>{let _=new w(t,o,M);return o+=_.byteLength,_},c=l(Int32Array,s),h=l(Int32Array,s),u=l(Uint16Array,r),d=l(Uint16Array,r),f=l(Uint16Array,r),p=this.raw={dx:l(Int16Array,a),dz:l(Int16Array,a),nx:c,nz:h},m=l(Uint8Array,r),g=l(Uint8Array,r),x=l(Uint8Array,r);p.h=new Uint8Array(t,o),this.nodes=new Array(s);for(let w=0;w<s;w++)this.nodes[w]={x:c[w]/5,z:h[w]/5,e:[],w:0};this.segs=new Map,this.segT=new Map,this.segD=new Set,this.edges=new Array(r);let v=Le*Cn,S=0,y=0;for(let w=0;w<r;w++){let M=this.edges[w]=new Lf(p,w,u[w],d[w],m[w],g[w]/10,e.names[f[w]],x[w],S,y),_=M.w/2+2,b=c[M.a]+p.dx[S],R=h[M.a]+p.dz[S],E=0,I=null;for(let D=1;D<M.N;D++){let L=b+p.dx[S+D],z=R+p.dz[S+D];E+=Math.hypot(L-b,z-R);let W=Math.floor((Math.min(b,L)/5-_)/v),X=Math.floor((Math.max(b,L)/5+_)/v),B=Math.floor((Math.min(R,z)/5-_)/v),F=Math.floor((Math.max(R,z)/5+_)/v);for(let O=W;O<=X;O++)for(let G=B;G<=F;G++){let K=O*4096+G;if(K===I&&W===X&&B===F)continue;I=K;let Q=this.segT.get(K);Q||this.segT.set(K,Q=[]),Q[Q.length-1]!==w&&!(Q.length>1&&Q.indexOf(w,Math.max(0,Q.length-12))>=0)&&Q.push(w)}b=L,R=z}M.len=E/5,S+=M.N,M.br&&(y+=M.N),this.nodes[M.a].e.push(M),M.b!==M.a&&this.nodes[M.b].e.push(M);for(let D of[M.a,M.b])this.nodes[D].w=Math.max(this.nodes[D].w,M.w)}}seg(t,e){let n=Math.floor(t/Cn),s=Math.floor(e/Cn),r=n*4096+s,a=this.segT.get(r);if(a&&!this.segD.has(r)){this.segD.add(r);let o=n*Cn,l=s*Cn;for(let c of a){let h=this.edges[c],u=h.w/2+2,{x:d,z:f}=h;for(let p=0;p<h.N-1;p++){let m=Math.max(o,Math.floor((Math.min(d[p],d[p+1])-u)/Le)),g=Math.min(o+Cn-1,Math.floor((Math.max(d[p],d[p+1])+u)/Le)),x=Math.max(l,Math.floor((Math.min(f[p],f[p+1])-u)/Le)),v=Math.min(l+Cn-1,Math.floor((Math.max(f[p],f[p+1])+u)/Le));for(let S=m;S<=g;S++)for(let y=x;y<=v;y++){let w=S*4096+y,M=this.segs.get(w);M||this.segs.set(w,M=[]),M.push(h,p)}}}}return this.segs.get(t*4096+e)}within(t,e,n,s){let r=new Set,a=Le*Cn;for(let o=Math.floor(t/a);o<=Math.floor(n/a);o++)for(let l=Math.floor(e/a);l<=Math.floor(s/a);l++)for(let c of this.segT.get(o*4096+l)||[])r.add(this.edges[c]);return r}*near(t,e,n){let s=new Set;for(let r=Math.floor((t-n)/Le);r<=Math.floor((t+n)/Le);r++)for(let a=Math.floor((e-n)/Le);a<=Math.floor((e+n)/Le);a++){let o=this.seg(r,a);if(o)for(let l=0;l<o.length;l+=2){let c=o[l].id*512+o[l+1];s.has(c)||(s.add(c),yield[o[l],o[l+1]])}}}proj(t,e,n,s){let r=t.x[e],a=t.z[e],o=t.x[e+1]-r,l=t.z[e+1]-a,c=o*o+l*l||1e-6,h=Math.max(0,Math.min(1,((n-r)*o+(s-a)*l)/c)),u=r+o*h,d=a+l*h,f=Math.sqrt(c);return{e:t,i:e,t:h,x:u,z:d,d:Math.hypot(n-u,s-d),dx:o/f,dz:l/f,y:t.y[e]+(t.y[e+1]-t.y[e])*h,s:t.s[e]+f*h}}nearest(t,e,n=40,s=9,r=null){let a=null;for(let[o,l]of this.near(t,e,n)){if(o.k>s)continue;let c=this.proj(o,l,t,e);if(r!==null&&Math.abs(c.y-r)>2.2)continue;let h=c.d-o.w*.3;c.d<n&&(!a||h<a.sc)&&(c.sc=h,a=c)}return a}height(t,e,n){let s=0,r=this.seg(Math.floor(t/Le),Math.floor(e/Le));if(r){for(let a=0;a<r.length;a+=2)if(r[a].br){let o=this.proj(r[a],r[a+1],t,e);o.d<r[a].w/2+.7&&o.y<n+1.5&&o.y>s&&(s=o.y)}}return s}dry(t,e,n,s){let r=null;for(let[a,o]of this.near(t,e,n)){if(a.k>s||a.br)continue;let l=this.proj(a,o,t,e);l.d<n&&(!r||l.d<r.d)&&!this.inWater(l.x,l.z)&&(r=l)}return r}readBuildings(t){let e=this.map,n=new Uint8Array(t),s=new DataView(t).getUint32(0,!0),r=e.nx*e.nz;this.start=new Uint32Array(r+1);let a=new DataView(t,4);for(let c=0;c<r;c++)this.start[c+1]=this.start[c]+a.getUint16(c*2,!0);let o=4+r*2,l=this.b={n:s,x:new Float32Array(s),z:new Float32Array(s),w:new Float32Array(s),d:new Float32Array(s),c:new Float32Array(s),s:new Float32Array(s),f:new Uint8Array(s),k:new Uint8Array(s)};for(let c=0;c<s;c++){l.x[c]=(n[o+c]+n[o+s+c]*256)/65535*2*e.hx-e.hx,l.z[c]=(n[o+2*s+c]+n[o+3*s+c]*256)/65535*2*e.hz-e.hz,l.w[c]=n[o+4*s+c]/8,l.d[c]=n[o+5*s+c]/8;let h=n[o+6*s+c]/256*Math.PI;l.c[c]=Math.cos(h),l.s[c]=Math.sin(h);let u=n[o+7*s+c];l.f[c]=u&15,l.k[c]=u>>4}this.bg=new Map,this.bgT=new Set}cell(t,e){let n=Math.floor(t/Cn),s=Math.floor(e/Cn),r=n*4096+s;if(!this.bgT.has(r)){this.bgT.add(r);let a=this.map,o=this.b,l=a.ch,c=n*Cn,h=s*Cn,u=(d,f,p)=>Math.max(0,Math.min(p-1,Math.floor((d+f)/l)));for(let d=u(h*Le-34,a.hz,a.nz);d<=u((h+Cn)*Le+34,a.hz,a.nz);d++)for(let f=u(c*Le-34,a.hx,a.nx);f<=u((c+Cn)*Le+34,a.hx,a.nx);f++)for(let p=this.start[d*a.nx+f];p<this.start[d*a.nx+f+1];p++){let m=Math.abs(o.w[p]*o.c[p])+Math.abs(o.d[p]*o.s[p]),g=Math.abs(o.w[p]*o.s[p])+Math.abs(o.d[p]*o.c[p]);for(let x=Math.max(c,Math.floor((o.x[p]-m)/Le));x<=Math.min(c+Cn-1,Math.floor((o.x[p]+m)/Le));x++)for(let v=Math.max(h,Math.floor((o.z[p]-g)/Le));v<=Math.min(h+Cn-1,Math.floor((o.z[p]+g)/Le));v++){let S=x*4096+v,y=this.bg.get(S);y||this.bg.set(S,y=[]),y.push(p)}}}return this.bg.get(t*4096+e)}bh(t){return If+(this.b.f[t]-1)*Xm+.7}hit(t,e,n,s=0){let r=this.b,a=null;for(let o=Math.floor((t-n)/Le);o<=Math.floor((t+n)/Le);o++)for(let l=Math.floor((e-n)/Le);l<=Math.floor((e+n)/Le);l++){for(let c of this.cell(o,l)||[]){if(this.bh(c)<s)continue;let h=t-r.x[c],u=e-r.z[c],d=h*r.c[c]+u*r.s[c],f=-h*r.s[c]+u*r.c[c],p=r.w[c],m=r.d[c];if(Math.abs(d)>p+n||Math.abs(f)>m+n)continue;let g=Math.max(-p,Math.min(p,d)),x=Math.max(-m,Math.min(m,f)),v=d-g,S=f-x,y=Math.hypot(v,S),w;if(!(y>n)){if(y>1e-4)w=n-y,v/=y,S/=y;else{let M=p-Math.abs(d),_=m-Math.abs(f);M<_?(v=Math.sign(d)||1,S=0,w=M+n):(v=0,S=Math.sign(f)||1,w=_+n)}(!a||w>a[2])&&(a=[v*r.c[c]-S*r.s[c],v*r.s[c]+S*r.c[c],w])}}if(s<1.5)for(let c of this.solids.get(o*4096+l)||[]){let h=t-c[0],u=e-c[1],d=Math.hypot(h,u),f=n+c[2]-d;f>0&&(!a||f>a[2])&&(a=[h/(d||1),u/(d||1),f,c[3]])}}return a}byGate(t,e){for(let s of this.open)if(Math.hypot(s[0]-t,s[1]-e)<s[2])return!0;let n=this.sites?.gateAt;return n&&Math.hypot(n.x-n.dx*12-t,n.z-n.dz*12-e)<34}solid(t,e,n,s){let r=[t,e,n,s];r.in=[];for(let a=Math.floor((t-n)/Le);a<=Math.floor((t+n)/Le);a++)for(let o=Math.floor((e-n)/Le);o<=Math.floor((e+n)/Le);o++){let l=a*4096+o,c=this.solids.get(l);c||this.solids.set(l,c=[]),c.push(r),r.in.push(c)}return r}static pip(t,e,n){let s=!1;for(let r of t)for(let a=0,o=r.length-2;a<r.length;o=a,a+=2)r[a+1]>n!=r[o+1]>n&&e<(r[o]-r[a])*(n-r[a+1])/(r[o+1]-r[a+1])+r[a]&&(s=!s);return s}inWater(t,e){for(let n of this.water)if(t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1&&i.pip(n.r,t,e))return n;return null}free(t,e,n,s=1){if(this.byGate(t,e)||this.hit(t,e,n))return!1;let r=this.nearest(t,e,14);return r&&r.d<r.e.w/2+s?!1:!this.inWater(t,e)}fixed(){let t=this.ground=new oe(new pn(2400,2400,48,48).rotateX(-Math.PI/2),Mf(new we({map:Cm()})));t.material.map.repeat.set(240,240),t.receiveShadow=!0,this.scene.add(t);let e=(l,c,h)=>{let u=[],d=[],f=[],p=[];for(let g of l){let x=_=>{let b=[];for(let R=0;R<_.length;R+=2)b.push(new gt(_[R],_[R+1]));return b},v=x(g.r[0]);_i.isClockWise(v)&&v.reverse();let S=g.r.slice(1).map(_=>{let b=x(_);return _i.isClockWise(b)||b.reverse(),b}),y=u.length/3,w=[v,...S].flat(),M=h(g);for(let _ of w)u.push(_.x,c,_.y),d.push(_.x/9,_.y/9),f.push(...M);for(let _ of _i.triangulateShape(v,S))p.push(y+_[0],y+_[2],y+_[1])}let m=new Ae;return m.setAttribute("position",new ue(u,3)),m.setAttribute("uv",new ue(d,2)),m.setAttribute("color",new ue(f,3)),m.setIndex(p),m.computeVertexNormals(),m},n=[N("#ffffff"),N("#f0d09a"),N("#e8d8a4")];this.split(e(this.green,.035,l=>n[l.k]),Mf(new we({map:Im(),vertexColors:!0}))),this.waterMat=new Ze({fog:!0,uniforms:Hc.merge([Rt.fog,{time:{value:0},sky:{value:new Ut},deep:{value:new Ut},sun:{value:new H},sunc:{value:new Ut}}]),vertexShader:`#include <common>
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
}`}),this.waterLite=We.v?new we({color:"#3f7f8c"}):null,this.scene.add(new oe(e(this.water,.05,()=>[1,1,1]),this.waterLite||this.waterMat));let s=new re,r=N("#c9b79a"),a=N("#a8583c");for(let l of this.water)for(let c of l.r)for(let h=0;h<c.length;h+=2){let u=(h+2)%c.length,d=c[h],f=c[h+1],p=c[u],m=c[u+1],g=Math.hypot(p-d,m-f);if(g<.5)continue;let x=Math.atan2(-(m-f),p-d),v=Math.ceil(g/6);for(let S=0;S<v;S++){let y=(S+.5)/v,w=d+(p-d)*y,M=f+(m-f)*y,_=this.nearest(w,M,8);_&&_.d<_.e.w/2+.6||(s.box(w,0,M,g/v+.1,.3,1.5,r,x),s.box(w,.3,M,g/v+.1,.42,.22,a,x))}}this.addPlain(s);let o=new re(!0);for(let l of this.map.rail)this.ribbon(o,l.map(c=>c/5),3.2,.06,5,5);this.split(o.geo(),this.road)}addPlain(t,e=!1){this.split(t.geo(),this.plain,e)}split(t,e,n=!1){let s=Object.entries(t.attributes),r=t.attributes.position.array,a=t.index.array,o=600,l=new Map;for(let c=0;c<a.length;c+=3){let h=Math.floor(r[a[c]*3]/o)*4096+Math.floor(r[a[c]*3+2]/o),u=l.get(h);u||l.set(h,u=[]),u.push(a[c],a[c+1],a[c+2])}for(let c of l.values()){let h=new Map,u=[],d=c.map(g=>{let x=h.get(g);return x===void 0&&(h.set(g,x=u.length),u.push(g)),x}),f=new Ae;for(let[g,x]of s){let v=x.itemSize,S=new x.array.constructor(u.length*v);u.forEach((y,w)=>{for(let M=0;M<v;M++)S[w*v+M]=x.array[y*v+M]}),f.setAttribute(g,new Ue(S,v,x.normalized))}f.setIndex(d),f.computeBoundingSphere();let p=new oe(f,e);p.receiveShadow=!0,p.castShadow=n&&this.q.shadow>0;let m=f.boundingSphere;this.scene.add(p),this.tiles.push([p,m.center.x,m.center.z,m.radius])}t.dispose()}ribbon(t,e,n,s,r,a){let o=0;for(let l=0;l<e.length-2;l+=2){let c=e[l+2]-e[l],h=e[l+3]-e[l+1],u=Math.hypot(c,h);if(u<.01)continue;let d=h/u*n/2,f=-c/u*n/2,p=[1,1,1],m=t.v(e[l]-d,s,e[l+1]-f,0,1,0,p,1,o/a,r),g=t.v(e[l]+d,s,e[l+1]+f,0,1,0,p,0,o/a,r),x=t.v(e[l+2]+d,s,e[l+3]+f,0,1,0,p,0,(o+u)/a,r),v=t.v(e[l+2]-d,s,e[l+3]-f,0,1,0,p,1,(o+u)/a,r);t.i.push(m,v,g,g,v,x),o+=u}}instancers(){let t={},e=(f,p,m,g,x)=>{let v=S=>{let y=new rn(S,S.attributes.uv?this.leaf:Ce[f]?this.shiny:this.plain,m);return y.frustumCulled=!1,y.count=0,y.receiveShadow=!1,y.castShadow=!x&&this.q.shadow>0,this.scene.add(y),y};t[f]={m:v(p),dist:g,max:m,list:[],far:x&&{m:v(x),dist:this.q.view}},x&&(t[f].m.castShadow=this.q.shadow>0)},n=(f,p,m)=>{let g=new re;return g.cyl(0,0,0,.18,m,N("#5d4632"),4),g.ball(0,m+1.1,0,2,1.5,2,N(f),N(p),6,4,.3,vn(3)),g.geo()},s=this.q.treeNear,r=(f,p,m,g)=>this.leaf?[th(f),th(f,!0)]:[Ef(f),n(p,m,g)],[a,o]=r(0,"#7f9c3f","#3c5422",3),[l,c]=r(1,"#8fae49","#465f26",2.4),[h,u]=r(3,"#d9582c","#6b6a28",2.7);e("t0",a,160,s,o),e("t1",l,160,s,c),e("t2",Ef(2),100,this.q.view*.7),e("t3",h,80,s,u);for(let f of["t0","t1","t3"]){t[f].far.max=700;let p=t[f].far.m,m=new rn(p.geometry,p.material,700);m.frustumCulled=!1,this.scene.remove(p),this.scene.add(m),t[f].far.m=m}{let f=new re,p=vn(8),m=N("#7f9a45"),g=N("#44592a");for(let x=0;x<4;x++)f.ball((p()-.5)*1.1,.3+p()*.25,(p()-.5)*1.1,.55,.5,.55,m,g,6,4,.4,p);e("bush",this.leaf?th(4):f.geo(),260,s*1.5)}e("lamp",Om(),160,this.q.view*.8),e("pole",Bm(),260,this.q.view*.55),e("thela",km(),30,180),e("cow",zm(),24,200),t.cow.m.material=Gm();for(let f of["car","suv","auto","bike"])e(f,So(f,!0,!0),60,this.q.view*.45);this.T=t;let d=jn(Un(64,64,f=>{let p=f.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,214,140,1)"),p.addColorStop(.25,"rgba(255,190,100,.45)"),p.addColorStop(1,"rgba(255,170,80,0)"),f.fillStyle=p,f.fillRect(0,0,64,64)}));this.glow=new rn(new pn(17,17).rotateX(-Math.PI/2),new xn({map:d,transparent:!0,blending:Mi,depthWrite:!1,opacity:.5,fog:!1}),160),this.glow.frustumCulled=!1,this.glow.count=0,this.scene.add(this.glow),this.halo=new lr(new Ae().setAttribute("position",new Ue(new Float32Array(960),3)),new Cs({map:d,size:3.4,transparent:!0,blending:Mi,depthWrite:!1,fog:!1})),this.halo.frustumCulled=!1,this.scene.add(this.halo)}place(t,e,n,s,r=0,a=1,o=0,l=null){let c=Math.cos(r)*a,h=Math.sin(r)*a,u={x:n,z:s,y:o,a:r,m:[c,0,-h,0,0,a,0,0,h,0,c,0,n,o,s,1],col:l&&N(l),t:e,c:l};return t.items.push(u),u}refill(t,e,n,s){for(let c in this.T)this.T[c].list.length=0;for(let c of this.parked){let h=c.x-t,u=c.z-e;c.d=h*h+u*u,c.d<9e4&&h*n+u*s>-14&&this.T[c.t].list.push(c)}for(let c of this.chunks.values())if(c.done){if((c.cx-t)*n+(c.cz-e)*s<-190)continue;for(let h of c.items)if(!h.gone){let u=h.x-t,d=h.z-e;if(u*n+d*s<-14)continue;h.d=u*u+d*d,this.T[h.t].list.push(h)}}for(let c in this.T){let h=this.T[c],u=0,d=0,f=h.dist*h.dist;h.list.length>h.max&&h.list.sort((p,m)=>p.d-m.d);for(let p of h.list)p.d<f&&u<h.max?(h.m.instanceMatrix.array.set(p.m,u*16),p.col&&(h.m.instanceColor||h.m.setColorAt(0,new Ut),h.m.instanceColor.array.set(p.col,u*3)),u++):h.far&&d<h.far.max&&(h.far.m.instanceMatrix.array.set(p.m,d*16),d++);h.m.count=u,h.m.instanceMatrix.needsUpdate=!0,h.m.instanceColor&&(h.m.instanceColor.needsUpdate=!0),h.far&&(h.far.m.count=d,h.far.m.instanceMatrix.needsUpdate=!0)}let r=this.T.lamp.list,a=Yt.night.value>.3,o=0,l=this.halo.geometry.attributes.position;if(a)for(let c of r){if(o>=160)break;for(let h of[-1,1]){if(o>=160)break;let u=c.m,d=u[12]+u[0]*1.85*h,f=u[14]+u[2]*1.85*h;this.glow.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,d,c.y+.24,f,1],o*16),l.setXYZ(o,d,c.y+7.7,f),o++}}this.glow.count=o,this.glow.instanceMatrix.needsUpdate=!0,l.needsUpdate=!0,this.halo.geometry.setDrawRange(0,o)}update(t,e,n=1){let s=this.map,r=this.q.view+60,a=s.ch;for(let[u,d,f,p]of this.tiles)u.visible=Math.hypot(d-t,f-e)-p<r+60;this.ground.position.set(Math.round(t/10)*10,0,Math.round(e/10)*10);let o=Math.floor((t+s.hx)/a),l=Math.floor((e+s.hz)/a),c=Math.ceil(r/a),h=[];for(let u=o-c;u<=o+c;u++)for(let d=l-c;d<=l+c;d++){if(u<0||d<0||u>=s.nx||d>=s.nz)continue;let f=(u+.5)*a-s.hx,p=(d+.5)*a-s.hz,m=Math.hypot(f-t,p-e);if(m<r+100){let g=d*s.nx+u;this.chunks.has(g)||h.push([m,g,f,p])}}for(let[u,d]of this.chunks)Math.hypot(d.cx-t,d.cz-e)>r+260&&(this.drop(d),this.chunks.delete(u));h.sort((u,d)=>u[0]-d[0]);for(let[,u,d,f]of h.slice(0,n))this.chunks.set(u,this.build(u,d,f));return h.length}drop(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose();for(let e of t.solids)for(let n of e.in){let s=n.indexOf(e);s>=0&&n.splice(s,1)}}build(t,e,n){let s={cx:e,cz:n,items:[],meshes:[],solids:[],done:!0},r=this.map.ch/2,a=vn(t*7919+13),o=new re(!0),l=new re,c=new re(!0),h=[],u={p:[],uv:[],ix:[]};for(let p=this.start[t];p<this.start[t+1];p++)this.house(p,o,l);let d=new Set;for(let[p,m]of this.near(e,n,r)){let g=(p.x[m]+p.x[m+1])/2,x=(p.z[m]+p.z[m+1])/2;Math.abs(g-e)<=r&&Math.abs(x-n)<=r&&(this.roadSeg(p,m,c,l,s,a,h),p.k<=1&&!p.br&&p.len>90&&m===Math.floor(p.N/2)-1&&p.id*7%5<2&&this.hoarding(p,l,s,u));for(let v of[p.a,p.b])if(!d.has(v)){d.add(v);let S=this.nodes[v];Math.abs(S.x-e)<=r&&Math.abs(S.z-n)<=r&&this.junction(S,c)}}this.nature(s,e,n,r,a);let f=(p,m,g)=>{if(!p.p.length)return;let x=new oe(p.geo(),m);x.castShadow=g&&this.q.shadow>0,x.receiveShadow=!0,x.geometry.computeBoundingSphere(),this.group.add(x),s.meshes.push(x)};if(u.p.length){let p=new oe(this.flatGeo(u),this.boardMat);this.group.add(p),s.meshes.push(p)}if(f(o,this.fac,!0),f(l,this.plain,!0),f(c,this.road,!1),h.length){let p=new Ae;p.setAttribute("position",new ue(h,3));let m=new or(p,this.wire);this.group.add(m),s.meshes.push(m)}return s}house(t,e,n){let s=this.b,r=s.x[t],a=s.z[t],o=s.w[t],l=s.d[t],c=s.c[t],h=s.s[t],u=s.f[t],d=s.k[t],f=vn(t*131+7),p=o*l*4,m=this.bh(t),g=d===2?N("#fff6e2"):p>500&&d===1?N("#eef1f0"):f()<.06?N("#ffffff"):Pf[f()*Pf.length|0],x=g===Pf[13]&&f()<.5,v=d===2?5:d===1?p>420&&u>2?4:[0,2,3,2,1][f()*5|0]:d===3?3:[0,1,1,2,0,3][f()*6|0];(x||d===0&&f()<.07)&&(v=7);let S=this.nearest(r,a,45,d===1?3:9),y=0,w=1;if(S){let X=S.d||1;y=(S.x-r)/X,w=(S.z-a)/X}let M=[[-o,-l],[o,-l],[o,l],[-o,l]].map(([X,B])=>[r+X*c-B*h,a+X*h+B*c]),_=[1,1,1],b=v===7?[1,1,1]:g,R=v===7?[1,1,1]:g,E=If,I=10+(f()*6|0);for(let X=0;X<4;X++){let B=M[(X+1)%4],F=M[X],O=Math.hypot(B[0]-F[0],B[1]-F[1]),G=-(B[1]-F[1])/O*-1,K=(B[0]-F[0])/O*-1,Q=G*y+K*w,at=Q>.6||d===1&&Q>-.25&&O>5.5,q=Math.max(1,Math.round(O/3.2))/2,tt=t%5/2,lt=d===2?16:d===1&&at?I+0:at?8+(t&1):(O<2.4||!(Q>-.3),6),dt=O<2.2?6:at||d>1||v===4?v:f()<.34?6:v===1?0:v,ot=d===1&&at?_:b,At=Vs(ot,.62),kt=d===1&&at?Math.max(1,Math.round(O/3.6))/2:q;if(d===1&&at){let bt=Math.ceil(kt);for(let ft=0;ft<bt;ft++){let Nt=ft/kt,Ct=Math.min(1,(ft+1)/kt),jt=zt=>[F[0]+(B[0]-F[0])*zt,F[1]+(B[1]-F[1])*zt],Wt=jt(Ct),ie=jt(Nt),k=10+(I+ft*5+X*2+t)%6,Ie=(Ct-Nt)*kt,Qt=e.v(Wt[0],0,Wt[1],G,0,K,At,0,0,k),ve=e.v(ie[0],0,ie[1],G,0,K,At,Ie,0,k),xt=e.v(ie[0],E,ie[1],G,0,K,ot,Ie,1,k),Pe=e.v(Wt[0],E,Wt[1],G,0,K,ot,0,1,k);e.i.push(Qt,ve,xt,Qt,xt,Pe)}}else{let bt=e.v(B[0],0,B[1],G,0,K,At,tt,0,lt),ft=e.v(F[0],0,F[1],G,0,K,At,tt+kt,0,lt),Nt=e.v(F[0],E,F[1],G,0,K,ot,tt+kt,lt===6?.5:1,lt),Ct=e.v(B[0],E,B[1],G,0,K,ot,tt,lt===6?.5:1,lt);e.i.push(bt,ft,Nt,bt,Nt,Ct)}if(at&&O>4&&this.q.detail){let bt=(B[0]+F[0])/2,ft=(B[1]+F[1])/2,Nt=Math.atan2(G,K),Ct=Wt=>[bt+G*Wt,ft+K*Wt];if(d===1){let Wt=kt*2,ie=O/Wt,k=(B[0]-F[0])/O,Ie=(B[1]-F[1])/O;for(let Qt=0;Qt<Wt;Qt++){let ve=f();if(ve>.55)continue;let xt=N(["#c8402f","#2f7f5a","#2d65a0","#e0a02a","#efe7d2"][ve*1e3%5|0]),Pe=(Zt,P,T)=>[F[0]+k*ie*(Qt+Zt)+G*P,T,F[1]+Ie*ie*(Qt+Zt)+K*P],zt=[Pe(.05,.02,2.42),Pe(.95,.02,2.42),Pe(.95,1.15,2.08),Pe(.05,1.15,2.08)];n.quad(zt[0],zt[3],zt[2],zt[1],xt,[G*.3,.95,K*.3]),n.quad(zt[1],zt[2],zt[3],zt[0],Vs(xt,.55),[0,-1,0])}}let jt=d===0&&u>1&&f()<.62&&!(S&&S.d<S.e.w/2+1.5);for(let Wt=1;Wt<u;Wt++){let ie=If+(Wt-1)*Xm;if(jt){let[k,Ie]=Ct(.5),[Qt,ve]=Ct(.98),xt=O*.92;n.box(k,ie-.12,Ie,xt,.14,1,Vs(g,.95),Nt,1,1,!0),n.box(Qt,ie,ve,xt,.82,.06,f()<.5?Vs(g,.85):N("#7b7f82"),Nt)}else if(Wt%2){let[k,Ie]=Ct(.12);n.box(k,ie-.1,Ie,O,.14,.28,Vs(R,.97),Nt,1,1,!0)}}}let Dt=(m-E)/6.4,Xt=Vs(R,.9),Gt=e.v(B[0],E,B[1],G,0,K,Xt,tt,0,dt),nt=e.v(F[0],E,F[1],G,0,K,Xt,tt+q,0,dt),pt=e.v(F[0],m,F[1],G,0,K,R,tt+q,Dt,dt),mt=e.v(B[0],m,B[1],G,0,K,R,tt,Dt,dt);e.i.push(Gt,nt,pt,Gt,pt,mt)}let D=Math.atan2(-h,c),L=N(["#a99f90","#b8ad9c","#9c8f80","#a8604a"][f()*4|0]),z=(X,B)=>[r+X*c-B*h,a+X*h+B*c],W=m-.75;{let X=M.map(F=>n.v(F[0],W,F[1],0,1,0,L));n.i.push(X[0],X[2],X[1],X[0],X[3],X[2]);let B=Vs(g,.7);for(let F=0;F<4;F++){let O=M[F],G=M[(F+1)%4];n.quad([O[0],W,O[1]],[G[0],W,G[1]],[G[0],m,G[1]],[O[0],m,O[1]],B)}}if(p>45){if(f()<.6){let[B,F]=z((f()-.5)*o,(f()-.5)*l);n.box(B,W,F,2.6,2.3,2.9,Vs(g,.92),D)}let X=p>260?3:1;for(let B=0;B<X;B++)if(f()<.75){let[F,O]=z((f()-.5)*o*1.4,(f()-.5)*l*1.4),G=N(["#1b1c1e","#1b1c1e","#e8e8e4","#2d6fa8"][f()*4|0]);n.box(F,W,O,1.1,.6,1.1,N("#b0a797"),D),n.cyl(F,W+.6,O,.56,1.05,G,8,"y",.56),n.cyl(F,W+1.65,O,.56,.22,G,8,"y",.2)}if(d!==1&&u<4&&f()<.35)for(let[B,F]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[O,G]=z(B*(o-.3),F*(l-.3));n.box(O,W,G,.28,.9,.28,N("#a59c8d"),D)}}}roadSeg(t,e,n,s,r,a,o){let l=t.x[e],c=t.z[e],h=t.x[e+1],u=t.z[e+1],d=t.s[e+1]-t.s[e];if(d<.01)return;let f=(h-l)/d,p=(u-c)/d,m=t.w/2,g=qm[t.k],x=F=>{if(F<=0||F>=t.N-1)return[(F<=0,p),-f];let O=Math.hypot(t.x[F]-t.x[F-1],t.z[F]-t.z[F-1])||1,G=Math.hypot(t.x[F+1]-t.x[F],t.z[F+1]-t.z[F])||1,K=(t.z[F]-t.z[F-1])/O+(t.z[F+1]-t.z[F])/G,Q=-(t.x[F]-t.x[F-1])/O-(t.x[F+1]-t.x[F])/G,at=Math.hypot(K,Q)||1;K/=at,Q/=at;let q=Math.min(1.8,1/Math.max(.4,K*p-Q*f));return[K*q,Q*q]},v=x(e),S=x(e+1),y=t.y[e]+g,w=t.y[e+1]+g,M=t.k<=3?t.o?1:0:t.k===5&&this.concrete(t.x[0],t.z[0])?7:2,_=M===7?[.92,.88,.82]:[1,1,1],b=8,R=(F,O,G,K,Q,at=0,q=1,tt=b,lt=1,dt=0)=>{let ot=(Ct,jt)=>{let Wt=[v[0]+(S[0]-v[0])*Ct,v[1]+(S[1]-v[1])*Ct];return[l+(h-l)*Ct+Wt[0]*jt,y+(w-y)*Ct,c+(u-c)*Ct+Wt[1]*jt]},At=ot(at,F),kt=ot(at,O),Dt=ot(q,O),Xt=ot(q,F),Gt=(t.s[e]+d*at)/tt,nt=(t.s[e]+d*q)/tt,pt=(Ct,jt,Wt,ie)=>n.v(Ct[0],Ct[1]+jt,Ct[2],0,1,0,_,Wt,ie,Q),mt=pt(At,G,lt,Gt),bt=pt(kt,K,dt,Gt),ft=pt(Dt,K,dt,nt),Nt=pt(Xt,G,lt,nt);n.i.push(mt,Nt,bt,bt,Nt,ft)};R(-m,m,0,0,M);let E=this.nodes[t.a].e.length>2,I=this.nodes[t.b].e.length>2,D=F=>{let O=E?Math.max(0,F-t.s[e]):0,G=I?Math.max(0,F-(t.len-t.s[e+1])):0;return O+G>=d-.5?null:[O/d,1-G/d]},L=t.y[e]>.3||t.y[e+1]>.3;if(t.k<=2&&!L){let F=D(6.5);if(F)for(let O of t.o?[1]:[1,-1]){let G=O*(m+.1),K=O*(m+2);O>0?R(G,K,.14,.14,4,F[0],F[1],2):R(K,G,.14,.14,4,F[0],F[1],2),O>0?R(G-.2,G,-.05,.14,6,F[0],F[1],6):R(G,G+.2,.14,-.05,6,F[0],F[1],6)}if(t.o&&t.k<=1&&!this.twin(t,e,m,f,p)){let O=D(9);O&&(R(-m-.55,-m-.5,-.1,.32,6,O[0],O[1],6),R(-m-.5,-m+.1,.32,.32,6,O[0],O[1],6),R(-m+.1,-m+.15,.32,-.1,6,O[0],O[1],6))}if(t.k<=2){for(let[O,G,K]of[[E,e===0,0],[I,e===t.N-2,1]])if(O&&G&&d>14){let Q=this.nodes[K?t.b:t.a];if(Q.e.some(at=>at.k<=3&&at!==t&&Math.abs(this.dirAt(at,Q)[0]*f+this.dirAt(at,Q)[1]*p)<.6)){let at=7/d,q=10/d,tt=K?[1-q,1-at]:[at,q],lt=y;R(-m+.3,m-.3,.015,.015,8,tt[0],tt[1],8)}}}}let z=(F,O,G=0)=>{for(let K=Math.ceil((t.s[e]-G)/F)*F+G;K<t.s[e+1];K+=F){let Q=(K-t.s[e])/d;O(l+f*d*Q,c+p*d*Q,K,t.y[e]+(t.y[e+1]-t.y[e])*Q)}},W=Math.atan2(f,p),X=p,B=-f;if(t.br){let F=N("#b3aca0"),O=N("#8f887d"),G=[t.y[e],t.y[e+1]];for(let Q of[1,-1]){let at=(Gt,nt)=>Gt?[h+S[0]*nt,u+S[1]*nt]:[l+v[0]*nt,c+v[1]*nt],q=at(0,Q*m),tt=at(1,Q*m),lt=at(0,Q*(m-.28)),dt=at(1,Q*(m-.28)),ot=G.map(Gt=>Gt<3.2?-.1:Gt-1.1),At=G.map(Gt=>Gt>.25?Gt+1:Gt+.1),kt=[X*Q,0,B*Q],Dt=[-X*Q,0,-B*Q],Xt=(Gt,nt,pt,mt,bt,ft)=>{let Nt=[s.v(Gt[0],pt[0],Gt[1],...bt,ft),s.v(nt[0],pt[1],nt[1],...bt,ft),s.v(nt[0],mt[1],nt[1],...bt,ft),s.v(Gt[0],mt[0],Gt[1],...bt,ft)];s.i.push(Nt[0],Nt[1],Nt[2],Nt[0],Nt[2],Nt[3],Nt[0],Nt[2],Nt[1],Nt[0],Nt[3],Nt[2])};Xt(q,tt,ot,At,kt,F),!(E&&e<1)&&!(I&&e>t.N-3)&&Xt(lt,dt,G,At,Dt,N("#d9d2c4"))}let K=[[l-v[0]*m,G[0]-1.1,c-v[1]*m],[l+v[0]*m,G[0]-1.1,c+v[1]*m],[h+S[0]*m,G[1]-1.1,u+S[1]*m],[h-S[0]*m,G[1]-1.1,u-S[1]*m]];Math.max(...G)>3.2&&s.quad(K[0],K[1],K[2],K[3],O,[0,-1,0]),z(26,(Q,at,q,tt)=>{if(tt>3.6){let lt=this.nearest(Q,at,9,5,0);if(lt&&lt.d<lt.e.w/2+.3)return;s.box(Q,0,at,1.3,tt-1.6,1.7,F,W),s.box(Q,tt-1.8,at,t.w*.9,.7,1.5,O,W),r.solids.push(this.solid(Q,at,.95))}}),t.k<=1&&z(34,(Q,at,q,tt)=>{tt>2&&t.o&&!this.byGate(Q,at)&&this.place(r,"lamp",Q-X*(m-.1),at-B*(m-.1),W,1,tt)});return}if(t.k<=2&&t.len>30&&z(36,(F,O,G)=>{if(G<10||G>t.len-10)return;let K=t.o?-m-.25:m+1.5,Q=F+X*K,at=O+B*K;this.hit(Q,at,.3)||this.byGate(Q,at)||(this.place(r,"lamp",Q,at,W),r.solids.push(this.solid(Q,at,.14)))},12),t.k>=3&&t.len>34){let F=null,O=m+.75;z(31,(G,K,Q)=>{let at=G+X*O,q=K+B*O;if(Q<3||Q>t.len-3||this.hit(at,q,.2)||this.byGate(at,q)||this.inWater(at,q)){F=null;return}if(this.place(r,"pole",at,q,W),r.solids.push(this.solid(at,q,.14)),F&&Math.hypot(F[0]-at,F[1]-q)<36)for(let[tt,lt]of[[-.65,7.2],[0,7.2],[.65,7.2],[-.4,6.4]]){let dt=F[0]+X*tt,ot=F[1]+B*tt,At=at+X*tt,kt=q+B*tt;for(let Dt=0;Dt<5;Dt++){let Xt=Dt/5,Gt=(Dt+1)/5;o.push(dt+(At-dt)*Xt,lt-3*Xt*(1-Xt),ot+(kt-ot)*Xt,dt+(At-dt)*Gt,lt-3*Gt*(1-Gt),ot+(kt-ot)*Gt)}}F=[at,q]},6)}(t.k>=3||!t.o)&&z(23,(F,O,G)=>{let K=a();if(G<9||G>t.len-9||K>.5)return;let Q=a()<.5?1:-1,at=["bike","bike","car","auto","bike","suv","car"][a()*7|0],q=Ce[at].hw,tt=t.k<=3?m+(t.k<=2?1:.7):m-q*.2,lt=F+X*tt*Q,dt=O+B*tt*Q;if(t.w<5&&at!=="bike"||this.hit(lt,dt,q+.15)||this.inWater(lt,dt))return;let ot=Ce[at].cols,At=at==="bike"?W+1.2*Q:W+(Q<0?Math.PI:0),kt=this.place(r,at,lt,dt,At,1,0,ot[a()*ot.length|0]);kt.solid=this.solid(lt,dt,q*.95),r.solids.push(kt.solid)}),t.k<=4&&z(74,(F,O,G)=>{if(G<14||G>t.len-14||a()>.5)return;let K=m+(t.k<=2?3:1.7),Q=F+X*K,at=O+B*K;this.free(Q,at,.9,.6)&&(this.place(r,"thela",Q,at,W),r.solids.push(this.solid(Q,at,.8)))},20),t.k>=2&&z(170,(F,O,G)=>{if(G<12||G>t.len-12||a()>.5)return;let K=(a()<.5?-1:1)*t.w*(.38+a()*.2),Q=F+X*K,at=O+B*K;this.hit(Q,at,.5)||(this.place(r,"cow",Q,at,a()*6.3),r.solids.push(this.solid(Q,at,.75,"cow")))},70)}twin(t,e,n,s,r){let a=-n-.2,o=(t.x[e]+t.x[e+1])/2+r*a,l=(t.z[e]+t.z[e+1])/2-s*a;for(let[c,h]of this.near(o,l,2))if(c.id<t.id&&c.o&&c.k<=1&&!c.br){let u=this.proj(c,h,o,l);if(u.d<c.w/2+.9&&u.dx*s+u.dz*r<-.7)return!0}return!1}dirAt(t,e){let n=this.nodes[t.a]===e,s=n?0:t.N-1,r=n?1:t.N-2,a=t.x[r]-t.x[s],o=t.z[r]-t.z[s],l=Math.hypot(a,o)||1;return[a/l,o/l]}concrete(t,e){let n=Math.sin(Math.floor(t/420)*12.9+Math.floor(e/420)*78.2)*43758.5;return n-Math.floor(n)<.4}junction(t,e){if(t.e.length<3)return;let n=t.e.slice().sort((h,u)=>h.k-u.k);if(n[2].k>n[0].k+1&&n[2].k>3||n[0].br||t.e.some(h=>h.br))return;let s=n[Math.min(2,n.length-1)].w*.52,r=qm[n[0].k]+.008,a=n[0].k===5?this.concrete(n[0].x[0],n[0].z[0])?7:2:3,o=a===7?[.92,.88,.82]:[1,1,1],l=e.v(t.x,r,t.z,0,1,0,o,.5,.5,a),c=[];for(let h=0;h<=12;h++){let u=h/12*6.2832;c.push(e.v(t.x+Math.sin(u)*s,r,t.z+Math.cos(u)*s,0,1,0,o,.5+Math.sin(u)*.3,.5+Math.cos(u)*.3,a))}for(let h=0;h<12;h++)e.i.push(l,c[h],c[h+1])}nature(t,e,n,s,r){let a=this.green.filter(h=>{let u=h.r[0];for(let d=0;d<u.length;d+=2)if(Math.abs(u[d]-e)<s*2.2&&Math.abs(u[d+1]-n)<s*2.2)return!0;return i.pip(h.r,e,n)}),o=this.map.rail.filter(h=>{let u=1e9,d=-1e9,f=1e9,p=-1e9;for(let m=0;m<h.length;m+=2)u=Math.min(u,h[m]),d=Math.max(d,h[m]),f=Math.min(f,h[m+1]),p=Math.max(p,h[m+1]);return u/5<e+s+6&&d/5>e-s-6&&f/5<n+s+6&&p/5>n-s-6}),l=(h,u)=>o.some(d=>{for(let f=0;f<d.length-2;f+=2){let p=d[f]/5,m=d[f+1]/5,g=d[f+2]/5-p,x=d[f+3]/5-m,v=g*g+x*x||1,S=Math.max(0,Math.min(1,((h-p)*g+(u-m)*x)/v));if(Math.hypot(h-p-g*S,u-m-x*S)<5)return!0}return!1}),c=(h,u)=>this.places.some(d=>d.kind&&Math.hypot((d.x+d.rx)/2-h,(d.z+d.rz)/2-u)<(d.kind==="big"?26:10))||this.places.some(d=>d.kind==="big"&&Math.hypot(d.x-h,d.z-u)<28);for(let h=0;h<this.q.trees;h++){let u=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,f=a.find(x=>i.pip(x.r,u,d)),p=r();if((f?f.k===1||f.k===2&&p>.5:p>.62)||!this.free(u,d,1.5,.9)||l(u,d)||c(u,d))continue;let m=r(),g=m<.45?"t0":m<.8?"t1":m<.9?"t2":"t3";this.place(t,g,u,d,r()*6.3,.75+r()*.6),t.solids.push(this.solid(u,d,.22))}for(let h=0;h<this.q.trees;h++){let u=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,f=.6+r()*.8;this.free(u,d,.7,.5)&&!l(u,d)&&!c(u,d)&&this.place(t,"bush",u,d,r()*6.3,f)}}landmarks(){let t=this.reg,e=t.places[0];this.places=[...t.places,...t.more.map(s=>[...s.slice(0,5),"","","","","",1]),...t.shops,...t.local.map(([s,r,a,,,o,l,c,h])=>[s,r,a,e[3],e[4],"",l,c,h,o]),...t.big.map(([s,r,a,o,l])=>[s,r,a,o,l,"","","","big","big"])].map(([s,r,a,o,l,c,h,u,d,f,p])=>{let[m,g]=this.at(o,l),x=this.dry(m,g,120,s==="gol"?9:4)||this.nearest(m,g,200)||this.nearest(m,g,500);return{id:s,hi:r,en:a,old:c,tag:f,bg:h,fg:u,kind:d,more:p,x:m,z:g,rx:x.x,rz:x.z,dx:x.dx,dz:x.dz,w:x.e.w,e:x.e,y:x.y}});let n=Object.fromEntries(this.places.map(s=>[s.id,s]));for(let s of t.big)n[s[0]].side=s[5],n[s[0]].along=s[6];this.hub=n[t.hub],this.stars=[],t.id==="raipur"&&this.raipur(n),this.boards(n),this.oldShops(),this.sites=new oh(this,n)}raipur(t){let e=new re,n=this.reg.local,s=N("#efe9dc"),r=N("#b9ab95"),a=N("#c79a3a"),o=N("#a4452c"),l=N("#5f8a34"),c=(d,f,p)=>{e.cyl(d,0,f,p,.34,N("#e6d9bd"),24),e.cyl(d,.34,f,p-.35,.1,l,24);for(let m=0;m<12;m++){let g=m/12*6.283;e.ball(d+Math.sin(g)*(p-1),.6,f+Math.cos(g)*(p-1),.45,.4,.45,N(m%2?"#d8436a":"#f0b52e"),l,6,4)}this.solid(d,f,p)},h=d=>{let f=d.flatMap(g=>[...g.x].map((x,v)=>[x,g.z[v]])),p=f.map(g=>g[0]),m=f.map(g=>g[1]);return[(Math.min(...p)+Math.max(...p))/2,(Math.min(...m)+Math.max(...m))/2]};{let[d,f]=h(this.edges.filter(E=>E.n==="Goal chowk"));t.gol.x=d,t.gol.z=f;for(let[E,,,I,D]of n)t[E].x=t[E].rx=d+I,t[E].z=t[E].rz=f+D;let p=N("#8f6a3a"),m=N("#54391c"),g=N("#efe6d2"),x=N("#d9cfbb");e.cyl(d,0,f,10.8,.13,N("#8c8780"),40),e.cyl(d,.13,f,2.6,.06,N("#b5654a"),28),e.cyl(d,0,f,1.62,.94,g,32),e.cyl(d,.94,f,1.7,.1,o,32),e.cyl(d,1.04,f,1.5,.05,N("#6f9a3a"),32);let v=vn(77);for(let E=0;E<150;E++){let I=v()*6.283,D=.5+Math.sqrt(v())*.95,L=d+Math.sin(I)*D,z=f+Math.cos(I)*D,W=v()*6.28,X=.1+v()*.1,B=N(["#5f8a30","#7ba53f","#88b04a"][E%3]),F=Math.sin(W)*.04,O=Math.cos(W)*.04;if(!(D>1.45))for(let G of[1,-1])e.quad([L-F*G,1.08,z-O*G],[L+F*G,1.08,z+O*G],[L+F*G*.2,1.08+X,z],[L-F*G*.2,1.08+X,z],B,[0,1,0])}e.box(d,1.05,f,.92,.16,.92,x),e.box(d,1.21,f,.72,1.25,.72,g,0,.92,.92),e.box(d,2.46,f,.86,.12,.86,x);let S=this.edges.filter(E=>E.n==="Goal chowk")[0],y=Math.atan2(S.x[0]-d,S.z[0]-f),w=Math.cos(y),M=Math.sin(y),_=new re,b=(E,I,D,L,z,W,X=p,B=p)=>_.ball(E,I,D,L,z,W,X,B,14,10);_.loft([[-.2,[[.2,2.6],[.33,2.78],[.27,2.98],[.08,3.06]]],[-.1,[[.3,2.58],[.45,2.78],[.36,3.03],[.1,3.14]]],[.06,[[.3,2.58],[.45,2.78],[.35,3.02],[.1,3.12]]],[.2,[[.2,2.6],[.32,2.76],[.22,2.94],[.06,3]]]],p),_.cyl(0,3,0,.115,.2,p,12,"y",.1),b(0,3.36,0,.165,.225,.19,p,m),b(0,3.24,.06,.125,.12,.12),b(0,3.5,-.03,.172,.11,.185,m,m),b(0,3.335,.185,.026,.05,.032);for(let E of[-1,1])b(E*.165,3.35,-.01,.022,.05,.035),_.box(E*.068,3.375,.172,.085,.058,.02,m),_.box(E*.068,3.383,.177,.062,.04,.02,N("#b98f56")),_.box(E*.13,3.4,.1,.012,.014,.17,m);_.box(0,3.4,.186,.05,.012,.012,m),b(0,3.268,.172,.062,.02,.025,m,m),_.box(0,3.222,.165,.06,.012,.02,m),_.box(0,2.72,.2,.02,.3,.02,m);for(let E of[-1,1])_.box(E*.07,3.02,.13,.1,.05,.06,m,E*.5);let R=e.p.length/3;for(let E=0;E<_.p.length;E+=3){let I=_.p[E],D=_.p[E+2],L=_.n[E],z=_.n[E+2];e.p.push(d+I*w+D*M,_.p[E+1],f-I*M+D*w),e.n.push(L*w+z*M,_.n[E+1],-L*M+z*w),e.c.push(_.c[E],_.c[E+1],_.c[E+2])}for(let E of _.i)e.i.push(E+R);this.solid(d,f,1.7),this.golBoard={x:d+M*.368,z:f+w*.368,a:y};for(let E=0;E<4;E++){let I=y+.785+E*1.571,D=d+Math.sin(I)*9.6,L=f+Math.cos(I)*9.6;e.cyl(D,0,L,.07,5.2,N("#3c4448"),7),e.ball(D,5.35,L,.24,.24,.24,N("#fff2c4"),N("#fff2c4"),8,6),this.solid(D,L,.15)}}{let[d,f]=h(this.edges.filter(p=>p.n==="Jaistambh Chowk"));t.jai.x=d,t.jai.z=f,this.solid(d,f,5.5)}let u=(d,f,p=60)=>{for(let m=6;m<p;m+=2)for(let g=0;g<20;g++){let x=g/20*6.283,v=d.x+Math.sin(x)*m,S=d.z+Math.cos(x)*m;if(this.free(v,S,f,f+1.5))return[v,S]}return[d.x,d.z]};{let[d,f]=u(t.ghadi,2.4);t.ghadi.tower=[d,f],this.solid(d,f,2.5)}{let d=t.tanki,f=d.x,p=d.z,m=N("#d9d2c2");for(let g=0;g<8;g++){let x=g/8*6.283;e.cyl(f+Math.sin(x)*5,0,p+Math.cos(x)*5,.35,15,m,6)}for(let g of[5,10])e.cyl(f,g,p,5.3,.4,r,16);e.cyl(f,15,p,5.4,1.6,m,20,"y",7.4),e.cyl(f,16.6,p,7.4,4.2,N("#e8e2d2"),20),e.cyl(f,18,p,7.44,.9,N("#2f7fb8"),20),e.cyl(f,20.8,p,7.6,1.6,m,20,"y",1),this.solid(f,p,5.6)}{let d=t.station,f=[d.dz,-d.dx],p=(d.x-d.rx)*f[0]+(d.z-d.rz)*f[1]>0?1:-1;this.stationAt=[d.x,d.z]}{let[d,f]=this.at(81.60375,21.24815),[p,m]=u({x:d,z:f},1,40),g=t.nit,x=Math.atan2(g.dx,g.dz),v=g.dz,S=-g.dx,y=(d-g.rx)*v+(f-g.rz)*S>=0?1:-1,w=g.w/2+6,M=g.rx+v*y*w,_=g.rz+S*y*w;for(let b of[-1,1]){let R=M+g.dx*6*b,E=_+g.dz*6*b;e.box(R,0,E,1.4,6.4,1.4,N("#b5563a"),x),this.solid(R,E,1)}e.box(M,6.4,_,1.6,1.7,14.6,N("#f1e6cc"),x),this.nitBoard={x:M,z:_,a:x+Math.PI/2,o:y}}this.addPlain(e,!0);{let d=t.marine,f=this.water.filter(E=>E.n==="Telibandha Talab")[0],p=null,m=f.r[0];for(let E=0;E<m.length;E+=2){let I=Math.hypot(m[E]-d.x,m[E+1]-d.z);(!p||I<p[0])&&(p=[I,m[E],m[E+1]])}let g=(f.x0+f.x1)/2,x=(f.z0+f.z1)/2,v=Math.hypot(g-p[1],x-p[2]),S=p[1]+(g-p[1])/v*7,y=p[2]+(x-p[2])/v*7,w=new re;w.cyl(S,0,y,5,1.1,s,20),w.cyl(S,1.1,y,.75,81,N("#dfe3e5"),10,"y",.3),this.addPlain(w,!0),this.solid(S,y,5);let M=jn(Un(384,256,E=>{E.fillStyle="#ff9933",E.fillRect(0,0,384,86),E.fillStyle="#fff",E.fillRect(0,85,384,86),E.fillStyle="#138808",E.fillRect(0,171,384,85),E.strokeStyle="#000080",E.lineWidth=4,E.beginPath(),E.arc(192,128,36,0,7),E.stroke(),E.lineWidth=1.6;for(let I=0;I<24;I++){let D=I/24*6.283;E.beginPath(),E.moveTo(192,128),E.lineTo(192+Math.sin(D)*35,128+Math.cos(D)*35),E.stroke()}})),_=new pn(32,21.3,24,8).translate(16,0,0),b=new we({map:M,side:je});b.onBeforeCompile=E=>{E.uniforms.time=Yt.time,E.vertexShader=`uniform float time;
`+E.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; float k = position.x / 32.; transformed.z += sin(position.x * .42 - time * 3.2) * 1.7 * k + sin(position.x * .19 + position.y * .2 - time * 2.) * 1.3 * k; transformed.y -= k * k * 1.6;")};let R=this.flag=new oe(_,b);R.position.set(S,70.5,y),R.rotation.y=.5,R.frustumCulled=!1,this.scene.add(R),t.marine.flag=[S,y]}}oldShops(){let t=this.places.filter(f=>f.kind&&f.kind!=="big");if(!t.length)return;let e=new re,n=new re,s=vn(5),r=N("#6c7378"),a=[],o=[],l=[],c=Un(1024,1024,f=>{f.textAlign="center",f.textBaseline="middle",t.forEach((p,m)=>{let g=m*110;f.fillStyle=p.bg,f.fillRect(0,g,1024,110),f.strokeStyle=p.fg,f.lineWidth=6,f.strokeRect(9,g+8,1006,94),f.fillStyle=p.fg;let x=68;do f.font=`700 ${x--}px ${Qe}`;while(f.measureText(p.hi).width>650);f.fillText(p.hi,360,g+60),f.fillRect(716,g+22,4,66),x=44;do f.font=`700 ${x--}px ${Qe}`;while(f.measureText(p.old||p.tag).width>250);f.fillText(p.old||p.tag,866,g+58)}),f.fillStyle="#efe6d2",f.fillRect(0,880,1024,144),f.fillStyle="#3a2a1c",f.font=`700 72px ${Qe}`,f.fillText("\u092A\u0902. \u0926\u0940\u0928\u0926\u092F\u093E\u0932 \u0909\u092A\u093E\u0927\u094D\u092F\u093E\u092F",512,958)}),h=(f,p,m,g,x,v,S,y)=>{let w=Math.cos(v),M=Math.sin(v),_=a.length/3;for(let[b,R]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(f+w*b*g/2,p+R*x,m-M*b*g/2),o.push((b+1)/2,1-(S+(1-R)*y)/1024);l.push(_,_+1,_+2,_,_+2,_+3)};t.forEach((f,p)=>{let m=this.dry(f.x,f.z,60,5)||f,g=f.x-m.x,x=f.z-m.z,v=Math.hypot(g,x)||1,S=g/v,y=x/v;f.rx=m.x,f.rz=m.z,m.e&&(f.e=m.e,f.dx=m.dx,f.dz=m.dz,f.w=m.e.w);let w=f.w/2+.6,M=null;for(;w<v+14&&(M=this.hit(m.x+S*w,m.z+y*w,.1),!M);w+=.25);let _=-S,b=-y,R=m.x+S*w,E=m.z+y*w;M?(_=M[0],b=M[1],R+=_*M[2],E+=b*M[2]):(R=f.x,E=f.z,e.box(f.x-_*2.5,0,f.z-b*2.5,7,4.6,5,N("#e9dcc0"),Math.atan2(_,b)),this.solid(f.x-_*2.5,f.z-b*2.5,2.6));let I=Math.atan2(_,b),D=Math.cos(I),L=-Math.sin(I),z=(q,tt)=>[R+D*q+_*tt,E+L*q+b*tt],W=f.kind==="bank"?1.2:0,[X,B]=z(0,.32+W/2);e.box(X,3,B,7.5,1.15,.3+W,N(f.bg),I,1,1,!0);let[F,O]=z(0,.48+W);if(h(F,3.05,O,7.4,.9*1.17,I,p*110,110),f.kind==="bank"){let q=N("#1c2a33"),tt=N("#c9cdd0");for(let ot of[-2.4,0,2.4]){let[At,kt]=z(ot,.06);e.box(At,.35,kt,2.2,2.45,.1,tt,I);let[Dt,Xt]=z(ot,.1);e.box(Dt,.45,Xt,2,2.25,.1,q,I)}let[lt,dt]=z(0,.9);e.box(lt,0,dt,3,.18,1.6,N("#b9b2a4"),I)}else for(let q=0;q<9;q++){let tt=-3.6+q*.8,lt=q%2?N("#fff6e0"):N(f.kind==="gold"?"#8a1c2c":"#c8402f"),dt=z(tt,.1),ot=z(tt+.8,.1),At=z(tt+.8,1.7),kt=z(tt,1.7);e.quad([dt[0],2.95,dt[1]],[kt[0],2.5,kt[1]],[At[0],2.5,At[1]],[ot[0],2.95,ot[1]],lt,[_*.3,.95,b*.3]),e.quad([ot[0],2.95,ot[1]],[At[0],2.5,At[1]],[kt[0],2.5,kt[1]],[dt[0],2.95,dt[1]],lt.map(Dt=>Dt*.5),[0,-1,0])}if(f.kind!=="bank"){let[q,tt]=z(-1.1,.75);e.box(q,0,tt,4,.95,.7,N("#8a5a34"),I),e.box(q,.95,tt,4.1,.06,.8,N("#d9d2c4"),I);let lt={sweet:["#f0a52a","#e9e2d0","#d9742a","#c9b04a"],food:["#e8b53a","#c9542a","#efe6d0","#8fae49"],book:["#c0392b","#2f6fae","#2e8b57","#e0a21c"],gold:["#ffcf4a","#ffdf7a","#e8b030","#fff0b0"]}[f.kind].map(N);for(let dt=0;dt<9;dt++){let[ot,At]=z(-2.9+dt*.44,.75);if(f.kind==="book")for(let kt=0;kt<4;kt++)e.box(ot,1.01+kt*.07,At,.3,.06,.4,lt[(dt+kt)%4],I+(s()-.5)*.3);else for(let kt=0;kt<3;kt++)for(let Dt=0;Dt<3-kt;Dt++)e.ball(ot+(Dt-(2-kt)/2)*.13*D,1.08+kt*.11,At+(Dt-(2-kt)/2)*.13*L,.075,.065,.075,lt[dt%4],lt[dt%4],6,4)}}if(!f.old)return;let G=new Is;for(let q=0;q<10;q++){let tt=q%2?.42:1,lt=q/10*6.283;G[q?"lineTo":"moveTo"](Math.sin(lt)*tt,Math.cos(lt)*tt)}this.starG||(this.starG=new hr(G,{depth:.24,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1}).translate(0,0,-.12),this.starM=new we({color:16758812,emissive:16751104,emissiveIntensity:.55}));let K=new oe(this.starG,this.starM),[Q,at]=z(0,2.2);K.position.set(Q,6.6,at),K.scale.setScalar(.8),this.scene.add(K),this.stars.push(K)});{let f=this.golBoard;h(f.x,1.75,f.z,.66,.16,f.a,884,136)}let u=new Ae;u.setAttribute("position",new ue(a,3)),u.setAttribute("uv",new ue(o,2)),u.setIndex(l),u.computeVertexNormals();let d=jn(c);d.anisotropy=8,this.scene.add(new oe(u,new we({map:d,emissive:16777215,emissiveMap:d,emissiveIntensity:.28}))),this.addPlain(e,!0)}boards(t){let n=We.v?.5:1,s=this.places.filter(u=>!u.kind),r=Un(1024*n,2048*n,u=>{u.scale(n,n),s.forEach((f,p)=>{let m=p%4*256,g=Math.floor(p/4)*96;u.fillStyle="#0b5a3c",u.fillRect(m,g,256,96),u.strokeStyle="#fff",u.lineWidth=4,u.strokeRect(m+6,g+6,244,84),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle";let x=38;do u.font=`700 ${x--}px ${Qe}`;while(u.measureText(f.hi).width>226);u.fillText(f.hi,m+128,g+36),x=23;do u.font=`600 ${x--}px ${Qe}`;while(u.measureText(f.en).width>226);u.fillText(f.en,m+128,g+70)}),[["\u0939\u0949\u0930\u094D\u0928 \u0927\u0940\u0930\u0947 \u092C\u091C\u093E\u0935\u0935","\u0917\u093E\u092F \u0938\u0941\u0924\u0924 \u0939\u0947","#f7c62f","#3a1a10"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E \u0916\u093E\u0935\u0935","\u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E\u0935","#e4572e","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"],["Excel \u0932\u0947 \u0932\u0947\u092C\u0932 \u091B\u093E\u092A\u0935","belvoid.com/labels","#fff3dc","#8a2a16"],["\u092A\u0939\u093F\u0932\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F, \u20B9199","belvoid.com/website-kit","#234f3c","#ffe9a8"],["\u091B\u0924\u094D\u0924\u0940\u0938\u0917\u0922\u093C\u093F\u092F\u093E","\u0938\u092C\u0932\u0947 \u092C\u0922\u093C\u093F\u092F\u093E","#2d4b8e","#ffffff"]].forEach((f,p)=>{let m=p%3*341,g=1600+Math.floor(p/3)*190;u.fillStyle=f[2],u.fillRect(m,g,341,188),u.strokeStyle=f[3],u.lineWidth=5,u.strokeRect(m+10,g+10,321,168),u.fillStyle=f[3];let x=60;do u.font=`700 ${x--}px ${Qe}`;while(u.measureText(f[0]).width>290);u.fillText(f[0],m+170,g+72),x=34;do u.font=`600 ${x--}px ${Qe}`;while(u.measureText(f[1]).width>290);u.fillText(f[1],m+170,g+130)}),u.fillStyle="#f5c51c",u.fillRect(0,1984,700,40),u.fillStyle="#111",u.font=`700 30px ${Qe}`,u.fillText(this.reg.rail,350,2005),u.fillStyle="#f1e6cc",u.fillRect(700,1984,324,40),u.fillStyle="#7a2a18",u.font=`700 28px ${Qe}`,u.fillText("NIT \u0930\u093E\u092F\u092A\u0941\u0930",862,2005)}),a={p:[],uv:[],ix:[]},o=new re,l=N("#6c7378"),c=this.board=(u,d,f,p,m,g,x,{p:v,uv:S,ix:y}=a)=>{let w=Math.cos(g),M=Math.sin(g);for(let _ of[1,-1]){let b=v.length/3;for(let[R,E]of[[-1,0],[1,0],[1,1],[-1,1]])v.push(u+(w*R*p/2+M*.08)*_,d+E*m,f+(-M*R*p/2+w*.08)*_),S.push((x[0]+(R+1)/2*x[2])/1024,1-(x[1]+(1-E)*x[3])/2048);y.push(b,b+1,b+2,b,b+2,b+3)}};s.forEach((u,d)=>{for(let f of[1,-1]){let p=u.w/2+1.6,m=u.rx+u.dz*p*f+u.dx*9,g=u.rz-u.dx*p*f+u.dz*9;if(this.hit(m,g,.5)||this.inWater(m,g))continue;let x=Math.atan2(u.dx,u.dz);for(let v of[-1.2,1.2])o.cyl(m+Math.cos(x)*v,0,g-Math.sin(x)*v,.06,3.6,l,5);c(m,2.3,g,3.4,1.28,x,[d%4*256,Math.floor(d/4)*96,256,96]);break}});{let u=t[this.reg.stn],d=Math.atan2(u.dx,u.dz),[f,p]=[u.rx+u.dz*(u.w/2+5)*-1+u.dx*22,u.rz-u.dx*(u.w/2+5)*-1+u.dz*22];for(let m of[-3.2,3.2])o.box(f+Math.cos(d)*m,0,p-Math.sin(d)*m,.3,3.2,.3,l,d);c(f,1.6,p,8,1.5,d,[0,1984,700,40])}if(this.nitBoard){let u=this.nitBoard;c(u.x+Math.sin(u.a)*.85,6.55,u.z+Math.cos(u.a)*.85,9,1.35,u.a,[700,1984,324,40]),c(u.x-Math.sin(u.a)*.85,6.55,u.z-Math.cos(u.a)*.85,9,1.35,u.a,[700,1984,324,40])}let h=jn(r);h.anisotropy=8,this.boardMat=new we({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.12}),this.split(this.flatGeo(a),this.boardMat),this.addPlain(o,!0)}flatGeo({p:t,uv:e,ix:n}){let s=new Ae;return s.setAttribute("position",new ue(t,3)),s.setAttribute("uv",new ue(e,2)),s.setIndex(n),s.computeVertexNormals(),s}hoarding(t,e,n,s){let r=Math.floor(t.N/2)-1,a=(t.x[r]+t.x[r+1])/2,o=(t.z[r]+t.z[r+1])/2,l=Math.hypot(t.x[r+1]-t.x[r],t.z[r+1]-t.z[r])||1,c=(t.x[r+1]-t.x[r])/l,h=(t.z[r+1]-t.z[r])/l,u=t.w/2+6.5,d=a+h*u,f=o-c*u,p=N("#6c7378");if(!this.free(d,f,3,2)||this.byGate(d,f)||this.hit(d,f,9))return;let m=Math.atan2(-c,-h)+.25,g=t.id;for(let x of[-2.6,2.6])jy(e,d+Math.cos(m)*x,f-Math.sin(m)*x,p),n.solids.push(this.solid(d+Math.cos(m)*x,f-Math.sin(m)*x,.2));e.box(d,4.9,f,8.2,4.7,.1,p,m,1,1,!0),this.board(d,5,f,8,4.4,m,[g%3*341,1600+Math.floor(g%6/3)*190,341,188],s)}};var Qy=[["gol","\u0917\u094B\u0932 \u091A\u094C\u0915, DD \u0928\u0917\u0930","Gole Chowk, DD Nagar",81.60116,21.23673],["tanki","\u092A\u093E\u0928\u0940 \u091F\u0902\u0915\u0940, \u0938\u0947\u0915\u094D\u091F\u0930 1","Water Tank, Sector 1",81.5978,21.2337],["raipura","\u0930\u093E\u092F\u092A\u0941\u0930\u093E \u091A\u094C\u0915","Raipura Chowk",81.6021,21.2317],["nit","NIT \u0930\u093E\u092F\u092A\u0941\u0930","NIT Main Gate",81.60375,21.24805],["science","\u0938\u093E\u0907\u0902\u0938 \u0915\u0949\u0932\u0947\u091C","Science College",81.6016,21.2469],["nalanda","\u0928\u093E\u0932\u0902\u0926\u093E \u092A\u0930\u093F\u0938\u0930","Nalanda Parisar",81.6055,21.2466],["anupam","\u0905\u0928\u0941\u092A\u092E \u0917\u093E\u0930\u094D\u0921\u0928","Anupam Garden",81.6092,21.2442],["ashram","\u0906\u0936\u094D\u0930\u092E \u091A\u094C\u0915","Ashram Chowk",81.6215,21.2407],["tatya","\u0924\u093E\u0924\u094D\u092F\u093E\u092A\u093E\u0930\u093E \u091A\u094C\u0915","Tatyapara Chowk",81.6305,21.2407],["sharda","\u0936\u093E\u0930\u0926\u093E \u091A\u094C\u0915","Sharda Chowk",81.63435,21.24314],["jai","\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","Jaistambh Chowk",81.63562,21.24353],["ghadi","\u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Ghadi Chowk",81.6432,21.245],["gudi","\u0917\u094B\u0932 \u092C\u093E\u091C\u093C\u093E\u0930","Gol Bazar",81.6365,21.24],["budha","\u092C\u0942\u0922\u093C\u093E \u0924\u093E\u0932\u093E\u092C","Budha Talab",81.633,21.2351],["mahamaya","\u092E\u0939\u093E\u092E\u093E\u092F\u093E \u092E\u0902\u0926\u093F\u0930","Mahamaya Mandir",81.6286,21.2319],["station","\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928","Railway Station",81.6305,21.256],["fafadih","\u092B\u093E\u092B\u093E\u0921\u0940\u0939 \u091A\u094C\u0915","Fafadih Chowk",81.6361,21.2565],["mekahara","\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Ambedkar Hospital",81.6412,21.2487],["oxy","\u0911\u0915\u094D\u0938\u0940\u091C\u093C\u094B\u0928","Oxyzone Park",81.6452,21.2465],["raja","\u0930\u093E\u091C\u093E \u0924\u093E\u0932\u093E\u092C","Raja Talab",81.6528,21.247],["gandhi","\u0917\u093E\u0902\u0927\u0940 \u0909\u0926\u094D\u092F\u093E\u0928","Gandhi Udyan",81.653,21.2428],["katora","\u0915\u091F\u094B\u0930\u093E \u0924\u093E\u0932\u093E\u092C","Katora Talab",81.6547,21.2368],["marine","\u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E","Marine Drive, Telibandha",81.6592,21.2412],["kali","\u0915\u093E\u0932\u0940\u092C\u093E\u0921\u093C\u0940","Kalibadi",81.6385,21.2341]],tM=[["netaji","\u0928\u0947\u0924\u093E\u091C\u0940 \u0939\u094B\u091F\u0932","Netaji Hotel, Katora Talab",81.65115,21.23465,"1956 \u0932\u0947","#b3201c","#fff3d6","sweet"],["central","\u0938\u0947\u0902\u091F\u094D\u0930\u0932 \u092C\u0941\u0915 \u0939\u093E\u0909\u0938","Central Book House, Sadar Bazar",81.63268,21.23829,"1965 \u0932\u0947","#1f4f7f","#ffffff","book"],["girnar","\u0917\u093F\u0930\u0928\u093E\u0930 \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Girnar Restaurant, Jaistambh Chowk",81.63533,21.24373,"1971 \u0932\u0947","#17603a","#ffe9a8","food"],["mamta","\u092E\u0902\u091C\u0942 \u092E\u092E\u0924\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Manju Mamta Restaurant, MG Road",81.6338,21.24417,"1977 \u0932\u0947","#f6efe0","#a3195b","food"],["madhu","\u092E\u0927\u0941 \u0938\u094D\u0935\u0940\u091F\u094D\u0938","Madhu Sweets, opposite Raj Talkies",81.63643,21.24419,"40 \u0938\u093E\u0932 \u0932\u0947","#e8621d","#fff6d8","sweet"],["atj","\u0905\u0928\u094B\u092A\u091A\u0902\u0926 \u0924\u093F\u0932\u094B\u0915\u091A\u0902\u0926 \u091C\u094D\u0935\u0947\u0932\u0930\u094D\u0938","Anopchand Tilokchand Jewellers, Sadar Bazar",81.63349,21.23818,"60 \u0938\u093E\u0932 \u0932\u0947 \u091C\u093E\u0926\u093E","#3a1a10","#ffd27a","gold"]],eM=[["bikaner","\u092C\u0940\u0915\u093E\u0928\u0947\u0930","Bikaner, Gole Chowk",25,11,"\u092E\u093F\u0920\u093E\u0908, \u0928\u092E\u0915\u0940\u0928","#c22a1e","#fff3cf","sweet"],["ibank","\u0907\u0902\u0921\u093F\u092F\u0928 \u092C\u0948\u0902\u0915","Indian Bank, Gole Chowk",25,-1.5,"DD \u0928\u0917\u0930 \u0936\u093E\u0916\u093E","#f4f1e6","#1d3f7a","bank"]],nM=[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","City Center Mall, Pandri",81.64642,21.25488],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","Lalganga Shopping Mall, GE Road",81.63938,21.24493],["dmart","\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D Mart, DD Nagar side of Ring Road",81.59231,21.23561],["vishal1","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","Vishal Mega Mart, Guru Ghasidas Plaza",81.62506,21.24038,-1,0],["vishal2","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F, \u092A\u0902\u0921\u0930\u0940","Vishal Mega Mart, Pandri",81.65325,21.25676,1,0],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","Magneto The Mall",81.68421,21.24067],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","City Mall 36",81.68575,21.23645],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","Ambuja City Centre",81.68768,21.2753],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","Zora The Mall",81.71441,21.23849],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","Colors Mall",81.65655,21.21717],["gate","\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917 \u0930\u0926\u094D\u0926\u093E","Ring Road, way to Bhilai and Durg",81.5505,21.2542]],iM=[["radiant","\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","The Radiant Way School",81.59148,21.25177],["statue","\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u092E\u0942\u0930\u094D\u0924\u093F","Vivekananda statue, Budha Talab",81.6335,21.2327],["samta","\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","Samta Colony",81.62453,21.24614],["shankar","\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","Shankar Nagar",81.6632,21.2523],["brahman","\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","Brahmanpara",81.62727,21.23878],["telibandha","\u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E \u091A\u094C\u0915","Telibandha Chowk",81.6721,21.2381],["ram","\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","Shree Ram Mandir",81.67988,21.23727],["aiims","\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS Raipur",81.5795,21.2564],["tatibandh","\u091F\u093E\u091F\u0940\u092C\u0902\u0927 \u091A\u094C\u0915","Tatibandh Chowk",81.5706,21.2594],["devendra","\u0926\u0947\u0935\u0947\u0902\u0926\u094D\u0930 \u0928\u0917\u0930","Devendra Nagar",81.64993,21.25795],["mowa","\u092E\u094B\u0935\u093E","Mowa",81.6743,21.2691],["gudhiyari","\u092D\u093E\u0930\u0924 \u092E\u093E\u0924\u093E \u091A\u094C\u0915, \u0917\u0941\u0922\u093C\u093F\u092F\u093E\u0930\u0940","Bharat Mata Chowk, Gudhiyari",81.62019,21.26078],["pachpedi","\u092A\u091A\u092A\u0947\u0921\u093C\u0940 \u0928\u093E\u0915\u093E","Pachpedi Naka",81.6498,21.2212],["bhatagaon","\u092D\u093E\u091F\u093E\u0917\u093E\u0902\u0935 \u091A\u094C\u0915","Bhatagaon",81.6207,21.2189],["mahadev","\u092E\u0939\u093E\u0926\u0947\u0935 \u0918\u093E\u091F","Mahadev Ghat",81.59182,21.21915],["energy","\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","Energy Park",81.69679,21.21403],["airport","\u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","Swami Vivekananda Airport",81.74026,21.18591],["khamtarai","\u0916\u092E\u0924\u0930\u093E\u0908","Khamtarai",81.6365,21.2835]],sM=[["civic","\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930","Civic Centre, Bhilai",81.34248,21.18689],["globe","\u0917\u094D\u0932\u094B\u092C \u091A\u094C\u0915","Globe Chowk",81.33879,21.18744],["jayanti","\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","Jayanti Stadium",81.34435,21.17925],["maitri","\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","Maitri Bagh Zoo",81.35313,21.17408],["bsp","\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","Bhilai Steel Plant, main gate",81.38462,21.19555],["equip","\u0907\u0915\u094D\u0935\u093F\u092A\u092E\u0947\u0902\u091F \u091A\u094C\u0915","Equipment Chowk",81.37796,21.2018],["power","\u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938","Power House",81.37586,21.2082],["khursipar","\u0916\u0941\u0930\u094D\u0938\u0940\u092A\u093E\u0930","Khursipar",81.40097,21.20771],["supela","\u0938\u0941\u092A\u0947\u0932\u093E \u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Supela Ghadi Chowk",81.34962,21.20641],["akash","\u0906\u0915\u093E\u0936 \u0917\u0902\u0917\u093E","Akash Ganga, Supela",81.35062,21.20536],["nehru","\u0928\u0947\u0939\u0930\u0942 \u0928\u0917\u0930","Nehru Nagar",81.32673,21.20658],["bhstn","\u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u0938\u094D\u091F\u0947\u0936\u0928","Bhilai Nagar Station",81.33485,21.20107],["sector9","\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Sector 9 Hospital",81.3163,21.18837],["risali","\u0930\u093F\u0938\u093E\u0932\u0940","Risali",81.33566,21.15858],["hudco","\u0939\u0941\u0921\u0915\u094B","Hudco",81.30801,21.1865],["bit","BIT \u0926\u0941\u0930\u094D\u0917","BIT Durg",81.2988,21.1924],["durg","\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928","Durg Junction",81.29187,21.19998],["busdurg","\u0926\u0941\u0930\u094D\u0917 \u092C\u0938 \u0938\u094D\u091F\u0948\u0902\u0921","Durg Bus Stand",81.28263,21.18674],["gandhid","\u0917\u093E\u0902\u0927\u0940 \u091A\u094C\u0915, \u0926\u0941\u0930\u094D\u0917","Gandhi Chowk, Durg",81.27551,21.18789],["rungta","\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","Rungta University",81.3463,21.23419],["csvtu","CSVTU \u092D\u093F\u0932\u093E\u0908","CSVTU, Newai",81.36945,21.1361],["iit","IIT \u092D\u093F\u0932\u093E\u0908","IIT Bhilai",81.318,21.2446]],rM=[["surya","\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","Surya Treasure Island Mall",81.32287,21.21864],["gate","\u0930\u0907\u092A\u0941\u0930 \u0930\u0926\u094D\u0926\u093E","Way to Raipur",81.4175,21.2061]],Ao={raipur:{id:"raipur",dir:"",size:[68e3,1761e3,1133e3],hi:"\u0930\u0907\u092A\u0941\u0930",en:"Raipur",to:"bhilai",hub:"gol",stn:"station",rail:"\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928  RAIPUR JN",hosp:"mekahara",hospHi:"\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Ambedkar Hospital",taxi:"station",race:["jai","ghadi","gandhi","marine"],raceHi:"\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",bus:["station","fafadih","sharda","jai","ghadi","oxy","gandhi","marine"],busHi:"\u091F\u0947\u0938\u0928 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",busEn:"station to Marine Drive",gate:["\u092D\u093F\u0932\u093E\u0908 - \u0926\u0941\u0930\u094D\u0917","BHILAI - DURG"],places:Qy,more:iM,shops:tM,local:eM,big:nM},bhilai:{id:"bhilai",dir:"bhilai/",size:[111e3,1516e3,989e3],hi:"\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917",en:"Bhilai-Durg",to:"raipur",hub:"civic",stn:"durg",rail:"\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928  DURG JN",hosp:"sector9",hospHi:"\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Sector 9 Hospital",taxi:"civic",race:["jayanti","civic","globe","bhstn"],raceHi:"\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E \u0932\u0947 \u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u091F\u0947\u0938\u0928",bus:["durg","bit","hudco","sector9","globe","civic","supela","power"],busHi:"\u0926\u0941\u0930\u094D\u0917 \u091F\u0947\u0938\u0928 \u0932\u0947 \u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938",busEn:"Durg station to Power House",gate:["\u0930\u0907\u092A\u0941\u0930","RAIPUR"],places:sM,more:[],shops:[],local:[],big:rM}};var ze=(i,t,e)=>Math.max(t,Math.min(e,i)),ti=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var ch=class{constructor(t,e,n){this.w=t,this.scene=e,this.x=this.z=this.y=this.h=this.vx=this.vz=this.vy=0,this.steer=0,this.onFoot=!1,this.roll=this.pitch=0,this.root=new Ln,this.body=new Ln,this.root.add(this.body),e.add(this.root),this.mat=t.q.shine?new fr({vertexColors:!0,roughness:.34,metalness:.15,envMapIntensity:1}):new we({vertexColors:!0}),this.brake={value:0},ds(this.mat,{glow:!0,brake:this.brake}),this.shadow=t.q.shadow>0,this.walkMat=sh(),this.man=new oe(Qc("shirt"),this.walkMat.m),this.man.customDepthMaterial=this.walkMat.depth,this.man.visible=!1,this.man.castShadow=!0,e.add(this.man),this.phase=0,this.hero="m",this.setHero("m"),this.setVehicle("car","#c5342b")}setHero(t){this.hero=t;let e=Qc(t==="f"?"kurti":"shirt"),n=e.attributes.color,s=N(Rf[t]);for(let r=0;r<n.count;r++)n.getX(r)>.98&&n.getY(r)>.98&&n.getZ(r)>.98&&n.setXYZ(r,...s);this.man.geometry.dispose(),this.man.geometry=e,this.rider&&this.setVehicle(this.type,this.col)}setVehicle(t,e){this.type=t,this.col=e;let n=this.S=Ce[t];this.shell?.dispose(),this.body.clear(),this.root.children.filter(l=>l!==this.body).forEach(l=>this.root.remove(l)),this.wheels=[];let s=So(t,!1).clone(),r=s.attributes.color,a=N(e);for(let l=0;l<r.count;l++)r.getX(l)>.98&&r.getY(l)>.98&&r.getZ(l)>.98&&r.setXYZ(l,...a);this.shell=s;let o=new oe(s,this.mat);if(o.castShadow=!0,this.body.add(o),t!=="bus"&&t!=="truck"&&t!=="cycle"){let l={car:.58,suv:.59,police:.59,ambulance:.5,auto:.62,bike:.72,jeep:.44}[t];for(let c of t==="bike"||t==="auto"?[-1]:[1,-1]){let h=new oe(new pn(t==="bike"?.26:.5,.13),aM());h.position.set(0,l,c*(n.hl+(t==="jeep"?.08:t==="auto"?.04:t==="bike"?.06:.035))),h.rotation.y=c<0?Math.PI:0,this.body.add(h)}}if(this.rider=Af[t]?new ih(t,this.w.plain,this.shadow,this.hero):null,this.rider&&(this.body.add(this.rider.g),this.rider.update(1,{vf:0})),this.guest=null,t==="auto"&&(this.guest=new oe(Wm(),this.w.plain),this.guest.visible=!1,this.body.add(this.guest)),t!=="truck"){let l=Nm(n.r,t==="cycle"?.045:t==="bike"?.11:t==="bus"?.26:t==="auto"?.14:.2),c=t==="cycle"?[[0,.56],[0,-.52]]:t==="bike"?[[0,.68],[0,-.62]]:t==="auto"?[[0,1.02],[.56,-.95],[-.56,-.95]]:t==="bus"?[[1.06,3.1],[-1.06,3.1],[1.06,-2.9],[-1.06,-2.9]]:[[n.track,n.wb/2],[-n.track,n.wb/2],[n.track,-n.wb/2],[-n.track,-n.wb/2]];for(let[h,u]of c){let d=new Ln,f=new oe(l,this.w.plain);d.position.set(h,n.r,u),d.add(f),d.front=u>0,this.root.add(d),this.wheels.push(d),f.castShadow=!0}}}get speed(){return Math.hypot(this.vx,this.vz)}put(t,e,n,s=0){Object.assign(this,{x:t,z:e,h:n,y:s,vx:0,vz:0,vy:0,steer:0,yr:0,vf0:0,pv:0,rv:0,hv:0,roll:0,pitch:0,heave:0,lean:0}),this.w.height(t,e,s)}step(t,e,n){this.onFoot?this.walk(t,e):this.drive(t,e,n)}drive(t,e,n){let s=this.S,r=Math.sin(this.h),a=Math.cos(this.h),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r,c=this.y>this.gy+.25,h=Math.min(.62,9.5*s.wb/(o*o+4)+.035),u=e.steer*h;this.steer+=ze(u-this.steer,-3.4*t,3.4*t)*(Math.abs(u)<Math.abs(this.steer)?1.7:1),this.road=this.w.nearest(this.x,this.z,16,9,this.y);let d=!this.road||this.road.d>this.road.e.w/2+1.4,f=s.top*(d?.5:1);if(c)this.slip=0;else{e.gas>0&&(o+=(o<0?16:s.acc*(1-Math.max(0,o)/f))*e.gas*t),e.brake>0&&(o+=(o>.4?-19:o>-8?-s.acc*.7:0)*e.brake*t),e.gas<=0&&e.brake<=0&&(o-=Math.sign(o)*Math.min(Math.abs(o),(1.6+Math.abs(o)*.1)*t)),o>f&&(o-=(o-f)*2*t),e.hand&&(o-=Math.sign(o)*Math.min(Math.abs(o),5.5*t));let R=e.hand&&Math.abs(o)>5,E=R?1.5:Math.abs(l)>3.4?s.grip*.42:s.grip;l*=Math.exp(-E*t);let I=o*Math.tan(this.steer)/s.wb;R&&(I=I*1.45+e.steer*.55*Math.sign(o)),I=ze(I,-2.5,2.5),this.yr=(this.yr||0)+(I-(this.yr||0))*Math.min(1,t*11),this.h=ti(this.h+this.yr*t),this.slip=Math.abs(l)>2.6||R&&Math.abs(this.steer)>.05?Math.min(1,Math.abs(l)/6+.25):0}let p=Math.sin(this.h),m=Math.cos(this.h),g=r*o+a*l,x=a*o-r*l;o=g*p+x*m,l=g*m-x*p;let v=(this.yr||0)*o;this.vx=p*o+m*l,this.vz=m*o-p*l;let S=this.x,y=this.z;this.x+=this.vx*t,this.z+=this.vz*t,this.vf=o,this.collide(s,n,S,y),this.ground(t,S,y);let w=Math.min(1,t*8),M=this.type==="bike"||this.type==="cycle";this.spin=(this.spin||0)+o*t/s.r,this.springs(t,o,M?0:v,d),this.lean=(this.lean||0)+(M?ze(-v*.055,-.62,.62)-(this.lean||0):-(this.lean||0))*w,this.brake.value+=((e.brake>0&&o>.5?1:0)-this.brake.value)*Math.min(1,t*14),this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.h,0);let _=(this.w.height(this.x+p*1.4,this.z+m*1.4,this.y+.2)-this.w.height(this.x-p*1.4,this.z-m*1.4,this.y+.2))/2.8;this.tilt=(this.tilt||0)+(ze(-Math.atan(_),-.12,.12)-(this.tilt||0))*w,this.root.rotateX(this.tilt);let b=M?this.lean:0;this.body.rotation.set(this.pitch,0,M?b:this.roll),this.body.position.y=this.heave;for(let R of this.wheels)R.x0??=R.position.x,R.rotation.set(0,R.front?this.steer*1.1:0,b),M&&(R.position.x=-Math.sin(b)*s.r,R.position.y=Math.cos(b)*s.r),R.children[0].rotation.x=this.spin;this.rider?.update(t,this),this.off=d}springs(t,e,n,s){let r={bus:1.5,truck:1.4,auto:1.9,jeep:1.7,suv:1.25,police:1,ambulance:1.35,bike:.9,cycle:.3}[this.type]||1,a=ze((e-(this.vf0??e))/t,-24,14);this.vf0=e,this.ax=(this.ax||0)+(a-(this.ax||0))*Math.min(1,t*12);let o=95/r,l=6.2/Math.sqrt(r),c=Math.min(1,Math.abs(e)/14),h=this.spin*.33,u=(Math.sin(h*1.9)+Math.sin(h*4.7+1))*c*(s?1.5:.22),d=Math.sin(h*2.6+2)*c*(s?1.3:.16),f=this.type==="cycle"?0:Math.sin(this.hum=(this.hum||0)+t*75)*(1-c)*.04;this.pv=(this.pv||0)+((-this.ax*.0036*r-this.pitch)*o+u*.8-(this.pv||0)*l)*t,this.rv=(this.rv||0)+((n*.0085*r-this.roll)*o+d*1.1+f-(this.rv||0)*l)*t,this.heave||=0,this.hv=(this.hv||0)+(-this.heave*o+u*2+f-(this.hv||0)*l)*t,this.pitch=ze(this.pitch+this.pv*t,-.11,.11),this.roll=ze(this.roll+this.rv*t,-.17,.17),this.heave=ze(this.heave+this.hv*t,-.09,.12)}collide(t,e,n,s){let r=Math.max(1,Math.round(t.hl/t.hw)),a=Math.sin(this.h),o=Math.cos(this.h);for(let h=0;h<2;h++)for(let u=0;u<=r;u++){let d=(u/r*2-1)*(t.hl-t.hw*.9),f=this.w.hit(this.x+a*d,this.z+o*d,t.hw,this.y);if(!f)continue;this.x+=f[0]*f[2],this.z+=f[1]*f[2];let p=this.vx*f[0]+this.vz*f[1];if(p<0){this.vx-=f[0]*p*1.25,this.vz-=f[1]*p*1.25;let m=Math.min(1,-p*.05);if(this.vx*=1-m,this.vz*=1-m,this.yr=(this.yr||0)+ze((f[0]*o-f[1]*a)*Math.sign(d)*-p*.05,-1,1),-p>2.2){let g=Math.min(1.6,-p*.13);this.pv=(this.pv||0)+(f[0]*a+f[1]*o)*-g,this.rv=(this.rv||0)+(f[0]*o-f[1]*a)*g,this.hv=(this.hv||0)+g*.5,e.crash?.(-p,f[3])}}}this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=n,this.z=s,this.speed>3&&e.crash?.(4,"water"),this.vx*=-.35,this.vz*=-.35);let l=this.w.hx-8,c=this.w.hz-8;(Math.abs(this.x)>l||Math.abs(this.z)>c)&&(this.x=ze(this.x,-l,l),this.z=ze(this.z,-c,c),this.vx*=.8,this.vz*=.8,e.edge?.())}ground(t,e,n){let s=this.w.height(this.x,this.z,this.y);if(this.y>1.2&&s<this.y-1.2&&!this.vy){let r=this.w.nearest(e,n,14,9,this.y);if(r&&r.y>.6){let a=Math.max(0,r.e.w/2-1),o=r.d||1;this.x=r.x+(e-r.x)/o*Math.min(o,a),this.z=r.z+(n-r.z)/o*Math.min(o,a);let l=this.vx*r.dx+this.vz*r.dz;this.vx=r.dx*l*.97,this.vz=r.dz*l*.97,s=this.w.height(this.x,this.z,this.y)}}this.gy=s,this.y>s+.3?(this.vy=(this.vy||0)-22*t,this.y=Math.max(s,this.y+this.vy*t),this.y===s&&(this.hv=Math.max(-1.4,this.vy*.16),this.vy=0)):(this.vy=0,this.y+=(s-this.y)*Math.min(1,t*16))}walk(t,e){this.h=ti(this.h+e.steer*2.6*t);let n=e.gas>0?e.hand?7.2:4.6:e.brake>0?-2:0;this.wv=(this.wv||0)+(n-(this.wv||0))*Math.min(1,t*9);let s=this.x,r=this.z;this.vx=Math.sin(this.h)*this.wv,this.vz=Math.cos(this.h)*this.wv,this.x+=this.vx*t,this.z+=this.vz*t;let a=this.w.hit(this.x,this.z,.35,this.y);a&&(this.x+=a[0]*a[2],this.z+=a[1]*a[2]),this.road=this.w.nearest(this.x,this.z,16,9,this.y),this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=s,this.z=r),this.ground(t,s,r),this.slip=0,this.vf=this.wv;let o=Math.abs(this.wv);this.phase+=this.wv*t*(3.5-Math.min(1.5,o*.3)),this.idle=o>.3?0:(this.idle||0)+t,this.walkMat.u.act.value.set(this.phase,o<.15?0:Math.min(1.5,.55+o*.16),this.idle>1.5?1:0),this.man.position.set(this.x,this.y+.12,this.z),this.man.rotation.y=this.h}exit(){this.onFoot=!0;let t=this.S.hw+.7,e=this.x-Math.cos(this.h)*t,n=this.z+Math.sin(this.h)*t;this.w.hit(e,n,.4)&&(e=this.x+Math.cos(this.h)*t,n=this.z-Math.sin(this.h)*t),this.left={t:this.type,c:this.col,x:this.x,z:this.z,h:this.h,y:this.y},this.x=e,this.z=n,this.vx=this.vz=this.wv=0,this.man.visible=!0}enter(t,e,n,s,r,a){this.onFoot=!1,this.man.visible=!1,this.root.visible=!0,this.setVehicle(t,e),this.put(n,s,r,a)}},Df;function aM(){return Df||(Df=new we({map:jn(Un(256,64,i=>{i.fillStyle="#fff",i.fillRect(0,0,256,64),i.strokeStyle=i.fillStyle="#111",i.lineWidth=5,i.strokeRect(4,4,248,56),i.font="700 40px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("CG04 R 0001",128,35)}))})),Df}var Ym=["car","bike","auto","bike","car","suv","auto","bike","bus","truck","car","auto","jeep","cycle","bike","cycle"],hh=class{constructor(t,e,n){this.w=t,this.q=n,this.a=[],this.M={},this.cops=[];for(let c of Object.keys(Ce)){let h=new rn(So(c,!0),t.shiny,c==="police"?4:n.traffic);h.setColorAt(0,new Ut(1,1,1)),h.frustumCulled=!1,h.count=0,h.castShadow=n.shadow>0,e.add(h),this.M[c]=h}let s=sh(!0),r=sh(!0,!0);this.P=["shirt","kurta","sari","dog"].map(c=>{let h=c==="dog"?r:s,u=c==="dog"?Vm():Qc(c),d=new rn(u,h.m,n.peds+14);return d.act=new ar(new Float32Array((n.peds+14)*3),3),u.setAttribute("act",d.act),d.customDepthMaterial=h.depth,d.setColorAt(0,new Ut(1,1,1)),d.frustumCulled=!1,d.count=0,d.castShadow=n.shadow>0,e.add(d),d}),this.peds=[];let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,6,32,32,32);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.6,"rgba(0,0,0,.4)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,64,64),this.sh=new rn(new pn(1,1).rotateX(-Math.PI/2),new xn({map:new qi(a),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n.traffic+10),this.sh.frustumCulled=!1,this.sh.renderOrder=1,e.add(this.sh),this.li=new rn(new pn(1,1).rotateX(-Math.PI/2),new xn({map:oM(),transparent:!0,blending:Mi,depthWrite:!1,fog:!1,opacity:.55}),n.traffic+6),this.li.frustumCulled=!1,this.li.renderOrder=2,e.add(this.li),this.o=new Fe,this.o.rotation.order="YXZ",this.c=new Ut,this.copT=0}path(t,e,n,s){n=ze(n,0,t.len);let r=e>0?n:t.len-n,a=0;for(;a<t.N-2&&t.s[a+1]<r;)a++;let o=t.s[a+1]-t.s[a]||1,l=ze((r-t.s[a])/o,0,1),c=(t.x[a+1]-t.x[a])/o*e,h=(t.z[a+1]-t.z[a])/o*e;return[t.x[a]+(t.x[a+1]-t.x[a])*l+h*s,t.z[a]+(t.z[a+1]-t.z[a])*l-c*s,c,h,t.y[a]+(t.y[a+1]-t.y[a])*l]}lane(t,e){let n=Ce[e].hw;return e==="cycle"?t.w/2-.75:t.o?(Math.random()-.35)*(t.w/2-n-.5)*1.1:ze(t.w/4+(Math.random()-.3)*.8,.2,t.w/2-n)}spawn(t,e){for(let n=0;n<14;n++){let s=Math.random()*6.283,r=e?25+Math.random()*200:120+Math.random()*130,a=t.x+Math.sin(s)*r,o=t.z+Math.cos(s)*r;if(!e&&Math.cos(s-this.camH)>.55&&r<190)continue;let l=this.w.nearest(a,o,60,Math.random()<.75?3:5)||this.w.nearest(a,o,40,5);if(!l||l.e.shut||l.e.len<14||l.e.w<4.7||Math.hypot(l.x-t.x,l.z-t.z)<(e?28:70)||this.a.some(m=>Math.hypot(m.x-l.x,m.z-l.z)<13))continue;let c=Ym[Math.random()*Ym.length|0];l.e.k>3&&(c==="bus"||c==="truck")&&(c="bike"),c==="cycle"&&l.e.k<2&&(c="bike");let h=l.e.o||Math.random()<.5?1:-1,u=h>0?l.s:l.e.len-l.s,d=this.lane(l.e,c),f=this.path(l.e,h,u,d),p=Ce[c].cols;return{t:c,c:p[Math.random()*p.length|0],e:l.e,dir:h,s:u,off:d,x:f[0],z:f[1],y:f[4],h:Math.atan2(f[2],f[3]),v:4,vm:.75+Math.random()*.45,stun:0,block:0,kx:0,kz:0}}return null}next(t){let e=this.w.nodes[t.dir>0?t.e.b:t.e.a],n=this.w.dirAt(t.e,e),s=t.t==="bus"||t.t==="truck",r=null,a=-1e9;for(let o of e.e){if(o===t.e)continue;let l=this.w.nodes[o.a]===e?1:-1;if(o.o&&l<0||o.w<4.5||o.shut)continue;let c=this.w.dirAt(o,e),h=-(c[0]*n[0]+c[1]*n[1]);if(h<-.75)continue;let u=h*1.4-Math.abs(o.k-Math.min(t.e.k,3))*.5-(s&&o.k>3?6:0)-(o.len<9&&o.k>3?2:0)+Math.random()*1.7;u>a&&(a=u,r=[o,l])}if(!r){if(t.e.o)return!1;r=[t.e,-t.dir]}return t.e=r[0],t.dir=r[1],t.s=0,t.off=this.lane(t.e,t.t),!0}update(t,e,n,s,r){this.camH=s;let a=this.a,o=e.speed;if(a.length<this.q.traffic){let l=this.spawn(e,this.fresh>0);l&&a.push(l),this.fresh>0&&this.fresh--}for(let l=a.length-1;l>=0;l--){let c=a[l],h=Ce[c.t],u=Math.hypot(c.x-e.x,c.z-e.z);if(u>290||c.block>9&&u>60){a.splice(l,1);continue}let d=Math.sin(c.h),f=Math.cos(c.h),p=Math.min(h.top*.62,[15,13,11,9.5,7,6][c.e.k])*c.vm,m=c.e.len-c.s;m<14&&(p=Math.min(p,5+m*.35));{let b=c.e.sg?.[c.dir>0?1:0];c.wait=0,b&&m<34&&m>b.back+h.hl-1.5&&this.lights.state(b)<2&&(m-b.back-h.hl>c.v*.55||c.v<3)&&(c.wait=1,p=Math.min(p,Math.max(0,(m-b.back-h.hl-.3)*.75)))}let g=1e9,x=null,v=(b,R,E,I)=>{let D=b-c.x,L=R-c.z,z=D*d+L*f,W=Math.abs(D*f-L*d);if(z>0&&z<24&&W<h.hw+E+.25){let X=z-h.hl-E;X<g&&(g=X,x=I)}};for(let b of a)if(b!==c&&Math.abs(b.y-c.y)<2){if(Math.cos(b.h-c.h)<-.3&&Math.hypot(b.x-c.x,b.z-c.z)<12&&l<a.indexOf(b))continue;v(b.x,b.z,Ce[b.t].hw+(Math.cos(b.h-c.h)>.7?Ce[b.t].hl*.8:0),b)}if(Math.abs(e.y-c.y)<2&&v(e.x,e.z,e.onFoot?.5:e.S.hw+.5,e),u<90)for(let b of this.w.solids.get(Math.floor((c.x+d*5)/25)*4096+Math.floor((c.z+f*5)/25))||[])b[3]==="cow"&&v(b[0],b[1],.7,"cow");if(g<16&&(p=Math.min(p,Math.max(0,(g-1.6)*1.1))),c.stun>0&&(c.stun-=t,p=0),x?.wait&&g<5&&(c.wait=1),g<4&&c.v<.6&&!c.wait?(c.block+=t,x===e&&!c.honk&&c.block>1.4&&(c.honk=1,n.honk?.(c,u)),c.block>4&&x!==e&&(c.off+=(Math.random()-.5)*2,c.s+=.6,c.block>6&&(c.block=2),(u>30||x==="cow")&&(c.x+=d*.8*t,c.z+=f*.8*t,p=Math.max(p,1.4)))):(c.block=0,g>8&&(c.honk=0)),x&&g<13&&m>22&&h.hl<3&&x.x!==void 0&&(x===e?e.speed<2&&!e.onFoot:x.v<5&&!x.wait&&!x.stun)){let b=(x.x-c.x)*f-(x.z-c.z)*d,R=h.hw+(x===e?e.S:Ce[x.t]).hw+.55,E=c.e.w/2-h.hw-.1,I=c.e.o?-E:h.hw+.1,D=c.off+b-R,L=c.off+b+R,z=D>=I-.3?D:L<=E+.3?L:null;z!==null&&Math.abs(z-c.off)>.05&&Math.abs(b)<R&&(c.off+=ze(z-c.off,-1.5*t,1.5*t),g<3&&(p=Math.max(p,1.2)),g<.8&&(p=Math.min(p,.5)))}if(c.v+=ze(p-c.v,-13*t,h.acc*.5*t),c.s+=c.v*t,c.s>=c.e.len&&!this.next(c)){a.splice(l,1);continue}e.type==="ambulance"&&!e.onFoot&&u<34&&(c.off+=(Math.max(c.off,c.e.w/2-h.hw*.7)-c.off)*Math.min(1,t*1.6),c.v=Math.min(c.v,5));let S=this.path(c.e,c.dir,c.s,c.off),y=this.path(c.e,c.dir,c.s+3+c.v*.35,c.off),w=Math.min(1,t*(1.5+c.v*.35)),M=c.x,_=c.z;if(c.x+=(S[0]-c.x)*w+S[2]*c.v*t*(1-w),c.z+=(S[1]-c.z)*w+S[3]*c.v*t*(1-w),c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=Math.exp(-3*t),c.kz*=Math.exp(-3*t),c.y+=(S[4]-c.y)*Math.min(1,t*6),c.v>.3){let b=c.x-M,R=c.z-_,E=Math.hypot(b,R)>.004?Math.atan2(b*.5+(y[0]-c.x)*.5*c.v*t/4,R*.5+(y[1]-c.z)*.5*c.v*t/4):c.h;c.h=ti(c.h+ze(ti(E-c.h),-2.6*t,2.6*t))}!e.onFoot&&Math.abs(e.y-c.y)<2&&u<9&&this.bump(e,c,h,n)}this.police(t,e,n,r),this.people(t,e,n,o);for(let l of a)this.sway(l,t);for(let l of this.cops)this.sway(l,t);this.draw(e)}sway(t,e){let n=t.t==="bike"||t.t==="cycle",s=ti(t.h-(t.h0??t.h))/e,r=(t.v-(t.v0??t.v))/e,a=Math.min(1,e*6);t.h0=t.h,t.v0=t.v,t.roll=(t.roll||0)+(ze(s*t.v*(n?-.07:.011),n?-.42:-.1,n?.42:.1)-(t.roll||0))*a,t.pitch=(t.pitch||0)+(ze(-r*.006,-.05,.06)-(t.pitch||0))*a}bump(t,e,n,s){let r=[Math.sin(t.h),Math.cos(t.h)],a=[Math.sin(e.h),Math.cos(e.h)],o=t.S.hw*1.02,l=n.hw*1.02,c=t.S.hl-o*.9,h=n.hl-l*.9;for(let u of[-1,0,1])for(let d of n.hl>3?[-1,-.5,0,.5,1]:[-1,0,1]){let f=t.x+r[0]*c*u-e.x-a[0]*h*d,p=t.z+r[1]*c*u-e.z-a[1]*h*d,m=Math.hypot(f,p)||.01,g=o+l-m;if(g<=0)continue;let x=f/m,v=p/m,S=n.hl>3||e.cop?.85:n.hw<.5?.25:.55;t.x+=x*g*S,t.z+=v*g*S,e.cop||(e.x-=x*g*(1-S),e.z-=v*g*(1-S));let y=(t.vx-a[0]*e.v)*x+(t.vz-a[1]*e.v)*v;y<0&&(t.vx-=x*y*S*1.15,t.vz-=v*y*S*1.15,e.kx=(e.kx||0)+x*y*(1-S)*1.6,e.kz=(e.kz||0)+v*y*(1-S)*1.6,y<-2.5&&(e.stun=1.6,e.v*=.3,s.crash?.(-y,e.cop?"police":"vehicle",e)))}}police(t,e,n,s){let r=e.heat>=3?3:e.heat>=2?2:e.heat>=1?1:0;if(this.copT-=t,this.cops.length<r&&this.copT<=0){let o=Math.random()*6.283,l=this.w.nearest(e.x+Math.sin(o)*130,e.z+Math.cos(o)*130,70,5);l&&Math.hypot(l.x-e.x,l.z-e.z)>60?(this.cops.push({cop:1,x:l.x,z:l.z,y:l.y,h:Math.atan2(l.dx,l.dz),v:6,t:"police",c:"#f4f5f7",route:null,rt:0,off:0}),this.copT=3,n.siren?.()):this.copT=.4}!r&&this.cops.length&&this.cops.every(o=>Math.hypot(o.x-e.x,o.z-e.z)>60)&&(this.cops.length=0);let a=1e9;for(let o=this.cops.length-1;o>=0;o--){let l=this.cops[o],c=Math.hypot(e.x-l.x,e.z-l.z),h=Ce.police;if(a=Math.min(a,c),c>330){this.cops.splice(o,1),this.copT=4;continue}let u=e.x+e.vx*.4,d=e.z+e.vz*.4;if(l.rt-=t,r&&c>26){l.rt<=0&&(l.route=this.route(l.x,l.z,e.x,e.z,l.y),l.ri=0,l.rt=1.6+Math.random()*.6);let x=l.route;if(x&&x.length>2){for(;l.ri<x.length-1&&Math.hypot(x[l.ri][0]-l.x,x[l.ri][1]-l.z)<7+l.v*.3;)l.ri++;u=x[l.ri][0],d=x[l.ri][1]}}let f=ti(Math.atan2(u-l.x,d-l.z)-l.h),p=r?Math.min(h.top*.92,9+c*.35+e.speed*.9):5;Math.abs(f)>.5&&(p=Math.min(p,9)),c<9&&(p=Math.min(p,e.speed+1.5)),r||(f=0),l.back>0&&(l.back-=t,p=-5,f=-f),l.v+=ze(p-l.v,-16*t,h.acc*t),l.h=ti(l.h+ze(f*3,-2.1,2.1)*t*ze(Math.abs(l.v)/5,0,1)*Math.sign(l.v||1));let m=l.x,g=l.z;l.x+=Math.sin(l.h)*l.v*t,l.z+=Math.cos(l.h)*l.v*t;for(let x of[-1.2,1.2]){let v=this.w.hit(l.x+Math.sin(l.h)*x,l.z+Math.cos(l.h)*x,.85,l.y);v&&(l.x+=v[0]*v[2],l.z+=v[1]*v[2],l.v*=.93)}Math.hypot(l.x-m,l.z-g)<.25*Math.abs(l.v)*t+.002&&c>8?(l.stuck=(l.stuck||0)+t,l.stuck>.8&&(l.back=1.1,l.stuck=0)):l.stuck=0,l.y+=(this.w.height(l.x,l.z,l.y+.4)-l.y)*Math.min(1,t*10);for(let x of this.cops)if(x!==l){let v=l.x-x.x,S=l.z-x.z,y=Math.hypot(v,S);y<3&&y>.01&&(l.x+=v/y*(3-y)*.5,l.z+=S/y*(3-y)*.5)}!e.onFoot&&c<9&&Math.abs(e.y-l.y)<2&&this.bump(e,l,h,{crash:(x,v)=>n.crash?.(x*.5,"police")})}this.copD=a}route(t,e,n,s,r=0){let a=this.w,o=a.nearest(t,e,120,9,r)||a.nearest(t,e,200),l=a.nearest(n,s,120);if(!o||!l)return null;let c=new Map,h=new Map,u=[],d=(b,R)=>{let E=u.length;for(u.push([b,R]);E;){let I=E-1>>1;if(u[I][0]<=b)break;u[E]=u[I],E=I}u[E]=[b,R]},f=()=>{let b=u[0],R=u.pop();if(u.length){let E=0;for(;;){let I=E*2+1;if(I>=u.length||(I+1<u.length&&u[I+1][0]<u[I][0]&&I++,u[I][0]>=R[0]))break;u[E]=u[I],E=I}u[E]=R}return b},p=b=>Math.hypot(a.nodes[b].x-l.x,a.nodes[b].z-l.z),m=(b,R)=>{R<(c.get(b)??1e9)&&(c.set(b,R),h.set(b,null),d(R+p(b),b))};m(o.e.b,o.e.len-o.s),o.e.o||m(o.e.a,o.s);let g=new Set,x=null,v=l.e.a,S=l.e.o?-1:l.e.b,y=0;if(o.e===l.e&&(!o.e.o||l.s>o.s))return this.cut(o.e,o.s,l.s);for(;u.length&&y++<4e4;){let[,b]=f();if(g.has(b))continue;if(g.add(b),b===v||b===S){x=b;break}let R=c.get(b);for(let E of a.nodes[b].e){let I=E.a===b;if(!I&&E.o)continue;let D=I?E.b:E.a,L=R+E.len*[1,1,1.05,1.1,1.4,1.7][E.k];L<(c.get(D)??1e9)&&(c.set(D,L),h.set(D,[b,E,I]),d(L+p(D),D))}}if(x===null)return null;let w=[],M=x;for(;;){let b=h.get(M);if(!b)break;let R=[];for(let E=0;E<b[1].N;E++){let I=b[2]?E:b[1].N-1-E;R.push([b[1].x[I],b[1].z[I]])}w.push(R),M=b[0]}let _=this.cut(o.e,o.s,M===o.e.b?o.e.len:0);return w.reverse().forEach(b=>_.push(...b)),_.push(...this.cut(l.e,x===l.e.a?0:l.e.len,l.s)),_}cut(t,e,n){let s=[],r=this.path(t,1,e,0),a=this.path(t,1,n,0);s.push([r[0],r[1]]);let o=[...Array(t.N).keys()].filter(l=>t.s[l]>Math.min(e,n)&&t.s[l]<Math.max(e,n));e>n&&o.reverse();for(let l of o)s.push([t.x[l],t.z[l]]);return s.push([a[0],a[1]]),s}people(t,e,n,s){let r=this.peds;if(r.length<this.q.peds){let a=Math.random()*6.283,o=25+Math.random()*60,l=this.w.nearest(e.x+Math.sin(a)*o,e.z+Math.cos(a)*o,30,5);if(l&&!l.e.br&&l.e.len>10){let c=Math.random()<.5?1:-1,h=l.e.o?c:Math.random()<.5?1:-1;r.push({e:l.e,dir:c,s:c>0?l.s:l.e.len-l.s,off:h*(l.e.w/2+(l.e.k<=2?1:.3)),k:Math.random()<.1?3:Math.random()*3|0,ph:Math.random()*6,c:["#d9482b","#2f6fae","#e8b53a","#3f8f5f","#c04a8a","#f0ece0","#6a4a9a","#1f8a8a"][Math.random()*8|0],v:1+Math.random()*.5,jump:0,x:l.x,z:l.z,jx:0,jz:0,new:1});let u=r[r.length-1];if(u.k===3)u.c=["#a8784a","#d8c4a0","#3a2c24","#e8e2d6"][Math.random()*4|0],u.v=1.3+Math.random()*1.2;else if(Math.random()<.28&&r.length<this.q.peds){u.talk=1;let d=this.path(u.e,u.dir,u.s,u.off);this.w.hit(d[0],d[1],.3)||r.push({...u,k:(u.k+1)%3,c:"#2f6fae",ph:u.ph+2,talk:-1})}}}for(let a=r.length-1;a>=0;a--){let o=r[a],l=o.x,c=o.z;o.talk||(o.s+=o.v*t*(o.jump>0?0:1)),o.s>o.e.len&&(o.dir*=-1,o.s=0,o.off*=-1);let h=this.path(o.e,o.dir,o.s,o.off);if(o.jump>0){o.jump-=t,o.x+=o.jx*t,o.z+=o.jz*t;let x=this.w.hit(o.x,o.z,.4);x&&(o.x+=x[0]*x[2],o.z+=x[1]*x[2])}else{let x=o.new?1:Math.min(1,t*3);o.new=0;let v=(o.talk||0)*.42;o.x+=(h[0]+h[2]*v-o.x)*x,o.z+=(h[1]+h[3]*v-o.z)*x;let S=Math.atan2(h[2],h[3])+(o.talk>0?Math.PI:0);if(o.h=o.h===void 0?S:ti(o.h+ti(S-o.h)*Math.min(1,t*7)),this.w.hit(o.x,o.z,.1)){r.splice(a,1);continue}}let u=o.x-e.x,d=o.z-e.z,f=Math.hypot(u,d);if(f>105){r.splice(a,1);continue}if(!e.onFoot&&s>3.5&&o.jump<=0&&f<3+s*.42){let x=e.vx/s,v=e.vz/s,S=u*x+d*v,y=u*v-d*x;if(S>-1&&Math.abs(y)<e.S.hw+1.1){let w=y>=0?1:-1,M=(e.S.hw+1.7-Math.abs(y))/Math.max(.18,Math.min(.5,S/s));o.jump=.55,o.jx=v*w*Math.min(14,M),o.jz=-x*w*Math.min(14,M),o.h=Math.atan2(o.jx,o.jz),S<5&&n.scare?.(o)}}let p=e.onFoot?.6:e.S.hw+.35;f<p&&!e.onFoot&&(o.x+=u/(f||1)*(p-f+.3),o.z+=d/(f||1)*(p-f+.3));let m=Math.min(7,Math.hypot(o.x-l,o.z-c)/t),g=o.k===3;o.sv=(o.sv||0)+(m-(o.sv||0))*Math.min(1,t*10),o.ph+=o.sv*t*(g?7:o.sv>2.5?2:3.5)}}blocks(t){let e=this.eye;if(!e)return!1;let n=Ce[t.t],s=t.x-e.x,r=t.z-e.z,a=Math.sin(t.h),o=Math.cos(t.h);if(Math.abs(s*a+r*o)<n.hl+1.6&&Math.abs(s*o-r*a)<n.hw+1)return!0;let l=this.at.x-e.x,c=this.at.z-e.z,h=Math.hypot(l,c)||1,u=(s*l+r*c)/h;return n.ch>1.7&&u>0&&u<h-1&&Math.abs(s*c-r*l)/h<n.hw+1.2}draw(t){let e={},n=this.o;for(let u in this.M)e[u]=0;let s=0,r=0,a=Yt.night.value>.3,o=(u,d,f,p,m)=>{n.position.set(u,d+.19,f),n.rotation.set(0,p,0),n.scale.set(m.hw*2.7,1,m.hl*2.35),n.updateMatrix(),this.sh.setMatrixAt(s++,n.matrix),a&&(n.position.set(u+Math.sin(p)*(m.hl+13/2-.4),d+.22,f+Math.cos(p)*(m.hl+13/2-.4)),n.scale.set(8,1,13),n.updateMatrix(),this.li.setMatrixAt(r++,n.matrix))};for(let u of[...this.a,...this.cops]){let d=this.M[u.t];if(e[u.t]>=d.instanceMatrix.count||this.blocks(u))continue;n.position.set(u.x,u.y,u.z),n.rotation.set(u.pitch||0,u.h,(u.roll||0)+(u.t==="cycle"?Math.sin(Yt.time.value*5+u.vm*40)*.025:0)),n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(e[u.t],n.matrix);let f=N(u.c);this.c.setRGB(f[0],f[1],f[2],As),d.setColorAt(e[u.t]++,this.c),s<this.q.traffic+9&&o(u.x,u.y,u.z,u.h,Ce[u.t])}(!t.onFoot||t.root.visible)&&o(t.root.position.x,t.root.position.y,t.root.position.z,t.root.rotation.y,t.S);for(let u in this.M){let d=this.M[u];d.count=e[u],d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0}this.sh.count=s,this.sh.instanceMatrix.needsUpdate=!0,this.li.count=r,this.li.instanceMatrix.needsUpdate=!0;let l=[0,0,0,0],c=this.hail,h=this.w.sites.folk.filter(u=>Math.abs(u.x-t.x)<95&&Math.abs(u.z-t.z)<95).slice(0,13);c&&h.unshift(c);for(let u of[...this.peds,...h]){let d=this.P[u.k];d.act.setXYZ(l[u.k],u.ph,u.sv<.15?0:Math.min(1.5,.55+u.sv*.2),u===c?2:u.talk?1:0),n.position.set(u.x,.12+(u.jump>0?Math.sin((.55-u.jump)/.55*3.14)*.5:0),u.z),n.rotation.set(0,u.h||0,0),n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(l[u.k],n.matrix);let f=N(u.c);this.c.setRGB(f[0],f[1],f[2],As),d.setColorAt(l[u.k]++,this.c)}this.P.forEach((u,d)=>{u.count=l[d],u.act.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0})}};function oM(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d"),e=t.createImageData(64,128);for(let n=0;n<128;n++)for(let s=0;s<64;s++){let r=n/127,a=.16+r*.8,o=Math.abs(s/31.5-1)/a,l=Math.max(0,1-o*o)*Math.min(1,r*9)*(1-r)**1.3,c=(n*64+s)*4;e.data[c]=255,e.data[c+1]=232,e.data[c+2]=180,e.data[c+3]=l*255}return t.putImageData(e,0,0),new qi(i)}var Nf={morning:{hi:"\u092C\u093F\u0939\u0928\u093F\u092F\u093E",el:38,az:120,top:"#3f86c9",hor:"#d9e6ea",sun:"#fff1d8",si:3.6,sky:"#bcd8f0",gr:"#a58c66",hi_:1.6,fog:"#cfdde2",night:0,exp:1.08,cloud:.55},evening:{hi:"\u0938\u0902\u091D\u093E",el:21,az:248,top:"#3f86d6",hor:"#ffd9a0",sun:"#ffd09a",si:4.4,sky:"#b9d2f2",gr:"#c09a70",hi_:1.5,fog:"#f3d0a2",night:0,exp:1.16,cloud:.6},night:{hi:"\u0930\u0924\u093F\u0939\u093E",el:48,az:200,top:"#0a1230",hor:"#3a3550",sun:"#9fb4ff",si:1.1,sky:"#6474b0",gr:"#5a4a50",hi_:1.7,fog:"#2c2a40",night:1,exp:1.3,cloud:.25}};Nf.rain={hi:"\u092A\u093E\u0928\u0940 \u0917\u093F\u0930\u0924 \u0939\u0947",el:52,az:150,top:"#6d7c88",hor:"#a9b4b8",sun:"#dfe6ea",si:.7,sky:"#aebcc6",gr:"#6f675c",hi_:1.75,fog:"#a3afb4",night:0,wet:1,exp:1,cloud:1.1};var Ws=Object.keys(Nf),uh=class{constructor(t,e,n){if(Object.assign(this,{scene:t,ren:e,q:n}),this.hemi=new io,this.sun=new oo,t.add(this.hemi,this.sun,this.sun.target),this.dir=new H,n.shadow){let s=this.sun;s.castShadow=!0,s.shadow.mapSize.set(n.shadow,n.shadow);let r=s.shadow.camera,a=this.r=n.shadow>1500?95:62;r.left=r.bottom=-a,r.right=r.top=a,r.near=10,r.far=420,s.shadow.bias=-6e-4,s.shadow.normalBias=.06}this.mat=new Ze({side:_n,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ut},hor:{value:new Ut},sunc:{value:new Ut},sun:{value:this.dir},time:Yt.time,night:Yt.night,cl:{value:.5},wet:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top, hor, sunc, sun; uniform float time, night, cl, wet;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d); float y = max(v.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, y), .62)); float s = max(dot(v, sun), 0.); c += sunc * (pow(s, 9.) * .22 * (1. - night) + (1. - wet) * pow(s, 900.) * (night > .5 ? 2.5 : 9.) + pow(s, 60.) * .22);
        if (v.y > .02) { vec2 p = v.xz / (v.y + .16) * 1.5 + time * .004; float f = n(p) * .55 + n(p * 2.3) * .28 + n(p * 5.1) * .17; float k = smoothstep(.52 - wet * .35, .86, f) * cl * smoothstep(.02, .2, v.y); c = mix(c, mix(hor * 1.05, vec3(1.) * (1. - night * .8) * (1. - wet * .72), .55) + sunc * pow(s, 4.) * .3, k); }
        if (night > .5 && v.y > .05) { vec2 g = floor(v.xz / (v.y + .3) * 130.); c += step(.9965, h(g)) * h(g + 3.) * .9; } gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.dome=new oe(new ur(1,24,14),this.mat),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,We.v<2?t.add(this.dome):t.background=new Ut,this.pm=n.shine?new la(e):null,t.fog=new Oa(16777215,n.view*.28,n.view)}set(t,e){let n=Nf[this.name=t],s=n.el*Math.PI/180,r=n.az*Math.PI/180;this.dir.set(Math.cos(s)*Math.sin(r),Math.sin(s),-Math.cos(s)*Math.cos(r));let a=this.mat.uniforms;if(a.top.value.set(n.top),a.hor.value.set(n.hor),a.sunc.value.set(n.sun),a.cl.value=n.cloud,Yt.night.value=n.night,Yt.wet.value=n.wet||0,Yt.hor.value.set(n.hor),Yt.top.value.set(n.top),Yt.sun.value.copy(this.dir),Yt.sunc.value.set(n.sun).multiplyScalar(n.wet?0:1),a.wet.value=n.wet||0,this.sun.color.set(n.sun),this.sun.intensity=n.si,this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.gr),this.hemi.intensity=n.hi_*1.5,this.scene.fog.color.set(n.fog),this.ren.toneMappingExposure=n.exp,e){let h=e.waterMat.uniforms;h.sky.value.set(n.hor).lerp(new Ut(n.top),.72),h.deep.value.set(n.night?"#0a1220":"#1f4a48"),h.sun.value.copy(this.dir),h.sunc.value.set(n.sun).multiplyScalar(n.night?.25:1),e.boardMat.emissiveIntensity=n.night?.8:.1}if(this.scene.background&&this.scene.background.set(n.fog),!this.pm)return this.env=null,n.hi;let o=new ls,l=this.dome.clone();l.material=this.mat,o.add(l);let c=new oe(new qa(.98,24).rotateX(-Math.PI/2).translate(0,-.12,0),new xn({color:n.night?"#141420":"#8d7758"}));return o.add(c),this.rt?.dispose(),this.rt=this.pm.fromScene(o,.02,.1,5),this.scene.environment=null,this.env=this.rt.texture,e?.shiny.isMeshStandardMaterial&&(e.shiny.envMap=this.env,e.shiny.needsUpdate=!0),n.hi}follow(t,e,n){if(this.sun.castShadow){let s=this.r*2/this.q.shadow*8;t=Math.round(t/s)*s,n=Math.round(n/s)*s}this.sun.target.position.set(t,e,n),this.sun.position.set(t,e,n).addScaledVector(this.dir,210)}};var fh=class{constructor(){this.on=!0}start(){if(this.ac){this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t,n=(u,d)=>{let f=e.createGain();return f.gain.value=u,f.connect(d),f};this.out=n(this.on?.5:0,e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=500,this.eg=n(0,this.out),this.lp.connect(this.eg),this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="square";let s=n(.35,this.lp);this.o1.connect(this.lp),this.o2.connect(s),this.o1.start(),this.o2.start();let r=this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate),a=r.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=r,o.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=1.4,this.sg=n(0,this.out),o.connect(l),l.connect(this.sg);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=420,this.wg=n(0,this.out),o.connect(c),c.connect(this.wg);let h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2200,this.rg=n(0,this.out),o.connect(h),h.connect(this.rg),o.start(),this.si=e.createOscillator(),this.si.type="triangle",this.ig=n(0,this.out),this.si.connect(this.ig),this.si.start()}mute(t){this.on=!t,this.out&&(this.out.gain.value=t?0:.5)}engine(t,e,n,s,r,a,o){if(!this.ac)return;let l=this.ac.currentTime,c=(d,f)=>d.setTargetAtTime(f,l,.06),h=Math.min(4,Math.floor(t/7.5)),u=r?0:.28+(t-h*7.5)/7.5*.55+h*.05+e*.1;c(this.o1.frequency,(38+u*92)*n),c(this.o2.frequency,(19+u*46)*n),c(this.lp.frequency,260+u*900+e*500),c(this.eg.gain,r?0:.05+e*.055+u*.03),c(this.sg.gain,s*.16),c(this.wg.gain,Math.min(.12,t*.0035)),c(this.ig.gain,a<150?.07*(1-a/150):0),this.si.frequency.value=760+Math.sin(o*5)*260}tone(t,e,n=.15,s="square",r=t,a=0){if(!this.ac)return;let o=this.ac,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=s,c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(r,l+e),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(n,l+.015),h.gain.setValueAtTime(n,l+e*.7),h.gain.linearRampToValueAtTime(0,l+e),c.connect(h),h.connect(this.out),c.start(l),c.stop(l+e+.02)}horn(t){t==="bus"||t==="truck"?[392,494,587,494,659].forEach((e,n)=>this.tone(e,.13,.13,"sawtooth",e,n*.13)):t==="ambulance"?[660,880,660,880].forEach((e,n)=>this.tone(e,.2,.1,"triangle",e,n*.22)):t==="bike"?this.tone(620,.16,.1):t==="auto"?(this.tone(300,.12,.12),this.tone(300,.2,.12,"square",290,.16)):(this.tone(420,.28,.08),this.tone(530,.28,.08))}crash(t){if(!this.ac)return;let e=this.ac,n=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.buffer=this.nb,s.gain.setValueAtTime(Math.min(.55,t*.045),e.currentTime),s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.32),n.connect(r),r.connect(s),s.connect(this.out),n.start(),n.stop(e.currentTime+.34),this.tone(90,.14,Math.min(.3,t*.03),"sine",45)}moo(){this.tone(170,.9,.16,"sawtooth",115),this.tone(173,.9,.1,"triangle",118)}win(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.16,.12,"triangle",t,e*.09))}chime(){[587,659,784,880,784,659,587].forEach((t,e)=>this.tone(t,.26,.06,"triangle",t,e*.24));for(let t=0;t<3;t++)for(let[e,n]of[[392,.09],[784,.04],[1046,.025]])this.tone(e,1.5,n,"sine",e,2+t*1.5)}tick(){this.tone(880,.07,.09,"triangle")}lose(){this.tone(330,.22,.12,"triangle",300),this.tone(220,.4,.12,"triangle",180,.2)}};var lM="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",dh=class{constructor(t,e){this.ren=t,this.ao=e;let n=(r={})=>new Nn(4,4,{type:Jn,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:4,depthTexture:new yi(4,4,$n)}),this.a=n(),this.b1=n(),this.b2=n(),this.c1=n(),this.c2=n(),this.cam=new dr(-1,1,1,-1,0,1),this.quad=new oe(new pn(2,2)),this.quad.frustumCulled=!1,this.sc=new ls,this.sc.add(this.quad);let s=(r,a,o=!1)=>new Ze({vertexShader:lM,fragmentShader:`varying vec2 u;
`+r,uniforms:Object.fromEntries(Object.entries(a).map(([l,c])=>[l,{value:c}])),depthTest:!1,depthWrite:!1,toneMapped:o});this.mAo=s(`uniform highp sampler2D d; uniform vec2 px, nf, tn;
      vec3 P(vec2 q){ q = (floor(q / px) + .5) * px; float z = texture2D(d, q).r * 2. - 1.; float e = 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); return vec3((q * 2. - 1.) * tn * e, -e); }
      void main(){ vec3 p = P(u); if (-p.z > 130.) { gl_FragColor = vec4(1.); return; } vec2 c = (floor(u / px) + .5) * px; vec3 a = P(c + vec2(px.x, 0.)) - p, a2 = p - P(c - vec2(px.x, 0.)), b = P(c + vec2(0., px.y)) - p, b2 = p - P(c - vec2(0., px.y)); if (abs(a2.z) < abs(a.z)) a = a2; if (abs(b2.z) < abs(b.z)) b = b2; vec3 n = normalize(cross(a, b));
        float r = 1.5, o = 0., w = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283; vec2 s = min(vec2(.16), r / (-p.z) / tn * .5);
        for (int i = 0; i < 10; i++) { float t = (float(i) + .6) / 10., g = w + float(i) * 2.4; vec3 v = P(u + vec2(cos(g), sin(g)) * s * t) - p; float l = dot(v, v); o += max(0., dot(v, n) - .03 + p.z * .002) / (l + .12) * step(l, r * r * 2.2); }
        gl_FragColor = vec4(mix(clamp(1. - o * .2, .25, 1.), 1., smoothstep(70., 130., -p.z))); }`,{d:this.main.depthTexture,px:new gt,nf:new gt,tn:new gt}),this.mBr=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) c += min(texture2D(t, u + vec2(i, j) * px).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.05, 2.6, l), 1.); }",{t:null,px:new gt}),this.mBl=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + px * 1.385).rgb + texture2D(t, u - px * 1.385).rgb) * .316; c += (texture2D(t, u + px * 3.23).rgb + texture2D(t, u - px * 3.23).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:null,px:new gt}),this.mOut=s(`uniform sampler2D t, ao, b, c; uniform vec2 px; uniform float useAo;
      void main(){ vec3 k = texture2D(t, u).rgb; if (useAo > .5) { float o = 0.; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) o += texture2D(ao, u + (vec2(i, j) - 1.5) * px).r; k *= o / 16.; }
        k += texture2D(b, u).rgb * .22 + texture2D(c, u).rgb * .28; gl_FragColor = vec4(k, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`,{t:this.main.texture,ao:this.a.texture,b:this.b1.texture,c:this.c1.texture,px:new gt,useAo:e?1:0},!0)}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e),this.a.setSize(t>>1,e>>1);for(let n of[this.b1,this.b2])n.setSize(t>>2,e>>2);for(let n of[this.c1,this.c2])n.setSize(t>>4||1,e>>4||1)}pass(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.sc,this.cam)}blur(t,e,n,s,r){let a=this.mBl.uniforms;a.t.value=t,a.px.value.set(1/s,0),this.pass(this.mBl,n),a.t.value=n.texture,a.px.value.set(0,1/r),this.pass(this.mBl,e)}render(t,e){let n=this.ren,s=n.getDrawingBufferSize(new gt);(s.x!==this.w||s.y!==this.h)&&this.size(s.x,s.y);let{w:r,h:a}=this,o=n.shadowMap.autoUpdate;if(n.setRenderTarget(this.main),n.render(t,e),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.shadowMap.autoUpdate=!1,this.ao){let l=this.mAo.uniforms,c=Math.tan(e.fov*Math.PI/360);l.px.value.set(1/r,1/a),l.nf.value.set(e.near,e.far),l.tn.value.set(c*e.aspect,c),this.pass(this.mAo,this.a),this.mOut.uniforms.px.value.set(2/r,2/a)}this.mBr.uniforms.t.value=this.main.texture,this.mBr.uniforms.px.value.set(1/r,1/a),this.pass(this.mBr,this.b1),this.blur(this.b1.texture,this.b1,this.b2,r>>2,a>>2),this.blur(this.b1.texture,this.c1,this.c2,r>>4||1,a>>4||1),this.blur(this.c1.texture,this.c1,this.c2,r>>4||1,a>>4||1),this.pass(this.mOut,null),n.shadowMap.autoUpdate=o}};var ph=class{constructor(t,e){let n=new Float32Array(e*6);for(let a=0;a<e;a++){let o=Math.random()*44,l=Math.random()*24,c=Math.random()*44;n.set([o,l,c,o,l,c],a*6)}let s=new Float32Array(e*2);for(let a=0;a<e;a++)s[a*2+1]=1;let r=new Ae;r.setAttribute("position",new Ue(n,3)),r.setAttribute("end",new Ue(s,1)),this.m=new or(r,new Ze({transparent:!0,depthWrite:!1,uniforms:{time:Yt.time,c:{value:new H},vel:{value:new gt}},vertexShader:"attribute float end; uniform float time; uniform vec3 c; uniform vec2 vel; varying float a; void main(){ vec3 q = position; q.y -= time * 21.; q = mod(q - c, vec3(44., 24., 44.)) + c - vec3(22., 9., 22.); vec3 d = vec3(.05 - vel.x * .012, .62, .02 - vel.y * .012); q += d * end; a = .34 * (1. - end * .8) * smoothstep(1., 4., distance(q, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(.8, .86, .92, a); }"})),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m)}update(t,e){this.m.visible=Yt.wet.value>0,this.m.visible&&(this.m.material.uniforms.c.value.copy(t.position),this.m.material.uniforms.vel.value.set(e.vx,e.vz))}},mh=class{constructor(t,e){let n=t.map.rail.map(o=>{let l=[];for(let c=0;c<o.length;c+=2)l.push([o[c]/5,o[c+1]/5]);return l}),s=(o,l)=>Math.hypot(o[0]-l[0],o[1]-l[1]);for(let o=!0;o;){o=!1,n.sort((l,c)=>c.length-l.length);t:for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++)for(let[h,u]of[[0,0],[0,1],[1,0],[1,1]]){let d=n[l],f=n[c];h||(d=d.slice().reverse()),u&&(f=f.slice().reverse());let p=d[d.length-1],m=d[d.length-2],g=f[0],x=f[1];if(!(s(p,g)>1||((p[0]-m[0])*(x[0]-g[0])+(p[1]-m[1])*(x[1]-g[1]))/(s(p,m)*s(g,x)||1)<.8)){n.splice(c,1),n[l]=[...d,...f.slice(1)],o=!0;break t}}}let r=o=>o.reduce((l,c,h)=>l+(h?s(c,o[h-1]):0),0);this.l=n.sort((o,l)=>r(l)-r(o))[0],this.s=[0];for(let o=1;o<this.l.length;o++)this.s.push(this.s[o-1]+s(this.l[o],this.l[o-1]));this.len=this.s[this.s.length-1],this.p=this.len*.35,this.v=17,this.n=Math.max(4,Math.min(11,Math.floor(this.len/60)));let a=o=>{let l=new re,c=N(o?"#c4452e":"#2c5fa3"),h=N("#e9c84a"),u=N("#1b1d20"),d=N("#22303a"),f=N("#dfe5ea");l.box(0,.75,0,2.9,2.6,20,c),l.box(0,3.35,0,2.9,.5,20,f,0,.7,.99),l.box(0,1.35,0,2.94,.14,20.02,h),l.box(0,.35,0,2.2,.45,18,u);for(let p of[-7.4,-5,5,7.4])for(let m of[-.75,.75])l.cyl(m-.06,.48,p,.46,.12,u,10,"x");if(o){for(let p of[1,-1])l.box(0,2.1,p*10,2.3,.95,.06,d),l.box(0,3.2,p*10.02,.5,.25,.06,N("#fff6d8"));for(let p of[-1,1])for(let m of[-4,0,4])l.box(p*1.46,1.9,m,.03,.9,2.6,u)}else for(let p of[-1,1]){for(let m=-8;m<=8;m+=1.6)l.box(p*1.46,2.05,m,.03,.78,1,d);for(let m of[-9.2,9.2])l.box(p*1.46,1,m,.03,2.1,.8,N("#1d4276"))}return l.geo()};this.loco=new oe(a(!0),t.shiny),this.co=new rn(a(!1),t.shiny,this.n);for(let o of[this.loco,this.co])o.frustumCulled=!1,o.castShadow=t.q.shadow>0,e.add(o);this.o=new Fe,this.cars=[]}at(t){let e=this.s,n=e.length;t=Math.max(0,Math.min(this.len,t));let s=0;for(;s<n-2&&e[s+1]<t;)s++;let r=this.l[s],a=this.l[s+1],o=(t-e[s])/(e[s+1]-e[s]||1);return[r[0]+(a[0]-r[0])*o,r[1]+(a[1]-r[1])*o]}update(t){let n=this.n*21;this.p+=this.v*t,this.p>this.len+260&&(this.p=n+20),this.cars.length=0;let s=this.o;for(let r=0;r<=this.n;r++){let a=this.p-r*21,o=this.at(a+8),l=this.at(a-8),c=a>10&&a<this.len-10,h=(o[0]+l[0])/2,u=(o[1]+l[1])/2;s.position.set(h,c?.12:-60,u),s.rotation.set(0,Math.atan2(o[0]-l[0],o[1]-l[1]),0),s.updateMatrix(),c&&this.cars.push([h,u,s.rotation.y]),r?this.co.setMatrixAt(r-1,s.matrix):(this.loco.position.copy(s.position),this.loco.rotation.copy(s.rotation))}this.co.instanceMatrix.needsUpdate=!0}push(t){if(t.y>3)return 0;for(let[e,n,s]of this.cars){let r=t.x-e,a=t.z-n;if(r*r+a*a>200)continue;let o=Math.sin(s)*r+Math.cos(s)*a,l=Math.cos(s)*r-Math.sin(s)*a,c=1.6+(t.onFoot?.4:t.S.hw);if(Math.abs(o)<10.5+c&&Math.abs(l)<c){let h=l>=0?1:-1,u=(c-Math.abs(l))*h+h*.1;return t.x+=Math.cos(s)*u,t.z-=Math.sin(s)*u,t.vx=Math.cos(s)*h*4,t.vz=-Math.sin(s)*h*4,7}}return 0}},cM=[0,2,4,7,9,12,14,16],gh=class{constructor(t){this.snd=t,this.on=!1,this.t=0,this.i=0,this.n=3,this.sta=0}toggle(){this.on=!this.on;let t=this.snd.ac;return this.on&&t&&(this.t=t.currentTime+.08,this.i=0,this.sta=Math.random()*3|0),this.on}update(){let t=this.snd.ac;if(!this.on||!t)return;let e=[104,92,118][this.sta],n=60/e/4,s=[220,196,247][this.sta];for(this.t<t.currentTime&&(this.t=t.currentTime+.05);this.t<t.currentTime+.25;)this.note(this.i++,this.t,n,s),this.t+=n}hit(t,e,n,s,r,a="sine"){let o=this.snd.ac,l=o.createOscillator(),c=o.createGain();l.type=a,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(e,r+n*.7),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(.001,r+n),l.connect(c),c.connect(this.snd.out),l.start(r),l.stop(r+n+.02)}note(t,e,n,s){let r=t%16,a=Math.floor(t/16);if([0,6,8,11].includes(r)&&this.hit(128,62,.24,r?.2:.3,e),[2,4,7,10,12,14,15].includes(r)&&this.hit(430,330,.07,r%4?.07:.11,e,"triangle"),r%2===0&&this.hit(5200,4200,.025,.018,e,"square"),r===0)for(let o of[.5,.75]){let l=this.snd.ac,c=l.createOscillator(),h=l.createGain();c.type="triangle",c.frequency.value=s*o,h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(.035,e+.2),h.gain.linearRampToValueAtTime(0,e+n*16),c.connect(h),h.connect(this.snd.out),c.start(e),c.stop(e+n*16+.05)}if(a%4<3&&r%2===0&&Math.random()<(r%4?.38:.75)){this.n=Math.max(0,Math.min(7,this.n+[-2,-1,-1,1,1,2][Math.random()*6|0])),r===0&&a%4===0&&(this.n=5);let o=this.snd.ac,l=o.createOscillator(),c=o.createOscillator(),h=o.createGain(),u=o.createGain(),d=n*(Math.random()<.4?4:2),f=s*2*2**(cM[this.n]/12);l.type="sine",l.frequency.setValueAtTime(f*.97,e),l.frequency.linearRampToValueAtTime(f,e+.05),c.frequency.value=5.5,h.gain.value=f*.009,c.connect(h),h.connect(l.frequency),u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(.075,e+.04),u.gain.setValueAtTime(.06,e+d*.7),u.gain.linearRampToValueAtTime(0,e+d),l.connect(u),u.connect(this.snd.out),l.start(e),c.start(e),l.stop(e+d+.02),c.stop(e+d+.02)}}},xh=class{constructor(t,e){this.ap=[];let n=new re,s=N("#3d4347"),r=N("#e8b820"),a=e.nodes.filter(p=>p.e.length>2&&!p.e.some(m=>m.br)&&p.e.filter(m=>m.k<=2).length>1),o=[],l=p=>p.e.reduce((m,g)=>m+(g.k<=2?4-g.k:0),0);a.sort((p,m)=>l(m)-l(p));let c=new Map,h=(p,m)=>Math.floor(p/50)*4096+Math.floor(m/50);for(let p of e.nodes){let m=h(p.x,p.z),g=c.get(m);g?g.push(p):c.set(m,[p])}for(let p of a){if(o.length>=(We.v?70:110))break;if(o.some(y=>Math.hypot(y.x-p.x,y.z-p.z)<210))continue;let m=[-50,0,50].flatMap(y=>[-50,0,50].flatMap(w=>c.get(h(p.x+y,p.z+w))||[])).filter(y=>Math.hypot(y.x-p.x,y.z-p.z)<42),g=new Set(m),x=[];for(let y of m)for(let w of y.e){if(w.br||w.k>3||w.len<38)continue;let M=e.nodes[w.a],_=e.nodes[w.b],b=_===y;if(g.has(M)&&g.has(_)||!b&&w.o||y.e.length<3)continue;let R=e.dirAt(w,y),E=-R[0],I=-R[1],D=11.5,L=w.w/2;x.push({e:w,end:b,dx:E,dz:I,w:w.w,two:!w.o,k:w.k,x:y.x+R[0]*D,z:y.z+R[1]*D,back:D})}if(x.filter(y=>y.k<=2).length<3)continue;let v=x[0];for(let y of x)y.ph=Math.abs(y.dx*v.dx+y.dz*v.dz)>.7?0:1;if(!x.some(y=>y.ph))continue;let S={x:p.x,z:p.z,off:p.x*7+p.z*3&31};o.push(S);for(let y of x){y.g=S;let w=y.w/2+.7,M=y.x+y.dz*w,_=y.z-y.dx*w;if(e.hit(M,_,.3)){y.g=null;continue}e.solid(M,_,.2);let b=Math.atan2(-y.dx,-y.dz),R=Math.min(4.2,y.w/(y.two?2:1));n.cyl(M,0,_,.1,5.7,s,7,"y",.07);for(let E=0;E<3;E++)n.box(M,E*.5,_,.24,.25,.24,E%2?s:r);n.box(M-y.dz*R/2,5.5,_+y.dx*R/2,R,.1,.1,s,b),y.L=[[M-y.dx*.16,3,_-y.dz*.16],[M-y.dz*R-y.dx*.16,4.75,_+y.dx*R-y.dz*.16]];for(let E of y.L)n.box(E[0]+y.dx*.16,E[1]-.16,E[2]+y.dz*.16,.42,1.22,.26,s,b);(y.e.sg||=[null,null])[y.end?1:0]=y,this.ap.push(y)}}this.used=o,this.ap=this.ap.filter(p=>p.g);let u=this.ap.length*6;u&&e.split(n.geo(),e.plain),this.I=new rn(new ur(.145,8,6),new xn({toneMapped:!1}),Math.max(1,u)),this.I.frustumCulled=!1,this.I.count=u;let d=new ye,f=0;for(let p of this.ap)for(let m of p.L)for(let g=0;g<3;g++)d.makeTranslation(m[0],m[1]+.82-g*.37,m[2]),this.I.setMatrixAt(f,d),this.I.setColorAt(f++,new Ut(.05,.05,.05));t.add(this.I),this.t=-1,this.now=0}state(t){let e=(this.now+t.g.off)%30;return t.ph&&(e=(e+15)%30),e<12.5?2:e<14.5?1:0}update(t){if(this.now=t,t-this.t<.25&&t>=this.t)return;this.t=t;let e=this.C||=[[2.6,.12,.06],[2.4,1.2,.08],[.1,2.2,.55]].map(r=>new Ut(...r)),n=this.D||=[[.16,.02,.02],[.14,.08,.01],[.01,.12,.04]].map(r=>new Ut(...r)),s=0;for(let r of this.ap){let a=this.state(r);for(let o=0;o<2;o++)for(let l=0;l<3;l++)this.I.setColorAt(s++,l===a?e[l]:n[l])}this.I.instanceColor.needsUpdate=!0}jumped(t){let e=null;for(let n of this.ap){let s=t.x-n.x,r=t.z-n.z;if(Math.abs(s)>25||Math.abs(r)>25){n.p=null;continue}let a=s*n.dx+r*n.dz,o=s*n.dz-r*n.dx,l=n.p;n.p=a,l!=null&&l<0&&a>=0&&a-l<3&&o>(n.two?-.3:-n.w/2-.5)&&o<n.w/2+1&&this.state(n)===0&&(e=n)}return e}};var _h=class{constructor(t,e){let n=new re;n.cyl(-.05,0,0,.42,.1,N("#ffc21f"),18,"x"),n.cyl(-.062,0,0,.3,.124,N("#ffe27a"),14,"x"),this.w=t,this.n=36,this.a=[],this.t=0,this.o=new Fe,this.m=new rn(n.geo(),new we({vertexColors:!0,emissive:16752640,emissiveIntensity:.4}),this.n),this.m.frustumCulled=!1,e.add(this.m)}update(t,e,n,s,r){this.t-=t;for(let o=this.a.length-1;o>=0;o--){let l=this.a[o],c=Math.hypot(l.x-e.x,l.z-e.z);c>190?this.a.splice(o,1):c<(e.onFoot?1.2:e.S.hw+1.1)&&Math.abs(l.y-e.y)<2.5&&(this.a.splice(o,1),r(l))}if(this.t<0&&this.a.length<=this.n-6){this.t=.5;let o=e.h+(Math.random()-.5)*2.6,l=55+Math.random()*90,c=this.w.nearest(e.x+Math.sin(o)*l,e.z+Math.cos(o)*l,40,5);if(c&&!c.e.br&&c.e.len>50&&c.e.w>4&&!this.a.some(h=>Math.hypot(h.x-c.x,h.z-c.z)<60)){let h=Math.max(12,Math.min(c.e.len-42,c.s)),u=c.e.o?0:c.e.w/4;for(let d=0;d<6;d++){let f=s(c.e,1,h+d*5,u);this.a.push({x:f[0],z:f[1],y:f[4]})}}}let a=this.o;this.a.forEach((o,l)=>{a.position.set(o.x,o.y+.95+Math.sin(n*3+l)*.08,o.z),a.rotation.y=n*3+l*.4,a.updateMatrix(),this.m.setMatrixAt(l,a.matrix)}),this.m.count=this.a.length,this.m.instanceMatrix.needsUpdate=!0}},vh=class{constructor(t,e=16){let n=[],s=[],r=[];for(let o=0;o<e;o++)for(let l of[[[0,0,.3,0],[0,0,-.25,0],[.62,.02,-.1,1]],[[0,0,-.25,0],[0,0,.3,0],[-.62,.02,-.1,1]],[[-.05,0,-.2,0],[.05,0,-.2,0],[0,.02,-.5,0]]])for(let c of l)n.push(c[0],c[1],c[2]),s.push(c[3]),r.push(o);let a=new Ae;a.setAttribute("position",new ue(n,3)),a.setAttribute("w",new ue(s,1)),a.setAttribute("k",new ue(r,1)),this.c=new H,this.m=new oe(a,new Ze({side:je,uniforms:{time:Yt.time,night:Yt.night,c:{value:this.c},hor:Yt.hor},vertexShader:"attribute float w, k; uniform float time; uniform vec3 c; varying float d; void main(){ float r = 26. + mod(k * 7.3, 17.), a = time * (.26 + mod(k, 3.) * .012) + k * .23, g = sin(time * .4 + k); vec3 p = position * 1.15; p.y += w * (.12 + .5 * sin(time * 9. + k * 1.9) * smoothstep(-.4, .3, g)); float h = -a, s = sin(h), q = cos(h); p.xz = vec2(p.x * q + p.z * s, -p.x * s + p.z * q); vec3 o = c + vec3(cos(a) * r, 19. + mod(k * 3.7, 8.) + g * 1.5, sin(a) * r) ; vec4 m = viewMatrix * vec4(o + p, 1.); d = clamp(-m.z / 260., 0., 1.); gl_Position = projectionMatrix * m; }",fragmentShader:`uniform vec3 hor; varying float d; void main(){ gl_FragColor = vec4(mix(vec3(.05, .05, .06), hor, d * .8), 1.);
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,t.add(this.m),this.t=0}update(t,e){this.m.visible=Yt.night.value<.5&&!Yt.wet.value;let n=this.c;Math.hypot(n.x-e.x,n.z-e.z)>150?n.set(e.x+Math.sin(e.h)*70,0,e.z+Math.cos(e.h)*70):(n.x+=(e.x+Math.sin(e.h)*45-n.x)*t*.05,n.z+=(e.z+Math.cos(e.h)*45-n.z)*t*.05)}},yh=class{constructor(t,e=260){this.n=e,this.i=0,this.last=[];let n=this.g=new Ae,s=[];for(let r=0;r<e;r++)s.push(r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2);n.setAttribute("position",new Ue(new Float32Array(e*12),3)),n.setIndex(s),this.m=new oe(n,new xn({color:789258,transparent:!0,opacity:.42,depthWrite:!1,side:je,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}update(t){if(!(t.slip>.28)||t.onFoot||t.off){this.last.length=0;return}let e=Math.sin(t.h),n=Math.cos(t.h),s=-t.S.wb/2,r=this.g.attributes.position,a=0;for(let o of t.S.track?[t.S.track,-t.S.track]:[0]){let l=t.x+e*s+n*o,c=t.z+n*s-e*o,h=this.last[a];if(h){let u=l-h[0],d=c-h[1],f=Math.hypot(u,d);if(f<.35){a++;continue}if(f<4){let p=d/f*.09,m=-u/f*.09,g=this.i*4,x=t.y+.2,v=h[2]||[h[0]+p,h[3],h[1]+m,h[0]-p,h[3],h[1]-m],S=[l+p,x,c+m,l-p,x,c-m];r.array.set(v,g*3),r.array.set(S,g*3+6),this.i=(this.i+1)%this.n,r.needsUpdate=!0,this.last[a++]=[l,c,S,x];continue}}this.last[a++]=[l,c,null,t.y+.2]}}},Mh=class{constructor(t,e,n){let s=new re,r=N("#7d7a3c"),a=N("#c3b56e");for(let h=0;h<7;h++){let u=h*.9,d=.05+h%3*.06,f=.22+h%4*.07,p=Math.sin(u)*d,m=Math.cos(u)*d,g=Math.cos(u)*.035,x=-Math.sin(u)*.035;s.quad([p-g,0,m-x],[p+g,0,m+x],[p*2.4+g*.2,f,m*2.4+x*.2],[p*2.4-g*.2,f,m*2.4-x*.2],h%2?r:a,[0,1,0])}let o=new re;o.ball(0,.02,0,.16,.1,.13,N("#a89c86"),N("#7c7264"),6,4),o.ball(.24,.01,.1,.08,.05,.07,N("#9a8f7b"),N("#7c7264"),5,3);let l=new we({vertexColors:!0,side:je});We.v||(l.onBeforeCompile=h=>{h.uniforms.time=Yt.time,h.vertexShader=h.vertexShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3; transformed.x += position.y * position.y * sin(time * 1.9 + ph) * .55; transformed.z += position.y * position.y * cos(time * 1.4 + ph) * .3;`)}),this.w=t,this.n=n,this.c=new Map,this.q=[],this.o=new Fe,this.k=null;let c=(h,u)=>{let d=new rn(h,u,n);return d.count=0,d.frustumCulled=!1,e.add(d),d};this.g=c(s.geo(),l),this.s=c(o.geo(),new we({vertexColors:!0})),this.big=t.places.filter(h=>h.kind==="big"),this.isl=t.places.filter(h=>["gol","jai"].includes(h.id))}update(t,e){let s=We.v?10:15,r=Math.floor(t/2.6),a=Math.floor(e/2.6),o=r+","+a;if(o!==this.k){this.k=o;for(let[u,d]of this.c)(Math.abs(d.i-r)>s||Math.abs(d.j-a)>s)&&this.c.delete(u);this.q.length=0;for(let u=-s;u<=s;u++)for(let d=-s;d<=s;d++){let f=(r+u)*65536+a+d;u*u+d*d<=s*s&&!this.c.has(f)&&this.q.push([f,r+u,a+d])}this.dirty=1}if(this.q.length){for(let u=0;u<(We.v?24:70)&&this.q.length;u++){let[d,f,p]=this.q.pop(),m=y=>{let w=Math.sin(f*127.1+p*311.7+y*74.7)*43758.5453;return w-Math.floor(w)},g=(f+m(1))*2.6,x=(p+m(2))*2.6,v=Math.sin(g*.11)+Math.cos(x*.13+g*.05),S={i:f,j:p,x:g,z:x,a:m(3)*6.28,s:0,t:0};m(4)<.44+v*.3&&this.w.free(g,x,.4,3.3)&&!this.big.some(y=>Math.hypot(y.x-g,y.z-x)<34)&&!this.isl.some(y=>Math.hypot(y.x-g,y.z-x)<12)&&(S.s=.9+m(5)*1.3,S.t=m(6)<.82?1:2),this.c.set(d,S)}this.dirty=1}if(!this.dirty)return;this.dirty=0;let l=this.o,c=0,h=0;for(let u of this.c.values())!u.t||(u.t===1?c:h)>=this.n||(l.position.set(u.x,.02,u.z),l.rotation.y=u.a,l.scale.setScalar(u.s),l.updateMatrix(),u.t===1?this.g.setMatrixAt(c++,l.matrix):this.s.setMatrixAt(h++,l.matrix));this.g.count=c,this.s.count=h,this.g.instanceMatrix.needsUpdate=this.s.instanceMatrix.needsUpdate=!0}},bh=class{constructor(t){let e=[],n=[],s=[],r=["#e4572e","#f3c62c","#2f6fae","#d8436a","#3f8f5f"].map(l=>N(l)),a=N("#fff6dc");for(let l=0;l<5;l++){let c=r[l],h=(u,d)=>{for(let f of u)e.push(...f),n.push(...d),s.push(l)};h([[0,1,0],[-.8,.1,0],[0,.1,.06]],c),h([[0,1,0],[0,.1,.06],[.8,.1,0]],a),h([[-.8,.1,0],[0,-.9,0],[0,.1,.06]],a),h([[0,.1,.06],[0,-.9,0],[.8,.1,0]],c);for(let u=0;u<4;u++)h([[-.12,-.95-u*.45,0],[.12,-.95-u*.45,0],[0,-1.3-u*.45,0]],u%2?a:c)}let o=new Ae;o.setAttribute("position",new ue(e,3)),o.setAttribute("c",new ue(n,3)),o.setAttribute("k",new ue(s,1)),this.c=new H,this.m=new oe(o,new Ze({side:je,uniforms:{time:Yt.time,c:{value:this.c},hor:Yt.hor},vertexShader:"attribute vec3 c; attribute float k; uniform float time; uniform vec3 hor; varying vec3 v; varying float d; void main(){ float t = time * .5 + k * 2.1, a = k * 1.257 + .5; vec3 p = position * 2.6; if (p.y < -2.4) p.x += sin(time * 5. + p.y * 1.6 + k) * .28; float r = sin(t * 1.7) * .45, q = cos(r), s = sin(r); p.xy = vec2(p.x * q - p.y * s, p.x * s + p.y * q); vec3 o = cc + vec3(cos(a) * (70. + k * 9.) + sin(t) * 7., 34. + k * 4. + sin(t * 1.3) * 3.5, sin(a) * (70. + k * 9.) + cos(t * .8) * 5.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec4 m = viewMatrix * vec4(o + right * p.x + vec3(0., p.y, 0.), 1.); v = c; d = clamp(-m.z / 320., 0., .7); gl_Position = projectionMatrix * m; }".replace("uniform vec3 hor;","uniform vec3 cc;"),fragmentShader:`uniform vec3 hor; varying vec3 v; varying float d; void main(){ gl_FragColor = vec4(mix(v, hor, d), 1.);
#include <colorspace_fragment>
}`})),this.m.material.uniforms.cc={value:this.c},delete this.m.material.uniforms.c,this.m.frustumCulled=!1,t.add(this.m)}update(t,e){this.m.visible=Yt.night.value<.3&&!Yt.wet.value;let n=190,s=(Math.floor(t/n)+.5)*n,r=(Math.floor(e/n)+.5)*n;(Math.abs(this.c.x-t)>n*.8||Math.abs(this.c.z-e)>n*.8)&&this.c.set(s,0,r)}};var ae=i=>document.querySelector(i),hM=document.documentElement.dataset.base||"./",Pi=new URLSearchParams(location.search),kf="https://belvoid.com/raipur",ii=matchMedia("(pointer: coarse)").matches||Pi.has("touch");ii&&document.body.classList.add("touch");var Oh={basic:{view:230,tex:0,shadow:0,trees:34,treeNear:32,traffic:9,peds:5,pr:1,rain:200},low:{view:300,tex:128,shadow:0,trees:60,treeNear:45,traffic:14,peds:8,pr:1.25},mid:{view:440,tex:256,shadow:1024,trees:95,treeNear:70,traffic:20,peds:14,lamp:1,pr:1.5,leaf:1,shine:1,detail:1,rain:900,post:ii?0:1},high:{view:760,tex:512,shadow:2048,trees:150,treeNear:130,traffic:34,peds:26,lamp:1,pr:ii?1.75:2,leaf:1,shine:1,detail:1,rain:1800,post:2}},ce={get(i,t){try{return JSON.parse(localStorage.getItem("raftaar_"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("raftaar_"+i,JSON.stringify(t))}catch{}}},le=Ao[Pi.get("city")]||Ao[ce.get("reg","")]||Ao.raipur,f0=le.id==="raipur"?"found":"found_"+le.id,d0=le.id==="raipur"?"best":"best_"+le.id,$m=le.id==="raipur"?"day":"day_"+le.id,Zm=["high","mid","low","basic"],p0=i=>Zm[Math.min(3,Zm.indexOf(i)+1)],In=Oh[Pi.get("q")]?Pi.get("q"):ce.get("q",null);Oh[In]||(In=ii?"low":"high");ce.get("run",null)===In&&!Oh[Pi.get("q")]&&(In=p0(In),ce.set("q",In)),Pi.has("test")||ce.set("run",In);var On={...Oh[In]};We.v=In==="basic"?2:In==="low"?1:0;var Rr=()=>ce.set("run",null);addEventListener("pagehide",Rr);document.addEventListener("visibilitychange",()=>{document.hidden&&Rr()});async function uM(){let i=ae("#bar i"),t=document.documentElement.dataset.v,e=t?"?v="+t:"",n=["map.json","buildings.bin","roads.bin"],s=le.size.reduce((u,d)=>u+d),r=[0,0,0],a=async u=>{for(let d=0;;d++)try{return await o(u)}catch(f){if(d>3)throw f;await new Promise(p=>setTimeout(p,500*2**d))}},o=async u=>{let d=await fetch(`${hM}${le.dir}${u}${e}`);if(!d.ok)throw new Error(u+" "+d.status);let f=d.body?.getReader();if(!f)return d.arrayBuffer();let p=[],m=0;for(;;){let{done:x,value:v}=await f.read();if(x)break;p.push(v),m+=v.length,r[n.indexOf(u)]=m,i.style.width=5+80*Math.min(1,r.reduce((S,y)=>S+y)/s)+"%"}let g=new Uint8Array(m);m=0;for(let x of p)g.set(x,m),m+=x.length;return g.buffer},[l,c,h]=await Promise.all([...n.map(a),document.fonts.load('700 30px "Baloo 2"',"\u0930\u093E\u092F\u092A\u0941\u0930 A").catch(()=>{})]);return i.style.width="88%",await new Promise(u=>setTimeout(u,30)),[JSON.parse(new TextDecoder().decode(l)),c,h]}var m0=new fh,Jm=["\u0938\u094B\u092E\u093E\u0930\u0942","\u092C\u093F\u0938\u093E\u0932\u093F\u0915","\u0926\u0941\u0932\u093E\u0930\u0940","\u092B\u0941\u0932\u0917\u091C\u0930\u093E","\u0930\u092E\u094C\u0924\u0940\u0928","\u092E\u0928\u091F\u094B\u0930\u093E","\u092E\u0902\u0917\u0932\u0942"],hi=new Set(ce.get("own",["car"])),Li=ce.get("cols",{car:"#eceae2"}),es=ce.get("ups",{}),fn=ce.get("mine","car"),Bn=null,g0,Ph,Lh=new gh(m0),He={a:0,p:.2,d:9},Ci=null,Ai="car",Dh,Hf,x0,_0,v0,y0,Km=0,jm=-9,yn,Je,ne,Ni,yt,C,Me,De=m0,qe="title",ke=0,Lo=0,tn=0,Ro=0,Sr=1,qs=0,Ah=0,va=0;var Y=null,on=null,an=null,Gf=0,Vn=ce.get("cash",0),si=new Set(ce.get(f0,[])),pa=ce.get(d0,null),Er,ci,Zf,Nh,zo={m:"\u092C\u0941\u0927\u093E\u0930\u0942",f:"\u0938\u0941\u0915\u0935\u093E\u0930\u094B"},en={g:"m",n:"",...ce.get("hero",{})};zo[en.g]||(en.g="m");var Fo=()=>en.n||zo[en.g],zn={steer:0,gas:0,brake:0,hand:!1},Gn={},Ms={},Uf={crash(i,t){Lo=Math.min(1,i*.06),De.crash(i),t==="cow"?(De.moo(),ge("\u0905\u0930\u0947! \u0917\u090A \u092E\u093E\u0924\u093E \u0939\u0947","Slow down for cows")):t==="vehicle"&&i>5?Vf(.22+i*.02):t==="police"&&i>4?Vf(.08):t==="water"&&ge("\u0906\u0918\u0942 \u0924\u0930\u093F\u092F\u093E \u0939\u0947!","Water ahead"),CM(i),Y?.type==="sawari"&&Y.on&&i>5&&(Y.fare=Math.max(10,Y.fare-5)),Y?.type==="rescue"&&Y.i&&i>4&&(Y.left-=4,ge("\u0927\u0940\u0930\u0947! \u092E\u0930\u0940\u091C \u0939\u0947","-4 s"))},scare(){Math.random()<.5&&dM(["\u090F \u092D\u0907\u092F\u093E!","\u0926\u0947\u0916 \u0915\u0947 \u0917\u093E!","\u0905\u0930\u0947 \u0926\u0926\u093E!","\u0927\u0940\u0930\u0947 \u091A\u0932\u0935!"][Math.random()*4|0])},honk(i,t){t<60&&De.horn(i.t)},siren(){ge("\u092A\u0941\u0932\u093F\u0938 \u092A\u093E\u091B\u0942 \u092A\u0930\u0947 \u0939\u0947!","Lose them or pay the challan")},edge(){ge("\u0928\u0915\u094D\u0938\u093E \u0938\u093F\u0930\u093E\u0917\u0947","The map ends here")}},Uh=-99,Qm=-99,ya=()=>Ao[le.to];function fM(){let i=yt.sites.gateAt,t=li("ghadi")?.tower;if(Math.hypot(C.x-i.x,C.z-i.z)<90&&(ke-Uh>25&&ge(`${ya().hi} \u0915\u0947 \u0930\u0926\u094D\u0926\u093E`,`Drive through the gate to ${ya().en}`,3e3),Uh=ke),!Y&&!C.onFoot&&yt.sites.through(C))return Jf(1);t&&Math.hypot(C.x-t[0],C.z-t[1])<70&&(ke-Qm>90&&De.chime(),Qm=ke)}function Jf(i){if(Ma)return;Ma=!0,ce.set("reg",le.to);try{i&&(sessionStorage.go=JSON.stringify([C.type,C.col,Math.max(0,C.vf||0),Ni.name]))}catch{}Rr(),De.win(),ae("#load p").textContent=`${ya().hi} \u091C\u093E\u0935\u0924 \u0939\u0928\u2026 On the way to ${ya().en}`,ae("#bar i").style.width="0",document.body.classList.remove("ready");let t=new URL(location.href);t.searchParams.has("city")&&t.searchParams.set("city",le.to),setTimeout(()=>{t.href===location.href?location.reload():location.replace(t.href)},350)}function Vf(i){let t=Math.floor(C.heat);C.heat=Math.min(3,C.heat+i),Math.floor(C.heat)>t&&De.tick()}var t0;function ge(i,t="",e=2300){let n=ae("#toast");n.querySelector("b").textContent=i,n.querySelector("span").textContent=t,n.classList.toggle("mid",e<1e3),n.classList.add("on"),clearTimeout(t0),t0=setTimeout(()=>n.classList.remove("on"),ii?Math.min(e,1900):e)}var e0;function dM(i){let t=ae("#bubble");t.textContent=i,t.classList.add("on"),clearTimeout(e0),e0=setTimeout(()=>t.classList.remove("on"),900)}function ei(i){Vn=Math.max(0,Vn+i),ce.set("cash",Vn);let t=ae("#cash");t.textContent="\u20B9"+Vn.toLocaleString("en-IN"),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}var ma=ae("#mini"),ee=ma.getContext("2d"),Do=document.createElement("canvas"),xs=420;Do.width=Do.height=We.v?640:1024;var da=null;function M0(i,t,e,n,s,r){let a=u=>(u-e)*t,o=u=>(u-n)*t,l=u=>{let d=1e9,f=-1e9,p=1e9,m=-1e9;for(let g=0;g<u.length;g+=2)d=Math.min(d,u[g]),f=Math.max(f,u[g]),p=Math.min(p,u[g+1]),m=Math.max(m,u[g+1]);return f<e||d>s||m<n||p>r},c=[[],[],[],[],[],[]];for(let u of s-e<3e3?yt.within(e,n,s,r):yt.edges)c[Math.min(5,u.k)].push(u);i.fillStyle="#e9dcc2",i.fillRect(0,0,(s-e)*t,(r-n)*t);let h=u=>{i.beginPath();for(let d of u){for(let f=0;f<d.length;f+=2)f?i.lineTo(a(d[f]),o(d[f+1])):i.moveTo(a(d[f]),o(d[f+1]));i.closePath()}i.fill("evenodd")};for(let u of yt.green)l(u.r[0])||(i.fillStyle=["#a9c77c","#d8cf94","#ddd3a6"][u.k],h(u.r));i.fillStyle="#6fb0cf";for(let u of yt.water)l(u.r[0])||h(u.r);i.strokeStyle="#7b6d60",i.lineWidth=Math.max(1,3*t),i.setLineDash([4,3]);for(let u of yt.map.rail){i.beginPath();for(let d=0;d<u.length;d+=2)i.lineTo(a(u[d]/5),o(u[d+1]/5));i.stroke()}i.setLineDash([]),i.lineCap=i.lineJoin="round";for(let u of[0,1])for(let d of[5,4,3,2,1,0]){if(!u&&d>3&&t<.3)continue;i.beginPath();for(let p of c[d])p.trace(i,a,o);let f=[12,12,10,8,5,4.4][d]*t;u?(i.strokeStyle=d<=1?"#f2b134":d<=3?"#fff6e0":"#fbf5e8",i.lineWidth=Math.max(d>3?.5:1,f)):(i.strokeStyle="#a08a68",i.lineWidth=Math.max(d>3?.5:1,f)+(d>3?t<.3?0:1.2:1.6)),i.stroke()}}function pM(){let i=ma.width,t=C.speed>15?.9:1.25,e=devicePixelRatio>1?1.4:1;ee.save(),ee.clearRect(0,0,i,i),ee.beginPath(),ee.arc(i/2,i/2,i/2,0,7),ee.clip(),ee.fillStyle="#cdbd9b",ee.fillRect(0,0,i,i),ee.translate(i/2,i*.62),ee.rotate(tn+Math.PI);let n=t*e/1.15;if(ee.scale(n,n),(!da||Math.hypot(da[0]-C.x,da[1]-C.z)>190)&&(da=[C.x,C.z],M0(Do.getContext("2d"),Do.width/2/xs,C.x-xs,C.z-xs,C.x+xs,C.z+xs)),ee.drawImage(Do,da[0]-xs-C.x,da[1]-xs-C.z,2*xs,2*xs),an){ee.strokeStyle="#7a1fd0",ee.lineWidth=7,ee.lineJoin=ee.lineCap="round",ee.beginPath();for(let a of an)ee.lineTo(a[0]-C.x,a[1]-C.z);ee.stroke()}let s=(a,o,l,c)=>{ee.fillStyle=l,ee.strokeStyle="#fff",ee.lineWidth=1.6,ee.beginPath(),ee.arc(a-C.x,o-C.z,c,0,7),ee.fill(),ee.stroke()};for(let a of yt.places)Math.hypot(a.x-C.x,a.z-C.z)<200&&s(a.x,a.z,si.has(a.id)?"#1f8a4d":a.old?"#ffb81c":"#e4572e",5);for(let a of Me.cops)s(a.x,a.z,Math.floor(ke*5)%2?"#e02020":"#2050e0",5);ee.restore(),ee.save();let r=Tr();if(r){let a=r.x-C.x,o=r.z-C.z,l=tn+Math.PI,c=Math.cos(l),h=Math.sin(l),u=(a*c-o*h)*n,d=(a*h+o*c)*n+i*.12,f=Math.hypot(u,d),p=i/2-9;f>p&&(u*=p/f,d*=p/f),ee.fillStyle="#7a1fd0",ee.strokeStyle="#fff",ee.lineWidth=2.5,ee.beginPath(),ee.arc(i/2+u,i/2+d,7,0,7),ee.fill(),ee.stroke()}ee.translate(i/2,i*.62),ee.rotate(-(C.h-tn)),ee.fillStyle="#c1121f",ee.strokeStyle="#fff",ee.lineWidth=2,ee.beginPath(),ee.moveTo(0,-10),ee.lineTo(7,8),ee.lineTo(0,4),ee.lineTo(-7,8),ee.closePath(),ee.fill(),ee.stroke(),ee.restore()}var Tr=()=>Y?Y.stops[Y.i]:on;function Zs(){let i=Tr();an=i?Me.route(C.x,C.z,i.x,i.z,C.y):null,Gf=1.5}var Di=i=>{let t=yt.nearest(i.rx??i.x,i.rz??i.z,80,i.id&&i.id!=="gol"?4:9)||yt.nearest(i.x,i.z,200);return{x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz,name:i.hi||"",en:i.en||"",w:t.e.w}},li=i=>yt.places.find(t=>t.id===i);function mM(){let i=Y&&(Y.type==="sawari"&&!Y.on||Y.type==="rescue"&&!Y.i||Y.type==="poha")?Y.stops[Y.i]:null;if(C.guest&&(C.guest.visible=Y?.type==="sawari"&&!!Y.on),!i){Me.hail=null;return}if(Me.hail?.g!==i){let e=yt.nearest(i.x,i.z,30,5)||{dx:0,dz:1,e:{w:5}},n=(e.e.w||5)/2+.7,s=1;yt.hit(i.x+e.dz*n,i.z-e.dx*n,.4)&&(s=-1),Me.hail={g:i,k:Y.i%3,c:["#e8b53a","#d9482b","#c04a8a"][Y.i%3],ph:0,sv:0,jump:0,x:i.x+e.dz*n*s,z:i.z-e.dx*n*s,h:0}}let t=Me.hail;t.h=Math.atan2(C.x-t.x,C.z-t.z)}function Wf(i,t){let e=null;for(let n=0;n<9;n++){let s=b0(C,i,t);if(s.len=Ii(C,s),(!e||s.len<e.len)&&(e=s),s.len>60&&s.len<260)break}return e}function b0(i,t,e){for(let n=0;n<60;n++){let s=Math.random()*6.283,r=t+Math.random()*(e-t),a=yt.nearest(i.x+Math.sin(s)*r,i.z+Math.cos(s)*r,40,5);if(a&&!a.e.br&&a.e.w>4.5&&a.e.len>20)return{x:a.x,z:a.z,name:a.e.n||"",en:"",w:a.e.w}}return Di(yt.hub)}function gM(i){if(i.id!=="gol"&&i.id!=="jai")return Di(i);let t=null;for(let r of new Set([...yt.near(i.x,i.z,40)].map(a=>a[0])))if(!r.br&&r.len>45)for(let a of[0,1]){if(a&&r.o)continue;let o=a?0:r.N-1,l=Math.hypot(r.x[o]-i.x,r.z[o]-i.z);l<(i.id==="gol"?26:19)&&(!t||r.k*100+l<t[0])&&(t=[r.k*100+l,r,a])}if(!t)return Di(i);let[,e,n]=t,s=Me.path(e,n?-1:1,e.len-34,0);return{x:s[0],z:s[1],e,dx:s[2],dz:s[3],w:e.w}}function Ri(i,t,e){let n=i.id?gM(i):i,s=n.e,r=s.o?0:s.w/4,a=Math.atan2(n.dx,n.dz);C.enter(t||(C.onFoot?fn:C.type),e||(C.onFoot?Li[fn]:C.col),n.x+n.dz*r,n.z-n.dx*r,a,0),C.heat=0,Me.cops.length=0,Me.a.length=0,Me.peds.length=0,Me.fresh=On.traffic,tn=a;for(let o=0;o<40&&yt.update(C.x,C.z,4);o++);}var Ii=(i,t)=>{let e=Me.route(i.x,i.z,t.x,t.z),n=0;if(e)for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n||Math.hypot(i.x-t.x,i.z-t.z)*1.4},Ff={poha:()=>{Ri(yt.hub,"bike","#e07b1a");let i=C,t=[];for(let e=0;e<5;e++){let n=null,s=1e9;for(let r=0;r<7&&s>750;r++){let a=b0(i,200,440),o=Ii(i,a);o<s&&(n=a,s=o)}t.push(n),i=n}Y={type:"poha",stops:t,i:0,left:14+Ii(C,t[0])/7.5,sum:0,r:8,stop:4},ge("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, 5 \u0918\u0930!","Deliver before it gets cold")},race:()=>{Ri(li(le.race[0]),...Rh("car","#c5342b")),Y={type:"race",stops:le.race.slice(1).map(e=>Di(li(e))),i:0,t:0,r:16,go:3};let i=0,t=C;for(let e of Y.stops)i+=Ii(t,e),t=e;Y.par=i,ge(le.raceHi,"As fast as you can",3200)},sawari:()=>{Ri(li(le.taxi),"auto","#1f7a3d"),Y={type:"sawari",stops:[Wf(60,170)],i:0,n:0,sum:0,left:70,r:8,stop:3.5,on:!1},ge("\u0938\u0935\u093E\u0930\u0940 \u092C\u0907\u0920\u093E\u0930\u0935","Pick up the passenger")},daily:()=>{let i=xM(),t=vn(i.n*7919),e=yt.places.filter(s=>!s.kind&&!s.more&&!["tanki","gudi"].includes(s.id)),n=[e[t()*e.length|0]];for(;n.length<4;){let s=n[n.length-1],r=e.filter(a=>{let o=Math.hypot(a.x-s.x,a.z-s.z);return!n.includes(a)&&o>450&&o<(le.id==="raipur"?1700:3200)});if(!r.length)break;n.push(r[t()*r.length|0])}Ri(n[0],...Rh("car","#2f5f9e")),Y={type:"race",day:i.k,from:n[0].hi,stops:n.slice(1).map(Di),i:0,t:0,r:16,go:3},ge("\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C",n.map(s=>s.en).join(" \u2192 "),4200)},rescue:()=>{let i=yt.places.filter(s=>{let r=Math.hypot(s.x-li(le.hosp).x,s.z-li(le.hosp).z);return r>900&&r<3200&&s.id!=="gate"}),t=i[Math.random()*i.length|0];Ri(t,"ambulance","#f7f7f5");let e=Wf(150,420),n=Di(li(le.hosp));n.name=le.hospHi,Y={type:"rescue",stops:[e,n],i:0,left:12+Ii(C,e)/11,r:8,stop:4,sum:0},ge("\u092E\u0930\u0940\u091C \u0932\u093E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935",`Fetch the patient, then ${le.hospEn}`,3600)},bus:()=>{let i=le.bus;Ri(li(i[0]),"bus","#2f8fc4"),Y={type:"bus",stops:i.slice(1).map(t=>Di(li(t))),i:0,sum:0,n:6,left:40,r:13,stop:3},Y.left+=Ii(C,Y.stops[0])/8,ge("\u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u093E\u0932\u0942!",`Stop at every board, ${le.busEn}`,3600)},chase:()=>{let i=yt.places.filter(e=>e.e.k<4&&e.id!=="gate"),t=i[Math.random()*i.length|0];Ri(t,...Rh("car","#1f2a36")),C.heat=2,Y={type:"chase",stops:[],i:0,t:0,sum:0},ge("\u092A\u0941\u0932\u093F\u0938 \u0932\u0947 \u092D\u093E\u0917\u0935!","Stay free for 90 seconds",3400)}},Rh=(i,t)=>["bus","truck","auto"].includes(fn)?[i,t]:[fn,Li[fn]||Ce[fn].cols[0]],xM=()=>{let i=new Date(Date.now()+198e5);return{n:Math.floor(i/864e5),k:i.toISOString().slice(0,10)}},Sh=ce.get("coach",0),vs=0,Ys=(i,t,e)=>{let n=ae("#coach");n.dataset.k!==i&&(n.dataset.k=i,n.hidden=!i,n.querySelector("b").textContent=i,n.querySelector("span").textContent=t||"",document.querySelectorAll(".pulse").forEach(s=>s.classList.remove("pulse")),e&&ae(e).classList.add("pulse"))};function S0(){let i=yt.places.filter(t=>!si.has(t.id)&&!t.tag).map(t=>({p:t,d:Math.hypot(t.rx-C.x,t.rz-C.z)})).filter(t=>t.d>60).sort((t,e)=>t.d-e.d).slice(0,4).map(t=>({p:t.p,d:Ii(C,Di(t.p))})).sort((t,e)=>t.d-e.d)[0];return i?(on={...Di(i.p),auto:1},Zs(),`${i.p.en}, ${i.d<950?Math.round(i.d/10)*10+" m":(i.d/1e3).toFixed(1)+" km"}`):""}function _M(i){if(Y||C.onFoot){Ys("");return}if(vs+=i,Sh===0)Ys(ii?"\u0930\u0947\u0938 \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935":"W \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935",ii?"Hold the green button to drive":"Hold W or the up arrow to drive","#right .go"),C.speed>6&&(Sh=1,vs=0);else if(Sh===1){if(Ys(ii?"\u092A\u093F\u0902\u092F\u0930 \u0917\u094B\u0932\u093E \u0932\u093E \u0916\u093F\u0938\u0915\u093E\u0935\u0935":"A \u0905\u0909 D \u0932\u0947 \u092E\u094B\u0921\u093C\u0935",ii?"Slide the yellow circle to steer":"Steer with A and D or the arrows","#steer"),Math.abs(zn.steer)<.25&&(vs-=i*.8),vs>.7){Sh=2,vs=0;let t=S0();Ys("\u0924\u0940\u0930 \u0915\u0947 \u092A\u093E\u091B\u0942 \u091A\u0932\u0935","Next: "+t),ce.set("coach",2)}}else vs>(ii?3.2:5)&&Ys("")}function vM(){if(!(Y||!on?.auto))if(on=null,an=null,si.size<6){let i=S0();i&&setTimeout(()=>{!Y&&on?.auto&&(Ys("\u0905\u092C \u0907\u0939\u093E\u0901 \u091A\u0932\u0935",i),vs=0)},3300)}else setTimeout(()=>{Y||(Ys("\u0905\u092C \u0924\u094B\u0930 \u092E\u0928!","Go anywhere, or pick a job from the menu","#tools [data-do=menu]"),vs=0)},3300)}var w0=0;function Ar(i){Ys(""),vs=0,w0=Ff[i]?ke:-9,jf.text="",mn(),qe="play",document.body.classList.add("play"),De.start(),on=null,Y=null,Ff[i]&&Ff[i](),Zs(),Cr()}function Xs(i,t,e,n){De[i?"win":"lose"]();let s=Y;Y=null,an=null,on=null,qe="over",ae("#end h2").textContent=t,ae("#end p").textContent=e,ae("#end .again").dataset.job=s.type,jf.text=n,mn("end"),Cr()}var _s=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`;function yM(i){if(!Y){on&&!on.auto&&Math.hypot(C.x-on.x,C.z-on.z)<18&&(ge("\u092A\u0939\u0941\u0901\u091A \u0917\u0947\u0935!",on.en||""),on=null,an=null,De.win());return}if(Y.type==="chase"){Y.t+=i,C.heat=Math.max(C.heat,Y.t>45?3:2),Y.t>=90&&(C.heat=0,ei(700),Xs(!0,"\u092C\u093E\u0901\u091A \u0917\u0947\u0935!","90 s, \u0907\u0928\u093E\u092E \u20B9700",`${le.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 90 \u0938\u0947\u0915\u0902\u0921 \u092C\u093E\u0901\u091A \u0915\u0947 \u092D\u093E\u0917 \u0917\u0947\u0902\u0935!`));return}let t=Y.stops[Y.i],e=Math.hypot(C.x-t.x,C.z-t.z),n=e<Y.r+t.w*.3&&(!Y.stop||C.speed<Y.stop);if(Y.type==="race"){if(Y.go>0){let s=Math.ceil(Y.go);Y.go-=i,C.vx=C.vz=0,Math.ceil(Y.go)!==s&&(Y.go>0?(ge(String(s-1),"",700),De.tick()):(ge("\u091A\u0932\u0935!","",900),De.win()));return}if(Y.t+=i,n){if(Y.i++,De.win(),Y.i>=Y.stops.length&&Y.day){let s=Y.t,r=ce.get($m,{}),a=r.k!==Y.day||s<r.t,o=a?s:r.t,l=a?500:200;return a&&ce.set($m,{k:Y.day,t:s}),ei(l),Xs(!0,"\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${_s(s)}, \u0907\u0928\u093E\u092E \u20B9${l}. Today's best: ${_s(o)}`,`\u0906\u091C \u0915\u0947 ${le.hi} \u0926\u0909\u0921\u093C: ${Y.from} \u0932\u0947 ${t.name}, ${_s(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}if(Y.i>=Y.stops.length){let s=Y.t,r=!pa||s<pa;r&&(pa=s,ce.set(d0,s));let a=s<Y.par/23?1e3:s<Y.par/17?600:300;return ei(a),Xs(!0,r?"\u0928\u0935\u093E \u0930\u093F\u0915\u0949\u0930\u094D\u0921!":"\u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${_s(s)}, \u0907\u0928\u093E\u092E \u20B9${a}. Best: ${_s(pa)}`,`${le.raceHi}, ${_s(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}ge(t.name,`${Y.i}/${Y.stops.length}  ${_s(Y.t)}`),Zs()}return}if(Y.left-=i,Y.left<=0)return Xs(Y.sum>0,"\u0938\u092E\u0947 \u0938\u093F\u0930\u093E\u0917\u0947!",Y.type==="rescue"?"\u092B\u0947\u0930 \u0915\u094B\u0938\u093F\u0938 \u0915\u0930\u0935":Y.type==="bus"?`${Y.i} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`:Y.type==="poha"?`${Y.i}/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`:`${Y.n} \u0938\u0935\u093E\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,Y.type==="rescue"?"":Y.type==="bus"?`${le.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:Y.type==="poha"?`${le.hi} \u092E ${Y.i} \u0918\u0930 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:`${le.hi} \u092E \u0911\u091F\u094B \u091A\u0932\u093E\u090F\u0902\u0935, ${Y.n} \u0938\u0935\u093E\u0930\u0940, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);if(n){if(De.win(),Y.type==="rescue"){if(!Y.i)return Y.i=1,Y.left+=8+Ii(C,Y.stops[1])/12,ge("\u0905\u092C \u0905\u0938\u094D\u092A\u0924\u093E\u0932!","Gently: every crash costs time",2600),Zs();let s=300+Math.round(Y.left)*8;return ei(s),Xs(!0,"\u092E\u0930\u0940\u091C \u092C\u093E\u0901\u091A \u0917\u0947!",`\u0915\u092E\u093E\u0908 \u20B9${s}`,`${le.hi} \u092E \u090F\u092E\u094D\u092C\u0941\u0932\u0947\u0902\u0938 \u091A\u0932\u093E\u0915\u0947 \u092E\u0930\u0940\u091C \u0932\u093E \u091F\u0947\u092E \u092E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935!`)}if(Y.type==="bus"){let s=Math.min(Y.n,1+Math.random()*6|0),r=2+Math.random()*8|0,a=s*10+40;return Y.sum+=a,ei(a),Y.i++,Y.i>=Y.stops.length?Xs(!0,"\u092C\u0938 \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`${Y.stops.length} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,`${le.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, ${le.busHi}, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`):(Y.n+=r-s,Y.left=Math.min(Y.left,45)+8+Ii(C,Y.stops[Y.i])/8,ge(t.name,`-${s} +${r}, \u20B9${a}`),Zs())}if(Y.type==="poha"){let s=60+Math.round(Y.left)*4;if(Y.sum+=s,ei(s),Y.i++,Y.i>=5)return Xs(!0,"\u091C\u092E\u094D\u092E\u094B \u092B\u0930\u093E \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`5/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,`${le.hi} \u092E 5 \u0918\u0930 \u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);Y.left+=6+Ii(C,Y.stops[Y.i])/8.5,ge(`\u0921\u093F\u0932\u0940\u0935\u0930\u0940 ${Y.i}/5`,`+\u20B9${s}`)}else if(Y.on)Y.n++,Y.sum+=Y.fare,ei(Y.fare),ge(`\u092D\u093E\u0921\u093C\u093E \u20B9${Y.fare}`,`${Y.n} \u0938\u0935\u093E\u0930\u0940 \u0939\u094B\u0917\u0947`),Y.on=!1,Y.stops=[Wf(70,200)],Y.i=0,Y.left+=8+Y.stops[0].len/8;else{let s=yt.places.filter(l=>{let c=Math.hypot(l.x-C.x,l.z-C.z);return c>350&&c<1500&&l.id!=="gate"}),r=s[Math.random()*s.length|0]||yt.hub,a=Di(r),o=Ii(C,a);Y.on=!0,Y.stops=[a],Y.i=0,Y.fare=Math.round(20+o*.06),Y.left+=o/8.5+4,Y.who=Jm[Math.random()*Jm.length|0],ge(`${Y.who}: ${r.hi} \u091A\u0932\u0935!`,`${r.en}, fare \u20B9${Y.fare}`,3e3)}Zs()}}function MM(){for(let i of yt.places)if(!si.has(i.id)&&Math.min(Math.hypot(i.x-C.x,i.z-C.z),Math.hypot(i.rx-C.x,i.rz-C.z))<(i.old?20:i.kind==="big"?36:i.kind?16:34)){si.add(i.id),ce.set(f0,[...si]);let t=i.old?100:50;ei(t),De.win(),ge(i.hi,i.old?`\u092A\u0941\u0930\u093E\u0928\u093E \u0926\u0941\u0915\u093E\u0928, ${i.old}. ${i.en}, +\u20B9${t}`:`${i.en}: ${si.size}/${yt.places.length} \u091C\u0917\u093E \u092E\u093F\u0932\u093F\u0938, +\u20B9${t}`,3200),Cr(),si.size===yt.places.length&&ge(`\u092A\u0942\u0930\u093E ${le.hi} \u0918\u0942\u092E \u0921\u093E\u0930\u0947\u0935!`,`All ${yt.places.length} places found`,5e3),on?.auto&&(on.en===i.en||Math.hypot(C.x-on.x,C.z-on.z)<60)&&vM();break}}function mn(i){Ci==="hero"&&i!=="hero"&&(Kf(),C.man.visible=C.onFoot),Ci==="garage"&&i!=="garage"&&(C.setVehicle($s[0],$s[1]),C.root.visible=!$s[2],C.man.visible=$s[2]),i==="garage"&&($s=[C.type,C.col,C.onFoot],C.root.visible=!0),Ci=i,document.body.classList.toggle("photo",i==="photo"||i==="garage"||i==="hero"),document.querySelectorAll(".panel").forEach(t=>{t.hidden=t.id!==i}),document.body.classList.toggle("paneled",!!i),!i&&qe!=="title"?qe="play":i&&qe==="play"&&i!=="title"&&(qe="pause")}var $s,No={car:0,cycle:200,bike:800,auto:1200,jeep:2500,suv:3e3,bus:5e3,truck:6e3},bM={car:"\u0915\u093E\u0930",cycle:"\u0938\u093E\u0907\u0915\u093F\u0932",jeep:"\u091C\u0940\u092A",bike:"\u092B\u091F\u092B\u091F\u0940",auto:"\u0911\u091F\u094B",suv:"\u092C\u0921\u093C\u0947 \u0917\u093E\u0921\u093C\u0940",bus:"\u092C\u0938",truck:"\u091F\u094D\u0930\u0915"},n0=Object.fromEntries(Object.entries(Ce).map(([i,t])=>[i,{top:t.top,acc:t.acc}])),Fh=()=>{for(let i in No){let t=hi.has(i)&&es[i]||0;Ce[i].top=n0[i].top*(1+t*.06),Ce[i].acc=n0[i].acc*(1+t*.1)}};Fh();var SM=i=>[...String(i||"").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .'\u200c\u200d-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("");function Bh(){C.setHero(en.g);for(let i of yt.homes)i.sign(i.k===en.g?Fo():zo[i.k]);document.querySelectorAll("[data-me]").forEach(i=>{i.textContent=Fo()})}function zh(){if(ae("#hname").value=en.n,ae("#hname").placeholder=zo[en.g],document.querySelectorAll("[data-do=he]").forEach(i=>i.classList.toggle("sel",i.dataset.v===en.g)),T0(),!C.onFoot){let i=C.S.hw+1,t=[1,-1].find(e=>!yt.hit(C.x+Math.cos(C.h)*i*e,C.z-Math.sin(C.h)*i*e,.4))||1;C.man.position.set(C.x+Math.cos(C.h)*i*t,C.y+.12,C.z-Math.sin(C.h)*i*t),C.man.rotation.y=C.h,C.walkMat.u.act.value.set(0,0,1),C.man.visible=!0}}function Kf(){let i=SM(ae("#hname").value);i!==en.n&&(en.n=i,ce.set("hero",en),Bh(),kh())}var E0=()=>yt.homes.find(i=>i.k===en.g);function Xf(){let i=E0();if(!i){try{sessionStorage.home=1}catch{}return Jf()}Y=null,on=null,an=null,document.body.classList.contains("play")||Ar("free");let t=yt.nearest(i.yx,i.yz,60,5);Ri({id:null,x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz},...Rh("car","#eceae2")),C.h=tn=Math.atan2(i.yx-C.x,i.yz-C.z),mn()}var zf=!1;function wM(){let i=E0();if(!i)return;let t=Math.hypot(C.x-i.yx,C.z-i.yz);if(t>40&&(zf=!1),t<17&&C.speed<7&&!zf){if(zf=!0,Y)return;let e=C.heat>0;C.heat=0,Me.cops.length=0,De.win(),ge(`\u0918\u0930 \u0906 \u0917\u0947\u0935, ${Fo()}!`,e?"Home. The police have given up":"Welcome home",3200),kh()}}var ni=ce.get("code",""),Uo="",Of=0,qf=()=>({n:en.n,g:en.g,c:Vn,own:[...hi],ups:es,cols:Li});async function Ch(i){let t=await fetch("/api/game-save",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}),e=await t.json().catch(()=>({}));if(!t.ok)throw Object.assign(new Error(e.error||"No answer"),{code:e.code});return e}function T0(i=""){let t=!!ni;ae("#con").hidden=!t,ae("#coff").hidden=t,ae("#ccode").textContent=ni,ae("#cmsg").textContent=i}function kh(i){if(!ni||Of&&!i)return;let t=async()=>{Of=0;let e=JSON.stringify(qf());if(!(e===Uo||!ni))try{await Ch({do:"put",code:ni,d:JSON.parse(e)}),Uo=e}catch(n){n.code==="NO_SAVE"&&(ni="",ce.set("code",""))}};if(i)return t();Of=setTimeout(t,2e4)}async function EM(i){let t=e=>T0(e);try{if(i==="cnew"){t("..."),Kf();let e=qf();ni=(await Ch({do:"new",d:e})).code,Uo=JSON.stringify(e),ce.set("code",ni),t("\u092C\u093E\u0901\u091A \u0917\u0947! Saved. Write the code down or take a picture of it.")}else if(i==="cload"){let e=ae("#cin").value.toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/(.{4})(?=.)/g,"$1-");if(e.length!==14)return t("The code has 12 letters and numbers.");t("...");let{d:n}=await Ch({do:"get",code:e});ni=e,ce.set("code",e),en={n:n.n,g:n.g},ce.set("hero",en),Vn=n.c,ce.set("cash",Vn),hi.clear();for(let s of n.own)hi.add(s);ce.set("own",[...hi]);for(let s in es)delete es[s];Object.assign(es,n.ups),ce.set("ups",es),Object.assign(Li,n.cols),ce.set("cols",Li),hi.has(fn)||(fn="car",ce.set("mine",fn)),Fh(),Uo=JSON.stringify(qf()),Bh(),zh(),Cr(),t(`Welcome back, ${Fo()}!`)}else i==="cdel"?(t("..."),await Ch({do:"del",code:ni}),ni="",Uo="",ce.set("code",""),t("\u092E\u0947\u091F\u093E \u0917\u0947. The online copy is deleted. The game on this phone stays.")):i==="ccopy"&&(await navigator.clipboard.writeText(ni),t("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947. Copied."))}catch(e){t(e.code==="NO_SAVE"?"No game has this code.":"\u0928\u0907 \u0939\u094B\u0907\u0938\u0964 It did not work. Try again in a while.")}}function ga(i=fn){Ai=i;let t=hi.has(i),e=Li[i]||Ce[i].cols[0],n=es[i]||0,s=ae("#gar");C.setVehicle(i,e);let r=a=>{let o=document.createElement("div");return o.innerHTML=a,o};s.replaceChildren(r(`<div class="tabs">${Object.keys(No).map(a=>`<button data-do="gt" data-v="${a}" class="${a===i?"sel":""}">${bM[a]}${hi.has(a)?"":`<small>\u20B9${No[a].toLocaleString("en-IN")}</small>`}</button>`).join("")}</div>`),r(`<div class="sw">${Ce[i].cols.concat(["#c21f7a","#0f8f86","#f2c313"]).filter((a,o,l)=>l.indexOf(a)===o).map(a=>`<button data-do="gc" data-v="${a}" aria-label="\u0930\u0902\u0917 ${a}" style="background:${a}" class="${a===e?"sel":""}"></button>`).join("")}</div>`),r(`<p class="fine">Top speed ${Math.round(Ce[i].top*3.6)} km/h. \u0907\u0902\u091C\u0928 ${n}/3. \u0924\u094B\u0930 \u0924\u0940\u0930 \u20B9${Vn.toLocaleString("en-IN")}</p>`),r(t?`<div class="two"><button data-do="gu" ${n>2?"disabled":""}>${n>2?"\u0907\u0902\u091C\u0928 \u092A\u0942\u0930\u093E":`\u0907\u0902\u091C\u0928 \u092C\u0922\u093C\u093E\u0935\u0935 \u20B9${600*(n+1)}`}</button><button class="main" data-do="gs">\u090F\u0932\u093E \u091A\u0932\u093E\u0935\u0935</button></div>`:`<button class="main" data-do="gb">\u092C\u093F\u0938\u093E\u0935\u0935 \u20B9${No[i].toLocaleString("en-IN")}</button>`))}var i0=i=>Vn<i?(ge("\u092A\u0907\u0938\u093E \u0915\u092E\u0924\u0940 \u0939\u0947",`\u20B9${i-Vn} more needed`),!1):(ei(-i),De.win(),!0),s0={gt:i=>ga(i),gc:i=>{Li[Ai]=i,hi.has(Ai)&&ce.set("cols",Li),ga(Ai)},gb:()=>{i0(No[Ai])&&(hi.add(Ai),ce.set("own",[...hi]),ce.set("cols",Li),Fh(),ga(Ai))},gu:()=>{let i=es[Ai]||0;i<3&&i0(600*(i+1))&&(es[Ai]=i+1,ce.set("ups",es),Fh(),ga(Ai))},gs:()=>{fn=Ai,ce.set("mine",fn),$s=[fn,Li[fn]||Ce[fn].cols[0],!1];let i=C.onFoot,t=C.x,e=C.z,n=C.h,s=C.y;mn(),(i||qe==="play")&&C.enter($s[0],$s[1],t,e,n,s),document.body.classList.contains("play")||Ar("free")}};async function TM(){Qf();let i=ae("#view"),t=Math.min(1,1600/Math.max(i.width,i.height)),e=document.createElement("canvas");e.width=i.width*t,e.height=i.height*t;let n=e.getContext("2d");n.drawImage(i,0,0,e.width,e.height);let s=Math.min(e.width,e.height*1.2)/100,r=13*s;n.fillStyle="#c1272d",n.fillRect(0,e.height-r,e.width,r),n.fillStyle="#fff",n.textBaseline="middle",n.font=`700 ${8*s}px ${Qe}`,n.fillText("\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E",4*s,e.height-r*.47),n.textAlign="right",n.font=`600 ${4.4*s}px ${Qe}`,n.fillText(kf.replace("https://",""),e.width-4*s,e.height-r*.47),n.font=`600 ${2.2*s}px ${Qe}`,n.fillStyle="#ffffffc8",n.fillText("Map \xA9 OpenStreetMap contributors",e.width-2*s,e.height-r-2.4*s);let a=await new Promise(c=>e.toBlob(c,"image/jpeg",.9)),o=new File([a],"raipuriha.jpg",{type:"image/jpeg"});if(De.tick(),ii&&navigator.canShare?.({files:[o]}))try{await navigator.share({files:[o],text:`\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: ${kf}`});return}catch(c){if(c.name==="AbortError")return}let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o.name,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),ge("\u092B\u094B\u091F\u094B \u092C\u0928 \u0917\u0947!","Saved to your downloads")}var jf={text:""};function A0(){return`${jf.text||`${le.hi} \u092E ${si.size}/${yt.places.length} \u091C\u0917\u093E \u0916\u094B\u091C \u0921\u093E\u0930\u0947\u0902\u0935, \u20B9${Vn} \u0915\u092E\u093E\u090F\u0902\u0935!`}
\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: \u0905\u092A\u0928 \u0930\u0907\u092A\u0941\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u091A\u0932\u093E\u0935\u0935, \u092B\u094D\u0930\u0940 \u092E: ${kf}`}function _a(){let i=ae("#mapbox"),t=ae("#mapc"),e=Math.max((i.clientHeight||innerHeight*.6)/(2*yt.hz),i.clientWidth/(2*yt.hx),.13),n=2*yt.hz*e,s=Math.min(2,devicePixelRatio||1,Math.sqrt((We.v?5e6:14e6)/(4*yt.hx*yt.hz*e*e)));t.width=2*yt.hx*e*s,t.height=n*s,t.style.width=2*yt.hx*e+"px",t.style.height=n+"px";let r=t.getContext("2d");r.scale(s,s),M0(r,e,-yt.hx,-yt.hz,yt.hx,yt.hz);let a=h=>(h+yt.hx)*e,o=h=>(h+yt.hz)*e,l=Tr()&&Me.route(C.x,C.z,Tr().x,Tr().z);if(l){r.strokeStyle="#7a1fd0",r.lineWidth=4,r.beginPath();for(let h of l)r.lineTo(a(h[0]),o(h[1]));r.stroke()}r.textAlign="center",r.lineJoin="round";let c=[];for(let h of yt.places){r.fillStyle=si.has(h.id)?"#1f8a4d":h.old?"#ffb81c":"#e4572e",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.arc(a(h.x),o(h.z),5,0,7),r.fill(),r.stroke(),h.id==="gate"&&(r.fillStyle="#0b5a3c",r.fillRect(a(h.x)-11,o(h.z)-8,22,16),r.strokeRect(a(h.x)-11,o(h.z)-8,22,16)),r.font=`700 13px ${Qe}`;let u=r.measureText(h.hi).width,d=[[0,-9],[0,19],[u/2+9,5],[-u/2-9,5],[0,-23],[0,32]].map(([m,g])=>[a(h.x)+m,o(h.z)+g]).find(([m,g])=>!c.some(x=>Math.abs(x[0]-m)<(x[2]+u)/2+3&&Math.abs(x[1]-g)<14));if(!d)continue;let[f,p]=d;c.push([f,p,u]),r.lineWidth=4,r.strokeStyle="#fffaf0",r.strokeText(h.hi,f,p),r.fillStyle="#2b1a10",r.fillText(h.hi,f,p)}for(let h of yt.homes){let u=a(h.x),d=o(h.z);r.fillStyle=h.k==="m"?"#1f6fae":"#c21f7a",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(u-10,d-1),r.lineTo(u,d-11),r.lineTo(u+10,d-1),r.lineTo(u+7,d-1),r.lineTo(u+7,d+8),r.lineTo(u-7,d+8),r.lineTo(u-7,d-1),r.closePath(),r.fill(),r.stroke(),r.font=`700 13px ${Qe}`,r.lineWidth=4,r.strokeStyle="#fffaf0";let f=(h.k===en.g?Fo():zo[h.k])+" \u0915\u0947 \u0918\u0930";r.strokeText(f,u,d+22),r.fillStyle="#2b1a10",r.fillText(f,u,d+22)}r.save(),r.translate(a(C.x),o(C.z)),r.rotate(Math.PI-C.h),r.fillStyle="#c1121f",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-12),r.lineTo(8,9),r.lineTo(0,5),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore(),i.scrollLeft=a(C.x)-i.clientWidth/2,i.scrollTop=o(C.z)-i.clientHeight/2,ae("#mapgo").hidden=!0,t.onclick=h=>{let u=t.getBoundingClientRect(),d=(h.clientX-u.left)/e-yt.hx,f=(h.clientY-u.top)/e-yt.hz,p=yt.places.find(x=>Math.hypot(x.x-d,x.z-f)*e<20),m=p||yt.nearest(d,f,160,5);if(!m)return;let g=p?Di(p):{x:m.x,z:m.z,e:m.e,dx:m.dx,dz:m.dz,w:m.e.w,name:m.e.n,en:m.e.n};_a.t=g,ae("#mapgo").hidden=!1,ae("#mapgo b").textContent=p?p.hi:m.e.n||"\u090F \u0938\u0921\u093C\u0915"}}document.addEventListener("click",i=>{let t=i.target.closest("[data-do]");if(!t)return;let e=t.dataset.do;if(De.start(),e==="job")u0(),Ar(t.dataset.job);else if(e==="free")u0(),Ar("free");else if(e==="menu")Y=null,an=null,mn("menu"),Cr();else if(e==="close")qe==="over"&&(qe="pause"),mn();else if(e==="map")mn("map"),_a();else if(e==="time"){let n=(Ws.indexOf(Ni.name)+1)%Ws.length;xa(Ws[n])}else e==="cam"?va=(va+1)%3:e==="horn"?R0():e==="exit"?C0():e==="mute"?(De.mute(De.on),t.classList.toggle("off",!De.on)):s0[e]?s0[e](t.dataset.v):e==="garage"?(Y=null,an=null,mn("garage"),ga(C.onFoot||!hi.has(C.type)?fn:C.type)):e==="travel"?Jf():e==="hero"?(mn("hero"),zh()):e==="he"?(Kf(),en.g=t.dataset.v,ce.set("hero",en),Bh(),zh(),kh()):e==="home"?Xf():/^c(new|load|del|copy)$/.test(e)?EM(e):e==="photo"?(He={a:C.h+2.5,p:.16,d:C.onFoot?4:C.S.cd*1.15},mn("photo")):e==="snap"?TM():e==="radio"?document.querySelectorAll("[data-do=radio]").forEach(n=>n.classList.toggle("sel",Lh.toggle()||Lh.on)):e==="gps"?(Y=null,on=_a.t,mn(),Zs()):e==="jump"?(Y=null,on=null,an=null,Ri(_a.t),mn()):e==="copy"?navigator.clipboard?.writeText(A0()).then(()=>ge("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947","Paste it anywhere")).catch(()=>{}):e==="q"?(ce.set("q",t.dataset.q),Rr(),location.reload()):e==="reload"&&(Rr(),location.reload())});document.querySelectorAll(".wa").forEach(i=>i.addEventListener("click",()=>{i.href="https://wa.me/?text="+encodeURIComponent(A0())}));function R0(){De.horn(C.type);for(let i of Me.peds)Math.hypot(i.x-C.x,i.z-C.z)<14&&i.jump<=0&&(i.v=2.6)}function C0(){if(C.onFoot){let i=null,t=(e,n)=>{e<4.6&&(!i||e<i[0])&&(i=[e,n])};C.left&&t(Math.hypot(C.left.x-C.x,C.left.z-C.z)-1,()=>C.enter(C.left.t,C.left.c,C.left.x,C.left.z,C.left.h,C.left.y));for(let e of Me.a)t(Math.hypot(e.x-C.x,e.z-C.z)-1,()=>{Me.a.splice(Me.a.indexOf(e),1),C.enter(e.t,e.c,e.x,e.z,e.h,e.y),Vf(.3)});for(let e of yt.chunks.values())if(Math.hypot(e.cx-C.x,e.cz-C.z)<190)for(let n of e.items)Ce[n.t]&&!n.gone&&t(Math.hypot(n.x-C.x,n.z-C.z),()=>{n.gone=!0;let s=n.solid;s&&(s[2]=-9),C.enter(n.t,n.c,n.x,n.z,n.a,0)});i?(i[1](),ge(Ce[C.type].n,""),C.left&&(C.left=null)):ge("\u0924\u0940\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u0928\u0907 \u0939\u0947","Walk up to any vehicle")}else C.speed<5?(C.exit(),ge("\u0930\u0947\u0902\u0917\u0924 \u091A\u0932\u0935","Walk up to any vehicle to take it")):ge("\u092A\u0939\u093F\u0932\u0940 \u0930\u0941\u0915\u0935","Stop first")}var ys;function xa(i){On.lamp&&!ys&&(ys=new ao(16769712,0,48,.62,.7,1.1),Je.add(ys,ys.target)),ys&&(ys.intensity=i==="night"?46:0);let t=Ni.set(i,yt);Ni.env&&(C.mat.envMap=Ni.env,C.mat.needsUpdate=!0),yt.waterLite&&yt.waterLite.color.set(i==="night"?"#14263a":i==="rain"?"#5b757c":"#3f7f8c"),(qe==="play"||Ci==="photo")&&ge(t,""),$f=0}addEventListener("keydown",i=>{if(i.repeat||i.target.tagName==="INPUT")return;let t=i.code;Gn[t]=1,qe==="play"?(t==="KeyH"&&R0(),(t==="KeyF"||t==="Enter")&&C0(),t==="KeyC"&&(va=(va+1)%3),t==="KeyT"&&xa(Ws[(Ws.indexOf(Ni.name)+1)%Ws.length]),t==="KeyM"&&(mn("map"),_a()),(t==="Escape"||t==="KeyP")&&mn("menu"),/Arrow|Space/.test(t)&&i.preventDefault()):(t==="Escape"||t==="KeyM")&&qe==="pause"&&mn(),t==="KeyN"&&Lh.toggle(),t==="KeyG"&&qe==="play"&&(He={a:C.h+2.5,p:.16,d:C.onFoot?4:C.S.cd*1.15},mn("photo"))});addEventListener("keyup",i=>{delete Gn[i.code]});addEventListener("blur",()=>{for(let i in Gn)delete Gn[i];for(let i in Ms)Ms[i]=0});document.querySelectorAll("[data-hold]").forEach(i=>{let t=i.dataset.hold,e=n=>s=>{if(s.preventDefault(),Ms[t]=n,i.classList.toggle("dn",!!n),n&&i.setPointerCapture)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0))});{let i=ae("#steer"),t=i.querySelector("i"),e=null,n=r=>{let a=i.getBoundingClientRect(),o=ze(((r.clientX-a.left)/a.width-.5)*2.5,-1,1);Ms.st=-Math.sign(o)*Math.abs(o)**1.25,t.style.transform=`translateX(${o*a.width*.32}px)`},s=()=>{e=null,Ms.st=0,t.style.transform=""};i.addEventListener("pointerdown",r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}n(r)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&n(r)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,s)}{let i=ae("#view"),t=new Map,e=n=>{let s=t.get(n.pointerId);if(!(!s||Ci!=="photo")){if(t.size>1){let r=[...t].find(([l])=>l!==n.pointerId)[1],a=Math.hypot(s[0]-r[0],s[1]-r[1]),o=Math.hypot(n.clientX-r[0],n.clientY-r[1]);He.d=ze(He.d*a/(o||1),2.5,40)}else He.a-=(n.clientX-s[0])*.007,He.p=ze(He.p+(n.clientY-s[1])*.005,-.05,1.3);s[0]=n.clientX,s[1]=n.clientY}};i.addEventListener("pointerdown",n=>t.set(n.pointerId,[n.clientX,n.clientY])),addEventListener("pointermove",e);for(let n of["pointerup","pointercancel"])addEventListener(n,s=>t.delete(s.pointerId));addEventListener("wheel",n=>{Ci==="photo"&&(He.d=ze(He.d*(1+n.deltaY*.001),2.5,40))},{passive:!0})}{let i=ae("#view"),t=null,e=0;i.addEventListener("pointerdown",n=>{t=n.pointerId,e=n.clientX}),addEventListener("pointermove",n=>{n.pointerId===t&&(qs-=(n.clientX-e)*.006,e=n.clientX,Ah=1.6)}),addEventListener("pointerup",n=>{n.pointerId===t&&(t=null)})}document.addEventListener("contextmenu",i=>{qe==="play"&&i.preventDefault()});function AM(){let i=Gn.ArrowLeft||Gn.KeyA,t=Gn.ArrowRight||Gn.KeyD,e=(i?1:0)-(t?1:0)||Ms.st||0,n=navigator.getGamepads?.()[0];zn.gas=Gn.ArrowUp||Gn.KeyW||Ms.gas?1:0,zn.brake=Gn.ArrowDown||Gn.KeyS||Ms.brake?1:0,zn.hand=!!(Gn.Space||Ms.hand),n&&(Math.abs(n.axes[0])>.12&&(e=-n.axes[0]),zn.gas=Math.max(zn.gas,n.buttons[7]?.value||0),zn.brake=Math.max(zn.brake,n.buttons[6]?.value||0),zn.hand||=!!n.buttons[0]?.pressed),zn.steer=e}function RM(){let i=(e,n,s,r)=>{let a=new Ae;a.setAttribute("position",new Ue(new Float32Array(e*3).fill(-99),3));let o=document.createElement("canvas");o.width=o.height=32;let l=o.getContext("2d"),c=l.createRadialGradient(16,16,0,16,16,16);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,32);let h=new lr(a,new Cs({map:new qi(o),color:n,size:s,transparent:!0,depthWrite:!1,opacity:r?1:.34,blending:r?Mi:Us}));return h.frustumCulled=!1,Je.add(h),{p:h,n:e,i:0,v:new Float32Array(e*3),life:new Float32Array(e),up:r?-12:1.2}};Zf=i(40,16760928,.28,!0),Nh=i(70,14207150,2.4,!1),Er=new oe(new Ya(1,1,1,28,1,!0).translate(0,.5,0),new Ze({transparent:!0,depthWrite:!1,side:je,blending:Mi,uniforms:{time:Yt.time},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float time; varying vec2 u; void main(){ float a = pow(1. - u.y, 2.2) * (.55 + .25 * sin(u.y * 26. - time * 6.)); gl_FragColor = vec4(1., .62, .08, a * .8); }"})),Er.visible=!1,Er.renderOrder=3,Je.add(Er);let t=new Is;t.moveTo(0,1.1),t.lineTo(.75,-.1),t.lineTo(.28,-.1),t.lineTo(.28,-.9),t.lineTo(-.28,-.9),t.lineTo(-.28,-.1),t.lineTo(-.75,-.1),ci=new oe(new hr(t,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).rotateX(Math.PI/2).translate(0,.08,0),new we({color:16753951,emissive:16742912,emissiveIntensity:.45,fog:!1})),ci.scale.setScalar(.62),ci.rotation.order="YXZ",ci.rotation.x=-.75,ci.visible=!1,Je.add(ci)}function Yf(i,t,e,n,s,r,a,o){let l=i.i=(i.i+1)%i.n;i.p.geometry.attributes.position.setXYZ(l,t,e,n),i.v.set([s,r,a],l*3),i.life[l]=o}function CM(i){for(let t=0;t<Math.min(16,i*1.5);t++)Yf(Zf,C.x+Math.sin(C.h)*C.S.hl,C.y+.6,C.z+Math.cos(C.h)*C.S.hl,(Math.random()-.5)*9,Math.random()*6,(Math.random()-.5)*9,.5)}function IM(i){for(let t of[Zf,Nh]){let e=t.p.geometry.attributes.position;for(let n=0;n<t.n;n++)t.life[n]>0&&(t.life[n]-=i,t.v[n*3+1]+=t.up*i,e.setXYZ(n,e.getX(n)+t.v[n*3]*i,e.getY(n)+t.v[n*3+1]*i,e.getZ(n)+t.v[n*3+2]*i),t.life[n]<=0&&e.setY(n,-99));e.needsUpdate=!0}}var r0=new H,wh=new H;function I0(i,t){let e=C.S,n=C.onFoot,s=C.vf<-1.5&&!n,r=C.h,a=Math.min(1,i*(n?5:3.2+C.speed*.07));t&&(a=1),Ah>0?Ah-=i:qs+=(0-qs)*Math.min(1,i*4),tn=ti(tn+ti(r-tn)*a);let o=tn+qs+(s&&Ah<=0&&C.vf<-5,0),l=C.speed,c=va,h=(n?4.2:c===1?e.cd*1.6:e.cd)+l*.035,u=n?2.3:c===1?e.ch*2.6+1.6:e.ch*1.15+.95,d=n?1.55:e.ch*.95;Ro+=(C.y-Ro)*(t?1:Math.min(1,i*7));let f=ne.aspect<.8,p=h*(f?1.25:1);if(c===2&&!n)ne.position.set(C.x+Math.sin(C.h)*(e.hl*.35),C.y+e.ch*.98+.1,C.z+Math.cos(C.h)*e.hl*.35),wh.set(C.x+Math.sin(C.h+qs)*20,C.y+e.ch*.9,C.z+Math.cos(C.h+qs)*20),ne.lookAt(wh);else{wh.set(C.x+Math.sin(o)*(n?0:1.6),Ro+d,C.z+Math.cos(o)*(n?0:1.6));let g=1;for(let x=1;x<=8;x++){let v=x/8,S=C.x-Math.sin(o)*p*v,y=C.z-Math.cos(o)*p*v,w=yt.hit(S,y,.35,Ro+d+(u-d)*v);if(w&&!w[3]&&w[2]>.02){let M=v-.125;g=Math.max(.22,M);break}}Sr+=(g-Sr)*(t?1:Math.min(1,i*(g<Sr?14:2.5))),r0.set(C.x-Math.sin(o)*p*Sr,Ro+d+(u-d)*Sr+(1-Sr)*1.2,C.z-Math.cos(o)*p*Sr),ne.position.copy(r0),ne.lookAt(wh)}Lo>.01&&(ne.position.x+=(Math.random()-.5)*Lo*.3,ne.position.y+=(Math.random()-.5)*Lo*.3,Lo*=Math.exp(-7*i));let m=(f?72:58)+Math.min(16,l*.42);Math.abs(m-ne.fov)>.1&&(ne.fov+=(m-ne.fov)*Math.min(1,i*4),ne.updateProjectionMatrix())}var Eh=20,$f=0,wr=0,Co=0,a0="";function Cr(){ae("#cash").textContent="\u20B9"+Vn.toLocaleString("en-IN"),ae("#found").textContent=`${si.size}/${yt.places.length}`;let i=Math.floor(C.heat+.02);document.querySelectorAll("#heat i").forEach((o,l)=>o.classList.toggle("on",l<i)),ae("#kmh").textContent=Math.round(C.speed*3.6*(C.onFoot?.4:1));let t=ae("#job");if(t.hidden=!Y,Y){let o=Y.type==="chase"?Math.ceil(90-Y.t)+"s":Y.type==="race"?_s(Y.t):Math.max(0,Math.ceil(Y.left))+"s",l=Y.stops[Y.i],c=l?Math.round(Math.hypot(l.x-C.x,l.z-C.z)/10)*10:0;t.querySelector("b").textContent=o,t.classList.toggle("hot",Y.left<10),t.querySelector("span").textContent=Y.type==="chase"?"\u092D\u093E\u0917\u0935!":Y.type==="rescue"?`${Y.i?"\u0905\u0938\u094D\u092A\u0924\u093E\u0932":"\u092E\u0930\u0940\u091C"}, ${c} m`:Y.type==="bus"?`${l.name}, ${c} m`:Y.type==="poha"?`\u092B\u0930\u093E-\u091A\u0940\u0932\u093E ${Y.i+1}/5, ${c} m`:Y.type==="race"?`${l?.name}, ${c} m`:Y.on?`${l?.name}, ${c} m`:`\u0938\u0935\u093E\u0930\u0940 ${c} m`}let e=C.road&&C.road.d<14?C.road.e.n:"",n=/cho?wk/i.test(e)?"":e,s=260,r=null;for(let o of yt.places){let l=Math.hypot(o.x-C.x,o.z-C.z);l<s&&(s=l,r=o)}let a=r?r.hi+(n&&n!==r.en?" \xB7 "+n:""):n||le.hi;a!==a0&&(ae("#road").textContent=a0=a)}function P0(i){ke+=i,Yt.time.value=ke,Lh.update(),Ph.update(i),Dh.update(ke);{let n=qe==="play"?Ph.push(C):0;n&&Uf.crash(n,"train")}if(yt.waterMat.uniforms.time.value=ke,qe==="play"){AM(),Y?.go>0&&(zn.gas=zn.brake=0);let n=Math.ceil(i/.02);for(let s=0;s<n;s++)C.step(i/n,zn,Uf);if(Dh.jumped(C)&&!C.onFoot&&C.speed>2.5&&C.type!=="ambulance"&&!(C.heat>0)&&!["race","chase"].includes(Y?.type)&&ke-jm>6){jm=ke;let r=Math.min(Vn,20);r&&ei(-r),ge("\u0938\u093F\u0917\u094D\u0928\u0932 \u0924\u094B\u0921\u093C \u0926\u0947\u0935!",r?"Red light, fine \u20B920":"Red light. Stop next time")}if(Me.at=C,Me.eye=ne.position,mM(),_0.update(C),Hf.update(i,C,ke,(...s)=>Me.path(...s),()=>{Km++,ei(5),De.tick(),Km===1&&ge("\u0938\u093F\u0915\u094D\u0915\u093E!","\u20B95 each. Collect them on the road")}),Me.update(i,C,Uf,tn,ke),yM(i),_M(i),wr%12===0&&ke-w0>4&&(MM(),fM(),wM(),ni&&wr%600<12&&kh()),C.heat>0)if(Me.copD>95&&(C.heat=Math.max(0,C.heat-i*.045)),Me.cops.length&&Me.copD<8.5&&C.speed<2.6){if(Co+=i,Co>1.8){let s=Math.min(Vn,200*Math.max(1,Math.ceil(C.heat)));ei(-s),ge("\u091A\u093E\u0932\u093E\u0928 \u0915\u091F \u0917\u0947!",s?`Fine \u20B9${s}`:"Warning only, wallet empty",3500),De.lose(),C.heat=0,Me.cops.forEach(r=>{r.back=0}),Me.copD=1e9,Co=0,Y?.type==="chase"&&Xs(!1,"\u092A\u0915\u0921\u093C\u093E \u0917\u0947\u0935!",`${Math.floor(Y.t)} s`,`${le.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 ${Math.floor(Y.t)} \u0938\u0947\u0915\u0902\u0921 \u092D\u093E\u0917\u0947\u0902\u0935!`)}}else Co=Math.max(0,Co-i);if(C.slip>0&&!C.onFoot){let s=-C.S.hl*.7;Yf(Nh,C.x+Math.sin(C.h)*s+(Math.random()-.5),C.y+.3,C.z+Math.cos(C.h)*s+(Math.random()-.5),C.vx*.12,.5,C.vz*.12,.7)}else C.off&&C.speed>7&&wr%3===0&&Yf(Nh,C.x-Math.sin(C.h)*C.S.hl,.3,C.z-Math.cos(C.h)*C.S.hl,0,.6,0,.8);Gf-=i,Tr()&&Gf<0&&Zs(),I0(i),De.engine(C.speed,zn.gas,C.S.tone,C.slip,C.onFoot,Me.cops.length?Me.copD:1e9,ke)}else if(qe==="title"){Me.eye=null;let n=ke*.07+2.2,s=yt.places[0];C.root.visible=!0,Me.update(i,C,{},n+Math.PI,ke);let r=36,a=13+Math.sin(ke*.2)*2;for(;r>12&&yt.hit(s.x+Math.sin(n)*r,s.z+Math.cos(n)*r,3,a-2);)r-=1.5;Eh+=(r-Eh)*Math.min(1,i*1.2),ne.position.set(s.x+Math.sin(n)*Eh,a,s.z+Math.cos(n)*Eh),ne.lookAt(s.x,4,s.z),tn=n+Math.PI}else De.engine(0,0,1,0,!0,1e9,ke);if(Ci==="hero"){let n=C.man.position,s=C.man.rotation.y+Math.sin(ke*.5)*.55,r=ne.aspect>1.1,a=r?3.1:4.4,o=1;for(let l=2;l<=6;l++){let c=yt.hit(n.x+Math.sin(s)*a*l/6,n.z+Math.cos(s)*a*l/6,.2,1.4);if(c&&!c[3]){o=(l-1)/6;break}}ne.position.set(n.x+Math.sin(s)*a*o,n.y+1.35,n.z+Math.cos(s)*a*o),ne.lookAt(n.x,n.y+.95,n.z),ne.translateX(r?-a*o*.42:0),ne.translateY(r?0:-a*o*.24),tn=s+Math.PI,ne.fov!==50&&(ne.fov=50,ne.updateProjectionMatrix())}if(Ci==="garage"||Ci==="photo"){let n=Ci==="garage";n&&(He.a=ke*.35,He.p=.2,He.d=C.S.cd*(ne.aspect<.8?2:1.25),C.onFoot&&C.root.position.set(C.x,C.y,C.z));let s=C.x,r=C.y+(C.onFoot&&!n?1.2:C.S.ch*.55),a=C.z,o=He.d;for(let h=2;h<=8;h++){let u=h/8,d=yt.hit(s+Math.sin(He.a)*He.d*u,a+Math.cos(He.a)*He.d*u,.3,r+He.d*u*Math.sin(He.p));if(d&&!d[3]&&d[2]>.02){o=Math.max(2.2,He.d*(u-.16));break}}let l=Math.cos(He.p);ne.position.set(s+Math.sin(He.a)*o*l,Math.max(C.y+.35,r+Math.sin(He.p)*o),a+Math.cos(He.a)*o*l);let c=ne.aspect>1.1;if(ne.lookAt(s,r,a),n){let h=ne.position.distanceTo(new H(s,r,a));ne.translateX(c?h*.24:0),ne.translateY(c?0:-h*.2)}tn=He.a+Math.PI,ne.fov!==50&&(ne.fov=50,ne.updateProjectionMatrix())}if(yt.sites.update(ke,C),v0?.update(ne.position.x,ne.position.z),y0?.update(ne.position.x,ne.position.z),x0.update(i,qe==="title"?{x:yt.places[0].x,z:yt.places[0].z,h:tn}:C),g0.update(ne,C),De.rg&&(De.rg.gain.value=Yt.wet.value*.11),ys){let n=Math.sin(C.h),s=Math.cos(C.h),r=C.onFoot?0:C.S.hl;ys.position.set(C.x+n*r,C.y+1.15,C.z+s*r),ys.target.position.set(C.x+n*(r+14),C.y+.1,C.z+s*(r+14))}for(let n of yt.stars)n.rotation.y=ke*1.6;IM(i);let t=Tr(),e=qe==="play";if(Er.visible=ci.visible=!!t&&e,t){let n=Y?Y.r*.62:6;Er.position.set(t.x,yt.height(t.x,t.z,0),t.z),Er.scale.set(n,26,n);let s=t.x,r=t.z;if(an){let o=0,l=1e9;for(let c=0;c<an.length;c++){let h=Math.hypot(an[c][0]-C.x,an[c][1]-C.z);h<l&&(l=h,o=c)}for(let c=o;c<an.length;c++)if(Math.hypot(an[c][0]-C.x,an[c][1]-C.z)>22){s=an[c][0],r=an[c][1];break}}ci.position.set(C.x,C.y+(C.onFoot?2.6:C.S.ch+1.15)+Math.sin(ke*4)*.07,C.z);let a=Math.atan2(s-C.x,r-C.z);ci.rotation.y=ci.rotation.y+ti(a-ci.rotation.y)*Math.min(1,i*8),va===2&&(ci.visible=!1)}wr%10===0&&yt.update(qe==="title"?ne.position.x:C.x,qe==="title"?ne.position.z:C.z,1),--$f<=0&&(yt.refill(ne.position.x,ne.position.z,Math.sin(tn+qs),Math.cos(tn+qs)),$f=Ci==="photo"?2:6),Ni.follow(C.x+Math.sin(tn)*24,C.y,C.z+Math.cos(tn)*24),e&&wr%(We.v?4:2)===0&&pM(),wr%6===0&&e&&Cr(),wr++}var Qf=()=>{Bn?Bn.render(Je,ne):yn.render(Je,ne)},Ma=!1,Th=0,o0=0,Io=0,Bf=0,Po=0,l0=ae("#fps");function L0(i){requestAnimationFrame(L0);let t=(i-o0)/1e3;if(o0=i,document.hidden||Ma)return;let e=Math.min(.05,t||.016);if(P0(e),Qf(),Th++,(Th===12||Th===90)&&LM(),Th===900){Rr();try{sessionStorage.removeItem("gl")}catch{}}if(Bf++,Po+=t,Po>2){let n=Bf/Po;Pi.has("fps")&&(l0.hidden=!1,l0.textContent=`${n.toFixed(0)} fps, ${Bn?Bn.calls:yn.info.render.calls} calls, ${((Bn?Bn.tris:yn.info.render.triangles)/1e3).toFixed(0)}k`),qe==="play"&&Po<8&&(Io=n<27?Io+1:Math.max(0,Io-1),Io>=3&&(Io=0,PM())),Bf=0,Po=0}}function PM(){let i=yn.getPixelRatio();Bn?Bn.ao?(Bn.ao=0,Bn.mOut.uniforms.useAo.value=0):(Bn.main.dispose(),Bn=null):i>.85?(yn.setPixelRatio(Math.max(.8,i*.8)),Ih()):Ni.sun.castShadow?(Ni.sun.castShadow=!1,Je.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})):On.view>240&&(On.view=Math.max(230,On.view*.8),Je.fog.far=On.view,Je.fog.near=On.view*.28)}var c0=0,h0=0;function Ih(){let i=ae("#view"),t=i.clientWidth||innerWidth,e=i.clientHeight||innerHeight;if(t===c0&&e===h0)return;c0=t,h0=e,yn.setSize(t,e,!1),ne.aspect=t/e,ne.updateProjectionMatrix();let n=Math.round((ma.clientWidth||150)*Math.min(2,devicePixelRatio||1));ma.width!==n&&(ma.width=ma.height=n)}function D0(i){if(Ma)return;Ma=!0;let t=document.hidden,e=0;try{e=+sessionStorage.gl||0,sessionStorage.gl=e+1,qe!=="title"&&C&&(sessionStorage.at=JSON.stringify([C.onFoot&&C.left?C.left.t:C.type,C.onFoot&&C.left?C.left.c:C.col,C.x,C.z,C.h,C.y,Ni.name]))}catch{}!t&&i!=="back"&&ce.set("q",p0(In)),Rr();let n=()=>{e<4?location.reload():N0()};t?document.addEventListener("visibilitychange",()=>{document.hidden||n()}):(ae("#load p").textContent="\u0939\u0932\u094D\u0915\u093E \u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u092E \u0916\u0941\u0932\u0924 \u0939\u0947\u2026 Opening with lighter graphics",document.body.classList.remove("ready"),setTimeout(n,700))}function N0(i="\u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u0930\u0941\u0915 \u0917\u0947\u0964 Tap to open again. If it keeps failing, close other apps or open in Chrome."){document.body.classList.remove("ready","play"),ae("#load p").textContent=i,ae("#bar").hidden=!0,ae("#retry").hidden=!1;try{sessionStorage.removeItem("gl")}catch{}}function LM(){if(document.hidden)return;let i=yn.getContext(),t=i.drawingBufferWidth,e=new Uint8Array(t*4);for(let n of[.35,.5,.62]){i.readPixels(0,i.drawingBufferHeight*n|0,t,1,i.RGBA,i.UNSIGNED_BYTE,e);for(let s=4;s<e.length;s+=4)if(Math.abs(e[s]-e[0])+Math.abs(e[s+1]-e[1])+Math.abs(e[s+2]-e[2])>12)return}In!=="basic"&&D0("blank")}function u0(){if(!(!ii||document.fullscreenElement))try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{})}catch{}}(async()=>{try{document.querySelectorAll("[data-t]").forEach(n=>{n.textContent={race:le.raceHi,bus:le.busHi,map:`${le.hi} \u0915\u0947 \u0928\u0915\u094D\u0938\u093E`,free:`Free drive in ${le.en}`,to:`${ya().hi} \u091A\u0932\u0935`,toEn:`Go to ${ya().en}`,taxi:le.id==="raipur"?"\u091F\u0947\u0938\u0928 \u0932\u0947 \u0938\u0941\u0930\u0942":"\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930 \u0932\u0947 \u0938\u0941\u0930\u0942"}[n.dataset.t]});let[i,t,e]=await uM();yn=new qc({canvas:ae("#view"),antialias:!We.v,powerPreference:ii?"default":"high-performance",preserveDrawingBuffer:Pi.has("test")}),ae("#view").addEventListener("webglcontextlost",n=>{n.preventDefault(),D0("lost")}),yn.setPixelRatio(Math.min(devicePixelRatio||1,On.pr)),yn.toneMapping=lo,yn.shadowMap.enabled=On.shadow>0,yn.shadowMap.type=pr,Je=new ls,ne=new Tn(58,1,.4,1600),Ih(),addEventListener("resize",Ih),new ResizeObserver(Ih).observe(ae("#view")),yt=new lh(i,t,e,Je,On,le),Ni=new uh(Je,yn,On),C=new ch(yt,Je),C.heat=0,Me=new hh(yt,Je,On),RM(),g0=new ph(Je,On.rain||500),Ph=new mh(yt,Je),Me.lights=Dh=new xh(Je,yt),Hf=new _h(yt,Je),We.v<2&&(v0=new Mh(yt,Je,{high:420,mid:300}[In]||110)),We.v||(y0=new bh(Je)),x0=new vh(Je),_0=new yh(Je);for(let n of[...si])li(n)||si.delete(n);On.post&&(Bn=new dh(yn,On.post>1)),Bh(),Ri(yt.hub,fn,Li[fn]||Ce[fn].cols[0]),xa(Ws.includes(Pi.get("t"))?Pi.get("t"):"evening"),document.querySelectorAll(".lvl").forEach(n=>n.classList.toggle("sel",n.dataset.q===(In==="basic"?"low":In))),ae("#best").textContent=pa?`Best ${_s(pa)}`:"",Cr(),ae("#bar i").style.width="100%",yt.refill(C.x,C.z,0,0);try{await Promise.race([yn.compileAsync(Je,ne),new Promise(n=>setTimeout(n,6e3))])}catch{}if(Ma)return;document.body.classList.add("ready"),mn("title");try{let n=JSON.parse(sessionStorage.go||"null");if(sessionStorage.removeItem("go"),n){let s=li("gate"),r=yt.sites.gateAt;Ar("free"),C.enter(n[0],n[1],s.rx,s.rz,Math.atan2(-r.dx,-r.dz),0),C.vx=-r.dx*n[2]*.6,C.vz=-r.dz*n[2]*.6,tn=C.h,Uh=1e9;for(let a=0;a<40&&yt.update(C.x,C.z,4);a++);xa(n[3]),setTimeout(()=>ge(le.hi,`Welcome to ${le.en}`,3500),600),Uh=ke}}catch{}try{sessionStorage.home&&(sessionStorage.removeItem("home"),Xf())}catch{}try{let n=JSON.parse(sessionStorage.at||"null");if(sessionStorage.removeItem("at"),n){Ar("free"),C.enter(...n.slice(0,6)),tn=C.h;for(let s=0;s<40&&yt.update(C.x,C.z,4);s++);xa(n[6])}}catch{}window.RAFTAAR={get P(){return C},get W(){return yt},get T(){return Me},step:P0,camera:I0,jump:Ri,goHome:Xf,hero:zh,get me(){return en},begin:Ar,setTime:xa,panel:mn,fullMap:_a,inp:zn,keys:Gn,get cam(){return ne},draw:Qf,get orb(){return He},garage:ga,get train(){return Ph},get lights(){return Dh},get coins(){return Hf},earn:ei,setV:(n,s)=>C.setVehicle(n,s),info2:()=>({calls:Bn?.calls,tris:Bn?.tris}),get job(){return Y},set state(n){qe=n},get state(){return qe},info:()=>({...yn.info.render,geo:yn.info.memory.geometries}),byId:li,set camH(n){tn=n},get route(){return an},level:In},Pi.has("test")||requestAnimationFrame(L0)}catch(i){console.error(i);try{if(/\d{3}$|fetch|network/i.test(i.message)&&!sessionStorage.rl){sessionStorage.rl=1,location.reload();return}}catch{}N0(/webgl/i.test(i.message)?"3D \u0938\u0941\u0930\u0942 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Tap to try again, or open this page in Chrome.":"\u0932\u094B\u0921 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Check the internet and try again.")}})();
