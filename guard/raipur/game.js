/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kp=0,gu=1,Hp=2;var Fr=1,Gp=2,Co=3,ir=0,An=1,mn=2,Or=0,sr=1,Vi=2,xu=3,vu=4,Vp=5;var Br=100,Wp=101,Xp=102,qp=103,$p=104,Yp=200,Zp=201,Jp=202,Kp=203,_u=204,yu=205,jp=206,Qp=207,t0=208,e0=209,n0=210,i0=211,s0=212,r0=213,o0=214,Zl=0,Jl=1,Kl=2,go=3,jl=4,Ql=5,tc=6,ec=7,Ic=0,a0=1,l0=2,cs=0,Mu=1,bu=2,Su=3,Ua=4,wu=5,Eu=6,Tu=7;var Au=300,Cs=301,rr=302,za=303,Fa=304,As=1e3,es=1001,nc=1002,on=1003,Pc=1004;var Ru=1005;var En=1006,c0=1007;var Is=1008;var ri=1009,Cu=1010,Iu=1011,Io=1012,Lc=1013,gi=1014,xi=1015,vi=1016,Dc=1017,Nc=1018,kr=1020,Pu=35902,Lu=35899,Du=1021,Nu=1022,Wi=1023,is=1026,hs=1027,Uc=1028,zc=1029,or=1030,Fc=1031;var Oc=1033,Oa=33776,Ba=33777,ka=33778,Ha=33779,Bc=35840,kc=35841,Hc=35842,Gc=35843,Vc=36196,Wc=37492,Xc=37496,qc=37488,$c=37489,Ga=37490,Yc=37491,Zc=37808,Jc=37809,Kc=37810,jc=37811,Qc=37812,th=37813,eh=37814,nh=37815,ih=37816,sh=37817,rh=37818,oh=37819,ah=37820,lh=37821,ch=36492,hh=36494,fh=36495,uh=36283,dh=36284,Va=36285,ph=36286;var aa=2300,ic=2301,$l=2302,iu=2303,su=2400,ru=2401,ou=2402;var h0=3200,Uu=3201;var Wa=0,f0=1,Ps="",pn="srgb",Zs="srgb-linear",la="linear",Ne="srgb";var Yl=7680;var u0=519,d0=512,p0=513,m0=514,zu=515,g0=516,x0=517,Fu=518,Ou=519,v0=35044;var Bu="300 es",Ti=2e3,xo=2001;function Jg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Kg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kg.Float16Array=Float16Array);function jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _0(){let i=ca("canvas");return i.style.display="block",i}var tp={},vo=null;function ku(...i){let t="THREE."+i.shift();vo?vo("log",t,...i):console.log(t,...i)}function y0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=y0(i);let t="THREE."+i.shift();if(vo)vo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=y0(i);let t="THREE."+i.shift();if(vo)vo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ns(...i){let t=i.join(" ");t in tp||(tp[t]=!0,ne(...i))}function M0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var b0={[Zl]:Zl,[Kl]:tc,[jl]:jl,[go]:Ql,[Jl]:Jl,[tc]:Kl,[ec]:ec,[Ql]:go},ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cf=Math.PI/180,ha=180/Math.PI;function Po(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Qg(i,t){return(i%t+t)%t}function If(i,t,e){return(1-e)*i+e*t}function mh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t1(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function e1(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==d||c!==u||f!==p){let g=l*d+c*u+f*p+h*m;g<0&&(d=-d,u=-u,p=-p,m=-m,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);x=Math.sin(x*_)/S,a=Math.sin(a*_)/S,l=l*x+d*a,c=c*x+u*a,f=f*x+p*a,h=h*x+m*a}else{l=l*x+d*a,c=c*x+u*a,f=f*x+p*a,h=h*x+m*a;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+f*h+l*u-c*d,t[e+1]=l*p+f*d+c*h-a*u,t[e+2]=c*p+f*u+a*d-l*h,t[e+3]=f*p-a*h-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"YXZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"ZXY":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"ZYX":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"YZX":this._x=d*f*h+c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h-d*u*p;break;case"XZY":this._x=d*f*h-c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h+d*u*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pf.copy(this).projectOnVector(t),this.sub(Pf)}reflect(t){return this.sub(Pf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pf=new V,ep=new rs,he=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],u=n[5],p=n[8],m=s[0],g=s[3],x=s[6],_=s[1],S=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=o*m+a*_+l*w,r[3]=o*g+a*S+l*b,r[6]=o*x+a*M+l*v,r[1]=c*m+f*_+h*w,r[4]=c*g+f*S+h*b,r[7]=c*x+f*M+h*v,r[2]=d*m+u*_+p*w,r[5]=d*g+u*S+p*b,r[8]=d*x+u*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,d=a*l-f*r,u=c*r-o*l,p=e*h+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*c-f*n)*m,t[2]=(a*n-s*o)*m,t[3]=d*m,t[4]=(f*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lf.makeScale(t,e)),this}rotate(t){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lf.makeRotation(-t)),this}translate(t,e){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lf=new he,np=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=mo(s.r),s.g=mo(s.g),s.b=mo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:t,whitePoint:n,transfer:la,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var we=n1();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var to,sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{to===void 0&&(to=ca("canvas")),to.width=t.width,to.height=t.height;let s=to.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=to}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i1=0,_o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Df(s[o].image)):r.push(Df(s[o]))}else r=Df(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Df(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var s1=0,Nf=new V,Tn=class i extends ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=es,s=es,r=En,o=Is,a=Wi,l=ri,c=i.DEFAULT_ANISOTROPY,f=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Po(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nf).x}get height(){return this.source.getSize(Nf).y}get depth(){return this.source.getSize(Nf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Au;Tn.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],u=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(u+1)/2,w=(x+1)/2,b=(f+d)/4,v=(h+m)/4,y=(p+g)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-m)/_,this.z=(d-f)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,f,h,d,u,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,h,d,u,p,m,g)}set(t,e,n,s,r,o,a,l,c,f,h,d,u,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=f,x[10]=h,x[14]=d,x[3]=u,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/eo.setFromMatrixColumn(t,0).length(),r=1/eo.setFromMatrixColumn(t,1).length(),o=1/eo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*h,p=a*f,m=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=u+p*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,u=l*h,p=c*f,m=c*h;e[0]=d+m*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=u*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,u=l*h,p=c*f,m=c*h;e[0]=d-m*a,e[4]=-o*h,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*f,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,u=o*h,p=a*f,m=a*h;e[0]=l*f,e[4]=p*c-u,e[8]=d*c+m,e[1]=l*h,e[5]=m*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,m=a*c;e[0]=l*f,e[4]=m-d*h,e[8]=p*h+u,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,m=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+m,e[5]=o*f,e[9]=u*h-p,e[2]=p*h-u,e[6]=a*f,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r1,t,o1)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Xs.crossVectors(n,ui),Xs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Xs.crossVectors(n,ui)),Xs.normalize(),ml.crossVectors(ui,Xs),s[0]=Xs.x,s[4]=ml.x,s[8]=ui.x,s[1]=Xs.y,s[5]=ml.y,s[9]=ui.y,s[2]=Xs.z,s[6]=ml.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],u=n[13],p=n[2],m=n[6],g=n[10],x=n[14],_=n[3],S=n[7],M=n[11],w=n[15],b=s[0],v=s[4],y=s[8],A=s[12],T=s[1],I=s[5],N=s[9],D=s[13],U=s[2],$=s[6],X=s[10],H=s[14],F=s[3],O=s[7],W=s[11],tt=s[15];return r[0]=o*b+a*T+l*U+c*F,r[4]=o*v+a*I+l*$+c*O,r[8]=o*y+a*N+l*X+c*W,r[12]=o*A+a*D+l*H+c*tt,r[1]=f*b+h*T+d*U+u*F,r[5]=f*v+h*I+d*$+u*O,r[9]=f*y+h*N+d*X+u*W,r[13]=f*A+h*D+d*H+u*tt,r[2]=p*b+m*T+g*U+x*F,r[6]=p*v+m*I+g*$+x*O,r[10]=p*y+m*N+g*X+x*W,r[14]=p*A+m*D+g*H+x*tt,r[3]=_*b+S*T+M*U+w*F,r[7]=_*v+S*I+M*$+w*O,r[11]=_*y+S*N+M*X+w*W,r[15]=_*A+S*D+M*H+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],u=t[14],p=t[3],m=t[7],g=t[11],x=t[15],_=l*u-c*d,S=a*u-c*h,M=a*d-l*h,w=o*u-c*f,b=o*d-l*f,v=o*h-a*f;return e*(m*_-g*S+x*M)-n*(p*_-g*w+x*b)+s*(p*S-m*w+x*v)-r*(p*M-m*b+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],u=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=e*a-n*o,S=e*l-s*o,M=e*c-r*o,w=n*l-s*a,b=n*c-r*a,v=s*c-r*l,y=f*m-h*p,A=f*g-d*p,T=f*x-u*p,I=h*g-d*m,N=h*x-u*m,D=d*x-u*g,U=_*D-S*N+M*I+w*T-b*A+v*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/U;return t[0]=(a*D-l*N+c*I)*$,t[1]=(s*N-n*D-r*I)*$,t[2]=(m*v-g*b+x*w)*$,t[3]=(d*b-h*v-u*w)*$,t[4]=(l*T-o*D-c*A)*$,t[5]=(e*D-s*T+r*A)*$,t[6]=(g*M-p*v-x*S)*$,t[7]=(f*v-d*M+u*S)*$,t[8]=(o*N-a*T+c*y)*$,t[9]=(n*T-e*N-r*y)*$,t[10]=(p*b-m*M+x*_)*$,t[11]=(h*M-f*b-u*_)*$,t[12]=(a*A-o*I-l*y)*$,t[13]=(e*I-n*A+s*y)*$,t[14]=(m*S-p*w-g*_)*$,t[15]=(f*w-h*S+d*_)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,d=r*c,u=r*f,p=r*h,m=o*f,g=o*h,x=a*h,_=l*c,S=l*f,M=l*h,w=n.x,b=n.y,v=n.z;return s[0]=(1-(m+x))*w,s[1]=(u+M)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(d+x))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+S)*v,s[9]=(g-_)*v,s[10]=(1-(d+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=eo.set(s[0],s[1],s[2]).length(),a=eo.set(s[4],s[5],s[6]).length(),l=eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,f=1/a,h=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=f,Ui.elements[5]*=f,Ui.elements[6]*=f,Ui.elements[8]*=h,Ui.elements[9]*=h,Ui.elements[10]*=h,e.setFromRotationMatrix(Ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ti,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Ti)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===xo)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ti,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Ti)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===xo)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},eo=new V,Ui=new Te,r1=new V(0,0,0),o1=new V(1,1,1),Xs=new V,ml=new V,ui=new V,sp=new Te,rp=new rs,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rp.setFromEuler(this),this.setFromQuaternion(rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a1=0,op=new V,no=new rs,Ms=new Te,gl=new V,Ko=new V,l1=new V,c1=new rs,ap=new V(1,0,0),lp=new V(0,1,0),cp=new V(0,0,1),hp={type:"added"},h1={type:"removed"},io={type:"childadded",child:null},Uf={type:"childremoved",child:null},zf=!0,Ff=!0,Oe=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new os,n=new rs,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new he}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=zf,this.matrixWorldAutoUpdate=Ff,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.multiply(no),this}rotateOnWorldAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.premultiply(no),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(lp,t)}rotateZ(t){return this.rotateOnAxis(cp,t)}translateOnAxis(t,e){return op.copy(t).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(lp,t)}translateZ(t){return this.translateOnAxis(cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gl.copy(t):gl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(Ko,gl,this.up):Ms.lookAt(gl,Ko,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),no.setFromRotationMatrix(Ms),this.quaternion.premultiply(no.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hp),io.child=t,this.dispatchEvent(io),io.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h1),Uf.child=t,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hp),io.child=t,this.dispatchEvent(io),io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,l1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,c1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ns('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ns('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ns('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ff}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ns('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ff=t}};Oe.DEFAULT_UP=new V(0,1,0);var wn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Of(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Qg(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Of(o,r,t+1/3),this.g=Of(o,r,t),this.b=Of(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=S0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return we.workingToColorSpace(Hn.copy(this),t),Math.round(Me(Hn.r*255,0,255))*65536+Math.round(Me(Hn.g*255,0,255))*256+Math.round(Me(Hn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Hn.copy(this),e);let n=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=pn){we.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,s=Hn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Sr),zi.s===0&&(zi.h=Sr.h),Sr.s===0&&(Sr.h=zi.h);let n=If(zi.h,Sr.h,e),s=If(zi.s,Sr.s,e),r=If(zi.l,Sr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Ft;Ft.NAMES=S0;var ua=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new V,bs=new V,Bf=new V,Ss=new V,so=new V,ro=new V,fp=new V,kf=new V,Hf=new V,Gf=new V,Vf=new Ye,Wf=new Ye,Xf=new Ye,da=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),bs.subVectors(n,e),Bf.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(bs),l=Fi.dot(Bf),c=bs.dot(bs),f=bs.dot(Bf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*l-a*f)*d,p=(o*f-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vf.setScalar(0),Wf.setScalar(0),Xf.setScalar(0),Vf.fromBufferAttribute(t,e),Wf.fromBufferAttribute(t,n),Xf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vf,r.x),o.addScaledVector(Wf,r.y),o.addScaledVector(Xf,r.z),o}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),bs.subVectors(t,e),Fi.cross(bs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Fi.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;so.subVectors(s,n),ro.subVectors(r,n),kf.subVectors(t,n);let l=so.dot(kf),c=ro.dot(kf);if(l<=0&&c<=0)return e.copy(n);Hf.subVectors(t,s);let f=so.dot(Hf),h=ro.dot(Hf);if(f>=0&&h<=f)return e.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(so,o);Gf.subVectors(t,r);let u=so.dot(Gf),p=ro.dot(Gf);if(p>=0&&u<=p)return e.copy(r);let m=u*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ro,a);let g=f*p-u*h;if(g<=0&&h-f>=0&&u-p>=0)return fp.subVectors(r,s),a=(h-f)/(h-f+(u-p)),e.copy(s).addScaledVector(fp,a);let x=1/(g+m+d);return o=m*x,a=d*x,e.copy(n).addScaledVector(so,o).addScaledVector(ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},as=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(t.matrixWorld),this.union(xl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(jo),vl.subVectors(this.max,jo),oo.subVectors(t.a,jo),ao.subVectors(t.b,jo),lo.subVectors(t.c,jo),!qf(u1,oo,ao,lo,vl)))return!1;qs.subVectors(ao,oo),$s.subVectors(lo,ao),wr.subVectors(oo,lo);let e=[0,-qs.z,qs.y,0,-$s.z,$s.y,0,-wr.z,wr.y,qs.z,0,-qs.x,$s.z,0,-$s.x,wr.z,0,-wr.x,-qs.y,qs.x,0,-$s.y,$s.x,0,-wr.y,wr.x,0];return qf(e,oo,ao,lo,vl)?(_l.crossVectors(qs,$s),e=[_l.x,_l.y,_l.z],qf(e,oo,ao,lo,vl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ws=[new V,new V,new V,new V,new V,new V,new V,new V],Oi=new V,xl=new as,oo=new V,ao=new V,lo=new V,qs=new V,$s=new V,wr=new V,jo=new V,vl=new V,_l=new V,Er=new V,u1=[1,0,0,0,1,0,0,0,1];function qf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Er.fromArray(i,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),f=n.dot(Er);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var _n=new V,yl=new _t,d1=0,Xe=class extends ss{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=v0,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?Hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):t1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):e1(t,this.array)}};var pa=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ma=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},p1=new as,Qo=new V,$f=new V,ls=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):p1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($f.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add($f)),this.expandByPoint(Qo.copy(t.center).sub($f))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},m1=0,Ei=new Te,Yf=new Oe,co=new V,di=new as,ta=new as,Qi=new V,Ml=new V,bl=new V,Ce=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jg(t)?ma:pa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return Yf.lookAt(t),Yf.updateMatrix(),this.applyMatrix4(Yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Ml.addVectors(this.boundingBox.min,di.min),bl.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Ml),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Ml.addVectors(di.min,ta.min),bl.addVectors(di.max,ta.max),di.expandByPoint(Ml),di.expandByPoint(bl)):(di.expandByPoint(ta.min),di.expandByPoint(ta.max))}di.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Qi.fromBufferAttribute(a,c),l&&(co.fromBufferAttribute(t,c),Qi.add(co)),s=Math.max(s,n.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new V,l[A]=new V;let f=new V,h=new V,d=new V,u=new _t,p=new _t,m=new _t,g=new V,x=new V;function _(A,T,I){c[A]=c[T]=c[I]=1,f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,I),h.sub(f),d.sub(f),p.sub(u),m.sub(u);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(N),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(N),a[A].add(g),a[T].add(g),a[I].add(g),l[A].add(x),l[T].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,T=S.length;A<T;++A){let I=S[A],N=I.start,D=I.count;for(let U=N,$=Math.min(t.count,N+D);U<$;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new V,w=new V,b=new V,v=new V;function y(A){b.fromBufferAttribute(s,A),v.copy(b);let T=a[A];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,T);let N=w.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,N)}for(let A=0,T=n.count;A<T;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,f=new V,h=new V;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qi.fromBufferAttribute(t,e),Qi.normalize(),t.setXYZ(e,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,d=new c.constructor(l.length*f),u=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?u=l[m]*a.data.stride+a.offset:u=l[m]*f;for(let x=0;x<f;x++)d[p++]=c[u++]}return new Xe(d,f,h)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zf=new V,g1=new V,x1=new he,Bi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zf.subVectors(n,e).cross(g1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||x1.getNormalMatrix(t),s=this.coplanarPoint(Zf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},v1=0,Hi=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=sr,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=yu,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Es=new V,Jf=new V,Sl=new V,wl=new V,Mo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jf.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),wl.copy(this.origin).sub(Jf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sl),a=wl.dot(this.direction),l=-wl.dot(Sl),c=wl.lengthSq(),f=Math.abs(1-o*o),h,d,u,p;if(f>0)if(h=o*l-a,d=o*a-l,p=r*f,h>=0)if(d>=-p)if(d<=p){let m=1/f;h*=m,d*=m,u=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Jf).addScaledVector(Sl,d),u}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let n=Es.dot(this.direction),s=Es.dot(Es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,h=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,S=n.z-o.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(f),v,y,A,T,I,N,D,U,$,X,H,F;if(M>=w&&M>=b?(A=l,N=h,$=p,F=x,l>=0?(v=c,y=f,T=d,I=u,D=m,U=g,X=_,H=S):(v=f,y=c,T=u,I=d,D=g,U=m,X=S,H=_)):w>=b?(A=c,N=d,$=m,F=_,c>=0?(v=f,y=l,T=u,I=h,D=g,U=p,X=S,H=x):(v=l,y=f,T=h,I=u,D=p,U=g,X=x,H=S)):(A=f,N=u,$=g,F=S,f>=0?(v=l,y=c,T=h,I=d,D=p,U=m,X=x,H=_):(v=c,y=l,T=d,I=h,D=m,U=p,X=_,H=x)),A===0)return null;let O=v/A,W=y/A,tt=1/A,nt=T-O*N,ht=I-W*N,Y=D-O*$,k=U-W*$,Q=X-O*F,it=H-W*F,K=Q*k-it*Y,lt=nt*it-ht*Q,Mt=Y*ht-k*nt;if(s){if(K<0||lt<0||Mt<0)return null}else if((K<0||lt<0||Mt<0)&&(K>0||lt>0||Mt>0))return null;let xt=K+lt+Mt;if(xt===0)return null;let Bt=tt*(K*N+lt*$+Mt*F);return(xt>0?Bt<0:Bt>0)?null:this.at(Bt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},up=new Te,Tr=new Mo,El=new ls,dp=new V,Tl=new V,Al=new V,Rl=new V,pp=new V,mp=new V,gp=new V,Cl=new _t,Il=new _t,Pl=new _t,Kf=new Ye,Ll=new Ye,xp=new V,Dl=new V,jt=class extends Oe{constructor(t=new Ce,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ll.setScalar(0);for(let c=0,f=o.length;c<f;c++){let h=l[c];h!==0&&(Kf.fromBufferAttribute(o[c],e),a?Ll.addScaledVector(Kf,h):Ll.addScaledVector(Kf.sub(n),h))}n.add(Ll)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(El.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(El,dp)===null||Tr.origin.distanceToSquared(dp)>(t.far-t.near)**2))&&(up.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(up),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let M=_,w=S;M<w;M+=3){let b=a.getX(M),v=a.getX(M+1),y=a.getX(M+2);s=Nl(this,x,t,n,c,f,h,b,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let g=p,x=m;g<x;g+=3){let _=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=Nl(this,o,t,n,c,f,h,_,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=_,w=S;M<w;M+=3){let b=M,v=M+1,y=M+2;s=Nl(this,x,t,n,c,f,h,b,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let g=p,x=m;g<x;g+=3){let _=g,S=g+1,M=g+2;s=Nl(this,o,t,n,c,f,h,_,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function _1(i,t,e,n,s,r,o,a){let l;if(t.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ir,a),l===null)return null;Dl.copy(a),Dl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dl);return c<e.near||c>e.far?null:{distance:c,point:Dl.clone(),object:i}}function Nl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Tl),i.getVertexAttribute("position",l,Al),i.getVertexAttribute("position",c,Rl);let f=_1(i,t,e,n,Tl,Al,Rl,xp);if(f){let h=new V;da.getBarycoord(xp,Tl,Al,Rl,h),s&&(i.getVertexAttribute("uv",a,Cl),i.getVertexAttribute("uv",l,Il),i.getVertexAttribute("uv",c,Pl),f.uv=new _t().addScaledVector(Cl,h.x).addScaledVector(Il,h.y).addScaledVector(Pl,h.z)),r&&(i.getVertexAttribute("uv1",a,Cl),i.getVertexAttribute("uv1",l,Il),i.getVertexAttribute("uv1",c,Pl),f.uv1=new _t().addScaledVector(Cl,h.x).addScaledVector(Il,h.y).addScaledVector(Pl,h.z)),o&&(i.getVertexAttribute("normal",a,pp),i.getVertexAttribute("normal",l,mp),i.getVertexAttribute("normal",c,gp),f.normal=new V().addScaledVector(pp,h.x).addScaledVector(mp,h.y).addScaledVector(gp,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};da.getNormal(Tl,Al,Rl,d.normal),f.face=d,f.barycoord=h}return f}var ga=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,f=on,h,d){super(null,o,a,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ho=new Te,vp=new Te,Ul=[],_p=new as,y1=new Te,ea=new jt,na=new ls,an=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ho),_p.copy(t.boundingBox).applyMatrix4(ho),this.boundingBox.union(_p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ho),na.copy(t.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ho),vp.multiplyMatrices(n,ho),ea.matrixWorld=vp,ea.raycast(t,Ul);for(let o=0,a=Ul.length;o<a;o++){let l=Ul[o];l.instanceId=r,l.object=this,e.push(l)}Ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,Uc,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new ls,M1=new _t(.5,.5),zl=new V,Js=class{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],u=r[7],p=r[8],m=r[9],g=r[10],x=r[11],_=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,u-f,x-p,w-_).normalize(),s[1].setComponents(c+o,u+f,x+p,w+_).normalize(),s[2].setComponents(c+a,u+h,x+m,w+S).normalize(),s[3].setComponents(c-a,u-h,x-m,w-S).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,u-d,x-g,w-M).normalize();else if(s[4].setComponents(c-l,u-d,x-g,w-M).normalize(),e===Ti)s[5].setComponents(c+l,u+d,x+g,w+M).normalize();else if(e===xo)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=M1.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zl.x=s.normal.x>0?t.max.x:t.min.x,zl.y=s.normal.y>0?t.max.y:t.min.y,zl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yp=new Te,ac=class i{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Js),n[s].setFromProjectionMatrix(yp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Js),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bo=class extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lc=new V,cc=new V,Mp=new Te,ia=new Mo,Fl=new ls,jf=new V,bp=new V,hc=class extends Oe{constructor(t=new Ce,e=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)lc.fromBufferAttribute(e,s-1),cc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=lc.distanceTo(cc);t.setAttribute("lineDistance",new de(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,t.ray.intersectsSphere(Fl)===!1)return;Mp.copy(s).invert(),ia.copy(t.ray).applyMatrix4(Mp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,g=p-1;m<g;m+=c){let x=f.getX(m),_=f.getX(m+1),S=Ol(this,t,ia,l,x,_,m);S&&e.push(S)}if(this.isLineLoop){let m=f.getX(p-1),g=f.getX(u),x=Ol(this,t,ia,l,m,g,p-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,g=p-1;m<g;m+=c){let x=Ol(this,t,ia,l,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=Ol(this,t,ia,l,p-1,u,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ol(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(lc.fromBufferAttribute(a,s),cc.fromBufferAttribute(a,r),e.distanceSqToSegment(lc,cc,jf,bp)>n)return;jf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jf);if(!(c<t.near||c>t.far))return{distance:c,point:bp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sp=new V,wp=new V,Ir=class extends hc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Sp.fromBufferAttribute(e,s),wp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sp.distanceTo(wp);t.setAttribute("lineDistance",new de(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ks=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ep=new Te,au=new Mo,Bl=new ls,kl=new V,Pr=class extends Oe{constructor(t=new Ce,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,t.ray.intersectsSphere(Bl)===!1)return;Ep.copy(s).invert(),au.copy(t.ray).applyMatrix4(Ep);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,m=u;p<m;p++){let g=c.getX(p);kl.fromBufferAttribute(h,g),Tp(kl,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let p=d,m=u;p<m;p++)kl.fromBufferAttribute(h,p),Tp(kl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tp(i,t,e,n,s,r,o){let a=au.distanceSqToPoint(i);if(a<e){let l=new V;au.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xa=class extends Tn{constructor(t=[],e=Cs,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},si=class extends Tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends Tn{constructor(t,e,n=gi,s,r,o,a=on,l=on,c,f=is,h=1){if(f!==is&&f!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},va=class extends Gi{constructor(t,e=gi,n=Cs,s,r,o=on,a=on,l,c=is){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},js=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(h,2));function p(m,g,x,_,S,M,w,b,v,y,A){let T=M/v,I=w/y,N=M/2,D=w/2,U=b/2,$=v+1,X=y+1,H=0,F=0,O=new V;for(let W=0;W<X;W++){let tt=W*I-D;for(let nt=0;nt<$;nt++){let ht=nt*T-N;O[m]=ht*_,O[g]=tt*S,O[x]=U,c.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[x]=b>0?1:-1,f.push(O.x,O.y,O.z),h.push(nt/v),h.push(1-W/y),H+=1}}for(let W=0;W<y;W++)for(let tt=0;tt<v;tt++){let nt=d+tt+$*W,ht=d+tt+$*(W+1),Y=d+(tt+1)+$*(W+1),k=d+(tt+1)+$*W;l.push(nt,ht,k),l.push(ht,Y,k),F+=6}a.addGroup(u,F,A),u+=F,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ya=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,f=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=n+h/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},So=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],p=0,m=[],g=n/2,x=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(u,2));function _(){let M=new V,w=new V,b=0,v=(e-t)/n;for(let y=0;y<=r;y++){let A=[],T=y/r,I=T*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,U=D*l+a,$=Math.sin(U),X=Math.cos(U);w.x=I*$,w.y=-T*n+g,w.z=I*X,h.push(w.x,w.y,w.z),M.set($,v,X).normalize(),d.push(M.x,M.y,M.z),u.push(D,1-T),A.push(p++)}m.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let T=m[A][y],I=m[A+1][y],N=m[A+1][y+1],D=m[A][y+1];(t>0||A!==0)&&(f.push(T,I,D),b+=3),(e>0||A!==r-1)&&(f.push(I,N,D),b+=3)}c.addGroup(x,b,0),x+=b}function S(M){let w=p,b=new _t,v=new V,y=0,A=M===!0?t:e,T=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*T,0),d.push(0,T,0),u.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let U=N/s*l+a,$=Math.cos(U),X=Math.sin(U);v.x=A*X,v.y=g*T,v.z=A*$,h.push(v.x,v.y,v.z),d.push(0,T,0),b.x=$*.5+.5,b.y=X*.5*T+.5,u.push(b.x,b.y),p++}for(let N=0;N<s;N++){let D=w+N,U=I+N;M===!0?f.push(U,U+1,D):f.push(U+1,U,D),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Te;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wo=class extends pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*h+this.aX,c=d*h+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fc=class extends wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+h)+(l-a)/h;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ap=new V,Rp=new V,Qf=new Gu,tu=new Gu,eu=new Gu,uc=class extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Rp.subVectors(s[0],s[1]).add(s[0]),c=Rp);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Ap.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ap),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Qf.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,p,m,g),tu.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,p,m,g),eu.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,p,m,g)}else this.curveType==="catmullrom"&&(Qf.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),tu.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),eu.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return n.set(Qf.calc(l),tu.calc(l),eu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function b1(i,t){let e=1-i;return e*e*t}function S1(i,t){return 2*(1-i)*i*t}function w1(i,t){return i*i*t}function ra(i,t,e,n){return b1(i,t)+S1(i,e)+w1(i,n)}function E1(i,t){let e=1-i;return e*e*e*t}function T1(i,t){let e=1-i;return 3*e*e*i*t}function A1(i,t){return 3*(1-i)*i*i*t}function R1(i,t){return i*i*i*t}function oa(i,t,e,n,s){return E1(i,t)+T1(i,e)+A1(i,n)+R1(i,s)}var Ma=class extends pi{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends pi{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y),oa(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends pi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends pi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends pi{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends pi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y),ra(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Cp(a,l.x,c.x,f.x,h.x),Cp(a,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},lu=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:uc,CubicBezierCurve:Ma,CubicBezierCurve3:dc,EllipseCurve:wo,LineCurve:ba,LineCurve3:pc,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:mc,SplineCurve:wa}),gc=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new lu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ea=class extends gc{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ba(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sa(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ma(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new wo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qs=class extends Ea{constructor(t){super(t),this.uuid=Po(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ea().fromJSON(s))}return this}};function C1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=w0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=N1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,h=l;for(let d=e;d<s;d+=e){let u=i[d],p=i[d+1];u<a&&(a=u),p<l&&(l=p),u>f&&(f=u),p>h&&(h=p)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return Ta(r,o,e,a,l,c,0),o}function w0(i,t,e,n,s){let r;if(s===X1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ip(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ip(o/n|0,i[o],i[o+1],r);return r&&Eo(r,r.next)&&(Ra(r),r=r.next),r}function Lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Eo(e,e.next)||rn(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&B1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?P1(i,n,s,r):I1(i)){t.push(l.i,i.i,c.i),Ra(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=L1(Lr(i),t),Ta(i,t,e,n,s,r,2)):o===2&&D1(i,t,e,n,s,r):Ta(Lr(i),t,e,n,s,r,1);break}}}function I1(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=d&&p.y>=h&&p.y<=u&&sa(s,a,r,l,o,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function P1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(f,h,d),m=Math.max(a,l,c),g=Math.max(f,h,d),x=cu(u,p,t,e,n),_=cu(m,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=_;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&sa(a,f,l,h,c,d,S.x,S.y)&&rn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=m&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&sa(a,f,l,h,c,d,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&sa(a,f,l,h,c,d,S.x,S.y)&&rn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=m&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&sa(a,f,l,h,c,d,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function L1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Eo(n,s)&&T0(n,e,e.next,s)&&Aa(n,s)&&Aa(s,n)&&(t.push(n.i,e.i,s.i),Ra(e),Ra(e.next),e=i=s),e=e.next}while(e!==i);return Lr(e)}function D1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&G1(o,a)){let l=A0(o,a);o=Lr(o,o.next),l=Lr(l,l.next),Ta(o,t,e,n,s,r,0),Ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function N1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=w0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(H1(c))}s.sort(U1);for(let r=0;r<s.length;r++)e=z1(s[r],e);return e}function U1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function z1(i,t){let e=F1(i,t);if(!e)return t;let n=A0(e,i);return Lr(n,n.next),Lr(e,e.next)}function F1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Eo(i,e))return e;do{if(Eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&E0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Aa(e,i)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&O1(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function O1(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function B1(i,t,e,n){let s=i;do s.z===0&&(s.z=cu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k1(s)}function k1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function cu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function H1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function E0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function sa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&E0(i,t,e,n,s,r,o,a)}function G1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!V1(i,t)&&(Aa(i,t)&&Aa(t,i)&&W1(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||Eo(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Eo(i,t){return i.x===t.x&&i.y===t.y}function T0(i,t,e,n){let s=Gl(rn(i,t,e)),r=Gl(rn(i,t,n)),o=Gl(rn(e,n,i)),a=Gl(rn(e,n,t));return!!(s!==r&&o!==a||s===0&&Hl(i,e,t)||r===0&&Hl(i,n,t)||o===0&&Hl(e,i,n)||a===0&&Hl(e,t,n))}function Hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gl(i){return i>0?1:i<0?-1:0}function V1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&T0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Aa(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function W1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function A0(i,t){let e=hu(i.i,i.x,i.y),n=hu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ip(i,t,e,n){let s=hu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function X1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fu=class{static triangulate(t,e,n=2){return C1(t,e,n)}},ki=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pp(t),Lp(n,t);let o=t.length;e.forEach(Pp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lp(n,e[l]);let a=fu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Dr=class i extends Ce{constructor(t=new Qs([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:q1,S,M=!1,w,b,v,y;if(x){S=x.getSpacedPoints(f),M=!0,d=!1;let st=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(f,st),b=new V,v=new V,y=new V}d||(g=0,u=0,p=0,m=0);let A=a.extractPoints(c),T=A.shape,I=A.holes;!ki.isClockWise(T)&&(T=T.reverse());for(let st=0,vt=I.length;st<vt;st++){let mt=I[st];ki.isClockWise(mt)&&(I[st]=mt.reverse())}function D(st){let mt=10000000000000001e-36,St=st[0];for(let pt=1;pt<=st.length;pt++){let Nt=pt%st.length,Pt=st[Nt],oe=Pt.x-St.x,Zt=Pt.y-St.y,ce=oe*oe+Zt*Zt,G=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(St.x),Math.abs(St.y)),ze=mt*G*G;if(ce<=ze){st.splice(Nt,1),pt--;continue}St=Pt}}D(T),I.forEach(D);let U=I.length,$=T;for(let st=0;st<U;st++){let vt=I[st];T=T.concat(vt)}function X(st,vt,mt){return vt||se("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(vt,mt)}let H=T.length;function F(st,vt,mt){let St,pt,Nt,Pt=st.x-vt.x,oe=st.y-vt.y,Zt=mt.x-st.x,ce=mt.y-st.y,G=Pt*Pt+oe*oe,ze=Pt*ce-oe*Zt;if(Math.abs(ze)>Number.EPSILON){let ae=Math.sqrt(G),Ee=Math.sqrt(Zt*Zt+ce*ce),yt=vt.x-oe/ae,Fe=vt.y+Pt/ae,Ht=mt.x-ce/Ee,ie=mt.y+Zt/Ee,L=((Ht-yt)*ce-(ie-Fe)*Zt)/(Pt*ce-oe*Zt);St=yt+Pt*L-st.x,pt=Fe+oe*L-st.y;let R=St*St+pt*pt;if(R<=2)return new _t(St,pt);Nt=Math.sqrt(R/2)}else{let ae=!1;Pt>Number.EPSILON?Zt>Number.EPSILON&&(ae=!0):Pt<-Number.EPSILON?Zt<-Number.EPSILON&&(ae=!0):Math.sign(oe)===Math.sign(ce)&&(ae=!0),ae?(St=-oe,pt=Pt,Nt=Math.sqrt(G)):(St=Pt,pt=oe,Nt=Math.sqrt(G/2))}return new _t(St/Nt,pt/Nt)}let O=[];for(let st=0,vt=$.length,mt=vt-1,St=st+1;st<vt;st++,mt++,St++)mt===vt&&(mt=0),St===vt&&(St=0),O[st]=F($[st],$[mt],$[St]);let W=[],tt,nt=O.concat();for(let st=0,vt=U;st<vt;st++){let mt=I[st];tt=[];for(let St=0,pt=mt.length,Nt=pt-1,Pt=St+1;St<pt;St++,Nt++,Pt++)Nt===pt&&(Nt=0),Pt===pt&&(Pt=0),tt[St]=F(mt[St],mt[Nt],mt[Pt]);W.push(tt),nt=nt.concat(tt)}let ht;if(g===0)ht=ki.triangulateShape($,I);else{let st=[],vt=[];for(let mt=0;mt<g;mt++){let St=mt/g,pt=u*Math.cos(St*Math.PI/2),Nt=p*Math.sin(St*Math.PI/2)+m;for(let Pt=0,oe=$.length;Pt<oe;Pt++){let Zt=X($[Pt],O[Pt],Nt);lt(Zt.x,Zt.y,-pt),St===0&&st.push(Zt)}for(let Pt=0,oe=U;Pt<oe;Pt++){let Zt=I[Pt];tt=W[Pt];let ce=[];for(let G=0,ze=Zt.length;G<ze;G++){let ae=X(Zt[G],tt[G],Nt);lt(ae.x,ae.y,-pt),St===0&&ce.push(ae)}St===0&&vt.push(ce)}}ht=ki.triangulateShape(st,vt)}let Y=ht.length,k=p+m;for(let st=0;st<H;st++){let vt=d?X(T[st],nt[st],k):T[st];M?(v.copy(w.normals[0]).multiplyScalar(vt.x),b.copy(w.binormals[0]).multiplyScalar(vt.y),y.copy(S[0]).add(v).add(b),lt(y.x,y.y,y.z)):lt(vt.x,vt.y,0)}for(let st=1;st<=f;st++)for(let vt=0;vt<H;vt++){let mt=d?X(T[vt],nt[vt],k):T[vt];M?(v.copy(w.normals[st]).multiplyScalar(mt.x),b.copy(w.binormals[st]).multiplyScalar(mt.y),y.copy(S[st]).add(v).add(b),lt(y.x,y.y,y.z)):lt(mt.x,mt.y,h/f*st)}for(let st=g-1;st>=0;st--){let vt=st/g,mt=u*Math.cos(vt*Math.PI/2),St=p*Math.sin(vt*Math.PI/2)+m;for(let pt=0,Nt=$.length;pt<Nt;pt++){let Pt=X($[pt],O[pt],St);lt(Pt.x,Pt.y,h+mt)}for(let pt=0,Nt=I.length;pt<Nt;pt++){let Pt=I[pt];tt=W[pt];for(let oe=0,Zt=Pt.length;oe<Zt;oe++){let ce=X(Pt[oe],tt[oe],St);M?lt(ce.x,ce.y+S[f-1].y,S[f-1].x+mt):lt(ce.x,ce.y,h+mt)}}}Q(),it();function Q(){let st=s.length/3;if(d){let vt=0,mt=H*vt;for(let St=0;St<Y;St++){let pt=ht[St];Mt(pt[2]+mt,pt[1]+mt,pt[0]+mt)}vt=f+g*2,mt=H*vt;for(let St=0;St<Y;St++){let pt=ht[St];Mt(pt[0]+mt,pt[1]+mt,pt[2]+mt)}}else{for(let vt=0;vt<Y;vt++){let mt=ht[vt];Mt(mt[2],mt[1],mt[0])}for(let vt=0;vt<Y;vt++){let mt=ht[vt];Mt(mt[0]+H*f,mt[1]+H*f,mt[2]+H*f)}}n.addGroup(st,s.length/3-st,0)}function it(){let st=s.length/3,vt=0;K($,vt),vt+=$.length;for(let mt=0,St=I.length;mt<St;mt++){let pt=I[mt];K(pt,vt),vt+=pt.length}n.addGroup(st,s.length/3-st,1)}function K(st,vt){let mt=st.length;for(;--mt>=0;){let St=mt,pt=mt-1;pt<0&&(pt=st.length-1);for(let Nt=0,Pt=f+g*2;Nt<Pt;Nt++){let oe=H*Nt,Zt=H*(Nt+1),ce=vt+St+oe,G=vt+pt+oe,ze=vt+pt+Zt,ae=vt+St+Zt;xt(ce,G,ze,ae)}}}function lt(st,vt,mt){l.push(st),l.push(vt),l.push(mt)}function Mt(st,vt,mt){Bt(st),Bt(vt),Bt(mt);let St=s.length/3,pt=_.generateTopUV(n,s,St-3,St-2,St-1);zt(pt[0]),zt(pt[1]),zt(pt[2])}function xt(st,vt,mt,St){Bt(st),Bt(vt),Bt(St),Bt(vt),Bt(mt),Bt(St);let pt=s.length/3,Nt=_.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);zt(Nt[0]),zt(Nt[1]),zt(Nt[3]),zt(Nt[1]),zt(Nt[2]),zt(Nt[3])}function Bt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function zt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lu[s.type]().fromJSON(s)),new i(n,t.options)}},q1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],m=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-h),new _t(d,1-p),new _t(m,1-x)]:[new _t(a,1-l),new _t(f,1-h),new _t(u,1-p),new _t(g,1-x)]}};function $1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=t/a,d=e/l,u=[],p=[],m=[],g=[];for(let x=0;x<f;x++){let _=x*d-o;for(let S=0;S<c;S++){let M=S*h-r;p.push(M,-_,0),m.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let S=_+c*x,M=_+c*(x+1),w=_+1+c*(x+1),b=_+1+c*x;u.push(S,M,b),u.push(M,w,b)}this.setIndex(u),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(m,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Nr=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new V,d=new V,u=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let _=[],S=x/n,M=o+S*a,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),v=0;x===0&&o===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let A=y/e,T=s+A*r;h.x=-b*Math.cos(T),h.y=w,h.z=b*Math.sin(T),p.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),g.push(A+v,1-S),_.push(c++)}f.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let S=f[x][_+1],M=f[x][_],w=f[x+1][_],b=f[x+1][_+1];(x!==0||o>0)&&u.push(S,M,b),(x!==n-1||l<Math.PI)&&u.push(M,w,b)}this.setIndex(u),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(m,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dp(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=Hr(i[e]);for(let s in n)t[s]=n[s]}return t}function Dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Y1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var gh={clone:Hr,merge:Vn},Z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=Y1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xc=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ur=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ae=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},To=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vc=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ru:r=t,a=2*e-n;break;case ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:o=t,l=2*n-e;break;case ou:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,_=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,S=(-1-u)*g+(1.5+u)*m+.5*p,M=u*g-u*m;for(let w=0;w!==a;++w)r[w]=x*o[f+w]+_*o[c+w]+S*o[l+w]+M*o[h+w];return r}},yc=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),h=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*f;return r}},Mc=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bc=class extends tr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(s-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*m+o[l+g]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let m=o[c+p],g=o[l+p],x=u*d+p*2,_=h[x],S=h[x+1],M=t*d+p*2,w=f[M],b=f[M+1],v=j1(n,e,_,w,s);r[p]=R0(v,m,S,b,g)}return r}};function R0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function K1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function j1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=R0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=K1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fo(e,this.TimeBufferType),this.values=fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fo(t.times,Array),values:fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vl(t.settings)&&(n.settings={inTangents:fo(t.settings.inTangents,Array),outTangents:fo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break;case iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return $l;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vl(this.settings)&&(Np(this.settings.inTangents,t),Np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vl(this.settings)&&(Up(this.settings.inTangents,t),Up(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Up(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ic;var er=class extends mi{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=aa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}};Sc.prototype.ValueTypeName="color";var wc=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="number";var Ec=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)rs.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ca=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends mi{constructor(t,e,n){super(t,e,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=aa;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C0=new Ac,Rc=class{constructor(t){this.manager=t!==void 0?t:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ia=class extends Ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nu=new Te,zp=new V,Fp=new V,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zp.setFromMatrixPosition(t.matrixWorld),e.position.copy(zp),Fp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(nu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wl=new V,Xl=new rs,ts=new V,La=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wl,Xl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wl,Xl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new V,Op=new _t,Bp=new _t,Gn=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(Cf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,Op,Bp),e.subVectors(Bp,Op)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},uu=class extends Pa{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ha*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Da=class extends Ao{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new uu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var zr=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},du=class extends Pa{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var uo=-90,po=1,Ro=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(uo,po,t,e);s.layers=this.layers,this.add(s);let r=new Gn(uo,po,t,e);r.layers=this.layers,this.add(r);let o=new Gn(uo,po,t,e);o.layers=this.layers,this.add(o);let a=new Gn(uo,po,t,e);a.layers=this.layers,this.add(a);let l=new Gn(uo,po,t,e);l.layers=this.layers,this.add(l);let c=new Gn(uo,po,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cc=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wu="\\[\\]\\.:\\/",Q1=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",tx="[^"+Wu.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",Xu),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ox=["material","materials","bones","map"],ql=["__proto__","constructor","prototype"],pu=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ql.includes(n)||ql.includes(e.objectIndex)||ql.includes(s)||ql.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=pu;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ib=new Float32Array(1);var mu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function qu(i,t,e,n){let s=ax(n);switch(e){case Du:return i*t;case Uc:return i*t/s.components*s.byteLength;case zc:return i*t/s.components*s.byteLength;case or:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case Nu:return i*t*3/s.components*s.byteLength;case Wi:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:case Gc:return Math.max(i,16)*Math.max(t,8)/4;case Bc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Vc:case Wc:case qc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xc:case Ga:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ch:case hh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(i){switch(i){case ri:case Cu:return{byteLength:1,components:1};case Io:case Iu:case vi:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case gi:case Lc:case xi:return{byteLength:4,components:1};case Pu:case Lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function K0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cx(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,d=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let h=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,h);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let m=d[u],g=d[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){let g=d[p];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ev=`#ifdef USE_ANISOTROPY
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,lv=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,C_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,D_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,z_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:hx,alphahash_pars_fragment:fx,alphamap_fragment:ux,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:vx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:Mx,bsdfs:bx,iridescence_fragment:Sx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Ix,color_pars_vertex:Px,color_vertex:Lx,common:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:zx,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:Bx,colorspace_pars_fragment:kx,envmap_fragment:Hx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:ev,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:$x,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Kx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Qx,lights_pars_begin:tv,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,lightprobes_pars_fragment:fv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:xv,map_particle_fragment:vv,map_particle_pars_fragment:_v,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:bv,morphcolor_vertex:Sv,morphnormal_vertex:wv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Rv,normal_pars_fragment:Cv,normal_pars_vertex:Iv,normal_vertex:Pv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:zv,opaque_fragment:Fv,packing:Ov,premultiplied_alpha_fragment:Bv,project_vertex:kv,dithering_fragment:Hv,dithering_pars_fragment:Gv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:$v,shadowmask_pars_fragment:Yv,skinbase_vertex:Zv,skinning_pars_vertex:Jv,skinning_vertex:Kv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:f_,backgroundCube_frag:u_,cube_vert:d_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:x_,distance_frag:v_,equirect_vert:__,equirect_frag:y_,linedashed_vert:M_,linedashed_frag:b_,meshbasic_vert:S_,meshbasic_frag:w_,meshlambert_vert:E_,meshlambert_frag:T_,meshmatcap_vert:A_,meshmatcap_frag:R_,meshnormal_vert:C_,meshnormal_frag:I_,meshphong_vert:P_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:U_,meshtoon_frag:z_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:k_,sprite_vert:H_,sprite_frag:G_},$a=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Or});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=En),new Ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_h=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new jt(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Cs||t.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yh(i,t,e){return new $a(i,{minFilter:Is,generateMipmaps:t,type:vi,colorSpace:Zs,depthBuffer:e})}function No(i,t,e){return new ln({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:An,blending:Or,depthTest:!1,depthWrite:!1})}function I0(i){return No(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function P0(i){return No(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var V_=256,L0=256,W_=512,Zu=class{constructor(t){this._cubeMapGenerator=new _h(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(mh(6/r),16),V_),a=Math.min(2*o,L0),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=yh(o,!1,!1),n.texture.minFilter=En);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cs||t.mapping===rr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mh(s),L0),W_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function X_(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},us={basic:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Vn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Vn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Vn([It.points,It.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Vn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Vn([It.common,It.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Vn([It.sprite,It.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Vn([It.common,It.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Vn([It.lights,It.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};us.physical={uniforms:Vn([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var xh={r:0,b:0,g:0},q_=new Te,j0=new he;j0.set(-1,0,0,0,1,0,0,0,1);function $_(i,t,e,n,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,f=null,h=0,d=null,u=new WeakMap,p=null;function m(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Cs||v===rr||v===za||v===Fa)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,v=u.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(w,v));let y=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==y){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Zu(i)),v.renderTarget=p.fromTexture(b,y,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function x(w){let b=!1,v=m(w);v===null?S(o,a):v&&v.isColor&&(S(v,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,b){let v=m(b);v&&v.isCubeTexture?(c===void 0&&(c=new jt(new js(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Hr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j0),c.material.toneMapped=we.getTransfer(v.colorSpace)!==Ne,(f!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new jt(new yn(2,2),new ln({name:"BackgroundMaterial",uniforms:Hr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=we.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(xh,Vu(i)),e.buffers.color.setClear(xh.r,xh.g,xh.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:x,addToRenderList:_,dispose:M}}function Y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,N,D,U,$){let X=!1,H=h(I,U,D,N);r!==H&&(r=H,c(r.object)),X=u(I,U,D,$),X&&p(I,U,D,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(I,N,D,U),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function h(I,N,D,U){let $=U.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let H=I.isInstancedMesh===!0?I.id:0,F=X[H];F===void 0&&(F={},X[H]=F);let O=F[D.id];O===void 0&&(O={},F[D.id]=O);let W=O[$];return W===void 0&&(W=d(l()),O[$]=W),W}function d(I){let N=[],D=[],U=[];for(let $=0;$<e;$++)N[$]=0,D[$]=0,U[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:U,object:I,attributes:{},index:null}}function u(I,N,D,U){let $=r.attributes,X=N.attributes,H=0,F=D.getAttributes();for(let O in F)if(F[O].location>=0){let tt=$[O],nt=X[O];if(nt===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),tt===void 0||tt.attribute!==nt||nt&&tt.data!==nt.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function p(I,N,D,U){let $={},X=N.attributes,H=0,F=D.getAttributes();for(let O in F)if(F[O].location>=0){let tt=X[O];tt===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let nt={};nt.attribute=tt,tt&&tt.data&&(nt.data=tt.data),$[O]=nt,H++}r.attributes=$,r.attributesNum=H,r.index=U}function m(){let I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function g(I){x(I,0)}function x(I,N){let D=r.newAttributes,U=r.enabledAttributes,$=r.attributeDivisors;D[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),$[I]!==N&&(i.vertexAttribDivisor(I,N),$[I]=N)}function _(){let I=r.newAttributes,N=r.enabledAttributes;for(let D=0,U=N.length;D<U;D++)N[D]!==I[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function S(I,N,D,U,$,X,H){H===!0?i.vertexAttribIPointer(I,N,D,$,X):i.vertexAttribPointer(I,N,D,U,$,X)}function M(I,N,D,U){m();let $=U.attributes,X=D.getAttributes(),H=N.defaultAttributeValues;for(let F in X){let O=X[F];if(O.location>=0){let W=$[F];if(W===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let tt=W.normalized,nt=W.itemSize,ht=t.get(W);if(ht===void 0)continue;let Y=ht.buffer,k=ht.type,Q=ht.bytesPerElement,it=k===i.INT||k===i.UNSIGNED_INT||W.gpuType===Lc;if(W.isInterleavedBufferAttribute){let K=W.data,lt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,Mt=W.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let xt=0;xt<O.locationSize;xt++)x(O.location+xt,K.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<O.locationSize;xt++)g(O.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let xt=0;xt<O.locationSize;xt++)S(O.location+xt,nt/O.locationSize,k,tt,lt*Q,(Mt+nt/O.locationSize*xt)*Q,it)}else{if(W.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)x(O.location+K,W.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<O.locationSize;K++)g(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let K=0;K<O.locationSize;K++)S(O.location+K,nt/O.locationSize,k,tt,nt*Q,nt/O.locationSize*K*Q,it)}}else if(H!==void 0){let tt=H[F];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(O.location,tt);break;case 3:i.vertexAttrib3fv(O.location,tt);break;case 4:i.vertexAttrib4fv(O.location,tt);break;default:i.vertexAttrib1fv(O.location,tt)}}}}_()}function w(){A();for(let I in n){let N=n[I];for(let D in N){let U=N[D];for(let $ in U){let X=U[$];for(let H in X)f(X[H].object),delete X[H];delete U[$]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let D in N){let U=N[D];for(let $ in U){let X=U[$];for(let H in X)f(X[H].object),delete X[H];delete U[$]}}delete n[I.id]}function v(I){for(let N in n){let D=n[N];for(let U in D){let $=D[U];if($[I.id]===void 0)continue;let X=$[I.id];for(let H in X)f(X[H].object),delete X[H];delete $[I.id]}}}function y(I){for(let N in n){let D=n[N],U=I.isInstancedMesh===!0?I.id:0,$=D[U];if($!==void 0){for(let X in $){let H=$[X];for(let F in H)f(H[F].object),delete H[F];delete $[X]}delete D[U],Object.keys(D).length===0&&delete n[N]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function Z_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function J_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Wi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ri&&v!==xi&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ne("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function K_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bi,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,S=_*4,M=x.clippingState||null;l.value=M,M=f(p,d,S,u);for(let w=0;w!==S;++w)M[w]=e[w];x.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,u,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let x=u+m*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,M=u;S!==m;++S,M+=4)o.copy(h[S]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var D0=256,j_=3,Q_=20,Q0=256,tm=16,ty=3,ey=new V,ny=new Ft,Do=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ey}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(ny));let g=new Ro(n,s,f);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=m,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(D0,mh(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===rr?this._setSize(t.image.length===0?D0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yh(t,!1,!1),n=Math.log2(t)-j_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iy(),this._integrationMaterial=sy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ty)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Q0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ry());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function iy(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q0}u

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
	`)}function sy(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tm}},`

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
	`)}function ry(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q_}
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
	`)}function oy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===za||u===Fa)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let m=new $a(p.height);return m.fromEquirectangularTexture(i,d),t.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===za||u===Fa,m=u===Cs||u===rr;if(p||m){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Do(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||m&&_&&l(_)?(n===null&&(n=new Do(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function a(d,u){return u===za?d.mapping=Cs:u===Fa&&(d.mapping=rr),d}function l(d){let u=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function ay(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ns("WebGLRenderer: "+n+" extension not supported."),s}}}function ly(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function f(p){let m=p.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER)}function h(p){let m=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let _=m!==null?m.count:g.count-1,S=g.count>=65535?ma:pa,M=new S(Math.ceil(_/3)*6,1),w=M.array;if(m!==null){let v=m.array;x=m.version;for(let y=0,A=0;y<_;y+=3){let T=v[y+0],I=v[y+1],N=v[y+2];w[A++]=T,w[A++]=I,w[A++]=I,w[A++]=N,w[A++]=N,w[A++]=T}}else{x=g.version;for(let v=0,y=0;v<_;v+=3){let A=v+0,T=v+1,I=v+2;w[y++]=A,w[y++]=T,w[y++]=T,w[y++]=I,w[y++]=I,w[y++]=A}}M.version=x;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return r.get(p)}function u(){for(let p in s){let m=s[p].deref();m!==void 0&&l(m)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function cy(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,h*o,u),e.update(d,n,u))}function f(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,u);let m=0;for(let g=0;g<u;g++)m+=d[g];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function hy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fy(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==h){let A=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),m===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*h),v=new Rr(b,M,w,h);v.type=xi,v.needsUpdate=!0;let y=S*4;for(let T=0;T<h;T++){let I=g[T],N=x[T],D=_[T],U=M*w*4*T;for(let $=0;$<I.count;$++){let X=$*y;u===!0&&(s.fromBufferAttribute(I,$),b[U+X+0]=s.x,b[U+X+1]=s.y,b[U+X+2]=s.z,b[U+X+3]=0),p===!0&&(s.fromBufferAttribute(N,$),b[U+X+4]=s.x,b[U+X+5]=s.y,b[U+X+6]=s.z,b[U+X+7]=0),m===!0&&(s.fromBufferAttribute(D,$),b[U+X+8]=s.x,b[U+X+9]=s.y,b[U+X+10]=s.z,b[U+X+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new _t(M,w)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function uy(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var dy={[Mu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[Ua]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[wu]:"CUSTOM_TONE_MAPPING"};function py(i,t,e,n,s,r){let o=new Qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Ce;f.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new jt(f,h),u=new zr(-1,1,1,-1,0,1),p=null,m=null,g=!1,x,_=null,S=[],M=!1,w=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let y=0;y<S.length;y++){let A=S[y];A.setSize&&A.setSize(b,v)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let v=o.width,y=o.height;S.length>0&&a===null&&(a=new Qn(v,y,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(v,y,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Gi(v,y),r===!0&&(c.format=hs,c.type=kr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<S.length;T++){let I=S[T];I.setSize&&I.setSize(v,y),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,v){if(g||b.toneMapping===cs&&S.length===0)return!1;if(_=v,v!==null){let y=v.width,A=v.height;(o.width!==y||o.height!==A)&&this.setSize(y,A)}return M===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=cs,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,g=!0;let v=performance.now(),y=(v-w)/1e3;w=v;let A=o,T=a;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(b,T,A,y),N.needsSwap!==!1&&(A=T,T=T===a?l:a))}if(p!==b.outputColorSpace||m!==b.toneMapping){p=b.outputColorSpace,m=b.toneMapping,h.defines={},we.getTransfer(p)===Ne&&(h.defines.SRGB_TRANSFER="");let I=dy[m];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(_),b.render(d,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var em=new Tn,nm=new Gi(1,1),im=new va(1),sm=new Rr,rm=new oc,om=new xa,N0=[],U0=[],z0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bh(i,t){let e=U0[t];e===void 0&&(e=new Int32Array(t),U0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function my(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function _y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;O0.set(n),i.uniformMatrix2fv(this.addr,!1,O0),Cn(e,n)}}function yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;F0.set(n),i.uniformMatrix3fv(this.addr,!1,F0),Cn(e,n)}}function My(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;z0.set(n),i.uniformMatrix4fv(this.addr,!1,z0),Cn(e,n)}}function by(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function Ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function Sh(i){return i.version===0&&(i.compareFunction=Ou,i.needsUpdate=!0),i}function Iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sh(nm):r=em,e.setTexture2D(t||r,s)}function Py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rm,s)}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sh(im):r=om,e.setTextureCube(t||r,s)}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sm,s)}function Ny(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return vy;case 35674:return _y;case 35675:return yy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Sy;case 35668:case 35672:return wy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}function Uy(i,t){i.uniform1fv(this.addr,t)}function zy(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Fy(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function Oy(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function By(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ky(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hy(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gy(i,t){i.uniform1iv(this.addr,t)}function Vy(i,t){i.uniform2iv(this.addr,t)}function Wy(i,t){i.uniform3iv(this.addr,t)}function Xy(i,t){i.uniform4iv(this.addr,t)}function qy(i,t){i.uniform1uiv(this.addr,t)}function $y(i,t){i.uniform2uiv(this.addr,t)}function Yy(i,t){i.uniform3uiv(this.addr,t)}function Zy(i,t){i.uniform4uiv(this.addr,t)}function Jy(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sh(nm):o=em;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ky(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rm,r[o])}function jy(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sh(im):o=om;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Qy(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sm,r[o])}function t2(i){switch(i){case 5126:return Uy;case 35664:return zy;case 35665:return Fy;case 35666:return Oy;case 35674:return By;case 35675:return ky;case 35676:return Hy;case 5124:case 35670:return Gy;case 35667:case 35671:return Vy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return qy;case 36294:return $y;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Qy}}var Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ny(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t2(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function B0(i,t){i.seq.push(t),i.map[t.id]=t}function e2(i,t,e){let n=i.name,s=n.length;for($u.lastIndex=0;;){let r=$u.exec(n),o=$u.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){B0(e,c===void 0?new Ju(a,i,t):new Ku(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new ju(a),B0(e,h)),e=h}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);e2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function k0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n2=37297,i2=0;function s2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var H0=new he;function r2(i){we._getMatrix(H0,we.workingColorSpace,i);let t=`mat3( ${H0.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function G0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+s2(i.getShaderSource(t),a)}else return r}function o2(i,t){let e=r2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a2={[Mu]:"Linear",[bu]:"Reinhard",[Su]:"Cineon",[Ua]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[wu]:"Custom"};function l2(i,t){let e=a2[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vh=new V;function c2(){we.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),t=vh.y.toFixed(4),e=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function f2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qa(i){return i!==""}function V0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function W0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(i){return i.replace(d2,p2)}function p2(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qu(e)}var m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(i){return i.replace(m2,g2)}function g2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var x2={[Fr]:"SHADOWMAP_TYPE_PCF",[Co]:"SHADOWMAP_TYPE_VSM"};function v2(i){return x2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _2={[rr]:"ENVMAP_MODE_REFRACTION"};function y2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M2={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[a0]:"ENVMAP_BLENDING_MIX",[l0]:"ENVMAP_BLENDING_ADD"};function b2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M2[i.combine]||"ENVMAP_BLENDING_NONE"}function S2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=v2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=y2(e),h=b2(e),d=h2(e),u=f2(r),p=s.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qa).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qa).join(`
`),g.length>0&&(g+=`
`)):(m=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),g=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?ge.tonemapping_pars_fragment:"",e.toneMapping!==cs?l2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,o2("linearToOutputTexel",e.outputColorSpace),c2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),o=Qu(o),o=V0(o,e),o=W0(o,e),a=Qu(a),a=V0(a,e),a=W0(a,e),o=X0(o),a=X0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+o,S=x+g+a,M=k0(s,s.VERTEX_SHADER,_),w=k0(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",U=I.trim(),$=N.trim(),X=D.trim(),H=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let O=G0(s,M,"vertex"),W=G0(s,w,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+O+`
`+W)}else U!==""?ne("WebGLProgram: Program Info Log:",U):($===""||X==="")&&(F=!1);F&&(T.diagnostics={runnable:H,programLog:U,vertexShader:{log:$,prefix:m},fragmentShader:{log:X,prefix:g}})}s.deleteShader(M),s.deleteShader(w),v=new Lo(s,p),y=u2(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,n2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var w2=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ed(t),e.set(t,n)),n}},ed=class{constructor(t){this.id=w2++,this.code=t,this.usedTimes=0}};function E2(i){return i===or||i===Ga||i===Va}function T2(i,t,e,n,s,r){let o=new fa,a=new td,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,A,T,I,N){let D=T.fog,U=I.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||$,X),F=d[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&ne("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,tt=W!==void 0?W.length:0,nt=0;U.morphAttributes.position!==void 0&&(nt=1),U.morphAttributes.normal!==void 0&&(nt=2),U.morphAttributes.color!==void 0&&(nt=3);let ht,Y,k,Q;if(F){let Dt=us[F];ht=Dt.vertexShader,Y=Dt.fragmentShader}else{ht=v.vertexShader,Y=v.fragmentShader;let Dt=a.getVertexShaderStage(v),me=a.getFragmentShaderStage(v);a.update(v,Dt,me),k=Dt.id,Q=me.id}let it=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),lt=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,xt=!!v.map,Bt=!!v.matcap,zt=!!H,st=zt&&H.isPMREMTexture===!0,vt=!!v.aoMap,mt=!!v.lightMap,St=!!v.bumpMap&&v.wireframe===!1,pt=!!v.normalMap,Nt=!!v.displacementMap,Pt=!!v.emissiveMap,oe=!!v.metalnessMap,Zt=!!v.roughnessMap,ce=v.anisotropy>0,G=v.clearcoat>0,ze=v.diffuseRoughness>0,ae=v.dispersion>0,Ee=v.retroreflectivity>0,yt=v.iridescence>0,Fe=v.sheen>0,Ht=v.transmission>0,ie=ce&&!!v.anisotropyMap,L=G&&!!v.clearcoatMap,R=G&&!!v.clearcoatNormalMap,Z=G&&!!v.clearcoatRoughnessMap,ft=ze&&!!v.diffuseRoughnessMap,ct=yt&&!!v.iridescenceMap,wt=yt&&!!v.iridescenceThicknessMap,Tt=Fe&&!!v.sheenColorMap,ot=Fe&&!!v.sheenRoughnessMap,at=!!v.specularMap,Et=!!v.specularColorMap,kt=!!v.specularIntensityMap,B=Ht&&!!v.transmissionMap,rt=Ht&&!!v.thicknessMap,ut=!!v.gradientMap,bt=!!v.alphaMap,Ct=v.alphaTest>0,Lt=!!v.alphaHash,re=!!v.extensions,dt=cs;v.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(dt=i.toneMapping);let pe=st?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Yt={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:Y,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:lt,instancingColor:lt&&I.instanceColor!==null,instancingMorph:lt&&I.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xt,matcap:Bt,envMap:zt,envMapMode:zt&&H.mapping,envMapPMREM:st,envMapMaxLod:st?pe.length-1:null,envMapSize:st?pe[0].width:null,aoMap:vt,lightMap:mt,bumpMap:St,normalMap:pt,displacementMap:Nt,emissiveMap:Pt,normalMapObjectSpace:pt&&v.normalMapType===f0,normalMapTangentSpace:pt&&v.normalMapType===Wa,packedNormalMap:pt&&v.normalMapType===Wa&&E2(v.normalMap.format),metalnessMap:oe,roughnessMap:Zt,anisotropy:ce,anisotropyMap:ie,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:ze,diffuseRoughnessMap:ft,dispersion:ae,retroreflection:Ee,iridescence:yt,iridescenceMap:ct,iridescenceThicknessMap:wt,sheen:Fe,sheenColorMap:Tt,sheenRoughnessMap:ot,specularMap:at,specularColorMap:Et,specularIntensityMap:kt,transmission:Ht,transmissionMap:B,thicknessMap:rt,gradientMap:ut,opaque:v.transparent===!1&&v.blending===sr&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ct,alphaHash:Lt,combine:v.combine,mapUv:xt&&u(v.map.channel),aoMapUv:vt&&u(v.aoMap.channel),lightMapUv:mt&&u(v.lightMap.channel),bumpMapUv:St&&u(v.bumpMap.channel),normalMapUv:pt&&u(v.normalMap.channel),displacementMapUv:Nt&&u(v.displacementMap.channel),emissiveMapUv:Pt&&u(v.emissiveMap.channel),metalnessMapUv:oe&&u(v.metalnessMap.channel),roughnessMapUv:Zt&&u(v.roughnessMap.channel),anisotropyMapUv:ie&&u(v.anisotropyMap.channel),clearcoatMapUv:L&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:ot&&u(v.sheenRoughnessMap.channel),specularMapUv:at&&u(v.specularMap.channel),specularColorMapUv:Et&&u(v.specularColorMap.channel),specularIntensityMapUv:kt&&u(v.specularIntensityMap.channel),transmissionMapUv:B&&u(v.transmissionMap.channel),thicknessMapUv:rt&&u(v.thicknessMap.channel),alphaMapUv:bt&&u(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||ce),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(xt||bt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:nt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:xt&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Ne,decodeVideoTextureEmissive:Pt&&v.emissiveMap.isVideoTexture===!0&&we.getTransfer(v.emissiveMap.colorSpace)===Ne,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function m(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)y.push(A),y.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(y,v),x(y,v)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function x(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let y=d[v.type],A;if(y){let T=us[y];A=gh.clone(T.uniforms)}else A=v.uniforms;return A}function S(v,y){let A=f.get(y);return A!==void 0?++A.usedTimes:(A=new S2(i,y,v,s),c.push(A),f.set(y,A)),A}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function A2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Y0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,m,g,x){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:g,group:x},i[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=p,_.materialVariant=o(d),_.groupOrder=m,_.renderOrder=d.renderOrder,_.z=g,_.group=x),t++,_}function l(d,u,p,m,g,x,_){_.reversedDepth===!0&&(g=-g);let S=a(d,u,p,m,g,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,u,p,m,g,x){let _=a(d,u,p,m,g,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function f(d,u){e.length>1&&e.sort(d||R2),n.length>1&&n.sort(u||$0),s.length>1&&s.sort(u||$0)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function C2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Y0,i.set(n,[o])):s>=r.length?(o=new Y0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ft};break;case"SpotLight":e={position:new V,direction:new V,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function P2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L2=0;function D2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N2(i){let t=new I2,e=P2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Te,o=new Te;function a(c){let f=0,h=0,d=0,u=0,p=0,m=0,g=0,x=0,_=0,S=0,M=0,w=0,b=0,v=0,y=0,A=0;c.sort(D2);for(let I=0,N=c.length;I<N;I++){let D=c[I],U=D.color,$=D.intensity,X=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===or?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=U.r*$,h+=U.g*$,d+=U.b*$;else if(D.isSunLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,W=e.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=H;let tt=O.getViewportCount();for(let nt=0;nt<tt;nt++)n.sunShadowMatrix[m+nt]=O.getMatrix(nt),n.sunShadowCascade[m+nt]=O._cascadeData[nt];m+=tt,p++}n.sun[u]=F,u++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,W=e.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=F,g++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(U).multiplyScalar($),F.distance=X,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[_]=F;let O=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,O.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[_]=O.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=H,v++}_++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(U).multiplyScalar($),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=F,S++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let O=D.shadow,W=e.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=D.shadow.matrix,b++}n.point[x]=F,x++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar($),F.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[M]=F,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.sunLength!==u||T.directionalLength!==g||T.pointLength!==x||T.spotLength!==_||T.rectAreaLength!==S||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,T.sunLength=u,T.directionalLength=g,T.pointLength=x,T.spotLength=_,T.rectAreaLength=S,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=y,n.version=L2++)}function l(c,f){let h=0,d=0,u=0,p=0,m=0,g=0,x=f.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),h++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Z0(i){let t=new N2(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function U2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Z0(i),t.set(s,[a])):r>=o.length?(a=new Z0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F2=`uniform sampler2D shadow_pass;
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
}`,O2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],B2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],J0=new Te,Xa=new V,Yu=new V;function k2(i,t,e){let n=new Js,s=new _t,r=new _t,o=new Ye,a=new To,l=new vc,c={},f=e.maxTextureSize,h={[ir]:An,[An]:ir,[mn]:mn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:z2,fragmentShader:F2}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new jt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let x=this.type;this.render=function(b,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Gp&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Or),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach($=>$.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,$=b.length;U<$;U++){let X=b[U],H=X.shadow;if(H===void 0){ne("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let F=H.getFrameExtents();s.multiply(F),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/F.x),s.x=r.x*F.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/F.y),s.y=r.y*F.y,H.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=O,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Co){if(X.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qn(s.x,s.y,{format:or,type:vi,minFilter:En,magFilter:En,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new Gi(s.x,s.y,xi),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=is,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else X.isPointLight?(H.map=new $a(s.x),H.map.depthTexture=new va(s.x,gi)):(H.map=new Qn(s.x,s.y),H.map.depthTexture=new Gi(s.x,s.y,gi)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=is,this.type===Fr?(H.map.depthTexture.compareFunction=O?Fu:zu,H.map.depthTexture.minFilter=En,H.map.depthTexture.magFilter=En):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,y);let tt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let nt=0;nt<W;nt++){let ht=H.getCamera(nt);if(X.isPointLight){let Y=H.camera,k=H.matrix,Q=X.distance||Y.far;Q!==Y.far&&(Y.far=Q,Y.updateProjectionMatrix()),Xa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Xa),Yu.copy(Y.position),Yu.add(O2[nt]),Y.up.copy(B2[nt]),Y.lookAt(Yu),Y.updateMatrixWorld(),k.makeTranslation(-Xa.x,-Xa.y,-Xa.z),J0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(J0,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(H.map),i.clear());let Y=H.getViewport(nt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(o)}n=H.getFrustum(nt),M(v,y,ht,X,tt,this.type)}H.isPointLightShadow!==!0&&this.type===Co&&_(H,y),H.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(A,T,I)};function _(b,v){let y=t.update(m);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qn(s.x,s.y,{format:or,type:vi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,m,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,y,u,m,null)}function S(b,v,y,A){let T=null,I=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=y.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=T.uuid,D=v.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let $=U[D];$===void 0&&($=T.clone(),U[D]=$,v.addEventListener("dispose",w)),T=$}if(T.visible=v.visible,T.wireframe=v.wireframe,A===Co?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:h[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=y}return T}function M(b,v,y,A,T,I){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Co)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let U=t.update(b),$=b.material;if(Array.isArray($)){let X=U.groups;for(let H=0,F=X.length;H<F;H++){let O=X[H],W=$[O.materialIndex];if(W&&W.visible){let tt=S(b,W,A,I);b.onBeforeShadow(i,b,v,y,U,tt,O),i.renderBufferDirect(y,null,U,tt,b,O),b.onAfterShadow(i,b,v,y,U,tt,O)}}}else if($.visible){let X=S(b,$,A,I);b.onBeforeShadow(i,b,v,y,U,X,null),i.renderBufferDirect(y,null,U,X,b,null),b.onAfterShadow(i,b,v,y,U,X,null)}}let D=b.children;for(let U=0,$=D.length;U<$;U++)M(D[U],v,y,A,T,I)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let A=c[y],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function H2(i,t){function e(){let B=!1,rt=new Ye,ut=null,bt=new Ye(0,0,0,0);return{setMask:function(Ct){ut!==Ct&&!B&&(i.colorMask(Ct,Ct,Ct,Ct),ut=Ct)},setLocked:function(Ct){B=Ct},setClear:function(Ct,Lt,re,dt,pe){pe===!0&&(Ct*=dt,Lt*=dt,re*=dt),rt.set(Ct,Lt,re,dt),bt.equals(rt)===!1&&(i.clearColor(Ct,Lt,re,dt),bt.copy(rt))},reset:function(){B=!1,ut=null,bt.set(-1,0,0,0)}}}function n(){let B=!1,rt=!1,ut=null,bt=null,Ct=null;return{setReversed:function(Lt){if(rt!==Lt){let re=t.get("EXT_clip_control");Lt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),rt=Lt;let dt=Ct;Ct=null,this.setClear(dt)}},getReversed:function(){return rt},setTest:function(Lt){Lt?K(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Lt){ut!==Lt&&!B&&(i.depthMask(Lt),ut=Lt)},setFunc:function(Lt){if(rt&&(Lt=b0[Lt]),bt!==Lt){switch(Lt){case Zl:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case go:i.depthFunc(i.LEQUAL);break;case jl:i.depthFunc(i.EQUAL);break;case Ql:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Lt}},setLocked:function(Lt){B=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,rt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){B=!1,ut=null,bt=null,Ct=null,rt=!1}}}function s(){let B=!1,rt=null,ut=null,bt=null,Ct=null,Lt=null,re=null,dt=null,pe=null;return{setTest:function(Yt){B||(Yt?K(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Yt){rt!==Yt&&!B&&(i.stencilMask(Yt),rt=Yt)},setFunc:function(Yt,Dt,me){(ut!==Yt||bt!==Dt||Ct!==me)&&(i.stencilFunc(Yt,Dt,me),ut=Yt,bt=Dt,Ct=me)},setOp:function(Yt,Dt,me){(Lt!==Yt||re!==Dt||dt!==me)&&(i.stencilOp(Yt,Dt,me),Lt=Yt,re=Dt,dt=me)},setLocked:function(Yt){B=Yt},setClear:function(Yt){pe!==Yt&&(i.clearStencil(Yt),pe=Yt)},reset:function(){B=!1,rt=null,ut=null,bt=null,Ct=null,Lt=null,re=null,dt=null,pe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},h={},d={},u=new WeakMap,p=[],m=null,g=!1,x=null,_=null,S=null,M=null,w=null,b=null,v=null,y=new Ft(0,0,0),A=0,T=!1,I=null,N=null,D=null,U=null,$=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,F=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=F>=2);let W=null,tt={},nt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Y=new Ye().fromArray(nt),k=new Ye().fromArray(ht);function Q(B,rt,ut,bt){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(B,Lt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<ut;re++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(rt+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let it={};it[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(go),pt(!1),Nt(gu),K(i.CULL_FACE),mt(Or);function K(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function lt(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function Mt(B,rt){return B===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===rt&&d[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),d[i.DRAW_FRAMEBUFFER]=rt,d[i.READ_FRAMEBUFFER]=rt,!0):d[B]===rt?!1:(i.bindFramebuffer(B,rt),d[B]=rt,!0)}function xt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),d[B]||null}function Bt(B,rt){let ut=p,bt=!1;if(B){ut=u.get(rt),ut===void 0&&(ut=[],u.set(rt,ut));let Ct=B.textures;if(ut.length!==Ct.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,re=Ct.length;Lt<re;Lt++)ut[Lt]=i.COLOR_ATTACHMENT0+Lt;ut.length=Ct.length,bt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,bt=!0);bt&&i.drawBuffers(ut)}function zt(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let st={[Br]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};st[qp]=i.MIN,st[$p]=i.MAX;let vt={[Yp]:i.ZERO,[Zp]:i.ONE,[Jp]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[n0]:i.SRC_ALPHA_SATURATE,[t0]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[yu]:i.ONE_MINUS_SRC_ALPHA,[e0]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[i0]:i.CONSTANT_COLOR,[s0]:i.ONE_MINUS_CONSTANT_COLOR,[r0]:i.CONSTANT_ALPHA,[o0]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(B,rt,ut,bt,Ct,Lt,re,dt,pe,Yt){if(B===Or){g===!0&&(lt(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),B!==Vp){if(B!==x||Yt!==T){if((_!==Br||w!==Br)&&(i.blendEquation(i.FUNC_ADD),_=Br,w=Br),Yt)switch(B){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",B);break}else switch(B){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xu:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vu:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",B);break}S=null,M=null,b=null,v=null,y.set(0,0,0),A=0,x=B,T=Yt}return}Ct=Ct||rt,Lt=Lt||ut,re=re||bt,(rt!==_||Ct!==w)&&(i.blendEquationSeparate(st[rt],st[Ct]),_=rt,w=Ct),(ut!==S||bt!==M||Lt!==b||re!==v)&&(i.blendFuncSeparate(vt[ut],vt[bt],vt[Lt],vt[re]),S=ut,M=bt,b=Lt,v=re),(dt.equals(y)===!1||pe!==A)&&(i.blendColor(dt.r,dt.g,dt.b,pe),y.copy(dt),A=pe),x=B,T=!1}function St(B,rt){B.side===mn?lt(i.CULL_FACE):K(i.CULL_FACE);let ut=B.side===An;rt&&(ut=!ut),pt(ut),B.blending===sr&&B.transparent===!1?mt(Or):mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let bt=B.stencilWrite;a.setTest(bt),bt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function Nt(B){B!==kp?(K(i.CULL_FACE),B!==N&&(B===gu?i.cullFace(i.BACK):B===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),N=B}function Pt(B){B!==D&&(H&&i.lineWidth(B),D=B)}function oe(B,rt,ut){B?(K(i.POLYGON_OFFSET_FILL),(U!==rt||$!==ut)&&(U=rt,$=ut,o.getReversed()&&(rt=-rt,ut=-ut),i.polygonOffset(rt,ut))):lt(i.POLYGON_OFFSET_FILL)}function Zt(B){B?K(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function ce(B){B===void 0&&(B=i.TEXTURE0+X-1),W!==B&&(i.activeTexture(B),W=B)}function G(B,rt,ut){ut===void 0&&(W===null?ut=i.TEXTURE0+X-1:ut=W);let bt=tt[ut];bt===void 0&&(bt={type:void 0,texture:void 0},tt[ut]=bt),(bt.type!==B||bt.texture!==rt)&&(W!==ut&&(i.activeTexture(ut),W=ut),i.bindTexture(B,rt||it[B]),bt.type=B,bt.texture=rt)}function ze(){let B=tt[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(B){se("WebGLState:",B)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(B){se("WebGLState:",B)}}function yt(){try{i.texSubImage2D(...arguments)}catch(B){se("WebGLState:",B)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(B){se("WebGLState:",B)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(B){se("WebGLState:",B)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(B){se("WebGLState:",B)}}function L(){try{i.texStorage2D(...arguments)}catch(B){se("WebGLState:",B)}}function R(){try{i.texStorage3D(...arguments)}catch(B){se("WebGLState:",B)}}function Z(){try{i.texImage2D(...arguments)}catch(B){se("WebGLState:",B)}}function ft(){try{i.texImage3D(...arguments)}catch(B){se("WebGLState:",B)}}function ct(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function wt(B,rt){h[B]!==rt&&(i.pixelStorei(B,rt),h[B]=rt)}function Tt(B){Y.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function ot(B){k.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),k.copy(B))}function at(B,rt){let ut=c.get(rt);ut===void 0&&(ut=new WeakMap,c.set(rt,ut));let bt=ut.get(B);bt===void 0&&(bt=i.getUniformBlockIndex(rt,B.name),i.uniformBlockBinding(rt,bt,bt),ut.set(B,bt))}function Et(B,rt,ut){let Ct=c.get(rt).get(B);l[Ct]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ut),l[Ct]=ut)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},W=null,tt={},d={},l={},u=new WeakMap,p=[],m=null,g=!1,x=null,_=null,S=null,M=null,w=null,b=null,v=null,y=new Ft(0,0,0),A=0,T=!1,I=null,N=null,D=null,U=null,$=null,Y.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:lt,bindFramebuffer:Mt,getBoundFramebuffer:xt,drawBuffers:Bt,useProgram:zt,setBlending:mt,setMaterial:St,setFlipSided:pt,setCullFace:Nt,setLineWidth:Pt,setPolygonOffset:oe,setScissorTest:Zt,activeTexture:ce,bindTexture:G,unbindTexture:ze,compressedTexImage2D:ae,compressedTexImage3D:Ee,texImage2D:Z,texImage3D:ft,pixelStorei:wt,getParameter:ct,updateUBOMapping:at,uniformBlockBinding:Et,texStorage2D:L,texStorage3D:R,texSubImage2D:yt,texSubImage3D:Fe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:ie,scissor:Tt,viewport:ot,reset:kt}}function G2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,f=new WeakMap,h=new Set,d,u=new WeakMap,p=new Set,m=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,R){return g?new OffscreenCanvas(L,R):ca("canvas")}function _(L,R,Z){let ft=1,ct=ie(L);if((ct.width>Z||ct.height>Z)&&(ft=Z/Math.max(ct.width,ct.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let wt=Math.floor(ft*ct.width),Tt=Math.floor(ft*ct.height);d===void 0&&(d=x(wt,Tt));let ot=R?x(wt,Tt):d;return ot.width=wt,ot.height=Tt,ot.getContext("2d").drawImage(L,0,0,wt,Tt),ne("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+wt+"x"+Tt+")."),ot}else return"data"in L&&ne("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function S(L){return L.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,R,Z,ft,ct,wt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Tt;ft&&(Tt=t.get("EXT_texture_norm16"),Tt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=R;if(R===i.RED&&(Z===i.FLOAT&&(ot=i.R32F),Z===i.HALF_FLOAT&&(ot=i.R16F),Z===i.UNSIGNED_BYTE&&(ot=i.R8),Z===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.R16_EXT),Z===i.SHORT&&Tt&&(ot=Tt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.R8UI),Z===i.UNSIGNED_SHORT&&(ot=i.R16UI),Z===i.UNSIGNED_INT&&(ot=i.R32UI),Z===i.BYTE&&(ot=i.R8I),Z===i.SHORT&&(ot=i.R16I),Z===i.INT&&(ot=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(ot=i.RG32F),Z===i.HALF_FLOAT&&(ot=i.RG16F),Z===i.UNSIGNED_BYTE&&(ot=i.RG8),Z===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RG16_EXT),Z===i.SHORT&&Tt&&(ot=Tt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Z===i.UNSIGNED_INT&&(ot=i.RG32UI),Z===i.BYTE&&(ot=i.RG8I),Z===i.SHORT&&(ot=i.RG16I),Z===i.INT&&(ot=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Z===i.UNSIGNED_INT&&(ot=i.RGB32UI),Z===i.BYTE&&(ot=i.RGB8I),Z===i.SHORT&&(ot=i.RGB16I),Z===i.INT&&(ot=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Z===i.BYTE&&(ot=i.RGBA8I),Z===i.SHORT&&(ot=i.RGBA16I),Z===i.INT&&(ot=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGB16_EXT),Z===i.SHORT&&Tt&&(ot=Tt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),R===i.RGBA){let at=wt?la:we.getTransfer(ct);Z===i.FLOAT&&(ot=i.RGBA32F),Z===i.HALF_FLOAT&&(ot=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ot=at===Ne?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGBA16_EXT),Z===i.SHORT&&Tt&&(ot=Tt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(L,R){let Z;return L?R===null||R===gi||R===kr?Z=i.DEPTH24_STENCIL8:R===xi?Z=i.DEPTH32F_STENCIL8:R===Io&&(Z=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===gi||R===kr?Z=i.DEPTH_COMPONENT24:R===xi?Z=i.DEPTH_COMPONENT32F:R===Io&&(Z=i.DEPTH_COMPONENT16),Z}function y(L,R){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==En?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function A(L){let R=new WeakRef(L);n.get(L).__ref=R,p.add(R),m.register(L,R,R)}function T(L){let R=n.get(L).__ref;R!==void 0&&(p.delete(R),m.unregister(R))}function I(L){D(L.target)}function N(L){U(L.target)}function D(L){L.removeEventListener("dispose",I),T(L),X(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&h.delete(L)}function U(L){L.removeEventListener("dispose",N),T(L),F(L)}function $(){for(let L of p){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?U(R):D(R))}p.clear(),h.clear()}function X(L){let R=n.get(L);if(R.__webglInit===void 0)return;let Z=L.source,ft=u.get(Z);if(ft){let ct=ft[R.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&H(L),Object.keys(ft).length===0&&u.delete(Z)}n.remove(L)}function H(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let Z=L.source,ft=u.get(Z);delete ft[R.__cacheKey],o.memory.textures--}function F(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&D(Z),L.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(R.__webglFramebuffer[ct]))for(let wt=0;wt<R.__webglFramebuffer[ct].length;wt++)i.deleteFramebuffer(R.__webglFramebuffer[ct][wt]);else i.deleteFramebuffer(R.__webglFramebuffer[ct]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let ct=0;ct<R.__webglFramebuffer.length;ct++)i.deleteFramebuffer(R.__webglFramebuffer[ct]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ct=0;ct<R.__webglColorRenderbuffer.length;ct++)R.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ct]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ft=L.textures;for(let ct=0,wt=ft.length;ct<wt;ct++){let Tt=n.get(ft[ct]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(ft[ct])}n.remove(L)}let O=0;function W(){O=0}function tt(){return O}function nt(L){O=L}function ht(){let L=O;return L>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function Y(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function k(L,R){let Z=n.get(L);if(L.isVideoTexture&&Fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let ft=L.image;if(ft===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Z,L,R);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function Q(L,R){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,R);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function it(L,R){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,R);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function K(L,R){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){St(Z,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let lt={[As]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[nc]:i.MIRRORED_REPEAT},Mt={[on]:i.NEAREST,[Pc]:i.NEAREST_MIPMAP_NEAREST,[Ru]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[c0]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},xt={[d0]:i.NEVER,[Ou]:i.ALWAYS,[p0]:i.LESS,[zu]:i.LEQUAL,[m0]:i.EQUAL,[Fu]:i.GEQUAL,[g0]:i.GREATER,[x0]:i.NOTEQUAL};function Bt(L,R){let Z=R.magFilter,ft=R.minFilter;if(R.type===xi&&R.format!==is&&R.format!==hs&&t.has("OES_texture_float_linear")===!1&&((Z!==on||ft!==on&&ft!==Pc)&&ns("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=on,ft=ft!==on&&ft!==En&&R.mipmaps.length>0?Pc:on),i.texParameteri(L,i.TEXTURE_WRAP_S,lt[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,lt[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,lt[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Mt[Z]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Mt[ft]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,xt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===on||R.minFilter!==Ru&&R.minFilter!==Is||R.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function zt(L,R){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",I),A(R));let ft=R.source,ct=u.get(ft);ct===void 0&&(ct={},u.set(ft,ct));let wt=Y(R);if(wt!==L.__cacheKey){ct[wt]===void 0&&(ct[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ct[wt].usedTimes++;let Tt=ct[L.__cacheKey];Tt!==void 0&&(ct[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&H(R)),L.__cacheKey=wt,L.__webglTexture=ct[wt].texture}return Z}function st(L,R,Z){return Math.floor(Math.floor(L/Z)/R)}function vt(L,R,Z,ft){let wt=L.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,ft,R.data);else{wt.sort((kt,B)=>kt.start-B.start);let Tt=0;for(let kt=1;kt<wt.length;kt++){let B=wt[Tt],rt=wt[kt],ut=B.start+B.count,bt=st(rt.start,R.width,4),Ct=st(B.start,R.width,4);rt.start<=ut+1&&bt===Ct&&st(rt.start+rt.count-1,R.width,4)===bt?B.count=Math.max(B.count,rt.start+rt.count-B.start):(++Tt,wt[Tt]=rt)}wt.length=Tt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let kt=0,B=wt.length;kt<B;kt++){let rt=wt[kt],ut=Math.floor(rt.start/4),bt=Math.ceil(rt.count/4),Ct=ut%R.width,Lt=Math.floor(ut/R.width),re=bt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,re,dt,Z,ft,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function mt(L,R,Z){let ft=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ft=i.TEXTURE_3D);let ct=zt(L,R),wt=R.source;e.bindTexture(ft,L.__webglTexture,i.TEXTURE0+Z);let Tt=n.get(wt);if(wt.version!==Tt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let dt=we.getPrimaries(we.workingColorSpace),pe=R.colorSpace===Ps?null:we.getPrimaries(R.colorSpace),Yt=R.colorSpace===Ps||dt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let at=_(R.image,!1,s.maxTextureSize);at=Ht(R,at);let Et=r.convert(R.format,R.colorSpace),kt=r.convert(R.type),B=b(R.internalFormat,Et,kt,R.normalized,R.colorSpace,R.isVideoTexture);Bt(ft,R);let rt,ut=R.mipmaps,bt=R.isVideoTexture!==!0,Ct=Tt.__version===void 0||ct===!0,Lt=wt.dataReady,re=y(R,at);if(R.isDepthTexture)B=v(R.format===hs,R.type),Ct&&(bt?e.texStorage2D(i.TEXTURE_2D,1,B,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,B,at.width,at.height,0,Et,kt,null));else if(R.isDataTexture)if(ut.length>0){bt&&Ct&&e.texStorage2D(i.TEXTURE_2D,re,B,ut[0].width,ut[0].height);for(let dt=0,pe=ut.length;dt<pe;dt++)rt=ut[dt],bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,rt.width,rt.height,Et,kt,rt.data):e.texImage2D(i.TEXTURE_2D,dt,B,rt.width,rt.height,0,Et,kt,rt.data);R.generateMipmaps=!1}else bt?(Ct&&e.texStorage2D(i.TEXTURE_2D,re,B,at.width,at.height),Lt&&vt(R,at,Et,kt)):e.texImage2D(i.TEXTURE_2D,0,B,at.width,at.height,0,Et,kt,at.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){bt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,B,ut[0].width,ut[0].height,at.depth);for(let dt=0,pe=ut.length;dt<pe;dt++)if(rt=ut[dt],R.format!==Wi)if(Et!==null)if(bt){if(Lt)if(R.layerUpdates.size>0){let Yt=qu(rt.width,rt.height,R.format,R.type);for(let Dt of R.layerUpdates){let me=rt.data.subarray(Dt*Yt/rt.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Dt,rt.width,rt.height,1,Et,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,rt.width,rt.height,at.depth,Et,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,B,rt.width,rt.height,at.depth,0,rt.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,rt.width,rt.height,at.depth,Et,kt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,B,rt.width,rt.height,at.depth,0,Et,kt,rt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{bt&&Ct&&e.texStorage2D(i.TEXTURE_2D,re,B,ut[0].width,ut[0].height);for(let dt=0,pe=ut.length;dt<pe;dt++)rt=ut[dt],R.format!==Wi?Et!==null?bt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,rt.width,rt.height,Et,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,B,rt.width,rt.height,0,rt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,rt.width,rt.height,Et,kt,rt.data):e.texImage2D(i.TEXTURE_2D,dt,B,rt.width,rt.height,0,Et,kt,rt.data)}else if(R.isDataArrayTexture)if(bt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,B,at.width,at.height,at.depth),Lt)if(R.layerUpdates.size>0){let dt=qu(at.width,at.height,R.format,R.type);for(let pe of R.layerUpdates){let Yt=at.data.subarray(pe*dt/at.data.BYTES_PER_ELEMENT,(pe+1)*dt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,at.width,at.height,1,Et,kt,Yt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,kt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,at.width,at.height,at.depth,0,Et,kt,at.data);else if(R.isData3DTexture)bt?(Ct&&e.texStorage3D(i.TEXTURE_3D,re,B,at.width,at.height,at.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,kt,at.data)):e.texImage3D(i.TEXTURE_3D,0,B,at.width,at.height,at.depth,0,Et,kt,at.data);else if(R.isFramebufferTexture){if(Ct)if(bt)e.texStorage2D(i.TEXTURE_2D,re,B,at.width,at.height);else{let dt=at.width,pe=at.height;for(let Yt=0;Yt<re;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,B,dt,pe,0,Et,kt,null),dt>>=1,pe>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==dt){dt.appendChild(at),h.add(R),dt.onpaint=me=>{let vn=me.changedElements;for(let Di of h)vn.includes(Di.image)&&(Di.needsUpdate=!0)},dt.requestPaint();return}let pe;try{pe=dt.getElementImageDefaultSize(at)}catch(me){if(me.name!=="InvalidStateError")throw me;dt.requestPaint();return}let Yt=Math.ceil(pe.width),Dt=Math.ceil(pe.height);if(Yt===0||Dt===0)return;(Ct||L.__width!==Yt||L.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Yt,L.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Yt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(bt&&Ct){let dt=ie(ut[0]);e.texStorage2D(i.TEXTURE_2D,re,B,dt.width,dt.height)}for(let dt=0,pe=ut.length;dt<pe;dt++)rt=ut[dt],bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Et,kt,rt):e.texImage2D(i.TEXTURE_2D,dt,B,Et,kt,rt);R.generateMipmaps=!1}else if(bt){if(Ct){let dt=ie(at);e.texStorage2D(i.TEXTURE_2D,re,B,dt.width,dt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,kt,at)}else e.texImage2D(i.TEXTURE_2D,0,B,Et,kt,at);S(R)&&R.mipmapsAutoUpdate===!0&&M(ft),Tt.__version=wt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function St(L,R,Z){if(R.image.length!==6)return;let ft=zt(L,R),ct=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let wt=n.get(ct);if(ct.version!==wt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Z);let Tt=we.getPrimaries(we.workingColorSpace),ot=R.colorSpace===Ps?null:we.getPrimaries(R.colorSpace),at=R.colorSpace===Ps||Tt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Et=R.isCompressedTexture||R.image[0].isCompressedTexture,kt=R.image[0]&&R.image[0].isDataTexture,B=[];for(let Dt=0;Dt<6;Dt++)!Et&&!kt?B[Dt]=_(R.image[Dt],!0,s.maxCubemapSize):B[Dt]=kt?R.image[Dt].image:R.image[Dt],B[Dt]=Ht(R,B[Dt]);let rt=B[0],ut=r.convert(R.format,R.colorSpace),bt=r.convert(R.type),Ct=b(R.internalFormat,ut,bt,R.normalized,R.colorSpace),Lt=R.isVideoTexture!==!0,re=wt.__version===void 0||ft===!0,dt=ct.dataReady,pe=y(R,rt);Bt(i.TEXTURE_CUBE_MAP,R);let Yt;if(R.isDepthTexture){if(Ct=v(R.format===hs,R.type),re)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,rt.width,rt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ct,rt.width,rt.height,0,ut,bt,null)}else if(Et){Lt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ct,rt.width,rt.height);for(let Dt=0;Dt<6;Dt++){Yt=B[Dt].mipmaps;for(let me=0;me<Yt.length;me++){let vn=Yt[me];R.format!==Wi?ut!==null?Lt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,vn.width,vn.height,ut,vn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,Ct,vn.width,vn.height,0,vn.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,vn.width,vn.height,ut,bt,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,Ct,vn.width,vn.height,0,ut,bt,vn.data)}}}else{if(Yt=R.mipmaps,Lt&&re){Yt.length>0&&pe++;let Dt=ie(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ct,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(kt){Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,B[Dt].width,B[Dt].height,ut,bt,B[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ct,B[Dt].width,B[Dt].height,0,ut,bt,B[Dt].data);for(let me=0;me<Yt.length;me++){let Di=Yt[me].image[Dt].image;Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,Di.width,Di.height,ut,bt,Di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,Ct,Di.width,Di.height,0,ut,bt,Di.data)}}else{Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ut,bt,B[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ct,ut,bt,B[Dt]);for(let me=0;me<Yt.length;me++){let vn=Yt[me];Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,ut,bt,vn.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,Ct,ut,bt,vn.image[Dt])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),wt.__version=ct.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function pt(L,R,Z,ft,ct,wt){let Tt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),at=b(Z.internalFormat,Tt,ot,Z.normalized,Z.colorSpace),Et=n.get(R),kt=n.get(Z);if(kt.__renderTarget=R,!Et.__hasExternalTextures){let B=Math.max(1,R.width>>wt),rt=Math.max(1,R.height>>wt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,wt,at,B,rt,R.depth,0,Tt,ot,null):e.texImage2D(ct,wt,at,B,rt,0,Tt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ct,kt.__webglTexture,0,Ee(R)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ct,kt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(L,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let ft=R.depthTexture,ct=ft&&ft.isDepthTexture?ft.type:null,wt=v(R.stencilBuffer,ct),Tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(R),wt,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(R),wt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,wt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,L)}else{let ft=R.textures;for(let ct=0;ct<ft.length;ct++){let wt=ft[ct],Tt=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),at=b(wt.internalFormat,Tt,ot,wt.normalized,wt.colorSpace);yt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(R),at,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(R),at,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,at,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(L,R,Z){let ft=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(R.depthTexture);ct.__renderTarget=R;let wt=ft?R.depthTexture.image[0]:R.depthTexture.image;(!ct.__webglTexture||wt.width!==R.width||wt.height!==R.height)&&(wt.width=R.width,wt.height=R.height,R.depthTexture.needsUpdate=!0),ft?K(R.depthTexture,0):k(R.depthTexture,0);let Tt=ct.__webglTexture,ot=Ee(R),at=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Et=R.depthTexture.format===hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===is)yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,at,Tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,at,Tt,0);else if(R.depthTexture.format===hs)yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,at,Tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,at,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(L){let R=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let ft=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ft){let ct=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ft.removeEventListener("dispose",ct)};ft.addEventListener("dispose",ct),R.__depthDisposeCallback=ct}R.__boundDepthTexture=ft}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let ft=0;ft<6;ft++)Pt(R.__webglFramebuffer[ft],L,ft);else L.texture.mipmaps.length>0?Pt(R.__webglFramebuffer[0],L,0):Pt(R.__webglFramebuffer,L,0);else if(Z){R.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ft]),R.__webglDepthbuffer[ft]===void 0)R.__webglDepthbuffer[ft]=i.createRenderbuffer(),Nt(R.__webglDepthbuffer[ft],L,!1);else{let ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,wt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Nt(R.__webglDepthbuffer,L,!1);else{let ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(L,R,Z){let ft=n.get(L);R!==void 0&&pt(ft.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&oe(L)}function ce(L){let R=L.texture,Z=n.get(L),ft=n.get(R);L.addEventListener("dispose",N),A(L);let ct=L.textures,wt=L.isWebGLCubeRenderTarget===!0,Tt=ct.length>1;if(Tt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=R.version,o.memory.textures++),wt){Z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(R.mipmaps.length>0){Z.__webglFramebuffer[ot]=[];for(let at=0;at<R.mipmaps.length;at++)Z.__webglFramebuffer[ot][at]=i.createFramebuffer()}else Z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ot=0;ot<R.mipmaps.length;ot++)Z.__webglFramebuffer[ot]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ot=0,at=ct.length;ot<at;ot++){let Et=n.get(ct[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&yt(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ot=0;ot<ct.length;ot++){let at=ct[ot];Z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ot]);let Et=r.convert(at.format,at.colorSpace),kt=r.convert(at.type),B=b(at.internalFormat,Et,kt,at.normalized,at.colorSpace,L.isXRRenderTarget===!0),rt=Ee(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,B,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,R);for(let ot=0;ot<6;ot++)if(R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)pt(Z.__webglFramebuffer[ot][at],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,at);else pt(Z.__webglFramebuffer[ot],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);S(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ot=0,at=ct.length;ot<at;ot++){let Et=ct[ot],kt=n.get(Et),B=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,kt.__webglTexture),Bt(B,Et),pt(Z.__webglFramebuffer,L,Et,i.COLOR_ATTACHMENT0+ot,B,0),S(Et)&&M(B)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ft.__webglTexture),Bt(ot,R),R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)pt(Z.__webglFramebuffer[at],L,R,i.COLOR_ATTACHMENT0,ot,at);else pt(Z.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,ot,0);S(R)?M(ot):R.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&oe(L)}function G(L){let R=L.textures;for(let Z=0,ft=R.length;Z<ft;Z++){let ct=R[Z];if(S(ct)&&ct.mipmapsAutoUpdate===!0){let wt=w(L),Tt=n.get(ct).__webglTexture;e.bindTexture(wt,Tt),M(wt),e.unbindTexture()}}}let ze=[];function ae(L){if(L.samples>0){if(yt(L)===!1){let R=L.textures,Z=L.width,ft=L.height,ct=i.COLOR_BUFFER_BIT,wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(L),ot=R.length>1;if(ot)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let kt=n.get(R[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,Z,ft,0,0,Z,ft,ct,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ze.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let kt=n.get(R[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ee(L){return Math.min(s.maxSamples,L.samples)}function yt(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Fe(L){let R=o.render.frame;f.get(L)!==R&&(f.set(L,R),L.update())}function Ht(L,R){let Z=L.colorSpace,ft=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Zs&&Z!==Ps&&(we.getTransfer(Z)===Ne?(ft!==Wi||ct!==ri)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",Z)),R}function ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=W,this.getTextureUnits=tt,this.setTextureUnits=nt,this.setTexture2D=k,this.setTexture2DArray=Q,this.setTexture3D=it,this.setTextureCube=K,this.rebindTextures=Zt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=yt,this.dispose=$}function V2(i,t){function e(n,s=Ps){let r,o=we.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return i.BYTE;if(n===Iu)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===vi)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Nu)return i.RGB;if(n===Wi)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===or)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===ka||n===Ha)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===kc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Wc||n===Xc||n===qc||n===$c||n===Ga||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Wc)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qc)return r.COMPRESSED_R11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===th)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ch||n===hh||n===fh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ch)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===dh||n===Va||n===ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X2=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:W2,fragmentShader:X2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,d=null,u=null,p=null,m=typeof XRWebGLBinding<"u",g=new nd,x={},_=e.getContextAttributes(),S=null,M=null,w=[],b=[],v=new _t,y=null,A=null,T=new Gn;T.viewport=new Ye;let I=new Gn;I.viewport=new Ye;let N=[T,I],D=new Cc,U=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let k=w[Y];return k===void 0&&(k=new yo,w[Y]=k),k.getTargetRaySpace()},this.getControllerGrip=function(Y){let k=w[Y];return k===void 0&&(k=new yo,w[Y]=k),k.getGripSpace()},this.getHand=function(Y){let k=w[Y];return k===void 0&&(k=new yo,w[Y]=k),k.getHandSpace()};function X(Y){let k=b.indexOf(Y.inputSource);if(k===-1)return;let Q=w[k];Q!==void 0&&(Q.update(Y.inputSource,Y.frame,c||o),Q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",F);for(let Y=0;Y<w.length;Y++){let k=b[Y];k!==null&&(b[Y]=null,w[Y].disconnect(k))}U=null,$=null,g.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(S),u=null,d=null,h=null,s=null,M=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,it=null,K=null;_.depth&&(K=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?hs:is,it=_.stencil?kr:gi);let lt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Qn(d.textureWidth,d.textureHeight,{format:Wi,type:ri,depthTexture:new Gi(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Qn(u.framebufferWidth,u.framebufferHeight,{format:Wi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(Y){for(let k=0;k<Y.removed.length;k++){let Q=Y.removed[k],it=b.indexOf(Q);it>=0&&(b[it]=null,w[it].disconnect(Q))}for(let k=0;k<Y.added.length;k++){let Q=Y.added[k],it=b.indexOf(Q);if(it===-1){for(let lt=0;lt<w.length;lt++)if(lt>=b.length){b.push(Q),it=lt;break}else if(b[lt]===null){b[lt]=Q,it=lt;break}if(it===-1)break}let K=w[it];K&&K.connect(Q)}}function O(Y,k){k===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(k.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let k=Y.near,Q=Y.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),D.near=I.near=T.near=k,D.far=I.far=T.far=Q,(U!==D.near||$!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,$=D.far),D.layers.mask=Y.layers.mask|6,T.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let it=Y.parent,K=D.cameras;O(D,it);for(let lt=0;lt<K.length;lt++)O(K[lt],it);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,D,it)};function W(Y,k,Q){Q===null?Y.matrix.copy(k.matrixWorld):(Y.matrix.copy(Q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(k.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(k.projectionMatrix),Y.projectionMatrixInverse.copy(k.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ha*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return x[Y]};let tt=null;function nt(Y,k){if(f=k.getViewerPose(c||o),p=k,f!==null){let Q=f.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let it=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,it=!0);for(let xt=0;xt<Q.length;xt++){let Bt=Q[xt],zt=null;if(u!==null)zt=u.getViewport(Bt);else{let vt=h.getViewSubImage(d,Bt);zt=vt.viewport,xt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let st=N[xt];st===void 0&&(st=new Gn,st.layers.enable(xt),st.viewport=new Ye,N[xt]=st),st.matrix.fromArray(Bt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Bt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(zt.x,zt.y,zt.width,zt.height),xt===0&&(D.matrix.copy(st.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),it===!0&&D.cameras.push(st)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let xt=h.getDepthInformation(Q[0]);xt&&xt.isValid&&xt.texture&&g.init(xt,s.renderState)}if(K&&K.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<Q.length;xt++){let Bt=Q[xt].camera;if(Bt){let zt=x[Bt];zt||(zt=new _a,x[Bt]=zt);let st=h.getCameraImage(Bt);zt.sourceTexture=st}}}}for(let Q=0;Q<w.length;Q++){let it=b[Q],K=w[Q];it!==null&&K!==void 0&&K.update(it,k,c||o)}tt&&tt(Y,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),p=null}let ht=new K0;ht.setAnimationLoop(nt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},q2=new Te,am=new he;am.set(-1,0,0,0,1,0,0,0,1);function $2(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Vu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),f(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&u(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===An&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===An&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),S=_.envMap,M=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(am),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function f(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y2(i,t,e,n){let s={},r={};function o(_,S){let M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let S=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=M.length;b<v;b++){let y=M[b];if(Array.isArray(y))for(let A=0,T=y.length;A<T;A++)f(y[A],b,A,w);else f(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,M,w){if(d(_,S,M,w)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let A=0;A<v.length;A++){let T=v[A],I=m(T,!0);h(T,_.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function d(_,S,M,w){let b=_.value,v=S+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let y=w[v],A=!1;for(let T=0;T<b.length;T++)u(b[T],y,T)===!0&&(A=!0);return A}return u(b,w,v)}function u(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let w=S[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let S=_.uniforms,M=0,w=16;for(let v=0,y=S.length;v<y;v++){let A=Array.isArray(S[v])?S[v]:[S[v]];for(let T=0,I=A.length;T<I;T++){let N=A[T],D=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(S[v])||Array.isArray(N.value),$=M;for(let H=0,F=D.length;H<F;H++){let O=D[H],W=m(O,U),tt=M%w,nt=tt%W.boundary,ht=tt+nt;M+=nt,ht!==0&&w-ht<W.storage&&(M+=w-ht),H===0&&($=M),M+=W.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((M-$)/Float32Array.BYTES_PER_ELEMENT),N.__offset=$}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function m(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let S=_.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var Z2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function J2(){return fs===null&&(fs=new ga(Z2,16,16,or,vi),fs.name="DFG_LUT",fs.minFilter=En,fs.magFilter=En,fs.wrapS=es,fs.wrapT=es,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var Mh=class{constructor(t={}){let{canvas:e=_0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ri}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=u,g=new Set([Oc,Fc,zc]),x=new Set([ri,gi,Io,kr,Dc,Nc]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,N=null,D=null,U=null,$=null;this._outputColorSpace=pn;let X=0,H=0,F=null,O=-1,W=null,tt=new Ye,nt=new Ye,ht=null,Y=new Ft(0),k=0,Q=e.width,it=e.height,K=1,lt=null,Mt=null,xt=new Ye(0,0,Q,it),Bt=new Ye(0,0,Q,it),zt=!1,st=new Js,vt=new ac,mt=!1,St=!1,pt=new Te,Nt=new V,Pt=new Ye,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function ce(){return F===null?K:1}let G=n;function ze(C,q){return e.getContext(C,q)}let ae,Ee,yt,Fe,Ht,ie,L,R,Z,ft,ct,wt,Tt,ot,at,Et,kt,B,rt,ut,bt,Ct,Lt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),G===null){let q="webgl2";if(G=ze(q,C),G===null)throw ze(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(C){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),se("WebGLRenderer: "+C.message),C}function re(){ae=new ay(G),ae.init(),bt=new V2(G,ae),Ee=new J_(G,ae,t,bt),yt=new H2(G,ae),Ee.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),D=G.createFramebuffer(),U=G.createFramebuffer(),$=G.createFramebuffer(),Fe=new hy(G),Ht=new A2,ie=new G2(G,ae,yt,Ht,Ee,bt,Fe),L=new oy(T),R=new cx(G),Ct=new Y_(G,R),Z=new ly(G,R,Fe,Ct),ft=new uy(G,Z,R,Ct,Fe),B=new fy(G,Ee,ie),at=new K_(Ht),ct=new T2(T,L,ae,Ee,Ct,at),wt=new $2(T,Ht),Tt=new C2,ot=new U2(ae),kt=new $_(T,L,yt,ft,p,l),Et=new k2(T,ft,Ee),Lt=new Y2(G,Fe,Ee,yt),rt=new Z_(G,ae,Fe),ut=new cy(G,ae,Fe),Fe.programs=ct.programs,T.capabilities=Ee,T.extensions=ae,T.properties=Ht,T.renderLists=Tt,T.shadowMap=Et,T.state=yt,T.info=Fe}m!==ri&&(A=new py(m,e.width,e.height,a,s,r));let dt=new id(T,G);this.xr=dt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C===void 0||C===K||(K=C,this.setSize(Q,it,!1))},this.getSize=function(C){return C.set(Q,it)},this.setSize=function(C,q,et=!0){if(dt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,it=q,e.width=Math.floor(C*K),e.height=Math.floor(q*K),et===!0&&(e.style.width=C+"px",e.style.height=q+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(Q*K,it*K).floor()},this.setDrawingBufferSize=function(C,q,et){Q=C,it=q,K=et,e.width=Math.floor(C*et),e.height=Math.floor(q*et),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(m===ri){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(xt)},this.setViewport=function(C,q,et,J){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,q,et,J),yt.viewport(tt.copy(xt).multiplyScalar(ce()).round())},this.getScissor=function(C){return C.copy(Bt)},this.setScissor=function(C,q,et,J){C.isVector4?Bt.set(C.x,C.y,C.z,C.w):Bt.set(C,q,et,J),yt.scissor(nt.copy(Bt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(C){yt.setScissorTest(zt=C)},this.setOpaqueSort=function(C){lt=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,et=!0){let J=0;if(C){let j=!1;if(F!==null){let At=F.texture.format;j=g.has(At)}if(j){let At=F.texture.type,Gt=x.has(At),Rt=kt.getClearColor(),Ut=kt.getClearAlpha(),Kt=Rt.r,le=Rt.g,Se=Rt.b;Gt?(_[0]=Kt,_[1]=le,_[2]=Se,_[3]=Ut,G.clearBufferuiv(G.COLOR,0,_)):(S[0]=Kt,S[1]=le,S[2]=Se,S[3]=Ut,G.clearBufferiv(G.COLOR,0,S))}else J|=G.COLOR_BUFFER_BIT}q&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),A!==null&&A.dispose(),kt.dispose(),Tt.dispose(),ot.dispose(),ie.dispose(),Ht.dispose(),L.dispose(),ft.dispose(),Z.dispose(),Ct.dispose(),Lt.dispose(),ct.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Wd),dt.removeEventListener("sessionend",Xd),yr.stop()};function pe(C){C.preventDefault(),ku("WebGLRenderer: Context Lost."),I=!0}function Yt(){ku("WebGLRenderer: Context Restored."),I=!1;let C=Fe.autoReset,q=Et.enabled,et=Et.autoUpdate,J=Et.needsUpdate,j=Et.type;re(),Fe.autoReset=C,Et.enabled=q,Et.autoUpdate=et,Et.needsUpdate=J,Et.type=j}function Dt(C){se("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){let q=C.target;q.removeEventListener("dispose",me),vn(q)}function vn(C){Di(C),Ht.remove(C)}function Di(C){let q=Ht.get(C).programs;q!==void 0&&(q.forEach(function(et){ct.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,et,J,j,At){q===null&&(q=oe);let Gt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Rt=$g(C,q,et,J,j);yt.setMaterial(J,Gt);let Ut=et.index,Kt=1;if(J.wireframe===!0){if(Ut=Z.getWireframeAttribute(et),Ut===void 0)return;Kt=2}let le=et.drawRange,Se=et.attributes.position,Xt=le.start*Kt,ye=(le.start+le.count)*Kt;At!==null&&(Xt=Math.max(Xt,At.start*Kt),ye=Math.min(ye,(At.start+At.count)*Kt)),Ut!==null?(Xt=Math.max(Xt,0),ye=Math.min(ye,Ut.count)):Se!=null&&(Xt=Math.max(Xt,0),ye=Math.min(ye,Se.count));let hn=ye-Xt;if(hn<0||hn===1/0)return;Ct.setup(j,J,Rt,et,Ut);let $e,We=rt;if(Ut!==null&&($e=R.get(Ut),We=ut,We.setIndex($e)),j.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*ce()),We.setMode(G.LINES)):We.setMode(G.TRIANGLES);else if(j.isLine){let On=J.linewidth;On===void 0&&(On=1),yt.setLineWidth(On*ce()),j.isLineSegments?We.setMode(G.LINES):j.isLineLoop?We.setMode(G.LINE_LOOP):We.setMode(G.LINE_STRIP)}else j.isPoints?We.setMode(G.POINTS):j.isSprite&&We.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))We.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let On=j._multiDrawStarts,Vt=j._multiDrawCounts,jn=j._multiDrawCount,Pe=Ut?R.get(Ut).bytesPerElement:1,Mr=Ht.get(J).currentProgram.getUniforms();for(let Bn=0;Bn<jn;Bn++)Mr.setValue(G,"_gl_DrawID",Bn),We.render(On[Bn]/Pe,Vt[Bn])}else if(j.isInstancedMesh)We.renderInstances(Xt,hn,j.count);else if(et.isInstancedBufferGeometry){let On=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Vt=Math.min(et.instanceCount,On);We.renderInstances(Xt,hn,Vt)}else We.render(Xt,hn)};function Vd(C,q,et,J){N!==null&&C.isNodeMaterial&&N.setObject(J,C),mt===!0&&at.setState(C,et,!1),C.transparent===!0&&C.side===mn&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Jo(C,q,J),C.side=ir,C.needsUpdate=!0,Jo(C,q,J),C.side=mn):Jo(C,q,J)}this.compile=function(C,q,et=null){et===null&&(et=C),N!==null&&N.renderStart(C,q,et),b=ot.get(et),b.init(q),y.push(b),et.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),C!==et&&C.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),St=this.localClippingEnabled,mt=at.init(this.clippingPlanes,St),mt===!0&&at.setGlobalState(this.clippingPlanes,q),N!==null&&Et.render(b.state.shadowsArray,et,q);let J=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let At=j.material;if(At)if(Array.isArray(At))for(let Gt=0;Gt<At.length;Gt++){let Rt=At[Gt];Vd(Rt,et,q,j),J.add(Rt)}else Vd(At,et,q,j),J.add(At)}),b=y.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(C,q,et=null){let J=this.compile(C,q,et);return new Promise(j=>{function At(){if(J.forEach(function(Gt){let Ut=Ht.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(Gt)}),J.size===0){j(C);return}setTimeout(At,10)}ae.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Af=null;function Xg(C){Af&&Af(C)}function Wd(){yr.stop()}function Xd(){yr.start()}let yr=new K0;yr.setAnimationLoop(Xg),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(C){Af=C,dt.setAnimationLoop(C),C===null?yr.stop():yr.start()},dt.addEventListener("sessionstart",Wd),dt.addEventListener("sessionend",Xd),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(C,q);let et=dt.enabled===!0&&dt.isPresenting===!0,J=A!==null&&(F===null||et)&&A.begin(T,F);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(q),q=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,q,F),b=ot.get(C,y.length),b.init(q),b.state.textureUnits=ie.getTextureUnits(),y.push(b),pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?vt.setFromArrayCamera(q):st.setFromProjectionMatrix(pt,Ti,q.reversedDepth),St=this.localClippingEnabled,mt=at.init(this.clippingPlanes,St),w=Tt.get(C,v.length),w.init(),v.push(w),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Gt=T.xr.getDepthSensingMesh();Gt!==null&&Rf(Gt,q,-1/0,T.sortObjects)}Rf(C,q,0,T.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(lt,Mt),Zt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Zt&&kt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),mt===!0&&at.beginShadows();let j=b.state.shadowsArray;if(Et.render(j,C,q),mt===!0&&at.endShadows(),(J&&A.hasRenderPass())===!1){let Gt=w.opaque,Rt=w.transmissive;if(b.setupLights(),q.isArrayCamera){let Ut=q.cameras;if(Rt.length>0)for(let Kt=0,le=Ut.length;Kt<le;Kt++){let Se=Ut[Kt];$d(Gt,Rt,C,Se)}Zt&&kt.render(C);for(let Kt=0,le=Ut.length;Kt<le;Kt++){let Se=Ut[Kt];qd(w,C,Se,Se.viewport)}}else Rt.length>0&&$d(Gt,Rt,C,q),Zt&&kt.render(C),qd(w,C,q)}F!==null&&H===0&&(ie.updateMultisampleRenderTarget(F),ie.updateRenderTargetMipmap(F)),J&&A.end(T),C.isScene===!0&&C.onAfterRender(T,C,q),Ct.resetDefaultState(),O=-1,W=null,y.pop(),y.length>0?(b=y[y.length-1],ie.setTextureUnits(b.state.textureUnits),mt===!0&&at.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,N!==null&&N.renderEnd()};function Rf(C,q,et,J){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Gt=q.isArrayCamera?vt:st;if(!C.frustumCulled||C.intersectsFrustum(Gt)){J&&Pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);let Rt=ft.update(C),Ut=C.material;Ut.visible&&w.push(C,Rt,Ut,et,Pt.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let Gt=q.isArrayCamera?vt:st;if(!C.frustumCulled||C.intersectsFrustum(Gt)){let Rt=ft.update(C),Ut=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pt.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Pt.copy(Rt.boundingSphere.center)),Pt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Ut)){let Kt=Rt.groups;for(let le=0,Se=Kt.length;le<Se;le++){let Xt=Kt[le],ye=Ut[Xt.materialIndex];ye&&ye.visible&&w.push(C,Rt,ye,et,Pt.z,Xt,q)}}else Ut.visible&&w.push(C,Rt,Ut,et,Pt.z,null,q)}}}let At=C.children;for(let Gt=0,Rt=At.length;Gt<Rt;Gt++)Rf(At[Gt],q,et,J)}function qd(C,q,et,J){let{opaque:j,transmissive:At,transparent:Gt}=C;b.setupLightsView(et),mt===!0&&at.setGlobalState(T.clippingPlanes,et),J&&yt.viewport(tt.copy(J)),j.length>0&&dl(j,q,et),At.length>0&&dl(At,q,et),Gt.length>0&&dl(Gt,q,et),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function $d(C,q,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Xt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new Qn(1,1,{generateMipmaps:!0,type:Xt?vi:ri,minFilter:Is,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let At=b.state.transmissionRenderTarget[J.id],Gt=J.viewport||tt;At.setSize(Gt.z*T.transmissionResolutionScale,Gt.w*T.transmissionResolutionScale);let Rt=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Kt=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(Y),k=T.getClearAlpha(),k<1&&T.setClearColor(16777215,.5),T.clear(),Zt&&kt.render(et);let le=T.toneMapping;T.toneMapping=cs;let Se=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),mt===!0&&at.setGlobalState(T.clippingPlanes,J),dl(C,et,J),ie.updateMultisampleRenderTarget(At),ie.updateRenderTargetMipmap(At),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ye=0,hn=q.length;ye<hn;ye++){let $e=q[ye],{object:We,geometry:On,material:Vt,group:jn}=$e;if(Vt.side===mn&&We.layers.test(J.layers)){let Pe=Vt.side;Vt.side=An,Vt.needsUpdate=!0,Yd(We,et,J,On,Vt,jn),Vt.side=Pe,Vt.needsUpdate=!0,Xt=!0}}Xt===!0&&(ie.updateMultisampleRenderTarget(At),ie.updateRenderTargetMipmap(At))}T.setRenderTarget(Rt,Ut,Kt),T.setClearColor(Y,k),Se!==void 0&&(J.viewport=Se),T.toneMapping=le}function dl(C,q,et){let J=q.isScene===!0?q.overrideMaterial:null;for(let j=0,At=C.length;j<At;j++){let Gt=C[j],{object:Rt,geometry:Ut,group:Kt}=Gt,le=Gt.material;le.allowOverride===!0&&J!==null&&(le=J),Rt.layers.test(et.layers)&&Yd(Rt,q,et,Ut,le,Kt)}}function Yd(C,q,et,J,j,At){N!==null&&j.isNodeMaterial&&N.setObject(C,j),C.onBeforeRender(T,q,et,J,j,At),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(T,q,et,J,C,At),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,T.renderBufferDirect(et,q,J,j,C,At),j.side=ir,j.needsUpdate=!0,T.renderBufferDirect(et,q,J,j,C,At),j.side=mn):T.renderBufferDirect(et,q,J,j,C,At),C.onAfterRender(T,q,et,J,j,At)}function Zd(C){let q=0;for(let et of C)et.texture!==null&&q++;return q}function Jo(C,q,et){q.isScene!==!0&&(q=oe);let J=Ht.get(C),j=b.state.lights,At=b.state.shadowsArray,Gt=j.state.version,Rt=ct.getParameters(C,j.state,At,q,et,b.state.lightProbeGridArray),Ut=ct.getProgramCacheKey(Rt),Kt=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;let le=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=L.get(C.envMap||J.environment,le),J.envMapRotation=J.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Kt===void 0&&(C.addEventListener("dispose",me),Kt=new Map,J.programs=Kt,J.programVariants=new Map);let Se=Kt.get(Ut);if(Se!==void 0){if(J.currentProgram===Se&&J.lightsStateVersion===Gt)return Kd(C,Rt),Se}else Rt.uniforms=ct.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,et,Rt),C.onBeforeCompile(Rt,T),Se=ct.acquireProgram(Rt,Ut),Kt.set(Ut,Se),J.uniforms=Rt.uniforms;let Xt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=at.uniform),Kd(C,Rt),J.needsLights=Zg(C),J.lightsStateVersion=Gt,J.needsLights&&(Xt.ambientLightColor.value=j.state.ambient,Xt.sunLights.value=j.state.sun,Xt.sunLightShadows.value=j.state.sunShadow,Xt.directionalLights.value=j.state.directional,Xt.directionalLightShadows.value=j.state.directionalShadow,Xt.spotLights.value=j.state.spot,Xt.spotLightShadows.value=j.state.spotShadow,Xt.rectAreaLights.value=j.state.rectArea,Xt.ltc_1.value=j.state.rectAreaLTC1,Xt.ltc_2.value=j.state.rectAreaLTC2,Xt.pointLights.value=j.state.point,Xt.pointLightShadows.value=j.state.pointShadow,Xt.hemisphereLights.value=j.state.hemi,Xt.sunShadowMatrix.value=j.state.sunShadowMatrix,Xt.sunShadowCascade.value=j.state.sunShadowCascade,Xt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Xt.spotLightMatrix.value=j.state.spotLightMatrix,Xt.spotLightMap.value=j.state.spotLightMap,Xt.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Zd(b.state.lightProbeGridArray),J.currentProgram=Se,J.uniformsList=null,Se}function qg(C,q,et,J,j){let At=Ht.get(C),Gt=At.currentProgram.id+","+J+","+j,Rt=At.programVariants.get(Gt);return Rt===void 0?(Rt=Jo(C,q,et),At.programVariants.set(Gt,Rt)):(At.currentProgram=Rt,At.uniformsList=null,At.outputColorSpace=J,At.toneMapping=j),Rt}function Jd(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Lo.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Kd(C,q){let et=Ht.get(C);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function $g(C,q,et,J,j){q.isScene!==!0&&(q=oe),ie.resetTextureUnits();let At=q.fog,Gt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,Rt=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:we.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Kt=L.get(J.envMap||Gt,Ut),le=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Se=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Xt=!!et.morphAttributes.position,ye=!!et.morphAttributes.normal,hn=!!et.morphAttributes.color,$e=cs;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&($e=T.toneMapping);let We=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,On=We!==void 0?We.length:0,Vt=Ht.get(J),jn=b.state.lights;if(mt===!0&&(St===!0||C!==W)){let Ke=C===W&&J.id===O;at.setState(J,C,Ke)}let Pe=!1,Mr=!1;J.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==jn.state.version||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==Kt||J.fog===!0&&Vt.fog!==At||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==at.numPlanes||Vt.numIntersection!==at.numIntersection)||Vt.vertexAlphas!==le||Vt.vertexTangents!==Se||Vt.morphTargets!==Xt||Vt.morphNormals!==ye||Vt.morphColors!==hn||Vt.morphTargetsCount!==On||Vt.numLightProbeGrids!==Zd(b.state.lightProbeGridArray)?Pe=!0:(Vt.outputColorSpace!==Rt||Vt.toneMapping!==$e)&&(Mr=!0):(Pe=!0,Vt.__version=J.version);let Bn=Vt.currentProgram;(Pe===!0||Mr===!0)&&(Bn=Mr===!0?qg(J,q,j,Rt,$e):Jo(J,q,j),N&&J.isNodeMaterial&&N.onUpdateProgram(J,Bn,Vt));let pl=!1,Ws=!1,br=!1,Re=Bn.getUniforms(),Pn=Vt.uniforms;if(yt.useProgram(Bn.program)&&(pl=!0,Ws=!0,br=!0),J.id!==O&&(O=J.id,Ws=!0),pl||W!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Re.setValue(G,"projectionMatrix",C.projectionMatrix),Re.setValue(G,"viewMatrix",C.matrixWorldInverse);let Sn=Re.map.cameraPosition;Sn!==void 0&&Sn.setValue(G,Nt.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&Re.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Re.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,Ws=!0,br=!0)}if(Vt.needsLights&&(jn.state.sunShadowMap.length>0&&Re.setValue(G,"sunShadowMap",jn.state.sunShadowMap,ie),jn.state.directionalShadowMap.length>0&&Re.setValue(G,"directionalShadowMap",jn.state.directionalShadowMap,ie),jn.state.spotShadowMap.length>0&&Re.setValue(G,"spotShadowMap",jn.state.spotShadowMap,ie),jn.state.pointShadowMap.length>0&&Re.setValue(G,"pointShadowMap",jn.state.pointShadowMap,ie)),j.isSkinnedMesh){Re.setOptional(G,j,"bindMatrix"),Re.setOptional(G,j,"bindMatrixInverse");let Ke=j.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Re.setValue(G,"boneTexture",Ke.boneTexture,ie))}j.isBatchedMesh&&(Re.setOptional(G,j,"batchingTexture"),Re.setValue(G,"batchingTexture",j._matricesTexture,ie),Re.setOptional(G,j,"batchingIdTexture"),Re.setValue(G,"batchingIdTexture",j._indirectTexture,ie),Re.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Re.setValue(G,"batchingColorTexture",j._colorsTexture,ie));let Ni=et.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&B.update(j,et,Bn),(Ws||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,Re.setValue(G,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(Pn.envMapIntensity.value=q.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=J2()),Ws){if(Re.setValue(G,"toneMappingExposure",T.toneMappingExposure),Vt.needsLights&&Yg(Pn,br),At&&J.fog===!0&&wt.refreshFogUniforms(Pn,At),wt.refreshMaterialUniforms(Pn,J,K,it,b.state.transmissionRenderTarget[C.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ke=M,Sn=0;for(let ji of b.state.lightProbeGridArray)ji.texture!==null&&(Ke.textures[Sn]=ji.texture,Ke.min[Sn]=ji.boundingBox.min,Ke.max[Sn]=ji.boundingBox.max,Ke.resolution[Sn]=ji.resolution,Ke.intensity[Sn]=ji.intensity,Sn++);for(let ji in Ke)Ke[ji].length=Sn;Pn.probesSH.value=Ke.textures,Pn.probesMin.value=Ke.min,Pn.probesMax.value=Ke.max,Pn.probesResolution.value=Ke.resolution,Pn.probesIntensity.value=Ke.intensity}Lo.upload(G,Jd(Vt),Pn,ie)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Lo.upload(G,Jd(Vt),Pn,ie),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Re.setValue(G,"center",j.center),Re.setValue(G,"modelViewMatrix",j.modelViewMatrix),Re.setValue(G,"normalMatrix",j.normalMatrix),Re.setValue(G,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Ke=J.uniformsGroups;for(let Sn=0,ji=Ke.length;Sn<ji;Sn++){let Qd=Ke[Sn];Lt.update(Qd,Bn),Lt.bind(Qd,Bn)}}return Bn}function Yg(C,q){C.ambientLightColor.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Zg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,q,et){let J=Ht.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ht.get(C.texture).__webglTexture=q,Ht.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let et=Ht.get(C);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,et=0){F=C,X=q,H=et;let J=null,j=!1,At=!1;if(C){let Rt=Ht.get(C);if(Rt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(G.FRAMEBUFFER,Rt.__webglFramebuffer),tt.copy(C.viewport),nt.copy(C.scissor),ht=C.scissorTest,yt.viewport(tt),yt.scissor(nt),yt.setScissorTest(ht),O=-1;return}else if(Rt.__webglFramebuffer===void 0)ie.setupRenderTarget(C);else if(Rt.__hasExternalTextures)ie.rebindTextures(C,Ht.get(C.texture).__webglTexture,Ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let le=C.depthTexture;if(Rt.__boundDepthTexture!==le){if(le!==null&&Ht.has(le)&&(C.width!==le.image.width||C.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(C)}}let Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(At=!0);let Kt=Ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[q])?J=Kt[q][et]:J=Kt[q],j=!0):C.samples>0&&ie.useMultisampledRTT(C)===!1?J=Ht.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?J=Kt[et]:J=Kt,tt.copy(C.viewport),nt.copy(C.scissor),ht=C.scissorTest}else tt.copy(xt).multiplyScalar(K).round(),nt.copy(Bt).multiplyScalar(K).round(),ht=zt;if(et!==0&&(J=D),yt.bindFramebuffer(G.FRAMEBUFFER,J)&&yt.drawBuffers(C,J),yt.viewport(tt),yt.scissor(nt),yt.setScissorTest(ht),j){let Rt=Ht.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,Rt.__webglTexture,et)}else if(At){let Rt=q;for(let Ut=0;Ut<C.textures.length;Ut++){let Kt=Ht.get(C.textures[Ut]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,et,Rt)}}else if(C!==null&&et!==0){let Rt=Ht.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rt.__webglTexture,et)}O=-1};function jd(C){let q=Ht.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=Ee.textureFormatReadable(C.format),q.__typeReadable=Ee.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,et,J,j,At,Gt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=yt.getBoundFramebuffer(G.READ_FRAMEBUFFER);yt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);try{let le=C.textures[Rt],Se=le.format,Xt=le.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let ye=jd(le);if(ye.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-J&&et>=0&&et<=C.height-j&&G.readPixels(q,et,J,j,bt.convert(Se),bt.convert(Xt),At)}finally{yt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(C,q,et,J,j,At,Gt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(q>=0&&q<=C.width-J&&et>=0&&et<=C.height-j){let Kt=yt.getBoundFramebuffer(G.READ_FRAMEBUFFER);yt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let le=C.textures[Rt],Se=le.format,Xt=le.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let ye=jd(le);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,hn),G.bufferData(G.PIXEL_PACK_BUFFER,At.byteLength,G.STREAM_READ),G.readPixels(q,et,J,j,bt.convert(Se),bt.convert(Xt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt);let $e=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await M0(G,$e,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,hn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,At),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(hn),G.deleteSync($e),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,et=0){let J=Math.pow(2,-et),j=Math.floor(C.image.width*J),At=Math.floor(C.image.height*J),Gt=q!==null?q.x:0,Rt=q!==null?q.y:0;ie.setTexture2D(C,0),yt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Gt,Rt,j,At),yt.unbindTexture()},this.copyTextureToTexture=function(C,q,et=null,J=null,j=0,At=0){let Gt,Rt,Ut,Kt,le,Se,Xt,ye,hn,$e=C.isCompressedTexture?C.mipmaps[At]:C.image;if(et!==null)Gt=et.max.x-et.min.x,Rt=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Kt=et.min.x,le=et.min.y,Se=et.isBox3?et.min.z:0;else{let Re=Math.pow(2,-j);Gt=Math.floor(C.width*Re),Rt=Math.floor(C.height*Re),C.isDataArrayTexture?Ut=$e.depth:C.isData3DTexture?Ut=Math.floor($e.depth*Re):Ut=1,Kt=0,le=0,Se=0}J!==null?(Xt=J.x,ye=J.y,hn=J.z):(Xt=0,ye=0,hn=0);let We=bt.convert(q.format),On=bt.convert(q.type),Vt;q.isData3DTexture?(ie.setTexture3D(q,0),Vt=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ie.setTexture2DArray(q,0),Vt=G.TEXTURE_2D_ARRAY):(ie.setTexture2D(q,0),Vt=G.TEXTURE_2D),yt.activeTexture(G.TEXTURE0),yt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),yt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),yt.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let jn=yt.getParameter(G.UNPACK_ROW_LENGTH),Pe=yt.getParameter(G.UNPACK_IMAGE_HEIGHT),Mr=yt.getParameter(G.UNPACK_SKIP_PIXELS),Bn=yt.getParameter(G.UNPACK_SKIP_ROWS),pl=yt.getParameter(G.UNPACK_SKIP_IMAGES);yt.pixelStorei(G.UNPACK_ROW_LENGTH,$e.width),yt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$e.height),yt.pixelStorei(G.UNPACK_SKIP_PIXELS,Kt),yt.pixelStorei(G.UNPACK_SKIP_ROWS,le),yt.pixelStorei(G.UNPACK_SKIP_IMAGES,Se);let Ws=C.isDataArrayTexture||C.isData3DTexture,br=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let Re=Ht.get(C),Pn=Ht.get(q),Ni=Ht.get(Re.__renderTarget),Ke=Ht.get(Pn.__renderTarget);yt.bindFramebuffer(G.READ_FRAMEBUFFER,Ni.__webglFramebuffer),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Sn=0;Sn<Ut;Sn++)Ws&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(C).__webglTexture,j,Se+Sn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(q).__webglTexture,At,hn+Sn)),G.blitFramebuffer(Kt,le,Kt+Gt,le+Rt,Xt,ye,Xt+Gt,ye+Rt,G.DEPTH_BUFFER_BIT,G.NEAREST);yt.bindFramebuffer(G.READ_FRAMEBUFFER,null),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Ht.has(C)){let Re=Ht.get(C),Pn=Ht.get(q);yt.bindFramebuffer(G.READ_FRAMEBUFFER,U),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,$);for(let Ni=0;Ni<Ut;Ni++)Ws?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Re.__webglTexture,j,Se+Ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,j),br?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pn.__webglTexture,At,hn+Ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pn.__webglTexture,At),j!==0?G.blitFramebuffer(Kt,le,Kt+Gt,le+Rt,Xt,ye,Xt+Gt,ye+Rt,G.COLOR_BUFFER_BIT,G.NEAREST):br?G.copyTexSubImage3D(Vt,At,Xt,ye,hn+Ni,Kt,le,Gt,Rt):G.copyTexSubImage2D(Vt,At,Xt,ye,Kt,le,Gt,Rt);yt.bindFramebuffer(G.READ_FRAMEBUFFER,null),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else br?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Vt,At,Xt,ye,hn,Gt,Rt,Ut,We,On,$e.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(Vt,At,Xt,ye,hn,$e.width,$e.height,Ut,We,$e.data):G.texSubImage3D(Vt,At,Xt,ye,hn,Gt,Rt,Ut,We,On,$e):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,At,Xt,ye,Gt,Rt,We,On,$e.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,At,Xt,ye,$e.width,$e.height,We,$e.data):G.texSubImage2D(G.TEXTURE_2D,At,Xt,ye,Gt,Rt,We,On,$e);yt.pixelStorei(G.UNPACK_ROW_LENGTH,jn),yt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pe),yt.pixelStorei(G.UNPACK_SKIP_PIXELS,Mr),yt.pixelStorei(G.UNPACK_SKIP_ROWS,Bn),yt.pixelStorei(G.UNPACK_SKIP_IMAGES,pl),At===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&G.generateMipmap(Vt),yt.unbindTexture()},this.initRenderTarget=function(C){Ht.get(C).__webglFramebuffer===void 0&&ie.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ie.setTextureCube(C,0):C.isData3DTexture?ie.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ie.setTexture2DArray(C,0):ie.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){X=0,H=0,F=null,yt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Jt={time:{value:0},night:{value:0},wet:{value:0},hor:{value:new Ft},top:{value:new Ft},sun:{value:new V(0,1,0)},sunc:{value:new Ft}},wh=new Ft,Ue={v:0},lm={},P=i=>lm[i]||(wh.set(i),lm[i]=[wh.r,wh.g,wh.b]);function In(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var te=class{constructor(t=!1,e=!1){this.p=[],this.n=[],this.c=[],this.f=t?[]:null,this.l=e?[]:null,this.i=[],this.lw=[0,0]}v(t,e,n,s,r,o,a,l=0,c=0,f=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.f&&this.f.push(l,c,f),this.l&&this.l.push(this.lw[0],this.lw[1]),this.p.length/3-1}quad(t,e,n,s,r,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],f=e[2]-t[2],h=s[0]-t[0],d=s[1]-t[1],u=s[2]-t[2];o=[c*u-f*d,f*h-l*u,l*d-c*h];let p=Math.hypot(...o)||1;o=o.map(m=>m/p)}let a=[t,e,n,s].map(l=>this.v(l[0],l[1],l[2],o[0],o[1],o[2],r));this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}box(t,e,n,s,r,o,a,l=0,c=1,f=1,h=!1){let d=Math.cos(l),u=Math.sin(l),p=s/2,m=o/2,g=(S,M,w)=>[t+S*d+w*u,M,n-S*u+w*d],x=[g(-p,e,-m),g(p,e,-m),g(p,e,m),g(-p,e,m)],_=[g(-p*c,e+r,-m*f),g(p*c,e+r,-m*f),g(p*c,e+r,m*f),g(-p*c,e+r,m*f)];for(let S=0;S<4;S++){let M=(S+1)%4;this.quad(x[M],x[S],_[S],_[M],a)}this.quad(_[3],_[2],_[1],_[0],a),h&&this.quad(x[0],x[1],x[2],x[3],a)}cyl(t,e,n,s,r,o,a=8,l="y",c=s,f=o){let h=[],d=l==="x";for(let u=0;u<=a;u++){let p=u/a*Math.PI*2,m=Math.cos(p),g=Math.sin(p);d?h.push(this.v(t,e+m*s,n+g*s,0,m,g,o),this.v(t+r,e+m*c,n+g*c,0,m,g,o)):h.push(this.v(t+g*s,e,n+m*s,g,0,m,o),this.v(t+g*c,e+r,n+m*c,g,0,m,o))}for(let u=0;u<a;u++){let p=u*2;this.i.push(h[p],h[p+2],h[p+1],h[p+1],h[p+2],h[p+3])}for(let u of d?[0,1]:[1]){let p=u?c:s;if(p<.01)continue;let m=d?[u?1:-1,0,0]:[0,1,0],g=d?this.v(t+u*r,e,n,...m,f):this.v(t,e+r,n,...m,f),x=[];for(let _=0;_<=a;_++){let S=_/a*Math.PI*2,M=Math.cos(S)*p,w=Math.sin(S)*p;x.push(d?this.v(t+u*r,e+M,n+w,...m,f):this.v(t+w,e+r,n+M,...m,f))}for(let _=0;_<a;_++)u?this.i.push(g,x[_],x[_+1]):this.i.push(g,x[_+1],x[_])}}tube(t,e=12,n=null){let s=e+1,r=t.map(([a,l,c,f=0,h=0],d)=>Array.from({length:s},(u,p)=>{let m=p%e/e*6.28319,g=n?n(m,d):1;return[f+Math.sin(m)*l*g,a,h+Math.cos(m)*c*g]})),o=[];for(let a=0;a<t.length;a++)for(let l=0;l<s;l++){let c=r[Math.max(0,a-1)][l],f=r[Math.min(t.length-1,a+1)][l],h=r[a][(l+e-1)%e],d=r[a][(l+1)%e],u=[f[0]-c[0],f[1]-c[1],f[2]-c[2]],p=[d[0]-h[0],d[1]-h[1],d[2]-h[2]],m=[p[1]*u[2]-p[2]*u[1],p[2]*u[0]-p[0]*u[2],p[0]*u[1]-p[1]*u[0]],g=Math.hypot(...m);m=g>1e-7?m.map(x=>x/g):[0,a?1:-1,0],o.push(this.v(...r[a][l],...m,t[a][5]||t[0][5]))}for(let a=0;a<t.length-1;a++)for(let l=0;l<e;l++){let c=o[a*s+l],f=o[a*s+l+1],h=o[a*s+s+l],d=o[a*s+s+l+1];this.i.push(c,f,h,f,d,h)}}rod(t,e,n,s,r=n,o=6){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=Math.hypot(...a),c=a.map(g=>g/l),f=Math.abs(c[1])>.9?[1,0,0]:[0,1,0],h=(g,x)=>[g[1]*x[2]-g[2]*x[1],g[2]*x[0]-g[0]*x[2],g[0]*x[1]-g[1]*x[0]],d=h(f,c),u=Math.hypot(...d);d=d.map(g=>g/u);let p=h(c,d),m=[];for(let g=0;g<=o;g++){let x=g/o*6.28319,_=Math.cos(x),S=Math.sin(x),M=[0,1,2].map(w=>d[w]*_+p[w]*S);m.push(this.v(t[0]+M[0]*n,t[1]+M[1]*n,t[2]+M[2]*n,...M,s),this.v(e[0]+M[0]*r,e[1]+M[1]*r,e[2]+M[2]*r,...M,s))}for(let g=0;g<o;g++){let x=g*2;this.i.push(m[x],m[x+2],m[x+1],m[x+1],m[x+2],m[x+3])}}ball(t,e,n,s,r,o,a,l=a,c=7,f=5,h=0,d=Math.random){let u=[],p=[];for(let m=0;m<=f;m++)for(let g=0;g<=c;g++)p.push(g===c?p[p.length-c]:1+(d()-.5)*h);for(let m=0;m<=f;m++){let g=m/f*Math.PI,x=Math.cos(g),_=Math.sin(g);for(let S=0;S<=c;S++){let M=S/c*Math.PI*2,w=p[m*(c+1)+S],b=(x+1)/2,v=[0,1,2].map(y=>l[y]+(a[y]-l[y])*b);u.push(this.v(t+Math.sin(M)*_*s*w,e+x*r*w,n+Math.cos(M)*_*o*w,Math.sin(M)*_,x,Math.cos(M)*_,v))}}for(let m=0;m<f;m++)for(let g=0;g<c;g++){let x=m*(c+1)+g,_=x+c+1;this.i.push(u[x],u[_],u[x+1],u[x+1],u[_],u[_+1])}}loft(t,e,n=!0){let s=t.map(([f,h])=>[...h.map(([d,u])=>[d,u,f]),...h.slice().reverse().map(([d,u])=>[-d,u,f])]),r=s[0].length,o=s.map(f=>f.map(()=>[0,0,0])),a=[];for(let f=0;f<s.length-1;f++)for(let h=0;h<r;h++){let d=(h+1)%r;a.push([[f,h],[f,d],[f+1,h]],[[f+1,h],[f,d],[f+1,d]])}let l=f=>s[f].reduce((h,d)=>h+d[1],0)/r;for(let f of a){let[h,d,u]=f.map(([S,M])=>s[S][M]),p=[0,1,2].map(S=>d[S]-h[S]),m=[0,1,2].map(S=>u[S]-h[S]),g=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]],x=l(f[0][0]);g[0]*(h[0]+d[0]+u[0])+g[1]*(h[1]+d[1]+u[1]-3*x)<0&&(g=g.map(S=>-S),f.reverse());for(let[S,M]of f)for(let w=0;w<3;w++)o[S][M][w]+=g[w]}let c=s.map((f,h)=>f.map((d,u)=>{let p=o[h][u],m=Math.hypot(...p)||1;return this.v(d[0],d[1],d[2],p[0]/m,p[1]/m,p[2]/m,e)}));for(let f of a)this.i.push(...f.map(([h,d])=>c[h][d]));if(n)for(let f of[0,s.length-1]){let h=[0,0,s[f][0][2]>s[s.length-1-f][0][2]?1:-1],d=s[f].map(u=>this.v(u[0],u[1],u[2],...h,e));for(let u=1;u<r-1;u++)h[2]>0?this.i.push(d[0],d[u],d[u+1]):this.i.push(d[0],d[u+1],d[u])}}geo(){let t=new Ce,e=(n,s,r)=>t.setAttribute(n,new Xe(new Float32Array(s),r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.f&&e("fuv",this.f,3),this.l&&e("limb",this.l,2),t.setIndex(this.p.length/3>65535?new Xe(new Uint32Array(this.i),1):new Xe(new Uint16Array(this.i),1)),t}},Ln={all:null,leaf:null,sky:null},K2={road:0,plaster:1,brick:2,shutter:3,ground:4,grass:5,stones:6,concrete:7};function Ds(i,t,e=256,n=0,s=0,r=256,o=256){if(!Ln.all)return!1;let a=Ln.all.height/2,l=K2[t];i.save(),i.beginPath(),i.rect(n,s,r,o),i.clip();for(let c=s;c<s+o;c+=e)for(let f=n;f<n+r;f+=e)i.drawImage(Ln.all,l%4*a,(l>>2)*a,a,a,f,c,e,e);return i.restore(),!0}var en='"Baloo 2","Noto Sans Devanagari",sans-serif';function Dn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n}function oi(i,t){let e=new si(i);return e.colorSpace=pn,e.anisotropy=4,t&&(e.wrapS=e.wrapT=As),e}function dm(i,t){let e=new Uint8Array(i*i*4*t.length);t.forEach((s,r)=>{let o=Dn(i,i,f=>{f.fillStyle="#000",f.fillRect(0,0,i,i),f.scale(i/256,i/256)}),l=Dn(i,i,f=>{f.scale(i/256,i/256),s(f,o.getContext("2d"),In(r*77+5))}).getContext("2d").getImageData(0,0,i,i).data,c=o.getContext("2d").getImageData(0,0,i,i).data;for(let f=0;f<i;f++)for(let h=0;h<i;h++){let d=(f*i+h)*4,u=(r*i*i+(i-1-f)*i+h)*4;e[u]=l[d],e[u+1]=l[d+1],e[u+2]=l[d+2],e[u+3]=c[d]}});let n=new Rr(e,i,i,t.length);return n.colorSpace=pn,n.wrapS=n.wrapT=As,n.minFilter=Is,n.magFilter=En,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var j2=`varying vec3 vW, vNw; uniform vec3 hor, top, sunD, sunc; uniform float night, wet;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec3 skyAt(vec3 r){ vec3 c = mix(hor, top, pow(clamp(r.y * 1.5, 0., 1.), .6)); float s = max(dot(r, sunD), 0.); return c + sunc * (pow(s, 40.) * .35 + pow(s, 500.) * 4.) * (1. - night) * step(0., sunD.y); }
`,pm=i=>{Object.assign(i.uniforms,{hor:Jt.hor,top:Jt.top,sunD:Jt.sun,sunc:Jt.sunc,night:Jt.night,wet:Jt.wet}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+j2)},mm="if (wet > .01) { vec3 V = normalize(cameraPosition - vW); float pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float t = time * 1.4; vec2 q = fract(vW.xz * .9) - .5; float id = h2(floor(vW.xz * .9)), rg = fract(t + id); float rr = sin((length(q) - rg * .5) * 40.) * exp(-14. * abs(length(q) - rg * .5)) * (1. - rg); vec3 N = normalize(vec3(rr * q.x * 1.2, 1., rr * q.y * 1.2)); float f = pow(1. - max(dot(N, V), 0.), 4.); totalEmissiveRadiance += skyAt(reflect(-V, N)) * (.03 + .8 * f) * mix(.28, 1., pd) * wet * (1. - night * .3); }";function od(i){return Ue.v||(i.onBeforeCompile=t=>{pm(t),t.uniforms.time=Jt.time,t.fragmentShader=t.fragmentShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= (.8 + .4 * n2(vW.xz * .045)) * (.9 + .2 * n2(vW.xz * .31)) * mix(1., .62, wet);`).replace("#include <emissivemap_fragment>",mm)}),i}function ad(i,t=!1,e=!1){let n=new Ae({vertexColors:!0});return n.customProgramCacheKey=()=>`city${Ue.v}${t?"w":"r"}${e?1:0}`,Ue.v?(n.onBeforeCompile=s=>{s.uniforms.night=Jt.night,s.uniforms.wet=Jt.wet,i&&(s.uniforms.tA={value:i}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`);let r=i?"tx = texture(tA, vec3(vF.xy, floor(vF.z + .5)));":t?"vec2 c = fract(vF.xy * 2.); float shop = step(9.5, vF.z), w = shop > .5 ? step(.08, c.x) * step(c.x, .92) * step(.05, vF.y) * step(vF.y, .68) : step(.25, c.x) * step(c.x, .72) * step(.32, c.y) * step(c.y, .74); tx = vec4(mix(vec3(.9), shop > .5 ? vec3(.14, .09, .06) : vec3(.1, .15, .19), w), w);":"float l = floor(vF.z + .5); tx = vec4(l < 3.5 ? vec3(.14) : l < 4.5 ? vec3(.42, .26, .19) : l < 5.5 ? vec3(.2, .17, .14) : l < 6.5 ? vec3(.32, .26, .08) : l < 7.5 ? vec3(.46, .44, .39) : vec3(.5), 0.);";s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${i?"uniform highp sampler2DArray tA; ":""}uniform float night, wet; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>",`{ ${r} } diffuseColor.rgb *= tx.rgb * mix(1., ${t?".85":".7"}, wet);`),t&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>","if (night > .01) { vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; totalEmissiveRadiance += mix(vec3(1., .8, .5) * .5, tx.rgb, .5) * tx.a * night * (.2 + 1.2 * step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5))); }"))},n):(n.onBeforeCompile=s=>{pm(s),s.uniforms.tA={value:i},s.uniforms.time=Jt.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray tA; uniform float time; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>","tx = texture(tA, vec3(vF.xy, floor(vF.z + .5))); diffuseColor.rgb *= tx.rgb; "+(t?"{ float g = n2(vec2(vW.x + vW.z, vW.y) * vec2(.55, .16)), g2 = n2(vec2(vW.x - vW.z, vW.y * .5) * 1.7); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .75, .67), smoothstep(.5, .95, g) * .55) * (.92 + .16 * g2) * mix(1., .8, wet); }":"diffuseColor.rgb *= (.84 + .32 * n2(vW.xz * .07)) * (.93 + .14 * n2(vW.xz * .8)) * mix(1., .5, wet);")).replace("#include <normal_fragment_maps>",t&&e?"{ vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition); float l = dot(tx.rgb, vec3(.33)); vec2 dl = vec2(dFdx(l), dFdy(l)) * .1 * (1. - smoothstep(25., 60., length(vViewPosition))); vec3 r1 = cross(dp2, normal), r2 = cross(normal, dp1); float dt = dot(dp1, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dl.x * r1 + dl.y * r2)); }":"").replace("#include <emissivemap_fragment>",t?`vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; float on = step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5));
        totalEmissiveRadiance += tx.rgb * tx.a * night * (.25 + 1.9 * on);
        if (vF.z < 7.5) { float gl = smoothstep(.8, .95, tx.a); if (gl > 0.) { vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(vNw)); R = normalize(R + (vec3(h2(cell), h2(cell + 3.), h2(cell + 5.)) - .5) * .07); vec3 c = R.y > 0. ? skyAt(R) : hor * vec3(.42, .36, .28); float f = .1 + .75 * pow(1. - max(dot(vNw, V), 0.), 3.); totalEmissiveRadiance += c * f * gl * (1. - night * .75); diffuseColor.rgb *= 1. - gl * f * .6; } }`:mm)},n)}var Gr=(i,t,e,n,s=.12,r=3)=>{i.globalAlpha=s;for(let o=0;o<e;o++)i.fillStyle=n[o%n.length],i.fillRect(t()*256,t()*256,1+t()*r,1+t()*r);i.globalAlpha=1};function Ls(i,t,e="#f2ede2"){i.fillStyle=e,i.fillRect(0,0,256,256),Ln.all?(i.globalCompositeOperation="multiply",Ds(i,"plaster"),i.globalCompositeOperation="source-over"):Gr(i,t,500,["#fff","#b5a88f","#8d8371"],.1,5);for(let n=0;n<7;n++){let s=t()*256,r=i.createLinearGradient(0,0,0,200);r.addColorStop(0,"rgba(70,58,42,.13)"),r.addColorStop(1,"rgba(70,58,42,0)"),i.fillStyle=r,i.fillRect(s,0,4+t()*12,90+t()*110)}}function yi(i,t,e,n,s,r,o={}){i.fillStyle="rgba(40,30,20,.35)",i.fillRect(e-3,n+r,s+10,7),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e-4,n-4,s+8,r+8);let a=i.createLinearGradient(e,n,e+s,n+r);if(a.addColorStop(0,"#2c3a44"),a.addColorStop(.5,"#5c7482"),a.addColorStop(1,"#22303a"),i.fillStyle=a,i.fillRect(e,n,s,r),o.curtain&&(i.fillStyle=o.curtain,i.globalAlpha=.65,i.fillRect(e,n,s*.33,r),i.globalAlpha=1),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e+s/2-1.5,n,3,r),o.grill!==!1){i.strokeStyle="#d9d3c6",i.lineWidth=1.2,i.beginPath();for(let l=1;l<6;l++)i.moveTo(e,n+r*l/6),i.lineTo(e+s,n+r*l/6);i.stroke()}o.chajja!==!1&&(i.fillStyle="#cfc6b4",i.fillRect(e-12,n-16,s+24,8),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(e-12,n-8,s+24,7)),t.fillStyle="#fff",t.fillRect(e,n,s,r)}function sd(i){i.fillStyle="#d6cdbb",i.fillRect(0,0,256,6),i.fillRect(0,128,256,6),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,6,256,4),i.fillRect(0,134,256,4)}function cm(i,t,e){i.fillStyle="#e8e8e4",i.fillRect(t,e,26,17),i.fillStyle="#7d8080",i.beginPath(),i.arc(t+10,e+8.5,6.5,0,7),i.fill(),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(t,e+17,26,4)}var Q2=[(i,t,e)=>{Ls(i,e),sd(i);for(let n of[40,168])yi(i,t,32,n,56,56,{curtain:"#c9784a"}),yi(i,t,164,n,56,56,{curtain:"#7a9a6a"})},(i,t,e)=>{Ls(i,e);for(let n of[0,128]){i.fillStyle="rgba(30,24,18,.35)",i.fillRect(8,n+14,240,78),i.fillStyle="#5a3c26",i.fillRect(38,n+26,40,68),yi(i,t,120,n+30,90,44,{chajja:!1,grill:!1}),i.fillStyle="#e6dfd0",i.fillRect(0,n+92,256,10),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(0,n+102,256,6),i.strokeStyle="#4a4e52",i.lineWidth=2,i.beginPath();for(let s=4;s<256;s+=9)i.moveTo(s,n+62),i.lineTo(s,n+92);i.moveTo(0,n+62),i.lineTo(256,n+62),i.stroke()}i.fillStyle="#c4524a",i.fillRect(150,66,16,24),i.fillStyle="#3f7fae",i.fillRect(172,66,20,18),i.fillStyle="#e8b93c",i.fillRect(60,194,18,22)},(i,t,e)=>{Ls(i,e),i.fillStyle="rgba(150,72,40,.55)",i.fillRect(0,0,36,256),i.fillRect(120,0,16,256),sd(i);for(let n of[40,168])yi(i,t,48,n,60,50,{frame:"#f4f4f0"}),yi(i,t,156,n,60,50,{frame:"#f4f4f0"});cm(i,60,104),cm(i,178,232)},(i,t,e)=>{Ls(i,e),sd(i);for(let n of[36,164])for(let s of[18,104,190])yi(i,t,s,n,44,62,{frame:"#3d5c78",chajja:!1})},(i,t,e)=>{i.fillStyle="#b9c2c6",i.fillRect(0,0,256,256);for(let n of[16,144]){for(let s=0;s<256;s+=32){let r=i.createLinearGradient(s,n,s+32,n+86);r.addColorStop(0,"#6f97ab"),r.addColorStop(.5,"#36566a"),r.addColorStop(1,"#4d7487"),i.fillStyle=r,i.fillRect(s+1,n,30,86),t.fillStyle="#ddd",t.fillRect(s+1,n,30,86)}i.fillStyle="#dfe3e4",i.fillRect(0,n+90,256,12)}},(i,t,e)=>{Ls(i,e,"#efe3cc"),i.fillStyle="#a4502f",i.fillRect(0,0,256,18),i.fillRect(0,128,256,18),i.fillRect(120,0,14,256);for(let n of[40,168])yi(i,t,16,n,88,58,{frame:"#f4f4f0",grill:!1}),yi(i,t,150,n,88,58,{frame:"#f4f4f0",grill:!1})},(i,t,e)=>{Ls(i,e,"#e6dfd0"),Gr(i,e,60,["#8b8171","#6f685a"],.05,40),i.fillStyle="#8b8f8e",i.fillRect(200,0,5,256),i.fillRect(196,80,13,4),i.fillRect(196,210,13,4),yi(i,t,70,44,34,34,{chajja:!1})},(i,t,e)=>{Ds(i,"brick",128)||(i.fillStyle="#a65a3a",i.fillRect(0,0,256,256));for(let n=0;n<32&&!Ln.all;n++)for(let s=-1;s<16;s++)i.fillStyle=["#b4653f","#9c4f31","#a85c3b","#bb7048"][e()*4|0],i.fillRect(s*17+n%2*8,n*8,15.5,6.6);i.fillStyle="#a59c8d",i.fillRect(0,0,256,9),i.fillRect(0,128,256,9),i.fillRect(0,0,10,256),yi(i,t,90,44,60,52,{chajja:!1}),yi(i,t,90,172,60,52,{chajja:!1})}];function hm(i,t,e,n,s,r,o,a){i.fillStyle="#cfc7b6",i.fillRect(e,0,128,256),i.fillStyle=s,i.fillRect(e+3,14,122,58),i.strokeStyle=r,i.lineWidth=2.5,i.strokeRect(e+7,18,114,50),t.fillStyle="#999",t.fillRect(e+3,14,122,58),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle";let l=34;do i.font=`700 ${l}px ${en}`,l-=2;while(i.measureText(n).width>104&&l>10);if(i.fillText(n,e+64,46),a){Ds(i,"shutter",112,e+8,80,112,164)||(i.fillStyle="#8f9aa0",i.fillRect(e+8,80,112,164)),i.fillStyle="rgba(30,40,46,.4)";for(let c=80;c<244&&!Ln.all;c+=8)i.fillRect(e+8,c,112,3)}else{let c=i.createLinearGradient(0,80,0,244);c.addColorStop(0,"#5b4630"),c.addColorStop(1,"#2a2019"),i.fillStyle=c,i.fillRect(e+8,80,112,164),t.fillStyle="#e8e8e8",t.fillRect(e+8,80,112,130);let f=["#d6453d","#f0b429","#3f8f5f","#3b78b5","#eee","#c96fa0","#e67e35"],h=o()*3|0,d=e+8;if(h===0)for(let u=0;u<4;u++){let p=112+u*26;i.fillStyle="#7a5a3a",i.fillRect(d,p,112,3);for(let m=0;m<9;m++){let g=11+o()*9,x=f[o()*7|0],_=7+o()*4;o()<.12||(i.fillStyle=x,i.globalAlpha=.8,i.fillRect(d+3+m*12.2,p-g,_,g),i.fillStyle="#fff",i.globalAlpha=.35,i.fillRect(d+4+m*12.2,p-g*.7,_-2,g*.3),i.globalAlpha=1)}}else if(h===1){for(let u=0;u<8;u++){let p=f[o()*7|0],m=48+o()*48;i.fillStyle=p,i.globalAlpha=.82,i.fillRect(d+3+u*13.6,86,11.5,m),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(d+10+u*13.6,86,4,m),i.fillStyle="#ffe9a8",i.fillRect(d+3+u*13.6,82+m,11.5,3),i.globalAlpha=1}i.fillStyle="rgba(20,14,10,.45)",i.fillRect(d,182,112,22)}else{for(let u=0;u<14;u++){i.fillStyle=f[u*3%7];for(let p=0;p<5;p++)i.fillRect(d+2+u*8,84+p*7,6,5.5)}i.fillStyle="#e8d9b8",i.beginPath(),i.arc(d+78,148,8,0,7),i.fill(),i.fillStyle="#8a5a3c",i.beginPath(),i.arc(d+78,147,7,0,7),i.fill(),i.fillStyle=f[o()*4|0],i.fillRect(d+64,156,28,48);for(let u=0;u<4;u++)i.fillStyle=["#d9b36a","#c98a4a","#e9dcc0","#b9803f"][u],i.beginPath(),i.ellipse(d+10+u*13,194,7,10,0,0,7),i.fill()}i.fillStyle="#8a6a48",i.fillRect(e+8,204,112,40),i.fillStyle="#b08a5e",i.fillRect(e+8,200,112,7)}i.fillStyle="#9a9284",i.fillRect(e,244,128,12)}var fm=[["\u0938\u0902\u0917\u0935\u093E\u0930\u0940 \u0915\u093F\u0930\u093E\u0928\u093E","#c62f2b","#fff7dd"],["\u0926\u0935\u0908 \u0926\u0941\u0915\u093E\u0928","#fff","#138a4b"],["\u092C\u0941\u0927\u093E\u0930\u0942 \u091A\u093E\u0939\u093E","#f3b21b","#7c1f14"],["\u092E\u094B\u092C\u093E\u0907\u0932 \u0938\u0941\u0927\u093E\u0930","#1f3f8f","#ffe14d"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E","#e8621d","#fff6d8"],["\u092A\u093E\u0928 \u0920\u0947\u0932\u093E","#17603a","#ffe14d"],["\u0932\u0941\u0917\u0930\u093E \u0926\u0941\u0915\u093E\u0928","#a3195b","#fff"],["\u0920\u0947\u0920\u0930\u0940 \u0916\u0941\u0930\u092E\u0940","#ffd23d","#b3201c"],["\u092A\u0928\u0939\u0940 \u0926\u0941\u0915\u093E\u0928","#28577a","#fff"],["\u0917\u0941\u092A\u091A\u0941\u092A","#23232b","#7fe0ff"],["\u092E\u0939\u0924\u093E\u0930\u0940 \u092D\u094B\u091C\u0928\u093E\u0932\u092F","#f0f0ea","#c0261f"],["\u0938\u093E\u0917 \u092D\u093E\u091C\u0940","#e9f5ff","#1f7a3d"]],tM=[(i,t,e)=>{Ls(i,e),i.fillStyle="#b8a98d",i.fillRect(0,150,256,106),yi(i,t,26,70,62,74,{curtain:"#c9a24a"}),i.fillStyle="#5a3a22",i.fillRect(150,62,62,194),i.fillStyle="#7a5233",i.fillRect(156,70,23,180),i.fillRect(183,70,23,180),i.fillStyle="#cfc6b4",i.fillRect(136,44,90,9)},(i,t,e)=>{Ls(i,e,"#e9e0cf"),i.fillStyle="#2f4a62",i.fillRect(40,96,130,160),i.strokeStyle="#8fa9bd",i.lineWidth=3,i.beginPath();for(let n=48;n<170;n+=13)i.moveTo(n,100),i.lineTo(n,250);i.stroke(),i.fillStyle="#b05c3a",i.fillRect(24,76,16,180),i.fillRect(170,76,16,180),yi(i,t,200,96,40,60),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,0,256,20)},...[0,2,4,6,8,10].map(i=>(t,e,n)=>{hm(t,e,0,...fm[i],n),hm(t,e,128,...fm[i+1],n,i%4===2)}),(i,t,e)=>{Ls(i,e,"#efe3cc"),i.fillStyle="rgba(50,40,34,.8)";for(let n of[20,148])i.fillRect(n,90,88,166),i.beginPath(),i.arc(n+44,90,44,Math.PI,0),i.fill(),t.fillStyle="#888",t.fillRect(n,90,88,130);i.fillStyle="#a4502f",i.fillRect(0,0,256,22),i.fillRect(118,22,20,234)}],gm=i=>dm(i,[...Q2,...tM]),Ya=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,256,256),Ds(i,"road")||Gr(i,t,2600,["#2b2b2d","#8d8a84","#55534f","#a8a29a"],.16,2.4),i.strokeStyle="rgba(25,25,26,.28)",i.lineWidth=1.2;for(let n=0;n<4;n++){i.beginPath();let s=40+t()*176,r=t()*256;i.moveTo(s,r);for(let o=0;o<7;o++)i.lineTo(s+=(t()-.5)*34,r+=t()*22);i.stroke()}i.fillStyle="rgba(35,35,37,.22)";for(let n=0;n<3;n++)i.fillRect(30+t()*150,t()*200,26+t()*34,20+t()*34)},rd=(i,t,e=.9)=>{for(let n of[0,1]){let s=i.createLinearGradient(n?256:0,0,n?256-t:t,0);s.addColorStop(0,`rgba(186,160,120,${e})`),s.addColorStop(1,"rgba(186,160,120,0)"),i.fillStyle=s,i.fillRect(n?256-t:0,0,t,256)}},um=i=>{for(let t of[70,186]){let e=i.createLinearGradient(t-26,0,t+26,0);e.addColorStop(0,"rgba(30,30,32,0)"),e.addColorStop(.5,"rgba(30,30,32,.2)"),e.addColorStop(1,"rgba(30,30,32,0)"),i.fillStyle=e,i.fillRect(t-26,0,52,256)}},xm=i=>dm(i,[(t,e,n)=>{Ya(t,n,"#6a6967"),um(t),rd(t,16),t.fillStyle="#e9dfb8",t.globalAlpha=.85,t.fillRect(124,0,7,128),t.fillStyle="#efece2",t.fillRect(12,0,4,256),t.fillRect(240,0,4,256),t.globalAlpha=1},(t,e,n)=>{Ya(t,n,"#646362"),um(t),rd(t,12),t.fillStyle="#efece2",t.globalAlpha=.85,t.fillRect(125,0,6,100),t.fillRect(10,0,5,256),t.fillStyle="#e8c34a",t.fillRect(241,0,5,256),t.globalAlpha=1},(t,e,n)=>{Ya(t,n,"#6f6d69"),rd(t,26,.8)},(t,e,n)=>Ya(t,n,"#646362"),(t,e,n)=>{t.fillStyle="#b9a893",t.fillRect(0,0,256,256);for(let s=0;s<16;s++)for(let r=0;r<8;r++)t.fillStyle=(r+s)%2?["#b8674a","#ad5e43","#c07152"][n()*3|0]:["#c3b7a2","#b5a993"][n()*2|0],t.fillRect(r*32+1,s*16+1,30,14)},(t,e,n)=>{t.fillStyle="#8b8074",t.fillRect(0,0,256,256),Ds(t,"stones",128)||Gr(t,n,4200,["#5d554c","#b5aa9b","#75695c"],.5,5);for(let s=0;s<10;s++)t.fillStyle="#b3aea4",t.fillRect(48,s*25.6+6,160,9);for(let s of[76,172])t.fillStyle="#5b3a28",t.fillRect(s,0,8,256),t.fillStyle="#d5d2cc",t.fillRect(s+2,0,3.4,256)},t=>{for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8b81f":"#26262a",t.fillRect(0,e*64,256,64)},(t,e,n)=>{t.fillStyle="#b9b4a9",t.fillRect(0,0,256,256),Ds(t,"concrete")||Gr(t,n,900,["#8f8a80","#d8d4ca","#6d695f"],.16,7),t.fillStyle="rgba(60,56,50,.4)",t.fillRect(0,0,256,2)},(t,e,n)=>{Ya(t,n,"#646362"),t.fillStyle="#efece2",t.globalAlpha=.82;for(let s=0;s<8;s++)t.fillRect(s*32+6,0,18,256);t.globalAlpha=1}]),vm=()=>oi(Dn(512,512,i=>{if(i.scale(2,2),Ds(i,"ground"))return;let t=In(9);i.fillStyle="#b8a283",i.fillRect(0,0,256,256),Gr(i,t,5200,["#9b8566","#cdb999","#ab9474","#857457"],.2,1.8);for(let e=0;e<900;e++){i.fillStyle=["#8d9656","#7d8748","#a3a066"][t()*3|0],i.globalAlpha=.13;let n=t()*256,s=t()*256,r=1+t()*13;i.beginPath(),i.arc(n,s,r,0,7),i.fill()}i.globalAlpha=1}),!0),_m=()=>oi(Dn(Ln.all?512:256,Ln.all?512:256,(i,t)=>{if(i.scale(t/256,t/256),Ds(i,"grass"))return;let e=In(4);i.fillStyle="#728a43",i.fillRect(0,0,256,256),Gr(i,e,5e3,["#4f6b2c","#8fa556","#a3a864","#5f7a36"],.35,4)}),!0);function ym(i){if(!Ln.all)return i;let t=oi(Dn(256,256,n=>Ds(n,"plaster")),!0),e=i.onBeforeCompile;return i.customProgramCacheKey=()=>"grain",i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),n.uniforms.gT={value:t},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 gV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 a = abs(normal); gV = (a.y > .6 ? position.xz : a.x > a.z ? position.zy : position.xy) * .27; }`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D gT; varying vec2 gV;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 g = texture2D(gT, gV).rgb / vec3(.84, .8, .72); diffuseColor.rgb *= clamp(mix(g, g * g, .5), .6, 1.2); }`)},i}function eM(i){for(let t of["top","hor","sun","sunc"])i.uniforms["m"+t]=Jt[t];i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 mtop, mhor, msun, msunc;`).replace("#include <opaque_fragment>",`{
  vec3 V = normalize(vViewPosition), R = (vec4(reflect(-V, normal), 0.) * viewMatrix).xyz; float gl = step(vColor.r * 1.3, vColor.b) * step(vColor.b, .05), lum = max(vColor.r, max(vColor.g, vColor.b)), pt = max(gl, smoothstep(.03, .12, lum));
  float F = mix(.05, 1., pow(1. - clamp(dot(normal, V), 0., 1.), 4.)), a = atan(R.x, R.z) * 5., sky = .1 + .07 * sin(floor(a) * 12.9) + .05 * sin(floor(a * 2.3) * 7.1);
  vec3 up = mix(mhor, mtop, sqrt(clamp(R.y, 0., 1.))) * 1.1, low = mix(mhor * .3, mhor * .16, smoothstep(0., -.5, R.y)), e = mix(low, up, smoothstep(sky - .03, sky + .03, R.y));
  outgoingLight = mix(outgoingLight, e, pt * clamp(F * (.5 + gl * .3) + gl * .26 + .02, 0., .85)) + msunc * pow(max(dot(R, msun), 0.), 240.) * pt * 1.6; }
#include <opaque_fragment>`)}function ds(i,t={}){let e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),t.glow&&eM(n),n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.); vColor.rgb = color;
#ifdef USE_INSTANCING_COLOR
if (min(color.r, min(color.g, color.b)) > .98) vColor.rgb *= instanceColor.rgb;
${t.mix?`{ float h = fract(dot(instanceColor.rgb, vec3(37.1, 91.7, 53.3))); if (distance(color.rgb, vec3(${P("#8a5a3c").map(r=>r.toFixed(4))})) < .004) vColor.rgb *= mix(.62, 1.55, h); else if (distance(color.rgb, vec3(${P("#2b3345").map(r=>r.toFixed(4))})) < .004) vColor.rgb = h < .3 ? vec3(.012, .012, .014) : h < .55 ? vec3(.2, .15, .09) : h < .75 ? vec3(.03, .06, .13) : vec3(.07, .07, .075); }`:""}
#endif`),t.glow&&(n.uniforms.night=Jt.night,n.uniforms.brake=t.brake||{value:0},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float night, brake;`).replace("#include <emissivemap_fragment>","if (vColor.r > .97 && vColor.b > .6 && vColor.b < .75) totalEmissiveRadiance += vec3(1., .84, .5) * night * 5.; else if (vColor.r > .6 && vColor.r < .66 && vColor.g < .012 && vColor.b < .012) totalEmissiveRadiance += vec3(1., .03, .02) * (.1 + night * 1.6 + brake * 3.);"))},i}function nM(){if(Ln.leaf){let t=new Tn(Ln.leaf);return t.colorSpace=pn,t.anisotropy=4,t.needsUpdate=!0,t}let i=Dn(256,256,t=>{let e=In(21);for(let n=0;n<230;n++){let s=e()*6.283,r=Math.sqrt(e())*104,o=120+e()*135|0;t.save(),t.translate(128+Math.cos(s)*r,128+Math.sin(s)*r),t.rotate(e()*6.283),t.fillStyle=`rgb(${o},${o},${o})`,t.beginPath(),t.ellipse(0,0,15+e()*8,6+e()*3,0,0,7),t.fill(),t.strokeStyle="rgba(40,40,40,.35)",t.lineWidth=1,t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke(),t.restore()}t.fillStyle="#fff",t.fillRect(0,226,30,30)});return oi(Dn(512,256,t=>{t.drawImage(i,0,0),t.drawImage(i,256,0)}))}function Mm(){let i=new Ae({map:nM(),alphaTest:.38,vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Jt.time,t.uniforms.wet=Jt.wet,t.vertexShader=`uniform float time, wet;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; { float k = max(0., position.y - 1.6) * (.012 + wet * .02), p = time * 1.7 + instanceMatrix[3].x + position.y * .8; transformed.x += sin(p) * k; transformed.z += cos(p * .83) * k; }")},i}var nn=P("#17181b"),Vr=P("#ffffff"),cr=P("#8a5a3c"),Fo=P("#15100d"),ld=P("#b9bdc0");function Za(i,t,e=1,n={}){let s=n.seg||12,r=n.z||.012,o=n.x||0,a=[[0,.03,.034,.036],[.012,.046,.05,.03],[.04,.064,.074,.018],[.08,.076,.092,.006],[.12,.083,.1,0],[.17,.087,.104,-.004],[.215,.083,.099,-.008],[.25,.067,.08,-.012],[.275,.04,.048,-.014],[.285,.004,.004,-.014]].map(([h,d,u,p])=>[t+h,d,u,o,r+p]);i.tube(a.map(h=>[...h,cr]),s);let l=(h,d,u,p,m,g,x,_=1,S=1)=>i.box(o+h,t+d,r+u,p,m,g,x,0,_,S),c=P("#6d3528"),f=P("#e9e4dc");l(0,.082,.1,.03,.05,.034,cr,.45,.2),l(0,.05,.087,.042,.012,.014,c,.9,.8);for(let h of[-1,1])l(h*.034,.13,.089,.024,.011,.012,f),l(h*.034,.13,.0915,.011,.011,.012,nn),l(h*.035,.15,.09,.034,.007,.012,Fo),i.ball(o+h*.088,t+.115,r-.01,.012,.028,.018,cr,cr,6,4);n.mo&&l(0,.063,.09,.056,.011,.016,Fo,.8,.8),e&&i.tube(a.slice(e>1?3:4).map(h=>[h[0]+(h[0]>t+.2?.013:0),h[1]+.011,h[2]+.012,o,h[4],Fo]),s,(h,d)=>Math.cos(h)>(e>1?.1:.3)&&d<(e>1?3:2)?.84:1),e>1&&i.ball(o,t+.13,r-.125,.045,.045,.035,Fo,Fo,8,6)}function Ja(i,t,e,n={}){let s=n.she?.92:1,r=n.hem||.06,o=n.x||0,a=n.z||0,l=[[-r,.17+r*.15,.122+r*.1],[-r*.4,.162+r*.08,.116+r*.05],[.08,.146,.104],[.2,.156,.108],[.32,.178*s,.116],[.41,.192*s,.106],[.455,.176*s,.09],[.492,.11,.07],[.52,.058,.056]];i.tube(l.map(([c,f,h])=>[t+c,f,h,o,a,e]),n.seg||12,n.fold?(c,f)=>1+(f<2?.05*Math.cos(c*6):0):null),i.cyl(o,t+.48,a,.05,.09,cr,8)}var iM=i=>`attribute vec2 limb; uniform float time; ${i?"attribute vec3 act;":"uniform vec3 act;"}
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
}`,sM="attribute vec2 limb; attribute vec3 act; uniform float time; void walk(inout vec3 p, inout vec3 n, bool nrm) { if (limb.y > 0.) { float a = sin(act.x + (limb.x < 0. ? 3.1416 : 0.)) * .6 * min(act.y, 1.); float d = limb.y - p.y; p.z += d * sin(a); p.y = limb.y - d * cos(a); } else { float t = max(0., -p.z - .3); p.x += sin(time * 11.) * t * .5; p.y += abs(cos(act.x)) * .025 * min(act.y, 1.); if (p.z > .3) p.y += sin(time * 1.7 + act.x * .3) * .03; } }";function Rh(i,t){let e={act:{value:new V},time:Jt.time},n=t?sM:iM(i),s=(r,o)=>(r.onBeforeCompile=a=>{Object.assign(a.uniforms,e),a.vertexShader=n+`
`+a.vertexShader.replace("#include <beginnormal_vertex>",o?`#include <beginnormal_vertex>
{ vec3 q = position; walk(q, objectNormal, true); }`:"#include <beginnormal_vertex>").replace("#include <begin_vertex>","vec3 transformed = position; { vec3 q = vec3(0., 1., 0.); walk(transformed, q, false); }")},r.customProgramCacheKey=()=>`body${i?1:0}${t?1:0}${o?1:0}`,r);return{m:ds(s(new Ae({vertexColors:!0}),!0),{mix:i&&!t}),depth:s(new To({depthPacking:Uu}),!1),u:e}}function Sm(){let i=new Ae({vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Jt.time,t.vertexShader=`uniform float time;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; { float k = instanceMatrix[3].x * .7 + instanceMatrix[3].z, h = smoothstep(.62, 1.15, position.z), t = step(position.z, -.94) * step(position.x * position.x, .003);
    transformed.y += h * (sin(time * .7 + k) * .1 - .05 + sin(time * 5. + k) * .008); transformed.x += h * sin(time * .45 + k) * .12; transformed.x += t * sin(time * 2.6 + k) * .32 * max(0., 1.3 - position.y); }`)},ds(i)}function wm(){let i=new te(!1,!0),t=(e,n,s)=>[[e*.5,n],[e,n+(s-n)*.35],[e,n+(s-n)*.7],[e*.45,s]];i.loft([[.3,t(.09,.34,.6)],[.12,t(.115,.3,.6)],[-.2,t(.09,.36,.58)],[-.34,t(.06,.42,.56)]],Vr),i.loft([[.5,t(.075,.56,.76)],[.4,t(.085,.52,.78)],[.24,t(.07,.42,.64)]],Vr),i.box(0,.57,.55,.075,.08,.16,Vr),i.box(0,.62,.635,.04,.035,.03,nn);for(let e of[-1,1])i.box(e*.06,.74,.4,.045,.1,.03,Vr,0,.3,1),i.box(e*.045,.68,.497,.02,.02,.02,nn);i.quad([-.02,.54,-.32],[.02,.54,-.32],[.012,.78,-.52],[-.012,.78,-.52],Vr),i.quad([.02,.54,-.32],[-.02,.54,-.32],[-.012,.78,-.52],[.012,.78,-.52],Vr);for(let[e,n,s]of[[.07,.2,1],[-.07,.2,-1],[.06,-.25,-1],[-.06,-.25,1]])i.lw=[s,.4],i.cyl(e,0,n,.022,.42,Vr,5,"y",.042);return i.geo()}var bm=new V(0,1,0),Eh=new V,Wr=new V,ar=new V,zo=new V,lr=new V,Th=(i,t,e,n,s)=>{let r=new te;return r.tube([[0,t*.9,t*.9],[i*.3,t,t*1.04],[i*.7,(t+e)/2,(t+e)/2],[i,e,e]].map(o=>[...o,0,0,n]),9),r.ball(0,0,0,t,t,t,n,n,7,4),s&&s(r,i),r.geo()},rM=(i,t)=>i.ball(0,t+.02,0,.045,.055,.045,cr,cr,6,4),oM=(i,t)=>{i.ball(0,t+.01,.05,.05,.045,.13,nn,nn,8,6),i.ball(0,t-.02,-.02,.046,.05,.055,nn,nn,8,5)},cd={bike:{hip:[0,.9,-.3],lean:.3,bar:[0,1.04,.46],grip:[.31,0,-.06],peg:[.17,.36,-.12],ground:1,helmet:1},cycle:{hip:[0,.98,-.34],lean:.34,bar:[0,1.02,.42],grip:[.24,0,-.1],crank:[.12,.32,.02,.16],ground:1},auto:{hip:[0,.78,.14],lean:.12,bar:[0,1,.66],grip:[.26,0,-.06],peg:[.16,.4,.52]},jeep:{hip:[-.36,.72,-.22],lean:-.06,wheel:[-.36,1.06,.32,.17],peg:[.12,.42,.52]}},hd={m:"#d9482b",f:"#c21f7a"},Ah=class{constructor(t,e,n,s="m"){let r=this.s=cd[t];this.g=new wn,this.t=0,this.crank=0,this.stand=0,this.ax=0;let o=p=>{let m=new jt(p,e);return m.castShadow=n,m},a=s==="f",l=P(hd[s]),c=P(a?"#f2c14e":"#29405e");{let p=new te;if(Ja(p,0,l,{she:a,hem:a?.12:.06}),p.tube([[-.1,.13,.1,0,0,c],[.02,.145,.102,0,0,c]],12),a){p.cyl(0,.16,-.17,.02,.46,Fo,6,"y",.04),p.ball(0,.14,-.17,.032,.05,.032,c,c,6,4);for(let m of[-1,1])p.box(m*.1,.12,.115,.08,.38,.03,c,0,.8,.6)}this.torso=o(p.geo())}{let p=new te,m=P("#e8b53a");Za(p,0,r.helmet?0:a?2:1),r.helmet&&(p.tube([[.05,.118,.132],[.1,.128,.145],[.17,.134,.152],[.23,.122,.138],[.28,.085,.098],[.305,.04,.046],[.312,.004,.004]].map(([g,x,_])=>[g,x,_,0,-.008,m]),14,(g,x)=>x<2&&Math.cos(g)>.45?.7:1),p.tube([[.168,.137,.156],[.186,.137,.156]].map(([g,x,_])=>[g,x,_,0,-.008,nn]),14),p.box(0,.19,.14,.2,.014,.07,nn,0,.8,.8)),this.head=o(p.geo()),this.head.position.y=.57,this.torso.add(this.head)}this.torso.rotation.order=this.head.rotation.order="YXZ",this.g.add(this.torso);let f=Th(.29,.058,.046,l),h=Th(.27,.043,.034,cr,rM),d=Th(.42,.092,.068,c),u=Th(.42,.066,.05,c,oM);this.limbs=[1,-1].flatMap(p=>[{s:p,arm:1,a:o(f),b:o(h),l:.29,k:.29},{s:p,arm:0,a:o(d),b:o(u),l:.42,k:.42}]);for(let p of this.limbs)this.g.add(p.a,p.b);if(r.bar){let p=new te,m=r.grip[0];p.cyl(-m-.06,0,r.grip[2],.02,m*2+.12,nn,6,"x");for(let g of[-1,1])p.cyl(g*m-.06,0,r.grip[2],.03,.12,nn,6,"x");if(t!=="auto"){for(let g of[-.07,.07])p.rod([g,-.72,.24],[g,-.02,.06],.02,ld,.024),p.rod([g,-.72,.24],[g,-.45,.17],.03,nn);if(t==="bike"){p.ball(0,-.13,.22,.1,.1,.09,nn,nn,10,7),p.ball(0,-.13,.255,.088,.088,.07,P("#fff6d8"),P("#fff6d8"),10,7),p.box(0,-.03,.16,.2,.07,.06,nn,0,.7,.7);for(let g of[-1,1])p.cyl(g*.26,.02,-.02,.008,.16,nn,4),p.ball(g*.27,.2,-.02,.06,.04,.015,nn,nn,6,4)}}else p.box(0,-.4,0,.07,.42,.07,nn);this.bar=o(p.geo()),this.bar.position.set(...r.bar)}if(r.wheel){let p=new te,m=r.wheel[3];for(let g=0;g<14;g++){let x=g/14*6.283;p.ball(Math.sin(x)*m,Math.cos(x)*m,0,.038,.038,.02,nn,nn,5,3)}p.box(0,-.012,0,m*1.9,.03,.02,nn),p.box(0,-m,0,.03,m,.02,nn),this.bar=o(p.geo()),this.bar.position.set(...r.wheel.slice(0,3)),this.bar.rotation.order="ZYX"}if(this.g.add(this.bar),r.crank){let p=new te,m=r.crank[3];for(let g of[-1,1])p.box(g*.07,g>0?0:-m,0,.02,m,.025,ld),p.box(g*.12,g*m-.012,0,.1,.025,.07,nn);p.cyl(-.06,0,0,.09,.012,ld,12,"x"),this.pedal=o(p.geo()),this.pedal.position.set(0,r.crank[1],r.crank[2]),this.g.add(this.pedal)}}reach(t,e,n,s){ar.subVectors(n,e);let r=ar.length()||.01,o=t.l+t.k-.004;r>o&&(n.copy(e).addScaledVector(ar,o/r),ar.subVectors(n,e),r=o),ar.divideScalar(r);let a=(t.l*t.l-t.k*t.k+r*r)/(2*r),l=Math.sqrt(Math.max(0,t.l*t.l-a*a));if(lr.copy(s).addScaledVector(ar,-s.dot(ar)).normalize(),zo.copy(e).addScaledVector(ar,a).addScaledVector(lr,l),t.a.position.copy(e),t.a.quaternion.setFromUnitVectors(bm,lr.subVectors(zo,e).normalize()),t.b.position.copy(zo),lr.subVectors(n,zo).normalize(),t.arm)t.b.quaternion.setFromUnitVectors(bm,lr);else{let c=lr.clone(),f=new V().crossVectors(c,new V(0,0,1)).normalize(),h=new V().crossVectors(f,c);t.b.quaternion.setFromRotationMatrix(new Te().makeBasis(f,c,h))}}update(t,e){let n=this.s,s=e.vf||0,r=Math.min(1,t*7),o=e.steer||0;this.t+=t,this.ax+=((e.ax||0)-this.ax)*r;let a=Math.abs(s)<1.3?1:0;this.stand+=(a*(n.ground||0)-this.stand)*Math.min(1,t*6),n.crank&&(this.crank+=s*t*1.25,this.pedal.rotation.x=this.crank);let l=e.lean||0,c=n.crank?Math.sin(this.crank)*.05*Math.min(1,Math.abs(s)/4):0,f=this.torso;f.position.set(...n.hip),f.position.y+=Math.sin(this.t*1.7)*.004+(e.hv||0)*.02,f.rotation.set(n.lean+Math.min(.28,Math.max(0,s)*.009)*(n.ground||.2)-this.ax*.011,-o*.12,-l*.35+c-(n.ground?0:(e.roll||0)*1.6)),this.head.rotation.set(-f.rotation.x*.85+Math.sin(this.t*.5)*.03,o*.9+(a?Math.sin(this.t*.7)*.35:Math.sin(this.t*.33)*.08),-l*.4-c),n.wheel?this.bar.rotation.set(-.45,0,-o*3.2):this.bar.rotation.y=o*(n.ground?.8:1.1),this.torso.updateMatrix(),this.bar.updateMatrix();for(let h of this.limbs){let d=h.s;if(h.arm)Eh.set(d*.17,.47,0).applyMatrix4(f.matrix),n.wheel?Wr.set(d*n.wheel[3]*.96,.05,-.02).applyMatrix4(this.bar.matrix):Wr.set(d*n.grip[0],n.grip[1]+.03,n.grip[2]).applyMatrix4(this.bar.matrix),this.reach(h,Eh,Wr,lr.set(d*.8,-.7,-.35).clone());else{if(Eh.set(n.hip[0]+d*.1,n.hip[1],n.hip[2]+.04),n.crank){let u=this.crank+(d>0?0:Math.PI);Wr.set(d*n.crank[0],n.crank[1]+Math.cos(u)*n.crank[3]+.05,n.crank[2]+Math.sin(u)*n.crank[3])}else Wr.set((n.wheel?n.hip[0]:0)+d*n.peg[0],n.peg[1]+.04,n.peg[2]+(n.wheel&&d<0?Math.max(0,this.ax)*.004:0));d>0&&n.ground&&(zo.set(.36,.07/Math.max(.2,1),n.hip[2]+.12),Wr.lerp(zo,this.stand)),this.reach(h,Eh,Wr,lr.set(d*.25,.5,1).clone())}}}};function Em(){let i=new te,t=P("#c04a8a");Ja(i,.98,t,{x:.26,z:-.7,she:1}),Za(i,1.52,2,{x:.26,z:-.69}),i.box(.26,.92,-.46,.34,.16,.5,t),i.box(.26,.5,-.24,.3,.44,.14,t);for(let e of[-1,1])i.box(.26+e*.21,1.16,-.54,.08,.1,.36,t);return i.geo()}var ve=P("#17181b"),Xi=P("#1c2a33"),Ph=P("#1a1a1c"),gs=P("#b9bdc0"),Ge=P("#ffffff"),Ns=P("#d01818"),gw=P("#ff9a1f"),qi=P("#fff6d8"),ms=P("#8a5a3c"),aM=P("#15100d");function Rm(i=.31,t=.2){let e=new te;if(t<.06)return Cm(e,0,0,0,i,t),e.geo();e.cyl(-t/2,0,0,i,t,Ph,14,"x"),e.cyl(-t/2-.012,0,0,i*.62,t+.024,gs,10,"x"),e.cyl(-t/2-.02,0,0,i*.2,t+.04,ve,6,"x");for(let n=0;n<5;n++){let s=n/5*6.283;e.box(0,Math.cos(s)*i*.4-.03,Math.sin(s)*i*.4,t+.03,.06,.06,ve)}return e.geo()}function Cm(i,t,e,n,s,r){let a=(l,c,f)=>[t+f,e+Math.cos(l)*c,n+Math.sin(l)*c];for(let l=0;l<18;l++){let c=l/18*6.283,f=(l+1)/18*6.283;for(let[h,d,u]of[[s,r/2,Ph],[s*.9,r*.3,gs]]){let p=h*.92;for(let m of[1,-1]){let g=[a(c,h,m*d),a(f,h,m*d),a(f,p,m*d),a(c,p,m*d)];m<0&&g.reverse(),i.quad(...g,u)}i.quad(a(c,h,-d),a(f,h,-d),a(f,h,d),a(c,h,d),u),i.quad(a(f,p,-d),a(c,p,-d),a(c,p,d),a(f,p,d),u)}if(l%2)for(let h of[.004,-.004]){let d=.006/s,u=[a(c-d,s*.85,h),a(c+d,s*.85,h),a(c+.3,.02,h),a(c-.3,.02,h)];h<0&&u.reverse(),i.quad(...u,gs)}}i.cyl(t-.04,e,n,.028,.08,gs,6,"x")}var Mi=(i,t,e,n,s,r=.2)=>{if(r<.045)return Cm(i,t,e,n,s,r);i.cyl(t-r/2,e,n,s,r,Ph,12,"x"),i.cyl(t-r/2-.012,e,n,s*.6,r+.024,gs,8,"x")},Ie=(i,t,e,n=.1)=>[[i*.8,t],[i,t+n],[i,(t+e)/2],[i*.985,e-n],[i*.88,e]],Ch=(i,t,e,n)=>[[i,t],[e+(i-e)*.12,n-.07],[e-.07,n]];function Ih(i,t,e,n,s,r={}){if(Ja(i,e+.04,s,{x:t,z:n,seg:9}),Za(i,e+.6,r.helmet?0:1,{x:t,z:n,seg:9}),r.helmet&&(i.ball(t,e+.77,n-.005,.135,.135,.15,r.helmet,r.helmet,10,7),i.box(t,e+.7,n+.1,.18,.1,.06,P("#1c2a33"))),r.legs!==!1)for(let o of[-1,1]){let a=r.pants||P("#2d3444"),l=[t+o*.09,e+.03,n],c=[t+o*.13,e-.02,n+.4];i.rod(l,c,.09,a,.07,7),i.ball(...c,.072,.072,.072,a,a,7,5),i.rod(c,[t+o*.12,e-.42,n+.36],.068,a,.05,7),i.ball(t+o*.12,e-.43,n+.41,.05,.045,.12,ve,ve,7,5)}for(let o of[-1,1]){let a=[t+o*.25,e+.24,n+.1];i.rod([t+o*.18,e+.48,n],a,.055,s,.045,7),i.rod(a,[t+o*.2,e+.22,n+.38],.042,r.arms||ms,.033,7),i.ball(t+o*.2,e+.22,n+.4,.04,.04,.05,ms,ms,6,4)}}var ps=(i,t,e)=>{let n=e-t;return[[i*.8,t],[i*.955,t+n*.07],[i*.992,t+n*.26],[i,t+n*.55],[i*.985,t+n*.78],[i*.945,t+n*.92],[i*.84,e]]},fd=(i,t,e,n,s,r,o)=>{let a=[[t[0],t[1],t[2]-n],[t[0],t[1],t[2]+n],[e[0],e[1],e[2]+s],[e[0],e[1],e[2]-s]];r>0&&a.reverse(),i.quad(...a,o)};function Tm(i,t,e){let n=t.w/2,s=t.l/2,r=.24,o=t.belt,a=Ge,l=t.cab,c=t.box?1:0,f=P("#c9cdd0");i.loft([[-s,ps(n*.84,r+.16,o-.16)],[-s+.05,ps(n*.92,r+.06,o-.06)],[-s+.2,ps(n*.98,r,o)],[-s*.5,ps(n,r-.02,o+.02)],[s*.3,ps(n,r-.02,o+.01)],[l[3]+.02,ps(n*.995,r-.01,o-.02)],[s*.78,ps(n*.975,r,o-.08-(1-c)*.04)],[s-.2,ps(n*.93,r+.02,o-.15-(1-c)*.06)],[s-.06,ps(n*.86,r+.06,o-.19-(1-c)*.04)],[s,ps(n*.8,r+.12,o-.26-(1-c)*.02)]],a);let h=n*.9,d=n*.73,u=t.h-.05;i.loft([[l[0],Ch(n*.86,o-.06,n*.7,o)],[l[1],Ch(h+.02,o-.06,d+.01,u)],[l[2],Ch(h+.02,o-.06,d+.01,u)],[l[3],Ch(n*.88,o-.14,n*.74,o-.02)]],Xi);let p=(m,g)=>[[d*m+.035,g-.075],[d*m+.02,g-.02],[d*m*.8,g+.012],[d*m*.4,g+.03]];i.loft([[l[1]-.16,p(.94,u-.035)],[l[1]+.05,p(1,u+.01)],[(l[1]+l[2])/2,p(1.01,u+.035)],[l[2]-.1,p(1,u+.01)],[l[2]+.1,p(.95,u-.05)]],a);for(let m of[-1,1]){let g=M=>m*(h+.045+(d-h)*M),x=l[1],_=l[2],S=(x+_)/2+.12;fd(i,[g(0),o-.03,l[3]-.1],[g(1),u-.03,_+.02],.055,.05,m,a),fd(i,[g(0),o-.03,S],[g(1),u-.03,S-.04],.05,.045,m,ve),fd(i,[g(0),o-.03,x-.02+(c?-.05:.1)],[g(1),u-.03,x+.1],c?.15:.24,.16,m,a),i.box(m*(h+.035),o-.035,(l[3]+x)/2,.03,.035,l[3]-x+.1,ve);for(let M of[t.wz,-t.wz])i.cyl(m*n-(m>0?.1:-.085),.33,M,.4,.017,ve,18,"x"),e&&Mi(i,m*(n-.09),.31,M,.31);i.box(m*n*.74,o-.47,s-.065,.36,.18,.17,ve,m*.42),i.box(m*n*.75,o-.445,s-.055,.29,.13,.17,qi,m*.42),i.box(m*n*.62,r+.14,s-.035,.13,.07,.1,qi,m*.1),i.box(m*(n-.17),o-.44,-s+.075,.2,.32,.13,Ns,-m*.3),i.box(m*(n-.17),o-.3,-s+.07,.21,.05,.135,Ge,-m*.3),i.box(m*(n+.1),o+0,l[2]+.16,.2,.14,.1,a),i.box(m*(n+.1),o+.015,l[2]+.105,.16,.1,.02,Xi),i.box(m*(n+.02),o+.02,l[2]+.17,.12,.04,.05,ve);for(let M of[S-.06,l[2]+.28,x+.18])i.box(m*n*.994,r+.2,M,.018,o-r-.28,.014,ve);for(let M of[S+.1,x+.34])i.box(m*(n+.002),o-.2,M,.025,.035,.17,f);i.box(m*n*.985,r+.03,0,.05,.1,t.wz*1.38,ve),i.box(m*n*.998,r+.3,0,.02,.05,t.wz*1.32,ve)}i.box(0,o-.47,s-.035,t.w*.56,.17,.1,ve),i.box(0,o-.32,s-.03,t.w*.54,.022,.1,f),i.box(0,r+.12,s-.04,t.w*.48,.1,.1,ve),i.box(0,r+0,s-.12,t.w*.8,.07,.16,ve),i.box(0,r+.03,-s+.09,t.w*.82,.13,.17,ve),i.box(0,o-.2,-s+.02,t.w*.36,.03,.06,f),i.box(0,u-.03,l[1]-.16,n*1.2,.035,.16,a),i.box(0,u-.055,l[1]-.235,.3,.022,.02,Ns),i.box(0,r+.26,s+0,.44,.1,.03,Ge),i.box(0,r+.3,-s-.005,.44,.1,.03,Ge),i.cyl(-.3,u+.02,l[1]+.12,.008,.32,ve,4)}var Im={car(i,t){Tm(i,{w:1.66,l:3.75,belt:.92,h:1.5,wz:1.16,cab:[-1.8,-1.35,.3,1.02]},t)},suv(i,t){Tm(i,{w:1.8,l:4.25,belt:1.06,h:1.74,wz:1.32,cab:[-2.02,-1.8,.4,1.05],box:1},t);for(let e of[-1,1])i.box(e*.62,1.75,-.7,.05,.06,1.7,ve)},police(i,t){Im.suv(i,t),i.box(0,1.76,-.1,1.2,.07,.22,ve),i.box(-.36,1.83,-.1,.42,.13,.2,P("#ff2020")),i.box(.36,1.83,-.1,.42,.13,.2,P("#2050ff"));for(let e of[-1,1])i.box(e*.905,.62,-.1,.012,.2,2.6,P("#1c3f9e"))},ambulance(i,t){let e=P("#c81e28"),n=P("#2050ff"),s=.95,r=2.45;i.loft([[-r,Ie(s*.97,.34,2.18,.12)],[-r+.1,Ie(s,.3,2.24,.14)],[.95,Ie(s,.3,2.24,.14)],[1.45,Ie(s*.99,.3,1.75,.12)],[1.62,Ie(s*.98,.3,1.2,.12)],[r-.1,Ie(s*.92,.34,1.02,.12)],[r,Ie(s*.82,.4,.9,.1)]],Ge),i.quad([-.78,1.24,1.62],[.78,1.24,1.62],[.74,2.02,1.16],[-.74,2.02,1.16],Xi);for(let o of[-1,1]){i.box(o*(s+.004),1.3,.95,.02,.5,.7,Xi),i.box(o*(s+.004),1,-.6,.015,.16,3.5,e),i.box(o*.7,.72,r-.06,.3,.18,.1,qi),i.box(o*.8,.9,-r,.16,.4,.05,Ns),i.box(o*.42,2.24,.5,.5,.16,.24,o>0?n:e);for(let a of[1.5,-1.5])i.cyl(o*s-(o>0?.1:-.085),.36,a,.42,.015,ve,14,"x"),t&&Mi(i,o*(s-.09),.34,a,.34)}i.box(0,1.35,-r,1.5,.55,.04,Xi),i.box(0,.3,r-.04,1.6,.14,.12,ve),i.box(0,.3,-r,1.7,.14,.1,ve)},auto(i,t){let e=Ge,n=P("#f2c313"),s=P("#1d1e20");i.loft([[1.28,Ie(.2,.42,.86,.05)],[1.1,Ie(.38,.34,1.02)],[.72,Ie(.6,.3,1.08)],[.55,Ie(.64,.28,1.06)]],e),i.box(0,.28,-.25,1.24,.1,1.7,s),i.loft([[-.35,Ie(.65,.3,.86)],[-1.28,Ie(.64,.34,.92)],[-1.36,Ie(.55,.42,.86)]],e),i.box(0,.86,-.72,1.12,.12,.5,s),i.box(0,.95,-1,1.12,.5,.12,s),i.box(0,.62,.22,.52,.1,.36,s),i.loft([[.86,[[.5,1.58],[.52,1.66],[.42,1.74]]],[.3,[[.64,1.6],[.65,1.72],[.5,1.84]]],[-1.1,[[.65,1.55],[.65,1.7],[.5,1.84]]],[-1.4,[[.6,1.3],[.58,1.5],[.46,1.64]]]],n),i.quad([-.52,1.06,.74],[.52,1.06,.74],[.47,1.6,.84],[-.47,1.6,.84],Xi),i.quad([.5,.9,-1.345],[-.5,.9,-1.345],[-.5,1.35,-1.41],[.5,1.35,-1.41],s);for(let r of[-1,1])i.box(r*.56,1,.75,.05,.62,.05,s,0),i.box(r*.62,.84,-.36,.05,.78,.05,s),i.box(r*.62,.84,-1.24,.05,.72,.08,n),i.box(r*.45,.5,-1.36,.16,.12,.05,Ns),t&&Mi(i,r*.56,.23,-.95,.23,.14);t&&Mi(i,0,.23,1.02,.23,.12),i.cyl(-.02,.86,1.24,.12,.04,qi,8,"x"),i.box(0,.8,1.27,.2,.16,.05,qi),t&&Ih(i,0,.74,.18,P("#a8875a"),{pants:P("#8a7049")})},bike(i,t){i.box(0,.5,.02,.22,.22,.55,ve),i.loft([[.42,Ie(.1,.74,.98,.04)],[.15,Ie(.17,.7,1.02,.05)],[-.15,Ie(.14,.72,.92,.04)]],Ge),i.loft([[-.1,Ie(.13,.76,.88,.03)],[-.85,Ie(.11,.84,.97,.03)]],Am),i.loft([[-.35,Ie(.12,.56,.78,.03)],[-.98,Ie(.06,.78,.9,.03)]],Ge),t&&(i.box(0,.34,.62,.08,.7,.08,gs,0),i.box(0,1.03,.5,.64,.05,.05,ve),i.box(0,.82,.7,.18,.2,.1,qi)),i.box(0,.8,-1,.12,.08,.05,Ns),i.cyl(-.17,.36,-.5,.055,.06,gs,8,"x"),i.box(.16,.32,-.45,.08,.09,.7,gs),t&&(Mi(i,0,.3,.68,.3,.1),Mi(i,0,.3,-.62,.3,.12))},cycle(i,t){let e=(n,s,r,o)=>{let a=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],l=Math.hypot(...a),c=6,f=[],h=[1,0,0],d=[0,a[2]/l,-a[1]/l];for(let u=0;u<=c;u++){let p=u/c*6.283,m=Math.cos(p),g=Math.sin(p),x=[h[0]*m,d[1]*g,d[2]*g];for(let _ of[n,s])f.push(i.v(_[0]+x[0]*r,_[1]+x[1]*r,_[2]+x[2]*r,...x,o))}for(let u=0;u<c;u++){let p=u*2;i.i.push(f[p],f[p+1],f[p+2],f[p+1],f[p+3],f[p+2],f[p],f[p+2],f[p+1],f[p+1],f[p+2],f[p+3])}};e([0,.32,.02],[0,.86,-.24],.02,Ge),e([0,.32,.02],[0,.8,.42],.02,Ge),e([0,.82,-.22],[0,.84,.42],.02,Ge);for(let n of[-1,1])e([n*.05,.32,.02],[n*.06,.33,-.52],.012,Ge),e([n*.04,.82,-.22],[n*.06,.33,-.52],.012,Ge),i.box(n*.07,.68,-.62,.015,.02,.44,ve);i.box(0,.69,-.62,.16,.02,.44,ve),i.box(0,.88,-.3,.15,.07,.26,ve,0,.8,.8),i.box(0,.56,-.86,.07,.06,.03,Ns),i.box(0,.64,-.52,.07,.02,.4,Am),t&&(Mi(i,0,.33,.56,.33,.04),Mi(i,0,.33,-.52,.33,.04),i.box(0,.33,.54,.05,.72,.05,gs),i.box(0,1.02,.4,.5,.03,.03,ve),Ih(i,0,.94,-.28,P("#4f7f5a"),{pants:P("#c9bda0")}))},jeep(i,t){let s=Ge,r=P("#c9cdd0"),o=P("#1d1e20"),a=P("#6b4a34");i.loft([[.62,Ie(.84*.8,.42,1,.06)],[.8,Ie(.84*.8,.42,1.04,.08)],[1.85-.1,Ie(.84*.72,.42,.98,.08)],[1.85,Ie(.84*.7,.46,.94,.06)]],s),i.box(0,.38,-.45,.84*1.9,.1,2.3,o);for(let l of[-1,1])if(i.box(l*(.84-.03),.46,-1.2,.07,.56,1.2,s),i.box(l*(.84-.03),.46,-.32,.07,.3,.7,s),i.box(l*(.84-.03),.46,.34,.07,.56,.62,s),i.box(l*.84*.9,.8,1.28,.34,.07,.92,s),i.box(l*.84*.9,.62,.84,.34,.24,.08,s),i.box(l*.84*.9,.84,-1.2,.3,.06,.95,s),i.cyl(l*.42-.1,.78,1.85-.02,.12,0,qi,10,"x"),i.box(l*.4,.68,1.85+.005,.2,.2,.04,qi),i.box(l*(.84-.1),.56,-1.85+.04,.16,.2,.06,Ns),i.box(l*.72,1.02,.6,.05,.56,.05,o),i.box(l*.72,1,-.95,.06,.72,.06,o),i.box(l*.72,1.36,-1.34,.06,.06,.84,o),i.box(l*.72,1,-1.74,.06,.4,.06,o),i.box(l*.36,.48,-.32,.5,.24,.5,a),i.box(l*.36,.7,-.62,.5,.58,.13,a),t)for(let c of[1.18,-1.18])Mi(i,l*(.84-.06),.36,c,.36,.22);i.box(0,.46,-1.85+.06,.84*1.9,.56,.07,s),i.box(0,.72,-1.5,1.4,.1,.4,a),i.box(0,1.55,.6,1.49,.05,.05,o),i.box(0,1.02,.6,1.49,.05,.05,o),i.box(0,1.67,-.95,1.5,.06,.06,o),i.box(0,.96,.5,1.44,.14,.26,o);for(let l=-3;l<=3;l++)i.box(l*.08,.6,1.85+.005,.035,.26,.03,o);i.box(0,.4,1.85+.06,1.5,.13,.1,r),i.box(0,.4,-1.85-.02,1.5,.13,.1,r),i.cyl(-.09,.82,-1.85-.06,.33,.18,Ph,14,"x"),t&&Ih(i,-.36,.74,-.3,P("#e9e4d6"))},bus(i,t){let s=Ge;i.loft([[-4.9,Ie(1.2*.97,.38,2.95,.2)],[-4.9+.15,Ie(1.2,.34,3.05,.2)],[4.9-.3,Ie(1.2,.34,3.05,.2)],[4.9,Ie(1.2*.95,.4,2.9,.25)]],s);for(let r of[-1,1]){i.box(r*(1.2+.003),1.45,-.2,.02,.95,8.9,Xi);for(let o=-4.2;o<4.4;o+=1.42)i.box(r*(1.2+.01),1.45,o,.02,.95,.1,s);i.box(r*(1.2+.006),.95,0,.02,.22,9.4,P("#e9e4d6"));for(let o of[3.1,-2.9])i.cyl(r*1.2-(r>0?.1:-.085),.5,o,.58,.015,ve,14,"x"),t&&Mi(i,r*(1.2-.14),.48,o,.48,.26);i.box(r*.85,.7,4.9+0,.3,.2,.06,qi),i.box(r*.95,.9,-4.9,.2,.4,.05,Ns)}i.box(0,1.35,4.9-.03,2.05,1.15,.06,Xi),i.box(0,2.56,4.9-.06,1.7,.28,.1,P("#ffb02e")),i.box(0,1.6,-4.9+.01,1.8,.9,.05,Xi)},truck(i,t){let e=Ge,n=P("#7a4a2a");i.loft([[3.6,Ie(1,.55,2.25,.15)],[3.45,Ie(1.1,.5,2.4,.15)],[2.1,Ie(1.1,.5,2.45,.15)]],e),i.box(0,1.45,3.58,1.85,.72,.06,Xi),i.box(0,2.45,2.75,2.1,.45,1.2,P("#f0c020"),0,.96,.8),i.box(0,.55,-.8,.9,.25,6,ve),i.box(0,.8,-.95,2.3,.15,5.6,ve);for(let s of[-1,1]){i.box(s*1.13,.95,-.95,.08,1.35,5.6,n);for(let r=-3.4;r<1.8;r+=.86)i.box(s*1.18,.9,r,.06,1.45,.1,P("#e2b13c"));i.box(s*1.112,1.5,2.8,.02,.6,.8,Xi),i.box(s*.8,.75,3.6,.3,.22,.08,qi),i.box(s*.95,.7,-3.78,.22,.16,.06,Ns);for(let r of[2.8,-1.7,-2.8])Mi(i,s*.95,.48,r,.48,.3)}i.box(0,.95,-3.75,2.3,1.35,.08,P("#d4552a")),i.box(0,.95,1.82,2.3,1.35,.08,n),i.box(0,1.9,-.95,2.16,.3,5.4,P("#b79a6a"),0,.7,.92)}},Am=P("#202124"),Le={car:{n:"Hatchback",hw:.83,hl:1.88,top:33,acc:8.2,grip:8,wb:2.32,r:.31,track:.74,ch:1.35,cd:6.2,tone:1,cols:["#d8dadc","#c5342b","#2f5f9e","#e9e6dd","#6f7478","#e0a21c","#1f2a36","#8c2f39"]},suv:{n:"SUV",hw:.9,hl:2.13,top:36,acc:8.6,grip:6.6,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f1f1ee","#23262a","#5a2d2d","#4c5a48","#a7adb2"]},auto:{n:"Auto",hw:.65,hl:1.33,top:17.5,acc:5.2,grip:7,wb:2,r:.23,track:.56,ch:1.4,cd:5.2,tone:1.7,cols:["#1f7a3d","#1f7a3d","#262729","#2b6cb0"]},bike:{n:"Bike",hw:.33,hl:1,top:35,acc:11,grip:9,wb:1.3,r:.3,track:0,ch:1.35,cd:4.6,tone:1.5,cols:["#b3201c","#1d1f24","#2353a5","#e07b1a"]},cycle:{n:"Cycle",hw:.28,hl:.92,top:9.5,acc:4.2,grip:10,wb:1.08,r:.33,track:0,ch:1.4,cd:4,tone:0,cols:["#1f2a36","#a3231d","#1f6a3d","#2353a5"]},jeep:{n:"Jeep",hw:.84,hl:1.9,top:31,acc:8,grip:6.4,wb:2.36,r:.36,track:.78,ch:1.55,cd:6,tone:.8,cols:["#4c5a38","#b03a26","#e0a21c","#d8d2c0","#2b4f6e"]},bus:{n:"City bus",hw:1.2,hl:4.95,top:21,acc:3.6,grip:6,wb:6,r:.48,track:1.06,ch:2.9,cd:13,tone:.5,cols:["#2f8fc4","#c94436","#3d8f5a"]},truck:{n:"Truck",hw:1.18,hl:3.8,top:20,acc:3.4,grip:6,wb:4.6,r:.48,track:.95,ch:2.6,cd:11,tone:.45,cols:["#e06a1f","#c23a2a","#d99a1c"]},ambulance:{n:"Ambulance",hw:.95,hl:2.45,top:34,acc:8,grip:6.8,wb:3,r:.34,track:.86,ch:2,cd:7.6,tone:.75,cols:["#f7f7f5"]},police:{n:"Police",hw:.9,hl:2.13,top:34,acc:9.4,grip:7.4,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f4f5f7"]}},ud={};function Ka(i,t,e){let n=i+(t?1:0)+(e?"p":"");if(!ud[n]){let s=new te;Im[i](s,t||i==="truck"),i==="bike"&&t&&!e&&Ih(s,0,.92,-.3,P("#4a6a8a"),{helmet:P("#c9c9c9")}),ud[n]=s.geo()}return ud[n]}function Lh(i){let t=new te(!1,!0),e=i==="sari",n=e||i==="kurti",s=P("#f2c14e"),r=P("#f0c84a"),o=P({kurta:"#e6e0d2",kurti:"#f2c14e"}[i]||"#2b3345"),a=i==="shirt"?ms:Ge,l=i==="shirt",c=(d,u,p=10,m)=>t.tube(d.map(([g,x,_,S=0,M=0])=>[g,x,_,S,M,u]),p,m);if(e){c([[.05,.235,.25],[.075,.24,.255],[.3,.215,.225],[.6,.195,.19],[.8,.185,.165],[.95,.162,.125]],Ge,26,(d,u)=>1+Math.cos(d*11)*[.05,.05,.045,.03,.012,0][u]),c([[.05,.242,.257],[.1,.24,.254]],r,26,d=>1+Math.cos(d*11)*.05);for(let d of[-1,1])t.lw=[d,.86],t.ball(d*.09,.045,.13,.045,.035,.12,ms,ms,7,5)}else{for(let d of[-1,1]){t.lw=[d,.86];let u=d*.095;c([[.085,.062,.066,u],[.13,.06,.064,u],[.3,.068,.076,u,-.006],[.47,.072,.078,u],[.62,.085,.092,u],[.78,.098,.108,d*.09],[.9,.09,.1,d*.085]],o),t.ball(u,.052,.045,.052,.048,.135,ve,ve,8,6),t.ball(u,.06,-.035,.048,.058,.055,ve,ve,8,5),t.box(u,.004,.035,.078,.02,.2,P("#3a2c22"))}t.lw=[0,0],c([[.78,.1,.09],[.84,.155,.112],[.92,.15,.105]],o)}t.lw=[0,0];let f=.9,h=i==="kurta"||i==="kurti";if(Ja(t,f,Ge,{she:n,hem:h?.28:e?0:.07,fold:h}),l){for(let[d,u]of[[.93,.11],[1.02,.105],[1.11,.11],[1.2,.117],[1.29,.114]])t.ball(0,d,u,.008,.008,.006,ve,ve,5,3);for(let d of[-1,1])t.box(d*.03,1.385,.055,.05,.035,.03,Ge,d*.5);t.box(.085,1.2,.108,.07,.075,.01,Ge)}if(i==="kurta"&&t.box(0,1.16,.112,.03,.24,.012,P("#8d8878")),Za(t,1.43,n?2:1,{mo:i==="kurta"}),n&&t.ball(0,1.602,.118,.009,.009,.006,P("#b3201c"),P("#b3201c"),5,4),e){let u=(p,m,g,x)=>t.quad([p[0]-g,p[1],p[2]],[p[0]+g,p[1],p[2]],[m[0]+g*.8,m[1],m[2]],[m[0]-g*.8,m[1],m[2]],x);u([-.09,.93,.128],[.03,1.2,.134],.075,Ge),u([.03,1.2,.134],[.12,1.385,.075+.012],.075,Ge),u([-0,.93,.13],[.115,1.2,.132],.012,r),t.box(.13,.72,-.115,.15,.68,.02,Ge,0,.8,1),t.box(.13,.7,-.115,.152,.05,.024,r)}if(i==="kurti"){t.cyl(0,1.02,-.15,.02,.5,aM,6,"y",.042),t.ball(0,1,-.15,.034,.05,.034,s,s,6,4);for(let d of[-1,1])t.box(d*.1,.92,.115,.08,.46,.03,s,0,.8,.6),t.box(d*.1,1.37,.02,.08,.045,.18,s),t.ball(d*.092,1.51,0,.014,.024,.014,P("#e8b53a"),P("#e8b53a"),5,4)}for(let d of[-1,1]){t.lw=[-d,1.38];let u=d*.215;c([[.84,.031,.034,u],[.95,.038,.042,u],[1.06,.042,.046,u],[1.1,.043,.046,u],[1.22,.049,.054,u],[1.34,.055,.062,d*.207]],a,9),t.ball(d*.195,1.36,0,.066,.056,.068,Ge,Ge,8,6),t.ball(u,.8,.004,.03,.062,.042,ms,ms,7,5),t.ball(u-d*.02,.81,.035,.014,.036,.016,ms,ms,5,4),(l||e)&&c([[l?1.15:1.2,.064,.07,u],[1.25,.062,.068,u],[1.35,.06,.066,d*.205]],Ge,9),e&&c([[.86,.038,.04,u],[.885,.038,.04,u]],r,9)}return t.geo()}function Pm(){let i=new te,t=P("#e9e0d0"),e=P("#bda88a"),n=(s,r,o)=>[[s*.5,r],[s,r+(o-r)*.3],[s,r+(o-r)*.7],[s*.45,o]];i.loft([[.75,n(.2,.85,1.35)],[.45,n(.3,.68,1.42)],[-.4,n(.32,.62,1.36)],[-.85,n(.26,.74,1.36)],[-.98,n(.12,.95,1.3)]],t),i.ball(0,1.42,.4,.16,.17,.22,t,t),i.loft([[1.3,n(.09,1.2,1.38)],[1.05,n(.14,1.2,1.52)],[.7,n(.16,1,1.42)]],t),i.box(0,1.18,1.32,.15,.14,.08,e);for(let s of[-1,1])i.box(s*.17,0,.5,.12,.8,.14,e),i.box(s*.18,0,-.68,.13,.85,.16,e),i.box(s*.22,1.4,1.02,.2,.05,.1,e),i.cyl(s*.1,1.5,1,.035,.22,P("#4a4038"),5,"y",.005),i.box(s*.1,1.36,1.17,.04,.05,.04,ve);return i.box(0,.55,-.98,.05,.75,.05,e),i.box(0,.45,-.98,.09,.16,.08,ve),i.geo()}function dd(i){let t=new te,e=In(i*31+3),n=P("#5d4632");if(i===2){for(let a=0;a<7;a++)t.cyl(Math.sin(a*.3)*.16,a*1,a*.06,.17-a*.008,1.05,P(a%2?"#7d6a52":"#8a765c"),6);for(let a=0;a<17;a++){let l=a/17*6.283+e()*.3,c=Math.sin(l),f=Math.cos(l),h=2.5+e()*.6,d=.15,u=7,p=.12;for(let m=1;m<=4;m++){let g=m/4,x=.15+g*h,_=7+Math.sin(g*2.4)*.75-g*g*1.5,S=m===4?.02:.23,M=(b,v,y,A)=>[c*b+f*y*A,v-y*.35,f*b-c*y*A+.36],w=P(m%2?"#4f7030":"#5e8038");for(let b of[1,-1]){let v=[c*d,u,f*d+.36],y=M(d,u,p,b),A=M(x,_,S,b),T=[c*x,_,f*x+.36];t.quad(v,y,A,T,w,[0,1,0]),t.quad(T,A,y,v,w,[0,1,0])}d=x,u=_,p=S}}return t.geo()}let s=[["#7f9c3f","#3c5422"],["#8fae49","#465f26"],0,["#e2562a","#6b6a28"]][i].map(P),r=[3.1,2.5,0,2.7][i];t.cyl(0,0,0,.2,r,n,6,"y",.13);for(let a of[.6,2.7,4.7]){let l=Math.sin(a)*.5,c=Math.cos(a)*.5;t.quad([-.06,r-.7,0],[.06,r-.7,0],[l+.05,r+.6,c],[l-.05,r+.6,c],n,[0,0,1]),t.quad([l-.05,r+.6,c],[l+.05,r+.6,c],[.06,r-.7,0],[-.06,r-.7,0],n,[0,0,1])}let o=i===3?8:9;for(let a=0;a<o;a++){let l=a*2.4,c=a?.55+e()*1.25:0,f=r+.5+(a?e()*1.5:1.5)*(i===3?.55:1),h=.85+e()*.55,d=.8+e()*.35;t.ball(Math.sin(l)*c,f,Math.cos(l)*c,h*1.08,h*.74,h*1.08,s[0].map(u=>u*d),s[1].map(u=>u*d),8,5,.34,e)}return t.geo()}function Dh(i,t=!1){let e=new te(!0),n=In(i*31+5),s=P("#6a5340"),r=i===4,o=[["#8ea556","#343f1e"],["#a3b562","#3f5025"],0,["#dd6a3c","#6e5c26"],["#90ab50","#3b5022"]][i].map(P),a=[3.2,2.6,0,2.7,.1][i],l=[2.5,2.1,0,2.5,.85][i],c=[1.75,1.9,0,1.15,.6][i],f=r?.45:a+c*.62,h=(S,M,w,b,v,y,A)=>{let T=[S,M,w,b].map((I,N)=>e.v(I[0],I[1],I[2],v[0],v[1],v[2],y[N],A[N][0],A[N][1]));e.i.push(T[0],T[1],T[2],T[0],T[2],T[3],T[0],T[2],T[1],T[0],T[3],T[2])},d=[[.03,.03],[.06,.03],[.06,.06],[.03,.06]];if(!r){let S=e.p.length/3;if(e.cyl(0,0,0,.21,a+.5,s,t?4:7,"y",.12),!t)for(let M of[.6,2.7,4.7]){let w=Math.sin(M)*1.1,b=Math.cos(M)*1.1;h([-.07,a-.7,0],[.07,a-.7,0],[w+.04,a+.9,b],[w-.04,a+.9,b],[0,.3,1],[s,s,s,s],d)}for(let M=S;M<e.p.length/3;M++)e.f[M*3]=.04,e.f[M*3+1]=.04}{let S=e.p.length/3;e.ball(0,f,0,l*.5,c*.5,l*.5,o[1].map(M=>M*1.25),o[1].map(M=>M*.6),7,5,.4,n);for(let M=S;M<e.p.length/3;M++)e.f[M*3]=.04,e.f[M*3+1]=.04}let u=r?t?4:9:t?11:34,p=r?.75:t?1.9:1.3,m=[...Array(5).keys()].map(S=>{let M=S*1.2566+n();return[Math.sin(M)*l*.46,(n()-.35)*c*.7,Math.cos(M)*l*.46]});for(let S=0;S<u;S++){let M=1-(S+.5)/u*1.8,w=Math.sqrt(Math.max(0,1-M*M)),b=S*2.39996+n()*.4,v=[Math.sin(b)*w,M,Math.cos(b)*w],y=.72+n()*.2,A=r?[0,0,0]:m[S%5],T=r?y:y*.68,I=[A[0]+v[0]*l*T,f+A[1]+v[1]*c*T,A[2]+v[2]*l*T],N=i===3&&n()<.38?[.42,1.15,.8]:[1,1,1],D=p*(.8+n()*.5),U=[v[0]+(n()-.5)*.9,v[1]+(n()-.5)*.9+.25,v[2]+(n()-.5)*.9],$=Math.hypot(...U)||1;U=U.map(lt=>lt/$);let X=[U[2],0,-U[0]],H=Math.hypot(...X)||1;X=X.map(lt=>lt/H);let F=[U[1]*X[2]-U[2]*X[1],U[2]*X[0]-U[0]*X[2],U[0]*X[1]-U[1]*X[0]],O=(lt,Mt)=>[0,1,2].map(xt=>I[xt]+(X[xt]*lt+F[xt]*Mt)*D),W=[v[0]*.8,v[1]*.7+.45,v[2]*.8],tt=Math.hypot(...W),nt=W.map(lt=>lt/tt),ht=.85+n()*.3,Y=lt=>{let Mt=Math.max(0,Math.min(1,(lt-f+c)/(2*c)));return[0,1,2].map(xt=>(o[1][xt]+(o[0][xt]-o[1][xt])*Mt)*ht*1.25*N[xt])},k=O(-1,-1),Q=O(1,-1),it=O(1,1),K=O(-1,1);h(k,Q,it,K,nt,[Y(k[1]),Y(Q[1]),Y(it[1]),Y(K[1])],[[.12,.12],[.96,.06],[.96,.96],[.06,.96]])}let g=e.geo(),x=g.attributes.fuv,_=new Float32Array(x.count*2);for(let S=0;S<x.count;S++)_[S*2]=x.getX(S)/2+(i===1||r?.5:0),_[S*2+1]=x.getY(S);return g.deleteAttribute("fuv"),g.setAttribute("uv",new Xe(_,2)),g}function Lm(){let i=new te,t=P("#8f979c");i.cyl(0,0,0,.1,7.4,t,6,"y",.06);for(let e of[-1,1])i.quad([0,7.2,-.04],[e*1.7,7.75,-.04],[e*1.7,7.83,-.04],[0,7.3,-.04],t),i.quad([e*1.7,7.75,.04],[0,7.2,.04],[0,7.3,.04],[e*1.7,7.83,.04],t),i.box(e*1.85,7.7,0,.7,.12,.24,t),i.box(e*1.85,7.66,0,.6,.05,.2,qi,0,1,1,!0);return i.geo()}function Dm(){let i=new te,t=P("#a39c90");i.cyl(0,0,0,.13,7.6,t,6,"y",.09),i.box(0,7,0,1.5,.1,.1,P("#55504a")),i.box(0,6.3,0,1.1,.1,.1,P("#55504a"));for(let e of[-.65,0,.65])i.cyl(e,7.1,0,.05,.16,P("#f0ece4"),5);return i.geo()}function Nm(){let i=new te,t=P("#9a6a3c");i.box(0,.72,0,1.1,.1,1.9,t);for(let s of[-1,1])i.box(s*.52,.8,0,.05,.22,1.9,P("#c23a2a")),Mi(i,s*.5,.36,.5,.36,.05),Mi(i,s*.5,.36,-.5,.36,.05);let e=In(3),n=["#e8b53a","#d9682c","#7fae3d","#c93b32","#f0e3c0"].map(P);for(let s=0;s<24;s++)i.ball((s%4-1.5)*.25,.88+e()*.06,(Math.floor(s/4)-2.5)*.29,.12,.11,.12,n[s/5|0],void 0,5,4);i.cyl(0,.8,0,.025,1.6,gs,5);for(let s=0;s<8;s++){let r=s/8*6.283,o=(s+1)/8*6.283,a=P(s%2?"#f6f0e0":"#e2632b"),l=(c,f,h)=>[Math.sin(c)*f,h,Math.cos(c)*f];i.quad(l(r,1.35,2.05),l(o,1.35,2.05),l(o,.02,2.5),l(r,.02,2.5),Ge.map((c,f)=>a[f])),i.quad(l(o,1.35,2.05),l(r,1.35,2.05),l(r,.02,2.48),l(o,.02,2.48),a.map(c=>c*.6))}return i.geo()}var hr=P("#efe6d2"),fr=P("#f4f1ea"),Us=P("#22262a"),Wn=P("#b9b2a4"),ur=P("#1c2f3b"),gn=P("#c9cdd0"),Oo=P("#fff6d8"),ja=P("#d9a62e"),Qa=P("#b3201c"),Nh=P("#1f7a46"),cM=P("#e3a08a"),Mn=P("#fbf7ee"),pd=P("#b5563a"),$i=P("#a5793a"),xs=P("#6b4a20"),Uh=336,Ai=76,hM=[["\u0938\u0947\u0932","50% \u0924\u0915 \u091B\u0942\u091F","#e4572e","#fff3d0"],["\u0928\u0935\u093E \u0938\u093F\u0928\u0947\u092E\u093E","\u0930\u094B\u091C 4 \u0936\u094B","#2b2350","#ffd27a"],["\u092B\u0942\u0921 \u0915\u094B\u0930\u094D\u091F","\u092B\u0930\u093E, \u091A\u0940\u0932\u093E, \u0921\u094B\u0938\u093E","#1f7a46","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"]],zh=class{constructor(t,e){this.W=t,this.m=new te,this.g=new te,this.q={p:[],uv:[],ix:[]},this.folk=[],this.signs=[],this.faces=[];let n=(r,o,a,l)=>this.sign(r,o,a,l);if(t.reg.id==="raipur"){let r="#7a1420",o="#ffffff";for(let[a,l,c,f,h,d,u,p,m]of[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","CITY CENTER MALL",r,"#ffe7b0",58,17,24,"#a3323a"],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","LALGANGA SHOPPING MALL","#17365c",o,36,14.5,14,"#2f5f8e"],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","MAGNETO THE MALL","#2a2140","#ffd27a",64,19,28,"#6a4a9a"],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","CITY MALL 36","#0f4f6a",o,46,16,20,"#2f8fae"],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","AMBUJA CITY CENTRE","#7a3a12","#fff0d0",60,18,26,"#c9803a"],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","ZORA THE MALL","#1b1c22","#ffe08a",60,19,26,"#c9a03a"],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","COLORS MALL","#a3195b",o,44,15,18,"#e4572e"]])this.mall(e[a],n(l,c,f,h),{w:d,h:u,bay:p,trim:m});this.dmart(e.dmart),this.vishal(e.vishal1),this.vishal(e.vishal2),this.jai(e.jai),this.clock(e.ghadi),this.statue(e.statue),this.temple(e.ram),this.portal(e.radiant,n("\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","THE RADIANT WAY SCHOOL","#14407a","#ffe08a"),"#e9e2d0","#14407a"),this.block(e.radiant,{sign:[0,Uh+12*Ai,1024,Ai]}),this.portal(e.samta,n("\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","SAMTA COLONY","#8a1c2c",o),"#efe6d2","#8a1c2c"),this.portal(e.shankar,n("\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","SHANKAR NAGAR","#1f6a4a",o),"#efe6d2","#1f6a4a"),this.portal(e.brahman,n("\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","BRAHMANPARA","#c9681c","#fff6dc"),"#f3ead8","#c9681c"),this.portal(e.aiims,n("\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS RAIPUR","#1b4f8a",o),"#f4f1ea","#1b4f8a"),this.portal(e.energy,n("\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","ENERGY PARK","#2f7a2f","#fff6b0"),"#e8e2d2","#2f7a2f"),this.mall(e.airport,n("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","SWAMI VIVEKANANDA AIRPORT","#1c3f6a",o),{w:70,h:15,bay:44,trim:"#8fa3b0",plain:1})}else{this.mall(e.surya,n("\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","SURYA TREASURE ISLAND","#8a3a12","#ffe9a8"),{w:60,h:18,bay:26,trim:"#d98a2e"}),this.portal(e.bsp,n("\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","BHILAI STEEL PLANT","#1c3f6a","#ffffff"),"#d9d2c4","#1c3f6a",1.5,[.77,.63]),this.works(e.bsp);{let r=n("\u0906\u0908\u0906\u0908\u091F\u0940 \u092D\u093F\u0932\u093E\u0908","IIT BHILAI","#5a1f2a","#ffffff");this.portal(e.iit,r,"#c9805a","#5a1f2a",1.5),this.block(e.iit,{w:56,d:15,floors:4,wall:"#d9a27c",trim:"#5a1f2a",sign:r,far:110})}{let r=n("\u0938\u0940\u090F\u0938\u0935\u0940\u091F\u0940\u092F\u0942 \u092D\u093F\u0932\u093E\u0908","CSVTU BHILAI","#7a1420","#ffe7b0");this.portal(e.csvtu,r,"#efe6d2","#7a1420",1.3),this.block(e.csvtu,{w:54,d:15,floors:3,wall:"#ead9b8",trim:"#7a1420",sign:r,far:110})}this.portal(e.maitri,n("\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","MAITRI BAGH ZOO","#2f6a2f","#fff6b0"),"#e8d9b0","#2f6a2f"),this.portal(e.bit,n("BIT \u0926\u0941\u0930\u094D\u0917","BIT DURG","#14407a","#ffffff"),"#efe6d2","#14407a"),this.portal(e.rungta,n("\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","RUNGTA UNIVERSITY","#7a1420","#ffffff"),"#efe6d2","#7a1420");{let r=n("\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","SECTOR 9 HOSPITAL","#b3201c","#ffffff");this.portal(e.sector9,r,"#f4f1ea","#b3201c"),this.block(e.sector9,{w:52,floors:4,wall:"#f4f1ea",trim:"#b3201c",sign:r})}this.portal(e.jayanti,n("\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","JAYANTI STADIUM","#1f5a7a","#ffffff"),"#efe6d2","#1f5a7a")}this.gate(e.gate),t.homes=t.reg.id==="raipur"?[this.home("m",81.5985,21.2212),this.home("f",81.6632,21.2398)]:[this.home("m",81.3325,21.16,1),this.home("f",81.3385,21.157,1)];let s=Ue.v?.5:1;this.tex=oi(Dn(1024*s,2048*s,r=>{r.scale(s,s),this.paint(r)})),this.tex.anisotropy=8,t.addPlain(this.m,!0),this.pane=new Ae({vertexColors:!0}),Ue.v||(this.pane.onBeforeCompile=r=>{Object.assign(r.uniforms,{uh:Jt.hor,ut:Jt.top,un:Jt.night}),r.fragmentShader=`uniform vec3 uh, ut; uniform float un;
`+r.fragmentShader.replace("#include <opaque_fragment>",`vec3 rv = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float fr = .16 + .5 * pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.); outgoingLight += mix(uh, ut, smoothstep(.02, .55, rv.y)) * (rv.y < 0. ? .45 : 1.) * fr * (1. - un * .85);
#include <opaque_fragment>`)}),this.pane.emissive=new Ft("#ffd890"),t.split(this.g.geo(),this.pane),this.ink=new Ae({map:this.tex,emissive:16777215,emissiveMap:this.tex,emissiveIntensity:.3}),t.split(t.flatGeo(this.q),this.ink)}sign(t,e,n,s){this.signs.push([t,e,n,s]);let r=Uh+(this.signs.length-1)*Ai;if(r>2048-Ai)throw new Error("sign picture is full");return[0,r,1024,Ai]}paint(t){t.textAlign="center",t.textBaseline="middle";let e=(n,s,r,o=700)=>{do t.font=`${o} ${n--}px ${en}`;while(t.measureText(s).width>r)};this.signs.forEach(([n,s,r,o],a)=>{let l=Uh+a*Ai;t.save(),t.beginPath(),t.rect(0,l,1024,Ai),t.clip(),t.fillStyle=r,t.fillRect(0,l,1024,Ai),t.fillStyle=o,e(54,n,480),t.fillText(n,262,l+Ai*.55),e(47,s,460),t.fillText(s,772,l+Ai*.54),t.restore()}),t.translate(0,-696),hM.forEach(([n,s,r,o],a)=>{let l=a*256;if(t.fillStyle=r,t.fillRect(l,704,256,320),t.strokeStyle=o,t.lineWidth=5,t.strokeRect(l+12,716,232,296),t.fillStyle=o,a<3){if(t.beginPath(),a===0)for(let c=0;c<16;c++){let f=c%2?44:62,h=c/16*6.283;t.lineTo(l+128+Math.sin(h)*f,800+Math.cos(h)*f)}else a===1?t.arc(l+128,800,52,0,7):t.ellipse(l+128,812,66,34,0,0,7);t.fill(),t.fillStyle=r,a===1&&(t.beginPath(),t.moveTo(l+112,772),t.lineTo(l+156,800),t.lineTo(l+112,828),t.fill()),a===0&&(t.font=`700 58px ${en}`,t.fillText("%",l+128,806)),t.fillStyle=o}e(58,n,214),t.fillText(n,l+128,a<3?910:830),e(34,s,214,600),t.fillText(s,l+128,a<3?966:890)})}pic(t,e,n,s,r,o,a){let l=Math.cos(o),c=Math.sin(o),f=this.q,h=f.p.length/3;for(let[d,u]of[[-1,0],[1,0],[1,1],[-1,1]])f.p.push(t+l*d*s/2,e+u*r,n-c*d*s/2),f.uv.push((a[0]+(d+1)/2*a[2])/1024,1-(a[1]+(1-u)*a[3])/2048);f.ix.push(h,h+1,h+2,h,h+2,h+3)}wall(t,e,n=4){let s=this.W,r=s.dry(t.x,t.z,150,n)||s.nearest(t.x,t.z,200),o=t.x-r.x,a=t.z-r.z,l=Math.hypot(o,a)||1;if(l<14){let A=t.side||1;o=r.dz*A,a=-r.dx*A}else o/=l,a/=l;let c=r.e.w/2+1,f=null,h=r.x+r.dx*(t.along||0),d=r.z+r.dz*(t.along||0);for(;c<l+60&&(f=s.hit(h+o*c,d+a*c,.1),!(f&&!f[3]));c+=.25);if(!f)return null;let u=f[0],p=f[1],m=Math.atan2(u,p),g=Math.cos(m),x=-Math.sin(m),_=h+o*c+u*f[2],S=d+a*c+p*f[2],M=A=>s.hit(_+g*A-u*.7,S+x*A-p*.7,.05)&&!s.hit(_+g*A+u*1.6,S+x*A+p*1.6,.05),w=0,b=0;for(;w>-70&&M(w-1);)w--;for(;b<70&&M(b+1);)b++;let v=Math.min(e,b-w-.4),y=Math.max(w+v/2+.2,Math.min(b-v/2-.2,0));return _+=g*y,S+=x*y,this.frame(t,_,S,m,v,r)}frame(t,e,n,s,r,o){let a=Math.sin(s),l=Math.cos(s),c=Math.cos(s),f=-Math.sin(s),h=(u,p)=>[e+c*u+a*p,n+f*u+l*p],d={at:h,a:s,w:r,nx:a,nz:l,box:(u,p,m,g,x,_,S,M,...w)=>{let[b,v]=h(u,m);(M?this.g:this.m).box(b,p,v,g,x,_,S,s,...w)},pic:(u,p,m,g,x,_)=>{let[S,M]=h(u,m);this.pic(S,p,M,g,x,s,_)},man:(u,p,m,g,x=0)=>{let[_,S]=h(u,p);this.W.hit(_,S,.3)||this.folk.push({x:_,z:S,k:m,c:g,h:s+x,ph:u*3,sv:0,talk:1,jump:0})},car:(u,p,m,g=0)=>{let[x,_]=h(p,m);if(!this.W.free(x,_,1.2,.4))return;let S=Le[u].cols;this.W.place({items:this.W.parked},u,x,_,s+g,1,0,S[Math.abs(Math.round(p*7))%S.length]),this.W.solid(x,_,1)}};t.x=e+a*4,t.z=n+l*4,t.rx=o.x,t.rz=o.z,t.dx=o.dx,t.dz=o.dz,t.e=o.e,t.w=o.e.w;for(let u=-r/2;u<=r/2;u+=1.6){let[p,m]=h(u,.5);this.W.solid(p,m,.9)}return d}glass(t,e,n,s,r,o,a,l){t.box(e,n,s,r,o,.16,ur,1);for(let c=0;c<=a;c++)t.box(e-r/2+r*c/a,n,s+.08,.1,o,.12,gn);for(let c=0;c<=l;c++)t.box(e,n+(o-.1)*c/l,s+.08,r,.1,.12,gn)}mall(t,e,n){let s=t.x,r=t.z,o=Math.min(30,n.w*.6),a=this.wall(t,n.w);(!a||a.w<o)&&(t.x=s,t.z=r,a=this.wall(t,n.w,9)),(!a||a.w<o)&&(t.x=s,t.z=r,a=this.stand(t,n.w,24));let l=a.w,c=n.h,f=this.W;{let p=1;for(;p<26&&[-.3,0,.3].every(m=>{let[g,x]=a.at(l*m,-p-1);return f.hit(g,x,.05)});)p++;a.box(0,0,-p/2-.4,l-.1,c-2.3,p+.8,hr),a.box(0,c-2.3,-p/2-.4,l+.1,.5,p+1,fr);for(let m of[-1,1])a.box(m*l*.3,c-1.8,-p*.5,3,1.4,2.4,Wn)}let h=Math.min(n.bay,l*.5),d=P(n.trim),u=(l-h)/2;a.box(0,0,.55,l,c-2,1.1,hr),a.box(0,c-2,.65,l+.4,.5,1.5,d),a.box(0,0,1,h+2.4,c+1.2,1.4,d),this.glass(a,0,4.9,1.75,h,c-8.4,Math.round(h/2),4),a.box(0,c-3.1,1.9,h+.6,3.2,.3,P(this.signs[(e[1]-Uh)/Ai][2]));{let p=Math.min(h,34);a.pic(0,c-1.5-p*.04,2.07,p,p*.08,e)}this.glass(a,0,.2,1.75,h*.62,3.5,6,1),a.box(0,3.9,3.4,h*.8,.45,4.6,fr),a.box(0,3.84,3.4,h*.7,.06,3.6,Oo,1,1,1,!0);for(let p of[-1,1]){a.box(p*h*.36,0,5.2,.5,3.9,.5,gn);let[m,g]=a.at(p*h*.36,5.2);this.W.solid(m,g,.4)}a.box(0,0,3.6,h*.86,.12,5,Wn);for(let p of[-1,1]){let m=Math.max(1,Math.floor(u/7.5));for(let g=0;g<m;g++){let x=p*(h/2+1.4+(u-1.4)*(g+.5)/m),_=Math.min(5.6,(u-1.4)/m-1);this.glass(a,x,.3,1.2,_,3.2,3,1),a.box(x,3.7,1.7,_+.5,.16,1.3,d),n.plain||a.box(x,5.2,1.18,_*.74+.3,_*.92+.3,.14,Us),n.plain||a.pic(x,5.35,1.27,_*.74,_*.92,[(g+(p>0?2:0))%4*256,8,256,320]),a.box(x,c-4.2,1.18,_,.3,.2,d),a.box(x-p*_*.62,0,1.35,.45,c-2,.7,fr)}}for(let p=-2;p<=2;p++)if(p){let[m,g]=a.at(p*h*.22,7);this.m.cyl(m,0,g,.55,.6,P("#b5654a"),10,"y",.7),this.m.ball(m,1,g,.75,.6,.75,P("#6f9a3a"),P("#3f5e25"),7,5),this.W.solid(m,g,.7)}[["shirt","#2f6fae"],["sari","#c04a8a"],["kurta","#e8b53a"],["shirt","#3f8f5f"],["sari","#d9482b"],["shirt","#f0ece0"]].forEach(([,p],m)=>a.man((m-2.5)*2.1,5.8+m%3*.9,[0,2,1,0,2,0][m],p,m%2?1.3:-1.6));for(let p=0;p<8;p++)a.car(p%3?"bike":p%2?"car":"suv",(p<4?-1:1)*(h*.55+3+p%4*3),8.5,p%2?.1:Math.PI)}stand(t,e,n){let s=this.W,r=s.dry(t.x,t.z,150,5)||s.nearest(t.x,t.z,200),o=Math.atan2(r.x-t.x,r.z-t.z),a=Math.sin(o),l=Math.cos(o),c=t.x,f=t.z,h=(u,p)=>{for(let m=-e/2;m<=e/2;m+=4)for(let g=-n;g<=12;g+=4)if(s.hit(u+Math.cos(o)*m+a*g,p-Math.sin(o)*m+l*g,1.5)||(s.nearest(u+Math.cos(o)*m+a*g,p-Math.sin(o)*m+l*g,20)?.d??99)<7)return!1;return!0};t:for(let u=0;u<70;u+=4)for(let p=0;p<16;p++){let m=p/16*6.283,g=t.x+Math.sin(m)*u,x=t.z+Math.cos(m)*u;if(h(g,x)){c=g,f=x;break t}}let d=this.frame(t,c,f,o,e,r);for(let u=-e/2+2;u<e/2;u+=3.4)for(let p=-n+2;p<0;p+=3.4){let[m,g]=d.at(u,p);s.solid(m,g,2.5)}return d}dmart(t){let r=this.W,o=this.stand(t,38,24),a=o.a;o.box(0,0,-24/2,38,10.5,24,fr),o.box(0,10.5,-24/2,38+.5,.5,24+.5,Nh),o.box(0,10.5-2.9,.15,38,.5,.4,P("#e98a1f")),o.box(0,10.5-2.2,.2,19,2.3,.5,P("#f4f1ea")),o.pic(0,10.5-2,.47,18,1.8,this.sign("\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D MART","#f4f1ea","#1d6b3c")),this.glass(o,0,.2,.2,13,3.6,7,1),o.box(0,4,2.2,16,.4,4.4,Nh),o.box(0,3.95,2.2,14,.05,3.6,Oo,1,1,1,!0);for(let f of[-1,1])o.box(f*7.6,0,4,.4,4,.4,gn),this.glass(o,f*13,1,.15,8,2.6,4,1),o.box(f*13,4.3,.15,2.6,3,.1,Us),o.pic(f*13,4.4,.23,2.24,2.8,[f>0?512:0,8,256,320]),o.box(f*38*.47,0,.1,1.2,10.5,.5,Nh);let l=this.m,c=P("#aeb4b8");for(let f=0;f<7;f++){let[h,d]=o.at(9.4+f*.42,2.2);l.box(h,.45,d,.3,.5,.95,f%2?c:gn,a,1.25,1.1),l.box(h,.98,d,.34,.05,.1,Qa,a);for(let u of[-.35,.35]){let[p,m]=o.at(9.4+f*.42,2.2+u);l.box(p,.05,m,.2,.4,.06,c,a)}}o.box(0,0,9,38,.05,14,P("#8f8b84"));for(let f=-38/2+1;f<38/2;f+=3)o.box(f,.05,12,.1,.02,5,fr);for(let f=0;f<9;f++)o.car(["car","suv","car","auto","car"][f%5],-38/2+2.5+f*3+(f>4?6:0),12,f%3?0:Math.PI);for(let f=0;f<6;f++)o.car("bike",-16+f*1.3,4,.2);[[-3,5,0,"#2f6fae",1.2],[-1.9,5.4,2,"#c04a8a",-1.5],[2.4,6,1,"#e8b53a",.4],[5,5,0,"#d9482b",2],[8.4,4.2,2,"#1f8a8a",-.6]].forEach(f=>o.man(...f))}vishal(t){let e=this.wall(t,26);if(!e)return;let n=e.w,s=9.6,r=P("#f3c62c");e.box(0,0,.5,n,s,1,P("#a3141c")),e.box(0,s-3.1,.8,n-.6,2.5,.8,r);let o=Math.min(n-1.4,21);e.pic(0,s-3,1.22,o,o*.11,this.vs||=this.sign("\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","VISHAL MEGA MART","#f3c62c","#a3141c"));let a=Math.max(2,Math.round((n-6)/6)),l=(n-6)/a;this.glass(e,0,.15,1.05,4.6,3.3,4,1),e.box(0,3.6,2,6,.3,2.4,r),e.box(0,3.55,2,5,.05,1.8,Oo,1,1,1,!0);for(let c=0;c<a;c++){let f=(c<a/2?-1:1)*(3+l*((c<a/2?c:c-Math.ceil(a/2))+.5));this.glass(e,f,.5,1.05,l-.8,2.9,3,1),e.box(f,3.9,1.03,2.1,2.4,.1,Us),e.pic(f,3.98,1.1,1.8,2.25,[c%3*256,8,256,320]);for(let h of[-.8,.8]){let[d,u]=e.at(f+h,1.2);this.m.cyl(d,.7,u,.16,.95,P(["#e4572e","#2f6fae","#3f8f5f","#c04a8a"][(c+(h>0?1:0))%4]),7,"y",.13),this.m.ball(d,1.82,u,.1,.13,.1,Wn,Wn,7,5)}}e.man(-1.6,3.6,0,"#e8b53a",1.4),e.man(-.5,3.8,2,"#1f8a8a",-1.6),e.man(4,3.2,1,"#f0ece0",.3);for(let c=0;c<5;c++)e.car("bike",-n/2+1.5+c*1.3,3.6,.15)}jai(t){let e=this.m,n=this.W,s=t.x,r=t.z,o=P("#f0b51f"),a=P("#17181a"),l=P("#c98f74"),c=P("#f3efe8");e.cyl(s,0,r,5.9,.09,P("#b9a99c"),40),e.cyl(s,.09,r,5,.5,P("#b8876c"),32),e.cyl(s,.59,r,4.1,.06,P("#b79a55"),28),e.cyl(s,.65,r,2.3,.22,l,8),e.cyl(s,.87,r,1.75,.22,P("#9c5f49"),8);for(let u=0;u<44;u++){let p=u/44*6.283,m=u%2?o:a;e.box(s+Math.sin(p)*5.02,.06,r+Math.cos(p)*5.02,.72,.42,.3,m,p,1,.7)}for(let u=0;u<14;u++){let p=(u+.5)/14*6.283,m=4.5,g=Math.sin(p),x=Math.cos(p),_=s+g*m,S=r+x*m,M=Math.PI/14,w=s+Math.sin(p+M)*4.6,b=r+Math.cos(p+M)*4.6;e.box(_,.66,S,1.5,.82,.09,c,p),e.box(_+g*.06,.78,S+x*.06,1.15,.56,.03,P("#d9b8a6"),p),e.box(w,.55,b,.16,1.5,.16,a,p+M);for(let v of[1.62,1.86])e.box(_,v,S,2,.05,.05,a,p)}e.box(s,1.09,r,2,5.4,2,c,0,.66,.66),e.box(s,6.49,r,1.32,.5,1.32,c,0,.45,.45),e.cyl(s,6.99,r,.2,.16,c,8),e.ball(s,7.24,r,.17,.2,.17,c,c,8,6);for(let u=0;u<4;u++){let p=u*Math.PI/2,m=Math.sin(p),g=Math.cos(p);e.box(s+m*.985,1.35,r+g*.985,.92,.62,.06,P("#3a3230"),p);for(let x=0;x<4;x++)e.box(s+m*1.02,1.46+x*.11,r+g*1.02,.7-x%2*.16,.035,.04,P("#c9b27a"),p);e.cyl(s+m*.79,4.9,r+g*.79,.2,.07,P("#d8d0c2"),12,u%2?"x":"z")}let f=this.sign("\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","JAISTAMBH CHOWK","#0f8a63","#ffffff"),h=[];for(let u of new Set([...n.near(s,r,40)].map(p=>p[0])))if(u.o&&u.k<=2)for(let p=0;p<u.N-1;p++){let m=Math.hypot(u.x[p]-s,u.z[p]-r),g=Math.hypot(u.x[p+1]-s,u.z[p+1]-r);if((m-24)*(g-24)>=0)continue;let x=(24-m)/(g-m),_=Math.hypot(u.x[p+1]-u.x[p],u.z[p+1]-u.z[p]);h.push([u.x[p]+(u.x[p+1]-u.x[p])*x,u.z[p]+(u.z[p+1]-u.z[p])*x,(u.x[p+1]-u.x[p])/_,(u.z[p+1]-u.z[p])/_])}this.frames=0;let d=new Set;h.forEach((u,p)=>{if(d.has(p))return;let m=h.findIndex((w,b)=>b>p&&!d.has(b)&&u[2]*w[2]+u[3]*w[3]<-.7&&Math.hypot(u[0]-w[0],u[1]-w[1])<18);if(m<0)return;d.add(m),this.frames++;let g=(u[0]+h[m][0])/2,x=(u[1]+h[m][1])/2,_=Math.atan2(g-s,x-r),S=Math.cos(_),M=Math.sin(_);e.box(g,0,x,.5,5.6,.5,o,_),e.box(g,5.2,x,8.4,.16,.16,o,_),e.box(g,5.7,x,8.4,.16,.16,o,_),e.box(g,0,x,.9,.7,.9,a,_),n.solid(g,x,.45);for(let w of[-2.6,2.6]){let b=g+S*w,v=x-M*w;e.box(b,5.05,v,2.9,.95,.1,o,_);for(let y of[1,-1])this.pic(b+M*.07*y,5.12,v+S*.07*y,2.75,.8,y>0?_:_+Math.PI,[w>0==y>0?512:0,f[1],512,Ai])}})}clock(t){let e=this.m,[n,s]=t.tower,r=P("#a4452c"),o=this.faces;for(let[l,c,f,h]of[[0,5.2,.35,Wn],[.35,4.3,.35,Wn],[.7,3.4,1.2,r],[1.9,2.5,7.4,hr],[9.3,3,.3,r],[9.6,2.7,2.7,fr],[12.3,3.1,.3,r],[14.2,2.5,.22,r],[14.42,2.1,.9,hr]])e.box(n,l,s,c,f,c,h,0,l>14.3?.15:1,l>14.3?.15:1);for(let l of[-1,1])for(let c of[-1,1])e.box(n+l*.95,12.6,s+c*.95,.3,1.6,.3,hr),e.box(n+l*1.2,1.9,s+c*1.2,.28,7.4,.28,r);e.cyl(n,13,s,.55,.75,ja,12,"y",.28),e.ball(n,12.95,s,.13,.13,.13,Us,Us,6,4),e.cyl(n,15.3,s,.05,.7,ja,5);for(let l=0;l<4;l++){let c=l*Math.PI/2,f=Math.sin(c),h=Math.cos(c),d=(m,g,x)=>[n+f*x+h*m,10.95+g,s+h*x-f*m],u=[f,0,h],p=(m,g,x)=>{for(let _=0;_<24;_+=2){let S=w=>(_+w)/24*6.283,M=w=>d(Math.sin(S(w))*m,Math.cos(S(w))*m,g);e.quad(d(0,0,g),M(2),M(1),M(0),x,u)}};p(1.06,1.37,r),p(.93,1.39,P("#fffdf4"));for(let m=0;m<12;m++){let g=m/12*6.283,x=m%3?.78:.7,_=m%3?.02:.04,S=Math.sin(g),M=Math.cos(g);e.quad(d(S*x+M*-_,M*x+S*_,1.4),d(S*x+M*_,M*x-S*_,1.4),d(S*.88+M*_,M*.88-S*_,1.4),d(S*.88-M*_,M*.88+S*_,1.4),Us,u)}o.push([n+f*1.42,10.95,s+h*1.42,c])}let a=new yn(1,1).translate(0,.42,0);this.hands=new an(a,new tn({color:1380365,side:mn}),8),this.hands.frustumCulled=!1,this.W.scene.add(this.hands),this.o=new Oe,this.o.rotation.order="YXZ",this.min=-1}gate(t){let e=this.W,n=Math.sign(t.x),s=e.nearest(t.x,t.z,200,1),r=[...e.near(s.x,s.z,40)].map(([m,g])=>m!==s.e&&m.k<=1&&!m.br?e.proj(m,g,s.x,s.z):null).filter(Boolean).sort((m,g)=>m.d-g.d)[0]||s,o=(s.x+r.x)/2,a=(s.z+r.z)/2,l=s.dx,c=s.dz;l*n<0&&(l=-l,c=-c);let f=Math.atan2(-l,-c),h=Math.hypot(s.x-r.x,s.z-r.z)/2+5.4,d=(m,g)=>[o+Math.cos(f)*m-l*g,a-Math.sin(f)*m-c*g],u=this.m,p=(m,g,x,_,S,M,w,b=0)=>{let[v,y]=d(m,x);u.box(v,g,y,_,S,M,w,f+b)};t.x=o-l*6,t.z=a-c*6;{let[m,g]=d(5,36),x=e.nearest(m,g,40,1)||s;Object.assign(t,{rx:x.x,rz:x.z,dx:x.dx,dz:x.dz,e:x.e,w:x.e.w})}this.gateAt={x:o,z:a,dx:l,dz:c,half:h};for(let m of[-1,1]){p(m*h,0,0,1.6,9.2,1.6,hr),p(m*h,0,0,2,.9,2,Qa),p(m*h,9.2,0,2,.4,2,Qa);for(let g=1.6;g<26;g+=2.4){p(m*(h+g),0,0,.12,2.6,.12,gn),p(m*(h+g+1.2),2.4,0,2.4,.08,.06,gn),p(m*(h+g+1.2),.5,0,2.4,.08,.06,gn);for(let x=.3;x<2.4;x+=.4)p(m*(h+g+x),.5,0,.03,1.9,.03,gn)}}p(0,7.4,0,h*2,1.8,1.1,hr),p(0,9.2,0,h*2+1.4,.3,1.5,Qa);{let[m,g]=d(0,.58),x=Math.min(17,h*2-3);this.pic(m,7.5,g,x,1.6,f,this.sign(...e.reg.gate,"#0b5a3c","#ffffff"));let[_,S]=d(0,.2);u.box(_,5.9,S,7,1.1,.16,Nh,f);let[M,w]=d(0,.3);this.pic(M,5.98,w,6.8,.92,f,this.sign("\u091A\u0932\u0935, \u0930\u0926\u094D\u0926\u093E \u0916\u0941\u0932 \u0917\u0947 \u0939\u0947","DRIVE THROUGH","#1f7a46","#ffffff"));for(let b of[-3,3])p(b,6.9,.2,.08,.6,.08,Us)}for(let m of[-1,1]){let g=h-.9;p(m*(h-1),0,1.4,.5,1.25,.5,Us);for(let x=0;x<10;x++)p(m*(h-1-x*.1),1.1+x*g/11,1.4,.16,g/11,.1,x%2?Qa:fr)}{let m=h+5,[g,x]=d(m,4);u.box(g,0,x,2.6,2.6,2.4,P("#3f6f9a"),f),u.box(g,2.6,x,3.2,.16,3,fr,f);let[_,S]=d(m,5.23);u.box(_,1.1,S,1.7,1.1,.06,ur,f),e.solid(g,x,1.7),this.folk.push({x:d(h+2.6,4)[0],z:d(h+2.6,4)[1],k:0,c:"#b59a62",h:f,ph:1,sv:0,talk:1,jump:0},{x:d(-h-1.8,3)[0],z:d(-h-1.8,3)[1],k:0,c:"#b59a62",h:f-.5,ph:3,sv:0,talk:1,jump:0})}for(let m=-h-26;m<=h+26;m+=.9)if(Math.abs(m)>h-.5){let[g,x]=d(m,0);e.solid(g,x,.6,"gate")}}lot(t,e,n){let s=this.W,r=t.x,o=t.z;for(let a=0;a<600;a+=9)for(let l=0;l<Math.max(1,a/6);l++){let c=l/Math.max(1,a/6)*6.283,f=r+Math.sin(c)*a,h=o+Math.cos(c)*a,d=s.dry(f,h,34,5);if(!d||d.e.k<3||d.d<14)continue;let u=Math.atan2(d.x-f,d.z-h),p=Math.cos(u),m=Math.sin(u),g=!0;for(let x=-e/2-2;x<=e/2+2&&g;x+=3)for(let _=-n-2;_<=9;_+=3){let S=f+p*x+m*_,M=h-m*x+p*_,w=s.nearest(S,M,16);if(s.hit(S,M,1.6)||w&&w.d<w.e.w/2+1||s.inWater(S,M)){g=!1;break}}if(g)return t.x=f,t.z=h,t}return t}home(t,e,n,s=0){let r=this.W,[o,a]=r.at(e,n),l=this.lot({id:"home_"+t,k:t,two:s,x:o,z:a},15,13),c=r.dry(l.x,l.z,60,5)||r.nearest(l.x,l.z,200),f=this.frame(l,l.x,l.z,Math.atan2(c.x-l.x,c.z-l.z),12,c),h=(...w)=>f.box(...w),d=this.m,u=(w,b,v)=>{let[y,A]=f.at(w,b);d.cyl(y,0,A,.2,.34,pd,8,"y",.27),d.ball(y,.55,A,.34,.32,.34,P(v),P("#4f7a2c"),7,5)};for(let w=-4.5;w<6;w+=3)for(let b=-9;b<0;b+=3){let[v,y]=f.at(w,b);r.solid(v,y,2.2)}if(s){let w=t==="m",b=P(w?"#f1e6c8":"#e4def2"),v=P(w?"#3f7a56":"#6f5aa8");h(0,0,-5.4,13.2,.4,11,Wn),h(0,.4,-6.2,12,3.3,8.8,b),h(0,.4,-6.2,12.1,.55,8.9,v),h(0,3.7,-6,12.8,.28,9.8,Mn);for(let y of[-1,1])h(y*6.2,3.98,-6,.2,.65,9.6,b);for(let y of[-1.25,-10.75])h(0,3.98,y,12.6,.65,.2,b);h(0,4.6,-1.25,12.7,.1,.3,v),h(0,3.2,-.3,5,.22,3,v);for(let y of[-2.2,2.2])h(y,.4,.9,.34,2.8,.34,Mn),h(y,.4,.9,.5,.5,.5,v);h(0,.4,-1.76,1.4,2.4,.1,P("#6b3a22"));for(let y of[-.8,.8])h(y,.4,-1.76,.16,2.4,.12,v);for(let y of[-4.1,4.1]){h(y,1.3,-1.77,2.3,1.6,.1,Mn),h(y,1.4,-1.73,2,1.4,.1,ur,!0),h(y,2.98,-1.4,2.8,.12,.8,v);for(let A=-3;A<4;A++)h(y+A*.3,1.4,-1.66,.03,1.4,.03,gn)}for(let y=0;y<8;y++)h(6.9,0,-2.2-y*.8,1.3,.45+y*.47,.8,Mn);{let[y,A]=f.at(-3.4,-8);d.cyl(y,3.98,A,.75,1.3,P("#1d1f22"),12),d.cyl(y,5.28,A,.75,.25,P("#1d1f22"),12,"y",.3)}u(-3.2,.6,w?"#f0b51f":"#e23d6d"),u(3.2,.6,w?"#d9482b":"#f2c14e"),u(-5.4,1,"#ffffff"),u(5.4,1,"#ffffff"),f.car("bike",3.6,3.2,1.2);{let[y,A]=f.at(-4.6,3.2);d.cyl(y,0,A,.16,2,P("#6b4a30"),7,"y",.11),d.ball(y,2.9,A,1.3,1.15,1.3,P("#7fae45"),P("#3f6a28"),9,6),r.solid(y,A,.5)}}else if(t==="m"){let w=P("#7fb7dc"),b=P("#3f6f9a"),v=P("#a8512f");h(0,0,-5.6,13.6,.5,11.6,Wn),h(0,.5,-6.6,12,3.1,8.8,w),h(0,.5,-6.6,12.1,.7,8.9,b),h(0,3.5,-5.7,14,2.5,12,v,0,.96,.05),h(0,5.9,-5.7,13.5,.18,.5,P("#8a3f24"));for(let y=-6.5;y<6.6;y+=.65)h(y,3.44,.28,.5,.14,.3,P("#c0633c"));for(let y of[-6,-2,2,6])h(y,.5,-.5,.28,3,.28,gn);h(0,.5,-2.16,1.3,2.3,.1,P("#5a3c26"));for(let y of[-3.9,3.9])h(y,1.4,-2.16,1.7,1.3,.1,gn),h(y,1.5,-2.12,1.4,1.1,.1,ur,!0);h(0,0,.6,2.4,.25,1,Wn);{let[y,A]=f.at(4.6,3.6);d.box(y,0,A,1,.3,1,b,f.a),d.box(y,.3,A,.62,.8,.62,Mn,f.a,.85,.85),d.ball(y,1.4,A,.34,.42,.34,P("#6f9a3a"),P("#3f5e25"),7,5),r.solid(y,A,.6)}{let y=P("#7a5232");for(let[A,T]of[[-5.6,2.4],[-3.7,2.4],[-5.6,3.4],[-3.7,3.4]])h(A,0,T,.09,.5,.09,y);h(-4.65,.42,2.9,2,.08,1.1,P("#d9c9a0"))}f.car("bike",2.4,2.6,1.3),u(-1.7,1,"#d9482b"),u(1.7,1,"#f0b51f")}else{let w=P("#f0b7c4"),b=P("#b3476a");h(0,0,-5,11.4,.4,9.6,Wn),h(0,.4,-5.2,10.4,6.6,8.6,w),h(0,3.6,-5,10.8,.25,9.2,Mn),h(0,7,-5.2,10.9,.25,9.1,b);for(let v of[-1,1])h(v*5.3,7.25,-5.2,.2,.7,8.9,Mn);h(0,7.25,-.8,10.6,.7,.2,Mn),h(3,7.25,-7,3,2.2,3,w),h(3,9.45,-7,3.4,.2,3.4,b),h(-3,7.6,-7,1.3,1.1,1.3,P("#1d1f22")),h(-2.6,3.7,0,4.6,.18,1.9,Mn),h(-2.6,4.6,.9,4.6,.08,.08,gn);for(let v=-4.8;v<-.3;v+=.3)h(v,3.85,.9,.04,.8,.04,gn);for(let v of[-4.7,-.5])h(v,.4,.75,.24,3.3,.24,Mn);h(-2.6,.4,-.86,1.3,2.3,.1,P("#6b3a22")),h(-2.6,3.85,-.86,1.6,2.2,.1,ur,!0);for(let v of[1.3,4.6])h(2.7,v-.1,-.88,2.3,1.6,.1,Mn),h(2.7,v,-.84,2,1.4,.1,ur,!0),h(2.7,v+1.55,-.5,2.7,.12,.9,b);{let v=P("#c9302c");for(let T of[-1,1])h(4.3+T*1.1,0,3,.1,2.2,.1,v);h(4.3,2.2,3,2.4,.1,.1,v);for(let T of[-1,1])h(4.3+T*.6,.6,3,.03,1.6,.03,gn);h(4.3,.55,3,1.4,.08,.5,P("#8a5a34"));let[y,A]=f.at(4.3,3);r.solid(y,A,1)}{let[v,y]=f.at(-2.6,3.4);["#ffffff","#e23d6d","#f2c14e","#2f9e6a","#ffffff"].forEach((A,T)=>d.cyl(v,.02+T*.012,y,1.25-T*.25,.012,P(A),14))}u(-4.9,1.8,"#e23d6d"),u(-.4,1.8,"#f2c14e"),u(1.4,.9,"#e23d6d"),f.car("bike",1.6,3.2,1.2)}for(let w of[-1,1]){h(w*4.7,0,6.2,5.6,1,.22,t==="m"?hr:Mn),h(w*1.8,0,6.2,.5,1.7,.5,P(s?t==="m"?"#3f7a56":"#6f5aa8":t==="m"?"#3f6f9a":"#b3476a"));for(let b of[2,3.6,5.2,6.8]){let[v,y]=f.at(w*b,6.2);r.solid(v,y,.7)}}let p=Dn(512,96,()=>{}),m=oi(p),[g,x]=f.at(s||t==="m"?0:2.7,s?1.3:t==="m"?.34:-.7),_=new jt(new yn(3.4,.64),new Ae({map:m,emissive:16777215,emissiveMap:m,emissiveIntensity:.25}));_.position.set(g,s?3.77:t==="m"?3.3:3.28,x),_.rotation.y=f.a,r.scene.add(_),s?h(0,3.42,1.24,3.6,.7,.08,gn):t==="m"?h(0,2.96,.28,3.6,.7,.08,gn):h(2.7,2.94,-.76,3.6,.7,.08,gn),l.sign=w=>{let b=p.getContext("2d");b.fillStyle=t==="m"?"#0f3d63":"#7a1f45",b.fillRect(0,0,512,96),b.fillStyle="#fff3cf",b.textAlign="center",b.textBaseline="middle";let v=58;do b.font=`700 ${v--}px ${en}`;while(v>16&&b.measureText(w+" \u0915\u0947 \u0918\u0930").width>480);b.fillText(w+" \u0915\u0947 \u0918\u0930",256,52),m.needsUpdate=!0};let[S,M]=f.at(0,4);return Object.assign(l,{hi:s?"\u0930\u093F\u0938\u093E\u0932\u0940 \u0915\u0947 \u0918\u0930":"\u0918\u0930",en:s?"Risali home":"Home",yx:S,yz:M,face:[f.nx,f.nz]}),r.open.push([S,M,11]),l}through(t){let e=this.gateAt,n=(t.x-e.x)*e.dx+(t.z-e.z)*e.dz,s=Math.abs((t.x-e.x)*e.dz-(t.z-e.z)*e.dx);return n>12&&n<60&&s<e.half}portal(t,e,n,s,r=1,o=null){let a=this.W,l=this.m,c={x:t.rx,z:t.rz,dx:t.dx,dz:t.dz,e:t.e},f=(t.x-c.x)*c.dz-(t.z-c.z)*c.dx>=0?1:-1,h=o?t.w+5:9*r,d=P(n),u=P(s),p=null;if(o){let y=c.dx*o[0]+c.dz*o[1]>0?1:-1,A=[-c.dz*y,c.dx*y];[c.dx,c.dz]=A,p=[c.x,c.z,1]}else t:for(let y of[f,-f])for(let A=0;A<90;A+=4)for(let T of[1,-1])for(let I=t.w/2+3.6;I<t.w/2+12;I+=2){let N=c.x+c.dz*I*y+c.dx*A*T,D=c.z-c.dx*I*y+c.dz*A*T,U=!0;for(let $=-h/2-1;$<=h/2+1&&U;$+=1.5)for(let X of[0,1.6]){let H=N+c.dx*$+c.dz*X*y,F=D+c.dz*$-c.dx*X*y,O=a.nearest(H,F,14);if(a.hit(H,F,.8)||O&&O.d<O.e.w/2+1||a.inWater(H,F)){U=!1;break}}if(U){p=[N,D,y];break t}}if(!p)return;let[m,g,x]=p,_=Math.atan2(-c.dz*x,c.dx*x),S=Math.cos(_),M=Math.sin(_),w=(y,A)=>[m+S*y+M*A,g-M*y+S*A],b=(y,A,T,I,N,D,U,...$)=>{let[X,H]=w(y,T);l.box(X,A,H,I,N,D,U,_,...$)},v=5.4*r;for(let y of[-1,1]){b(y*h/2,0,0,1.5*r,v,1.5*r,d),b(y*h/2,0,0,1.8*r,.8,1.8*r,u),b(y*h/2,v,0,1.8*r,.35,1.8*r,u),b(y*h/2,v+.35,0,1.2*r,.9,1.2*r,d,.3,.3),o||b(y*h*.27,0,-.1,.08,1.9,h*.42,gn);let[A,T]=w(y*h/2,0);a.solid(A,T,1.1*r);for(let D=0;D<4;D++)b(y*(h/2+1.6+D*1.7),0,0,1.7,1.7,.3,D%2?d:Mn);let[I,N]=w(y*(h/2+4.2),0);for(let D of[-2.4,-.8,.8,2.4]){let[U,$]=w(y*(h/2+4.2)+D,0);a.solid(U,$,.6)}}b(0,v-1.7*r,0,h,1.7*r,1,u),b(0,v,0,h+1,.3,1.4,d);for(let y of[1,-1]){let[A,T]=w(0,.53*y);this.pic(A,v-1.45*r,T,h-1.7*r,Math.min(1.2*r,(h-1.7*r)*.14),y>0?_:_+Math.PI,e)}this.folk.push({x:w(h/2+1.4,1.6)[0],z:w(h/2+1.4,1.6)[1],k:0,c:"#8a7a4a",h:_,ph:2,sv:0,talk:1,jump:0}),t.x=m,t.z=g,t.face=[-c.dz*x,c.dx*x],a.open.push([m-c.dz*x*5,g+c.dx*x*5,13])}block(t,{w:e=44,d:n=13,floors:s=3,wall:r="#efe6d2",trim:o="#14407a",sign:a,far:l=70}){if(!t.face)return;let c=this.W,f=this.m,[h,d]=t.face,u=Math.atan2(h,d),p=Math.cos(u),m=Math.sin(u),g=s*3.4+.8,x=P(r),_=P(o),S=null;t:for(let I=16;I<l;I+=3)for(let N of[0,6,-6,12,-12,20,-20,30,-30]){let D=t.x-h*I+p*N,U=t.z-d*I-m*N,$=!0;for(let X=-e/2;X<=e/2&&$;X+=4)for(let H of[-n/2-1,0,n/2+3]){let F=D+p*X+m*H,O=U-m*X+p*H,W=c.nearest(F,O,16);if(c.hit(F,O,1.5)||W&&W.d<W.e.w/2+2||c.inWater(F,O)){$=!1;break}}if($){S=[D,U];break t}}if(!S)return;let[M,w]=S,b=(I,N)=>[M+p*I+m*N,w-m*I+p*N],v=(I,N,D,U,$,X,H,F)=>{let[O,W]=b(I,D);(F?this.g:f).box(O,N,W,U,$,X,H,u)},y=n/2;v(0,0,0,e,g,n,x),v(0,0,.1,e+.5,.7,n+.8,_),v(0,g,0,e+.8,.4,n+.8,_);for(let I=1;I<s;I++)v(0,I*3.4+.5,.1,e+.1,.3,n+.7,_);for(let I=0;I<s;I++)for(let N=-e/2+2.6;N<e/2-1;N+=3.4)if(Math.abs(N)>4)for(let D of[1,-1])v(N,I*3.4+1.5,D*(y+.02),2.2,1.5,.08,gn),v(N,I*3.4+1.6,D*(y+.05),2,1.3,.08,ur,!0),v(N,I*3.4+3.05,D*(y+.3),2.6,.1,.7,x);v(0,0,y+1,8,g+1.8,2.4,x),v(0,g+1.8,y+1,8.6,.4,3,_);for(let I=1;I<s;I++)v(0,I*3.4+1.2,y+2.22,5.4,2,.1,ur,!0);v(0,.3,y+2.22,3.6,2.6,.1,Us),v(0,3.2,y+3.4,7,.3,4,_);for(let I of[-3,3])v(I,0,y+5,.35,3.2,.35,x);if(a){let[I,N]=b(0,y+2.26);this.pic(I,g+.3,N,7.8,.95,u,a)}for(let I=-e/2+2;I<e/2;I+=3.6)for(let N of[-y+2,y-2]){let[D,U]=b(I,N);c.solid(D,U,2.3)}let[A,T]=b(e/2-5,y+6);f.cyl(A,0,T,.06,8,Wn,6);for(let I=0;I<3;I++)f.box(A+.75,7.6-I*.33,T,1.5,.33,.03,[P("#e8751a"),Mn,P("#1f7a3d")][I]);t.block=S}statue(t){let e=this.W,n=this.m,s=t.x,r=t.z,o=Math.atan2(t.rx-s,t.rz-r),a=new te,l=P("#c79a52");n.cyl(s,0,r,13,.55,P("#c9b79a"),32),n.cyl(s,.55,r,12.2,.1,P("#7a9a48"),32),n.cyl(s,.5,r,8.4,.5,Wn,28),n.cyl(s,1,r,7.2,.45,pd,28),n.box(s,1.45,r,9,2.2,7.4,cM,o,.94,.94),n.box(s,3.6,r,8.9,.35,7.3,Mn,o),e.solid(s,r,12.6);let c=(w,b,v,y,A,T,I=$i,N=xs,D=18,U=12)=>a.ball(w,b,v,y,A,T,I,N,D,U),f=3.95;c(0,f+.85,.1,3.5,.95,2.3);for(let w of[-1,1]){c(w*2.35,f+.95,.55,1.55,.85,1.35),c(w*.95,f+.62,1.75,1.75,.55,.75,l,xs);{let b=[[1.55,5.15,0,.78],[1.8,4.75,.02,.74],[1.98,4.3,.06,.68],[2.08,3.85,.12,.62],[2.12,3.4,.22,.58],[2.06,2.95,.4,.55],[1.86,2.55,.72,.52],[1.55,2.25,1.05,.47],[1.2,2.05,1.32,.42],[.85,1.92,1.5,.36]];for(let v=0;v<b.length-1;v++)for(let y=0;y<1;y+=.25){let[A,T,I,N]=b[v].map((D,U)=>D+(b[v+1][U]-D)*y);c(w*A,f+T,I,N,N,N,$i,$i,11,7)}}}a.loft([[-1.15,[[1.3,f+.8],[1.65,f+3],[1.75,f+5],[.7,f+6.1]]],[-.5,[[1.7,f+.7],[1.95,f+3],[2.15,f+5],[.8,f+6.35]]],[.55,[[1.65,f+.7],[1.85,f+3],[2.05,f+4.9],[.75,f+6.2]]],[1.2,[[1.1,f+.9],[1.3,f+3],[1.45,f+4.7],[.5,f+5.8]]]],$i),c(0,f+1.75,1.6,1.05,.32,.6,l,xs),a.cyl(0,f+5.9,.05,.62,.9,l,14,"y",.55),c(0,f+7.6,.12,.92,1.22,1.02,l,$i,20,14),c(0,f+7.05,.45,.68,.6,.62,l,$i),c(0,f+7.45,1.12,.15,.3,.2,l,$i,10,8);for(let w of[-1,1])c(w*.9,f+7.5,.05,.13,.3,.2,l,$i,8,6),c(w*.36,f+7.7,.98,.2,.09,.12,xs,xs,8,6),a.box(w*.36,f+7.88,1,.42,.07,.14,xs);a.box(0,f+6.98,1.03,.42,.07,.1,xs),c(0,f+8.35,0,1.18,.62,1.22,$i,xs,20,10),c(0,f+8.75,-.05,1,.5,1.05,l,xs,20,10),c(.55,f+8.45,.75,.5,.32,.5,l,xs,10,8),a.box(1.05,f+6.6,-.35,.3,2.6,.5,$i,0,.8,.7);for(let[w,b,v]of[[.62,4.95,0],[.36,4.4,1],[.08,3.85,2],[-.2,3.3,3],[-.48,2.75,4]])c(w,f+b,1.32+v*.05,.34,.5,.14,l,$i,10,6);let h=n.p.length/3,d=Math.cos(o),u=Math.sin(o),p=.985;for(let w=0;w<a.p.length;w+=3){let b=a.p[w]*p,v=a.p[w+2]*p;n.p.push(s+b*d+v*u,a.p[w+1],r-b*u+v*d),n.n.push(a.n[w]*d+a.n[w+2]*u,a.n[w+1],-a.n[w]*u+a.n[w+2]*d),n.c.push(a.c[w],a.c[w+1],a.c[w+2])}for(let w of a.i)n.i.push(w+h);for(let w=0;w<40;w++){let b=w/40*6.283;n.cyl(s+Math.sin(b)*12.4,.6,r+Math.cos(b)*12.4,.05,.95,Mn,5),n.box(s+Math.sin(b)*12.4,1.5,r+Math.cos(b)*12.4,1.96,.07,.07,gn,b),w%5===0&&this.g.ball(s+Math.sin(b)*9,1.15,r+Math.cos(b)*9,.26,.22,.26,Oo,Oo,7,5)}for(let w=0;w<10;w++){let b=w/10*6.283+.3;n.ball(s+Math.sin(b)*10.6,1.1,r+Math.cos(b)*10.6,.8,.7,.8,P("#6f9a3a"),P("#3f5e25"),7,5)}let m=this.sign("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926","SWAMI VIVEKANANDA","#5a2a16","#ffe7b0");this.pic(s+u*3.67,2,r+d*3.67,6.6,1,o,m);let g=e.nearest(s,r,260)||{x:t.rx,z:t.rz},x=Math.hypot(g.x-s,g.z-r),_=(g.x-s)/x,S=(g.z-r)/x,M=13;for(;M<x-3&&(e.inWater(s+_*M,r+S*M)||M<16);)M+=1;for(let w=12;w<M+1;w+=3){let b=s+_*(w+1.5),v=r+S*(w+1.5),y=Math.atan2(_,S);n.box(b,.55,v,2.6,.22,3.05,Wn,y);for(let A of[-1,1])n.box(b+S*1.25*A,.75,v-_*1.25*A,.06,.9,3.05,pd,y),n.cyl(b+S*1.1*A,-.2,v-_*1.1*A,.14,.8,Wn,6);e.solid(b,v,1.2)}}temple(t){let e=this.W,n=this.m,s=t.x,r=t.z;for(let u=0;u<300;u++){let p=u*.7,m=u*.16,g=t.x+Math.sin(p)*m,x=t.z+Math.cos(p)*m,_=!0;for(let S=0;S<12&&_;S++)e.free(g+Math.sin(S*.524)*11,x+Math.cos(S*.524)*11,1,1)||(_=!1);if(_&&e.free(g,x,5,3)){s=g,r=x;break}}let o=Math.atan2(t.rx-s,t.rz-r),a=Math.cos(o),l=Math.sin(o),c=(u,p,m,g,x,_,S,...M)=>n.box(s+a*u+l*m,p,r-l*u+a*m,g,x,_,S,o,...M),f=P("#f0dcc0"),h=P("#d9a07a");c(0,0,0,20,.5,22,Wn),c(0,.5,0,18,.5,20,f),c(0,1,0,16.4,.4,18.4,h);let d=(u,p,m,g)=>{let x=1.4,_=9;c(u,x,p,m,g*.28,m,f),x+=g*.28;for(let w=0;w<_;w++){let b=1-(w/_)**1.7*.8,v=1-((w+1)/_)**1.7*.8,y=g*.62/_;c(u,x,p,m*b,y,m*b,w%2?f:Mn,v/b,v/b),c(u,x,p,m*b*.5,y,m*b*1.1,h,v/b,v/b),c(u,x,p,m*b*1.1,y,m*b*.5,h,v/b,v/b),x+=y}let S=s+a*u+l*p,M=r-l*u+a*p;n.ball(S,x+.3,M,m*.17,m*.1,m*.17,ja,ja,12,6),n.cyl(S,x+.4,M,.12,g*.12,ja,6),n.box(S+.7,x+g*.1,M,1.4,.8,.05,P("#e8751a"),0,.4)};d(0,-4,6.6,21),d(-5.6,-5,3.4,11),d(5.6,-5,3.4,11),c(0,1.4,4.4,11,4.4,8.4,f),c(0,5.8,4.4,12,.4,9.4,h),c(0,6.2,4.4,9,2.4,7,Mn,.3,.3);for(let u of[-5,-2.6,2.6,5])n.cyl(s+a*u+l*9,1.4,r-l*u+a*9,.32,4.2,Mn,10);this.g.box(s+l*8.62,1.6,r+a*8.62,2.6,3,.1,Oo,o);for(let u=0;u<4;u++)c(0,0,10.4+u*.5,7,1.4-u*.35,.5,Wn);this.pic(s+l*9.14,5.05,r+a*9.14,7,.7,o,this.sign("\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","SHREE RAM MANDIR","#8a2a16","#ffe7b0"));for(let u of[-6,0,6])for(let p of[-6,0,6])e.solid(s+a*u+l*p,r-l*u+a*p,4.4);t.x=s,t.z=r}works(t){let e=this.W,n=this.m,s=t.x-t.face[0]*230,r=t.z-t.face[1]*230,o=Math.atan2(t.rx-s,t.rz-r),a=Math.cos(o),l=Math.sin(o),c=230/Math.hypot(s-t.rx,r-t.rz),f=t.rx+(s-t.rx)*c,h=t.rz+(r-t.rz)*c,d=(x,_)=>[f+a*x+l*_,h-l*x+a*_],u=P("#c0392b"),p=P("#8a5a44"),m=P("#8d9499"),g=(x,_,S,M)=>{let[w,b]=d(x,_);for(let v=0;v<12&&(e.nearest(w,b,S+6)?.d??99)<S+5;v++)[w,b]=d(x+(v%2?1:-1)*(v+1)*5,_-v*4);M(w,b),e.hit(w,b,S)||e.solid(w,b,S)};for(let[x,_,S]of[[-70,0,95],[-38,-30,80],[30,-20,110],[85,10,85]])g(x,_,4.5,(M,w)=>{for(let b=0;b<6;b++)n.cyl(M,S*b/6,w,4.2-b*.4,S/6,b>2&&b%2?u:Mn,14,"y",3.8-b*.4)});for(let x of[-10,55])g(x,20,9,(_,S)=>{n.cyl(_,0,S,8,14,p,16,"y",6.5),n.cyl(_,14,S,6.5,16,m,16,"y",4.2),n.cyl(_,30,S,3,8,p,12);for(let M=0;M<3;M++)n.cyl(_+12,0,S-9+M*9,3.2,26,m,14);n.box(_+6,27,S,16,1.6,2.4,p,o),n.box(_-9,0,S,3,36,3,m,o)});for(let x of[-110,125])g(x,0,16,(_,S)=>{n.cyl(_,0,S,15,18,P("#a9b0ad"),24),n.ball(_,18,S,15,4,15,P("#b9c0bd"),m,24,6)})}update(t){let e=Jt.night.value;this.pane.emissiveIntensity=e*.8,this.ink.emissiveIntensity=.3+e*.45;let n=new Date(Date.now()+198e5),s=n.getUTCMinutes();if(s===this.min||!this.hands)return;this.min=s;let r=n.getUTCHours()%12+s/60;this.faces.forEach(([o,a,l,c],f)=>{[[r/12,.52,.09],[s/60,.76,.06]].forEach(([h,d,u],p)=>{let m=this.o;m.position.set(o+Math.sin(c)*p*.01,a,l+Math.cos(c)*p*.01),m.rotation.set(0,c,-h*6.283),m.scale.set(u,d,1),m.updateMatrix(),this.hands.setMatrixAt(f*2+p,m.matrix)})}),this.hands.instanceMatrix.needsUpdate=!0}};var md=3.3,Um=3.2,Ve=25,Xn=8,zm=[.15,.14,.125,.11,.095,.08],gd=["#f3ead8","#efe0bd","#f0cfae","#e8b99a","#d9a27a","#f2d98c","#cfe0cf","#b9d4c4","#c5dbe6","#a9c6da","#e7c4cb","#f7f4ec","#f7f4ec","#d8cfc2","#dfb7a0","#e9d3b0"].map(P),fM=(i,t,e,n)=>i.cyl(t,0,e,.13,6,n,6),dr=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],xd=class{constructor(t,e,n,s,r,o,a,l,c,f){this.id=e,this.a=n,this.b=s,this.k=r&7,this.w=o,this.o=r>>3&1,this.n=a,this.N=l,this.br=!!(r&16),this.len=0,this.shut=0,this.sg=null,this.R=t,this.p=c,this.h=f,this._x=this._z=this._y=this._s=null}get x(){return this._x||this.un()._x}get z(){return this._z||this.un()._z}get y(){return this._y||this.un()._y}get s(){return this._s||this.un()._s}trace(t,e,n){let{R:s,p:r}=this,o=s.nx[this.a]+s.dx[r],a=s.nz[this.a]+s.dz[r];t.moveTo(e(o/5),n(a/5));for(let l=1;l<this.N;l++)o+=s.dx[r+l],a+=s.dz[r+l],t.lineTo(e(o/5),n(a/5))}un(){let{R:t,N:e,p:n}=this,s=new Float32Array(e),r=new Float32Array(e),o=new Float32Array(e),a=new Float32Array(e),l=t.nx[this.a],c=t.nz[this.a];for(let f=0;f<e;f++)l+=t.dx[n+f],c+=t.dz[n+f],s[f]=l/5,r[f]=c/5,this.br&&(o[f]=t.h[this.h+f]/10),f&&(a[f]=a[f-1]+Math.hypot(s[f]-s[f-1],r[f]-r[f-1]));return this._x=s,this._z=r,this._y=o,this._s=a,this.len=a[e-1],this}},Fh=class i{constructor(t,e,n,s,r,o){Object.assign(this,{map:t,scene:s,q:r,reg:o,hx:t.hx,hz:t.hz,chunks:new Map,items:{},tiles:[],open:[],parked:[],solids:new Map,queue:[]}),this.readRoads(n),this.readBuildings(e),this.water=t.water.flatMap(([a,l])=>l.map(c=>{let f=c.map(m=>m.map(g=>g/5)),h=1e9,d=-1e9,u=1e9,p=-1e9;for(let m=0;m<f[0].length;m+=2)h=Math.min(h,f[0][m]),d=Math.max(d,f[0][m]),u=Math.min(u,f[0][m+1]),p=Math.max(p,f[0][m+1]);return{n:a,r:f,x0:h,x1:d,z0:u,z1:p}})),this.green=t.green.flatMap(([a,l,c])=>c.map(f=>({k:a,r:f.map(h=>h.map(d=>d/5))}))),this.fac=ad(r.tex?gm(r.tex):null,!0,r.tex>200),this.leaf=r.leaf?Mm():null,this.road=ad(r.tex?xm(r.tex>256?512:256):null),this.plain=ds(new Ae({vertexColors:!0})),this.still=ym(ds(new Ae({vertexColors:!0}))),this.shiny=r.shine?ds(new Ur({vertexColors:!0,roughness:.36,metalness:.12,envMapIntensity:.8}),{glow:!0}):ds(new Ae({vertexColors:!0}),{glow:!0}),this.wire=new bo({color:1776413,transparent:!0,opacity:.75}),this.group=new wn,s.add(this.group),this.fixed(),this.instancers(),this.landmarks()}at(t,e){let n=this.map;return[(t-n.lon0)*n.kx,-(e-n.lat0)*n.kz]}readRoads(t){let e=this.map,n=new Uint32Array(t,0,4),[s,r,o]=n,a=16,l=(w,b)=>{let v=new w(t,a,b);return a+=v.byteLength,v},c=l(Int32Array,s),f=l(Int32Array,s),h=l(Uint16Array,r),d=l(Uint16Array,r),u=l(Uint16Array,r),p=this.raw={dx:l(Int16Array,o),dz:l(Int16Array,o),nx:c,nz:f},m=l(Uint8Array,r),g=l(Uint8Array,r),x=l(Uint8Array,r);p.h=new Uint8Array(t,a),this.nodes=new Array(s);for(let w=0;w<s;w++)this.nodes[w]={x:c[w]/5,z:f[w]/5,e:[],w:0};this.segs=new Map,this.segT=new Map,this.segD=new Set,this.edges=new Array(r);let _=Ve*Xn,S=0,M=0;for(let w=0;w<r;w++){let b=this.edges[w]=new xd(p,w,h[w],d[w],m[w],g[w]/10,e.names[u[w]],x[w],S,M),v=b.w/2+2,y=c[b.a]+p.dx[S],A=f[b.a]+p.dz[S],T=0,I=null;for(let N=1;N<b.N;N++){let D=y+p.dx[S+N],U=A+p.dz[S+N];T+=Math.hypot(D-y,U-A);let $=Math.floor((Math.min(y,D)/5-v)/_),X=Math.floor((Math.max(y,D)/5+v)/_),H=Math.floor((Math.min(A,U)/5-v)/_),F=Math.floor((Math.max(A,U)/5+v)/_);for(let O=$;O<=X;O++)for(let W=H;W<=F;W++){let tt=O*4096+W;if(tt===I&&$===X&&H===F)continue;I=tt;let nt=this.segT.get(tt);nt||this.segT.set(tt,nt=[]),nt[nt.length-1]!==w&&!(nt.length>1&&nt.indexOf(w,Math.max(0,nt.length-12))>=0)&&nt.push(w)}y=D,A=U}b.len=T/5,S+=b.N,b.br&&(M+=b.N),this.nodes[b.a].e.push(b),b.b!==b.a&&this.nodes[b.b].e.push(b);for(let N of[b.a,b.b])this.nodes[N].w=Math.max(this.nodes[N].w,b.w)}}seg(t,e){let n=Math.floor(t/Xn),s=Math.floor(e/Xn),r=n*4096+s,o=this.segT.get(r);if(o&&!this.segD.has(r)){this.segD.add(r);let a=n*Xn,l=s*Xn;for(let c of o){let f=this.edges[c],h=f.w/2+2,{x:d,z:u}=f;for(let p=0;p<f.N-1;p++){let m=Math.max(a,Math.floor((Math.min(d[p],d[p+1])-h)/Ve)),g=Math.min(a+Xn-1,Math.floor((Math.max(d[p],d[p+1])+h)/Ve)),x=Math.max(l,Math.floor((Math.min(u[p],u[p+1])-h)/Ve)),_=Math.min(l+Xn-1,Math.floor((Math.max(u[p],u[p+1])+h)/Ve));for(let S=m;S<=g;S++)for(let M=x;M<=_;M++){let w=S*4096+M,b=this.segs.get(w);b||this.segs.set(w,b=[]),b.push(f,p)}}}}return this.segs.get(t*4096+e)}within(t,e,n,s){let r=new Set,o=Ve*Xn;for(let a=Math.floor(t/o);a<=Math.floor(n/o);a++)for(let l=Math.floor(e/o);l<=Math.floor(s/o);l++)for(let c of this.segT.get(a*4096+l)||[])r.add(this.edges[c]);return r}*near(t,e,n){let s=new Set;for(let r=Math.floor((t-n)/Ve);r<=Math.floor((t+n)/Ve);r++)for(let o=Math.floor((e-n)/Ve);o<=Math.floor((e+n)/Ve);o++){let a=this.seg(r,o);if(a)for(let l=0;l<a.length;l+=2){let c=a[l].id*512+a[l+1];s.has(c)||(s.add(c),yield[a[l],a[l+1]])}}}proj(t,e,n,s){let r=t.x[e],o=t.z[e],a=t.x[e+1]-r,l=t.z[e+1]-o,c=a*a+l*l||1e-6,f=Math.max(0,Math.min(1,((n-r)*a+(s-o)*l)/c)),h=r+a*f,d=o+l*f,u=Math.sqrt(c);return{e:t,i:e,t:f,x:h,z:d,d:Math.hypot(n-h,s-d),dx:a/u,dz:l/u,y:t.y[e]+(t.y[e+1]-t.y[e])*f,s:t.s[e]+u*f}}nearest(t,e,n=40,s=9,r=null){let o=null;for(let[a,l]of this.near(t,e,n)){if(a.k>s)continue;let c=this.proj(a,l,t,e);if(r!==null&&Math.abs(c.y-r)>2.2)continue;let f=c.d-a.w*.3;c.d<n&&(!o||f<o.sc)&&(c.sc=f,o=c)}return o}height(t,e,n){let s=0,r=this.seg(Math.floor(t/Ve),Math.floor(e/Ve));if(r){for(let o=0;o<r.length;o+=2)if(r[o].br){let a=this.proj(r[o],r[o+1],t,e);a.d<r[o].w/2+.7&&a.y<n+1.5&&a.y>s&&(s=a.y)}}return s}dry(t,e,n,s){let r=null;for(let[o,a]of this.near(t,e,n)){if(o.k>s||o.br)continue;let l=this.proj(o,a,t,e);l.d<n&&(!r||l.d<r.d)&&!this.inWater(l.x,l.z)&&(r=l)}return r}readBuildings(t){let e=this.map,n=new Uint8Array(t),s=new DataView(t).getUint32(0,!0),r=e.nx*e.nz;this.start=new Uint32Array(r+1);let o=new DataView(t,4);for(let c=0;c<r;c++)this.start[c+1]=this.start[c]+o.getUint16(c*2,!0);let a=4+r*2,l=this.b={n:s,x:new Float32Array(s),z:new Float32Array(s),w:new Float32Array(s),d:new Float32Array(s),c:new Float32Array(s),s:new Float32Array(s),f:new Uint8Array(s),k:new Uint8Array(s)};for(let c=0;c<s;c++){l.x[c]=(n[a+c]+n[a+s+c]*256)/65535*2*e.hx-e.hx,l.z[c]=(n[a+2*s+c]+n[a+3*s+c]*256)/65535*2*e.hz-e.hz,l.w[c]=n[a+4*s+c]/8,l.d[c]=n[a+5*s+c]/8;let f=n[a+6*s+c]/256*Math.PI;l.c[c]=Math.cos(f),l.s[c]=Math.sin(f);let h=n[a+7*s+c];l.f[c]=h&15,l.k[c]=h>>4}this.bg=new Map,this.bgT=new Set}cell(t,e){let n=Math.floor(t/Xn),s=Math.floor(e/Xn),r=n*4096+s;if(!this.bgT.has(r)){this.bgT.add(r);let o=this.map,a=this.b,l=o.ch,c=n*Xn,f=s*Xn,h=(d,u,p)=>Math.max(0,Math.min(p-1,Math.floor((d+u)/l)));for(let d=h(f*Ve-34,o.hz,o.nz);d<=h((f+Xn)*Ve+34,o.hz,o.nz);d++)for(let u=h(c*Ve-34,o.hx,o.nx);u<=h((c+Xn)*Ve+34,o.hx,o.nx);u++)for(let p=this.start[d*o.nx+u];p<this.start[d*o.nx+u+1];p++){let m=Math.abs(a.w[p]*a.c[p])+Math.abs(a.d[p]*a.s[p]),g=Math.abs(a.w[p]*a.s[p])+Math.abs(a.d[p]*a.c[p]);for(let x=Math.max(c,Math.floor((a.x[p]-m)/Ve));x<=Math.min(c+Xn-1,Math.floor((a.x[p]+m)/Ve));x++)for(let _=Math.max(f,Math.floor((a.z[p]-g)/Ve));_<=Math.min(f+Xn-1,Math.floor((a.z[p]+g)/Ve));_++){let S=x*4096+_,M=this.bg.get(S);M||this.bg.set(S,M=[]),M.push(p)}}}return this.bg.get(t*4096+e)}bh(t){return md+(this.b.f[t]-1)*Um+.7}hit(t,e,n,s=0){let r=this.b,o=null;for(let a=Math.floor((t-n)/Ve);a<=Math.floor((t+n)/Ve);a++)for(let l=Math.floor((e-n)/Ve);l<=Math.floor((e+n)/Ve);l++){for(let c of this.cell(a,l)||[]){if(this.bh(c)<s)continue;let f=t-r.x[c],h=e-r.z[c],d=f*r.c[c]+h*r.s[c],u=-f*r.s[c]+h*r.c[c],p=r.w[c],m=r.d[c];if(Math.abs(d)>p+n||Math.abs(u)>m+n)continue;let g=Math.max(-p,Math.min(p,d)),x=Math.max(-m,Math.min(m,u)),_=d-g,S=u-x,M=Math.hypot(_,S),w;if(!(M>n)){if(M>1e-4)w=n-M,_/=M,S/=M;else{let b=p-Math.abs(d),v=m-Math.abs(u);b<v?(_=Math.sign(d)||1,S=0,w=b+n):(_=0,S=Math.sign(u)||1,w=v+n)}(!o||w>o[2])&&(o=[_*r.c[c]-S*r.s[c],_*r.s[c]+S*r.c[c],w])}}if(s<1.5)for(let c of this.solids.get(a*4096+l)||[]){let f=t-c[0],h=e-c[1],d=Math.hypot(f,h),u=n+c[2]-d;u>0&&(!o||u>o[2])&&(o=[f/(d||1),h/(d||1),u,c[3]])}}return o}byGate(t,e){for(let s of this.open)if(Math.hypot(s[0]-t,s[1]-e)<s[2])return!0;let n=this.sites?.gateAt;return n&&Math.hypot(n.x-n.dx*12-t,n.z-n.dz*12-e)<34}solid(t,e,n,s){let r=[t,e,n,s];r.in=[];for(let o=Math.floor((t-n)/Ve);o<=Math.floor((t+n)/Ve);o++)for(let a=Math.floor((e-n)/Ve);a<=Math.floor((e+n)/Ve);a++){let l=o*4096+a,c=this.solids.get(l);c||this.solids.set(l,c=[]),c.push(r),r.in.push(c)}return r}static pip(t,e,n){let s=!1;for(let r of t)for(let o=0,a=r.length-2;o<r.length;a=o,o+=2)r[o+1]>n!=r[a+1]>n&&e<(r[a]-r[o])*(n-r[o+1])/(r[a+1]-r[o+1])+r[o]&&(s=!s);return s}inWater(t,e){for(let n of this.water)if(t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1&&i.pip(n.r,t,e))return n;return null}free(t,e,n,s=1){if(this.byGate(t,e)||this.hit(t,e,n))return!1;let r=this.nearest(t,e,14);return r&&r.d<r.e.w/2+s?!1:!this.inWater(t,e)}fixed(){let t=this.ground=new jt(new yn(2400,2400,48,48).rotateX(-Math.PI/2),od(new Ae({map:vm()})));t.material.map.repeat.set(240,240),t.receiveShadow=!0,this.scene.add(t);let e=(l,c,f)=>{let h=[],d=[],u=[],p=[];for(let g of l){let x=v=>{let y=[];for(let A=0;A<v.length;A+=2)y.push(new _t(v[A],v[A+1]));return y},_=x(g.r[0]);ki.isClockWise(_)&&_.reverse();let S=g.r.slice(1).map(v=>{let y=x(v);return ki.isClockWise(y)||y.reverse(),y}),M=h.length/3,w=[_,...S].flat(),b=f(g);for(let v of w)h.push(v.x,c,v.y),d.push(v.x/9,v.y/9),u.push(...b);for(let v of ki.triangulateShape(_,S))p.push(M+v[0],M+v[2],M+v[1])}let m=new Ce;return m.setAttribute("position",new de(h,3)),m.setAttribute("uv",new de(d,2)),m.setAttribute("color",new de(u,3)),m.setIndex(p),m.computeVertexNormals(),m},n=[P("#ffffff"),P("#f0d09a"),P("#e8d8a4")];this.split(e(this.green,.035,l=>n[l.k]),od(new Ae({map:_m(),vertexColors:!0}))),this.waterMat=new ln({fog:!0,uniforms:gh.merge([It.fog,{time:{value:0},sky:{value:new Ft},deep:{value:new Ft},sun:{value:new V},sunc:{value:new Ft}}]),vertexShader:`#include <common>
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
}`}),this.waterLite=Ue.v?new Ae({color:"#3f7f8c"}):null,this.scene.add(new jt(e(this.water,.05,()=>[1,1,1]),this.waterLite||this.waterMat));let s=new te,r=P("#c9b79a"),o=P("#a8583c");for(let l of this.water)for(let c of l.r)for(let f=0;f<c.length;f+=2){let h=(f+2)%c.length,d=c[f],u=c[f+1],p=c[h],m=c[h+1],g=Math.hypot(p-d,m-u);if(g<.5)continue;let x=Math.atan2(-(m-u),p-d),_=Math.ceil(g/6);for(let S=0;S<_;S++){let M=(S+.5)/_,w=d+(p-d)*M,b=u+(m-u)*M,v=this.nearest(w,b,8);v&&v.d<v.e.w/2+.6||(s.box(w,0,b,g/_+.1,.3,1.5,r,x),s.box(w,.3,b,g/_+.1,.42,.22,o,x))}}this.addPlain(s);let a=new te(!0);for(let l of this.map.rail)this.ribbon(a,l.map(c=>c/5),3.2,.06,5,5);this.split(a.geo(),this.road)}addPlain(t,e=!1){this.split(t.geo(),this.still,e)}split(t,e,n=!1){let s=Object.entries(t.attributes),r=t.attributes.position.array,o=t.index.array,a=600,l=new Map;for(let c=0;c<o.length;c+=3){let f=Math.floor(r[o[c]*3]/a)*4096+Math.floor(r[o[c]*3+2]/a),h=l.get(f);h||l.set(f,h=[]),h.push(o[c],o[c+1],o[c+2])}for(let c of l.values()){let f=new Map,h=[],d=c.map(g=>{let x=f.get(g);return x===void 0&&(f.set(g,x=h.length),h.push(g)),x}),u=new Ce;for(let[g,x]of s){let _=x.itemSize,S=new x.array.constructor(h.length*_);h.forEach((M,w)=>{for(let b=0;b<_;b++)S[w*_+b]=x.array[M*_+b]}),u.setAttribute(g,new Xe(S,_,x.normalized))}u.setIndex(d),u.computeBoundingSphere();let p=new jt(u,e);p.receiveShadow=!0,p.castShadow=n&&this.q.shadow>0;let m=u.boundingSphere;this.scene.add(p),this.tiles.push([p,m.center.x,m.center.z,m.radius])}t.dispose()}ribbon(t,e,n,s,r,o){let a=0;for(let l=0;l<e.length-2;l+=2){let c=e[l+2]-e[l],f=e[l+3]-e[l+1],h=Math.hypot(c,f);if(h<.01)continue;let d=f/h*n/2,u=-c/h*n/2,p=[1,1,1],m=t.v(e[l]-d,s,e[l+1]-u,0,1,0,p,1,a/o,r),g=t.v(e[l]+d,s,e[l+1]+u,0,1,0,p,0,a/o,r),x=t.v(e[l+2]+d,s,e[l+3]+u,0,1,0,p,0,(a+h)/o,r),_=t.v(e[l+2]-d,s,e[l+3]-u,0,1,0,p,1,(a+h)/o,r);t.i.push(m,_,g,g,_,x),a+=h}}instancers(){let t={},e=(u,p,m,g,x)=>{let _=S=>{let M=new an(S,S.attributes.uv?this.leaf:Le[u]?this.shiny:this.plain,m);return M.frustumCulled=!1,M.count=0,M.receiveShadow=!1,M.castShadow=!x&&this.q.shadow>0,this.scene.add(M),M};t[u]={m:_(p),dist:g,max:m,list:[],far:x&&{m:_(x),dist:this.q.view}},x&&(t[u].m.castShadow=this.q.shadow>0)},n=(u,p,m)=>{let g=new te;return g.cyl(0,0,0,.18,m,P("#5d4632"),4),g.ball(0,m+1.1,0,2,1.5,2,P(u),P(p),6,4,.3,In(3)),g.geo()},s=this.q.treeNear,r=(u,p,m,g)=>this.leaf?[Dh(u),Dh(u,!0)]:[dd(u),n(p,m,g)],[o,a]=r(0,"#7f9c3f","#3c5422",3),[l,c]=r(1,"#8fae49","#465f26",2.4),[f,h]=r(3,"#d9582c","#6b6a28",2.7);e("t0",o,160,s,a),e("t1",l,160,s,c),e("t2",dd(2),100,this.q.view*.7),e("t3",f,80,s,h);for(let u of["t0","t1","t3"]){t[u].far.max=700;let p=t[u].far.m,m=new an(p.geometry,p.material,700);m.frustumCulled=!1,this.scene.remove(p),this.scene.add(m),t[u].far.m=m}{let u=new te,p=In(8),m=P("#7f9a45"),g=P("#44592a");for(let x=0;x<4;x++)u.ball((p()-.5)*1.1,.3+p()*.25,(p()-.5)*1.1,.55,.5,.55,m,g,6,4,.4,p);e("bush",this.leaf?Dh(4):u.geo(),260,s*1.5)}e("lamp",Lm(),160,this.q.view*.8),e("pole",Dm(),260,this.q.view*.55),e("thela",Nm(),30,180),e("cow",Pm(),24,200),t.cow.m.material=Sm();for(let u of["car","suv","auto","bike"])e(u,Ka(u,!0,!0),60,this.q.view*.45);this.T=t;let d=oi(Dn(64,64,u=>{let p=u.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,214,140,1)"),p.addColorStop(.25,"rgba(255,190,100,.45)"),p.addColorStop(1,"rgba(255,170,80,0)"),u.fillStyle=p,u.fillRect(0,0,64,64)}));this.glow=new an(new yn(17,17).rotateX(-Math.PI/2),new tn({map:d,transparent:!0,blending:Vi,depthWrite:!1,opacity:.5,fog:!1}),160),this.glow.frustumCulled=!1,this.glow.count=0,this.scene.add(this.glow),this.halo=new Pr(new Ce().setAttribute("position",new Xe(new Float32Array(960),3)),new Ks({map:d,size:3.4,transparent:!0,blending:Vi,depthWrite:!1,fog:!1})),this.halo.frustumCulled=!1,this.scene.add(this.halo)}place(t,e,n,s,r=0,o=1,a=0,l=null){let c=Math.cos(r)*o,f=Math.sin(r)*o,h={x:n,z:s,y:a,a:r,m:[c,0,-f,0,0,o,0,0,f,0,c,0,n,a,s,1],col:l&&P(l),t:e,c:l};return t.items.push(h),h}refill(t,e,n,s){for(let c in this.T)this.T[c].list.length=0;for(let c of this.parked){let f=c.x-t,h=c.z-e;c.d=f*f+h*h,c.d<9e4&&f*n+h*s>-14&&this.T[c.t].list.push(c)}for(let c of this.chunks.values())if(c.done){if((c.cx-t)*n+(c.cz-e)*s<-190)continue;for(let f of c.items)if(!f.gone){let h=f.x-t,d=f.z-e;if(h*n+d*s<-14)continue;f.d=h*h+d*d,this.T[f.t].list.push(f)}}for(let c in this.T){let f=this.T[c],h=0,d=0,u=f.dist*f.dist;f.list.length>f.max&&f.list.sort((p,m)=>p.d-m.d);for(let p of f.list)p.d<u&&h<f.max?(f.m.instanceMatrix.array.set(p.m,h*16),p.col&&(f.m.instanceColor||f.m.setColorAt(0,new Ft),f.m.instanceColor.array.set(p.col,h*3)),h++):f.far&&d<f.far.max&&(f.far.m.instanceMatrix.array.set(p.m,d*16),d++);f.m.count=h,f.m.instanceMatrix.needsUpdate=!0,f.m.instanceColor&&(f.m.instanceColor.needsUpdate=!0),f.far&&(f.far.m.count=d,f.far.m.instanceMatrix.needsUpdate=!0)}let r=this.T.lamp.list,o=Jt.night.value>.3,a=0,l=this.halo.geometry.attributes.position;if(o)for(let c of r){if(a>=160)break;for(let f of[-1,1]){if(a>=160)break;let h=c.m,d=h[12]+h[0]*1.85*f,u=h[14]+h[2]*1.85*f;this.glow.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,d,c.y+.24,u,1],a*16),l.setXYZ(a,d,c.y+7.7,u),a++}}this.glow.count=a,this.glow.instanceMatrix.needsUpdate=!0,l.needsUpdate=!0,this.halo.geometry.setDrawRange(0,a)}update(t,e,n=1){let s=this.map,r=this.q.view+60,o=s.ch;for(let[h,d,u,p]of this.tiles)h.visible=Math.hypot(d-t,u-e)-p<r+60;this.ground.position.set(Math.round(t/10)*10,0,Math.round(e/10)*10);let a=Math.floor((t+s.hx)/o),l=Math.floor((e+s.hz)/o),c=Math.ceil(r/o),f=[];for(let h=a-c;h<=a+c;h++)for(let d=l-c;d<=l+c;d++){if(h<0||d<0||h>=s.nx||d>=s.nz)continue;let u=(h+.5)*o-s.hx,p=(d+.5)*o-s.hz,m=Math.hypot(u-t,p-e);if(m<r+100){let g=d*s.nx+h;this.chunks.has(g)||f.push([m,g,u,p])}}for(let[h,d]of this.chunks)Math.hypot(d.cx-t,d.cz-e)>r+260&&(this.drop(d),this.chunks.delete(h));f.sort((h,d)=>h[0]-d[0]);for(let[,h,d,u]of f.slice(0,n))this.chunks.set(h,this.build(h,d,u));return f.length}drop(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose();for(let e of t.solids)for(let n of e.in){let s=n.indexOf(e);s>=0&&n.splice(s,1)}}build(t,e,n){let s={cx:e,cz:n,items:[],meshes:[],solids:[],done:!0},r=this.map.ch/2,o=In(t*7919+13),a=new te(!0),l=new te,c=new te(!0),f=[],h={p:[],uv:[],ix:[]};for(let p=this.start[t];p<this.start[t+1];p++)this.house(p,a,l);let d=new Set;for(let[p,m]of this.near(e,n,r)){let g=(p.x[m]+p.x[m+1])/2,x=(p.z[m]+p.z[m+1])/2;Math.abs(g-e)<=r&&Math.abs(x-n)<=r&&(this.roadSeg(p,m,c,l,s,o,f),p.k<=1&&!p.br&&p.len>90&&m===Math.floor(p.N/2)-1&&p.id*7%5<2&&this.hoarding(p,l,s,h));for(let _ of[p.a,p.b])if(!d.has(_)){d.add(_);let S=this.nodes[_];Math.abs(S.x-e)<=r&&Math.abs(S.z-n)<=r&&this.junction(S,c)}}this.nature(s,e,n,r,o);let u=(p,m,g)=>{if(!p.p.length)return;let x=new jt(p.geo(),m);x.castShadow=g&&this.q.shadow>0,x.receiveShadow=!0,x.geometry.computeBoundingSphere(),this.group.add(x),s.meshes.push(x)};if(h.p.length){let p=new jt(this.flatGeo(h),this.boardMat);this.group.add(p),s.meshes.push(p)}if(u(a,this.fac,!0),u(l,this.still,!0),u(c,this.road,!1),f.length){let p=new Ce;p.setAttribute("position",new de(f,3));let m=new Ir(p,this.wire);this.group.add(m),s.meshes.push(m)}return s}house(t,e,n){let s=this.b,r=s.x[t],o=s.z[t],a=s.w[t],l=s.d[t],c=s.c[t],f=s.s[t],h=s.f[t],d=s.k[t],u=In(t*131+7),p=a*l*4,m=this.bh(t),g=d===2?P("#fff6e2"):p>500&&d===1?P("#eef1f0"):u()<.06?P("#ffffff"):gd[u()*gd.length|0],x=g===gd[13]&&u()<.5,_=d===2?5:d===1?p>420&&h>2?4:[0,2,3,2,1][u()*5|0]:d===3?3:[0,1,1,2,0,3][u()*6|0];(x||d===0&&u()<.07)&&(_=7);let S=this.nearest(r,o,45,d===1?3:9),M=0,w=1;if(S){let X=S.d||1;M=(S.x-r)/X,w=(S.z-o)/X}let b=[[-a,-l],[a,-l],[a,l],[-a,l]].map(([X,H])=>[r+X*c-H*f,o+X*f+H*c]),v=[1,1,1],y=_===7?[1,1,1]:g,A=_===7?[1,1,1]:g,T=md,I=10+(u()*6|0);for(let X=0;X<4;X++){let H=b[(X+1)%4],F=b[X],O=Math.hypot(H[0]-F[0],H[1]-F[1]),W=-(H[1]-F[1])/O*-1,tt=(H[0]-F[0])/O*-1,nt=W*M+tt*w,ht=nt>.6||d===1&&nt>-.25&&O>5.5,Y=Math.max(1,Math.round(O/3.2))/2,k=t%5/2,Q=d===2?16:d===1&&ht?I+0:ht?8+(t&1):(O<2.4||!(nt>-.3),6),it=O<2.2?6:ht||d>1||_===4?_:u()<.34?6:_===1?0:_,K=d===1&&ht?v:y,lt=dr(K,.62),Mt=d===1&&ht?Math.max(1,Math.round(O/3.6))/2:Y;if(d===1&&ht){let St=Math.ceil(Mt);for(let pt=0;pt<St;pt++){let Nt=pt/Mt,Pt=Math.min(1,(pt+1)/Mt),oe=Ht=>[F[0]+(H[0]-F[0])*Ht,F[1]+(H[1]-F[1])*Ht],Zt=oe(Pt),ce=oe(Nt),G=10+(I+pt*5+X*2+t)%6,ze=(Pt-Nt)*Mt,ae=e.v(Zt[0],0,Zt[1],W,0,tt,lt,0,0,G),Ee=e.v(ce[0],0,ce[1],W,0,tt,lt,ze,0,G),yt=e.v(ce[0],T,ce[1],W,0,tt,K,ze,1,G),Fe=e.v(Zt[0],T,Zt[1],W,0,tt,K,0,1,G);e.i.push(ae,Ee,yt,ae,yt,Fe)}}else{let St=e.v(H[0],0,H[1],W,0,tt,lt,k,0,Q),pt=e.v(F[0],0,F[1],W,0,tt,lt,k+Mt,0,Q),Nt=e.v(F[0],T,F[1],W,0,tt,K,k+Mt,Q===6?.5:1,Q),Pt=e.v(H[0],T,H[1],W,0,tt,K,k,Q===6?.5:1,Q);e.i.push(St,pt,Nt,St,Nt,Pt)}if(ht&&O>4&&this.q.detail){let St=(H[0]+F[0])/2,pt=(H[1]+F[1])/2,Nt=Math.atan2(W,tt),Pt=Zt=>[St+W*Zt,pt+tt*Zt];if(d===1){let Zt=Mt*2,ce=O/Zt,G=(H[0]-F[0])/O,ze=(H[1]-F[1])/O;for(let ae=0;ae<Zt;ae++){let Ee=u();if(Ee>.55)continue;let yt=P(["#c8402f","#2f7f5a","#2d65a0","#e0a02a","#efe7d2"][Ee*1e3%5|0]),Fe=(ie,L,R)=>[F[0]+G*ce*(ae+ie)+W*L,R,F[1]+ze*ce*(ae+ie)+tt*L],Ht=[Fe(.05,.02,2.42),Fe(.95,.02,2.42),Fe(.95,1.15,2.08),Fe(.05,1.15,2.08)];n.quad(Ht[0],Ht[3],Ht[2],Ht[1],yt,[W*.3,.95,tt*.3]),n.quad(Ht[1],Ht[2],Ht[3],Ht[0],dr(yt,.55),[0,-1,0])}}let oe=d===0&&h>1&&u()<.62&&!(S&&S.d<S.e.w/2+1.5);for(let Zt=1;Zt<h;Zt++){let ce=md+(Zt-1)*Um;if(oe){let[G,ze]=Pt(.5),[ae,Ee]=Pt(.98),yt=O*.92;n.box(G,ce-.12,ze,yt,.14,1,dr(g,.95),Nt,1,1,!0),n.box(ae,ce,Ee,yt,.82,.06,u()<.5?dr(g,.85):P("#7b7f82"),Nt)}else if(Zt%2){let[G,ze]=Pt(.12);n.box(G,ce-.1,ze,O,.14,.28,dr(A,.97),Nt,1,1,!0)}}}let xt=(m-T)/6.4,Bt=dr(A,.9),zt=e.v(H[0],T,H[1],W,0,tt,Bt,k,0,it),st=e.v(F[0],T,F[1],W,0,tt,Bt,k+Y,0,it),vt=e.v(F[0],m,F[1],W,0,tt,A,k+Y,xt,it),mt=e.v(H[0],m,H[1],W,0,tt,A,k,xt,it);e.i.push(zt,st,vt,zt,vt,mt)}let N=Math.atan2(-f,c),D=P(["#a99f90","#b8ad9c","#9c8f80","#a8604a"][u()*4|0]),U=(X,H)=>[r+X*c-H*f,o+X*f+H*c],$=m-.75;{let X=b.map(F=>n.v(F[0],$,F[1],0,1,0,D));n.i.push(X[0],X[2],X[1],X[0],X[3],X[2]);let H=dr(g,.7);for(let F=0;F<4;F++){let O=b[F],W=b[(F+1)%4];n.quad([O[0],$,O[1]],[W[0],$,W[1]],[W[0],m,W[1]],[O[0],m,O[1]],H)}}if(p>45){if(u()<.6){let[H,F]=U((u()-.5)*a,(u()-.5)*l);n.box(H,$,F,2.6,2.3,2.9,dr(g,.92),N)}let X=p>260?3:1;for(let H=0;H<X;H++)if(u()<.75){let[F,O]=U((u()-.5)*a*1.4,(u()-.5)*l*1.4),W=P(["#1b1c1e","#1b1c1e","#e8e8e4","#2d6fa8"][u()*4|0]);n.box(F,$,O,1.1,.6,1.1,P("#b0a797"),N),n.cyl(F,$+.6,O,.56,1.05,W,8,"y",.56),n.cyl(F,$+1.65,O,.56,.22,W,8,"y",.2)}if(d!==1&&h<4&&u()<.35)for(let[H,F]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[O,W]=U(H*(a-.3),F*(l-.3));n.box(O,$,W,.28,.9,.28,P("#a59c8d"),N)}}}roadSeg(t,e,n,s,r,o,a){let l=t.x[e],c=t.z[e],f=t.x[e+1],h=t.z[e+1],d=t.s[e+1]-t.s[e];if(d<.01)return;let u=(f-l)/d,p=(h-c)/d,m=t.w/2,g=zm[t.k],x=F=>{if(F<=0||F>=t.N-1)return[(F<=0,p),-u];let O=Math.hypot(t.x[F]-t.x[F-1],t.z[F]-t.z[F-1])||1,W=Math.hypot(t.x[F+1]-t.x[F],t.z[F+1]-t.z[F])||1,tt=(t.z[F]-t.z[F-1])/O+(t.z[F+1]-t.z[F])/W,nt=-(t.x[F]-t.x[F-1])/O-(t.x[F+1]-t.x[F])/W,ht=Math.hypot(tt,nt)||1;tt/=ht,nt/=ht;let Y=Math.min(1.8,1/Math.max(.4,tt*p-nt*u));return[tt*Y,nt*Y]},_=x(e),S=x(e+1),M=t.y[e]+g,w=t.y[e+1]+g,b=t.k<=3?t.o?1:0:t.k===5&&this.concrete(t.x[0],t.z[0])?7:2,v=b===7?[.92,.88,.82]:[1,1,1],y=8,A=(F,O,W,tt,nt,ht=0,Y=1,k=y,Q=1,it=0)=>{let K=(Pt,oe)=>{let Zt=[_[0]+(S[0]-_[0])*Pt,_[1]+(S[1]-_[1])*Pt];return[l+(f-l)*Pt+Zt[0]*oe,M+(w-M)*Pt,c+(h-c)*Pt+Zt[1]*oe]},lt=K(ht,F),Mt=K(ht,O),xt=K(Y,O),Bt=K(Y,F),zt=(t.s[e]+d*ht)/k,st=(t.s[e]+d*Y)/k,vt=(Pt,oe,Zt,ce)=>n.v(Pt[0],Pt[1]+oe,Pt[2],0,1,0,v,Zt,ce,nt),mt=vt(lt,W,Q,zt),St=vt(Mt,tt,it,zt),pt=vt(xt,tt,it,st),Nt=vt(Bt,W,Q,st);n.i.push(mt,Nt,St,St,Nt,pt)};A(-m,m,0,0,b);let T=this.nodes[t.a].e.length>2,I=this.nodes[t.b].e.length>2,N=F=>{let O=T?Math.max(0,F-t.s[e]):0,W=I?Math.max(0,F-(t.len-t.s[e+1])):0;return O+W>=d-.5?null:[O/d,1-W/d]},D=t.y[e]>.3||t.y[e+1]>.3;if(t.k<=2&&!D){let F=N(6.5);if(F)for(let O of t.o?[1]:[1,-1]){let W=O*(m+.1),tt=O*(m+2);O>0?A(W,tt,.14,.14,4,F[0],F[1],2):A(tt,W,.14,.14,4,F[0],F[1],2),O>0?A(W-.2,W,-.05,.14,6,F[0],F[1],6):A(W,W+.2,.14,-.05,6,F[0],F[1],6)}if(t.o&&t.k<=1&&!this.twin(t,e,m,u,p)){let O=N(9);O&&(A(-m-.55,-m-.5,-.1,.32,6,O[0],O[1],6),A(-m-.5,-m+.1,.32,.32,6,O[0],O[1],6),A(-m+.1,-m+.15,.32,-.1,6,O[0],O[1],6))}if(t.k<=2){for(let[O,W,tt]of[[T,e===0,0],[I,e===t.N-2,1]])if(O&&W&&d>14){let nt=this.nodes[tt?t.b:t.a];if(nt.e.some(ht=>ht.k<=3&&ht!==t&&Math.abs(this.dirAt(ht,nt)[0]*u+this.dirAt(ht,nt)[1]*p)<.6)){let ht=7/d,Y=10/d,k=tt?[1-Y,1-ht]:[ht,Y],Q=M;A(-m+.3,m-.3,.015,.015,8,k[0],k[1],8)}}}}let U=(F,O,W=0)=>{for(let tt=Math.ceil((t.s[e]-W)/F)*F+W;tt<t.s[e+1];tt+=F){let nt=(tt-t.s[e])/d;O(l+u*d*nt,c+p*d*nt,tt,t.y[e]+(t.y[e+1]-t.y[e])*nt)}},$=Math.atan2(u,p),X=p,H=-u;if(t.br){let F=P("#b3aca0"),O=P("#8f887d"),W=[t.y[e],t.y[e+1]];for(let nt of[1,-1]){let ht=(zt,st)=>zt?[f+S[0]*st,h+S[1]*st]:[l+_[0]*st,c+_[1]*st],Y=ht(0,nt*m),k=ht(1,nt*m),Q=ht(0,nt*(m-.28)),it=ht(1,nt*(m-.28)),K=W.map(zt=>zt<3.2?-.1:zt-1.1),lt=W.map(zt=>zt>.25?zt+1:zt+.1),Mt=[X*nt,0,H*nt],xt=[-X*nt,0,-H*nt],Bt=(zt,st,vt,mt,St,pt)=>{let Nt=[s.v(zt[0],vt[0],zt[1],...St,pt),s.v(st[0],vt[1],st[1],...St,pt),s.v(st[0],mt[1],st[1],...St,pt),s.v(zt[0],mt[0],zt[1],...St,pt)];s.i.push(Nt[0],Nt[1],Nt[2],Nt[0],Nt[2],Nt[3],Nt[0],Nt[2],Nt[1],Nt[0],Nt[3],Nt[2])};Bt(Y,k,K,lt,Mt,F),!(T&&e<1)&&!(I&&e>t.N-3)&&Bt(Q,it,W,lt,xt,P("#d9d2c4"))}let tt=[[l-_[0]*m,W[0]-1.1,c-_[1]*m],[l+_[0]*m,W[0]-1.1,c+_[1]*m],[f+S[0]*m,W[1]-1.1,h+S[1]*m],[f-S[0]*m,W[1]-1.1,h-S[1]*m]];Math.max(...W)>3.2&&s.quad(tt[0],tt[1],tt[2],tt[3],O,[0,-1,0]),U(26,(nt,ht,Y,k)=>{if(k>3.6){let Q=this.nearest(nt,ht,9,5,0);if(Q&&Q.d<Q.e.w/2+.3)return;s.box(nt,0,ht,1.3,k-1.6,1.7,F,$),s.box(nt,k-1.8,ht,t.w*.9,.7,1.5,O,$),r.solids.push(this.solid(nt,ht,.95))}}),t.k<=1&&U(34,(nt,ht,Y,k)=>{k>2&&t.o&&!this.byGate(nt,ht)&&this.place(r,"lamp",nt-X*(m-.1),ht-H*(m-.1),$,1,k)});return}if(t.k<=2&&t.len>30&&U(36,(F,O,W)=>{if(W<10||W>t.len-10)return;let tt=t.o?-m-.25:m+1.5,nt=F+X*tt,ht=O+H*tt;this.hit(nt,ht,.3)||this.byGate(nt,ht)||(this.place(r,"lamp",nt,ht,$),r.solids.push(this.solid(nt,ht,.14)))},12),t.k>=3&&t.len>34){let F=null,O=m+.75;U(31,(W,tt,nt)=>{let ht=W+X*O,Y=tt+H*O;if(nt<3||nt>t.len-3||this.hit(ht,Y,.2)||this.byGate(ht,Y)||this.inWater(ht,Y)){F=null;return}if(this.place(r,"pole",ht,Y,$),r.solids.push(this.solid(ht,Y,.14)),F&&Math.hypot(F[0]-ht,F[1]-Y)<36)for(let[k,Q]of[[-.65,7.2],[0,7.2],[.65,7.2],[-.4,6.4]]){let it=F[0]+X*k,K=F[1]+H*k,lt=ht+X*k,Mt=Y+H*k;for(let xt=0;xt<5;xt++){let Bt=xt/5,zt=(xt+1)/5;a.push(it+(lt-it)*Bt,Q-3*Bt*(1-Bt),K+(Mt-K)*Bt,it+(lt-it)*zt,Q-3*zt*(1-zt),K+(Mt-K)*zt)}}F=[ht,Y]},6)}(t.k>=3||!t.o)&&U(23,(F,O,W)=>{let tt=o();if(W<9||W>t.len-9||tt>.5)return;let nt=o()<.5?1:-1,ht=["bike","bike","car","auto","bike","suv","car"][o()*7|0],Y=Le[ht].hw,k=t.k<=3?m+(t.k<=2?1:.7):m-Y*.2,Q=F+X*k*nt,it=O+H*k*nt;if(t.w<5&&ht!=="bike"||this.hit(Q,it,Y+.15)||this.inWater(Q,it))return;let K=Le[ht].cols,lt=ht==="bike"?$+1.2*nt:$+(nt<0?Math.PI:0),Mt=this.place(r,ht,Q,it,lt,1,0,K[o()*K.length|0]);Mt.solid=this.solid(Q,it,Y*.95),r.solids.push(Mt.solid)}),t.k<=4&&U(74,(F,O,W)=>{if(W<14||W>t.len-14||o()>.5)return;let tt=m+(t.k<=2?3:1.7),nt=F+X*tt,ht=O+H*tt;this.free(nt,ht,.9,.6)&&(this.place(r,"thela",nt,ht,$),r.solids.push(this.solid(nt,ht,.8)))},20),t.k>=2&&U(170,(F,O,W)=>{if(W<12||W>t.len-12||o()>.5)return;let tt=(o()<.5?-1:1)*t.w*(.38+o()*.2),nt=F+X*tt,ht=O+H*tt;this.hit(nt,ht,.5)||(this.place(r,"cow",nt,ht,o()*6.3),r.solids.push(this.solid(nt,ht,.75,"cow")))},70)}twin(t,e,n,s,r){let o=-n-.2,a=(t.x[e]+t.x[e+1])/2+r*o,l=(t.z[e]+t.z[e+1])/2-s*o;for(let[c,f]of this.near(a,l,2))if(c.id<t.id&&c.o&&c.k<=1&&!c.br){let h=this.proj(c,f,a,l);if(h.d<c.w/2+.9&&h.dx*s+h.dz*r<-.7)return!0}return!1}dirAt(t,e){let n=this.nodes[t.a]===e,s=n?0:t.N-1,r=n?1:t.N-2,o=t.x[r]-t.x[s],a=t.z[r]-t.z[s],l=Math.hypot(o,a)||1;return[o/l,a/l]}concrete(t,e){let n=Math.sin(Math.floor(t/420)*12.9+Math.floor(e/420)*78.2)*43758.5;return n-Math.floor(n)<.4}junction(t,e){if(t.e.length<3)return;let n=t.e.slice().sort((f,h)=>f.k-h.k);if(n[2].k>n[0].k+1&&n[2].k>3||n[0].br||t.e.some(f=>f.br))return;let s=n[Math.min(2,n.length-1)].w*.52,r=zm[n[0].k]+.008,o=n[0].k===5?this.concrete(n[0].x[0],n[0].z[0])?7:2:3,a=o===7?[.92,.88,.82]:[1,1,1],l=e.v(t.x,r,t.z,0,1,0,a,.5,.5,o),c=[];for(let f=0;f<=12;f++){let h=f/12*6.2832;c.push(e.v(t.x+Math.sin(h)*s,r,t.z+Math.cos(h)*s,0,1,0,a,.5+Math.sin(h)*.3,.5+Math.cos(h)*.3,o))}for(let f=0;f<12;f++)e.i.push(l,c[f],c[f+1])}nature(t,e,n,s,r){let o=this.green.filter(f=>{let h=f.r[0];for(let d=0;d<h.length;d+=2)if(Math.abs(h[d]-e)<s*2.2&&Math.abs(h[d+1]-n)<s*2.2)return!0;return i.pip(f.r,e,n)}),a=this.map.rail.filter(f=>{let h=1e9,d=-1e9,u=1e9,p=-1e9;for(let m=0;m<f.length;m+=2)h=Math.min(h,f[m]),d=Math.max(d,f[m]),u=Math.min(u,f[m+1]),p=Math.max(p,f[m+1]);return h/5<e+s+6&&d/5>e-s-6&&u/5<n+s+6&&p/5>n-s-6}),l=(f,h)=>a.some(d=>{for(let u=0;u<d.length-2;u+=2){let p=d[u]/5,m=d[u+1]/5,g=d[u+2]/5-p,x=d[u+3]/5-m,_=g*g+x*x||1,S=Math.max(0,Math.min(1,((f-p)*g+(h-m)*x)/_));if(Math.hypot(f-p-g*S,h-m-x*S)<5)return!0}return!1}),c=(f,h)=>this.places.some(d=>d.kind&&Math.hypot((d.x+d.rx)/2-f,(d.z+d.rz)/2-h)<(d.kind==="big"?26:10))||this.places.some(d=>d.kind==="big"&&Math.hypot(d.x-f,d.z-h)<28);for(let f=0;f<this.q.trees;f++){let h=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,u=o.find(x=>i.pip(x.r,h,d)),p=r();if((u?u.k===1||u.k===2&&p>.5:p>.62)||!this.free(h,d,1.5,.9)||l(h,d)||c(h,d))continue;let m=r(),g=m<.45?"t0":m<.8?"t1":m<.9?"t2":"t3";this.place(t,g,h,d,r()*6.3,.75+r()*.6),t.solids.push(this.solid(h,d,.22))}for(let f=0;f<this.q.trees;f++){let h=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,u=.6+r()*.8;this.free(h,d,.7,.5)&&!l(h,d)&&!c(h,d)&&this.place(t,"bush",h,d,r()*6.3,u)}}landmarks(){let t=this.reg,e=t.places[0];this.places=[...t.places,...t.more.map(s=>[...s.slice(0,5),"","","","","",1]),...t.shops,...t.local.map(([s,r,o,,,a,l,c,f,h])=>[s,r,o,e[3],e[4],"",l,c,f,a,0,h]),...t.big.map(([s,r,o,a,l])=>[s,r,o,a,l,"","","","big","big"])].map(([s,r,o,a,l,c,f,h,d,u,p,m])=>{let[g,x]=this.at(a,l),_=this.dry(g,x,120,s==="gol"?9:4)||this.nearest(g,x,200)||this.nearest(g,x,500);return{id:s,hi:r,en:o,old:c,tag:u,bg:f,fg:h,kind:d,more:p,sign:m,x:g,z:x,rx:_.x,rz:_.z,dx:_.dx,dz:_.dz,w:_.e.w,e:_.e,y:_.y}});let n=Object.fromEntries(this.places.map(s=>[s.id,s]));for(let s of t.big)n[s[0]].side=s[5],n[s[0]].along=s[6];this.hub=n[t.hub],this.stars=[],t.id==="raipur"&&this.raipur(n),this.boards(n),this.oldShops(),this.sites=new zh(this,n)}raipur(t){let e=new te,n=this.reg.local,s=P("#efe9dc"),r=P("#b9ab95"),o=P("#c79a3a"),a=P("#a4452c"),l=P("#5f8a34"),c=(d,u,p)=>{e.cyl(d,0,u,p,.34,P("#e6d9bd"),24),e.cyl(d,.34,u,p-.35,.1,l,24);for(let m=0;m<12;m++){let g=m/12*6.283;e.ball(d+Math.sin(g)*(p-1),.6,u+Math.cos(g)*(p-1),.45,.4,.45,P(m%2?"#d8436a":"#f0b52e"),l,6,4)}this.solid(d,u,p)},f=d=>{let u=d.flatMap(g=>[...g.x].map((x,_)=>[x,g.z[_]])),p=u.map(g=>g[0]),m=u.map(g=>g[1]);return[(Math.min(...p)+Math.max(...p))/2,(Math.min(...m)+Math.max(...m))/2]};{let[d,u]=f(this.edges.filter(T=>T.n==="Goal chowk"));t.gol.x=d,t.gol.z=u;for(let[T,,,I,N]of n)t[T].x=t[T].rx=d+I,t[T].z=t[T].rz=u+N;let p=P("#8f6a3a"),m=P("#54391c"),g=P("#efe6d2"),x=P("#d9cfbb");e.cyl(d,0,u,10.8,.13,P("#8c8780"),40),e.cyl(d,.13,u,2.6,.06,P("#b5654a"),28),e.cyl(d,0,u,1.62,.94,g,32),e.cyl(d,.94,u,1.7,.1,a,32),e.cyl(d,1.04,u,1.5,.05,P("#6f9a3a"),32);let _=In(77);for(let T=0;T<150;T++){let I=_()*6.283,N=.5+Math.sqrt(_())*.95,D=d+Math.sin(I)*N,U=u+Math.cos(I)*N,$=_()*6.28,X=.1+_()*.1,H=P(["#5f8a30","#7ba53f","#88b04a"][T%3]),F=Math.sin($)*.04,O=Math.cos($)*.04;if(!(N>1.45))for(let W of[1,-1])e.quad([D-F*W,1.08,U-O*W],[D+F*W,1.08,U+O*W],[D+F*W*.2,1.08+X,U],[D-F*W*.2,1.08+X,U],H,[0,1,0])}e.box(d,1.05,u,.92,.16,.92,x),e.box(d,1.21,u,.72,1.25,.72,g,0,.92,.92),e.box(d,2.46,u,.86,.12,.86,x);let S=this.edges.filter(T=>T.n==="Goal chowk")[0],M=Math.atan2(S.x[0]-d,S.z[0]-u),w=Math.cos(M),b=Math.sin(M),v=new te,y=(T,I,N,D,U,$,X=p,H=p)=>v.ball(T,I,N,D,U,$,X,H,14,10);v.loft([[-.2,[[.2,2.6],[.33,2.78],[.27,2.98],[.08,3.06]]],[-.1,[[.3,2.58],[.45,2.78],[.36,3.03],[.1,3.14]]],[.06,[[.3,2.58],[.45,2.78],[.35,3.02],[.1,3.12]]],[.2,[[.2,2.6],[.32,2.76],[.22,2.94],[.06,3]]]],p),v.cyl(0,3,0,.115,.2,p,12,"y",.1),y(0,3.36,0,.165,.225,.19,p,m),y(0,3.24,.06,.125,.12,.12),y(0,3.5,-.03,.172,.11,.185,m,m),y(0,3.335,.185,.026,.05,.032);for(let T of[-1,1])y(T*.165,3.35,-.01,.022,.05,.035),v.box(T*.068,3.375,.172,.085,.058,.02,m),v.box(T*.068,3.383,.177,.062,.04,.02,P("#b98f56")),v.box(T*.13,3.4,.1,.012,.014,.17,m);v.box(0,3.4,.186,.05,.012,.012,m),y(0,3.268,.172,.062,.02,.025,m,m),v.box(0,3.222,.165,.06,.012,.02,m),v.box(0,2.72,.2,.02,.3,.02,m);for(let T of[-1,1])v.box(T*.07,3.02,.13,.1,.05,.06,m,T*.5);let A=e.p.length/3;for(let T=0;T<v.p.length;T+=3){let I=v.p[T],N=v.p[T+2],D=v.n[T],U=v.n[T+2];e.p.push(d+I*w+N*b,v.p[T+1],u-I*b+N*w),e.n.push(D*w+U*b,v.n[T+1],-D*b+U*w),e.c.push(v.c[T],v.c[T+1],v.c[T+2])}for(let T of v.i)e.i.push(T+A);this.solid(d,u,1.7),this.golBoard={x:d+b*.368,z:u+w*.368,a:M};for(let T=0;T<4;T++){let I=M+.785+T*1.571,N=d+Math.sin(I)*9.6,D=u+Math.cos(I)*9.6;e.cyl(N,0,D,.07,5.2,P("#3c4448"),7),e.ball(N,5.35,D,.24,.24,.24,P("#fff2c4"),P("#fff2c4"),8,6),this.solid(N,D,.15)}}{let[d,u]=f(this.edges.filter(p=>p.n==="Jaistambh Chowk"));t.jai.x=d,t.jai.z=u,this.solid(d,u,5.5)}let h=(d,u,p=60)=>{for(let m=6;m<p;m+=2)for(let g=0;g<20;g++){let x=g/20*6.283,_=d.x+Math.sin(x)*m,S=d.z+Math.cos(x)*m;if(this.free(_,S,u,u+1.5))return[_,S]}return[d.x,d.z]};{let[d,u]=h(t.ghadi,2.4);t.ghadi.tower=[d,u],this.solid(d,u,2.5)}{let d=t.tanki,u=d.x,p=d.z,m=P("#d9d2c2");for(let g=0;g<8;g++){let x=g/8*6.283;e.cyl(u+Math.sin(x)*5,0,p+Math.cos(x)*5,.35,15,m,6)}for(let g of[5,10])e.cyl(u,g,p,5.3,.4,r,16);e.cyl(u,15,p,5.4,1.6,m,20,"y",7.4),e.cyl(u,16.6,p,7.4,4.2,P("#e8e2d2"),20),e.cyl(u,18,p,7.44,.9,P("#2f7fb8"),20),e.cyl(u,20.8,p,7.6,1.6,m,20,"y",1),this.solid(u,p,5.6)}{let d=t.station,u=[d.dz,-d.dx],p=(d.x-d.rx)*u[0]+(d.z-d.rz)*u[1]>0?1:-1;this.stationAt=[d.x,d.z]}{let[d,u]=this.at(81.60375,21.24815),[p,m]=h({x:d,z:u},1,40),g=t.nit,x=Math.atan2(g.dx,g.dz),_=g.dz,S=-g.dx,M=(d-g.rx)*_+(u-g.rz)*S>=0?1:-1,w=g.w/2+6,b=g.rx+_*M*w,v=g.rz+S*M*w;for(let y of[-1,1]){let A=b+g.dx*6*y,T=v+g.dz*6*y;e.box(A,0,T,1.4,6.4,1.4,P("#b5563a"),x),this.solid(A,T,1)}e.box(b,6.4,v,1.6,1.7,14.6,P("#f1e6cc"),x),this.nitBoard={x:b,z:v,a:x+Math.PI/2,o:M}}this.addPlain(e,!0);{let d=t.marine,u=this.water.filter(T=>T.n==="Telibandha Talab")[0],p=null,m=u.r[0];for(let T=0;T<m.length;T+=2){let I=Math.hypot(m[T]-d.x,m[T+1]-d.z);(!p||I<p[0])&&(p=[I,m[T],m[T+1]])}let g=(u.x0+u.x1)/2,x=(u.z0+u.z1)/2,_=Math.hypot(g-p[1],x-p[2]),S=p[1]+(g-p[1])/_*7,M=p[2]+(x-p[2])/_*7,w=new te;w.cyl(S,0,M,5,1.1,s,20),w.cyl(S,1.1,M,.75,81,P("#dfe3e5"),10,"y",.3),this.addPlain(w,!0),this.solid(S,M,5);let b=oi(Dn(384,256,T=>{T.fillStyle="#ff9933",T.fillRect(0,0,384,86),T.fillStyle="#fff",T.fillRect(0,85,384,86),T.fillStyle="#138808",T.fillRect(0,171,384,85),T.strokeStyle="#000080",T.lineWidth=4,T.beginPath(),T.arc(192,128,36,0,7),T.stroke(),T.lineWidth=1.6;for(let I=0;I<24;I++){let N=I/24*6.283;T.beginPath(),T.moveTo(192,128),T.lineTo(192+Math.sin(N)*35,128+Math.cos(N)*35),T.stroke()}})),v=new yn(32,21.3,24,8).translate(16,0,0),y=new Ae({map:b,side:mn});y.onBeforeCompile=T=>{T.uniforms.time=Jt.time,T.vertexShader=`uniform float time;
`+T.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; float k = position.x / 32.; transformed.z += sin(position.x * .42 - time * 3.2) * 1.7 * k + sin(position.x * .19 + position.y * .2 - time * 2.) * 1.3 * k; transformed.y -= k * k * 1.6;")};let A=this.flag=new jt(v,y);A.position.set(S,70.5,M),A.rotation.y=.5,A.frustumCulled=!1,this.scene.add(A),t.marine.flag=[S,M]}}oldShops(){let t=this.places.filter(u=>u.kind&&u.kind!=="big");if(!t.length)return;let e=new te,n=new te,s=In(5),r=P("#6c7378"),o=[],a=[],l=[],c=Dn(1024,1024,u=>{u.textAlign="center",u.textBaseline="middle",t.forEach((p,m)=>{let g=m*97;u.fillStyle=p.bg,u.fillRect(0,g,1024,97),u.strokeStyle=p.fg,u.lineWidth=6,u.strokeRect(9,g+7,1006,83),u.fillStyle=p.fg;let x=p.sign||p.hi,_=64;do u.font=`700 ${_--}px ${en}`;while(u.measureText(x).width>650);u.fillText(x,360,g+53),u.fillRect(716,g+18,4,61),_=44;do u.font=`700 ${_--}px ${en}`;while(u.measureText(p.old||p.tag).width>250);u.fillText(p.old||p.tag,866,g+51)}),u.fillStyle="#efe6d2",u.fillRect(0,880,1024,144),u.fillStyle="#3a2a1c",u.font=`700 72px ${en}`,u.fillText("\u092A\u0902. \u0926\u0940\u0928\u0926\u092F\u093E\u0932 \u0909\u092A\u093E\u0927\u094D\u092F\u093E\u092F",512,958)}),f=(u,p,m,g,x,_,S,M)=>{let w=Math.cos(_),b=Math.sin(_),v=o.length/3;for(let[y,A]of[[-1,0],[1,0],[1,1],[-1,1]])o.push(u+w*y*g/2,p+A*x,m-b*y*g/2),a.push((y+1)/2,1-(S+(1-A)*M)/1024);l.push(v,v+1,v+2,v,v+2,v+3)};t.forEach((u,p)=>{let m=this.dry(u.x,u.z,60,5)||u,g=u.x-m.x,x=u.z-m.z,_=Math.hypot(g,x)||1,S=g/_,M=x/_;u.rx=m.x,u.rz=m.z,m.e&&(u.e=m.e,u.dx=m.dx,u.dz=m.dz,u.w=m.e.w);let w=u.w/2+.6,b=null;for(;w<_+14&&(b=this.hit(m.x+S*w,m.z+M*w,.1),!b);w+=.25);let v=-S,y=-M,A=m.x+S*w,T=m.z+M*w;if(b)v=b[0],y=b[1],A+=v*b[2],T+=y*b[2];else{A=u.x,T=u.z;let Y=u.kind==="class",k=Y?3.5:2.5;e.box(u.x-v*k,0,u.z-y*k,Y?9.4:7,Y?7.4:4.6,k*2,P("#e9dcc0"),Math.atan2(v,y)),this.solid(u.x-v*k,u.z-y*k,Y?3.9:2.6),Y&&e.box(u.x-v*k,7.4,u.z-y*k,9.9,.35,7.5,P("#b8653f"),Math.atan2(v,y))}let I=Math.atan2(v,y),N=Math.cos(I),D=-Math.sin(I),U=(Y,k)=>[A+N*Y+v*k,T+D*Y+y*k],$=u.kind==="bank"?1.2:0,[X,H]=U(0,.32+$/2);e.box(X,3,H,7.5,1.15,.3+$,P(u.bg),I,1,1,!0);let[F,O]=U(0,.48+$);if(f(F,3.05,O,7.4,.9*1.17,I,p*97,97),u.kind==="bank"){let Y=P("#1c2a33"),k=P("#c9cdd0");for(let K of[-2.4,0,2.4]){let[lt,Mt]=U(K,.06);e.box(lt,.35,Mt,2.2,2.45,.1,k,I);let[xt,Bt]=U(K,.1);e.box(xt,.45,Bt,2,2.25,.1,Y,I)}let[Q,it]=U(0,.9);e.box(Q,0,it,3,.18,1.6,P("#b9b2a4"),I)}else if(u.kind==="class"){let Y=P("#6b4a30"),k=P("#26343d"),Q=P("#d9d3c6"),it=(K,lt,Mt,xt,Bt,zt,st)=>{let[vt,mt]=U(K,Mt);e.box(vt,lt,mt,xt,Bt,zt,st,I)};it(0,0,.5,2.6,.16,1.2,P("#b9b2a4")),it(0,.16,.04,1.5,2.3,.1,Y),it(-.36,.24,.1,.6,2.1,.06,P("#7d5a3c")),it(.36,.24,.1,.6,2.1,.06,P("#7d5a3c"));for(let K of[-2.8,2.8])for(let lt of[1,4.7]){it(K,lt-.08,.04,1.9,1.5,.1,Y),it(K,lt,.08,1.7,1.34,.08,k);for(let Mt=1;Mt<5;Mt++)it(K,lt+Mt*.27,.14,1.7,.03,.03,Q);it(K,lt+1.48,.3,2.2,.1,.6,Q)}it(-4.1,.9,.06,.1,1.3,.06,Y);for(let K=0;K<4;K++){let lt=P(["#1f4f7f","#a3195b","#1d1f24","#1f7a3d"][K]),Mt=1.9+K*.75;for(let xt of[1.6,2.65]){let[Bt,zt]=U(Mt,xt);e.box(Bt,.02,zt,.05,.62,.62,P("#2a2a2c"),I),e.box(Bt,.14,zt,.06,.38,.38,P("#b9b6ad"),I)}it(Mt,.62,2.1,.05,.06,.95,lt),it(Mt,.35,2.1,.05,.06,.8,lt),it(Mt,.66,1.75,.06,.3,.06,lt),it(Mt,.94,1.75,.16,.07,.28,P("#2a2018")),it(Mt,.7,2.6,.05,.34,.05,lt),it(Mt,1.02,2.6,.5,.05,.05,P("#9a9a9a"))}}else for(let Y=0;Y<9;Y++){let k=-3.6+Y*.8,Q=Y%2?P("#fff6e0"):P(u.kind==="gold"?"#8a1c2c":"#c8402f"),it=U(k,.1),K=U(k+.8,.1),lt=U(k+.8,1.7),Mt=U(k,1.7);e.quad([it[0],2.95,it[1]],[Mt[0],2.5,Mt[1]],[lt[0],2.5,lt[1]],[K[0],2.95,K[1]],Q,[v*.3,.95,y*.3]),e.quad([K[0],2.95,K[1]],[lt[0],2.5,lt[1]],[Mt[0],2.5,Mt[1]],[it[0],2.95,it[1]],Q.map(xt=>xt*.5),[0,-1,0])}if(u.kind!=="bank"&&u.kind!=="class"){let[Y,k]=U(-1.1,.75);e.box(Y,0,k,4,.95,.7,P("#8a5a34"),I),e.box(Y,.95,k,4.1,.06,.8,P("#d9d2c4"),I);let Q={sweet:["#f0a52a","#e9e2d0","#d9742a","#c9b04a"],food:["#e8b53a","#c9542a","#efe6d0","#8fae49"],book:["#c0392b","#2f6fae","#2e8b57","#e0a21c"],gold:["#ffcf4a","#ffdf7a","#e8b030","#fff0b0"]}[u.kind].map(P);for(let it=0;it<9;it++){let[K,lt]=U(-2.9+it*.44,.75);if(u.kind==="book")for(let Mt=0;Mt<4;Mt++)e.box(K,1.01+Mt*.07,lt,.3,.06,.4,Q[(it+Mt)%4],I+(s()-.5)*.3);else for(let Mt=0;Mt<3;Mt++)for(let xt=0;xt<3-Mt;xt++)e.ball(K+(xt-(2-Mt)/2)*.13*N,1.08+Mt*.11,lt+(xt-(2-Mt)/2)*.13*D,.075,.065,.075,Q[it%4],Q[it%4],6,4)}}if(!u.old)return;let W=new Qs;for(let Y=0;Y<10;Y++){let k=Y%2?.42:1,Q=Y/10*6.283;W[Y?"lineTo":"moveTo"](Math.sin(Q)*k,Math.cos(Q)*k)}this.starG||(this.starG=new Dr(W,{depth:.24,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1}).translate(0,0,-.12),this.starM=new Ae({color:16758812,emissive:16751104,emissiveIntensity:.55}));let tt=new jt(this.starG,this.starM),[nt,ht]=U(0,2.2);tt.position.set(nt,6.6,ht),tt.scale.setScalar(.8),this.scene.add(tt),this.stars.push(tt)});{let u=this.golBoard;f(u.x,1.75,u.z,.66,.16,u.a,884,136)}let h=new Ce;h.setAttribute("position",new de(o,3)),h.setAttribute("uv",new de(a,2)),h.setIndex(l),h.computeVertexNormals();let d=oi(c);d.anisotropy=8,this.scene.add(new jt(h,new Ae({map:d,emissive:16777215,emissiveMap:d,emissiveIntensity:.28}))),this.addPlain(e,!0)}boards(t){let n=Ue.v?.5:1,s=this.places.filter(h=>!h.kind),r=Dn(1024*n,2048*n,h=>{h.scale(n,n),s.forEach((u,p)=>{let m=p%4*256,g=Math.floor(p/4)*96;h.fillStyle="#0b5a3c",h.fillRect(m,g,256,96),h.strokeStyle="#fff",h.lineWidth=4,h.strokeRect(m+6,g+6,244,84),h.fillStyle="#fff",h.textAlign="center",h.textBaseline="middle";let x=38;do h.font=`700 ${x--}px ${en}`;while(h.measureText(u.hi).width>226);h.fillText(u.hi,m+128,g+36),x=23;do h.font=`600 ${x--}px ${en}`;while(h.measureText(u.en).width>226);h.fillText(u.en,m+128,g+70)}),[["\u0939\u0949\u0930\u094D\u0928 \u0927\u0940\u0930\u0947 \u092C\u091C\u093E\u0935\u0935","\u0917\u093E\u092F \u0938\u0941\u0924\u0924 \u0939\u0947","#f7c62f","#3a1a10"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E \u0916\u093E\u0935\u0935","\u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E\u0935","#e4572e","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"],["Excel \u0932\u0947 \u0932\u0947\u092C\u0932 \u091B\u093E\u092A\u0935","belvoid.com/labels","#fff3dc","#8a2a16"],["\u092A\u0939\u093F\u0932\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F, \u20B9199","belvoid.com/website-kit","#234f3c","#ffe9a8"],["\u091B\u0924\u094D\u0924\u0940\u0938\u0917\u0922\u093C\u093F\u092F\u093E","\u0938\u092C\u0932\u0947 \u092C\u0922\u093C\u093F\u092F\u093E","#2d4b8e","#ffffff"]].forEach((u,p)=>{let m=p%3*341,g=1600+Math.floor(p/3)*190;h.fillStyle=u[2],h.fillRect(m,g,341,188),h.strokeStyle=u[3],h.lineWidth=5,h.strokeRect(m+10,g+10,321,168),h.fillStyle=u[3];let x=60;do h.font=`700 ${x--}px ${en}`;while(h.measureText(u[0]).width>290);h.fillText(u[0],m+170,g+72),x=34;do h.font=`600 ${x--}px ${en}`;while(h.measureText(u[1]).width>290);h.fillText(u[1],m+170,g+130)}),h.fillStyle="#f5c51c",h.fillRect(0,1984,700,40),h.fillStyle="#111",h.font=`700 30px ${en}`,h.fillText(this.reg.rail,350,2005),h.fillStyle="#f1e6cc",h.fillRect(700,1984,324,40),h.fillStyle="#7a2a18",h.font=`700 28px ${en}`,h.fillText("NIT \u0930\u093E\u092F\u092A\u0941\u0930",862,2005)}),o={p:[],uv:[],ix:[]},a=new te,l=P("#6c7378"),c=this.board=(h,d,u,p,m,g,x,{p:_,uv:S,ix:M}=o)=>{let w=Math.cos(g),b=Math.sin(g);for(let v of[1,-1]){let y=_.length/3;for(let[A,T]of[[-1,0],[1,0],[1,1],[-1,1]])_.push(h+(w*A*p/2+b*.08)*v,d+T*m,u+(-b*A*p/2+w*.08)*v),S.push((x[0]+(A+1)/2*x[2])/1024,1-(x[1]+(1-T)*x[3])/2048);M.push(y,y+1,y+2,y,y+2,y+3)}};s.forEach((h,d)=>{for(let u of[1,-1]){let p=h.w/2+1.6,m=h.rx+h.dz*p*u+h.dx*9,g=h.rz-h.dx*p*u+h.dz*9;if(this.hit(m,g,.5)||this.inWater(m,g))continue;let x=Math.atan2(h.dx,h.dz);for(let _ of[-1.2,1.2])a.cyl(m+Math.cos(x)*_,0,g-Math.sin(x)*_,.06,3.6,l,5);c(m,2.3,g,3.4,1.28,x,[d%4*256,Math.floor(d/4)*96,256,96]);break}});{let h=t[this.reg.stn],d=Math.atan2(h.dx,h.dz),[u,p]=[h.rx+h.dz*(h.w/2+5)*-1+h.dx*22,h.rz-h.dx*(h.w/2+5)*-1+h.dz*22];for(let m of[-3.2,3.2])a.box(u+Math.cos(d)*m,0,p-Math.sin(d)*m,.3,3.2,.3,l,d);c(u,1.6,p,8,1.5,d,[0,1984,700,40])}if(this.nitBoard){let h=this.nitBoard;c(h.x+Math.sin(h.a)*.85,6.55,h.z+Math.cos(h.a)*.85,9,1.35,h.a,[700,1984,324,40]),c(h.x-Math.sin(h.a)*.85,6.55,h.z-Math.cos(h.a)*.85,9,1.35,h.a,[700,1984,324,40])}let f=oi(r);f.anisotropy=8,this.boardMat=new Ae({map:f,emissive:16777215,emissiveMap:f,emissiveIntensity:.12}),this.split(this.flatGeo(o),this.boardMat),this.addPlain(a,!0)}flatGeo({p:t,uv:e,ix:n}){let s=new Ce;return s.setAttribute("position",new de(t,3)),s.setAttribute("uv",new de(e,2)),s.setIndex(n),s.computeVertexNormals(),s}hoarding(t,e,n,s){let r=Math.floor(t.N/2)-1,o=(t.x[r]+t.x[r+1])/2,a=(t.z[r]+t.z[r+1])/2,l=Math.hypot(t.x[r+1]-t.x[r],t.z[r+1]-t.z[r])||1,c=(t.x[r+1]-t.x[r])/l,f=(t.z[r+1]-t.z[r])/l,h=t.w/2+6.5,d=o+f*h,u=a-c*h,p=P("#6c7378");if(!this.free(d,u,3,2)||this.byGate(d,u)||this.hit(d,u,9))return;let m=Math.atan2(-c,-f)+.25,g=t.id;for(let x of[-2.6,2.6])fM(e,d+Math.cos(m)*x,u-Math.sin(m)*x,p),n.solids.push(this.solid(d+Math.cos(m)*x,u-Math.sin(m)*x,.2));e.box(d,4.9,u,8.2,4.7,.1,p,m,1,1,!0),this.board(d,5,u,8,4.4,m,[g%3*341,1600+Math.floor(g%6/3)*190,341,188],s)}};var uM=[["gol","\u0917\u094B\u0932 \u091A\u094C\u0915, DD \u0928\u0917\u0930","Gole Chowk, DD Nagar",81.60116,21.23673],["tanki","\u092A\u093E\u0928\u0940 \u091F\u0902\u0915\u0940, \u0938\u0947\u0915\u094D\u091F\u0930 1","Water Tank, Sector 1",81.5978,21.2337],["raipura","\u0930\u093E\u092F\u092A\u0941\u0930\u093E \u091A\u094C\u0915","Raipura Chowk",81.6021,21.2317],["nit","NIT \u0930\u093E\u092F\u092A\u0941\u0930","NIT Main Gate",81.60375,21.24805],["science","\u0938\u093E\u0907\u0902\u0938 \u0915\u0949\u0932\u0947\u091C","Science College",81.6016,21.2469],["nalanda","\u0928\u093E\u0932\u0902\u0926\u093E \u092A\u0930\u093F\u0938\u0930","Nalanda Parisar",81.6055,21.2466],["anupam","\u0905\u0928\u0941\u092A\u092E \u0917\u093E\u0930\u094D\u0921\u0928","Anupam Garden",81.6092,21.2442],["ashram","\u0906\u0936\u094D\u0930\u092E \u091A\u094C\u0915","Ashram Chowk",81.6215,21.2407],["tatya","\u0924\u093E\u0924\u094D\u092F\u093E\u092A\u093E\u0930\u093E \u091A\u094C\u0915","Tatyapara Chowk",81.6305,21.2407],["sharda","\u0936\u093E\u0930\u0926\u093E \u091A\u094C\u0915","Sharda Chowk",81.63435,21.24314],["jai","\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","Jaistambh Chowk",81.63562,21.24353],["ghadi","\u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Ghadi Chowk",81.6432,21.245],["gudi","\u0917\u094B\u0932 \u092C\u093E\u091C\u093C\u093E\u0930","Gol Bazar",81.6365,21.24],["budha","\u092C\u0942\u0922\u093C\u093E \u0924\u093E\u0932\u093E\u092C","Budha Talab",81.633,21.2351],["mahamaya","\u092E\u0939\u093E\u092E\u093E\u092F\u093E \u092E\u0902\u0926\u093F\u0930","Mahamaya Mandir",81.6286,21.2319],["station","\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928","Railway Station",81.6305,21.256],["fafadih","\u092B\u093E\u092B\u093E\u0921\u0940\u0939 \u091A\u094C\u0915","Fafadih Chowk",81.6361,21.2565],["mekahara","\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Ambedkar Hospital",81.6412,21.2487],["oxy","\u0911\u0915\u094D\u0938\u0940\u091C\u093C\u094B\u0928","Oxyzone Park",81.6452,21.2465],["raja","\u0930\u093E\u091C\u093E \u0924\u093E\u0932\u093E\u092C","Raja Talab",81.6528,21.247],["gandhi","\u0917\u093E\u0902\u0927\u0940 \u0909\u0926\u094D\u092F\u093E\u0928","Gandhi Udyan",81.653,21.2428],["katora","\u0915\u091F\u094B\u0930\u093E \u0924\u093E\u0932\u093E\u092C","Katora Talab",81.6547,21.2368],["marine","\u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E","Marine Drive, Telibandha",81.6592,21.2412],["kali","\u0915\u093E\u0932\u0940\u092C\u093E\u0921\u093C\u0940","Kalibadi",81.6385,21.2341]],dM=[["netaji","\u0928\u0947\u0924\u093E\u091C\u0940 \u0939\u094B\u091F\u0932","Netaji Hotel, Katora Talab",81.65115,21.23465,"1956 \u0932\u0947","#b3201c","#fff3d6","sweet"],["central","\u0938\u0947\u0902\u091F\u094D\u0930\u0932 \u092C\u0941\u0915 \u0939\u093E\u0909\u0938","Central Book House, Sadar Bazar",81.63268,21.23829,"1965 \u0932\u0947","#1f4f7f","#ffffff","book"],["girnar","\u0917\u093F\u0930\u0928\u093E\u0930 \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Girnar Restaurant, Jaistambh Chowk",81.63533,21.24373,"1971 \u0932\u0947","#17603a","#ffe9a8","food"],["mamta","\u092E\u0902\u091C\u0942 \u092E\u092E\u0924\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Manju Mamta Restaurant, MG Road",81.6338,21.24417,"1977 \u0932\u0947","#f6efe0","#a3195b","food"],["madhu","\u092E\u0927\u0941 \u0938\u094D\u0935\u0940\u091F\u094D\u0938","Madhu Sweets, opposite Raj Talkies",81.63643,21.24419,"40 \u0938\u093E\u0932 \u0932\u0947","#e8621d","#fff6d8","sweet"],["atj","\u0905\u0928\u094B\u092A\u091A\u0902\u0926 \u0924\u093F\u0932\u094B\u0915\u091A\u0902\u0926 \u091C\u094D\u0935\u0947\u0932\u0930\u094D\u0938","Anopchand Tilokchand Jewellers, Sadar Bazar",81.63349,21.23818,"60 \u0938\u093E\u0932 \u0932\u0947 \u091C\u093E\u0926\u093E","#3a1a10","#ffd27a","gold"]],pM=[["bikaner","\u092C\u0940\u0915\u093E\u0928\u0947\u0930","Bikaner, Gole Chowk",25,11,"\u092E\u093F\u0920\u093E\u0908, \u0928\u092E\u0915\u0940\u0928","#c22a1e","#fff3cf","sweet"],["ibank","\u0907\u0902\u0921\u093F\u092F\u0928 \u092C\u0948\u0902\u0915","Indian Bank, Gole Chowk",25,-1.5,"DD \u0928\u0917\u0930 \u0936\u093E\u0916\u093E","#f4f1e6","#1d3f7a","bank"],["anand","\u0906\u0928\u0902\u0926 \u0915\u094B\u091A\u093F\u0902\u0917 \u0938\u0947\u0902\u091F\u0930","Anand Coaching Centre, DD Nagar",-62,48,"9th-12th, JEE","#16386b","#ffd84a","class","ANAND COACHING CENTRE"]],mM=[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","City Center Mall, Pandri",81.64642,21.25488],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","Lalganga Shopping Mall, GE Road",81.63938,21.24493],["dmart","\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D Mart, DD Nagar side of Ring Road",81.59231,21.23561],["vishal1","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","Vishal Mega Mart, Guru Ghasidas Plaza",81.62506,21.24038,-1,0],["vishal2","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F, \u092A\u0902\u0921\u0930\u0940","Vishal Mega Mart, Pandri",81.65325,21.25676,1,0],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","Magneto The Mall",81.68421,21.24067],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","City Mall 36",81.68575,21.23645],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","Ambuja City Centre",81.68768,21.2753],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","Zora The Mall",81.71441,21.23849],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","Colors Mall",81.65655,21.21717],["gate","\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917 \u0930\u0926\u094D\u0926\u093E","Ring Road, way to Bhilai and Durg",81.5505,21.2542]],gM=[["radiant","\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","The Radiant Way School",81.59148,21.25177],["statue","\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u092E\u0942\u0930\u094D\u0924\u093F","Vivekananda statue, Budha Talab",81.6335,21.2327],["samta","\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","Samta Colony",81.62453,21.24614],["shankar","\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","Shankar Nagar",81.6632,21.2523],["brahman","\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","Brahmanpara",81.62727,21.23878],["telibandha","\u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E \u091A\u094C\u0915","Telibandha Chowk",81.6721,21.2381],["ram","\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","Shree Ram Mandir",81.67988,21.23727],["aiims","\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS Raipur",81.5795,21.2564],["tatibandh","\u091F\u093E\u091F\u0940\u092C\u0902\u0927 \u091A\u094C\u0915","Tatibandh Chowk",81.5706,21.2594],["devendra","\u0926\u0947\u0935\u0947\u0902\u0926\u094D\u0930 \u0928\u0917\u0930","Devendra Nagar",81.64993,21.25795],["mowa","\u092E\u094B\u0935\u093E","Mowa",81.6743,21.2691],["gudhiyari","\u092D\u093E\u0930\u0924 \u092E\u093E\u0924\u093E \u091A\u094C\u0915, \u0917\u0941\u0922\u093C\u093F\u092F\u093E\u0930\u0940","Bharat Mata Chowk, Gudhiyari",81.62019,21.26078],["pachpedi","\u092A\u091A\u092A\u0947\u0921\u093C\u0940 \u0928\u093E\u0915\u093E","Pachpedi Naka",81.6498,21.2212],["bhatagaon","\u092D\u093E\u091F\u093E\u0917\u093E\u0902\u0935 \u091A\u094C\u0915","Bhatagaon",81.6207,21.2189],["mahadev","\u092E\u0939\u093E\u0926\u0947\u0935 \u0918\u093E\u091F","Mahadev Ghat",81.59182,21.21915],["energy","\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","Energy Park",81.69679,21.21403],["airport","\u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","Swami Vivekananda Airport",81.74026,21.18591],["khamtarai","\u0916\u092E\u0924\u0930\u093E\u0908","Khamtarai",81.6365,21.2835]],xM=[["civic","\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930","Civic Centre, Bhilai",81.34248,21.18689],["globe","\u0917\u094D\u0932\u094B\u092C \u091A\u094C\u0915","Globe Chowk",81.33879,21.18744],["jayanti","\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","Jayanti Stadium",81.34435,21.17925],["maitri","\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","Maitri Bagh Zoo",81.35313,21.17408],["bsp","\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","Bhilai Steel Plant, main gate",81.38462,21.19555],["equip","\u0907\u0915\u094D\u0935\u093F\u092A\u092E\u0947\u0902\u091F \u091A\u094C\u0915","Equipment Chowk",81.37796,21.2018],["power","\u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938","Power House",81.37586,21.2082],["khursipar","\u0916\u0941\u0930\u094D\u0938\u0940\u092A\u093E\u0930","Khursipar",81.40097,21.20771],["supela","\u0938\u0941\u092A\u0947\u0932\u093E \u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Supela Ghadi Chowk",81.34962,21.20641],["akash","\u0906\u0915\u093E\u0936 \u0917\u0902\u0917\u093E","Akash Ganga, Supela",81.35062,21.20536],["nehru","\u0928\u0947\u0939\u0930\u0942 \u0928\u0917\u0930","Nehru Nagar",81.32673,21.20658],["bhstn","\u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u0938\u094D\u091F\u0947\u0936\u0928","Bhilai Nagar Station",81.33485,21.20107],["sector9","\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Sector 9 Hospital",81.3163,21.18837],["risali","\u0930\u093F\u0938\u093E\u0932\u0940","Risali",81.33566,21.15858],["hudco","\u0939\u0941\u0921\u0915\u094B","Hudco",81.30801,21.1865],["bit","BIT \u0926\u0941\u0930\u094D\u0917","BIT Durg",81.2988,21.1924],["durg","\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928","Durg Junction",81.29187,21.19998],["busdurg","\u0926\u0941\u0930\u094D\u0917 \u092C\u0938 \u0938\u094D\u091F\u0948\u0902\u0921","Durg Bus Stand",81.28263,21.18674],["gandhid","\u0917\u093E\u0902\u0927\u0940 \u091A\u094C\u0915, \u0926\u0941\u0930\u094D\u0917","Gandhi Chowk, Durg",81.27551,21.18789],["rungta","\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","Rungta University",81.3463,21.23419],["csvtu","CSVTU \u092D\u093F\u0932\u093E\u0908","CSVTU, Newai",81.36945,21.1361],["iit","IIT \u092D\u093F\u0932\u093E\u0908","IIT Bhilai",81.318,21.2446]],vM=[["surya","\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","Surya Treasure Island Mall",81.32287,21.21864],["gate","\u0930\u0907\u092A\u0941\u0930 \u0930\u0926\u094D\u0926\u093E","Way to Raipur",81.4175,21.2061]],vd={raipur:{id:"raipur",dir:"",hi:"\u0930\u0907\u092A\u0941\u0930",en:"Raipur",to:"bhilai",hub:"gol",stn:"station",rail:"\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928  RAIPUR JN",hosp:"mekahara",hospHi:"\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Ambedkar Hospital",taxi:"station",race:["jai","ghadi","gandhi","marine"],raceHi:"\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",bus:["station","fafadih","sharda","jai","ghadi","oxy","gandhi","marine"],busHi:"\u091F\u0947\u0938\u0928 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",busEn:"station to Marine Drive",gate:["\u092D\u093F\u0932\u093E\u0908 - \u0926\u0941\u0930\u094D\u0917","BHILAI - DURG"],places:uM,more:gM,shops:dM,local:pM,big:mM},bhilai:{id:"bhilai",dir:"bhilai/",hi:"\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917",en:"Bhilai-Durg",to:"raipur",hub:"civic",stn:"durg",rail:"\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928  DURG JN",hosp:"sector9",hospHi:"\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Sector 9 Hospital",taxi:"civic",race:["jayanti","civic","globe","bhstn"],raceHi:"\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E \u0932\u0947 \u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u091F\u0947\u0938\u0928",bus:["durg","bit","hudco","sector9","globe","civic","supela","power"],busHi:"\u0926\u0941\u0930\u094D\u0917 \u091F\u0947\u0938\u0928 \u0932\u0947 \u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938",busEn:"Durg station to Power House",gate:["\u0930\u0907\u092A\u0941\u0930","RAIPUR"],places:xM,more:[],shops:[],local:[],big:vM}};var qe=(i,t,e)=>Math.max(t,Math.min(e,i)),ti=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var Oh=class{constructor(t,e,n){this.w=t,this.scene=e,this.x=this.z=this.y=this.h=this.vx=this.vz=this.vy=0,this.steer=0,this.onFoot=!1,this.roll=this.pitch=0,this.root=new wn,this.body=new wn,this.root.add(this.body),e.add(this.root),this.mat=t.q.shine?new Ur({vertexColors:!0,roughness:.34,metalness:.15,envMapIntensity:1}):new Ae({vertexColors:!0}),this.brake={value:0},ds(this.mat,{glow:!0,brake:this.brake}),this.shadow=t.q.shadow>0,this.walkMat=Rh(),this.man=new jt(Lh("shirt"),this.walkMat.m),this.man.customDepthMaterial=this.walkMat.depth,this.man.visible=!1,this.man.castShadow=!0,e.add(this.man),this.phase=0,this.hero="m",this.setHero("m"),this.setVehicle("car","#c5342b")}setHero(t){this.hero=t;let e=Lh(t==="f"?"kurti":"shirt"),n=e.attributes.color,s=P(hd[t]);for(let r=0;r<n.count;r++)n.getX(r)>.98&&n.getY(r)>.98&&n.getZ(r)>.98&&n.setXYZ(r,...s);this.man.geometry.dispose(),this.man.geometry=e,this.rider&&this.setVehicle(this.type,this.col)}setVehicle(t,e){this.type=t,this.col=e;let n=this.S=Le[t];this.root.traverse(l=>l.geometry?.dispose()),this.body.clear(),this.root.children.filter(l=>l!==this.body).forEach(l=>this.root.remove(l)),this.wheels=[];let s=Ka(t,!1).clone(),r=s.attributes.color,o=P(e);for(let l=0;l<r.count;l++)r.getX(l)>.98&&r.getY(l)>.98&&r.getZ(l)>.98&&r.setXYZ(l,...o);this.shell=s;let a=new jt(s,this.mat);if(a.castShadow=!0,this.body.add(a),t!=="bus"&&t!=="truck"&&t!=="cycle"){let l={car:.58,suv:.59,police:.59,ambulance:.5,auto:.62,bike:.72,jeep:.44}[t];for(let c of t==="bike"||t==="auto"?[-1]:[1,-1]){let f=new jt(new yn(t==="bike"?.26:.5,.13),_M());f.position.set(0,l,c*(n.hl+(t==="jeep"?.08:t==="auto"?.04:t==="bike"?.06:.035))),f.rotation.y=c<0?Math.PI:0,this.body.add(f)}}if(this.rider=cd[t]?new Ah(t,this.w.plain,this.shadow,this.hero):null,this.rider&&(this.body.add(this.rider.g),this.rider.update(1,{vf:0})),this.guest=null,t==="auto"&&(this.guest=new jt(Em(),this.w.plain),this.guest.visible=!1,this.body.add(this.guest)),t!=="truck"){let l=Rm(n.r,t==="cycle"?.045:t==="bike"?.11:t==="bus"?.26:t==="auto"?.14:.2),c=t==="cycle"?[[0,.56],[0,-.52]]:t==="bike"?[[0,.68],[0,-.62]]:t==="auto"?[[0,1.02],[.56,-.95],[-.56,-.95]]:t==="bus"?[[1.06,3.1],[-1.06,3.1],[1.06,-2.9],[-1.06,-2.9]]:[[n.track,n.wb/2],[-n.track,n.wb/2],[n.track,-n.wb/2],[-n.track,-n.wb/2]];for(let[f,h]of c){let d=new wn,u=new jt(l,this.w.plain);d.position.set(f,n.r,h),d.add(u),d.front=h>0,this.root.add(d),this.wheels.push(d),u.castShadow=!0}}}get speed(){return Math.hypot(this.vx,this.vz)}put(t,e,n,s=0){Object.assign(this,{x:t,z:e,h:n,y:s,vx:0,vz:0,vy:0,steer:0,yr:0,vf0:0,pv:0,rv:0,hv:0,roll:0,pitch:0,heave:0,lean:0}),this.w.height(t,e,s)}step(t,e,n){this.onFoot?this.walk(t,e):this.drive(t,e,n)}drive(t,e,n){let s=this.S,r=Math.sin(this.h),o=Math.cos(this.h),a=this.vx*r+this.vz*o,l=this.vx*o-this.vz*r,c=this.y>this.gy+.25,f=Math.min(.62,9.5*s.wb/(a*a+4)+.035),h=e.steer*f;this.steer+=qe(h-this.steer,-3.4*t,3.4*t)*(Math.abs(h)<Math.abs(this.steer)?1.7:1),this.road=this.w.nearest(this.x,this.z,16,9,this.y);let d=!this.road||this.road.d>this.road.e.w/2+1.4,u=s.top*(d?.5:1);if(c)this.slip=0;else{e.gas>0&&(a+=(a<0?16:s.acc*(1-Math.max(0,a)/u))*e.gas*t),e.brake>0&&(a+=(a>.4?-19:a>-8?-s.acc*.7:0)*e.brake*t),e.gas<=0&&e.brake<=0&&(a-=Math.sign(a)*Math.min(Math.abs(a),(1.6+Math.abs(a)*.1)*t)),a>u&&(a-=(a-u)*2*t),e.hand&&(a-=Math.sign(a)*Math.min(Math.abs(a),5.5*t));let A=e.hand&&Math.abs(a)>5,T=A?1.5:Math.abs(l)>3.4?s.grip*.42:s.grip;l*=Math.exp(-T*t);let I=a*Math.tan(this.steer)/s.wb;A&&(I=I*1.45+e.steer*.55*Math.sign(a)),I=qe(I,-2.5,2.5),this.yr=(this.yr||0)+(I-(this.yr||0))*Math.min(1,t*11),this.h=ti(this.h+this.yr*t),this.slip=Math.abs(l)>2.6||A&&Math.abs(this.steer)>.05?Math.min(1,Math.abs(l)/6+.25):0}let p=Math.sin(this.h),m=Math.cos(this.h),g=r*a+o*l,x=o*a-r*l;a=g*p+x*m,l=g*m-x*p;let _=(this.yr||0)*a;this.vx=p*a+m*l,this.vz=m*a-p*l;let S=this.x,M=this.z;this.x+=this.vx*t,this.z+=this.vz*t,this.vf=a,this.collide(s,n,S,M),this.ground(t,S,M);let w=Math.min(1,t*8),b=this.type==="bike"||this.type==="cycle";this.spin=(this.spin||0)+a*t/s.r,this.springs(t,a,b?0:_,d),this.lean=(this.lean||0)+(b?qe(-_*.055,-.62,.62)-(this.lean||0):-(this.lean||0))*w,this.brake.value+=((e.brake>0&&a>.5?1:0)-this.brake.value)*Math.min(1,t*14),this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.h,0);let v=(this.w.height(this.x+p*1.4,this.z+m*1.4,this.y+.2)-this.w.height(this.x-p*1.4,this.z-m*1.4,this.y+.2))/2.8;this.tilt=(this.tilt||0)+(qe(-Math.atan(v),-.12,.12)-(this.tilt||0))*w,this.root.rotateX(this.tilt);let y=b?this.lean:0;this.body.rotation.set(this.pitch,0,b?y:this.roll),this.body.position.y=this.heave;for(let A of this.wheels)A.x0??=A.position.x,A.rotation.set(0,A.front?this.steer*1.1:0,y),b&&(A.position.x=-Math.sin(y)*s.r,A.position.y=Math.cos(y)*s.r),A.children[0].rotation.x=this.spin;this.rider?.update(t,this),this.off=d}springs(t,e,n,s){let r={bus:1.5,truck:1.4,auto:1.9,jeep:1.7,suv:1.25,police:1,ambulance:1.35,bike:.9,cycle:.3}[this.type]||1,o=qe((e-(this.vf0??e))/t,-24,14);this.vf0=e,this.ax=(this.ax||0)+(o-(this.ax||0))*Math.min(1,t*12);let a=95/r,l=6.2/Math.sqrt(r),c=Math.min(1,Math.abs(e)/14),f=this.spin*.33,h=(Math.sin(f*1.9)+Math.sin(f*4.7+1))*c*(s?1.5:.22),d=Math.sin(f*2.6+2)*c*(s?1.3:.16),u=this.type==="cycle"?0:Math.sin(this.hum=(this.hum||0)+t*75)*(1-c)*.04;this.pv=(this.pv||0)+((-this.ax*.0036*r-this.pitch)*a+h*.8-(this.pv||0)*l)*t,this.rv=(this.rv||0)+((n*.0085*r-this.roll)*a+d*1.1+u-(this.rv||0)*l)*t,this.heave||=0,this.hv=(this.hv||0)+(-this.heave*a+h*2+u-(this.hv||0)*l)*t,this.pitch=qe(this.pitch+this.pv*t,-.11,.11),this.roll=qe(this.roll+this.rv*t,-.17,.17),this.heave=qe(this.heave+this.hv*t,-.09,.12)}collide(t,e,n,s){let r=Math.max(1,Math.round(t.hl/t.hw)),o=Math.sin(this.h),a=Math.cos(this.h);for(let f=0;f<2;f++)for(let h=0;h<=r;h++){let d=(h/r*2-1)*(t.hl-t.hw*.9),u=this.w.hit(this.x+o*d,this.z+a*d,t.hw,this.y);if(!u)continue;this.x+=u[0]*u[2],this.z+=u[1]*u[2];let p=this.vx*u[0]+this.vz*u[1];if(p<0){this.vx-=u[0]*p*1.25,this.vz-=u[1]*p*1.25;let m=Math.min(1,-p*.05);if(this.vx*=1-m,this.vz*=1-m,this.yr=(this.yr||0)+qe((u[0]*a-u[1]*o)*Math.sign(d)*-p*.05,-1,1),-p>2.2){let g=Math.min(1.6,-p*.13);this.pv=(this.pv||0)+(u[0]*o+u[1]*a)*-g,this.rv=(this.rv||0)+(u[0]*a-u[1]*o)*g,this.hv=(this.hv||0)+g*.5,e.crash?.(-p,u[3])}}}this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=n,this.z=s,this.speed>3&&e.crash?.(4,"water"),this.vx*=-.35,this.vz*=-.35);let l=this.w.hx-8,c=this.w.hz-8;(Math.abs(this.x)>l||Math.abs(this.z)>c)&&(this.x=qe(this.x,-l,l),this.z=qe(this.z,-c,c),this.vx*=.8,this.vz*=.8,e.edge?.())}ground(t,e,n){let s=this.w.height(this.x,this.z,this.y);if(this.y>1.2&&s<this.y-1.2&&!this.vy){let r=this.w.nearest(e,n,14,9,this.y);if(r&&r.y>.6){let o=Math.max(0,r.e.w/2-1),a=r.d||1;this.x=r.x+(e-r.x)/a*Math.min(a,o),this.z=r.z+(n-r.z)/a*Math.min(a,o);let l=this.vx*r.dx+this.vz*r.dz;this.vx=r.dx*l*.97,this.vz=r.dz*l*.97,s=this.w.height(this.x,this.z,this.y)}}this.gy=s,this.y>s+.3?(this.vy=(this.vy||0)-22*t,this.y=Math.max(s,this.y+this.vy*t),this.y===s&&(this.hv=Math.max(-1.4,this.vy*.16),this.vy=0)):(this.vy=0,this.y+=(s-this.y)*Math.min(1,t*16))}walk(t,e){this.h=ti(this.h+e.steer*2.6*t);let n=e.gas>0?e.hand?7.2:4.6:e.brake>0?-2:0;this.wv=(this.wv||0)+(n-(this.wv||0))*Math.min(1,t*9);let s=this.x,r=this.z;this.vx=Math.sin(this.h)*this.wv,this.vz=Math.cos(this.h)*this.wv,this.x+=this.vx*t,this.z+=this.vz*t;let o=this.w.hit(this.x,this.z,.35,this.y);o&&(this.x+=o[0]*o[2],this.z+=o[1]*o[2]),this.road=this.w.nearest(this.x,this.z,16,9,this.y),this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=s,this.z=r),this.ground(t,s,r),this.slip=0,this.vf=this.wv;let a=Math.abs(this.wv);this.phase+=this.wv*t*(3.5-Math.min(1.5,a*.3)),this.idle=a>.3?0:(this.idle||0)+t,this.walkMat.u.act.value.set(this.phase,a<.15?0:Math.min(1.5,.55+a*.16),this.idle>1.5?1:0),this.man.position.set(this.x,this.y+.12,this.z),this.man.rotation.y=this.h}exit(){this.onFoot=!0;let t=this.S.hw+.7,e=this.x-Math.cos(this.h)*t,n=this.z+Math.sin(this.h)*t;this.w.hit(e,n,.4)&&(e=this.x+Math.cos(this.h)*t,n=this.z-Math.sin(this.h)*t),this.left={t:this.type,c:this.col,x:this.x,z:this.z,h:this.h,y:this.y},this.x=e,this.z=n,this.vx=this.vz=this.wv=0,this.man.visible=!0}enter(t,e,n,s,r,o){this.onFoot=!1,this.man.visible=!1,this.root.visible=!0,this.setVehicle(t,e),this.put(n,s,r,o)}},_d;function _M(){return _d||(_d=new Ae({map:oi(Dn(256,64,i=>{i.fillStyle="#fff",i.fillRect(0,0,256,64),i.strokeStyle=i.fillStyle="#111",i.lineWidth=5,i.strokeRect(4,4,248,56),i.font="700 40px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("CG04 R 0001",128,35)}))})),_d}var Fm=["car","bike","auto","bike","car","suv","auto","bike","bus","truck","car","auto","jeep","cycle","bike","cycle"],Bh=class{constructor(t,e,n){this.w=t,this.q=n,this.a=[],this.M={},this.cops=[];for(let c of Object.keys(Le)){let f=new an(Ka(c,!0),t.shiny,c==="police"?4:n.traffic);f.setColorAt(0,new Ft(1,1,1)),f.frustumCulled=!1,f.count=0,f.castShadow=n.shadow>0,e.add(f),this.M[c]=f}let s=Rh(!0),r=Rh(!0,!0);this.P=["shirt","kurta","sari","dog"].map(c=>{let f=c==="dog"?r:s,h=c==="dog"?wm():Lh(c),d=new an(h,f.m,n.peds+14);return d.act=new Cr(new Float32Array((n.peds+14)*3),3),h.setAttribute("act",d.act),d.customDepthMaterial=f.depth,d.setColorAt(0,new Ft(1,1,1)),d.frustumCulled=!1,d.count=0,d.castShadow=n.shadow>0,e.add(d),d}),this.peds=[];let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,6,32,32,32);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.6,"rgba(0,0,0,.4)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),this.sh=new an(new yn(1,1).rotateX(-Math.PI/2),new tn({map:new si(o),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n.traffic+10),this.sh.frustumCulled=!1,this.sh.renderOrder=1,e.add(this.sh),this.li=new an(new yn(1,1).rotateX(-Math.PI/2),new tn({map:yM(),transparent:!0,blending:Vi,depthWrite:!1,fog:!1,opacity:.55}),n.traffic+6),this.li.frustumCulled=!1,this.li.renderOrder=2,e.add(this.li),this.o=new Oe,this.o.rotation.order="YXZ",this.c=new Ft,this.copT=0}path(t,e,n,s){n=qe(n,0,t.len);let r=e>0?n:t.len-n,o=0;for(;o<t.N-2&&t.s[o+1]<r;)o++;let a=t.s[o+1]-t.s[o]||1,l=qe((r-t.s[o])/a,0,1),c=(t.x[o+1]-t.x[o])/a*e,f=(t.z[o+1]-t.z[o])/a*e;return[t.x[o]+(t.x[o+1]-t.x[o])*l+f*s,t.z[o]+(t.z[o+1]-t.z[o])*l-c*s,c,f,t.y[o]+(t.y[o+1]-t.y[o])*l]}lane(t,e){let n=Le[e].hw;return e==="cycle"?t.w/2-.75:t.o?(Math.random()-.35)*(t.w/2-n-.5)*1.1:qe(t.w/4+(Math.random()-.3)*.8,.2,t.w/2-n)}spawn(t,e){for(let n=0;n<14;n++){let s=Math.random()*6.283,r=e?25+Math.random()*200:120+Math.random()*130,o=t.x+Math.sin(s)*r,a=t.z+Math.cos(s)*r;if(!e&&Math.cos(s-this.camH)>.55&&r<190)continue;let l=this.w.nearest(o,a,60,Math.random()<.75?3:5)||this.w.nearest(o,a,40,5);if(!l||l.e.shut||l.e.len<14||l.e.w<4.7||Math.hypot(l.x-t.x,l.z-t.z)<(e?28:70)||this.a.some(m=>Math.hypot(m.x-l.x,m.z-l.z)<13))continue;let c=Fm[Math.random()*Fm.length|0];l.e.k>3&&(c==="bus"||c==="truck")&&(c="bike"),c==="cycle"&&l.e.k<2&&(c="bike");let f=l.e.o||Math.random()<.5?1:-1,h=f>0?l.s:l.e.len-l.s,d=this.lane(l.e,c),u=this.path(l.e,f,h,d),p=Le[c].cols;return{t:c,c:p[Math.random()*p.length|0],e:l.e,dir:f,s:h,off:d,x:u[0],z:u[1],y:u[4],h:Math.atan2(u[2],u[3]),v:4,vm:.75+Math.random()*.45,stun:0,block:0,kx:0,kz:0}}return null}next(t){let e=this.w.nodes[t.dir>0?t.e.b:t.e.a],n=this.w.dirAt(t.e,e),s=t.t==="bus"||t.t==="truck",r=null,o=-1e9;for(let a of e.e){if(a===t.e)continue;let l=this.w.nodes[a.a]===e?1:-1;if(a.o&&l<0||a.w<4.5||a.shut)continue;let c=this.w.dirAt(a,e),f=-(c[0]*n[0]+c[1]*n[1]);if(f<-.75)continue;let h=f*1.4-Math.abs(a.k-Math.min(t.e.k,3))*.5-(s&&a.k>3?6:0)-(a.len<9&&a.k>3?2:0)+Math.random()*1.7;h>o&&(o=h,r=[a,l])}if(!r){if(t.e.o)return!1;r=[t.e,-t.dir]}return t.e=r[0],t.dir=r[1],t.s=0,t.off=this.lane(t.e,t.t),!0}update(t,e,n,s,r){this.camH=s;let o=this.a,a=e.speed;if(o.length<this.q.traffic){let l=this.spawn(e,this.fresh>0);l&&o.push(l),this.fresh>0&&this.fresh--}for(let l=o.length-1;l>=0;l--){let c=o[l],f=Le[c.t],h=Math.hypot(c.x-e.x,c.z-e.z);if(h>290||c.block>9&&h>60){o.splice(l,1);continue}let d=Math.sin(c.h),u=Math.cos(c.h),p=Math.min(f.top*.62,[15,13,11,9.5,7,6][c.e.k])*c.vm,m=c.e.len-c.s;m<14&&(p=Math.min(p,5+m*.35));{let y=c.e.sg?.[c.dir>0?1:0];c.wait=0,y&&m<34&&m>y.back+f.hl-1.5&&this.lights.state(y)<2&&(m-y.back-f.hl>c.v*.55||c.v<3)&&(c.wait=1,p=Math.min(p,Math.max(0,(m-y.back-f.hl-.3)*.75)))}let g=1e9,x=null,_=(y,A,T,I)=>{let N=y-c.x,D=A-c.z,U=N*d+D*u,$=Math.abs(N*u-D*d);if(U>0&&U<24&&$<f.hw+T+.25){let X=U-f.hl-T;X<g&&(g=X,x=I)}};for(let y of o)if(y!==c&&Math.abs(y.y-c.y)<2){if(Math.cos(y.h-c.h)<-.3&&Math.hypot(y.x-c.x,y.z-c.z)<12&&l<o.indexOf(y))continue;_(y.x,y.z,Le[y.t].hw+(Math.cos(y.h-c.h)>.7?Le[y.t].hl*.8:0),y)}if(Math.abs(e.y-c.y)<2&&_(e.x,e.z,e.onFoot?.5:e.S.hw+.5,e),h<90)for(let y of this.w.solids.get(Math.floor((c.x+d*5)/25)*4096+Math.floor((c.z+u*5)/25))||[])y[3]==="cow"&&_(y[0],y[1],.7,"cow");if(g<16&&(p=Math.min(p,Math.max(0,(g-1.6)*1.1))),c.stun>0&&(c.stun-=t,p=0),x?.wait&&g<5&&(c.wait=1),g<4&&c.v<.6&&!c.wait?(c.block+=t,x===e&&!c.honk&&c.block>1.4&&(c.honk=1,n.honk?.(c,h)),c.block>4&&x!==e&&(c.off+=(Math.random()-.5)*2,c.s+=.6,c.block>6&&(c.block=2),(h>30||x==="cow")&&(c.x+=d*.8*t,c.z+=u*.8*t,p=Math.max(p,1.4)))):(c.block=0,g>8&&(c.honk=0)),x&&g<13&&m>22&&f.hl<3&&x.x!==void 0&&(x===e?e.speed<2&&!e.onFoot:x.v<5&&!x.wait&&!x.stun)){let y=(x.x-c.x)*u-(x.z-c.z)*d,A=f.hw+(x===e?e.S:Le[x.t]).hw+.55,T=c.e.w/2-f.hw-.1,I=c.e.o?-T:f.hw+.1,N=c.off+y-A,D=c.off+y+A,U=N>=I-.3?N:D<=T+.3?D:null;U!==null&&Math.abs(U-c.off)>.05&&Math.abs(y)<A&&(c.off+=qe(U-c.off,-1.5*t,1.5*t),g<3&&(p=Math.max(p,1.2)),g<.8&&(p=Math.min(p,.5)))}if(c.v+=qe(p-c.v,-13*t,f.acc*.5*t),c.s+=c.v*t,c.s>=c.e.len&&!this.next(c)){o.splice(l,1);continue}e.type==="ambulance"&&!e.onFoot&&h<34&&(c.off+=(Math.max(c.off,c.e.w/2-f.hw*.7)-c.off)*Math.min(1,t*1.6),c.v=Math.min(c.v,5));let S=this.path(c.e,c.dir,c.s,c.off),M=this.path(c.e,c.dir,c.s+3+c.v*.35,c.off),w=Math.min(1,t*(1.5+c.v*.35)),b=c.x,v=c.z;if(c.x+=(S[0]-c.x)*w+S[2]*c.v*t*(1-w),c.z+=(S[1]-c.z)*w+S[3]*c.v*t*(1-w),c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=Math.exp(-3*t),c.kz*=Math.exp(-3*t),c.y+=(S[4]-c.y)*Math.min(1,t*6),c.v>.3){let y=c.x-b,A=c.z-v,T=Math.hypot(y,A)>.004?Math.atan2(y*.5+(M[0]-c.x)*.5*c.v*t/4,A*.5+(M[1]-c.z)*.5*c.v*t/4):c.h;c.h=ti(c.h+qe(ti(T-c.h),-2.6*t,2.6*t))}!e.onFoot&&Math.abs(e.y-c.y)<2&&h<9&&this.bump(e,c,f,n)}this.police(t,e,n,r),this.people(t,e,n,a);for(let l of o)this.sway(l,t);for(let l of this.cops)this.sway(l,t);this.draw(e)}sway(t,e){let n=t.t==="bike"||t.t==="cycle",s=ti(t.h-(t.h0??t.h))/e,r=(t.v-(t.v0??t.v))/e,o=Math.min(1,e*6);t.h0=t.h,t.v0=t.v,t.roll=(t.roll||0)+(qe(s*t.v*(n?-.07:.011),n?-.42:-.1,n?.42:.1)-(t.roll||0))*o,t.pitch=(t.pitch||0)+(qe(-r*.006,-.05,.06)-(t.pitch||0))*o}bump(t,e,n,s){let r=[Math.sin(t.h),Math.cos(t.h)],o=[Math.sin(e.h),Math.cos(e.h)],a=t.S.hw*1.02,l=n.hw*1.02,c=t.S.hl-a*.9,f=n.hl-l*.9;for(let h of[-1,0,1])for(let d of n.hl>3?[-1,-.5,0,.5,1]:[-1,0,1]){let u=t.x+r[0]*c*h-e.x-o[0]*f*d,p=t.z+r[1]*c*h-e.z-o[1]*f*d,m=Math.hypot(u,p)||.01,g=a+l-m;if(g<=0)continue;let x=u/m,_=p/m,S=n.hl>3||e.cop?.85:n.hw<.5?.25:.55;t.x+=x*g*S,t.z+=_*g*S,e.cop||(e.x-=x*g*(1-S),e.z-=_*g*(1-S));let M=(t.vx-o[0]*e.v)*x+(t.vz-o[1]*e.v)*_;M<0&&(t.vx-=x*M*S*1.15,t.vz-=_*M*S*1.15,e.kx=(e.kx||0)+x*M*(1-S)*1.6,e.kz=(e.kz||0)+_*M*(1-S)*1.6,M<-2.5&&(e.stun=1.6,e.v*=.3,s.crash?.(-M,e.cop?"police":"vehicle",e)))}}police(t,e,n,s){let r=e.heat>=3?3:e.heat>=2?2:e.heat>=1?1:0;if(this.copT-=t,this.cops.length<r&&this.copT<=0){let a=Math.random()*6.283,l=this.w.nearest(e.x+Math.sin(a)*130,e.z+Math.cos(a)*130,70,5);l&&Math.hypot(l.x-e.x,l.z-e.z)>60?(this.cops.push({cop:1,x:l.x,z:l.z,y:l.y,h:Math.atan2(l.dx,l.dz),v:6,t:"police",c:"#f4f5f7",route:null,rt:0,off:0}),this.copT=3,n.siren?.()):this.copT=.4}!r&&this.cops.length&&this.cops.every(a=>Math.hypot(a.x-e.x,a.z-e.z)>60)&&(this.cops.length=0);let o=1e9;for(let a=this.cops.length-1;a>=0;a--){let l=this.cops[a],c=Math.hypot(e.x-l.x,e.z-l.z),f=Le.police;if(o=Math.min(o,c),c>330){this.cops.splice(a,1),this.copT=4;continue}let h=e.x+e.vx*.4,d=e.z+e.vz*.4;if(l.rt-=t,r&&c>26){l.rt<=0&&(l.route=this.route(l.x,l.z,e.x,e.z,l.y),l.ri=0,l.rt=1.6+Math.random()*.6);let x=l.route;if(x&&x.length>2){for(;l.ri<x.length-1&&Math.hypot(x[l.ri][0]-l.x,x[l.ri][1]-l.z)<7+l.v*.3;)l.ri++;h=x[l.ri][0],d=x[l.ri][1]}}let u=ti(Math.atan2(h-l.x,d-l.z)-l.h),p=r?Math.min(f.top*.92,9+c*.35+e.speed*.9):5;Math.abs(u)>.5&&(p=Math.min(p,9)),c<9&&(p=Math.min(p,e.speed+(c>5.6?1.5:0))),r||(u=0),l.back>0&&(l.back-=t,p=-5,u=-u),l.v+=qe(p-l.v,-16*t,f.acc*t),l.h=ti(l.h+qe(u*3,-2.1,2.1)*t*qe(Math.abs(l.v)/5,0,1)*Math.sign(l.v||1));let m=l.x,g=l.z;l.x+=Math.sin(l.h)*l.v*t,l.z+=Math.cos(l.h)*l.v*t;for(let x of[-1.2,1.2]){let _=this.w.hit(l.x+Math.sin(l.h)*x,l.z+Math.cos(l.h)*x,.85,l.y);_&&(l.x+=_[0]*_[2],l.z+=_[1]*_[2],l.v*=.93)}Math.hypot(l.x-m,l.z-g)<.25*Math.abs(l.v)*t+.002&&c>8?(l.stuck=(l.stuck||0)+t,l.stuck>.8&&(l.back=1.1,l.stuck=0)):l.stuck=0,l.y+=(this.w.height(l.x,l.z,l.y+.4)-l.y)*Math.min(1,t*10);for(let x of this.cops)if(x!==l){let _=l.x-x.x,S=l.z-x.z,M=Math.hypot(_,S);M<3&&M>.01&&(l.x+=_/M*(3-M)*.5,l.z+=S/M*(3-M)*.5)}!e.onFoot&&c<9&&Math.abs(e.y-l.y)<2&&this.bump(e,l,f,{crash:(x,_)=>n.crash?.(x*.5,"police")})}this.copD=o}route(t,e,n,s,r=0){let o=this.w,a=o.nearest(t,e,120,9,r)||o.nearest(t,e,200),l=o.nearest(n,s,120);if(!a||!l)return null;let c=new Map,f=new Map,h=[],d=(y,A)=>{let T=h.length;for(h.push([y,A]);T;){let I=T-1>>1;if(h[I][0]<=y)break;h[T]=h[I],T=I}h[T]=[y,A]},u=()=>{let y=h[0],A=h.pop();if(h.length){let T=0;for(;;){let I=T*2+1;if(I>=h.length||(I+1<h.length&&h[I+1][0]<h[I][0]&&I++,h[I][0]>=A[0]))break;h[T]=h[I],T=I}h[T]=A}return y},p=y=>Math.hypot(o.nodes[y].x-l.x,o.nodes[y].z-l.z),m=(y,A)=>{A<(c.get(y)??1e9)&&(c.set(y,A),f.set(y,null),d(A+p(y),y))};m(a.e.b,a.e.len-a.s),a.e.o||m(a.e.a,a.s);let g=new Set,x=null,_=l.e.a,S=l.e.o?-1:l.e.b,M=0;if(a.e===l.e&&(!a.e.o||l.s>a.s))return this.cut(a.e,a.s,l.s);for(;h.length&&M++<4e4;){let[,y]=u();if(g.has(y))continue;if(g.add(y),y===_||y===S){x=y;break}let A=c.get(y);for(let T of o.nodes[y].e){let I=T.a===y;if(!I&&T.o)continue;let N=I?T.b:T.a,D=A+T.len*[1,1,1.05,1.1,1.4,1.7][T.k];D<(c.get(N)??1e9)&&(c.set(N,D),f.set(N,[y,T,I]),d(D+p(N),N))}}if(x===null)return null;let w=[],b=x;for(;;){let y=f.get(b);if(!y)break;let A=[];for(let T=0;T<y[1].N;T++){let I=y[2]?T:y[1].N-1-T;A.push([y[1].x[I],y[1].z[I]])}w.push(A),b=y[0]}let v=this.cut(a.e,a.s,b===a.e.b?a.e.len:0);return w.reverse().forEach(y=>v.push(...y)),v.push(...this.cut(l.e,x===l.e.a?0:l.e.len,l.s)),v}cut(t,e,n){let s=[],r=this.path(t,1,e,0),o=this.path(t,1,n,0);s.push([r[0],r[1]]);let a=[...Array(t.N).keys()].filter(l=>t.s[l]>Math.min(e,n)&&t.s[l]<Math.max(e,n));e>n&&a.reverse();for(let l of a)s.push([t.x[l],t.z[l]]);return s.push([o[0],o[1]]),s}people(t,e,n,s){let r=this.peds;if(r.length<this.q.peds){let o=Math.random()*6.283,a=25+Math.random()*60,l=this.w.nearest(e.x+Math.sin(o)*a,e.z+Math.cos(o)*a,30,5);if(l&&!l.e.br&&l.e.len>10){let c=Math.random()<.5?1:-1,f=l.e.o?c:Math.random()<.5?1:-1;r.push({e:l.e,dir:c,s:c>0?l.s:l.e.len-l.s,off:f*(l.e.w/2+(l.e.k<=2?1:.3)),k:Math.random()<.1?3:Math.random()*3|0,ph:Math.random()*6,c:["#d9482b","#2f6fae","#e8b53a","#3f8f5f","#c04a8a","#f0ece0","#6a4a9a","#1f8a8a"][Math.random()*8|0],v:1+Math.random()*.5,jump:0,x:l.x,z:l.z,jx:0,jz:0,new:1});let h=r[r.length-1];if(h.k!==3&&!r.some(d=>d.drunk)&&Math.random()<.12&&!this.w.places.some(d=>Math.abs(d.x-h.x)<90&&Math.abs(d.z-h.z)<90))h.drunk=1,h.k=Math.random()*2|0,h.v=.55;else if(h.k===3)h.c=["#a8784a","#d8c4a0","#3a2c24","#e8e2d6"][Math.random()*4|0],h.v=1.3+Math.random()*1.2;else if(Math.random()<.28&&r.length<this.q.peds){h.talk=1;let d=this.path(h.e,h.dir,h.s,h.off);this.w.hit(d[0],d[1],.3)||r.push({...h,k:(h.k+1)%3,c:"#2f6fae",ph:h.ph+2,talk:-1})}}}for(let o=r.length-1;o>=0;o--){let a=r[o],l=a.x,c=a.z;a.drunk&&(a.ph0??=Math.random()*9);let f=a.drunk?Jt.time.value+a.ph0:0;a.talk||(a.s+=a.v*t*(a.jump>0?0:a.drunk?Math.max(-.35,.8+Math.sin(f*.7)*1.1):1)),a.s<0&&(a.s=0),a.s>a.e.len&&(a.dir*=-1,a.s=0,a.off*=-1);let h=this.path(a.e,a.dir,a.s,a.off+(a.drunk&&f?Math.sin(f*.9)*.7*Math.sign(a.off):0));if(a.jump>0){a.jump-=t,a.x+=a.jx*t,a.z+=a.jz*t;let _=this.w.hit(a.x,a.z,.4);_&&(a.x+=_[0]*_[2],a.z+=_[1]*_[2])}else{let _=a.new?1:Math.min(1,t*3);a.new=0;let S=(a.talk||0)*.42;a.x+=(h[0]+h[2]*S-a.x)*_,a.z+=(h[1]+h[3]*S-a.z)*_;let M=Math.atan2(h[2],h[3])+(a.talk>0?Math.PI:0);if(a.h=a.h===void 0?M:ti(a.h+ti(M-a.h)*Math.min(1,t*7)),this.w.hit(a.x,a.z,.1)){r.splice(o,1);continue}}let d=a.x-e.x,u=a.z-e.z,p=Math.hypot(d,u);if(p>105){r.splice(o,1);continue}if(!e.onFoot&&s>3.5&&a.jump<=0&&p<3+s*.42){let _=e.vx/s,S=e.vz/s,M=d*_+u*S,w=d*S-u*_;if(M>-1&&Math.abs(w)<e.S.hw+1.1){let b=w>=0?1:-1,v=(e.S.hw+1.7-Math.abs(w))/Math.max(.18,Math.min(.5,M/s));a.jump=.55,a.jx=S*b*Math.min(14,v),a.jz=-_*b*Math.min(14,v),a.h=Math.atan2(a.jx,a.jz),M<5&&n.scare?.(a)}}let m=e.onFoot?.6:e.S.hw+.35;p<m&&!e.onFoot&&(a.x+=d/(p||1)*(m-p+.3),a.z+=u/(p||1)*(m-p+.3));let g=Math.min(7,Math.hypot(a.x-l,a.z-c)/t),x=a.k===3;a.sv=(a.sv||0)+(g-(a.sv||0))*Math.min(1,t*10),a.ph+=a.sv*t*(x?7:a.sv>2.5?2:3.5)}}blocks(t){let e=this.eye;if(!e)return!1;let n=Le[t.t],s=t.x-e.x,r=t.z-e.z,o=Math.sin(t.h),a=Math.cos(t.h);if(Math.abs(s*o+r*a)<n.hl+1.6&&Math.abs(s*a-r*o)<n.hw+1)return!0;let l=this.at.x-e.x,c=this.at.z-e.z,f=Math.hypot(l,c)||1,h=(s*l+r*c)/f;return n.ch>1.7&&h>0&&h<f-1&&Math.abs(s*c-r*l)/f<n.hw+1.2}draw(t){let e={},n=this.o;for(let h in this.M)e[h]=0;let s=0,r=0,o=Jt.night.value>.3,a=(h,d,u,p,m)=>{n.position.set(h,d+.19,u),n.rotation.set(0,p,0),n.scale.set(m.hw*2.7,1,m.hl*2.35),n.updateMatrix(),this.sh.setMatrixAt(s++,n.matrix),o&&(n.position.set(h+Math.sin(p)*(m.hl+13/2-.4),d+.22,u+Math.cos(p)*(m.hl+13/2-.4)),n.scale.set(8,1,13),n.updateMatrix(),this.li.setMatrixAt(r++,n.matrix))};for(let h of[...this.a,...this.cops]){let d=this.M[h.t];if(e[h.t]>=d.instanceMatrix.count||this.blocks(h))continue;n.position.set(h.x,h.y,h.z),n.rotation.set(h.pitch||0,h.h,(h.roll||0)+(h.t==="cycle"?Math.sin(Jt.time.value*5+h.vm*40)*.025:0)),n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(e[h.t],n.matrix);let u=P(h.c);this.c.setRGB(u[0],u[1],u[2],Zs),d.setColorAt(e[h.t]++,this.c),s<this.q.traffic+9&&a(h.x,h.y,h.z,h.h,Le[h.t])}(!t.onFoot||t.root.visible)&&a(t.root.position.x,t.root.position.y,t.root.position.z,t.root.rotation.y,t.S);for(let h in this.M){let d=this.M[h];d.count=e[h],d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0}this.sh.count=s,this.sh.instanceMatrix.needsUpdate=!0,this.li.count=r,this.li.instanceMatrix.needsUpdate=!0;let l=[0,0,0,0],c=this.hail,f=this.w.sites.folk.filter(h=>Math.abs(h.x-t.x)<95&&Math.abs(h.z-t.z)<95).slice(0,13);c&&f.unshift(c);for(let h of[...this.peds,...f]){let d=this.P[h.k];d.act.setXYZ(l[h.k],h.ph,h.sv<.15?0:Math.min(1.5,.55+h.sv*.2),h===c?2:h.talk?1:0),n.position.set(h.x,.12+(h.jump>0?Math.sin((.55-h.jump)/.55*3.14)*.5:0),h.z);{let p=h.drunk?Jt.time.value+(h.ph0||0):0;n.rotation.set(p&&Math.sin(p*1.3)*.16+.06,(h.h||0)+(p&&Math.sin(p*.8)*.5),p&&Math.cos(p*1.7)*.2)}n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(l[h.k],n.matrix);let u=P(h.c);this.c.setRGB(u[0],u[1],u[2],Zs),d.setColorAt(l[h.k]++,this.c)}this.P.forEach((h,d)=>{h.count=l[d],h.act.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0})}};function yM(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d"),e=t.createImageData(64,128);for(let n=0;n<128;n++)for(let s=0;s<64;s++){let r=n/127,o=.16+r*.8,a=Math.abs(s/31.5-1)/o,l=Math.max(0,1-a*a)*Math.min(1,r*9)*(1-r)**1.3,c=(n*64+s)*4;e.data[c]=255,e.data[c+1]=232,e.data[c+2]=180,e.data[c+3]=l*255}return t.putImageData(e,0,0),new si(i)}var yd={morning:{hi:"\u092C\u093F\u0939\u0928\u093F\u092F\u093E",el:38,az:120,top:"#3f86c9",hor:"#d9e6ea",sun:"#fff1d8",si:3.6,sky:"#bcd8f0",gr:"#a58c66",hi_:1.6,fog:"#cfdde2",night:0,exp:1.08,cloud:.55},evening:{hi:"\u0938\u0902\u091D\u093E",el:21,az:248,top:"#3f86d6",hor:"#ffd9a0",sun:"#ffd09a",si:4.4,sky:"#b9d2f2",gr:"#c09a70",hi_:1.5,fog:"#f3d0a2",night:0,exp:1.16,cloud:.6},night:{hi:"\u0930\u0924\u093F\u0939\u093E",el:48,az:200,top:"#0a1230",hor:"#3a3550",sun:"#9fb4ff",si:1.1,sky:"#6474b0",gr:"#5a4a50",hi_:1.7,fog:"#2c2a40",night:1,exp:1.3,cloud:.25}};yd.rain={hi:"\u092A\u093E\u0928\u0940 \u0917\u093F\u0930\u0924 \u0939\u0947",el:52,az:150,top:"#6d7c88",hor:"#a9b4b8",sun:"#dfe6ea",si:.7,sky:"#aebcc6",gr:"#6f675c",hi_:1.75,fog:"#a3afb4",night:0,wet:1,exp:1,cloud:1.1};var pr=Object.keys(yd),kh=class{constructor(t,e,n){if(Object.assign(this,{scene:t,ren:e,q:n}),this.hemi=new Ia,this.sun=new Na,t.add(this.hemi,this.sun,this.sun.target),this.dir=new V,n.shadow){let r=this.sun;r.castShadow=!0,r.shadow.mapSize.set(n.shadow,n.shadow);let o=r.shadow.camera,a=this.r=n.shadow>1500?95:62;o.left=o.bottom=-a,o.right=o.top=a,o.near=10,o.far=420,r.shadow.bias=-6e-4,r.shadow.normalBias=.06}let s=Ln.sky?new Tn(Ln.sky):null;s&&(s.wrapS=As,s.generateMipmaps=!1,s.minFilter=En,s.needsUpdate=!0),this.mat=new ln({defines:s?{PHOTO:1}:{},side:An,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ft},hor:{value:new Ft},sunc:{value:new Ft},sun:{value:this.dir},time:Jt.time,night:Jt.night,cl:{value:.5},wet:{value:0},ct:{value:s}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top, hor, sunc, sun; uniform float time, night, cl, wet; uniform sampler2D ct;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d); float y = max(v.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, y), .62)); float s = max(dot(v, sun), 0.); c += sunc * (pow(s, 9.) * .22 * (1. - night) + (1. - wet) * pow(s, 900.) * (night > .5 ? 2.5 : 9.) + pow(s, 60.) * .22);
        #ifdef PHOTO
        if (v.y > 0.) { vec2 t = texture2D(ct, vec2(atan(v.z, v.x) / 6.2832 + time * .0004, asin(v.y) / 1.5708)).rg; float k = clamp(max(t.r, wet * .75) * (.4 + cl) * 1.05, 0., 1.) * (1. - night * .55); vec3 w = mix(mix(hor, top, .45) * .72, vec3(1.02) + sunc * .12, t.g) * (1. - night * .8) * (1. - wet * .5); w = mix(w, hor * 1.04, .35 * (1. - smoothstep(0., .3, v.y))); c = mix(c, w + sunc * pow(s, 5.) * .3 * (1. - wet), k); }
        #else
        if (v.y > .02) { vec2 p = v.xz / (v.y + .16) * 1.5 + time * .004; float f = n(p) * .55 + n(p * 2.3) * .28 + n(p * 5.1) * .17; float k = smoothstep(.52 - wet * .35, .86, f) * cl * smoothstep(.02, .2, v.y); c = mix(c, mix(hor * 1.05, vec3(1.) * (1. - night * .8) * (1. - wet * .72), .55) + sunc * pow(s, 4.) * .3, k); }
        #endif
        if (night > .5 && v.y > .05) { vec2 g = floor(v.xz / (v.y + .3) * 130.); c += step(.9965, h(g)) * h(g + 3.) * .9; } gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.dome=new jt(new Nr(1,24,14),this.mat),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,Ue.v<2?t.add(this.dome):t.background=new Ft,this.pm=n.shine?new Do(e):null,t.fog=new ua(16777215,n.view*.28,n.view)}set(t,e){let n=yd[this.name=t],s=n.el*Math.PI/180,r=n.az*Math.PI/180;this.dir.set(Math.cos(s)*Math.sin(r),Math.sin(s),-Math.cos(s)*Math.cos(r));let o=this.mat.uniforms;if(o.top.value.set(n.top),o.hor.value.set(n.hor),o.sunc.value.set(n.sun),o.cl.value=n.cloud,Jt.night.value=n.night,Jt.wet.value=n.wet||0,Jt.hor.value.set(n.hor),Jt.top.value.set(n.top),Jt.sun.value.copy(this.dir),Jt.sunc.value.set(n.sun).multiplyScalar(n.wet?0:1),o.wet.value=n.wet||0,this.sun.color.set(n.sun),this.sun.intensity=n.si,this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.gr),this.hemi.intensity=n.hi_*1.5,this.scene.fog.color.set(n.fog),this.ren.toneMappingExposure=n.exp,e){let f=e.waterMat.uniforms;f.sky.value.set(n.hor).lerp(new Ft(n.top),.72),f.deep.value.set(n.night?"#0a1220":"#1f4a48"),f.sun.value.copy(this.dir),f.sunc.value.set(n.sun).multiplyScalar(n.night?.25:1),e.boardMat.emissiveIntensity=n.night?.8:.1}if(this.scene.background&&this.scene.background.set(n.fog),!this.pm)return this.env=null,n.hi;let a=new Rs,l=this.dome.clone();l.material=this.mat,a.add(l);let c=new jt(new ya(.98,24).rotateX(-Math.PI/2).translate(0,-.12,0),new tn({color:n.night?"#141420":"#8d7758"}));return a.add(c),this.rt?.dispose(),this.rt=this.pm.fromScene(a,.02,.1,5),this.scene.environment=null,this.env=this.rt.texture,e?.shiny.isMeshStandardMaterial&&(e.shiny.envMap=this.env,e.shiny.needsUpdate=!0),n.hi}follow(t,e,n){if(this.sun.castShadow){let s=this.r*2/this.q.shadow*8;t=Math.round(t/s)*s,n=Math.round(n/s)*s}this.sun.target.position.set(t,e,n),this.sun.position.set(t,e,n).addScaledVector(this.dir,210)}};var Hh=class{constructor(){this.on=!0}start(){if(this.ac){this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t,n=(h,d)=>{let u=e.createGain();return u.gain.value=h,u.connect(d),u};this.out=n(this.on?.5:0,e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=500,this.eg=n(0,this.out),this.lp.connect(this.eg),this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="square";let s=n(.35,this.lp);this.o1.connect(this.lp),this.o2.connect(s),this.o1.start(),this.o2.start();let r=this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate),o=r.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=r,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=1.4,this.sg=n(0,this.out),a.connect(l),l.connect(this.sg);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=420,this.wg=n(0,this.out),a.connect(c),c.connect(this.wg);let f=e.createBiquadFilter();f.type="highpass",f.frequency.value=2200,this.rg=n(0,this.out),a.connect(f),f.connect(this.rg),a.start(),this.si=e.createOscillator(),this.si.type="triangle",this.ig=n(0,this.out),this.si.connect(this.ig),this.si.start()}sleep(t){this.ac&&(t?this.ac.suspend():this.ac.resume())?.catch?.(()=>{})}mute(t){this.on=!t,this.out&&(this.out.gain.value=t?0:.5)}engine(t,e,n,s,r,o,a){if(!this.ac)return;let l=this.ac.currentTime,c=(d,u)=>d.setTargetAtTime(u,l,.06),f=Math.min(4,Math.floor(t/7.5)),h=r?0:.28+(t-f*7.5)/7.5*.55+f*.05+e*.1;c(this.o1.frequency,(38+h*92)*n),c(this.o2.frequency,(19+h*46)*n),c(this.lp.frequency,260+h*900+e*500),c(this.eg.gain,r?0:.05+e*.055+h*.03),c(this.sg.gain,s*.16),c(this.wg.gain,Math.min(.12,t*.0035)),c(this.ig.gain,o<150?.07*(1-o/150):0),this.si.frequency.value=760+Math.sin(a*5)*260}tone(t,e,n=.15,s="square",r=t,o=0){if(!this.ac)return;let a=this.ac,l=a.currentTime+o,c=a.createOscillator(),f=a.createGain();c.type=s,c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(r,l+e),f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(n,l+.015),f.gain.setValueAtTime(n,l+e*.7),f.gain.linearRampToValueAtTime(0,l+e),c.connect(f),f.connect(this.out),c.start(l),c.stop(l+e+.02)}horn(t){t==="bus"||t==="truck"?[392,494,587,494,659].forEach((e,n)=>this.tone(e,.13,.13,"sawtooth",e,n*.13)):t==="ambulance"?[660,880,660,880].forEach((e,n)=>this.tone(e,.2,.1,"triangle",e,n*.22)):t==="bike"?this.tone(620,.16,.1):t==="auto"?(this.tone(300,.12,.12),this.tone(300,.2,.12,"square",290,.16)):(this.tone(420,.28,.08),this.tone(530,.28,.08))}crash(t){if(!this.ac)return;let e=this.ac,n=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.buffer=this.nb,s.gain.setValueAtTime(Math.min(.55,t*.045),e.currentTime),s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.32),n.connect(r),r.connect(s),s.connect(this.out),n.start(),n.stop(e.currentTime+.34),this.tone(90,.14,Math.min(.3,t*.03),"sine",45)}moo(){this.tone(170,.9,.16,"sawtooth",115),this.tone(173,.9,.1,"triangle",118)}win(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.16,.12,"triangle",t,e*.09))}chime(){[587,659,784,880,784,659,587].forEach((t,e)=>this.tone(t,.26,.06,"triangle",t,e*.24));for(let t=0;t<3;t++)for(let[e,n]of[[392,.09],[784,.04],[1046,.025]])this.tone(e,1.5,n,"sine",e,2+t*1.5)}say(t,e=1){try{let n=window.speechSynthesis;if(!this.on||!n)return;let s=n.getVoices().find(o=>o.localService&&/^hi/i.test(o.lang));if(!s)return;let r=new SpeechSynthesisUtterance(t);r.voice=s,r.lang=s.lang,r.pitch=e,r.rate=1.05,n.cancel(),n.speak(r)}catch{}}ding(){[784,659,523].forEach((t,e)=>this.tone(t,.5,.08,"sine",t,e*.32))}tick(){this.tone(880,.07,.09,"triangle")}lose(){this.tone(330,.22,.12,"triangle",300),this.tone(220,.4,.12,"triangle",180,.2)}};var MM="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",Gh=class{constructor(t,e){this.ren=t,this.ao=e;let n=(r={})=>new Qn(4,4,{type:vi,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:4,depthTexture:new Gi(4,4,gi)}),this.a=n(),this.b1=n(),this.b2=n(),this.c1=n(),this.c2=n(),this.cam=new zr(-1,1,1,-1,0,1),this.quad=new jt(new yn(2,2)),this.quad.frustumCulled=!1,this.sc=new Rs,this.sc.add(this.quad);let s=(r,o,a=!1)=>new ln({vertexShader:MM,fragmentShader:`varying vec2 u;
`+r,uniforms:Object.fromEntries(Object.entries(o).map(([l,c])=>[l,{value:c}])),depthTest:!1,depthWrite:!1,toneMapped:a});this.mAo=s(`uniform highp sampler2D d; uniform vec2 px, nf, tn;
      vec3 P(vec2 q){ q = (floor(q / px) + .5) * px; float z = texture2D(d, q).r * 2. - 1.; float e = 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); return vec3((q * 2. - 1.) * tn * e, -e); }
      void main(){ vec3 p = P(u); if (-p.z > 130.) { gl_FragColor = vec4(1.); return; } vec2 c = (floor(u / px) + .5) * px; vec3 a = P(c + vec2(px.x, 0.)) - p, a2 = p - P(c - vec2(px.x, 0.)), b = P(c + vec2(0., px.y)) - p, b2 = p - P(c - vec2(0., px.y)); if (abs(a2.z) < abs(a.z)) a = a2; if (abs(b2.z) < abs(b.z)) b = b2; vec3 n = normalize(cross(a, b));
        float r = 1.5, o = 0., w = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283; vec2 s = min(vec2(.16), r / (-p.z) / tn * .5);
        for (int i = 0; i < 10; i++) { float t = (float(i) + .6) / 10., g = w + float(i) * 2.4; vec3 v = P(u + vec2(cos(g), sin(g)) * s * t) - p; float l = dot(v, v); o += max(0., dot(v, n) - .03 + p.z * .002) / (l + .12) * step(l, r * r * 2.2); }
        gl_FragColor = vec4(mix(clamp(1. - o * .2, .25, 1.), 1., smoothstep(70., 130., -p.z))); }`,{d:this.main.depthTexture,px:new _t,nf:new _t,tn:new _t}),this.mBr=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) c += min(texture2D(t, u + vec2(i, j) * px).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.05, 2.6, l), 1.); }",{t:null,px:new _t}),this.mBl=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + px * 1.385).rgb + texture2D(t, u - px * 1.385).rgb) * .316; c += (texture2D(t, u + px * 3.23).rgb + texture2D(t, u - px * 3.23).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:null,px:new _t}),this.mOut=s(`uniform sampler2D t, ao, b, c; uniform vec2 px; uniform float useAo;
      void main(){ vec3 k = texture2D(t, u).rgb; if (useAo > .5) { float o = 0.; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) o += texture2D(ao, u + (vec2(i, j) - 1.5) * px).r; k *= o / 16.; }
        k += texture2D(b, u).rgb * .22 + texture2D(c, u).rgb * .28; gl_FragColor = vec4(k, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`,{t:this.main.texture,ao:this.a.texture,b:this.b1.texture,c:this.c1.texture,px:new _t,useAo:e?1:0},!0)}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e),this.a.setSize(t>>1,e>>1);for(let n of[this.b1,this.b2])n.setSize(t>>2,e>>2);for(let n of[this.c1,this.c2])n.setSize(t>>4||1,e>>4||1)}pass(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.sc,this.cam)}blur(t,e,n,s,r){let o=this.mBl.uniforms;o.t.value=t,o.px.value.set(1/s,0),this.pass(this.mBl,n),o.t.value=n.texture,o.px.value.set(0,1/r),this.pass(this.mBl,e)}render(t,e){let n=this.ren,s=n.getDrawingBufferSize(new _t);(s.x!==this.w||s.y!==this.h)&&this.size(s.x,s.y);let{w:r,h:o}=this,a=n.shadowMap.autoUpdate;if(n.setRenderTarget(this.main),n.render(t,e),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.shadowMap.autoUpdate=!1,this.ao){let l=this.mAo.uniforms,c=Math.tan(e.fov*Math.PI/360);l.px.value.set(1/r,1/o),l.nf.value.set(e.near,e.far),l.tn.value.set(c*e.aspect,c),this.pass(this.mAo,this.a),this.mOut.uniforms.px.value.set(2/r,2/o)}this.mBr.uniforms.t.value=this.main.texture,this.mBr.uniforms.px.value.set(1/r,1/o),this.pass(this.mBr,this.b1),this.blur(this.b1.texture,this.b1,this.b2,r>>2,o>>2),this.blur(this.b1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.blur(this.c1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.pass(this.mOut,null),n.shadowMap.autoUpdate=a}};var Vh=class{constructor(t,e){let n=new Float32Array(e*6);for(let o=0;o<e;o++){let a=Math.random()*44,l=Math.random()*24,c=Math.random()*44;n.set([a,l,c,a,l,c],o*6)}let s=new Float32Array(e*2);for(let o=0;o<e;o++)s[o*2+1]=1;let r=new Ce;r.setAttribute("position",new Xe(n,3)),r.setAttribute("end",new Xe(s,1)),this.m=new Ir(r,new ln({transparent:!0,depthWrite:!1,uniforms:{time:Jt.time,c:{value:new V},vel:{value:new _t}},vertexShader:"attribute float end; uniform float time; uniform vec3 c; uniform vec2 vel; varying float a; void main(){ vec3 q = position; q.y -= time * 21.; q = mod(q - c, vec3(44., 24., 44.)) + c - vec3(22., 9., 22.); vec3 d = vec3(.05 - vel.x * .012, .62, .02 - vel.y * .012); q += d * end; a = .34 * (1. - end * .8) * smoothstep(1., 4., distance(q, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(.8, .86, .92, a); }"})),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m)}update(t,e){this.m.visible=Jt.wet.value>0,this.m.visible&&(this.m.material.uniforms.c.value.copy(t.position),this.m.material.uniforms.vel.value.set(e.vx,e.vz))}},Wh=class{constructor(t,e){let n=t.map.rail.map(a=>{let l=[];for(let c=0;c<a.length;c+=2)l.push([a[c]/5,a[c+1]/5]);return l}),s=(a,l)=>Math.hypot(a[0]-l[0],a[1]-l[1]);for(let a=!0;a;){a=!1,n.sort((l,c)=>c.length-l.length);t:for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++)for(let[f,h]of[[0,0],[0,1],[1,0],[1,1]]){let d=n[l],u=n[c];f||(d=d.slice().reverse()),h&&(u=u.slice().reverse());let p=d[d.length-1],m=d[d.length-2],g=u[0],x=u[1];if(!(s(p,g)>1||((p[0]-m[0])*(x[0]-g[0])+(p[1]-m[1])*(x[1]-g[1]))/(s(p,m)*s(g,x)||1)<.8)){n.splice(c,1),n[l]=[...d,...u.slice(1)],a=!0;break t}}}let r=a=>a.reduce((l,c,f)=>l+(f?s(c,a[f-1]):0),0);this.l=n.sort((a,l)=>r(l)-r(a))[0],this.s=[0];for(let a=1;a<this.l.length;a++)this.s.push(this.s[a-1]+s(this.l[a],this.l[a-1]));this.len=this.s[this.s.length-1],this.p=this.len*.35,this.v=17,this.n=Math.max(4,Math.min(11,Math.floor(this.len/60)));let o=a=>{let l=new te,c=P(a?"#c4452e":"#2c5fa3"),f=P("#e9c84a"),h=P("#1b1d20"),d=P("#22303a"),u=P("#dfe5ea");l.box(0,.75,0,2.9,2.6,20,c),l.box(0,3.35,0,2.9,.5,20,u,0,.7,.99),l.box(0,1.35,0,2.94,.14,20.02,f),l.box(0,.35,0,2.2,.45,18,h);for(let p of[-7.4,-5,5,7.4])for(let m of[-.75,.75])l.cyl(m-.06,.48,p,.46,.12,h,10,"x");if(a){for(let p of[1,-1])l.box(0,2.1,p*10,2.3,.95,.06,d),l.box(0,3.2,p*10.02,.5,.25,.06,P("#fff6d8"));for(let p of[-1,1])for(let m of[-4,0,4])l.box(p*1.46,1.9,m,.03,.9,2.6,h)}else for(let p of[-1,1]){for(let m=-8;m<=8;m+=1.6)l.box(p*1.46,2.05,m,.03,.78,1,d);for(let m of[-9.2,9.2])l.box(p*1.46,1,m,.03,2.1,.8,P("#1d4276"))}return l.geo()};this.loco=new jt(o(!0),t.shiny),this.co=new an(o(!1),t.shiny,this.n);for(let a of[this.loco,this.co])a.frustumCulled=!1,a.castShadow=t.q.shadow>0,e.add(a);this.o=new Oe,this.cars=[]}at(t){let e=this.s,n=e.length;t=Math.max(0,Math.min(this.len,t));let s=0;for(;s<n-2&&e[s+1]<t;)s++;let r=this.l[s],o=this.l[s+1],a=(t-e[s])/(e[s+1]-e[s]||1);return[r[0]+(o[0]-r[0])*a,r[1]+(o[1]-r[1])*a]}update(t){let n=this.n*21;this.p+=this.v*t,this.p>this.len+260&&(this.p=n+20),this.cars.length=0;let s=this.o;for(let r=0;r<=this.n;r++){let o=this.p-r*21,a=this.at(o+8),l=this.at(o-8),c=o>10&&o<this.len-10,f=(a[0]+l[0])/2,h=(a[1]+l[1])/2;s.position.set(f,c?.12:-60,h),s.rotation.set(0,Math.atan2(a[0]-l[0],a[1]-l[1]),0),s.updateMatrix(),c&&this.cars.push([f,h,s.rotation.y]),r?this.co.setMatrixAt(r-1,s.matrix):(this.loco.position.copy(s.position),this.loco.rotation.copy(s.rotation))}this.co.instanceMatrix.needsUpdate=!0}push(t){if(t.y>3)return 0;for(let[e,n,s]of this.cars){let r=t.x-e,o=t.z-n;if(r*r+o*o>200)continue;let a=Math.sin(s)*r+Math.cos(s)*o,l=Math.cos(s)*r-Math.sin(s)*o,c=1.6+(t.onFoot?.4:t.S.hw);if(Math.abs(a)<10.5+c&&Math.abs(l)<c){let f=l>=0?1:-1,h=(c-Math.abs(l))*f+f*.1;return t.x+=Math.cos(s)*h,t.z-=Math.sin(s)*h,t.vx=Math.cos(s)*f*4,t.vz=-Math.sin(s)*f*4,7}}return 0}},bM=[0,2,4,7,9,12,14,16],Xh=class{constructor(t){this.snd=t,this.on=!1,this.t=0,this.i=0,this.n=3,this.sta=0}toggle(){this.on=!this.on;let t=this.snd.ac;return this.on&&t&&(this.t=t.currentTime+.08,this.i=0,this.sta=Math.random()*3|0),this.on}update(){let t=this.snd.ac;if(!this.on||!t)return;let e=[104,92,118][this.sta],n=60/e/4,s=[220,196,247][this.sta];for(this.t<t.currentTime&&(this.t=t.currentTime+.05);this.t<t.currentTime+.25;)this.note(this.i++,this.t,n,s),this.t+=n}hit(t,e,n,s,r,o="sine"){let a=this.snd.ac,l=a.createOscillator(),c=a.createGain();l.type=o,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(e,r+n*.7),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(.001,r+n),l.connect(c),c.connect(this.snd.out),l.start(r),l.stop(r+n+.02)}note(t,e,n,s){let r=t%16,o=Math.floor(t/16);if([0,6,8,11].includes(r)&&this.hit(128,62,.24,r?.2:.3,e),[2,4,7,10,12,14,15].includes(r)&&this.hit(430,330,.07,r%4?.07:.11,e,"triangle"),r%2===0&&this.hit(5200,4200,.025,.018,e,"square"),r===0)for(let a of[.5,.75]){let l=this.snd.ac,c=l.createOscillator(),f=l.createGain();c.type="triangle",c.frequency.value=s*a,f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(.035,e+.2),f.gain.linearRampToValueAtTime(0,e+n*16),c.connect(f),f.connect(this.snd.out),c.start(e),c.stop(e+n*16+.05)}if(o%4<3&&r%2===0&&Math.random()<(r%4?.38:.75)){this.n=Math.max(0,Math.min(7,this.n+[-2,-1,-1,1,1,2][Math.random()*6|0])),r===0&&o%4===0&&(this.n=5);let a=this.snd.ac,l=a.createOscillator(),c=a.createOscillator(),f=a.createGain(),h=a.createGain(),d=n*(Math.random()<.4?4:2),u=s*2*2**(bM[this.n]/12);l.type="sine",l.frequency.setValueAtTime(u*.97,e),l.frequency.linearRampToValueAtTime(u,e+.05),c.frequency.value=5.5,f.gain.value=u*.009,c.connect(f),f.connect(l.frequency),h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(.075,e+.04),h.gain.setValueAtTime(.06,e+d*.7),h.gain.linearRampToValueAtTime(0,e+d),l.connect(h),h.connect(this.snd.out),l.start(e),c.start(e),l.stop(e+d+.02),c.stop(e+d+.02)}}},qh=class{constructor(t,e){this.ap=[];let n=new te,s=P("#3d4347"),r=P("#e8b820"),o=e.nodes.filter(p=>p.e.length>2&&!p.e.some(m=>m.br)&&p.e.filter(m=>m.k<=2).length>1),a=[],l=p=>p.e.reduce((m,g)=>m+(g.k<=2?4-g.k:0),0);o.sort((p,m)=>l(m)-l(p));let c=new Map,f=(p,m)=>Math.floor(p/50)*4096+Math.floor(m/50);for(let p of e.nodes){let m=f(p.x,p.z),g=c.get(m);g?g.push(p):c.set(m,[p])}for(let p of o){if(a.length>=(Ue.v?70:110))break;if(a.some(M=>Math.hypot(M.x-p.x,M.z-p.z)<210))continue;let m=[-50,0,50].flatMap(M=>[-50,0,50].flatMap(w=>c.get(f(p.x+M,p.z+w))||[])).filter(M=>Math.hypot(M.x-p.x,M.z-p.z)<42),g=new Set(m),x=[];for(let M of m)for(let w of M.e){if(w.br||w.k>3||w.len<38)continue;let b=e.nodes[w.a],v=e.nodes[w.b],y=v===M;if(g.has(b)&&g.has(v)||!y&&w.o||M.e.length<3)continue;let A=e.dirAt(w,M),T=-A[0],I=-A[1],N=11.5,D=w.w/2;x.push({e:w,end:y,dx:T,dz:I,w:w.w,two:!w.o,k:w.k,x:M.x+A[0]*N,z:M.z+A[1]*N,back:N})}if(x.filter(M=>M.k<=2).length<3)continue;let _=x[0];for(let M of x)M.ph=Math.abs(M.dx*_.dx+M.dz*_.dz)>.7?0:1;if(!x.some(M=>M.ph))continue;let S={x:p.x,z:p.z,off:p.x*7+p.z*3&31};a.push(S);for(let M of x){M.g=S;let w=M.w/2+.7,b=M.x+M.dz*w,v=M.z-M.dx*w;if(e.hit(b,v,.3)){M.g=null;continue}e.solid(b,v,.2);let y=Math.atan2(-M.dx,-M.dz),A=Math.min(4.2,M.w/(M.two?2:1));n.cyl(b,0,v,.1,5.7,s,7,"y",.07);for(let T=0;T<3;T++)n.box(b,T*.5,v,.24,.25,.24,T%2?s:r);n.box(b-M.dz*A/2,5.5,v+M.dx*A/2,A,.1,.1,s,y),M.L=[[b-M.dx*.16,3,v-M.dz*.16],[b-M.dz*A-M.dx*.16,4.75,v+M.dx*A-M.dz*.16]];for(let T of M.L)n.box(T[0]+M.dx*.16,T[1]-.16,T[2]+M.dz*.16,.42,1.22,.26,s,y);(M.e.sg||=[null,null])[M.end?1:0]=M,this.ap.push(M)}}this.used=a,this.ap=this.ap.filter(p=>p.g);let h=this.ap.length*6;h&&e.split(n.geo(),e.plain),this.I=new an(new Nr(.145,8,6),new tn({toneMapped:!1}),Math.max(1,h)),this.I.frustumCulled=!1,this.I.count=h;let d=new Te,u=0;for(let p of this.ap)for(let m of p.L)for(let g=0;g<3;g++)d.makeTranslation(m[0],m[1]+.82-g*.37,m[2]),this.I.setMatrixAt(u,d),this.I.setColorAt(u++,new Ft(.05,.05,.05));t.add(this.I),this.t=-1,this.now=0}state(t){let e=(this.now+t.g.off)%30;return t.ph&&(e=(e+15)%30),e<12.5?2:e<14.5?1:0}update(t){if(this.now=t,t-this.t<.25&&t>=this.t)return;this.t=t;let e=this.C||=[[2.6,.12,.06],[2.4,1.2,.08],[.1,2.2,.55]].map(r=>new Ft(...r)),n=this.D||=[[.16,.02,.02],[.14,.08,.01],[.01,.12,.04]].map(r=>new Ft(...r)),s=0;for(let r of this.ap){let o=this.state(r);for(let a=0;a<2;a++)for(let l=0;l<3;l++)this.I.setColorAt(s++,l===o?e[l]:n[l])}this.I.instanceColor.needsUpdate=!0}jumped(t){let e=null;for(let n of this.ap){let s=t.x-n.x,r=t.z-n.z;if(Math.abs(s)>25||Math.abs(r)>25){n.p=null;continue}let o=s*n.dx+r*n.dz,a=s*n.dz-r*n.dx,l=n.p;n.p=o,l!=null&&l<0&&o>=0&&o-l<3&&a>(n.two?-.3:-n.w/2-.5)&&a<n.w/2+1&&this.state(n)===0&&(e=n)}return e}};var SM={raipur:["tatibandh","aiims","nit","ashram","jai","ghadi","marine","telibandha","magneto","zora"],bhilai:["khursipar","power","supela","nehru","bit","busdurg"]},qn=10,$h=24,fe=12.2,Yh=1.95,$n=4.3,Ri=58,Om=18.6,wM=38,Bm=48,Md=3,EM=900,TM=40,km='"Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif',bd="#12707a",Bo=(i,t,e)=>i+(t-i)*e,Zh=class{constructor(t,e){this.W=t,this.scene=e,this.segs=new Map,this.piers=new Map,this.o=new Oe;let n=SM[t.reg.id].map(a=>t.places.find(l=>l.id===a));this.course([t.places.find(a=>a.id==="gate"),...n]),this.stations(n),this.clear(),this.boards(),this.trains=[];let s=this.len,r=3;for(let a=0;a<r;a++)this.trains.push(this.train(1,s*(a+.3)/r),this.train(-1,s*(a+.7)/r));let o=a=>{let l=new te,c=P("#e6ecef"),f=P(bd),h=P("#1c2a33"),d=P("#26292c"),u=P("#f08a24"),p=Om-.5;l.box(0,.55,0,2.8,1.25,p,c),l.box(0,1.8,0,2.8,1.05,p,h),l.box(0,2.85,0,2.8,.55,p,c,0,.82,.99),l.box(0,.95,0,2.84,.3,p+.02,f),l.box(0,1.28,0,2.84,.07,p+.02,u),l.box(0,.1,0,2.2,.5,p-2,d),l.box(0,3.4,0,1.5,.25,5,P("#b9c2c6"));for(let m of[-1,1])for(let g of[-6.6,-2.2,2.2,6.6])l.box(m*1.4,.62,g,.05,2.25,1.5,c),l.box(m*1.42,1.65,g,.05,1.05,1.1,h);for(let m of[-1,1])for(let g of[-4.4,0,4.4])l.box(m*1.4,1.8,g,.04,1.05,.16,c);if(a){let m=p/2;l.box(0,.55,m+.3,2.7,1.2,.7,f,0,.94,.5),l.box(0,1.75,m+.2,2.5,1.25,.5,h,0,.9,.3),l.box(0,3,m+.1,1.7,.34,.3,u);for(let g of[-1,1])l.box(g*.95,.95,m+.64,.42,.2,.1,P("#fff6d8"))}return l.geo()};this.mid=new an(o(!1),t.shiny,r*2),this.cab=new an(o(!0),t.shiny,r*4);for(let a of[this.mid,this.cab])a.frustumCulled=!1,a.castShadow=t.q.shadow>0,e.add(a)}train(t,e){let n=this.stn.findIndex(s=>s.s>e);return n<0&&(n=this.stn.length-1),t<0&&n--,{dir:t,s:e,v:0,i:n,wait:0}}course(t){let e=this.W,n=h=>{for(let d of[120,300,700])for(let u of[1,2]){let p=e.nearest(h.x,h.z,d,u);if(p)return p}},s=t.map(n),r=[];for(let h=0;h+1<s.length;h++){let d=this.way(s[h],s[h+1]);r.push(...d||[[s[h].x,s[h].z],[s[h+1].x,s[h+1].z]])}let o=h=>{let d=[h[0]],u=qn;for(let p=1;p<h.length;p++){let[m,g]=h[p-1],x=Math.hypot(h[p][0]-m,h[p][1]-g);for(;x>=u;){let _=u/x;m=Bo(m,h[p][0],_),g=Bo(g,h[p][1],_),d.push([m,g]),x-=u,u=qn}u-=x}return d},a=o(r);for(let h=0;h<a.length;h++)for(let d=Math.min(a.length-1,h+160);d>h+5;d--)if(Math.hypot(a[h][0]-a[d][0],a[h][1]-a[d][1])<28){a.splice(h+1,d-h-1);break}a=a.map(([h,d],u)=>{let p=a[Math.max(0,u-2)],m=a[Math.min(a.length-1,u+2)],g=Math.hypot(m[0]-p[0],m[1]-p[1])||1,x=(m[0]-p[0])/g,_=(m[1]-p[1])/g,S=e.nearest(h,d,12,2);if(!S||!S.e.o)return S?[S.x,S.z]:[h,d];let M=null;for(let[w,b]of e.near(h,d,32)){if(w.k>2||!w.o||w===S.e)continue;let v=e.proj(w,b,h,d),y=Math.abs((v.x-h)*x+(v.z-d)*_);v.dx*S.dx+v.dz*S.dz>-.85||v.d>30||y>6||(!M||v.d<M.d)&&(M=v)}return M?[(S.x+M.x)/2,(S.z+M.z)/2]:[S.x,S.z]});let c=e.sites.gateAt;for(let h=qn;h<=EM;h+=qn)a.unshift([a[0][0]+c.dx*qn,a[0][1]+c.dz*qn]);for(let h=0;h<9;h++)a=a.map((d,u)=>{let p=0,m=0,g=0,x=Math.min(4,u,a.length-1-u);for(let _=u-x;_<=u+x;_++)p+=a[_][0],m+=a[_][1],g++;return[p/g,m/g]});this.l=o(a),this.len=(this.l.length-1)*qn;let f=1e9;this.l.forEach((h,d)=>{let u=Math.hypot(h[0]-c.x,h[1]-c.z);u<f&&(f=u,this.edge=d*qn-40)})}way(t,e){let n=this.W,s=new Map,r=new Map,o=new Map,a=c=>Math.hypot(n.nodes[c].x-e.x,n.nodes[c].z-e.z),l=(c,f,h)=>{f<(s.get(c)??1e9)&&(s.set(c,f),r.set(c,h),o.set(c,f+a(c)))};l(t.e.a,t.s,null),l(t.e.b,t.e.len-t.s,null);for(let c=0;c<9e3&&o.size;c++){let f=-1,h=1e9;for(let[d,u]of o)u<h&&(h=u,f=d);if(o.delete(f),f===e.e.a||f===e.e.b){let d=[[e.x,e.z]];for(let u=f;;){let p=r.get(u);if(d.push([n.nodes[u].x,n.nodes[u].z]),!p)break;let m=p[1],g=[...Array(m.N).keys()].map(x=>[m.x[x],m.z[x]]);m.a===u?d.push(...g):d.push(...g.reverse()),u=p[0]}return d.push([t.x,t.z]),d.reverse()}for(let d of n.nodes[f].e)d.k<=3&&l(d.a===f?d.b:d.a,s.get(f)+d.len*[1,1,1.25,2.2][d.k],[f,d])}return null}at(t,e=0){let n=this.l,s=Math.max(0,Math.min(this.len-.01,t))/qn,r=Math.floor(s),o=s-r,a=u=>{let p=n[Math.max(0,u-1)],m=n[Math.min(n.length-1,u+1)],g=Math.hypot(m[0]-p[0],m[1]-p[1])||1;return[(m[0]-p[0])/g,(m[1]-p[1])/g]},l=a(r),c=a(r+1),f=Bo(l[0],c[0],o),h=Bo(l[1],c[1],o),d=Math.hypot(f,h)||1;return f/=d,h/=d,[Bo(n[r][0],n[r+1][0],o)+h*e,Bo(n[r][1],n[r+1][1],o)-f*e,f,h]}stations(t){let e=this.W;this.stn=t.map(n=>{let s=0,r=1e9;this.l.forEach((h,d)=>{let u=Math.hypot(h[0]-n.x,h[1]-n.z);u<r&&(r=u,s=d*qn)}),s=Math.max(Ri/2+45,Math.min(this.len-Ri/2-45,s));let o=null;for(let h=-240;h<=240;h+=10){let d=s+h;if(d<Ri/2+40||d>this.len-Ri/2-40)continue;let u=this.at(d),p=this.at(d-30),m=this.at(d+30),g=Math.abs(h)*.02+(1-(p[2]*m[2]+p[3]*m[3]))*900;for(let _=-28;_<=28;_+=7)for(let S of[-7,7]){let M=e.hit(u[0]+u[2]*_+u[3]*S,u[1]+u[3]*_-u[2]*S,1.5,fe-3);M&&!M[3]&&(g+=6)}let x=this.tower(u);g+=x?Math.abs(x.o)*.12:60,(!o||g<o.sc)&&(o={sc:g,s:d,m:u,t:x})}let{s:a,m:l,t:c}=o,f={id:n.id,hi:n.hi.split(",")[0],en:n.en.split(",")[0],s:a,m:l,h:Math.atan2(l[2],l[3]),t:c};return c?(e.solid(c.x,c.z,2.9),e.open.push([c.x,c.z,9]),f.x=c.fx,f.z=c.fz):(f.x=l[0]+l[3]*9,f.z=l[1]-l[2]*9),f}).sort((n,s)=>n.s-s.s)}tower(t){let e=this.W;for(let n=9.5;n<=25;n+=1.5)for(let s of[0,8,-8,16,-16,24,-24])for(let r of[1,-1]){let o=t[0]+t[2]*s+t[3]*n*r,a=t[1]+t[3]*s-t[2]*n*r;if(e.hit(o,a,3.3)||e.inWater(o,a))continue;let l=!0;for(let[c,f]of e.near(o,a,14))if(e.proj(c,f,o,a).d<c.w/2+3){l=!1;break}if(l)return{x:o,z:a,u:s,o:n*r,fx:o+t[2]*4.6,fz:a+t[3]*4.6}}return null}boards(){let t=this.stn.length,e=document.createElement("canvas"),n=Ue.v?.5:1,s=1024*n,r=100*n;e.width=s,e.height=r*(t+1);let o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle";let a=(c,f,h,d)=>{o.fillStyle=d,o.fillRect(0,c*r,s,r),o.fillStyle="#f08a24",o.fillRect(0,c*r+r*.9,s,r*.1),o.fillStyle="#fff",o.font=`700 ${46*n}px ${km}`,o.fillText(f,s/2,c*r+r*.32,s*.95),o.font=`600 ${27*n}px ${km}`,o.fillText(h,s/2,c*r+r*.71,s*.95)};this.stn.forEach((c,f)=>a(f,c.hi,c.en,bd)),a(t,"\u092E\u0947\u091F\u094D\u0930\u094B","Imagined metro","#b3401c");let l=new si(e);l.colorSpace=pn,l.anisotropy=4,this.ink=new tn({map:l,color:14540253}),this.rows=t+1}sign(t,e,n,s,r,o,a,l){let c=Math.cos(l),f=Math.sin(l),h=1-(e+1)/this.rows,d=1-e/this.rows,u=t.p.length/3;for(let[p,m]of[[-1,0],[1,0],[1,1],[-1,1]])t.p.push(n+c*p*o/2,s+m*a,r-f*p*o/2),t.u.push((p+1)/2,m?d:h);t.i.push(u,u+1,u+2,u,u+2,u+3)}clear(){let t=this.W,e=t.b;for(let n=0;n<=this.len;n+=qn){let[s,r]=this.at(n),o=this.stn.some(a=>Math.abs(a.s-n)<Ri/2+12)?9.5:5.5;for(let a=Math.floor((s-o)/25);a<=Math.floor((s+o)/25);a++)for(let l=Math.floor((r-o)/25);l<=Math.floor((r+o)/25);l++)for(let c of t.cell(a,l)||[]){if(t.bh(c)<fe-3.2)continue;let f=s-e.x[c],h=r-e.z[c],d=Math.abs(f*e.c[c]+h*e.s[c]),u=Math.abs(h*e.c[c]-f*e.s[c]);if(d<e.w[c]+o&&u<e.d[c]+o)for(;e.f[c]>1&&t.bh(c)>=fe-3.2;)e.f[c]--}}}pier(t){if(this.piers.has(t))return this.piers.get(t);let e=this.W,n=e.sites.gateAt,s=(o,a)=>{if(Math.hypot(o-n.x,a-n.z)<6||e.inWater(o,a)||e.hit(o,a,.8))return!1;for(let[l,c]of e.near(o,a,16))if(e.proj(l,c,o,a).d<l.w/2+.75)return!1;return!0},r=null;for(let o of[0,5,-5,9,-9]){let a=this.at(t*30+15+o),l=u=>[a[0]+a[3]*u,a[1]-a[2]*u],c=u=>s(...l(u)),f=null;for(let u of[0,.8,-.8,1.6,-1.6,2.4,-2.4])if(c(u)){f=u;break}if(f!==null){r={q:a,o:[f]};break}let h=null,d=null;for(let u=3;u<=19&&(h===null||d===null);u++)h===null&&c(u)&&(h=u),d===null&&c(-u)&&(d=-u);h!==null&&d!==null&&(!r||h-d<r.o[0]-r.o[1])&&(r={q:a,o:[h,d]})}if(r)for(let o of r.o)e.solid(r.q[0]+r.q[3]*o,r.q[1]-r.q[2]*o,.85);return this.piers.set(t,r),r}build(t){let e=new te,n=P("#b9b6ad"),s=P("#a29f97"),r=P("#77756f"),o=P("#5b4636"),a=P("#c9ccd0"),l=P(bd),c=t*$h*qn/2,f=Math.min(this.len,c+$h*qn/2),h=[];for(let x=c;x<f+.01;x+=qn/2*(Ue.v?2:1))h.push(this.at(x));let d=(x,_,S,M,w)=>{for(let b=0;b+1<h.length;b++){let v=h[b],y=h[b+1],A=(T,I,N)=>[T[0]+T[3]*I,N,T[1]-T[2]*I];e.quad(A(v,x,_),A(y,x,_),A(y,S,M),A(v,S,M),w)}},u=fe-1.7;d(2.3,u,-2.3,u,r),d($n,fe-.35,2.3,u,s),d(-2.3,u,-$n,fe-.35,s),d($n,fe+.75,$n,fe-.35,n),d(-$n,fe-.35,-$n,fe+.75,n),d($n-.25,fe,$n-.25,fe+.75,s),d(-$n+.25,fe+.75,-$n+.25,fe,s),d($n-.25,fe+.75,$n,fe+.75,n),d(-$n,fe+.75,-$n+.25,fe+.75,n),d(-$n+.25,fe,$n-.25,fe,r);for(let x of[-Yh,Yh]){d(x-.95,fe+.04,x+.95,fe+.04,o);for(let _ of[-.75,.75])d(x+_-.06,fe+.13,x+_+.06,fe+.13,a)}for(let x=Math.ceil((c-15)/30);x*30+15<f;x++){let _=this.pier(x);if(!_)continue;let[S,M,w,b]=_.q,v=Math.atan2(w,b);if(_.o.length===1){let y=_.o[0],A=S+b*y,T=M-w*y;e.cyl(A,0,T,.8,u-1.5,n,Ue.v?8:12),e.box(A,0,T,2,.5,2,s,v),e.box(S+b*y/2,u-1.5,M-w*y/2,2.4+Math.abs(y),1.5,1.7,n,v),e.box(S,u-.5,M,5.4,.5,1.7,n,v)}else{for(let A of _.o)e.cyl(S+b*A,0,M-w*A,.72,u-1.4,n,Ue.v?8:12);let y=(_.o[0]+_.o[1])/2;e.box(S+b*y,u-1.4,M-w*y,_.o[0]-_.o[1]+1.7,1.4,1.6,n,v)}}let p={p:[],u:[],i:[]};this.stn.forEach((x,_)=>{x.s>=c&&x.s<c+$h*qn/2&&this.station(e,p,x,_,l)});let m=new jt(e.geo(),this.W.still);m.castShadow=m.receiveShadow=this.W.q.shadow>0;let g=new wn;if(g.add(m),p.i.length){let x=new Ce;x.setAttribute("position",new de(p.p,3)),x.setAttribute("uv",new de(p.u,2)),x.setIndex(p.i),g.add(new jt(x,this.ink))}return this.scene.add(g),g}station(t,e,n,s,r){let[o,a,l,c]=n.m,f=n.h,h=(w,b)=>[o+l*w+c*b,a+c*w-l*b],d=P("#d5d1c6"),u=P("#b4b0a6"),p=P("#c9b48c"),m=P("#f0c22e"),g=P("#dfe6e8"),x=P("#5d6a70"),_=P("#35535c"),S=fe+5.6,M=(w,b,v,y,A,T,I,N=1)=>{let[D,U]=h(w,v);t.box(D,b,U,y,A,T,I,f,N,1,!0)};for(let w of[-1,1]){M(0,fe-.5,w*6.05,3.7,1.35,Ri,u),M(0,fe+.85,w*6.05,3.7,.08,Ri,p),M(0,fe+.93,w*4.55,.4,.03,Ri,m),M(0,fe+.9,w*7.95,.18,1.15,Ri,d),M(0,fe+2.05,w*7.95,.24,.12,Ri,r);for(let b=-24;b<=24;b+=12)M(b,fe+.9,w*7.4,.3,4.7,.3,x),b!==0&&M(b+6,fe+.93,w*7,.7,.45,2.4,r);for(let b=-21;b<=21;b+=21){let[v,y]=h(b,w*7.84);this.sign(e,s,v,fe+2.35,y,9,.9,f+(w>0?-Math.PI/2:Math.PI/2));let[A,T]=h(b,w*8.1);this.sign(e,s,A,fe+2.35,T,9,.9,f+(w>0?Math.PI/2:-Math.PI/2)),M(b,fe+2.3,w*7.97,.16,1,9.2,x)}}{let w=(y,A,T)=>{let[I,N]=h(y,A);return[I,T,N]},b=Ri/2+2,v=[[8.8,S-.5],[5,S+.7],[0,S+1.2],[-5,S+.7],[-8.8,S-.5]];for(let y=0;y<4;y++){let[A,T]=v[y],[I,N]=v[y+1],D=y===0||y===3?r:g;t.quad(w(-b,A,T),w(b,A,T),w(b,I,N),w(-b,I,N),D),t.quad(w(-b,I,N-.12),w(b,I,N-.12),w(b,A,T-.12),w(-b,A,T-.12),g)}for(let y=-24;y<=24;y+=12)M(y,S-.35,0,15,.3,.3,x)}for(let w of[-1,1]){let[b,v]=h(w*(Ri/2+2.05),0);this.sign(e,s,b,S-.5,v,9.4,1.15,f+(w>0?0:Math.PI))}if(n.t){let{u:w,o:b}=n.t,v=Math.sign(b);M(w,0,b,5,fe+4,5,_);for(let[A,T]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])M(w+A,0,b+T,.5,fe+4.1,.5,d);for(let A=3.6;A<fe+3;A+=3.1)M(w,A,b,5.2,.35,5.2,d);M(w,fe+4.05,b,5.8,.3,5.8,r);let y=Math.abs(b)-2.4-7.8;if(y>0){M(w,fe+.4,v*(7.8+y/2),y+.3,.5,3,u);for(let A of[-1.5,1.5])M(w+A,fe+.9,v*(7.8+y/2),y+.3,1.1,.1,r);M(w,fe+3.4,v*(7.8+y/2),y+.4,.2,3.4,r)}M(w+2.55,0,b,2.6,2.7,.15,P("#141c20")),M(w+3.3,2.9,b,4.4,.16,1.8,r);for(let A of[1,-1]){let[T,I]=h(w+A*2.68,b);this.sign(e,this.rows-1,T,3.7,I,4.6,1.5,f+(A>0?0:Math.PI))}}}near(t,e,n=!1){let s=this.W.q.view+60,r=$h*qn/2,o=Math.ceil(this.len/r),a=null;for(let l=0;l<o;l++){let c=this.at((l+.5)*r),f=Math.hypot(c[0]-t,c[1]-e)-r/2,h=this.segs.get(l);h?f>s+120&&(this.scene.remove(h),h.traverse(d=>d.geometry?.dispose()),this.segs.delete(l)):f<s&&(n?this.segs.set(l,this.build(l)):(!a||f<a[0])&&(a=[f,l]))}a&&this.segs.set(a[1],this.build(a[1]))}drive(t,e){if(t.wait>0){t.wait-=e,t.wait<=0&&(t.i+=t.dir,(t.i<-1||t.i>=this.stn.length)&&(t.dir*=-1,t.i+=t.dir*2));return}let n=this.stn[t.i]?.s??TM,s=(n-t.s)*t.dir,r=Math.min(t.cap||(t.s<this.stn[0].s?Bm:wM),Math.sqrt(Math.max(0,2*Md*.8*(s-.05))));t.v+=Math.max(-Md*1.6*e,Math.min(Md*e,r-t.v)),t.s+=t.v*e*t.dir,s<.5&&(t.s=n,t.v=0,t.wait=t.hold||4,t.here=t.i)}update(t,e){if(t)for(let a of this.trains)this.drive(a,t);let n=this.o,s=0,r=0,o=this.W.q.view+40;for(let a of this.trains){let l=this.at(a.s),c=Math.hypot(l[0]-e.x,l[1]-e.z)<o;for(let f of[1,0,-1]){let h=this.at(a.s+f*Om*a.dir,Yh*a.dir);n.position.set(h[0],c?fe+.1:-80,h[1]),n.rotation.set(0,Math.atan2(h[2],h[3])+(f*a.dir<0?Math.PI:0),0),n.updateMatrix(),f?this.cab.setMatrixAt(s++,n.matrix):this.mid.setMatrixAt(r++,n.matrix)}}this.cab.instanceMatrix.needsUpdate=this.mid.instanceMatrix.needsUpdate=!0}arrive(){let t=this.trains.find(e=>e.dir>0);return t.s=this.edge,t.v=Bm,t.i=0,t.wait=0,t.here=-1,t}pos(t,e=0){let n=this.at(t.s+e*t.dir,Yh*t.dir);return[n[0],fe+.1,n[1],Math.atan2(n[2]*t.dir,n[3]*t.dir)]}stand(t,e){let[n,s,r,o]=this.stn[t].m;return[n+o*5.4*e,fe+.93,s-r*5.4*e]}call(t,e){let n=this.stn[t].s,s=this.trains.filter(a=>a.dir===e),r=a=>(n-a.s)*e,o=s.find(a=>a.here===t&&a.wait>1);return o?(o.wait=Math.max(o.wait,5),o):(o=s.filter(a=>r(a)>40&&r(a)<420).sort((a,l)=>r(a)-r(l))[0]||s.sort((a,l)=>Math.abs(r(l))-Math.abs(r(a)))[0],r(o)>40&&r(o)<420||(o.s=Math.max(20,Math.min(this.len-20,n-e*300)),o.v=22),o.i=t,o.wait=0,o.here=-1,o)}close(t,e,n){let s=-1,r=n;return this.stn.forEach((o,a)=>{let l=Math.hypot(o.x-t,o.z-e);l<r&&(r=l,s=a)}),s}};var AM=[["coin",15,"15 \u0938\u093F\u0915\u094D\u0915\u093E \u092C\u091F\u094B\u0930\u0935","Collect 15 coins"],["km",5,"5 km \u0917\u093E\u0921\u093C\u0940 \u091A\u0932\u093E\u0935\u0935","Drive 5 km"],["new",2,"2 \u0928\u0935\u093E \u091C\u0917\u093E \u0916\u094B\u091C\u0935","Find 2 new places"],["stop",3,"\u092E\u0947\u091F\u094D\u0930\u094B \u092E 3 \u091F\u0947\u0938\u0928 \u0918\u0942\u092E\u0935","Ride the metro for 3 stations"],["fare",3,"3 \u0938\u0935\u093E\u0930\u0940 \u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935","Drop 3 auto passengers"],["poha",4,"4 \u0918\u0930 \u092B\u0930\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935","Deliver to 4 homes"],["paper",8,"8 \u0918\u0930 \u0905\u0916\u092C\u093E\u0930 \u092B\u0947\u0902\u0915\u0935","Throw 8 newspapers"],["drift",200,"\u0921\u094D\u0930\u093F\u092B\u094D\u091F \u092E 200 \u0928\u0902\u092C\u0930 \u0932\u093E\u0935\u0935","Score 200 in the drift job"],["mrace",1,"\u092E\u0947\u091F\u094D\u0930\u094B \u0932\u093E \u0939\u0930\u093E\u0935\u0935","Beat the metro once"],["race",1,"\u090F\u0915 \u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0915\u0930\u0935","Finish a race"],["save",1,"\u090F\u0915 \u092E\u0930\u0940\u091C \u0932\u093E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935","Bring a patient to hospital"],["bus",3,"\u092C\u0938 \u092E 3 \u0938\u094D\u091F\u0949\u092A \u0915\u0930\u0935","Make 3 bus stops"],["free",1,"\u092A\u0941\u0932\u093F\u0938 \u0932\u0947 \u092C\u093E\u0901\u091A\u0935","Get away from the police once"],["home",1,"\u0905\u092A\u0928 \u0918\u0930 \u092D\u0940\u0924\u0930\u0940 \u091C\u093E\u0935\u0935","Go inside your house"],["photo",1,"\u090F\u0915 \u092B\u094B\u091F\u094B \u0932\u0947\u0935\u0935","Take a photo"],["city",1,"\u0926\u0942\u0938\u0930 \u0938\u0939\u0930 \u091C\u093E\u0935\u0935","Travel to the other city"]],tl=150,Kh=500,Jh=class{constructor(t,e,n){Object.assign(this,{store:t,day:e,onDone:n});let s=In(e().n*104729+11),r=AM.slice(),o=[];for(let a=0;a<6;a++)s();for(;o.length<3;)o.push(r.splice(s()*r.length|0,1)[0]);this.d=t.get("goals",{}),this.k=e().k,this.d.k!==this.k&&(this.d={k:this.k,n:[0,0,0],run:this.d.last===e().n-1&&this.d.run||0,last:this.d.last}),this.list=o}get done(){return this.list.filter((t,e)=>this.d.n[e]>=t[1]).length}did(t,e=1){let n=this.list.findIndex(a=>a[0]===t);if(n<0)return;let s=this.list[n],r=this.d.n[n];if(r>=s[1])return;let o=this.d.n[n]=Math.min(s[1],r+e);if(o>=s[1]){let a=this.done===3;a&&(this.d.last=this.day().n,this.d.run=(this.d.run||0)+1),this.store.set("goals",this.d),this.onDone(s,a,this.d.run)}else(t!=="km"||(o*10|0)!==(r*10|0))&&this.store.set("goals",this.d)}html(){let t=this.d.run||0;return`<p><b>\u0906\u091C \u0915\u0947 3 \u0915\u093E\u092E</b><small>${this.done===3?"All done. New goals tomorrow":`Today's goals: \u20B9${tl} each, \u20B9${Kh} more for all three`}${t>1?`. ${t} days in a row`:""}</small></p>`+this.list.map((e,n)=>{let s=this.d.n[n],r=s>=e[1];return`<div class="${r?"ok":""}"><span><b>${e[2]}</b><small>${e[3]}</small></span><i>${r?"\u2713":`${Math.floor(s)}/${e[1]}`}</i></div>`}).join("")}};var jh=-40,Ze=6.2,Be=5,Xr=3.1,Yn=-.5,qr=.14,RM='"Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif',Hm={m1:["#a9d0e6","#4f86b0","#b98d63","#a57a52","#e9e2d0","#d9482b","#e8b53a","#7a5232"],f1:["#f6d3da","#c96a88","#d9cdbb","#c4b5a0","#fff6ec","#b3307a","#2f9e8a","#8a5a34"],m2:["#f1e6c8","#6f9a7a","#c9c2b4","#b3ab9b","#ffffff","#2f6fae","#e8812b","#6b4a30"],f2:["#e4def2","#8a78b8","#dcc9ae","#c7b293","#ffffff","#c04a8a","#f0b51f","#7a5238"]},CM="#cfe8f5",IM="#24345e",Qh=class{constructor(t){this.scene=t,this.box=[],this.g=null,this.mat=new tn({vertexColors:!0,fog:!1}),this.pane=new tn({vertexColors:!0,fog:!1})}light(t){this.pane.color.set(t?IM:CM)}shade(t){let e=t.geo(),n=e.attributes.normal,s=e.attributes.color;for(let r=0;r<s.count;r++){let o=.74+.24*Math.max(0,n.getY(r))+.07*n.getX(r)+.1*n.getZ(r);s.setXYZ(r,s.getX(r)*o,s.getY(r)*o,s.getZ(r)*o)}return e}open(t,e,n){this.close();let s=t.k+(t.two?2:1),[r,o,a,l,c,f,h,d]=Hm[s].map(k=>P(k)),u=new te,p=new te,m=this.o={x:t.x,z:t.z},g=k=>m.x+k,x=k=>m.z+k,_=jh;this.box=[],this.spots=[];let S=P("#f6f2ea"),M=P("#26221f"),w=P("#b9c0c4"),b=P("#4f8a3a"),v=P("#b5654a"),y=(k,Q,it,K,lt,Mt,xt,Bt=1,zt=1)=>u.box(g(k),_+Q,x(it),K,lt,Mt,xt,0,Bt,zt,!0),A=(k,Q,it,K,lt="low")=>this.box.push([k-it/2,k+it/2,Q-K/2,Q+K/2,lt]),T=(k,Q,it,K,lt,Mt,xt)=>{y(k,Q,it,K,lt,Mt,xt),A(k,it,K,Mt)},I=(k,Q,it,K,lt,Mt,xt=10,Bt=K)=>u.cyl(g(k),_+Q,x(it),K,lt,Mt,xt,"y",Bt),N=(k,Q,it,K,lt,Mt)=>p.box(g(k),_+Q,x(it),K,lt,Mt,[1,1,1]),D=(k,Q)=>u.quad(...k.map(([it,K,lt])=>[g(it),_+K,x(lt)]),Q);D([[-Ze,0,Be],[Ze,0,Be],[Ze,0,-Be],[-Ze,0,-Be]],a),D([[-Ze,Xr,-Be],[Ze,Xr,-Be],[Ze,Xr,Be],[-Ze,Xr,Be]],S);for(let k=-5;k<Ze;k++)y(k,.002,0,.03,.004,Be*2,l);for(let k=-4;k<Be;k++)y(0,.002,k,Ze*2,.004,.03,l);let U=(k,Q)=>{let it=(K,lt)=>[[k[0],K,k[1]],[Q[0],K,Q[1]],[Q[0],lt,Q[1]],[k[0],lt,k[1]]];D(it(0,1),o),D(it(1,1.07),c),D(it(1.07,Xr),r)};U([-Ze,-Be],[Ze,-Be]),U([Ze,-Be],[Ze,Be]),U([Ze,Be],[-Ze,Be]),U([-Ze,Be],[-Ze,-Be]),this.box.push([-Ze-9,-Ze,-20,20,"out"],[Ze,Ze+9,-20,20,"out"],[-20,20,-Be-9,-Be,"out"],[-20,20,Be,Be+9,"out"]);let $=(k,Q,it,K)=>{y(k,0,Q,it,1,K,o),y(k,1,Q,it,.07,K+.01,c),y(k,1.07,Q,it,Xr-1.07,K,r),A(k,Q,it,K,null)};for(let k of[-1,1]){$(k*5.2,Yn,2,qr),$(k*1.2,Yn,2.4,qr),y(k*3.3,2.25,Yn,1.8,Xr-2.25,qr,r);for(let Q of[-.92,.92])y(k*3.3+Q,0,Yn,.08,2.3,qr+.08,d);y(k*3.3,2.22,Yn,1.92,.09,qr+.08,d)}$(0,(Yn-Be)/2,qr,Be+Yn);let X=(k,Q,it,K,lt,Mt,xt,Bt)=>{let zt=it-lt/2,st=it+lt/2,vt=Q==="f"?[[st,Be-xt],[zt,Be-xt]]:Q>0?[[Ze-xt,zt],[Ze-xt,st]]:[[xt-Ze,st],[xt-Ze,zt]],[[mt,St],[pt,Nt]]=vt;k.quad([g(mt),_+K,x(St)],[g(pt),_+K,x(Nt)],[g(pt),_+K+Mt,x(Nt)],[g(mt),_+K+Mt,x(St)],Bt)},H=(k,Q)=>{X(u,k,Q,1.15,1.6,1.3,.02,c);for(let it of[-.38,.38])X(p,k,Q+it,1.23,.66,1.14,.035,[1,1,1]);for(let it of[-.95,.95])for(let K of[-1,0,1])X(u,k,Q+it+K*.11,1,.1,1.65,.06,K?f:f.map(lt=>lt*.8));X(u,k,Q,2.66,2.4,.06,.08,d)};X(u,"f",0,0,1.75,2.42,.02,c),X(u,"f",0,0,1.5,2.3,.035,d);for(let k of[-.35,.35])for(let Q of[.25,1.3])X(u,"f",k,Q,.52,.8,.045,d.map(it=>it*.75));X(u,"f",-.62,1.08,.06,.16,.06,h),y(0,.01,Be-.75,1.4,.02,.8,f),H("f",-4),H("f",4),H(1,-2.9),H(-1,-2.9);for(let[k,Q]of[[-4.9,h],[4.9,f]])y(k,1.5,Yn+.09,.9,.7,.05,d),y(k,1.55,Yn+.11,.8,.6,.05,Q);if(s==="m1"){for(let k of[.6,2.6])for(let Q of[-.4,.4])y(-5.45+Q,0,k,.08,.62,.08,d);T(-5.45,.42,1.6,.95,.1,2.2,P("#d9c9a0")),y(-5.45,.52,.75,.7,.14,.4,f),y(-3.1,.02,1.6,1.5,.03,2.1,h),y(-3.1,.03,1.6,1.1,.03,1.7,f),T(-3.1,.05,1.6,.7,.32,.7,d),I(-3.1,.37,1.6,.06,.12,w,8)}else{T(-5.6,0,1.6,.95,.42,2.5,f),y(-6,.42,1.6,.22,.5,2.5,f);for(let k of[-1.2,1.2])y(-5.6,.42,1.6+k,.95,.22,.16,f);for(let k of[-.6,.6])y(-5.8,.46,1.6+k,.16,.4,.5,h,1,.9);y(-3.4,.01,1.6,2.2,.02,2.8,h),y(-3.4,.025,1.6,1.8,.01,2.4,c),T(-3.5,.34,1.6,.75,.06,1.3,d);for(let k of[-.3,.3])for(let Q of[-.55,.55])y(-3.5+k,0,1.6+Q,.06,.35,.06,d);I(-3.5,.4,1.6,.1,.16,f,8,.06)}T(5.85,0,1.7,.55,.55,2,d),y(5.9,.6,1.7,.08,.8,1.35,M),p.box(g(5.85),_+.66,x(1.7),.03,.68,1.22,[.35,.6,.8]),this.spots.push({id:"tv",u:5,v:1.7,r:1.5}),y(0,1.55,Yn+.2,1.9,.06,.3,d),y(0,1.61,Yn+.2,.5,.5,.1,h),y(0,1.66,Yn+.26,.36,.36,.03,S),I(-.55,1.61,Yn+.22,.06,.07,h,8,.1),u.ball(g(-.55),_+1.74,x(Yn+.22),.03,.07,.03,P("#ffd34d"),P("#ff8a1f"),6,5);for(let k of[.45,.55,.65])u.ball(g(k),_+1.67,x(Yn+.22),.06,.06,.06,f,f,6,4);I(5.6,0,4.3,.22,.4,v,10,.3),u.ball(g(5.6),_+.95,x(4.3),.42,.6,.42,P("#6fae3f"),b,8,6),A(5.6,4.3,.6,.6);for(let[k,Q]of[[0,2.2],[-3.1,-2.7],[3.1,-2.7]]){I(k,2.72,Q,.03,.38,M,6),I(k,2.66,Q,.13,.12,S);for(let it=0;it<3;it++){let K=it*2.094+k;u.box(g(k+Math.sin(K)*.42),_+2.69,x(Q+Math.cos(K)*.42),.16,.02,.7,S,K,1,1,!0)}}T(-4.9,0,-3.6,2.1,.4,2.4,d),y(-4.9,.4,-3.6,2,.18,2.3,S),y(-4.9,.56,-3.2,2.04,.06,1.55,f),y(-4.9,.61,-2.65,2.05,.03,.18,h);for(let k of[-.5,.5])y(-4.9+k,.57,-4.45,.75,.14,.42,h);y(-4.9,0,-4.9,2.2,1.15,.1,d),this.spots.push({id:"bed",u:-3.4,v:-3.3,r:1.35}),T(-.75,0,-4.1,1.1,2.1,1.4,d),y(-1.32,.1,-4.1,.03,1.85,.03,M);for(let k of[-.12,.12])y(-1.33,1,-4.1+k,.04,.2,.04,w);this.spots.push({id:"wear",u:-1.9,v:-4,r:1.1}),t.k==="f"?(T(-.45,0,-2,.5,.75,1,d),y(-.18,.8,-2,.06,1.1,.8,c),p.box(g(-.22),_+.88,x(-2),.02,.94,.66,[.8,.95,1])):(T(-.5,0,-2.1,.65,.5,1,h),y(-.5,.5,-2.1,.67,.05,1.02,w)),T(3.6,0,-4.7,4.4,.82,.6,o),y(3.6,.82,-4.7,4.5,.06,.66,P("#3a3d40")),y(2.6,.88,-4.68,.85,.1,.42,w);for(let k of[-.2,.2])I(2.6+k,.98,-4.68,.1,.03,M,8);I(2.4,1.01,-4.68,.16,.2,w,10,.18),I(2.8,1.01,-4.68,.19,.05,M,10,.21),I(4.9,.88,-4.7,.16,.34,v,10,.1),y(3.6,1.75,-4.85,3.4,.05,.3,d);for(let k=0;k<7;k++)I(2.2+k*.46,1.8,-4.85,.11,.16+k%3*.05,[w,f,h][k%3],8);if(this.spots.push({id:"eat",u:3.1,v:-3.7,r:1.5}),T(.55,0,-4.4,.75,1.7,.75,P(t.two?"#dfe4e6":"#c9302c")),y(.95,.7,-4.15,.03,.5,.05,w),s==="m1"){y(4.2,.02,-2.2,1.6,.03,1.1,f);for(let k of[4,4.5])I(k,.05,-2.2,.2,.03,w,12)}else{T(4.4,.68,-2,1.3,.06,.9,d);for(let k of[-.55,.55])for(let Q of[-.35,.35])y(4.4+k,0,-2+Q,.07,.7,.07,d);for(let k of[-1,1])T(4.4+k,0,-2,.4,.45,.4,h);I(4.4,.74,-2,.16,.05,S,10,.2)}let F=document.createElement("canvas"),O=F.getContext("2d"),W="\u091C\u092F \u091C\u094B\u0939\u093E\u0930, "+e;F.width=512,F.height=128,O.fillStyle=Hm[s][5],O.fillRect(0,0,512,128),O.strokeStyle="#ffe7b0",O.lineWidth=6,O.strokeRect(8,8,496,112),O.fillStyle="#fff6dc",O.textAlign="center",O.textBaseline="middle";let tt=60;do O.font=`700 ${tt--}px ${RM}`;while(tt>16&&O.measureText(W).width>460);O.fillText(W,256,70);let nt=new si(F);nt.colorSpace=pn;let ht=new jt(new yn(2,.5),new tn({map:nt,fog:!1}));ht.position.set(g(0),_+2.6,x(Yn+qr/2+.02));let Y=new jt(new js(90,34,90),new tn({color:"#2a201a",side:An,fog:!1}));return Y.position.set(m.x,_+4,m.z),this.light(n),this.g=new wn,this.g.add(new jt(this.shade(u),this.mat),new jt(p.geo(),this.pane),ht,Y),this.scene.add(this.g),[m.x,m.z+Be-1.1]}close(){if(this.g){this.scene.remove(this.g);for(let t of this.g.children)t.geometry.dispose(),t.material!==this.mat&&t.material!==this.pane&&(t.material.map?.dispose(),t.material.dispose());this.g=null}}near(t){let e=t.x-this.o.x,n=t.z-this.o.z;if(Math.abs(e)<1.5&&n>Be-1.9)return"door";for(let s of this.spots)if(Math.hypot(e-s.u,n-s.v)<s.r)return s.id;return null}hit(t,e,n){let s=t-this.o.x,r=e-this.o.z,o=null;for(let[a,l,c,f,h]of this.box){let d=Math.max(a,Math.min(l,s)),u=Math.max(c,Math.min(f,r)),p=s-d,m=r-u,g=Math.hypot(p,m),x;if(!(g>=n)){if(g>1e-4)x=n-g,p/=g,m/=g;else{let _=[[s-a,-1,0],[l-s,1,0],[r-c,0,-1],[f-r,0,1]].sort((S,M)=>S[0]-M[0])[0];x=_[0]+n,p=_[1],m=_[2]}(!o||x>o[2])&&(o=[p,m,x,h])}}return o}height(){return jh}nearest(){return null}inWater(){return!1}};var tf=class{constructor(t,e){let n=new te;n.cyl(-.05,0,0,.42,.1,P("#ffc21f"),18,"x"),n.cyl(-.062,0,0,.3,.124,P("#ffe27a"),14,"x"),this.w=t,this.n=36,this.a=[],this.t=0,this.o=new Oe,this.m=new an(n.geo(),new Ae({vertexColors:!0,emissive:16752640,emissiveIntensity:.4}),this.n),this.m.frustumCulled=!1,e.add(this.m)}update(t,e,n,s,r){this.t-=t;for(let a=this.a.length-1;a>=0;a--){let l=this.a[a],c=Math.hypot(l.x-e.x,l.z-e.z);c>190?this.a.splice(a,1):c<(e.onFoot?1.2:e.S.hw+1.1)&&Math.abs(l.y-e.y)<2.5&&(this.a.splice(a,1),r(l))}if(this.t<0&&this.a.length<=this.n-6){this.t=.5;let a=e.h+(Math.random()-.5)*2.6,l=55+Math.random()*90,c=this.w.nearest(e.x+Math.sin(a)*l,e.z+Math.cos(a)*l,40,5);if(c&&!c.e.br&&c.e.len>50&&c.e.w>4&&!this.a.some(f=>Math.hypot(f.x-c.x,f.z-c.z)<60)){let f=Math.max(12,Math.min(c.e.len-42,c.s)),h=c.e.o?0:c.e.w/4;for(let d=0;d<6;d++){let u=s(c.e,1,f+d*5,h);this.a.push({x:u[0],z:u[1],y:u[4]})}}}let o=this.o;this.a.forEach((a,l)=>{o.position.set(a.x,a.y+.95+Math.sin(n*3+l)*.08,a.z),o.rotation.y=n*3+l*.4,o.updateMatrix(),this.m.setMatrixAt(l,o.matrix)}),this.m.count=this.a.length,this.m.instanceMatrix.needsUpdate=!0}},ef=class{constructor(t,e=16){let n=[],s=[],r=[];for(let a=0;a<e;a++)for(let l of[[[0,0,.3,0],[0,0,-.25,0],[.62,.02,-.1,1]],[[0,0,-.25,0],[0,0,.3,0],[-.62,.02,-.1,1]],[[-.05,0,-.2,0],[.05,0,-.2,0],[0,.02,-.5,0]]])for(let c of l)n.push(c[0],c[1],c[2]),s.push(c[3]),r.push(a);let o=new Ce;o.setAttribute("position",new de(n,3)),o.setAttribute("w",new de(s,1)),o.setAttribute("k",new de(r,1)),this.c=new V,this.m=new jt(o,new ln({side:mn,uniforms:{time:Jt.time,night:Jt.night,c:{value:this.c},hor:Jt.hor},vertexShader:"attribute float w, k; uniform float time; uniform vec3 c; varying float d; void main(){ float r = 26. + mod(k * 7.3, 17.), a = time * (.26 + mod(k, 3.) * .012) + k * .23, g = sin(time * .4 + k); vec3 p = position * 1.15; p.y += w * (.12 + .5 * sin(time * 9. + k * 1.9) * smoothstep(-.4, .3, g)); float h = -a, s = sin(h), q = cos(h); p.xz = vec2(p.x * q + p.z * s, -p.x * s + p.z * q); vec3 o = c + vec3(cos(a) * r, 19. + mod(k * 3.7, 8.) + g * 1.5, sin(a) * r) ; vec4 m = viewMatrix * vec4(o + p, 1.); d = clamp(-m.z / 260., 0., 1.); gl_Position = projectionMatrix * m; }",fragmentShader:`uniform vec3 hor; varying float d; void main(){ gl_FragColor = vec4(mix(vec3(.05, .05, .06), hor, d * .8), 1.);
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,t.add(this.m),this.t=0}update(t,e){this.m.visible=Jt.night.value<.5&&!Jt.wet.value;let n=this.c;Math.hypot(n.x-e.x,n.z-e.z)>150?n.set(e.x+Math.sin(e.h)*70,0,e.z+Math.cos(e.h)*70):(n.x+=(e.x+Math.sin(e.h)*45-n.x)*t*.05,n.z+=(e.z+Math.cos(e.h)*45-n.z)*t*.05)}},nf=class{constructor(t,e=260){this.n=e,this.i=0,this.last=[];let n=this.g=new Ce,s=[];for(let r=0;r<e;r++)s.push(r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2);n.setAttribute("position",new Xe(new Float32Array(e*12),3)),n.setIndex(s),this.m=new jt(n,new tn({color:789258,transparent:!0,opacity:.42,depthWrite:!1,side:mn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}update(t){if(!(t.slip>.28)||t.onFoot||t.off){this.last.length=0;return}let e=Math.sin(t.h),n=Math.cos(t.h),s=-t.S.wb/2,r=this.g.attributes.position,o=0;for(let a of t.S.track?[t.S.track,-t.S.track]:[0]){let l=t.x+e*s+n*a,c=t.z+n*s-e*a,f=this.last[o];if(f){let h=l-f[0],d=c-f[1],u=Math.hypot(h,d);if(u<.35){o++;continue}if(u<4){let p=d/u*.09,m=-h/u*.09,g=this.i*4,x=t.y+.2,_=f[2]||[f[0]+p,f[3],f[1]+m,f[0]-p,f[3],f[1]-m],S=[l+p,x,c+m,l-p,x,c-m];r.array.set(_,g*3),r.array.set(S,g*3+6),this.i=(this.i+1)%this.n,r.needsUpdate=!0,this.last[o++]=[l,c,S,x];continue}}this.last[o++]=[l,c,null,t.y+.2]}}},sf=class{constructor(t,e,n){let s=new te,r=P("#7d7a3c"),o=P("#c3b56e");for(let f=0;f<7;f++){let h=f*.9,d=.05+f%3*.06,u=.22+f%4*.07,p=Math.sin(h)*d,m=Math.cos(h)*d,g=Math.cos(h)*.035,x=-Math.sin(h)*.035;s.quad([p-g,0,m-x],[p+g,0,m+x],[p*2.4+g*.2,u,m*2.4+x*.2],[p*2.4-g*.2,u,m*2.4-x*.2],f%2?r:o,[0,1,0])}let a=new te;a.ball(0,.02,0,.16,.1,.13,P("#a89c86"),P("#7c7264"),6,4),a.ball(.24,.01,.1,.08,.05,.07,P("#9a8f7b"),P("#7c7264"),5,3);let l=new Ae({vertexColors:!0,side:mn});Ue.v||(l.onBeforeCompile=f=>{f.uniforms.time=Jt.time,f.vertexShader=f.vertexShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3; transformed.x += position.y * position.y * sin(time * 1.9 + ph) * .55; transformed.z += position.y * position.y * cos(time * 1.4 + ph) * .3;`)}),this.w=t,this.n=n,this.c=new Map,this.q=[],this.o=new Oe,this.k=null;let c=(f,h)=>{let d=new an(f,h,n);return d.count=0,d.frustumCulled=!1,e.add(d),d};this.g=c(s.geo(),l),this.s=c(a.geo(),new Ae({vertexColors:!0})),this.big=t.places.filter(f=>f.kind==="big"),this.isl=t.places.filter(f=>["gol","jai"].includes(f.id))}update(t,e){let s=Ue.v?10:15,r=Math.floor(t/2.6),o=Math.floor(e/2.6),a=r+","+o;if(a!==this.k){this.k=a;for(let[h,d]of this.c)(Math.abs(d.i-r)>s||Math.abs(d.j-o)>s)&&this.c.delete(h);this.q.length=0;for(let h=-s;h<=s;h++)for(let d=-s;d<=s;d++){let u=(r+h)*65536+o+d;h*h+d*d<=s*s&&!this.c.has(u)&&this.q.push([u,r+h,o+d])}this.dirty=1}if(this.q.length){for(let h=0;h<(Ue.v?24:70)&&this.q.length;h++){let[d,u,p]=this.q.pop(),m=M=>{let w=Math.sin(u*127.1+p*311.7+M*74.7)*43758.5453;return w-Math.floor(w)},g=(u+m(1))*2.6,x=(p+m(2))*2.6,_=Math.sin(g*.11)+Math.cos(x*.13+g*.05),S={i:u,j:p,x:g,z:x,a:m(3)*6.28,s:0,t:0};m(4)<.44+_*.3&&this.w.free(g,x,.4,3.3)&&!this.big.some(M=>Math.hypot(M.x-g,M.z-x)<34)&&!this.isl.some(M=>Math.hypot(M.x-g,M.z-x)<12)&&(S.s=.9+m(5)*1.3,S.t=m(6)<.82?1:2),this.c.set(d,S)}this.dirty=1}if(!this.dirty)return;this.dirty=0;let l=this.o,c=0,f=0;for(let h of this.c.values())!h.t||(h.t===1?c:f)>=this.n||(l.position.set(h.x,.02,h.z),l.rotation.y=h.a,l.scale.setScalar(h.s),l.updateMatrix(),h.t===1?this.g.setMatrixAt(c++,l.matrix):this.s.setMatrixAt(f++,l.matrix));this.g.count=c,this.s.count=f,this.g.instanceMatrix.needsUpdate=this.s.instanceMatrix.needsUpdate=!0}},rf=class{constructor(t){let e=[],n=[],s=[],r=["#e4572e","#f3c62c","#2f6fae","#d8436a","#3f8f5f"].map(l=>P(l)),o=P("#fff6dc");for(let l=0;l<5;l++){let c=r[l],f=(h,d)=>{for(let u of h)e.push(...u),n.push(...d),s.push(l)};f([[0,1,0],[-.8,.1,0],[0,.1,.06]],c),f([[0,1,0],[0,.1,.06],[.8,.1,0]],o),f([[-.8,.1,0],[0,-.9,0],[0,.1,.06]],o),f([[0,.1,.06],[0,-.9,0],[.8,.1,0]],c);for(let h=0;h<4;h++)f([[-.12,-.95-h*.45,0],[.12,-.95-h*.45,0],[0,-1.3-h*.45,0]],h%2?o:c)}let a=new Ce;a.setAttribute("position",new de(e,3)),a.setAttribute("c",new de(n,3)),a.setAttribute("k",new de(s,1)),this.c=new V,this.m=new jt(a,new ln({side:mn,uniforms:{time:Jt.time,c:{value:this.c},hor:Jt.hor},vertexShader:"attribute vec3 c; attribute float k; uniform float time; uniform vec3 hor; varying vec3 v; varying float d; void main(){ float t = time * .5 + k * 2.1, a = k * 1.257 + .5; vec3 p = position * 2.6; if (p.y < -2.4) p.x += sin(time * 5. + p.y * 1.6 + k) * .28; float r = sin(t * 1.7) * .45, q = cos(r), s = sin(r); p.xy = vec2(p.x * q - p.y * s, p.x * s + p.y * q); vec3 o = cc + vec3(cos(a) * (70. + k * 9.) + sin(t) * 7., 34. + k * 4. + sin(t * 1.3) * 3.5, sin(a) * (70. + k * 9.) + cos(t * .8) * 5.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec4 m = viewMatrix * vec4(o + right * p.x + vec3(0., p.y, 0.), 1.); v = c; d = clamp(-m.z / 320., 0., .7); gl_Position = projectionMatrix * m; }".replace("uniform vec3 hor;","uniform vec3 cc;"),fragmentShader:`uniform vec3 hor; varying vec3 v; varying float d; void main(){ gl_FragColor = vec4(mix(v, hor, d), 1.);
#include <colorspace_fragment>
}`})),this.m.material.uniforms.cc={value:this.c},delete this.m.material.uniforms.c,this.m.frustumCulled=!1,t.add(this.m)}update(t,e){this.m.visible=Jt.night.value<.3&&!Jt.wet.value;let n=190,s=(Math.floor(t/n)+.5)*n,r=(Math.floor(e/n)+.5)*n;(Math.abs(this.c.x-t)>n*.8||Math.abs(this.c.z-e)>n*.8)&&this.c.set(s,0,r)}};var $t=i=>document.querySelector(i),_s=new URLSearchParams(location.search),pf="https://belvoid.com/raipur",li=matchMedia("(pointer: coarse)").matches||_s.has("touch");li&&document.body.classList.add("touch");var bf={basic:{view:230,tex:0,shadow:0,trees:34,treeNear:32,traffic:9,peds:5,pr:1,rain:200},low:{view:300,tex:128,shadow:0,trees:60,treeNear:45,traffic:14,peds:8,pr:1.25},mid:{view:440,tex:256,shadow:1024,trees:95,treeNear:70,traffic:20,peds:14,lamp:1,pr:1.5,leaf:1,shine:1,detail:1,rain:900,post:li?0:1},high:{view:760,tex:512,shadow:2048,trees:150,treeNear:130,traffic:34,peds:26,lamp:1,pr:li?1.75:2,leaf:1,shine:1,detail:1,rain:1800,post:2}},ue={get(i,t){try{return JSON.parse(localStorage.getItem("raftaar_"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("raftaar_"+i,JSON.stringify(t))}catch{}}},Qt=vd[window.RAIPUR.city],hg=Qt.id==="raipur"?"found":"found_"+Qt.id,fg=Qt.id==="raipur"?"best":"best_"+Qt.id,Gm=Qt.id==="raipur"?"day":"day_"+Qt.id,Vm=["high","mid","low","basic"],ug=i=>Vm[Math.min(3,Vm.indexOf(i)+1)],Kn=bf[_s.get("q")]?_s.get("q"):ue.get("q",null);bf[Kn]||(Kn=li?"low":"high");ue.get("run",null)===Kn&&!bf[_s.get("q")]&&(Kn=ug(Kn),ue.set("q",Kn)),_s.has("test")||ue.set("run",Kn);var Fn={...bf[Kn]};Ue.v=Kn==="basic"?2:Kn==="low"?1:0;var Kr=()=>ue.set("run",null);addEventListener("pagehide",Kr);document.addEventListener("visibilitychange",()=>{document.hidden&&Kr(),zd.sleep(document.hidden)});async function PM(){let i=$t("#bar i"),{base:t="./",v:e}=document.documentElement.dataset,n=!1,s=[document.fonts.load('700 30px "Baloo 2"',"\u0930\u093E\u092F\u092A\u0941\u0930 A").catch(()=>{}),...["photos","leaves","clouds"].map(async(l,c)=>{if(!(c===1?!Fn.leaf:!Fn.tex))try{let f=new Image;f.src=`${t}photo/${l}.webp${e?"?v="+e:""}`,await f.decode(),n||(Ln[["all","leaf","sky"][c]]=f)}catch{}})],[r,o,a]=await window.RAIPUR.files;return await Promise.race([Promise.all(s),new Promise(l=>setTimeout(l,5e3))]),n=!0,i.style.width="88%",await new Promise(l=>setTimeout(l,30)),[JSON.parse(new TextDecoder().decode(r)),o.buffer,a.buffer]}var zd=new Hh,Wm=["\u0938\u094B\u092E\u093E\u0930\u0942","\u092C\u093F\u0938\u093E\u0932\u093F\u0915","\u0926\u0941\u0932\u093E\u0930\u0940","\u092B\u0941\u0932\u0917\u091C\u0930\u093E","\u0930\u092E\u094C\u0924\u0940\u0928","\u092E\u0928\u091F\u094B\u0930\u093E","\u092E\u0902\u0917\u0932\u0942"],Li=new Set(ue.get("own",["car"])),ci=ue.get("cols",{car:"#eceae2"}),ys=ue.get("ups",{}),dn=ue.get("mine","car"),ni=null,Ad,mf,gf=new Xh(zd),Qe={a:0,p:.2,d:9},Pi=null,Yi="car",xe,Ot=null,jr,cn=null,xf,Rd,dg,pg,mg,gg,Xm=0,qm=-9,Nn,Je,Wt,xn,gt,E,_e,be=zd,De="title",ke=0,ol=0,He=0,el=0,$r=1,Jn=0,Xo=0,ei=0;var z=null,un=null,fn=null,Cd=0,hi=ue.get("cash",0),wi=new Set(ue.get(hg,[])),Go=ue.get(fg,null),Zr,Ii,Fd,vf,LM=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Qr={m:"\u092C\u0941\u0927\u093E\u0930\u0942",f:"\u0938\u0941\u0915\u0935\u093E\u0930\u094B"},sn={g:"m",n:"",...ue.get("hero",{})};Qr[sn.g]||(sn.g="m");var vr=()=>sn.n||Qr[sn.g],zn={steer:0,gas:0,brake:0,hand:!1},ai={},Gs={},al={crash(i,t){ol=Math.min(1,i*.06),be.crash(i),t==="cow"?(be.moo(),ee("\u0905\u0930\u0947! \u0917\u090A \u092E\u093E\u0924\u093E \u0939\u0947","Slow down for cows")):t==="vehicle"&&i>5?Id(.22+i*.02):t==="police"&&i>4?Id(.08):t==="water"&&ee("\u0906\u0918\u0942 \u0924\u0930\u093F\u092F\u093E \u0939\u0947!","Water ahead"),QM(i),z?.type==="sawari"&&z.on&&i>5&&(z.fare=Math.max(10,z.fare-5)),z?.type==="rescue"&&z.i&&i>4&&(z.left-=4,ee("\u0927\u0940\u0930\u0947! \u092E\u0930\u0940\u091C \u0939\u0947","-4 s"))},scare(){Math.random()<.5&&Pd(["\u090F \u092D\u0907\u092F\u093E!","\u0926\u0947\u0916 \u0915\u0947 \u0917\u093E!","\u0905\u0930\u0947 \u0926\u0926\u093E!","\u0927\u0940\u0930\u0947 \u091A\u0932\u0935!"][Math.random()*4|0])},honk(i,t){t<60&&be.horn(i.t)},siren(){ee("\u092A\u0941\u0932\u093F\u0938 \u092A\u093E\u091B\u0942 \u092A\u0930\u0947 \u0939\u0947!","Lose them or pay the challan")},edge(){ee("\u0928\u0915\u094D\u0938\u093E \u0938\u093F\u0930\u093E\u0917\u0947","The map ends here")}},_f=-99,$m=-99,Ji=()=>vd[Qt.to];function DM(){if(Ot)return;let i=gt.sites.gateAt,t=bi("ghadi")?.tower;if(Math.hypot(E.x-i.x,E.z-i.z)<90&&(ke-_f>25&&ee(`${Ji().hi} \u0915\u0947 \u0930\u0926\u094D\u0926\u093E`,`Drive through the gate to ${Ji().en}`,3e3),_f=ke),!z&&!E.onFoot&&gt.sites.through(E))return Od(1);t&&Math.hypot(E.x-t[0],E.z-t[1])<70&&(ke-$m>90&&be.chime(),$m=ke)}function Od(i){if(Zo)return;Zo=!0,fi("city"),ue.set("reg",Qt.to);try{Ot?sessionStorage.metro=JSON.stringify([Ot.car,xn.name,ei]):i?sessionStorage.go=JSON.stringify([E.type,E.col,Math.max(0,E.vf||0),xn.name]):document.body.classList.contains("play")&&(sessionStorage.on=JSON.stringify(E.onFoot&&!E.left?[dn,ci[dn]||Le[dn].cols[0],xn.name]:[E.left?.t||E.type,E.left?.c||E.col,xn.name]))}catch{}Kr(),be.win(),$t("#load p").textContent=Ot?`\u092E\u0947\u091F\u094D\u0930\u094B ${Ji().hi} \u091C\u093E\u0935\u0924 \u0939\u0947\u2026 The metro is on its way to ${Ji().en}`:`${Ji().hi} \u091C\u093E\u0935\u0924 \u0939\u0928\u2026 On the way to ${Ji().en}`,$t("#load").classList.toggle("mt",!!Ot),$t("#bar i").style.width="0",document.body.classList.remove("ready");let t=new URL(location.href);(t.searchParams.has("city")||ue.get("reg")!==Qt.to)&&t.searchParams.set("city",Qt.to),setTimeout(()=>{t.href===location.href?location.reload():location.replace(t.href)},350)}function Id(i){let t=Math.floor(E.heat);E.heat=Math.min(3,E.heat+i),Math.floor(E.heat)>t&&be.tick()}var Ym;function ee(i,t="",e=2300){let n=$t("#toast");n.querySelector("b").textContent=i,n.querySelector("span").textContent=t,n.classList.toggle("mid",e<1e3),n.classList.add("on"),clearTimeout(Ym),Ym=setTimeout(()=>n.classList.remove("on"),li?Math.min(e,1900):e)}var Zm;function Pd(i,t=900,e=0){let n=$t("#bubble");n.textContent=i,n.classList.toggle("me",!!e),n.classList.add("on"),clearTimeout(Zm),Zm=setTimeout(()=>n.classList.remove("on"),t)}function Un(i){hi=Math.max(0,hi+i),ue.set("cash",hi);let t=$t("#cash");t.textContent="\u20B9"+hi.toLocaleString("en-IN"),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}var Vo=$t("#mini"),qt=Vo.getContext("2d"),ll=document.createElement("canvas"),zs=420;ll.width=ll.height=Ue.v?640:1024;var ko=null;function xg(i,t,e,n,s,r){let o=h=>(h-e)*t,a=h=>(h-n)*t,l=h=>{let d=1e9,u=-1e9,p=1e9,m=-1e9;for(let g=0;g<h.length;g+=2)d=Math.min(d,h[g]),u=Math.max(u,h[g]),p=Math.min(p,h[g+1]),m=Math.max(m,h[g+1]);return u<e||d>s||m<n||p>r},c=[[],[],[],[],[],[]];for(let h of s-e<3e3?gt.within(e,n,s,r):gt.edges)c[Math.min(5,h.k)].push(h);i.fillStyle="#e9dcc2",i.fillRect(0,0,(s-e)*t,(r-n)*t);let f=h=>{i.beginPath();for(let d of h){for(let u=0;u<d.length;u+=2)u?i.lineTo(o(d[u]),a(d[u+1])):i.moveTo(o(d[u]),a(d[u+1]));i.closePath()}i.fill("evenodd")};for(let h of gt.green)l(h.r[0])||(i.fillStyle=["#a9c77c","#d8cf94","#ddd3a6"][h.k],f(h.r));i.fillStyle="#6fb0cf";for(let h of gt.water)l(h.r[0])||f(h.r);i.strokeStyle="#7b6d60",i.lineWidth=Math.max(1,3*t),i.setLineDash([4,3]);for(let h of gt.map.rail){i.beginPath();for(let d=0;d<h.length;d+=2)i.lineTo(o(h[d]/5),a(h[d+1]/5));i.stroke()}i.setLineDash([]),i.lineCap=i.lineJoin="round";for(let h of[0,1])for(let d of[5,4,3,2,1,0]){if(!h&&d>3&&t<.3)continue;i.beginPath();for(let p of c[d])p.trace(i,o,a);let u=[12,12,10,8,5,4.4][d]*t;h?(i.strokeStyle=d<=1?"#f2b134":d<=3?"#fff6e0":"#fbf5e8",i.lineWidth=Math.max(d>3?.5:1,u)):(i.strokeStyle="#a08a68",i.lineWidth=Math.max(d>3?.5:1,u)+(d>3?t<.3?0:1.2:1.6)),i.stroke()}}function NM(){let i=Vo.width,t=E.speed>15?.9:1.25,e=devicePixelRatio>1?1.4:1;qt.save(),qt.clearRect(0,0,i,i),qt.beginPath(),qt.arc(i/2,i/2,i/2,0,7),qt.clip(),qt.fillStyle="#cdbd9b",qt.fillRect(0,0,i,i),qt.translate(i/2,i*.62),qt.rotate(He+Math.PI);let n=t*e/1.15;qt.scale(n,n),(!ko||Math.hypot(ko[0]-E.x,ko[1]-E.z)>190)&&(ko=[E.x,E.z],xg(ll.getContext("2d"),ll.width/2/zs,E.x-zs,E.z-zs,E.x+zs,E.z+zs)),qt.drawImage(ll,ko[0]-zs-E.x,ko[1]-zs-E.z,2*zs,2*zs);{qt.strokeStyle="#12707a",qt.lineWidth=4,qt.lineJoin="round",qt.beginPath();let o=0;for(let a of xe.l){let l=a[0]-E.x,c=a[1]-E.z;if(Math.abs(l)>260||Math.abs(c)>260){o=0;continue}o?qt.lineTo(l,c):qt.moveTo(l,c),o=1}qt.stroke()}if(fn){qt.strokeStyle="#7a1fd0",qt.lineWidth=7,qt.lineJoin=qt.lineCap="round",qt.beginPath();for(let o of fn)qt.lineTo(o[0]-E.x,o[1]-E.z);qt.stroke()}let s=(o,a,l,c)=>{qt.fillStyle=l,qt.strokeStyle="#fff",qt.lineWidth=1.6,qt.beginPath(),qt.arc(o-E.x,a-E.z,c,0,7),qt.fill(),qt.stroke()};for(let o of gt.places)Math.hypot(o.x-E.x,o.z-E.z)<200&&s(o.x,o.z,wi.has(o.id)?"#1f8a4d":o.old?"#ffb81c":"#e4572e",5);for(let o of xe.stn)Math.hypot(o.x-E.x,o.z-E.z)<200&&(qt.fillStyle="#12707a",qt.strokeStyle="#fff",qt.lineWidth=1.6,qt.fillRect(o.x-E.x-6,o.z-E.z-6,12,12),qt.strokeRect(o.x-E.x-6,o.z-E.z-6,12,12));for(let o of _e.cops)s(o.x,o.z,Math.floor(ke*5)%2?"#e02020":"#2050e0",5);qt.restore(),qt.save();let r=Jr();if(r){let o=r.x-E.x,a=r.z-E.z,l=He+Math.PI,c=Math.cos(l),f=Math.sin(l),h=(o*c-a*f)*n,d=(o*f+a*c)*n+i*.12,u=Math.hypot(h,d),p=i/2-9;u>p&&(h*=p/u,d*=p/u),qt.fillStyle="#7a1fd0",qt.strokeStyle="#fff",qt.lineWidth=2.5,qt.beginPath(),qt.arc(i/2+h,i/2+d,7,0,7),qt.fill(),qt.stroke()}qt.translate(i/2,i*.62),qt.rotate(-(E.h-He)),qt.fillStyle="#c1121f",qt.strokeStyle="#fff",qt.lineWidth=2,qt.beginPath(),qt.moveTo(0,-10),qt.lineTo(7,8),qt.lineTo(0,4),qt.lineTo(-7,8),qt.closePath(),qt.fill(),qt.stroke(),qt.restore()}var Jr=()=>z?z.stops[z.i]:un;function Hs(){let i=Jr();fn=i?_e.route(E.x,E.z,i.x,i.z,E.y):null,Cd=1.5}var Ki=i=>{let t=gt.nearest(i.rx??i.x,i.rz??i.z,80,i.id&&i.id!=="gol"?4:9)||gt.nearest(i.x,i.z,200);return{x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz,name:i.hi||"",en:i.en||"",w:t.e.w}},bi=i=>gt.places.find(t=>t.id===i);function UM(){let i=z&&(z.type==="sawari"&&!z.on||z.type==="rescue"&&!z.i||z.type==="poha")?z.stops[z.i]:null;if(E.guest&&(E.guest.visible=z?.type==="sawari"&&!!z.on),!i){_e.hail=null;return}if(_e.hail?.g!==i){let e=gt.nearest(i.x,i.z,30,5)||{dx:0,dz:1,e:{w:5}},n=(e.e.w||5)/2+.7,s=1;gt.hit(i.x+e.dz*n,i.z-e.dx*n,.4)&&(s=-1),_e.hail={g:i,k:z.i%3,c:["#e8b53a","#d9482b","#c04a8a"][z.i%3],ph:0,sv:0,jump:0,x:i.x+e.dz*n*s,z:i.z-e.dx*n*s,h:0}}let t=_e.hail;t.h=Math.atan2(E.x-t.x,E.z-t.z)}function Ld(i,t){let e=null;for(let n=0;n<9;n++){let s=Bd(E,i,t);if(s.len=ii(E,s),(!e||s.len<e.len)&&(e=s),s.len>60&&s.len<260)break}return e}function Bd(i,t,e){for(let n=0;n<60;n++){let s=Math.random()*6.283,r=t+Math.random()*(e-t),o=gt.nearest(i.x+Math.sin(s)*r,i.z+Math.cos(s)*r,40,5);if(o&&!o.e.br&&o.e.w>4.5&&o.e.len>20)return{x:o.x,z:o.z,name:o.e.n||"",en:"",w:o.e.w}}return Ki(gt.hub)}function zM(i){if(i.id!=="gol"&&i.id!=="jai")return Ki(i);let t=null;for(let r of new Set([...gt.near(i.x,i.z,40)].map(o=>o[0])))if(!r.br&&r.len>45)for(let o of[0,1]){if(o&&r.o)continue;let a=o?0:r.N-1,l=Math.hypot(r.x[a]-i.x,r.z[a]-i.z);l<(i.id==="gol"?26:19)&&(!t||r.k*100+l<t[0])&&(t=[r.k*100+l,r,o])}if(!t)return Ki(i);let[,e,n]=t,s=_e.path(e,n?-1:1,e.len-34,0);return{x:s[0],z:s[1],e,dx:s[2],dz:s[3],w:e.w}}function Zn(i,t,e){Ot=null,cn&&Tg();let n=i.id?zM(i):i,s=n.e,r=s.o?0:s.w/4,o=Math.atan2(n.dx,n.dz);E.enter(t||(E.onFoot?dn:E.type),e||(E.onFoot?ci[dn]:E.col),n.x+n.dz*r,n.z-n.dx*r,o,0),E.heat=0,_e.cops.length=0,_e.a.length=0,_e.peds.length=0,_e.fresh=Fn.traffic,He=o;for(let a=0;a<40&&gt.update(E.x,E.z,4);a++);xe.near(E.x,E.z,!0),_r()}var ii=(i,t)=>{let e=_e.route(i.x,i.z,t.x,t.z),n=0;if(e)for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n||Math.hypot(i.x-t.x,i.z-t.z)*1.4},ff={poha:()=>{Zn(gt.hub,"bike","#e07b1a");let i=E,t=[];for(let e=0;e<5;e++){let n=null,s=1e9;for(let r=0;r<7&&s>750;r++){let o=Bd(i,200,440),a=ii(i,o);a<s&&(n=o,s=a)}t.push(n),i=n}z={type:"poha",stops:t,i:0,left:14+ii(E,t[0])/7.5,sum:0,r:8,stop:4},ee("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, 5 \u0918\u0930!","Deliver before it gets cold")},race:()=>{Zn(bi(Qt.race[0]),...qo("car","#c5342b")),z={type:"race",stops:Qt.race.slice(1).map(e=>Ki(bi(e))),i:0,t:0,r:16,go:3};let i=0,t=E;for(let e of z.stops)i+=ii(t,e),t=e;z.par=i,ee(Qt.raceHi,"As fast as you can",3200)},sawari:()=>{Zn(bi(Qt.taxi),"auto","#1f7a3d"),z={type:"sawari",stops:[Ld(60,170)],i:0,n:0,sum:0,left:70,r:8,stop:3.5,on:!1},ee("\u0938\u0935\u093E\u0930\u0940 \u092C\u0907\u0920\u093E\u0930\u0935","Pick up the passenger")},daily:()=>{let i=vg(),t=In(i.n*7919),e=gt.places.filter(s=>!s.kind&&!s.more&&!["tanki","gudi"].includes(s.id)),n=[e[t()*e.length|0]];for(;n.length<4;){let s=n[n.length-1],r=e.filter(o=>{let a=Math.hypot(o.x-s.x,o.z-s.z);return!n.includes(o)&&a>450&&a<(Qt.id==="raipur"?1700:3200)});if(!r.length)break;n.push(r[t()*r.length|0])}Zn(n[0],...qo("car","#2f5f9e")),z={type:"race",day:i.k,from:n[0].hi,stops:n.slice(1).map(Ki),i:0,t:0,r:16,go:3},ee("\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C",n.map(s=>s.en).join(" \u2192 "),4200)},rescue:()=>{let i=gt.places.filter(s=>{let r=Math.hypot(s.x-bi(Qt.hosp).x,s.z-bi(Qt.hosp).z);return r>900&&r<3200&&s.id!=="gate"}),t=i[Math.random()*i.length|0];Zn(t,"ambulance","#f7f7f5");let e=Ld(150,420),n=Ki(bi(Qt.hosp));n.name=Qt.hospHi,z={type:"rescue",stops:[e,n],i:0,left:12+ii(E,e)/11,r:8,stop:4,sum:0},ee("\u092E\u0930\u0940\u091C \u0932\u093E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935",`Fetch the patient, then ${Qt.hospEn}`,3600)},bus:()=>{let i=Qt.bus;Zn(bi(i[0]),"bus","#2f8fc4"),z={type:"bus",stops:i.slice(1).map(t=>Ki(bi(t))),i:0,sum:0,n:6,left:40,r:13,stop:3},z.left+=ii(E,z.stops[0])/8,ee("\u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u093E\u0932\u0942!",`Stop at every board, ${Qt.busEn}`,3600)},chase:()=>{let i=gt.places.filter(e=>e.e.k<4&&e.id!=="gate"),t=i[Math.random()*i.length|0];Zn(t,...qo("car","#1f2a36")),E.heat=2,z={type:"chase",stops:[],i:0,t:0,sum:0},ee("\u092A\u0941\u0932\u093F\u0938 \u0932\u0947 \u092D\u093E\u0917\u0935!","Stay free for 90 seconds",3400)}};Object.assign(ff,{paper:()=>{Zn(gt.hub,"cycle","#2353a5"),E.enter("bike","#2353a5",E.x,E.z,E.h,E.y);let i=E,t=[];for(let e=0;e<8;e++){let n=null,s=1e9;for(let r=0;r<7&&s>480;r++){let o=Bd(i,110,280),a=ii(i,o);a<s&&(n=o,s=a)}t.push(n),i=n}z={type:"paper",stops:t,i:0,left:12+ii(E,t[0])/9,sum:0,r:9},ee("\u0905\u0916\u092C\u093E\u0930 \u092B\u0947\u0902\u0915\u0935, 8 \u0918\u0930!","Ride past each house. No need to stop",3400)},drift:()=>{let i=["marine","nit","jayanti","civic"].map(bi).filter(Boolean);Zn(i[Math.random()*i.length|0],...qo("car","#e0a21c")),z={type:"drift",stops:[],i:0,left:60,pts:0,run:0,go:3},ee("\u0921\u094D\u0930\u093F\u092B\u094D\u091F \u0926\u093F\u0916\u093E\u0935\u0935!",li?"Hold \u0921\u094D\u0930\u093F\u092B\u094D\u091F and turn. 60 seconds":"Hold Space and turn. 60 seconds",3400)},mrace:()=>{let i=[];xe.stn.forEach((h,d)=>xe.stn.forEach((u,p)=>{let m=Math.abs(h.s-u.s);m>800&&m<2300&&i.push([h,u,Math.abs(d-p)])}));let[t,e,n]=i[Math.random()*i.length|0],s=Math.sign(e.s-t.s),r=gt.nearest(t.x,t.z,60,5)||gt.nearest(t.x,t.z,200);Zn({id:null,x:r.x,z:r.z,e:r.e,dx:r.dx,dz:r.dz},...qo("car","#c5342b"));let o=gt.nearest(e.x,e.z,60,5)||gt.nearest(e.x,e.z,200),a={x:o.x,z:o.z,w:o.e.w,name:e.hi,en:e.en},l=_e.route(E.x,E.z,a.x,a.z);if(l?.[1]){let h=l.find(p=>Math.hypot(p[0]-E.x,p[1]-E.z)>12)||l[1],d=h[0]-E.x,u=h[1]-E.z;d*Math.sin(E.h)+u*Math.cos(E.h)<0&&(E.h=ti(E.h+Math.PI),He=E.h)}let c=xe.trains.find(h=>h.dir===s),f=ii(E,a);c.s=t.s,c.v=0,c.i=c.here=xe.stn.indexOf(t),c.wait=3.2,c.cap=Math.max(8,Math.min(30,Math.abs(e.s-t.s)/Math.max(20,f/12.8-4-8*(n-1)))),z={type:"mrace",stops:[a],i:0,t:0,r:16,go:3,tr:c,to:xe.stn.indexOf(e),from:t.hi},ee(`\u092E\u0947\u091F\u094D\u0930\u094B \u0932\u0947 \u0926\u0909\u0921\u093C: ${e.hi}`,`Reach ${e.en} station before the train`,3600)}});var qo=(i,t)=>["bus","truck","auto"].includes(dn)?[i,t]:[dn,ci[dn]||Le[dn].cols[0]],vg=()=>{let i=new Date(Date.now()+198e5);return{n:Math.floor(i/864e5),k:i.toISOString().slice(0,10)}},of=ue.get("coach",0),Os=0,mr=(i,t,e)=>{let n=$t("#coach");n.dataset.k!==i&&(n.dataset.k=i,n.hidden=!i,n.querySelector("b").textContent=i,n.querySelector("span").textContent=t||"",document.querySelectorAll(".pulse").forEach(s=>s.classList.remove("pulse")),e&&$t(e).classList.add("pulse"))};function _g(){let i=gt.places.filter(t=>!wi.has(t.id)&&!t.tag).map(t=>({p:t,d:Math.hypot(t.rx-E.x,t.rz-E.z)})).filter(t=>t.d>60).sort((t,e)=>t.d-e.d).slice(0,4).map(t=>({p:t.p,d:ii(E,Ki(t.p))})).sort((t,e)=>t.d-e.d)[0];return i?(un={...Ki(i.p),auto:1},Hs(),`${i.p.en}, ${i.d<950?Math.round(i.d/10)*10+" m":(i.d/1e3).toFixed(1)+" km"}`):""}function FM(i){if(z||E.onFoot){mr("");return}if(Os+=i,of===0)mr(li?"\u0930\u0947\u0938 \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935":"W \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935",li?"Hold the green button to drive":"Hold W or the up arrow to drive","#right .go"),E.speed>6&&(of=1,Os=0);else if(of===1){if(mr(li?"\u092A\u093F\u0902\u092F\u0930 \u0917\u094B\u0932\u093E \u0932\u093E \u0916\u093F\u0938\u0915\u093E\u0935\u0935":"A \u0905\u0909 D \u0932\u0947 \u092E\u094B\u0921\u093C\u0935",li?"Slide the yellow circle to steer":"Steer with A and D or the arrows","#steer"),Math.abs(zn.steer)<.25&&(Os-=i*.8),Os>.7){of=2,Os=0;let t=_g();mr("\u0924\u0940\u0930 \u0915\u0947 \u092A\u093E\u091B\u0942 \u091A\u0932\u0935","Next: "+t),ue.set("coach",2)}}else Os>(li?3.2:5)&&mr("")}function OM(){if(!(z||!un?.auto))if(un=null,fn=null,wi.size<6){let i=_g();i&&setTimeout(()=>{!z&&un?.auto&&(mr("\u0905\u092C \u0907\u0939\u093E\u0901 \u091A\u0932\u0935",i),Os=0)},3300)}else setTimeout(()=>{z||(mr("\u0905\u092C \u0924\u094B\u0930 \u092E\u0928!","Go anywhere, or pick a job from the menu","#tools [data-do=menu]"),Os=0)},3300)}var Sf=new Jh(ue,vg,(i,t,e)=>{Un(tl+(t?Kh:0)),be.win(),setTimeout(()=>{ee(t?"\u0906\u091C \u0915\u0947 \u091C\u092E\u094D\u092E\u094B \u0915\u093E\u092E \u092A\u0942\u0930\u093E!":`\u0915\u093E\u092E \u092A\u0942\u0930\u093E: ${i[2]}`,t?`All 3 goals done, +\u20B9${tl+Kh}${e>1?`. ${e} days in a row`:""}`:`${i[3]}, +\u20B9${tl}. ${Sf.done}/3 today`,4200),yg()},1400)}),fi=(i,t)=>Sf.did(i,t);function yg(){document.querySelectorAll(".day").forEach(i=>{i.innerHTML=Sf.html()})}var Mg=0;function vs(i){mr(""),Os=0,Mg=ff[i]?ke:-9,xr.text="",bn(),De="play",document.body.classList.add("play"),be.start(),un=null,z=null,ff[i]&&ff[i](),Hs(),Vs()}function Ci(i,t,e,n){xr.big=t,xr.line=e.split(". ")[0];let s={race:"race",chase:"free",rescue:"save",mrace:"mrace"}[z.type];i&&s&&fi(s),z.type==="drift"&&fi("drift",Math.round(z.pts)),be[i?"win":"lose"]();let r=z;z=null,fn=null,un=null,De="over",$t("#end h2").textContent=t,$t("#end p").textContent=e,$t("#end .again").dataset.job=r.type,xr.text=n,bn("end"),Vs()}var Zi=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`;function BM(i){if(nl&&nl!==z?.tr&&(nl.cap=0,nl=null),nl=z?.tr||null,!z){un&&!un.auto&&Math.hypot(E.x-un.x,E.z-un.z)<18&&(ee("\u092A\u0939\u0941\u0901\u091A \u0917\u0947\u0935!",un.en||""),un=null,fn=null,be.win());return}if(z.type==="chase"){z.t+=i,E.heat=Math.max(E.heat,z.t>45?3:2),z.t>=90&&(E.heat=0,Un(700),Ci(!0,"\u092C\u093E\u0901\u091A \u0917\u0947\u0935!","90 s, \u0907\u0928\u093E\u092E \u20B9700",`${Qt.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 90 \u0938\u0947\u0915\u0902\u0921 \u092C\u093E\u0901\u091A \u0915\u0947 \u092D\u093E\u0917 \u0917\u0947\u0902\u0935!`));return}if(z.go>0){let s=Math.ceil(z.go);z.go-=i,E.vx=E.vz=0,z.tr&&(z.tr.wait=Math.max(z.tr.wait,.3)),Math.ceil(z.go)!==s&&(z.go>0?(ee(String(s-1),"",700),be.tick()):(ee("\u091A\u0932\u0935!","",900),be.win()));return}if(z.type==="drift"){if(z.left-=i,!E.onFoot&&E.slip>0&&E.speed>6?(z.run+=i,z.off=0,z.pts+=i*E.speed*(1+Math.min(3,z.run))*.9):(z.off=(z.off||0)+i,z.off>.5&&(z.run>1.2&&ee(`+${z.run.toFixed(1)} s \u0921\u094D\u0930\u093F\u092B\u094D\u091F!`,"",900),z.run=0)),z.left<=0){let r=Math.round(z.pts),o=ue.get("drift",0),a=r>o,l=Math.min(800,Math.round(r/2));return a&&ue.set("drift",r),Un(l),Ci(r>0,a&&r?"\u0928\u0935\u093E \u0930\u093F\u0915\u0949\u0930\u094D\u0921!":"\u0921\u094D\u0930\u093F\u092B\u094D\u091F \u092A\u0942\u0930\u093E!",`${r} \u0928\u0902\u092C\u0930, \u0907\u0928\u093E\u092E \u20B9${l}. Best: ${Math.max(r,o)}`,`${Qt.hi} \u0915\u0947 \u0938\u0921\u093C\u0915 \u092E \u0921\u094D\u0930\u093F\u092B\u094D\u091F, ${r} \u0928\u0902\u092C\u0930! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}return}let t=z.stops[z.i],e=Math.hypot(E.x-t.x,E.z-t.z),n=e<z.r+t.w*.3&&(!z.stop||E.speed<z.stop);if(z.type==="mrace"){z.t+=i;let s=z.tr;if(n){let r=Math.abs(xe.stn[z.to].s-s.s),o=500;return Un(o),Ci(!0,"\u092E\u0947\u091F\u094D\u0930\u094B \u0939\u093E\u0930 \u0917\u0947!",`${Zi(z.t)}, \u092E\u0947\u091F\u094D\u0930\u094B ${Math.round(r)} m \u092A\u093E\u091B\u0942, \u0907\u0928\u093E\u092E \u20B9${o}. You beat the train`,`\u092E\u0948\u0902 ${z.from} \u0932\u0947 ${t.name} \u0924\u0915 \u092E\u0947\u091F\u094D\u0930\u094B \u0932\u093E \u0939\u0930\u093E \u0926\u0947\u0902\u0935, ${Zi(z.t)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}return s.here===z.to&&s.wait>0?Ci(!1,"\u092E\u0947\u091F\u094D\u0930\u094B \u091C\u0940\u0924 \u0917\u0947!",`\u0924\u0948\u0902 ${Math.round(e)} m \u092A\u093E\u091B\u0942. The train got there first`,""):void 0}if(z.type==="race"){if(z.t+=i,n){if(z.i++,be.win(),z.i>=z.stops.length&&z.day){let s=z.t,r=ue.get(Gm,{}),o=r.k!==z.day||s<r.t,a=o?s:r.t,l=o?500:200;return o&&ue.set(Gm,{k:z.day,t:s}),Un(l),Ci(!0,"\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${Zi(s)}, \u0907\u0928\u093E\u092E \u20B9${l}. Today's best: ${Zi(a)}`,`\u0906\u091C \u0915\u0947 ${Qt.hi} \u0926\u0909\u0921\u093C: ${z.from} \u0932\u0947 ${t.name}, ${Zi(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}if(z.i>=z.stops.length){let s=z.t,r=!Go||s<Go;r&&(Go=s,ue.set(fg,s));let o=s<z.par/23?1e3:s<z.par/17?600:300;return Un(o),Ci(!0,r?"\u0928\u0935\u093E \u0930\u093F\u0915\u0949\u0930\u094D\u0921!":"\u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${Zi(s)}, \u0907\u0928\u093E\u092E \u20B9${o}. Best: ${Zi(Go)}`,`${Qt.raceHi}, ${Zi(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}ee(t.name,`${z.i}/${z.stops.length}  ${Zi(z.t)}`),Hs()}return}if(z.left-=i,z.left<=0)return Ci(z.sum>0,"\u0938\u092E\u0947 \u0938\u093F\u0930\u093E\u0917\u0947!",z.type==="rescue"?"\u092B\u0947\u0930 \u0915\u094B\u0938\u093F\u0938 \u0915\u0930\u0935":z.type==="paper"?`${z.i}/8 \u0918\u0930, \u0915\u092E\u093E\u0908 \u20B9${z.sum}`:z.type==="bus"?`${z.i} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${z.sum}`:z.type==="poha"?`${z.i}/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${z.sum}`:`${z.n} \u0938\u0935\u093E\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${z.sum}`,z.type==="rescue"?"":z.type==="paper"?`${Qt.hi} \u092E ${z.i} \u0918\u0930 \u0905\u0916\u092C\u093E\u0930 \u092B\u0947\u0902\u0915\u0947\u0902\u0935, \u20B9${z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:z.type==="bus"?`${Qt.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u20B9${z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:z.type==="poha"?`${Qt.hi} \u092E ${z.i} \u0918\u0930 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:`${Qt.hi} \u092E \u0911\u091F\u094B \u091A\u0932\u093E\u090F\u0902\u0935, ${z.n} \u0938\u0935\u093E\u0930\u0940, \u20B9${z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);if(n){if(be.win(),z.type==="rescue"){if(!z.i)return z.i=1,z.left+=8+ii(E,z.stops[1])/12,ee("\u0905\u092C \u0905\u0938\u094D\u092A\u0924\u093E\u0932!","Gently: every crash costs time",2600),Hs();let s=300+Math.round(z.left)*8;return Un(s),Ci(!0,"\u092E\u0930\u0940\u091C \u092C\u093E\u0901\u091A \u0917\u0947!",`\u0915\u092E\u093E\u0908 \u20B9${s}`,`${Qt.hi} \u092E \u090F\u092E\u094D\u092C\u0941\u0932\u0947\u0902\u0938 \u091A\u0932\u093E\u0915\u0947 \u092E\u0930\u0940\u091C \u0932\u093E \u091F\u0947\u092E \u092E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935!`)}if(z.type==="bus"){let s=Math.min(z.n,1+Math.random()*6|0),r=2+Math.random()*8|0,o=s*10+40;return z.sum+=o,Un(o),fi("bus"),z.i++,z.i>=z.stops.length?Ci(!0,"\u092C\u0938 \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`${z.stops.length} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${z.sum}`,`${Qt.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, ${Qt.busHi}, \u20B9${z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`):(z.n+=r-s,z.left=Math.min(z.left,45)+8+ii(E,z.stops[z.i])/8,ee(t.name,`-${s} +${r}, \u20B9${o}`),Hs())}if(z.type==="paper"){let s=E.speed>9,r=s?60:35;return z.sum+=r,Un(r),fi("paper"),$M(t),z.i++,z.i>=8?Ci(!0,"\u091C\u092E\u094D\u092E\u094B \u0905\u0916\u092C\u093E\u0930 \u092C\u0901\u091F \u0917\u0947!",`8/8 \u0918\u0930, \u0915\u092E\u093E\u0908 \u20B9${z.sum}`,`${Qt.hi} \u092E 8 \u0918\u0930 \u0905\u0916\u092C\u093E\u0930 \u092B\u0947\u0902\u0915\u0947\u0902\u0935, \u20B9${z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`):(z.left=Math.min(z.left,14)+4+ii(E,z.stops[z.i])/10,ee(s?"\u0938\u0928\u0928! \u0905\u0916\u092C\u093E\u0930 \u092B\u0947\u0902\u0915\u093E\u0917\u0947":`\u0905\u0916\u092C\u093E\u0930 ${z.i}/8`,`+\u20B9${r}${s?", fast throw":""}`),Hs())}if(z.type==="poha"){fi("poha");let s=60+Math.round(z.left)*4;if(z.sum+=s,Un(s),z.i++,z.i>=5)return Ci(!0,"\u091C\u092E\u094D\u092E\u094B \u092B\u0930\u093E \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`5/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${z.sum}`,`${Qt.hi} \u092E 5 \u0918\u0930 \u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);z.left+=6+ii(E,z.stops[z.i])/8.5,ee(`\u0921\u093F\u0932\u0940\u0935\u0930\u0940 ${z.i}/5`,`+\u20B9${s}`)}else if(z.on)z.n++,fi("fare"),z.sum+=z.fare,Un(z.fare),ee(`\u092D\u093E\u0921\u093C\u093E \u20B9${z.fare}`,`${z.n} \u0938\u0935\u093E\u0930\u0940 \u0939\u094B\u0917\u0947`),z.on=!1,z.stops=[Ld(70,200)],z.i=0,z.left+=8+z.stops[0].len/8;else{let s=gt.places.filter(l=>{let c=Math.hypot(l.x-E.x,l.z-E.z);return c>350&&c<1500&&l.id!=="gate"}),r=s[Math.random()*s.length|0]||gt.hub,o=Ki(r),a=ii(E,o);z.on=!0,z.stops=[o],z.i=0,z.fare=Math.round(20+a*.06),z.left+=a/8.5+4,z.who=Wm[Math.random()*Wm.length|0],ee(`${z.who}: ${r.hi} \u091A\u0932\u0935!`,`${r.en}, fare \u20B9${z.fare}`,3e3)}Hs()}}function kM(){for(let i of gt.places)if(!wi.has(i.id)&&Math.min(Math.hypot(i.x-E.x,i.z-E.z),Math.hypot(i.rx-E.x,i.rz-E.z))<(i.old?20:i.kind==="big"?36:i.kind?16:34)){wi.add(i.id),ue.set(hg,[...wi]);let t=i.old?100:50;Un(t),fi("new"),be.win(),ee(i.hi,i.old?`\u092A\u0941\u0930\u093E\u0928\u093E \u0926\u0941\u0915\u093E\u0928, ${i.old}. ${i.en}, +\u20B9${t}`:`${i.en}: ${wi.size}/${gt.places.length} \u091C\u0917\u093E \u092E\u093F\u0932\u093F\u0938, +\u20B9${t}`,3200),Vs(),wi.size===gt.places.length&&ee(`\u092A\u0942\u0930\u093E ${Qt.hi} \u0918\u0942\u092E \u0921\u093E\u0930\u0947\u0935!`,`All ${gt.places.length} places found`,5e3),un?.auto&&(un.en===i.en||Math.hypot(E.x-un.x,E.z-un.z)<60)&&OM();break}}function bn(i){if(Pi==="map"&&i!=="map"){let t=$t("#mapc");t.width=t.height=1,t.style.width=t.style.height="1px"}$t("#pic").hidden=!0,Pi==="hero"&&i!=="hero"&&(kd(),E.man.visible=E.onFoot),Pi==="garage"&&i!=="garage"&&(E.setVehicle(gr[0],gr[1]),E.root.visible=!gr[2],E.man.visible=gr[2]),i==="garage"&&(gr=[E.type,E.col,E.onFoot],E.root.visible=!0),Pi=i,(i==="menu"||i==="title")&&yg(),document.body.classList.toggle("photo",i==="photo"||i==="garage"||i==="hero"),document.querySelectorAll(".panel").forEach(t=>{t.hidden=t.id!==i}),document.body.classList.toggle("paneled",!!i),!i&&De!=="title"?De="play":i&&De==="play"&&i!=="title"&&(De="pause")}var gr,af=0,nl=null,cl={car:0,cycle:200,bike:800,auto:1200,jeep:2500,suv:3e3,bus:5e3,truck:6e3},HM={car:"\u0915\u093E\u0930",cycle:"\u0938\u093E\u0907\u0915\u093F\u0932",jeep:"\u091C\u0940\u092A",bike:"\u092B\u091F\u092B\u091F\u0940",auto:"\u0911\u091F\u094B",suv:"\u092C\u0921\u093C\u0947 \u0917\u093E\u0921\u093C\u0940",bus:"\u092C\u0938",truck:"\u091F\u094D\u0930\u0915"},Jm=Object.fromEntries(Object.entries(Le).map(([i,t])=>[i,{top:t.top,acc:t.acc}])),yf=()=>{for(let i in cl){let t=Li.has(i)&&ys[i]||0;Le[i].top=Jm[i].top*(1+t*.06),Le[i].acc=Jm[i].acc*(1+t*.1)}};yf();var GM=i=>[...String(i||"").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .'\u200c\u200d-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("");function wf(){E.setHero(sn.g);for(let i of gt.homes)i.sign(i.k===sn.g?vr():Qr[i.k]);document.querySelectorAll("[data-me]").forEach(i=>{i.textContent=vr()})}function fl(){if($t("#hname").value=sn.n,$t("#hname").placeholder=Qr[sn.g],document.querySelectorAll("[data-do=he]").forEach(i=>i.classList.toggle("sel",i.dataset.v===sn.g)),Cg(),!E.onFoot){let i=E.S.hw+1,t=[1,-1].find(e=>!gt.hit(E.x+Math.cos(E.h)*i*e,E.z-Math.sin(E.h)*i*e,.4))||1;E.man.position.set(E.x+Math.cos(E.h)*i*t,E.y+.12,E.z-Math.sin(E.h)*i*t),E.man.rotation.y=E.h,E.walkMat.u.act.value.set(0,0,1),E.man.visible=!0}}function kd(){let i=GM($t("#hname").value);i!==sn.n&&(sn.n=i,ue.set("hero",sn),wf(),ul())}var bg=()=>gt.homes.find(i=>i.k===sn.g);function Sg(){let i=bg();z=null,un=null,fn=null,document.body.classList.contains("play")||vs("free");let t=gt.nearest(i.yx,i.yz,60,5);Zn({id:null,x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz},...qo("car","#eceae2")),E.h=He=Math.atan2(i.yx-E.x,i.yz-E.z),bn()}var wg=()=>{xn.hemi.intensity+=xn.name==="night"?3.4:1.4,jr.light(xn.name==="night")};function Eg(i){if(cn||Ot||!i)return;fi("home"),E.onFoot||E.exit(),cn=i;let[t,e]=jr.open(i,i.k===sn.g?vr():Qr[i.k]);E.w=jr,E.x=t,E.z=e,E.y=jh,E.h=He=Math.PI,E.vx=E.vz=E.wv=E.vy=0,Jn=0,E.heat=0,_e.cops.length=0,un=null,fn=null,wg(),be.tick(),ee("\u092D\u0940\u0924\u0930\u0940 \u0906\u0935!","Come in. Walk up to things to use them",2600),E.step(.001,zn,al),Ef(.02,!0),_r()}function Tg(){jr.close(),E.w=gt,E.y=0,cn=null,xn.set(xn.name,gt)}function Yo(){let i=cn;Tg(),E.x=i.yx,E.z=i.yz,E.vx=E.vz=E.wv=E.vy=0,E.h=He=Math.atan2(i.face[0],i.face[1]),be.tick(),E.step(.001,zn,al),Ef(.02,!0),_r()}var VM={bed:["\u0938\u0941\u0924\u0935","Sleep till morning"],eat:["\u092B\u0930\u093E \u0916\u093E\u0935\u0935","Eat fara"],tv:["\u0930\u0947\u0921\u093F\u092F\u094B","Radio on or off"],wear:["\u0928\u093E\u0901\u0935, \u0939\u0940\u0930\u094B \u092C\u0926\u0932\u0935","Change name or hero"],door:["\u092C\u093E\u0939\u093F\u0930 \u091C\u093E\u0935\u0935","Go outside"]};function Ag(i){i==="door"?Yo():i==="bed"?(document.body.classList.add("sleep"),setTimeout(()=>{cn&&(ks("morning"),ul(!0),ee("\u092C\u093F\u0939\u0928\u093F\u092F\u093E \u0939\u094B\u0917\u0947!","Good morning",2600)),document.body.classList.remove("sleep")},900)):i==="eat"?(be.win(),ee("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, \u092E\u091C\u093E \u0906 \u0917\u0947!","Hot fara. Tasty!",2600)):i==="tv"?Rg():(Yo(),bn("hero"),fl())}var Rg=()=>{gf.toggle(),document.querySelectorAll("[data-do=radio]").forEach(i=>i.classList.toggle("sel",gf.on))},Sd=!1;function WM(){let i=bg();if(!i)return;let t=Math.hypot(E.x-i.yx,E.z-i.yz);if(t>40&&(Sd=!1),t<28&&E.speed<7&&!Sd){if(Sd=!0,z)return;let e=E.heat>0;E.heat=0,_e.cops.length=0,be.win(),ee(`\u0918\u0930 \u0906 \u0917\u0947\u0935, ${vr()}!`,e?"Home. The police have given up":"Welcome home",3200),ul()}}var Si=ue.get("code",""),hl="",wd=0,Dd=()=>({n:sn.n,g:sn.g,c:hi,own:[...Li],ups:ys,cols:ci});async function uf(i){let t=await fetch("/api/game-save",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}),e=await t.json().catch(()=>({}));if(!t.ok)throw Object.assign(new Error(e.error||"No answer"),{code:e.code});return e}function Cg(i=""){let t=!!Si;$t("#con").hidden=!t,$t("#coff").hidden=t,$t("#ccode").textContent=Si,$t("#cmsg").textContent=i}function ul(i){if(!Si||wd&&!i)return;let t=async()=>{wd=0;let e=JSON.stringify(Dd());if(!(e===hl||!Si))try{await uf({do:"put",code:Si,d:JSON.parse(e)}),hl=e}catch(n){n.code==="NO_SAVE"&&(Si="",ue.set("code",""))}};if(i)return t();wd=setTimeout(t,2e4)}var Ed=!1;async function XM(i){if(Ed)return;Ed=!0;let t=e=>Cg(e);try{if(i==="cnew"){t("..."),kd();let e=Dd();Si=(await uf({do:"new",d:e})).code,hl=JSON.stringify(e),ue.set("code",Si),t("\u092C\u093E\u0901\u091A \u0917\u0947! Saved. Write the code down or take a picture of it.")}else if(i==="cload"){let e=$t("#cin").value.toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/(.{4})(?=.)/g,"$1-");if(e.length!==14)return t("The code has 12 letters and numbers.");t("...");let{d:n}=await uf({do:"get",code:e});Si=e,ue.set("code",e),sn={n:n.n,g:n.g},ue.set("hero",sn),hi=n.c,ue.set("cash",hi),Li.clear();for(let s of n.own)Li.add(s);ue.set("own",[...Li]);for(let s in ys)delete ys[s];Object.assign(ys,n.ups),ue.set("ups",ys),Object.assign(ci,n.cols),ue.set("cols",ci),Li.has(dn)||(dn="car",ue.set("mine",dn)),yf(),hl=JSON.stringify(Dd()),wf(),fl(),Vs(),t(`Welcome back, ${vr()}!`)}else i==="cdel"?(t("..."),await uf({do:"del",code:Si}),Si="",hl="",ue.set("code",""),t("\u092E\u0947\u091F\u093E \u0917\u0947. The online copy is deleted. The game on this phone stays.")):i==="ccopy"&&t(await zg(Si)?"\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947. Copied.":"Hold the code to copy it, or take a screenshot.")}catch(e){t(e.code==="NO_SAVE"?"No game has this code.":"\u0928\u0907 \u0939\u094B\u0907\u0938\u0964 It did not work. Try again in a while.")}finally{Ed=!1}}var Ho=(i,t,e,n)=>`<button data-do="${i}" data-v="${t}"><b></b><small></small></button>`.replace("<b></b>",`<b>${e}</b>`).replace("<small></small>",`<small>${n}</small>`),Km="";function _r(){let i=xe.stn,t="";if(Ot){let e=Ot.t,n=Ot.on&&e.wait<=0&&e.i<0,s=n?Ji():i[Ot.on?e.wait>0?e.here:e.i:Ot.i];t=Ot.on?`<p><b>${e.wait>0?"\u091F\u0947\u0938\u0928":"\u0905\u0917\u0932\u093E \u091F\u0947\u0938\u0928"}: ${s.hi}</b><small>${e.wait>0?"Now at":"Next stop"}: ${s.en}</small></p>`+(n?"":Ot.out?"<p><small>\u0924\u0948\u0902 \u0907\u0939\u093E\u0902 \u0909\u0924\u0930\u092C\u0947. You get down here</small></p>":Ho("mx","","\u0907\u0939\u093E\u0902 \u0909\u0924\u0930\u0935","Get down here")):"<p><b>\u092E\u0947\u091F\u094D\u0930\u094B \u0906\u0935\u0924 \u0939\u0947\u2026</b><small>Your train is coming</small></p>"+Ho("mx","","\u0932\u0939\u0941\u091F\u0935","Go back")}else if(cn){let e=jr.near(E);t=e?Ho("use",e,...VM[e]):""}else if(De==="play"&&!z&&E.speed<5&&E.y<3){let e=gt.homes.find(s=>Math.hypot(s.yx-E.x,s.yz-E.z)<28),n=e?-1:xe.close(E.x,E.z,24);e&&(t=`<p><b>${LM(e.k===sn.g?vr():Qr[e.k])} \u0915\u0947 \u0918\u0930</b><small>A made-up house</small></p>`+Ho("in",e.id,"\u092D\u0940\u0924\u0930\u0940 \u091C\u093E\u0935\u0935","Go inside")),n>=0&&(t=`<p><b>${i[n].hi} \u092E\u0947\u091F\u094D\u0930\u094B</b><small>Imagined, no metro runs here yet</small></p>`+(i[n+1]?Ho("mb",1,i[i.length-1].hi+" \u0921\u0939\u0930","To "+i[i.length-1].en):"")+Ho("mb",-1,Ji().hi+" \u0921\u0939\u0930","To "+Ji().en))}t!==Km&&(Km=t,$t("#metro").innerHTML=t,$t("#metro").hidden=!t),document.body.classList.toggle("riding",!!Ot),document.body.classList.toggle("inside",!!cn),document.body.classList.toggle("mbar",!!t&&!Ot)}function Ig(i){let t=xe.close(E.x,E.z,40);if(t<0||Ot)return;let e=E.onFoot&&E.left;Ot={i:t,dir:i,on:!1,out:!1,n:0,car:e?[e.t,e.c]:E.onFoot?["car",ci.car]:[E.type,E.col],t:xe.call(t,i)},un=null,fn=null,E.heat=0,_e.cops.length=0,E.onFoot=!0,E.left=null,E.root.visible=!1,E.slip=0,E.vx=E.vz=E.wv=0,[E.x,E.y,E.z]=xe.stand(t,i),Jn=0,ee(`${xe.stn[t].hi} \u092E\u0947\u091F\u094D\u0930\u094B`,"An imagined line. No metro runs here yet",3600),_r()}function Mf(i){let t=xe.stn[i],e=Ot.car,n=gt.nearest(t.x,t.z,60,5)||gt.nearest(t.x,t.z,200);Zn({id:null,x:n.x,z:n.z,e:n.e,dx:n.dx,dz:n.dz},...e),ee(`${t.hi} \u091F\u0947\u0938\u0928`,`${t.en}. Your vehicle is here`,2600),Vs()}var jm=()=>{Ot&&Mf(Ot.on?Ot.t.here>=0&&Ot.t.wait>0?Ot.t.here:Math.max(0,Ot.t.i):Ot.i)};function Hd(){Ot.on?Ot.t.wait>0?Mf(Ot.t.here):Ot.t.i>=0&&(Ot.out=!0,_r()):Mf(Ot.i)}function Pg(i){let t=Ot.t;if(!Ot.on){let[n,s,r]=xe.stand(Ot.i,Ot.dir),o=xe.stn[Ot.i].m;E.x=n,E.y=s,E.z=r,E.h=Math.atan2(-o[3]*Ot.dir,o[2]*Ot.dir),E.man.visible=!0,E.man.position.set(n,s,r),E.man.rotation.y=E.h,E.walkMat.u.act.value.set(0,0,1),t.here===Ot.i&&t.wait>0&&(Ot.n+=i,Ot.n>1.3&&(Ot.on=!0,Ot.at=t.here,t.wait=1.6,E.man.visible=!1,be.ding()));return}if(t.i<0&&t.s<xe.edge)return Od();let e=xe.pos(t);if(E.x=e[0],E.y=e[1],E.z=e[2],E.h=e[3],E.vx=Math.sin(E.h)*t.v,E.vz=Math.cos(E.h)*t.v,t.wait>0&&t.here!==Ot.at&&(Ot.at=t.here,Ot.n=0,fi("stop"),be.ding(),ee(xe.stn[t.here].hi,xe.stn[t.here].en)),t.wait>0){Ot.n+=i;let n=t.here+Ot.dir>=xe.stn.length;(Ot.out||n)&&Ot.n>1.2&&Mf(t.here)}}function Lg(i){Xo>0?Xo-=i:Jn+=(0-Jn)*Math.min(1,i*3);let t=xe.stn[Ot.i].m,e=Wt.aspect<.8;if(Ot.on)if(ei===2){let s=xe.pos(Ot.t,29);Wt.position.set(s[0],s[1]+2.7,s[2]),Wt.lookAt(s[0]+Math.sin(s[3]+Jn)*20,s[1]+1.4,s[2]+Math.cos(s[3]+Jn)*20),He=s[3]}else{let s=E.h+Jn+(ei?1.75:.32),r=(ei?30:46)*(e?1.25:1);Wt.position.set(E.x-Math.sin(s)*r,E.y+(ei?8:13),E.z-Math.cos(s)*r),Wt.lookAt(E.x+Math.sin(E.h)*(ei?0:12),E.y+1,E.z+Math.cos(E.h)*(ei?0:12)),He=ti(s-(ei?0:.32))}else{let s=Ot.dir,r=Math.atan2(t[2]*s,t[3]*s)+Jn,o=e?7:5.5;Wt.position.set(E.x+Math.sin(r)*o,E.y+2.1,E.z+Math.cos(r)*o),Wt.lookAt(E.x-Math.sin(r)*6-Math.sin(E.h)*-.9,E.y+1.3,E.z-Math.cos(r)*6-Math.cos(E.h)*-.9),He=r+Math.PI}let n=e?72:60;Math.abs(Wt.fov-n)>.1&&(Wt.fov=n,Wt.updateProjectionMatrix())}function Dg(){z&&(z=null),document.body.classList.contains("play")||vs("free");let i=0;xe.stn.forEach((n,s)=>{Math.hypot(n.x-E.x,n.z-E.z)<Math.hypot(xe.stn[i].x-E.x,xe.stn[i].z-E.z)&&(i=s)});let t=xe.stn[i],e=gt.nearest(t.x,t.z,60,5);Zn({id:null,x:e.x,z:e.z,e:e.e,dx:e.dx,dz:e.dz}),E.h=He=Math.atan2(t.m[0]-E.x,t.m[1]-E.z),bn(),_r()}function Wo(i=dn){Yi=i;let t=Li.has(i),e=ci[i]||Le[i].cols[0],n=ys[i]||0,s=$t("#gar");E.setVehicle(i,e);let r=o=>{let a=document.createElement("div");return a.innerHTML=o,a};s.replaceChildren(r(`<div class="tabs">${Object.keys(cl).map(o=>`<button data-do="gt" data-v="${o}" class="${o===i?"sel":""}">${HM[o]}${Li.has(o)?"":`<small>\u20B9${cl[o].toLocaleString("en-IN")}</small>`}</button>`).join("")}</div>`),r(`<div class="sw">${Le[i].cols.concat(["#c21f7a","#0f8f86","#f2c313"]).filter((o,a,l)=>l.indexOf(o)===a).map(o=>`<button data-do="gc" data-v="${o}" aria-label="\u0930\u0902\u0917 ${o}" style="background:${o}" class="${o===e?"sel":""}"></button>`).join("")}</div>`),r(`<p class="fine">Top speed ${Math.round(Le[i].top*3.6)} km/h. \u0907\u0902\u091C\u0928 ${n}/3. \u0924\u094B\u0930 \u0924\u0940\u0930 \u20B9${hi.toLocaleString("en-IN")}</p>`),r(t?`<div class="two"><button data-do="gu" ${n>2?"disabled":""}>${n>2?"\u0907\u0902\u091C\u0928 \u092A\u0942\u0930\u093E":`\u0907\u0902\u091C\u0928 \u092C\u0922\u093C\u093E\u0935\u0935 \u20B9${600*(n+1)}`}</button><button class="main" data-do="gs">\u090F\u0932\u093E \u091A\u0932\u093E\u0935\u0935</button></div>`:`<button class="main" data-do="gb">\u092C\u093F\u0938\u093E\u0935\u0935 \u20B9${cl[i].toLocaleString("en-IN")}</button>`))}var Qm=i=>hi<i?(ee("\u092A\u0907\u0938\u093E \u0915\u092E\u0924\u0940 \u0939\u0947",`\u20B9${i-hi} more needed`),!1):(Un(-i),be.win(),!0),tg={gt:i=>Wo(i),gc:i=>{ci[Yi]=i,Li.has(Yi)&&ue.set("cols",ci),Wo(Yi)},gb:()=>{Qm(cl[Yi])&&(Li.add(Yi),ue.set("own",[...Li]),ue.set("cols",ci),yf(),Wo(Yi))},gu:()=>{let i=ys[Yi]||0;i<3&&Qm(600*(i+1))&&(ys[Yi]=i+1,ue.set("ups",ys),yf(),Wo(Yi))},gs:()=>{dn=Yi,ue.set("mine",dn),gr=[dn,ci[dn]||Le[dn].cols[0],!1];let i=E.onFoot,t=E.x,e=E.z,n=E.h,s=E.y;bn(),(i||De==="play")&&E.enter(gr[0],gr[1],t,e,n,s),document.body.classList.contains("play")||vs("free")}};async function qM(){fi("photo"),Tf();let i=$t("#view"),t=Math.min(1,1600/Math.max(i.width,i.height)),e=document.createElement("canvas");e.width=i.width*t,e.height=i.height*t;let n=e.getContext("2d");n.drawImage(i,0,0,e.width,e.height);let s=Math.min(e.width,e.height*1.2)/100,r=13*s;n.fillStyle="#c1272d",n.fillRect(0,e.height-r,e.width,r),n.fillStyle="#fff",n.textBaseline="middle",n.font=`700 ${8*s}px ${en}`,n.fillText("\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E",4*s,e.height-r*.47),n.textAlign="right",n.font=`600 ${4.4*s}px ${en}`,n.fillText(pf.replace("https://",""),e.width-4*s,e.height-r*.47),n.font=`600 ${2.2*s}px ${en}`,n.fillStyle="#ffffffc8",n.fillText("Map \xA9 OpenStreetMap contributors",e.width-2*s,e.height-r-2.4*s),await Fg(e,"raipuriha.jpg",`\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: ${pf}`)}async function Ng(){Tf();let i=$t("#view"),t=document.createElement("canvas"),e=t.width=t.height=1080,n=t.getContext("2d"),s=Math.max(e/i.width,700/i.height),r=i.width*s,o=i.height*s;n.fillStyle="#c1272d",n.fillRect(0,0,e,e),n.save(),n.beginPath(),n.rect(0,0,e,700),n.clip(),n.drawImage(i,(e-r)/2,(700-o)/2,r,o),n.restore(),n.fillStyle="#f5b916",n.fillRect(0,700,e,14),n.textAlign="center",n.textBaseline="middle";let a=(l,c,f,h,d=700)=>{n.fillStyle=h;do n.font=`${d} ${f}px ${en}`,f-=2;while(n.measureText(l).width>e-90&&f>20);n.fillText(l,e/2,c)};a(xr.big||"\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E",786,92,"#fff"),a(xr.line||"",872,50,"#ffe6a6"),a(`${vr()} \xB7 \u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E`,948,44,"#fff"),a(pf.replace("https://",""),1012,54,"#f5b916"),n.font=`600 20px ${en}`,n.textAlign="right",n.fillStyle="#ffffffc8",n.fillText("Map \xA9 OpenStreetMap contributors",e-16,680),await Fg(t,"raipuriha-score.jpg",Gd())}var Ug=/Instagram|FBAN|FBAV|; wv\)/.test(navigator.userAgent);async function zg(i){try{return await navigator.clipboard.writeText(i),!0}catch{}let t=document.createElement("textarea");t.value=i,t.readOnly=!0,t.style.cssText="position:fixed;top:0;opacity:0;user-select:text;-webkit-user-select:text",document.body.append(t),t.select(),t.setSelectionRange(0,i.length);let e=!1;try{e=document.execCommand("copy")}catch{}return t.remove(),e}async function Fg(i,t,e){be.tick();let n=await new Promise(o=>i.toBlob(o,"image/jpeg",.9)),s=new File([n],t,{type:"image/jpeg"});if(li&&navigator.canShare?.({files:[s]}))try{await navigator.share({files:[s],text:e});return}catch(o){if(o.name==="AbortError")return}if(Ug){let o=$t("#pic img");URL.revokeObjectURL(o.src),o.src=URL.createObjectURL(n),$t("#pic").hidden=!1;return}let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download=s.name,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3),ee("\u092B\u094B\u091F\u094B \u092C\u0928 \u0917\u0947!","Saved to your downloads")}var xr={text:""};function Gd(){return`${xr.text||`${Qt.hi} \u092E ${wi.size}/${gt.places.length} \u091C\u0917\u093E \u0916\u094B\u091C \u0921\u093E\u0930\u0947\u0902\u0935, \u20B9${hi} \u0915\u092E\u093E\u090F\u0902\u0935!`}
\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: \u0905\u092A\u0928 \u0930\u0907\u092A\u0941\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u091A\u0932\u093E\u0935\u0935, \u092B\u094D\u0930\u0940 \u092E: ${pf}`}function $o(){let i=$t("#mapbox"),t=$t("#mapc"),e=Math.max((i.clientHeight||innerHeight*.6)/(2*gt.hz),i.clientWidth/(2*gt.hx),.13),n=2*gt.hz*e,s=Math.min(2,devicePixelRatio||1,Math.sqrt((Ue.v?5e6:14e6)/(4*gt.hx*gt.hz*e*e)));t.width=2*gt.hx*e*s,t.height=n*s,t.style.width=2*gt.hx*e+"px",t.style.height=n+"px";let r=t.getContext("2d");r.scale(s,s),xg(r,e,-gt.hx,-gt.hz,gt.hx,gt.hz);let o=f=>(f+gt.hx)*e,a=f=>(f+gt.hz)*e,l=Jr()&&_e.route(E.x,E.z,Jr().x,Jr().z);if(l){r.strokeStyle="#7a1fd0",r.lineWidth=4,r.beginPath();for(let f of l)r.lineTo(o(f[0]),a(f[1]));r.stroke()}r.strokeStyle="#12707a",r.lineWidth=3.5,r.beginPath();for(let f of xe.l)r.lineTo(o(f[0]),a(f[1]));r.stroke(),r.textAlign="center",r.lineJoin="round";for(let f of xe.stn){let h=o(f.m[0]),d=a(f.m[1]);r.fillStyle="#12707a",r.strokeStyle="#fff",r.lineWidth=2,r.fillRect(h-8,d-8,16,16),r.strokeRect(h-8,d-8,16,16),r.fillStyle="#fff",r.font=`700 12px ${en}`,r.fillText("M",h,d+4.5)}let c=[];for(let f of gt.places){r.fillStyle=wi.has(f.id)?"#1f8a4d":f.old?"#ffb81c":"#e4572e",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.arc(o(f.x),a(f.z),5,0,7),r.fill(),r.stroke(),f.id==="gate"&&(r.fillStyle="#0b5a3c",r.fillRect(o(f.x)-11,a(f.z)-8,22,16),r.strokeRect(o(f.x)-11,a(f.z)-8,22,16)),r.font=`700 13px ${en}`;let h=r.measureText(f.hi).width,d=[[0,-9],[0,19],[h/2+9,5],[-h/2-9,5],[0,-23],[0,32]].map(([m,g])=>[o(f.x)+m,a(f.z)+g]).find(([m,g])=>!c.some(x=>Math.abs(x[0]-m)<(x[2]+h)/2+3&&Math.abs(x[1]-g)<14));if(!d)continue;let[u,p]=d;c.push([u,p,h]),r.lineWidth=4,r.strokeStyle="#fffaf0",r.strokeText(f.hi,u,p),r.fillStyle="#2b1a10",r.fillText(f.hi,u,p)}for(let f of gt.homes){let h=o(f.x),d=a(f.z);r.fillStyle=f.k==="m"?"#1f6fae":"#c21f7a",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(h-10,d-1),r.lineTo(h,d-11),r.lineTo(h+10,d-1),r.lineTo(h+7,d-1),r.lineTo(h+7,d+8),r.lineTo(h-7,d+8),r.lineTo(h-7,d-1),r.closePath(),r.fill(),r.stroke(),r.font=`700 13px ${en}`,r.lineWidth=4,r.strokeStyle="#fffaf0";let u=(f.k===sn.g?vr():Qr[f.k])+" \u0915\u0947 \u0918\u0930";r.strokeText(u,h,d+22),r.fillStyle="#2b1a10",r.fillText(u,h,d+22)}r.save(),r.translate(o(E.x),a(E.z)),r.rotate(Math.PI-E.h),r.fillStyle="#c1121f",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-12),r.lineTo(8,9),r.lineTo(0,5),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore(),i.scrollLeft=o(E.x)-i.clientWidth/2,i.scrollTop=a(E.z)-i.clientHeight/2,$t("#mapgo").hidden=!0,t.onclick=f=>{let h=t.getBoundingClientRect(),d=(f.clientX-h.left)/e-gt.hx,u=(f.clientY-h.top)/e-gt.hz,p=xe.stn.find(x=>Math.hypot(x.m[0]-d,x.m[1]-u)*e<10)||gt.places.find(x=>Math.hypot(x.x-d,x.z-u)*e<20),m=p||gt.nearest(d,u,160,5);if(!m)return;let g=p?Ki(p):{x:m.x,z:m.z,e:m.e,dx:m.dx,dz:m.dz,w:m.e.w,name:m.e.n,en:m.e.n};$o.t=g,$t("#mapgo").hidden=!1,$t("#mapgo b").textContent=p?p.hi+(p.m?" \u092E\u0947\u091F\u094D\u0930\u094B":""):m.e.n||"\u090F \u0938\u0921\u093C\u0915"}}document.addEventListener("click",i=>{let t=i.target.closest("[data-do]");if(!t)return;let e=t.dataset.do;if(be.start(),e==="job")cg(),vs(t.dataset.job);else if(e==="free")cg(),vs("free");else if(e==="menu")$t("#quit").hidden=!z,bn("menu"),Vs();else if(e==="quit")z?.type==="chase"&&(E.heat=0,_e.cops.length=0),z=null,fn=null,bn(),Vs();else if(e==="close")De==="over"&&(De="pause"),bn();else if(e==="map")bn("map"),$o();else if(e==="time"){let n=(pr.indexOf(xn.name)+1)%pr.length;ks(pr[n])}else e==="cam"?ei=(ei+1)%3:e==="horn"?Bg():e==="exit"?kg():e==="mute"?(be.mute(be.on),t.classList.toggle("off",!be.on)):tg[e]?tg[e](t.dataset.v):e==="garage"?(jm(),cn&&Yo(),z=null,fn=null,bn("garage"),Wo(E.onFoot||!Li.has(E.type)?dn:E.type)):e==="travel"?Od():e==="hero"?(jm(),cn&&Yo(),bn("hero"),fl()):e==="he"?(kd(),sn.g=t.dataset.v,ue.set("hero",sn),wf(),fl(),ul()):e==="home"?Sg():e==="metro"?Dg():e==="mb"?Ig(+t.dataset.v):e==="in"?Eg(gt.homes.find(n=>n.id===t.dataset.v)):e==="use"?cn&&Ag(t.dataset.v):e==="mx"?Hd():/^c(new|load|del|copy)$/.test(e)?XM(e):e==="photo"?Og():e==="snap"?qM():e==="card"?Ng():e==="unpic"?$t("#pic").hidden=!0:e==="radio"?Rg():e==="gps"?(z=null,un=$o.t,bn(),Hs()):e==="jump"?(z=null,un=null,fn=null,Zn($o.t),bn()):e==="copy"?zg(Gd()).then(n=>{n?ee("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947","Paste it anywhere"):ee("\u0915\u0949\u092A\u0940 \u0928\u0907 \u0939\u094B\u0907\u0938","Use the WhatsApp button")}):e==="q"?(ue.set("q",t.dataset.q),Kr(),location.reload()):e==="reload"&&(Kr(),location.reload())});document.querySelectorAll(".wa").forEach(i=>i.addEventListener("click",()=>{i.href="https://wa.me/?text="+encodeURIComponent(Gd())}));var Yr;function $M(i){Yr||(Yr=new jt(new So(.07,.07,.5,6),new Ae({color:15328988})),Je.add(Yr)),Yr.t=0,Yr.a=[E.x,E.y+1.4,E.z];let t=gt.nearest(E.x,E.z,30,5),e=t?t.w??t.e.w:6,n=E.h+(Math.random()<.5?1.2:-1.2);Yr.b=[E.x+Math.sin(E.h)*6+Math.sin(n)*(e/2+4),.1,E.z+Math.cos(E.h)*6+Math.cos(n)*(e/2+4)]}function YM(i){let t=Yr;if(!t||t.t>4){t&&(t.visible=!1);return}t.visible=!0,t.t+=i;let e=Math.min(1,t.t/.7);t.position.set(t.a[0]+(t.b[0]-t.a[0])*e,t.a[1]+(t.b[1]-t.a[1])*e+Math.sin(e*Math.PI)*1.6,t.a[2]+(t.b[2]-t.a[2])*e),t.rotation.set(e<1?t.t*14:1.57,t.t<.7?t.t*9:6.3,0)}function Og(){Qe={a:E.h+2.5,p:.16,d:Ot?.on?34:E.onFoot?4:E.S.cd*1.15},bn("photo")}var eg=["\u092E\u0948\u0902? \u0928\u0907 \u092A\u0940\u092F\u0947 \u0939\u0902\u0935 \u0917\u093E!","\u092A\u093E\u0928\u0940 \u092A\u0940\u092F\u0947 \u0939\u0902\u0935, \u092A\u093E\u0928\u0940!","\u0930\u0926\u094D\u0926\u093E \u0915\u093E\u092C\u0930 \u0921\u094B\u0932\u0924 \u0939\u0947?","\u0918\u0930 \u0915\u094B\u0928 \u0921\u0939\u0930 \u0939\u0947 \u0917\u093E?","\u0924\u094B\u0932\u093E \u0926\u0942 \u0920\u0928 \u0926\u0947\u0916\u0924 \u0939\u0902\u0935!","\u091C\u092F \u091C\u094B\u0939\u093E\u0930, \u0938\u0902\u0917\u0935\u093E\u0930\u0940!"],ng=-99,ZM=0;function JM(){if(ke-ng<7)return;let i=_e.peds.find(t=>t.drunk&&!(t.said>ke-40)&&Math.hypot(t.x-E.x,t.z-E.z)<(E.onFoot?7:13));i&&(i.said=ng=ke,Pd("\u0915\u0924\u0915\u093E \u092A\u0940\u092F\u0947 \u0939\u0938 \u0930\u0947?",1700,1),be.say("\u0915\u0924\u0915\u093E \u092A\u0940\u092F\u0947 \u0939\u0938 \u0930\u0947?",sn.g==="f"?1.35:.95),setTimeout(()=>{De==="play"&&Pd(eg[ZM++%eg.length],1900)},1900))}function Bg(){be.horn(E.type);for(let i of _e.peds)Math.hypot(i.x-E.x,i.z-E.z)<14&&i.jump<=0&&(i.v=2.6)}function kg(){if(Ot)return Hd();if(cn)return Yo();if(E.onFoot){let i=null,t=(e,n)=>{e<4.6&&(!i||e<i[0])&&(i=[e,n])};E.left&&t(Math.hypot(E.left.x-E.x,E.left.z-E.z)-1,()=>E.enter(E.left.t,E.left.c,E.left.x,E.left.z,E.left.h,E.left.y));for(let e of _e.a)t(Math.hypot(e.x-E.x,e.z-E.z)-1,()=>{_e.a.splice(_e.a.indexOf(e),1),E.enter(e.t,e.c,e.x,e.z,e.h,e.y),Id(.3)});for(let e of gt.chunks.values())if(Math.hypot(e.cx-E.x,e.cz-E.z)<190)for(let n of e.items)Le[n.t]&&!n.gone&&t(Math.hypot(n.x-E.x,n.z-E.z),()=>{n.gone=!0;let s=n.solid;s&&(s[2]=-9),E.enter(n.t,n.c,n.x,n.z,n.a,0)});i?(i[1](),ee(Le[E.type].n,""),E.left&&(E.left=null)):ee("\u0924\u0940\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u0928\u0907 \u0939\u0947","Walk up to any vehicle")}else E.speed<5?(E.exit(),ee("\u0930\u0947\u0902\u0917\u0924 \u091A\u0932\u0935","Walk up to any vehicle to take it")):ee("\u092A\u0939\u093F\u0932\u0940 \u0930\u0941\u0915\u0935","Stop first")}var Bs;function ks(i){Fn.lamp&&!Bs&&(Bs=new Da(16769712,0,48,.62,.7,1.1),Je.add(Bs,Bs.target)),Bs&&(Bs.intensity=i==="night"?46:0);let t=xn.set(i,gt);cn&&wg(),xn.env&&(E.mat.envMap=xn.env,E.mat.needsUpdate=!0),gt.waterLite&&gt.waterLite.color.set(i==="night"?"#14263a":i==="rain"?"#5b757c":"#3f7f8c"),(De==="play"||Pi==="photo")&&ee(t,""),Ud=0}addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"){i.key==="Enter"&&i.target.blur();return}if(i.repeat)return;let t=i.code;ai[t]=1,De==="play"?(t==="KeyH"&&Bg(),(t==="KeyF"||t==="Enter")&&kg(),t==="KeyC"&&(ei=(ei+1)%3),t==="KeyT"&&ks(pr[(pr.indexOf(xn.name)+1)%pr.length]),t==="KeyM"&&(bn("map"),$o()),(t==="Escape"||t==="KeyP")&&($t("#quit").hidden=!z,bn("menu")),/Arrow|Space/.test(t)&&i.preventDefault()):(t==="Escape"||t==="KeyM")&&De==="pause"&&bn(),t==="KeyN"&&gf.toggle(),t==="KeyG"&&De==="play"&&Og()});addEventListener("keyup",i=>{delete ai[i.code]});addEventListener("blur",()=>{for(let i in ai)delete ai[i];for(let i in Gs)Gs[i]=0;document.querySelectorAll(".dn").forEach(i=>i.classList.remove("dn"))});document.querySelectorAll("[data-hold]").forEach(i=>{let t=i.dataset.hold,e=n=>s=>{if(s.preventDefault(),Gs[t]=n,i.classList.toggle("dn",!!n),n&&i.setPointerCapture)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0))});{let i=$t("#steer"),t=i.querySelector("i"),e=null,n=r=>{let o=i.getBoundingClientRect(),a=qe(((r.clientX-o.left)/o.width-.5)*2.5,-1,1);Gs.st=-Math.sign(a)*Math.abs(a)**1.25,t.style.transform=`translateX(${a*o.width*.32}px)`},s=()=>{e=null,Gs.st=0,t.style.transform=""};i.addEventListener("pointerdown",r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}n(r)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&n(r)});for(let r of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(r,s);addEventListener("blur",s)}{let i=$t("#view"),t=new Map,e=n=>{let s=t.get(n.pointerId);if(!(!s||Pi!=="photo")){if(t.size>1){let r=[...t].find(([l])=>l!==n.pointerId)[1],o=Math.hypot(s[0]-r[0],s[1]-r[1]),a=Math.hypot(n.clientX-r[0],n.clientY-r[1]);Qe.d=qe(Qe.d*o/(a||1),2.5,40)}else Qe.a-=(n.clientX-s[0])*.007,Qe.p=qe(Qe.p+(n.clientY-s[1])*.005,-.05,1.3);s[0]=n.clientX,s[1]=n.clientY}};i.addEventListener("pointerdown",n=>t.set(n.pointerId,[n.clientX,n.clientY])),addEventListener("pointermove",e);for(let n of["pointerup","pointercancel"])addEventListener(n,s=>t.delete(s.pointerId));addEventListener("wheel",n=>{Pi==="photo"&&(Qe.d=qe(Qe.d*(1+n.deltaY*.001),2.5,40))},{passive:!0})}{let i=$t("#view"),t=null,e=0;i.addEventListener("pointerdown",n=>{t=n.pointerId,e=n.clientX}),addEventListener("pointermove",n=>{n.pointerId===t&&(Jn-=(n.clientX-e)*.006,e=n.clientX,Xo=1.6)}),addEventListener("pointerup",n=>{n.pointerId===t&&(t=null)})}addEventListener("pointerdown",()=>{be.ac&&be.ac.state!=="running"&&be.sleep(!1)});document.addEventListener("contextmenu",i=>{De==="play"&&i.preventDefault()});function KM(){let i=ai.ArrowLeft||ai.KeyA,t=ai.ArrowRight||ai.KeyD,e=(i?1:0)-(t?1:0)||Gs.st||0,n=navigator.getGamepads?.()[0];zn.gas=ai.ArrowUp||ai.KeyW||Gs.gas?1:0,zn.brake=ai.ArrowDown||ai.KeyS||Gs.brake?1:0,zn.hand=!!(ai.Space||Gs.hand),n&&(Math.abs(n.axes[0])>.12&&(e=-n.axes[0]),zn.gas=Math.max(zn.gas,n.buttons[7]?.value||0),zn.brake=Math.max(zn.brake,n.buttons[6]?.value||0),zn.hand||=!!n.buttons[0]?.pressed),zn.steer=e}function jM(){let i=(e,n,s,r)=>{let o=new Ce;o.setAttribute("position",new Xe(new Float32Array(e*3).fill(-99),3));let a=document.createElement("canvas");a.width=a.height=32;let l=a.getContext("2d"),c=l.createRadialGradient(16,16,0,16,16,16);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,32);let f=new Pr(o,new Ks({map:new si(a),color:n,size:s,transparent:!0,depthWrite:!1,opacity:r?1:.34,blending:r?Vi:sr}));return f.frustumCulled=!1,Je.add(f),{p:f,n:e,i:0,v:new Float32Array(e*3),life:new Float32Array(e),up:r?-12:1.2}};Fd=i(40,16760928,.28,!0),vf=i(70,14207150,2.4,!1),Zr=new jt(new So(1,1,1,28,1,!0).translate(0,.5,0),new ln({transparent:!0,depthWrite:!1,side:mn,blending:Vi,uniforms:{time:Jt.time},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float time; varying vec2 u; void main(){ float a = pow(1. - u.y, 2.2) * (.55 + .25 * sin(u.y * 26. - time * 6.)); gl_FragColor = vec4(1., .62, .08, a * .8); }"})),Zr.visible=!1,Zr.renderOrder=3,Je.add(Zr);let t=new Qs;t.moveTo(0,1.1),t.lineTo(.75,-.1),t.lineTo(.28,-.1),t.lineTo(.28,-.9),t.lineTo(-.28,-.9),t.lineTo(-.28,-.1),t.lineTo(-.75,-.1),Ii=new jt(new Dr(t,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).rotateX(Math.PI/2).translate(0,.08,0),new Ae({color:16753951,emissive:16742912,emissiveIntensity:.45,fog:!1})),Ii.scale.setScalar(.62),Ii.rotation.order="YXZ",Ii.rotation.x=-.75,Ii.visible=!1,Je.add(Ii)}function Nd(i,t,e,n,s,r,o,a){let l=i.i=(i.i+1)%i.n;i.p.geometry.attributes.position.setXYZ(l,t,e,n),i.v.set([s,r,o],l*3),i.life[l]=a}function QM(i){for(let t=0;t<Math.min(16,i*1.5);t++)Nd(Fd,E.x+Math.sin(E.h)*E.S.hl,E.y+.6,E.z+Math.cos(E.h)*E.S.hl,(Math.random()-.5)*9,Math.random()*6,(Math.random()-.5)*9,.5)}function tb(i){for(let t of[Fd,vf]){let e=t.p.geometry.attributes.position;for(let n=0;n<t.n;n++)t.life[n]>0&&(t.life[n]-=i,t.v[n*3+1]+=t.up*i,e.setXYZ(n,e.getX(n)+t.v[n*3]*i,e.getY(n)+t.v[n*3+1]*i,e.getZ(n)+t.v[n*3+2]*i),t.life[n]<=0&&e.setY(n,-99));e.needsUpdate=!0}}var ig=new V,lf=new V;function Ef(i,t){let e=E.S,n=E.onFoot,s=E.vf<-1.5&&!n,r=E.h,o=Math.min(1,i*(n?5:3.2+E.speed*.07));t&&(o=1),Xo>0?Xo-=i:Jn+=(0-Jn)*Math.min(1,i*4),He=ti(He+ti(r-He)*o);let a=He+Jn+(s&&Xo<=0&&E.vf<-5,0),l=E.speed,c=ei,f=(n?4.2:c===1?e.cd*1.6:e.cd)+l*.035,h=n?2.3:c===1?e.ch*2.6+1.6:e.ch*1.15+.95,d=n?1.55:e.ch*.95;el+=(E.y-el)*(t?1:Math.min(1,i*7));let u=Wt.aspect<.8,p=f*(u?1.25:1);if(c===2&&!n)Wt.position.set(E.x+Math.sin(E.h)*(e.hl*.35),E.y+e.ch*.98+.1,E.z+Math.cos(E.h)*e.hl*.35),lf.set(E.x+Math.sin(E.h+Jn)*20,E.y+e.ch*.9,E.z+Math.cos(E.h+Jn)*20),Wt.lookAt(lf);else{lf.set(E.x+Math.sin(a)*(n?0:1.6),el+d,E.z+Math.cos(a)*(n?0:1.6));let g=1;for(let x=1;x<=8;x++){let _=x/8,S=E.x-Math.sin(a)*p*_,M=E.z-Math.cos(a)*p*_,w=E.w.hit(S,M,.35,el+d+(h-d)*_);if(w&&!w[3]&&w[2]>.02){let b=_-.125;g=Math.max(.22,b);break}}$r+=(g-$r)*(t?1:Math.min(1,i*(g<$r?14:2.5))),ig.set(E.x-Math.sin(a)*p*$r,el+d+(h-d)*$r+(1-$r)*1.2,E.z-Math.cos(a)*p*$r),Wt.position.copy(ig),Wt.lookAt(lf)}ol>.01&&(Wt.position.x+=(Math.random()-.5)*ol*.3,Wt.position.y+=(Math.random()-.5)*ol*.3,ol*=Math.exp(-7*i));let m=(u?72:58)+Math.min(16,l*.42);Math.abs(m-Wt.fov)>.1&&(Wt.fov+=(m-Wt.fov)*Math.min(1,i*4),Wt.updateProjectionMatrix())}var cf=20,Ud=0,Fs=0,il=0,sg="";function Vs(){$t("#cash").textContent="\u20B9"+hi.toLocaleString("en-IN"),$t("#found").textContent=`${wi.size}/${gt.places.length}`;let i=Math.floor(E.heat+.02);document.querySelectorAll("#heat i").forEach((a,l)=>a.classList.toggle("on",l<i)),$t("#kmh").textContent=Math.round(E.speed*3.6*(E.onFoot&&!Ot?.4:1));let t=$t("#job");if(t.hidden=!z,z){let a=z.type==="chase"?Math.ceil(90-z.t)+"s":z.type==="race"||z.type==="mrace"?Zi(z.t):Math.max(0,Math.ceil(z.left))+"s",l=z.stops[z.i],c=l?Math.round(Math.hypot(l.x-E.x,l.z-E.z)/10)*10:0;t.querySelector("b").textContent=a,t.classList.toggle("hot",z.left<10),t.querySelector("span").textContent=z.type==="chase"?"\u092D\u093E\u0917\u0935!":z.type==="drift"?`${Math.round(z.pts)} \u0928\u0902\u092C\u0930${z.run>.4?" x"+(1+Math.min(3,z.run)).toFixed(1):""}`:z.type==="paper"?`\u0905\u0916\u092C\u093E\u0930 ${z.i+1}/8, ${c} m`:z.type==="mrace"?`\u0924\u0948\u0902 ${c} m, \u092E\u0947\u091F\u094D\u0930\u094B ${Math.round(Math.abs(xe.stn[z.to].s-z.tr.s)/10)*10} m`:z.type==="rescue"?`${z.i?"\u0905\u0938\u094D\u092A\u0924\u093E\u0932":"\u092E\u0930\u0940\u091C"}, ${c} m`:z.type==="bus"?`${l.name}, ${c} m`:z.type==="poha"?`\u092B\u0930\u093E-\u091A\u0940\u0932\u093E ${z.i+1}/5, ${c} m`:z.type==="race"?`${l?.name}, ${c} m`:z.on?`${l?.name}, ${c} m`:`\u0938\u0935\u093E\u0930\u0940 ${c} m`}let e=E.road&&E.road.d<14?E.road.e.n:"",n=/cho?wk/i.test(e)?"":e,s=260,r=null;for(let a of gt.places){let l=Math.hypot(a.x-E.x,a.z-E.z);l<s&&(s=l,r=a)}let o=r?r.hi+(n&&n!==r.en?" \xB7 "+n:""):n||Qt.hi;o!==sg&&($t("#road").textContent=sg=o)}function Hg(i){ke+=i,Jt.time.value=ke,gf.update(),mf.update(i),xe.update(De==="pause"?0:i,De==="title"?Wt.position:E),Fs%10===5&&xe.near(De==="title"?Wt.position.x:E.x,De==="title"?Wt.position.z:E.z),xf.update(ke);{let n=De==="play"&&!Ot&&!cn?mf.push(E):0;n&&al.crash(n,"train")}if(gt.waterMat.uniforms.time.value=ke,De==="play"){KM(),z?.go>0&&(zn.gas=zn.brake=0);let n=Math.ceil(i/.02);if(Ot)Pg(i);else for(let s=0;s<n;s++)E.step(i/n*(cn?.72:1),zn,al);if(xf.jumped(E)&&!E.onFoot&&E.speed>2.5&&E.type!=="ambulance"&&!(E.heat>0)&&!["race","chase","mrace","drift","paper"].includes(z?.type)&&ke-qm>6){qm=ke;let r=Math.min(hi,20);r&&Un(-r),ee("\u0938\u093F\u0917\u094D\u0928\u0932 \u0924\u094B\u0921\u093C \u0926\u0947\u0935!",r?"Red light, fine \u20B920":"Red light. Stop next time")}if(_e.at=E,_e.eye=Wt.position,UM(),pg.update(E),Rd.update(i,E,ke,(...s)=>_e.path(...s),()=>{Xm++,Un(5),fi("coin"),be.tick(),Xm===1&&ee("\u0938\u093F\u0915\u094D\u0915\u093E!","\u20B95 each. Collect them on the road")}),!E.onFoot&&!Ot&&(af+=E.speed*i,af>50&&(fi("km",af/1e3),af=0)),_e.update(i,E,al,He,ke),BM(i),FM(i),Fs%12===0&&ke-Mg>4&&(!Ot&&!cn&&(kM(),DM(),WM(),JM()),Si&&Fs%600<12&&ul()),E.heat>0)if(_e.copD>95&&(E.heat=Math.max(0,E.heat-i*.045)),_e.cops.length&&_e.copD<8.5&&E.speed<2.6){if(il+=i,il>1.8){let s=Math.min(hi,200*Math.max(1,Math.ceil(E.heat)));Un(-s),ee("\u091A\u093E\u0932\u093E\u0928 \u0915\u091F \u0917\u0947!",s?`Fine \u20B9${s}`:"Warning only, wallet empty",3500),be.lose(),E.heat=0,_e.cops.forEach(r=>{r.back=0}),_e.copD=1e9,il=0,z?.type==="chase"&&Ci(!1,"\u092A\u0915\u0921\u093C\u093E \u0917\u0947\u0935!",`${Math.floor(z.t)} s`,`${Qt.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 ${Math.floor(z.t)} \u0938\u0947\u0915\u0902\u0921 \u092D\u093E\u0917\u0947\u0902\u0935!`)}}else il=Math.max(0,il-i);if(E.slip>0&&!E.onFoot){let s=-E.S.hl*.7;Nd(vf,E.x+Math.sin(E.h)*s+(Math.random()-.5),E.y+.3,E.z+Math.cos(E.h)*s+(Math.random()-.5),E.vx*.12,.5,E.vz*.12,.7)}else E.off&&E.speed>7&&Fs%3===0&&Nd(vf,E.x-Math.sin(E.h)*E.S.hl,.3,E.z-Math.cos(E.h)*E.S.hl,0,.6,0,.8);Cd-=i,Jr()&&Cd<0&&Hs(),Ot?Lg(i):Ef(i),Fs%6===0&&_r(),be.engine(E.speed,zn.gas,E.S.tone,E.slip,E.onFoot,_e.cops.length?_e.copD:1e9,ke)}else if(De==="title"){_e.eye=null;let n=ke*.07+2.2,s=gt.places[0];E.root.visible=!0,_e.update(i,E,{},n+Math.PI,ke);let r=36,o=13+Math.sin(ke*.2)*2;for(;r>12&&gt.hit(s.x+Math.sin(n)*r,s.z+Math.cos(n)*r,3,o-2);)r-=1.5;cf+=(r-cf)*Math.min(1,i*1.2),Wt.position.set(s.x+Math.sin(n)*cf,o,s.z+Math.cos(n)*cf),Wt.lookAt(s.x,4,s.z),He=n+Math.PI}else be.engine(0,0,1,0,!0,1e9,ke);if(Pi==="hero"){let n=E.man.position,s=E.man.rotation.y+Math.sin(ke*.5)*.55,r=Wt.aspect>1.1,o=r?3.1:4.4,a=1;for(let l=2;l<=6;l++){let c=gt.hit(n.x+Math.sin(s)*o*l/6,n.z+Math.cos(s)*o*l/6,.2,1.4);if(c&&!c[3]){a=(l-1)/6;break}}Wt.position.set(n.x+Math.sin(s)*o*a,n.y+1.35,n.z+Math.cos(s)*o*a),Wt.lookAt(n.x,n.y+.95,n.z),Wt.translateX(r?-o*a*.42:0),Wt.translateY(r?0:-o*a*.24),He=s+Math.PI,Wt.fov!==50&&(Wt.fov=50,Wt.updateProjectionMatrix())}if(Pi==="garage"||Pi==="photo"){let n=Pi==="garage";n&&(Qe.a=ke*.35,Qe.p=.2,Qe.d=E.S.cd*(Wt.aspect<.8?2:1.25),E.onFoot&&E.root.position.set(E.x,E.y,E.z));let s=E.x,r=E.y+(E.onFoot&&!n?1.2:E.S.ch*.55),o=E.z,a=Qe.d;for(let f=2;f<=8;f++){let h=f/8,d=E.w.hit(s+Math.sin(Qe.a)*Qe.d*h,o+Math.cos(Qe.a)*Qe.d*h,.3,r+Qe.d*h*Math.sin(Qe.p));if(d&&!d[3]&&d[2]>.02){a=Math.max(2.2,Qe.d*(h-.16));break}}let l=Math.cos(Qe.p);Wt.position.set(s+Math.sin(Qe.a)*a*l,Math.max(E.y+.35,r+Math.sin(Qe.p)*a),o+Math.cos(Qe.a)*a*l);let c=Wt.aspect>1.1;if(Wt.lookAt(s,r,o),n){let f=Wt.position.distanceTo(new V(s,r,o));Wt.translateX(c?f*.24:0),Wt.translateY(c?0:-f*.2)}He=Qe.a+Math.PI,Wt.fov!==50&&(Wt.fov=50,Wt.updateProjectionMatrix())}if(gt.sites.update(ke,E),mg?.update(Wt.position.x,Wt.position.z),gg?.update(Wt.position.x,Wt.position.z),dg.update(i,De==="title"?{x:gt.places[0].x,z:gt.places[0].z,h:He}:E),Ad.update(Wt,E),cn&&(Ad.m.visible=!1),be.rg&&(be.rg.gain.value=Jt.wet.value*(cn?.03:.11)),Bs){let n=Math.sin(E.h),s=Math.cos(E.h),r=E.onFoot?0:E.S.hl;Bs.position.set(E.x+n*r,E.y+1.15,E.z+s*r),Bs.target.position.set(E.x+n*(r+14),E.y+.1,E.z+s*(r+14))}for(let n of gt.stars)n.rotation.y=ke*1.6;tb(i),YM(i);let t=Jr(),e=De==="play";if(Zr.visible=Ii.visible=!!t&&e,t){let n=z?z.r*.62:6;Zr.position.set(t.x,gt.height(t.x,t.z,0),t.z),Zr.scale.set(n,26,n);let s=t.x,r=t.z;if(fn){let a=0,l=1e9;for(let c=0;c<fn.length;c++){let f=Math.hypot(fn[c][0]-E.x,fn[c][1]-E.z);f<l&&(l=f,a=c)}for(let c=a;c<fn.length;c++)if(Math.hypot(fn[c][0]-E.x,fn[c][1]-E.z)>22){s=fn[c][0],r=fn[c][1];break}}Ii.position.set(E.x,E.y+(E.onFoot?2.6:E.S.ch+1.15)+Math.sin(ke*4)*.07,E.z);let o=Math.atan2(s-E.x,r-E.z);Ii.rotation.y=Ii.rotation.y+ti(o-Ii.rotation.y)*Math.min(1,i*8),ei===2&&(Ii.visible=!1)}Fs%10===0&&gt.update(De==="title"?Wt.position.x:E.x,De==="title"?Wt.position.z:E.z,1),--Ud<=0&&(gt.refill(Wt.position.x,Wt.position.z,Math.sin(He+Jn),Math.cos(He+Jn)),Ud=Pi==="photo"?2:6),xn.follow(E.x+Math.sin(He)*24,cn?0:E.y,E.z+Math.cos(He)*24),e&&Fs%(Ue.v?4:2)===0&&NM(),Fs%6===0&&e&&Vs(),Fs++}var Tf=()=>{ni?ni.render(Je,Wt):Nn.render(Je,Wt)},Zo=!1,hf=0,rg=0,sl=0,Td=0,rl=0,og=$t("#fps");function Gg(i){requestAnimationFrame(Gg);let t=(i-rg)/1e3;if(rg=i,document.hidden||Zo)return;let e=Math.min(.05,t||.016);if(Hg(e),Tf(),hf++,(hf===12||hf===90)&&nb(),hf===900){Kr();try{sessionStorage.removeItem("gl")}catch{}}if(Td++,rl+=t,rl>2){let n=Td/rl;_s.has("fps")&&(og.hidden=!1,og.textContent=`${n.toFixed(0)} fps, ${ni?ni.calls:Nn.info.render.calls} calls, ${((ni?ni.tris:Nn.info.render.triangles)/1e3).toFixed(0)}k`),De==="play"&&rl<8&&(sl=n<27?sl+1:Math.max(0,sl-1),sl>=3&&(sl=0,eb())),Td=0,rl=0}}function eb(){let i=Nn.getPixelRatio();ni?ni.ao?(ni.ao=0,ni.mOut.uniforms.useAo.value=0):(ni.main.dispose(),ni=null):i>.85?(Nn.setPixelRatio(Math.max(.8,i*.8)),df()):xn.sun.castShadow?(xn.sun.castShadow=!1,Je.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})):Fn.view>240&&(Fn.view=Math.max(230,Fn.view*.8),Je.fog.far=Fn.view,Je.fog.near=Fn.view*.28)}var ag=0,lg=0;function df(){let i=$t("#view"),t=i.clientWidth||innerWidth,e=i.clientHeight||innerHeight;if(t===ag&&e===lg)return;ag=t,lg=e,Nn.setSize(t,e,!1),Wt.aspect=t/e,Wt.updateProjectionMatrix();let n=Math.round((Vo.clientWidth||150)*Math.min(2,devicePixelRatio||1));Vo.width!==n&&(Vo.width=Vo.height=n)}function Vg(i){if(Zo)return;Zo=!0;let t=document.hidden,e=0;try{if(e=+sessionStorage.gl||0,sessionStorage.gl=e+1,Ot&&E){let s=xe.stn[Ot.i],r=gt.nearest(s.x,s.z,60,5);sessionStorage.at=JSON.stringify([...Ot.car,r.x,r.z,Math.atan2(r.dx,r.dz),0,xn.name])}else if(cn){let s=gt.nearest(cn.yx,cn.yz,60,5),r=E.left;sessionStorage.at=JSON.stringify([r?.t||"car",r?.c||ci.car,s.x,s.z,Math.atan2(s.dx,s.dz),0,xn.name])}else De!=="title"&&E&&(sessionStorage.at=JSON.stringify([E.onFoot&&E.left?E.left.t:E.type,E.onFoot&&E.left?E.left.c:E.col,E.x,E.z,E.h,E.y,xn.name]))}catch{}!t&&i!=="back"&&ue.set("q",ug(Kn)),Kr();let n=()=>{e<4?location.reload():Wg()};t?document.addEventListener("visibilitychange",()=>{document.hidden||n()}):($t("#load p").textContent="\u0939\u0932\u094D\u0915\u093E \u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u092E \u0916\u0941\u0932\u0924 \u0939\u0947\u2026 Opening with lighter graphics",document.body.classList.remove("ready"),setTimeout(n,700))}function Wg(i="\u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u0930\u0941\u0915 \u0917\u0947\u0964 Tap to open again. If it keeps failing, close other apps or open in Chrome."){document.body.classList.remove("ready","play"),$t("#load p").textContent=i,$t("#bar").hidden=!0,$t("#retry").hidden=!1;try{sessionStorage.removeItem("gl")}catch{}}function nb(){if(document.hidden)return;let i=Nn.getContext(),t=i.drawingBufferWidth,e=new Uint8Array(t*4);for(let n of[.35,.5,.62]){i.readPixels(0,i.drawingBufferHeight*n|0,t,1,i.RGBA,i.UNSIGNED_BYTE,e);for(let s=4;s<e.length;s+=4)if(Math.abs(e[s]-e[0])+Math.abs(e[s+1]-e[1])+Math.abs(e[s+2]-e[2])>12)return}Kn!=="basic"&&Vg("blank")}function cg(){if(!(!li||document.fullscreenElement))try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{})}catch{}}(async()=>{try{sessionStorage.metro&&($t("#load").classList.add("mt"),$t("#load p").textContent=`\u092E\u0947\u091F\u094D\u0930\u094B ${Qt.hi} \u091C\u093E\u0935\u0924 \u0939\u0947\u2026 The metro is on its way to ${Qt.en}`),document.querySelectorAll("[data-t]").forEach(n=>{n.textContent={race:Qt.raceHi,bus:Qt.busHi,map:`${Qt.hi} \u0915\u0947 \u0928\u0915\u094D\u0938\u093E`,free:`Free drive in ${Qt.en}`,to:`${Ji().hi} \u091A\u0932\u0935`,toEn:`Go to ${Ji().en}`,taxi:Qt.id==="raipur"?"\u091F\u0947\u0938\u0928 \u0932\u0947 \u0938\u0941\u0930\u0942":"\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930 \u0932\u0947 \u0938\u0941\u0930\u0942"}[n.dataset.t]});let[i,t,e]=await PM();Nn=new Mh({canvas:$t("#view"),antialias:!Ue.v,powerPreference:li?"default":"high-performance",preserveDrawingBuffer:_s.has("test")}),$t("#view").addEventListener("webglcontextlost",n=>{n.preventDefault(),Vg("lost")}),Nn.setPixelRatio(Math.min(devicePixelRatio||1,Fn.pr)),Nn.toneMapping=Ua,Nn.shadowMap.enabled=Fn.shadow>0,Nn.shadowMap.type=Fr,Je=new Rs,Wt=new Gn(58,1,.4,1600),df(),addEventListener("resize",df),new ResizeObserver(df).observe($t("#view")),gt=new Fh(i,t,e,Je,Fn,Qt),Ln.all=Ln.leaf=null,xe=new Zh(gt,Je),jr=new Qh(Je),xn=new kh(Je,Nn,Fn),E=new Oh(gt,Je),E.heat=0,_e=new Bh(gt,Je,Fn),jM(),Ad=new Vh(Je,Fn.rain||500),mf=new Wh(gt,Je),_e.lights=xf=new qh(Je,gt),Rd=new tf(gt,Je),Ue.v<2&&(mg=new sf(gt,Je,{high:420,mid:300}[Kn]||110)),Ue.v||(gg=new rf(Je)),dg=new ef(Je),pg=new nf(Je);for(let n of[...wi])bi(n)||wi.delete(n);Fn.post&&(ni=new Gh(Nn,Fn.post>1)),wf(),Zn(gt.hub,dn,ci[dn]||Le[dn].cols[0]),ks(pr.includes(_s.get("t"))?_s.get("t"):"evening"),document.querySelectorAll(".lvl").forEach(n=>n.classList.toggle("sel",n.dataset.q===(Kn==="basic"?"low":Kn))),$t("#best").textContent=Go?`Best ${Zi(Go)}`:"",Vs(),$t("#bar i").style.width="100%",gt.refill(E.x,E.z,0,0);try{await Promise.race([Nn.compileAsync(Je,Wt),new Promise(n=>setTimeout(n,6e3))])}catch{}if(Zo)return;document.body.classList.add("ready"),$t("#app").hidden=!Ug,bn("title");try{sessionStorage.removeItem("rl")}catch{}try{let n=JSON.parse(sessionStorage.go||"null");if(sessionStorage.removeItem("go"),n){let s=bi("gate"),r=gt.sites.gateAt;vs("free"),E.enter(n[0],n[1],s.rx,s.rz,Math.atan2(-r.dx,-r.dz),0),E.vx=-r.dx*n[2]*.6,E.vz=-r.dz*n[2]*.6,He=E.h,_f=1e9;for(let o=0;o<40&&gt.update(E.x,E.z,4);o++);ks(n[3]),setTimeout(()=>ee(Qt.hi,`Welcome to ${Qt.en}`,3500),600),_f=ke}}catch{}try{let n=JSON.parse(sessionStorage.on||"null");sessionStorage.removeItem("on"),n&&(vs("free"),E.setVehicle(n[0],n[1]),ks(n[2]),setTimeout(()=>ee(Qt.hi,`Welcome to ${Qt.en}`,3500),600))}catch{}try{let n=JSON.parse(sessionStorage.metro||"null");if(sessionStorage.removeItem("metro"),n){vs("free"),ks(n[1]),ei=n[2]%3||0,Ot={i:0,dir:1,on:!0,out:!1,n:0,at:-1,car:n[0],t:xe.arrive()},E.onFoot=!0,E.left=null,E.slip=E.wv=E.heat=0,E.root.visible=E.man.visible=!1,Pg(0),He=E.h,Lg(1),xe.near(E.x,E.z,!0);for(let s=0;s<40&&gt.update(E.x,E.z,4);s++);_r(),setTimeout(()=>ee(Qt.hi,`Welcome to ${Qt.en}`,3500),600)}}catch{}try{let n=JSON.parse(sessionStorage.at||"null");if(sessionStorage.removeItem("at"),n){vs("free"),E.enter(...n.slice(0,6)),He=E.h;for(let s=0;s<40&&gt.update(E.x,E.z,4);s++);ks(n[6])}}catch{}window.RAFTAAR={get goals(){return Sf},did:fi,card:Ng,share:xr,get P(){return E},get W(){return gt},get T(){return _e},step:Hg,camera:Ef,jump:Zn,get metro(){return xe},get ride(){return Ot},get inn(){return cn},get room(){return jr},goIn:Eg,goOut:Yo,use:Ag,board:Ig,toMetro:Dg,getDown:Hd,goHome:Sg,hero:fl,get me(){return sn},begin:vs,setTime:ks,panel:bn,fullMap:$o,inp:zn,keys:ai,get cam(){return Wt},draw:Tf,get orb(){return Qe},garage:Wo,get train(){return mf},get lights(){return xf},get coins(){return Rd},earn:Un,setV:(n,s)=>E.setVehicle(n,s),info2:()=>({calls:ni?.calls,tris:ni?.tris}),get job(){return z},set state(n){De=n},get state(){return De},info:()=>({...Nn.info.render,geo:Nn.info.memory.geometries}),byId:bi,set camH(n){He=n},get route(){return fn},level:Kn},_s.has("test")||requestAnimationFrame(Gg)}catch(i){console.error(i),Wg(/webgl/i.test(i.message)?"3D \u0938\u0941\u0930\u0942 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Tap to try again, or open this page in Chrome.":"\u0932\u094B\u0921 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Check the internet and try again.")}})();
