/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Tp=0,su=1,Ap=2;var Ur=1,Rp=2,To=3,js=0,Sn=1,dn=2,zr=0,Qs=1,Bi=2,ru=3,ou=4,Cp=5;var Fr=100,Ip=101,Pp=102,Lp=103,Dp=104,Np=200,Up=201,zp=202,Fp=203,au=204,lu=205,Op=206,Bp=207,kp=208,Hp=209,Gp=210,Vp=211,Wp=212,Xp=213,qp=214,Vl=0,Wl=1,Xl=2,po=3,ql=4,Yl=5,$l=6,Zl=7,wc=0,Yp=1,$p=2,as=0,cu=1,hu=2,fu=3,Pa=4,uu=5,du=6,pu=7;var mu=300,ws=301,tr=302,La=303,Da=304,bs=1e3,Qi=1001,Jl=1002,nn=1003,Ec=1004;var gu=1005;var Mn=1006,Zp=1007;var Es=1008;var ti=1009,xu=1010,vu=1011,Ao=1012,Tc=1013,ci=1014,hi=1015,fi=1016,Ac=1017,Rc=1018,Or=1020,_u=35902,yu=35899,Mu=1021,bu=1022,ki=1023,es=1026,ls=1027,Cc=1028,Ic=1029,er=1030,Pc=1031;var Lc=1033,Na=33776,Ua=33777,za=33778,Fa=33779,Dc=35840,Nc=35841,Uc=35842,zc=35843,Fc=36196,Oc=37492,Bc=37496,kc=37488,Hc=37489,Oa=37490,Gc=37491,Vc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,$c=37813,Zc=37814,Jc=37815,Kc=37816,jc=37817,Qc=37818,th=37819,eh=37820,nh=37821,ih=36492,sh=36494,rh=36495,oh=36283,ah=36284,Ba=36285,lh=36286;var na=2300,Kl=2301,Hl=2302,Xf=2303,qf=2400,Yf=2401,$f=2402;var Jp=3200,Su=3201;var ka=0,Kp=1,Ts="",un="srgb",Ws="srgb-linear",ia="linear",Le="srgb";var Gl=7680;var jp=519,Qp=512,tm=513,em=514,wu=515,nm=516,im=517,Eu=518,Tu=519,sm=35044;var Au="300 es",Si=2e3,mo=2001;function Pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lg.Float16Array=Float16Array);function Dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=sa("canvas");return i.style.display="block",i}var kd={},go=null;function Ru(...i){let t="THREE."+i.shift();go?go("log",t,...i):console.log(t,...i)}function om(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=om(i);let t="THREE."+i.shift();if(go)go("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=om(i);let t="THREE."+i.shift();if(go)go("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ts(...i){let t=i.join(" ");t in kd||(kd[t]=!0,Qt(...i))}function am(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lm={[Vl]:Vl,[Xl]:$l,[ql]:ql,[po]:Yl,[Wl]:Wl,[$l]:Xl,[Zl]:Zl,[Yl]:po},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xf=Math.PI/180,ra=180/Math.PI;function Ro(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Ng(i,t){return(i%t+t)%t}function vf(i,t,e){return(1-e)*i+e*t}function ch(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ug(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},is=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==d||c!==u||f!==p){let g=l*d+c*u+f*p+h*m;g<0&&(d=-d,u=-u,p=-p,m=-m,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,l=l*x+d*a,c=c*x+u*a,f=f*x+p*a,h=h*x+m*a}else{l=l*x+d*a,c=c*x+u*a,f=f*x+p*a,h=h*x+m*a;let y=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=y,c*=y,f*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+f*h+l*u-c*d,t[e+1]=l*p+f*d+c*h-a*u,t[e+2]=c*p+f*u+a*d-l*h,t[e+3]=f*p-a*h-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"YXZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"ZXY":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"ZYX":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"YZX":this._x=d*f*h+c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h-d*u*p;break;case"XZY":this._x=d*f*h-c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h+d*u*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _f.copy(this).projectOnVector(t),this.sub(_f)}reflect(t){return this.sub(_f.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_f=new G,Hd=new is,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],u=n[5],p=n[8],m=s[0],g=s[3],x=s[6],y=s[1],S=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=o*m+a*y+l*w,r[3]=o*g+a*S+l*b,r[6]=o*x+a*M+l*v,r[1]=c*m+f*y+h*w,r[4]=c*g+f*S+h*b,r[7]=c*x+f*M+h*v,r[2]=d*m+u*y+p*w,r[5]=d*g+u*S+p*b,r[8]=d*x+u*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,d=a*l-f*r,u=c*r-o*l,p=e*h+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*c-f*n)*m,t[2]=(a*n-s*o)*m,t[3]=d*m,t[4]=(f*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yf.makeScale(t,e)),this}rotate(t){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yf.makeRotation(-t)),this}translate(t,e){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yf=new ce,Gd=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var ye=Fg();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jr,jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jr===void 0&&(jr=sa("canvas")),jr.width=t.width,jr.height=t.height;let s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Og=0,xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mf(s[o].image)):r.push(Mf(s[o]))}else r=Mf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Bg=0,bf=new G,bn=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=Mn,o=Es,a=ki,l=ti,c=i.DEFAULT_ANISOTROPY,f=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Ro(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bf).x}get height(){return this.source.getSize(bf).y}get depth(){return this.source.getSize(bf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=mu;bn.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],u=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(u+1)/2,w=(x+1)/2,b=(f+d)/4,v=(h+m)/4,_=(p+g)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-m)/y,this.z=(d-f)/y,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Tr=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,f,h,d,u,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,h,d,u,p,m,g)}set(t,e,n,s,r,o,a,l,c,f,h,d,u,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=f,x[10]=h,x[14]=d,x[3]=u,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),o=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*h,p=a*f,m=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=u+p*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,u=l*h,p=c*f,m=c*h;e[0]=d+m*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=u*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,u=l*h,p=c*f,m=c*h;e[0]=d-m*a,e[4]=-o*h,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*f,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,u=o*h,p=a*f,m=a*h;e[0]=l*f,e[4]=p*c-u,e[8]=d*c+m,e[1]=l*h,e[5]=m*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,m=a*c;e[0]=l*f,e[4]=m-d*h,e[8]=p*h+u,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,m=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+m,e[5]=o*f,e[9]=u*h-p,e[2]=p*h-u,e[6]=a*f,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kg,t,Hg)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),ks.crossVectors(n,ri),ks.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),ks.crossVectors(n,ri)),ks.normalize(),cl.crossVectors(ri,ks),s[0]=ks.x,s[4]=cl.x,s[8]=ri.x,s[1]=ks.y,s[5]=cl.y,s[9]=ri.y,s[2]=ks.z,s[6]=cl.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],u=n[13],p=n[2],m=n[6],g=n[10],x=n[14],y=n[3],S=n[7],M=n[11],w=n[15],b=s[0],v=s[4],_=s[8],A=s[12],E=s[1],I=s[5],N=s[9],D=s[13],U=s[2],q=s[6],W=s[10],B=s[14],z=s[3],F=s[7],V=s[11],Q=s[15];return r[0]=o*b+a*E+l*U+c*z,r[4]=o*v+a*I+l*q+c*F,r[8]=o*_+a*N+l*W+c*V,r[12]=o*A+a*D+l*B+c*Q,r[1]=f*b+h*E+d*U+u*z,r[5]=f*v+h*I+d*q+u*F,r[9]=f*_+h*N+d*W+u*V,r[13]=f*A+h*D+d*B+u*Q,r[2]=p*b+m*E+g*U+x*z,r[6]=p*v+m*I+g*q+x*F,r[10]=p*_+m*N+g*W+x*V,r[14]=p*A+m*D+g*B+x*Q,r[3]=y*b+S*E+M*U+w*z,r[7]=y*v+S*I+M*q+w*F,r[11]=y*_+S*N+M*W+w*V,r[15]=y*A+S*D+M*B+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],u=t[14],p=t[3],m=t[7],g=t[11],x=t[15],y=l*u-c*d,S=a*u-c*h,M=a*d-l*h,w=o*u-c*f,b=o*d-l*f,v=o*h-a*f;return e*(m*y-g*S+x*M)-n*(p*y-g*w+x*b)+s*(p*S-m*w+x*v)-r*(p*M-m*b+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],u=t[11],p=t[12],m=t[13],g=t[14],x=t[15],y=e*a-n*o,S=e*l-s*o,M=e*c-r*o,w=n*l-s*a,b=n*c-r*a,v=s*c-r*l,_=f*m-h*p,A=f*g-d*p,E=f*x-u*p,I=h*g-d*m,N=h*x-u*m,D=d*x-u*g,U=y*D-S*N+M*I+w*E-b*A+v*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/U;return t[0]=(a*D-l*N+c*I)*q,t[1]=(s*N-n*D-r*I)*q,t[2]=(m*v-g*b+x*w)*q,t[3]=(d*b-h*v-u*w)*q,t[4]=(l*E-o*D-c*A)*q,t[5]=(e*D-s*E+r*A)*q,t[6]=(g*M-p*v-x*S)*q,t[7]=(f*v-d*M+u*S)*q,t[8]=(o*N-a*E+c*_)*q,t[9]=(n*E-e*N-r*_)*q,t[10]=(p*b-m*M+x*y)*q,t[11]=(h*M-f*b-u*y)*q,t[12]=(a*A-o*I-l*_)*q,t[13]=(e*I-n*A+s*_)*q,t[14]=(m*S-p*w-g*y)*q,t[15]=(f*w-h*S+d*y)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,d=r*c,u=r*f,p=r*h,m=o*f,g=o*h,x=a*h,y=l*c,S=l*f,M=l*h,w=n.x,b=n.y,v=n.z;return s[0]=(1-(m+x))*w,s[1]=(u+M)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(d+x))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+S)*v,s[9]=(g-y)*v,s[10]=(1-(d+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Qr.set(s[0],s[1],s[2]).length(),a=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,f=1/a,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=f,Pi.elements[5]*=f,Pi.elements[6]*=f,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,e.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Si,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Si)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===mo)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Si,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Si)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===mo)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qr=new G,Pi=new Se,kg=new G(0,0,0),Hg=new G(1,1,1),ks=new G,cl=new G,ri=new G,Wd=new Se,Xd=new is,ss=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gg=0,qd=new G,to=new is,gs=new Se,hl=new G,qo=new G,Vg=new G,Wg=new is,Yd=new G(1,0,0),$d=new G(0,1,0),Zd=new G(0,0,1),Jd={type:"added"},Xg={type:"removed"},eo={type:"childadded",child:null},Sf={type:"childremoved",child:null},wf=!0,Ef=!0,Oe=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new ss,n=new is,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ce}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=wf,this.matrixWorldAutoUpdate=Ef,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(Yd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return qd.copy(t).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(qo,hl,this.up):gs.lookAt(hl,qo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),to.setFromRotationMatrix(gs),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jd),eo.child=t,this.dispatchEvent(eo),eo.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xg),Sf.child=t,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jd),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,Vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ef}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ef=t}};Oe.DEFAULT_UP=new G(0,1,0);var yn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Tf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Ng(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tf(o,r,t+1/3),this.g=Tf(o,r,t),this.b=Tf(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=cm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ye.workingToColorSpace(On.copy(this),t),Math.round(ve(On.r*255,0,255))*65536+Math.round(ve(On.g*255,0,255))*256+Math.round(ve(On.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(On.copy(this),e);let n=On.r,s=On.g,r=On.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=un){ye.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,s=On.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Mr),Li.s===0&&(Li.h=Mr.h),Mr.s===0&&(Mr.h=Li.h);let n=vf(Li.h,Mr.h,e),s=vf(Li.s,Mr.s,e),r=vf(Li.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new zt;zt.NAMES=cm;var aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new G,xs=new G,Af=new G,vs=new G,no=new G,io=new G,Kd=new G,Rf=new G,Cf=new G,If=new G,Pf=new qe,Lf=new qe,Df=new qe,la=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),xs.subVectors(n,e),Af.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(xs),l=Di.dot(Af),c=xs.dot(xs),f=xs.dot(Af),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*l-a*f)*d,p=(o*f-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(o,vs.y),l.addScaledVector(a,vs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,n),Df.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pf,r.x),o.addScaledVector(Lf,r.y),o.addScaledVector(Df,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),xs.subVectors(t,e),Di.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Di.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;no.subVectors(s,n),io.subVectors(r,n),Rf.subVectors(t,n);let l=no.dot(Rf),c=io.dot(Rf);if(l<=0&&c<=0)return e.copy(n);Cf.subVectors(t,s);let f=no.dot(Cf),h=io.dot(Cf);if(f>=0&&h<=f)return e.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(no,o);If.subVectors(t,r);let u=no.dot(If),p=io.dot(If);if(p>=0&&u<=p)return e.copy(r);let m=u*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(io,a);let g=f*p-u*h;if(g<=0&&h-f>=0&&u-p>=0)return Kd.subVectors(r,s),a=(h-f)/(h-f+(u-p)),e.copy(s).addScaledVector(Kd,a);let x=1/(g+m+d);return o=m*x,a=d*x,e.copy(n).addScaledVector(no,o).addScaledVector(io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rs=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(t.matrixWorld),this.union(fl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yo),ul.subVectors(this.max,Yo),so.subVectors(t.a,Yo),ro.subVectors(t.b,Yo),oo.subVectors(t.c,Yo),!Nf(Yg,so,ro,oo,ul)))return!1;Hs.subVectors(ro,so),Gs.subVectors(oo,ro),br.subVectors(so,oo);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-br.z,br.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,br.z,0,-br.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-br.y,br.x,0];return Nf(e,so,ro,oo,ul)?(dl.crossVectors(Hs,Gs),e=[dl.x,dl.y,dl.z],Nf(e,so,ro,oo,ul)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_s=[new G,new G,new G,new G,new G,new G,new G,new G],Ni=new G,fl=new rs,so=new G,ro=new G,oo=new G,Hs=new G,Gs=new G,br=new G,Yo=new G,ul=new G,dl=new G,Sr=new G,Yg=[1,0,0,0,1,0,0,0,1];function Nf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Sr.fromArray(i,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=t.dot(Sr),c=e.dot(Sr),f=n.dot(Sr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var gn=new G,pl=new vt,$g=0,Ve=class extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sm,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ug(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zg(t,this.array)}};var ca=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zg=new rs,$o=new G,Uf=new G,os=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(Uf)),this.expandByPoint($o.copy(t.center).sub(Uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jg=0,bi=new Se,zf=new Oe,ao=new G,oi=new rs,Zo=new rs,Ki=new G,ml=new G,gl=new G,Ee=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pg(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,n){return bi.makeTranslation(t,e,n),this.applyMatrix4(bi),this}scale(t,e,n){return bi.makeScale(t,e,n),this.applyMatrix4(bi),this}lookAt(t){return zf.lookAt(t),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,oi.min),gl.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(ml.addVectors(oi.min,Zo.min),gl.addVectors(oi.max,Zo.max),oi.expandByPoint(ml),oi.expandByPoint(gl)):(oi.expandByPoint(Zo.min),oi.expandByPoint(Zo.max))}oi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ki));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ki.fromBufferAttribute(a,c),l&&(ao.fromBufferAttribute(t,c),Ki.add(ao)),s=Math.max(s,n.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new G,l[A]=new G;let f=new G,h=new G,d=new G,u=new vt,p=new vt,m=new vt,g=new G,x=new G;function y(A,E,I){c[A]=c[E]=c[I]=1,f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,I),h.sub(f),d.sub(f),p.sub(u),m.sub(u);let N=1/(p.x*m.y-m.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(N),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(N),a[A].add(g),a[E].add(g),a[I].add(g),l[A].add(x),l[E].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,E=S.length;A<E;++A){let I=S[A],N=I.start,D=I.count;for(let U=N,q=Math.min(t.count,N+D);U<q;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new G,w=new G,b=new G,v=new G;function _(A){b.fromBufferAttribute(s,A),v.copy(b);let E=a[A];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,E);let N=w.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,N)}for(let A=0,E=n.count;A<E;++A)c[A]&&_(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,f=new G,h=new G;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ki.fromBufferAttribute(t,e),Ki.normalize(),t.setXYZ(e,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,d=new c.constructor(l.length*f),u=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?u=l[m]*a.data.stride+a.offset:u=l[m]*f;for(let x=0;x<f;x++)d[p++]=c[u++]}return new Ve(d,f,h)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ff=new G,Kg=new G,jg=new ce,Ui=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ff.subVectors(n,e).cross(Kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ff),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jg.getNormalMatrix(t),s=this.coplanarPoint(Ff).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qg=0,Fi=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=Qs,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ys=new G,Of=new G,xl=new G,vl=new G,_o=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Of.copy(t).add(e).multiplyScalar(.5),xl.copy(e).sub(t).normalize(),vl.copy(this.origin).sub(Of);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xl),a=vl.dot(this.direction),l=-vl.dot(xl),c=vl.lengthSq(),f=Math.abs(1-o*o),h,d,u,p;if(f>0)if(h=o*l-a,d=o*a-l,p=r*f,h>=0)if(d>=-p)if(d<=p){let m=1/f;h*=m,d*=m,u=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Of).addScaledVector(xl,d),u}intersectSphere(t,e){if(t.radius<0)return null;ys.subVectors(t.center,this.origin);let n=ys.dot(this.direction),s=ys.dot(ys)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,h=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,x=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(f),v,_,A,E,I,N,D,U,q,W,B,z;if(M>=w&&M>=b?(A=l,N=h,q=p,z=x,l>=0?(v=c,_=f,E=d,I=u,D=m,U=g,W=y,B=S):(v=f,_=c,E=u,I=d,D=g,U=m,W=S,B=y)):w>=b?(A=c,N=d,q=m,z=y,c>=0?(v=f,_=l,E=u,I=h,D=g,U=p,W=S,B=x):(v=l,_=f,E=h,I=u,D=p,U=g,W=x,B=S)):(A=f,N=u,q=g,z=S,f>=0?(v=l,_=c,E=h,I=d,D=p,U=m,W=x,B=y):(v=c,_=l,E=d,I=h,D=m,U=p,W=y,B=x)),A===0)return null;let F=v/A,V=_/A,Q=1/A,nt=E-F*N,ct=I-V*N,Y=D-F*q,k=U-V*q,j=W-F*z,ot=B-V*z,tt=j*k-ot*Y,ht=nt*ot-ct*j,Ct=Y*ct-k*nt;if(s){if(tt<0||ht<0||Ct<0)return null}else if((tt<0||ht<0||Ct<0)&&(tt>0||ht>0||Ct>0))return null;let xt=tt+ht+Ct;if(xt===0)return null;let Wt=Q*(tt*N+ht*q+Ct*z);return(xt>0?Wt<0:Wt>0)?null:this.at(Wt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new Se,wr=new _o,_l=new os,Qd=new G,yl=new G,Ml=new G,bl=new G,tp=new G,ep=new G,np=new G,Sl=new vt,wl=new vt,El=new vt,Bf=new qe,Tl=new qe,ip=new G,Al=new G,Kt=class extends Oe{constructor(t=new Ee,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Tl.setScalar(0);for(let c=0,f=o.length;c<f;c++){let h=l[c];h!==0&&(Bf.fromBufferAttribute(o[c],e),a?Tl.addScaledVector(Bf,h):Tl.addScaledVector(Bf.sub(n),h))}n.add(Tl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(_l.containsPoint(wr.origin)===!1&&(wr.intersectSphere(_l,Qd)===null||wr.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),wr.copy(t.ray).applyMatrix4(jd),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],y=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,w=S;M<w;M+=3){let b=a.getX(M),v=a.getX(M+1),_=a.getX(M+2);s=Rl(this,x,t,n,c,f,h,b,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let g=p,x=m;g<x;g+=3){let y=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=Rl(this,o,t,n,c,f,h,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],y=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,w=S;M<w;M+=3){let b=M,v=M+1,_=M+2;s=Rl(this,x,t,n,c,f,h,b,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let g=p,x=m;g<x;g+=3){let y=g,S=g+1,M=g+2;s=Rl(this,o,t,n,c,f,h,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function t1(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===js,a),l===null)return null;Al.copy(a),Al.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Al);return c<e.near||c>e.far?null:{distance:c,point:Al.clone(),object:i}}function Rl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,yl),i.getVertexAttribute("position",l,Ml),i.getVertexAttribute("position",c,bl);let f=t1(i,t,e,n,yl,Ml,bl,ip);if(f){let h=new G;la.getBarycoord(ip,yl,Ml,bl,h),s&&(i.getVertexAttribute("uv",a,Sl),i.getVertexAttribute("uv",l,wl),i.getVertexAttribute("uv",c,El),f.uv=new vt().addScaledVector(Sl,h.x).addScaledVector(wl,h.y).addScaledVector(El,h.z)),r&&(i.getVertexAttribute("uv1",a,Sl),i.getVertexAttribute("uv1",l,wl),i.getVertexAttribute("uv1",c,El),f.uv1=new vt().addScaledVector(Sl,h.x).addScaledVector(wl,h.y).addScaledVector(El,h.z)),o&&(i.getVertexAttribute("normal",a,tp),i.getVertexAttribute("normal",l,ep),i.getVertexAttribute("normal",c,np),f.normal=new G().addScaledVector(tp,h.x).addScaledVector(ep,h.y).addScaledVector(np,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};la.getNormal(yl,Ml,bl,d.normal),f.face=d,f.barycoord=h}return f}var fa=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,f=nn,h,d){super(null,o,a,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lo=new Se,sp=new Se,Cl=[],rp=new rs,e1=new Se,Jo=new Kt,Ko=new os,sn=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),rp.copy(t.boundingBox).applyMatrix4(lo),this.boundingBox.union(rp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),Ko.copy(t.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(Ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),t.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lo),sp.multiplyMatrices(n,lo),Jo.matrixWorld=sp,Jo.raycast(t,Cl);for(let o=0,a=Cl.length;o<a;o++){let l=Cl[o];l.instanceId=r,l.object=this,e.push(l)}Cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,Cc,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Er=new os,n1=new vt(.5,.5),Il=new G,Xs=class{constructor(t=new Ui,e=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],u=r[7],p=r[8],m=r[9],g=r[10],x=r[11],y=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,u-f,x-p,w-y).normalize(),s[1].setComponents(c+o,u+f,x+p,w+y).normalize(),s[2].setComponents(c+a,u+h,x+m,w+S).normalize(),s[3].setComponents(c-a,u-h,x-m,w-S).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,u-d,x-g,w-M).normalize();else if(s[4].setComponents(c-l,u-d,x-g,w-M).normalize(),e===Si)s[5].setComponents(c+l,u+d,x+g,w+M).normalize();else if(e===mo)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(t){Er.center.set(0,0,0);let e=n1.distanceTo(t.center);return Er.radius=.7071067811865476+e,Er.applyMatrix4(t.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Il.x=s.normal.x>0?t.max.x:t.min.x,Il.y=s.normal.y>0?t.max.y:t.min.y,Il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new Se,ec=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xs),n[s].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var yo=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nc=new G,ic=new G,ap=new Se,jo=new _o,Pl=new os,kf=new G,lp=new G,sc=class extends Oe{constructor(t=new Ee,e=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)nc.fromBufferAttribute(e,s-1),ic.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=nc.distanceTo(ic);t.setAttribute("lineDistance",new fe(n,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,t.ray.intersectsSphere(Pl)===!1)return;ap.copy(s).invert(),jo.copy(t.ray).applyMatrix4(ap);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,g=p-1;m<g;m+=c){let x=f.getX(m),y=f.getX(m+1),S=Ll(this,t,jo,l,x,y,m);S&&e.push(S)}if(this.isLineLoop){let m=f.getX(p-1),g=f.getX(u),x=Ll(this,t,jo,l,m,g,p-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,g=p-1;m<g;m+=c){let x=Ll(this,t,jo,l,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=Ll(this,t,jo,l,p-1,u,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ll(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(nc.fromBufferAttribute(a,s),ic.fromBufferAttribute(a,r),e.distanceSqToSegment(nc,ic,kf,lp)>n)return;kf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kf);if(!(c<t.near||c>t.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new G,hp=new G,Rr=class extends sc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cp.fromBufferAttribute(e,s),hp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(hp);t.setAttribute("lineDistance",new fe(n,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qs=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fp=new Se,Zf=new _o,Dl=new os,Nl=new G,Cr=class extends Oe{constructor(t=new Ee,e=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,t.ray.intersectsSphere(Dl)===!1)return;fp.copy(s).invert(),Zf.copy(t.ray).applyMatrix4(fp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,m=u;p<m;p++){let g=c.getX(p);Nl.fromBufferAttribute(h,g),up(Nl,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let p=d,m=u;p<m;p++)Nl.fromBufferAttribute(h,p),up(Nl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function up(i,t,e,n,s,r,o){let a=Zf.distanceSqToPoint(i);if(a<e){let l=new G;Zf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends bn{constructor(t=[],e=ws,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends bn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends bn{constructor(t,e,n=ci,s,r,o,a=nn,l=nn,c,f=es,h=1){if(f!==es&&f!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Oi{constructor(t,e=ci,n=ws,s,r,o=nn,a=nn,l,c=es){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ys=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(h,2));function p(m,g,x,y,S,M,w,b,v,_,A){let E=M/v,I=w/_,N=M/2,D=w/2,U=b/2,q=v+1,W=_+1,B=0,z=0,F=new G;for(let V=0;V<W;V++){let Q=V*I-D;for(let nt=0;nt<q;nt++){let ct=nt*E-N;F[m]=ct*y,F[g]=Q*S,F[x]=U,c.push(F.x,F.y,F.z),F[m]=0,F[g]=0,F[x]=b>0?1:-1,f.push(F.x,F.y,F.z),h.push(nt/v),h.push(1-V/_),B+=1}}for(let V=0;V<_;V++)for(let Q=0;Q<v;Q++){let nt=d+Q+q*V,ct=d+Q+q*(V+1),Y=d+(Q+1)+q*(V+1),k=d+(Q+1)+q*V;l.push(nt,ct,k),l.push(ct,Y,k),z+=6}a.addGroup(u,z,A),u+=z,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ma=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,f=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=n+h/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ga=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],p=0,m=[],g=n/2,x=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function y(){let M=new G,w=new G,b=0,v=(e-t)/n;for(let _=0;_<=r;_++){let A=[],E=_/r,I=E*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,U=D*l+a,q=Math.sin(U),W=Math.cos(U);w.x=I*q,w.y=-E*n+g,w.z=I*W,h.push(w.x,w.y,w.z),M.set(q,v,W).normalize(),d.push(M.x,M.y,M.z),u.push(D,1-E),A.push(p++)}m.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let E=m[A][_],I=m[A+1][_],N=m[A+1][_+1],D=m[A][_+1];(t>0||A!==0)&&(f.push(E,I,D),b+=3),(e>0||A!==r-1)&&(f.push(I,N,D),b+=3)}c.addGroup(x,b,0),x+=b}function S(M){let w=p,b=new vt,v=new G,_=0,A=M===!0?t:e,E=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*E,0),d.push(0,E,0),u.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let U=N/s*l+a,q=Math.cos(U),W=Math.sin(U);v.x=A*W,v.y=g*E,v.z=A*q,h.push(v.x,v.y,v.z),d.push(0,E,0),b.x=q*.5+.5,b.y=W*.5*E+.5,u.push(b.x,b.y),p++}for(let N=0;N<s;N++){let D=w+N,U=I+N;M===!0?f.push(U,U+1,D):f.push(U+1,U,D),_+=3}c.addGroup(x,_,M===!0?1:2),x+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new Se;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ve(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ve(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*h+this.aX,c=d*h+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends Mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+h)+(l-a)/h;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var dp=new G,pp=new G,Hf=new Iu,Gf=new Iu,Vf=new Iu,oc=class extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(pp.subVectors(s[0],s[1]).add(s[0]),c=pp);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=dp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Hf.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,p,m,g),Gf.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,p,m,g),Vf.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,p,m,g)}else this.curveType==="catmullrom"&&(Hf.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),Gf.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),Vf.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return n.set(Hf.calc(l),Gf.calc(l),Vf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function i1(i,t){let e=1-i;return e*e*t}function s1(i,t){return 2*(1-i)*i*t}function r1(i,t){return i*i*t}function ta(i,t,e,n){return i1(i,t)+s1(i,e)+r1(i,n)}function o1(i,t){let e=1-i;return e*e*e*t}function a1(i,t){let e=1-i;return 3*e*e*i*t}function l1(i,t){return 3*(1-i)*i*i*t}function c1(i,t){return i*i*i*t}function ea(i,t,e,n,s){return o1(i,t)+a1(i,e)+l1(i,n)+c1(i,s)}var xa=class extends ai{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(t,s.x,r.x,o.x,a.x),ea(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends ai{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(t,s.x,r.x,o.x,a.x),ea(t,s.y,r.y,o.y,a.y),ea(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends ai{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends ai{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends ai{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(t,s.x,r.x,o.x),ta(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends ai{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(t,s.x,r.x,o.x),ta(t,s.y,r.y,o.y),ta(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(mp(a,l.x,c.x,f.x,h.x),mp(a,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Jf=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:oc,CubicBezierCurve:xa,CubicBezierCurve3:ac,EllipseCurve:Mo,LineCurve:va,LineCurve3:lc,QuadraticBezierCurve:_a,QuadraticBezierCurve3:cc,SplineCurve:ya}),hc=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ma=class extends hc{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new va(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xa(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Mo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$s=class extends Ma{constructor(t){super(t),this.uuid=Ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}};function h1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=m1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,h=l;for(let d=e;d<s;d+=e){let u=i[d],p=i[d+1];u<a&&(a=u),p<l&&(l=p),u>f&&(f=u),p>h&&(h=p)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return ba(r,o,e,a,l,c,0),o}function hm(i,t,e,n,s){let r;if(s===T1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gp(o/n|0,i[o],i[o+1],r);return r&&bo(r,r.next)&&(wa(r),r=r.next),r}function Ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(bo(e,e.next)||en(e.prev,e,e.next)===0)){if(wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ba(i,t,e,n,s,r,o){if(!i)return;!o&&r&&y1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?u1(i,n,s,r):f1(i)){t.push(l.i,i.i,c.i),wa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=d1(Ir(i),t),ba(i,t,e,n,s,r,2)):o===2&&p1(i,t,e,n,s,r):ba(Ir(i),t,e,n,s,r,1);break}}}function f1(i){let t=i.prev,e=i,n=i.next;if(en(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=d&&p.y>=h&&p.y<=u&&Qo(s,a,r,l,o,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function u1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(f,h,d),m=Math.max(a,l,c),g=Math.max(f,h,d),x=Kf(u,p,t,e,n),y=Kf(m,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=y;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Qo(a,f,l,h,c,d,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=m&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Qo(a,f,l,h,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=m&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Qo(a,f,l,h,c,d,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=m&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Qo(a,f,l,h,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function d1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!bo(n,s)&&um(n,e,e.next,s)&&Sa(n,s)&&Sa(s,n)&&(t.push(n.i,e.i,s.i),wa(e),wa(e.next),e=i=s),e=e.next}while(e!==i);return Ir(e)}function p1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S1(o,a)){let l=dm(o,a);o=Ir(o,o.next),l=Ir(l,l.next),ba(o,t,e,n,s,r,0),ba(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function m1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=hm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(b1(c))}s.sort(g1);for(let r=0;r<s.length;r++)e=x1(s[r],e);return e}function g1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function x1(i,t){let e=v1(i,t);if(!e)return t;let n=dm(e,i);return Ir(n,n.next),Ir(e,e.next)}function v1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(bo(i,e))return e;do{if(bo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Sa(e,i)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&_1(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function _1(i,t){return en(i.prev,i,t.prev)<0&&en(t.next,i,i.next)<0}function y1(i,t,e,n){let s=i;do s.z===0&&(s.z=Kf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M1(s)}function M1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Kf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function b1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&fm(i,t,e,n,s,r,o,a)}function S1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!w1(i,t)&&(Sa(i,t)&&Sa(t,i)&&E1(i,t)&&(en(i.prev,i,t.prev)||en(i,t.prev,t))||bo(i,t)&&en(i.prev,i,i.next)>0&&en(t.prev,t,t.next)>0)}function en(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function bo(i,t){return i.x===t.x&&i.y===t.y}function um(i,t,e,n){let s=zl(en(i,t,e)),r=zl(en(i,t,n)),o=zl(en(e,n,i)),a=zl(en(e,n,t));return!!(s!==r&&o!==a||s===0&&Ul(i,e,t)||r===0&&Ul(i,n,t)||o===0&&Ul(e,i,n)||a===0&&Ul(e,t,n))}function Ul(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zl(i){return i>0?1:i<0?-1:0}function w1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&um(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Sa(i,t){return en(i.prev,i,i.next)<0?en(i,t,i.next)>=0&&en(i,i.prev,t)>=0:en(i,t,i.prev)<0||en(i,i.next,t)<0}function E1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dm(i,t){let e=jf(i.i,i.x,i.y),n=jf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gp(i,t,e,n){let s=jf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qf=class{static triangulate(t,e,n=2){return h1(t,e,n)}},zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xp(t),vp(n,t);let o=t.length;e.forEach(xp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vp(n,e[l]);let a=Qf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Pr=class i extends Ee{constructor(t=new $s([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:A1,S,M=!1,w,b,v,_;if(x){S=x.getSpacedPoints(f),M=!0,d=!1;let it=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(f,it),b=new G,v=new G,_=new G}d||(g=0,u=0,p=0,m=0);let A=a.extractPoints(c),E=A.shape,I=A.holes;!zi.isClockWise(E)&&(E=E.reverse());for(let it=0,gt=I.length;it<gt;it++){let mt=I[it];zi.isClockWise(mt)&&(I[it]=mt.reverse())}function D(it){let mt=10000000000000001e-36,bt=it[0];for(let pt=1;pt<=it.length;pt++){let Nt=pt%it.length,Pt=it[Nt],re=Pt.x-bt.x,$t=Pt.y-bt.y,le=re*re+$t*$t,H=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(bt.x),Math.abs(bt.y)),ze=mt*H*H;if(le<=ze){it.splice(Nt,1),pt--;continue}bt=Pt}}D(E),I.forEach(D);let U=I.length,q=E;for(let it=0;it<U;it++){let gt=I[it];E=E.concat(gt)}function W(it,gt,mt){return gt||ne("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(gt,mt)}let B=E.length;function z(it,gt,mt){let bt,pt,Nt,Pt=it.x-gt.x,re=it.y-gt.y,$t=mt.x-it.x,le=mt.y-it.y,H=Pt*Pt+re*re,ze=Pt*le-re*$t;if(Math.abs(ze)>Number.EPSILON){let oe=Math.sqrt(H),be=Math.sqrt($t*$t+le*le),_t=gt.x-re/oe,Fe=gt.y+Pt/oe,kt=mt.x-le/be,ee=mt.y+$t/be,L=((kt-_t)*le-(ee-Fe)*$t)/(Pt*le-re*$t);bt=_t+Pt*L-it.x,pt=Fe+re*L-it.y;let R=bt*bt+pt*pt;if(R<=2)return new vt(bt,pt);Nt=Math.sqrt(R/2)}else{let oe=!1;Pt>Number.EPSILON?$t>Number.EPSILON&&(oe=!0):Pt<-Number.EPSILON?$t<-Number.EPSILON&&(oe=!0):Math.sign(re)===Math.sign(le)&&(oe=!0),oe?(bt=-re,pt=Pt,Nt=Math.sqrt(H)):(bt=Pt,pt=re,Nt=Math.sqrt(H/2))}return new vt(bt/Nt,pt/Nt)}let F=[];for(let it=0,gt=q.length,mt=gt-1,bt=it+1;it<gt;it++,mt++,bt++)mt===gt&&(mt=0),bt===gt&&(bt=0),F[it]=z(q[it],q[mt],q[bt]);let V=[],Q,nt=F.concat();for(let it=0,gt=U;it<gt;it++){let mt=I[it];Q=[];for(let bt=0,pt=mt.length,Nt=pt-1,Pt=bt+1;bt<pt;bt++,Nt++,Pt++)Nt===pt&&(Nt=0),Pt===pt&&(Pt=0),Q[bt]=z(mt[bt],mt[Nt],mt[Pt]);V.push(Q),nt=nt.concat(Q)}let ct;if(g===0)ct=zi.triangulateShape(q,I);else{let it=[],gt=[];for(let mt=0;mt<g;mt++){let bt=mt/g,pt=u*Math.cos(bt*Math.PI/2),Nt=p*Math.sin(bt*Math.PI/2)+m;for(let Pt=0,re=q.length;Pt<re;Pt++){let $t=W(q[Pt],F[Pt],Nt);ht($t.x,$t.y,-pt),bt===0&&it.push($t)}for(let Pt=0,re=U;Pt<re;Pt++){let $t=I[Pt];Q=V[Pt];let le=[];for(let H=0,ze=$t.length;H<ze;H++){let oe=W($t[H],Q[H],Nt);ht(oe.x,oe.y,-pt),bt===0&&le.push(oe)}bt===0&&gt.push(le)}}ct=zi.triangulateShape(it,gt)}let Y=ct.length,k=p+m;for(let it=0;it<B;it++){let gt=d?W(E[it],nt[it],k):E[it];M?(v.copy(w.normals[0]).multiplyScalar(gt.x),b.copy(w.binormals[0]).multiplyScalar(gt.y),_.copy(S[0]).add(v).add(b),ht(_.x,_.y,_.z)):ht(gt.x,gt.y,0)}for(let it=1;it<=f;it++)for(let gt=0;gt<B;gt++){let mt=d?W(E[gt],nt[gt],k):E[gt];M?(v.copy(w.normals[it]).multiplyScalar(mt.x),b.copy(w.binormals[it]).multiplyScalar(mt.y),_.copy(S[it]).add(v).add(b),ht(_.x,_.y,_.z)):ht(mt.x,mt.y,h/f*it)}for(let it=g-1;it>=0;it--){let gt=it/g,mt=u*Math.cos(gt*Math.PI/2),bt=p*Math.sin(gt*Math.PI/2)+m;for(let pt=0,Nt=q.length;pt<Nt;pt++){let Pt=W(q[pt],F[pt],bt);ht(Pt.x,Pt.y,h+mt)}for(let pt=0,Nt=I.length;pt<Nt;pt++){let Pt=I[pt];Q=V[pt];for(let re=0,$t=Pt.length;re<$t;re++){let le=W(Pt[re],Q[re],bt);M?ht(le.x,le.y+S[f-1].y,S[f-1].x+mt):ht(le.x,le.y,h+mt)}}}j(),ot();function j(){let it=s.length/3;if(d){let gt=0,mt=B*gt;for(let bt=0;bt<Y;bt++){let pt=ct[bt];Ct(pt[2]+mt,pt[1]+mt,pt[0]+mt)}gt=f+g*2,mt=B*gt;for(let bt=0;bt<Y;bt++){let pt=ct[bt];Ct(pt[0]+mt,pt[1]+mt,pt[2]+mt)}}else{for(let gt=0;gt<Y;gt++){let mt=ct[gt];Ct(mt[2],mt[1],mt[0])}for(let gt=0;gt<Y;gt++){let mt=ct[gt];Ct(mt[0]+B*f,mt[1]+B*f,mt[2]+B*f)}}n.addGroup(it,s.length/3-it,0)}function ot(){let it=s.length/3,gt=0;tt(q,gt),gt+=q.length;for(let mt=0,bt=I.length;mt<bt;mt++){let pt=I[mt];tt(pt,gt),gt+=pt.length}n.addGroup(it,s.length/3-it,1)}function tt(it,gt){let mt=it.length;for(;--mt>=0;){let bt=mt,pt=mt-1;pt<0&&(pt=it.length-1);for(let Nt=0,Pt=f+g*2;Nt<Pt;Nt++){let re=B*Nt,$t=B*(Nt+1),le=gt+bt+re,H=gt+pt+re,ze=gt+pt+$t,oe=gt+bt+$t;xt(le,H,ze,oe)}}}function ht(it,gt,mt){l.push(it),l.push(gt),l.push(mt)}function Ct(it,gt,mt){Wt(it),Wt(gt),Wt(mt);let bt=s.length/3,pt=y.generateTopUV(n,s,bt-3,bt-2,bt-1);Ot(pt[0]),Ot(pt[1]),Ot(pt[2])}function xt(it,gt,mt,bt){Wt(it),Wt(gt),Wt(bt),Wt(gt),Wt(mt),Wt(bt);let pt=s.length/3,Nt=y.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Ot(Nt[0]),Ot(Nt[1]),Ot(Nt[3]),Ot(Nt[1]),Ot(Nt[2]),Ot(Nt[3])}function Wt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Ot(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return R1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jf[s.type]().fromJSON(s)),new i(n,t.options)}},A1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],m=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-h),new vt(d,1-p),new vt(m,1-x)]:[new vt(a,1-l),new vt(f,1-h),new vt(u,1-p),new vt(g,1-x)]}};function R1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=t/a,d=e/l,u=[],p=[],m=[],g=[];for(let x=0;x<f;x++){let y=x*d-o;for(let S=0;S<c;S++){let M=S*h-r;p.push(M,-y,0),m.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let S=y+c*x,M=y+c*(x+1),w=y+1+c*(x+1),b=y+1+c*x;u.push(S,M,b),u.push(M,w,b)}this.setIndex(u),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(m,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Lr=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new G,d=new G,u=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let y=[],S=x/n,M=o+S*a,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),v=0;x===0&&o===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let A=_/e,E=s+A*r;h.x=-b*Math.cos(E),h.y=w,h.z=b*Math.sin(E),p.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),g.push(A+v,1-S),y.push(c++)}f.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let S=f[x][y+1],M=f[x][y],w=f[x+1][y],b=f[x+1][y+1];(x!==0||o>0)&&u.push(S,M,b),(x!==n-1||l<Math.PI)&&u.push(M,w,b)}this.setIndex(u),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(m,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_p(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let s in n)t[s]=n[s]}return t}function _p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function C1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var hh={clone:Br,merge:kn},I1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I1,this.fragmentShader=P1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=C1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fc=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ce=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},So=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function co(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qf,endingEnd:qf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yf:r=t,a=2*e-n;break;case $f:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yf:o=t,l=2*n-e;break;case $f:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,y=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,S=(-1-u)*g+(1.5+u)*m+.5*p,M=u*g-u*m;for(let w=0;w!==a;++w)r[w]=x*o[f+w]+y*o[c+w]+S*o[l+w]+M*o[h+w];return r}},pc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),h=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*f;return r}},mc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gc=class extends Zs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(s-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*m+o[l+g]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let m=o[c+p],g=o[l+p],x=u*d+p*2,y=h[x],S=h[x+1],M=t*d+p*2,w=f[M],b=f[M+1],v=D1(n,e,y,w,s);r[p]=pm(v,m,S,b,g)}return r}};function pm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function L1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function D1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=pm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=L1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=co(e,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:co(t.times,Array),values:co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fl(t.settings)&&(n.settings={inTangents:co(t.settings.inTangents,Array),outTangents:co(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Kl:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break;case Xf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Hl;case this.InterpolantFactoryMethodBezier:return Xf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fl(this.settings)&&(yp(this.settings.inTangents,t),yp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fl(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Kl;var Js=class extends li{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=na;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="color";var vc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};vc.prototype.ValueTypeName="number";var _c=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)is.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ea=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends li{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=na;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="vector";var Mc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new Mc,bc=class{constructor(t){this.manager=t!==void 0?t:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ta=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wf=new Se,bp=new G,Sp=new G,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(bp),Sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===mo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Wf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ol=new G,Bl=new is,ji=new G,Ra=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ol,Bl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ol,Bl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new G,wp=new vt,Ep=new vt,Bn=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(xf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,wp,Ep),e.subVectors(Ep,wp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tu=class extends Aa{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ra*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ca=class extends wo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Nr=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends Aa{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ho=-90,fo=1,Eo=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(ho,fo,t,e);s.layers=this.layers,this.add(s);let r=new Bn(ho,fo,t,e);r.layers=this.layers,this.add(r);let o=new Bn(ho,fo,t,e);o.layers=this.layers,this.add(o);let a=new Bn(ho,fo,t,e);a.layers=this.layers,this.add(a);let l=new Bn(ho,fo,t,e);l.layers=this.layers,this.add(l);let c=new Bn(ho,fo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sc=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lu="\\[\\]\\.:\\/",N1=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",U1="[^"+Lu.replace("\\.","")+"]",z1=/((?:WC+[\/:])*)/.source.replace("WC",Du),F1=/(WCOD+)?/.source.replace("WCOD",U1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),k1=new RegExp("^"+z1+F1+O1+B1+"$"),H1=["material","materials","bones","map"],kl=["__proto__","constructor","prototype"],nu=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(t){let e=k1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);H1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(kl.includes(n)||kl.includes(e.objectIndex)||kl.includes(s)||kl.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=nu;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Nu(i,t,e,n){let s=G1(n);switch(e){case Mu:return i*t;case Cc:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case Pc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case ki:return i*t*4/s.components*s.byteLength;case Lc:return i*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Dc:case Uc:return Math.max(i,8)*Math.max(t,8)/2;case Fc:case Oc:case kc:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bc:case Oa:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ih:case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G1(i){switch(i){case ti:case xu:return{byteLength:1,components:1};case Ao:case vu:case fi:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case ci:case Tc:case hi:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function W1(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,d=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let h=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,h);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let m=d[u],g=d[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){let g=d[p];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q1=`#ifdef USE_ALPHAHASH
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
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q1=`#ifdef USE_BATCHING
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
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ANISOTROPY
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
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Gx=`uniform sampler2D dfgLUT;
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
}`,Vx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tv=`#if defined( USE_POINTS_UV )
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
#endif`,ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`#ifdef USE_MORPHTARGETS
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
#endif`,av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dv=`#ifdef USE_NORMALMAP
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
#endif`,pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cv=`float getShadowMask() {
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
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`uniform float backgroundBlurriness;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Kv=`#if DEPTH_PACKING == 3200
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
}`,jv=`#define DISTANCE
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
}`,Qv=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,u_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,x_=`#define TOON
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
}`,v_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,b_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:X1,alphahash_pars_fragment:q1,alphamap_fragment:Y1,alphamap_pars_fragment:$1,alphatest_fragment:Z1,alphatest_pars_fragment:J1,aomap_fragment:K1,aomap_pars_fragment:j1,batching_pars_vertex:Q1,batching_vertex:tx,begin_vertex:ex,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:hx,color_pars_fragment:fx,color_pars_vertex:ux,color_vertex:dx,common:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:vx,emissivemap_pars_fragment:_x,colorspace_fragment:yx,colorspace_pars_fragment:Mx,envmap_fragment:bx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:zx,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Ux,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:kx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Vx,lights_fragment_maps:Wx,lights_fragment_end:Xx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:Kx,map_pars_fragment:jx,map_particle_fragment:Qx,map_particle_pars_fragment:tv,metalnessmap_fragment:ev,metalnessmap_pars_fragment:nv,morphinstance_vertex:iv,morphcolor_vertex:sv,morphnormal_vertex:rv,morphtarget_pars_vertex:ov,morphtarget_vertex:av,normal_fragment_begin:lv,normal_fragment_maps:cv,normal_pars_fragment:hv,normal_pars_vertex:fv,normal_vertex:uv,normalmap_pars_fragment:dv,clearcoat_normal_fragment_begin:pv,clearcoat_normal_fragment_maps:mv,clearcoat_pars_fragment:gv,iridescence_pars_fragment:xv,opaque_fragment:vv,packing:_v,premultiplied_alpha_fragment:yv,project_vertex:Mv,dithering_fragment:bv,dithering_pars_fragment:Sv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Ev,shadowmap_pars_fragment:Tv,shadowmap_pars_vertex:Av,shadowmap_vertex:Rv,shadowmask_pars_fragment:Cv,skinbase_vertex:Iv,skinning_pars_vertex:Pv,skinning_vertex:Lv,skinnormal_vertex:Dv,specularmap_fragment:Nv,specularmap_pars_fragment:Uv,tonemapping_fragment:zv,tonemapping_pars_fragment:Fv,transmission_fragment:Ov,transmission_pars_fragment:Bv,uv_pars_fragment:kv,uv_pars_vertex:Hv,uv_vertex:Gv,worldpos_vertex:Vv,background_vert:Wv,background_frag:Xv,backgroundCube_vert:qv,backgroundCube_frag:Yv,cube_vert:$v,cube_frag:Zv,depth_vert:Jv,depth_frag:Kv,distance_vert:jv,distance_frag:Qv,equirect_vert:t_,equirect_frag:e_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:o_,meshlambert_frag:a_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:h_,meshnormal_frag:f_,meshphong_vert:u_,meshphong_frag:d_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:v_,points_frag:__,shadow_vert:y_,shadow_frag:M_,sprite_vert:b_,sprite_frag:S_},Va=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ys(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:zr});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Es&&(e.minFilter=Mn),new Eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new Kt(new Ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ws||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ph(i,t,e){return new Va(i,{minFilter:Es,generateMipmaps:t,type:fi,colorSpace:Ws,depthBuffer:e})}function Po(i,t,e){return new rn({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Sn,blending:zr,depthTest:!1,depthWrite:!1})}function gm(i){return Po(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xm(i){return Po(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w_=256,vm=256,E_=512,Fu=class{constructor(t){this._cubeMapGenerator=new dh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ch(6/r),16),w_),a=Math.min(2*o,vm),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ph(o,!1,!1),n.texture.minFilter=Mn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=T_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ws||t.mapping===tr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ch(s),vm),E_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function T_(){return Po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},hs={basic:{uniforms:kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:kn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:kn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new zt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:kn([It.points,It.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:kn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:kn([It.common,It.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:kn([It.sprite,It.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:kn([It.common,It.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:kn([It.lights,It.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};hs.physical={uniforms:kn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var fh={r:0,b:0,g:0},A_=new Se,Om=new ce;Om.set(-1,0,0,0,1,0,0,0,1);function R_(i,t,e,n,s,r){let o=new zt(0),a=s===!0?0:1,l,c,f=null,h=0,d=null,u=new WeakMap,p=null;function m(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===ws||v===tr||v===La||v===Da)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,v=u.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(w,v));let _=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==_){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Fu(i)),v.renderTarget=p.fromTexture(b,_,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function x(w){let b=!1,v=m(w);v===null?S(o,a):v&&v.isColor&&(S(v,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,b){let v=m(b);v&&v.isCubeTexture?(c===void 0&&(c=new Kt(new Ys(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Br(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Om),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Le,(f!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Kt(new xn(2,2),new rn({name:"BackgroundMaterial",uniforms:Br(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(fh,Pu(i)),e.buffers.color.setClear(fh.r,fh.g,fh.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:x,addToRenderList:y,dispose:M}}function C_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,N,D,U,q){let W=!1,B=h(I,U,D,N);r!==B&&(r=B,c(r.object)),W=u(I,U,D,q),W&&p(I,U,D,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(I,N,D,U),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function h(I,N,D,U){let q=U.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let B=I.isInstancedMesh===!0?I.id:0,z=W[B];z===void 0&&(z={},W[B]=z);let F=z[D.id];F===void 0&&(F={},z[D.id]=F);let V=F[q];return V===void 0&&(V=d(l()),F[q]=V),V}function d(I){let N=[],D=[],U=[];for(let q=0;q<e;q++)N[q]=0,D[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:U,object:I,attributes:{},index:null}}function u(I,N,D,U){let q=r.attributes,W=N.attributes,B=0,z=D.getAttributes();for(let F in z)if(z[F].location>=0){let Q=q[F],nt=W[F];if(nt===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),Q===void 0||Q.attribute!==nt||nt&&Q.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(I,N,D,U){let q={},W=N.attributes,B=0,z=D.getAttributes();for(let F in z)if(z[F].location>=0){let Q=W[F];Q===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let nt={};nt.attribute=Q,Q&&Q.data&&(nt.data=Q.data),q[F]=nt,B++}r.attributes=q,r.attributesNum=B,r.index=U}function m(){let I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function g(I){x(I,0)}function x(I,N){let D=r.newAttributes,U=r.enabledAttributes,q=r.attributeDivisors;D[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),q[I]!==N&&(i.vertexAttribDivisor(I,N),q[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let D=0,U=N.length;D<U;D++)N[D]!==I[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function S(I,N,D,U,q,W,B){B===!0?i.vertexAttribIPointer(I,N,D,q,W):i.vertexAttribPointer(I,N,D,U,q,W)}function M(I,N,D,U){m();let q=U.attributes,W=D.getAttributes(),B=N.defaultAttributeValues;for(let z in W){let F=W[z];if(F.location>=0){let V=q[z];if(V===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let Q=V.normalized,nt=V.itemSize,ct=t.get(V);if(ct===void 0)continue;let Y=ct.buffer,k=ct.type,j=ct.bytesPerElement,ot=k===i.INT||k===i.UNSIGNED_INT||V.gpuType===Tc;if(V.isInterleavedBufferAttribute){let tt=V.data,ht=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Ct=V.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let xt=0;xt<F.locationSize;xt++)x(F.location+xt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<F.locationSize;xt++)g(F.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let xt=0;xt<F.locationSize;xt++)S(F.location+xt,nt/F.locationSize,k,Q,ht*j,(Ct+nt/F.locationSize*xt)*j,ot)}else{if(V.isInstancedBufferAttribute){for(let tt=0;tt<F.locationSize;tt++)x(F.location+tt,V.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let tt=0;tt<F.locationSize;tt++)g(F.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let tt=0;tt<F.locationSize;tt++)S(F.location+tt,nt/F.locationSize,k,Q,nt*j,nt/F.locationSize*tt*j,ot)}}else if(B!==void 0){let Q=B[z];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(F.location,Q);break;case 3:i.vertexAttrib3fv(F.location,Q);break;case 4:i.vertexAttrib4fv(F.location,Q);break;default:i.vertexAttrib1fv(F.location,Q)}}}}y()}function w(){A();for(let I in n){let N=n[I];for(let D in N){let U=N[D];for(let q in U){let W=U[q];for(let B in W)f(W[B].object),delete W[B];delete U[q]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let D in N){let U=N[D];for(let q in U){let W=U[q];for(let B in W)f(W[B].object),delete W[B];delete U[q]}}delete n[I.id]}function v(I){for(let N in n){let D=n[N];for(let U in D){let q=D[U];if(q[I.id]===void 0)continue;let W=q[I.id];for(let B in W)f(W[B].object),delete W[B];delete q[I.id]}}}function _(I){for(let N in n){let D=n[N],U=I.isInstancedMesh===!0?I.id:0,q=D[U];if(q!==void 0){for(let W in q){let B=q[W];for(let z in B)f(B[z].object),delete B[z];delete q[W]}delete D[U],Object.keys(D).length===0&&delete n[N]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function I_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function P_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ki&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let _=v===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ti&&v!==hi&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function L_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ui,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let y=r?0:n,S=y*4,M=x.clippingState||null;l.value=M,M=f(p,d,S,u);for(let w=0;w!==S;++w)M[w]=e[w];x.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,u,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let x=u+m*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,M=u;S!==m;++S,M+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var _m=256,D_=3,N_=20,Bm=256,km=16,U_=3,z_=new G,F_=new zt,Io=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=z_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(F_));let g=new Eo(n,s,f);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=m,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_m,ch(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===tr?this._setSize(t.image.length===0?_m:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ph(t,!1,!1),n=Math.log2(t)-D_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O_(),this._integrationMaterial=B_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/km);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-U_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function O_(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function B_(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:km}},`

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
	`)}function k_(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N_}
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
	`)}function H_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===La||u===Da)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let m=new Va(p.height);return m.fromEquirectangularTexture(i,d),t.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===La||u===Da,m=u===ws||u===tr;if(p||m){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Io(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||m&&y&&l(y)?(n===null&&(n=new Io(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function a(d,u){return u===La?d.mapping=ws:u===Da&&(d.mapping=tr),d}function l(d){let u=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function G_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function V_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function f(p){let m=p.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER)}function h(p){let m=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let y=m!==null?m.count:g.count-1,S=g.count>=65535?ha:ca,M=new S(Math.ceil(y/3)*6,1),w=M.array;if(m!==null){let v=m.array;x=m.version;for(let _=0,A=0;_<y;_+=3){let E=v[_+0],I=v[_+1],N=v[_+2];w[A++]=E,w[A++]=I,w[A++]=I,w[A++]=N,w[A++]=N,w[A++]=E}}else{x=g.version;for(let v=0,_=0;v<y;v+=3){let A=v+0,E=v+1,I=v+2;w[_++]=A,w[_++]=E,w[_++]=E,w[_++]=I,w[_++]=I,w[_++]=A}}M.version=x;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return r.get(p)}function u(){for(let p in s){let m=s[p].deref();m!==void 0&&l(m)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function W_(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,h*o,u),e.update(d,n,u))}function f(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,u);let m=0;for(let g=0;g<u;g++)m+=d[g];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function X_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q_(i,t,e){let n=new WeakMap,s=new qe;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==h){let A=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),m===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*h),v=new Tr(b,M,w,h);v.type=hi,v.needsUpdate=!0;let _=S*4;for(let E=0;E<h;E++){let I=g[E],N=x[E],D=y[E],U=M*w*4*E;for(let q=0;q<I.count;q++){let W=q*_;u===!0&&(s.fromBufferAttribute(I,q),b[U+W+0]=s.x,b[U+W+1]=s.y,b[U+W+2]=s.z,b[U+W+3]=0),p===!0&&(s.fromBufferAttribute(N,q),b[U+W+4]=s.x,b[U+W+5]=s.y,b[U+W+6]=s.z,b[U+W+7]=0),m===!0&&(s.fromBufferAttribute(D,q),b[U+W+8]=s.x,b[U+W+9]=s.y,b[U+W+10]=s.z,b[U+W+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new vt(M,w)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y_(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var $_={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[Pa]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function Z_(i,t,e,n,s,r){let o=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Ee;f.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Kt(f,h),u=new Nr(-1,1,1,-1,0,1),p=null,m=null,g=!1,x,y=null,S=[],M=!1,w=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let _=0;_<S.length;_++){let A=S[_];A.setSize&&A.setSize(b,v)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let v=o.width,_=o.height;S.length>0&&a===null&&(a=new Jn(v,_,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(v,_,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(E=>E.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Oi(v,_),r===!0&&(c.format=ls,c.type=Or)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(v,_),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,v){if(g||b.toneMapping===as&&S.length===0)return!1;if(y=v,v!==null){let _=v.width,A=v.height;(o.width!==_||o.height!==A)&&this.setSize(_,A)}return M===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=as,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,g=!0;let v=performance.now(),_=(v-w)/1e3;w=v;let A=o,E=a;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(b,E,A,_),N.needsSwap!==!1&&(A=E,E=E===a?l:a))}if(p!==b.outputColorSpace||m!==b.toneMapping){p=b.outputColorSpace,m=b.toneMapping,h.defines={},ye.getTransfer(p)===Le&&(h.defines.SRGB_TRANSFER="");let I=$_[m];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(y),b.render(d,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var Hm=new bn,Gm=new Oi(1,1),Vm=new da(1),Wm=new Tr,Xm=new tc,qm=new ua,ym=[],Mm=[],bm=new Float32Array(16),Sm=new Float32Array(9),wm=new Float32Array(4);function Lo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gh(i,t){let e=Mm[t];e===void 0&&(e=new Int32Array(t),Mm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function J_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;wm.set(n),i.uniformMatrix2fv(this.addr,!1,wm),En(e,n)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),En(e,n)}}function ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(wn(e,n))return;bm.set(n),i.uniformMatrix4fv(this.addr,!1,bm),En(e,n)}}function iy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function xh(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xh(Gm):r=Hm,e.setTexture2D(t||r,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xm,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xh(Vm):r=qm,e.setTextureCube(t||r,s)}function py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wm,s)}function my(i){switch(i){case 5126:return J_;case 35664:return K_;case 35665:return j_;case 35666:return Q_;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(i,t){i.uniform1fv(this.addr,t)}function xy(i,t){let e=Lo(t,this.size,2);i.uniform2fv(this.addr,e)}function vy(i,t){let e=Lo(t,this.size,3);i.uniform3fv(this.addr,e)}function _y(i,t){let e=Lo(t,this.size,4);i.uniform4fv(this.addr,e)}function yy(i,t){let e=Lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function My(i,t){let e=Lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function by(i,t){let e=Lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sy(i,t){i.uniform1iv(this.addr,t)}function wy(i,t){i.uniform2iv(this.addr,t)}function Ey(i,t){i.uniform3iv(this.addr,t)}function Ty(i,t){i.uniform4iv(this.addr,t)}function Ay(i,t){i.uniform1uiv(this.addr,t)}function Ry(i,t){i.uniform2uiv(this.addr,t)}function Cy(i,t){i.uniform3uiv(this.addr,t)}function Iy(i,t){i.uniform4uiv(this.addr,t)}function Py(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xh(Gm):o=Hm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ly(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xm,r[o])}function Dy(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xh(Vm):o=qm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ny(i,t,e){let n=this.cache,s=t.length,r=gh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wm,r[o])}function Uy(i){switch(i){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return _y;case 35674:return yy;case 35675:return My;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return wy;case 35668:case 35672:return Ey;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}var Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=my(e.type)}},Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function Em(i,t){i.seq.push(t),i.map[t.id]=t}function zy(i,t,e){let n=i.name,s=n.length;for(Uu.lastIndex=0;;){let r=Uu.exec(n),o=Uu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Em(e,c===void 0?new Ou(a,i,t):new Bu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new ku(a),Em(e,h)),e=h}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);zy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fy=37297,Oy=0;function By(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Am=new ce;function ky(i){ye._getMatrix(Am,ye.workingColorSpace,i);let t=`mat3( ${Am.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+By(i.getShaderSource(t),a)}else return r}function Hy(i,t){let e=ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gy={[cu]:"Linear",[hu]:"Reinhard",[fu]:"Cineon",[Pa]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[uu]:"Custom"};function Vy(i,t){let e=Gy[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uh=new G;function Wy(){ye.getLuminanceCoefficients(uh);let i=uh.x.toFixed(4),t=uh.y.toFixed(4),e=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function qy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ga(i){return i!==""}function Cm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace($y,Zy)}function Zy(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(i){return i.replace(Jy,Ky)}function Ky(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jy={[Ur]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function Qy(i){return jy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t2={[tr]:"ENVMAP_MODE_REFRACTION"};function e2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n2={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function i2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n2[i.combine]||"ENVMAP_BLENDING_NONE"}function s2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=e2(e),h=i2(e),d=Xy(e),u=qy(r),p=s.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ga).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(m=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?ge.tonemapping_pars_fragment:"",e.toneMapping!==as?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),Wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Hu(o),o=Cm(o,e),o=Im(o,e),a=Hu(a),a=Cm(a,e),a=Im(a,e),o=Pm(o),a=Pm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+m+o,S=x+g+a,M=Tm(s,s.VERTEX_SHADER,y),w=Tm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",U=I.trim(),q=N.trim(),W=D.trim(),B=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let F=Rm(s,M,"vertex"),V=Rm(s,w,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+F+`
`+V)}else U!==""?Qt("WebGLProgram: Program Info Log:",U):(q===""||W==="")&&(z=!1);z&&(E.diagnostics={runnable:B,programLog:U,vertexShader:{log:q,prefix:m},fragmentShader:{log:W,prefix:g}})}s.deleteShader(M),s.deleteShader(w),v=new Co(s,p),_=Yy(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,Fy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Oy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var r2=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=r2++,this.code=t,this.usedTimes=0}};function o2(i){return i===er||i===Oa||i===Ba}function a2(i,t,e,n,s,r){let o=new oa,a=new Gu,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,_,A,E,I,N){let D=E.fog,U=I.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||q,W),z=d[v.type],F=n.precision;v.precision!==null&&(F=n.getMaxPrecision(v.precision),F!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Q=V!==void 0?V.length:0,nt=0;U.morphAttributes.position!==void 0&&(nt=1),U.morphAttributes.normal!==void 0&&(nt=2),U.morphAttributes.color!==void 0&&(nt=3);let ct,Y,k,j;if(z){let Dt=hs[z];ct=Dt.vertexShader,Y=Dt.fragmentShader}else{ct=v.vertexShader,Y=v.fragmentShader;let Dt=a.getVertexShaderStage(v),me=a.getFragmentShaderStage(v);a.update(v,Dt,me),k=Dt.id,j=me.id}let ot=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ht=I.isInstancedMesh===!0,Ct=I.isBatchedMesh===!0,xt=!!v.map,Wt=!!v.matcap,Ot=!!B,it=Ot&&B.isPMREMTexture===!0,gt=!!v.aoMap,mt=!!v.lightMap,bt=!!v.bumpMap&&v.wireframe===!1,pt=!!v.normalMap,Nt=!!v.displacementMap,Pt=!!v.emissiveMap,re=!!v.metalnessMap,$t=!!v.roughnessMap,le=v.anisotropy>0,H=v.clearcoat>0,ze=v.diffuseRoughness>0,oe=v.dispersion>0,be=v.retroreflectivity>0,_t=v.iridescence>0,Fe=v.sheen>0,kt=v.transmission>0,ee=le&&!!v.anisotropyMap,L=H&&!!v.clearcoatMap,R=H&&!!v.clearcoatNormalMap,Z=H&&!!v.clearcoatRoughnessMap,ft=ze&&!!v.diffuseRoughnessMap,lt=_t&&!!v.iridescenceMap,St=_t&&!!v.iridescenceThicknessMap,Et=Fe&&!!v.sheenColorMap,rt=Fe&&!!v.sheenRoughnessMap,at=!!v.specularMap,wt=!!v.specularColorMap,Bt=!!v.specularIntensityMap,O=kt&&!!v.transmissionMap,st=kt&&!!v.thicknessMap,ut=!!v.gradientMap,Mt=!!v.alphaMap,Rt=v.alphaTest>0,Lt=!!v.alphaHash,ie=!!v.extensions,dt=as;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(dt=i.toneMapping);let pe=it?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Yt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:ct,fragmentShader:Y,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:Ct,batchingColor:Ct&&I._colorsTexture!==null,instancing:ht,instancingColor:ht&&I.instanceColor!==null,instancingMorph:ht&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xt,matcap:Wt,envMap:Ot,envMapMode:Ot&&B.mapping,envMapPMREM:it,envMapMaxLod:it?pe.length-1:null,envMapSize:it?pe[0].width:null,aoMap:gt,lightMap:mt,bumpMap:bt,normalMap:pt,displacementMap:Nt,emissiveMap:Pt,normalMapObjectSpace:pt&&v.normalMapType===Kp,normalMapTangentSpace:pt&&v.normalMapType===ka,packedNormalMap:pt&&v.normalMapType===ka&&o2(v.normalMap.format),metalnessMap:re,roughnessMap:$t,anisotropy:le,anisotropyMap:ee,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:ze,diffuseRoughnessMap:ft,dispersion:oe,retroreflection:be,iridescence:_t,iridescenceMap:lt,iridescenceThicknessMap:St,sheen:Fe,sheenColorMap:Et,sheenRoughnessMap:rt,specularMap:at,specularColorMap:wt,specularIntensityMap:Bt,transmission:kt,transmissionMap:O,thicknessMap:st,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Qs&&v.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Rt,alphaHash:Lt,combine:v.combine,mapUv:xt&&u(v.map.channel),aoMapUv:gt&&u(v.aoMap.channel),lightMapUv:mt&&u(v.lightMap.channel),bumpMapUv:bt&&u(v.bumpMap.channel),normalMapUv:pt&&u(v.normalMap.channel),displacementMapUv:Nt&&u(v.displacementMap.channel),emissiveMapUv:Pt&&u(v.emissiveMap.channel),metalnessMapUv:re&&u(v.metalnessMap.channel),roughnessMapUv:$t&&u(v.roughnessMap.channel),anisotropyMapUv:ee&&u(v.anisotropyMap.channel),clearcoatMapUv:L&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:St&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&u(v.sheenRoughnessMap.channel),specularMapUv:at&&u(v.specularMap.channel),specularColorMapUv:wt&&u(v.specularColorMap.channel),specularIntensityMapUv:Bt&&u(v.specularIntensityMap.channel),transmissionMapUv:O&&u(v.transmissionMap.channel),thicknessMapUv:st&&u(v.thicknessMap.channel),alphaMapUv:Mt&&u(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||le),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(xt||Mt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:tt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:nt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:xt&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Le,decodeVideoTextureEmissive:Pt&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function m(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)_.push(A),_.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(_,v),x(_,v)),_.push(v.customProgramCacheKey),_.join()}function g(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function x(v,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let _=d[v.type],A;if(_){let E=hs[_];A=hh.clone(E.uniforms)}else A=v.uniforms;return A}function S(v,_){let A=f.get(_);return A!==void 0?++A.usedTimes:(A=new s2(i,_,v,s),c.push(A),f.set(_,A)),A}function M(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function l2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,m,g,x){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:g,group:x},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=p,y.materialVariant=o(d),y.groupOrder=m,y.renderOrder=d.renderOrder,y.z=g,y.group=x),t++,y}function l(d,u,p,m,g,x,y){y.reversedDepth===!0&&(g=-g);let S=a(d,u,p,m,g,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,u,p,m,g,x){let y=a(d,u,p,m,g,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function f(d,u){e.length>1&&e.sort(d||c2),n.length>1&&n.sort(u||Dm),s.length>1&&s.sort(u||Dm)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function h2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nm,i.set(n,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function f2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new zt};break;case"SpotLight":e={position:new G,direction:new G,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function u2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var d2=0;function p2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m2(i){let t=new f2,e=u2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Se,o=new Se;function a(c){let f=0,h=0,d=0,u=0,p=0,m=0,g=0,x=0,y=0,S=0,M=0,w=0,b=0,v=0,_=0,A=0;c.sort(p2);for(let I=0,N=c.length;I<N;I++){let D=c[I],U=D.color,q=D.intensity,W=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===er?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=U.r*q,h+=U.g*q,d+=U.b*q;else if(D.isSunLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=B;let Q=F.getViewportCount();for(let nt=0;nt<Q;nt++)n.sunShadowMatrix[m+nt]=F.getMatrix(nt),n.sunShadowCascade[m+nt]=F._cascadeData[nt];m+=Q,p++}n.sun[u]=z,u++}else if(D.isDirectionalLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=z,g++}else if(D.isSpotLight){let z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(U).multiplyScalar(q),z.distance=W,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[y]=z;let F=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,F.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[y]=F.matrix,D.castShadow){let V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=B,v++}y++}else if(D.isRectAreaLight){let z=t.get(D);z.color.copy(U).multiplyScalar(q),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=z,S++}else if(D.isPointLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let F=D.shadow,V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=D.shadow.matrix,b++}n.point[x]=z,x++}else if(D.isHemisphereLight){let z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(q),z.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[M]=z,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==g||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==S||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==_)&&(n.sun.length=u,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,E.sunLength=u,E.directionalLength=g,E.pointLength=x,E.spotLength=y,E.rectAreaLength=S,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=_,n.version=d2++)}function l(c,f){let h=0,d=0,u=0,p=0,m=0,g=0,x=f.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),h++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Um(i){let t=new m2(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Um(i),t.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`,_2=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],y2=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],zm=new Se,Ha=new G,zu=new G;function M2(i,t,e){let n=new Xs,s=new vt,r=new vt,o=new qe,a=new So,l=new uc,c={},f=e.maxTextureSize,h={[js]:Sn,[Sn]:js,[dn]:dn},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:x2,fragmentShader:v2}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Kt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let x=this.type;this.render=function(b,v,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Rp&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(zr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(q=>q.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,q=b.length;U<q;U++){let W=b[U],B=W.shadow;if(B===void 0){Qt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();s.multiply(z),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/z.y),s.y=r.y*z.y,B.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=F,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===To){if(W.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Jn(s.x,s.y,{format:er,type:fi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Oi(s.x,s.y,hi),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=es,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=nn,B.map.depthTexture.magFilter=nn}else W.isPointLight?(B.map=new Va(s.x),B.map.depthTexture=new da(s.x,ci)):(B.map=new Jn(s.x,s.y),B.map.depthTexture=new Oi(s.x,s.y,ci)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=es,this.type===Ur?(B.map.depthTexture.compareFunction=F?Eu:wu,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=nn,B.map.depthTexture.magFilter=nn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,_);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:_.layers;for(let nt=0;nt<V;nt++){let ct=B.getCamera(nt);if(W.isPointLight){let Y=B.camera,k=B.matrix,j=W.distance||Y.far;j!==Y.far&&(Y.far=j,Y.updateProjectionMatrix()),Ha.setFromMatrixPosition(W.matrixWorld),Y.position.copy(Ha),zu.copy(Y.position),zu.add(_2[nt]),Y.up.copy(y2[nt]),Y.lookAt(zu),Y.updateMatrixWorld(),k.makeTranslation(-Ha.x,-Ha.y,-Ha.z),zm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zm,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(nt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(o)}n=B.getFrustum(nt),M(v,_,ct,W,Q,this.type)}B.isPointLightShadow!==!0&&this.type===To&&y(B,_),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(A,E,I)};function y(b,v){let _=t.update(m);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Jn(s.x,s.y,{format:er,type:fi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,_,d,m,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,_,u,m,null)}function S(b,v,_,A){let E=null,I=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=_.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=E.uuid,D=v.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let q=U[D];q===void 0&&(q=E.clone(),U[D]=q,v.addEventListener("dispose",w)),E=q}if(E.visible=v.visible,E.wireframe=v.wireframe,A===To?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:h[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=_}return E}function M(b,v,_,A,E,I){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===To)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let U=t.update(b),q=b.material;if(Array.isArray(q)){let W=U.groups;for(let B=0,z=W.length;B<z;B++){let F=W[B],V=q[F.materialIndex];if(V&&V.visible){let Q=S(b,V,A,I);b.onBeforeShadow(i,b,v,_,U,Q,F),i.renderBufferDirect(_,null,U,Q,b,F),b.onAfterShadow(i,b,v,_,U,Q,F)}}}else if(q.visible){let W=S(b,q,A,I);b.onBeforeShadow(i,b,v,_,U,W,null),i.renderBufferDirect(_,null,U,W,b,null),b.onAfterShadow(i,b,v,_,U,W,null)}}let D=b.children;for(let U=0,q=D.length;U<q;U++)M(D[U],v,_,A,E,I)}function w(b){b.target.removeEventListener("dispose",w);for(let _ in c){let A=c[_],E=b.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function b2(i,t){function e(){let O=!1,st=new qe,ut=null,Mt=new qe(0,0,0,0);return{setMask:function(Rt){ut!==Rt&&!O&&(i.colorMask(Rt,Rt,Rt,Rt),ut=Rt)},setLocked:function(Rt){O=Rt},setClear:function(Rt,Lt,ie,dt,pe){pe===!0&&(Rt*=dt,Lt*=dt,ie*=dt),st.set(Rt,Lt,ie,dt),Mt.equals(st)===!1&&(i.clearColor(Rt,Lt,ie,dt),Mt.copy(st))},reset:function(){O=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let O=!1,st=!1,ut=null,Mt=null,Rt=null;return{setReversed:function(Lt){if(st!==Lt){let ie=t.get("EXT_clip_control");Lt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),st=Lt;let dt=Rt;Rt=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function(Lt){Lt?tt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Lt){ut!==Lt&&!O&&(i.depthMask(Lt),ut=Lt)},setFunc:function(Lt){if(st&&(Lt=lm[Lt]),Mt!==Lt){switch(Lt){case Vl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case po:i.depthFunc(i.LEQUAL);break;case ql:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Lt}},setLocked:function(Lt){O=Lt},setClear:function(Lt){Rt!==Lt&&(Rt=Lt,st&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){O=!1,ut=null,Mt=null,Rt=null,st=!1}}}function s(){let O=!1,st=null,ut=null,Mt=null,Rt=null,Lt=null,ie=null,dt=null,pe=null;return{setTest:function(Yt){O||(Yt?tt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Yt){st!==Yt&&!O&&(i.stencilMask(Yt),st=Yt)},setFunc:function(Yt,Dt,me){(ut!==Yt||Mt!==Dt||Rt!==me)&&(i.stencilFunc(Yt,Dt,me),ut=Yt,Mt=Dt,Rt=me)},setOp:function(Yt,Dt,me){(Lt!==Yt||ie!==Dt||dt!==me)&&(i.stencilOp(Yt,Dt,me),Lt=Yt,ie=Dt,dt=me)},setLocked:function(Yt){O=Yt},setClear:function(Yt){pe!==Yt&&(i.clearStencil(Yt),pe=Yt)},reset:function(){O=!1,st=null,ut=null,Mt=null,Rt=null,Lt=null,ie=null,dt=null,pe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},h={},d={},u=new WeakMap,p=[],m=null,g=!1,x=null,y=null,S=null,M=null,w=null,b=null,v=null,_=new zt(0,0,0),A=0,E=!1,I=null,N=null,D=null,U=null,q=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=z>=2);let V=null,Q={},nt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Y=new qe().fromArray(nt),k=new qe().fromArray(ct);function j(O,st,ut,Mt){let Rt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(O,Lt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ut;ie++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(st+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Lt}let ot={};ot[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(po),pt(!1),Nt(su),tt(i.CULL_FACE),mt(zr);function tt(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function ht(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function Ct(O,st){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===st&&d[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),d[i.DRAW_FRAMEBUFFER]=st,d[i.READ_FRAMEBUFFER]=st,!0):d[O]===st?!1:(i.bindFramebuffer(O,st),d[O]=st,!0)}function xt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function Wt(O,st){let ut=p,Mt=!1;if(O){ut=u.get(st),ut===void 0&&(ut=[],u.set(st,ut));let Rt=O.textures;if(ut.length!==Rt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ie=Rt.length;Lt<ie;Lt++)ut[Lt]=i.COLOR_ATTACHMENT0+Lt;ut.length=Rt.length,Mt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ut)}function Ot(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let it={[Fr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};it[Lp]=i.MIN,it[Dp]=i.MAX;let gt={[Np]:i.ZERO,[Up]:i.ONE,[zp]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[Op]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(O,st,ut,Mt,Rt,Lt,ie,dt,pe,Yt){if(O===zr){g===!0&&(ht(i.BLEND),g=!1);return}if(g===!1&&(tt(i.BLEND),g=!0),O!==Cp){if(O!==x||Yt!==E){if((y!==Fr||w!==Fr)&&(i.blendEquation(i.FUNC_ADD),y=Fr,w=Fr),Yt)switch(O){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",O);break}else switch(O){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",O);break}S=null,M=null,b=null,v=null,_.set(0,0,0),A=0,x=O,E=Yt}return}Rt=Rt||st,Lt=Lt||ut,ie=ie||Mt,(st!==y||Rt!==w)&&(i.blendEquationSeparate(it[st],it[Rt]),y=st,w=Rt),(ut!==S||Mt!==M||Lt!==b||ie!==v)&&(i.blendFuncSeparate(gt[ut],gt[Mt],gt[Lt],gt[ie]),S=ut,M=Mt,b=Lt,v=ie),(dt.equals(_)===!1||pe!==A)&&(i.blendColor(dt.r,dt.g,dt.b,pe),_.copy(dt),A=pe),x=O,E=!1}function bt(O,st){O.side===dn?ht(i.CULL_FACE):tt(i.CULL_FACE);let ut=O.side===Sn;st&&(ut=!ut),pt(ut),O.blending===Qs&&O.transparent===!1?mt(zr):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Mt=O.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(O){I!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),I=O)}function Nt(O){O!==Tp?(tt(i.CULL_FACE),O!==N&&(O===su?i.cullFace(i.BACK):O===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),N=O}function Pt(O){O!==D&&(B&&i.lineWidth(O),D=O)}function re(O,st,ut){O?(tt(i.POLYGON_OFFSET_FILL),(U!==st||q!==ut)&&(U=st,q=ut,o.getReversed()&&(st=-st,ut=-ut),i.polygonOffset(st,ut))):ht(i.POLYGON_OFFSET_FILL)}function $t(O){O?tt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function le(O){O===void 0&&(O=i.TEXTURE0+W-1),V!==O&&(i.activeTexture(O),V=O)}function H(O,st,ut){ut===void 0&&(V===null?ut=i.TEXTURE0+W-1:ut=V);let Mt=Q[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},Q[ut]=Mt),(Mt.type!==O||Mt.texture!==st)&&(V!==ut&&(i.activeTexture(ut),V=ut),i.bindTexture(O,st||ot[O]),Mt.type=O,Mt.texture=st)}function ze(){let O=Q[V];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function _t(){try{i.texSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function L(){try{i.texStorage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function R(){try{i.texStorage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Z(){try{i.texImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function ft(){try{i.texImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function lt(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function St(O,st){h[O]!==st&&(i.pixelStorei(O,st),h[O]=st)}function Et(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function rt(O){k.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),k.copy(O))}function at(O,st){let ut=c.get(st);ut===void 0&&(ut=new WeakMap,c.set(st,ut));let Mt=ut.get(O);Mt===void 0&&(Mt=i.getUniformBlockIndex(st,O.name),i.uniformBlockBinding(st,Mt,Mt),ut.set(O,Mt))}function wt(O,st,ut){let Rt=c.get(st).get(O);l[Rt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,ut),l[Rt]=ut)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},V=null,Q={},d={},l={},u=new WeakMap,p=[],m=null,g=!1,x=null,y=null,S=null,M=null,w=null,b=null,v=null,_=new zt(0,0,0),A=0,E=!1,I=null,N=null,D=null,U=null,q=null,Y.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:ht,bindFramebuffer:Ct,getBoundFramebuffer:xt,drawBuffers:Wt,useProgram:Ot,setBlending:mt,setMaterial:bt,setFlipSided:pt,setCullFace:Nt,setLineWidth:Pt,setPolygonOffset:re,setScissorTest:$t,activeTexture:le,bindTexture:H,unbindTexture:ze,compressedTexImage2D:oe,compressedTexImage3D:be,texImage2D:Z,texImage3D:ft,pixelStorei:St,getParameter:lt,updateUBOMapping:at,uniformBlockBinding:wt,texStorage2D:L,texStorage3D:R,texSubImage2D:_t,texSubImage3D:Fe,compressedTexSubImage2D:kt,compressedTexSubImage3D:ee,scissor:Et,viewport:rt,reset:Bt}}function S2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,f=new WeakMap,h=new Set,d,u=new WeakMap,p=new Set,m=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,R){return g?new OffscreenCanvas(L,R):sa("canvas")}function y(L,R,Z){let ft=1,lt=ee(L);if((lt.width>Z||lt.height>Z)&&(ft=Z/Math.max(lt.width,lt.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let St=Math.floor(ft*lt.width),Et=Math.floor(ft*lt.height);d===void 0&&(d=x(St,Et));let rt=R?x(St,Et):d;return rt.width=St,rt.height=Et,rt.getContext("2d").drawImage(L,0,0,St,Et),Qt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+St+"x"+Et+")."),rt}else return"data"in L&&Qt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function S(L){return L.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,R,Z,ft,lt,St=!1){if(L!==null){if(i[L]!==void 0)return i[L];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Et;ft&&(Et=t.get("EXT_texture_norm16"),Et||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=R;if(R===i.RED&&(Z===i.FLOAT&&(rt=i.R32F),Z===i.HALF_FLOAT&&(rt=i.R16F),Z===i.UNSIGNED_BYTE&&(rt=i.R8),Z===i.UNSIGNED_SHORT&&Et&&(rt=Et.R16_EXT),Z===i.SHORT&&Et&&(rt=Et.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.R8UI),Z===i.UNSIGNED_SHORT&&(rt=i.R16UI),Z===i.UNSIGNED_INT&&(rt=i.R32UI),Z===i.BYTE&&(rt=i.R8I),Z===i.SHORT&&(rt=i.R16I),Z===i.INT&&(rt=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(rt=i.RG32F),Z===i.HALF_FLOAT&&(rt=i.RG16F),Z===i.UNSIGNED_BYTE&&(rt=i.RG8),Z===i.UNSIGNED_SHORT&&Et&&(rt=Et.RG16_EXT),Z===i.SHORT&&Et&&(rt=Et.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Z===i.UNSIGNED_INT&&(rt=i.RG32UI),Z===i.BYTE&&(rt=i.RG8I),Z===i.SHORT&&(rt=i.RG16I),Z===i.INT&&(rt=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Z===i.UNSIGNED_INT&&(rt=i.RGB32UI),Z===i.BYTE&&(rt=i.RGB8I),Z===i.SHORT&&(rt=i.RGB16I),Z===i.INT&&(rt=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Z===i.BYTE&&(rt=i.RGBA8I),Z===i.SHORT&&(rt=i.RGBA16I),Z===i.INT&&(rt=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_SHORT&&Et&&(rt=Et.RGB16_EXT),Z===i.SHORT&&Et&&(rt=Et.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),R===i.RGBA){let at=St?ia:ye.getTransfer(lt);Z===i.FLOAT&&(rt=i.RGBA32F),Z===i.HALF_FLOAT&&(rt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(rt=at===Le?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Et&&(rt=Et.RGBA16_EXT),Z===i.SHORT&&Et&&(rt=Et.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(L,R){let Z;return L?R===null||R===ci||R===Or?Z=i.DEPTH24_STENCIL8:R===hi?Z=i.DEPTH32F_STENCIL8:R===Ao&&(Z=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ci||R===Or?Z=i.DEPTH_COMPONENT24:R===hi?Z=i.DEPTH_COMPONENT32F:R===Ao&&(Z=i.DEPTH_COMPONENT16),Z}function _(L,R){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Mn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function A(L){let R=new WeakRef(L);n.get(L).__ref=R,p.add(R),m.register(L,R,R)}function E(L){let R=n.get(L).__ref;R!==void 0&&(p.delete(R),m.unregister(R))}function I(L){D(L.target)}function N(L){U(L.target)}function D(L){L.removeEventListener("dispose",I),E(L),W(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&h.delete(L)}function U(L){L.removeEventListener("dispose",N),E(L),z(L)}function q(){for(let L of p){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?U(R):D(R))}p.clear(),h.clear()}function W(L){let R=n.get(L);if(R.__webglInit===void 0)return;let Z=L.source,ft=u.get(Z);if(ft){let lt=ft[R.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&B(L),Object.keys(ft).length===0&&u.delete(Z)}n.remove(L)}function B(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let Z=L.source,ft=u.get(Z);delete ft[R.__cacheKey],o.memory.textures--}function z(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&D(Z),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(R.__webglFramebuffer[lt]))for(let St=0;St<R.__webglFramebuffer[lt].length;St++)i.deleteFramebuffer(R.__webglFramebuffer[lt][St]);else i.deleteFramebuffer(R.__webglFramebuffer[lt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[lt])}else{if(Array.isArray(R.__webglFramebuffer))for(let lt=0;lt<R.__webglFramebuffer.length;lt++)i.deleteFramebuffer(R.__webglFramebuffer[lt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let lt=0;lt<R.__webglColorRenderbuffer.length;lt++)R.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[lt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ft=L.textures;for(let lt=0,St=ft.length;lt<St;lt++){let Et=n.get(ft[lt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(ft[lt])}n.remove(L)}let F=0;function V(){F=0}function Q(){return F}function nt(L){F=L}function ct(){let L=F;return L>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function Y(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function k(L,R){let Z=n.get(L);if(L.isVideoTexture&&Fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let ft=L.image;if(ft===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Z,L,R);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function j(L,R){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,R);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function ot(L,R){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,R);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function tt(L,R){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){bt(Z,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let ht={[bs]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[Jl]:i.MIRRORED_REPEAT},Ct={[nn]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[gu]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Zp]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},xt={[Qp]:i.NEVER,[Tu]:i.ALWAYS,[tm]:i.LESS,[wu]:i.LEQUAL,[em]:i.EQUAL,[Eu]:i.GEQUAL,[nm]:i.GREATER,[im]:i.NOTEQUAL};function Wt(L,R){let Z=R.magFilter,ft=R.minFilter;if(R.type===hi&&R.format!==es&&R.format!==ls&&t.has("OES_texture_float_linear")===!1&&((Z!==nn||ft!==nn&&ft!==Ec)&&ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=nn,ft=ft!==nn&&ft!==Mn&&R.mipmaps.length>0?Ec:nn),i.texParameteri(L,i.TEXTURE_WRAP_S,ht[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ht[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ht[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ct[Z]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ct[ft]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,xt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===nn||R.minFilter!==gu&&R.minFilter!==Es||R.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ot(L,R){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",I),A(R));let ft=R.source,lt=u.get(ft);lt===void 0&&(lt={},u.set(ft,lt));let St=Y(R);if(St!==L.__cacheKey){lt[St]===void 0&&(lt[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),lt[St].usedTimes++;let Et=lt[L.__cacheKey];Et!==void 0&&(lt[L.__cacheKey].usedTimes--,Et.usedTimes===0&&B(R)),L.__cacheKey=St,L.__webglTexture=lt[St].texture}return Z}function it(L,R,Z){return Math.floor(Math.floor(L/Z)/R)}function gt(L,R,Z,ft){let St=L.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,ft,R.data);else{St.sort((Bt,O)=>Bt.start-O.start);let Et=0;for(let Bt=1;Bt<St.length;Bt++){let O=St[Et],st=St[Bt],ut=O.start+O.count,Mt=it(st.start,R.width,4),Rt=it(O.start,R.width,4);st.start<=ut+1&&Mt===Rt&&it(st.start+st.count-1,R.width,4)===Mt?O.count=Math.max(O.count,st.start+st.count-O.start):(++Et,St[Et]=st)}St.length=Et+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Bt=0,O=St.length;Bt<O;Bt++){let st=St[Bt],ut=Math.floor(st.start/4),Mt=Math.ceil(st.count/4),Rt=ut%R.width,Lt=Math.floor(ut/R.width),ie=Mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Lt,ie,dt,Z,ft,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function mt(L,R,Z){let ft=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ft=i.TEXTURE_3D);let lt=Ot(L,R),St=R.source;e.bindTexture(ft,L.__webglTexture,i.TEXTURE0+Z);let Et=n.get(St);if(St.version!==Et.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let dt=ye.getPrimaries(ye.workingColorSpace),pe=R.colorSpace===Ts?null:ye.getPrimaries(R.colorSpace),Yt=R.colorSpace===Ts||dt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let at=y(R.image,!1,s.maxTextureSize);at=kt(R,at);let wt=r.convert(R.format,R.colorSpace),Bt=r.convert(R.type),O=b(R.internalFormat,wt,Bt,R.normalized,R.colorSpace,R.isVideoTexture);Wt(ft,R);let st,ut=R.mipmaps,Mt=R.isVideoTexture!==!0,Rt=Et.__version===void 0||lt===!0,Lt=St.dataReady,ie=_(R,at);if(R.isDepthTexture)O=v(R.format===ls,R.type),Rt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,O,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,O,at.width,at.height,0,wt,Bt,null));else if(R.isDataTexture)if(ut.length>0){Mt&&Rt&&e.texStorage2D(i.TEXTURE_2D,ie,O,ut[0].width,ut[0].height);for(let dt=0,pe=ut.length;dt<pe;dt++)st=ut[dt],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,wt,Bt,st.data):e.texImage2D(i.TEXTURE_2D,dt,O,st.width,st.height,0,wt,Bt,st.data);R.generateMipmaps=!1}else Mt?(Rt&&e.texStorage2D(i.TEXTURE_2D,ie,O,at.width,at.height),Lt&&gt(R,at,wt,Bt)):e.texImage2D(i.TEXTURE_2D,0,O,at.width,at.height,0,wt,Bt,at.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Mt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,O,ut[0].width,ut[0].height,at.depth);for(let dt=0,pe=ut.length;dt<pe;dt++)if(st=ut[dt],R.format!==ki)if(wt!==null)if(Mt){if(Lt)if(R.layerUpdates.size>0){let Yt=Nu(st.width,st.height,R.format,R.type);for(let Dt of R.layerUpdates){let me=st.data.subarray(Dt*Yt/st.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Dt,st.width,st.height,1,wt,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,at.depth,wt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,O,st.width,st.height,at.depth,0,st.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,at.depth,wt,Bt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,O,st.width,st.height,at.depth,0,wt,Bt,st.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Mt&&Rt&&e.texStorage2D(i.TEXTURE_2D,ie,O,ut[0].width,ut[0].height);for(let dt=0,pe=ut.length;dt<pe;dt++)st=ut[dt],R.format!==ki?wt!==null?Mt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,wt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,O,st.width,st.height,0,st.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,wt,Bt,st.data):e.texImage2D(i.TEXTURE_2D,dt,O,st.width,st.height,0,wt,Bt,st.data)}else if(R.isDataArrayTexture)if(Mt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,O,at.width,at.height,at.depth),Lt)if(R.layerUpdates.size>0){let dt=Nu(at.width,at.height,R.format,R.type);for(let pe of R.layerUpdates){let Yt=at.data.subarray(pe*dt/at.data.BYTES_PER_ELEMENT,(pe+1)*dt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,at.width,at.height,1,wt,Bt,Yt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,wt,Bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,at.width,at.height,at.depth,0,wt,Bt,at.data);else if(R.isData3DTexture)Mt?(Rt&&e.texStorage3D(i.TEXTURE_3D,ie,O,at.width,at.height,at.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,wt,Bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,O,at.width,at.height,at.depth,0,wt,Bt,at.data);else if(R.isFramebufferTexture){if(Rt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ie,O,at.width,at.height);else{let dt=at.width,pe=at.height;for(let Yt=0;Yt<ie;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,O,dt,pe,0,wt,Bt,null),dt>>=1,pe>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==dt){dt.appendChild(at),h.add(R),dt.onpaint=me=>{let mn=me.changedElements;for(let Ci of h)mn.includes(Ci.image)&&(Ci.needsUpdate=!0)},dt.requestPaint();return}let pe;try{pe=dt.getElementImageDefaultSize(at)}catch(me){if(me.name!=="InvalidStateError")throw me;dt.requestPaint();return}let Yt=Math.ceil(pe.width),Dt=Math.ceil(pe.height);if(Yt===0||Dt===0)return;(Rt||L.__width!==Yt||L.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Yt,L.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Yt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(Mt&&Rt){let dt=ee(ut[0]);e.texStorage2D(i.TEXTURE_2D,ie,O,dt.width,dt.height)}for(let dt=0,pe=ut.length;dt<pe;dt++)st=ut[dt],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,wt,Bt,st):e.texImage2D(i.TEXTURE_2D,dt,O,wt,Bt,st);R.generateMipmaps=!1}else if(Mt){if(Rt){let dt=ee(at);e.texStorage2D(i.TEXTURE_2D,ie,O,dt.width,dt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Bt,at)}else e.texImage2D(i.TEXTURE_2D,0,O,wt,Bt,at);S(R)&&R.mipmapsAutoUpdate===!0&&M(ft),Et.__version=St.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function bt(L,R,Z){if(R.image.length!==6)return;let ft=Ot(L,R),lt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let St=n.get(lt);if(lt.version!==St.__version||ft===!0){e.activeTexture(i.TEXTURE0+Z);let Et=ye.getPrimaries(ye.workingColorSpace),rt=R.colorSpace===Ts?null:ye.getPrimaries(R.colorSpace),at=R.colorSpace===Ts||Et===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let wt=R.isCompressedTexture||R.image[0].isCompressedTexture,Bt=R.image[0]&&R.image[0].isDataTexture,O=[];for(let Dt=0;Dt<6;Dt++)!wt&&!Bt?O[Dt]=y(R.image[Dt],!0,s.maxCubemapSize):O[Dt]=Bt?R.image[Dt].image:R.image[Dt],O[Dt]=kt(R,O[Dt]);let st=O[0],ut=r.convert(R.format,R.colorSpace),Mt=r.convert(R.type),Rt=b(R.internalFormat,ut,Mt,R.normalized,R.colorSpace),Lt=R.isVideoTexture!==!0,ie=St.__version===void 0||ft===!0,dt=lt.dataReady,pe=_(R,st);Wt(i.TEXTURE_CUBE_MAP,R);let Yt;if(R.isDepthTexture){if(Rt=v(R.format===ls,R.type),ie)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,st.width,st.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Rt,st.width,st.height,0,ut,Mt,null)}else if(wt){Lt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Rt,st.width,st.height);for(let Dt=0;Dt<6;Dt++){Yt=O[Dt].mipmaps;for(let me=0;me<Yt.length;me++){let mn=Yt[me];R.format!==ki?ut!==null?Lt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,mn.width,mn.height,ut,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,Rt,mn.width,mn.height,0,mn.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,mn.width,mn.height,ut,Mt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,Rt,mn.width,mn.height,0,ut,Mt,mn.data)}}}else{if(Yt=R.mipmaps,Lt&&ie){Yt.length>0&&pe++;let Dt=ee(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Rt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Bt){Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,O[Dt].width,O[Dt].height,ut,Mt,O[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Rt,O[Dt].width,O[Dt].height,0,ut,Mt,O[Dt].data);for(let me=0;me<Yt.length;me++){let Ci=Yt[me].image[Dt].image;Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,Ci.width,Ci.height,ut,Mt,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,Rt,Ci.width,Ci.height,0,ut,Mt,Ci.data)}}else{Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ut,Mt,O[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Rt,ut,Mt,O[Dt]);for(let me=0;me<Yt.length;me++){let mn=Yt[me];Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,ut,Mt,mn.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,Rt,ut,Mt,mn.image[Dt])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),St.__version=lt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function pt(L,R,Z,ft,lt,St){let Et=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),at=b(Z.internalFormat,Et,rt,Z.normalized,Z.colorSpace),wt=n.get(R),Bt=n.get(Z);if(Bt.__renderTarget=R,!wt.__hasExternalTextures){let O=Math.max(1,R.width>>St),st=Math.max(1,R.height>>St);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,St,at,O,st,R.depth,0,Et,rt,null):e.texImage2D(lt,St,at,O,st,0,Et,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),_t(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,lt,Bt.__webglTexture,0,be(R)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,lt,Bt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(L,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let ft=R.depthTexture,lt=ft&&ft.isDepthTexture?ft.type:null,St=v(R.stencilBuffer,lt),Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),St,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),St,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,St,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,L)}else{let ft=R.textures;for(let lt=0;lt<ft.length;lt++){let St=ft[lt],Et=r.convert(St.format,St.colorSpace),rt=r.convert(St.type),at=b(St.internalFormat,Et,rt,St.normalized,St.colorSpace);_t(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),at,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),at,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,at,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(L,R,Z){let ft=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(R.depthTexture);lt.__renderTarget=R;let St=ft?R.depthTexture.image[0]:R.depthTexture.image;(!lt.__webglTexture||St.width!==R.width||St.height!==R.height)&&(St.width=R.width,St.height=R.height,R.depthTexture.needsUpdate=!0),ft?tt(R.depthTexture,0):k(R.depthTexture,0);let Et=lt.__webglTexture,rt=be(R),at=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,wt=R.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===es)_t(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,at,Et,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,at,Et,0);else if(R.depthTexture.format===ls)_t(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,at,Et,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,at,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(L){let R=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let ft=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ft){let lt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ft.removeEventListener("dispose",lt)};ft.addEventListener("dispose",lt),R.__depthDisposeCallback=lt}R.__boundDepthTexture=ft}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let ft=0;ft<6;ft++)Pt(R.__webglFramebuffer[ft],L,ft);else L.texture.mipmaps.length>0?Pt(R.__webglFramebuffer[0],L,0):Pt(R.__webglFramebuffer,L,0);else if(Z){R.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ft]),R.__webglDepthbuffer[ft]===void 0)R.__webglDepthbuffer[ft]=i.createRenderbuffer(),Nt(R.__webglDepthbuffer[ft],L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,St)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Nt(R.__webglDepthbuffer,L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(L,R,Z){let ft=n.get(L);R!==void 0&&pt(ft.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&re(L)}function le(L){let R=L.texture,Z=n.get(L),ft=n.get(R);L.addEventListener("dispose",N),A(L);let lt=L.textures,St=L.isWebGLCubeRenderTarget===!0,Et=lt.length>1;if(Et||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=R.version,o.memory.textures++),St){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let at=0;at<R.mipmaps.length;at++)Z.__webglFramebuffer[rt][at]=i.createFramebuffer()}else Z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<R.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Et)for(let rt=0,at=lt.length;rt<at;rt++){let wt=n.get(lt[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&_t(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<lt.length;rt++){let at=lt[rt];Z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let wt=r.convert(at.format,at.colorSpace),Bt=r.convert(at.type),O=b(at.internalFormat,wt,Bt,at.normalized,at.colorSpace,L.isXRRenderTarget===!0),st=be(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,O,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,R);for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)pt(Z.__webglFramebuffer[rt][at],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else pt(Z.__webglFramebuffer[rt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let rt=0,at=lt.length;rt<at;rt++){let wt=lt[rt],Bt=n.get(wt),O=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Bt.__webglTexture),Wt(O,wt),pt(Z.__webglFramebuffer,L,wt,i.COLOR_ATTACHMENT0+rt,O,0),S(wt)&&M(O)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ft.__webglTexture),Wt(rt,R),R.mipmaps.length>0)for(let at=0;at<R.mipmaps.length;at++)pt(Z.__webglFramebuffer[at],L,R,i.COLOR_ATTACHMENT0,rt,at);else pt(Z.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,rt,0);S(R)?M(rt):R.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&re(L)}function H(L){let R=L.textures;for(let Z=0,ft=R.length;Z<ft;Z++){let lt=R[Z];if(S(lt)&&lt.mipmapsAutoUpdate===!0){let St=w(L),Et=n.get(lt).__webglTexture;e.bindTexture(St,Et),M(St),e.unbindTexture()}}}let ze=[];function oe(L){if(L.samples>0){if(_t(L)===!1){let R=L.textures,Z=L.width,ft=L.height,lt=i.COLOR_BUFFER_BIT,St=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(L),rt=R.length>1;if(rt)for(let wt=0;wt<R.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<R.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let Bt=n.get(R[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,Z,ft,0,0,Z,ft,lt,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ze.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<R.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let Bt=n.get(R[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function be(L){return Math.min(s.maxSamples,L.samples)}function _t(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Fe(L){let R=o.render.frame;f.get(L)!==R&&(f.set(L,R),L.update())}function kt(L,R){let Z=L.colorSpace,ft=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Ws&&Z!==Ts&&(ye.getTransfer(Z)===Le?(ft!==ki||lt!==ti)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Z)),R}function ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=V,this.getTextureUnits=Q,this.setTextureUnits=nt,this.setTexture2D=k,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=tt,this.rebindTextures=$t,this.setupRenderTarget=le,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=_t,this.dispose=q}function w2(i,t){function e(n,s=Ts){let r,o=ye.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===vu)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===bu)return i.RGB;if(n===ki)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===er)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===za||n===Fa)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dc||n===Nc||n===Uc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===Oc||n===Bc||n===kc||n===Hc||n===Oa||n===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fc||n===Oc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kc)return r.COMPRESSED_R11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ih||n===sh||n===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ih)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===ah||n===Ba||n===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var E2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T2=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:E2,fragmentShader:T2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,d=null,u=null,p=null,m=typeof XRWebGLBinding<"u",g=new Wu,x={},y=e.getContextAttributes(),S=null,M=null,w=[],b=[],v=new vt,_=null,A=null,E=new Bn;E.viewport=new qe;let I=new Bn;I.viewport=new qe;let N=[E,I],D=new Sc,U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let k=w[Y];return k===void 0&&(k=new vo,w[Y]=k),k.getTargetRaySpace()},this.getControllerGrip=function(Y){let k=w[Y];return k===void 0&&(k=new vo,w[Y]=k),k.getGripSpace()},this.getHand=function(Y){let k=w[Y];return k===void 0&&(k=new vo,w[Y]=k),k.getHandSpace()};function W(Y){let k=b.indexOf(Y.inputSource);if(k===-1)return;let j=w[k];j!==void 0&&(j.update(Y.inputSource,Y.frame,c||o),j.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<w.length;Y++){let k=b[Y];k!==null&&(b[Y]=null,w[Y].disconnect(k))}U=null,q=null,g.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(S),u=null,d=null,h=null,s=null,M=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ot=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=y.stencil?ls:es,ot=y.stencil?Or:ci);let ht={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Jn(d.textureWidth,d.textureHeight,{format:ki,type:ti,depthTexture:new Oi(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Jn(u.framebufferWidth,u.framebufferHeight,{format:ki,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let k=0;k<Y.removed.length;k++){let j=Y.removed[k],ot=b.indexOf(j);ot>=0&&(b[ot]=null,w[ot].disconnect(j))}for(let k=0;k<Y.added.length;k++){let j=Y.added[k],ot=b.indexOf(j);if(ot===-1){for(let ht=0;ht<w.length;ht++)if(ht>=b.length){b.push(j),ot=ht;break}else if(b[ht]===null){b[ht]=j,ot=ht;break}if(ot===-1)break}let tt=w[ot];tt&&tt.connect(j)}}function F(Y,k){k===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(k.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let k=Y.near,j=Y.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(j=g.depthFar)),D.near=I.near=E.near=k,D.far=I.far=E.far=j,(U!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,q=D.far),D.layers.mask=Y.layers.mask|6,E.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let ot=Y.parent,tt=D.cameras;F(D,ot);for(let ht=0;ht<tt.length;ht++)F(tt[ht],ot);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,D,ot)};function V(Y,k,j){j===null?Y.matrix.copy(k.matrixWorld):(Y.matrix.copy(j.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(k.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(k.projectionMatrix),Y.projectionMatrixInverse.copy(k.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ra*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return x[Y]};let Q=null;function nt(Y,k){if(f=k.getViewerPose(c||o),p=k,f!==null){let j=f.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let ot=!1;j.length!==D.cameras.length&&(D.cameras.length=0,ot=!0);for(let xt=0;xt<j.length;xt++){let Wt=j[xt],Ot=null;if(u!==null)Ot=u.getViewport(Wt);else{let gt=h.getViewSubImage(d,Wt);Ot=gt.viewport,xt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let it=N[xt];it===void 0&&(it=new Bn,it.layers.enable(xt),it.viewport=new qe,N[xt]=it),it.matrix.fromArray(Wt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Wt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),xt===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ot===!0&&D.cameras.push(it)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let xt=h.getDepthInformation(j[0]);xt&&xt.isValid&&xt.texture&&g.init(xt,s.renderState)}if(tt&&tt.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<j.length;xt++){let Wt=j[xt].camera;if(Wt){let Ot=x[Wt];Ot||(Ot=new pa,x[Wt]=Ot);let it=h.getCameraImage(Wt);Ot.sourceTexture=it}}}}for(let j=0;j<w.length;j++){let ot=b[j],tt=w[j];ot!==null&&tt!==void 0&&tt.update(ot,k,c||o)}Q&&Q(Y,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),p=null}let ct=new Fm;ct.setAnimationLoop(nt),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},A2=new Se,Ym=new ce;Ym.set(-1,0,0,0,1,0,0,0,1);function R2(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Pu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),f(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&u(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,y,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Sn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Sn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),S=y.envMap,M=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(A2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ym),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function f(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C2(i,t,e,n){let s={},r={};function o(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let S=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=M.length;b<v;b++){let _=M[b];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)f(_[A],b,A,w);else f(_,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,M,w){if(d(y,S,M,w)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let A=0;A<v.length;A++){let E=v[A],I=m(E,!0);h(E,y.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function h(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,w){let b=y.value,v=S+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let _=w[v],A=!1;for(let E=0;E<b.length;E++)u(b[E],_,E)===!0&&(A=!0);return A}return u(b,w,v)}function u(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let w=S[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,w=16;for(let v=0,_=S.length;v<_;v++){let A=Array.isArray(S[v])?S[v]:[S[v]];for(let E=0,I=A.length;E<I;E++){let N=A[E],D=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(S[v])||Array.isArray(N.value),q=M;for(let B=0,z=D.length;B<z;B++){let F=D[B],V=m(F,U),Q=M%w,nt=Q%V.boundary,ct=Q+nt;M+=nt,ct!==0&&w-ct<V.storage&&(M+=w-ct),B===0&&(q=M),M+=V.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-q)/Float32Array.BYTES_PER_ELEMENT),N.__offset=q}}let b=M%w;return b>0&&(M+=w-b),y.__size=M,y.__cache={},this}function m(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var I2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function P2(){return cs===null&&(cs=new fa(I2,16,16,er,fi),cs.name="DFG_LUT",cs.minFilter=Mn,cs.magFilter=Mn,cs.wrapS=Qi,cs.wrapT=Qi,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var mh=class{constructor(t={}){let{canvas:e=rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ti}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=u,g=new Set([Lc,Pc,Ic]),x=new Set([ti,ci,Ao,Or,Ac,Rc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,D=null,U=null,q=null;this._outputColorSpace=un;let W=0,B=0,z=null,F=-1,V=null,Q=new qe,nt=new qe,ct=null,Y=new zt(0),k=0,j=e.width,ot=e.height,tt=1,ht=null,Ct=null,xt=new qe(0,0,j,ot),Wt=new qe(0,0,j,ot),Ot=!1,it=new Xs,gt=new ec,mt=!1,bt=!1,pt=new Se,Nt=new G,Pt=new qe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function le(){return z===null?tt:1}let H=n;function ze(C,X){return e.getContext(C,X)}let oe,be,_t,Fe,kt,ee,L,R,Z,ft,lt,St,Et,rt,at,wt,Bt,O,st,ut,Mt,Rt,Lt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),H===null){let X="webgl2";if(H=ze(X,C),H===null)throw ze(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(C){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ne("WebGLRenderer: "+C.message),C}function ie(){oe=new G_(H),oe.init(),Mt=new w2(H,oe),be=new P_(H,oe,t,Mt),_t=new b2(H,oe),be.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),D=H.createFramebuffer(),U=H.createFramebuffer(),q=H.createFramebuffer(),Fe=new X_(H),kt=new l2,ee=new S2(H,oe,_t,kt,be,Mt,Fe),L=new H_(E),R=new W1(H),Rt=new C_(H,R),Z=new V_(H,R,Fe,Rt),ft=new Y_(H,Z,R,Rt,Fe),O=new q_(H,be,ee),at=new L_(kt),lt=new a2(E,L,oe,be,Rt,at),St=new R2(E,kt),Et=new h2,rt=new g2(oe),Bt=new R_(E,L,_t,ft,p,l),wt=new M2(E,ft,be),Lt=new C2(H,Fe,be,_t),st=new I_(H,oe,Fe),ut=new W_(H,oe,Fe),Fe.programs=lt.programs,E.capabilities=be,E.extensions=oe,E.properties=kt,E.renderLists=Et,E.shadowMap=wt,E.state=_t,E.info=Fe}m!==ti&&(A=new Z_(m,e.width,e.height,a,s,r));let dt=new Xu(E,H);this.xr=dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(C){C===void 0||C===tt||(tt=C,this.setSize(j,ot,!1))},this.getSize=function(C){return C.set(j,ot)},this.setSize=function(C,X,et=!0){if(dt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,ot=X,e.width=Math.floor(C*tt),e.height=Math.floor(X*tt),et===!0&&(e.style.width=C+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(j*tt,ot*tt).floor()},this.setDrawingBufferSize=function(C,X,et){j=C,ot=X,tt=et,e.width=Math.floor(C*et),e.height=Math.floor(X*et),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(m===ti){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(xt)},this.setViewport=function(C,X,et,J){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,X,et,J),_t.viewport(Q.copy(xt).multiplyScalar(le()).round())},this.getScissor=function(C){return C.copy(Wt)},this.setScissor=function(C,X,et,J){C.isVector4?Wt.set(C.x,C.y,C.z,C.w):Wt.set(C,X,et,J),_t.scissor(nt.copy(Wt).multiplyScalar(le()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(C){_t.setScissorTest(Ot=C)},this.setOpaqueSort=function(C){ht=C},this.setTransparentSort=function(C){Ct=C},this.getClearColor=function(C){return C.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,et=!0){let J=0;if(C){let K=!1;if(z!==null){let Tt=z.texture.format;K=g.has(Tt)}if(K){let Tt=z.texture.type,Ht=x.has(Tt),At=Bt.getClearColor(),Ut=Bt.getClearAlpha(),Zt=At.r,ae=At.g,_e=At.b;Ht?(y[0]=Zt,y[1]=ae,y[2]=_e,y[3]=Ut,H.clearBufferuiv(H.COLOR,0,y)):(S[0]=Zt,S[1]=ae,S[2]=_e,S[3]=Ut,H.clearBufferiv(H.COLOR,0,S))}else J|=H.COLOR_BUFFER_BIT}X&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),A!==null&&A.dispose(),Bt.dispose(),Et.dispose(),rt.dispose(),ee.dispose(),kt.dispose(),L.dispose(),ft.dispose(),Z.dispose(),Rt.dispose(),Lt.dispose(),lt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Id),dt.removeEventListener("sessionend",Pd),vr.stop()};function pe(C){C.preventDefault(),Ru("WebGLRenderer: Context Lost."),I=!0}function Yt(){Ru("WebGLRenderer: Context Restored."),I=!1;let C=Fe.autoReset,X=wt.enabled,et=wt.autoUpdate,J=wt.needsUpdate,K=wt.type;ie(),Fe.autoReset=C,wt.enabled=X,wt.autoUpdate=et,wt.needsUpdate=J,wt.type=K}function Dt(C){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){let X=C.target;X.removeEventListener("dispose",me),mn(X)}function mn(C){Ci(C),kt.remove(C)}function Ci(C){let X=kt.get(C).programs;X!==void 0&&(X.forEach(function(et){lt.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,et,J,K,Tt){X===null&&(X=re);let Ht=K.isMesh&&K.matrixWorld.determinantAffine()<0,At=Rg(C,X,et,J,K);_t.setMaterial(J,Ht);let Ut=et.index,Zt=1;if(J.wireframe===!0){if(Ut=Z.getWireframeAttribute(et),Ut===void 0)return;Zt=2}let ae=et.drawRange,_e=et.attributes.position,Xt=ae.start*Zt,xe=(ae.start+ae.count)*Zt;Tt!==null&&(Xt=Math.max(Xt,Tt.start*Zt),xe=Math.min(xe,(Tt.start+Tt.count)*Zt)),Ut!==null?(Xt=Math.max(Xt,0),xe=Math.min(xe,Ut.count)):_e!=null&&(Xt=Math.max(Xt,0),xe=Math.min(xe,_e.count));let ln=xe-Xt;if(ln<0||ln===1/0)return;Rt.setup(K,J,At,et,Ut);let Xe,Ge=st;if(Ut!==null&&(Xe=R.get(Ut),Ge=ut,Ge.setIndex(Xe)),K.isMesh)J.wireframe===!0?(_t.setLineWidth(J.wireframeLinewidth*le()),Ge.setMode(H.LINES)):Ge.setMode(H.TRIANGLES);else if(K.isLine){let Un=J.linewidth;Un===void 0&&(Un=1),_t.setLineWidth(Un*le()),K.isLineSegments?Ge.setMode(H.LINES):K.isLineLoop?Ge.setMode(H.LINE_LOOP):Ge.setMode(H.LINE_STRIP)}else K.isPoints?Ge.setMode(H.POINTS):K.isSprite&&Ge.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ge.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Un=K._multiDrawStarts,Gt=K._multiDrawCounts,Zn=K._multiDrawCount,Pe=Ut?R.get(Ut).bytesPerElement:1,_r=kt.get(J).currentProgram.getUniforms();for(let zn=0;zn<Zn;zn++)_r.setValue(H,"_gl_DrawID",zn),Ge.render(Un[zn]/Pe,Gt[zn])}else if(K.isInstancedMesh)Ge.renderInstances(Xt,ln,K.count);else if(et.isInstancedBufferGeometry){let Un=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Gt=Math.min(et.instanceCount,Un);Ge.renderInstances(Xt,ln,Gt)}else Ge.render(Xt,ln)};function Cd(C,X,et,J){N!==null&&C.isNodeMaterial&&N.setObject(J,C),mt===!0&&at.setState(C,et,!1),C.transparent===!0&&C.side===dn&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,Xo(C,X,J),C.side=js,C.needsUpdate=!0,Xo(C,X,J),C.side=dn):Xo(C,X,J)}this.compile=function(C,X,et=null){et===null&&(et=C),N!==null&&N.renderStart(C,X,et),b=rt.get(et),b.init(X),_.push(b),et.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),C!==et&&C.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),bt=this.localClippingEnabled,mt=at.init(this.clippingPlanes,bt),mt===!0&&at.setGlobalState(this.clippingPlanes,X),N!==null&&wt.render(b.state.shadowsArray,et,X);let J=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let Ht=0;Ht<Tt.length;Ht++){let At=Tt[Ht];Cd(At,et,X,K),J.add(At)}else Cd(Tt,et,X,K),J.add(Tt)}),b=_.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(C,X,et=null){let J=this.compile(C,X,et);return new Promise(K=>{function Tt(){if(J.forEach(function(Ht){let Ut=kt.get(Ht).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(Ht)}),J.size===0){K(C);return}setTimeout(Tt,10)}oe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let mf=null;function Tg(C){mf&&mf(C)}function Id(){vr.stop()}function Pd(){vr.start()}let vr=new Fm;vr.setAnimationLoop(Tg),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(C){mf=C,dt.setAnimationLoop(C),C===null?vr.stop():vr.start()},dt.addEventListener("sessionstart",Id),dt.addEventListener("sessionend",Pd),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(C,X);let et=dt.enabled===!0&&dt.isPresenting===!0,J=A!==null&&(z===null||et)&&A.begin(E,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(X),X=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,X,z),b=rt.get(C,_.length),b.init(X),b.state.textureUnits=ee.getTextureUnits(),_.push(b),pt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?gt.setFromArrayCamera(X):it.setFromProjectionMatrix(pt,Si,X.reversedDepth),bt=this.localClippingEnabled,mt=at.init(this.clippingPlanes,bt),w=Et.get(C,v.length),w.init(),v.push(w),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ht=E.xr.getDepthSensingMesh();Ht!==null&&gf(Ht,X,-1/0,E.sortObjects)}gf(C,X,0,E.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(ht,Ct),$t=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,$t&&Bt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),mt===!0&&at.beginShadows();let K=b.state.shadowsArray;if(wt.render(K,C,X),mt===!0&&at.endShadows(),(J&&A.hasRenderPass())===!1){let Ht=w.opaque,At=w.transmissive;if(b.setupLights(),X.isArrayCamera){let Ut=X.cameras;if(At.length>0)for(let Zt=0,ae=Ut.length;Zt<ae;Zt++){let _e=Ut[Zt];Dd(Ht,At,C,_e)}$t&&Bt.render(C);for(let Zt=0,ae=Ut.length;Zt<ae;Zt++){let _e=Ut[Zt];Ld(w,C,_e,_e.viewport)}}else At.length>0&&Dd(Ht,At,C,X),$t&&Bt.render(C),Ld(w,C,X)}z!==null&&B===0&&(ee.updateMultisampleRenderTarget(z),ee.updateRenderTargetMipmap(z)),J&&A.end(E),C.isScene===!0&&C.onAfterRender(E,C,X),Rt.resetDefaultState(),F=-1,V=null,_.pop(),_.length>0?(b=_[_.length-1],ee.setTextureUnits(b.state.textureUnits),mt===!0&&at.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,N!==null&&N.renderEnd()};function gf(C,X,et,J){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Ht=X.isArrayCamera?gt:it;if(!C.frustumCulled||C.intersectsFrustum(Ht)){J&&Pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);let At=ft.update(C),Ut=C.material;Ut.visible&&w.push(C,At,Ut,et,Pt.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let Ht=X.isArrayCamera?gt:it;if(!C.frustumCulled||C.intersectsFrustum(Ht)){let At=ft.update(C),Ut=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pt.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Pt.copy(At.boundingSphere.center)),Pt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Ut)){let Zt=At.groups;for(let ae=0,_e=Zt.length;ae<_e;ae++){let Xt=Zt[ae],xe=Ut[Xt.materialIndex];xe&&xe.visible&&w.push(C,At,xe,et,Pt.z,Xt,X)}}else Ut.visible&&w.push(C,At,Ut,et,Pt.z,null,X)}}}let Tt=C.children;for(let Ht=0,At=Tt.length;Ht<At;Ht++)gf(Tt[Ht],X,et,J)}function Ld(C,X,et,J){let{opaque:K,transmissive:Tt,transparent:Ht}=C;b.setupLightsView(et),mt===!0&&at.setGlobalState(E.clippingPlanes,et),J&&_t.viewport(Q.copy(J)),K.length>0&&al(K,X,et),Tt.length>0&&al(Tt,X,et),Ht.length>0&&al(Ht,X,et),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Dd(C,X,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Xt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new Jn(1,1,{generateMipmaps:!0,type:Xt?fi:ti,minFilter:Es,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Tt=b.state.transmissionRenderTarget[J.id],Ht=J.viewport||Q;Tt.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),Ut=E.getActiveCubeFace(),Zt=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(Y),k=E.getClearAlpha(),k<1&&E.setClearColor(16777215,.5),E.clear(),$t&&Bt.render(et);let ae=E.toneMapping;E.toneMapping=as;let _e=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),mt===!0&&at.setGlobalState(E.clippingPlanes,J),al(C,et,J),ee.updateMultisampleRenderTarget(Tt),ee.updateRenderTargetMipmap(Tt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let xe=0,ln=X.length;xe<ln;xe++){let Xe=X[xe],{object:Ge,geometry:Un,material:Gt,group:Zn}=Xe;if(Gt.side===dn&&Ge.layers.test(J.layers)){let Pe=Gt.side;Gt.side=Sn,Gt.needsUpdate=!0,Nd(Ge,et,J,Un,Gt,Zn),Gt.side=Pe,Gt.needsUpdate=!0,Xt=!0}}Xt===!0&&(ee.updateMultisampleRenderTarget(Tt),ee.updateRenderTargetMipmap(Tt))}E.setRenderTarget(At,Ut,Zt),E.setClearColor(Y,k),_e!==void 0&&(J.viewport=_e),E.toneMapping=ae}function al(C,X,et){let J=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Tt=C.length;K<Tt;K++){let Ht=C[K],{object:At,geometry:Ut,group:Zt}=Ht,ae=Ht.material;ae.allowOverride===!0&&J!==null&&(ae=J),At.layers.test(et.layers)&&Nd(At,X,et,Ut,ae,Zt)}}function Nd(C,X,et,J,K,Tt){N!==null&&K.isNodeMaterial&&N.setObject(C,K),C.onBeforeRender(E,X,et,J,K,Tt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(E,X,et,J,C,Tt),K.transparent===!0&&K.side===dn&&K.forceSinglePass===!1?(K.side=Sn,K.needsUpdate=!0,E.renderBufferDirect(et,X,J,K,C,Tt),K.side=js,K.needsUpdate=!0,E.renderBufferDirect(et,X,J,K,C,Tt),K.side=dn):E.renderBufferDirect(et,X,J,K,C,Tt),C.onAfterRender(E,X,et,J,K,Tt)}function Ud(C){let X=0;for(let et of C)et.texture!==null&&X++;return X}function Xo(C,X,et){X.isScene!==!0&&(X=re);let J=kt.get(C),K=b.state.lights,Tt=b.state.shadowsArray,Ht=K.state.version,At=lt.getParameters(C,K.state,Tt,X,et,b.state.lightProbeGridArray),Ut=lt.getProgramCacheKey(At),Zt=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let ae=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=L.get(C.envMap||J.environment,ae),J.envMapRotation=J.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",me),Zt=new Map,J.programs=Zt,J.programVariants=new Map);let _e=Zt.get(Ut);if(_e!==void 0){if(J.currentProgram===_e&&J.lightsStateVersion===Ht)return Fd(C,At),_e}else At.uniforms=lt.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,et,At),C.onBeforeCompile(At,E),_e=lt.acquireProgram(At,Ut),Zt.set(Ut,_e),J.uniforms=At.uniforms;let Xt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=at.uniform),Fd(C,At),J.needsLights=Ig(C),J.lightsStateVersion=Ht,J.needsLights&&(Xt.ambientLightColor.value=K.state.ambient,Xt.sunLights.value=K.state.sun,Xt.sunLightShadows.value=K.state.sunShadow,Xt.directionalLights.value=K.state.directional,Xt.directionalLightShadows.value=K.state.directionalShadow,Xt.spotLights.value=K.state.spot,Xt.spotLightShadows.value=K.state.spotShadow,Xt.rectAreaLights.value=K.state.rectArea,Xt.ltc_1.value=K.state.rectAreaLTC1,Xt.ltc_2.value=K.state.rectAreaLTC2,Xt.pointLights.value=K.state.point,Xt.pointLightShadows.value=K.state.pointShadow,Xt.hemisphereLights.value=K.state.hemi,Xt.sunShadowMatrix.value=K.state.sunShadowMatrix,Xt.sunShadowCascade.value=K.state.sunShadowCascade,Xt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xt.spotLightMatrix.value=K.state.spotLightMatrix,Xt.spotLightMap.value=K.state.spotLightMap,Xt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Ud(b.state.lightProbeGridArray),J.currentProgram=_e,J.uniformsList=null,_e}function Ag(C,X,et,J,K){let Tt=kt.get(C),Ht=Tt.currentProgram.id+","+J+","+K,At=Tt.programVariants.get(Ht);return At===void 0?(At=Xo(C,X,et),Tt.programVariants.set(Ht,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=J,Tt.toneMapping=K),At}function zd(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Co.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Fd(C,X){let et=kt.get(C);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function Rg(C,X,et,J,K){X.isScene!==!0&&(X=re),ee.resetTextureUnits();let Tt=X.fog,Ht=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,At=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ye.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Zt=L.get(J.envMap||Ht,Ut),ae=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,_e=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Xt=!!et.morphAttributes.position,xe=!!et.morphAttributes.normal,ln=!!et.morphAttributes.color,Xe=as;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Xe=E.toneMapping);let Ge=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Un=Ge!==void 0?Ge.length:0,Gt=kt.get(J),Zn=b.state.lights;if(mt===!0&&(bt===!0||C!==V)){let Ze=C===V&&J.id===F;at.setState(J,C,Ze)}let Pe=!1,_r=!1;J.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Zn.state.version||K.isBatchedMesh&&Gt.batching===!1||!K.isBatchedMesh&&Gt.batching===!0||K.isBatchedMesh&&Gt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Gt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Gt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Gt.instancingMorph===!1&&K.morphTexture!==null||Gt.envMap!==Zt||J.fog===!0&&Gt.fog!==Tt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==at.numPlanes||Gt.numIntersection!==at.numIntersection)||Gt.vertexAlphas!==ae||Gt.vertexTangents!==_e||Gt.morphTargets!==Xt||Gt.morphNormals!==xe||Gt.morphColors!==ln||Gt.morphTargetsCount!==Un||Gt.numLightProbeGrids!==Ud(b.state.lightProbeGridArray)?Pe=!0:(Gt.outputColorSpace!==At||Gt.toneMapping!==Xe)&&(_r=!0):(Pe=!0,Gt.__version=J.version);let zn=Gt.currentProgram;(Pe===!0||_r===!0)&&(zn=_r===!0?Ag(J,X,K,At,Xe):Xo(J,X,K),N&&J.isNodeMaterial&&N.onUpdateProgram(J,zn,Gt));let ll=!1,Bs=!1,yr=!1,we=zn.getUniforms(),Cn=Gt.uniforms;if(_t.useProgram(zn.program)&&(ll=!0,Bs=!0,yr=!0),J.id!==F&&(F=J.id,Bs=!0),ll||V!==C){_t.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(H,"projectionMatrix",C.projectionMatrix),we.setValue(H,"viewMatrix",C.matrixWorldInverse);let _n=we.map.cameraPosition;_n!==void 0&&_n.setValue(H,Nt.setFromMatrixPosition(C.matrixWorld)),be.logarithmicDepthBuffer&&we.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&we.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,Bs=!0,yr=!0)}if(Gt.needsLights&&(Zn.state.sunShadowMap.length>0&&we.setValue(H,"sunShadowMap",Zn.state.sunShadowMap,ee),Zn.state.directionalShadowMap.length>0&&we.setValue(H,"directionalShadowMap",Zn.state.directionalShadowMap,ee),Zn.state.spotShadowMap.length>0&&we.setValue(H,"spotShadowMap",Zn.state.spotShadowMap,ee),Zn.state.pointShadowMap.length>0&&we.setValue(H,"pointShadowMap",Zn.state.pointShadowMap,ee)),K.isSkinnedMesh){we.setOptional(H,K,"bindMatrix"),we.setOptional(H,K,"bindMatrixInverse");let Ze=K.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),we.setValue(H,"boneTexture",Ze.boneTexture,ee))}K.isBatchedMesh&&(we.setOptional(H,K,"batchingTexture"),we.setValue(H,"batchingTexture",K._matricesTexture,ee),we.setOptional(H,K,"batchingIdTexture"),we.setValue(H,"batchingIdTexture",K._indirectTexture,ee),we.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&we.setValue(H,"batchingColorTexture",K._colorsTexture,ee));let Ii=et.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&O.update(K,et,zn),(Bs||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,we.setValue(H,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(Cn.envMapIntensity.value=X.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=P2()),Bs){if(we.setValue(H,"toneMappingExposure",E.toneMappingExposure),Gt.needsLights&&Cg(Cn,yr),Tt&&J.fog===!0&&St.refreshFogUniforms(Cn,Tt),St.refreshMaterialUniforms(Cn,J,tt,ot,b.state.transmissionRenderTarget[C.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ze=M,_n=0;for(let Ji of b.state.lightProbeGridArray)Ji.texture!==null&&(Ze.textures[_n]=Ji.texture,Ze.min[_n]=Ji.boundingBox.min,Ze.max[_n]=Ji.boundingBox.max,Ze.resolution[_n]=Ji.resolution,Ze.intensity[_n]=Ji.intensity,_n++);for(let Ji in Ze)Ze[Ji].length=_n;Cn.probesSH.value=Ze.textures,Cn.probesMin.value=Ze.min,Cn.probesMax.value=Ze.max,Cn.probesResolution.value=Ze.resolution,Cn.probesIntensity.value=Ze.intensity}Co.upload(H,zd(Gt),Cn,ee)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Co.upload(H,zd(Gt),Cn,ee),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&we.setValue(H,"center",K.center),we.setValue(H,"modelViewMatrix",K.modelViewMatrix),we.setValue(H,"normalMatrix",K.normalMatrix),we.setValue(H,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Ze=J.uniformsGroups;for(let _n=0,Ji=Ze.length;_n<Ji;_n++){let Bd=Ze[_n];Lt.update(Bd,zn),Lt.bind(Bd,zn)}}return zn}function Cg(C,X){C.ambientLightColor.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Ig(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,X,et){let J=kt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),kt.get(C.texture).__webglTexture=X,kt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let et=kt.get(C);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,et=0){z=C,W=X,B=et;let J=null,K=!1,Tt=!1;if(C){let At=kt.get(C);if(At.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(H.FRAMEBUFFER,At.__webglFramebuffer),Q.copy(C.viewport),nt.copy(C.scissor),ct=C.scissorTest,_t.viewport(Q),_t.scissor(nt),_t.setScissorTest(ct),F=-1;return}else if(At.__webglFramebuffer===void 0)ee.setupRenderTarget(C);else if(At.__hasExternalTextures)ee.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ae=C.depthTexture;if(At.__boundDepthTexture!==ae){if(ae!==null&&kt.has(ae)&&(C.width!==ae.image.width||C.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(C)}}let Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Tt=!0);let Zt=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[X])?J=Zt[X][et]:J=Zt[X],K=!0):C.samples>0&&ee.useMultisampledRTT(C)===!1?J=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?J=Zt[et]:J=Zt,Q.copy(C.viewport),nt.copy(C.scissor),ct=C.scissorTest}else Q.copy(xt).multiplyScalar(tt).round(),nt.copy(Wt).multiplyScalar(tt).round(),ct=Ot;if(et!==0&&(J=D),_t.bindFramebuffer(H.FRAMEBUFFER,J)&&_t.drawBuffers(C,J),_t.viewport(Q),_t.scissor(nt),_t.setScissorTest(ct),K){let At=kt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,At.__webglTexture,et)}else if(Tt){let At=X;for(let Ut=0;Ut<C.textures.length;Ut++){let Zt=kt.get(C.textures[Ut]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ut,Zt.__webglTexture,et,At)}}else if(C!==null&&et!==0){let At=kt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,At.__webglTexture,et)}F=-1};function Od(C){let X=kt.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=be.textureFormatReadable(C.format),X.__typeReadable=be.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,et,J,K,Tt,Ht,At=0){if(!(C&&C.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Zt=_t.getBoundFramebuffer(H.READ_FRAMEBUFFER);_t.bindFramebuffer(H.READ_FRAMEBUFFER,Ut);try{let ae=C.textures[At],_e=ae.format,Xt=ae.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let xe=Od(ae);if(xe.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-J&&et>=0&&et<=C.height-K&&H.readPixels(X,et,J,K,Mt.convert(_e),Mt.convert(Xt),Tt)}finally{_t.bindFramebuffer(H.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,X,et,J,K,Tt,Ht,At=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(X>=0&&X<=C.width-J&&et>=0&&et<=C.height-K){let Zt=_t.getBoundFramebuffer(H.READ_FRAMEBUFFER);_t.bindFramebuffer(H.READ_FRAMEBUFFER,Ut);let ae=C.textures[At],_e=ae.format,Xt=ae.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let xe=Od(ae);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(X,et,J,K,Mt.convert(_e),Mt.convert(Xt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(H.READ_FRAMEBUFFER,Zt);let Xe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await am(H,Xe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ln),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ln),H.deleteSync(Xe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,et=0){let J=Math.pow(2,-et),K=Math.floor(C.image.width*J),Tt=Math.floor(C.image.height*J),Ht=X!==null?X.x:0,At=X!==null?X.y:0;ee.setTexture2D(C,0),_t.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,Ht,At,K,Tt),_t.unbindTexture()},this.copyTextureToTexture=function(C,X,et=null,J=null,K=0,Tt=0){let Ht,At,Ut,Zt,ae,_e,Xt,xe,ln,Xe=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(et!==null)Ht=et.max.x-et.min.x,At=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,ae=et.min.y,_e=et.isBox3?et.min.z:0;else{let we=Math.pow(2,-K);Ht=Math.floor(C.width*we),At=Math.floor(C.height*we),C.isDataArrayTexture?Ut=Xe.depth:C.isData3DTexture?Ut=Math.floor(Xe.depth*we):Ut=1,Zt=0,ae=0,_e=0}J!==null?(Xt=J.x,xe=J.y,ln=J.z):(Xt=0,xe=0,ln=0);let Ge=Mt.convert(X.format),Un=Mt.convert(X.type),Gt;X.isData3DTexture?(ee.setTexture3D(X,0),Gt=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ee.setTexture2DArray(X,0),Gt=H.TEXTURE_2D_ARRAY):(ee.setTexture2D(X,0),Gt=H.TEXTURE_2D),_t.activeTexture(H.TEXTURE0),_t.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),_t.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),_t.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Zn=_t.getParameter(H.UNPACK_ROW_LENGTH),Pe=_t.getParameter(H.UNPACK_IMAGE_HEIGHT),_r=_t.getParameter(H.UNPACK_SKIP_PIXELS),zn=_t.getParameter(H.UNPACK_SKIP_ROWS),ll=_t.getParameter(H.UNPACK_SKIP_IMAGES);_t.pixelStorei(H.UNPACK_ROW_LENGTH,Xe.width),_t.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xe.height),_t.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),_t.pixelStorei(H.UNPACK_SKIP_ROWS,ae),_t.pixelStorei(H.UNPACK_SKIP_IMAGES,_e);let Bs=C.isDataArrayTexture||C.isData3DTexture,yr=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let we=kt.get(C),Cn=kt.get(X),Ii=kt.get(we.__renderTarget),Ze=kt.get(Cn.__renderTarget);_t.bindFramebuffer(H.READ_FRAMEBUFFER,Ii.__webglFramebuffer),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let _n=0;_n<Ut;_n++)Bs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,K,_e+_n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.get(X).__webglTexture,Tt,ln+_n)),H.blitFramebuffer(Zt,ae,Zt+Ht,ae+At,Xt,xe,Xt+Ht,xe+At,H.DEPTH_BUFFER_BIT,H.NEAREST);_t.bindFramebuffer(H.READ_FRAMEBUFFER,null),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||kt.has(C)){let we=kt.get(C),Cn=kt.get(X);_t.bindFramebuffer(H.READ_FRAMEBUFFER,U),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,q);for(let Ii=0;Ii<Ut;Ii++)Bs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,we.__webglTexture,K,_e+Ii):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,K),yr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Cn.__webglTexture,Tt,ln+Ii):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Cn.__webglTexture,Tt),K!==0?H.blitFramebuffer(Zt,ae,Zt+Ht,ae+At,Xt,xe,Xt+Ht,xe+At,H.COLOR_BUFFER_BIT,H.NEAREST):yr?H.copyTexSubImage3D(Gt,Tt,Xt,xe,ln+Ii,Zt,ae,Ht,At):H.copyTexSubImage2D(Gt,Tt,Xt,xe,Zt,ae,Ht,At);_t.bindFramebuffer(H.READ_FRAMEBUFFER,null),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else yr?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Gt,Tt,Xt,xe,ln,Ht,At,Ut,Ge,Un,Xe.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Gt,Tt,Xt,xe,ln,Xe.width,Xe.height,Ut,Ge,Xe.data):H.texSubImage3D(Gt,Tt,Xt,xe,ln,Ht,At,Ut,Ge,Un,Xe):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Xt,xe,Ht,At,Ge,Un,Xe.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Xt,xe,Xe.width,Xe.height,Ge,Xe.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Xt,xe,Ht,At,Ge,Un,Xe);_t.pixelStorei(H.UNPACK_ROW_LENGTH,Zn),_t.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pe),_t.pixelStorei(H.UNPACK_SKIP_PIXELS,_r),_t.pixelStorei(H.UNPACK_SKIP_ROWS,zn),_t.pixelStorei(H.UNPACK_SKIP_IMAGES,ll),Tt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(Gt),_t.unbindTexture()},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&ee.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ee.setTextureCube(C,0):C.isData3DTexture?ee.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ee.setTexture2DArray(C,0):ee.setTexture2D(C,0),_t.unbindTexture()},this.resetState=function(){W=0,B=0,z=null,_t.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Jt={time:{value:0},night:{value:0},wet:{value:0},hor:{value:new zt},top:{value:new zt},sun:{value:new G(0,1,0)},sunc:{value:new zt}},vh=new zt,De={v:0},$m={},P=i=>$m[i]||(vh.set(i),$m[i]=[vh.r,vh.g,vh.b]);function Pn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var jt=class{constructor(t=!1,e=!1){this.p=[],this.n=[],this.c=[],this.f=t?[]:null,this.l=e?[]:null,this.i=[],this.lw=[0,0]}v(t,e,n,s,r,o,a,l=0,c=0,f=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.f&&this.f.push(l,c,f),this.l&&this.l.push(this.lw[0],this.lw[1]),this.p.length/3-1}quad(t,e,n,s,r,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],f=e[2]-t[2],h=s[0]-t[0],d=s[1]-t[1],u=s[2]-t[2];o=[c*u-f*d,f*h-l*u,l*d-c*h];let p=Math.hypot(...o)||1;o=o.map(m=>m/p)}let a=[t,e,n,s].map(l=>this.v(l[0],l[1],l[2],o[0],o[1],o[2],r));this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}box(t,e,n,s,r,o,a,l=0,c=1,f=1,h=!1){let d=Math.cos(l),u=Math.sin(l),p=s/2,m=o/2,g=(S,M,w)=>[t+S*d+w*u,M,n-S*u+w*d],x=[g(-p,e,-m),g(p,e,-m),g(p,e,m),g(-p,e,m)],y=[g(-p*c,e+r,-m*f),g(p*c,e+r,-m*f),g(p*c,e+r,m*f),g(-p*c,e+r,m*f)];for(let S=0;S<4;S++){let M=(S+1)%4;this.quad(x[M],x[S],y[S],y[M],a)}this.quad(y[3],y[2],y[1],y[0],a),h&&this.quad(x[0],x[1],x[2],x[3],a)}cyl(t,e,n,s,r,o,a=8,l="y",c=s,f=o){let h=[],d=l==="x";for(let u=0;u<=a;u++){let p=u/a*Math.PI*2,m=Math.cos(p),g=Math.sin(p);d?h.push(this.v(t,e+m*s,n+g*s,0,m,g,o),this.v(t+r,e+m*c,n+g*c,0,m,g,o)):h.push(this.v(t+g*s,e,n+m*s,g,0,m,o),this.v(t+g*c,e+r,n+m*c,g,0,m,o))}for(let u=0;u<a;u++){let p=u*2;this.i.push(h[p],h[p+2],h[p+1],h[p+1],h[p+2],h[p+3])}for(let u of d?[0,1]:[1]){let p=u?c:s;if(p<.01)continue;let m=d?[u?1:-1,0,0]:[0,1,0],g=d?this.v(t+u*r,e,n,...m,f):this.v(t,e+r,n,...m,f),x=[];for(let y=0;y<=a;y++){let S=y/a*Math.PI*2,M=Math.cos(S)*p,w=Math.sin(S)*p;x.push(d?this.v(t+u*r,e+M,n+w,...m,f):this.v(t+w,e+r,n+M,...m,f))}for(let y=0;y<a;y++)u?this.i.push(g,x[y],x[y+1]):this.i.push(g,x[y+1],x[y])}}ball(t,e,n,s,r,o,a,l=a,c=7,f=5,h=0,d=Math.random){let u=[],p=[];for(let m=0;m<=f;m++)for(let g=0;g<=c;g++)p.push(g===c?p[p.length-c]:1+(d()-.5)*h);for(let m=0;m<=f;m++){let g=m/f*Math.PI,x=Math.cos(g),y=Math.sin(g);for(let S=0;S<=c;S++){let M=S/c*Math.PI*2,w=p[m*(c+1)+S],b=(x+1)/2,v=[0,1,2].map(_=>l[_]+(a[_]-l[_])*b);u.push(this.v(t+Math.sin(M)*y*s*w,e+x*r*w,n+Math.cos(M)*y*o*w,Math.sin(M)*y,x,Math.cos(M)*y,v))}}for(let m=0;m<f;m++)for(let g=0;g<c;g++){let x=m*(c+1)+g,y=x+c+1;this.i.push(u[x],u[y],u[x+1],u[x+1],u[y],u[y+1])}}loft(t,e,n=!0){let s=t.map(([f,h])=>[...h.map(([d,u])=>[d,u,f]),...h.slice().reverse().map(([d,u])=>[-d,u,f])]),r=s[0].length,o=s.map(f=>f.map(()=>[0,0,0])),a=[];for(let f=0;f<s.length-1;f++)for(let h=0;h<r;h++){let d=(h+1)%r;a.push([[f,h],[f,d],[f+1,h]],[[f+1,h],[f,d],[f+1,d]])}let l=f=>s[f].reduce((h,d)=>h+d[1],0)/r;for(let f of a){let[h,d,u]=f.map(([S,M])=>s[S][M]),p=[0,1,2].map(S=>d[S]-h[S]),m=[0,1,2].map(S=>u[S]-h[S]),g=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]],x=l(f[0][0]);g[0]*(h[0]+d[0]+u[0])+g[1]*(h[1]+d[1]+u[1]-3*x)<0&&(g=g.map(S=>-S),f.reverse());for(let[S,M]of f)for(let w=0;w<3;w++)o[S][M][w]+=g[w]}let c=s.map((f,h)=>f.map((d,u)=>{let p=o[h][u],m=Math.hypot(...p)||1;return this.v(d[0],d[1],d[2],p[0]/m,p[1]/m,p[2]/m,e)}));for(let f of a)this.i.push(...f.map(([h,d])=>c[h][d]));if(n)for(let f of[0,s.length-1]){let h=[0,0,s[f][0][2]>s[s.length-1-f][0][2]?1:-1],d=s[f].map(u=>this.v(u[0],u[1],u[2],...h,e));for(let u=1;u<r-1;u++)h[2]>0?this.i.push(d[0],d[u],d[u+1]):this.i.push(d[0],d[u+1],d[u])}}geo(){let t=new Ee,e=(n,s,r)=>t.setAttribute(n,new Ve(new Float32Array(s),r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.f&&e("fuv",this.f,3),this.l&&e("limb",this.l,2),t.setIndex(this.p.length/3>65535?new Ve(new Uint32Array(this.i),1):new Ve(new Uint16Array(this.i),1)),t}},In={all:null,leaf:null,sky:null},L2={road:0,plaster:1,brick:2,shutter:3,ground:4,grass:5,stones:6,concrete:7};function nr(i,t,e=256,n=0,s=0,r=256,o=256){if(!In.all)return!1;let a=In.all.height/2,l=L2[t];i.save(),i.beginPath(),i.rect(n,s,r,o),i.clip();for(let c=s;c<s+o;c+=e)for(let f=n;f<n+r;f+=e)i.drawImage(In.all,l%4*a,(l>>2)*a,a,a,f,c,e,e);return i.restore(),!0}var cn='"Baloo 2","Noto Sans Devanagari",sans-serif';function Hn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n}function pi(i,t){let e=new Qn(i);return e.colorSpace=un,e.anisotropy=4,t&&(e.wrapS=e.wrapT=bs),e}function Qm(i,t){let e=new Uint8Array(i*i*4*t.length);t.forEach((s,r)=>{let o=Hn(i,i,f=>{f.fillStyle="#000",f.fillRect(0,0,i,i),f.scale(i/256,i/256)}),l=Hn(i,i,f=>{f.scale(i/256,i/256),s(f,o.getContext("2d"),Pn(r*77+5))}).getContext("2d").getImageData(0,0,i,i).data,c=o.getContext("2d").getImageData(0,0,i,i).data;for(let f=0;f<i;f++)for(let h=0;h<i;h++){let d=(f*i+h)*4,u=(r*i*i+(i-1-f)*i+h)*4;e[u]=l[d],e[u+1]=l[d+1],e[u+2]=l[d+2],e[u+3]=c[d]}});let n=new Tr(e,i,i,t.length);return n.colorSpace=un,n.wrapS=n.wrapT=bs,n.minFilter=Es,n.magFilter=Mn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var D2=`varying vec3 vW, vNw; uniform vec3 hor, top, sunD, sunc; uniform float night, wet;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec3 skyAt(vec3 r){ vec3 c = mix(hor, top, pow(clamp(r.y * 1.5, 0., 1.), .6)); float s = max(dot(r, sunD), 0.); return c + sunc * (pow(s, 40.) * .35 + pow(s, 500.) * 4.) * (1. - night) * step(0., sunD.y); }
`,t0=i=>{Object.assign(i.uniforms,{hor:Jt.hor,top:Jt.top,sunD:Jt.sun,sunc:Jt.sunc,night:Jt.night,wet:Jt.wet}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+D2)},e0="if (wet > .01) { vec3 V = normalize(cameraPosition - vW); float pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float t = time * 1.4; vec2 q = fract(vW.xz * .9) - .5; float id = h2(floor(vW.xz * .9)), rg = fract(t + id); float rr = sin((length(q) - rg * .5) * 40.) * exp(-14. * abs(length(q) - rg * .5)) * (1. - rg); vec3 N = normalize(vec3(rr * q.x * 1.2, 1., rr * q.y * 1.2)); float f = pow(1. - max(dot(N, V), 0.), 4.); totalEmissiveRadiance += skyAt(reflect(-V, N)) * (.03 + .8 * f) * mix(.28, 1., pd) * wet * (1. - night * .3); }";function $u(i){return De.v||(i.onBeforeCompile=t=>{t0(t),t.uniforms.time=Jt.time,t.fragmentShader=t.fragmentShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= (.8 + .4 * n2(vW.xz * .045)) * (.9 + .2 * n2(vW.xz * .31)) * mix(1., .62, wet);`).replace("#include <emissivemap_fragment>",e0)}),i}function Zu(i,t=!1,e=!1){let n=new Ce({vertexColors:!0});return n.customProgramCacheKey=()=>`city${De.v}${t?"w":"r"}${e?1:0}`,De.v?(n.onBeforeCompile=s=>{s.uniforms.night=Jt.night,s.uniforms.wet=Jt.wet,i&&(s.uniforms.tA={value:i}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`);let r=i?"tx = texture(tA, vec3(vF.xy, floor(vF.z + .5)));":t?"vec2 c = fract(vF.xy * 2.); float shop = step(9.5, vF.z), w = shop > .5 ? step(.08, c.x) * step(c.x, .92) * step(.05, vF.y) * step(vF.y, .68) : step(.25, c.x) * step(c.x, .72) * step(.32, c.y) * step(c.y, .74); tx = vec4(mix(vec3(.9), shop > .5 ? vec3(.14, .09, .06) : vec3(.1, .15, .19), w), w);":"float l = floor(vF.z + .5); tx = vec4(l < 3.5 ? vec3(.14) : l < 4.5 ? vec3(.42, .26, .19) : l < 5.5 ? vec3(.2, .17, .14) : l < 6.5 ? vec3(.32, .26, .08) : l < 7.5 ? vec3(.46, .44, .39) : vec3(.5), 0.);";s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${i?"uniform highp sampler2DArray tA; ":""}uniform float night, wet; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>",`{ ${r} } diffuseColor.rgb *= tx.rgb * mix(1., ${t?".85":".7"}, wet);`),t&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>","if (night > .01) { vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; totalEmissiveRadiance += mix(vec3(1., .8, .5) * .5, tx.rgb, .5) * tx.a * night * (.2 + 1.2 * step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5))); }"))},n):(n.onBeforeCompile=s=>{t0(s),s.uniforms.tA={value:i},s.uniforms.time=Jt.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray tA; uniform float time; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>","tx = texture(tA, vec3(vF.xy, floor(vF.z + .5))); diffuseColor.rgb *= tx.rgb; "+(t?"{ float g = n2(vec2(vW.x + vW.z, vW.y) * vec2(.55, .16)), g2 = n2(vec2(vW.x - vW.z, vW.y * .5) * 1.7); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .75, .67), smoothstep(.5, .95, g) * .55) * (.92 + .16 * g2) * mix(1., .8, wet); }":"diffuseColor.rgb *= (.84 + .32 * n2(vW.xz * .07)) * (.93 + .14 * n2(vW.xz * .8)) * mix(1., .5, wet);")).replace("#include <normal_fragment_maps>",t&&e?"{ vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition); float l = dot(tx.rgb, vec3(.33)); vec2 dl = vec2(dFdx(l), dFdy(l)) * .1 * (1. - smoothstep(25., 60., length(vViewPosition))); vec3 r1 = cross(dp2, normal), r2 = cross(normal, dp1); float dt = dot(dp1, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dl.x * r1 + dl.y * r2)); }":"").replace("#include <emissivemap_fragment>",t?`vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; float on = step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5));
        totalEmissiveRadiance += tx.rgb * tx.a * night * (.25 + 1.9 * on);
        if (vF.z < 7.5) { float gl = smoothstep(.8, .95, tx.a); if (gl > 0.) { vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(vNw)); R = normalize(R + (vec3(h2(cell), h2(cell + 3.), h2(cell + 5.)) - .5) * .07); vec3 c = R.y > 0. ? skyAt(R) : hor * vec3(.42, .36, .28); float f = .1 + .75 * pow(1. - max(dot(vNw, V), 0.), 3.); totalEmissiveRadiance += c * f * gl * (1. - night * .75); diffuseColor.rgb *= 1. - gl * f * .6; } }`:e0)},n)}var kr=(i,t,e,n,s=.12,r=3)=>{i.globalAlpha=s;for(let o=0;o<e;o++)i.fillStyle=n[o%n.length],i.fillRect(t()*256,t()*256,1+t()*r,1+t()*r);i.globalAlpha=1};function As(i,t,e="#f2ede2"){i.fillStyle=e,i.fillRect(0,0,256,256),In.all?(i.globalCompositeOperation="multiply",nr(i,"plaster"),i.globalCompositeOperation="source-over"):kr(i,t,500,["#fff","#b5a88f","#8d8371"],.1,5);for(let n=0;n<7;n++){let s=t()*256,r=i.createLinearGradient(0,0,0,200);r.addColorStop(0,"rgba(70,58,42,.13)"),r.addColorStop(1,"rgba(70,58,42,0)"),i.fillStyle=r,i.fillRect(s,0,4+t()*12,90+t()*110)}}function di(i,t,e,n,s,r,o={}){i.fillStyle="rgba(40,30,20,.35)",i.fillRect(e-3,n+r,s+10,7),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e-4,n-4,s+8,r+8);let a=i.createLinearGradient(e,n,e+s,n+r);if(a.addColorStop(0,"#2c3a44"),a.addColorStop(.5,"#5c7482"),a.addColorStop(1,"#22303a"),i.fillStyle=a,i.fillRect(e,n,s,r),o.curtain&&(i.fillStyle=o.curtain,i.globalAlpha=.65,i.fillRect(e,n,s*.33,r),i.globalAlpha=1),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e+s/2-1.5,n,3,r),o.grill!==!1){i.strokeStyle="#d9d3c6",i.lineWidth=1.2,i.beginPath();for(let l=1;l<6;l++)i.moveTo(e,n+r*l/6),i.lineTo(e+s,n+r*l/6);i.stroke()}o.chajja!==!1&&(i.fillStyle="#cfc6b4",i.fillRect(e-12,n-16,s+24,8),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(e-12,n-8,s+24,7)),t.fillStyle="#fff",t.fillRect(e,n,s,r)}function qu(i){i.fillStyle="#d6cdbb",i.fillRect(0,0,256,6),i.fillRect(0,128,256,6),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,6,256,4),i.fillRect(0,134,256,4)}function Zm(i,t,e){i.fillStyle="#e8e8e4",i.fillRect(t,e,26,17),i.fillStyle="#7d8080",i.beginPath(),i.arc(t+10,e+8.5,6.5,0,7),i.fill(),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(t,e+17,26,4)}var N2=[(i,t,e)=>{As(i,e),qu(i);for(let n of[40,168])di(i,t,32,n,56,56,{curtain:"#c9784a"}),di(i,t,164,n,56,56,{curtain:"#7a9a6a"})},(i,t,e)=>{As(i,e);for(let n of[0,128]){i.fillStyle="rgba(30,24,18,.35)",i.fillRect(8,n+14,240,78),i.fillStyle="#5a3c26",i.fillRect(38,n+26,40,68),di(i,t,120,n+30,90,44,{chajja:!1,grill:!1}),i.fillStyle="#e6dfd0",i.fillRect(0,n+92,256,10),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(0,n+102,256,6),i.strokeStyle="#4a4e52",i.lineWidth=2,i.beginPath();for(let s=4;s<256;s+=9)i.moveTo(s,n+62),i.lineTo(s,n+92);i.moveTo(0,n+62),i.lineTo(256,n+62),i.stroke()}i.fillStyle="#c4524a",i.fillRect(150,66,16,24),i.fillStyle="#3f7fae",i.fillRect(172,66,20,18),i.fillStyle="#e8b93c",i.fillRect(60,194,18,22)},(i,t,e)=>{As(i,e),i.fillStyle="rgba(150,72,40,.55)",i.fillRect(0,0,36,256),i.fillRect(120,0,16,256),qu(i);for(let n of[40,168])di(i,t,48,n,60,50,{frame:"#f4f4f0"}),di(i,t,156,n,60,50,{frame:"#f4f4f0"});Zm(i,60,104),Zm(i,178,232)},(i,t,e)=>{As(i,e),qu(i);for(let n of[36,164])for(let s of[18,104,190])di(i,t,s,n,44,62,{frame:"#3d5c78",chajja:!1})},(i,t,e)=>{i.fillStyle="#b9c2c6",i.fillRect(0,0,256,256);for(let n of[16,144]){for(let s=0;s<256;s+=32){let r=i.createLinearGradient(s,n,s+32,n+86);r.addColorStop(0,"#6f97ab"),r.addColorStop(.5,"#36566a"),r.addColorStop(1,"#4d7487"),i.fillStyle=r,i.fillRect(s+1,n,30,86),t.fillStyle="#ddd",t.fillRect(s+1,n,30,86)}i.fillStyle="#dfe3e4",i.fillRect(0,n+90,256,12)}},(i,t,e)=>{As(i,e,"#efe3cc"),i.fillStyle="#a4502f",i.fillRect(0,0,256,18),i.fillRect(0,128,256,18),i.fillRect(120,0,14,256);for(let n of[40,168])di(i,t,16,n,88,58,{frame:"#f4f4f0",grill:!1}),di(i,t,150,n,88,58,{frame:"#f4f4f0",grill:!1})},(i,t,e)=>{As(i,e,"#e6dfd0"),kr(i,e,60,["#8b8171","#6f685a"],.05,40),i.fillStyle="#8b8f8e",i.fillRect(200,0,5,256),i.fillRect(196,80,13,4),i.fillRect(196,210,13,4),di(i,t,70,44,34,34,{chajja:!1})},(i,t,e)=>{nr(i,"brick",128)||(i.fillStyle="#a65a3a",i.fillRect(0,0,256,256));for(let n=0;n<32&&!In.all;n++)for(let s=-1;s<16;s++)i.fillStyle=["#b4653f","#9c4f31","#a85c3b","#bb7048"][e()*4|0],i.fillRect(s*17+n%2*8,n*8,15.5,6.6);i.fillStyle="#a59c8d",i.fillRect(0,0,256,9),i.fillRect(0,128,256,9),i.fillRect(0,0,10,256),di(i,t,90,44,60,52,{chajja:!1}),di(i,t,90,172,60,52,{chajja:!1})}];function Jm(i,t,e,n,s,r,o,a){i.fillStyle="#cfc7b6",i.fillRect(e,0,128,256),i.fillStyle=s,i.fillRect(e+3,14,122,58),i.strokeStyle=r,i.lineWidth=2.5,i.strokeRect(e+7,18,114,50),t.fillStyle="#999",t.fillRect(e+3,14,122,58),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle";let l=34;do i.font=`700 ${l}px ${cn}`,l-=2;while(i.measureText(n).width>104&&l>10);if(i.fillText(n,e+64,46),a){nr(i,"shutter",112,e+8,80,112,164)||(i.fillStyle="#8f9aa0",i.fillRect(e+8,80,112,164)),i.fillStyle="rgba(30,40,46,.4)";for(let c=80;c<244&&!In.all;c+=8)i.fillRect(e+8,c,112,3)}else{let c=i.createLinearGradient(0,80,0,244);c.addColorStop(0,"#5b4630"),c.addColorStop(1,"#2a2019"),i.fillStyle=c,i.fillRect(e+8,80,112,164),t.fillStyle="#e8e8e8",t.fillRect(e+8,80,112,130);let f=["#d6453d","#f0b429","#3f8f5f","#3b78b5","#eee","#c96fa0","#e67e35"],h=o()*3|0,d=e+8;if(h===0)for(let u=0;u<4;u++){let p=112+u*26;i.fillStyle="#7a5a3a",i.fillRect(d,p,112,3);for(let m=0;m<9;m++){let g=11+o()*9,x=f[o()*7|0],y=7+o()*4;o()<.12||(i.fillStyle=x,i.globalAlpha=.8,i.fillRect(d+3+m*12.2,p-g,y,g),i.fillStyle="#fff",i.globalAlpha=.35,i.fillRect(d+4+m*12.2,p-g*.7,y-2,g*.3),i.globalAlpha=1)}}else if(h===1){for(let u=0;u<8;u++){let p=f[o()*7|0],m=48+o()*48;i.fillStyle=p,i.globalAlpha=.82,i.fillRect(d+3+u*13.6,86,11.5,m),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(d+10+u*13.6,86,4,m),i.fillStyle="#ffe9a8",i.fillRect(d+3+u*13.6,82+m,11.5,3),i.globalAlpha=1}i.fillStyle="rgba(20,14,10,.45)",i.fillRect(d,182,112,22)}else{for(let u=0;u<14;u++){i.fillStyle=f[u*3%7];for(let p=0;p<5;p++)i.fillRect(d+2+u*8,84+p*7,6,5.5)}i.fillStyle="#e8d9b8",i.beginPath(),i.arc(d+78,148,8,0,7),i.fill(),i.fillStyle="#8a5a3c",i.beginPath(),i.arc(d+78,147,7,0,7),i.fill(),i.fillStyle=f[o()*4|0],i.fillRect(d+64,156,28,48);for(let u=0;u<4;u++)i.fillStyle=["#d9b36a","#c98a4a","#e9dcc0","#b9803f"][u],i.beginPath(),i.ellipse(d+10+u*13,194,7,10,0,0,7),i.fill()}i.fillStyle="#8a6a48",i.fillRect(e+8,204,112,40),i.fillStyle="#b08a5e",i.fillRect(e+8,200,112,7)}i.fillStyle="#9a9284",i.fillRect(e,244,128,12)}var Km=[["\u0938\u0902\u0917\u0935\u093E\u0930\u0940 \u0915\u093F\u0930\u093E\u0928\u093E","#c62f2b","#fff7dd"],["\u0926\u0935\u0908 \u0926\u0941\u0915\u093E\u0928","#fff","#138a4b"],["\u092C\u0941\u0927\u093E\u0930\u0942 \u091A\u093E\u0939\u093E","#f3b21b","#7c1f14"],["\u092E\u094B\u092C\u093E\u0907\u0932 \u0938\u0941\u0927\u093E\u0930","#1f3f8f","#ffe14d"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E","#e8621d","#fff6d8"],["\u092A\u093E\u0928 \u0920\u0947\u0932\u093E","#17603a","#ffe14d"],["\u0932\u0941\u0917\u0930\u093E \u0926\u0941\u0915\u093E\u0928","#a3195b","#fff"],["\u0920\u0947\u0920\u0930\u0940 \u0916\u0941\u0930\u092E\u0940","#ffd23d","#b3201c"],["\u092A\u0928\u0939\u0940 \u0926\u0941\u0915\u093E\u0928","#28577a","#fff"],["\u0917\u0941\u092A\u091A\u0941\u092A","#23232b","#7fe0ff"],["\u092E\u0939\u0924\u093E\u0930\u0940 \u092D\u094B\u091C\u0928\u093E\u0932\u092F","#f0f0ea","#c0261f"],["\u0938\u093E\u0917 \u092D\u093E\u091C\u0940","#e9f5ff","#1f7a3d"]],U2=[(i,t,e)=>{As(i,e),i.fillStyle="#b8a98d",i.fillRect(0,150,256,106),di(i,t,26,70,62,74,{curtain:"#c9a24a"}),i.fillStyle="#5a3a22",i.fillRect(150,62,62,194),i.fillStyle="#7a5233",i.fillRect(156,70,23,180),i.fillRect(183,70,23,180),i.fillStyle="#cfc6b4",i.fillRect(136,44,90,9)},(i,t,e)=>{As(i,e,"#e9e0cf"),i.fillStyle="#2f4a62",i.fillRect(40,96,130,160),i.strokeStyle="#8fa9bd",i.lineWidth=3,i.beginPath();for(let n=48;n<170;n+=13)i.moveTo(n,100),i.lineTo(n,250);i.stroke(),i.fillStyle="#b05c3a",i.fillRect(24,76,16,180),i.fillRect(170,76,16,180),di(i,t,200,96,40,60),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,0,256,20)},...[0,2,4,6,8,10].map(i=>(t,e,n)=>{Jm(t,e,0,...Km[i],n),Jm(t,e,128,...Km[i+1],n,i%4===2)}),(i,t,e)=>{As(i,e,"#efe3cc"),i.fillStyle="rgba(50,40,34,.8)";for(let n of[20,148])i.fillRect(n,90,88,166),i.beginPath(),i.arc(n+44,90,44,Math.PI,0),i.fill(),t.fillStyle="#888",t.fillRect(n,90,88,130);i.fillStyle="#a4502f",i.fillRect(0,0,256,22),i.fillRect(118,22,20,234)}],n0=i=>Qm(i,[...N2,...U2]),Wa=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,256,256),nr(i,"road")||kr(i,t,2600,["#2b2b2d","#8d8a84","#55534f","#a8a29a"],.16,2.4),i.strokeStyle="rgba(25,25,26,.28)",i.lineWidth=1.2;for(let n=0;n<4;n++){i.beginPath();let s=40+t()*176,r=t()*256;i.moveTo(s,r);for(let o=0;o<7;o++)i.lineTo(s+=(t()-.5)*34,r+=t()*22);i.stroke()}i.fillStyle="rgba(35,35,37,.22)";for(let n=0;n<3;n++)i.fillRect(30+t()*150,t()*200,26+t()*34,20+t()*34)},Yu=(i,t,e=.9)=>{for(let n of[0,1]){let s=i.createLinearGradient(n?256:0,0,n?256-t:t,0);s.addColorStop(0,`rgba(186,160,120,${e})`),s.addColorStop(1,"rgba(186,160,120,0)"),i.fillStyle=s,i.fillRect(n?256-t:0,0,t,256)}},jm=i=>{for(let t of[70,186]){let e=i.createLinearGradient(t-26,0,t+26,0);e.addColorStop(0,"rgba(30,30,32,0)"),e.addColorStop(.5,"rgba(30,30,32,.2)"),e.addColorStop(1,"rgba(30,30,32,0)"),i.fillStyle=e,i.fillRect(t-26,0,52,256)}},i0=i=>Qm(i,[(t,e,n)=>{Wa(t,n,"#6a6967"),jm(t),Yu(t,16),t.fillStyle="#e9dfb8",t.globalAlpha=.85,t.fillRect(124,0,7,128),t.fillStyle="#efece2",t.fillRect(12,0,4,256),t.fillRect(240,0,4,256),t.globalAlpha=1},(t,e,n)=>{Wa(t,n,"#646362"),jm(t),Yu(t,12),t.fillStyle="#efece2",t.globalAlpha=.85,t.fillRect(125,0,6,100),t.fillRect(10,0,5,256),t.fillStyle="#e8c34a",t.fillRect(241,0,5,256),t.globalAlpha=1},(t,e,n)=>{Wa(t,n,"#6f6d69"),Yu(t,26,.8)},(t,e,n)=>Wa(t,n,"#646362"),(t,e,n)=>{t.fillStyle="#b9a893",t.fillRect(0,0,256,256);for(let s=0;s<16;s++)for(let r=0;r<8;r++)t.fillStyle=(r+s)%2?["#b8674a","#ad5e43","#c07152"][n()*3|0]:["#c3b7a2","#b5a993"][n()*2|0],t.fillRect(r*32+1,s*16+1,30,14)},(t,e,n)=>{t.fillStyle="#8b8074",t.fillRect(0,0,256,256),nr(t,"stones",128)||kr(t,n,4200,["#5d554c","#b5aa9b","#75695c"],.5,5);for(let s=0;s<10;s++)t.fillStyle="#b3aea4",t.fillRect(48,s*25.6+6,160,9);for(let s of[76,172])t.fillStyle="#5b3a28",t.fillRect(s,0,8,256),t.fillStyle="#d5d2cc",t.fillRect(s+2,0,3.4,256)},t=>{for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8b81f":"#26262a",t.fillRect(0,e*64,256,64)},(t,e,n)=>{t.fillStyle="#b9b4a9",t.fillRect(0,0,256,256),nr(t,"concrete")||kr(t,n,900,["#8f8a80","#d8d4ca","#6d695f"],.16,7),t.fillStyle="rgba(60,56,50,.4)",t.fillRect(0,0,256,2)},(t,e,n)=>{Wa(t,n,"#646362"),t.fillStyle="#efece2",t.globalAlpha=.82;for(let s=0;s<8;s++)t.fillRect(s*32+6,0,18,256);t.globalAlpha=1}]),s0=()=>pi(Hn(512,512,i=>{if(i.scale(2,2),nr(i,"ground"))return;let t=Pn(9);i.fillStyle="#b8a283",i.fillRect(0,0,256,256),kr(i,t,5200,["#9b8566","#cdb999","#ab9474","#857457"],.2,1.8);for(let e=0;e<900;e++){i.fillStyle=["#8d9656","#7d8748","#a3a066"][t()*3|0],i.globalAlpha=.13;let n=t()*256,s=t()*256,r=1+t()*13;i.beginPath(),i.arc(n,s,r,0,7),i.fill()}i.globalAlpha=1}),!0),r0=()=>pi(Hn(In.all?512:256,In.all?512:256,(i,t)=>{if(i.scale(t/256,t/256),nr(i,"grass"))return;let e=Pn(4);i.fillStyle="#728a43",i.fillRect(0,0,256,256),kr(i,e,5e3,["#4f6b2c","#8fa556","#a3a864","#5f7a36"],.35,4)}),!0);function Rs(i,t={}){let e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.); vColor.rgb = color;
#ifdef USE_INSTANCING_COLOR
if (min(color.r, min(color.g, color.b)) > .98) vColor.rgb *= instanceColor.rgb;
#endif`),t.glow&&(n.uniforms.night=Jt.night,n.uniforms.brake=t.brake||{value:0},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float night, brake;`).replace("#include <emissivemap_fragment>","if (vColor.r > .97 && vColor.b > .6 && vColor.b < .75) totalEmissiveRadiance += vec3(1., .84, .5) * night * 5.; else if (vColor.r > .6 && vColor.r < .66 && vColor.g < .012 && vColor.b < .012) totalEmissiveRadiance += vec3(1., .03, .02) * (.1 + night * 1.6 + brake * 3.);"))},i}function z2(){if(In.leaf){let t=new bn(In.leaf);return t.colorSpace=un,t.anisotropy=4,t.needsUpdate=!0,t}let i=Hn(256,256,t=>{let e=Pn(21);for(let n=0;n<230;n++){let s=e()*6.283,r=Math.sqrt(e())*104,o=120+e()*135|0;t.save(),t.translate(128+Math.cos(s)*r,128+Math.sin(s)*r),t.rotate(e()*6.283),t.fillStyle=`rgb(${o},${o},${o})`,t.beginPath(),t.ellipse(0,0,15+e()*8,6+e()*3,0,0,7),t.fill(),t.strokeStyle="rgba(40,40,40,.35)",t.lineWidth=1,t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke(),t.restore()}t.fillStyle="#fff",t.fillRect(0,226,30,30)});return pi(Hn(512,256,t=>{t.drawImage(i,0,0),t.drawImage(i,256,0)}))}function o0(){let i=new Ce({map:z2(),alphaTest:.38,vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Jt.time,t.uniforms.wet=Jt.wet,t.vertexShader=`uniform float time, wet;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; { float k = max(0., position.y - 1.6) * (.012 + wet * .02), p = time * 1.7 + instanceMatrix[3].x + position.y * .8; transformed.x += sin(p) * k; transformed.z += cos(p * .83) * k; }")},i}var Te=P("#17181b"),Hi=P("#1c2a33"),Mh=P("#1a1a1c"),ds=P("#b9bdc0"),Ke=P("#ffffff"),Cs=P("#d01818"),Vw=P("#ff9a1f"),Gi=P("#fff6d8"),us=P("#8a5a3c"),ir=P("#15100d");function c0(i=.31,t=.2){let e=new jt;if(t<.06)return h0(e,0,0,0,i,t),e.geo();e.cyl(-t/2,0,0,i,t,Mh,14,"x"),e.cyl(-t/2-.012,0,0,i*.62,t+.024,ds,10,"x"),e.cyl(-t/2-.02,0,0,i*.2,t+.04,Te,6,"x");for(let n=0;n<5;n++){let s=n/5*6.283;e.box(0,Math.cos(s)*i*.4-.03,Math.sin(s)*i*.4,t+.03,.06,.06,Te)}return e.geo()}function h0(i,t,e,n,s,r){let a=(l,c,f)=>[t+f,e+Math.cos(l)*c,n+Math.sin(l)*c];for(let l=0;l<18;l++){let c=l/18*6.283,f=(l+1)/18*6.283;for(let[h,d,u]of[[s,r/2,Mh],[s*.9,r*.3,ds]]){let p=h*.92;for(let m of[1,-1]){let g=[a(c,h,m*d),a(f,h,m*d),a(f,p,m*d),a(c,p,m*d)];m<0&&g.reverse(),i.quad(...g,u)}i.quad(a(c,h,-d),a(f,h,-d),a(f,h,d),a(c,h,d),u),i.quad(a(f,p,-d),a(c,p,-d),a(c,p,d),a(f,p,d),u)}if(l%2)for(let h of[.004,-.004]){let d=.006/s,u=[a(c-d,s*.85,h),a(c+d,s*.85,h),a(c+.3,.02,h),a(c-.3,.02,h)];h<0&&u.reverse(),i.quad(...u,ds)}}i.cyl(t-.04,e,n,.028,.08,ds,6,"x")}var mi=(i,t,e,n,s,r=.2)=>{if(r<.045)return h0(i,t,e,n,s,r);i.cyl(t-r/2,e,n,s,r,Mh,12,"x"),i.cyl(t-r/2-.012,e,n,s*.6,r+.024,ds,8,"x")},Ie=(i,t,e,n=.1)=>[[i*.8,t],[i,t+n],[i,(t+e)/2],[i*.985,e-n],[i*.88,e]],_h=(i,t,e,n)=>[[i,t],[e+(i-e)*.12,n-.07],[e-.07,n]];function yh(i,t,e,n,s,r={}){i.box(t,e,n,.38,.55,.24,s,0,.9,.8),i.ball(t,e+.72,n,.115,.14,.125,r.helmet||ir,r.helmet||us,8,6),i.box(t,e+.62,n+.07,.15,.12,.1,us),r.legs!==!1&&(i.box(t,e-.06,n+.22,.36,.16,.46,r.pants||P("#2d3444")),i.box(t,e-.42,n+.42,.32,.42,.14,r.pants||P("#2d3444")));for(let o of[-1,1])i.box(t+o*.23,e+.2,n+.17,.09,.1,.42,r.arms||s)}var fs=(i,t,e)=>{let n=e-t;return[[i*.8,t],[i*.955,t+n*.07],[i*.992,t+n*.26],[i,t+n*.55],[i*.985,t+n*.78],[i*.945,t+n*.92],[i*.84,e]]},Ju=(i,t,e,n,s,r,o)=>{let a=[[t[0],t[1],t[2]-n],[t[0],t[1],t[2]+n],[e[0],e[1],e[2]+s],[e[0],e[1],e[2]-s]];r>0&&a.reverse(),i.quad(...a,o)};function a0(i,t,e){let n=t.w/2,s=t.l/2,r=.24,o=t.belt,a=Ke,l=t.cab,c=t.box?1:0,f=P("#c9cdd0");i.loft([[-s,fs(n*.84,r+.16,o-.16)],[-s+.05,fs(n*.92,r+.06,o-.06)],[-s+.2,fs(n*.98,r,o)],[-s*.5,fs(n,r-.02,o+.02)],[s*.3,fs(n,r-.02,o+.01)],[l[3]+.02,fs(n*.995,r-.01,o-.02)],[s*.78,fs(n*.975,r,o-.08-(1-c)*.04)],[s-.2,fs(n*.93,r+.02,o-.15-(1-c)*.06)],[s-.06,fs(n*.86,r+.06,o-.19-(1-c)*.04)],[s,fs(n*.8,r+.12,o-.26-(1-c)*.02)]],a);let h=n*.9,d=n*.73,u=t.h-.05;i.loft([[l[0],_h(n*.86,o-.06,n*.7,o)],[l[1],_h(h+.02,o-.06,d+.01,u)],[l[2],_h(h+.02,o-.06,d+.01,u)],[l[3],_h(n*.88,o-.14,n*.74,o-.02)]],Hi);let p=(m,g)=>[[d*m+.035,g-.075],[d*m+.02,g-.02],[d*m*.8,g+.012],[d*m*.4,g+.03]];i.loft([[l[1]-.16,p(.94,u-.035)],[l[1]+.05,p(1,u+.01)],[(l[1]+l[2])/2,p(1.01,u+.035)],[l[2]-.1,p(1,u+.01)],[l[2]+.1,p(.95,u-.05)]],a);for(let m of[-1,1]){let g=M=>m*(h+.045+(d-h)*M),x=l[1],y=l[2],S=(x+y)/2+.12;Ju(i,[g(0),o-.03,l[3]-.1],[g(1),u-.03,y+.02],.055,.05,m,a),Ju(i,[g(0),o-.03,S],[g(1),u-.03,S-.04],.05,.045,m,Te),Ju(i,[g(0),o-.03,x-.02+(c?-.05:.1)],[g(1),u-.03,x+.1],c?.15:.24,.16,m,a),i.box(m*(h+.035),o-.035,(l[3]+x)/2,.03,.035,l[3]-x+.1,Te);for(let M of[t.wz,-t.wz])i.cyl(m*n-(m>0?.1:-.085),.33,M,.4,.017,Te,18,"x"),e&&mi(i,m*(n-.09),.31,M,.31);i.box(m*n*.74,o-.47,s-.065,.36,.18,.17,Te,m*.42),i.box(m*n*.75,o-.445,s-.055,.29,.13,.17,Gi,m*.42),i.box(m*n*.62,r+.14,s-.035,.13,.07,.1,Gi,m*.1),i.box(m*(n-.17),o-.44,-s+.075,.2,.32,.13,Cs,-m*.3),i.box(m*(n-.17),o-.3,-s+.07,.21,.05,.135,Ke,-m*.3),i.box(m*(n+.1),o+0,l[2]+.16,.2,.14,.1,a),i.box(m*(n+.1),o+.015,l[2]+.105,.16,.1,.02,Hi),i.box(m*(n+.02),o+.02,l[2]+.17,.12,.04,.05,Te);for(let M of[S-.06,l[2]+.28,x+.18])i.box(m*n*.994,r+.2,M,.018,o-r-.28,.014,Te);for(let M of[S+.1,x+.34])i.box(m*(n+.002),o-.2,M,.025,.035,.17,f);i.box(m*n*.985,r+.03,0,.05,.1,t.wz*1.38,Te),i.box(m*n*.998,r+.3,0,.02,.05,t.wz*1.32,Te)}i.box(0,o-.47,s-.035,t.w*.56,.17,.1,Te),i.box(0,o-.32,s-.03,t.w*.54,.022,.1,f),i.box(0,r+.12,s-.04,t.w*.48,.1,.1,Te),i.box(0,r+0,s-.12,t.w*.8,.07,.16,Te),i.box(0,r+.03,-s+.09,t.w*.82,.13,.17,Te),i.box(0,o-.2,-s+.02,t.w*.36,.03,.06,f),i.box(0,u-.03,l[1]-.16,n*1.2,.035,.16,a),i.box(0,u-.055,l[1]-.235,.3,.022,.02,Cs),i.box(0,r+.26,s+0,.44,.1,.03,Ke),i.box(0,r+.3,-s-.005,.44,.1,.03,Ke),i.cyl(-.3,u+.02,l[1]+.12,.008,.32,Te,4)}var f0={car(i,t){a0(i,{w:1.66,l:3.75,belt:.92,h:1.5,wz:1.16,cab:[-1.8,-1.35,.3,1.02]},t)},suv(i,t){a0(i,{w:1.8,l:4.25,belt:1.06,h:1.74,wz:1.32,cab:[-2.02,-1.8,.4,1.05],box:1},t);for(let e of[-1,1])i.box(e*.62,1.75,-.7,.05,.06,1.7,Te)},police(i,t){f0.suv(i,t),i.box(0,1.76,-.1,1.2,.07,.22,Te),i.box(-.36,1.83,-.1,.42,.13,.2,P("#ff2020")),i.box(.36,1.83,-.1,.42,.13,.2,P("#2050ff"));for(let e of[-1,1])i.box(e*.905,.62,-.1,.012,.2,2.6,P("#1c3f9e"))},ambulance(i,t){let e=P("#c81e28"),n=P("#2050ff"),s=.95,r=2.45;i.loft([[-r,Ie(s*.97,.34,2.18,.12)],[-r+.1,Ie(s,.3,2.24,.14)],[.95,Ie(s,.3,2.24,.14)],[1.45,Ie(s*.99,.3,1.75,.12)],[1.62,Ie(s*.98,.3,1.2,.12)],[r-.1,Ie(s*.92,.34,1.02,.12)],[r,Ie(s*.82,.4,.9,.1)]],Ke),i.quad([-.78,1.24,1.62],[.78,1.24,1.62],[.74,2.02,1.16],[-.74,2.02,1.16],Hi);for(let o of[-1,1]){i.box(o*(s+.004),1.3,.95,.02,.5,.7,Hi),i.box(o*(s+.004),1,-.6,.015,.16,3.5,e),i.box(o*.7,.72,r-.06,.3,.18,.1,Gi),i.box(o*.8,.9,-r,.16,.4,.05,Cs),i.box(o*.42,2.24,.5,.5,.16,.24,o>0?n:e);for(let a of[1.5,-1.5])i.cyl(o*s-(o>0?.1:-.085),.36,a,.42,.015,Te,14,"x"),t&&mi(i,o*(s-.09),.34,a,.34)}i.box(0,1.35,-r,1.5,.55,.04,Hi),i.box(0,.3,r-.04,1.6,.14,.12,Te),i.box(0,.3,-r,1.7,.14,.1,Te)},auto(i,t){let e=Ke,n=P("#f2c313"),s=P("#1d1e20");i.loft([[1.28,Ie(.2,.42,.86,.05)],[1.1,Ie(.38,.34,1.02)],[.72,Ie(.6,.3,1.08)],[.55,Ie(.64,.28,1.06)]],e),i.box(0,.28,-.25,1.24,.1,1.7,s),i.loft([[-.35,Ie(.65,.3,.86)],[-1.28,Ie(.64,.34,.92)],[-1.36,Ie(.55,.42,.86)]],e),i.box(0,.86,-.72,1.12,.12,.5,s),i.box(0,.95,-1,1.12,.5,.12,s),i.box(0,.62,.22,.52,.1,.36,s),i.loft([[.86,[[.5,1.58],[.52,1.66],[.42,1.74]]],[.3,[[.64,1.6],[.65,1.72],[.5,1.84]]],[-1.1,[[.65,1.55],[.65,1.7],[.5,1.84]]],[-1.4,[[.6,1.3],[.58,1.5],[.46,1.64]]]],n),i.quad([-.52,1.06,.74],[.52,1.06,.74],[.47,1.6,.84],[-.47,1.6,.84],Hi),i.quad([.5,.9,-1.345],[-.5,.9,-1.345],[-.5,1.35,-1.41],[.5,1.35,-1.41],s);for(let r of[-1,1])i.box(r*.56,1,.75,.05,.62,.05,s,0),i.box(r*.62,.84,-.36,.05,.78,.05,s),i.box(r*.62,.84,-1.24,.05,.72,.08,n),i.box(r*.45,.5,-1.36,.16,.12,.05,Cs),t&&mi(i,r*.56,.23,-.95,.23,.14);t&&mi(i,0,.23,1.02,.23,.12),i.cyl(-.02,.86,1.24,.12,.04,Gi,8,"x"),i.box(0,.8,1.27,.2,.16,.05,Gi),t&&yh(i,0,.74,.18,P("#a8875a"),{pants:P("#8a7049")})},bike(i,t){i.box(0,.5,.02,.22,.22,.55,Te),i.loft([[.42,Ie(.1,.74,.98,.04)],[.15,Ie(.17,.7,1.02,.05)],[-.15,Ie(.14,.72,.92,.04)]],Ke),i.loft([[-.1,Ie(.13,.76,.88,.03)],[-.85,Ie(.11,.84,.97,.03)]],l0),i.loft([[-.35,Ie(.12,.56,.78,.03)],[-.98,Ie(.06,.78,.9,.03)]],Ke),t&&(i.box(0,.34,.62,.08,.7,.08,ds,0),i.box(0,1.03,.5,.64,.05,.05,Te),i.box(0,.82,.7,.18,.2,.1,Gi)),i.box(0,.8,-1,.12,.08,.05,Cs),i.cyl(-.17,.36,-.5,.055,.06,ds,8,"x"),i.box(.16,.32,-.45,.08,.09,.7,ds),t&&(mi(i,0,.3,.68,.3,.1),mi(i,0,.3,-.62,.3,.12))},cycle(i,t){let e=(n,s,r,o)=>{let a=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],l=Math.hypot(...a),c=6,f=[],h=[1,0,0],d=[0,a[2]/l,-a[1]/l];for(let u=0;u<=c;u++){let p=u/c*6.283,m=Math.cos(p),g=Math.sin(p),x=[h[0]*m,d[1]*g,d[2]*g];for(let y of[n,s])f.push(i.v(y[0]+x[0]*r,y[1]+x[1]*r,y[2]+x[2]*r,...x,o))}for(let u=0;u<c;u++){let p=u*2;i.i.push(f[p],f[p+1],f[p+2],f[p+1],f[p+3],f[p+2],f[p],f[p+2],f[p+1],f[p+1],f[p+2],f[p+3])}};e([0,.32,.02],[0,.86,-.24],.02,Ke),e([0,.32,.02],[0,.8,.42],.02,Ke),e([0,.82,-.22],[0,.84,.42],.02,Ke);for(let n of[-1,1])e([n*.05,.32,.02],[n*.06,.33,-.52],.012,Ke),e([n*.04,.82,-.22],[n*.06,.33,-.52],.012,Ke),i.box(n*.07,.68,-.62,.015,.02,.44,Te);i.box(0,.69,-.62,.16,.02,.44,Te),i.box(0,.88,-.3,.15,.07,.26,Te,0,.8,.8),i.box(0,.56,-.86,.07,.06,.03,Cs),i.box(0,.64,-.52,.07,.02,.4,l0),t&&(mi(i,0,.33,.56,.33,.04),mi(i,0,.33,-.52,.33,.04),i.box(0,.33,.54,.05,.72,.05,ds),i.box(0,1.02,.4,.5,.03,.03,Te),yh(i,0,.94,-.28,P("#4f7f5a"),{pants:P("#c9bda0")}))},jeep(i,t){let s=Ke,r=P("#c9cdd0"),o=P("#1d1e20"),a=P("#6b4a34");i.loft([[.62,Ie(.84*.8,.42,1,.06)],[.8,Ie(.84*.8,.42,1.04,.08)],[1.85-.1,Ie(.84*.72,.42,.98,.08)],[1.85,Ie(.84*.7,.46,.94,.06)]],s),i.box(0,.38,-.45,.84*1.9,.1,2.3,o);for(let l of[-1,1])if(i.box(l*(.84-.03),.46,-1.2,.07,.56,1.2,s),i.box(l*(.84-.03),.46,-.32,.07,.3,.7,s),i.box(l*(.84-.03),.46,.34,.07,.56,.62,s),i.box(l*.84*.9,.8,1.28,.34,.07,.92,s),i.box(l*.84*.9,.62,.84,.34,.24,.08,s),i.box(l*.84*.9,.84,-1.2,.3,.06,.95,s),i.cyl(l*.42-.1,.78,1.85-.02,.12,0,Gi,10,"x"),i.box(l*.4,.68,1.85+.005,.2,.2,.04,Gi),i.box(l*(.84-.1),.56,-1.85+.04,.16,.2,.06,Cs),i.box(l*.72,1.02,.6,.05,.56,.05,o),i.box(l*.72,1,-.95,.06,.72,.06,o),i.box(l*.72,1.36,-1.34,.06,.06,.84,o),i.box(l*.72,1,-1.74,.06,.4,.06,o),i.box(l*.36,.48,-.32,.5,.24,.5,a),i.box(l*.36,.7,-.62,.5,.58,.13,a),t)for(let c of[1.18,-1.18])mi(i,l*(.84-.06),.36,c,.36,.22);i.box(0,.46,-1.85+.06,.84*1.9,.56,.07,s),i.box(0,.72,-1.5,1.4,.1,.4,a),i.box(0,1.55,.6,1.49,.05,.05,o),i.box(0,1.02,.6,1.49,.05,.05,o),i.box(0,1.67,-.95,1.5,.06,.06,o),i.box(0,.96,.5,1.44,.14,.26,o);for(let l=-3;l<=3;l++)i.box(l*.08,.6,1.85+.005,.035,.26,.03,o);i.box(0,.4,1.85+.06,1.5,.13,.1,r),i.box(0,.4,-1.85-.02,1.5,.13,.1,r),i.cyl(-.09,.82,-1.85-.06,.33,.18,Mh,14,"x"),t&&yh(i,-.36,.74,-.3,P("#e9e4d6"))},bus(i,t){let s=Ke;i.loft([[-4.9,Ie(1.2*.97,.38,2.95,.2)],[-4.9+.15,Ie(1.2,.34,3.05,.2)],[4.9-.3,Ie(1.2,.34,3.05,.2)],[4.9,Ie(1.2*.95,.4,2.9,.25)]],s);for(let r of[-1,1]){i.box(r*(1.2+.003),1.45,-.2,.02,.95,8.9,Hi);for(let o=-4.2;o<4.4;o+=1.42)i.box(r*(1.2+.01),1.45,o,.02,.95,.1,s);i.box(r*(1.2+.006),.95,0,.02,.22,9.4,P("#e9e4d6"));for(let o of[3.1,-2.9])i.cyl(r*1.2-(r>0?.1:-.085),.5,o,.58,.015,Te,14,"x"),t&&mi(i,r*(1.2-.14),.48,o,.48,.26);i.box(r*.85,.7,4.9+0,.3,.2,.06,Gi),i.box(r*.95,.9,-4.9,.2,.4,.05,Cs)}i.box(0,1.35,4.9-.03,2.05,1.15,.06,Hi),i.box(0,2.56,4.9-.06,1.7,.28,.1,P("#ffb02e")),i.box(0,1.6,-4.9+.01,1.8,.9,.05,Hi)},truck(i,t){let e=Ke,n=P("#7a4a2a");i.loft([[3.6,Ie(1,.55,2.25,.15)],[3.45,Ie(1.1,.5,2.4,.15)],[2.1,Ie(1.1,.5,2.45,.15)]],e),i.box(0,1.45,3.58,1.85,.72,.06,Hi),i.box(0,2.45,2.75,2.1,.45,1.2,P("#f0c020"),0,.96,.8),i.box(0,.55,-.8,.9,.25,6,Te),i.box(0,.8,-.95,2.3,.15,5.6,Te);for(let s of[-1,1]){i.box(s*1.13,.95,-.95,.08,1.35,5.6,n);for(let r=-3.4;r<1.8;r+=.86)i.box(s*1.18,.9,r,.06,1.45,.1,P("#e2b13c"));i.box(s*1.112,1.5,2.8,.02,.6,.8,Hi),i.box(s*.8,.75,3.6,.3,.22,.08,Gi),i.box(s*.95,.7,-3.78,.22,.16,.06,Cs);for(let r of[2.8,-1.7,-2.8])mi(i,s*.95,.48,r,.48,.3)}i.box(0,.95,-3.75,2.3,1.35,.08,P("#d4552a")),i.box(0,.95,1.82,2.3,1.35,.08,n),i.box(0,1.9,-.95,2.16,.3,5.4,P("#b79a6a"),0,.7,.92)}},l0=P("#202124"),Ne={car:{n:"Hatchback",hw:.83,hl:1.88,top:33,acc:8.2,grip:8,wb:2.32,r:.31,track:.74,ch:1.35,cd:6.2,tone:1,cols:["#d8dadc","#c5342b","#2f5f9e","#e9e6dd","#6f7478","#e0a21c","#1f2a36","#8c2f39"]},suv:{n:"SUV",hw:.9,hl:2.13,top:36,acc:8.6,grip:6.6,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f1f1ee","#23262a","#5a2d2d","#4c5a48","#a7adb2"]},auto:{n:"Auto",hw:.65,hl:1.33,top:17.5,acc:5.2,grip:7,wb:2,r:.23,track:.56,ch:1.4,cd:5.2,tone:1.7,cols:["#1f7a3d","#1f7a3d","#262729","#2b6cb0"]},bike:{n:"Bike",hw:.33,hl:1,top:35,acc:11,grip:9,wb:1.3,r:.3,track:0,ch:1.35,cd:4.6,tone:1.5,cols:["#b3201c","#1d1f24","#2353a5","#e07b1a"]},cycle:{n:"Cycle",hw:.28,hl:.92,top:9.5,acc:4.2,grip:10,wb:1.08,r:.33,track:0,ch:1.4,cd:4,tone:0,cols:["#1f2a36","#a3231d","#1f6a3d","#2353a5"]},jeep:{n:"Jeep",hw:.84,hl:1.9,top:31,acc:8,grip:6.4,wb:2.36,r:.36,track:.78,ch:1.55,cd:6,tone:.8,cols:["#4c5a38","#b03a26","#e0a21c","#d8d2c0","#2b4f6e"]},bus:{n:"City bus",hw:1.2,hl:4.95,top:21,acc:3.6,grip:6,wb:6,r:.48,track:1.06,ch:2.9,cd:13,tone:.5,cols:["#2f8fc4","#c94436","#3d8f5a"]},truck:{n:"Truck",hw:1.18,hl:3.8,top:20,acc:3.4,grip:6,wb:4.6,r:.48,track:.95,ch:2.6,cd:11,tone:.45,cols:["#e06a1f","#c23a2a","#d99a1c"]},ambulance:{n:"Ambulance",hw:.95,hl:2.45,top:34,acc:8,grip:6.8,wb:3,r:.34,track:.86,ch:2,cd:7.6,tone:.75,cols:["#f7f7f5"]},police:{n:"Police",hw:.9,hl:2.13,top:34,acc:9.4,grip:7.4,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f4f5f7"]}},Ku={};function Xa(i,t,e){let n=i+(t?1:0)+(e?"p":"");if(!Ku[n]){let s=new jt;f0[i](s,t||i==="truck"),i==="bike"&&t&&!e&&yh(s,0,.92,-.3,P("#4a6a8a"),{helmet:P("#c9c9c9")}),Ku[n]=s.geo()}return Ku[n]}function bh(i){let t=new jt(!1,!0),e=i==="sari"?Ke:P({kurta:"#e6e0d2",kurti:"#f2c14e"}[i]||"#2b3345"),n=i==="shirt"?us:Ke,s=i==="kurta"||i==="kurti";if(i==="sari"){t.cyl(0,.07,0,.25,.42,Ke,12,"y",.225),t.cyl(0,.49,0,.225,.56,Ke,12,"y",.165);for(let r of[-1,1])t.lw=[r,.86],t.box(r*.09,.02,.07,.1,.07,.24,us)}else for(let r of[-1,1])t.lw=[r,.86],t.cyl(r*.1,.1,0,.058,.37,e,7,"y",.078),t.cyl(r*.1,.47,0,.078,.41,e,7,"y",.1),t.ball(r*.1,.47,0,.078,.07,.078,e,e,7,4),t.box(r*.1,.02,.05,.12,.09,.26,Te);t.lw=[0,0];{let r=s?.62:i==="sari"?.97:.84;t.loft([[-.125,[[.1,r+.03],[.15,1.2],[.1,1.38]]],[-.09,[[.17,r],[.19,1.18],[.15,1.41]]],[.09,[[.17,r],[.19,1.18],[.15,1.41]]],[.125,[[.1,r+.03],[.15,1.2],[.1,1.38]]]],Ke)}t.cyl(0,1.38,0,.05,.12,us,7),t.ball(0,1.565,.012,.098,.135,.11,us,us,9,7),t.ball(0,1.615,-.022,.108,.115,.115,ir,ir,9,6),t.box(0,1.535,.112,.024,.045,.026,us);for(let r of[-1,1])t.box(r*.04,1.572,.103,.024,.014,.014,Te);if(t.box(0,1.49,.098,.045,.01,.014,P("#5a2e22")),i==="sari"&&(t.ball(0,1.6,-.06,.13,.16,.11,ir,ir,7,5),t.box(.08,.9,.13,.16,.52,.05,P("#f0c84a"))),i==="kurti"){let r=P("#f2c14e");t.ball(0,1.6,-.05,.125,.15,.11,ir,ir,8,6),t.cyl(0,1.02,-.17,.02,.5,ir,6,"y",.042),t.ball(0,1,-.17,.034,.05,.034,r,r,6,4);for(let o of[-1,1])t.box(o*.1,.92,.155,.085,.5,.03,r),t.box(o*.1,1.36,.03,.09,.06,.2,r),t.ball(o*.1,1.53,0,.014,.024,.014,P("#e8b53a"),P("#e8b53a"),5,4);t.ball(0,1.615,.115,.011,.011,.008,P("#b3201c"),P("#b3201c"),5,4)}for(let r of[-1,1])t.lw=[-r,1.38],t.cyl(r*.215,.84,0,.036,.26,n,7,"y",.046),t.cyl(r*.215,1.1,0,.046,.28,n,7,"y",.058),t.ball(r*.2,1.37,0,.066,.05,.07,Ke,Ke,7,5),t.ball(r*.215,.81,0,.042,.06,.045,us,us,6,4),i==="shirt"&&t.cyl(r*.215,1.17,0,.068,.22,Ke,7,"y",.062);return t.geo()}function u0(){let i=new jt,t=P("#e9e0d0"),e=P("#bda88a"),n=(s,r,o)=>[[s*.5,r],[s,r+(o-r)*.3],[s,r+(o-r)*.7],[s*.45,o]];i.loft([[.75,n(.2,.85,1.35)],[.45,n(.3,.68,1.42)],[-.4,n(.32,.62,1.36)],[-.85,n(.26,.74,1.36)],[-.98,n(.12,.95,1.3)]],t),i.ball(0,1.42,.4,.16,.17,.22,t,t),i.loft([[1.3,n(.09,1.2,1.38)],[1.05,n(.14,1.2,1.52)],[.7,n(.16,1,1.42)]],t),i.box(0,1.18,1.32,.15,.14,.08,e);for(let s of[-1,1])i.box(s*.17,0,.5,.12,.8,.14,e),i.box(s*.18,0,-.68,.13,.85,.16,e),i.box(s*.22,1.4,1.02,.2,.05,.1,e),i.cyl(s*.1,1.5,1,.035,.22,P("#4a4038"),5,"y",.005),i.box(s*.1,1.36,1.17,.04,.05,.04,Te);return i.box(0,.55,-.98,.05,.75,.05,e),i.box(0,.45,-.98,.09,.16,.08,Te),i.geo()}function ju(i){let t=new jt,e=Pn(i*31+3),n=P("#5d4632");if(i===2){for(let a=0;a<7;a++)t.cyl(Math.sin(a*.3)*.16,a*1,a*.06,.17-a*.008,1.05,P(a%2?"#7d6a52":"#8a765c"),6);for(let a=0;a<17;a++){let l=a/17*6.283+e()*.3,c=Math.sin(l),f=Math.cos(l),h=2.5+e()*.6,d=.15,u=7,p=.12;for(let m=1;m<=4;m++){let g=m/4,x=.15+g*h,y=7+Math.sin(g*2.4)*.75-g*g*1.5,S=m===4?.02:.23,M=(b,v,_,A)=>[c*b+f*_*A,v-_*.35,f*b-c*_*A+.36],w=P(m%2?"#4f7030":"#5e8038");for(let b of[1,-1]){let v=[c*d,u,f*d+.36],_=M(d,u,p,b),A=M(x,y,S,b),E=[c*x,y,f*x+.36];t.quad(v,_,A,E,w,[0,1,0]),t.quad(E,A,_,v,w,[0,1,0])}d=x,u=y,p=S}}return t.geo()}let s=[["#7f9c3f","#3c5422"],["#8fae49","#465f26"],0,["#e2562a","#6b6a28"]][i].map(P),r=[3.1,2.5,0,2.7][i];t.cyl(0,0,0,.2,r,n,6,"y",.13);for(let a of[.6,2.7,4.7]){let l=Math.sin(a)*.5,c=Math.cos(a)*.5;t.quad([-.06,r-.7,0],[.06,r-.7,0],[l+.05,r+.6,c],[l-.05,r+.6,c],n,[0,0,1]),t.quad([l-.05,r+.6,c],[l+.05,r+.6,c],[.06,r-.7,0],[-.06,r-.7,0],n,[0,0,1])}let o=i===3?8:9;for(let a=0;a<o;a++){let l=a*2.4,c=a?.55+e()*1.25:0,f=r+.5+(a?e()*1.5:1.5)*(i===3?.55:1),h=.85+e()*.55,d=.8+e()*.35;t.ball(Math.sin(l)*c,f,Math.cos(l)*c,h*1.08,h*.74,h*1.08,s[0].map(u=>u*d),s[1].map(u=>u*d),8,5,.34,e)}return t.geo()}function Sh(i,t=!1){let e=new jt(!0),n=Pn(i*31+5),s=P("#6a5340"),r=i===4,o=[["#8ea556","#343f1e"],["#a3b562","#3f5025"],0,["#dd6a3c","#6e5c26"],["#90ab50","#3b5022"]][i].map(P),a=[3.2,2.6,0,2.7,.1][i],l=[2.5,2.1,0,2.5,.85][i],c=[1.75,1.9,0,1.15,.6][i],f=r?.45:a+c*.62,h=(S,M,w,b,v,_,A)=>{let E=[S,M,w,b].map((I,N)=>e.v(I[0],I[1],I[2],v[0],v[1],v[2],_[N],A[N][0],A[N][1]));e.i.push(E[0],E[1],E[2],E[0],E[2],E[3],E[0],E[2],E[1],E[0],E[3],E[2])},d=[[.03,.03],[.06,.03],[.06,.06],[.03,.06]];if(!r){let S=e.p.length/3;if(e.cyl(0,0,0,.21,a+.5,s,t?4:7,"y",.12),!t)for(let M of[.6,2.7,4.7]){let w=Math.sin(M)*1.1,b=Math.cos(M)*1.1;h([-.07,a-.7,0],[.07,a-.7,0],[w+.04,a+.9,b],[w-.04,a+.9,b],[0,.3,1],[s,s,s,s],d)}for(let M=S;M<e.p.length/3;M++)e.f[M*3]=.04,e.f[M*3+1]=.04}{let S=e.p.length/3;e.ball(0,f,0,l*.5,c*.5,l*.5,o[1].map(M=>M*1.25),o[1].map(M=>M*.6),7,5,.4,n);for(let M=S;M<e.p.length/3;M++)e.f[M*3]=.04,e.f[M*3+1]=.04}let u=r?t?4:9:t?11:34,p=r?.75:t?1.9:1.3,m=[...Array(5).keys()].map(S=>{let M=S*1.2566+n();return[Math.sin(M)*l*.46,(n()-.35)*c*.7,Math.cos(M)*l*.46]});for(let S=0;S<u;S++){let M=1-(S+.5)/u*1.8,w=Math.sqrt(Math.max(0,1-M*M)),b=S*2.39996+n()*.4,v=[Math.sin(b)*w,M,Math.cos(b)*w],_=.72+n()*.2,A=r?[0,0,0]:m[S%5],E=r?_:_*.68,I=[A[0]+v[0]*l*E,f+A[1]+v[1]*c*E,A[2]+v[2]*l*E],N=i===3&&n()<.38?[.42,1.15,.8]:[1,1,1],D=p*(.8+n()*.5),U=[v[0]+(n()-.5)*.9,v[1]+(n()-.5)*.9+.25,v[2]+(n()-.5)*.9],q=Math.hypot(...U)||1;U=U.map(ht=>ht/q);let W=[U[2],0,-U[0]],B=Math.hypot(...W)||1;W=W.map(ht=>ht/B);let z=[U[1]*W[2]-U[2]*W[1],U[2]*W[0]-U[0]*W[2],U[0]*W[1]-U[1]*W[0]],F=(ht,Ct)=>[0,1,2].map(xt=>I[xt]+(W[xt]*ht+z[xt]*Ct)*D),V=[v[0]*.8,v[1]*.7+.45,v[2]*.8],Q=Math.hypot(...V),nt=V.map(ht=>ht/Q),ct=.85+n()*.3,Y=ht=>{let Ct=Math.max(0,Math.min(1,(ht-f+c)/(2*c)));return[0,1,2].map(xt=>(o[1][xt]+(o[0][xt]-o[1][xt])*Ct)*ct*1.25*N[xt])},k=F(-1,-1),j=F(1,-1),ot=F(1,1),tt=F(-1,1);h(k,j,ot,tt,nt,[Y(k[1]),Y(j[1]),Y(ot[1]),Y(tt[1])],[[.12,.12],[.96,.06],[.96,.96],[.06,.96]])}let g=e.geo(),x=g.attributes.fuv,y=new Float32Array(x.count*2);for(let S=0;S<x.count;S++)y[S*2]=x.getX(S)/2+(i===1||r?.5:0),y[S*2+1]=x.getY(S);return g.deleteAttribute("fuv"),g.setAttribute("uv",new Ve(y,2)),g}function d0(){let i=new jt,t=P("#8f979c");i.cyl(0,0,0,.1,7.4,t,6,"y",.06);for(let e of[-1,1])i.quad([0,7.2,-.04],[e*1.7,7.75,-.04],[e*1.7,7.83,-.04],[0,7.3,-.04],t),i.quad([e*1.7,7.75,.04],[0,7.2,.04],[0,7.3,.04],[e*1.7,7.83,.04],t),i.box(e*1.85,7.7,0,.7,.12,.24,t),i.box(e*1.85,7.66,0,.6,.05,.2,Gi,0,1,1,!0);return i.geo()}function p0(){let i=new jt,t=P("#a39c90");i.cyl(0,0,0,.13,7.6,t,6,"y",.09),i.box(0,7,0,1.5,.1,.1,P("#55504a")),i.box(0,6.3,0,1.1,.1,.1,P("#55504a"));for(let e of[-.65,0,.65])i.cyl(e,7.1,0,.05,.16,P("#f0ece4"),5);return i.geo()}function m0(){let i=new jt,t=P("#9a6a3c");i.box(0,.72,0,1.1,.1,1.9,t);for(let s of[-1,1])i.box(s*.52,.8,0,.05,.22,1.9,P("#c23a2a")),mi(i,s*.5,.36,.5,.36,.05),mi(i,s*.5,.36,-.5,.36,.05);let e=Pn(3),n=["#e8b53a","#d9682c","#7fae3d","#c93b32","#f0e3c0"].map(P);for(let s=0;s<24;s++)i.ball((s%4-1.5)*.25,.88+e()*.06,(Math.floor(s/4)-2.5)*.29,.12,.11,.12,n[s/5|0],void 0,5,4);i.cyl(0,.8,0,.025,1.6,ds,5);for(let s=0;s<8;s++){let r=s/8*6.283,o=(s+1)/8*6.283,a=P(s%2?"#f6f0e0":"#e2632b"),l=(c,f,h)=>[Math.sin(c)*f,h,Math.cos(c)*f];i.quad(l(r,1.35,2.05),l(o,1.35,2.05),l(o,.02,2.5),l(r,.02,2.5),Ke.map((c,f)=>a[f])),i.quad(l(o,1.35,2.05),l(r,1.35,2.05),l(r,.02,2.48),l(o,.02,2.48),a.map(c=>c*.6))}return i.geo()}var ei=P("#17181b"),Hr=P("#ffffff"),Is=P("#8a5a3c"),qa=P("#15100d"),Qu=P("#b9bdc0"),O2=i=>`attribute vec2 limb; uniform float time; ${i?"attribute vec3 act;":"uniform vec3 act;"}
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
}`,B2="attribute vec2 limb; attribute vec3 act; uniform float time; void walk(inout vec3 p, inout vec3 n, bool nrm) { if (limb.y > 0.) { float a = sin(act.x + (limb.x < 0. ? 3.1416 : 0.)) * .6 * min(act.y, 1.); float d = limb.y - p.y; p.z += d * sin(a); p.y = limb.y - d * cos(a); } else { float t = max(0., -p.z - .3); p.x += sin(time * 11.) * t * .5; p.y += abs(cos(act.x)) * .025 * min(act.y, 1.); if (p.z > .3) p.y += sin(time * 1.7 + act.x * .3) * .03; } }";function Ah(i,t){let e={act:{value:new G},time:Jt.time},n=t?B2:O2(i),s=(r,o)=>(r.onBeforeCompile=a=>{Object.assign(a.uniforms,e),a.vertexShader=n+`
`+a.vertexShader.replace("#include <beginnormal_vertex>",o?`#include <beginnormal_vertex>
{ vec3 q = position; walk(q, objectNormal, true); }`:"#include <beginnormal_vertex>").replace("#include <begin_vertex>","vec3 transformed = position; { vec3 q = vec3(0., 1., 0.); walk(transformed, q, false); }")},r.customProgramCacheKey=()=>`body${i?1:0}${t?1:0}${o?1:0}`,r);return{m:Rs(s(new Ce({vertexColors:!0}),!0)),depth:s(new So({depthPacking:Su}),!1),u:e}}function x0(){let i=new Ce({vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Jt.time,t.vertexShader=`uniform float time;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; { float k = instanceMatrix[3].x * .7 + instanceMatrix[3].z, h = smoothstep(.62, 1.15, position.z), t = step(position.z, -.94) * step(position.x * position.x, .003);
    transformed.y += h * (sin(time * .7 + k) * .1 - .05 + sin(time * 5. + k) * .008); transformed.x += h * sin(time * .45 + k) * .12; transformed.x += t * sin(time * 2.6 + k) * .32 * max(0., 1.3 - position.y); }`)},Rs(i)}function v0(){let i=new jt(!1,!0),t=(e,n,s)=>[[e*.5,n],[e,n+(s-n)*.35],[e,n+(s-n)*.7],[e*.45,s]];i.loft([[.3,t(.09,.34,.6)],[.12,t(.115,.3,.6)],[-.2,t(.09,.36,.58)],[-.34,t(.06,.42,.56)]],Hr),i.loft([[.5,t(.075,.56,.76)],[.4,t(.085,.52,.78)],[.24,t(.07,.42,.64)]],Hr),i.box(0,.57,.55,.075,.08,.16,Hr),i.box(0,.62,.635,.04,.035,.03,ei);for(let e of[-1,1])i.box(e*.06,.74,.4,.045,.1,.03,Hr,0,.3,1),i.box(e*.045,.68,.497,.02,.02,.02,ei);i.quad([-.02,.54,-.32],[.02,.54,-.32],[.012,.78,-.52],[-.012,.78,-.52],Hr),i.quad([.02,.54,-.32],[-.02,.54,-.32],[-.012,.78,-.52],[.012,.78,-.52],Hr);for(let[e,n,s]of[[.07,.2,1],[-.07,.2,-1],[.06,-.25,-1],[-.06,-.25,1]])i.lw=[s,.4],i.cyl(e,0,n,.022,.42,Hr,5,"y",.042);return i.geo()}var g0=new G(0,1,0),wh=new G,Gr=new G,sr=new G,Do=new G,rr=new G,Eh=(i,t,e,n,s)=>{let r=new jt;return r.cyl(0,0,0,t,i,n,7,"y",e),r.ball(0,0,0,t,t,t,n,n,7,4),s&&s(r,i),r.geo()},k2=(i,t)=>i.ball(0,t+.02,0,.045,.055,.045,Is,Is,6,4),H2=(i,t)=>i.box(0,t-.03,.05,.1,.08,.24,ei),td={bike:{hip:[0,.9,-.3],lean:.3,bar:[0,1.04,.46],grip:[.31,0,-.06],peg:[.17,.36,-.12],ground:1,helmet:1},cycle:{hip:[0,.98,-.34],lean:.34,bar:[0,1.02,.42],grip:[.24,0,-.1],crank:[.12,.32,.02,.16],ground:1},auto:{hip:[0,.78,.14],lean:.12,bar:[0,1,.66],grip:[.26,0,-.06],peg:[.16,.4,.52]},jeep:{hip:[-.36,.72,-.22],lean:-.06,wheel:[-.36,1.06,.32,.17],peg:[.12,.42,.52]}},ed={m:"#d9482b",f:"#c21f7a"},Th=class{constructor(t,e,n,s="m"){let r=this.s=td[t];this.g=new yn,this.t=0,this.crank=0,this.stand=0,this.ax=0;let o=p=>{let m=new Kt(p,e);return m.castShadow=n,m},a=s==="f",l=P(ed[s]),c=P(a?"#f2c14e":"#29405e");{let p=new jt;if(p.loft([[-.12,[[.1,0],[.14,.3],[.09,.5]]],[-.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.12,[[.1,0],[.14,.3],[.09,.5]]]],l),p.cyl(0,.5,0,.05,.1,Is,7),a){p.cyl(0,.16,-.17,.02,.46,qa,6,"y",.04),p.ball(0,.14,-.17,.032,.05,.032,c,c,6,4);for(let m of[-1,1])p.box(m*.1,.12,.15,.08,.4,.03,c)}this.torso=o(p.geo())}{let p=new jt;p.ball(0,.14,.012,.098,.135,.11,Is,Is,9,7);let m=P("#e8b53a");r.helmet?(p.ball(0,.18,-.02,.135,.14,.15,m,m,10,7),p.box(0,.13,.1,.17,.07,.05,P("#1c2a33"))):p.ball(0,.19,-.022,.108,.115,.115,qa,qa,9,6),p.box(0,.11,.112,.024,.045,.026,Is),this.head=o(p.geo()),this.head.position.y=.57,this.torso.add(this.head)}this.torso.rotation.order=this.head.rotation.order="YXZ",this.g.add(this.torso);let f=Eh(.29,.058,.046,l),h=Eh(.27,.043,.034,Is,k2),d=Eh(.42,.092,.068,c),u=Eh(.42,.066,.05,c,H2);this.limbs=[1,-1].flatMap(p=>[{s:p,arm:1,a:o(f),b:o(h),l:.29,k:.29},{s:p,arm:0,a:o(d),b:o(u),l:.42,k:.42}]);for(let p of this.limbs)this.g.add(p.a,p.b);if(r.bar){let p=new jt,m=r.grip[0];p.cyl(-m-.06,0,r.grip[2],.02,m*2+.12,ei,6,"x");for(let g of[-1,1])p.cyl(g*m-.06,0,r.grip[2],.03,.12,ei,6,"x");if(t!=="auto"){if(p.box(0,-.72,.17,.07,.74,.07,Qu),t==="bike"){p.box(0,-.22,.25,.18,.2,.1,P("#fff6d8"));for(let g of[-1,1])p.cyl(g*.26,.02,-.02,.008,.16,ei,4),p.ball(g*.27,.2,-.02,.06,.04,.015,ei,ei,6,4)}}else p.box(0,-.4,0,.07,.42,.07,ei);this.bar=o(p.geo()),this.bar.position.set(...r.bar)}if(r.wheel){let p=new jt,m=r.wheel[3];for(let g=0;g<14;g++){let x=g/14*6.283;p.ball(Math.sin(x)*m,Math.cos(x)*m,0,.038,.038,.02,ei,ei,5,3)}p.box(0,-.012,0,m*1.9,.03,.02,ei),p.box(0,-m,0,.03,m,.02,ei),this.bar=o(p.geo()),this.bar.position.set(...r.wheel.slice(0,3)),this.bar.rotation.order="ZYX"}if(this.g.add(this.bar),r.crank){let p=new jt,m=r.crank[3];for(let g of[-1,1])p.box(g*.07,g>0?0:-m,0,.02,m,.025,Qu),p.box(g*.12,g*m-.012,0,.1,.025,.07,ei);p.cyl(-.06,0,0,.09,.012,Qu,12,"x"),this.pedal=o(p.geo()),this.pedal.position.set(0,r.crank[1],r.crank[2]),this.g.add(this.pedal)}}reach(t,e,n,s){sr.subVectors(n,e);let r=sr.length()||.01,o=t.l+t.k-.004;r>o&&(n.copy(e).addScaledVector(sr,o/r),sr.subVectors(n,e),r=o),sr.divideScalar(r);let a=(t.l*t.l-t.k*t.k+r*r)/(2*r),l=Math.sqrt(Math.max(0,t.l*t.l-a*a));if(rr.copy(s).addScaledVector(sr,-s.dot(sr)).normalize(),Do.copy(e).addScaledVector(sr,a).addScaledVector(rr,l),t.a.position.copy(e),t.a.quaternion.setFromUnitVectors(g0,rr.subVectors(Do,e).normalize()),t.b.position.copy(Do),rr.subVectors(n,Do).normalize(),t.arm)t.b.quaternion.setFromUnitVectors(g0,rr);else{let c=rr.clone(),f=new G().crossVectors(c,new G(0,0,1)).normalize(),h=new G().crossVectors(f,c);t.b.quaternion.setFromRotationMatrix(new Se().makeBasis(f,c,h))}}update(t,e){let n=this.s,s=e.vf||0,r=Math.min(1,t*7),o=e.steer||0;this.t+=t,this.ax+=((e.ax||0)-this.ax)*r;let a=Math.abs(s)<1.3?1:0;this.stand+=(a*(n.ground||0)-this.stand)*Math.min(1,t*6),n.crank&&(this.crank+=s*t*1.25,this.pedal.rotation.x=this.crank);let l=e.lean||0,c=n.crank?Math.sin(this.crank)*.05*Math.min(1,Math.abs(s)/4):0,f=this.torso;f.position.set(...n.hip),f.position.y+=Math.sin(this.t*1.7)*.004+(e.hv||0)*.02,f.rotation.set(n.lean+Math.min(.28,Math.max(0,s)*.009)*(n.ground||.2)-this.ax*.011,-o*.12,-l*.35+c-(n.ground?0:(e.roll||0)*1.6)),this.head.rotation.set(-f.rotation.x*.85+Math.sin(this.t*.5)*.03,o*.9+(a?Math.sin(this.t*.7)*.35:Math.sin(this.t*.33)*.08),-l*.4-c),n.wheel?this.bar.rotation.set(-.45,0,-o*3.2):this.bar.rotation.y=o*(n.ground?.8:1.1),this.torso.updateMatrix(),this.bar.updateMatrix();for(let h of this.limbs){let d=h.s;if(h.arm)wh.set(d*.17,.47,0).applyMatrix4(f.matrix),n.wheel?Gr.set(d*n.wheel[3]*.96,.05,-.02).applyMatrix4(this.bar.matrix):Gr.set(d*n.grip[0],n.grip[1]+.03,n.grip[2]).applyMatrix4(this.bar.matrix),this.reach(h,wh,Gr,rr.set(d*.8,-.7,-.35).clone());else{if(wh.set(n.hip[0]+d*.1,n.hip[1],n.hip[2]+.04),n.crank){let u=this.crank+(d>0?0:Math.PI);Gr.set(d*n.crank[0],n.crank[1]+Math.cos(u)*n.crank[3]+.05,n.crank[2]+Math.sin(u)*n.crank[3])}else Gr.set((n.wheel?n.hip[0]:0)+d*n.peg[0],n.peg[1]+.04,n.peg[2]+(n.wheel&&d<0?Math.max(0,this.ax)*.004:0));d>0&&n.ground&&(Do.set(.36,.07/Math.max(.2,1),n.hip[2]+.12),Gr.lerp(Do,this.stand)),this.reach(h,wh,Gr,rr.set(d*.25,.5,1).clone())}}}};function _0(){let i=new jt,t=P("#c04a8a");i.box(.26,.98,-.7,.36,.55,.24,t,0,.9,.8),i.ball(.26,1.68,-.68,.1,.135,.11,Is,Is,8,6),i.ball(.26,1.73,-.71,.112,.12,.12,qa,qa,8,5),i.box(.26,.92,-.46,.34,.16,.5,t),i.box(.26,.5,-.24,.3,.44,.14,t);for(let e of[-1,1])i.box(.26+e*.21,1.16,-.54,.08,.1,.36,t);return i.geo()}var or=P("#efe6d2"),ar=P("#f4f1ea"),Ps=P("#22262a"),Gn=P("#b9b2a4"),lr=P("#1c2f3b"),pn=P("#c9cdd0"),No=P("#fff6d8"),Ya=P("#d9a62e"),$a=P("#b3201c"),Rh=P("#1f7a46"),G2=P("#e3a08a"),vn=P("#fbf7ee"),nd=P("#b5563a"),Vi=P("#a5793a"),ps=P("#6b4a20"),Ch=336,wi=76,V2=[["\u0938\u0947\u0932","50% \u0924\u0915 \u091B\u0942\u091F","#e4572e","#fff3d0"],["\u0928\u0935\u093E \u0938\u093F\u0928\u0947\u092E\u093E","\u0930\u094B\u091C 4 \u0936\u094B","#2b2350","#ffd27a"],["\u092B\u0942\u0921 \u0915\u094B\u0930\u094D\u091F","\u092B\u0930\u093E, \u091A\u0940\u0932\u093E, \u0921\u094B\u0938\u093E","#1f7a46","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"]],Ih=class{constructor(t,e){this.W=t,this.m=new jt,this.g=new jt,this.q={p:[],uv:[],ix:[]},this.folk=[],this.signs=[],this.faces=[];let n=(r,o,a,l)=>this.sign(r,o,a,l);if(t.reg.id==="raipur"){let r="#7a1420",o="#ffffff";for(let[a,l,c,f,h,d,u,p,m]of[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","CITY CENTER MALL",r,"#ffe7b0",58,17,24,"#a3323a"],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","LALGANGA SHOPPING MALL","#17365c",o,36,14.5,14,"#2f5f8e"],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","MAGNETO THE MALL","#2a2140","#ffd27a",64,19,28,"#6a4a9a"],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","CITY MALL 36","#0f4f6a",o,46,16,20,"#2f8fae"],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","AMBUJA CITY CENTRE","#7a3a12","#fff0d0",60,18,26,"#c9803a"],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","ZORA THE MALL","#1b1c22","#ffe08a",60,19,26,"#c9a03a"],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","COLORS MALL","#a3195b",o,44,15,18,"#e4572e"]])this.mall(e[a],n(l,c,f,h),{w:d,h:u,bay:p,trim:m});this.dmart(e.dmart),this.vishal(e.vishal1),this.vishal(e.vishal2),this.jai(e.jai),this.clock(e.ghadi),this.statue(e.statue),this.temple(e.ram),this.portal(e.radiant,n("\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","THE RADIANT WAY SCHOOL","#14407a","#ffe08a"),"#e9e2d0","#14407a"),this.block(e.radiant,{sign:[0,Ch+12*wi,1024,wi]}),this.portal(e.samta,n("\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","SAMTA COLONY","#8a1c2c",o),"#efe6d2","#8a1c2c"),this.portal(e.shankar,n("\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","SHANKAR NAGAR","#1f6a4a",o),"#efe6d2","#1f6a4a"),this.portal(e.brahman,n("\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","BRAHMANPARA","#c9681c","#fff6dc"),"#f3ead8","#c9681c"),this.portal(e.aiims,n("\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS RAIPUR","#1b4f8a",o),"#f4f1ea","#1b4f8a"),this.portal(e.energy,n("\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","ENERGY PARK","#2f7a2f","#fff6b0"),"#e8e2d2","#2f7a2f"),this.mall(e.airport,n("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","SWAMI VIVEKANANDA AIRPORT","#1c3f6a",o),{w:70,h:15,bay:44,trim:"#8fa3b0",plain:1})}else{this.mall(e.surya,n("\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","SURYA TREASURE ISLAND","#8a3a12","#ffe9a8"),{w:60,h:18,bay:26,trim:"#d98a2e"}),this.portal(e.bsp,n("\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","BHILAI STEEL PLANT","#1c3f6a","#ffffff"),"#d9d2c4","#1c3f6a",1.5,[.77,.63]),this.works(e.bsp);{let r=n("\u0906\u0908\u0906\u0908\u091F\u0940 \u092D\u093F\u0932\u093E\u0908","IIT BHILAI","#5a1f2a","#ffffff");this.portal(e.iit,r,"#c9805a","#5a1f2a",1.5),this.block(e.iit,{w:56,d:15,floors:4,wall:"#d9a27c",trim:"#5a1f2a",sign:r,far:110})}{let r=n("\u0938\u0940\u090F\u0938\u0935\u0940\u091F\u0940\u092F\u0942 \u092D\u093F\u0932\u093E\u0908","CSVTU BHILAI","#7a1420","#ffe7b0");this.portal(e.csvtu,r,"#efe6d2","#7a1420",1.3),this.block(e.csvtu,{w:54,d:15,floors:3,wall:"#ead9b8",trim:"#7a1420",sign:r,far:110})}this.portal(e.maitri,n("\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","MAITRI BAGH ZOO","#2f6a2f","#fff6b0"),"#e8d9b0","#2f6a2f"),this.portal(e.bit,n("BIT \u0926\u0941\u0930\u094D\u0917","BIT DURG","#14407a","#ffffff"),"#efe6d2","#14407a"),this.portal(e.rungta,n("\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","RUNGTA UNIVERSITY","#7a1420","#ffffff"),"#efe6d2","#7a1420");{let r=n("\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","SECTOR 9 HOSPITAL","#b3201c","#ffffff");this.portal(e.sector9,r,"#f4f1ea","#b3201c"),this.block(e.sector9,{w:52,floors:4,wall:"#f4f1ea",trim:"#b3201c",sign:r})}this.portal(e.jayanti,n("\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","JAYANTI STADIUM","#1f5a7a","#ffffff"),"#efe6d2","#1f5a7a")}this.gate(e.gate),t.homes=t.reg.id==="raipur"?[this.home("m",81.5985,21.2212),this.home("f",81.6632,21.2398)]:[this.home("m",81.3325,21.16,1),this.home("f",81.3385,21.157,1)];let s=De.v?.5:1;this.tex=pi(Hn(1024*s,2048*s,r=>{r.scale(s,s),this.paint(r)})),this.tex.anisotropy=8,t.addPlain(this.m,!0),this.pane=new Ce({vertexColors:!0}),De.v||(this.pane.onBeforeCompile=r=>{Object.assign(r.uniforms,{uh:Jt.hor,ut:Jt.top,un:Jt.night}),r.fragmentShader=`uniform vec3 uh, ut; uniform float un;
`+r.fragmentShader.replace("#include <opaque_fragment>",`vec3 rv = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float fr = .16 + .5 * pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.); outgoingLight += mix(uh, ut, smoothstep(.02, .55, rv.y)) * (rv.y < 0. ? .45 : 1.) * fr * (1. - un * .85);
#include <opaque_fragment>`)}),this.pane.emissive=new zt("#ffd890"),t.split(this.g.geo(),this.pane),this.ink=new Ce({map:this.tex,emissive:16777215,emissiveMap:this.tex,emissiveIntensity:.3}),t.split(t.flatGeo(this.q),this.ink)}sign(t,e,n,s){this.signs.push([t,e,n,s]);let r=Ch+(this.signs.length-1)*wi;if(r>2048-wi)throw new Error("sign picture is full");return[0,r,1024,wi]}paint(t){t.textAlign="center",t.textBaseline="middle";let e=(n,s,r,o=700)=>{do t.font=`${o} ${n--}px ${cn}`;while(t.measureText(s).width>r)};this.signs.forEach(([n,s,r,o],a)=>{let l=Ch+a*wi;t.save(),t.beginPath(),t.rect(0,l,1024,wi),t.clip(),t.fillStyle=r,t.fillRect(0,l,1024,wi),t.fillStyle=o,e(54,n,480),t.fillText(n,262,l+wi*.55),e(47,s,460),t.fillText(s,772,l+wi*.54),t.restore()}),t.translate(0,-696),V2.forEach(([n,s,r,o],a)=>{let l=a*256;if(t.fillStyle=r,t.fillRect(l,704,256,320),t.strokeStyle=o,t.lineWidth=5,t.strokeRect(l+12,716,232,296),t.fillStyle=o,a<3){if(t.beginPath(),a===0)for(let c=0;c<16;c++){let f=c%2?44:62,h=c/16*6.283;t.lineTo(l+128+Math.sin(h)*f,800+Math.cos(h)*f)}else a===1?t.arc(l+128,800,52,0,7):t.ellipse(l+128,812,66,34,0,0,7);t.fill(),t.fillStyle=r,a===1&&(t.beginPath(),t.moveTo(l+112,772),t.lineTo(l+156,800),t.lineTo(l+112,828),t.fill()),a===0&&(t.font=`700 58px ${cn}`,t.fillText("%",l+128,806)),t.fillStyle=o}e(58,n,214),t.fillText(n,l+128,a<3?910:830),e(34,s,214,600),t.fillText(s,l+128,a<3?966:890)})}pic(t,e,n,s,r,o,a){let l=Math.cos(o),c=Math.sin(o),f=this.q,h=f.p.length/3;for(let[d,u]of[[-1,0],[1,0],[1,1],[-1,1]])f.p.push(t+l*d*s/2,e+u*r,n-c*d*s/2),f.uv.push((a[0]+(d+1)/2*a[2])/1024,1-(a[1]+(1-u)*a[3])/2048);f.ix.push(h,h+1,h+2,h,h+2,h+3)}wall(t,e,n=4){let s=this.W,r=s.dry(t.x,t.z,150,n)||s.nearest(t.x,t.z,200),o=t.x-r.x,a=t.z-r.z,l=Math.hypot(o,a)||1;if(l<14){let A=t.side||1;o=r.dz*A,a=-r.dx*A}else o/=l,a/=l;let c=r.e.w/2+1,f=null,h=r.x+r.dx*(t.along||0),d=r.z+r.dz*(t.along||0);for(;c<l+60&&(f=s.hit(h+o*c,d+a*c,.1),!(f&&!f[3]));c+=.25);if(!f)return null;let u=f[0],p=f[1],m=Math.atan2(u,p),g=Math.cos(m),x=-Math.sin(m),y=h+o*c+u*f[2],S=d+a*c+p*f[2],M=A=>s.hit(y+g*A-u*.7,S+x*A-p*.7,.05)&&!s.hit(y+g*A+u*1.6,S+x*A+p*1.6,.05),w=0,b=0;for(;w>-70&&M(w-1);)w--;for(;b<70&&M(b+1);)b++;let v=Math.min(e,b-w-.4),_=Math.max(w+v/2+.2,Math.min(b-v/2-.2,0));return y+=g*_,S+=x*_,this.frame(t,y,S,m,v,r)}frame(t,e,n,s,r,o){let a=Math.sin(s),l=Math.cos(s),c=Math.cos(s),f=-Math.sin(s),h=(u,p)=>[e+c*u+a*p,n+f*u+l*p],d={at:h,a:s,w:r,nx:a,nz:l,box:(u,p,m,g,x,y,S,M,...w)=>{let[b,v]=h(u,m);(M?this.g:this.m).box(b,p,v,g,x,y,S,s,...w)},pic:(u,p,m,g,x,y)=>{let[S,M]=h(u,m);this.pic(S,p,M,g,x,s,y)},man:(u,p,m,g,x=0)=>{let[y,S]=h(u,p);this.W.hit(y,S,.3)||this.folk.push({x:y,z:S,k:m,c:g,h:s+x,ph:u*3,sv:0,talk:1,jump:0})},car:(u,p,m,g=0)=>{let[x,y]=h(p,m);if(!this.W.free(x,y,1.2,.4))return;let S=Ne[u].cols;this.W.place({items:this.W.parked},u,x,y,s+g,1,0,S[Math.abs(Math.round(p*7))%S.length]),this.W.solid(x,y,1)}};t.x=e+a*4,t.z=n+l*4,t.rx=o.x,t.rz=o.z,t.dx=o.dx,t.dz=o.dz,t.e=o.e,t.w=o.e.w;for(let u=-r/2;u<=r/2;u+=1.6){let[p,m]=h(u,.5);this.W.solid(p,m,.9)}return d}glass(t,e,n,s,r,o,a,l){t.box(e,n,s,r,o,.16,lr,1);for(let c=0;c<=a;c++)t.box(e-r/2+r*c/a,n,s+.08,.1,o,.12,pn);for(let c=0;c<=l;c++)t.box(e,n+(o-.1)*c/l,s+.08,r,.1,.12,pn)}mall(t,e,n){let s=t.x,r=t.z,o=Math.min(30,n.w*.6),a=this.wall(t,n.w);(!a||a.w<o)&&(t.x=s,t.z=r,a=this.wall(t,n.w,9)),(!a||a.w<o)&&(t.x=s,t.z=r,a=this.stand(t,n.w,24));let l=a.w,c=n.h,f=this.W;{let p=1;for(;p<26&&[-.3,0,.3].every(m=>{let[g,x]=a.at(l*m,-p-1);return f.hit(g,x,.05)});)p++;a.box(0,0,-p/2-.4,l-.1,c-2.3,p+.8,or),a.box(0,c-2.3,-p/2-.4,l+.1,.5,p+1,ar);for(let m of[-1,1])a.box(m*l*.3,c-1.8,-p*.5,3,1.4,2.4,Gn)}let h=Math.min(n.bay,l*.5),d=P(n.trim),u=(l-h)/2;a.box(0,0,.55,l,c-2,1.1,or),a.box(0,c-2,.65,l+.4,.5,1.5,d),a.box(0,0,1,h+2.4,c+1.2,1.4,d),this.glass(a,0,4.9,1.75,h,c-8.4,Math.round(h/2),4),a.box(0,c-3.1,1.9,h+.6,3.2,.3,P(this.signs[(e[1]-Ch)/wi][2]));{let p=Math.min(h,34);a.pic(0,c-1.5-p*.04,2.07,p,p*.08,e)}this.glass(a,0,.2,1.75,h*.62,3.5,6,1),a.box(0,3.9,3.4,h*.8,.45,4.6,ar),a.box(0,3.84,3.4,h*.7,.06,3.6,No,1,1,1,!0);for(let p of[-1,1]){a.box(p*h*.36,0,5.2,.5,3.9,.5,pn);let[m,g]=a.at(p*h*.36,5.2);this.W.solid(m,g,.4)}a.box(0,0,3.6,h*.86,.12,5,Gn);for(let p of[-1,1]){let m=Math.max(1,Math.floor(u/7.5));for(let g=0;g<m;g++){let x=p*(h/2+1.4+(u-1.4)*(g+.5)/m),y=Math.min(5.6,(u-1.4)/m-1);this.glass(a,x,.3,1.2,y,3.2,3,1),a.box(x,3.7,1.7,y+.5,.16,1.3,d),n.plain||a.box(x,5.2,1.18,y*.74+.3,y*.92+.3,.14,Ps),n.plain||a.pic(x,5.35,1.27,y*.74,y*.92,[(g+(p>0?2:0))%4*256,8,256,320]),a.box(x,c-4.2,1.18,y,.3,.2,d),a.box(x-p*y*.62,0,1.35,.45,c-2,.7,ar)}}for(let p=-2;p<=2;p++)if(p){let[m,g]=a.at(p*h*.22,7);this.m.cyl(m,0,g,.55,.6,P("#b5654a"),10,"y",.7),this.m.ball(m,1,g,.75,.6,.75,P("#6f9a3a"),P("#3f5e25"),7,5),this.W.solid(m,g,.7)}[["shirt","#2f6fae"],["sari","#c04a8a"],["kurta","#e8b53a"],["shirt","#3f8f5f"],["sari","#d9482b"],["shirt","#f0ece0"]].forEach(([,p],m)=>a.man((m-2.5)*2.1,5.8+m%3*.9,[0,2,1,0,2,0][m],p,m%2?1.3:-1.6));for(let p=0;p<8;p++)a.car(p%3?"bike":p%2?"car":"suv",(p<4?-1:1)*(h*.55+3+p%4*3),8.5,p%2?.1:Math.PI)}stand(t,e,n){let s=this.W,r=s.dry(t.x,t.z,150,5)||s.nearest(t.x,t.z,200),o=Math.atan2(r.x-t.x,r.z-t.z),a=Math.sin(o),l=Math.cos(o),c=t.x,f=t.z,h=(u,p)=>{for(let m=-e/2;m<=e/2;m+=4)for(let g=-n;g<=12;g+=4)if(s.hit(u+Math.cos(o)*m+a*g,p-Math.sin(o)*m+l*g,1.5)||(s.nearest(u+Math.cos(o)*m+a*g,p-Math.sin(o)*m+l*g,20)?.d??99)<7)return!1;return!0};t:for(let u=0;u<70;u+=4)for(let p=0;p<16;p++){let m=p/16*6.283,g=t.x+Math.sin(m)*u,x=t.z+Math.cos(m)*u;if(h(g,x)){c=g,f=x;break t}}let d=this.frame(t,c,f,o,e,r);for(let u=-e/2+2;u<e/2;u+=3.4)for(let p=-n+2;p<0;p+=3.4){let[m,g]=d.at(u,p);s.solid(m,g,2.5)}return d}dmart(t){let r=this.W,o=this.stand(t,38,24),a=o.a;o.box(0,0,-24/2,38,10.5,24,ar),o.box(0,10.5,-24/2,38+.5,.5,24+.5,Rh),o.box(0,10.5-2.9,.15,38,.5,.4,P("#e98a1f")),o.box(0,10.5-2.2,.2,19,2.3,.5,P("#f4f1ea")),o.pic(0,10.5-2,.47,18,1.8,this.sign("\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D MART","#f4f1ea","#1d6b3c")),this.glass(o,0,.2,.2,13,3.6,7,1),o.box(0,4,2.2,16,.4,4.4,Rh),o.box(0,3.95,2.2,14,.05,3.6,No,1,1,1,!0);for(let f of[-1,1])o.box(f*7.6,0,4,.4,4,.4,pn),this.glass(o,f*13,1,.15,8,2.6,4,1),o.box(f*13,4.3,.15,2.6,3,.1,Ps),o.pic(f*13,4.4,.23,2.24,2.8,[f>0?512:0,8,256,320]),o.box(f*38*.47,0,.1,1.2,10.5,.5,Rh);let l=this.m,c=P("#aeb4b8");for(let f=0;f<7;f++){let[h,d]=o.at(9.4+f*.42,2.2);l.box(h,.45,d,.3,.5,.95,f%2?c:pn,a,1.25,1.1),l.box(h,.98,d,.34,.05,.1,$a,a);for(let u of[-.35,.35]){let[p,m]=o.at(9.4+f*.42,2.2+u);l.box(p,.05,m,.2,.4,.06,c,a)}}o.box(0,0,9,38,.05,14,P("#8f8b84"));for(let f=-38/2+1;f<38/2;f+=3)o.box(f,.05,12,.1,.02,5,ar);for(let f=0;f<9;f++)o.car(["car","suv","car","auto","car"][f%5],-38/2+2.5+f*3+(f>4?6:0),12,f%3?0:Math.PI);for(let f=0;f<6;f++)o.car("bike",-16+f*1.3,4,.2);[[-3,5,0,"#2f6fae",1.2],[-1.9,5.4,2,"#c04a8a",-1.5],[2.4,6,1,"#e8b53a",.4],[5,5,0,"#d9482b",2],[8.4,4.2,2,"#1f8a8a",-.6]].forEach(f=>o.man(...f))}vishal(t){let e=this.wall(t,26);if(!e)return;let n=e.w,s=9.6,r=P("#f3c62c");e.box(0,0,.5,n,s,1,P("#a3141c")),e.box(0,s-3.1,.8,n-.6,2.5,.8,r);let o=Math.min(n-1.4,21);e.pic(0,s-3,1.22,o,o*.11,this.vs||=this.sign("\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","VISHAL MEGA MART","#f3c62c","#a3141c"));let a=Math.max(2,Math.round((n-6)/6)),l=(n-6)/a;this.glass(e,0,.15,1.05,4.6,3.3,4,1),e.box(0,3.6,2,6,.3,2.4,r),e.box(0,3.55,2,5,.05,1.8,No,1,1,1,!0);for(let c=0;c<a;c++){let f=(c<a/2?-1:1)*(3+l*((c<a/2?c:c-Math.ceil(a/2))+.5));this.glass(e,f,.5,1.05,l-.8,2.9,3,1),e.box(f,3.9,1.03,2.1,2.4,.1,Ps),e.pic(f,3.98,1.1,1.8,2.25,[c%3*256,8,256,320]);for(let h of[-.8,.8]){let[d,u]=e.at(f+h,1.2);this.m.cyl(d,.7,u,.16,.95,P(["#e4572e","#2f6fae","#3f8f5f","#c04a8a"][(c+(h>0?1:0))%4]),7,"y",.13),this.m.ball(d,1.82,u,.1,.13,.1,Gn,Gn,7,5)}}e.man(-1.6,3.6,0,"#e8b53a",1.4),e.man(-.5,3.8,2,"#1f8a8a",-1.6),e.man(4,3.2,1,"#f0ece0",.3);for(let c=0;c<5;c++)e.car("bike",-n/2+1.5+c*1.3,3.6,.15)}jai(t){let e=this.m,n=this.W,s=t.x,r=t.z,o=P("#f0b51f"),a=P("#17181a"),l=P("#c98f74"),c=P("#f3efe8");e.cyl(s,0,r,5.9,.09,P("#b9a99c"),40),e.cyl(s,.09,r,5,.5,P("#b8876c"),32),e.cyl(s,.59,r,4.1,.06,P("#b79a55"),28),e.cyl(s,.65,r,2.3,.22,l,8),e.cyl(s,.87,r,1.75,.22,P("#9c5f49"),8);for(let u=0;u<44;u++){let p=u/44*6.283,m=u%2?o:a;e.box(s+Math.sin(p)*5.02,.06,r+Math.cos(p)*5.02,.72,.42,.3,m,p,1,.7)}for(let u=0;u<14;u++){let p=(u+.5)/14*6.283,m=4.5,g=Math.sin(p),x=Math.cos(p),y=s+g*m,S=r+x*m,M=Math.PI/14,w=s+Math.sin(p+M)*4.6,b=r+Math.cos(p+M)*4.6;e.box(y,.66,S,1.5,.82,.09,c,p),e.box(y+g*.06,.78,S+x*.06,1.15,.56,.03,P("#d9b8a6"),p),e.box(w,.55,b,.16,1.5,.16,a,p+M);for(let v of[1.62,1.86])e.box(y,v,S,2,.05,.05,a,p)}e.box(s,1.09,r,2,5.4,2,c,0,.66,.66),e.box(s,6.49,r,1.32,.5,1.32,c,0,.45,.45),e.cyl(s,6.99,r,.2,.16,c,8),e.ball(s,7.24,r,.17,.2,.17,c,c,8,6);for(let u=0;u<4;u++){let p=u*Math.PI/2,m=Math.sin(p),g=Math.cos(p);e.box(s+m*.985,1.35,r+g*.985,.92,.62,.06,P("#3a3230"),p);for(let x=0;x<4;x++)e.box(s+m*1.02,1.46+x*.11,r+g*1.02,.7-x%2*.16,.035,.04,P("#c9b27a"),p);e.cyl(s+m*.79,4.9,r+g*.79,.2,.07,P("#d8d0c2"),12,u%2?"x":"z")}let f=this.sign("\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","JAISTAMBH CHOWK","#0f8a63","#ffffff"),h=[];for(let u of new Set([...n.near(s,r,40)].map(p=>p[0])))if(u.o&&u.k<=2)for(let p=0;p<u.N-1;p++){let m=Math.hypot(u.x[p]-s,u.z[p]-r),g=Math.hypot(u.x[p+1]-s,u.z[p+1]-r);if((m-24)*(g-24)>=0)continue;let x=(24-m)/(g-m),y=Math.hypot(u.x[p+1]-u.x[p],u.z[p+1]-u.z[p]);h.push([u.x[p]+(u.x[p+1]-u.x[p])*x,u.z[p]+(u.z[p+1]-u.z[p])*x,(u.x[p+1]-u.x[p])/y,(u.z[p+1]-u.z[p])/y])}this.frames=0;let d=new Set;h.forEach((u,p)=>{if(d.has(p))return;let m=h.findIndex((w,b)=>b>p&&!d.has(b)&&u[2]*w[2]+u[3]*w[3]<-.7&&Math.hypot(u[0]-w[0],u[1]-w[1])<18);if(m<0)return;d.add(m),this.frames++;let g=(u[0]+h[m][0])/2,x=(u[1]+h[m][1])/2,y=Math.atan2(g-s,x-r),S=Math.cos(y),M=Math.sin(y);e.box(g,0,x,.5,5.6,.5,o,y),e.box(g,5.2,x,8.4,.16,.16,o,y),e.box(g,5.7,x,8.4,.16,.16,o,y),e.box(g,0,x,.9,.7,.9,a,y),n.solid(g,x,.45);for(let w of[-2.6,2.6]){let b=g+S*w,v=x-M*w;e.box(b,5.05,v,2.9,.95,.1,o,y);for(let _ of[1,-1])this.pic(b+M*.07*_,5.12,v+S*.07*_,2.75,.8,_>0?y:y+Math.PI,[w>0==_>0?512:0,f[1],512,wi])}})}clock(t){let e=this.m,[n,s]=t.tower,r=P("#a4452c"),o=this.faces;for(let[l,c,f,h]of[[0,5.2,.35,Gn],[.35,4.3,.35,Gn],[.7,3.4,1.2,r],[1.9,2.5,7.4,or],[9.3,3,.3,r],[9.6,2.7,2.7,ar],[12.3,3.1,.3,r],[14.2,2.5,.22,r],[14.42,2.1,.9,or]])e.box(n,l,s,c,f,c,h,0,l>14.3?.15:1,l>14.3?.15:1);for(let l of[-1,1])for(let c of[-1,1])e.box(n+l*.95,12.6,s+c*.95,.3,1.6,.3,or),e.box(n+l*1.2,1.9,s+c*1.2,.28,7.4,.28,r);e.cyl(n,13,s,.55,.75,Ya,12,"y",.28),e.ball(n,12.95,s,.13,.13,.13,Ps,Ps,6,4),e.cyl(n,15.3,s,.05,.7,Ya,5);for(let l=0;l<4;l++){let c=l*Math.PI/2,f=Math.sin(c),h=Math.cos(c),d=(m,g,x)=>[n+f*x+h*m,10.95+g,s+h*x-f*m],u=[f,0,h],p=(m,g,x)=>{for(let y=0;y<24;y+=2){let S=w=>(y+w)/24*6.283,M=w=>d(Math.sin(S(w))*m,Math.cos(S(w))*m,g);e.quad(d(0,0,g),M(2),M(1),M(0),x,u)}};p(1.06,1.37,r),p(.93,1.39,P("#fffdf4"));for(let m=0;m<12;m++){let g=m/12*6.283,x=m%3?.78:.7,y=m%3?.02:.04,S=Math.sin(g),M=Math.cos(g);e.quad(d(S*x+M*-y,M*x+S*y,1.4),d(S*x+M*y,M*x-S*y,1.4),d(S*.88+M*y,M*.88-S*y,1.4),d(S*.88-M*y,M*.88+S*y,1.4),Ps,u)}o.push([n+f*1.42,10.95,s+h*1.42,c])}let a=new xn(1,1).translate(0,.42,0);this.hands=new sn(a,new tn({color:1380365,side:dn}),8),this.hands.frustumCulled=!1,this.W.scene.add(this.hands),this.o=new Oe,this.o.rotation.order="YXZ",this.min=-1}gate(t){let e=this.W,n=Math.sign(t.x),s=e.nearest(t.x,t.z,200,1),r=[...e.near(s.x,s.z,40)].map(([m,g])=>m!==s.e&&m.k<=1&&!m.br?e.proj(m,g,s.x,s.z):null).filter(Boolean).sort((m,g)=>m.d-g.d)[0]||s,o=(s.x+r.x)/2,a=(s.z+r.z)/2,l=s.dx,c=s.dz;l*n<0&&(l=-l,c=-c);let f=Math.atan2(-l,-c),h=Math.hypot(s.x-r.x,s.z-r.z)/2+5.4,d=(m,g)=>[o+Math.cos(f)*m-l*g,a-Math.sin(f)*m-c*g],u=this.m,p=(m,g,x,y,S,M,w,b=0)=>{let[v,_]=d(m,x);u.box(v,g,_,y,S,M,w,f+b)};t.x=o-l*6,t.z=a-c*6;{let[m,g]=d(5,36),x=e.nearest(m,g,40,1)||s;Object.assign(t,{rx:x.x,rz:x.z,dx:x.dx,dz:x.dz,e:x.e,w:x.e.w})}this.gateAt={x:o,z:a,dx:l,dz:c,half:h};for(let m of[-1,1]){p(m*h,0,0,1.6,9.2,1.6,or),p(m*h,0,0,2,.9,2,$a),p(m*h,9.2,0,2,.4,2,$a);for(let g=1.6;g<26;g+=2.4){p(m*(h+g),0,0,.12,2.6,.12,pn),p(m*(h+g+1.2),2.4,0,2.4,.08,.06,pn),p(m*(h+g+1.2),.5,0,2.4,.08,.06,pn);for(let x=.3;x<2.4;x+=.4)p(m*(h+g+x),.5,0,.03,1.9,.03,pn)}}p(0,7.4,0,h*2,1.8,1.1,or),p(0,9.2,0,h*2+1.4,.3,1.5,$a);{let[m,g]=d(0,.58),x=Math.min(17,h*2-3);this.pic(m,7.5,g,x,1.6,f,this.sign(...e.reg.gate,"#0b5a3c","#ffffff"));let[y,S]=d(0,.2);u.box(y,5.9,S,7,1.1,.16,Rh,f);let[M,w]=d(0,.3);this.pic(M,5.98,w,6.8,.92,f,this.sign("\u091A\u0932\u0935, \u0930\u0926\u094D\u0926\u093E \u0916\u0941\u0932 \u0917\u0947 \u0939\u0947","DRIVE THROUGH","#1f7a46","#ffffff"));for(let b of[-3,3])p(b,6.9,.2,.08,.6,.08,Ps)}for(let m of[-1,1]){let g=h-.9;p(m*(h-1),0,1.4,.5,1.25,.5,Ps);for(let x=0;x<10;x++)p(m*(h-1-x*.1),1.1+x*g/11,1.4,.16,g/11,.1,x%2?$a:ar)}{let m=h+5,[g,x]=d(m,4);u.box(g,0,x,2.6,2.6,2.4,P("#3f6f9a"),f),u.box(g,2.6,x,3.2,.16,3,ar,f);let[y,S]=d(m,5.23);u.box(y,1.1,S,1.7,1.1,.06,lr,f),e.solid(g,x,1.7),this.folk.push({x:d(h+2.6,4)[0],z:d(h+2.6,4)[1],k:0,c:"#b59a62",h:f,ph:1,sv:0,talk:1,jump:0},{x:d(-h-1.8,3)[0],z:d(-h-1.8,3)[1],k:0,c:"#b59a62",h:f-.5,ph:3,sv:0,talk:1,jump:0})}for(let m=-h-26;m<=h+26;m+=.9)if(Math.abs(m)>h-.5){let[g,x]=d(m,0);e.solid(g,x,.6,"gate")}}lot(t,e,n){let s=this.W,r=t.x,o=t.z;for(let a=0;a<600;a+=9)for(let l=0;l<Math.max(1,a/6);l++){let c=l/Math.max(1,a/6)*6.283,f=r+Math.sin(c)*a,h=o+Math.cos(c)*a,d=s.dry(f,h,34,5);if(!d||d.e.k<3||d.d<14)continue;let u=Math.atan2(d.x-f,d.z-h),p=Math.cos(u),m=Math.sin(u),g=!0;for(let x=-e/2-2;x<=e/2+2&&g;x+=3)for(let y=-n-2;y<=9;y+=3){let S=f+p*x+m*y,M=h-m*x+p*y,w=s.nearest(S,M,16);if(s.hit(S,M,1.6)||w&&w.d<w.e.w/2+1||s.inWater(S,M)){g=!1;break}}if(g)return t.x=f,t.z=h,t}return t}home(t,e,n,s=0){let r=this.W,[o,a]=r.at(e,n),l=this.lot({id:"home_"+t,k:t,two:s,x:o,z:a},15,13),c=r.dry(l.x,l.z,60,5)||r.nearest(l.x,l.z,200),f=this.frame(l,l.x,l.z,Math.atan2(c.x-l.x,c.z-l.z),12,c),h=(...w)=>f.box(...w),d=this.m,u=(w,b,v)=>{let[_,A]=f.at(w,b);d.cyl(_,0,A,.2,.34,nd,8,"y",.27),d.ball(_,.55,A,.34,.32,.34,P(v),P("#4f7a2c"),7,5)};for(let w=-4.5;w<6;w+=3)for(let b=-9;b<0;b+=3){let[v,_]=f.at(w,b);r.solid(v,_,2.2)}if(s){let w=t==="m",b=P(w?"#f1e6c8":"#e4def2"),v=P(w?"#3f7a56":"#6f5aa8");h(0,0,-5.4,13.2,.4,11,Gn),h(0,.4,-6.2,12,3.3,8.8,b),h(0,.4,-6.2,12.1,.55,8.9,v),h(0,3.7,-6,12.8,.28,9.8,vn);for(let _ of[-1,1])h(_*6.2,3.98,-6,.2,.65,9.6,b);for(let _ of[-1.25,-10.75])h(0,3.98,_,12.6,.65,.2,b);h(0,4.6,-1.25,12.7,.1,.3,v),h(0,3.2,-.3,5,.22,3,v);for(let _ of[-2.2,2.2])h(_,.4,.9,.34,2.8,.34,vn),h(_,.4,.9,.5,.5,.5,v);h(0,.4,-1.76,1.4,2.4,.1,P("#6b3a22"));for(let _ of[-.8,.8])h(_,.4,-1.76,.16,2.4,.12,v);for(let _ of[-4.1,4.1]){h(_,1.3,-1.77,2.3,1.6,.1,vn),h(_,1.4,-1.73,2,1.4,.1,lr,!0),h(_,2.98,-1.4,2.8,.12,.8,v);for(let A=-3;A<4;A++)h(_+A*.3,1.4,-1.66,.03,1.4,.03,pn)}for(let _=0;_<8;_++)h(6.9,0,-2.2-_*.8,1.3,.45+_*.47,.8,vn);{let[_,A]=f.at(-3.4,-8);d.cyl(_,3.98,A,.75,1.3,P("#1d1f22"),12),d.cyl(_,5.28,A,.75,.25,P("#1d1f22"),12,"y",.3)}u(-3.2,.6,w?"#f0b51f":"#e23d6d"),u(3.2,.6,w?"#d9482b":"#f2c14e"),u(-5.4,1,"#ffffff"),u(5.4,1,"#ffffff"),f.car("bike",3.6,3.2,1.2);{let[_,A]=f.at(-4.6,3.2);d.cyl(_,0,A,.16,2,P("#6b4a30"),7,"y",.11),d.ball(_,2.9,A,1.3,1.15,1.3,P("#7fae45"),P("#3f6a28"),9,6),r.solid(_,A,.5)}}else if(t==="m"){let w=P("#7fb7dc"),b=P("#3f6f9a"),v=P("#a8512f");h(0,0,-5.6,13.6,.5,11.6,Gn),h(0,.5,-6.6,12,3.1,8.8,w),h(0,.5,-6.6,12.1,.7,8.9,b),h(0,3.5,-5.7,14,2.5,12,v,0,.96,.05),h(0,5.9,-5.7,13.5,.18,.5,P("#8a3f24"));for(let _=-6.5;_<6.6;_+=.65)h(_,3.44,.28,.5,.14,.3,P("#c0633c"));for(let _ of[-6,-2,2,6])h(_,.5,-.5,.28,3,.28,pn);h(0,.5,-2.16,1.3,2.3,.1,P("#5a3c26"));for(let _ of[-3.9,3.9])h(_,1.4,-2.16,1.7,1.3,.1,pn),h(_,1.5,-2.12,1.4,1.1,.1,lr,!0);h(0,0,.6,2.4,.25,1,Gn);{let[_,A]=f.at(4.6,3.6);d.box(_,0,A,1,.3,1,b,f.a),d.box(_,.3,A,.62,.8,.62,vn,f.a,.85,.85),d.ball(_,1.4,A,.34,.42,.34,P("#6f9a3a"),P("#3f5e25"),7,5),r.solid(_,A,.6)}{let _=P("#7a5232");for(let[A,E]of[[-5.6,2.4],[-3.7,2.4],[-5.6,3.4],[-3.7,3.4]])h(A,0,E,.09,.5,.09,_);h(-4.65,.42,2.9,2,.08,1.1,P("#d9c9a0"))}f.car("bike",2.4,2.6,1.3),u(-1.7,1,"#d9482b"),u(1.7,1,"#f0b51f")}else{let w=P("#f0b7c4"),b=P("#b3476a");h(0,0,-5,11.4,.4,9.6,Gn),h(0,.4,-5.2,10.4,6.6,8.6,w),h(0,3.6,-5,10.8,.25,9.2,vn),h(0,7,-5.2,10.9,.25,9.1,b);for(let v of[-1,1])h(v*5.3,7.25,-5.2,.2,.7,8.9,vn);h(0,7.25,-.8,10.6,.7,.2,vn),h(3,7.25,-7,3,2.2,3,w),h(3,9.45,-7,3.4,.2,3.4,b),h(-3,7.6,-7,1.3,1.1,1.3,P("#1d1f22")),h(-2.6,3.7,0,4.6,.18,1.9,vn),h(-2.6,4.6,.9,4.6,.08,.08,pn);for(let v=-4.8;v<-.3;v+=.3)h(v,3.85,.9,.04,.8,.04,pn);for(let v of[-4.7,-.5])h(v,.4,.75,.24,3.3,.24,vn);h(-2.6,.4,-.86,1.3,2.3,.1,P("#6b3a22")),h(-2.6,3.85,-.86,1.6,2.2,.1,lr,!0);for(let v of[1.3,4.6])h(2.7,v-.1,-.88,2.3,1.6,.1,vn),h(2.7,v,-.84,2,1.4,.1,lr,!0),h(2.7,v+1.55,-.5,2.7,.12,.9,b);{let v=P("#c9302c");for(let E of[-1,1])h(4.3+E*1.1,0,3,.1,2.2,.1,v);h(4.3,2.2,3,2.4,.1,.1,v);for(let E of[-1,1])h(4.3+E*.6,.6,3,.03,1.6,.03,pn);h(4.3,.55,3,1.4,.08,.5,P("#8a5a34"));let[_,A]=f.at(4.3,3);r.solid(_,A,1)}{let[v,_]=f.at(-2.6,3.4);["#ffffff","#e23d6d","#f2c14e","#2f9e6a","#ffffff"].forEach((A,E)=>d.cyl(v,.02+E*.012,_,1.25-E*.25,.012,P(A),14))}u(-4.9,1.8,"#e23d6d"),u(-.4,1.8,"#f2c14e"),u(1.4,.9,"#e23d6d"),f.car("bike",1.6,3.2,1.2)}for(let w of[-1,1]){h(w*4.7,0,6.2,5.6,1,.22,t==="m"?or:vn),h(w*1.8,0,6.2,.5,1.7,.5,P(s?t==="m"?"#3f7a56":"#6f5aa8":t==="m"?"#3f6f9a":"#b3476a"));for(let b of[2,3.6,5.2,6.8]){let[v,_]=f.at(w*b,6.2);r.solid(v,_,.7)}}let p=Hn(512,96,()=>{}),m=pi(p),[g,x]=f.at(s||t==="m"?0:2.7,s?1.3:t==="m"?.34:-.7),y=new Kt(new xn(3.4,.64),new Ce({map:m,emissive:16777215,emissiveMap:m,emissiveIntensity:.25}));y.position.set(g,s?3.77:t==="m"?3.3:3.28,x),y.rotation.y=f.a,r.scene.add(y),s?h(0,3.42,1.24,3.6,.7,.08,pn):t==="m"?h(0,2.96,.28,3.6,.7,.08,pn):h(2.7,2.94,-.76,3.6,.7,.08,pn),l.sign=w=>{let b=p.getContext("2d");b.fillStyle=t==="m"?"#0f3d63":"#7a1f45",b.fillRect(0,0,512,96),b.fillStyle="#fff3cf",b.textAlign="center",b.textBaseline="middle";let v=58;do b.font=`700 ${v--}px ${cn}`;while(v>16&&b.measureText(w+" \u0915\u0947 \u0918\u0930").width>480);b.fillText(w+" \u0915\u0947 \u0918\u0930",256,52),m.needsUpdate=!0};let[S,M]=f.at(0,4);return Object.assign(l,{hi:s?"\u0930\u093F\u0938\u093E\u0932\u0940 \u0915\u0947 \u0918\u0930":"\u0918\u0930",en:s?"Risali home":"Home",yx:S,yz:M,face:[f.nx,f.nz]}),r.open.push([S,M,11]),l}through(t){let e=this.gateAt,n=(t.x-e.x)*e.dx+(t.z-e.z)*e.dz,s=Math.abs((t.x-e.x)*e.dz-(t.z-e.z)*e.dx);return n>12&&n<60&&s<e.half}portal(t,e,n,s,r=1,o=null){let a=this.W,l=this.m,c={x:t.rx,z:t.rz,dx:t.dx,dz:t.dz,e:t.e},f=(t.x-c.x)*c.dz-(t.z-c.z)*c.dx>=0?1:-1,h=o?t.w+5:9*r,d=P(n),u=P(s),p=null;if(o){let _=c.dx*o[0]+c.dz*o[1]>0?1:-1,A=[-c.dz*_,c.dx*_];[c.dx,c.dz]=A,p=[c.x,c.z,1]}else t:for(let _ of[f,-f])for(let A=0;A<90;A+=4)for(let E of[1,-1])for(let I=t.w/2+3.6;I<t.w/2+12;I+=2){let N=c.x+c.dz*I*_+c.dx*A*E,D=c.z-c.dx*I*_+c.dz*A*E,U=!0;for(let q=-h/2-1;q<=h/2+1&&U;q+=1.5)for(let W of[0,1.6]){let B=N+c.dx*q+c.dz*W*_,z=D+c.dz*q-c.dx*W*_,F=a.nearest(B,z,14);if(a.hit(B,z,.8)||F&&F.d<F.e.w/2+1||a.inWater(B,z)){U=!1;break}}if(U){p=[N,D,_];break t}}if(!p)return;let[m,g,x]=p,y=Math.atan2(-c.dz*x,c.dx*x),S=Math.cos(y),M=Math.sin(y),w=(_,A)=>[m+S*_+M*A,g-M*_+S*A],b=(_,A,E,I,N,D,U,...q)=>{let[W,B]=w(_,E);l.box(W,A,B,I,N,D,U,y,...q)},v=5.4*r;for(let _ of[-1,1]){b(_*h/2,0,0,1.5*r,v,1.5*r,d),b(_*h/2,0,0,1.8*r,.8,1.8*r,u),b(_*h/2,v,0,1.8*r,.35,1.8*r,u),b(_*h/2,v+.35,0,1.2*r,.9,1.2*r,d,.3,.3),o||b(_*h*.27,0,-.1,.08,1.9,h*.42,pn);let[A,E]=w(_*h/2,0);a.solid(A,E,1.1*r);for(let D=0;D<4;D++)b(_*(h/2+1.6+D*1.7),0,0,1.7,1.7,.3,D%2?d:vn);let[I,N]=w(_*(h/2+4.2),0);for(let D of[-2.4,-.8,.8,2.4]){let[U,q]=w(_*(h/2+4.2)+D,0);a.solid(U,q,.6)}}b(0,v-1.7*r,0,h,1.7*r,1,u),b(0,v,0,h+1,.3,1.4,d);for(let _ of[1,-1]){let[A,E]=w(0,.53*_);this.pic(A,v-1.45*r,E,h-1.7*r,Math.min(1.2*r,(h-1.7*r)*.14),_>0?y:y+Math.PI,e)}this.folk.push({x:w(h/2+1.4,1.6)[0],z:w(h/2+1.4,1.6)[1],k:0,c:"#8a7a4a",h:y,ph:2,sv:0,talk:1,jump:0}),t.x=m,t.z=g,t.face=[-c.dz*x,c.dx*x],a.open.push([m-c.dz*x*5,g+c.dx*x*5,13])}block(t,{w:e=44,d:n=13,floors:s=3,wall:r="#efe6d2",trim:o="#14407a",sign:a,far:l=70}){if(!t.face)return;let c=this.W,f=this.m,[h,d]=t.face,u=Math.atan2(h,d),p=Math.cos(u),m=Math.sin(u),g=s*3.4+.8,x=P(r),y=P(o),S=null;t:for(let I=16;I<l;I+=3)for(let N of[0,6,-6,12,-12,20,-20,30,-30]){let D=t.x-h*I+p*N,U=t.z-d*I-m*N,q=!0;for(let W=-e/2;W<=e/2&&q;W+=4)for(let B of[-n/2-1,0,n/2+3]){let z=D+p*W+m*B,F=U-m*W+p*B,V=c.nearest(z,F,16);if(c.hit(z,F,1.5)||V&&V.d<V.e.w/2+2||c.inWater(z,F)){q=!1;break}}if(q){S=[D,U];break t}}if(!S)return;let[M,w]=S,b=(I,N)=>[M+p*I+m*N,w-m*I+p*N],v=(I,N,D,U,q,W,B,z)=>{let[F,V]=b(I,D);(z?this.g:f).box(F,N,V,U,q,W,B,u)},_=n/2;v(0,0,0,e,g,n,x),v(0,0,.1,e+.5,.7,n+.8,y),v(0,g,0,e+.8,.4,n+.8,y);for(let I=1;I<s;I++)v(0,I*3.4+.5,.1,e+.1,.3,n+.7,y);for(let I=0;I<s;I++)for(let N=-e/2+2.6;N<e/2-1;N+=3.4)if(Math.abs(N)>4)for(let D of[1,-1])v(N,I*3.4+1.5,D*(_+.02),2.2,1.5,.08,pn),v(N,I*3.4+1.6,D*(_+.05),2,1.3,.08,lr,!0),v(N,I*3.4+3.05,D*(_+.3),2.6,.1,.7,x);v(0,0,_+1,8,g+1.8,2.4,x),v(0,g+1.8,_+1,8.6,.4,3,y);for(let I=1;I<s;I++)v(0,I*3.4+1.2,_+2.22,5.4,2,.1,lr,!0);v(0,.3,_+2.22,3.6,2.6,.1,Ps),v(0,3.2,_+3.4,7,.3,4,y);for(let I of[-3,3])v(I,0,_+5,.35,3.2,.35,x);if(a){let[I,N]=b(0,_+2.26);this.pic(I,g+.3,N,7.8,.95,u,a)}for(let I=-e/2+2;I<e/2;I+=3.6)for(let N of[-_+2,_-2]){let[D,U]=b(I,N);c.solid(D,U,2.3)}let[A,E]=b(e/2-5,_+6);f.cyl(A,0,E,.06,8,Gn,6);for(let I=0;I<3;I++)f.box(A+.75,7.6-I*.33,E,1.5,.33,.03,[P("#e8751a"),vn,P("#1f7a3d")][I]);t.block=S}statue(t){let e=this.W,n=this.m,s=t.x,r=t.z,o=Math.atan2(t.rx-s,t.rz-r),a=new jt,l=P("#c79a52");n.cyl(s,0,r,13,.55,P("#c9b79a"),32),n.cyl(s,.55,r,12.2,.1,P("#7a9a48"),32),n.cyl(s,.5,r,8.4,.5,Gn,28),n.cyl(s,1,r,7.2,.45,nd,28),n.box(s,1.45,r,9,2.2,7.4,G2,o,.94,.94),n.box(s,3.6,r,8.9,.35,7.3,vn,o),e.solid(s,r,12.6);let c=(w,b,v,_,A,E,I=Vi,N=ps,D=18,U=12)=>a.ball(w,b,v,_,A,E,I,N,D,U),f=3.95;c(0,f+.85,.1,3.5,.95,2.3);for(let w of[-1,1]){c(w*2.35,f+.95,.55,1.55,.85,1.35),c(w*.95,f+.62,1.75,1.75,.55,.75,l,ps);{let b=[[1.55,5.15,0,.78],[1.8,4.75,.02,.74],[1.98,4.3,.06,.68],[2.08,3.85,.12,.62],[2.12,3.4,.22,.58],[2.06,2.95,.4,.55],[1.86,2.55,.72,.52],[1.55,2.25,1.05,.47],[1.2,2.05,1.32,.42],[.85,1.92,1.5,.36]];for(let v=0;v<b.length-1;v++)for(let _=0;_<1;_+=.25){let[A,E,I,N]=b[v].map((D,U)=>D+(b[v+1][U]-D)*_);c(w*A,f+E,I,N,N,N,Vi,Vi,11,7)}}}a.loft([[-1.15,[[1.3,f+.8],[1.65,f+3],[1.75,f+5],[.7,f+6.1]]],[-.5,[[1.7,f+.7],[1.95,f+3],[2.15,f+5],[.8,f+6.35]]],[.55,[[1.65,f+.7],[1.85,f+3],[2.05,f+4.9],[.75,f+6.2]]],[1.2,[[1.1,f+.9],[1.3,f+3],[1.45,f+4.7],[.5,f+5.8]]]],Vi),c(0,f+1.75,1.6,1.05,.32,.6,l,ps),a.cyl(0,f+5.9,.05,.62,.9,l,14,"y",.55),c(0,f+7.6,.12,.92,1.22,1.02,l,Vi,20,14),c(0,f+7.05,.45,.68,.6,.62,l,Vi),c(0,f+7.45,1.12,.15,.3,.2,l,Vi,10,8);for(let w of[-1,1])c(w*.9,f+7.5,.05,.13,.3,.2,l,Vi,8,6),c(w*.36,f+7.7,.98,.2,.09,.12,ps,ps,8,6),a.box(w*.36,f+7.88,1,.42,.07,.14,ps);a.box(0,f+6.98,1.03,.42,.07,.1,ps),c(0,f+8.35,0,1.18,.62,1.22,Vi,ps,20,10),c(0,f+8.75,-.05,1,.5,1.05,l,ps,20,10),c(.55,f+8.45,.75,.5,.32,.5,l,ps,10,8),a.box(1.05,f+6.6,-.35,.3,2.6,.5,Vi,0,.8,.7);for(let[w,b,v]of[[.62,4.95,0],[.36,4.4,1],[.08,3.85,2],[-.2,3.3,3],[-.48,2.75,4]])c(w,f+b,1.32+v*.05,.34,.5,.14,l,Vi,10,6);let h=n.p.length/3,d=Math.cos(o),u=Math.sin(o),p=.985;for(let w=0;w<a.p.length;w+=3){let b=a.p[w]*p,v=a.p[w+2]*p;n.p.push(s+b*d+v*u,a.p[w+1],r-b*u+v*d),n.n.push(a.n[w]*d+a.n[w+2]*u,a.n[w+1],-a.n[w]*u+a.n[w+2]*d),n.c.push(a.c[w],a.c[w+1],a.c[w+2])}for(let w of a.i)n.i.push(w+h);for(let w=0;w<40;w++){let b=w/40*6.283;n.cyl(s+Math.sin(b)*12.4,.6,r+Math.cos(b)*12.4,.05,.95,vn,5),n.box(s+Math.sin(b)*12.4,1.5,r+Math.cos(b)*12.4,1.96,.07,.07,pn,b),w%5===0&&this.g.ball(s+Math.sin(b)*9,1.15,r+Math.cos(b)*9,.26,.22,.26,No,No,7,5)}for(let w=0;w<10;w++){let b=w/10*6.283+.3;n.ball(s+Math.sin(b)*10.6,1.1,r+Math.cos(b)*10.6,.8,.7,.8,P("#6f9a3a"),P("#3f5e25"),7,5)}let m=this.sign("\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926","SWAMI VIVEKANANDA","#5a2a16","#ffe7b0");this.pic(s+u*3.67,2,r+d*3.67,6.6,1,o,m);let g=e.nearest(s,r,260)||{x:t.rx,z:t.rz},x=Math.hypot(g.x-s,g.z-r),y=(g.x-s)/x,S=(g.z-r)/x,M=13;for(;M<x-3&&(e.inWater(s+y*M,r+S*M)||M<16);)M+=1;for(let w=12;w<M+1;w+=3){let b=s+y*(w+1.5),v=r+S*(w+1.5),_=Math.atan2(y,S);n.box(b,.55,v,2.6,.22,3.05,Gn,_);for(let A of[-1,1])n.box(b+S*1.25*A,.75,v-y*1.25*A,.06,.9,3.05,nd,_),n.cyl(b+S*1.1*A,-.2,v-y*1.1*A,.14,.8,Gn,6);e.solid(b,v,1.2)}}temple(t){let e=this.W,n=this.m,s=t.x,r=t.z;for(let u=0;u<300;u++){let p=u*.7,m=u*.16,g=t.x+Math.sin(p)*m,x=t.z+Math.cos(p)*m,y=!0;for(let S=0;S<12&&y;S++)e.free(g+Math.sin(S*.524)*11,x+Math.cos(S*.524)*11,1,1)||(y=!1);if(y&&e.free(g,x,5,3)){s=g,r=x;break}}let o=Math.atan2(t.rx-s,t.rz-r),a=Math.cos(o),l=Math.sin(o),c=(u,p,m,g,x,y,S,...M)=>n.box(s+a*u+l*m,p,r-l*u+a*m,g,x,y,S,o,...M),f=P("#f0dcc0"),h=P("#d9a07a");c(0,0,0,20,.5,22,Gn),c(0,.5,0,18,.5,20,f),c(0,1,0,16.4,.4,18.4,h);let d=(u,p,m,g)=>{let x=1.4,y=9;c(u,x,p,m,g*.28,m,f),x+=g*.28;for(let w=0;w<y;w++){let b=1-(w/y)**1.7*.8,v=1-((w+1)/y)**1.7*.8,_=g*.62/y;c(u,x,p,m*b,_,m*b,w%2?f:vn,v/b,v/b),c(u,x,p,m*b*.5,_,m*b*1.1,h,v/b,v/b),c(u,x,p,m*b*1.1,_,m*b*.5,h,v/b,v/b),x+=_}let S=s+a*u+l*p,M=r-l*u+a*p;n.ball(S,x+.3,M,m*.17,m*.1,m*.17,Ya,Ya,12,6),n.cyl(S,x+.4,M,.12,g*.12,Ya,6),n.box(S+.7,x+g*.1,M,1.4,.8,.05,P("#e8751a"),0,.4)};d(0,-4,6.6,21),d(-5.6,-5,3.4,11),d(5.6,-5,3.4,11),c(0,1.4,4.4,11,4.4,8.4,f),c(0,5.8,4.4,12,.4,9.4,h),c(0,6.2,4.4,9,2.4,7,vn,.3,.3);for(let u of[-5,-2.6,2.6,5])n.cyl(s+a*u+l*9,1.4,r-l*u+a*9,.32,4.2,vn,10);this.g.box(s+l*8.62,1.6,r+a*8.62,2.6,3,.1,No,o);for(let u=0;u<4;u++)c(0,0,10.4+u*.5,7,1.4-u*.35,.5,Gn);this.pic(s+l*9.14,5.05,r+a*9.14,7,.7,o,this.sign("\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","SHREE RAM MANDIR","#8a2a16","#ffe7b0"));for(let u of[-6,0,6])for(let p of[-6,0,6])e.solid(s+a*u+l*p,r-l*u+a*p,4.4);t.x=s,t.z=r}works(t){let e=this.W,n=this.m,s=t.x-t.face[0]*230,r=t.z-t.face[1]*230,o=Math.atan2(t.rx-s,t.rz-r),a=Math.cos(o),l=Math.sin(o),c=230/Math.hypot(s-t.rx,r-t.rz),f=t.rx+(s-t.rx)*c,h=t.rz+(r-t.rz)*c,d=(x,y)=>[f+a*x+l*y,h-l*x+a*y],u=P("#c0392b"),p=P("#8a5a44"),m=P("#8d9499"),g=(x,y,S,M)=>{let[w,b]=d(x,y);for(let v=0;v<12&&(e.nearest(w,b,S+6)?.d??99)<S+5;v++)[w,b]=d(x+(v%2?1:-1)*(v+1)*5,y-v*4);M(w,b),e.hit(w,b,S)||e.solid(w,b,S)};for(let[x,y,S]of[[-70,0,95],[-38,-30,80],[30,-20,110],[85,10,85]])g(x,y,4.5,(M,w)=>{for(let b=0;b<6;b++)n.cyl(M,S*b/6,w,4.2-b*.4,S/6,b>2&&b%2?u:vn,14,"y",3.8-b*.4)});for(let x of[-10,55])g(x,20,9,(y,S)=>{n.cyl(y,0,S,8,14,p,16,"y",6.5),n.cyl(y,14,S,6.5,16,m,16,"y",4.2),n.cyl(y,30,S,3,8,p,12);for(let M=0;M<3;M++)n.cyl(y+12,0,S-9+M*9,3.2,26,m,14);n.box(y+6,27,S,16,1.6,2.4,p,o),n.box(y-9,0,S,3,36,3,m,o)});for(let x of[-110,125])g(x,0,16,(y,S)=>{n.cyl(y,0,S,15,18,P("#a9b0ad"),24),n.ball(y,18,S,15,4,15,P("#b9c0bd"),m,24,6)})}update(t){let e=Jt.night.value;this.pane.emissiveIntensity=e*.8,this.ink.emissiveIntensity=.3+e*.45;let n=new Date(Date.now()+198e5),s=n.getUTCMinutes();if(s===this.min||!this.hands)return;this.min=s;let r=n.getUTCHours()%12+s/60;this.faces.forEach(([o,a,l,c],f)=>{[[r/12,.52,.09],[s/60,.76,.06]].forEach(([h,d,u],p)=>{let m=this.o;m.position.set(o+Math.sin(c)*p*.01,a,l+Math.cos(c)*p*.01),m.rotation.set(0,c,-h*6.283),m.scale.set(u,d,1),m.updateMatrix(),this.hands.setMatrixAt(f*2+p,m.matrix)})}),this.hands.instanceMatrix.needsUpdate=!0}};var id=3.3,y0=3.2,ke=25,Vn=8,M0=[.15,.14,.125,.11,.095,.08],sd=["#f3ead8","#efe0bd","#f0cfae","#e8b99a","#d9a27a","#f2d98c","#cfe0cf","#b9d4c4","#c5dbe6","#a9c6da","#e7c4cb","#f7f4ec","#f7f4ec","#d8cfc2","#dfb7a0","#e9d3b0"].map(P),W2=(i,t,e,n)=>i.cyl(t,0,e,.13,6,n,6),cr=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],rd=class{constructor(t,e,n,s,r,o,a,l,c,f){this.id=e,this.a=n,this.b=s,this.k=r&7,this.w=o,this.o=r>>3&1,this.n=a,this.N=l,this.br=!!(r&16),this.len=0,this.shut=0,this.sg=null,this.R=t,this.p=c,this.h=f,this._x=this._z=this._y=this._s=null}get x(){return this._x||this.un()._x}get z(){return this._z||this.un()._z}get y(){return this._y||this.un()._y}get s(){return this._s||this.un()._s}trace(t,e,n){let{R:s,p:r}=this,o=s.nx[this.a]+s.dx[r],a=s.nz[this.a]+s.dz[r];t.moveTo(e(o/5),n(a/5));for(let l=1;l<this.N;l++)o+=s.dx[r+l],a+=s.dz[r+l],t.lineTo(e(o/5),n(a/5))}un(){let{R:t,N:e,p:n}=this,s=new Float32Array(e),r=new Float32Array(e),o=new Float32Array(e),a=new Float32Array(e),l=t.nx[this.a],c=t.nz[this.a];for(let f=0;f<e;f++)l+=t.dx[n+f],c+=t.dz[n+f],s[f]=l/5,r[f]=c/5,this.br&&(o[f]=t.h[this.h+f]/10),f&&(a[f]=a[f-1]+Math.hypot(s[f]-s[f-1],r[f]-r[f-1]));return this._x=s,this._z=r,this._y=o,this._s=a,this.len=a[e-1],this}},Ph=class i{constructor(t,e,n,s,r,o){Object.assign(this,{map:t,scene:s,q:r,reg:o,hx:t.hx,hz:t.hz,chunks:new Map,items:{},tiles:[],open:[],parked:[],solids:new Map,queue:[]}),this.readRoads(n),this.readBuildings(e),this.water=t.water.flatMap(([a,l])=>l.map(c=>{let f=c.map(m=>m.map(g=>g/5)),h=1e9,d=-1e9,u=1e9,p=-1e9;for(let m=0;m<f[0].length;m+=2)h=Math.min(h,f[0][m]),d=Math.max(d,f[0][m]),u=Math.min(u,f[0][m+1]),p=Math.max(p,f[0][m+1]);return{n:a,r:f,x0:h,x1:d,z0:u,z1:p}})),this.green=t.green.flatMap(([a,l,c])=>c.map(f=>({k:a,r:f.map(h=>h.map(d=>d/5))}))),this.fac=Zu(r.tex?n0(r.tex):null,!0,r.tex>200),this.leaf=r.leaf?o0():null,this.road=Zu(r.tex?i0(r.tex>256?512:256):null),this.plain=Rs(new Ce({vertexColors:!0})),this.shiny=r.shine?Rs(new Dr({vertexColors:!0,roughness:.36,metalness:.12,envMapIntensity:.8}),{glow:!0}):Rs(new Ce({vertexColors:!0}),{glow:!0}),this.wire=new yo({color:1776413,transparent:!0,opacity:.75}),this.group=new yn,s.add(this.group),this.fixed(),this.instancers(),this.landmarks()}at(t,e){let n=this.map;return[(t-n.lon0)*n.kx,-(e-n.lat0)*n.kz]}readRoads(t){let e=this.map,n=new Uint32Array(t,0,4),[s,r,o]=n,a=16,l=(w,b)=>{let v=new w(t,a,b);return a+=v.byteLength,v},c=l(Int32Array,s),f=l(Int32Array,s),h=l(Uint16Array,r),d=l(Uint16Array,r),u=l(Uint16Array,r),p=this.raw={dx:l(Int16Array,o),dz:l(Int16Array,o),nx:c,nz:f},m=l(Uint8Array,r),g=l(Uint8Array,r),x=l(Uint8Array,r);p.h=new Uint8Array(t,a),this.nodes=new Array(s);for(let w=0;w<s;w++)this.nodes[w]={x:c[w]/5,z:f[w]/5,e:[],w:0};this.segs=new Map,this.segT=new Map,this.segD=new Set,this.edges=new Array(r);let y=ke*Vn,S=0,M=0;for(let w=0;w<r;w++){let b=this.edges[w]=new rd(p,w,h[w],d[w],m[w],g[w]/10,e.names[u[w]],x[w],S,M),v=b.w/2+2,_=c[b.a]+p.dx[S],A=f[b.a]+p.dz[S],E=0,I=null;for(let N=1;N<b.N;N++){let D=_+p.dx[S+N],U=A+p.dz[S+N];E+=Math.hypot(D-_,U-A);let q=Math.floor((Math.min(_,D)/5-v)/y),W=Math.floor((Math.max(_,D)/5+v)/y),B=Math.floor((Math.min(A,U)/5-v)/y),z=Math.floor((Math.max(A,U)/5+v)/y);for(let F=q;F<=W;F++)for(let V=B;V<=z;V++){let Q=F*4096+V;if(Q===I&&q===W&&B===z)continue;I=Q;let nt=this.segT.get(Q);nt||this.segT.set(Q,nt=[]),nt[nt.length-1]!==w&&!(nt.length>1&&nt.indexOf(w,Math.max(0,nt.length-12))>=0)&&nt.push(w)}_=D,A=U}b.len=E/5,S+=b.N,b.br&&(M+=b.N),this.nodes[b.a].e.push(b),b.b!==b.a&&this.nodes[b.b].e.push(b);for(let N of[b.a,b.b])this.nodes[N].w=Math.max(this.nodes[N].w,b.w)}}seg(t,e){let n=Math.floor(t/Vn),s=Math.floor(e/Vn),r=n*4096+s,o=this.segT.get(r);if(o&&!this.segD.has(r)){this.segD.add(r);let a=n*Vn,l=s*Vn;for(let c of o){let f=this.edges[c],h=f.w/2+2,{x:d,z:u}=f;for(let p=0;p<f.N-1;p++){let m=Math.max(a,Math.floor((Math.min(d[p],d[p+1])-h)/ke)),g=Math.min(a+Vn-1,Math.floor((Math.max(d[p],d[p+1])+h)/ke)),x=Math.max(l,Math.floor((Math.min(u[p],u[p+1])-h)/ke)),y=Math.min(l+Vn-1,Math.floor((Math.max(u[p],u[p+1])+h)/ke));for(let S=m;S<=g;S++)for(let M=x;M<=y;M++){let w=S*4096+M,b=this.segs.get(w);b||this.segs.set(w,b=[]),b.push(f,p)}}}}return this.segs.get(t*4096+e)}within(t,e,n,s){let r=new Set,o=ke*Vn;for(let a=Math.floor(t/o);a<=Math.floor(n/o);a++)for(let l=Math.floor(e/o);l<=Math.floor(s/o);l++)for(let c of this.segT.get(a*4096+l)||[])r.add(this.edges[c]);return r}*near(t,e,n){let s=new Set;for(let r=Math.floor((t-n)/ke);r<=Math.floor((t+n)/ke);r++)for(let o=Math.floor((e-n)/ke);o<=Math.floor((e+n)/ke);o++){let a=this.seg(r,o);if(a)for(let l=0;l<a.length;l+=2){let c=a[l].id*512+a[l+1];s.has(c)||(s.add(c),yield[a[l],a[l+1]])}}}proj(t,e,n,s){let r=t.x[e],o=t.z[e],a=t.x[e+1]-r,l=t.z[e+1]-o,c=a*a+l*l||1e-6,f=Math.max(0,Math.min(1,((n-r)*a+(s-o)*l)/c)),h=r+a*f,d=o+l*f,u=Math.sqrt(c);return{e:t,i:e,t:f,x:h,z:d,d:Math.hypot(n-h,s-d),dx:a/u,dz:l/u,y:t.y[e]+(t.y[e+1]-t.y[e])*f,s:t.s[e]+u*f}}nearest(t,e,n=40,s=9,r=null){let o=null;for(let[a,l]of this.near(t,e,n)){if(a.k>s)continue;let c=this.proj(a,l,t,e);if(r!==null&&Math.abs(c.y-r)>2.2)continue;let f=c.d-a.w*.3;c.d<n&&(!o||f<o.sc)&&(c.sc=f,o=c)}return o}height(t,e,n){let s=0,r=this.seg(Math.floor(t/ke),Math.floor(e/ke));if(r){for(let o=0;o<r.length;o+=2)if(r[o].br){let a=this.proj(r[o],r[o+1],t,e);a.d<r[o].w/2+.7&&a.y<n+1.5&&a.y>s&&(s=a.y)}}return s}dry(t,e,n,s){let r=null;for(let[o,a]of this.near(t,e,n)){if(o.k>s||o.br)continue;let l=this.proj(o,a,t,e);l.d<n&&(!r||l.d<r.d)&&!this.inWater(l.x,l.z)&&(r=l)}return r}readBuildings(t){let e=this.map,n=new Uint8Array(t),s=new DataView(t).getUint32(0,!0),r=e.nx*e.nz;this.start=new Uint32Array(r+1);let o=new DataView(t,4);for(let c=0;c<r;c++)this.start[c+1]=this.start[c]+o.getUint16(c*2,!0);let a=4+r*2,l=this.b={n:s,x:new Float32Array(s),z:new Float32Array(s),w:new Float32Array(s),d:new Float32Array(s),c:new Float32Array(s),s:new Float32Array(s),f:new Uint8Array(s),k:new Uint8Array(s)};for(let c=0;c<s;c++){l.x[c]=(n[a+c]+n[a+s+c]*256)/65535*2*e.hx-e.hx,l.z[c]=(n[a+2*s+c]+n[a+3*s+c]*256)/65535*2*e.hz-e.hz,l.w[c]=n[a+4*s+c]/8,l.d[c]=n[a+5*s+c]/8;let f=n[a+6*s+c]/256*Math.PI;l.c[c]=Math.cos(f),l.s[c]=Math.sin(f);let h=n[a+7*s+c];l.f[c]=h&15,l.k[c]=h>>4}this.bg=new Map,this.bgT=new Set}cell(t,e){let n=Math.floor(t/Vn),s=Math.floor(e/Vn),r=n*4096+s;if(!this.bgT.has(r)){this.bgT.add(r);let o=this.map,a=this.b,l=o.ch,c=n*Vn,f=s*Vn,h=(d,u,p)=>Math.max(0,Math.min(p-1,Math.floor((d+u)/l)));for(let d=h(f*ke-34,o.hz,o.nz);d<=h((f+Vn)*ke+34,o.hz,o.nz);d++)for(let u=h(c*ke-34,o.hx,o.nx);u<=h((c+Vn)*ke+34,o.hx,o.nx);u++)for(let p=this.start[d*o.nx+u];p<this.start[d*o.nx+u+1];p++){let m=Math.abs(a.w[p]*a.c[p])+Math.abs(a.d[p]*a.s[p]),g=Math.abs(a.w[p]*a.s[p])+Math.abs(a.d[p]*a.c[p]);for(let x=Math.max(c,Math.floor((a.x[p]-m)/ke));x<=Math.min(c+Vn-1,Math.floor((a.x[p]+m)/ke));x++)for(let y=Math.max(f,Math.floor((a.z[p]-g)/ke));y<=Math.min(f+Vn-1,Math.floor((a.z[p]+g)/ke));y++){let S=x*4096+y,M=this.bg.get(S);M||this.bg.set(S,M=[]),M.push(p)}}}return this.bg.get(t*4096+e)}bh(t){return id+(this.b.f[t]-1)*y0+.7}hit(t,e,n,s=0){let r=this.b,o=null;for(let a=Math.floor((t-n)/ke);a<=Math.floor((t+n)/ke);a++)for(let l=Math.floor((e-n)/ke);l<=Math.floor((e+n)/ke);l++){for(let c of this.cell(a,l)||[]){if(this.bh(c)<s)continue;let f=t-r.x[c],h=e-r.z[c],d=f*r.c[c]+h*r.s[c],u=-f*r.s[c]+h*r.c[c],p=r.w[c],m=r.d[c];if(Math.abs(d)>p+n||Math.abs(u)>m+n)continue;let g=Math.max(-p,Math.min(p,d)),x=Math.max(-m,Math.min(m,u)),y=d-g,S=u-x,M=Math.hypot(y,S),w;if(!(M>n)){if(M>1e-4)w=n-M,y/=M,S/=M;else{let b=p-Math.abs(d),v=m-Math.abs(u);b<v?(y=Math.sign(d)||1,S=0,w=b+n):(y=0,S=Math.sign(u)||1,w=v+n)}(!o||w>o[2])&&(o=[y*r.c[c]-S*r.s[c],y*r.s[c]+S*r.c[c],w])}}if(s<1.5)for(let c of this.solids.get(a*4096+l)||[]){let f=t-c[0],h=e-c[1],d=Math.hypot(f,h),u=n+c[2]-d;u>0&&(!o||u>o[2])&&(o=[f/(d||1),h/(d||1),u,c[3]])}}return o}byGate(t,e){for(let s of this.open)if(Math.hypot(s[0]-t,s[1]-e)<s[2])return!0;let n=this.sites?.gateAt;return n&&Math.hypot(n.x-n.dx*12-t,n.z-n.dz*12-e)<34}solid(t,e,n,s){let r=[t,e,n,s];r.in=[];for(let o=Math.floor((t-n)/ke);o<=Math.floor((t+n)/ke);o++)for(let a=Math.floor((e-n)/ke);a<=Math.floor((e+n)/ke);a++){let l=o*4096+a,c=this.solids.get(l);c||this.solids.set(l,c=[]),c.push(r),r.in.push(c)}return r}static pip(t,e,n){let s=!1;for(let r of t)for(let o=0,a=r.length-2;o<r.length;a=o,o+=2)r[o+1]>n!=r[a+1]>n&&e<(r[a]-r[o])*(n-r[o+1])/(r[a+1]-r[o+1])+r[o]&&(s=!s);return s}inWater(t,e){for(let n of this.water)if(t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1&&i.pip(n.r,t,e))return n;return null}free(t,e,n,s=1){if(this.byGate(t,e)||this.hit(t,e,n))return!1;let r=this.nearest(t,e,14);return r&&r.d<r.e.w/2+s?!1:!this.inWater(t,e)}fixed(){let t=this.ground=new Kt(new xn(2400,2400,48,48).rotateX(-Math.PI/2),$u(new Ce({map:s0()})));t.material.map.repeat.set(240,240),t.receiveShadow=!0,this.scene.add(t);let e=(l,c,f)=>{let h=[],d=[],u=[],p=[];for(let g of l){let x=v=>{let _=[];for(let A=0;A<v.length;A+=2)_.push(new vt(v[A],v[A+1]));return _},y=x(g.r[0]);zi.isClockWise(y)&&y.reverse();let S=g.r.slice(1).map(v=>{let _=x(v);return zi.isClockWise(_)||_.reverse(),_}),M=h.length/3,w=[y,...S].flat(),b=f(g);for(let v of w)h.push(v.x,c,v.y),d.push(v.x/9,v.y/9),u.push(...b);for(let v of zi.triangulateShape(y,S))p.push(M+v[0],M+v[2],M+v[1])}let m=new Ee;return m.setAttribute("position",new fe(h,3)),m.setAttribute("uv",new fe(d,2)),m.setAttribute("color",new fe(u,3)),m.setIndex(p),m.computeVertexNormals(),m},n=[P("#ffffff"),P("#f0d09a"),P("#e8d8a4")];this.split(e(this.green,.035,l=>n[l.k]),$u(new Ce({map:r0(),vertexColors:!0}))),this.waterMat=new rn({fog:!0,uniforms:hh.merge([It.fog,{time:{value:0},sky:{value:new zt},deep:{value:new zt},sun:{value:new G},sunc:{value:new zt}}]),vertexShader:`#include <common>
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
}`}),this.waterLite=De.v?new Ce({color:"#3f7f8c"}):null,this.scene.add(new Kt(e(this.water,.05,()=>[1,1,1]),this.waterLite||this.waterMat));let s=new jt,r=P("#c9b79a"),o=P("#a8583c");for(let l of this.water)for(let c of l.r)for(let f=0;f<c.length;f+=2){let h=(f+2)%c.length,d=c[f],u=c[f+1],p=c[h],m=c[h+1],g=Math.hypot(p-d,m-u);if(g<.5)continue;let x=Math.atan2(-(m-u),p-d),y=Math.ceil(g/6);for(let S=0;S<y;S++){let M=(S+.5)/y,w=d+(p-d)*M,b=u+(m-u)*M,v=this.nearest(w,b,8);v&&v.d<v.e.w/2+.6||(s.box(w,0,b,g/y+.1,.3,1.5,r,x),s.box(w,.3,b,g/y+.1,.42,.22,o,x))}}this.addPlain(s);let a=new jt(!0);for(let l of this.map.rail)this.ribbon(a,l.map(c=>c/5),3.2,.06,5,5);this.split(a.geo(),this.road)}addPlain(t,e=!1){this.split(t.geo(),this.plain,e)}split(t,e,n=!1){let s=Object.entries(t.attributes),r=t.attributes.position.array,o=t.index.array,a=600,l=new Map;for(let c=0;c<o.length;c+=3){let f=Math.floor(r[o[c]*3]/a)*4096+Math.floor(r[o[c]*3+2]/a),h=l.get(f);h||l.set(f,h=[]),h.push(o[c],o[c+1],o[c+2])}for(let c of l.values()){let f=new Map,h=[],d=c.map(g=>{let x=f.get(g);return x===void 0&&(f.set(g,x=h.length),h.push(g)),x}),u=new Ee;for(let[g,x]of s){let y=x.itemSize,S=new x.array.constructor(h.length*y);h.forEach((M,w)=>{for(let b=0;b<y;b++)S[w*y+b]=x.array[M*y+b]}),u.setAttribute(g,new Ve(S,y,x.normalized))}u.setIndex(d),u.computeBoundingSphere();let p=new Kt(u,e);p.receiveShadow=!0,p.castShadow=n&&this.q.shadow>0;let m=u.boundingSphere;this.scene.add(p),this.tiles.push([p,m.center.x,m.center.z,m.radius])}t.dispose()}ribbon(t,e,n,s,r,o){let a=0;for(let l=0;l<e.length-2;l+=2){let c=e[l+2]-e[l],f=e[l+3]-e[l+1],h=Math.hypot(c,f);if(h<.01)continue;let d=f/h*n/2,u=-c/h*n/2,p=[1,1,1],m=t.v(e[l]-d,s,e[l+1]-u,0,1,0,p,1,a/o,r),g=t.v(e[l]+d,s,e[l+1]+u,0,1,0,p,0,a/o,r),x=t.v(e[l+2]+d,s,e[l+3]+u,0,1,0,p,0,(a+h)/o,r),y=t.v(e[l+2]-d,s,e[l+3]-u,0,1,0,p,1,(a+h)/o,r);t.i.push(m,y,g,g,y,x),a+=h}}instancers(){let t={},e=(u,p,m,g,x)=>{let y=S=>{let M=new sn(S,S.attributes.uv?this.leaf:Ne[u]?this.shiny:this.plain,m);return M.frustumCulled=!1,M.count=0,M.receiveShadow=!1,M.castShadow=!x&&this.q.shadow>0,this.scene.add(M),M};t[u]={m:y(p),dist:g,max:m,list:[],far:x&&{m:y(x),dist:this.q.view}},x&&(t[u].m.castShadow=this.q.shadow>0)},n=(u,p,m)=>{let g=new jt;return g.cyl(0,0,0,.18,m,P("#5d4632"),4),g.ball(0,m+1.1,0,2,1.5,2,P(u),P(p),6,4,.3,Pn(3)),g.geo()},s=this.q.treeNear,r=(u,p,m,g)=>this.leaf?[Sh(u),Sh(u,!0)]:[ju(u),n(p,m,g)],[o,a]=r(0,"#7f9c3f","#3c5422",3),[l,c]=r(1,"#8fae49","#465f26",2.4),[f,h]=r(3,"#d9582c","#6b6a28",2.7);e("t0",o,160,s,a),e("t1",l,160,s,c),e("t2",ju(2),100,this.q.view*.7),e("t3",f,80,s,h);for(let u of["t0","t1","t3"]){t[u].far.max=700;let p=t[u].far.m,m=new sn(p.geometry,p.material,700);m.frustumCulled=!1,this.scene.remove(p),this.scene.add(m),t[u].far.m=m}{let u=new jt,p=Pn(8),m=P("#7f9a45"),g=P("#44592a");for(let x=0;x<4;x++)u.ball((p()-.5)*1.1,.3+p()*.25,(p()-.5)*1.1,.55,.5,.55,m,g,6,4,.4,p);e("bush",this.leaf?Sh(4):u.geo(),260,s*1.5)}e("lamp",d0(),160,this.q.view*.8),e("pole",p0(),260,this.q.view*.55),e("thela",m0(),30,180),e("cow",u0(),24,200),t.cow.m.material=x0();for(let u of["car","suv","auto","bike"])e(u,Xa(u,!0,!0),60,this.q.view*.45);this.T=t;let d=pi(Hn(64,64,u=>{let p=u.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,214,140,1)"),p.addColorStop(.25,"rgba(255,190,100,.45)"),p.addColorStop(1,"rgba(255,170,80,0)"),u.fillStyle=p,u.fillRect(0,0,64,64)}));this.glow=new sn(new xn(17,17).rotateX(-Math.PI/2),new tn({map:d,transparent:!0,blending:Bi,depthWrite:!1,opacity:.5,fog:!1}),160),this.glow.frustumCulled=!1,this.glow.count=0,this.scene.add(this.glow),this.halo=new Cr(new Ee().setAttribute("position",new Ve(new Float32Array(960),3)),new qs({map:d,size:3.4,transparent:!0,blending:Bi,depthWrite:!1,fog:!1})),this.halo.frustumCulled=!1,this.scene.add(this.halo)}place(t,e,n,s,r=0,o=1,a=0,l=null){let c=Math.cos(r)*o,f=Math.sin(r)*o,h={x:n,z:s,y:a,a:r,m:[c,0,-f,0,0,o,0,0,f,0,c,0,n,a,s,1],col:l&&P(l),t:e,c:l};return t.items.push(h),h}refill(t,e,n,s){for(let c in this.T)this.T[c].list.length=0;for(let c of this.parked){let f=c.x-t,h=c.z-e;c.d=f*f+h*h,c.d<9e4&&f*n+h*s>-14&&this.T[c.t].list.push(c)}for(let c of this.chunks.values())if(c.done){if((c.cx-t)*n+(c.cz-e)*s<-190)continue;for(let f of c.items)if(!f.gone){let h=f.x-t,d=f.z-e;if(h*n+d*s<-14)continue;f.d=h*h+d*d,this.T[f.t].list.push(f)}}for(let c in this.T){let f=this.T[c],h=0,d=0,u=f.dist*f.dist;f.list.length>f.max&&f.list.sort((p,m)=>p.d-m.d);for(let p of f.list)p.d<u&&h<f.max?(f.m.instanceMatrix.array.set(p.m,h*16),p.col&&(f.m.instanceColor||f.m.setColorAt(0,new zt),f.m.instanceColor.array.set(p.col,h*3)),h++):f.far&&d<f.far.max&&(f.far.m.instanceMatrix.array.set(p.m,d*16),d++);f.m.count=h,f.m.instanceMatrix.needsUpdate=!0,f.m.instanceColor&&(f.m.instanceColor.needsUpdate=!0),f.far&&(f.far.m.count=d,f.far.m.instanceMatrix.needsUpdate=!0)}let r=this.T.lamp.list,o=Jt.night.value>.3,a=0,l=this.halo.geometry.attributes.position;if(o)for(let c of r){if(a>=160)break;for(let f of[-1,1]){if(a>=160)break;let h=c.m,d=h[12]+h[0]*1.85*f,u=h[14]+h[2]*1.85*f;this.glow.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,d,c.y+.24,u,1],a*16),l.setXYZ(a,d,c.y+7.7,u),a++}}this.glow.count=a,this.glow.instanceMatrix.needsUpdate=!0,l.needsUpdate=!0,this.halo.geometry.setDrawRange(0,a)}update(t,e,n=1){let s=this.map,r=this.q.view+60,o=s.ch;for(let[h,d,u,p]of this.tiles)h.visible=Math.hypot(d-t,u-e)-p<r+60;this.ground.position.set(Math.round(t/10)*10,0,Math.round(e/10)*10);let a=Math.floor((t+s.hx)/o),l=Math.floor((e+s.hz)/o),c=Math.ceil(r/o),f=[];for(let h=a-c;h<=a+c;h++)for(let d=l-c;d<=l+c;d++){if(h<0||d<0||h>=s.nx||d>=s.nz)continue;let u=(h+.5)*o-s.hx,p=(d+.5)*o-s.hz,m=Math.hypot(u-t,p-e);if(m<r+100){let g=d*s.nx+h;this.chunks.has(g)||f.push([m,g,u,p])}}for(let[h,d]of this.chunks)Math.hypot(d.cx-t,d.cz-e)>r+260&&(this.drop(d),this.chunks.delete(h));f.sort((h,d)=>h[0]-d[0]);for(let[,h,d,u]of f.slice(0,n))this.chunks.set(h,this.build(h,d,u));return f.length}drop(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose();for(let e of t.solids)for(let n of e.in){let s=n.indexOf(e);s>=0&&n.splice(s,1)}}build(t,e,n){let s={cx:e,cz:n,items:[],meshes:[],solids:[],done:!0},r=this.map.ch/2,o=Pn(t*7919+13),a=new jt(!0),l=new jt,c=new jt(!0),f=[],h={p:[],uv:[],ix:[]};for(let p=this.start[t];p<this.start[t+1];p++)this.house(p,a,l);let d=new Set;for(let[p,m]of this.near(e,n,r)){let g=(p.x[m]+p.x[m+1])/2,x=(p.z[m]+p.z[m+1])/2;Math.abs(g-e)<=r&&Math.abs(x-n)<=r&&(this.roadSeg(p,m,c,l,s,o,f),p.k<=1&&!p.br&&p.len>90&&m===Math.floor(p.N/2)-1&&p.id*7%5<2&&this.hoarding(p,l,s,h));for(let y of[p.a,p.b])if(!d.has(y)){d.add(y);let S=this.nodes[y];Math.abs(S.x-e)<=r&&Math.abs(S.z-n)<=r&&this.junction(S,c)}}this.nature(s,e,n,r,o);let u=(p,m,g)=>{if(!p.p.length)return;let x=new Kt(p.geo(),m);x.castShadow=g&&this.q.shadow>0,x.receiveShadow=!0,x.geometry.computeBoundingSphere(),this.group.add(x),s.meshes.push(x)};if(h.p.length){let p=new Kt(this.flatGeo(h),this.boardMat);this.group.add(p),s.meshes.push(p)}if(u(a,this.fac,!0),u(l,this.plain,!0),u(c,this.road,!1),f.length){let p=new Ee;p.setAttribute("position",new fe(f,3));let m=new Rr(p,this.wire);this.group.add(m),s.meshes.push(m)}return s}house(t,e,n){let s=this.b,r=s.x[t],o=s.z[t],a=s.w[t],l=s.d[t],c=s.c[t],f=s.s[t],h=s.f[t],d=s.k[t],u=Pn(t*131+7),p=a*l*4,m=this.bh(t),g=d===2?P("#fff6e2"):p>500&&d===1?P("#eef1f0"):u()<.06?P("#ffffff"):sd[u()*sd.length|0],x=g===sd[13]&&u()<.5,y=d===2?5:d===1?p>420&&h>2?4:[0,2,3,2,1][u()*5|0]:d===3?3:[0,1,1,2,0,3][u()*6|0];(x||d===0&&u()<.07)&&(y=7);let S=this.nearest(r,o,45,d===1?3:9),M=0,w=1;if(S){let W=S.d||1;M=(S.x-r)/W,w=(S.z-o)/W}let b=[[-a,-l],[a,-l],[a,l],[-a,l]].map(([W,B])=>[r+W*c-B*f,o+W*f+B*c]),v=[1,1,1],_=y===7?[1,1,1]:g,A=y===7?[1,1,1]:g,E=id,I=10+(u()*6|0);for(let W=0;W<4;W++){let B=b[(W+1)%4],z=b[W],F=Math.hypot(B[0]-z[0],B[1]-z[1]),V=-(B[1]-z[1])/F*-1,Q=(B[0]-z[0])/F*-1,nt=V*M+Q*w,ct=nt>.6||d===1&&nt>-.25&&F>5.5,Y=Math.max(1,Math.round(F/3.2))/2,k=t%5/2,j=d===2?16:d===1&&ct?I+0:ct?8+(t&1):(F<2.4||!(nt>-.3),6),ot=F<2.2?6:ct||d>1||y===4?y:u()<.34?6:y===1?0:y,tt=d===1&&ct?v:_,ht=cr(tt,.62),Ct=d===1&&ct?Math.max(1,Math.round(F/3.6))/2:Y;if(d===1&&ct){let bt=Math.ceil(Ct);for(let pt=0;pt<bt;pt++){let Nt=pt/Ct,Pt=Math.min(1,(pt+1)/Ct),re=kt=>[z[0]+(B[0]-z[0])*kt,z[1]+(B[1]-z[1])*kt],$t=re(Pt),le=re(Nt),H=10+(I+pt*5+W*2+t)%6,ze=(Pt-Nt)*Ct,oe=e.v($t[0],0,$t[1],V,0,Q,ht,0,0,H),be=e.v(le[0],0,le[1],V,0,Q,ht,ze,0,H),_t=e.v(le[0],E,le[1],V,0,Q,tt,ze,1,H),Fe=e.v($t[0],E,$t[1],V,0,Q,tt,0,1,H);e.i.push(oe,be,_t,oe,_t,Fe)}}else{let bt=e.v(B[0],0,B[1],V,0,Q,ht,k,0,j),pt=e.v(z[0],0,z[1],V,0,Q,ht,k+Ct,0,j),Nt=e.v(z[0],E,z[1],V,0,Q,tt,k+Ct,j===6?.5:1,j),Pt=e.v(B[0],E,B[1],V,0,Q,tt,k,j===6?.5:1,j);e.i.push(bt,pt,Nt,bt,Nt,Pt)}if(ct&&F>4&&this.q.detail){let bt=(B[0]+z[0])/2,pt=(B[1]+z[1])/2,Nt=Math.atan2(V,Q),Pt=$t=>[bt+V*$t,pt+Q*$t];if(d===1){let $t=Ct*2,le=F/$t,H=(B[0]-z[0])/F,ze=(B[1]-z[1])/F;for(let oe=0;oe<$t;oe++){let be=u();if(be>.55)continue;let _t=P(["#c8402f","#2f7f5a","#2d65a0","#e0a02a","#efe7d2"][be*1e3%5|0]),Fe=(ee,L,R)=>[z[0]+H*le*(oe+ee)+V*L,R,z[1]+ze*le*(oe+ee)+Q*L],kt=[Fe(.05,.02,2.42),Fe(.95,.02,2.42),Fe(.95,1.15,2.08),Fe(.05,1.15,2.08)];n.quad(kt[0],kt[3],kt[2],kt[1],_t,[V*.3,.95,Q*.3]),n.quad(kt[1],kt[2],kt[3],kt[0],cr(_t,.55),[0,-1,0])}}let re=d===0&&h>1&&u()<.62&&!(S&&S.d<S.e.w/2+1.5);for(let $t=1;$t<h;$t++){let le=id+($t-1)*y0;if(re){let[H,ze]=Pt(.5),[oe,be]=Pt(.98),_t=F*.92;n.box(H,le-.12,ze,_t,.14,1,cr(g,.95),Nt,1,1,!0),n.box(oe,le,be,_t,.82,.06,u()<.5?cr(g,.85):P("#7b7f82"),Nt)}else if($t%2){let[H,ze]=Pt(.12);n.box(H,le-.1,ze,F,.14,.28,cr(A,.97),Nt,1,1,!0)}}}let xt=(m-E)/6.4,Wt=cr(A,.9),Ot=e.v(B[0],E,B[1],V,0,Q,Wt,k,0,ot),it=e.v(z[0],E,z[1],V,0,Q,Wt,k+Y,0,ot),gt=e.v(z[0],m,z[1],V,0,Q,A,k+Y,xt,ot),mt=e.v(B[0],m,B[1],V,0,Q,A,k,xt,ot);e.i.push(Ot,it,gt,Ot,gt,mt)}let N=Math.atan2(-f,c),D=P(["#a99f90","#b8ad9c","#9c8f80","#a8604a"][u()*4|0]),U=(W,B)=>[r+W*c-B*f,o+W*f+B*c],q=m-.75;{let W=b.map(z=>n.v(z[0],q,z[1],0,1,0,D));n.i.push(W[0],W[2],W[1],W[0],W[3],W[2]);let B=cr(g,.7);for(let z=0;z<4;z++){let F=b[z],V=b[(z+1)%4];n.quad([F[0],q,F[1]],[V[0],q,V[1]],[V[0],m,V[1]],[F[0],m,F[1]],B)}}if(p>45){if(u()<.6){let[B,z]=U((u()-.5)*a,(u()-.5)*l);n.box(B,q,z,2.6,2.3,2.9,cr(g,.92),N)}let W=p>260?3:1;for(let B=0;B<W;B++)if(u()<.75){let[z,F]=U((u()-.5)*a*1.4,(u()-.5)*l*1.4),V=P(["#1b1c1e","#1b1c1e","#e8e8e4","#2d6fa8"][u()*4|0]);n.box(z,q,F,1.1,.6,1.1,P("#b0a797"),N),n.cyl(z,q+.6,F,.56,1.05,V,8,"y",.56),n.cyl(z,q+1.65,F,.56,.22,V,8,"y",.2)}if(d!==1&&h<4&&u()<.35)for(let[B,z]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[F,V]=U(B*(a-.3),z*(l-.3));n.box(F,q,V,.28,.9,.28,P("#a59c8d"),N)}}}roadSeg(t,e,n,s,r,o,a){let l=t.x[e],c=t.z[e],f=t.x[e+1],h=t.z[e+1],d=t.s[e+1]-t.s[e];if(d<.01)return;let u=(f-l)/d,p=(h-c)/d,m=t.w/2,g=M0[t.k],x=z=>{if(z<=0||z>=t.N-1)return[(z<=0,p),-u];let F=Math.hypot(t.x[z]-t.x[z-1],t.z[z]-t.z[z-1])||1,V=Math.hypot(t.x[z+1]-t.x[z],t.z[z+1]-t.z[z])||1,Q=(t.z[z]-t.z[z-1])/F+(t.z[z+1]-t.z[z])/V,nt=-(t.x[z]-t.x[z-1])/F-(t.x[z+1]-t.x[z])/V,ct=Math.hypot(Q,nt)||1;Q/=ct,nt/=ct;let Y=Math.min(1.8,1/Math.max(.4,Q*p-nt*u));return[Q*Y,nt*Y]},y=x(e),S=x(e+1),M=t.y[e]+g,w=t.y[e+1]+g,b=t.k<=3?t.o?1:0:t.k===5&&this.concrete(t.x[0],t.z[0])?7:2,v=b===7?[.92,.88,.82]:[1,1,1],_=8,A=(z,F,V,Q,nt,ct=0,Y=1,k=_,j=1,ot=0)=>{let tt=(Pt,re)=>{let $t=[y[0]+(S[0]-y[0])*Pt,y[1]+(S[1]-y[1])*Pt];return[l+(f-l)*Pt+$t[0]*re,M+(w-M)*Pt,c+(h-c)*Pt+$t[1]*re]},ht=tt(ct,z),Ct=tt(ct,F),xt=tt(Y,F),Wt=tt(Y,z),Ot=(t.s[e]+d*ct)/k,it=(t.s[e]+d*Y)/k,gt=(Pt,re,$t,le)=>n.v(Pt[0],Pt[1]+re,Pt[2],0,1,0,v,$t,le,nt),mt=gt(ht,V,j,Ot),bt=gt(Ct,Q,ot,Ot),pt=gt(xt,Q,ot,it),Nt=gt(Wt,V,j,it);n.i.push(mt,Nt,bt,bt,Nt,pt)};A(-m,m,0,0,b);let E=this.nodes[t.a].e.length>2,I=this.nodes[t.b].e.length>2,N=z=>{let F=E?Math.max(0,z-t.s[e]):0,V=I?Math.max(0,z-(t.len-t.s[e+1])):0;return F+V>=d-.5?null:[F/d,1-V/d]},D=t.y[e]>.3||t.y[e+1]>.3;if(t.k<=2&&!D){let z=N(6.5);if(z)for(let F of t.o?[1]:[1,-1]){let V=F*(m+.1),Q=F*(m+2);F>0?A(V,Q,.14,.14,4,z[0],z[1],2):A(Q,V,.14,.14,4,z[0],z[1],2),F>0?A(V-.2,V,-.05,.14,6,z[0],z[1],6):A(V,V+.2,.14,-.05,6,z[0],z[1],6)}if(t.o&&t.k<=1&&!this.twin(t,e,m,u,p)){let F=N(9);F&&(A(-m-.55,-m-.5,-.1,.32,6,F[0],F[1],6),A(-m-.5,-m+.1,.32,.32,6,F[0],F[1],6),A(-m+.1,-m+.15,.32,-.1,6,F[0],F[1],6))}if(t.k<=2){for(let[F,V,Q]of[[E,e===0,0],[I,e===t.N-2,1]])if(F&&V&&d>14){let nt=this.nodes[Q?t.b:t.a];if(nt.e.some(ct=>ct.k<=3&&ct!==t&&Math.abs(this.dirAt(ct,nt)[0]*u+this.dirAt(ct,nt)[1]*p)<.6)){let ct=7/d,Y=10/d,k=Q?[1-Y,1-ct]:[ct,Y],j=M;A(-m+.3,m-.3,.015,.015,8,k[0],k[1],8)}}}}let U=(z,F,V=0)=>{for(let Q=Math.ceil((t.s[e]-V)/z)*z+V;Q<t.s[e+1];Q+=z){let nt=(Q-t.s[e])/d;F(l+u*d*nt,c+p*d*nt,Q,t.y[e]+(t.y[e+1]-t.y[e])*nt)}},q=Math.atan2(u,p),W=p,B=-u;if(t.br){let z=P("#b3aca0"),F=P("#8f887d"),V=[t.y[e],t.y[e+1]];for(let nt of[1,-1]){let ct=(Ot,it)=>Ot?[f+S[0]*it,h+S[1]*it]:[l+y[0]*it,c+y[1]*it],Y=ct(0,nt*m),k=ct(1,nt*m),j=ct(0,nt*(m-.28)),ot=ct(1,nt*(m-.28)),tt=V.map(Ot=>Ot<3.2?-.1:Ot-1.1),ht=V.map(Ot=>Ot>.25?Ot+1:Ot+.1),Ct=[W*nt,0,B*nt],xt=[-W*nt,0,-B*nt],Wt=(Ot,it,gt,mt,bt,pt)=>{let Nt=[s.v(Ot[0],gt[0],Ot[1],...bt,pt),s.v(it[0],gt[1],it[1],...bt,pt),s.v(it[0],mt[1],it[1],...bt,pt),s.v(Ot[0],mt[0],Ot[1],...bt,pt)];s.i.push(Nt[0],Nt[1],Nt[2],Nt[0],Nt[2],Nt[3],Nt[0],Nt[2],Nt[1],Nt[0],Nt[3],Nt[2])};Wt(Y,k,tt,ht,Ct,z),!(E&&e<1)&&!(I&&e>t.N-3)&&Wt(j,ot,V,ht,xt,P("#d9d2c4"))}let Q=[[l-y[0]*m,V[0]-1.1,c-y[1]*m],[l+y[0]*m,V[0]-1.1,c+y[1]*m],[f+S[0]*m,V[1]-1.1,h+S[1]*m],[f-S[0]*m,V[1]-1.1,h-S[1]*m]];Math.max(...V)>3.2&&s.quad(Q[0],Q[1],Q[2],Q[3],F,[0,-1,0]),U(26,(nt,ct,Y,k)=>{if(k>3.6){let j=this.nearest(nt,ct,9,5,0);if(j&&j.d<j.e.w/2+.3)return;s.box(nt,0,ct,1.3,k-1.6,1.7,z,q),s.box(nt,k-1.8,ct,t.w*.9,.7,1.5,F,q),r.solids.push(this.solid(nt,ct,.95))}}),t.k<=1&&U(34,(nt,ct,Y,k)=>{k>2&&t.o&&!this.byGate(nt,ct)&&this.place(r,"lamp",nt-W*(m-.1),ct-B*(m-.1),q,1,k)});return}if(t.k<=2&&t.len>30&&U(36,(z,F,V)=>{if(V<10||V>t.len-10)return;let Q=t.o?-m-.25:m+1.5,nt=z+W*Q,ct=F+B*Q;this.hit(nt,ct,.3)||this.byGate(nt,ct)||(this.place(r,"lamp",nt,ct,q),r.solids.push(this.solid(nt,ct,.14)))},12),t.k>=3&&t.len>34){let z=null,F=m+.75;U(31,(V,Q,nt)=>{let ct=V+W*F,Y=Q+B*F;if(nt<3||nt>t.len-3||this.hit(ct,Y,.2)||this.byGate(ct,Y)||this.inWater(ct,Y)){z=null;return}if(this.place(r,"pole",ct,Y,q),r.solids.push(this.solid(ct,Y,.14)),z&&Math.hypot(z[0]-ct,z[1]-Y)<36)for(let[k,j]of[[-.65,7.2],[0,7.2],[.65,7.2],[-.4,6.4]]){let ot=z[0]+W*k,tt=z[1]+B*k,ht=ct+W*k,Ct=Y+B*k;for(let xt=0;xt<5;xt++){let Wt=xt/5,Ot=(xt+1)/5;a.push(ot+(ht-ot)*Wt,j-3*Wt*(1-Wt),tt+(Ct-tt)*Wt,ot+(ht-ot)*Ot,j-3*Ot*(1-Ot),tt+(Ct-tt)*Ot)}}z=[ct,Y]},6)}(t.k>=3||!t.o)&&U(23,(z,F,V)=>{let Q=o();if(V<9||V>t.len-9||Q>.5)return;let nt=o()<.5?1:-1,ct=["bike","bike","car","auto","bike","suv","car"][o()*7|0],Y=Ne[ct].hw,k=t.k<=3?m+(t.k<=2?1:.7):m-Y*.2,j=z+W*k*nt,ot=F+B*k*nt;if(t.w<5&&ct!=="bike"||this.hit(j,ot,Y+.15)||this.inWater(j,ot))return;let tt=Ne[ct].cols,ht=ct==="bike"?q+1.2*nt:q+(nt<0?Math.PI:0),Ct=this.place(r,ct,j,ot,ht,1,0,tt[o()*tt.length|0]);Ct.solid=this.solid(j,ot,Y*.95),r.solids.push(Ct.solid)}),t.k<=4&&U(74,(z,F,V)=>{if(V<14||V>t.len-14||o()>.5)return;let Q=m+(t.k<=2?3:1.7),nt=z+W*Q,ct=F+B*Q;this.free(nt,ct,.9,.6)&&(this.place(r,"thela",nt,ct,q),r.solids.push(this.solid(nt,ct,.8)))},20),t.k>=2&&U(170,(z,F,V)=>{if(V<12||V>t.len-12||o()>.5)return;let Q=(o()<.5?-1:1)*t.w*(.38+o()*.2),nt=z+W*Q,ct=F+B*Q;this.hit(nt,ct,.5)||(this.place(r,"cow",nt,ct,o()*6.3),r.solids.push(this.solid(nt,ct,.75,"cow")))},70)}twin(t,e,n,s,r){let o=-n-.2,a=(t.x[e]+t.x[e+1])/2+r*o,l=(t.z[e]+t.z[e+1])/2-s*o;for(let[c,f]of this.near(a,l,2))if(c.id<t.id&&c.o&&c.k<=1&&!c.br){let h=this.proj(c,f,a,l);if(h.d<c.w/2+.9&&h.dx*s+h.dz*r<-.7)return!0}return!1}dirAt(t,e){let n=this.nodes[t.a]===e,s=n?0:t.N-1,r=n?1:t.N-2,o=t.x[r]-t.x[s],a=t.z[r]-t.z[s],l=Math.hypot(o,a)||1;return[o/l,a/l]}concrete(t,e){let n=Math.sin(Math.floor(t/420)*12.9+Math.floor(e/420)*78.2)*43758.5;return n-Math.floor(n)<.4}junction(t,e){if(t.e.length<3)return;let n=t.e.slice().sort((f,h)=>f.k-h.k);if(n[2].k>n[0].k+1&&n[2].k>3||n[0].br||t.e.some(f=>f.br))return;let s=n[Math.min(2,n.length-1)].w*.52,r=M0[n[0].k]+.008,o=n[0].k===5?this.concrete(n[0].x[0],n[0].z[0])?7:2:3,a=o===7?[.92,.88,.82]:[1,1,1],l=e.v(t.x,r,t.z,0,1,0,a,.5,.5,o),c=[];for(let f=0;f<=12;f++){let h=f/12*6.2832;c.push(e.v(t.x+Math.sin(h)*s,r,t.z+Math.cos(h)*s,0,1,0,a,.5+Math.sin(h)*.3,.5+Math.cos(h)*.3,o))}for(let f=0;f<12;f++)e.i.push(l,c[f],c[f+1])}nature(t,e,n,s,r){let o=this.green.filter(f=>{let h=f.r[0];for(let d=0;d<h.length;d+=2)if(Math.abs(h[d]-e)<s*2.2&&Math.abs(h[d+1]-n)<s*2.2)return!0;return i.pip(f.r,e,n)}),a=this.map.rail.filter(f=>{let h=1e9,d=-1e9,u=1e9,p=-1e9;for(let m=0;m<f.length;m+=2)h=Math.min(h,f[m]),d=Math.max(d,f[m]),u=Math.min(u,f[m+1]),p=Math.max(p,f[m+1]);return h/5<e+s+6&&d/5>e-s-6&&u/5<n+s+6&&p/5>n-s-6}),l=(f,h)=>a.some(d=>{for(let u=0;u<d.length-2;u+=2){let p=d[u]/5,m=d[u+1]/5,g=d[u+2]/5-p,x=d[u+3]/5-m,y=g*g+x*x||1,S=Math.max(0,Math.min(1,((f-p)*g+(h-m)*x)/y));if(Math.hypot(f-p-g*S,h-m-x*S)<5)return!0}return!1}),c=(f,h)=>this.places.some(d=>d.kind&&Math.hypot((d.x+d.rx)/2-f,(d.z+d.rz)/2-h)<(d.kind==="big"?26:10))||this.places.some(d=>d.kind==="big"&&Math.hypot(d.x-f,d.z-h)<28);for(let f=0;f<this.q.trees;f++){let h=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,u=o.find(x=>i.pip(x.r,h,d)),p=r();if((u?u.k===1||u.k===2&&p>.5:p>.62)||!this.free(h,d,1.5,.9)||l(h,d)||c(h,d))continue;let m=r(),g=m<.45?"t0":m<.8?"t1":m<.9?"t2":"t3";this.place(t,g,h,d,r()*6.3,.75+r()*.6),t.solids.push(this.solid(h,d,.22))}for(let f=0;f<this.q.trees;f++){let h=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,u=.6+r()*.8;this.free(h,d,.7,.5)&&!l(h,d)&&!c(h,d)&&this.place(t,"bush",h,d,r()*6.3,u)}}landmarks(){let t=this.reg,e=t.places[0];this.places=[...t.places,...t.more.map(s=>[...s.slice(0,5),"","","","","",1]),...t.shops,...t.local.map(([s,r,o,,,a,l,c,f])=>[s,r,o,e[3],e[4],"",l,c,f,a]),...t.big.map(([s,r,o,a,l])=>[s,r,o,a,l,"","","","big","big"])].map(([s,r,o,a,l,c,f,h,d,u,p])=>{let[m,g]=this.at(a,l),x=this.dry(m,g,120,s==="gol"?9:4)||this.nearest(m,g,200)||this.nearest(m,g,500);return{id:s,hi:r,en:o,old:c,tag:u,bg:f,fg:h,kind:d,more:p,x:m,z:g,rx:x.x,rz:x.z,dx:x.dx,dz:x.dz,w:x.e.w,e:x.e,y:x.y}});let n=Object.fromEntries(this.places.map(s=>[s.id,s]));for(let s of t.big)n[s[0]].side=s[5],n[s[0]].along=s[6];this.hub=n[t.hub],this.stars=[],t.id==="raipur"&&this.raipur(n),this.boards(n),this.oldShops(),this.sites=new Ih(this,n)}raipur(t){let e=new jt,n=this.reg.local,s=P("#efe9dc"),r=P("#b9ab95"),o=P("#c79a3a"),a=P("#a4452c"),l=P("#5f8a34"),c=(d,u,p)=>{e.cyl(d,0,u,p,.34,P("#e6d9bd"),24),e.cyl(d,.34,u,p-.35,.1,l,24);for(let m=0;m<12;m++){let g=m/12*6.283;e.ball(d+Math.sin(g)*(p-1),.6,u+Math.cos(g)*(p-1),.45,.4,.45,P(m%2?"#d8436a":"#f0b52e"),l,6,4)}this.solid(d,u,p)},f=d=>{let u=d.flatMap(g=>[...g.x].map((x,y)=>[x,g.z[y]])),p=u.map(g=>g[0]),m=u.map(g=>g[1]);return[(Math.min(...p)+Math.max(...p))/2,(Math.min(...m)+Math.max(...m))/2]};{let[d,u]=f(this.edges.filter(E=>E.n==="Goal chowk"));t.gol.x=d,t.gol.z=u;for(let[E,,,I,N]of n)t[E].x=t[E].rx=d+I,t[E].z=t[E].rz=u+N;let p=P("#8f6a3a"),m=P("#54391c"),g=P("#efe6d2"),x=P("#d9cfbb");e.cyl(d,0,u,10.8,.13,P("#8c8780"),40),e.cyl(d,.13,u,2.6,.06,P("#b5654a"),28),e.cyl(d,0,u,1.62,.94,g,32),e.cyl(d,.94,u,1.7,.1,a,32),e.cyl(d,1.04,u,1.5,.05,P("#6f9a3a"),32);let y=Pn(77);for(let E=0;E<150;E++){let I=y()*6.283,N=.5+Math.sqrt(y())*.95,D=d+Math.sin(I)*N,U=u+Math.cos(I)*N,q=y()*6.28,W=.1+y()*.1,B=P(["#5f8a30","#7ba53f","#88b04a"][E%3]),z=Math.sin(q)*.04,F=Math.cos(q)*.04;if(!(N>1.45))for(let V of[1,-1])e.quad([D-z*V,1.08,U-F*V],[D+z*V,1.08,U+F*V],[D+z*V*.2,1.08+W,U],[D-z*V*.2,1.08+W,U],B,[0,1,0])}e.box(d,1.05,u,.92,.16,.92,x),e.box(d,1.21,u,.72,1.25,.72,g,0,.92,.92),e.box(d,2.46,u,.86,.12,.86,x);let S=this.edges.filter(E=>E.n==="Goal chowk")[0],M=Math.atan2(S.x[0]-d,S.z[0]-u),w=Math.cos(M),b=Math.sin(M),v=new jt,_=(E,I,N,D,U,q,W=p,B=p)=>v.ball(E,I,N,D,U,q,W,B,14,10);v.loft([[-.2,[[.2,2.6],[.33,2.78],[.27,2.98],[.08,3.06]]],[-.1,[[.3,2.58],[.45,2.78],[.36,3.03],[.1,3.14]]],[.06,[[.3,2.58],[.45,2.78],[.35,3.02],[.1,3.12]]],[.2,[[.2,2.6],[.32,2.76],[.22,2.94],[.06,3]]]],p),v.cyl(0,3,0,.115,.2,p,12,"y",.1),_(0,3.36,0,.165,.225,.19,p,m),_(0,3.24,.06,.125,.12,.12),_(0,3.5,-.03,.172,.11,.185,m,m),_(0,3.335,.185,.026,.05,.032);for(let E of[-1,1])_(E*.165,3.35,-.01,.022,.05,.035),v.box(E*.068,3.375,.172,.085,.058,.02,m),v.box(E*.068,3.383,.177,.062,.04,.02,P("#b98f56")),v.box(E*.13,3.4,.1,.012,.014,.17,m);v.box(0,3.4,.186,.05,.012,.012,m),_(0,3.268,.172,.062,.02,.025,m,m),v.box(0,3.222,.165,.06,.012,.02,m),v.box(0,2.72,.2,.02,.3,.02,m);for(let E of[-1,1])v.box(E*.07,3.02,.13,.1,.05,.06,m,E*.5);let A=e.p.length/3;for(let E=0;E<v.p.length;E+=3){let I=v.p[E],N=v.p[E+2],D=v.n[E],U=v.n[E+2];e.p.push(d+I*w+N*b,v.p[E+1],u-I*b+N*w),e.n.push(D*w+U*b,v.n[E+1],-D*b+U*w),e.c.push(v.c[E],v.c[E+1],v.c[E+2])}for(let E of v.i)e.i.push(E+A);this.solid(d,u,1.7),this.golBoard={x:d+b*.368,z:u+w*.368,a:M};for(let E=0;E<4;E++){let I=M+.785+E*1.571,N=d+Math.sin(I)*9.6,D=u+Math.cos(I)*9.6;e.cyl(N,0,D,.07,5.2,P("#3c4448"),7),e.ball(N,5.35,D,.24,.24,.24,P("#fff2c4"),P("#fff2c4"),8,6),this.solid(N,D,.15)}}{let[d,u]=f(this.edges.filter(p=>p.n==="Jaistambh Chowk"));t.jai.x=d,t.jai.z=u,this.solid(d,u,5.5)}let h=(d,u,p=60)=>{for(let m=6;m<p;m+=2)for(let g=0;g<20;g++){let x=g/20*6.283,y=d.x+Math.sin(x)*m,S=d.z+Math.cos(x)*m;if(this.free(y,S,u,u+1.5))return[y,S]}return[d.x,d.z]};{let[d,u]=h(t.ghadi,2.4);t.ghadi.tower=[d,u],this.solid(d,u,2.5)}{let d=t.tanki,u=d.x,p=d.z,m=P("#d9d2c2");for(let g=0;g<8;g++){let x=g/8*6.283;e.cyl(u+Math.sin(x)*5,0,p+Math.cos(x)*5,.35,15,m,6)}for(let g of[5,10])e.cyl(u,g,p,5.3,.4,r,16);e.cyl(u,15,p,5.4,1.6,m,20,"y",7.4),e.cyl(u,16.6,p,7.4,4.2,P("#e8e2d2"),20),e.cyl(u,18,p,7.44,.9,P("#2f7fb8"),20),e.cyl(u,20.8,p,7.6,1.6,m,20,"y",1),this.solid(u,p,5.6)}{let d=t.station,u=[d.dz,-d.dx],p=(d.x-d.rx)*u[0]+(d.z-d.rz)*u[1]>0?1:-1;this.stationAt=[d.x,d.z]}{let[d,u]=this.at(81.60375,21.24815),[p,m]=h({x:d,z:u},1,40),g=t.nit,x=Math.atan2(g.dx,g.dz),y=g.dz,S=-g.dx,M=(d-g.rx)*y+(u-g.rz)*S>=0?1:-1,w=g.w/2+6,b=g.rx+y*M*w,v=g.rz+S*M*w;for(let _ of[-1,1]){let A=b+g.dx*6*_,E=v+g.dz*6*_;e.box(A,0,E,1.4,6.4,1.4,P("#b5563a"),x),this.solid(A,E,1)}e.box(b,6.4,v,1.6,1.7,14.6,P("#f1e6cc"),x),this.nitBoard={x:b,z:v,a:x+Math.PI/2,o:M}}this.addPlain(e,!0);{let d=t.marine,u=this.water.filter(E=>E.n==="Telibandha Talab")[0],p=null,m=u.r[0];for(let E=0;E<m.length;E+=2){let I=Math.hypot(m[E]-d.x,m[E+1]-d.z);(!p||I<p[0])&&(p=[I,m[E],m[E+1]])}let g=(u.x0+u.x1)/2,x=(u.z0+u.z1)/2,y=Math.hypot(g-p[1],x-p[2]),S=p[1]+(g-p[1])/y*7,M=p[2]+(x-p[2])/y*7,w=new jt;w.cyl(S,0,M,5,1.1,s,20),w.cyl(S,1.1,M,.75,81,P("#dfe3e5"),10,"y",.3),this.addPlain(w,!0),this.solid(S,M,5);let b=pi(Hn(384,256,E=>{E.fillStyle="#ff9933",E.fillRect(0,0,384,86),E.fillStyle="#fff",E.fillRect(0,85,384,86),E.fillStyle="#138808",E.fillRect(0,171,384,85),E.strokeStyle="#000080",E.lineWidth=4,E.beginPath(),E.arc(192,128,36,0,7),E.stroke(),E.lineWidth=1.6;for(let I=0;I<24;I++){let N=I/24*6.283;E.beginPath(),E.moveTo(192,128),E.lineTo(192+Math.sin(N)*35,128+Math.cos(N)*35),E.stroke()}})),v=new xn(32,21.3,24,8).translate(16,0,0),_=new Ce({map:b,side:dn});_.onBeforeCompile=E=>{E.uniforms.time=Jt.time,E.vertexShader=`uniform float time;
`+E.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; float k = position.x / 32.; transformed.z += sin(position.x * .42 - time * 3.2) * 1.7 * k + sin(position.x * .19 + position.y * .2 - time * 2.) * 1.3 * k; transformed.y -= k * k * 1.6;")};let A=this.flag=new Kt(v,_);A.position.set(S,70.5,M),A.rotation.y=.5,A.frustumCulled=!1,this.scene.add(A),t.marine.flag=[S,M]}}oldShops(){let t=this.places.filter(u=>u.kind&&u.kind!=="big");if(!t.length)return;let e=new jt,n=new jt,s=Pn(5),r=P("#6c7378"),o=[],a=[],l=[],c=Hn(1024,1024,u=>{u.textAlign="center",u.textBaseline="middle",t.forEach((p,m)=>{let g=m*110;u.fillStyle=p.bg,u.fillRect(0,g,1024,110),u.strokeStyle=p.fg,u.lineWidth=6,u.strokeRect(9,g+8,1006,94),u.fillStyle=p.fg;let x=68;do u.font=`700 ${x--}px ${cn}`;while(u.measureText(p.hi).width>650);u.fillText(p.hi,360,g+60),u.fillRect(716,g+22,4,66),x=44;do u.font=`700 ${x--}px ${cn}`;while(u.measureText(p.old||p.tag).width>250);u.fillText(p.old||p.tag,866,g+58)}),u.fillStyle="#efe6d2",u.fillRect(0,880,1024,144),u.fillStyle="#3a2a1c",u.font=`700 72px ${cn}`,u.fillText("\u092A\u0902. \u0926\u0940\u0928\u0926\u092F\u093E\u0932 \u0909\u092A\u093E\u0927\u094D\u092F\u093E\u092F",512,958)}),f=(u,p,m,g,x,y,S,M)=>{let w=Math.cos(y),b=Math.sin(y),v=o.length/3;for(let[_,A]of[[-1,0],[1,0],[1,1],[-1,1]])o.push(u+w*_*g/2,p+A*x,m-b*_*g/2),a.push((_+1)/2,1-(S+(1-A)*M)/1024);l.push(v,v+1,v+2,v,v+2,v+3)};t.forEach((u,p)=>{let m=this.dry(u.x,u.z,60,5)||u,g=u.x-m.x,x=u.z-m.z,y=Math.hypot(g,x)||1,S=g/y,M=x/y;u.rx=m.x,u.rz=m.z,m.e&&(u.e=m.e,u.dx=m.dx,u.dz=m.dz,u.w=m.e.w);let w=u.w/2+.6,b=null;for(;w<y+14&&(b=this.hit(m.x+S*w,m.z+M*w,.1),!b);w+=.25);let v=-S,_=-M,A=m.x+S*w,E=m.z+M*w;b?(v=b[0],_=b[1],A+=v*b[2],E+=_*b[2]):(A=u.x,E=u.z,e.box(u.x-v*2.5,0,u.z-_*2.5,7,4.6,5,P("#e9dcc0"),Math.atan2(v,_)),this.solid(u.x-v*2.5,u.z-_*2.5,2.6));let I=Math.atan2(v,_),N=Math.cos(I),D=-Math.sin(I),U=(Y,k)=>[A+N*Y+v*k,E+D*Y+_*k],q=u.kind==="bank"?1.2:0,[W,B]=U(0,.32+q/2);e.box(W,3,B,7.5,1.15,.3+q,P(u.bg),I,1,1,!0);let[z,F]=U(0,.48+q);if(f(z,3.05,F,7.4,.9*1.17,I,p*110,110),u.kind==="bank"){let Y=P("#1c2a33"),k=P("#c9cdd0");for(let tt of[-2.4,0,2.4]){let[ht,Ct]=U(tt,.06);e.box(ht,.35,Ct,2.2,2.45,.1,k,I);let[xt,Wt]=U(tt,.1);e.box(xt,.45,Wt,2,2.25,.1,Y,I)}let[j,ot]=U(0,.9);e.box(j,0,ot,3,.18,1.6,P("#b9b2a4"),I)}else for(let Y=0;Y<9;Y++){let k=-3.6+Y*.8,j=Y%2?P("#fff6e0"):P(u.kind==="gold"?"#8a1c2c":"#c8402f"),ot=U(k,.1),tt=U(k+.8,.1),ht=U(k+.8,1.7),Ct=U(k,1.7);e.quad([ot[0],2.95,ot[1]],[Ct[0],2.5,Ct[1]],[ht[0],2.5,ht[1]],[tt[0],2.95,tt[1]],j,[v*.3,.95,_*.3]),e.quad([tt[0],2.95,tt[1]],[ht[0],2.5,ht[1]],[Ct[0],2.5,Ct[1]],[ot[0],2.95,ot[1]],j.map(xt=>xt*.5),[0,-1,0])}if(u.kind!=="bank"){let[Y,k]=U(-1.1,.75);e.box(Y,0,k,4,.95,.7,P("#8a5a34"),I),e.box(Y,.95,k,4.1,.06,.8,P("#d9d2c4"),I);let j={sweet:["#f0a52a","#e9e2d0","#d9742a","#c9b04a"],food:["#e8b53a","#c9542a","#efe6d0","#8fae49"],book:["#c0392b","#2f6fae","#2e8b57","#e0a21c"],gold:["#ffcf4a","#ffdf7a","#e8b030","#fff0b0"]}[u.kind].map(P);for(let ot=0;ot<9;ot++){let[tt,ht]=U(-2.9+ot*.44,.75);if(u.kind==="book")for(let Ct=0;Ct<4;Ct++)e.box(tt,1.01+Ct*.07,ht,.3,.06,.4,j[(ot+Ct)%4],I+(s()-.5)*.3);else for(let Ct=0;Ct<3;Ct++)for(let xt=0;xt<3-Ct;xt++)e.ball(tt+(xt-(2-Ct)/2)*.13*N,1.08+Ct*.11,ht+(xt-(2-Ct)/2)*.13*D,.075,.065,.075,j[ot%4],j[ot%4],6,4)}}if(!u.old)return;let V=new $s;for(let Y=0;Y<10;Y++){let k=Y%2?.42:1,j=Y/10*6.283;V[Y?"lineTo":"moveTo"](Math.sin(j)*k,Math.cos(j)*k)}this.starG||(this.starG=new Pr(V,{depth:.24,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1}).translate(0,0,-.12),this.starM=new Ce({color:16758812,emissive:16751104,emissiveIntensity:.55}));let Q=new Kt(this.starG,this.starM),[nt,ct]=U(0,2.2);Q.position.set(nt,6.6,ct),Q.scale.setScalar(.8),this.scene.add(Q),this.stars.push(Q)});{let u=this.golBoard;f(u.x,1.75,u.z,.66,.16,u.a,884,136)}let h=new Ee;h.setAttribute("position",new fe(o,3)),h.setAttribute("uv",new fe(a,2)),h.setIndex(l),h.computeVertexNormals();let d=pi(c);d.anisotropy=8,this.scene.add(new Kt(h,new Ce({map:d,emissive:16777215,emissiveMap:d,emissiveIntensity:.28}))),this.addPlain(e,!0)}boards(t){let n=De.v?.5:1,s=this.places.filter(h=>!h.kind),r=Hn(1024*n,2048*n,h=>{h.scale(n,n),s.forEach((u,p)=>{let m=p%4*256,g=Math.floor(p/4)*96;h.fillStyle="#0b5a3c",h.fillRect(m,g,256,96),h.strokeStyle="#fff",h.lineWidth=4,h.strokeRect(m+6,g+6,244,84),h.fillStyle="#fff",h.textAlign="center",h.textBaseline="middle";let x=38;do h.font=`700 ${x--}px ${cn}`;while(h.measureText(u.hi).width>226);h.fillText(u.hi,m+128,g+36),x=23;do h.font=`600 ${x--}px ${cn}`;while(h.measureText(u.en).width>226);h.fillText(u.en,m+128,g+70)}),[["\u0939\u0949\u0930\u094D\u0928 \u0927\u0940\u0930\u0947 \u092C\u091C\u093E\u0935\u0935","\u0917\u093E\u092F \u0938\u0941\u0924\u0924 \u0939\u0947","#f7c62f","#3a1a10"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E \u0916\u093E\u0935\u0935","\u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E\u0935","#e4572e","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"],["Excel \u0932\u0947 \u0932\u0947\u092C\u0932 \u091B\u093E\u092A\u0935","belvoid.com/labels","#fff3dc","#8a2a16"],["\u092A\u0939\u093F\u0932\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F, \u20B9199","belvoid.com/website-kit","#234f3c","#ffe9a8"],["\u091B\u0924\u094D\u0924\u0940\u0938\u0917\u0922\u093C\u093F\u092F\u093E","\u0938\u092C\u0932\u0947 \u092C\u0922\u093C\u093F\u092F\u093E","#2d4b8e","#ffffff"]].forEach((u,p)=>{let m=p%3*341,g=1600+Math.floor(p/3)*190;h.fillStyle=u[2],h.fillRect(m,g,341,188),h.strokeStyle=u[3],h.lineWidth=5,h.strokeRect(m+10,g+10,321,168),h.fillStyle=u[3];let x=60;do h.font=`700 ${x--}px ${cn}`;while(h.measureText(u[0]).width>290);h.fillText(u[0],m+170,g+72),x=34;do h.font=`600 ${x--}px ${cn}`;while(h.measureText(u[1]).width>290);h.fillText(u[1],m+170,g+130)}),h.fillStyle="#f5c51c",h.fillRect(0,1984,700,40),h.fillStyle="#111",h.font=`700 30px ${cn}`,h.fillText(this.reg.rail,350,2005),h.fillStyle="#f1e6cc",h.fillRect(700,1984,324,40),h.fillStyle="#7a2a18",h.font=`700 28px ${cn}`,h.fillText("NIT \u0930\u093E\u092F\u092A\u0941\u0930",862,2005)}),o={p:[],uv:[],ix:[]},a=new jt,l=P("#6c7378"),c=this.board=(h,d,u,p,m,g,x,{p:y,uv:S,ix:M}=o)=>{let w=Math.cos(g),b=Math.sin(g);for(let v of[1,-1]){let _=y.length/3;for(let[A,E]of[[-1,0],[1,0],[1,1],[-1,1]])y.push(h+(w*A*p/2+b*.08)*v,d+E*m,u+(-b*A*p/2+w*.08)*v),S.push((x[0]+(A+1)/2*x[2])/1024,1-(x[1]+(1-E)*x[3])/2048);M.push(_,_+1,_+2,_,_+2,_+3)}};s.forEach((h,d)=>{for(let u of[1,-1]){let p=h.w/2+1.6,m=h.rx+h.dz*p*u+h.dx*9,g=h.rz-h.dx*p*u+h.dz*9;if(this.hit(m,g,.5)||this.inWater(m,g))continue;let x=Math.atan2(h.dx,h.dz);for(let y of[-1.2,1.2])a.cyl(m+Math.cos(x)*y,0,g-Math.sin(x)*y,.06,3.6,l,5);c(m,2.3,g,3.4,1.28,x,[d%4*256,Math.floor(d/4)*96,256,96]);break}});{let h=t[this.reg.stn],d=Math.atan2(h.dx,h.dz),[u,p]=[h.rx+h.dz*(h.w/2+5)*-1+h.dx*22,h.rz-h.dx*(h.w/2+5)*-1+h.dz*22];for(let m of[-3.2,3.2])a.box(u+Math.cos(d)*m,0,p-Math.sin(d)*m,.3,3.2,.3,l,d);c(u,1.6,p,8,1.5,d,[0,1984,700,40])}if(this.nitBoard){let h=this.nitBoard;c(h.x+Math.sin(h.a)*.85,6.55,h.z+Math.cos(h.a)*.85,9,1.35,h.a,[700,1984,324,40]),c(h.x-Math.sin(h.a)*.85,6.55,h.z-Math.cos(h.a)*.85,9,1.35,h.a,[700,1984,324,40])}let f=pi(r);f.anisotropy=8,this.boardMat=new Ce({map:f,emissive:16777215,emissiveMap:f,emissiveIntensity:.12}),this.split(this.flatGeo(o),this.boardMat),this.addPlain(a,!0)}flatGeo({p:t,uv:e,ix:n}){let s=new Ee;return s.setAttribute("position",new fe(t,3)),s.setAttribute("uv",new fe(e,2)),s.setIndex(n),s.computeVertexNormals(),s}hoarding(t,e,n,s){let r=Math.floor(t.N/2)-1,o=(t.x[r]+t.x[r+1])/2,a=(t.z[r]+t.z[r+1])/2,l=Math.hypot(t.x[r+1]-t.x[r],t.z[r+1]-t.z[r])||1,c=(t.x[r+1]-t.x[r])/l,f=(t.z[r+1]-t.z[r])/l,h=t.w/2+6.5,d=o+f*h,u=a-c*h,p=P("#6c7378");if(!this.free(d,u,3,2)||this.byGate(d,u)||this.hit(d,u,9))return;let m=Math.atan2(-c,-f)+.25,g=t.id;for(let x of[-2.6,2.6])W2(e,d+Math.cos(m)*x,u-Math.sin(m)*x,p),n.solids.push(this.solid(d+Math.cos(m)*x,u-Math.sin(m)*x,.2));e.box(d,4.9,u,8.2,4.7,.1,p,m,1,1,!0),this.board(d,5,u,8,4.4,m,[g%3*341,1600+Math.floor(g%6/3)*190,341,188],s)}};var X2=[["gol","\u0917\u094B\u0932 \u091A\u094C\u0915, DD \u0928\u0917\u0930","Gole Chowk, DD Nagar",81.60116,21.23673],["tanki","\u092A\u093E\u0928\u0940 \u091F\u0902\u0915\u0940, \u0938\u0947\u0915\u094D\u091F\u0930 1","Water Tank, Sector 1",81.5978,21.2337],["raipura","\u0930\u093E\u092F\u092A\u0941\u0930\u093E \u091A\u094C\u0915","Raipura Chowk",81.6021,21.2317],["nit","NIT \u0930\u093E\u092F\u092A\u0941\u0930","NIT Main Gate",81.60375,21.24805],["science","\u0938\u093E\u0907\u0902\u0938 \u0915\u0949\u0932\u0947\u091C","Science College",81.6016,21.2469],["nalanda","\u0928\u093E\u0932\u0902\u0926\u093E \u092A\u0930\u093F\u0938\u0930","Nalanda Parisar",81.6055,21.2466],["anupam","\u0905\u0928\u0941\u092A\u092E \u0917\u093E\u0930\u094D\u0921\u0928","Anupam Garden",81.6092,21.2442],["ashram","\u0906\u0936\u094D\u0930\u092E \u091A\u094C\u0915","Ashram Chowk",81.6215,21.2407],["tatya","\u0924\u093E\u0924\u094D\u092F\u093E\u092A\u093E\u0930\u093E \u091A\u094C\u0915","Tatyapara Chowk",81.6305,21.2407],["sharda","\u0936\u093E\u0930\u0926\u093E \u091A\u094C\u0915","Sharda Chowk",81.63435,21.24314],["jai","\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","Jaistambh Chowk",81.63562,21.24353],["ghadi","\u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Ghadi Chowk",81.6432,21.245],["gudi","\u0917\u094B\u0932 \u092C\u093E\u091C\u093C\u093E\u0930","Gol Bazar",81.6365,21.24],["budha","\u092C\u0942\u0922\u093C\u093E \u0924\u093E\u0932\u093E\u092C","Budha Talab",81.633,21.2351],["mahamaya","\u092E\u0939\u093E\u092E\u093E\u092F\u093E \u092E\u0902\u0926\u093F\u0930","Mahamaya Mandir",81.6286,21.2319],["station","\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928","Railway Station",81.6305,21.256],["fafadih","\u092B\u093E\u092B\u093E\u0921\u0940\u0939 \u091A\u094C\u0915","Fafadih Chowk",81.6361,21.2565],["mekahara","\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Ambedkar Hospital",81.6412,21.2487],["oxy","\u0911\u0915\u094D\u0938\u0940\u091C\u093C\u094B\u0928","Oxyzone Park",81.6452,21.2465],["raja","\u0930\u093E\u091C\u093E \u0924\u093E\u0932\u093E\u092C","Raja Talab",81.6528,21.247],["gandhi","\u0917\u093E\u0902\u0927\u0940 \u0909\u0926\u094D\u092F\u093E\u0928","Gandhi Udyan",81.653,21.2428],["katora","\u0915\u091F\u094B\u0930\u093E \u0924\u093E\u0932\u093E\u092C","Katora Talab",81.6547,21.2368],["marine","\u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E","Marine Drive, Telibandha",81.6592,21.2412],["kali","\u0915\u093E\u0932\u0940\u092C\u093E\u0921\u093C\u0940","Kalibadi",81.6385,21.2341]],q2=[["netaji","\u0928\u0947\u0924\u093E\u091C\u0940 \u0939\u094B\u091F\u0932","Netaji Hotel, Katora Talab",81.65115,21.23465,"1956 \u0932\u0947","#b3201c","#fff3d6","sweet"],["central","\u0938\u0947\u0902\u091F\u094D\u0930\u0932 \u092C\u0941\u0915 \u0939\u093E\u0909\u0938","Central Book House, Sadar Bazar",81.63268,21.23829,"1965 \u0932\u0947","#1f4f7f","#ffffff","book"],["girnar","\u0917\u093F\u0930\u0928\u093E\u0930 \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Girnar Restaurant, Jaistambh Chowk",81.63533,21.24373,"1971 \u0932\u0947","#17603a","#ffe9a8","food"],["mamta","\u092E\u0902\u091C\u0942 \u092E\u092E\u0924\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Manju Mamta Restaurant, MG Road",81.6338,21.24417,"1977 \u0932\u0947","#f6efe0","#a3195b","food"],["madhu","\u092E\u0927\u0941 \u0938\u094D\u0935\u0940\u091F\u094D\u0938","Madhu Sweets, opposite Raj Talkies",81.63643,21.24419,"40 \u0938\u093E\u0932 \u0932\u0947","#e8621d","#fff6d8","sweet"],["atj","\u0905\u0928\u094B\u092A\u091A\u0902\u0926 \u0924\u093F\u0932\u094B\u0915\u091A\u0902\u0926 \u091C\u094D\u0935\u0947\u0932\u0930\u094D\u0938","Anopchand Tilokchand Jewellers, Sadar Bazar",81.63349,21.23818,"60 \u0938\u093E\u0932 \u0932\u0947 \u091C\u093E\u0926\u093E","#3a1a10","#ffd27a","gold"]],Y2=[["bikaner","\u092C\u0940\u0915\u093E\u0928\u0947\u0930","Bikaner, Gole Chowk",25,11,"\u092E\u093F\u0920\u093E\u0908, \u0928\u092E\u0915\u0940\u0928","#c22a1e","#fff3cf","sweet"],["ibank","\u0907\u0902\u0921\u093F\u092F\u0928 \u092C\u0948\u0902\u0915","Indian Bank, Gole Chowk",25,-1.5,"DD \u0928\u0917\u0930 \u0936\u093E\u0916\u093E","#f4f1e6","#1d3f7a","bank"]],$2=[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","City Center Mall, Pandri",81.64642,21.25488],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","Lalganga Shopping Mall, GE Road",81.63938,21.24493],["dmart","\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D Mart, DD Nagar side of Ring Road",81.59231,21.23561],["vishal1","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","Vishal Mega Mart, Guru Ghasidas Plaza",81.62506,21.24038,-1,0],["vishal2","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F, \u092A\u0902\u0921\u0930\u0940","Vishal Mega Mart, Pandri",81.65325,21.25676,1,0],["magneto","\u092E\u0948\u0917\u094D\u0928\u0947\u091F\u094B \u092E\u0949\u0932","Magneto The Mall",81.68421,21.24067],["mall36","\u0938\u093F\u091F\u0940 \u092E\u0949\u0932 36","City Mall 36",81.68575,21.23645],["ambuja","\u0905\u0902\u092C\u0941\u091C\u093E \u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930","Ambuja City Centre",81.68768,21.2753],["zora","\u091C\u093C\u094B\u0930\u093E \u092E\u0949\u0932","Zora The Mall",81.71441,21.23849],["colors","\u0915\u0932\u0930\u094D\u0938 \u092E\u0949\u0932","Colors Mall",81.65655,21.21717],["gate","\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917 \u0930\u0926\u094D\u0926\u093E","Ring Road, way to Bhilai and Durg",81.5505,21.2542]],Z2=[["radiant","\u0926 \u0930\u0947\u0921\u093F\u090F\u0902\u091F \u0935\u0947 \u0938\u094D\u0915\u0942\u0932","The Radiant Way School",81.59148,21.25177],["statue","\u0938\u094D\u0935\u093E\u092E\u0940 \u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u092E\u0942\u0930\u094D\u0924\u093F","Vivekananda statue, Budha Talab",81.6335,21.2327],["samta","\u0938\u092E\u0924\u093E \u0915\u0949\u0932\u094B\u0928\u0940","Samta Colony",81.62453,21.24614],["shankar","\u0936\u0902\u0915\u0930 \u0928\u0917\u0930","Shankar Nagar",81.6632,21.2523],["brahman","\u092C\u094D\u0930\u093E\u0939\u094D\u092E\u0923\u092A\u093E\u0930\u093E","Brahmanpara",81.62727,21.23878],["telibandha","\u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E \u091A\u094C\u0915","Telibandha Chowk",81.6721,21.2381],["ram","\u0936\u094D\u0930\u0940 \u0930\u093E\u092E \u092E\u0902\u0926\u093F\u0930","Shree Ram Mandir",81.67988,21.23727],["aiims","\u090F\u092E\u094D\u0938 \u0930\u093E\u092F\u092A\u0941\u0930","AIIMS Raipur",81.5795,21.2564],["tatibandh","\u091F\u093E\u091F\u0940\u092C\u0902\u0927 \u091A\u094C\u0915","Tatibandh Chowk",81.5706,21.2594],["devendra","\u0926\u0947\u0935\u0947\u0902\u0926\u094D\u0930 \u0928\u0917\u0930","Devendra Nagar",81.64993,21.25795],["mowa","\u092E\u094B\u0935\u093E","Mowa",81.6743,21.2691],["gudhiyari","\u092D\u093E\u0930\u0924 \u092E\u093E\u0924\u093E \u091A\u094C\u0915, \u0917\u0941\u0922\u093C\u093F\u092F\u093E\u0930\u0940","Bharat Mata Chowk, Gudhiyari",81.62019,21.26078],["pachpedi","\u092A\u091A\u092A\u0947\u0921\u093C\u0940 \u0928\u093E\u0915\u093E","Pachpedi Naka",81.6498,21.2212],["bhatagaon","\u092D\u093E\u091F\u093E\u0917\u093E\u0902\u0935 \u091A\u094C\u0915","Bhatagaon",81.6207,21.2189],["mahadev","\u092E\u0939\u093E\u0926\u0947\u0935 \u0918\u093E\u091F","Mahadev Ghat",81.59182,21.21915],["energy","\u090A\u0930\u094D\u091C\u093E \u092A\u093E\u0930\u094D\u0915","Energy Park",81.69679,21.21403],["airport","\u0935\u093F\u0935\u0947\u0915\u093E\u0928\u0902\u0926 \u090F\u092F\u0930\u092A\u094B\u0930\u094D\u091F","Swami Vivekananda Airport",81.74026,21.18591],["khamtarai","\u0916\u092E\u0924\u0930\u093E\u0908","Khamtarai",81.6365,21.2835]],J2=[["civic","\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930","Civic Centre, Bhilai",81.34248,21.18689],["globe","\u0917\u094D\u0932\u094B\u092C \u091A\u094C\u0915","Globe Chowk",81.33879,21.18744],["jayanti","\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E","Jayanti Stadium",81.34435,21.17925],["maitri","\u092E\u0948\u0924\u094D\u0930\u0940 \u092C\u093E\u0917","Maitri Bagh Zoo",81.35313,21.17408],["bsp","\u092D\u093F\u0932\u093E\u0908 \u0938\u094D\u091F\u0940\u0932 \u092A\u094D\u0932\u093E\u0902\u091F","Bhilai Steel Plant, main gate",81.38462,21.19555],["equip","\u0907\u0915\u094D\u0935\u093F\u092A\u092E\u0947\u0902\u091F \u091A\u094C\u0915","Equipment Chowk",81.37796,21.2018],["power","\u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938","Power House",81.37586,21.2082],["khursipar","\u0916\u0941\u0930\u094D\u0938\u0940\u092A\u093E\u0930","Khursipar",81.40097,21.20771],["supela","\u0938\u0941\u092A\u0947\u0932\u093E \u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Supela Ghadi Chowk",81.34962,21.20641],["akash","\u0906\u0915\u093E\u0936 \u0917\u0902\u0917\u093E","Akash Ganga, Supela",81.35062,21.20536],["nehru","\u0928\u0947\u0939\u0930\u0942 \u0928\u0917\u0930","Nehru Nagar",81.32673,21.20658],["bhstn","\u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u0938\u094D\u091F\u0947\u0936\u0928","Bhilai Nagar Station",81.33485,21.20107],["sector9","\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Sector 9 Hospital",81.3163,21.18837],["risali","\u0930\u093F\u0938\u093E\u0932\u0940","Risali",81.33566,21.15858],["hudco","\u0939\u0941\u0921\u0915\u094B","Hudco",81.30801,21.1865],["bit","BIT \u0926\u0941\u0930\u094D\u0917","BIT Durg",81.2988,21.1924],["durg","\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928","Durg Junction",81.29187,21.19998],["busdurg","\u0926\u0941\u0930\u094D\u0917 \u092C\u0938 \u0938\u094D\u091F\u0948\u0902\u0921","Durg Bus Stand",81.28263,21.18674],["gandhid","\u0917\u093E\u0902\u0927\u0940 \u091A\u094C\u0915, \u0926\u0941\u0930\u094D\u0917","Gandhi Chowk, Durg",81.27551,21.18789],["rungta","\u0930\u0942\u0902\u0917\u091F\u093E \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940","Rungta University",81.3463,21.23419],["csvtu","CSVTU \u092D\u093F\u0932\u093E\u0908","CSVTU, Newai",81.36945,21.1361],["iit","IIT \u092D\u093F\u0932\u093E\u0908","IIT Bhilai",81.318,21.2446]],K2=[["surya","\u0938\u0942\u0930\u094D\u092F\u093E \u092E\u0949\u0932","Surya Treasure Island Mall",81.32287,21.21864],["gate","\u0930\u0907\u092A\u0941\u0930 \u0930\u0926\u094D\u0926\u093E","Way to Raipur",81.4175,21.2061]],Za={raipur:{id:"raipur",dir:"",size:[68e3,1761e3,1133e3],hi:"\u0930\u0907\u092A\u0941\u0930",en:"Raipur",to:"bhilai",hub:"gol",stn:"station",rail:"\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928  RAIPUR JN",hosp:"mekahara",hospHi:"\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Ambedkar Hospital",taxi:"station",race:["jai","ghadi","gandhi","marine"],raceHi:"\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",bus:["station","fafadih","sharda","jai","ghadi","oxy","gandhi","marine"],busHi:"\u091F\u0947\u0938\u0928 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935",busEn:"station to Marine Drive",gate:["\u092D\u093F\u0932\u093E\u0908 - \u0926\u0941\u0930\u094D\u0917","BHILAI - DURG"],places:X2,more:Z2,shops:q2,local:Y2,big:$2},bhilai:{id:"bhilai",dir:"bhilai/",size:[111e3,1516e3,989e3],hi:"\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917",en:"Bhilai-Durg",to:"raipur",hub:"civic",stn:"durg",rail:"\u0926\u0941\u0930\u094D\u0917 \u091C\u0902\u0915\u094D\u0936\u0928  DURG JN",hosp:"sector9",hospHi:"\u0938\u0947\u0915\u094D\u091F\u0930 9 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",hospEn:"Sector 9 Hospital",taxi:"civic",race:["jayanti","civic","globe","bhstn"],raceHi:"\u091C\u092F\u0902\u0924\u0940 \u0938\u094D\u091F\u0947\u0921\u093F\u092F\u092E \u0932\u0947 \u092D\u093F\u0932\u093E\u0908 \u0928\u0917\u0930 \u091F\u0947\u0938\u0928",bus:["durg","bit","hudco","sector9","globe","civic","supela","power"],busHi:"\u0926\u0941\u0930\u094D\u0917 \u091F\u0947\u0938\u0928 \u0932\u0947 \u092A\u093E\u0935\u0930 \u0939\u093E\u0909\u0938",busEn:"Durg station to Power House",gate:["\u0930\u0907\u092A\u0941\u0930","RAIPUR"],places:J2,more:[],shops:[],local:[],big:K2}};var We=(i,t,e)=>Math.max(t,Math.min(e,i)),ni=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var Lh=class{constructor(t,e,n){this.w=t,this.scene=e,this.x=this.z=this.y=this.h=this.vx=this.vz=this.vy=0,this.steer=0,this.onFoot=!1,this.roll=this.pitch=0,this.root=new yn,this.body=new yn,this.root.add(this.body),e.add(this.root),this.mat=t.q.shine?new Dr({vertexColors:!0,roughness:.34,metalness:.15,envMapIntensity:1}):new Ce({vertexColors:!0}),this.brake={value:0},Rs(this.mat,{glow:!0,brake:this.brake}),this.shadow=t.q.shadow>0,this.walkMat=Ah(),this.man=new Kt(bh("shirt"),this.walkMat.m),this.man.customDepthMaterial=this.walkMat.depth,this.man.visible=!1,this.man.castShadow=!0,e.add(this.man),this.phase=0,this.hero="m",this.setHero("m"),this.setVehicle("car","#c5342b")}setHero(t){this.hero=t;let e=bh(t==="f"?"kurti":"shirt"),n=e.attributes.color,s=P(ed[t]);for(let r=0;r<n.count;r++)n.getX(r)>.98&&n.getY(r)>.98&&n.getZ(r)>.98&&n.setXYZ(r,...s);this.man.geometry.dispose(),this.man.geometry=e,this.rider&&this.setVehicle(this.type,this.col)}setVehicle(t,e){this.type=t,this.col=e;let n=this.S=Ne[t];this.shell?.dispose(),this.body.clear(),this.root.children.filter(l=>l!==this.body).forEach(l=>this.root.remove(l)),this.wheels=[];let s=Xa(t,!1).clone(),r=s.attributes.color,o=P(e);for(let l=0;l<r.count;l++)r.getX(l)>.98&&r.getY(l)>.98&&r.getZ(l)>.98&&r.setXYZ(l,...o);this.shell=s;let a=new Kt(s,this.mat);if(a.castShadow=!0,this.body.add(a),t!=="bus"&&t!=="truck"&&t!=="cycle"){let l={car:.58,suv:.59,police:.59,ambulance:.5,auto:.62,bike:.72,jeep:.44}[t];for(let c of t==="bike"||t==="auto"?[-1]:[1,-1]){let f=new Kt(new xn(t==="bike"?.26:.5,.13),j2());f.position.set(0,l,c*(n.hl+(t==="jeep"?.08:t==="auto"?.04:t==="bike"?.06:.035))),f.rotation.y=c<0?Math.PI:0,this.body.add(f)}}if(this.rider=td[t]?new Th(t,this.w.plain,this.shadow,this.hero):null,this.rider&&(this.body.add(this.rider.g),this.rider.update(1,{vf:0})),this.guest=null,t==="auto"&&(this.guest=new Kt(_0(),this.w.plain),this.guest.visible=!1,this.body.add(this.guest)),t!=="truck"){let l=c0(n.r,t==="cycle"?.045:t==="bike"?.11:t==="bus"?.26:t==="auto"?.14:.2),c=t==="cycle"?[[0,.56],[0,-.52]]:t==="bike"?[[0,.68],[0,-.62]]:t==="auto"?[[0,1.02],[.56,-.95],[-.56,-.95]]:t==="bus"?[[1.06,3.1],[-1.06,3.1],[1.06,-2.9],[-1.06,-2.9]]:[[n.track,n.wb/2],[-n.track,n.wb/2],[n.track,-n.wb/2],[-n.track,-n.wb/2]];for(let[f,h]of c){let d=new yn,u=new Kt(l,this.w.plain);d.position.set(f,n.r,h),d.add(u),d.front=h>0,this.root.add(d),this.wheels.push(d),u.castShadow=!0}}}get speed(){return Math.hypot(this.vx,this.vz)}put(t,e,n,s=0){Object.assign(this,{x:t,z:e,h:n,y:s,vx:0,vz:0,vy:0,steer:0,yr:0,vf0:0,pv:0,rv:0,hv:0,roll:0,pitch:0,heave:0,lean:0}),this.w.height(t,e,s)}step(t,e,n){this.onFoot?this.walk(t,e):this.drive(t,e,n)}drive(t,e,n){let s=this.S,r=Math.sin(this.h),o=Math.cos(this.h),a=this.vx*r+this.vz*o,l=this.vx*o-this.vz*r,c=this.y>this.gy+.25,f=Math.min(.62,9.5*s.wb/(a*a+4)+.035),h=e.steer*f;this.steer+=We(h-this.steer,-3.4*t,3.4*t)*(Math.abs(h)<Math.abs(this.steer)?1.7:1),this.road=this.w.nearest(this.x,this.z,16,9,this.y);let d=!this.road||this.road.d>this.road.e.w/2+1.4,u=s.top*(d?.5:1);if(c)this.slip=0;else{e.gas>0&&(a+=(a<0?16:s.acc*(1-Math.max(0,a)/u))*e.gas*t),e.brake>0&&(a+=(a>.4?-19:a>-8?-s.acc*.7:0)*e.brake*t),e.gas<=0&&e.brake<=0&&(a-=Math.sign(a)*Math.min(Math.abs(a),(1.6+Math.abs(a)*.1)*t)),a>u&&(a-=(a-u)*2*t),e.hand&&(a-=Math.sign(a)*Math.min(Math.abs(a),5.5*t));let A=e.hand&&Math.abs(a)>5,E=A?1.5:Math.abs(l)>3.4?s.grip*.42:s.grip;l*=Math.exp(-E*t);let I=a*Math.tan(this.steer)/s.wb;A&&(I=I*1.45+e.steer*.55*Math.sign(a)),I=We(I,-2.5,2.5),this.yr=(this.yr||0)+(I-(this.yr||0))*Math.min(1,t*11),this.h=ni(this.h+this.yr*t),this.slip=Math.abs(l)>2.6||A&&Math.abs(this.steer)>.05?Math.min(1,Math.abs(l)/6+.25):0}let p=Math.sin(this.h),m=Math.cos(this.h),g=r*a+o*l,x=o*a-r*l;a=g*p+x*m,l=g*m-x*p;let y=(this.yr||0)*a;this.vx=p*a+m*l,this.vz=m*a-p*l;let S=this.x,M=this.z;this.x+=this.vx*t,this.z+=this.vz*t,this.vf=a,this.collide(s,n,S,M),this.ground(t,S,M);let w=Math.min(1,t*8),b=this.type==="bike"||this.type==="cycle";this.spin=(this.spin||0)+a*t/s.r,this.springs(t,a,b?0:y,d),this.lean=(this.lean||0)+(b?We(-y*.055,-.62,.62)-(this.lean||0):-(this.lean||0))*w,this.brake.value+=((e.brake>0&&a>.5?1:0)-this.brake.value)*Math.min(1,t*14),this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.h,0);let v=(this.w.height(this.x+p*1.4,this.z+m*1.4,this.y+.2)-this.w.height(this.x-p*1.4,this.z-m*1.4,this.y+.2))/2.8;this.tilt=(this.tilt||0)+(We(-Math.atan(v),-.12,.12)-(this.tilt||0))*w,this.root.rotateX(this.tilt);let _=b?this.lean:0;this.body.rotation.set(this.pitch,0,b?_:this.roll),this.body.position.y=this.heave;for(let A of this.wheels)A.x0??=A.position.x,A.rotation.set(0,A.front?this.steer*1.1:0,_),b&&(A.position.x=-Math.sin(_)*s.r,A.position.y=Math.cos(_)*s.r),A.children[0].rotation.x=this.spin;this.rider?.update(t,this),this.off=d}springs(t,e,n,s){let r={bus:1.5,truck:1.4,auto:1.9,jeep:1.7,suv:1.25,police:1,ambulance:1.35,bike:.9,cycle:.3}[this.type]||1,o=We((e-(this.vf0??e))/t,-24,14);this.vf0=e,this.ax=(this.ax||0)+(o-(this.ax||0))*Math.min(1,t*12);let a=95/r,l=6.2/Math.sqrt(r),c=Math.min(1,Math.abs(e)/14),f=this.spin*.33,h=(Math.sin(f*1.9)+Math.sin(f*4.7+1))*c*(s?1.5:.22),d=Math.sin(f*2.6+2)*c*(s?1.3:.16),u=this.type==="cycle"?0:Math.sin(this.hum=(this.hum||0)+t*75)*(1-c)*.04;this.pv=(this.pv||0)+((-this.ax*.0036*r-this.pitch)*a+h*.8-(this.pv||0)*l)*t,this.rv=(this.rv||0)+((n*.0085*r-this.roll)*a+d*1.1+u-(this.rv||0)*l)*t,this.heave||=0,this.hv=(this.hv||0)+(-this.heave*a+h*2+u-(this.hv||0)*l)*t,this.pitch=We(this.pitch+this.pv*t,-.11,.11),this.roll=We(this.roll+this.rv*t,-.17,.17),this.heave=We(this.heave+this.hv*t,-.09,.12)}collide(t,e,n,s){let r=Math.max(1,Math.round(t.hl/t.hw)),o=Math.sin(this.h),a=Math.cos(this.h);for(let f=0;f<2;f++)for(let h=0;h<=r;h++){let d=(h/r*2-1)*(t.hl-t.hw*.9),u=this.w.hit(this.x+o*d,this.z+a*d,t.hw,this.y);if(!u)continue;this.x+=u[0]*u[2],this.z+=u[1]*u[2];let p=this.vx*u[0]+this.vz*u[1];if(p<0){this.vx-=u[0]*p*1.25,this.vz-=u[1]*p*1.25;let m=Math.min(1,-p*.05);if(this.vx*=1-m,this.vz*=1-m,this.yr=(this.yr||0)+We((u[0]*a-u[1]*o)*Math.sign(d)*-p*.05,-1,1),-p>2.2){let g=Math.min(1.6,-p*.13);this.pv=(this.pv||0)+(u[0]*o+u[1]*a)*-g,this.rv=(this.rv||0)+(u[0]*a-u[1]*o)*g,this.hv=(this.hv||0)+g*.5,e.crash?.(-p,u[3])}}}this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=n,this.z=s,this.speed>3&&e.crash?.(4,"water"),this.vx*=-.35,this.vz*=-.35);let l=this.w.hx-8,c=this.w.hz-8;(Math.abs(this.x)>l||Math.abs(this.z)>c)&&(this.x=We(this.x,-l,l),this.z=We(this.z,-c,c),this.vx*=.8,this.vz*=.8,e.edge?.())}ground(t,e,n){let s=this.w.height(this.x,this.z,this.y);if(this.y>1.2&&s<this.y-1.2&&!this.vy){let r=this.w.nearest(e,n,14,9,this.y);if(r&&r.y>.6){let o=Math.max(0,r.e.w/2-1),a=r.d||1;this.x=r.x+(e-r.x)/a*Math.min(a,o),this.z=r.z+(n-r.z)/a*Math.min(a,o);let l=this.vx*r.dx+this.vz*r.dz;this.vx=r.dx*l*.97,this.vz=r.dz*l*.97,s=this.w.height(this.x,this.z,this.y)}}this.gy=s,this.y>s+.3?(this.vy=(this.vy||0)-22*t,this.y=Math.max(s,this.y+this.vy*t),this.y===s&&(this.hv=Math.max(-1.4,this.vy*.16),this.vy=0)):(this.vy=0,this.y+=(s-this.y)*Math.min(1,t*16))}walk(t,e){this.h=ni(this.h+e.steer*2.6*t);let n=e.gas>0?e.hand?7.2:4.6:e.brake>0?-2:0;this.wv=(this.wv||0)+(n-(this.wv||0))*Math.min(1,t*9);let s=this.x,r=this.z;this.vx=Math.sin(this.h)*this.wv,this.vz=Math.cos(this.h)*this.wv,this.x+=this.vx*t,this.z+=this.vz*t;let o=this.w.hit(this.x,this.z,.35,this.y);o&&(this.x+=o[0]*o[2],this.z+=o[1]*o[2]),this.road=this.w.nearest(this.x,this.z,16,9,this.y),this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=s,this.z=r),this.ground(t,s,r),this.slip=0,this.vf=this.wv;let a=Math.abs(this.wv);this.phase+=this.wv*t*(3.5-Math.min(1.5,a*.3)),this.idle=a>.3?0:(this.idle||0)+t,this.walkMat.u.act.value.set(this.phase,a<.15?0:Math.min(1.5,.55+a*.16),this.idle>1.5?1:0),this.man.position.set(this.x,this.y+.12,this.z),this.man.rotation.y=this.h}exit(){this.onFoot=!0;let t=this.S.hw+.7,e=this.x-Math.cos(this.h)*t,n=this.z+Math.sin(this.h)*t;this.w.hit(e,n,.4)&&(e=this.x+Math.cos(this.h)*t,n=this.z-Math.sin(this.h)*t),this.left={t:this.type,c:this.col,x:this.x,z:this.z,h:this.h,y:this.y},this.x=e,this.z=n,this.vx=this.vz=this.wv=0,this.man.visible=!0}enter(t,e,n,s,r,o){this.onFoot=!1,this.man.visible=!1,this.root.visible=!0,this.setVehicle(t,e),this.put(n,s,r,o)}},od;function j2(){return od||(od=new Ce({map:pi(Hn(256,64,i=>{i.fillStyle="#fff",i.fillRect(0,0,256,64),i.strokeStyle=i.fillStyle="#111",i.lineWidth=5,i.strokeRect(4,4,248,56),i.font="700 40px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("CG04 R 0001",128,35)}))})),od}var b0=["car","bike","auto","bike","car","suv","auto","bike","bus","truck","car","auto","jeep","cycle","bike","cycle"],Dh=class{constructor(t,e,n){this.w=t,this.q=n,this.a=[],this.M={},this.cops=[];for(let c of Object.keys(Ne)){let f=new sn(Xa(c,!0),t.shiny,c==="police"?4:n.traffic);f.setColorAt(0,new zt(1,1,1)),f.frustumCulled=!1,f.count=0,f.castShadow=n.shadow>0,e.add(f),this.M[c]=f}let s=Ah(!0),r=Ah(!0,!0);this.P=["shirt","kurta","sari","dog"].map(c=>{let f=c==="dog"?r:s,h=c==="dog"?v0():bh(c),d=new sn(h,f.m,n.peds+14);return d.act=new Ar(new Float32Array((n.peds+14)*3),3),h.setAttribute("act",d.act),d.customDepthMaterial=f.depth,d.setColorAt(0,new zt(1,1,1)),d.frustumCulled=!1,d.count=0,d.castShadow=n.shadow>0,e.add(d),d}),this.peds=[];let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,6,32,32,32);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.6,"rgba(0,0,0,.4)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),this.sh=new sn(new xn(1,1).rotateX(-Math.PI/2),new tn({map:new Qn(o),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n.traffic+10),this.sh.frustumCulled=!1,this.sh.renderOrder=1,e.add(this.sh),this.li=new sn(new xn(1,1).rotateX(-Math.PI/2),new tn({map:Q2(),transparent:!0,blending:Bi,depthWrite:!1,fog:!1,opacity:.55}),n.traffic+6),this.li.frustumCulled=!1,this.li.renderOrder=2,e.add(this.li),this.o=new Oe,this.o.rotation.order="YXZ",this.c=new zt,this.copT=0}path(t,e,n,s){n=We(n,0,t.len);let r=e>0?n:t.len-n,o=0;for(;o<t.N-2&&t.s[o+1]<r;)o++;let a=t.s[o+1]-t.s[o]||1,l=We((r-t.s[o])/a,0,1),c=(t.x[o+1]-t.x[o])/a*e,f=(t.z[o+1]-t.z[o])/a*e;return[t.x[o]+(t.x[o+1]-t.x[o])*l+f*s,t.z[o]+(t.z[o+1]-t.z[o])*l-c*s,c,f,t.y[o]+(t.y[o+1]-t.y[o])*l]}lane(t,e){let n=Ne[e].hw;return e==="cycle"?t.w/2-.75:t.o?(Math.random()-.35)*(t.w/2-n-.5)*1.1:We(t.w/4+(Math.random()-.3)*.8,.2,t.w/2-n)}spawn(t,e){for(let n=0;n<14;n++){let s=Math.random()*6.283,r=e?25+Math.random()*200:120+Math.random()*130,o=t.x+Math.sin(s)*r,a=t.z+Math.cos(s)*r;if(!e&&Math.cos(s-this.camH)>.55&&r<190)continue;let l=this.w.nearest(o,a,60,Math.random()<.75?3:5)||this.w.nearest(o,a,40,5);if(!l||l.e.shut||l.e.len<14||l.e.w<4.7||Math.hypot(l.x-t.x,l.z-t.z)<(e?28:70)||this.a.some(m=>Math.hypot(m.x-l.x,m.z-l.z)<13))continue;let c=b0[Math.random()*b0.length|0];l.e.k>3&&(c==="bus"||c==="truck")&&(c="bike"),c==="cycle"&&l.e.k<2&&(c="bike");let f=l.e.o||Math.random()<.5?1:-1,h=f>0?l.s:l.e.len-l.s,d=this.lane(l.e,c),u=this.path(l.e,f,h,d),p=Ne[c].cols;return{t:c,c:p[Math.random()*p.length|0],e:l.e,dir:f,s:h,off:d,x:u[0],z:u[1],y:u[4],h:Math.atan2(u[2],u[3]),v:4,vm:.75+Math.random()*.45,stun:0,block:0,kx:0,kz:0}}return null}next(t){let e=this.w.nodes[t.dir>0?t.e.b:t.e.a],n=this.w.dirAt(t.e,e),s=t.t==="bus"||t.t==="truck",r=null,o=-1e9;for(let a of e.e){if(a===t.e)continue;let l=this.w.nodes[a.a]===e?1:-1;if(a.o&&l<0||a.w<4.5||a.shut)continue;let c=this.w.dirAt(a,e),f=-(c[0]*n[0]+c[1]*n[1]);if(f<-.75)continue;let h=f*1.4-Math.abs(a.k-Math.min(t.e.k,3))*.5-(s&&a.k>3?6:0)-(a.len<9&&a.k>3?2:0)+Math.random()*1.7;h>o&&(o=h,r=[a,l])}if(!r){if(t.e.o)return!1;r=[t.e,-t.dir]}return t.e=r[0],t.dir=r[1],t.s=0,t.off=this.lane(t.e,t.t),!0}update(t,e,n,s,r){this.camH=s;let o=this.a,a=e.speed;if(o.length<this.q.traffic){let l=this.spawn(e,this.fresh>0);l&&o.push(l),this.fresh>0&&this.fresh--}for(let l=o.length-1;l>=0;l--){let c=o[l],f=Ne[c.t],h=Math.hypot(c.x-e.x,c.z-e.z);if(h>290||c.block>9&&h>60){o.splice(l,1);continue}let d=Math.sin(c.h),u=Math.cos(c.h),p=Math.min(f.top*.62,[15,13,11,9.5,7,6][c.e.k])*c.vm,m=c.e.len-c.s;m<14&&(p=Math.min(p,5+m*.35));{let _=c.e.sg?.[c.dir>0?1:0];c.wait=0,_&&m<34&&m>_.back+f.hl-1.5&&this.lights.state(_)<2&&(m-_.back-f.hl>c.v*.55||c.v<3)&&(c.wait=1,p=Math.min(p,Math.max(0,(m-_.back-f.hl-.3)*.75)))}let g=1e9,x=null,y=(_,A,E,I)=>{let N=_-c.x,D=A-c.z,U=N*d+D*u,q=Math.abs(N*u-D*d);if(U>0&&U<24&&q<f.hw+E+.25){let W=U-f.hl-E;W<g&&(g=W,x=I)}};for(let _ of o)if(_!==c&&Math.abs(_.y-c.y)<2){if(Math.cos(_.h-c.h)<-.3&&Math.hypot(_.x-c.x,_.z-c.z)<12&&l<o.indexOf(_))continue;y(_.x,_.z,Ne[_.t].hw+(Math.cos(_.h-c.h)>.7?Ne[_.t].hl*.8:0),_)}if(Math.abs(e.y-c.y)<2&&y(e.x,e.z,e.onFoot?.5:e.S.hw+.5,e),h<90)for(let _ of this.w.solids.get(Math.floor((c.x+d*5)/25)*4096+Math.floor((c.z+u*5)/25))||[])_[3]==="cow"&&y(_[0],_[1],.7,"cow");if(g<16&&(p=Math.min(p,Math.max(0,(g-1.6)*1.1))),c.stun>0&&(c.stun-=t,p=0),x?.wait&&g<5&&(c.wait=1),g<4&&c.v<.6&&!c.wait?(c.block+=t,x===e&&!c.honk&&c.block>1.4&&(c.honk=1,n.honk?.(c,h)),c.block>4&&x!==e&&(c.off+=(Math.random()-.5)*2,c.s+=.6,c.block>6&&(c.block=2),(h>30||x==="cow")&&(c.x+=d*.8*t,c.z+=u*.8*t,p=Math.max(p,1.4)))):(c.block=0,g>8&&(c.honk=0)),x&&g<13&&m>22&&f.hl<3&&x.x!==void 0&&(x===e?e.speed<2&&!e.onFoot:x.v<5&&!x.wait&&!x.stun)){let _=(x.x-c.x)*u-(x.z-c.z)*d,A=f.hw+(x===e?e.S:Ne[x.t]).hw+.55,E=c.e.w/2-f.hw-.1,I=c.e.o?-E:f.hw+.1,N=c.off+_-A,D=c.off+_+A,U=N>=I-.3?N:D<=E+.3?D:null;U!==null&&Math.abs(U-c.off)>.05&&Math.abs(_)<A&&(c.off+=We(U-c.off,-1.5*t,1.5*t),g<3&&(p=Math.max(p,1.2)),g<.8&&(p=Math.min(p,.5)))}if(c.v+=We(p-c.v,-13*t,f.acc*.5*t),c.s+=c.v*t,c.s>=c.e.len&&!this.next(c)){o.splice(l,1);continue}e.type==="ambulance"&&!e.onFoot&&h<34&&(c.off+=(Math.max(c.off,c.e.w/2-f.hw*.7)-c.off)*Math.min(1,t*1.6),c.v=Math.min(c.v,5));let S=this.path(c.e,c.dir,c.s,c.off),M=this.path(c.e,c.dir,c.s+3+c.v*.35,c.off),w=Math.min(1,t*(1.5+c.v*.35)),b=c.x,v=c.z;if(c.x+=(S[0]-c.x)*w+S[2]*c.v*t*(1-w),c.z+=(S[1]-c.z)*w+S[3]*c.v*t*(1-w),c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=Math.exp(-3*t),c.kz*=Math.exp(-3*t),c.y+=(S[4]-c.y)*Math.min(1,t*6),c.v>.3){let _=c.x-b,A=c.z-v,E=Math.hypot(_,A)>.004?Math.atan2(_*.5+(M[0]-c.x)*.5*c.v*t/4,A*.5+(M[1]-c.z)*.5*c.v*t/4):c.h;c.h=ni(c.h+We(ni(E-c.h),-2.6*t,2.6*t))}!e.onFoot&&Math.abs(e.y-c.y)<2&&h<9&&this.bump(e,c,f,n)}this.police(t,e,n,r),this.people(t,e,n,a);for(let l of o)this.sway(l,t);for(let l of this.cops)this.sway(l,t);this.draw(e)}sway(t,e){let n=t.t==="bike"||t.t==="cycle",s=ni(t.h-(t.h0??t.h))/e,r=(t.v-(t.v0??t.v))/e,o=Math.min(1,e*6);t.h0=t.h,t.v0=t.v,t.roll=(t.roll||0)+(We(s*t.v*(n?-.07:.011),n?-.42:-.1,n?.42:.1)-(t.roll||0))*o,t.pitch=(t.pitch||0)+(We(-r*.006,-.05,.06)-(t.pitch||0))*o}bump(t,e,n,s){let r=[Math.sin(t.h),Math.cos(t.h)],o=[Math.sin(e.h),Math.cos(e.h)],a=t.S.hw*1.02,l=n.hw*1.02,c=t.S.hl-a*.9,f=n.hl-l*.9;for(let h of[-1,0,1])for(let d of n.hl>3?[-1,-.5,0,.5,1]:[-1,0,1]){let u=t.x+r[0]*c*h-e.x-o[0]*f*d,p=t.z+r[1]*c*h-e.z-o[1]*f*d,m=Math.hypot(u,p)||.01,g=a+l-m;if(g<=0)continue;let x=u/m,y=p/m,S=n.hl>3||e.cop?.85:n.hw<.5?.25:.55;t.x+=x*g*S,t.z+=y*g*S,e.cop||(e.x-=x*g*(1-S),e.z-=y*g*(1-S));let M=(t.vx-o[0]*e.v)*x+(t.vz-o[1]*e.v)*y;M<0&&(t.vx-=x*M*S*1.15,t.vz-=y*M*S*1.15,e.kx=(e.kx||0)+x*M*(1-S)*1.6,e.kz=(e.kz||0)+y*M*(1-S)*1.6,M<-2.5&&(e.stun=1.6,e.v*=.3,s.crash?.(-M,e.cop?"police":"vehicle",e)))}}police(t,e,n,s){let r=e.heat>=3?3:e.heat>=2?2:e.heat>=1?1:0;if(this.copT-=t,this.cops.length<r&&this.copT<=0){let a=Math.random()*6.283,l=this.w.nearest(e.x+Math.sin(a)*130,e.z+Math.cos(a)*130,70,5);l&&Math.hypot(l.x-e.x,l.z-e.z)>60?(this.cops.push({cop:1,x:l.x,z:l.z,y:l.y,h:Math.atan2(l.dx,l.dz),v:6,t:"police",c:"#f4f5f7",route:null,rt:0,off:0}),this.copT=3,n.siren?.()):this.copT=.4}!r&&this.cops.length&&this.cops.every(a=>Math.hypot(a.x-e.x,a.z-e.z)>60)&&(this.cops.length=0);let o=1e9;for(let a=this.cops.length-1;a>=0;a--){let l=this.cops[a],c=Math.hypot(e.x-l.x,e.z-l.z),f=Ne.police;if(o=Math.min(o,c),c>330){this.cops.splice(a,1),this.copT=4;continue}let h=e.x+e.vx*.4,d=e.z+e.vz*.4;if(l.rt-=t,r&&c>26){l.rt<=0&&(l.route=this.route(l.x,l.z,e.x,e.z,l.y),l.ri=0,l.rt=1.6+Math.random()*.6);let x=l.route;if(x&&x.length>2){for(;l.ri<x.length-1&&Math.hypot(x[l.ri][0]-l.x,x[l.ri][1]-l.z)<7+l.v*.3;)l.ri++;h=x[l.ri][0],d=x[l.ri][1]}}let u=ni(Math.atan2(h-l.x,d-l.z)-l.h),p=r?Math.min(f.top*.92,9+c*.35+e.speed*.9):5;Math.abs(u)>.5&&(p=Math.min(p,9)),c<9&&(p=Math.min(p,e.speed+1.5)),r||(u=0),l.back>0&&(l.back-=t,p=-5,u=-u),l.v+=We(p-l.v,-16*t,f.acc*t),l.h=ni(l.h+We(u*3,-2.1,2.1)*t*We(Math.abs(l.v)/5,0,1)*Math.sign(l.v||1));let m=l.x,g=l.z;l.x+=Math.sin(l.h)*l.v*t,l.z+=Math.cos(l.h)*l.v*t;for(let x of[-1.2,1.2]){let y=this.w.hit(l.x+Math.sin(l.h)*x,l.z+Math.cos(l.h)*x,.85,l.y);y&&(l.x+=y[0]*y[2],l.z+=y[1]*y[2],l.v*=.93)}Math.hypot(l.x-m,l.z-g)<.25*Math.abs(l.v)*t+.002&&c>8?(l.stuck=(l.stuck||0)+t,l.stuck>.8&&(l.back=1.1,l.stuck=0)):l.stuck=0,l.y+=(this.w.height(l.x,l.z,l.y+.4)-l.y)*Math.min(1,t*10);for(let x of this.cops)if(x!==l){let y=l.x-x.x,S=l.z-x.z,M=Math.hypot(y,S);M<3&&M>.01&&(l.x+=y/M*(3-M)*.5,l.z+=S/M*(3-M)*.5)}!e.onFoot&&c<9&&Math.abs(e.y-l.y)<2&&this.bump(e,l,f,{crash:(x,y)=>n.crash?.(x*.5,"police")})}this.copD=o}route(t,e,n,s,r=0){let o=this.w,a=o.nearest(t,e,120,9,r)||o.nearest(t,e,200),l=o.nearest(n,s,120);if(!a||!l)return null;let c=new Map,f=new Map,h=[],d=(_,A)=>{let E=h.length;for(h.push([_,A]);E;){let I=E-1>>1;if(h[I][0]<=_)break;h[E]=h[I],E=I}h[E]=[_,A]},u=()=>{let _=h[0],A=h.pop();if(h.length){let E=0;for(;;){let I=E*2+1;if(I>=h.length||(I+1<h.length&&h[I+1][0]<h[I][0]&&I++,h[I][0]>=A[0]))break;h[E]=h[I],E=I}h[E]=A}return _},p=_=>Math.hypot(o.nodes[_].x-l.x,o.nodes[_].z-l.z),m=(_,A)=>{A<(c.get(_)??1e9)&&(c.set(_,A),f.set(_,null),d(A+p(_),_))};m(a.e.b,a.e.len-a.s),a.e.o||m(a.e.a,a.s);let g=new Set,x=null,y=l.e.a,S=l.e.o?-1:l.e.b,M=0;if(a.e===l.e&&(!a.e.o||l.s>a.s))return this.cut(a.e,a.s,l.s);for(;h.length&&M++<4e4;){let[,_]=u();if(g.has(_))continue;if(g.add(_),_===y||_===S){x=_;break}let A=c.get(_);for(let E of o.nodes[_].e){let I=E.a===_;if(!I&&E.o)continue;let N=I?E.b:E.a,D=A+E.len*[1,1,1.05,1.1,1.4,1.7][E.k];D<(c.get(N)??1e9)&&(c.set(N,D),f.set(N,[_,E,I]),d(D+p(N),N))}}if(x===null)return null;let w=[],b=x;for(;;){let _=f.get(b);if(!_)break;let A=[];for(let E=0;E<_[1].N;E++){let I=_[2]?E:_[1].N-1-E;A.push([_[1].x[I],_[1].z[I]])}w.push(A),b=_[0]}let v=this.cut(a.e,a.s,b===a.e.b?a.e.len:0);return w.reverse().forEach(_=>v.push(..._)),v.push(...this.cut(l.e,x===l.e.a?0:l.e.len,l.s)),v}cut(t,e,n){let s=[],r=this.path(t,1,e,0),o=this.path(t,1,n,0);s.push([r[0],r[1]]);let a=[...Array(t.N).keys()].filter(l=>t.s[l]>Math.min(e,n)&&t.s[l]<Math.max(e,n));e>n&&a.reverse();for(let l of a)s.push([t.x[l],t.z[l]]);return s.push([o[0],o[1]]),s}people(t,e,n,s){let r=this.peds;if(r.length<this.q.peds){let o=Math.random()*6.283,a=25+Math.random()*60,l=this.w.nearest(e.x+Math.sin(o)*a,e.z+Math.cos(o)*a,30,5);if(l&&!l.e.br&&l.e.len>10){let c=Math.random()<.5?1:-1,f=l.e.o?c:Math.random()<.5?1:-1;r.push({e:l.e,dir:c,s:c>0?l.s:l.e.len-l.s,off:f*(l.e.w/2+(l.e.k<=2?1:.3)),k:Math.random()<.1?3:Math.random()*3|0,ph:Math.random()*6,c:["#d9482b","#2f6fae","#e8b53a","#3f8f5f","#c04a8a","#f0ece0","#6a4a9a","#1f8a8a"][Math.random()*8|0],v:1+Math.random()*.5,jump:0,x:l.x,z:l.z,jx:0,jz:0,new:1});let h=r[r.length-1];if(h.k===3)h.c=["#a8784a","#d8c4a0","#3a2c24","#e8e2d6"][Math.random()*4|0],h.v=1.3+Math.random()*1.2;else if(Math.random()<.28&&r.length<this.q.peds){h.talk=1;let d=this.path(h.e,h.dir,h.s,h.off);this.w.hit(d[0],d[1],.3)||r.push({...h,k:(h.k+1)%3,c:"#2f6fae",ph:h.ph+2,talk:-1})}}}for(let o=r.length-1;o>=0;o--){let a=r[o],l=a.x,c=a.z;a.talk||(a.s+=a.v*t*(a.jump>0?0:1)),a.s>a.e.len&&(a.dir*=-1,a.s=0,a.off*=-1);let f=this.path(a.e,a.dir,a.s,a.off);if(a.jump>0){a.jump-=t,a.x+=a.jx*t,a.z+=a.jz*t;let x=this.w.hit(a.x,a.z,.4);x&&(a.x+=x[0]*x[2],a.z+=x[1]*x[2])}else{let x=a.new?1:Math.min(1,t*3);a.new=0;let y=(a.talk||0)*.42;a.x+=(f[0]+f[2]*y-a.x)*x,a.z+=(f[1]+f[3]*y-a.z)*x;let S=Math.atan2(f[2],f[3])+(a.talk>0?Math.PI:0);if(a.h=a.h===void 0?S:ni(a.h+ni(S-a.h)*Math.min(1,t*7)),this.w.hit(a.x,a.z,.1)){r.splice(o,1);continue}}let h=a.x-e.x,d=a.z-e.z,u=Math.hypot(h,d);if(u>105){r.splice(o,1);continue}if(!e.onFoot&&s>3.5&&a.jump<=0&&u<3+s*.42){let x=e.vx/s,y=e.vz/s,S=h*x+d*y,M=h*y-d*x;if(S>-1&&Math.abs(M)<e.S.hw+1.1){let w=M>=0?1:-1,b=(e.S.hw+1.7-Math.abs(M))/Math.max(.18,Math.min(.5,S/s));a.jump=.55,a.jx=y*w*Math.min(14,b),a.jz=-x*w*Math.min(14,b),a.h=Math.atan2(a.jx,a.jz),S<5&&n.scare?.(a)}}let p=e.onFoot?.6:e.S.hw+.35;u<p&&!e.onFoot&&(a.x+=h/(u||1)*(p-u+.3),a.z+=d/(u||1)*(p-u+.3));let m=Math.min(7,Math.hypot(a.x-l,a.z-c)/t),g=a.k===3;a.sv=(a.sv||0)+(m-(a.sv||0))*Math.min(1,t*10),a.ph+=a.sv*t*(g?7:a.sv>2.5?2:3.5)}}blocks(t){let e=this.eye;if(!e)return!1;let n=Ne[t.t],s=t.x-e.x,r=t.z-e.z,o=Math.sin(t.h),a=Math.cos(t.h);if(Math.abs(s*o+r*a)<n.hl+1.6&&Math.abs(s*a-r*o)<n.hw+1)return!0;let l=this.at.x-e.x,c=this.at.z-e.z,f=Math.hypot(l,c)||1,h=(s*l+r*c)/f;return n.ch>1.7&&h>0&&h<f-1&&Math.abs(s*c-r*l)/f<n.hw+1.2}draw(t){let e={},n=this.o;for(let h in this.M)e[h]=0;let s=0,r=0,o=Jt.night.value>.3,a=(h,d,u,p,m)=>{n.position.set(h,d+.19,u),n.rotation.set(0,p,0),n.scale.set(m.hw*2.7,1,m.hl*2.35),n.updateMatrix(),this.sh.setMatrixAt(s++,n.matrix),o&&(n.position.set(h+Math.sin(p)*(m.hl+13/2-.4),d+.22,u+Math.cos(p)*(m.hl+13/2-.4)),n.scale.set(8,1,13),n.updateMatrix(),this.li.setMatrixAt(r++,n.matrix))};for(let h of[...this.a,...this.cops]){let d=this.M[h.t];if(e[h.t]>=d.instanceMatrix.count||this.blocks(h))continue;n.position.set(h.x,h.y,h.z),n.rotation.set(h.pitch||0,h.h,(h.roll||0)+(h.t==="cycle"?Math.sin(Jt.time.value*5+h.vm*40)*.025:0)),n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(e[h.t],n.matrix);let u=P(h.c);this.c.setRGB(u[0],u[1],u[2],Ws),d.setColorAt(e[h.t]++,this.c),s<this.q.traffic+9&&a(h.x,h.y,h.z,h.h,Ne[h.t])}(!t.onFoot||t.root.visible)&&a(t.root.position.x,t.root.position.y,t.root.position.z,t.root.rotation.y,t.S);for(let h in this.M){let d=this.M[h];d.count=e[h],d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0}this.sh.count=s,this.sh.instanceMatrix.needsUpdate=!0,this.li.count=r,this.li.instanceMatrix.needsUpdate=!0;let l=[0,0,0,0],c=this.hail,f=this.w.sites.folk.filter(h=>Math.abs(h.x-t.x)<95&&Math.abs(h.z-t.z)<95).slice(0,13);c&&f.unshift(c);for(let h of[...this.peds,...f]){let d=this.P[h.k];d.act.setXYZ(l[h.k],h.ph,h.sv<.15?0:Math.min(1.5,.55+h.sv*.2),h===c?2:h.talk?1:0),n.position.set(h.x,.12+(h.jump>0?Math.sin((.55-h.jump)/.55*3.14)*.5:0),h.z),n.rotation.set(0,h.h||0,0),n.scale.set(1,1,1),n.updateMatrix(),d.setMatrixAt(l[h.k],n.matrix);let u=P(h.c);this.c.setRGB(u[0],u[1],u[2],Ws),d.setColorAt(l[h.k]++,this.c)}this.P.forEach((h,d)=>{h.count=l[d],h.act.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0})}};function Q2(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d"),e=t.createImageData(64,128);for(let n=0;n<128;n++)for(let s=0;s<64;s++){let r=n/127,o=.16+r*.8,a=Math.abs(s/31.5-1)/o,l=Math.max(0,1-a*a)*Math.min(1,r*9)*(1-r)**1.3,c=(n*64+s)*4;e.data[c]=255,e.data[c+1]=232,e.data[c+2]=180,e.data[c+3]=l*255}return t.putImageData(e,0,0),new Qn(i)}var ad={morning:{hi:"\u092C\u093F\u0939\u0928\u093F\u092F\u093E",el:38,az:120,top:"#3f86c9",hor:"#d9e6ea",sun:"#fff1d8",si:3.6,sky:"#bcd8f0",gr:"#a58c66",hi_:1.6,fog:"#cfdde2",night:0,exp:1.08,cloud:.55},evening:{hi:"\u0938\u0902\u091D\u093E",el:21,az:248,top:"#3f86d6",hor:"#ffd9a0",sun:"#ffd09a",si:4.4,sky:"#b9d2f2",gr:"#c09a70",hi_:1.5,fog:"#f3d0a2",night:0,exp:1.16,cloud:.6},night:{hi:"\u0930\u0924\u093F\u0939\u093E",el:48,az:200,top:"#0a1230",hor:"#3a3550",sun:"#9fb4ff",si:1.1,sky:"#6474b0",gr:"#5a4a50",hi_:1.7,fog:"#2c2a40",night:1,exp:1.3,cloud:.25}};ad.rain={hi:"\u092A\u093E\u0928\u0940 \u0917\u093F\u0930\u0924 \u0939\u0947",el:52,az:150,top:"#6d7c88",hor:"#a9b4b8",sun:"#dfe6ea",si:.7,sky:"#aebcc6",gr:"#6f675c",hi_:1.75,fog:"#a3afb4",night:0,wet:1,exp:1,cloud:1.1};var hr=Object.keys(ad),Nh=class{constructor(t,e,n){if(Object.assign(this,{scene:t,ren:e,q:n}),this.hemi=new Ta,this.sun=new Ia,t.add(this.hemi,this.sun,this.sun.target),this.dir=new G,n.shadow){let r=this.sun;r.castShadow=!0,r.shadow.mapSize.set(n.shadow,n.shadow);let o=r.shadow.camera,a=this.r=n.shadow>1500?95:62;o.left=o.bottom=-a,o.right=o.top=a,o.near=10,o.far=420,r.shadow.bias=-6e-4,r.shadow.normalBias=.06}let s=In.sky?new bn(In.sky):null;s&&(s.wrapS=bs,s.generateMipmaps=!1,s.minFilter=Mn,s.needsUpdate=!0),this.mat=new rn({defines:s?{PHOTO:1}:{},side:Sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new zt},hor:{value:new zt},sunc:{value:new zt},sun:{value:this.dir},time:Jt.time,night:Jt.night,cl:{value:.5},wet:{value:0},ct:{value:s}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top, hor, sunc, sun; uniform float time, night, cl, wet; uniform sampler2D ct;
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
}`}),this.dome=new Kt(new Lr(1,24,14),this.mat),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,De.v<2?t.add(this.dome):t.background=new zt,this.pm=n.shine?new Io(e):null,t.fog=new aa(16777215,n.view*.28,n.view)}set(t,e){let n=ad[this.name=t],s=n.el*Math.PI/180,r=n.az*Math.PI/180;this.dir.set(Math.cos(s)*Math.sin(r),Math.sin(s),-Math.cos(s)*Math.cos(r));let o=this.mat.uniforms;if(o.top.value.set(n.top),o.hor.value.set(n.hor),o.sunc.value.set(n.sun),o.cl.value=n.cloud,Jt.night.value=n.night,Jt.wet.value=n.wet||0,Jt.hor.value.set(n.hor),Jt.top.value.set(n.top),Jt.sun.value.copy(this.dir),Jt.sunc.value.set(n.sun).multiplyScalar(n.wet?0:1),o.wet.value=n.wet||0,this.sun.color.set(n.sun),this.sun.intensity=n.si,this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.gr),this.hemi.intensity=n.hi_*1.5,this.scene.fog.color.set(n.fog),this.ren.toneMappingExposure=n.exp,e){let f=e.waterMat.uniforms;f.sky.value.set(n.hor).lerp(new zt(n.top),.72),f.deep.value.set(n.night?"#0a1220":"#1f4a48"),f.sun.value.copy(this.dir),f.sunc.value.set(n.sun).multiplyScalar(n.night?.25:1),e.boardMat.emissiveIntensity=n.night?.8:.1}if(this.scene.background&&this.scene.background.set(n.fog),!this.pm)return this.env=null,n.hi;let a=new Ss,l=this.dome.clone();l.material=this.mat,a.add(l);let c=new Kt(new ma(.98,24).rotateX(-Math.PI/2).translate(0,-.12,0),new tn({color:n.night?"#141420":"#8d7758"}));return a.add(c),this.rt?.dispose(),this.rt=this.pm.fromScene(a,.02,.1,5),this.scene.environment=null,this.env=this.rt.texture,e?.shiny.isMeshStandardMaterial&&(e.shiny.envMap=this.env,e.shiny.needsUpdate=!0),n.hi}follow(t,e,n){if(this.sun.castShadow){let s=this.r*2/this.q.shadow*8;t=Math.round(t/s)*s,n=Math.round(n/s)*s}this.sun.target.position.set(t,e,n),this.sun.position.set(t,e,n).addScaledVector(this.dir,210)}};var Uh=class{constructor(){this.on=!0}start(){if(this.ac){this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t,n=(h,d)=>{let u=e.createGain();return u.gain.value=h,u.connect(d),u};this.out=n(this.on?.5:0,e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=500,this.eg=n(0,this.out),this.lp.connect(this.eg),this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="square";let s=n(.35,this.lp);this.o1.connect(this.lp),this.o2.connect(s),this.o1.start(),this.o2.start();let r=this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate),o=r.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=r,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=1.4,this.sg=n(0,this.out),a.connect(l),l.connect(this.sg);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=420,this.wg=n(0,this.out),a.connect(c),c.connect(this.wg);let f=e.createBiquadFilter();f.type="highpass",f.frequency.value=2200,this.rg=n(0,this.out),a.connect(f),f.connect(this.rg),a.start(),this.si=e.createOscillator(),this.si.type="triangle",this.ig=n(0,this.out),this.si.connect(this.ig),this.si.start()}mute(t){this.on=!t,this.out&&(this.out.gain.value=t?0:.5)}engine(t,e,n,s,r,o,a){if(!this.ac)return;let l=this.ac.currentTime,c=(d,u)=>d.setTargetAtTime(u,l,.06),f=Math.min(4,Math.floor(t/7.5)),h=r?0:.28+(t-f*7.5)/7.5*.55+f*.05+e*.1;c(this.o1.frequency,(38+h*92)*n),c(this.o2.frequency,(19+h*46)*n),c(this.lp.frequency,260+h*900+e*500),c(this.eg.gain,r?0:.05+e*.055+h*.03),c(this.sg.gain,s*.16),c(this.wg.gain,Math.min(.12,t*.0035)),c(this.ig.gain,o<150?.07*(1-o/150):0),this.si.frequency.value=760+Math.sin(a*5)*260}tone(t,e,n=.15,s="square",r=t,o=0){if(!this.ac)return;let a=this.ac,l=a.currentTime+o,c=a.createOscillator(),f=a.createGain();c.type=s,c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(r,l+e),f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(n,l+.015),f.gain.setValueAtTime(n,l+e*.7),f.gain.linearRampToValueAtTime(0,l+e),c.connect(f),f.connect(this.out),c.start(l),c.stop(l+e+.02)}horn(t){t==="bus"||t==="truck"?[392,494,587,494,659].forEach((e,n)=>this.tone(e,.13,.13,"sawtooth",e,n*.13)):t==="ambulance"?[660,880,660,880].forEach((e,n)=>this.tone(e,.2,.1,"triangle",e,n*.22)):t==="bike"?this.tone(620,.16,.1):t==="auto"?(this.tone(300,.12,.12),this.tone(300,.2,.12,"square",290,.16)):(this.tone(420,.28,.08),this.tone(530,.28,.08))}crash(t){if(!this.ac)return;let e=this.ac,n=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.buffer=this.nb,s.gain.setValueAtTime(Math.min(.55,t*.045),e.currentTime),s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.32),n.connect(r),r.connect(s),s.connect(this.out),n.start(),n.stop(e.currentTime+.34),this.tone(90,.14,Math.min(.3,t*.03),"sine",45)}moo(){this.tone(170,.9,.16,"sawtooth",115),this.tone(173,.9,.1,"triangle",118)}win(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.16,.12,"triangle",t,e*.09))}chime(){[587,659,784,880,784,659,587].forEach((t,e)=>this.tone(t,.26,.06,"triangle",t,e*.24));for(let t=0;t<3;t++)for(let[e,n]of[[392,.09],[784,.04],[1046,.025]])this.tone(e,1.5,n,"sine",e,2+t*1.5)}ding(){[784,659,523].forEach((t,e)=>this.tone(t,.5,.08,"sine",t,e*.32))}tick(){this.tone(880,.07,.09,"triangle")}lose(){this.tone(330,.22,.12,"triangle",300),this.tone(220,.4,.12,"triangle",180,.2)}};var tM="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",zh=class{constructor(t,e){this.ren=t,this.ao=e;let n=(r={})=>new Jn(4,4,{type:fi,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:4,depthTexture:new Oi(4,4,ci)}),this.a=n(),this.b1=n(),this.b2=n(),this.c1=n(),this.c2=n(),this.cam=new Nr(-1,1,1,-1,0,1),this.quad=new Kt(new xn(2,2)),this.quad.frustumCulled=!1,this.sc=new Ss,this.sc.add(this.quad);let s=(r,o,a=!1)=>new rn({vertexShader:tM,fragmentShader:`varying vec2 u;
`+r,uniforms:Object.fromEntries(Object.entries(o).map(([l,c])=>[l,{value:c}])),depthTest:!1,depthWrite:!1,toneMapped:a});this.mAo=s(`uniform highp sampler2D d; uniform vec2 px, nf, tn;
      vec3 P(vec2 q){ q = (floor(q / px) + .5) * px; float z = texture2D(d, q).r * 2. - 1.; float e = 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); return vec3((q * 2. - 1.) * tn * e, -e); }
      void main(){ vec3 p = P(u); if (-p.z > 130.) { gl_FragColor = vec4(1.); return; } vec2 c = (floor(u / px) + .5) * px; vec3 a = P(c + vec2(px.x, 0.)) - p, a2 = p - P(c - vec2(px.x, 0.)), b = P(c + vec2(0., px.y)) - p, b2 = p - P(c - vec2(0., px.y)); if (abs(a2.z) < abs(a.z)) a = a2; if (abs(b2.z) < abs(b.z)) b = b2; vec3 n = normalize(cross(a, b));
        float r = 1.5, o = 0., w = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283; vec2 s = min(vec2(.16), r / (-p.z) / tn * .5);
        for (int i = 0; i < 10; i++) { float t = (float(i) + .6) / 10., g = w + float(i) * 2.4; vec3 v = P(u + vec2(cos(g), sin(g)) * s * t) - p; float l = dot(v, v); o += max(0., dot(v, n) - .03 + p.z * .002) / (l + .12) * step(l, r * r * 2.2); }
        gl_FragColor = vec4(mix(clamp(1. - o * .2, .25, 1.), 1., smoothstep(70., 130., -p.z))); }`,{d:this.main.depthTexture,px:new vt,nf:new vt,tn:new vt}),this.mBr=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) c += min(texture2D(t, u + vec2(i, j) * px).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.05, 2.6, l), 1.); }",{t:null,px:new vt}),this.mBl=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + px * 1.385).rgb + texture2D(t, u - px * 1.385).rgb) * .316; c += (texture2D(t, u + px * 3.23).rgb + texture2D(t, u - px * 3.23).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:null,px:new vt}),this.mOut=s(`uniform sampler2D t, ao, b, c; uniform vec2 px; uniform float useAo;
      void main(){ vec3 k = texture2D(t, u).rgb; if (useAo > .5) { float o = 0.; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) o += texture2D(ao, u + (vec2(i, j) - 1.5) * px).r; k *= o / 16.; }
        k += texture2D(b, u).rgb * .22 + texture2D(c, u).rgb * .28; gl_FragColor = vec4(k, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`,{t:this.main.texture,ao:this.a.texture,b:this.b1.texture,c:this.c1.texture,px:new vt,useAo:e?1:0},!0)}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e),this.a.setSize(t>>1,e>>1);for(let n of[this.b1,this.b2])n.setSize(t>>2,e>>2);for(let n of[this.c1,this.c2])n.setSize(t>>4||1,e>>4||1)}pass(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.sc,this.cam)}blur(t,e,n,s,r){let o=this.mBl.uniforms;o.t.value=t,o.px.value.set(1/s,0),this.pass(this.mBl,n),o.t.value=n.texture,o.px.value.set(0,1/r),this.pass(this.mBl,e)}render(t,e){let n=this.ren,s=n.getDrawingBufferSize(new vt);(s.x!==this.w||s.y!==this.h)&&this.size(s.x,s.y);let{w:r,h:o}=this,a=n.shadowMap.autoUpdate;if(n.setRenderTarget(this.main),n.render(t,e),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.shadowMap.autoUpdate=!1,this.ao){let l=this.mAo.uniforms,c=Math.tan(e.fov*Math.PI/360);l.px.value.set(1/r,1/o),l.nf.value.set(e.near,e.far),l.tn.value.set(c*e.aspect,c),this.pass(this.mAo,this.a),this.mOut.uniforms.px.value.set(2/r,2/o)}this.mBr.uniforms.t.value=this.main.texture,this.mBr.uniforms.px.value.set(1/r,1/o),this.pass(this.mBr,this.b1),this.blur(this.b1.texture,this.b1,this.b2,r>>2,o>>2),this.blur(this.b1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.blur(this.c1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.pass(this.mOut,null),n.shadowMap.autoUpdate=a}};var Fh=class{constructor(t,e){let n=new Float32Array(e*6);for(let o=0;o<e;o++){let a=Math.random()*44,l=Math.random()*24,c=Math.random()*44;n.set([a,l,c,a,l,c],o*6)}let s=new Float32Array(e*2);for(let o=0;o<e;o++)s[o*2+1]=1;let r=new Ee;r.setAttribute("position",new Ve(n,3)),r.setAttribute("end",new Ve(s,1)),this.m=new Rr(r,new rn({transparent:!0,depthWrite:!1,uniforms:{time:Jt.time,c:{value:new G},vel:{value:new vt}},vertexShader:"attribute float end; uniform float time; uniform vec3 c; uniform vec2 vel; varying float a; void main(){ vec3 q = position; q.y -= time * 21.; q = mod(q - c, vec3(44., 24., 44.)) + c - vec3(22., 9., 22.); vec3 d = vec3(.05 - vel.x * .012, .62, .02 - vel.y * .012); q += d * end; a = .34 * (1. - end * .8) * smoothstep(1., 4., distance(q, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(.8, .86, .92, a); }"})),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m)}update(t,e){this.m.visible=Jt.wet.value>0,this.m.visible&&(this.m.material.uniforms.c.value.copy(t.position),this.m.material.uniforms.vel.value.set(e.vx,e.vz))}},Oh=class{constructor(t,e){let n=t.map.rail.map(a=>{let l=[];for(let c=0;c<a.length;c+=2)l.push([a[c]/5,a[c+1]/5]);return l}),s=(a,l)=>Math.hypot(a[0]-l[0],a[1]-l[1]);for(let a=!0;a;){a=!1,n.sort((l,c)=>c.length-l.length);t:for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++)for(let[f,h]of[[0,0],[0,1],[1,0],[1,1]]){let d=n[l],u=n[c];f||(d=d.slice().reverse()),h&&(u=u.slice().reverse());let p=d[d.length-1],m=d[d.length-2],g=u[0],x=u[1];if(!(s(p,g)>1||((p[0]-m[0])*(x[0]-g[0])+(p[1]-m[1])*(x[1]-g[1]))/(s(p,m)*s(g,x)||1)<.8)){n.splice(c,1),n[l]=[...d,...u.slice(1)],a=!0;break t}}}let r=a=>a.reduce((l,c,f)=>l+(f?s(c,a[f-1]):0),0);this.l=n.sort((a,l)=>r(l)-r(a))[0],this.s=[0];for(let a=1;a<this.l.length;a++)this.s.push(this.s[a-1]+s(this.l[a],this.l[a-1]));this.len=this.s[this.s.length-1],this.p=this.len*.35,this.v=17,this.n=Math.max(4,Math.min(11,Math.floor(this.len/60)));let o=a=>{let l=new jt,c=P(a?"#c4452e":"#2c5fa3"),f=P("#e9c84a"),h=P("#1b1d20"),d=P("#22303a"),u=P("#dfe5ea");l.box(0,.75,0,2.9,2.6,20,c),l.box(0,3.35,0,2.9,.5,20,u,0,.7,.99),l.box(0,1.35,0,2.94,.14,20.02,f),l.box(0,.35,0,2.2,.45,18,h);for(let p of[-7.4,-5,5,7.4])for(let m of[-.75,.75])l.cyl(m-.06,.48,p,.46,.12,h,10,"x");if(a){for(let p of[1,-1])l.box(0,2.1,p*10,2.3,.95,.06,d),l.box(0,3.2,p*10.02,.5,.25,.06,P("#fff6d8"));for(let p of[-1,1])for(let m of[-4,0,4])l.box(p*1.46,1.9,m,.03,.9,2.6,h)}else for(let p of[-1,1]){for(let m=-8;m<=8;m+=1.6)l.box(p*1.46,2.05,m,.03,.78,1,d);for(let m of[-9.2,9.2])l.box(p*1.46,1,m,.03,2.1,.8,P("#1d4276"))}return l.geo()};this.loco=new Kt(o(!0),t.shiny),this.co=new sn(o(!1),t.shiny,this.n);for(let a of[this.loco,this.co])a.frustumCulled=!1,a.castShadow=t.q.shadow>0,e.add(a);this.o=new Oe,this.cars=[]}at(t){let e=this.s,n=e.length;t=Math.max(0,Math.min(this.len,t));let s=0;for(;s<n-2&&e[s+1]<t;)s++;let r=this.l[s],o=this.l[s+1],a=(t-e[s])/(e[s+1]-e[s]||1);return[r[0]+(o[0]-r[0])*a,r[1]+(o[1]-r[1])*a]}update(t){let n=this.n*21;this.p+=this.v*t,this.p>this.len+260&&(this.p=n+20),this.cars.length=0;let s=this.o;for(let r=0;r<=this.n;r++){let o=this.p-r*21,a=this.at(o+8),l=this.at(o-8),c=o>10&&o<this.len-10,f=(a[0]+l[0])/2,h=(a[1]+l[1])/2;s.position.set(f,c?.12:-60,h),s.rotation.set(0,Math.atan2(a[0]-l[0],a[1]-l[1]),0),s.updateMatrix(),c&&this.cars.push([f,h,s.rotation.y]),r?this.co.setMatrixAt(r-1,s.matrix):(this.loco.position.copy(s.position),this.loco.rotation.copy(s.rotation))}this.co.instanceMatrix.needsUpdate=!0}push(t){if(t.y>3)return 0;for(let[e,n,s]of this.cars){let r=t.x-e,o=t.z-n;if(r*r+o*o>200)continue;let a=Math.sin(s)*r+Math.cos(s)*o,l=Math.cos(s)*r-Math.sin(s)*o,c=1.6+(t.onFoot?.4:t.S.hw);if(Math.abs(a)<10.5+c&&Math.abs(l)<c){let f=l>=0?1:-1,h=(c-Math.abs(l))*f+f*.1;return t.x+=Math.cos(s)*h,t.z-=Math.sin(s)*h,t.vx=Math.cos(s)*f*4,t.vz=-Math.sin(s)*f*4,7}}return 0}},eM=[0,2,4,7,9,12,14,16],Bh=class{constructor(t){this.snd=t,this.on=!1,this.t=0,this.i=0,this.n=3,this.sta=0}toggle(){this.on=!this.on;let t=this.snd.ac;return this.on&&t&&(this.t=t.currentTime+.08,this.i=0,this.sta=Math.random()*3|0),this.on}update(){let t=this.snd.ac;if(!this.on||!t)return;let e=[104,92,118][this.sta],n=60/e/4,s=[220,196,247][this.sta];for(this.t<t.currentTime&&(this.t=t.currentTime+.05);this.t<t.currentTime+.25;)this.note(this.i++,this.t,n,s),this.t+=n}hit(t,e,n,s,r,o="sine"){let a=this.snd.ac,l=a.createOscillator(),c=a.createGain();l.type=o,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(e,r+n*.7),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(.001,r+n),l.connect(c),c.connect(this.snd.out),l.start(r),l.stop(r+n+.02)}note(t,e,n,s){let r=t%16,o=Math.floor(t/16);if([0,6,8,11].includes(r)&&this.hit(128,62,.24,r?.2:.3,e),[2,4,7,10,12,14,15].includes(r)&&this.hit(430,330,.07,r%4?.07:.11,e,"triangle"),r%2===0&&this.hit(5200,4200,.025,.018,e,"square"),r===0)for(let a of[.5,.75]){let l=this.snd.ac,c=l.createOscillator(),f=l.createGain();c.type="triangle",c.frequency.value=s*a,f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(.035,e+.2),f.gain.linearRampToValueAtTime(0,e+n*16),c.connect(f),f.connect(this.snd.out),c.start(e),c.stop(e+n*16+.05)}if(o%4<3&&r%2===0&&Math.random()<(r%4?.38:.75)){this.n=Math.max(0,Math.min(7,this.n+[-2,-1,-1,1,1,2][Math.random()*6|0])),r===0&&o%4===0&&(this.n=5);let a=this.snd.ac,l=a.createOscillator(),c=a.createOscillator(),f=a.createGain(),h=a.createGain(),d=n*(Math.random()<.4?4:2),u=s*2*2**(eM[this.n]/12);l.type="sine",l.frequency.setValueAtTime(u*.97,e),l.frequency.linearRampToValueAtTime(u,e+.05),c.frequency.value=5.5,f.gain.value=u*.009,c.connect(f),f.connect(l.frequency),h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(.075,e+.04),h.gain.setValueAtTime(.06,e+d*.7),h.gain.linearRampToValueAtTime(0,e+d),l.connect(h),h.connect(this.snd.out),l.start(e),c.start(e),l.stop(e+d+.02),c.stop(e+d+.02)}}},kh=class{constructor(t,e){this.ap=[];let n=new jt,s=P("#3d4347"),r=P("#e8b820"),o=e.nodes.filter(p=>p.e.length>2&&!p.e.some(m=>m.br)&&p.e.filter(m=>m.k<=2).length>1),a=[],l=p=>p.e.reduce((m,g)=>m+(g.k<=2?4-g.k:0),0);o.sort((p,m)=>l(m)-l(p));let c=new Map,f=(p,m)=>Math.floor(p/50)*4096+Math.floor(m/50);for(let p of e.nodes){let m=f(p.x,p.z),g=c.get(m);g?g.push(p):c.set(m,[p])}for(let p of o){if(a.length>=(De.v?70:110))break;if(a.some(M=>Math.hypot(M.x-p.x,M.z-p.z)<210))continue;let m=[-50,0,50].flatMap(M=>[-50,0,50].flatMap(w=>c.get(f(p.x+M,p.z+w))||[])).filter(M=>Math.hypot(M.x-p.x,M.z-p.z)<42),g=new Set(m),x=[];for(let M of m)for(let w of M.e){if(w.br||w.k>3||w.len<38)continue;let b=e.nodes[w.a],v=e.nodes[w.b],_=v===M;if(g.has(b)&&g.has(v)||!_&&w.o||M.e.length<3)continue;let A=e.dirAt(w,M),E=-A[0],I=-A[1],N=11.5,D=w.w/2;x.push({e:w,end:_,dx:E,dz:I,w:w.w,two:!w.o,k:w.k,x:M.x+A[0]*N,z:M.z+A[1]*N,back:N})}if(x.filter(M=>M.k<=2).length<3)continue;let y=x[0];for(let M of x)M.ph=Math.abs(M.dx*y.dx+M.dz*y.dz)>.7?0:1;if(!x.some(M=>M.ph))continue;let S={x:p.x,z:p.z,off:p.x*7+p.z*3&31};a.push(S);for(let M of x){M.g=S;let w=M.w/2+.7,b=M.x+M.dz*w,v=M.z-M.dx*w;if(e.hit(b,v,.3)){M.g=null;continue}e.solid(b,v,.2);let _=Math.atan2(-M.dx,-M.dz),A=Math.min(4.2,M.w/(M.two?2:1));n.cyl(b,0,v,.1,5.7,s,7,"y",.07);for(let E=0;E<3;E++)n.box(b,E*.5,v,.24,.25,.24,E%2?s:r);n.box(b-M.dz*A/2,5.5,v+M.dx*A/2,A,.1,.1,s,_),M.L=[[b-M.dx*.16,3,v-M.dz*.16],[b-M.dz*A-M.dx*.16,4.75,v+M.dx*A-M.dz*.16]];for(let E of M.L)n.box(E[0]+M.dx*.16,E[1]-.16,E[2]+M.dz*.16,.42,1.22,.26,s,_);(M.e.sg||=[null,null])[M.end?1:0]=M,this.ap.push(M)}}this.used=a,this.ap=this.ap.filter(p=>p.g);let h=this.ap.length*6;h&&e.split(n.geo(),e.plain),this.I=new sn(new Lr(.145,8,6),new tn({toneMapped:!1}),Math.max(1,h)),this.I.frustumCulled=!1,this.I.count=h;let d=new Se,u=0;for(let p of this.ap)for(let m of p.L)for(let g=0;g<3;g++)d.makeTranslation(m[0],m[1]+.82-g*.37,m[2]),this.I.setMatrixAt(u,d),this.I.setColorAt(u++,new zt(.05,.05,.05));t.add(this.I),this.t=-1,this.now=0}state(t){let e=(this.now+t.g.off)%30;return t.ph&&(e=(e+15)%30),e<12.5?2:e<14.5?1:0}update(t){if(this.now=t,t-this.t<.25&&t>=this.t)return;this.t=t;let e=this.C||=[[2.6,.12,.06],[2.4,1.2,.08],[.1,2.2,.55]].map(r=>new zt(...r)),n=this.D||=[[.16,.02,.02],[.14,.08,.01],[.01,.12,.04]].map(r=>new zt(...r)),s=0;for(let r of this.ap){let o=this.state(r);for(let a=0;a<2;a++)for(let l=0;l<3;l++)this.I.setColorAt(s++,l===o?e[l]:n[l])}this.I.instanceColor.needsUpdate=!0}jumped(t){let e=null;for(let n of this.ap){let s=t.x-n.x,r=t.z-n.z;if(Math.abs(s)>25||Math.abs(r)>25){n.p=null;continue}let o=s*n.dx+r*n.dz,a=s*n.dz-r*n.dx,l=n.p;n.p=o,l!=null&&l<0&&o>=0&&o-l<3&&a>(n.two?-.3:-n.w/2-.5)&&a<n.w/2+1&&this.state(n)===0&&(e=n)}return e}};var nM={raipur:["tatibandh","aiims","nit","ashram","jai","ghadi","marine","telibandha","magneto","zora"],bhilai:["khursipar","power","supela","nehru","bit","busdurg"]},Wn=10,Hh=24,he=12.2,Gh=1.95,Xn=4.3,Ei=58,S0=18.6,iM=38,w0=48,ld=3,sM=900,rM=40,E0='"Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif',cd="#12707a",Uo=(i,t,e)=>i+(t-i)*e,Vh=class{constructor(t,e){this.W=t,this.scene=e,this.segs=new Map,this.piers=new Map,this.o=new Oe;let n=nM[t.reg.id].map(a=>t.places.find(l=>l.id===a));this.course([t.places.find(a=>a.id==="gate"),...n]),this.stations(n),this.clear(),this.boards(),this.trains=[];let s=this.len,r=3;for(let a=0;a<r;a++)this.trains.push(this.train(1,s*(a+.3)/r),this.train(-1,s*(a+.7)/r));let o=a=>{let l=new jt,c=P("#e6ecef"),f=P(cd),h=P("#1c2a33"),d=P("#26292c"),u=P("#f08a24"),p=S0-.5;l.box(0,.55,0,2.8,1.25,p,c),l.box(0,1.8,0,2.8,1.05,p,h),l.box(0,2.85,0,2.8,.55,p,c,0,.82,.99),l.box(0,.95,0,2.84,.3,p+.02,f),l.box(0,1.28,0,2.84,.07,p+.02,u),l.box(0,.1,0,2.2,.5,p-2,d),l.box(0,3.4,0,1.5,.25,5,P("#b9c2c6"));for(let m of[-1,1])for(let g of[-6.6,-2.2,2.2,6.6])l.box(m*1.4,.62,g,.05,2.25,1.5,c),l.box(m*1.42,1.65,g,.05,1.05,1.1,h);for(let m of[-1,1])for(let g of[-4.4,0,4.4])l.box(m*1.4,1.8,g,.04,1.05,.16,c);if(a){let m=p/2;l.box(0,.55,m+.3,2.7,1.2,.7,f,0,.94,.5),l.box(0,1.75,m+.2,2.5,1.25,.5,h,0,.9,.3),l.box(0,3,m+.1,1.7,.34,.3,u);for(let g of[-1,1])l.box(g*.95,.95,m+.64,.42,.2,.1,P("#fff6d8"))}return l.geo()};this.mid=new sn(o(!1),t.shiny,r*2),this.cab=new sn(o(!0),t.shiny,r*4);for(let a of[this.mid,this.cab])a.frustumCulled=!1,a.castShadow=t.q.shadow>0,e.add(a)}train(t,e){let n=this.stn.findIndex(s=>s.s>e);return n<0&&(n=this.stn.length-1),t<0&&n--,{dir:t,s:e,v:0,i:n,wait:0}}course(t){let e=this.W,n=h=>{for(let d of[120,300,700])for(let u of[1,2]){let p=e.nearest(h.x,h.z,d,u);if(p)return p}},s=t.map(n),r=[];for(let h=0;h+1<s.length;h++){let d=this.way(s[h],s[h+1]);r.push(...d||[[s[h].x,s[h].z],[s[h+1].x,s[h+1].z]])}let o=h=>{let d=[h[0]],u=Wn;for(let p=1;p<h.length;p++){let[m,g]=h[p-1],x=Math.hypot(h[p][0]-m,h[p][1]-g);for(;x>=u;){let y=u/x;m=Uo(m,h[p][0],y),g=Uo(g,h[p][1],y),d.push([m,g]),x-=u,u=Wn}u-=x}return d},a=o(r);for(let h=0;h<a.length;h++)for(let d=Math.min(a.length-1,h+160);d>h+5;d--)if(Math.hypot(a[h][0]-a[d][0],a[h][1]-a[d][1])<28){a.splice(h+1,d-h-1);break}a=a.map(([h,d],u)=>{let p=a[Math.max(0,u-2)],m=a[Math.min(a.length-1,u+2)],g=Math.hypot(m[0]-p[0],m[1]-p[1])||1,x=(m[0]-p[0])/g,y=(m[1]-p[1])/g,S=e.nearest(h,d,12,2);if(!S||!S.e.o)return S?[S.x,S.z]:[h,d];let M=null;for(let[w,b]of e.near(h,d,32)){if(w.k>2||!w.o||w===S.e)continue;let v=e.proj(w,b,h,d),_=Math.abs((v.x-h)*x+(v.z-d)*y);v.dx*S.dx+v.dz*S.dz>-.85||v.d>30||_>6||(!M||v.d<M.d)&&(M=v)}return M?[(S.x+M.x)/2,(S.z+M.z)/2]:[S.x,S.z]});let c=e.sites.gateAt;for(let h=Wn;h<=sM;h+=Wn)a.unshift([a[0][0]+c.dx*Wn,a[0][1]+c.dz*Wn]);for(let h=0;h<9;h++)a=a.map((d,u)=>{let p=0,m=0,g=0,x=Math.min(4,u,a.length-1-u);for(let y=u-x;y<=u+x;y++)p+=a[y][0],m+=a[y][1],g++;return[p/g,m/g]});this.l=o(a),this.len=(this.l.length-1)*Wn;let f=1e9;this.l.forEach((h,d)=>{let u=Math.hypot(h[0]-c.x,h[1]-c.z);u<f&&(f=u,this.edge=d*Wn-40)})}way(t,e){let n=this.W,s=new Map,r=new Map,o=new Map,a=c=>Math.hypot(n.nodes[c].x-e.x,n.nodes[c].z-e.z),l=(c,f,h)=>{f<(s.get(c)??1e9)&&(s.set(c,f),r.set(c,h),o.set(c,f+a(c)))};l(t.e.a,t.s,null),l(t.e.b,t.e.len-t.s,null);for(let c=0;c<9e3&&o.size;c++){let f=-1,h=1e9;for(let[d,u]of o)u<h&&(h=u,f=d);if(o.delete(f),f===e.e.a||f===e.e.b){let d=[[e.x,e.z]];for(let u=f;;){let p=r.get(u);if(d.push([n.nodes[u].x,n.nodes[u].z]),!p)break;let m=p[1],g=[...Array(m.N).keys()].map(x=>[m.x[x],m.z[x]]);m.a===u?d.push(...g):d.push(...g.reverse()),u=p[0]}return d.push([t.x,t.z]),d.reverse()}for(let d of n.nodes[f].e)d.k<=3&&l(d.a===f?d.b:d.a,s.get(f)+d.len*[1,1,1.25,2.2][d.k],[f,d])}return null}at(t,e=0){let n=this.l,s=Math.max(0,Math.min(this.len-.01,t))/Wn,r=Math.floor(s),o=s-r,a=u=>{let p=n[Math.max(0,u-1)],m=n[Math.min(n.length-1,u+1)],g=Math.hypot(m[0]-p[0],m[1]-p[1])||1;return[(m[0]-p[0])/g,(m[1]-p[1])/g]},l=a(r),c=a(r+1),f=Uo(l[0],c[0],o),h=Uo(l[1],c[1],o),d=Math.hypot(f,h)||1;return f/=d,h/=d,[Uo(n[r][0],n[r+1][0],o)+h*e,Uo(n[r][1],n[r+1][1],o)-f*e,f,h]}stations(t){let e=this.W;this.stn=t.map(n=>{let s=0,r=1e9;this.l.forEach((h,d)=>{let u=Math.hypot(h[0]-n.x,h[1]-n.z);u<r&&(r=u,s=d*Wn)}),s=Math.max(Ei/2+45,Math.min(this.len-Ei/2-45,s));let o=null;for(let h=-240;h<=240;h+=10){let d=s+h;if(d<Ei/2+40||d>this.len-Ei/2-40)continue;let u=this.at(d),p=this.at(d-30),m=this.at(d+30),g=Math.abs(h)*.02+(1-(p[2]*m[2]+p[3]*m[3]))*900;for(let y=-28;y<=28;y+=7)for(let S of[-7,7]){let M=e.hit(u[0]+u[2]*y+u[3]*S,u[1]+u[3]*y-u[2]*S,1.5,he-3);M&&!M[3]&&(g+=6)}let x=this.tower(u);g+=x?Math.abs(x.o)*.12:60,(!o||g<o.sc)&&(o={sc:g,s:d,m:u,t:x})}let{s:a,m:l,t:c}=o,f={id:n.id,hi:n.hi.split(",")[0],en:n.en.split(",")[0],s:a,m:l,h:Math.atan2(l[2],l[3]),t:c};return c?(e.solid(c.x,c.z,2.9),e.open.push([c.x,c.z,9]),f.x=c.fx,f.z=c.fz):(f.x=l[0]+l[3]*9,f.z=l[1]-l[2]*9),f}).sort((n,s)=>n.s-s.s)}tower(t){let e=this.W;for(let n=9.5;n<=25;n+=1.5)for(let s of[0,8,-8,16,-16,24,-24])for(let r of[1,-1]){let o=t[0]+t[2]*s+t[3]*n*r,a=t[1]+t[3]*s-t[2]*n*r;if(e.hit(o,a,3.3)||e.inWater(o,a))continue;let l=!0;for(let[c,f]of e.near(o,a,14))if(e.proj(c,f,o,a).d<c.w/2+3){l=!1;break}if(l)return{x:o,z:a,u:s,o:n*r,fx:o+t[2]*4.6,fz:a+t[3]*4.6}}return null}boards(){let t=this.stn.length,e=document.createElement("canvas"),n=De.v?.5:1,s=1024*n,r=100*n;e.width=s,e.height=r*(t+1);let o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle";let a=(c,f,h,d)=>{o.fillStyle=d,o.fillRect(0,c*r,s,r),o.fillStyle="#f08a24",o.fillRect(0,c*r+r*.9,s,r*.1),o.fillStyle="#fff",o.font=`700 ${46*n}px ${E0}`,o.fillText(f,s/2,c*r+r*.32,s*.95),o.font=`600 ${27*n}px ${E0}`,o.fillText(h,s/2,c*r+r*.71,s*.95)};this.stn.forEach((c,f)=>a(f,c.hi,c.en,cd)),a(t,"\u092E\u0947\u091F\u094D\u0930\u094B","Imagined metro","#b3401c");let l=new Qn(e);l.colorSpace=un,l.anisotropy=4,this.ink=new tn({map:l,color:14540253}),this.rows=t+1}sign(t,e,n,s,r,o,a,l){let c=Math.cos(l),f=Math.sin(l),h=1-(e+1)/this.rows,d=1-e/this.rows,u=t.p.length/3;for(let[p,m]of[[-1,0],[1,0],[1,1],[-1,1]])t.p.push(n+c*p*o/2,s+m*a,r-f*p*o/2),t.u.push((p+1)/2,m?d:h);t.i.push(u,u+1,u+2,u,u+2,u+3)}clear(){let t=this.W,e=t.b;for(let n=0;n<=this.len;n+=Wn){let[s,r]=this.at(n),o=this.stn.some(a=>Math.abs(a.s-n)<Ei/2+12)?9.5:5.5;for(let a=Math.floor((s-o)/25);a<=Math.floor((s+o)/25);a++)for(let l=Math.floor((r-o)/25);l<=Math.floor((r+o)/25);l++)for(let c of t.cell(a,l)||[]){if(t.bh(c)<he-3.2)continue;let f=s-e.x[c],h=r-e.z[c],d=Math.abs(f*e.c[c]+h*e.s[c]),u=Math.abs(h*e.c[c]-f*e.s[c]);if(d<e.w[c]+o&&u<e.d[c]+o)for(;e.f[c]>1&&t.bh(c)>=he-3.2;)e.f[c]--}}}pier(t){if(this.piers.has(t))return this.piers.get(t);let e=this.W,n=e.sites.gateAt,s=(o,a)=>{if(Math.hypot(o-n.x,a-n.z)<6||e.inWater(o,a)||e.hit(o,a,.8))return!1;for(let[l,c]of e.near(o,a,16))if(e.proj(l,c,o,a).d<l.w/2+.75)return!1;return!0},r=null;for(let o of[0,5,-5,9,-9]){let a=this.at(t*30+15+o),l=u=>[a[0]+a[3]*u,a[1]-a[2]*u],c=u=>s(...l(u)),f=null;for(let u of[0,.8,-.8,1.6,-1.6,2.4,-2.4])if(c(u)){f=u;break}if(f!==null){r={q:a,o:[f]};break}let h=null,d=null;for(let u=3;u<=19&&(h===null||d===null);u++)h===null&&c(u)&&(h=u),d===null&&c(-u)&&(d=-u);h!==null&&d!==null&&(!r||h-d<r.o[0]-r.o[1])&&(r={q:a,o:[h,d]})}if(r)for(let o of r.o)e.solid(r.q[0]+r.q[3]*o,r.q[1]-r.q[2]*o,.85);return this.piers.set(t,r),r}build(t){let e=new jt,n=P("#b9b6ad"),s=P("#a29f97"),r=P("#77756f"),o=P("#5b4636"),a=P("#c9ccd0"),l=P(cd),c=t*Hh*Wn/2,f=Math.min(this.len,c+Hh*Wn/2),h=[];for(let x=c;x<f+.01;x+=Wn/2*(De.v?2:1))h.push(this.at(x));let d=(x,y,S,M,w)=>{for(let b=0;b+1<h.length;b++){let v=h[b],_=h[b+1],A=(E,I,N)=>[E[0]+E[3]*I,N,E[1]-E[2]*I];e.quad(A(v,x,y),A(_,x,y),A(_,S,M),A(v,S,M),w)}},u=he-1.7;d(2.3,u,-2.3,u,r),d(Xn,he-.35,2.3,u,s),d(-2.3,u,-Xn,he-.35,s),d(Xn,he+.75,Xn,he-.35,n),d(-Xn,he-.35,-Xn,he+.75,n),d(Xn-.25,he,Xn-.25,he+.75,s),d(-Xn+.25,he+.75,-Xn+.25,he,s),d(Xn-.25,he+.75,Xn,he+.75,n),d(-Xn,he+.75,-Xn+.25,he+.75,n),d(-Xn+.25,he,Xn-.25,he,r);for(let x of[-Gh,Gh]){d(x-.95,he+.04,x+.95,he+.04,o);for(let y of[-.75,.75])d(x+y-.06,he+.13,x+y+.06,he+.13,a)}for(let x=Math.ceil((c-15)/30);x*30+15<f;x++){let y=this.pier(x);if(!y)continue;let[S,M,w,b]=y.q,v=Math.atan2(w,b);if(y.o.length===1){let _=y.o[0],A=S+b*_,E=M-w*_;e.cyl(A,0,E,.8,u-1.5,n,De.v?8:12),e.box(A,0,E,2,.5,2,s,v),e.box(S+b*_/2,u-1.5,M-w*_/2,2.4+Math.abs(_),1.5,1.7,n,v),e.box(S,u-.5,M,5.4,.5,1.7,n,v)}else{for(let A of y.o)e.cyl(S+b*A,0,M-w*A,.72,u-1.4,n,De.v?8:12);let _=(y.o[0]+y.o[1])/2;e.box(S+b*_,u-1.4,M-w*_,y.o[0]-y.o[1]+1.7,1.4,1.6,n,v)}}let p={p:[],u:[],i:[]};this.stn.forEach((x,y)=>{x.s>=c&&x.s<c+Hh*Wn/2&&this.station(e,p,x,y,l)});let m=new Kt(e.geo(),this.W.plain);m.castShadow=m.receiveShadow=this.W.q.shadow>0;let g=new yn;if(g.add(m),p.i.length){let x=new Ee;x.setAttribute("position",new fe(p.p,3)),x.setAttribute("uv",new fe(p.u,2)),x.setIndex(p.i),g.add(new Kt(x,this.ink))}return this.scene.add(g),g}station(t,e,n,s,r){let[o,a,l,c]=n.m,f=n.h,h=(w,b)=>[o+l*w+c*b,a+c*w-l*b],d=P("#d5d1c6"),u=P("#b4b0a6"),p=P("#c9b48c"),m=P("#f0c22e"),g=P("#dfe6e8"),x=P("#5d6a70"),y=P("#35535c"),S=he+5.6,M=(w,b,v,_,A,E,I,N=1)=>{let[D,U]=h(w,v);t.box(D,b,U,_,A,E,I,f,N,1,!0)};for(let w of[-1,1]){M(0,he-.5,w*6.05,3.7,1.35,Ei,u),M(0,he+.85,w*6.05,3.7,.08,Ei,p),M(0,he+.93,w*4.55,.4,.03,Ei,m),M(0,he+.9,w*7.95,.18,1.15,Ei,d),M(0,he+2.05,w*7.95,.24,.12,Ei,r);for(let b=-24;b<=24;b+=12)M(b,he+.9,w*7.4,.3,4.7,.3,x),b!==0&&M(b+6,he+.93,w*7,.7,.45,2.4,r);for(let b=-21;b<=21;b+=21){let[v,_]=h(b,w*7.84);this.sign(e,s,v,he+2.35,_,9,.9,f+(w>0?-Math.PI/2:Math.PI/2));let[A,E]=h(b,w*8.1);this.sign(e,s,A,he+2.35,E,9,.9,f+(w>0?Math.PI/2:-Math.PI/2)),M(b,he+2.3,w*7.97,.16,1,9.2,x)}}{let w=(_,A,E)=>{let[I,N]=h(_,A);return[I,E,N]},b=Ei/2+2,v=[[8.8,S-.5],[5,S+.7],[0,S+1.2],[-5,S+.7],[-8.8,S-.5]];for(let _=0;_<4;_++){let[A,E]=v[_],[I,N]=v[_+1],D=_===0||_===3?r:g;t.quad(w(-b,A,E),w(b,A,E),w(b,I,N),w(-b,I,N),D),t.quad(w(-b,I,N-.12),w(b,I,N-.12),w(b,A,E-.12),w(-b,A,E-.12),g)}for(let _=-24;_<=24;_+=12)M(_,S-.35,0,15,.3,.3,x)}for(let w of[-1,1]){let[b,v]=h(w*(Ei/2+2.05),0);this.sign(e,s,b,S-.5,v,9.4,1.15,f+(w>0?0:Math.PI))}if(n.t){let{u:w,o:b}=n.t,v=Math.sign(b);M(w,0,b,5,he+4,5,y);for(let[A,E]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])M(w+A,0,b+E,.5,he+4.1,.5,d);for(let A=3.6;A<he+3;A+=3.1)M(w,A,b,5.2,.35,5.2,d);M(w,he+4.05,b,5.8,.3,5.8,r);let _=Math.abs(b)-2.4-7.8;if(_>0){M(w,he+.4,v*(7.8+_/2),_+.3,.5,3,u);for(let A of[-1.5,1.5])M(w+A,he+.9,v*(7.8+_/2),_+.3,1.1,.1,r);M(w,he+3.4,v*(7.8+_/2),_+.4,.2,3.4,r)}M(w+2.55,0,b,2.6,2.7,.15,P("#141c20")),M(w+3.3,2.9,b,4.4,.16,1.8,r);for(let A of[1,-1]){let[E,I]=h(w+A*2.68,b);this.sign(e,this.rows-1,E,3.7,I,4.6,1.5,f+(A>0?0:Math.PI))}}}near(t,e,n=!1){let s=this.W.q.view+60,r=Hh*Wn/2,o=Math.ceil(this.len/r),a=null;for(let l=0;l<o;l++){let c=this.at((l+.5)*r),f=Math.hypot(c[0]-t,c[1]-e)-r/2,h=this.segs.get(l);h?f>s+120&&(this.scene.remove(h),h.traverse(d=>d.geometry?.dispose()),this.segs.delete(l)):f<s&&(n?this.segs.set(l,this.build(l)):(!a||f<a[0])&&(a=[f,l]))}a&&this.segs.set(a[1],this.build(a[1]))}drive(t,e){if(t.wait>0){t.wait-=e,t.wait<=0&&(t.i+=t.dir,(t.i<-1||t.i>=this.stn.length)&&(t.dir*=-1,t.i+=t.dir*2));return}let n=this.stn[t.i]?.s??rM,s=(n-t.s)*t.dir,r=Math.min(t.s<this.stn[0].s?w0:iM,Math.sqrt(Math.max(0,2*ld*.8*(s-.05))));t.v+=Math.max(-ld*1.6*e,Math.min(ld*e,r-t.v)),t.s+=t.v*e*t.dir,s<.5&&(t.s=n,t.v=0,t.wait=t.hold||4,t.here=t.i)}update(t,e){if(t)for(let a of this.trains)this.drive(a,t);let n=this.o,s=0,r=0,o=this.W.q.view+40;for(let a of this.trains){let l=this.at(a.s),c=Math.hypot(l[0]-e.x,l[1]-e.z)<o;for(let f of[1,0,-1]){let h=this.at(a.s+f*S0*a.dir,Gh*a.dir);n.position.set(h[0],c?he+.1:-80,h[1]),n.rotation.set(0,Math.atan2(h[2],h[3])+(f*a.dir<0?Math.PI:0),0),n.updateMatrix(),f?this.cab.setMatrixAt(s++,n.matrix):this.mid.setMatrixAt(r++,n.matrix)}}this.cab.instanceMatrix.needsUpdate=this.mid.instanceMatrix.needsUpdate=!0}arrive(){let t=this.trains.find(e=>e.dir>0);return t.s=this.edge,t.v=w0,t.i=0,t.wait=0,t.here=-1,t}pos(t,e=0){let n=this.at(t.s+e*t.dir,Gh*t.dir);return[n[0],he+.1,n[1],Math.atan2(n[2]*t.dir,n[3]*t.dir)]}stand(t,e){let[n,s,r,o]=this.stn[t].m;return[n+o*5.4*e,he+.93,s-r*5.4*e]}call(t,e){let n=this.stn[t].s,s=this.trains.filter(a=>a.dir===e),r=a=>(n-a.s)*e,o=s.find(a=>a.here===t&&a.wait>1);return o?(o.wait=Math.max(o.wait,5),o):(o=s.filter(a=>r(a)>40&&r(a)<420).sort((a,l)=>r(a)-r(l))[0]||s.sort((a,l)=>Math.abs(r(l))-Math.abs(r(a)))[0],r(o)>40&&r(o)<420||(o.s=Math.max(20,Math.min(this.len-20,n-e*300)),o.v=22),o.i=t,o.wait=0,o.here=-1,o)}close(t,e,n){let s=-1,r=n;return this.stn.forEach((o,a)=>{let l=Math.hypot(o.x-t,o.z-e);l<r&&(r=l,s=a)}),s}};var Wh=-40,Ye=6.2,Be=5,Vr=3.1,qn=-.5,Wr=.14,oM='"Baloo 2", "Noto Sans Devanagari", system-ui, sans-serif',T0={m1:["#a9d0e6","#4f86b0","#b98d63","#a57a52","#e9e2d0","#d9482b","#e8b53a","#7a5232"],f1:["#f6d3da","#c96a88","#d9cdbb","#c4b5a0","#fff6ec","#b3307a","#2f9e8a","#8a5a34"],m2:["#f1e6c8","#6f9a7a","#c9c2b4","#b3ab9b","#ffffff","#2f6fae","#e8812b","#6b4a30"],f2:["#e4def2","#8a78b8","#dcc9ae","#c7b293","#ffffff","#c04a8a","#f0b51f","#7a5238"]},aM="#cfe8f5",lM="#24345e",Xh=class{constructor(t){this.scene=t,this.box=[],this.g=null,this.mat=new tn({vertexColors:!0,fog:!1}),this.pane=new tn({vertexColors:!0,fog:!1})}light(t){this.pane.color.set(t?lM:aM)}shade(t){let e=t.geo(),n=e.attributes.normal,s=e.attributes.color;for(let r=0;r<s.count;r++){let o=.74+.24*Math.max(0,n.getY(r))+.07*n.getX(r)+.1*n.getZ(r);s.setXYZ(r,s.getX(r)*o,s.getY(r)*o,s.getZ(r)*o)}return e}open(t,e,n){this.close();let s=t.k+(t.two?2:1),[r,o,a,l,c,f,h,d]=T0[s].map(k=>P(k)),u=new jt,p=new jt,m=this.o={x:t.x,z:t.z},g=k=>m.x+k,x=k=>m.z+k,y=Wh;this.box=[],this.spots=[];let S=P("#f6f2ea"),M=P("#26221f"),w=P("#b9c0c4"),b=P("#4f8a3a"),v=P("#b5654a"),_=(k,j,ot,tt,ht,Ct,xt,Wt=1,Ot=1)=>u.box(g(k),y+j,x(ot),tt,ht,Ct,xt,0,Wt,Ot,!0),A=(k,j,ot,tt,ht="low")=>this.box.push([k-ot/2,k+ot/2,j-tt/2,j+tt/2,ht]),E=(k,j,ot,tt,ht,Ct,xt)=>{_(k,j,ot,tt,ht,Ct,xt),A(k,ot,tt,Ct)},I=(k,j,ot,tt,ht,Ct,xt=10,Wt=tt)=>u.cyl(g(k),y+j,x(ot),tt,ht,Ct,xt,"y",Wt),N=(k,j,ot,tt,ht,Ct)=>p.box(g(k),y+j,x(ot),tt,ht,Ct,[1,1,1]),D=(k,j)=>u.quad(...k.map(([ot,tt,ht])=>[g(ot),y+tt,x(ht)]),j);D([[-Ye,0,Be],[Ye,0,Be],[Ye,0,-Be],[-Ye,0,-Be]],a),D([[-Ye,Vr,-Be],[Ye,Vr,-Be],[Ye,Vr,Be],[-Ye,Vr,Be]],S);for(let k=-5;k<Ye;k++)_(k,.002,0,.03,.004,Be*2,l);for(let k=-4;k<Be;k++)_(0,.002,k,Ye*2,.004,.03,l);let U=(k,j)=>{let ot=(tt,ht)=>[[k[0],tt,k[1]],[j[0],tt,j[1]],[j[0],ht,j[1]],[k[0],ht,k[1]]];D(ot(0,1),o),D(ot(1,1.07),c),D(ot(1.07,Vr),r)};U([-Ye,-Be],[Ye,-Be]),U([Ye,-Be],[Ye,Be]),U([Ye,Be],[-Ye,Be]),U([-Ye,Be],[-Ye,-Be]),this.box.push([-Ye-9,-Ye,-20,20,"out"],[Ye,Ye+9,-20,20,"out"],[-20,20,-Be-9,-Be,"out"],[-20,20,Be,Be+9,"out"]);let q=(k,j,ot,tt)=>{_(k,0,j,ot,1,tt,o),_(k,1,j,ot,.07,tt+.01,c),_(k,1.07,j,ot,Vr-1.07,tt,r),A(k,j,ot,tt,null)};for(let k of[-1,1]){q(k*5.2,qn,2,Wr),q(k*1.2,qn,2.4,Wr),_(k*3.3,2.25,qn,1.8,Vr-2.25,Wr,r);for(let j of[-.92,.92])_(k*3.3+j,0,qn,.08,2.3,Wr+.08,d);_(k*3.3,2.22,qn,1.92,.09,Wr+.08,d)}q(0,(qn-Be)/2,Wr,Be+qn);let W=(k,j,ot,tt,ht,Ct,xt,Wt)=>{let Ot=ot-ht/2,it=ot+ht/2,gt=j==="f"?[[it,Be-xt],[Ot,Be-xt]]:j>0?[[Ye-xt,Ot],[Ye-xt,it]]:[[xt-Ye,it],[xt-Ye,Ot]],[[mt,bt],[pt,Nt]]=gt;k.quad([g(mt),y+tt,x(bt)],[g(pt),y+tt,x(Nt)],[g(pt),y+tt+Ct,x(Nt)],[g(mt),y+tt+Ct,x(bt)],Wt)},B=(k,j)=>{W(u,k,j,1.15,1.6,1.3,.02,c);for(let ot of[-.38,.38])W(p,k,j+ot,1.23,.66,1.14,.035,[1,1,1]);for(let ot of[-.95,.95])for(let tt of[-1,0,1])W(u,k,j+ot+tt*.11,1,.1,1.65,.06,tt?f:f.map(ht=>ht*.8));W(u,k,j,2.66,2.4,.06,.08,d)};W(u,"f",0,0,1.75,2.42,.02,c),W(u,"f",0,0,1.5,2.3,.035,d);for(let k of[-.35,.35])for(let j of[.25,1.3])W(u,"f",k,j,.52,.8,.045,d.map(ot=>ot*.75));W(u,"f",-.62,1.08,.06,.16,.06,h),_(0,.01,Be-.75,1.4,.02,.8,f),B("f",-4),B("f",4),B(1,-2.9),B(-1,-2.9);for(let[k,j]of[[-4.9,h],[4.9,f]])_(k,1.5,qn+.09,.9,.7,.05,d),_(k,1.55,qn+.11,.8,.6,.05,j);if(s==="m1"){for(let k of[.6,2.6])for(let j of[-.4,.4])_(-5.45+j,0,k,.08,.62,.08,d);E(-5.45,.42,1.6,.95,.1,2.2,P("#d9c9a0")),_(-5.45,.52,.75,.7,.14,.4,f),_(-3.1,.02,1.6,1.5,.03,2.1,h),_(-3.1,.03,1.6,1.1,.03,1.7,f),E(-3.1,.05,1.6,.7,.32,.7,d),I(-3.1,.37,1.6,.06,.12,w,8)}else{E(-5.6,0,1.6,.95,.42,2.5,f),_(-6,.42,1.6,.22,.5,2.5,f);for(let k of[-1.2,1.2])_(-5.6,.42,1.6+k,.95,.22,.16,f);for(let k of[-.6,.6])_(-5.8,.46,1.6+k,.16,.4,.5,h,1,.9);_(-3.4,.01,1.6,2.2,.02,2.8,h),_(-3.4,.025,1.6,1.8,.01,2.4,c),E(-3.5,.34,1.6,.75,.06,1.3,d);for(let k of[-.3,.3])for(let j of[-.55,.55])_(-3.5+k,0,1.6+j,.06,.35,.06,d);I(-3.5,.4,1.6,.1,.16,f,8,.06)}E(5.85,0,1.7,.55,.55,2,d),_(5.9,.6,1.7,.08,.8,1.35,M),p.box(g(5.85),y+.66,x(1.7),.03,.68,1.22,[.35,.6,.8]),this.spots.push({id:"tv",u:5,v:1.7,r:1.5}),_(0,1.55,qn+.2,1.9,.06,.3,d),_(0,1.61,qn+.2,.5,.5,.1,h),_(0,1.66,qn+.26,.36,.36,.03,S),I(-.55,1.61,qn+.22,.06,.07,h,8,.1),u.ball(g(-.55),y+1.74,x(qn+.22),.03,.07,.03,P("#ffd34d"),P("#ff8a1f"),6,5);for(let k of[.45,.55,.65])u.ball(g(k),y+1.67,x(qn+.22),.06,.06,.06,f,f,6,4);I(5.6,0,4.3,.22,.4,v,10,.3),u.ball(g(5.6),y+.95,x(4.3),.42,.6,.42,P("#6fae3f"),b,8,6),A(5.6,4.3,.6,.6);for(let[k,j]of[[0,2.2],[-3.1,-2.7],[3.1,-2.7]]){I(k,2.72,j,.03,.38,M,6),I(k,2.66,j,.13,.12,S);for(let ot=0;ot<3;ot++){let tt=ot*2.094+k;u.box(g(k+Math.sin(tt)*.42),y+2.69,x(j+Math.cos(tt)*.42),.16,.02,.7,S,tt,1,1,!0)}}E(-4.9,0,-3.6,2.1,.4,2.4,d),_(-4.9,.4,-3.6,2,.18,2.3,S),_(-4.9,.56,-3.2,2.04,.06,1.55,f),_(-4.9,.61,-2.65,2.05,.03,.18,h);for(let k of[-.5,.5])_(-4.9+k,.57,-4.45,.75,.14,.42,h);_(-4.9,0,-4.9,2.2,1.15,.1,d),this.spots.push({id:"bed",u:-3.4,v:-3.3,r:1.35}),E(-.75,0,-4.1,1.1,2.1,1.4,d),_(-1.32,.1,-4.1,.03,1.85,.03,M);for(let k of[-.12,.12])_(-1.33,1,-4.1+k,.04,.2,.04,w);this.spots.push({id:"wear",u:-1.9,v:-4,r:1.1}),t.k==="f"?(E(-.45,0,-2,.5,.75,1,d),_(-.18,.8,-2,.06,1.1,.8,c),p.box(g(-.22),y+.88,x(-2),.02,.94,.66,[.8,.95,1])):(E(-.5,0,-2.1,.65,.5,1,h),_(-.5,.5,-2.1,.67,.05,1.02,w)),E(3.6,0,-4.7,4.4,.82,.6,o),_(3.6,.82,-4.7,4.5,.06,.66,P("#3a3d40")),_(2.6,.88,-4.68,.85,.1,.42,w);for(let k of[-.2,.2])I(2.6+k,.98,-4.68,.1,.03,M,8);I(2.4,1.01,-4.68,.16,.2,w,10,.18),I(2.8,1.01,-4.68,.19,.05,M,10,.21),I(4.9,.88,-4.7,.16,.34,v,10,.1),_(3.6,1.75,-4.85,3.4,.05,.3,d);for(let k=0;k<7;k++)I(2.2+k*.46,1.8,-4.85,.11,.16+k%3*.05,[w,f,h][k%3],8);if(this.spots.push({id:"eat",u:3.1,v:-3.7,r:1.5}),E(.55,0,-4.4,.75,1.7,.75,P(t.two?"#dfe4e6":"#c9302c")),_(.95,.7,-4.15,.03,.5,.05,w),s==="m1"){_(4.2,.02,-2.2,1.6,.03,1.1,f);for(let k of[4,4.5])I(k,.05,-2.2,.2,.03,w,12)}else{E(4.4,.68,-2,1.3,.06,.9,d);for(let k of[-.55,.55])for(let j of[-.35,.35])_(4.4+k,0,-2+j,.07,.7,.07,d);for(let k of[-1,1])E(4.4+k,0,-2,.4,.45,.4,h);I(4.4,.74,-2,.16,.05,S,10,.2)}let z=document.createElement("canvas"),F=z.getContext("2d"),V="\u091C\u092F \u091C\u094B\u0939\u093E\u0930, "+e;z.width=512,z.height=128,F.fillStyle=T0[s][5],F.fillRect(0,0,512,128),F.strokeStyle="#ffe7b0",F.lineWidth=6,F.strokeRect(8,8,496,112),F.fillStyle="#fff6dc",F.textAlign="center",F.textBaseline="middle";let Q=60;do F.font=`700 ${Q--}px ${oM}`;while(Q>16&&F.measureText(V).width>460);F.fillText(V,256,70);let nt=new Qn(z);nt.colorSpace=un;let ct=new Kt(new xn(2,.5),new tn({map:nt,fog:!1}));ct.position.set(g(0),y+2.6,x(qn+Wr/2+.02));let Y=new Kt(new Ys(90,34,90),new tn({color:"#2a201a",side:Sn,fog:!1}));return Y.position.set(m.x,y+4,m.z),this.light(n),this.g=new yn,this.g.add(new Kt(this.shade(u),this.mat),new Kt(p.geo(),this.pane),ct,Y),this.scene.add(this.g),[m.x,m.z+Be-1.1]}close(){if(this.g){this.scene.remove(this.g);for(let t of this.g.children)t.geometry.dispose(),t.material!==this.mat&&t.material!==this.pane&&(t.material.map?.dispose(),t.material.dispose());this.g=null}}near(t){let e=t.x-this.o.x,n=t.z-this.o.z;if(Math.abs(e)<1.5&&n>Be-1.9)return"door";for(let s of this.spots)if(Math.hypot(e-s.u,n-s.v)<s.r)return s.id;return null}hit(t,e,n){let s=t-this.o.x,r=e-this.o.z,o=null;for(let[a,l,c,f,h]of this.box){let d=Math.max(a,Math.min(l,s)),u=Math.max(c,Math.min(f,r)),p=s-d,m=r-u,g=Math.hypot(p,m),x;if(!(g>=n)){if(g>1e-4)x=n-g,p/=g,m/=g;else{let y=[[s-a,-1,0],[l-s,1,0],[r-c,0,-1],[f-r,0,1]].sort((S,M)=>S[0]-M[0])[0];x=y[0]+n,p=y[1],m=y[2]}(!o||x>o[2])&&(o=[p,m,x,h])}}return o}height(){return Wh}nearest(){return null}inWater(){return!1}};var qh=class{constructor(t,e){let n=new jt;n.cyl(-.05,0,0,.42,.1,P("#ffc21f"),18,"x"),n.cyl(-.062,0,0,.3,.124,P("#ffe27a"),14,"x"),this.w=t,this.n=36,this.a=[],this.t=0,this.o=new Oe,this.m=new sn(n.geo(),new Ce({vertexColors:!0,emissive:16752640,emissiveIntensity:.4}),this.n),this.m.frustumCulled=!1,e.add(this.m)}update(t,e,n,s,r){this.t-=t;for(let a=this.a.length-1;a>=0;a--){let l=this.a[a],c=Math.hypot(l.x-e.x,l.z-e.z);c>190?this.a.splice(a,1):c<(e.onFoot?1.2:e.S.hw+1.1)&&Math.abs(l.y-e.y)<2.5&&(this.a.splice(a,1),r(l))}if(this.t<0&&this.a.length<=this.n-6){this.t=.5;let a=e.h+(Math.random()-.5)*2.6,l=55+Math.random()*90,c=this.w.nearest(e.x+Math.sin(a)*l,e.z+Math.cos(a)*l,40,5);if(c&&!c.e.br&&c.e.len>50&&c.e.w>4&&!this.a.some(f=>Math.hypot(f.x-c.x,f.z-c.z)<60)){let f=Math.max(12,Math.min(c.e.len-42,c.s)),h=c.e.o?0:c.e.w/4;for(let d=0;d<6;d++){let u=s(c.e,1,f+d*5,h);this.a.push({x:u[0],z:u[1],y:u[4]})}}}let o=this.o;this.a.forEach((a,l)=>{o.position.set(a.x,a.y+.95+Math.sin(n*3+l)*.08,a.z),o.rotation.y=n*3+l*.4,o.updateMatrix(),this.m.setMatrixAt(l,o.matrix)}),this.m.count=this.a.length,this.m.instanceMatrix.needsUpdate=!0}},Yh=class{constructor(t,e=16){let n=[],s=[],r=[];for(let a=0;a<e;a++)for(let l of[[[0,0,.3,0],[0,0,-.25,0],[.62,.02,-.1,1]],[[0,0,-.25,0],[0,0,.3,0],[-.62,.02,-.1,1]],[[-.05,0,-.2,0],[.05,0,-.2,0],[0,.02,-.5,0]]])for(let c of l)n.push(c[0],c[1],c[2]),s.push(c[3]),r.push(a);let o=new Ee;o.setAttribute("position",new fe(n,3)),o.setAttribute("w",new fe(s,1)),o.setAttribute("k",new fe(r,1)),this.c=new G,this.m=new Kt(o,new rn({side:dn,uniforms:{time:Jt.time,night:Jt.night,c:{value:this.c},hor:Jt.hor},vertexShader:"attribute float w, k; uniform float time; uniform vec3 c; varying float d; void main(){ float r = 26. + mod(k * 7.3, 17.), a = time * (.26 + mod(k, 3.) * .012) + k * .23, g = sin(time * .4 + k); vec3 p = position * 1.15; p.y += w * (.12 + .5 * sin(time * 9. + k * 1.9) * smoothstep(-.4, .3, g)); float h = -a, s = sin(h), q = cos(h); p.xz = vec2(p.x * q + p.z * s, -p.x * s + p.z * q); vec3 o = c + vec3(cos(a) * r, 19. + mod(k * 3.7, 8.) + g * 1.5, sin(a) * r) ; vec4 m = viewMatrix * vec4(o + p, 1.); d = clamp(-m.z / 260., 0., 1.); gl_Position = projectionMatrix * m; }",fragmentShader:`uniform vec3 hor; varying float d; void main(){ gl_FragColor = vec4(mix(vec3(.05, .05, .06), hor, d * .8), 1.);
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,t.add(this.m),this.t=0}update(t,e){this.m.visible=Jt.night.value<.5&&!Jt.wet.value;let n=this.c;Math.hypot(n.x-e.x,n.z-e.z)>150?n.set(e.x+Math.sin(e.h)*70,0,e.z+Math.cos(e.h)*70):(n.x+=(e.x+Math.sin(e.h)*45-n.x)*t*.05,n.z+=(e.z+Math.cos(e.h)*45-n.z)*t*.05)}},$h=class{constructor(t,e=260){this.n=e,this.i=0,this.last=[];let n=this.g=new Ee,s=[];for(let r=0;r<e;r++)s.push(r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2);n.setAttribute("position",new Ve(new Float32Array(e*12),3)),n.setIndex(s),this.m=new Kt(n,new tn({color:789258,transparent:!0,opacity:.42,depthWrite:!1,side:dn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}update(t){if(!(t.slip>.28)||t.onFoot||t.off){this.last.length=0;return}let e=Math.sin(t.h),n=Math.cos(t.h),s=-t.S.wb/2,r=this.g.attributes.position,o=0;for(let a of t.S.track?[t.S.track,-t.S.track]:[0]){let l=t.x+e*s+n*a,c=t.z+n*s-e*a,f=this.last[o];if(f){let h=l-f[0],d=c-f[1],u=Math.hypot(h,d);if(u<.35){o++;continue}if(u<4){let p=d/u*.09,m=-h/u*.09,g=this.i*4,x=t.y+.2,y=f[2]||[f[0]+p,f[3],f[1]+m,f[0]-p,f[3],f[1]-m],S=[l+p,x,c+m,l-p,x,c-m];r.array.set(y,g*3),r.array.set(S,g*3+6),this.i=(this.i+1)%this.n,r.needsUpdate=!0,this.last[o++]=[l,c,S,x];continue}}this.last[o++]=[l,c,null,t.y+.2]}}},Zh=class{constructor(t,e,n){let s=new jt,r=P("#7d7a3c"),o=P("#c3b56e");for(let f=0;f<7;f++){let h=f*.9,d=.05+f%3*.06,u=.22+f%4*.07,p=Math.sin(h)*d,m=Math.cos(h)*d,g=Math.cos(h)*.035,x=-Math.sin(h)*.035;s.quad([p-g,0,m-x],[p+g,0,m+x],[p*2.4+g*.2,u,m*2.4+x*.2],[p*2.4-g*.2,u,m*2.4-x*.2],f%2?r:o,[0,1,0])}let a=new jt;a.ball(0,.02,0,.16,.1,.13,P("#a89c86"),P("#7c7264"),6,4),a.ball(.24,.01,.1,.08,.05,.07,P("#9a8f7b"),P("#7c7264"),5,3);let l=new Ce({vertexColors:!0,side:dn});De.v||(l.onBeforeCompile=f=>{f.uniforms.time=Jt.time,f.vertexShader=f.vertexShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3; transformed.x += position.y * position.y * sin(time * 1.9 + ph) * .55; transformed.z += position.y * position.y * cos(time * 1.4 + ph) * .3;`)}),this.w=t,this.n=n,this.c=new Map,this.q=[],this.o=new Oe,this.k=null;let c=(f,h)=>{let d=new sn(f,h,n);return d.count=0,d.frustumCulled=!1,e.add(d),d};this.g=c(s.geo(),l),this.s=c(a.geo(),new Ce({vertexColors:!0})),this.big=t.places.filter(f=>f.kind==="big"),this.isl=t.places.filter(f=>["gol","jai"].includes(f.id))}update(t,e){let s=De.v?10:15,r=Math.floor(t/2.6),o=Math.floor(e/2.6),a=r+","+o;if(a!==this.k){this.k=a;for(let[h,d]of this.c)(Math.abs(d.i-r)>s||Math.abs(d.j-o)>s)&&this.c.delete(h);this.q.length=0;for(let h=-s;h<=s;h++)for(let d=-s;d<=s;d++){let u=(r+h)*65536+o+d;h*h+d*d<=s*s&&!this.c.has(u)&&this.q.push([u,r+h,o+d])}this.dirty=1}if(this.q.length){for(let h=0;h<(De.v?24:70)&&this.q.length;h++){let[d,u,p]=this.q.pop(),m=M=>{let w=Math.sin(u*127.1+p*311.7+M*74.7)*43758.5453;return w-Math.floor(w)},g=(u+m(1))*2.6,x=(p+m(2))*2.6,y=Math.sin(g*.11)+Math.cos(x*.13+g*.05),S={i:u,j:p,x:g,z:x,a:m(3)*6.28,s:0,t:0};m(4)<.44+y*.3&&this.w.free(g,x,.4,3.3)&&!this.big.some(M=>Math.hypot(M.x-g,M.z-x)<34)&&!this.isl.some(M=>Math.hypot(M.x-g,M.z-x)<12)&&(S.s=.9+m(5)*1.3,S.t=m(6)<.82?1:2),this.c.set(d,S)}this.dirty=1}if(!this.dirty)return;this.dirty=0;let l=this.o,c=0,f=0;for(let h of this.c.values())!h.t||(h.t===1?c:f)>=this.n||(l.position.set(h.x,.02,h.z),l.rotation.y=h.a,l.scale.setScalar(h.s),l.updateMatrix(),h.t===1?this.g.setMatrixAt(c++,l.matrix):this.s.setMatrixAt(f++,l.matrix));this.g.count=c,this.s.count=f,this.g.instanceMatrix.needsUpdate=this.s.instanceMatrix.needsUpdate=!0}},Jh=class{constructor(t){let e=[],n=[],s=[],r=["#e4572e","#f3c62c","#2f6fae","#d8436a","#3f8f5f"].map(l=>P(l)),o=P("#fff6dc");for(let l=0;l<5;l++){let c=r[l],f=(h,d)=>{for(let u of h)e.push(...u),n.push(...d),s.push(l)};f([[0,1,0],[-.8,.1,0],[0,.1,.06]],c),f([[0,1,0],[0,.1,.06],[.8,.1,0]],o),f([[-.8,.1,0],[0,-.9,0],[0,.1,.06]],o),f([[0,.1,.06],[0,-.9,0],[.8,.1,0]],c);for(let h=0;h<4;h++)f([[-.12,-.95-h*.45,0],[.12,-.95-h*.45,0],[0,-1.3-h*.45,0]],h%2?o:c)}let a=new Ee;a.setAttribute("position",new fe(e,3)),a.setAttribute("c",new fe(n,3)),a.setAttribute("k",new fe(s,1)),this.c=new G,this.m=new Kt(a,new rn({side:dn,uniforms:{time:Jt.time,c:{value:this.c},hor:Jt.hor},vertexShader:"attribute vec3 c; attribute float k; uniform float time; uniform vec3 hor; varying vec3 v; varying float d; void main(){ float t = time * .5 + k * 2.1, a = k * 1.257 + .5; vec3 p = position * 2.6; if (p.y < -2.4) p.x += sin(time * 5. + p.y * 1.6 + k) * .28; float r = sin(t * 1.7) * .45, q = cos(r), s = sin(r); p.xy = vec2(p.x * q - p.y * s, p.x * s + p.y * q); vec3 o = cc + vec3(cos(a) * (70. + k * 9.) + sin(t) * 7., 34. + k * 4. + sin(t * 1.3) * 3.5, sin(a) * (70. + k * 9.) + cos(t * .8) * 5.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec4 m = viewMatrix * vec4(o + right * p.x + vec3(0., p.y, 0.), 1.); v = c; d = clamp(-m.z / 320., 0., .7); gl_Position = projectionMatrix * m; }".replace("uniform vec3 hor;","uniform vec3 cc;"),fragmentShader:`uniform vec3 hor; varying vec3 v; varying float d; void main(){ gl_FragColor = vec4(mix(v, hor, d), 1.);
#include <colorspace_fragment>
}`})),this.m.material.uniforms.cc={value:this.c},delete this.m.material.uniforms.c,this.m.frustumCulled=!1,t.add(this.m)}update(t,e){this.m.visible=Jt.night.value<.3&&!Jt.wet.value;let n=190,s=(Math.floor(t/n)+.5)*n,r=(Math.floor(e/n)+.5)*n;(Math.abs(this.c.x-t)>n*.8||Math.abs(this.c.z-e)>n*.8)&&this.c.set(s,0,r)}};var te=i=>document.querySelector(i),A0=document.documentElement.dataset.base||"./",Yi=new URLSearchParams(location.search),pd="https://belvoid.com/raipur",_i=matchMedia("(pointer: coarse)").matches||Yi.has("touch");_i&&document.body.classList.add("touch");var uf={basic:{view:230,tex:0,shadow:0,trees:34,treeNear:32,traffic:9,peds:5,pr:1,rain:200},low:{view:300,tex:128,shadow:0,trees:60,treeNear:45,traffic:14,peds:8,pr:1.25},mid:{view:440,tex:256,shadow:1024,trees:95,treeNear:70,traffic:20,peds:14,lamp:1,pr:1.5,leaf:1,shine:1,detail:1,rain:900,post:_i?0:1},high:{view:760,tex:512,shadow:2048,trees:150,treeNear:130,traffic:34,peds:26,lamp:1,pr:_i?1.75:2,leaf:1,shine:1,detail:1,rain:1800,post:2}},de={get(i,t){try{return JSON.parse(localStorage.getItem("raftaar_"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("raftaar_"+i,JSON.stringify(t))}catch{}}},se=Za[Yi.get("city")]||Za[de.get("reg","")]||Za.raipur,$0=se.id==="raipur"?"found":"found_"+se.id,Z0=se.id==="raipur"?"best":"best_"+se.id,R0=se.id==="raipur"?"day":"day_"+se.id,C0=["high","mid","low","basic"],J0=i=>C0[Math.min(3,C0.indexOf(i)+1)],$n=uf[Yi.get("q")]?Yi.get("q"):de.get("q",null);uf[$n]||($n=_i?"low":"high");de.get("run",null)===$n&&!uf[Yi.get("q")]&&($n=J0($n),de.set("q",$n)),Yi.has("test")||de.set("run",$n);var Nn={...uf[$n]};De.v=$n==="basic"?2:$n==="low"?1:0;var $r=()=>de.set("run",null);addEventListener("pagehide",$r);document.addEventListener("visibilitychange",()=>{document.hidden&&$r()});async function cM(){let i=te("#bar i"),t=document.documentElement.dataset.v,e=t?"?v="+t:"",n=["map.json","buildings.bin","roads.bin"],s=se.size.reduce((h,d)=>h+d),r=[0,0,0],o=async h=>{for(let d=0;;d++)try{return await a(h)}catch(u){if(d>3)throw u;await new Promise(p=>setTimeout(p,500*2**d))}},a=async h=>{let d=await fetch(`${A0}${se.dir}${h}${e}`);if(!d.ok)throw new Error(h+" "+d.status);let u=d.body?.getReader();if(!u)return d.arrayBuffer();let p=[],m=0;for(;;){let{done:x,value:y}=await u.read();if(x)break;p.push(y),m+=y.length,r[n.indexOf(h)]=m,i.style.width=5+80*Math.min(1,r.reduce((S,M)=>S+M)/s)+"%"}let g=new Uint8Array(m);m=0;for(let x of p)g.set(x,m),m+=x.length;return g.buffer},[l,c,f]=await Promise.all([...n.map(o),document.fonts.load('700 30px "Baloo 2"',"\u0930\u093E\u092F\u092A\u0941\u0930 A").catch(()=>{}),...["photos","leaves","clouds"].map(async(h,d)=>{if(!(d===1?!Nn.leaf:!Nn.tex))try{let u=new Image;u.src=`${A0}photo/${h}.webp${e}`,await Promise.race([u.decode(),new Promise((p,m)=>setTimeout(m,12e3))]),In[["all","leaf","sky"][d]]=u}catch{}})]);return i.style.width="88%",await new Promise(h=>setTimeout(h,30)),[JSON.parse(new TextDecoder().decode(l)),c,f]}var K0=new Uh,I0=["\u0938\u094B\u092E\u093E\u0930\u0942","\u092C\u093F\u0938\u093E\u0932\u093F\u0915","\u0926\u0941\u0932\u093E\u0930\u0940","\u092B\u0941\u0932\u0917\u091C\u0930\u093E","\u0930\u092E\u094C\u0924\u0940\u0928","\u092E\u0928\u091F\u094B\u0930\u093E","\u092E\u0902\u0917\u0932\u0942"],Ri=new Set(de.get("own",["car"])),Mi=de.get("cols",{car:"#eceae2"}),ms=de.get("ups",{}),An=de.get("mine","car"),jn=null,md,rf,of=new Bh(K0),je={a:0,p:.2,d:9},Xi=null,Wi="car",Ae,Ft=null,Zr,on=null,af,gd,j0,Q0,tg,eg,P0=0,L0=-9,Ln,Qe,Vt,Rn,yt,T,Me,Re=K0,Ue="title",$e=0,tl=0,He=0,Ja=0,Xr=1,Yn=0,Ho=0,Kn=0;var $=null,fn=null,hn=null,xd=0,si=de.get("cash",0),yi=new Set(de.get($0,[])),Oo=de.get(Z0,null),qr,Ai,Sd,lf,hM=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Kr={m:"\u092C\u0941\u0927\u093E\u0930\u0942",f:"\u0938\u0941\u0915\u0935\u093E\u0930\u094B"},an={g:"m",n:"",...de.get("hero",{})};Kr[an.g]||(an.g="m");var Jr=()=>an.n||Kr[an.g],Dn={steer:0,gas:0,brake:0,hand:!1},ii={},Fs={},el={crash(i,t){tl=Math.min(1,i*.06),Re.crash(i),t==="cow"?(Re.moo(),ue("\u0905\u0930\u0947! \u0917\u090A \u092E\u093E\u0924\u093E \u0939\u0947","Slow down for cows")):t==="vehicle"&&i>5?vd(.22+i*.02):t==="police"&&i>4?vd(.08):t==="water"&&ue("\u0906\u0918\u0942 \u0924\u0930\u093F\u092F\u093E \u0939\u0947!","Water ahead"),CM(i),$?.type==="sawari"&&$.on&&i>5&&($.fare=Math.max(10,$.fare-5)),$?.type==="rescue"&&$.i&&i>4&&($.left-=4,ue("\u0927\u0940\u0930\u0947! \u092E\u0930\u0940\u091C \u0939\u0947","-4 s"))},scare(){Math.random()<.5&&uM(["\u090F \u092D\u0907\u092F\u093E!","\u0926\u0947\u0916 \u0915\u0947 \u0917\u093E!","\u0905\u0930\u0947 \u0926\u0926\u093E!","\u0927\u0940\u0930\u0947 \u091A\u0932\u0935!"][Math.random()*4|0])},honk(i,t){t<60&&Re.horn(i.t)},siren(){ue("\u092A\u0941\u0932\u093F\u0938 \u092A\u093E\u091B\u0942 \u092A\u0930\u0947 \u0939\u0947!","Lose them or pay the challan")},edge(){ue("\u0928\u0915\u094D\u0938\u093E \u0938\u093F\u0930\u093E\u0917\u0947","The map ends here")}},cf=-99,D0=-99,$i=()=>Za[se.to];function fM(){if(Ft)return;let i=yt.sites.gateAt,t=Ti("ghadi")?.tower;if(Math.hypot(T.x-i.x,T.z-i.z)<90&&($e-cf>25&&ue(`${$i().hi} \u0915\u0947 \u0930\u0926\u094D\u0926\u093E`,`Drive through the gate to ${$i().en}`,3e3),cf=$e),!$&&!T.onFoot&&yt.sites.through(T))return wd(1);t&&Math.hypot(T.x-t[0],T.z-t[1])<70&&($e-D0>90&&Re.chime(),D0=$e)}function wd(i){if(Wo)return;Wo=!0,de.set("reg",se.to);try{Ft?sessionStorage.metro=JSON.stringify([Ft.car,Rn.name,Kn]):i&&(sessionStorage.go=JSON.stringify([T.type,T.col,Math.max(0,T.vf||0),Rn.name]))}catch{}$r(),Re.win(),te("#load p").textContent=Ft?`\u092E\u0947\u091F\u094D\u0930\u094B ${$i().hi} \u091C\u093E\u0935\u0924 \u0939\u0947\u2026 The metro is on its way to ${$i().en}`:`${$i().hi} \u091C\u093E\u0935\u0924 \u0939\u0928\u2026 On the way to ${$i().en}`,te("#load").classList.toggle("mt",!!Ft),te("#bar i").style.width="0",document.body.classList.remove("ready");let t=new URL(location.href);t.searchParams.has("city")&&t.searchParams.set("city",se.to),setTimeout(()=>{t.href===location.href?location.reload():location.replace(t.href)},350)}function vd(i){let t=Math.floor(T.heat);T.heat=Math.min(3,T.heat+i),Math.floor(T.heat)>t&&Re.tick()}var N0;function ue(i,t="",e=2300){let n=te("#toast");n.querySelector("b").textContent=i,n.querySelector("span").textContent=t,n.classList.toggle("mid",e<1e3),n.classList.add("on"),clearTimeout(N0),N0=setTimeout(()=>n.classList.remove("on"),_i?Math.min(e,1900):e)}var U0;function uM(i){let t=te("#bubble");t.textContent=i,t.classList.add("on"),clearTimeout(U0),U0=setTimeout(()=>t.classList.remove("on"),900)}function gi(i){si=Math.max(0,si+i),de.set("cash",si);let t=te("#cash");t.textContent="\u20B9"+si.toLocaleString("en-IN"),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}var Bo=te("#mini"),qt=Bo.getContext("2d"),nl=document.createElement("canvas"),Ls=420;nl.width=nl.height=De.v?640:1024;var zo=null;function ng(i,t,e,n,s,r){let o=h=>(h-e)*t,a=h=>(h-n)*t,l=h=>{let d=1e9,u=-1e9,p=1e9,m=-1e9;for(let g=0;g<h.length;g+=2)d=Math.min(d,h[g]),u=Math.max(u,h[g]),p=Math.min(p,h[g+1]),m=Math.max(m,h[g+1]);return u<e||d>s||m<n||p>r},c=[[],[],[],[],[],[]];for(let h of s-e<3e3?yt.within(e,n,s,r):yt.edges)c[Math.min(5,h.k)].push(h);i.fillStyle="#e9dcc2",i.fillRect(0,0,(s-e)*t,(r-n)*t);let f=h=>{i.beginPath();for(let d of h){for(let u=0;u<d.length;u+=2)u?i.lineTo(o(d[u]),a(d[u+1])):i.moveTo(o(d[u]),a(d[u+1]));i.closePath()}i.fill("evenodd")};for(let h of yt.green)l(h.r[0])||(i.fillStyle=["#a9c77c","#d8cf94","#ddd3a6"][h.k],f(h.r));i.fillStyle="#6fb0cf";for(let h of yt.water)l(h.r[0])||f(h.r);i.strokeStyle="#7b6d60",i.lineWidth=Math.max(1,3*t),i.setLineDash([4,3]);for(let h of yt.map.rail){i.beginPath();for(let d=0;d<h.length;d+=2)i.lineTo(o(h[d]/5),a(h[d+1]/5));i.stroke()}i.setLineDash([]),i.lineCap=i.lineJoin="round";for(let h of[0,1])for(let d of[5,4,3,2,1,0]){if(!h&&d>3&&t<.3)continue;i.beginPath();for(let p of c[d])p.trace(i,o,a);let u=[12,12,10,8,5,4.4][d]*t;h?(i.strokeStyle=d<=1?"#f2b134":d<=3?"#fff6e0":"#fbf5e8",i.lineWidth=Math.max(d>3?.5:1,u)):(i.strokeStyle="#a08a68",i.lineWidth=Math.max(d>3?.5:1,u)+(d>3?t<.3?0:1.2:1.6)),i.stroke()}}function dM(){let i=Bo.width,t=T.speed>15?.9:1.25,e=devicePixelRatio>1?1.4:1;qt.save(),qt.clearRect(0,0,i,i),qt.beginPath(),qt.arc(i/2,i/2,i/2,0,7),qt.clip(),qt.fillStyle="#cdbd9b",qt.fillRect(0,0,i,i),qt.translate(i/2,i*.62),qt.rotate(He+Math.PI);let n=t*e/1.15;qt.scale(n,n),(!zo||Math.hypot(zo[0]-T.x,zo[1]-T.z)>190)&&(zo=[T.x,T.z],ng(nl.getContext("2d"),nl.width/2/Ls,T.x-Ls,T.z-Ls,T.x+Ls,T.z+Ls)),qt.drawImage(nl,zo[0]-Ls-T.x,zo[1]-Ls-T.z,2*Ls,2*Ls);{qt.strokeStyle="#12707a",qt.lineWidth=4,qt.lineJoin="round",qt.beginPath();let o=0;for(let a of Ae.l){let l=a[0]-T.x,c=a[1]-T.z;if(Math.abs(l)>260||Math.abs(c)>260){o=0;continue}o?qt.lineTo(l,c):qt.moveTo(l,c),o=1}qt.stroke()}if(hn){qt.strokeStyle="#7a1fd0",qt.lineWidth=7,qt.lineJoin=qt.lineCap="round",qt.beginPath();for(let o of hn)qt.lineTo(o[0]-T.x,o[1]-T.z);qt.stroke()}let s=(o,a,l,c)=>{qt.fillStyle=l,qt.strokeStyle="#fff",qt.lineWidth=1.6,qt.beginPath(),qt.arc(o-T.x,a-T.z,c,0,7),qt.fill(),qt.stroke()};for(let o of yt.places)Math.hypot(o.x-T.x,o.z-T.z)<200&&s(o.x,o.z,yi.has(o.id)?"#1f8a4d":o.old?"#ffb81c":"#e4572e",5);for(let o of Ae.stn)Math.hypot(o.x-T.x,o.z-T.z)<200&&(qt.fillStyle="#12707a",qt.strokeStyle="#fff",qt.lineWidth=1.6,qt.fillRect(o.x-T.x-6,o.z-T.z-6,12,12),qt.strokeRect(o.x-T.x-6,o.z-T.z-6,12,12));for(let o of Me.cops)s(o.x,o.z,Math.floor($e*5)%2?"#e02020":"#2050e0",5);qt.restore(),qt.save();let r=Yr();if(r){let o=r.x-T.x,a=r.z-T.z,l=He+Math.PI,c=Math.cos(l),f=Math.sin(l),h=(o*c-a*f)*n,d=(o*f+a*c)*n+i*.12,u=Math.hypot(h,d),p=i/2-9;u>p&&(h*=p/u,d*=p/u),qt.fillStyle="#7a1fd0",qt.strokeStyle="#fff",qt.lineWidth=2.5,qt.beginPath(),qt.arc(i/2+h,i/2+d,7,0,7),qt.fill(),qt.stroke()}qt.translate(i/2,i*.62),qt.rotate(-(T.h-He)),qt.fillStyle="#c1121f",qt.strokeStyle="#fff",qt.lineWidth=2,qt.beginPath(),qt.moveTo(0,-10),qt.lineTo(7,8),qt.lineTo(0,4),qt.lineTo(-7,8),qt.closePath(),qt.fill(),qt.stroke(),qt.restore()}var Yr=()=>$?$.stops[$.i]:fn;function mr(){let i=Yr();hn=i?Me.route(T.x,T.z,i.x,i.z,T.y):null,xd=1.5}var Zi=i=>{let t=yt.nearest(i.rx??i.x,i.rz??i.z,80,i.id&&i.id!=="gol"?4:9)||yt.nearest(i.x,i.z,200);return{x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz,name:i.hi||"",en:i.en||"",w:t.e.w}},Ti=i=>yt.places.find(t=>t.id===i);function pM(){let i=$&&($.type==="sawari"&&!$.on||$.type==="rescue"&&!$.i||$.type==="poha")?$.stops[$.i]:null;if(T.guest&&(T.guest.visible=$?.type==="sawari"&&!!$.on),!i){Me.hail=null;return}if(Me.hail?.g!==i){let e=yt.nearest(i.x,i.z,30,5)||{dx:0,dz:1,e:{w:5}},n=(e.e.w||5)/2+.7,s=1;yt.hit(i.x+e.dz*n,i.z-e.dx*n,.4)&&(s=-1),Me.hail={g:i,k:$.i%3,c:["#e8b53a","#d9482b","#c04a8a"][$.i%3],ph:0,sv:0,jump:0,x:i.x+e.dz*n*s,z:i.z-e.dx*n*s,h:0}}let t=Me.hail;t.h=Math.atan2(T.x-t.x,T.z-t.z)}function _d(i,t){let e=null;for(let n=0;n<9;n++){let s=ig(T,i,t);if(s.len=qi(T,s),(!e||s.len<e.len)&&(e=s),s.len>60&&s.len<260)break}return e}function ig(i,t,e){for(let n=0;n<60;n++){let s=Math.random()*6.283,r=t+Math.random()*(e-t),o=yt.nearest(i.x+Math.sin(s)*r,i.z+Math.cos(s)*r,40,5);if(o&&!o.e.br&&o.e.w>4.5&&o.e.len>20)return{x:o.x,z:o.z,name:o.e.n||"",en:"",w:o.e.w}}return Zi(yt.hub)}function mM(i){if(i.id!=="gol"&&i.id!=="jai")return Zi(i);let t=null;for(let r of new Set([...yt.near(i.x,i.z,40)].map(o=>o[0])))if(!r.br&&r.len>45)for(let o of[0,1]){if(o&&r.o)continue;let a=o?0:r.N-1,l=Math.hypot(r.x[a]-i.x,r.z[a]-i.z);l<(i.id==="gol"?26:19)&&(!t||r.k*100+l<t[0])&&(t=[r.k*100+l,r,o])}if(!t)return Zi(i);let[,e,n]=t,s=Me.path(e,n?-1:1,e.len-34,0);return{x:s[0],z:s[1],e,dx:s[2],dz:s[3],w:e.w}}function xi(i,t,e){Ft=null,on&&hg();let n=i.id?mM(i):i,s=n.e,r=s.o?0:s.w/4,o=Math.atan2(n.dx,n.dz);T.enter(t||(T.onFoot?An:T.type),e||(T.onFoot?Mi[An]:T.col),n.x+n.dz*r,n.z-n.dx*r,o,0),T.heat=0,Me.cops.length=0,Me.a.length=0,Me.peds.length=0,Me.fresh=Nn.traffic,He=o;for(let a=0;a<40&&yt.update(T.x,T.z,4);a++);Ae.near(T.x,T.z,!0),gr()}var qi=(i,t)=>{let e=Me.route(i.x,i.z,t.x,t.z),n=0;if(e)for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n||Math.hypot(i.x-t.x,i.z-t.z)*1.4},hd={poha:()=>{xi(yt.hub,"bike","#e07b1a");let i=T,t=[];for(let e=0;e<5;e++){let n=null,s=1e9;for(let r=0;r<7&&s>750;r++){let o=ig(i,200,440),a=qi(i,o);a<s&&(n=o,s=a)}t.push(n),i=n}$={type:"poha",stops:t,i:0,left:14+qi(T,t[0])/7.5,sum:0,r:8,stop:4},ue("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, 5 \u0918\u0930!","Deliver before it gets cold")},race:()=>{xi(Ti(se.race[0]),...ef("car","#c5342b")),$={type:"race",stops:se.race.slice(1).map(e=>Zi(Ti(e))),i:0,t:0,r:16,go:3};let i=0,t=T;for(let e of $.stops)i+=qi(t,e),t=e;$.par=i,ue(se.raceHi,"As fast as you can",3200)},sawari:()=>{xi(Ti(se.taxi),"auto","#1f7a3d"),$={type:"sawari",stops:[_d(60,170)],i:0,n:0,sum:0,left:70,r:8,stop:3.5,on:!1},ue("\u0938\u0935\u093E\u0930\u0940 \u092C\u0907\u0920\u093E\u0930\u0935","Pick up the passenger")},daily:()=>{let i=gM(),t=Pn(i.n*7919),e=yt.places.filter(s=>!s.kind&&!s.more&&!["tanki","gudi"].includes(s.id)),n=[e[t()*e.length|0]];for(;n.length<4;){let s=n[n.length-1],r=e.filter(o=>{let a=Math.hypot(o.x-s.x,o.z-s.z);return!n.includes(o)&&a>450&&a<(se.id==="raipur"?1700:3200)});if(!r.length)break;n.push(r[t()*r.length|0])}xi(n[0],...ef("car","#2f5f9e")),$={type:"race",day:i.k,from:n[0].hi,stops:n.slice(1).map(Zi),i:0,t:0,r:16,go:3},ue("\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C",n.map(s=>s.en).join(" \u2192 "),4200)},rescue:()=>{let i=yt.places.filter(s=>{let r=Math.hypot(s.x-Ti(se.hosp).x,s.z-Ti(se.hosp).z);return r>900&&r<3200&&s.id!=="gate"}),t=i[Math.random()*i.length|0];xi(t,"ambulance","#f7f7f5");let e=_d(150,420),n=Zi(Ti(se.hosp));n.name=se.hospHi,$={type:"rescue",stops:[e,n],i:0,left:12+qi(T,e)/11,r:8,stop:4,sum:0},ue("\u092E\u0930\u0940\u091C \u0932\u093E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935",`Fetch the patient, then ${se.hospEn}`,3600)},bus:()=>{let i=se.bus;xi(Ti(i[0]),"bus","#2f8fc4"),$={type:"bus",stops:i.slice(1).map(t=>Zi(Ti(t))),i:0,sum:0,n:6,left:40,r:13,stop:3},$.left+=qi(T,$.stops[0])/8,ue("\u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u093E\u0932\u0942!",`Stop at every board, ${se.busEn}`,3600)},chase:()=>{let i=yt.places.filter(e=>e.e.k<4&&e.id!=="gate"),t=i[Math.random()*i.length|0];xi(t,...ef("car","#1f2a36")),T.heat=2,$={type:"chase",stops:[],i:0,t:0,sum:0},ue("\u092A\u0941\u0932\u093F\u0938 \u0932\u0947 \u092D\u093E\u0917\u0935!","Stay free for 90 seconds",3400)}},ef=(i,t)=>["bus","truck","auto"].includes(An)?[i,t]:[An,Mi[An]||Ne[An].cols[0]],gM=()=>{let i=new Date(Date.now()+198e5);return{n:Math.floor(i/864e5),k:i.toISOString().slice(0,10)}},Kh=de.get("coach",0),Us=0,ur=(i,t,e)=>{let n=te("#coach");n.dataset.k!==i&&(n.dataset.k=i,n.hidden=!i,n.querySelector("b").textContent=i,n.querySelector("span").textContent=t||"",document.querySelectorAll(".pulse").forEach(s=>s.classList.remove("pulse")),e&&te(e).classList.add("pulse"))};function sg(){let i=yt.places.filter(t=>!yi.has(t.id)&&!t.tag).map(t=>({p:t,d:Math.hypot(t.rx-T.x,t.rz-T.z)})).filter(t=>t.d>60).sort((t,e)=>t.d-e.d).slice(0,4).map(t=>({p:t.p,d:qi(T,Zi(t.p))})).sort((t,e)=>t.d-e.d)[0];return i?(fn={...Zi(i.p),auto:1},mr(),`${i.p.en}, ${i.d<950?Math.round(i.d/10)*10+" m":(i.d/1e3).toFixed(1)+" km"}`):""}function xM(i){if($||T.onFoot){ur("");return}if(Us+=i,Kh===0)ur(_i?"\u0930\u0947\u0938 \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935":"W \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935",_i?"Hold the green button to drive":"Hold W or the up arrow to drive","#right .go"),T.speed>6&&(Kh=1,Us=0);else if(Kh===1){if(ur(_i?"\u092A\u093F\u0902\u092F\u0930 \u0917\u094B\u0932\u093E \u0932\u093E \u0916\u093F\u0938\u0915\u093E\u0935\u0935":"A \u0905\u0909 D \u0932\u0947 \u092E\u094B\u0921\u093C\u0935",_i?"Slide the yellow circle to steer":"Steer with A and D or the arrows","#steer"),Math.abs(Dn.steer)<.25&&(Us-=i*.8),Us>.7){Kh=2,Us=0;let t=sg();ur("\u0924\u0940\u0930 \u0915\u0947 \u092A\u093E\u091B\u0942 \u091A\u0932\u0935","Next: "+t),de.set("coach",2)}}else Us>(_i?3.2:5)&&ur("")}function vM(){if(!($||!fn?.auto))if(fn=null,hn=null,yi.size<6){let i=sg();i&&setTimeout(()=>{!$&&fn?.auto&&(ur("\u0905\u092C \u0907\u0939\u093E\u0901 \u091A\u0932\u0935",i),Us=0)},3300)}else setTimeout(()=>{$||(ur("\u0905\u092C \u0924\u094B\u0930 \u092E\u0928!","Go anywhere, or pick a job from the menu","#tools [data-do=menu]"),Us=0)},3300)}var rg=0;function Os(i){ur(""),Us=0,rg=hd[i]?$e:-9,Ad.text="",Tn(),Ue="play",document.body.classList.add("play"),Re.start(),fn=null,$=null,hd[i]&&hd[i](),mr(),xr()}function fr(i,t,e,n){Re[i?"win":"lose"]();let s=$;$=null,hn=null,fn=null,Ue="over",te("#end h2").textContent=t,te("#end p").textContent=e,te("#end .again").dataset.job=s.type,Ad.text=n,Tn("end"),xr()}var Ns=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`;function _M(i){if(!$){fn&&!fn.auto&&Math.hypot(T.x-fn.x,T.z-fn.z)<18&&(ue("\u092A\u0939\u0941\u0901\u091A \u0917\u0947\u0935!",fn.en||""),fn=null,hn=null,Re.win());return}if($.type==="chase"){$.t+=i,T.heat=Math.max(T.heat,$.t>45?3:2),$.t>=90&&(T.heat=0,gi(700),fr(!0,"\u092C\u093E\u0901\u091A \u0917\u0947\u0935!","90 s, \u0907\u0928\u093E\u092E \u20B9700",`${se.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 90 \u0938\u0947\u0915\u0902\u0921 \u092C\u093E\u0901\u091A \u0915\u0947 \u092D\u093E\u0917 \u0917\u0947\u0902\u0935!`));return}let t=$.stops[$.i],e=Math.hypot(T.x-t.x,T.z-t.z),n=e<$.r+t.w*.3&&(!$.stop||T.speed<$.stop);if($.type==="race"){if($.go>0){let s=Math.ceil($.go);$.go-=i,T.vx=T.vz=0,Math.ceil($.go)!==s&&($.go>0?(ue(String(s-1),"",700),Re.tick()):(ue("\u091A\u0932\u0935!","",900),Re.win()));return}if($.t+=i,n){if($.i++,Re.win(),$.i>=$.stops.length&&$.day){let s=$.t,r=de.get(R0,{}),o=r.k!==$.day||s<r.t,a=o?s:r.t,l=o?500:200;return o&&de.set(R0,{k:$.day,t:s}),gi(l),fr(!0,"\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${Ns(s)}, \u0907\u0928\u093E\u092E \u20B9${l}. Today's best: ${Ns(a)}`,`\u0906\u091C \u0915\u0947 ${se.hi} \u0926\u0909\u0921\u093C: ${$.from} \u0932\u0947 ${t.name}, ${Ns(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}if($.i>=$.stops.length){let s=$.t,r=!Oo||s<Oo;r&&(Oo=s,de.set(Z0,s));let o=s<$.par/23?1e3:s<$.par/17?600:300;return gi(o),fr(!0,r?"\u0928\u0935\u093E \u0930\u093F\u0915\u0949\u0930\u094D\u0921!":"\u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${Ns(s)}, \u0907\u0928\u093E\u092E \u20B9${o}. Best: ${Ns(Oo)}`,`${se.raceHi}, ${Ns(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}ue(t.name,`${$.i}/${$.stops.length}  ${Ns($.t)}`),mr()}return}if($.left-=i,$.left<=0)return fr($.sum>0,"\u0938\u092E\u0947 \u0938\u093F\u0930\u093E\u0917\u0947!",$.type==="rescue"?"\u092B\u0947\u0930 \u0915\u094B\u0938\u093F\u0938 \u0915\u0930\u0935":$.type==="bus"?`${$.i} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${$.sum}`:$.type==="poha"?`${$.i}/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${$.sum}`:`${$.n} \u0938\u0935\u093E\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${$.sum}`,$.type==="rescue"?"":$.type==="bus"?`${se.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u20B9${$.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:$.type==="poha"?`${se.hi} \u092E ${$.i} \u0918\u0930 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${$.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:`${se.hi} \u092E \u0911\u091F\u094B \u091A\u0932\u093E\u090F\u0902\u0935, ${$.n} \u0938\u0935\u093E\u0930\u0940, \u20B9${$.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);if(n){if(Re.win(),$.type==="rescue"){if(!$.i)return $.i=1,$.left+=8+qi(T,$.stops[1])/12,ue("\u0905\u092C \u0905\u0938\u094D\u092A\u0924\u093E\u0932!","Gently: every crash costs time",2600),mr();let s=300+Math.round($.left)*8;return gi(s),fr(!0,"\u092E\u0930\u0940\u091C \u092C\u093E\u0901\u091A \u0917\u0947!",`\u0915\u092E\u093E\u0908 \u20B9${s}`,`${se.hi} \u092E \u090F\u092E\u094D\u092C\u0941\u0932\u0947\u0902\u0938 \u091A\u0932\u093E\u0915\u0947 \u092E\u0930\u0940\u091C \u0932\u093E \u091F\u0947\u092E \u092E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935!`)}if($.type==="bus"){let s=Math.min($.n,1+Math.random()*6|0),r=2+Math.random()*8|0,o=s*10+40;return $.sum+=o,gi(o),$.i++,$.i>=$.stops.length?fr(!0,"\u092C\u0938 \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`${$.stops.length} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${$.sum}`,`${se.hi} \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, ${se.busHi}, \u20B9${$.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`):($.n+=r-s,$.left=Math.min($.left,45)+8+qi(T,$.stops[$.i])/8,ue(t.name,`-${s} +${r}, \u20B9${o}`),mr())}if($.type==="poha"){let s=60+Math.round($.left)*4;if($.sum+=s,gi(s),$.i++,$.i>=5)return fr(!0,"\u091C\u092E\u094D\u092E\u094B \u092B\u0930\u093E \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`5/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${$.sum}`,`${se.hi} \u092E 5 \u0918\u0930 \u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${$.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);$.left+=6+qi(T,$.stops[$.i])/8.5,ue(`\u0921\u093F\u0932\u0940\u0935\u0930\u0940 ${$.i}/5`,`+\u20B9${s}`)}else if($.on)$.n++,$.sum+=$.fare,gi($.fare),ue(`\u092D\u093E\u0921\u093C\u093E \u20B9${$.fare}`,`${$.n} \u0938\u0935\u093E\u0930\u0940 \u0939\u094B\u0917\u0947`),$.on=!1,$.stops=[_d(70,200)],$.i=0,$.left+=8+$.stops[0].len/8;else{let s=yt.places.filter(l=>{let c=Math.hypot(l.x-T.x,l.z-T.z);return c>350&&c<1500&&l.id!=="gate"}),r=s[Math.random()*s.length|0]||yt.hub,o=Zi(r),a=qi(T,o);$.on=!0,$.stops=[o],$.i=0,$.fare=Math.round(20+a*.06),$.left+=a/8.5+4,$.who=I0[Math.random()*I0.length|0],ue(`${$.who}: ${r.hi} \u091A\u0932\u0935!`,`${r.en}, fare \u20B9${$.fare}`,3e3)}mr()}}function yM(){for(let i of yt.places)if(!yi.has(i.id)&&Math.min(Math.hypot(i.x-T.x,i.z-T.z),Math.hypot(i.rx-T.x,i.rz-T.z))<(i.old?20:i.kind==="big"?36:i.kind?16:34)){yi.add(i.id),de.set($0,[...yi]);let t=i.old?100:50;gi(t),Re.win(),ue(i.hi,i.old?`\u092A\u0941\u0930\u093E\u0928\u093E \u0926\u0941\u0915\u093E\u0928, ${i.old}. ${i.en}, +\u20B9${t}`:`${i.en}: ${yi.size}/${yt.places.length} \u091C\u0917\u093E \u092E\u093F\u0932\u093F\u0938, +\u20B9${t}`,3200),xr(),yi.size===yt.places.length&&ue(`\u092A\u0942\u0930\u093E ${se.hi} \u0918\u0942\u092E \u0921\u093E\u0930\u0947\u0935!`,`All ${yt.places.length} places found`,5e3),fn?.auto&&(fn.en===i.en||Math.hypot(T.x-fn.x,T.z-fn.z)<60)&&vM();break}}function Tn(i){Xi==="hero"&&i!=="hero"&&(Ed(),T.man.visible=T.onFoot),Xi==="garage"&&i!=="garage"&&(T.setVehicle(dr[0],dr[1]),T.root.visible=!dr[2],T.man.visible=dr[2]),i==="garage"&&(dr=[T.type,T.col,T.onFoot],T.root.visible=!0),Xi=i,document.body.classList.toggle("photo",i==="photo"||i==="garage"||i==="hero"),document.querySelectorAll(".panel").forEach(t=>{t.hidden=t.id!==i}),document.body.classList.toggle("paneled",!!i),!i&&Ue!=="title"?Ue="play":i&&Ue==="play"&&i!=="title"&&(Ue="pause")}var dr,il={car:0,cycle:200,bike:800,auto:1200,jeep:2500,suv:3e3,bus:5e3,truck:6e3},MM={car:"\u0915\u093E\u0930",cycle:"\u0938\u093E\u0907\u0915\u093F\u0932",jeep:"\u091C\u0940\u092A",bike:"\u092B\u091F\u092B\u091F\u0940",auto:"\u0911\u091F\u094B",suv:"\u092C\u0921\u093C\u0947 \u0917\u093E\u0921\u093C\u0940",bus:"\u092C\u0938",truck:"\u091F\u094D\u0930\u0915"},z0=Object.fromEntries(Object.entries(Ne).map(([i,t])=>[i,{top:t.top,acc:t.acc}])),hf=()=>{for(let i in il){let t=Ri.has(i)&&ms[i]||0;Ne[i].top=z0[i].top*(1+t*.06),Ne[i].acc=z0[i].acc*(1+t*.1)}};hf();var bM=i=>[...String(i||"").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .'\u200c\u200d-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("");function df(){T.setHero(an.g);for(let i of yt.homes)i.sign(i.k===an.g?Jr():Kr[i.k]);document.querySelectorAll("[data-me]").forEach(i=>{i.textContent=Jr()})}function rl(){if(te("#hname").value=an.n,te("#hname").placeholder=Kr[an.g],document.querySelectorAll("[data-do=he]").forEach(i=>i.classList.toggle("sel",i.dataset.v===an.g)),dg(),!T.onFoot){let i=T.S.hw+1,t=[1,-1].find(e=>!yt.hit(T.x+Math.cos(T.h)*i*e,T.z-Math.sin(T.h)*i*e,.4))||1;T.man.position.set(T.x+Math.cos(T.h)*i*t,T.y+.12,T.z-Math.sin(T.h)*i*t),T.man.rotation.y=T.h,T.walkMat.u.act.value.set(0,0,1),T.man.visible=!0}}function Ed(){let i=bM(te("#hname").value);i!==an.n&&(an.n=i,de.set("hero",an),df(),ol())}var og=()=>yt.homes.find(i=>i.k===an.g);function ag(){let i=og();$=null,fn=null,hn=null,document.body.classList.contains("play")||Os("free");let t=yt.nearest(i.yx,i.yz,60,5);xi({id:null,x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz},...ef("car","#eceae2")),T.h=He=Math.atan2(i.yx-T.x,i.yz-T.z),Tn()}var lg=()=>{Rn.hemi.intensity+=Rn.name==="night"?3.4:1.4,Zr.light(Rn.name==="night")};function cg(i){if(on||Ft||!i)return;T.onFoot||T.exit(),on=i;let[t,e]=Zr.open(i,i.k===an.g?Jr():Kr[i.k]);T.w=Zr,T.x=t,T.z=e,T.y=Wh,T.h=He=Math.PI,T.vx=T.vz=T.wv=T.vy=0,Yn=0,T.heat=0,Me.cops.length=0,fn=null,hn=null,lg(),Re.tick(),ue("\u092D\u0940\u0924\u0930\u0940 \u0906\u0935!","Come in. Walk up to things to use them",2600),T.step(.001,Dn,el),pf(.02,!0),gr()}function hg(){Zr.close(),T.w=yt,T.y=0,on=null,Rn.set(Rn.name,yt)}function Vo(){let i=on;hg(),T.x=i.yx,T.z=i.yz,T.vx=T.vz=T.wv=T.vy=0,T.h=He=Math.atan2(i.face[0],i.face[1]),Re.tick(),T.step(.001,Dn,el),pf(.02,!0),gr()}var SM={bed:["\u0938\u0941\u0924\u0935","Sleep till morning"],eat:["\u092B\u0930\u093E \u0916\u093E\u0935\u0935","Eat fara"],tv:["\u0930\u0947\u0921\u093F\u092F\u094B","Radio on or off"],wear:["\u0928\u093E\u0901\u0935, \u0939\u0940\u0930\u094B \u092C\u0926\u0932\u0935","Change name or hero"],door:["\u092C\u093E\u0939\u093F\u0930 \u091C\u093E\u0935\u0935","Go outside"]};function fg(i){i==="door"?Vo():i==="bed"?(document.body.classList.add("sleep"),setTimeout(()=>{on&&(pr("morning"),ol(!0),ue("\u092C\u093F\u0939\u0928\u093F\u092F\u093E \u0939\u094B\u0917\u0947!","Good morning",2600)),document.body.classList.remove("sleep")},900)):i==="eat"?(Re.win(),ue("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, \u092E\u091C\u093E \u0906 \u0917\u0947!","Hot fara. Tasty!",2600)):i==="tv"?ug():(Vo(),Tn("hero"),rl())}var ug=()=>{of.toggle(),document.querySelectorAll("[data-do=radio]").forEach(i=>i.classList.toggle("sel",of.on))},fd=!1;function wM(){let i=og();if(!i)return;let t=Math.hypot(T.x-i.yx,T.z-i.yz);if(t>40&&(fd=!1),t<28&&T.speed<7&&!fd){if(fd=!0,$)return;let e=T.heat>0;T.heat=0,Me.cops.length=0,Re.win(),ue(`\u0918\u0930 \u0906 \u0917\u0947\u0935, ${Jr()}!`,e?"Home. The police have given up":"Welcome home",3200),ol()}}var vi=de.get("code",""),sl="",ud=0,yd=()=>({n:an.n,g:an.g,c:si,own:[...Ri],ups:ms,cols:Mi});async function nf(i){let t=await fetch("/api/game-save",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}),e=await t.json().catch(()=>({}));if(!t.ok)throw Object.assign(new Error(e.error||"No answer"),{code:e.code});return e}function dg(i=""){let t=!!vi;te("#con").hidden=!t,te("#coff").hidden=t,te("#ccode").textContent=vi,te("#cmsg").textContent=i}function ol(i){if(!vi||ud&&!i)return;let t=async()=>{ud=0;let e=JSON.stringify(yd());if(!(e===sl||!vi))try{await nf({do:"put",code:vi,d:JSON.parse(e)}),sl=e}catch(n){n.code==="NO_SAVE"&&(vi="",de.set("code",""))}};if(i)return t();ud=setTimeout(t,2e4)}async function EM(i){let t=e=>dg(e);try{if(i==="cnew"){t("..."),Ed();let e=yd();vi=(await nf({do:"new",d:e})).code,sl=JSON.stringify(e),de.set("code",vi),t("\u092C\u093E\u0901\u091A \u0917\u0947! Saved. Write the code down or take a picture of it.")}else if(i==="cload"){let e=te("#cin").value.toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/(.{4})(?=.)/g,"$1-");if(e.length!==14)return t("The code has 12 letters and numbers.");t("...");let{d:n}=await nf({do:"get",code:e});vi=e,de.set("code",e),an={n:n.n,g:n.g},de.set("hero",an),si=n.c,de.set("cash",si),Ri.clear();for(let s of n.own)Ri.add(s);de.set("own",[...Ri]);for(let s in ms)delete ms[s];Object.assign(ms,n.ups),de.set("ups",ms),Object.assign(Mi,n.cols),de.set("cols",Mi),Ri.has(An)||(An="car",de.set("mine",An)),hf(),sl=JSON.stringify(yd()),df(),rl(),xr(),t(`Welcome back, ${Jr()}!`)}else i==="cdel"?(t("..."),await nf({do:"del",code:vi}),vi="",sl="",de.set("code",""),t("\u092E\u0947\u091F\u093E \u0917\u0947. The online copy is deleted. The game on this phone stays.")):i==="ccopy"&&(await navigator.clipboard.writeText(vi),t("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947. Copied."))}catch(e){t(e.code==="NO_SAVE"?"No game has this code.":"\u0928\u0907 \u0939\u094B\u0907\u0938\u0964 It did not work. Try again in a while.")}}var Fo=(i,t,e,n)=>`<button data-do="${i}" data-v="${t}"><b></b><small></small></button>`.replace("<b></b>",`<b>${e}</b>`).replace("<small></small>",`<small>${n}</small>`),F0="";function gr(){let i=Ae.stn,t="";if(Ft){let e=Ft.t,n=Ft.on&&e.wait<=0&&e.i<0,s=n?$i():i[Ft.on?e.wait>0?e.here:e.i:Ft.i];t=Ft.on?`<p><b>${e.wait>0?"\u091F\u0947\u0938\u0928":"\u0905\u0917\u0932\u093E \u091F\u0947\u0938\u0928"}: ${s.hi}</b><small>${e.wait>0?"Now at":"Next stop"}: ${s.en}</small></p>`+(n?"":Ft.out?"<p><small>\u0924\u0948\u0902 \u0907\u0939\u093E\u0902 \u0909\u0924\u0930\u092C\u0947. You get down here</small></p>":Fo("mx","","\u0907\u0939\u093E\u0902 \u0909\u0924\u0930\u0935","Get down here")):"<p><b>\u092E\u0947\u091F\u094D\u0930\u094B \u0906\u0935\u0924 \u0939\u0947\u2026</b><small>Your train is coming</small></p>"+Fo("mx","","\u0932\u0939\u0941\u091F\u0935","Go back")}else if(on){let e=Zr.near(T);t=e?Fo("use",e,...SM[e]):""}else if(Ue==="play"&&!$&&T.speed<5&&T.y<3){let e=yt.homes.find(s=>Math.hypot(s.yx-T.x,s.yz-T.z)<28),n=e?-1:Ae.close(T.x,T.z,24);e&&(t=`<p><b>${hM(e.k===an.g?Jr():Kr[e.k])} \u0915\u0947 \u0918\u0930</b><small>A made-up house</small></p>`+Fo("in",e.id,"\u092D\u0940\u0924\u0930\u0940 \u091C\u093E\u0935\u0935","Go inside")),n>=0&&(t=`<p><b>${i[n].hi} \u092E\u0947\u091F\u094D\u0930\u094B</b><small>Imagined, no metro runs here yet</small></p>`+(i[n+1]?Fo("mb",1,i[i.length-1].hi+" \u0921\u0939\u0930","Towards "+i[i.length-1].en):"")+Fo("mb",-1,$i().hi+" \u0921\u0939\u0930","Towards "+$i().en))}t!==F0&&(F0=t,te("#metro").innerHTML=t,te("#metro").hidden=!t),document.body.classList.toggle("riding",!!Ft),document.body.classList.toggle("inside",!!on)}function pg(i){let t=Ae.close(T.x,T.z,40);if(t<0||Ft)return;let e=T.onFoot&&T.left;Ft={i:t,dir:i,on:!1,out:!1,n:0,car:e?[e.t,e.c]:T.onFoot?["car",Mi.car]:[T.type,T.col],t:Ae.call(t,i)},fn=null,hn=null,T.heat=0,Me.cops.length=0,T.onFoot=!0,T.left=null,T.root.visible=!1,T.slip=0,T.vx=T.vz=T.wv=0,[T.x,T.y,T.z]=Ae.stand(t,i),Yn=0,ue(`${Ae.stn[t].hi} \u092E\u0947\u091F\u094D\u0930\u094B`,"An imagined line. No metro runs here yet",3600),gr()}function ff(i){let t=Ae.stn[i],e=Ft.car,n=yt.nearest(t.x,t.z,60,5)||yt.nearest(t.x,t.z,200);xi({id:null,x:n.x,z:n.z,e:n.e,dx:n.dx,dz:n.dz},...e),ue(`${t.hi} \u091F\u0947\u0938\u0928`,`${t.en}. Your vehicle is here`,2600),xr()}var O0=()=>{Ft&&ff(Ft.on?Ft.t.here>=0&&Ft.t.wait>0?Ft.t.here:Math.max(0,Ft.t.i):Ft.i)};function Td(){Ft.on?Ft.t.wait>0?ff(Ft.t.here):Ft.t.i>=0&&(Ft.out=!0,gr()):ff(Ft.i)}function mg(i){let t=Ft.t;if(!Ft.on){let[n,s,r]=Ae.stand(Ft.i,Ft.dir),o=Ae.stn[Ft.i].m;T.x=n,T.y=s,T.z=r,T.h=Math.atan2(-o[3]*Ft.dir,o[2]*Ft.dir),T.man.visible=!0,T.man.position.set(n,s,r),T.man.rotation.y=T.h,T.walkMat.u.act.value.set(0,0,1),t.here===Ft.i&&t.wait>0&&(Ft.n+=i,Ft.n>1.3&&(Ft.on=!0,Ft.at=t.here,t.wait=1.6,T.man.visible=!1,Re.ding()));return}if(t.i<0&&t.s<Ae.edge)return wd();let e=Ae.pos(t);if(T.x=e[0],T.y=e[1],T.z=e[2],T.h=e[3],T.vx=Math.sin(T.h)*t.v,T.vz=Math.cos(T.h)*t.v,t.wait>0&&t.here!==Ft.at&&(Ft.at=t.here,Ft.n=0,Re.ding(),ue(Ae.stn[t.here].hi,Ae.stn[t.here].en)),t.wait>0){Ft.n+=i;let n=t.here+Ft.dir>=Ae.stn.length;(Ft.out||n)&&Ft.n>1.2&&ff(t.here)}}function gg(i){Ho>0?Ho-=i:Yn+=(0-Yn)*Math.min(1,i*3);let t=Ae.stn[Ft.i].m,e=Vt.aspect<.8;if(Ft.on)if(Kn===2){let s=Ae.pos(Ft.t,29);Vt.position.set(s[0],s[1]+2.7,s[2]),Vt.lookAt(s[0]+Math.sin(s[3]+Yn)*20,s[1]+1.4,s[2]+Math.cos(s[3]+Yn)*20),He=s[3]}else{let s=T.h+Yn+(Kn?1.75:.32),r=(Kn?30:46)*(e?1.25:1);Vt.position.set(T.x-Math.sin(s)*r,T.y+(Kn?8:13),T.z-Math.cos(s)*r),Vt.lookAt(T.x+Math.sin(T.h)*(Kn?0:12),T.y+1,T.z+Math.cos(T.h)*(Kn?0:12)),He=ni(s-(Kn?0:.32))}else{let s=Ft.dir,r=Math.atan2(t[2]*s,t[3]*s)+Yn,o=e?7:5.5;Vt.position.set(T.x+Math.sin(r)*o,T.y+2.1,T.z+Math.cos(r)*o),Vt.lookAt(T.x-Math.sin(r)*6-Math.sin(T.h)*-.9,T.y+1.3,T.z-Math.cos(r)*6-Math.cos(T.h)*-.9),He=r+Math.PI}let n=e?72:60;Math.abs(Vt.fov-n)>.1&&(Vt.fov=n,Vt.updateProjectionMatrix())}function xg(){$&&($=null),document.body.classList.contains("play")||Os("free");let i=0;Ae.stn.forEach((n,s)=>{Math.hypot(n.x-T.x,n.z-T.z)<Math.hypot(Ae.stn[i].x-T.x,Ae.stn[i].z-T.z)&&(i=s)});let t=Ae.stn[i],e=yt.nearest(t.x,t.z,60,5);xi({id:null,x:e.x,z:e.z,e:e.e,dx:e.dx,dz:e.dz}),T.h=He=Math.atan2(t.m[0]-T.x,t.m[1]-T.z),Tn(),gr()}function ko(i=An){Wi=i;let t=Ri.has(i),e=Mi[i]||Ne[i].cols[0],n=ms[i]||0,s=te("#gar");T.setVehicle(i,e);let r=o=>{let a=document.createElement("div");return a.innerHTML=o,a};s.replaceChildren(r(`<div class="tabs">${Object.keys(il).map(o=>`<button data-do="gt" data-v="${o}" class="${o===i?"sel":""}">${MM[o]}${Ri.has(o)?"":`<small>\u20B9${il[o].toLocaleString("en-IN")}</small>`}</button>`).join("")}</div>`),r(`<div class="sw">${Ne[i].cols.concat(["#c21f7a","#0f8f86","#f2c313"]).filter((o,a,l)=>l.indexOf(o)===a).map(o=>`<button data-do="gc" data-v="${o}" aria-label="\u0930\u0902\u0917 ${o}" style="background:${o}" class="${o===e?"sel":""}"></button>`).join("")}</div>`),r(`<p class="fine">Top speed ${Math.round(Ne[i].top*3.6)} km/h. \u0907\u0902\u091C\u0928 ${n}/3. \u0924\u094B\u0930 \u0924\u0940\u0930 \u20B9${si.toLocaleString("en-IN")}</p>`),r(t?`<div class="two"><button data-do="gu" ${n>2?"disabled":""}>${n>2?"\u0907\u0902\u091C\u0928 \u092A\u0942\u0930\u093E":`\u0907\u0902\u091C\u0928 \u092C\u0922\u093C\u093E\u0935\u0935 \u20B9${600*(n+1)}`}</button><button class="main" data-do="gs">\u090F\u0932\u093E \u091A\u0932\u093E\u0935\u0935</button></div>`:`<button class="main" data-do="gb">\u092C\u093F\u0938\u093E\u0935\u0935 \u20B9${il[i].toLocaleString("en-IN")}</button>`))}var B0=i=>si<i?(ue("\u092A\u0907\u0938\u093E \u0915\u092E\u0924\u0940 \u0939\u0947",`\u20B9${i-si} more needed`),!1):(gi(-i),Re.win(),!0),k0={gt:i=>ko(i),gc:i=>{Mi[Wi]=i,Ri.has(Wi)&&de.set("cols",Mi),ko(Wi)},gb:()=>{B0(il[Wi])&&(Ri.add(Wi),de.set("own",[...Ri]),de.set("cols",Mi),hf(),ko(Wi))},gu:()=>{let i=ms[Wi]||0;i<3&&B0(600*(i+1))&&(ms[Wi]=i+1,de.set("ups",ms),hf(),ko(Wi))},gs:()=>{An=Wi,de.set("mine",An),dr=[An,Mi[An]||Ne[An].cols[0],!1];let i=T.onFoot,t=T.x,e=T.z,n=T.h,s=T.y;Tn(),(i||Ue==="play")&&T.enter(dr[0],dr[1],t,e,n,s),document.body.classList.contains("play")||Os("free")}};async function TM(){Rd();let i=te("#view"),t=Math.min(1,1600/Math.max(i.width,i.height)),e=document.createElement("canvas");e.width=i.width*t,e.height=i.height*t;let n=e.getContext("2d");n.drawImage(i,0,0,e.width,e.height);let s=Math.min(e.width,e.height*1.2)/100,r=13*s;n.fillStyle="#c1272d",n.fillRect(0,e.height-r,e.width,r),n.fillStyle="#fff",n.textBaseline="middle",n.font=`700 ${8*s}px ${cn}`,n.fillText("\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E",4*s,e.height-r*.47),n.textAlign="right",n.font=`600 ${4.4*s}px ${cn}`,n.fillText(pd.replace("https://",""),e.width-4*s,e.height-r*.47),n.font=`600 ${2.2*s}px ${cn}`,n.fillStyle="#ffffffc8",n.fillText("Map \xA9 OpenStreetMap contributors",e.width-2*s,e.height-r-2.4*s);let o=await new Promise(c=>e.toBlob(c,"image/jpeg",.9)),a=new File([o],"raipuriha.jpg",{type:"image/jpeg"});if(Re.tick(),_i&&navigator.canShare?.({files:[a]}))try{await navigator.share({files:[a],text:`\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: ${pd}`});return}catch(c){if(c.name==="AbortError")return}let l=document.createElement("a");l.href=URL.createObjectURL(o),l.download=a.name,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),ue("\u092B\u094B\u091F\u094B \u092C\u0928 \u0917\u0947!","Saved to your downloads")}var Ad={text:""};function vg(){return`${Ad.text||`${se.hi} \u092E ${yi.size}/${yt.places.length} \u091C\u0917\u093E \u0916\u094B\u091C \u0921\u093E\u0930\u0947\u0902\u0935, \u20B9${si} \u0915\u092E\u093E\u090F\u0902\u0935!`}
\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: \u0905\u092A\u0928 \u0930\u0907\u092A\u0941\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u091A\u0932\u093E\u0935\u0935, \u092B\u094D\u0930\u0940 \u092E: ${pd}`}function Go(){let i=te("#mapbox"),t=te("#mapc"),e=Math.max((i.clientHeight||innerHeight*.6)/(2*yt.hz),i.clientWidth/(2*yt.hx),.13),n=2*yt.hz*e,s=Math.min(2,devicePixelRatio||1,Math.sqrt((De.v?5e6:14e6)/(4*yt.hx*yt.hz*e*e)));t.width=2*yt.hx*e*s,t.height=n*s,t.style.width=2*yt.hx*e+"px",t.style.height=n+"px";let r=t.getContext("2d");r.scale(s,s),ng(r,e,-yt.hx,-yt.hz,yt.hx,yt.hz);let o=f=>(f+yt.hx)*e,a=f=>(f+yt.hz)*e,l=Yr()&&Me.route(T.x,T.z,Yr().x,Yr().z);if(l){r.strokeStyle="#7a1fd0",r.lineWidth=4,r.beginPath();for(let f of l)r.lineTo(o(f[0]),a(f[1]));r.stroke()}r.strokeStyle="#12707a",r.lineWidth=3.5,r.beginPath();for(let f of Ae.l)r.lineTo(o(f[0]),a(f[1]));r.stroke(),r.textAlign="center",r.lineJoin="round";for(let f of Ae.stn){let h=o(f.m[0]),d=a(f.m[1]);r.fillStyle="#12707a",r.strokeStyle="#fff",r.lineWidth=2,r.fillRect(h-8,d-8,16,16),r.strokeRect(h-8,d-8,16,16),r.fillStyle="#fff",r.font=`700 12px ${cn}`,r.fillText("M",h,d+4.5)}let c=[];for(let f of yt.places){r.fillStyle=yi.has(f.id)?"#1f8a4d":f.old?"#ffb81c":"#e4572e",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.arc(o(f.x),a(f.z),5,0,7),r.fill(),r.stroke(),f.id==="gate"&&(r.fillStyle="#0b5a3c",r.fillRect(o(f.x)-11,a(f.z)-8,22,16),r.strokeRect(o(f.x)-11,a(f.z)-8,22,16)),r.font=`700 13px ${cn}`;let h=r.measureText(f.hi).width,d=[[0,-9],[0,19],[h/2+9,5],[-h/2-9,5],[0,-23],[0,32]].map(([m,g])=>[o(f.x)+m,a(f.z)+g]).find(([m,g])=>!c.some(x=>Math.abs(x[0]-m)<(x[2]+h)/2+3&&Math.abs(x[1]-g)<14));if(!d)continue;let[u,p]=d;c.push([u,p,h]),r.lineWidth=4,r.strokeStyle="#fffaf0",r.strokeText(f.hi,u,p),r.fillStyle="#2b1a10",r.fillText(f.hi,u,p)}for(let f of yt.homes){let h=o(f.x),d=a(f.z);r.fillStyle=f.k==="m"?"#1f6fae":"#c21f7a",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(h-10,d-1),r.lineTo(h,d-11),r.lineTo(h+10,d-1),r.lineTo(h+7,d-1),r.lineTo(h+7,d+8),r.lineTo(h-7,d+8),r.lineTo(h-7,d-1),r.closePath(),r.fill(),r.stroke(),r.font=`700 13px ${cn}`,r.lineWidth=4,r.strokeStyle="#fffaf0";let u=(f.k===an.g?Jr():Kr[f.k])+" \u0915\u0947 \u0918\u0930";r.strokeText(u,h,d+22),r.fillStyle="#2b1a10",r.fillText(u,h,d+22)}r.save(),r.translate(o(T.x),a(T.z)),r.rotate(Math.PI-T.h),r.fillStyle="#c1121f",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-12),r.lineTo(8,9),r.lineTo(0,5),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore(),i.scrollLeft=o(T.x)-i.clientWidth/2,i.scrollTop=a(T.z)-i.clientHeight/2,te("#mapgo").hidden=!0,t.onclick=f=>{let h=t.getBoundingClientRect(),d=(f.clientX-h.left)/e-yt.hx,u=(f.clientY-h.top)/e-yt.hz,p=Ae.stn.find(x=>Math.hypot(x.m[0]-d,x.m[1]-u)*e<10)||yt.places.find(x=>Math.hypot(x.x-d,x.z-u)*e<20),m=p||yt.nearest(d,u,160,5);if(!m)return;let g=p?Zi(p):{x:m.x,z:m.z,e:m.e,dx:m.dx,dz:m.dz,w:m.e.w,name:m.e.n,en:m.e.n};Go.t=g,te("#mapgo").hidden=!1,te("#mapgo b").textContent=p?p.hi+(p.m?" \u092E\u0947\u091F\u094D\u0930\u094B":""):m.e.n||"\u090F \u0938\u0921\u093C\u0915"}}document.addEventListener("click",i=>{let t=i.target.closest("[data-do]");if(!t)return;let e=t.dataset.do;if(Re.start(),e==="job")Y0(),Os(t.dataset.job);else if(e==="free")Y0(),Os("free");else if(e==="menu")$=null,hn=null,Tn("menu"),xr();else if(e==="close")Ue==="over"&&(Ue="pause"),Tn();else if(e==="map")Tn("map"),Go();else if(e==="time"){let n=(hr.indexOf(Rn.name)+1)%hr.length;pr(hr[n])}else e==="cam"?Kn=(Kn+1)%3:e==="horn"?yg():e==="exit"?Mg():e==="mute"?(Re.mute(Re.on),t.classList.toggle("off",!Re.on)):k0[e]?k0[e](t.dataset.v):e==="garage"?(O0(),on&&Vo(),$=null,hn=null,Tn("garage"),ko(T.onFoot||!Ri.has(T.type)?An:T.type)):e==="travel"?wd():e==="hero"?(O0(),on&&Vo(),Tn("hero"),rl()):e==="he"?(Ed(),an.g=t.dataset.v,de.set("hero",an),df(),rl(),ol()):e==="home"?ag():e==="metro"?xg():e==="mb"?pg(+t.dataset.v):e==="in"?cg(yt.homes.find(n=>n.id===t.dataset.v)):e==="use"?on&&fg(t.dataset.v):e==="mx"?Td():/^c(new|load|del|copy)$/.test(e)?EM(e):e==="photo"?_g():e==="snap"?TM():e==="radio"?ug():e==="gps"?($=null,fn=Go.t,Tn(),mr()):e==="jump"?($=null,fn=null,hn=null,xi(Go.t),Tn()):e==="copy"?navigator.clipboard?.writeText(vg()).then(()=>ue("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947","Paste it anywhere")).catch(()=>{}):e==="q"?(de.set("q",t.dataset.q),$r(),location.reload()):e==="reload"&&($r(),location.reload())});document.querySelectorAll(".wa").forEach(i=>i.addEventListener("click",()=>{i.href="https://wa.me/?text="+encodeURIComponent(vg())}));function _g(){je={a:T.h+2.5,p:.16,d:Ft?.on?34:T.onFoot?4:T.S.cd*1.15},Tn("photo")}function yg(){Re.horn(T.type);for(let i of Me.peds)Math.hypot(i.x-T.x,i.z-T.z)<14&&i.jump<=0&&(i.v=2.6)}function Mg(){if(Ft)return Td();if(on)return Vo();if(T.onFoot){let i=null,t=(e,n)=>{e<4.6&&(!i||e<i[0])&&(i=[e,n])};T.left&&t(Math.hypot(T.left.x-T.x,T.left.z-T.z)-1,()=>T.enter(T.left.t,T.left.c,T.left.x,T.left.z,T.left.h,T.left.y));for(let e of Me.a)t(Math.hypot(e.x-T.x,e.z-T.z)-1,()=>{Me.a.splice(Me.a.indexOf(e),1),T.enter(e.t,e.c,e.x,e.z,e.h,e.y),vd(.3)});for(let e of yt.chunks.values())if(Math.hypot(e.cx-T.x,e.cz-T.z)<190)for(let n of e.items)Ne[n.t]&&!n.gone&&t(Math.hypot(n.x-T.x,n.z-T.z),()=>{n.gone=!0;let s=n.solid;s&&(s[2]=-9),T.enter(n.t,n.c,n.x,n.z,n.a,0)});i?(i[1](),ue(Ne[T.type].n,""),T.left&&(T.left=null)):ue("\u0924\u0940\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u0928\u0907 \u0939\u0947","Walk up to any vehicle")}else T.speed<5?(T.exit(),ue("\u0930\u0947\u0902\u0917\u0924 \u091A\u0932\u0935","Walk up to any vehicle to take it")):ue("\u092A\u0939\u093F\u0932\u0940 \u0930\u0941\u0915\u0935","Stop first")}var zs;function pr(i){Nn.lamp&&!zs&&(zs=new Ca(16769712,0,48,.62,.7,1.1),Qe.add(zs,zs.target)),zs&&(zs.intensity=i==="night"?46:0);let t=Rn.set(i,yt);on&&lg(),Rn.env&&(T.mat.envMap=Rn.env,T.mat.needsUpdate=!0),yt.waterLite&&yt.waterLite.color.set(i==="night"?"#14263a":i==="rain"?"#5b757c":"#3f7f8c"),(Ue==="play"||Xi==="photo")&&ue(t,""),bd=0}addEventListener("keydown",i=>{if(i.repeat||i.target.tagName==="INPUT")return;let t=i.code;ii[t]=1,Ue==="play"?(t==="KeyH"&&yg(),(t==="KeyF"||t==="Enter")&&Mg(),t==="KeyC"&&(Kn=(Kn+1)%3),t==="KeyT"&&pr(hr[(hr.indexOf(Rn.name)+1)%hr.length]),t==="KeyM"&&(Tn("map"),Go()),(t==="Escape"||t==="KeyP")&&Tn("menu"),/Arrow|Space/.test(t)&&i.preventDefault()):(t==="Escape"||t==="KeyM")&&Ue==="pause"&&Tn(),t==="KeyN"&&of.toggle(),t==="KeyG"&&Ue==="play"&&_g()});addEventListener("keyup",i=>{delete ii[i.code]});addEventListener("blur",()=>{for(let i in ii)delete ii[i];for(let i in Fs)Fs[i]=0});document.querySelectorAll("[data-hold]").forEach(i=>{let t=i.dataset.hold,e=n=>s=>{if(s.preventDefault(),Fs[t]=n,i.classList.toggle("dn",!!n),n&&i.setPointerCapture)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0))});{let i=te("#steer"),t=i.querySelector("i"),e=null,n=r=>{let o=i.getBoundingClientRect(),a=We(((r.clientX-o.left)/o.width-.5)*2.5,-1,1);Fs.st=-Math.sign(a)*Math.abs(a)**1.25,t.style.transform=`translateX(${a*o.width*.32}px)`},s=()=>{e=null,Fs.st=0,t.style.transform=""};i.addEventListener("pointerdown",r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}n(r)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&n(r)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,s)}{let i=te("#view"),t=new Map,e=n=>{let s=t.get(n.pointerId);if(!(!s||Xi!=="photo")){if(t.size>1){let r=[...t].find(([l])=>l!==n.pointerId)[1],o=Math.hypot(s[0]-r[0],s[1]-r[1]),a=Math.hypot(n.clientX-r[0],n.clientY-r[1]);je.d=We(je.d*o/(a||1),2.5,40)}else je.a-=(n.clientX-s[0])*.007,je.p=We(je.p+(n.clientY-s[1])*.005,-.05,1.3);s[0]=n.clientX,s[1]=n.clientY}};i.addEventListener("pointerdown",n=>t.set(n.pointerId,[n.clientX,n.clientY])),addEventListener("pointermove",e);for(let n of["pointerup","pointercancel"])addEventListener(n,s=>t.delete(s.pointerId));addEventListener("wheel",n=>{Xi==="photo"&&(je.d=We(je.d*(1+n.deltaY*.001),2.5,40))},{passive:!0})}{let i=te("#view"),t=null,e=0;i.addEventListener("pointerdown",n=>{t=n.pointerId,e=n.clientX}),addEventListener("pointermove",n=>{n.pointerId===t&&(Yn-=(n.clientX-e)*.006,e=n.clientX,Ho=1.6)}),addEventListener("pointerup",n=>{n.pointerId===t&&(t=null)})}document.addEventListener("contextmenu",i=>{Ue==="play"&&i.preventDefault()});function AM(){let i=ii.ArrowLeft||ii.KeyA,t=ii.ArrowRight||ii.KeyD,e=(i?1:0)-(t?1:0)||Fs.st||0,n=navigator.getGamepads?.()[0];Dn.gas=ii.ArrowUp||ii.KeyW||Fs.gas?1:0,Dn.brake=ii.ArrowDown||ii.KeyS||Fs.brake?1:0,Dn.hand=!!(ii.Space||Fs.hand),n&&(Math.abs(n.axes[0])>.12&&(e=-n.axes[0]),Dn.gas=Math.max(Dn.gas,n.buttons[7]?.value||0),Dn.brake=Math.max(Dn.brake,n.buttons[6]?.value||0),Dn.hand||=!!n.buttons[0]?.pressed),Dn.steer=e}function RM(){let i=(e,n,s,r)=>{let o=new Ee;o.setAttribute("position",new Ve(new Float32Array(e*3).fill(-99),3));let a=document.createElement("canvas");a.width=a.height=32;let l=a.getContext("2d"),c=l.createRadialGradient(16,16,0,16,16,16);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,32);let f=new Cr(o,new qs({map:new Qn(a),color:n,size:s,transparent:!0,depthWrite:!1,opacity:r?1:.34,blending:r?Bi:Qs}));return f.frustumCulled=!1,Qe.add(f),{p:f,n:e,i:0,v:new Float32Array(e*3),life:new Float32Array(e),up:r?-12:1.2}};Sd=i(40,16760928,.28,!0),lf=i(70,14207150,2.4,!1),qr=new Kt(new ga(1,1,1,28,1,!0).translate(0,.5,0),new rn({transparent:!0,depthWrite:!1,side:dn,blending:Bi,uniforms:{time:Jt.time},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float time; varying vec2 u; void main(){ float a = pow(1. - u.y, 2.2) * (.55 + .25 * sin(u.y * 26. - time * 6.)); gl_FragColor = vec4(1., .62, .08, a * .8); }"})),qr.visible=!1,qr.renderOrder=3,Qe.add(qr);let t=new $s;t.moveTo(0,1.1),t.lineTo(.75,-.1),t.lineTo(.28,-.1),t.lineTo(.28,-.9),t.lineTo(-.28,-.9),t.lineTo(-.28,-.1),t.lineTo(-.75,-.1),Ai=new Kt(new Pr(t,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).rotateX(Math.PI/2).translate(0,.08,0),new Ce({color:16753951,emissive:16742912,emissiveIntensity:.45,fog:!1})),Ai.scale.setScalar(.62),Ai.rotation.order="YXZ",Ai.rotation.x=-.75,Ai.visible=!1,Qe.add(Ai)}function Md(i,t,e,n,s,r,o,a){let l=i.i=(i.i+1)%i.n;i.p.geometry.attributes.position.setXYZ(l,t,e,n),i.v.set([s,r,o],l*3),i.life[l]=a}function CM(i){for(let t=0;t<Math.min(16,i*1.5);t++)Md(Sd,T.x+Math.sin(T.h)*T.S.hl,T.y+.6,T.z+Math.cos(T.h)*T.S.hl,(Math.random()-.5)*9,Math.random()*6,(Math.random()-.5)*9,.5)}function IM(i){for(let t of[Sd,lf]){let e=t.p.geometry.attributes.position;for(let n=0;n<t.n;n++)t.life[n]>0&&(t.life[n]-=i,t.v[n*3+1]+=t.up*i,e.setXYZ(n,e.getX(n)+t.v[n*3]*i,e.getY(n)+t.v[n*3+1]*i,e.getZ(n)+t.v[n*3+2]*i),t.life[n]<=0&&e.setY(n,-99));e.needsUpdate=!0}}var H0=new G,jh=new G;function pf(i,t){let e=T.S,n=T.onFoot,s=T.vf<-1.5&&!n,r=T.h,o=Math.min(1,i*(n?5:3.2+T.speed*.07));t&&(o=1),Ho>0?Ho-=i:Yn+=(0-Yn)*Math.min(1,i*4),He=ni(He+ni(r-He)*o);let a=He+Yn+(s&&Ho<=0&&T.vf<-5,0),l=T.speed,c=Kn,f=(n?4.2:c===1?e.cd*1.6:e.cd)+l*.035,h=n?2.3:c===1?e.ch*2.6+1.6:e.ch*1.15+.95,d=n?1.55:e.ch*.95;Ja+=(T.y-Ja)*(t?1:Math.min(1,i*7));let u=Vt.aspect<.8,p=f*(u?1.25:1);if(c===2&&!n)Vt.position.set(T.x+Math.sin(T.h)*(e.hl*.35),T.y+e.ch*.98+.1,T.z+Math.cos(T.h)*e.hl*.35),jh.set(T.x+Math.sin(T.h+Yn)*20,T.y+e.ch*.9,T.z+Math.cos(T.h+Yn)*20),Vt.lookAt(jh);else{jh.set(T.x+Math.sin(a)*(n?0:1.6),Ja+d,T.z+Math.cos(a)*(n?0:1.6));let g=1;for(let x=1;x<=8;x++){let y=x/8,S=T.x-Math.sin(a)*p*y,M=T.z-Math.cos(a)*p*y,w=T.w.hit(S,M,.35,Ja+d+(h-d)*y);if(w&&!w[3]&&w[2]>.02){let b=y-.125;g=Math.max(.22,b);break}}Xr+=(g-Xr)*(t?1:Math.min(1,i*(g<Xr?14:2.5))),H0.set(T.x-Math.sin(a)*p*Xr,Ja+d+(h-d)*Xr+(1-Xr)*1.2,T.z-Math.cos(a)*p*Xr),Vt.position.copy(H0),Vt.lookAt(jh)}tl>.01&&(Vt.position.x+=(Math.random()-.5)*tl*.3,Vt.position.y+=(Math.random()-.5)*tl*.3,tl*=Math.exp(-7*i));let m=(u?72:58)+Math.min(16,l*.42);Math.abs(m-Vt.fov)>.1&&(Vt.fov+=(m-Vt.fov)*Math.min(1,i*4),Vt.updateProjectionMatrix())}var Qh=20,bd=0,Ds=0,Ka=0,G0="";function xr(){te("#cash").textContent="\u20B9"+si.toLocaleString("en-IN"),te("#found").textContent=`${yi.size}/${yt.places.length}`;let i=Math.floor(T.heat+.02);document.querySelectorAll("#heat i").forEach((a,l)=>a.classList.toggle("on",l<i)),te("#kmh").textContent=Math.round(T.speed*3.6*(T.onFoot&&!Ft?.4:1));let t=te("#job");if(t.hidden=!$,$){let a=$.type==="chase"?Math.ceil(90-$.t)+"s":$.type==="race"?Ns($.t):Math.max(0,Math.ceil($.left))+"s",l=$.stops[$.i],c=l?Math.round(Math.hypot(l.x-T.x,l.z-T.z)/10)*10:0;t.querySelector("b").textContent=a,t.classList.toggle("hot",$.left<10),t.querySelector("span").textContent=$.type==="chase"?"\u092D\u093E\u0917\u0935!":$.type==="rescue"?`${$.i?"\u0905\u0938\u094D\u092A\u0924\u093E\u0932":"\u092E\u0930\u0940\u091C"}, ${c} m`:$.type==="bus"?`${l.name}, ${c} m`:$.type==="poha"?`\u092B\u0930\u093E-\u091A\u0940\u0932\u093E ${$.i+1}/5, ${c} m`:$.type==="race"?`${l?.name}, ${c} m`:$.on?`${l?.name}, ${c} m`:`\u0938\u0935\u093E\u0930\u0940 ${c} m`}let e=T.road&&T.road.d<14?T.road.e.n:"",n=/cho?wk/i.test(e)?"":e,s=260,r=null;for(let a of yt.places){let l=Math.hypot(a.x-T.x,a.z-T.z);l<s&&(s=l,r=a)}let o=r?r.hi+(n&&n!==r.en?" \xB7 "+n:""):n||se.hi;o!==G0&&(te("#road").textContent=G0=o)}function bg(i){$e+=i,Jt.time.value=$e,of.update(),rf.update(i),Ae.update(Ue==="pause"?0:i,Ue==="title"?Vt.position:T),Ds%10===5&&Ae.near(Ue==="title"?Vt.position.x:T.x,Ue==="title"?Vt.position.z:T.z),af.update($e);{let n=Ue==="play"&&!Ft&&!on?rf.push(T):0;n&&el.crash(n,"train")}if(yt.waterMat.uniforms.time.value=$e,Ue==="play"){AM(),$?.go>0&&(Dn.gas=Dn.brake=0);let n=Math.ceil(i/.02);if(Ft)mg(i);else for(let s=0;s<n;s++)T.step(i/n*(on?.72:1),Dn,el);if(af.jumped(T)&&!T.onFoot&&T.speed>2.5&&T.type!=="ambulance"&&!(T.heat>0)&&!["race","chase"].includes($?.type)&&$e-L0>6){L0=$e;let r=Math.min(si,20);r&&gi(-r),ue("\u0938\u093F\u0917\u094D\u0928\u0932 \u0924\u094B\u0921\u093C \u0926\u0947\u0935!",r?"Red light, fine \u20B920":"Red light. Stop next time")}if(Me.at=T,Me.eye=Vt.position,pM(),Q0.update(T),gd.update(i,T,$e,(...s)=>Me.path(...s),()=>{P0++,gi(5),Re.tick(),P0===1&&ue("\u0938\u093F\u0915\u094D\u0915\u093E!","\u20B95 each. Collect them on the road")}),Me.update(i,T,el,He,$e),_M(i),xM(i),Ds%12===0&&$e-rg>4&&(!Ft&&!on&&(yM(),fM(),wM()),vi&&Ds%600<12&&ol()),T.heat>0)if(Me.copD>95&&(T.heat=Math.max(0,T.heat-i*.045)),Me.cops.length&&Me.copD<8.5&&T.speed<2.6){if(Ka+=i,Ka>1.8){let s=Math.min(si,200*Math.max(1,Math.ceil(T.heat)));gi(-s),ue("\u091A\u093E\u0932\u093E\u0928 \u0915\u091F \u0917\u0947!",s?`Fine \u20B9${s}`:"Warning only, wallet empty",3500),Re.lose(),T.heat=0,Me.cops.forEach(r=>{r.back=0}),Me.copD=1e9,Ka=0,$?.type==="chase"&&fr(!1,"\u092A\u0915\u0921\u093C\u093E \u0917\u0947\u0935!",`${Math.floor($.t)} s`,`${se.hi} \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 ${Math.floor($.t)} \u0938\u0947\u0915\u0902\u0921 \u092D\u093E\u0917\u0947\u0902\u0935!`)}}else Ka=Math.max(0,Ka-i);if(T.slip>0&&!T.onFoot){let s=-T.S.hl*.7;Md(lf,T.x+Math.sin(T.h)*s+(Math.random()-.5),T.y+.3,T.z+Math.cos(T.h)*s+(Math.random()-.5),T.vx*.12,.5,T.vz*.12,.7)}else T.off&&T.speed>7&&Ds%3===0&&Md(lf,T.x-Math.sin(T.h)*T.S.hl,.3,T.z-Math.cos(T.h)*T.S.hl,0,.6,0,.8);xd-=i,Yr()&&xd<0&&mr(),Ft?gg(i):pf(i),Ds%6===0&&gr(),Re.engine(T.speed,Dn.gas,T.S.tone,T.slip,T.onFoot,Me.cops.length?Me.copD:1e9,$e)}else if(Ue==="title"){Me.eye=null;let n=$e*.07+2.2,s=yt.places[0];T.root.visible=!0,Me.update(i,T,{},n+Math.PI,$e);let r=36,o=13+Math.sin($e*.2)*2;for(;r>12&&yt.hit(s.x+Math.sin(n)*r,s.z+Math.cos(n)*r,3,o-2);)r-=1.5;Qh+=(r-Qh)*Math.min(1,i*1.2),Vt.position.set(s.x+Math.sin(n)*Qh,o,s.z+Math.cos(n)*Qh),Vt.lookAt(s.x,4,s.z),He=n+Math.PI}else Re.engine(0,0,1,0,!0,1e9,$e);if(Xi==="hero"){let n=T.man.position,s=T.man.rotation.y+Math.sin($e*.5)*.55,r=Vt.aspect>1.1,o=r?3.1:4.4,a=1;for(let l=2;l<=6;l++){let c=yt.hit(n.x+Math.sin(s)*o*l/6,n.z+Math.cos(s)*o*l/6,.2,1.4);if(c&&!c[3]){a=(l-1)/6;break}}Vt.position.set(n.x+Math.sin(s)*o*a,n.y+1.35,n.z+Math.cos(s)*o*a),Vt.lookAt(n.x,n.y+.95,n.z),Vt.translateX(r?-o*a*.42:0),Vt.translateY(r?0:-o*a*.24),He=s+Math.PI,Vt.fov!==50&&(Vt.fov=50,Vt.updateProjectionMatrix())}if(Xi==="garage"||Xi==="photo"){let n=Xi==="garage";n&&(je.a=$e*.35,je.p=.2,je.d=T.S.cd*(Vt.aspect<.8?2:1.25),T.onFoot&&T.root.position.set(T.x,T.y,T.z));let s=T.x,r=T.y+(T.onFoot&&!n?1.2:T.S.ch*.55),o=T.z,a=je.d;for(let f=2;f<=8;f++){let h=f/8,d=T.w.hit(s+Math.sin(je.a)*je.d*h,o+Math.cos(je.a)*je.d*h,.3,r+je.d*h*Math.sin(je.p));if(d&&!d[3]&&d[2]>.02){a=Math.max(2.2,je.d*(h-.16));break}}let l=Math.cos(je.p);Vt.position.set(s+Math.sin(je.a)*a*l,Math.max(T.y+.35,r+Math.sin(je.p)*a),o+Math.cos(je.a)*a*l);let c=Vt.aspect>1.1;if(Vt.lookAt(s,r,o),n){let f=Vt.position.distanceTo(new G(s,r,o));Vt.translateX(c?f*.24:0),Vt.translateY(c?0:-f*.2)}He=je.a+Math.PI,Vt.fov!==50&&(Vt.fov=50,Vt.updateProjectionMatrix())}if(yt.sites.update($e,T),tg?.update(Vt.position.x,Vt.position.z),eg?.update(Vt.position.x,Vt.position.z),j0.update(i,Ue==="title"?{x:yt.places[0].x,z:yt.places[0].z,h:He}:T),md.update(Vt,T),on&&(md.m.visible=!1),Re.rg&&(Re.rg.gain.value=Jt.wet.value*(on?.03:.11)),zs){let n=Math.sin(T.h),s=Math.cos(T.h),r=T.onFoot?0:T.S.hl;zs.position.set(T.x+n*r,T.y+1.15,T.z+s*r),zs.target.position.set(T.x+n*(r+14),T.y+.1,T.z+s*(r+14))}for(let n of yt.stars)n.rotation.y=$e*1.6;IM(i);let t=Yr(),e=Ue==="play";if(qr.visible=Ai.visible=!!t&&e,t){let n=$?$.r*.62:6;qr.position.set(t.x,yt.height(t.x,t.z,0),t.z),qr.scale.set(n,26,n);let s=t.x,r=t.z;if(hn){let a=0,l=1e9;for(let c=0;c<hn.length;c++){let f=Math.hypot(hn[c][0]-T.x,hn[c][1]-T.z);f<l&&(l=f,a=c)}for(let c=a;c<hn.length;c++)if(Math.hypot(hn[c][0]-T.x,hn[c][1]-T.z)>22){s=hn[c][0],r=hn[c][1];break}}Ai.position.set(T.x,T.y+(T.onFoot?2.6:T.S.ch+1.15)+Math.sin($e*4)*.07,T.z);let o=Math.atan2(s-T.x,r-T.z);Ai.rotation.y=Ai.rotation.y+ni(o-Ai.rotation.y)*Math.min(1,i*8),Kn===2&&(Ai.visible=!1)}Ds%10===0&&yt.update(Ue==="title"?Vt.position.x:T.x,Ue==="title"?Vt.position.z:T.z,1),--bd<=0&&(yt.refill(Vt.position.x,Vt.position.z,Math.sin(He+Yn),Math.cos(He+Yn)),bd=Xi==="photo"?2:6),Rn.follow(T.x+Math.sin(He)*24,on?0:T.y,T.z+Math.cos(He)*24),e&&Ds%(De.v?4:2)===0&&dM(),Ds%6===0&&e&&xr(),Ds++}var Rd=()=>{jn?jn.render(Qe,Vt):Ln.render(Qe,Vt)},Wo=!1,tf=0,V0=0,ja=0,dd=0,Qa=0,W0=te("#fps");function Sg(i){requestAnimationFrame(Sg);let t=(i-V0)/1e3;if(V0=i,document.hidden||Wo)return;let e=Math.min(.05,t||.016);if(bg(e),Rd(),tf++,(tf===12||tf===90)&&LM(),tf===900){$r();try{sessionStorage.removeItem("gl")}catch{}}if(dd++,Qa+=t,Qa>2){let n=dd/Qa;Yi.has("fps")&&(W0.hidden=!1,W0.textContent=`${n.toFixed(0)} fps, ${jn?jn.calls:Ln.info.render.calls} calls, ${((jn?jn.tris:Ln.info.render.triangles)/1e3).toFixed(0)}k`),Ue==="play"&&Qa<8&&(ja=n<27?ja+1:Math.max(0,ja-1),ja>=3&&(ja=0,PM())),dd=0,Qa=0}}function PM(){let i=Ln.getPixelRatio();jn?jn.ao?(jn.ao=0,jn.mOut.uniforms.useAo.value=0):(jn.main.dispose(),jn=null):i>.85?(Ln.setPixelRatio(Math.max(.8,i*.8)),sf()):Rn.sun.castShadow?(Rn.sun.castShadow=!1,Qe.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})):Nn.view>240&&(Nn.view=Math.max(230,Nn.view*.8),Qe.fog.far=Nn.view,Qe.fog.near=Nn.view*.28)}var X0=0,q0=0;function sf(){let i=te("#view"),t=i.clientWidth||innerWidth,e=i.clientHeight||innerHeight;if(t===X0&&e===q0)return;X0=t,q0=e,Ln.setSize(t,e,!1),Vt.aspect=t/e,Vt.updateProjectionMatrix();let n=Math.round((Bo.clientWidth||150)*Math.min(2,devicePixelRatio||1));Bo.width!==n&&(Bo.width=Bo.height=n)}function wg(i){if(Wo)return;Wo=!0;let t=document.hidden,e=0;try{if(e=+sessionStorage.gl||0,sessionStorage.gl=e+1,Ft&&T){let s=Ae.stn[Ft.i],r=yt.nearest(s.x,s.z,60,5);sessionStorage.at=JSON.stringify([...Ft.car,r.x,r.z,Math.atan2(r.dx,r.dz),0,Rn.name])}else if(on){let s=yt.nearest(on.yx,on.yz,60,5),r=T.left;sessionStorage.at=JSON.stringify([r?.t||"car",r?.c||Mi.car,s.x,s.z,Math.atan2(s.dx,s.dz),0,Rn.name])}else Ue!=="title"&&T&&(sessionStorage.at=JSON.stringify([T.onFoot&&T.left?T.left.t:T.type,T.onFoot&&T.left?T.left.c:T.col,T.x,T.z,T.h,T.y,Rn.name]))}catch{}!t&&i!=="back"&&de.set("q",J0($n)),$r();let n=()=>{e<4?location.reload():Eg()};t?document.addEventListener("visibilitychange",()=>{document.hidden||n()}):(te("#load p").textContent="\u0939\u0932\u094D\u0915\u093E \u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u092E \u0916\u0941\u0932\u0924 \u0939\u0947\u2026 Opening with lighter graphics",document.body.classList.remove("ready"),setTimeout(n,700))}function Eg(i="\u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u0930\u0941\u0915 \u0917\u0947\u0964 Tap to open again. If it keeps failing, close other apps or open in Chrome."){document.body.classList.remove("ready","play"),te("#load p").textContent=i,te("#bar").hidden=!0,te("#retry").hidden=!1;try{sessionStorage.removeItem("gl")}catch{}}function LM(){if(document.hidden)return;let i=Ln.getContext(),t=i.drawingBufferWidth,e=new Uint8Array(t*4);for(let n of[.35,.5,.62]){i.readPixels(0,i.drawingBufferHeight*n|0,t,1,i.RGBA,i.UNSIGNED_BYTE,e);for(let s=4;s<e.length;s+=4)if(Math.abs(e[s]-e[0])+Math.abs(e[s+1]-e[1])+Math.abs(e[s+2]-e[2])>12)return}$n!=="basic"&&wg("blank")}function Y0(){if(!(!_i||document.fullscreenElement))try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{})}catch{}}(async()=>{try{sessionStorage.metro&&(te("#load").classList.add("mt"),te("#load p").textContent=`\u092E\u0947\u091F\u094D\u0930\u094B ${se.hi} \u091C\u093E\u0935\u0924 \u0939\u0947\u2026 The metro is on its way to ${se.en}`),document.querySelectorAll("[data-t]").forEach(n=>{n.textContent={race:se.raceHi,bus:se.busHi,map:`${se.hi} \u0915\u0947 \u0928\u0915\u094D\u0938\u093E`,free:`Free drive in ${se.en}`,to:`${$i().hi} \u091A\u0932\u0935`,toEn:`Go to ${$i().en}`,taxi:se.id==="raipur"?"\u091F\u0947\u0938\u0928 \u0932\u0947 \u0938\u0941\u0930\u0942":"\u0938\u093F\u0935\u093F\u0915 \u0938\u0947\u0902\u091F\u0930 \u0932\u0947 \u0938\u0941\u0930\u0942"}[n.dataset.t]});let[i,t,e]=await cM();Ln=new mh({canvas:te("#view"),antialias:!De.v,powerPreference:_i?"default":"high-performance",preserveDrawingBuffer:Yi.has("test")}),te("#view").addEventListener("webglcontextlost",n=>{n.preventDefault(),wg("lost")}),Ln.setPixelRatio(Math.min(devicePixelRatio||1,Nn.pr)),Ln.toneMapping=Pa,Ln.shadowMap.enabled=Nn.shadow>0,Ln.shadowMap.type=Ur,Qe=new Ss,Vt=new Bn(58,1,.4,1600),sf(),addEventListener("resize",sf),new ResizeObserver(sf).observe(te("#view")),yt=new Ph(i,t,e,Qe,Nn,se),In.all=In.leaf=null,Ae=new Vh(yt,Qe),Zr=new Xh(Qe),Rn=new Nh(Qe,Ln,Nn),T=new Lh(yt,Qe),T.heat=0,Me=new Dh(yt,Qe,Nn),RM(),md=new Fh(Qe,Nn.rain||500),rf=new Oh(yt,Qe),Me.lights=af=new kh(Qe,yt),gd=new qh(yt,Qe),De.v<2&&(tg=new Zh(yt,Qe,{high:420,mid:300}[$n]||110)),De.v||(eg=new Jh(Qe)),j0=new Yh(Qe),Q0=new $h(Qe);for(let n of[...yi])Ti(n)||yi.delete(n);Nn.post&&(jn=new zh(Ln,Nn.post>1)),df(),xi(yt.hub,An,Mi[An]||Ne[An].cols[0]),pr(hr.includes(Yi.get("t"))?Yi.get("t"):"evening"),document.querySelectorAll(".lvl").forEach(n=>n.classList.toggle("sel",n.dataset.q===($n==="basic"?"low":$n))),te("#best").textContent=Oo?`Best ${Ns(Oo)}`:"",xr(),te("#bar i").style.width="100%",yt.refill(T.x,T.z,0,0);try{await Promise.race([Ln.compileAsync(Qe,Vt),new Promise(n=>setTimeout(n,6e3))])}catch{}if(Wo)return;document.body.classList.add("ready"),Tn("title");try{let n=JSON.parse(sessionStorage.go||"null");if(sessionStorage.removeItem("go"),n){let s=Ti("gate"),r=yt.sites.gateAt;Os("free"),T.enter(n[0],n[1],s.rx,s.rz,Math.atan2(-r.dx,-r.dz),0),T.vx=-r.dx*n[2]*.6,T.vz=-r.dz*n[2]*.6,He=T.h,cf=1e9;for(let o=0;o<40&&yt.update(T.x,T.z,4);o++);pr(n[3]),setTimeout(()=>ue(se.hi,`Welcome to ${se.en}`,3500),600),cf=$e}}catch{}try{let n=JSON.parse(sessionStorage.metro||"null");if(sessionStorage.removeItem("metro"),n){Os("free"),pr(n[1]),Kn=n[2]%3||0,Ft={i:0,dir:1,on:!0,out:!1,n:0,at:-1,car:n[0],t:Ae.arrive()},T.onFoot=!0,T.left=null,T.slip=T.wv=T.heat=0,T.root.visible=T.man.visible=!1,mg(0),He=T.h,gg(1),Ae.near(T.x,T.z,!0);for(let s=0;s<40&&yt.update(T.x,T.z,4);s++);gr(),setTimeout(()=>ue(se.hi,`Welcome to ${se.en}`,3500),600)}}catch{}try{let n=JSON.parse(sessionStorage.at||"null");if(sessionStorage.removeItem("at"),n){Os("free"),T.enter(...n.slice(0,6)),He=T.h;for(let s=0;s<40&&yt.update(T.x,T.z,4);s++);pr(n[6])}}catch{}window.RAFTAAR={get P(){return T},get W(){return yt},get T(){return Me},step:bg,camera:pf,jump:xi,get metro(){return Ae},get ride(){return Ft},get inn(){return on},get room(){return Zr},goIn:cg,goOut:Vo,use:fg,board:pg,toMetro:xg,getDown:Td,goHome:ag,hero:rl,get me(){return an},begin:Os,setTime:pr,panel:Tn,fullMap:Go,inp:Dn,keys:ii,get cam(){return Vt},draw:Rd,get orb(){return je},garage:ko,get train(){return rf},get lights(){return af},get coins(){return gd},earn:gi,setV:(n,s)=>T.setVehicle(n,s),info2:()=>({calls:jn?.calls,tris:jn?.tris}),get job(){return $},set state(n){Ue=n},get state(){return Ue},info:()=>({...Ln.info.render,geo:Ln.info.memory.geometries}),byId:Ti,set camH(n){He=n},get route(){return hn},level:$n},Yi.has("test")||requestAnimationFrame(Sg)}catch(i){console.error(i);try{if(/\d{3}$|fetch|network/i.test(i.message)&&!sessionStorage.rl){sessionStorage.rl=1,location.reload();return}}catch{}Eg(/webgl/i.test(i.message)?"3D \u0938\u0941\u0930\u0942 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Tap to try again, or open this page in Chrome.":"\u0932\u094B\u0921 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Check the internet and try again.")}})();
