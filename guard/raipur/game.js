/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ed=0,iu=1,Td=2;var Qs=1,Ad=2,kr=3,Ms=0,dn=1,Je=2,tr=0,bs=1,di=2,su=3,ru=4,Rd=5;var er=100,Cd=101,Id=102,Pd=103,Ld=104,Dd=200,Nd=201,Ud=202,Fd=203,ou=204,au=205,zd=206,Od=207,Bd=208,kd=209,Hd=210,Gd=211,Vd=212,Wd=213,Xd=214,tl=0,el=1,nl=2,Ar=3,il=4,sl=5,rl=6,ol=7,Ul=0,qd=1,Yd=2,Di=0,lu=1,cu=2,hu=3,qo=4,uu=5,fu=6,du=7;var pu=300,Ki=301,Ss=302,Yo=303,$o=304,Vs=1e3,wi=1001,al=1002,Xe=1003,Fl=1004;var mu=1005;var hn=1006,$d=1007;var ji=1008;var Un=1009,gu=1010,xu=1011,Hr=1012,zl=1013,Wn=1014,Xn=1015,qn=1016,Ol=1017,Bl=1018,nr=1020,_u=35902,vu=35899,yu=1021,Mu=1022,pi=1023,Ti=1026,Ni=1027,kl=1028,Hl=1029,ws=1030,Gl=1031;var Vl=1033,Zo=33776,Jo=33777,Ko=33778,jo=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,$l=36196,Zl=37492,Jl=37496,Kl=37488,jl=37489,Qo=37490,Ql=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,xc=36283,_c=36284,ta=36285,vc=36286;var xo=2300,ll=2301,ja=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402;var Zd=3200,bu=3201;var ea=0,Jd=1,Qi="",yn="srgb",ps="srgb-linear",_o="linear",Te="srgb";var Qa=7680;var Kd=519,jd=512,Qd=513,tp=514,Su=515,ep=516,np=517,wu=518,Eu=519,ip=35044;var Tu="300 es",Qn=2e3,Rr=2001;function d0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var p0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(p0.Float16Array=Float16Array);function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=vo("canvas");return i.style.display="block",i}var Bf={},Cr=null;function Au(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=rp(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=rp(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ei(...i){let t=i.join(" ");t in Bf||(Bf[t]=!0,$t(...i))}function op(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ap={[tl]:tl,[nl]:rl,[il]:il,[Ar]:sl,[el]:el,[rl]:nl,[ol]:ol,[sl]:Ar},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,yo=180/Math.PI;function Gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function g0(i,t){return(i%t+t)%t}function xh(i,t,e){return(1-e)*i+e*t}function yc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function x0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*g;m<0&&(f=-f,u=-u,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);x=Math.sin(x*_)/y,a=Math.sin(a*_)/y,l=l*x+f*a,c=c*x+u*a,h=h*x+p*a,d=d*x+g*a}else{l=l*x+f*a,c=c*x+u*a,h=h*x+p*a,d=d*x+g*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-a*u,t[e+2]=c*p+h*u+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _h.copy(this).projectOnVector(t),this.sub(_h)}reflect(t){return this.sub(_h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new z,kf=new Ri,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],g=s[0],m=s[3],x=s[6],_=s[1],y=s[4],M=s[7],w=s[2],S=s[5],v=s[8];return r[0]=o*g+a*_+l*w,r[3]=o*m+a*y+l*S,r[6]=o*x+a*M+l*v,r[1]=c*g+h*_+d*w,r[4]=c*m+h*y+d*S,r[7]=c*x+h*M+d*v,r[2]=f*g+u*_+p*w,r[5]=f*m+u*y+p*S,r[8]=f*x+u*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(t,e)),this}rotate(t){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vh=new se,Hf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v0(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:t,whitePoint:n,transfer:_o,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var pe=v0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=vo("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y0=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yh(s[o].image)):r.push(yh(s[o]))}else r=yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var M0=0,Mh=new z,Rn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=hn,o=ji,a=pi,l=Un,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Gr(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=pu;Rn.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(u+1)/2,w=(x+1)/2,S=(h+f)/4,v=(d+g)/4,b=(p+m)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _e=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,p,g,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f+g*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f-g*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-g*d}else if(t.order==="XZY"){let f=o*l,u=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,S0)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),hs.crossVectors(n,kn),hs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),hs.crossVectors(n,kn)),hs.normalize(),ya.crossVectors(kn,hs),s[0]=hs.x,s[4]=ya.x,s[8]=kn.x,s[1]=hs.y,s[5]=ya.y,s[9]=kn.y,s[2]=hs.z,s[6]=ya.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],g=n[6],m=n[10],x=n[14],_=n[3],y=n[7],M=n[11],w=n[15],S=s[0],v=s[4],b=s[8],E=s[12],R=s[1],P=s[5],O=s[9],D=s[13],H=s[2],W=s[6],q=s[10],B=s[14],N=s[3],F=s[7],V=s[11],j=s[15];return r[0]=o*S+a*R+l*H+c*N,r[4]=o*v+a*P+l*W+c*F,r[8]=o*b+a*O+l*q+c*V,r[12]=o*E+a*D+l*B+c*j,r[1]=h*S+d*R+f*H+u*N,r[5]=h*v+d*P+f*W+u*F,r[9]=h*b+d*O+f*q+u*V,r[13]=h*E+d*D+f*B+u*j,r[2]=p*S+g*R+m*H+x*N,r[6]=p*v+g*P+m*W+x*F,r[10]=p*b+g*O+m*q+x*V,r[14]=p*E+g*D+m*B+x*j,r[3]=_*S+y*R+M*H+w*N,r[7]=_*v+y*P+M*W+w*F,r[11]=_*b+y*O+M*q+w*V,r[15]=_*E+y*D+M*B+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],g=t[7],m=t[11],x=t[15],_=l*u-c*f,y=a*u-c*d,M=a*f-l*d,w=o*u-c*h,S=o*f-l*h,v=o*d-a*h;return e*(g*_-m*y+x*M)-n*(p*_-m*w+x*S)+s*(p*y-g*w+x*v)-r*(p*M-g*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],g=t[13],m=t[14],x=t[15],_=e*a-n*o,y=e*l-s*o,M=e*c-r*o,w=n*l-s*a,S=n*c-r*a,v=s*c-r*l,b=h*g-d*p,E=h*m-f*p,R=h*x-u*p,P=d*m-f*g,O=d*x-u*g,D=f*x-u*m,H=_*D-y*O+M*P+w*R-S*E+v*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return t[0]=(a*D-l*O+c*P)*W,t[1]=(s*O-n*D-r*P)*W,t[2]=(g*v-m*S+x*w)*W,t[3]=(f*S-d*v-u*w)*W,t[4]=(l*R-o*D-c*E)*W,t[5]=(e*D-s*R+r*E)*W,t[6]=(m*M-p*v-x*y)*W,t[7]=(h*v-f*M+u*y)*W,t[8]=(o*O-a*R+c*b)*W,t[9]=(n*R-e*O-r*b)*W,t[10]=(p*S-g*M+x*_)*W,t[11]=(d*M-h*S-u*_)*W,t[12]=(a*E-o*P-l*b)*W,t[13]=(e*P-n*E+s*b)*W,t[14]=(g*y-p*w-m*_)*W,t[15]=(h*w-d*y+f*_)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,p=r*d,g=o*h,m=o*d,x=a*d,_=l*c,y=l*h,M=l*d,w=n.x,S=n.y,v=n.z;return s[0]=(1-(g+x))*w,s[1]=(u+M)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(f+x))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+y)*v,s[9]=(m-_)*v,s[10]=(1-(f+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let c=1/o,h=1/a,d=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,e.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Qn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Rr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Qn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Rr)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},dr=new z,ri=new _e,b0=new z(0,0,0),S0=new z(1,1,1),hs=new z,ya=new z,kn=new z,Vf=new _e,Wf=new Ri,Ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},w0=0,Xf=new z,pr=new Ri,Wi=new _e,Ma=new z,oo=new z,E0=new z,T0=new Ri,qf=new z(1,0,0),Yf=new z(0,1,0),$f=new z(0,0,1),Zf={type:"added"},A0={type:"removed"},mr={type:"childadded",child:null},bh={type:"childremoved",child:null},Sh=!0,wh=!0,Pe=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ci,n=new Ri,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new se}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Sh,this.matrixWorldAutoUpdate=wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(qf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis($f,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis($f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(oo,Ma,this.up):Wi.lookAt(Ma,oo,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Wi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),mr.child=t,this.dispatchEvent(mr),mr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A0),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,E0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh=t}};Pe.DEFAULT_UP=new z(0,1,0);var An=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},R0={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=g0(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eh(o,r,t+1/3),this.g=Eh(o,r,t),this.b=Eh(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return pe.workingToColorSpace(vn.copy(this),t),Math.round(fe(vn.r*255,0,255))*65536+Math.round(fe(vn.g*255,0,255))*256+Math.round(fe(vn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=yn){pe.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Os),oi.s===0&&(oi.h=Os.h),Os.s===0&&(Os.h=oi.h);let n=xh(oi.h,Os.h,e),s=xh(oi.s,Os.s,e),r=xh(oi.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ut;Ut.NAMES=lp;var bo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ji=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new z,Xi=new z,Th=new z,qi=new z,gr=new z,xr=new z,Jf=new z,Ah=new z,Rh=new z,Ch=new z,Ih=new Fe,Ph=new Fe,Lh=new Fe,So=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Xi.subVectors(n,e),Th.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Xi),l=ai.dot(Th),c=Xi.dot(Xi),h=Xi.dot(Th),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ih.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ih.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Lh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ih,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Xi.subVectors(t,e),ai.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ai.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Ah.subVectors(t,n);let l=gr.dot(Ah),c=xr.dot(Ah);if(l<=0&&c<=0)return e.copy(n);Rh.subVectors(t,s);let h=gr.dot(Rh),d=xr.dot(Rh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(gr,o);Ch.subVectors(t,r);let u=gr.dot(Ch),p=xr.dot(Ch);if(p>=0&&u<=p)return e.copy(r);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(xr,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Jf.subVectors(r,s),a=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(Jf,a);let x=1/(m+g+f);return o=g*x,a=f*x,e.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ao),Sa.subVectors(this.max,ao),_r.subVectors(t.a,ao),vr.subVectors(t.b,ao),yr.subVectors(t.c,ao),!Dh(C0,_r,vr,yr,Sa)))return!1;us.subVectors(vr,_r),fs.subVectors(yr,vr),Bs.subVectors(_r,yr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Bs.z,Bs.y,us.z,0,-us.x,fs.z,0,-fs.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Bs.y,Bs.x,0];return Dh(e,_r,vr,yr,Sa)?(wa.crossVectors(us,fs),e=[wa.x,wa.y,wa.z],Dh(e,_r,vr,yr,Sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new z,new z,new z,new z,new z,new z,new z,new z],li=new z,ba=new Ii,_r=new z,vr=new z,yr=new z,us=new z,fs=new z,Bs=new z,ao=new z,Sa=new z,wa=new z,ks=new z,C0=[1,0,0,0,1,0,0,0,1];function Dh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var je=new z,Ea=new gt,I0=0,Ue=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ip,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?Ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):x0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_0(t,this.array)}};var wo=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Eo=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},P0=new Ii,lo=new z,Nh=new z,Pi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):P0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lo.subVectors(t,this.center);let e=lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lo.copy(t.center).add(Nh)),this.expandByPoint(lo.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L0=0,jn=new _e,Uh=new Pe,Mr=new z,Hn=new Ii,co=new Ii,bi=new z,Ta=new z,Aa=new z,be=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d0(t)?Eo:wo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,Hn.min),Aa.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Ta.addVectors(Hn.min,co.min),Aa.addVectors(Hn.max,co.max),Hn.expandByPoint(Ta),Hn.expandByPoint(Aa)):(Hn.expandByPoint(co.min),Hn.expandByPoint(co.max))}Hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bi.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),bi.add(Mr)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new z,l[E]=new z;let h=new z,d=new z,f=new z,u=new gt,p=new gt,g=new gt,m=new z,x=new z;function _(E,R,P){c[E]=c[R]=c[P]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,E),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,P),d.sub(h),f.sub(h),p.sub(u),g.sub(u);let O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(O),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(O),a[E].add(m),a[R].add(m),a[P].add(m),l[E].add(x),l[R].add(x),l[P].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,R=y.length;E<R;++E){let P=y[E],O=P.start,D=P.count;for(let H=O,W=Math.min(t.count,O+D);H<W;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new z,w=new z,S=new z,v=new z;function b(E){S.fromBufferAttribute(s,E),v.copy(S);let R=a[E];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,R);let O=w.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,O)}for(let E=0,R=n.count;E<R;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let x=0;x<h;x++)f[p++]=c[u++]}return new Ue(f,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fh=new z,D0=new z,N0=new se,ci=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fh.subVectors(n,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||N0.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},U0=0,ui=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=bs,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new z,zh=new z,Ra=new z,Ca=new z,Lr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zh.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let g=1/h;d*=g,f*=g,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zh).addScaledVector(Ra,f),u}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,x=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,b,E,R,P,O,D,H,W,q,B,N;if(M>=w&&M>=S?(E=l,O=d,W=p,N=x,l>=0?(v=c,b=h,R=f,P=u,D=g,H=m,q=_,B=y):(v=h,b=c,R=u,P=f,D=m,H=g,q=y,B=_)):w>=S?(E=c,O=f,W=g,N=_,c>=0?(v=h,b=l,R=u,P=d,D=m,H=p,q=y,B=x):(v=l,b=h,R=d,P=u,D=p,H=m,q=x,B=y)):(E=h,O=u,W=m,N=y,h>=0?(v=l,b=c,R=d,P=f,D=p,H=g,q=x,B=_):(v=c,b=l,R=f,P=d,D=g,H=p,q=_,B=x)),E===0)return null;let F=v/E,V=b/E,j=1/E,tt=R-F*O,ot=P-V*O,X=D-F*W,Q=H-V*W,lt=q-F*N,dt=B-V*N,at=lt*Q-dt*X,Tt=tt*dt-ot*lt,kt=X*ot-Q*tt;if(s){if(at<0||Tt<0||kt<0)return null}else if((at<0||Tt<0||kt<0)&&(at>0||Tt>0||kt>0))return null;let Dt=at+Tt+kt;if(Dt===0)return null;let Xt=j*(at*O+Tt*W+kt*N);return(Dt>0?Xt<0:Xt>0)?null:this.at(Xt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kf=new _e,Hs=new Lr,Ia=new Pi,jf=new z,Pa=new z,La=new z,Da=new z,Qf=new z,td=new z,ed=new z,Na=new gt,Ua=new gt,Fa=new gt,Oh=new Fe,za=new Fe,nd=new z,Oa=new z,Kt=class extends Pe{constructor(t=new be,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){za.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Oh.fromBufferAttribute(o[c],e),a?za.addScaledVector(Oh,d):za.addScaledVector(Oh.sub(n),d))}n.add(za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(Ia.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Ia,jf)===null||Hs.origin.distanceToSquared(jf)>(t.far-t.near)**2))&&(Kf.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(Kf),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,w=y;M<w;M+=3){let S=a.getX(M),v=a.getX(M+1),b=a.getX(M+2);s=Ba(this,x,t,n,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,x=g;m<x;m+=3){let _=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Ba(this,o,t,n,c,h,d,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=o[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,w=y;M<w;M+=3){let S=M,v=M+1,b=M+2;s=Ba(this,x,t,n,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=p,x=g;m<x;m+=3){let _=m,y=m+1,M=m+2;s=Ba(this,o,t,n,c,h,d,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function F0(i,t,e,n,s,r,o,a){let l;if(t.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ms,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:i}}function Ba(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Pa),i.getVertexAttribute("position",l,La),i.getVertexAttribute("position",c,Da);let h=F0(i,t,e,n,Pa,La,Da,nd);if(h){let d=new z;So.getBarycoord(nd,Pa,La,Da,d),s&&(i.getVertexAttribute("uv",a,Na),i.getVertexAttribute("uv",l,Ua),i.getVertexAttribute("uv",c,Fa),h.uv=new gt().addScaledVector(Na,d.x).addScaledVector(Ua,d.y).addScaledVector(Fa,d.z)),r&&(i.getVertexAttribute("uv1",a,Na),i.getVertexAttribute("uv1",l,Ua),i.getVertexAttribute("uv1",c,Fa),h.uv1=new gt().addScaledVector(Na,d.x).addScaledVector(Ua,d.y).addScaledVector(Fa,d.z)),o&&(i.getVertexAttribute("normal",a,Qf),i.getVertexAttribute("normal",l,td),i.getVertexAttribute("normal",c,ed),h.normal=new z().addScaledVector(Qf,d.x).addScaledVector(td,d.y).addScaledVector(ed,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};So.getNormal(Pa,La,Da,f.normal),h.face=f,h.barycoord=d}return h}var To=class extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Xe,h=Xe,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new _e,id=new _e,ka=[],sd=new Ii,z0=new _e,ho=new Kt,uo=new Pi,Qe=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),sd.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),uo.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),id.multiplyMatrices(n,br),ho.matrixWorld=id,ho.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){let l=ka[o];l.instanceId=r,l.object=this,e.push(l)}ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,kl,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Pi,O0=new gt(.5,.5),Ha=new z,ms=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],g=r[9],m=r[10],x=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,u-h,x-p,w-_).normalize(),s[1].setComponents(c+o,u+h,x+p,w+_).normalize(),s[2].setComponents(c+a,u+d,x+g,w+y).normalize(),s[3].setComponents(c-a,u-d,x-g,w-y).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,u-f,x-m,w-M).normalize();else if(s[4].setComponents(c-l,u-f,x-m,w-M).normalize(),e===Qn)s[5].setComponents(c+l,u+f,x+m,w+M).normalize();else if(e===Rr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=O0.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new _e,fl=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},dl=new z,pl=new z,od=new _e,fo=new Lr,Ga=new Pi,Bh=new z,ad=new z,ml=class extends Pe{constructor(t=new be,e=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)dl.fromBufferAttribute(e,s-1),pl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=dl.distanceTo(pl);t.setAttribute("lineDistance",new oe(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;od.copy(s).invert(),fo.copy(t.ray).applyMatrix4(od);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,m=p-1;g<m;g+=c){let x=h.getX(g),_=h.getX(g+1),y=Va(this,t,fo,l,x,_,g);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(u),x=Va(this,t,fo,l,g,m,p-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,m=p-1;g<m;g+=c){let x=Va(this,t,fo,l,g,g+1,g);x&&e.push(x)}if(this.isLineLoop){let g=Va(this,t,fo,l,p-1,u,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(dl.fromBufferAttribute(a,s),pl.fromBufferAttribute(a,r),e.distanceSqToSegment(dl,pl,Bh,ad)>n)return;Bh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bh);if(!(c<t.near||c>t.far))return{distance:c,point:ad.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ld=new z,cd=new z,qs=class extends ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),cd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ld.distanceTo(cd);t.setAttribute("lineDistance",new oe(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gs=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hd=new _e,$h=new Lr,Wa=new Pi,Xa=new z,Ys=class extends Pe{constructor(t=new be,e=new gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;hd.copy(s).invert(),$h.copy(t.ray).applyMatrix4(hd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=f,g=u;p<g;p++){let m=c.getX(p);Xa.fromBufferAttribute(d,m),ud(Xa,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,g=u;p<g;p++)Xa.fromBufferAttribute(d,p),ud(Xa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ud(i,t,e,n,s,r,o){let a=$h.distanceSqToPoint(i);if(a<e){let l=new z;$h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ao=class extends Rn{constructor(t=[],e=Ki,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Li=class extends Rn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Rn{constructor(t,e,n=Wn,s,r,o,a=Xe,l=Xe,c,h=Ti,d=1){if(h!==Ti&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends fi{constructor(t,e=Wn,n=Ki,s,r,o=Xe,a=Xe,l,c=Ti){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Co=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nr=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function p(g,m,x,_,y,M,w,S,v,b,E){let R=M/v,P=w/b,O=M/2,D=w/2,H=S/2,W=v+1,q=b+1,B=0,N=0,F=new z;for(let V=0;V<q;V++){let j=V*P-D;for(let tt=0;tt<W;tt++){let ot=tt*R-O;F[g]=ot*_,F[m]=j*y,F[x]=H,c.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[x]=S>0?1:-1,h.push(F.x,F.y,F.z),d.push(tt/v),d.push(1-V/b),B+=1}}for(let V=0;V<b;V++)for(let j=0;j<v;j++){let tt=f+j+W*V,ot=f+j+W*(V+1),X=f+(j+1)+W*(V+1),Q=f+(j+1)+W*V;l.push(tt,ot,Q),l.push(ot,X,Q),N+=6}a.addGroup(u,N,E),u+=N,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Io=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Po=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,g=[],m=n/2,x=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(u,2));function _(){let M=new z,w=new z,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let E=[],R=b/r,P=R*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,H=D*l+a,W=Math.sin(H),q=Math.cos(H);w.x=P*W,w.y=-R*n+m,w.z=P*q,d.push(w.x,w.y,w.z),M.set(W,v,q).normalize(),f.push(M.x,M.y,M.z),u.push(D,1-R),E.push(p++)}g.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let R=g[E][b],P=g[E+1][b],O=g[E+1][b+1],D=g[E][b+1];(t>0||E!==0)&&(h.push(R,P,D),S+=3),(e>0||E!==r-1)&&(h.push(P,O,D),S+=3)}c.addGroup(x,S,0),x+=S}function y(M){let w=p,S=new gt,v=new z,b=0,E=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*R,0),f.push(0,R,0),u.push(.5,.5),p++;let P=p;for(let O=0;O<=s;O++){let H=O/s*l+a,W=Math.cos(H),q=Math.sin(H);v.x=E*q,v.y=m*R,v.z=E*W,d.push(v.x,v.y,v.z),f.push(0,R,0),S.x=W*.5+.5,S.y=q*.5*R+.5,u.push(S.x,S.y),p++}for(let O=0;O<s;O++){let D=w+O,H=P+O;M===!0?h.push(H,H+1,D):h.push(H+1,H,D),b+=3}c.addGroup(x,b,M===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new _e;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(fe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends Ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fd=new z,dd=new z,kh=new Cu,Hh=new Cu,Gh=new Cu,xl=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(dd.subVectors(s[0],s[1]).add(s[0]),c=dd);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),kh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,g,m),Hh.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,g,m),Gh.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Hh.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Gh.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(kh.calc(l),Hh.calc(l),Gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function B0(i,t){let e=1-i;return e*e*t}function k0(i,t){return 2*(1-i)*i*t}function H0(i,t){return i*i*t}function mo(i,t,e,n){return B0(i,t)+k0(i,e)+H0(i,n)}function G0(i,t){let e=1-i;return e*e*e*t}function V0(i,t){let e=1-i;return 3*e*e*i*t}function W0(i,t){return 3*(1-i)*i*i*t}function X0(i,t){return i*i*i*t}function go(i,t,e,n,s){return G0(i,t)+V0(i,e)+W0(i,n)+X0(i,s)}var Lo=class extends Gn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_l=class extends Gn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y),go(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Gn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Gn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Gn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Gn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y),mo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(pd(a,l.x,c.x,h.x,d.x),pd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Zh=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:xl,CubicBezierCurve:Lo,CubicBezierCurve3:_l,EllipseCurve:Ur,LineCurve:Do,LineCurve3:vl,QuadraticBezierCurve:No,QuadraticBezierCurve3:yl,SplineCurve:Uo}),Ml=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fo=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Do(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new No(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Lo(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ur(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xs=class extends Fo{constructor(t){super(t),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fo().fromJSON(s))}return this}};function q0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=K0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let u=i[f],p=i[f+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return zo(r,o,e,a,l,c,0),o}function cp(i,t,e,n,s){let r;if(s===lg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=md(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=md(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(Bo(r),r=r.next),r}function $s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||We(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ng(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$0(i,n,s,r):Y0(i)){t.push(l.i,i.i,c.i),Bo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Z0($s(i),t),zo(i,t,e,n,s,r,2)):o===2&&J0(i,t,e,n,s,r):zo($s(i),t,e,n,s,r,1);break}}}function Y0(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&po(s,a,r,l,o,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),p=Math.min(h,d,f),g=Math.max(a,l,c),m=Math.max(h,d,f),x=Jh(u,p,t,e,n),_=Jh(g,m,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=x&&M&&M.z<=_;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&po(a,h,l,d,c,f,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=u&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&po(a,h,l,d,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=x;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&po(a,h,l,d,c,f,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&po(a,h,l,d,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Z0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fr(n,s)&&up(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),Bo(e),Bo(e.next),e=i=s),e=e.next}while(e!==i);return $s(e)}function J0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rg(o,a)){let l=fp(o,a);o=$s(o,o.next),l=$s(l,l.next),zo(o,t,e,n,s,r,0),zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function K0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sg(c))}s.sort(j0);for(let r=0;r<s.length;r++)e=Q0(s[r],e);return e}function j0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Q0(i,t){let e=tg(i,t);if(!e)return t;let n=fp(e,i);return $s(n,n.next),$s(e,e.next)}function tg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,e))return e;do{if(Fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&eg(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function eg(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function ng(i,t,e,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ig(s)}function ig(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function po(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&hp(i,t,e,n,s,r,o,a)}function rg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!og(i,t)&&(Oo(i,t)&&Oo(t,i)&&ag(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Fr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fr(i,t){return i.x===t.x&&i.y===t.y}function up(i,t,e,n){let s=Ya(We(i,t,e)),r=Ya(We(i,t,n)),o=Ya(We(e,n,i)),a=Ya(We(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function og(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&up(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function ag(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fp(i,t){let e=Kh(i.i,i.x,i.y),n=Kh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function md(i,t,e,n){let s=Kh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jh=class{static triangulate(t,e,n=2){return q0(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gd(t),xd(n,t);let o=t.length;e.forEach(gd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,xd(n,e[l]);let a=jh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zs=class i extends be{constructor(t=new xs([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:cg,y,M=!1,w,S,v,b;if(x){y=x.getSpacedPoints(h),M=!0,f=!1;let nt=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,nt),S=new z,v=new z,b=new z}f||(m=0,u=0,p=0,g=0);let E=a.extractPoints(c),R=E.shape,P=E.holes;!hi.isClockWise(R)&&(R=R.reverse());for(let nt=0,pt=P.length;nt<pt;nt++){let mt=P[nt];hi.isClockWise(mt)&&(P[nt]=mt.reverse())}function D(nt){let mt=10000000000000001e-36,Mt=nt[0];for(let ft=1;ft<=nt.length;ft++){let Nt=ft%nt.length,Rt=nt[Nt],Qt=Rt.x-Mt.x,Wt=Rt.y-Mt.y,ie=Qt*Qt+Wt*Wt,U=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(Mt.x),Math.abs(Mt.y)),Re=mt*U*U;if(ie<=Re){nt.splice(Nt,1),ft--;continue}Mt=Rt}}D(R),P.forEach(D);let H=P.length,W=R;for(let nt=0;nt<H;nt++){let pt=P[nt];R=R.concat(pt)}function q(nt,pt,mt){return pt||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,mt)}let B=R.length;function N(nt,pt,mt){let Mt,ft,Nt,Rt=nt.x-pt.x,Qt=nt.y-pt.y,Wt=mt.x-nt.x,ie=mt.y-nt.y,U=Rt*Rt+Qt*Qt,Re=Rt*ie-Qt*Wt;if(Math.abs(Re)>Number.EPSILON){let te=Math.sqrt(U),xe=Math.sqrt(Wt*Wt+ie*ie),xt=pt.x-Qt/te,Ce=pt.y+Rt/te,zt=mt.x-ie/xe,Zt=mt.y+Wt/xe,C=((zt-xt)*ie-(Zt-Ce)*Wt)/(Rt*ie-Qt*Wt);Mt=xt+Rt*C-nt.x,ft=Ce+Qt*C-nt.y;let T=Mt*Mt+ft*ft;if(T<=2)return new gt(Mt,ft);Nt=Math.sqrt(T/2)}else{let te=!1;Rt>Number.EPSILON?Wt>Number.EPSILON&&(te=!0):Rt<-Number.EPSILON?Wt<-Number.EPSILON&&(te=!0):Math.sign(Qt)===Math.sign(ie)&&(te=!0),te?(Mt=-Qt,ft=Rt,Nt=Math.sqrt(U)):(Mt=Rt,ft=Qt,Nt=Math.sqrt(U/2))}return new gt(Mt/Nt,ft/Nt)}let F=[];for(let nt=0,pt=W.length,mt=pt-1,Mt=nt+1;nt<pt;nt++,mt++,Mt++)mt===pt&&(mt=0),Mt===pt&&(Mt=0),F[nt]=N(W[nt],W[mt],W[Mt]);let V=[],j,tt=F.concat();for(let nt=0,pt=H;nt<pt;nt++){let mt=P[nt];j=[];for(let Mt=0,ft=mt.length,Nt=ft-1,Rt=Mt+1;Mt<ft;Mt++,Nt++,Rt++)Nt===ft&&(Nt=0),Rt===ft&&(Rt=0),j[Mt]=N(mt[Mt],mt[Nt],mt[Rt]);V.push(j),tt=tt.concat(j)}let ot;if(m===0)ot=hi.triangulateShape(W,P);else{let nt=[],pt=[];for(let mt=0;mt<m;mt++){let Mt=mt/m,ft=u*Math.cos(Mt*Math.PI/2),Nt=p*Math.sin(Mt*Math.PI/2)+g;for(let Rt=0,Qt=W.length;Rt<Qt;Rt++){let Wt=q(W[Rt],F[Rt],Nt);Tt(Wt.x,Wt.y,-ft),Mt===0&&nt.push(Wt)}for(let Rt=0,Qt=H;Rt<Qt;Rt++){let Wt=P[Rt];j=V[Rt];let ie=[];for(let U=0,Re=Wt.length;U<Re;U++){let te=q(Wt[U],j[U],Nt);Tt(te.x,te.y,-ft),Mt===0&&ie.push(te)}Mt===0&&pt.push(ie)}}ot=hi.triangulateShape(nt,pt)}let X=ot.length,Q=p+g;for(let nt=0;nt<B;nt++){let pt=f?q(R[nt],tt[nt],Q):R[nt];M?(v.copy(w.normals[0]).multiplyScalar(pt.x),S.copy(w.binormals[0]).multiplyScalar(pt.y),b.copy(y[0]).add(v).add(S),Tt(b.x,b.y,b.z)):Tt(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<B;pt++){let mt=f?q(R[pt],tt[pt],Q):R[pt];M?(v.copy(w.normals[nt]).multiplyScalar(mt.x),S.copy(w.binormals[nt]).multiplyScalar(mt.y),b.copy(y[nt]).add(v).add(S),Tt(b.x,b.y,b.z)):Tt(mt.x,mt.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){let pt=nt/m,mt=u*Math.cos(pt*Math.PI/2),Mt=p*Math.sin(pt*Math.PI/2)+g;for(let ft=0,Nt=W.length;ft<Nt;ft++){let Rt=q(W[ft],F[ft],Mt);Tt(Rt.x,Rt.y,d+mt)}for(let ft=0,Nt=P.length;ft<Nt;ft++){let Rt=P[ft];j=V[ft];for(let Qt=0,Wt=Rt.length;Qt<Wt;Qt++){let ie=q(Rt[Qt],j[Qt],Mt);M?Tt(ie.x,ie.y+y[h-1].y,y[h-1].x+mt):Tt(ie.x,ie.y,d+mt)}}}lt(),dt();function lt(){let nt=s.length/3;if(f){let pt=0,mt=B*pt;for(let Mt=0;Mt<X;Mt++){let ft=ot[Mt];kt(ft[2]+mt,ft[1]+mt,ft[0]+mt)}pt=h+m*2,mt=B*pt;for(let Mt=0;Mt<X;Mt++){let ft=ot[Mt];kt(ft[0]+mt,ft[1]+mt,ft[2]+mt)}}else{for(let pt=0;pt<X;pt++){let mt=ot[pt];kt(mt[2],mt[1],mt[0])}for(let pt=0;pt<X;pt++){let mt=ot[pt];kt(mt[0]+B*h,mt[1]+B*h,mt[2]+B*h)}}n.addGroup(nt,s.length/3-nt,0)}function dt(){let nt=s.length/3,pt=0;at(W,pt),pt+=W.length;for(let mt=0,Mt=P.length;mt<Mt;mt++){let ft=P[mt];at(ft,pt),pt+=ft.length}n.addGroup(nt,s.length/3-nt,1)}function at(nt,pt){let mt=nt.length;for(;--mt>=0;){let Mt=mt,ft=mt-1;ft<0&&(ft=nt.length-1);for(let Nt=0,Rt=h+m*2;Nt<Rt;Nt++){let Qt=B*Nt,Wt=B*(Nt+1),ie=pt+Mt+Qt,U=pt+ft+Qt,Re=pt+ft+Wt,te=pt+Mt+Wt;Dt(ie,U,Re,te)}}}function Tt(nt,pt,mt){l.push(nt),l.push(pt),l.push(mt)}function kt(nt,pt,mt){Xt(nt),Xt(pt),Xt(mt);let Mt=s.length/3,ft=_.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);Gt(ft[0]),Gt(ft[1]),Gt(ft[2])}function Dt(nt,pt,mt,Mt){Xt(nt),Xt(pt),Xt(Mt),Xt(pt),Xt(mt),Xt(Mt);let ft=s.length/3,Nt=_.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Gt(Nt[0]),Gt(Nt[1]),Gt(Nt[3]),Gt(Nt[1]),Gt(Nt[2]),Gt(Nt[3])}function Xt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Gt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zh[s.type]().fromJSON(s)),new i(n,t.options)}},cg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-d),new gt(f,1-p),new gt(g,1-x)]:[new gt(a,1-l),new gt(h,1-d),new gt(u,1-p),new gt(m,1-x)]}};function hg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let _=x*f-o;for(let y=0;y<c;y++){let M=y*d-r;p.push(M,-_,0),g.push(0,0,1),m.push(y/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let y=_+c*x,M=_+c*(x+1),w=_+1+c*(x+1),S=_+1+c*x;u.push(y,M,S),u.push(M,w,S)}this.setIndex(u),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(g,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Js=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new z,f=new z,u=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let _=[],y=x/n,M=o+y*a,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w),v=0;x===0&&o===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let E=b/e,R=s+E*r;d.x=-S*Math.cos(R),d.y=w,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(E+v,1-y),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let y=h[x][_+1],M=h[x][_],w=h[x+1][_],S=h[x+1][_+1];(x!==0||o>0)&&u.push(y,M,S),(x!==n-1||l<Math.PI)&&u.push(M,w,S)}this.setIndex(u),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(g,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_d(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function _d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Mc={clone:ir,merge:bn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ks=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ee=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zr=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sl=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case Yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,l=2*n-e;break;case Yh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,_=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,y=(-1-u)*m+(1.5+u)*g+.5*p,M=u*m-u*g;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+_*o[c+w]+y*o[l+w]+M*o[d+w];return r}},El=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Tl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends _s{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let f=a*2,u=t-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],x=u*f+p*2,_=d[x],y=d[x+1],M=t*f+p*2,w=h[M],S=h[M+1],v=mg(n,e,_,w,s);r[p]=dp(v,g,y,S,m)}return r}};function dp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=dp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=pg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$a(t.settings)&&(n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$a(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$a(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&m0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let g=e[d+p];if(g!==e[f+p]||g!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ll;var vs=class extends Vn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=xo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="number";var Il=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Vn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=xo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new Ll,Dl=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ho=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new _e,Md=new z,bd=new z,Go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Md.setFromMatrixPosition(t.matrixWorld),e.position.copy(Md),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Za=new z,Ja=new Ri,Si=new z,Vo=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Za,Ja,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Za,Ja,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new z,Sd=new gt,wd=new gt,Mn=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,wd),e.subVectors(wd,Sd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qh=class extends Go{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=yo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Wo=class extends Or{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var js=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Go{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wr=-90,Er=1,Br=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(wr,Er,t,e);s.layers=this.layers,this.add(s);let r=new Mn(wr,Er,t,e);r.layers=this.layers,this.add(r);let o=new Mn(wr,Er,t,e);o.layers=this.layers,this.add(o);let a=new Mn(wr,Er,t,e);a.layers=this.layers,this.add(a);let l=new Mn(wr,Er,t,e);l.layers=this.layers,this.add(l);let c=new Mn(wr,Er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Nl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",gg=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",xg="[^"+Pu.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",Lu),vg=/(WCOD+)?/.source.replace("WCOD",xg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),bg=new RegExp("^"+_g+vg+yg+Mg+"$"),Sg=["material","materials","bones","map"],Ka=["__proto__","constructor","prototype"],eu=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ka.includes(n)||Ka.includes(e.objectIndex)||Ka.includes(s)||Ka.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=eu;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var nu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Du(i,t,e,n){let s=wg(n);switch(e){case yu:return i*t;case kl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case $l:case Zl:case Kl:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jl:case Qo:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ta:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(i){switch(i){case Un:case gu:return{byteLength:1,components:1};case Hr:case xu:case qn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Wn:case zl:case Xn:return{byteLength:4,components:1};case _u:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tg(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){let g=f[u],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++u,f[u]=m)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let m=f[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ANISOTROPY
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u1=`float getShadowMask() {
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
}`,f1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,p1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A1=`uniform sampler2D t2D;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform float backgroundBlurriness;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
}`,D1=`#if DEPTH_PACKING == 3200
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
}`,N1=`#define DISTANCE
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
}`,U1=`#define DISTANCE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`uniform float scale;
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
}`,B1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#define LAMBERT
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
}`,V1=`#define LAMBERT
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
}`,W1=`#define MATCAP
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
}`,X1=`#define MATCAP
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
}`,q1=`#define NORMAL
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
}`,Y1=`#define NORMAL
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
}`,$1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,K1=`#define STANDARD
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
}`,j1=`#define TOON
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
}`,Q1=`#define TOON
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
}`,t_=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Ig,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:zg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:kg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:$g,color_vertex:Zg,common:Jg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:_x,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:yx,lights_phong_fragment:Mx,lights_phong_pars_fragment:bx,lights_physical_fragment:Sx,lights_physical_pars_fragment:wx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:Ax,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Ux,map_particle_pars_fragment:Fx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Ox,morphinstance_vertex:Bx,morphcolor_vertex:kx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Vx,normal_fragment_begin:Wx,normal_fragment_maps:Xx,normal_pars_fragment:qx,normal_pars_vertex:Yx,normal_vertex:$x,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:t1,packing:e1,premultiplied_alpha_fragment:n1,project_vertex:i1,dithering_fragment:s1,dithering_pars_fragment:r1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:a1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:c1,shadowmap_vertex:h1,shadowmask_pars_fragment:u1,skinbase_vertex:f1,skinning_pars_vertex:d1,skinning_vertex:p1,skinnormal_vertex:m1,specularmap_fragment:g1,specularmap_pars_fragment:x1,tonemapping_fragment:_1,tonemapping_pars_fragment:v1,transmission_fragment:y1,transmission_pars_fragment:M1,uv_pars_fragment:b1,uv_pars_vertex:S1,uv_vertex:w1,worldpos_vertex:E1,background_vert:T1,background_frag:A1,backgroundCube_vert:R1,backgroundCube_frag:C1,cube_vert:I1,cube_frag:P1,depth_vert:L1,depth_frag:D1,distance_vert:N1,distance_frag:U1,equirect_vert:F1,equirect_frag:z1,linedashed_vert:O1,linedashed_frag:B1,meshbasic_vert:k1,meshbasic_frag:H1,meshlambert_vert:G1,meshlambert_frag:V1,meshmatcap_vert:W1,meshmatcap_frag:X1,meshnormal_vert:q1,meshnormal_frag:Y1,meshphong_vert:$1,meshphong_frag:Z1,meshphysical_vert:J1,meshphysical_frag:K1,meshtoon_vert:j1,meshtoon_frag:Q1,points_vert:t_,points_frag:e_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},sa=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:tr});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=hn),new Br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Kt(new Nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ki||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(i,t,e){return new sa(i,{minFilter:ji,generateMipmaps:t,type:qn,colorSpace:ps,depthBuffer:e})}function Xr(i,t,e){return new qe({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:dn,blending:tr,depthTest:!1,depthWrite:!1})}function mp(i){return Xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gp(i){return Xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o_=256,xp=256,a_=512,Fu=class{constructor(t){this._cubeMapGenerator=new wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(yc(6/r),16),o_),a=Math.min(2*o,xp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ec(o,!1,!1),n.texture.minFilter=hn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=l_());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ki||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yc(s),xp),a_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function l_(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Fi={basic:{uniforms:bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:bn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:bn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:bn([At.points,At.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:bn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:bn([At.common,At.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:bn([At.sprite,At.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:bn([At.common,At.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:bn([At.lights,At.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Fi.physical={uniforms:bn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var bc={r:0,b:0,g:0},c_=new _e,zp=new se;zp.set(-1,0,0,0,1,0,0,0,1);function h_(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,p=null;function g(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Ki||v===Ss||v===Yo||v===$o)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,v=u.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Fu(i)),v.renderTarget=p.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function x(w){let S=!1,v=g(w);v===null?y(o,a):v&&v.isColor&&(y(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,S){let v=g(S);v&&v.isCubeTexture?(c===void 0&&(c=new Kt(new Nr(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:ir(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zp),c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Te,(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Kt(new fn(2,2),new qe({name:"BackgroundMaterial",uniforms:ir(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pe.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,S){w.getRGB(bc,Iu(i)),e.buffers.color.setClear(bc.r,bc.g,bc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,y(o,a)},render:x,addToRenderList:_,dispose:M}}function u_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,O,D,H,W){let q=!1,B=d(P,H,D,O);r!==B&&(r=B,c(r.object)),q=u(P,H,D,W),q&&p(P,H,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(P,O,D,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,O,D,H){let W=H.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let B=P.isInstancedMesh===!0?P.id:0,N=q[B];N===void 0&&(N={},q[B]=N);let F=N[D.id];F===void 0&&(F={},N[D.id]=F);let V=F[W];return V===void 0&&(V=f(l()),F[W]=V),V}function f(P){let O=[],D=[],H=[];for(let W=0;W<e;W++)O[W]=0,D[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:H,object:P,attributes:{},index:null}}function u(P,O,D,H){let W=r.attributes,q=O.attributes,B=0,N=D.getAttributes();for(let F in N)if(N[F].location>=0){let j=W[F],tt=q[F];if(tt===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),j===void 0||j.attribute!==tt||tt&&j.data!==tt.data)return!0;B++}return r.attributesNum!==B||r.index!==H}function p(P,O,D,H){let W={},q=O.attributes,B=0,N=D.getAttributes();for(let F in N)if(N[F].location>=0){let j=q[F];j===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));let tt={};tt.attribute=j,j&&j.data&&(tt.data=j.data),W[F]=tt,B++}r.attributes=W,r.attributesNum=B,r.index=H}function g(){let P=r.newAttributes;for(let O=0,D=P.length;O<D;O++)P[O]=0}function m(P){x(P,0)}function x(P,O){let D=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;D[P]=1,H[P]===0&&(i.enableVertexAttribArray(P),H[P]=1),W[P]!==O&&(i.vertexAttribDivisor(P,O),W[P]=O)}function _(){let P=r.newAttributes,O=r.enabledAttributes;for(let D=0,H=O.length;D<H;D++)O[D]!==P[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function y(P,O,D,H,W,q,B){B===!0?i.vertexAttribIPointer(P,O,D,W,q):i.vertexAttribPointer(P,O,D,H,W,q)}function M(P,O,D,H){g();let W=H.attributes,q=D.getAttributes(),B=O.defaultAttributeValues;for(let N in q){let F=q[N];if(F.location>=0){let V=W[N];if(V===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){let j=V.normalized,tt=V.itemSize,ot=t.get(V);if(ot===void 0)continue;let X=ot.buffer,Q=ot.type,lt=ot.bytesPerElement,dt=Q===i.INT||Q===i.UNSIGNED_INT||V.gpuType===zl;if(V.isInterleavedBufferAttribute){let at=V.data,Tt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,kt=V.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Dt=0;Dt<F.locationSize;Dt++)x(F.location+Dt,at.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Dt=0;Dt<F.locationSize;Dt++)m(F.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Dt=0;Dt<F.locationSize;Dt++)y(F.location+Dt,tt/F.locationSize,Q,j,Tt*lt,(kt+tt/F.locationSize*Dt)*lt,dt)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<F.locationSize;at++)x(F.location+at,V.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<F.locationSize;at++)m(F.location+at);i.bindBuffer(i.ARRAY_BUFFER,X);for(let at=0;at<F.locationSize;at++)y(F.location+at,tt/F.locationSize,Q,j,tt*lt,tt/F.locationSize*at*lt,dt)}}else if(B!==void 0){let j=B[N];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}_()}function w(){E();for(let P in n){let O=n[P];for(let D in O){let H=O[D];for(let W in H){let q=H[W];for(let B in q)h(q[B].object),delete q[B];delete H[W]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let D in O){let H=O[D];for(let W in H){let q=H[W];for(let B in q)h(q[B].object),delete q[B];delete H[W]}}delete n[P.id]}function v(P){for(let O in n){let D=n[O];for(let H in D){let W=D[H];if(W[P.id]===void 0)continue;let q=W[P.id];for(let B in q)h(q[B].object),delete q[B];delete W[P.id]}}}function b(P){for(let O in n){let D=n[O],H=P.isInstancedMesh===!0?P.id:0,W=D[H];if(W!==void 0){for(let q in W){let B=W[q];for(let N in B)h(B[N].object),delete B[N];delete W[q]}delete D[H],Object.keys(D).length===0&&delete n[O]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function f_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function d_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==pi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Un&&v!==Xn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:S}}function p_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,M=x.clippingState||null;l.value=M,M=h(p,f,y,u);for(let w=0;w!==y;++w)M[w]=e[w];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=u+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,M=u;y!==g;++y,M+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var _p=256,m_=3,g_=20,Op=256,Bp=16,x_=3,__=new z,v_=new Ut,Wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=__}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(v_));let m=new Br(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_p,yc(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===Ss?this._setSize(t.image.length===0?_p:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ec(t,!1,!1),n=Math.log2(t)-m_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=M_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-x_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Op*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function y_(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function M_(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function b_(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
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
	`)}function S_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Yo||u===$o)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new sa(p.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===Yo||u===$o,g=u===Ki||u===Ss;if(p||g){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Wr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new Wr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Yo?f.mapping=Ki:u===$o&&(f.mapping=Ss),f}function l(f){let u=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function w_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let _=g!==null?g.count:m.count-1,y=m.count>=65535?Eo:wo,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(g!==null){let v=g.array;x=g.version;for(let b=0,E=0;b<_;b+=3){let R=v[b+0],P=v[b+1],O=v[b+2];w[E++]=R,w[E++]=P,w[E++]=P,w[E++]=O,w[E++]=O,w[E++]=R}}else{x=m.version;for(let v=0,b=0;v<_;v+=3){let E=v+0,R=v+1,P=v+2;w[b++]=E,w[b++]=R,w[b++]=R,w[b++]=P,w[b++]=P,w[b++]=E}}M.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function T_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let g=0;for(let m=0;m<u;m++)g+=f[m];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function A_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R_(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let E=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*d),v=new Ws(S,M,w,d);v.type=Xn,v.needsUpdate=!0;let b=y*4;for(let R=0;R<d;R++){let P=m[R],O=x[R],D=_[R],H=M*w*4*R;for(let W=0;W<P.count;W++){let q=W*b;u===!0&&(s.fromBufferAttribute(P,W),S[H+q+0]=s.x,S[H+q+1]=s.y,S[H+q+2]=s.z,S[H+q+3]=0),p===!0&&(s.fromBufferAttribute(O,W),S[H+q+4]=s.x,S[H+q+5]=s.y,S[H+q+6]=s.z,S[H+q+7]=0),g===!0&&(s.fromBufferAttribute(D,W),S[H+q+8]=s.x,S[H+q+9]=s.y,S[H+q+10]=s.z,S[H+q+11]=D.itemSize===4?s.w:1)}}f={count:d,texture:v,size:new gt(M,w)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var I_={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[qo]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function P_(i,t,e,n,s,r){let o=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new be;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Kt(h,d),u=new js(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,_=null,y=[],M=!1,w=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),l!==null&&l.setSize(S,v);for(let b=0;b<y.length;b++){let E=y[b];E.setSize&&E.setSize(S,v)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let v=o.width,b=o.height;y.length>0&&a===null&&(a=new Cn(v,b,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(v,b,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(R=>R.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new fi(v,b),r===!0&&(c.format=Ni,c.type=nr)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let R=0;R<y.length;R++){let P=y[R];P.setSize&&P.setSize(v,b),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===Di&&y.length===0)return!1;if(_=v,v!==null){let b=v.width,E=v.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return M===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Di,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,m=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let E=o,R=a;for(let P=0;P<y.length;P++){let O=y[P];O.enabled!==!1&&(O.render(S,R,E,b),O.needsSwap!==!1&&(E=R,R=R===a?l:a))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,d.defines={},pe.getTransfer(p)===Te&&(d.defines.SRGB_TRANSFER="");let P=I_[g];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(_),S.render(f,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var kp=new Rn,Hp=new fi(1,1),Gp=new Ro(1),Vp=new Ws,Wp=new ul,Xp=new Ao,vp=[],yp=[],Mp=new Float32Array(16),bp=new Float32Array(9),Sp=new Float32Array(4);function qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ac(i,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),sn(e,n)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),sn(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),sn(e,n)}}function B_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Rc(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Hp):r=kp,e.setTexture2D(t||r,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wp,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Gp):r=Xp,e.setTextureCube(t||r,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vp,s)}function K_(i){switch(i){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return z_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return k_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function j_(i,t){i.uniform1fv(this.addr,t)}function Q_(i,t){let e=qr(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){let e=qr(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){let e=qr(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){let e=qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){let e=qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){let e=qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rv(i,t){i.uniform1iv(this.addr,t)}function ov(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function hv(i,t){i.uniform2uiv(this.addr,t)}function uv(i,t){i.uniform3uiv(this.addr,t)}function fv(i,t){i.uniform4uiv(this.addr,t)}function dv(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Hp):o=kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function pv(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wp,r[o])}function mv(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(Gp):o=Xp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function gv(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vp,r[o])}function xv(i){switch(i){case 5126:return j_;case 35664:return Q_;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K_(e.type)}},Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function wp(i,t){i.seq.push(t),i.map[t.id]=t}function _v(i,t,e){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),o=Nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wp(e,c===void 0?new zu(a,i,t):new Ou(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Bu(a),wp(e,d)),e=d}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);_v(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ep(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vv=37297,yv=0;function Mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tp=new se;function bv(i){pe._getMatrix(Tp,pe.workingColorSpace,i);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Mv(i.getShaderSource(t),a)}else return r}function Sv(i,t){let e=bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[qo]:"ACESFilmic",[fu]:"AgX",[du]:"Neutral",[uu]:"Custom"};function Ev(i,t){let e=wv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new z;function Tv(){pe.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ia(i){return i!==""}function Rp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(Iv,Pv)}function Pv(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ku(e)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(Lv,Dv)}function Dv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Nv={[Qs]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function Uv(i){return Nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[Ss]:"ENVMAP_MODE_REFRACTION"};function zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function Bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zv(e),d=Bv(e),f=Av(e),u=Rv(r),p=s.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ia).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(g=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ce.tonemapping_pars_fragment:"",e.toneMapping!==Di?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),o=ku(o),o=Rp(o,e),o=Cp(o,e),a=ku(a),a=Rp(a,e),a=Cp(a,e),o=Ip(o),a=Ip(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+g+o,y=x+m+a,M=Ep(s,s.VERTEX_SHADER,_),w=Ep(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",H=P.trim(),W=O.trim(),q=D.trim(),B=!0,N=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let F=Ap(s,M,"vertex"),V=Ap(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+F+`
`+V)}else H!==""?$t("WebGLProgram: Program Info Log:",H):(W===""||q==="")&&(N=!1);N&&(R.diagnostics={runnable:B,programLog:H,vertexShader:{log:W,prefix:g},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new Vr(s,p),b=Cv(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,vv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var Hv=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gu(t),e.set(t,n)),n}},Gu=class{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}};function Gv(i){return i===ws||i===Qo||i===ta}function Vv(i,t,e,n,s,r){let o=new Mo,a=new Hu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,E,R,P,O){let D=R.fog,H=P.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||W,q),N=f[v.type],F=n.precision;v.precision!==null&&(F=n.getMaxPrecision(v.precision),F!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,j=V!==void 0?V.length:0,tt=0;H.morphAttributes.position!==void 0&&(tt=1),H.morphAttributes.normal!==void 0&&(tt=2),H.morphAttributes.color!==void 0&&(tt=3);let ot,X,Q,lt;if(N){let It=Fi[N];ot=It.vertexShader,X=It.fragmentShader}else{ot=v.vertexShader,X=v.fragmentShader;let It=a.getVertexShaderStage(v),le=a.getFragmentShaderStage(v);a.update(v,It,le),Q=It.id,lt=le.id}let dt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Tt=P.isInstancedMesh===!0,kt=P.isBatchedMesh===!0,Dt=!!v.map,Xt=!!v.matcap,Gt=!!B,nt=Gt&&B.isPMREMTexture===!0,pt=!!v.aoMap,mt=!!v.lightMap,Mt=!!v.bumpMap&&v.wireframe===!1,ft=!!v.normalMap,Nt=!!v.displacementMap,Rt=!!v.emissiveMap,Qt=!!v.metalnessMap,Wt=!!v.roughnessMap,ie=v.anisotropy>0,U=v.clearcoat>0,Re=v.diffuseRoughness>0,te=v.dispersion>0,xe=v.retroreflectivity>0,xt=v.iridescence>0,Ce=v.sheen>0,zt=v.transmission>0,Zt=ie&&!!v.anisotropyMap,C=U&&!!v.clearcoatMap,T=U&&!!v.clearcoatNormalMap,$=U&&!!v.clearcoatRoughnessMap,ct=Re&&!!v.diffuseRoughnessMap,rt=xt&&!!v.iridescenceMap,vt=xt&&!!v.iridescenceThicknessMap,bt=Ce&&!!v.sheenColorMap,it=Ce&&!!v.sheenRoughnessMap,st=!!v.specularMap,yt=!!v.specularColorMap,Ft=!!v.specularIntensityMap,L=zt&&!!v.transmissionMap,et=zt&&!!v.thicknessMap,ht=!!v.gradientMap,_t=!!v.alphaMap,Et=v.alphaTest>0,Ct=!!v.alphaHash,jt=!!v.extensions,ut=Di;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ae=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Vt={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:ot,fragmentShader:X,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:kt,batchingColor:kt&&P._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&P.instanceColor!==null,instancingMorph:Tt&&P.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:Xt,envMap:Gt,envMapMode:Gt&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?ae.length-1:null,envMapSize:nt?ae[0].width:null,aoMap:pt,lightMap:mt,bumpMap:Mt,normalMap:ft,displacementMap:Nt,emissiveMap:Rt,normalMapObjectSpace:ft&&v.normalMapType===Jd,normalMapTangentSpace:ft&&v.normalMapType===ea,packedNormalMap:ft&&v.normalMapType===ea&&Gv(v.normalMap.format),metalnessMap:Qt,roughnessMap:Wt,anisotropy:ie,anisotropyMap:Zt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:Re,diffuseRoughnessMap:ct,dispersion:te,retroreflection:xe,iridescence:xt,iridescenceMap:rt,iridescenceThicknessMap:vt,sheen:Ce,sheenColorMap:bt,sheenRoughnessMap:it,specularMap:st,specularColorMap:yt,specularIntensityMap:Ft,transmission:zt,transmissionMap:L,thicknessMap:et,gradientMap:ht,opaque:v.transparent===!1&&v.blending===bs&&v.alphaToCoverage===!1,alphaMap:_t,alphaTest:Et,alphaHash:Ct,combine:v.combine,mapUv:Dt&&u(v.map.channel),aoMapUv:pt&&u(v.aoMap.channel),lightMapUv:mt&&u(v.lightMap.channel),bumpMapUv:Mt&&u(v.bumpMap.channel),normalMapUv:ft&&u(v.normalMap.channel),displacementMapUv:Nt&&u(v.displacementMap.channel),emissiveMapUv:Rt&&u(v.emissiveMap.channel),metalnessMapUv:Qt&&u(v.metalnessMap.channel),roughnessMapUv:Wt&&u(v.roughnessMap.channel),anisotropyMapUv:Zt&&u(v.anisotropyMap.channel),clearcoatMapUv:C&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&u(v.sheenRoughnessMap.channel),specularMapUv:st&&u(v.specularMap.channel),specularColorMapUv:yt&&u(v.specularColorMap.channel),specularIntensityMapUv:Ft&&u(v.specularIntensityMap.channel),transmissionMapUv:L&&u(v.transmissionMap.channel),thicknessMapUv:et&&u(v.thicknessMap.channel),alphaMapUv:_t&&u(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ft||ie),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(Dt||_t),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&ft===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Te,decodeVideoTextureEmissive:Rt&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Je,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function g(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(m(b,v),x(b,v)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let b=f[v.type],E;if(b){let R=Fi[b];E=Mc.clone(R.uniforms)}else E=v.uniforms;return E}function y(v,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new kv(i,b,v,s),c.push(E),h.set(b,E)),E}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function Wv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,g,m,x){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},i[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=o(f),_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=m,_.group=x),t++,_}function l(f,u,p,g,m,x,_){_.reversedDepth===!0&&(m=-m);let y=a(f,u,p,g,m,x);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,u,p,g,m,x){let _=a(f,u,p,g,m,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||Xv),n.length>1&&n.sort(u||Lp),s.length>1&&s.sort(u||Lp)}function d(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Dp,i.set(n,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ut};break;case"SpotLight":e={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zv=0;function Jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){let t=new Yv,e=$v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new _e,o=new _e;function a(c){let h=0,d=0,f=0,u=0,p=0,g=0,m=0,x=0,_=0,y=0,M=0,w=0,S=0,v=0,b=0,E=0;c.sort(Jv);for(let P=0,O=c.length;P<O;P++){let D=c[P],H=D.color,W=D.intensity,q=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*W,d+=H.g*W,f+=H.b*W;else if(D.isSunLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=B;let j=F.getViewportCount();for(let tt=0;tt<j;tt++)n.sunShadowMatrix[g+tt]=F.getMatrix(tt),n.sunShadowCascade[g+tt]=F._cascadeData[tt];g+=j,p++}n.sun[u]=N,u++}else if(D.isDirectionalLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=N,m++}else if(D.isSpotLight){let N=t.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(H).multiplyScalar(W),N.distance=q,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[_]=N;let F=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,F.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[_]=F.matrix,D.castShadow){let V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=B,v++}_++}else if(D.isRectAreaLight){let N=t.get(D);N.color.copy(H).multiplyScalar(W),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=N,y++}else if(D.isPointLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let F=D.shadow,V=e.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=D.shadow.matrix,S++}n.point[x]=N,x++}else if(D.isHemisphereLight){let N=t.get(D);N.skyColor.copy(D.color).multiplyScalar(W),N.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[M]=N,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,R.sunLength=u,R.directionalLength=m,R.pointLength=x,R.spotLength=_,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=b,n.version=Zv++)}function l(c,h){let d=0,f=0,u=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),f++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Np(i){let t=new Kv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Np(i),t.set(s,[a])):r>=o.length?(a=new Np(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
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
}`,ey=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ny=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Up=new _e,na=new z,Uu=new z;function iy(i,t,e){let n=new ms,s=new gt,r=new gt,o=new Fe,a=new zr,l=new Sl,c={},h=e.maxTextureSize,d={[Ms]:dn,[dn]:Ms,[Je]:Je},f=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Qv,fragmentShader:ty}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let x=this.type;this.render=function(S,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ad&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(tr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=S.length;H<W;H++){let q=S[H],B=q.shadow;if(B===void 0){$t("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let N=B.getFrameExtents();s.multiply(N),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,B.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=F,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===kr){if(q.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Cn(s.x,s.y,{format:ws,type:qn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new fi(s.x,s.y,Xn),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=Ti,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xe,B.map.depthTexture.magFilter=Xe}else q.isPointLight?(B.map=new sa(s.x),B.map.depthTexture=new Ro(s.x,Wn)):(B.map=new Cn(s.x,s.y),B.map.depthTexture=new fi(s.x,s.y,Wn)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=Ti,this.type===Qs?(B.map.depthTexture.compareFunction=F?wu:Su,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xe,B.map.depthTexture.magFilter=Xe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,b);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let tt=0;tt<V;tt++){let ot=B.getCamera(tt);if(q.isPointLight){let X=B.camera,Q=B.matrix,lt=q.distance||X.far;lt!==X.far&&(X.far=lt,X.updateProjectionMatrix()),na.setFromMatrixPosition(q.matrixWorld),X.position.copy(na),Uu.copy(X.position),Uu.add(ey[tt]),X.up.copy(ny[tt]),X.lookAt(Uu),X.updateMatrixWorld(),Q.makeTranslation(-na.x,-na.y,-na.z),Up.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Up,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(B.map),i.clear());let X=B.getViewport(tt);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(o)}n=B.getFrustum(tt),M(v,b,ot,q,j,this.type)}B.isPointLightShadow!==!0&&this.type===kr&&_(B,b),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(E,R,P)};function _(S,v){let b=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new Cn(s.x,s.y,{format:ws,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,f,g,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,u,g,null)}function y(S,v,b,E){let R=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,D=v.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let W=H[D];W===void 0&&(W=R.clone(),H[D]=W,v.addEventListener("dispose",w)),R=W}if(R.visible=v.visible,R.wireframe=v.wireframe,E===kr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function M(S,v,b,E,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===kr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=t.update(S),W=S.material;if(Array.isArray(W)){let q=H.groups;for(let B=0,N=q.length;B<N;B++){let F=q[B],V=W[F.materialIndex];if(V&&V.visible){let j=y(S,V,E,P);S.onBeforeShadow(i,S,v,b,H,j,F),i.renderBufferDirect(b,null,H,j,S,F),S.onAfterShadow(i,S,v,b,H,j,F)}}}else if(W.visible){let q=y(S,W,E,P);S.onBeforeShadow(i,S,v,b,H,q,null),i.renderBufferDirect(b,null,H,q,S,null),S.onAfterShadow(i,S,v,b,H,q,null)}}let D=S.children;for(let H=0,W=D.length;H<W;H++)M(D[H],v,b,E,R,P)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let E=c[b],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function sy(i,t){function e(){let L=!1,et=new Fe,ht=null,_t=new Fe(0,0,0,0);return{setMask:function(Et){ht!==Et&&!L&&(i.colorMask(Et,Et,Et,Et),ht=Et)},setLocked:function(Et){L=Et},setClear:function(Et,Ct,jt,ut,ae){ae===!0&&(Et*=ut,Ct*=ut,jt*=ut),et.set(Et,Ct,jt,ut),_t.equals(et)===!1&&(i.clearColor(Et,Ct,jt,ut),_t.copy(et))},reset:function(){L=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,ht=null,_t=null,Et=null;return{setReversed:function(Ct){if(et!==Ct){let jt=t.get("EXT_clip_control");Ct?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),et=Ct;let ut=Et;Et=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(Ct){Ct?at(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Ct){ht!==Ct&&!L&&(i.depthMask(Ct),ht=Ct)},setFunc:function(Ct){if(et&&(Ct=ap[Ct]),_t!==Ct){switch(Ct){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ct}},setLocked:function(Ct){L=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,et&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){L=!1,ht=null,_t=null,Et=null,et=!1}}}function s(){let L=!1,et=null,ht=null,_t=null,Et=null,Ct=null,jt=null,ut=null,ae=null;return{setTest:function(Vt){L||(Vt?at(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Vt){et!==Vt&&!L&&(i.stencilMask(Vt),et=Vt)},setFunc:function(Vt,It,le){(ht!==Vt||_t!==It||Et!==le)&&(i.stencilFunc(Vt,It,le),ht=Vt,_t=It,Et=le)},setOp:function(Vt,It,le){(Ct!==Vt||jt!==It||ut!==le)&&(i.stencilOp(Vt,It,le),Ct=Vt,jt=It,ut=le)},setLocked:function(Vt){L=Vt},setClear:function(Vt){ae!==Vt&&(i.clearStencil(Vt),ae=Vt)},reset:function(){L=!1,et=null,ht=null,_t=null,Et=null,Ct=null,jt=null,ut=null,ae=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],g=null,m=!1,x=null,_=null,y=null,M=null,w=null,S=null,v=null,b=new Ut(0,0,0),E=0,R=!1,P=null,O=null,D=null,H=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,N=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=N>=2);let V=null,j={},tt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),X=new Fe().fromArray(tt),Q=new Fe().fromArray(ot);function lt(L,et,ht,_t){let Et=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(L,Ct),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ht;jt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(et+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Ct}let dt={};dt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Ar),ft(!1),Nt(iu),at(i.CULL_FACE),mt(tr);function at(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Tt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function kt(L,et){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===et&&f[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),f[i.DRAW_FRAMEBUFFER]=et,f[i.READ_FRAMEBUFFER]=et,!0):f[L]===et?!1:(i.bindFramebuffer(L,et),f[L]=et,!0)}function Dt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function Xt(L,et){let ht=p,_t=!1;if(L){ht=u.get(et),ht===void 0&&(ht=[],u.set(et,ht));let Et=L.textures;if(ht.length!==Et.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,jt=Et.length;Ct<jt;Ct++)ht[Ct]=i.COLOR_ATTACHMENT0+Ct;ht.length=Et.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function Gt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let nt={[er]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};nt[Pd]=i.MIN,nt[Ld]=i.MAX;let pt={[Dd]:i.ZERO,[Nd]:i.ONE,[Ud]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[Bd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Od]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(L,et,ht,_t,Et,Ct,jt,ut,ae,Vt){if(L===tr){m===!0&&(Tt(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),L!==Rd){if(L!==x||Vt!==R){if((_!==er||w!==er)&&(i.blendEquation(i.FUNC_ADD),_=er,w=er),Vt)switch(L){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",L);break}else switch(L){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",L);break}y=null,M=null,S=null,v=null,b.set(0,0,0),E=0,x=L,R=Vt}return}Et=Et||et,Ct=Ct||ht,jt=jt||_t,(et!==_||Et!==w)&&(i.blendEquationSeparate(nt[et],nt[Et]),_=et,w=Et),(ht!==y||_t!==M||Ct!==S||jt!==v)&&(i.blendFuncSeparate(pt[ht],pt[_t],pt[Ct],pt[jt]),y=ht,M=_t,S=Ct,v=jt),(ut.equals(b)===!1||ae!==E)&&(i.blendColor(ut.r,ut.g,ut.b,ae),b.copy(ut),E=ae),x=L,R=!1}function Mt(L,et){L.side===Je?Tt(i.CULL_FACE):at(i.CULL_FACE);let ht=L.side===dn;et&&(ht=!ht),ft(ht),L.blending===bs&&L.transparent===!1?mt(tr):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let _t=L.stencilWrite;a.setTest(_t),_t&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function Nt(L){L!==Ed?(at(i.CULL_FACE),L!==O&&(L===iu?i.cullFace(i.BACK):L===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),O=L}function Rt(L){L!==D&&(B&&i.lineWidth(L),D=L)}function Qt(L,et,ht){L?(at(i.POLYGON_OFFSET_FILL),(H!==et||W!==ht)&&(H=et,W=ht,o.getReversed()&&(et=-et,ht=-ht),i.polygonOffset(et,ht))):Tt(i.POLYGON_OFFSET_FILL)}function Wt(L){L?at(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function ie(L){L===void 0&&(L=i.TEXTURE0+q-1),V!==L&&(i.activeTexture(L),V=L)}function U(L,et,ht){ht===void 0&&(V===null?ht=i.TEXTURE0+q-1:ht=V);let _t=j[ht];_t===void 0&&(_t={type:void 0,texture:void 0},j[ht]=_t),(_t.type!==L||_t.texture!==et)&&(V!==ht&&(i.activeTexture(ht),V=ht),i.bindTexture(L,et||dt[L]),_t.type=L,_t.texture=et)}function Re(){let L=j[V];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function xt(){try{i.texSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function $(){try{i.texImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ct(){try{i.texImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function rt(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function vt(L,et){d[L]!==et&&(i.pixelStorei(L,et),d[L]=et)}function bt(L){X.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function it(L){Q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Q.copy(L))}function st(L,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let _t=ht.get(L);_t===void 0&&(_t=i.getUniformBlockIndex(et,L.name),i.uniformBlockBinding(et,_t,_t),ht.set(L,_t))}function yt(L,et,ht){let Et=c.get(et).get(L);l[Et]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ht),l[Et]=ht)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,j={},f={},l={},u=new WeakMap,p=[],g=null,m=!1,x=null,_=null,y=null,M=null,w=null,S=null,v=null,b=new Ut(0,0,0),E=0,R=!1,P=null,O=null,D=null,H=null,W=null,X.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Tt,bindFramebuffer:kt,getBoundFramebuffer:Dt,drawBuffers:Xt,useProgram:Gt,setBlending:mt,setMaterial:Mt,setFlipSided:ft,setCullFace:Nt,setLineWidth:Rt,setPolygonOffset:Qt,setScissorTest:Wt,activeTexture:ie,bindTexture:U,unbindTexture:Re,compressedTexImage2D:te,compressedTexImage3D:xe,texImage2D:$,texImage3D:ct,pixelStorei:vt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:T,texSubImage2D:xt,texSubImage3D:Ce,compressedTexSubImage2D:zt,compressedTexSubImage3D:Zt,scissor:bt,viewport:it,reset:Ft}}function ry(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,g=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,T){return m?new OffscreenCanvas(C,T):vo("canvas")}function _(C,T,$){let ct=1,rt=Zt(C);if((rt.width>$||rt.height>$)&&(ct=$/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let vt=Math.floor(ct*rt.width),bt=Math.floor(ct*rt.height);f===void 0&&(f=x(vt,bt));let it=T?x(vt,bt):f;return it.width=vt,it.height=bt,it.getContext("2d").drawImage(C,0,0,vt,bt),$t("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+vt+"x"+bt+")."),it}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function y(C){return C.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,T,$,ct,rt,vt=!1){if(C!==null){if(i[C]!==void 0)return i[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===i.RED&&($===i.FLOAT&&(it=i.R32F),$===i.HALF_FLOAT&&(it=i.R16F),$===i.UNSIGNED_BYTE&&(it=i.R8),$===i.UNSIGNED_SHORT&&bt&&(it=bt.R16_EXT),$===i.SHORT&&bt&&(it=bt.R16_SNORM_EXT)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.R8UI),$===i.UNSIGNED_SHORT&&(it=i.R16UI),$===i.UNSIGNED_INT&&(it=i.R32UI),$===i.BYTE&&(it=i.R8I),$===i.SHORT&&(it=i.R16I),$===i.INT&&(it=i.R32I)),T===i.RG&&($===i.FLOAT&&(it=i.RG32F),$===i.HALF_FLOAT&&(it=i.RG16F),$===i.UNSIGNED_BYTE&&(it=i.RG8),$===i.UNSIGNED_SHORT&&bt&&(it=bt.RG16_EXT),$===i.SHORT&&bt&&(it=bt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RG8UI),$===i.UNSIGNED_SHORT&&(it=i.RG16UI),$===i.UNSIGNED_INT&&(it=i.RG32UI),$===i.BYTE&&(it=i.RG8I),$===i.SHORT&&(it=i.RG16I),$===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGB8UI),$===i.UNSIGNED_SHORT&&(it=i.RGB16UI),$===i.UNSIGNED_INT&&(it=i.RGB32UI),$===i.BYTE&&(it=i.RGB8I),$===i.SHORT&&(it=i.RGB16I),$===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),$===i.UNSIGNED_INT&&(it=i.RGBA32UI),$===i.BYTE&&(it=i.RGBA8I),$===i.SHORT&&(it=i.RGBA16I),$===i.INT&&(it=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_SHORT&&bt&&(it=bt.RGB16_EXT),$===i.SHORT&&bt&&(it=bt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),T===i.RGBA){let st=vt?_o:pe.getTransfer(rt);$===i.FLOAT&&(it=i.RGBA32F),$===i.HALF_FLOAT&&(it=i.RGBA16F),$===i.UNSIGNED_BYTE&&(it=st===Te?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&bt&&(it=bt.RGBA16_EXT),$===i.SHORT&&bt&&(it=bt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(C,T){let $;return C?T===null||T===Wn||T===nr?$=i.DEPTH24_STENCIL8:T===Xn?$=i.DEPTH32F_STENCIL8:T===Hr&&($=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wn||T===nr?$=i.DEPTH_COMPONENT24:T===Xn?$=i.DEPTH_COMPONENT32F:T===Hr&&($=i.DEPTH_COMPONENT16),$}function b(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xe&&C.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function E(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),g.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function P(C){D(C.target)}function O(C){H(C.target)}function D(C){C.removeEventListener("dispose",P),R(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function H(C){C.removeEventListener("dispose",O),R(C),N(C)}function W(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):D(T))}p.clear(),d.clear()}function q(C){let T=n.get(C);if(T.__webglInit===void 0)return;let $=C.source,ct=u.get($);if(ct){let rt=ct[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&B(C),Object.keys(ct).length===0&&u.delete($)}n.remove(C)}function B(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let $=C.source,ct=u.get($);delete ct[T.__cacheKey],o.memory.textures--}function N(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&D($),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let vt=0;vt<T.__webglFramebuffer[rt].length;vt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][vt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=C.textures;for(let rt=0,vt=ct.length;rt<vt;rt++){let bt=n.get(ct[rt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(C)}let F=0;function V(){F=0}function j(){return F}function tt(C){F=C}function ot(){let C=F;return C>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function X(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function Q(C,T){let $=n.get(C);if(C.isVideoTexture&&Ce(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let ct=C.image;if(ct===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{mt($,C,T);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function lt(C,T){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){mt($,C,T);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function dt(C,T){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){mt($,C,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function at(C,T){let $=n.get(C);if(C.version>0&&$.__version!==C.version){Mt($,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let Tt={[Vs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},kt={[Xe]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[mu]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[$d]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Dt={[jd]:i.NEVER,[Eu]:i.ALWAYS,[Qd]:i.LESS,[Su]:i.LEQUAL,[tp]:i.EQUAL,[wu]:i.GEQUAL,[ep]:i.GREATER,[np]:i.NOTEQUAL};function Xt(C,T){let $=T.magFilter,ct=T.minFilter;if(T.type===Xn&&T.format!==Ti&&T.format!==Ni&&t.has("OES_texture_float_linear")===!1&&(($!==Xe||ct!==Xe&&ct!==Fl)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Xe,ct=ct!==Xe&&ct!==hn&&T.mipmaps.length>0?Fl:Xe),i.texParameteri(C,i.TEXTURE_WRAP_S,Tt[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Tt[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Tt[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,kt[$]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,kt[ct]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xe||T.minFilter!==mu&&T.minFilter!==ji||T.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Gt(C,T){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),E(T));let ct=T.source,rt=u.get(ct);rt===void 0&&(rt={},u.set(ct,rt));let vt=X(T);if(vt!==C.__cacheKey){rt[vt]===void 0&&(rt[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),rt[vt].usedTimes++;let bt=rt[C.__cacheKey];bt!==void 0&&(rt[C.__cacheKey].usedTimes--,bt.usedTimes===0&&B(T)),C.__cacheKey=vt,C.__webglTexture=rt[vt].texture}return $}function nt(C,T,$){return Math.floor(Math.floor(C/$)/T)}function pt(C,T,$,ct){let vt=C.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,ct,T.data);else{vt.sort((Ft,L)=>Ft.start-L.start);let bt=0;for(let Ft=1;Ft<vt.length;Ft++){let L=vt[bt],et=vt[Ft],ht=L.start+L.count,_t=nt(et.start,T.width,4),Et=nt(L.start,T.width,4);et.start<=ht+1&&_t===Et&&nt(et.start+et.count-1,T.width,4)===_t?L.count=Math.max(L.count,et.start+et.count-L.start):(++bt,vt[bt]=et)}vt.length=bt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ft=0,L=vt.length;Ft<L;Ft++){let et=vt[Ft],ht=Math.floor(et.start/4),_t=Math.ceil(et.count/4),Et=ht%T.width,Ct=Math.floor(ht/T.width),jt=_t,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Et,Ct,jt,ut,$,ct,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function mt(C,T,$){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=Gt(C,T),vt=T.source;e.bindTexture(ct,C.__webglTexture,i.TEXTURE0+$);let bt=n.get(vt);if(vt.version!==bt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ut=pe.getPrimaries(pe.workingColorSpace),ae=T.colorSpace===Qi?null:pe.getPrimaries(T.colorSpace),Vt=T.colorSpace===Qi||ut===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let st=_(T.image,!1,s.maxTextureSize);st=zt(T,st);let yt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),L=S(T.internalFormat,yt,Ft,T.normalized,T.colorSpace,T.isVideoTexture);Xt(ct,T);let et,ht=T.mipmaps,_t=T.isVideoTexture!==!0,Et=bt.__version===void 0||rt===!0,Ct=vt.dataReady,jt=b(T,st);if(T.isDepthTexture)L=v(T.format===Ni,T.type),Et&&(_t?e.texStorage2D(i.TEXTURE_2D,1,L,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,L,st.width,st.height,0,yt,Ft,null));else if(T.isDataTexture)if(ht.length>0){_t&&Et&&e.texStorage2D(i.TEXTURE_2D,jt,L,ht[0].width,ht[0].height);for(let ut=0,ae=ht.length;ut<ae;ut++)et=ht[ut],_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,yt,Ft,et.data):e.texImage2D(i.TEXTURE_2D,ut,L,et.width,et.height,0,yt,Ft,et.data);T.generateMipmaps=!1}else _t?(Et&&e.texStorage2D(i.TEXTURE_2D,jt,L,st.width,st.height),Ct&&pt(T,st,yt,Ft)):e.texImage2D(i.TEXTURE_2D,0,L,st.width,st.height,0,yt,Ft,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,L,ht[0].width,ht[0].height,st.depth);for(let ut=0,ae=ht.length;ut<ae;ut++)if(et=ht[ut],T.format!==pi)if(yt!==null)if(_t){if(Ct)if(T.layerUpdates.size>0){let Vt=Du(et.width,et.height,T.format,T.type);for(let It of T.layerUpdates){let le=et.data.subarray(It*Vt/et.data.BYTES_PER_ELEMENT,(It+1)*Vt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,It,et.width,et.height,1,yt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,yt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,L,et.width,et.height,st.depth,0,et.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,yt,Ft,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,L,et.width,et.height,st.depth,0,yt,Ft,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&Et&&e.texStorage2D(i.TEXTURE_2D,jt,L,ht[0].width,ht[0].height);for(let ut=0,ae=ht.length;ut<ae;ut++)et=ht[ut],T.format!==pi?yt!==null?_t?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,yt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,L,et.width,et.height,0,et.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,yt,Ft,et.data):e.texImage2D(i.TEXTURE_2D,ut,L,et.width,et.height,0,yt,Ft,et.data)}else if(T.isDataArrayTexture)if(_t){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,L,st.width,st.height,st.depth),Ct)if(T.layerUpdates.size>0){let ut=Du(st.width,st.height,T.format,T.type);for(let ae of T.layerUpdates){let Vt=st.data.subarray(ae*ut/st.data.BYTES_PER_ELEMENT,(ae+1)*ut/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,st.width,st.height,1,yt,Ft,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,st.width,st.height,st.depth,0,yt,Ft,st.data);else if(T.isData3DTexture)_t?(Et&&e.texStorage3D(i.TEXTURE_3D,jt,L,st.width,st.height,st.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,L,st.width,st.height,st.depth,0,yt,Ft,st.data);else if(T.isFramebufferTexture){if(Et)if(_t)e.texStorage2D(i.TEXTURE_2D,jt,L,st.width,st.height);else{let ut=st.width,ae=st.height;for(let Vt=0;Vt<jt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,L,ut,ae,0,yt,Ft,null),ut>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ut){ut.appendChild(st),d.add(T),ut.onpaint=le=>{let Ke=le.changedElements;for(let ii of d)Ke.includes(ii.image)&&(ii.needsUpdate=!0)},ut.requestPaint();return}let ae;try{ae=ut.getElementImageDefaultSize(st)}catch(le){if(le.name!=="InvalidStateError")throw le;ut.requestPaint();return}let Vt=Math.ceil(ae.width),It=Math.ceil(ae.height);if(Vt===0||It===0)return;(Et||C.__width!==Vt||C.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Vt,C.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Vt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(_t&&Et){let ut=Zt(ht[0]);e.texStorage2D(i.TEXTURE_2D,jt,L,ut.width,ut.height)}for(let ut=0,ae=ht.length;ut<ae;ut++)et=ht[ut],_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,yt,Ft,et):e.texImage2D(i.TEXTURE_2D,ut,L,yt,Ft,et);T.generateMipmaps=!1}else if(_t){if(Et){let ut=Zt(st);e.texStorage2D(i.TEXTURE_2D,jt,L,ut.width,ut.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,L,yt,Ft,st);y(T)&&T.mipmapsAutoUpdate===!0&&M(ct),bt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Mt(C,T,$){if(T.image.length!==6)return;let ct=Gt(C,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let vt=n.get(rt);if(rt.version!==vt.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let bt=pe.getPrimaries(pe.workingColorSpace),it=T.colorSpace===Qi?null:pe.getPrimaries(T.colorSpace),st=T.colorSpace===Qi||bt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ft=T.image[0]&&T.image[0].isDataTexture,L=[];for(let It=0;It<6;It++)!yt&&!Ft?L[It]=_(T.image[It],!0,s.maxCubemapSize):L[It]=Ft?T.image[It].image:T.image[It],L[It]=zt(T,L[It]);let et=L[0],ht=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),Et=S(T.internalFormat,ht,_t,T.normalized,T.colorSpace),Ct=T.isVideoTexture!==!0,jt=vt.__version===void 0||ct===!0,ut=rt.dataReady,ae=b(T,et);Xt(i.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(Et=v(T.format===Ni,T.type),jt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,et.width,et.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,et.width,et.height,0,ht,_t,null)}else if(yt){Ct&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Et,et.width,et.height);for(let It=0;It<6;It++){Vt=L[It].mipmaps;for(let le=0;le<Vt.length;le++){let Ke=Vt[le];T.format!==pi?ht!==null?Ct?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Ke.width,Ke.height,ht,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,Et,Ke.width,Ke.height,0,Ke.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Ke.width,Ke.height,ht,_t,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,Et,Ke.width,Ke.height,0,ht,_t,Ke.data)}}}else{if(Vt=T.mipmaps,Ct&&jt){Vt.length>0&&ae++;let It=Zt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Et,It.width,It.height)}for(let It=0;It<6;It++)if(Ft){Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,L[It].width,L[It].height,ht,_t,L[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,L[It].width,L[It].height,0,ht,_t,L[It].data);for(let le=0;le<Vt.length;le++){let ii=Vt[le].image[It].image;Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,ii.width,ii.height,ht,_t,ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,Et,ii.width,ii.height,0,ht,_t,ii.data)}}else{Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ht,_t,L[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,ht,_t,L[It]);for(let le=0;le<Vt.length;le++){let Ke=Vt[le];Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,ht,_t,Ke.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,Et,ht,_t,Ke.image[It])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),vt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ft(C,T,$,ct,rt,vt){let bt=r.convert($.format,$.colorSpace),it=r.convert($.type),st=S($.internalFormat,bt,it,$.normalized,$.colorSpace),yt=n.get(T),Ft=n.get($);if(Ft.__renderTarget=T,!yt.__hasExternalTextures){let L=Math.max(1,T.width>>vt),et=Math.max(1,T.height>>vt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,vt,st,L,et,T.depth,0,bt,it,null):e.texImage2D(rt,vt,st,L,et,0,bt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,Ft.__webglTexture,0,xe(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,Ft.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(C,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let ct=T.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,vt=v(T.stencilBuffer,rt),bt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(T),vt,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(T),vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,vt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,C)}else{let ct=T.textures;for(let rt=0;rt<ct.length;rt++){let vt=ct[rt],bt=r.convert(vt.format,vt.colorSpace),it=r.convert(vt.type),st=S(vt.internalFormat,bt,it,vt.normalized,vt.colorSpace);xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(T),st,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(T),st,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,st,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(C,T,$){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let vt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||vt.width!==T.width||vt.height!==T.height)&&(vt.width=T.width,vt.height=T.height,T.depthTexture.needsUpdate=!0),ct?at(T.depthTexture,0):Q(T.depthTexture,0);let bt=rt.__webglTexture,it=xe(T),st=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,yt=T.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ti)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,st,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,st,bt,0);else if(T.depthTexture.format===Ni)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,st,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,st,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(C){let T=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ct=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=ct}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let ct=0;ct<6;ct++)Rt(T.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?Rt(T.__webglFramebuffer[0],C,0):Rt(T.__webglFramebuffer,C,0);else if($){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),Nt(T.__webglDepthbuffer[ct],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,vt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Nt(T.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(C,T,$){let ct=n.get(C);T!==void 0&&ft(ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Qt(C)}function ie(C){let T=C.texture,$=n.get(C),ct=n.get(T);C.addEventListener("dispose",O),E(C);let rt=C.textures,vt=C.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,o.memory.textures++),vt){$.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){$.__webglFramebuffer[it]=[];for(let st=0;st<T.mipmaps.length;st++)$.__webglFramebuffer[it][st]=i.createFramebuffer()}else $.__webglFramebuffer[it]=i.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)$.__webglFramebuffer[it]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(bt)for(let it=0,st=rt.length;it<st;it++){let yt=n.get(rt[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&xt(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];$.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[it]);let yt=r.convert(st.format,st.colorSpace),Ft=r.convert(st.type),L=S(st.internalFormat,yt,Ft,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),et=xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,$.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)ft($.__webglFramebuffer[it][st],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else ft($.__webglFramebuffer[it],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let it=0,st=rt.length;it<st;it++){let yt=rt[it],Ft=n.get(yt),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ft.__webglTexture),Xt(L,yt),ft($.__webglFramebuffer,C,yt,i.COLOR_ATTACHMENT0+it,L,0),y(yt)&&M(L)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),Xt(it,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)ft($.__webglFramebuffer[st],C,T,i.COLOR_ATTACHMENT0,it,st);else ft($.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,it,0);y(T)?M(it):T.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Qt(C)}function U(C){let T=C.textures;for(let $=0,ct=T.length;$<ct;$++){let rt=T[$];if(y(rt)&&rt.mipmapsAutoUpdate===!0){let vt=w(C),bt=n.get(rt).__webglTexture;e.bindTexture(vt,bt),M(vt),e.unbindTexture()}}}let Re=[];function te(C){if(C.samples>0){if(xt(C)===!1){let T=C.textures,$=C.width,ct=C.height,rt=i.COLOR_BUFFER_BIT,vt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(C),it=T.length>1;if(it)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let Ft=n.get(T[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,rt,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Re.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let Ft=n.get(T[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xe(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ce(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function zt(C,T){let $=C.colorSpace,ct=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==ps&&$!==Qi&&(pe.getTransfer($)===Te?(ct!==pi||rt!==Un)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",$)),T}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=V,this.getTextureUnits=j,this.setTextureUnits=tt,this.setTexture2D=Q,this.setTexture2DArray=lt,this.setTexture3D=dt,this.setTextureCube=at,this.rebindTextures=Wt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xt,this.dispose=W}function oy(i,t){function e(n,s=Qi){let r,o=pe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===pi)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Zo||n===Jo||n===Ko||n===jo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Qo||n===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Zl)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qo)return r.COMPRESSED_RG11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===_c||n===ta||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:ay,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,g=typeof XRWebGLBinding<"u",m=new Vu,x={},_=e.getContextAttributes(),y=null,M=null,w=[],S=[],v=new gt,b=null,E=null,R=new Mn;R.viewport=new Fe;let P=new Mn;P.viewport=new Fe;let O=[R,P],D=new Nl,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=w[X];return Q===void 0&&(Q=new Pr,w[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=w[X];return Q===void 0&&(Q=new Pr,w[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=w[X];return Q===void 0&&(Q=new Pr,w[X]=Q),Q.getHandSpace()};function q(X){let Q=S.indexOf(X.inputSource);if(Q===-1)return;let lt=w[Q];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||o),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",N);for(let X=0;X<w.length;X++){let Q=S[X];Q!==null&&(S[X]=null,w[X].disconnect(Q))}H=null,W=null,m.reset();for(let X in x)delete x[X];if(t.setRenderTarget(y),u=null,f=null,d=null,s=null,M=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,dt=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?Ni:Ti,dt=_.stencil?nr:Wn);let Tt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Cn(f.textureWidth,f.textureHeight,{format:pi,type:Un,depthTexture:new fi(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Cn(u.framebufferWidth,u.framebufferHeight,{format:pi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(X){for(let Q=0;Q<X.removed.length;Q++){let lt=X.removed[Q],dt=S.indexOf(lt);dt>=0&&(S[dt]=null,w[dt].disconnect(lt))}for(let Q=0;Q<X.added.length;Q++){let lt=X.added[Q],dt=S.indexOf(lt);if(dt===-1){for(let Tt=0;Tt<w.length;Tt++)if(Tt>=S.length){S.push(lt),dt=Tt;break}else if(S[Tt]===null){S[Tt]=lt,dt=Tt;break}if(dt===-1)break}let at=w[dt];at&&at.connect(lt)}}function F(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,lt=X.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),D.near=P.near=R.near=Q,D.far=P.far=R.far=lt,(H!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,W=D.far),D.layers.mask=X.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let dt=X.parent,at=D.cameras;F(D,dt);for(let Tt=0;Tt<at.length;Tt++)F(at[Tt],dt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),V(X,D,dt)};function V(X,Q,lt){lt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=yo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return x[X]};let j=null;function tt(X,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){let lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let dt=!1;lt.length!==D.cameras.length&&(D.cameras.length=0,dt=!0);for(let Dt=0;Dt<lt.length;Dt++){let Xt=lt[Dt],Gt=null;if(u!==null)Gt=u.getViewport(Xt);else{let pt=d.getViewSubImage(f,Xt);Gt=pt.viewport,Dt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let nt=O[Dt];nt===void 0&&(nt=new Mn,nt.layers.enable(Dt),nt.viewport=new Fe,O[Dt]=nt),nt.matrix.fromArray(Xt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Xt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Dt===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),dt===!0&&D.cameras.push(nt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Dt=d.getDepthInformation(lt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(at&&at.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let Dt=0;Dt<lt.length;Dt++){let Xt=lt[Dt].camera;if(Xt){let Gt=x[Xt];Gt||(Gt=new Co,x[Xt]=Gt);let nt=d.getCameraImage(Xt);Gt.sourceTexture=nt}}}}for(let lt=0;lt<w.length;lt++){let dt=S[lt],at=w[lt];dt!==null&&at!==void 0&&at.update(dt,Q,c||o)}j&&j(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let ot=new Fp;ot.setAnimationLoop(tt),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}},cy=new _e,qp=new se;qp.set(-1,0,0,0,1,0,0,0,1);function hy(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Iu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,y,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&u(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,_,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=t.get(x),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let _=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uy(i,t,e,n){let s={},r={};function o(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(_,w);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,v=M.length;S<v;S++){let b=M[S];if(Array.isArray(b))for(let E=0,R=b.length;E<R;E++)h(b[E],S,E,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,w){if(f(_,y,M,w)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let E=0;E<v.length;E++){let R=v[E],P=g(R,!0);d(R,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function d(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,w){let S=_.value,v=y+"_"+M;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let b=w[v],E=!1;for(let R=0;R<S.length;R++)u(S[R],b,R)===!0&&(E=!0);return E}return u(S,w,v)}function u(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,w=16;for(let v=0,b=y.length;v<b;v++){let E=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,P=E.length;R<P;R++){let O=E[R],D=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(y[v])||Array.isArray(O.value),W=M;for(let B=0,N=D.length;B<N;B++){let F=D[B],V=g(F,H),j=M%w,tt=j%V.boundary,ot=j+tt;M+=tt,ot!==0&&w-ot<V.storage&&(M+=w-ot),B===0&&(W=M),M+=V.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let S=M%w;return S>0&&(M+=w-S),_.__size=M,_.__cache={},this}function g(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function dy(){return Ui===null&&(Ui=new To(fy,16,16,ws,qn),Ui.name="DFG_LUT",Ui.minFilter=hn,Ui.magFilter=hn,Ui.wrapS=wi,Ui.wrapT=wi,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Tc=class{constructor(t={}){let{canvas:e=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=u,m=new Set([Vl,Gl,Hl]),x=new Set([Un,Wn,Hr,nr,Ol,Bl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,O=null,D=null,H=null,W=null;this._outputColorSpace=yn;let q=0,B=0,N=null,F=-1,V=null,j=new Fe,tt=new Fe,ot=null,X=new Ut(0),Q=0,lt=e.width,dt=e.height,at=1,Tt=null,kt=null,Dt=new Fe(0,0,lt,dt),Xt=new Fe(0,0,lt,dt),Gt=!1,nt=new ms,pt=new fl,mt=!1,Mt=!1,ft=new _e,Nt=new z,Rt=new Fe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function ie(){return N===null?at:1}let U=n;function Re(A,k){return e.getContext(A,k)}let te,xe,xt,Ce,zt,Zt,C,T,$,ct,rt,vt,bt,it,st,yt,Ft,L,et,ht,_t,Et,Ct;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",It,!1),U===null){let k="webgl2";if(U=Re(k,A),U===null)throw Re(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Jt("WebGLRenderer: "+A.message),A}function jt(){te=new w_(U),te.init(),_t=new oy(U,te),xe=new d_(U,te,t,_t),xt=new sy(U,te),xe.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),D=U.createFramebuffer(),H=U.createFramebuffer(),W=U.createFramebuffer(),Ce=new A_(U),zt=new Wv,Zt=new ry(U,te,xt,zt,xe,_t,Ce),C=new S_(R),T=new Tg(U),Et=new u_(U,T),$=new E_(U,T,Ce,Et),ct=new C_(U,$,T,Et,Ce),L=new R_(U,xe,Zt),st=new p_(zt),rt=new Vv(R,C,te,xe,Et,st),vt=new hy(R,zt),bt=new qv,it=new jv(te),Ft=new h_(R,C,xt,ct,p,l),yt=new iy(R,ct,xe),Ct=new uy(U,Ce,xe,xt),et=new f_(U,te,Ce),ht=new T_(U,te,Ce),Ce.programs=rt.programs,R.capabilities=xe,R.extensions=te,R.properties=zt,R.renderLists=bt,R.shadowMap=yt,R.state=xt,R.info=Ce}g!==Un&&(E=new P_(g,e.width,e.height,a,s,r));let ut=new Wu(R,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(A){A===void 0||A===at||(at=A,this.setSize(lt,dt,!1))},this.getSize=function(A){return A.set(lt,dt)},this.setSize=function(A,k,K=!0){if(ut.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=A,dt=k,e.width=Math.floor(A*at),e.height=Math.floor(k*at),K===!0&&(e.style.width=A+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(lt*at,dt*at).floor()},this.setDrawingBufferSize=function(A,k,K){lt=A,dt=k,at=K,e.width=Math.floor(A*K),e.height=Math.floor(k*K),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(g===Un){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,k,K,Z){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,k,K,Z),xt.viewport(j.copy(Dt).multiplyScalar(ie()).round())},this.getScissor=function(A){return A.copy(Xt)},this.setScissor=function(A,k,K,Z){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,k,K,Z),xt.scissor(tt.copy(Xt).multiplyScalar(ie()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(A){xt.setScissorTest(Gt=A)},this.setOpaqueSort=function(A){Tt=A},this.setTransparentSort=function(A){kt=A},this.getClearColor=function(A){return A.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,K=!0){let Z=0;if(A){let J=!1;if(N!==null){let St=N.texture.format;J=m.has(St)}if(J){let St=N.texture.type,Ot=x.has(St),wt=Ft.getClearColor(),Lt=Ft.getClearAlpha(),qt=wt.r,ee=wt.g,de=wt.b;Ot?(_[0]=qt,_[1]=ee,_[2]=de,_[3]=Lt,U.clearBufferuiv(U.COLOR,0,_)):(y[0]=qt,y[1]=ee,y[2]=de,y[3]=Lt,U.clearBufferiv(U.COLOR,0,y))}else Z|=U.COLOR_BUFFER_BIT}k&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),E!==null&&E.dispose(),Ft.dispose(),bt.dispose(),it.dispose(),Zt.dispose(),zt.dispose(),C.dispose(),ct.dispose(),$.dispose(),Et.dispose(),Ct.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Cf),ut.removeEventListener("sessionend",If),Us.stop()};function ae(A){A.preventDefault(),Au("WebGLRenderer: Context Lost."),P=!0}function Vt(){Au("WebGLRenderer: Context Restored."),P=!1;let A=Ce.autoReset,k=yt.enabled,K=yt.autoUpdate,Z=yt.needsUpdate,J=yt.type;jt(),Ce.autoReset=A,yt.enabled=k,yt.autoUpdate=K,yt.needsUpdate=Z,yt.type=J}function It(A){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let k=A.target;k.removeEventListener("dispose",le),Ke(k)}function Ke(A){ii(A),zt.remove(A)}function ii(A){let k=zt.get(A).programs;k!==void 0&&(k.forEach(function(K){rt.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,K,Z,J,St){k===null&&(k=Qt);let Ot=J.isMesh&&J.matrixWorld.determinantAffine()<0,wt=h0(A,k,K,Z,J);xt.setMaterial(Z,Ot);let Lt=K.index,qt=1;if(Z.wireframe===!0){if(Lt=$.getWireframeAttribute(K),Lt===void 0)return;qt=2}let ee=K.drawRange,de=K.attributes.position,Ht=ee.start*qt,ue=(ee.start+ee.count)*qt;St!==null&&(Ht=Math.max(Ht,St.start*qt),ue=Math.min(ue,(St.start+St.count)*qt)),Lt!==null?(Ht=Math.max(Ht,0),ue=Math.min(ue,Lt.count)):de!=null&&(Ht=Math.max(Ht,0),ue=Math.min(ue,de.count));let $e=ue-Ht;if($e<0||$e===1/0)return;Et.setup(J,Z,wt,K,Lt);let Ne,Ie=et;if(Lt!==null&&(Ne=T.get(Lt),Ie=ht,Ie.setIndex(Ne)),J.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*ie()),Ie.setMode(U.LINES)):Ie.setMode(U.TRIANGLES);else if(J.isLine){let gn=Z.linewidth;gn===void 0&&(gn=1),xt.setLineWidth(gn*ie()),J.isLineSegments?Ie.setMode(U.LINES):J.isLineLoop?Ie.setMode(U.LINE_LOOP):Ie.setMode(U.LINE_STRIP)}else J.isPoints?Ie.setMode(U.POINTS):J.isSprite&&Ie.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Ie.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let gn=J._multiDrawStarts,Bt=J._multiDrawCounts,Tn=J._multiDrawCount,we=Lt?T.get(Lt).bytesPerElement:1,Fs=zt.get(Z).currentProgram.getUniforms();for(let xn=0;xn<Tn;xn++)Fs.setValue(U,"_gl_DrawID",xn),Ie.render(gn[xn]/we,Bt[xn])}else if(J.isInstancedMesh)Ie.renderInstances(Ht,$e,J.count);else if(K.isInstancedBufferGeometry){let gn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bt=Math.min(K.instanceCount,gn);Ie.renderInstances(Ht,$e,Bt)}else Ie.render(Ht,$e)};function Rf(A,k,K,Z){O!==null&&A.isNodeMaterial&&O.setObject(Z,A),mt===!0&&st.setState(A,K,!1),A.transparent===!0&&A.side===Je&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,ro(A,k,Z),A.side=Ms,A.needsUpdate=!0,ro(A,k,Z),A.side=Je):ro(A,k,Z)}this.compile=function(A,k,K=null){K===null&&(K=A),O!==null&&O.renderStart(A,k,K),S=it.get(K),S.init(k),b.push(S),K.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),A!==K&&A.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Mt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,Mt),mt===!0&&st.setGlobalState(this.clippingPlanes,k),O!==null&&yt.render(S.state.shadowsArray,K,k);let Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let St=J.material;if(St)if(Array.isArray(St))for(let Ot=0;Ot<St.length;Ot++){let wt=St[Ot];Rf(wt,K,k,J),Z.add(wt)}else Rf(St,K,k,J),Z.add(St)}),S=b.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(A,k,K=null){let Z=this.compile(A,k,K);return new Promise(J=>{function St(){if(Z.forEach(function(Ot){let Lt=zt.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(Ot)}),Z.size===0){J(A);return}setTimeout(St,10)}te.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ph=null;function l0(A){ph&&ph(A)}function Cf(){Us.stop()}function If(){Us.start()}let Us=new Fp;Us.setAnimationLoop(l0),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(A){ph=A,ut.setAnimationLoop(A),A===null?Us.stop():Us.start()},ut.addEventListener("sessionstart",Cf),ut.addEventListener("sessionend",If),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(A,k);let K=ut.enabled===!0&&ut.isPresenting===!0,Z=E!==null&&(N===null||K)&&E.begin(R,N);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,N),S=it.get(A,b.length),S.init(k),S.state.textureUnits=Zt.getTextureUnits(),b.push(S),ft.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?pt.setFromArrayCamera(k):nt.setFromProjectionMatrix(ft,Qn,k.reversedDepth),Mt=this.localClippingEnabled,mt=st.init(this.clippingPlanes,Mt),w=bt.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ot=R.xr.getDepthSensingMesh();Ot!==null&&mh(Ot,k,-1/0,R.sortObjects)}mh(A,k,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(Tt,kt),Wt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Wt&&Ft.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&st.beginShadows();let J=S.state.shadowsArray;if(yt.render(J,A,k),mt===!0&&st.endShadows(),(Z&&E.hasRenderPass())===!1){let Ot=w.opaque,wt=w.transmissive;if(S.setupLights(),k.isArrayCamera){let Lt=k.cameras;if(wt.length>0)for(let qt=0,ee=Lt.length;qt<ee;qt++){let de=Lt[qt];Lf(Ot,wt,A,de)}Wt&&Ft.render(A);for(let qt=0,ee=Lt.length;qt<ee;qt++){let de=Lt[qt];Pf(w,A,de,de.viewport)}}else wt.length>0&&Lf(Ot,wt,A,k),Wt&&Ft.render(A),Pf(w,A,k)}N!==null&&B===0&&(Zt.updateMultisampleRenderTarget(N),Zt.updateRenderTargetMipmap(N)),Z&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),Et.resetDefaultState(),F=-1,V=null,b.pop(),b.length>0?(S=b[b.length-1],Zt.setTextureUnits(S.state.textureUnits),mt===!0&&st.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,O!==null&&O.renderEnd()};function mh(A,k,K,Z){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ot=k.isArrayCamera?pt:nt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){Z&&Rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ft);let wt=ct.update(A),Lt=A.material;Lt.visible&&w.push(A,wt,Lt,K,Rt.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Ot=k.isArrayCamera?pt:nt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){let wt=ct.update(A),Lt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rt.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Rt.copy(wt.boundingSphere.center)),Rt.applyMatrix4(A.matrixWorld).applyMatrix4(ft)),Array.isArray(Lt)){let qt=wt.groups;for(let ee=0,de=qt.length;ee<de;ee++){let Ht=qt[ee],ue=Lt[Ht.materialIndex];ue&&ue.visible&&w.push(A,wt,ue,K,Rt.z,Ht,k)}}else Lt.visible&&w.push(A,wt,Lt,K,Rt.z,null,k)}}}let St=A.children;for(let Ot=0,wt=St.length;Ot<wt;Ot++)mh(St[Ot],k,K,Z)}function Pf(A,k,K,Z){let{opaque:J,transmissive:St,transparent:Ot}=A;S.setupLightsView(K),mt===!0&&st.setGlobalState(R.clippingPlanes,K),Z&&xt.viewport(j.copy(Z)),J.length>0&&_a(J,k,K),St.length>0&&_a(St,k,K),Ot.length>0&&_a(Ot,k,K),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Lf(A,k,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Ht=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Cn(1,1,{generateMipmaps:!0,type:Ht?qn:Un,minFilter:ji,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let St=S.state.transmissionRenderTarget[Z.id],Ot=Z.viewport||j;St.setSize(Ot.z*R.transmissionResolutionScale,Ot.w*R.transmissionResolutionScale);let wt=R.getRenderTarget(),Lt=R.getActiveCubeFace(),qt=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor(X),Q=R.getClearAlpha(),Q<1&&R.setClearColor(16777215,.5),R.clear(),Wt&&Ft.render(K);let ee=R.toneMapping;R.toneMapping=Di;let de=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),mt===!0&&st.setGlobalState(R.clippingPlanes,Z),_a(A,K,Z),Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ue=0,$e=k.length;ue<$e;ue++){let Ne=k[ue],{object:Ie,geometry:gn,material:Bt,group:Tn}=Ne;if(Bt.side===Je&&Ie.layers.test(Z.layers)){let we=Bt.side;Bt.side=dn,Bt.needsUpdate=!0,Df(Ie,K,Z,gn,Bt,Tn),Bt.side=we,Bt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St))}R.setRenderTarget(wt,Lt,qt),R.setClearColor(X,Q),de!==void 0&&(Z.viewport=de),R.toneMapping=ee}function _a(A,k,K){let Z=k.isScene===!0?k.overrideMaterial:null;for(let J=0,St=A.length;J<St;J++){let Ot=A[J],{object:wt,geometry:Lt,group:qt}=Ot,ee=Ot.material;ee.allowOverride===!0&&Z!==null&&(ee=Z),wt.layers.test(K.layers)&&Df(wt,k,K,Lt,ee,qt)}}function Df(A,k,K,Z,J,St){O!==null&&J.isNodeMaterial&&O.setObject(A,J),A.onBeforeRender(R,k,K,Z,J,St),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(R,k,K,Z,A,St),J.transparent===!0&&J.side===Je&&J.forceSinglePass===!1?(J.side=dn,J.needsUpdate=!0,R.renderBufferDirect(K,k,Z,J,A,St),J.side=Ms,J.needsUpdate=!0,R.renderBufferDirect(K,k,Z,J,A,St),J.side=Je):R.renderBufferDirect(K,k,Z,J,A,St),A.onAfterRender(R,k,K,Z,J,St)}function Nf(A){let k=0;for(let K of A)K.texture!==null&&k++;return k}function ro(A,k,K){k.isScene!==!0&&(k=Qt);let Z=zt.get(A),J=S.state.lights,St=S.state.shadowsArray,Ot=J.state.version,wt=rt.getParameters(A,J.state,St,k,K,S.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(wt),qt=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let ee=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=C.get(A.envMap||Z.environment,ee),Z.envMapRotation=Z.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",le),qt=new Map,Z.programs=qt,Z.programVariants=new Map);let de=qt.get(Lt);if(de!==void 0){if(Z.currentProgram===de&&Z.lightsStateVersion===Ot)return Ff(A,wt),de}else wt.uniforms=rt.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,K,wt),A.onBeforeCompile(wt,R),de=rt.acquireProgram(wt,Lt),qt.set(Lt,de),Z.uniforms=wt.uniforms;let Ht=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=st.uniform),Ff(A,wt),Z.needsLights=f0(A),Z.lightsStateVersion=Ot,Z.needsLights&&(Ht.ambientLightColor.value=J.state.ambient,Ht.sunLights.value=J.state.sun,Ht.sunLightShadows.value=J.state.sunShadow,Ht.directionalLights.value=J.state.directional,Ht.directionalLightShadows.value=J.state.directionalShadow,Ht.spotLights.value=J.state.spot,Ht.spotLightShadows.value=J.state.spotShadow,Ht.rectAreaLights.value=J.state.rectArea,Ht.ltc_1.value=J.state.rectAreaLTC1,Ht.ltc_2.value=J.state.rectAreaLTC2,Ht.pointLights.value=J.state.point,Ht.pointLightShadows.value=J.state.pointShadow,Ht.hemisphereLights.value=J.state.hemi,Ht.sunShadowMatrix.value=J.state.sunShadowMatrix,Ht.sunShadowCascade.value=J.state.sunShadowCascade,Ht.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ht.spotLightMatrix.value=J.state.spotLightMatrix,Ht.spotLightMap.value=J.state.spotLightMap,Ht.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Nf(S.state.lightProbeGridArray),Z.currentProgram=de,Z.uniformsList=null,de}function c0(A,k,K,Z,J){let St=zt.get(A),Ot=St.currentProgram.id+","+Z+","+J,wt=St.programVariants.get(Ot);return wt===void 0?(wt=ro(A,k,K),St.programVariants.set(Ot,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=Z,St.toneMapping=J),wt}function Uf(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Vr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Ff(A,k){let K=zt.get(A);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function h0(A,k,K,Z,J){k.isScene!==!0&&(k=Qt),Zt.resetTextureUnits();let St=k.fog,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,wt=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:pe.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qt=C.get(Z.envMap||Ot,Lt),ee=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,de=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!K.morphAttributes.position,ue=!!K.morphAttributes.normal,$e=!!K.morphAttributes.color,Ne=Di;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ne=R.toneMapping);let Ie=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,gn=Ie!==void 0?Ie.length:0,Bt=zt.get(Z),Tn=S.state.lights;if(mt===!0&&(Mt===!0||A!==V)){let Be=A===V&&Z.id===F;st.setState(Z,A,Be)}let we=!1,Fs=!1;Z.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Tn.state.version||J.isBatchedMesh&&Bt.batching===!1||!J.isBatchedMesh&&Bt.batching===!0||J.isBatchedMesh&&Bt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Bt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Bt.instancing===!1||!J.isInstancedMesh&&Bt.instancing===!0||J.isSkinnedMesh&&Bt.skinning===!1||!J.isSkinnedMesh&&Bt.skinning===!0||J.isInstancedMesh&&Bt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Bt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Bt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Bt.instancingMorph===!1&&J.morphTexture!==null||Bt.envMap!==qt||Z.fog===!0&&Bt.fog!==St||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==st.numPlanes||Bt.numIntersection!==st.numIntersection)||Bt.vertexAlphas!==ee||Bt.vertexTangents!==de||Bt.morphTargets!==Ht||Bt.morphNormals!==ue||Bt.morphColors!==$e||Bt.morphTargetsCount!==gn||Bt.numLightProbeGrids!==Nf(S.state.lightProbeGridArray)?we=!0:(Bt.outputColorSpace!==wt||Bt.toneMapping!==Ne)&&(Fs=!0):(we=!0,Bt.__version=Z.version);let xn=Bt.currentProgram;(we===!0||Fs===!0)&&(xn=Fs===!0?c0(Z,k,J,wt,Ne):ro(Z,k,J),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,xn,Bt));let va=!1,cs=!1,zs=!1,ve=xn.getUniforms(),ln=Bt.uniforms;if(xt.useProgram(xn.program)&&(va=!0,cs=!0,zs=!0),Z.id!==F&&(F=Z.id,cs=!0),va||V!==A){xt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",A.projectionMatrix),ve.setValue(U,"viewMatrix",A.matrixWorldInverse);let en=ve.map.cameraPosition;en!==void 0&&en.setValue(U,Nt.setFromMatrixPosition(A.matrixWorld)),xe.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ve.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,cs=!0,zs=!0)}if(Bt.needsLights&&(Tn.state.sunShadowMap.length>0&&ve.setValue(U,"sunShadowMap",Tn.state.sunShadowMap,Zt),Tn.state.directionalShadowMap.length>0&&ve.setValue(U,"directionalShadowMap",Tn.state.directionalShadowMap,Zt),Tn.state.spotShadowMap.length>0&&ve.setValue(U,"spotShadowMap",Tn.state.spotShadowMap,Zt),Tn.state.pointShadowMap.length>0&&ve.setValue(U,"pointShadowMap",Tn.state.pointShadowMap,Zt)),J.isSkinnedMesh){ve.setOptional(U,J,"bindMatrix"),ve.setOptional(U,J,"bindMatrixInverse");let Be=J.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(U,"boneTexture",Be.boneTexture,Zt))}J.isBatchedMesh&&(ve.setOptional(U,J,"batchingTexture"),ve.setValue(U,"batchingTexture",J._matricesTexture,Zt),ve.setOptional(U,J,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",J._indirectTexture,Zt),ve.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",J._colorsTexture,Zt));let si=K.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&L.update(J,K,xn),(cs||Bt.receiveShadow!==J.receiveShadow)&&(Bt.receiveShadow=J.receiveShadow,ve.setValue(U,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=dy()),cs){if(ve.setValue(U,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights&&u0(ln,zs),St&&Z.fog===!0&&vt.refreshFogUniforms(ln,St),vt.refreshMaterialUniforms(ln,Z,at,dt,S.state.transmissionRenderTarget[A.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Be=M,en=0;for(let Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(Be.textures[en]=Mi.texture,Be.min[en]=Mi.boundingBox.min,Be.max[en]=Mi.boundingBox.max,Be.resolution[en]=Mi.resolution,Be.intensity[en]=Mi.intensity,en++);for(let Mi in Be)Be[Mi].length=en;ln.probesSH.value=Be.textures,ln.probesMin.value=Be.min,ln.probesMax.value=Be.max,ln.probesResolution.value=Be.resolution,ln.probesIntensity.value=Be.intensity}Vr.upload(U,Uf(Bt),ln,Zt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Vr.upload(U,Uf(Bt),ln,Zt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ve.setValue(U,"center",J.center),ve.setValue(U,"modelViewMatrix",J.modelViewMatrix),ve.setValue(U,"normalMatrix",J.normalMatrix),ve.setValue(U,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Be=Z.uniformsGroups;for(let en=0,Mi=Be.length;en<Mi;en++){let Of=Be[en];Ct.update(Of,xn),Ct.bind(Of,xn)}}return xn}function u0(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function f0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,k,K){let Z=zt.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=k,zt.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let K=zt.get(A);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,K=0){N=A,q=k,B=K;let Z=null,J=!1,St=!1;if(A){let wt=zt.get(A);if(wt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(U.FRAMEBUFFER,wt.__webglFramebuffer),j.copy(A.viewport),tt.copy(A.scissor),ot=A.scissorTest,xt.viewport(j),xt.scissor(tt),xt.setScissorTest(ot),F=-1;return}else if(wt.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(wt.__hasExternalTextures)Zt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ee=A.depthTexture;if(wt.__boundDepthTexture!==ee){if(ee!==null&&zt.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(St=!0);let qt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[k])?Z=qt[k][K]:Z=qt[k],J=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?Z=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[K]:Z=qt,j.copy(A.viewport),tt.copy(A.scissor),ot=A.scissorTest}else j.copy(Dt).multiplyScalar(at).round(),tt.copy(Xt).multiplyScalar(at).round(),ot=Gt;if(K!==0&&(Z=D),xt.bindFramebuffer(U.FRAMEBUFFER,Z)&&xt.drawBuffers(A,Z),xt.viewport(j),xt.scissor(tt),xt.setScissorTest(ot),J){let wt=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,K)}else if(St){let wt=k;for(let Lt=0;Lt<A.textures.length;Lt++){let qt=zt.get(A.textures[Lt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,K,wt)}}else if(A!==null&&K!==0){let wt=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,K)}F=-1};function zf(A){let k=zt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=xe.textureFormatReadable(A.format),k.__typeReadable=xe.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,K,Z,J,St,Ot,wt=0){if(!(A&&A.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=xt.getBoundFramebuffer(U.READ_FRAMEBUFFER);xt.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);try{let ee=A.textures[wt],de=ee.format,Ht=ee.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+wt);let ue=zf(ee);if(ue.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Z&&K>=0&&K<=A.height-J&&U.readPixels(k,K,Z,J,_t.convert(de),_t.convert(Ht),St)}finally{xt.bindFramebuffer(U.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,k,K,Z,J,St,Ot,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(k>=0&&k<=A.width-Z&&K>=0&&K<=A.height-J){let qt=xt.getBoundFramebuffer(U.READ_FRAMEBUFFER);xt.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);let ee=A.textures[wt],de=ee.format,Ht=ee.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+wt);let ue=zf(ee);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.bufferData(U.PIXEL_PACK_BUFFER,St.byteLength,U.STREAM_READ),U.readPixels(k,K,Z,J,_t.convert(de),_t.convert(Ht),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(U.READ_FRAMEBUFFER,qt);let Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await op(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,St),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($e),U.deleteSync(Ne),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,K=0){let Z=Math.pow(2,-K),J=Math.floor(A.image.width*Z),St=Math.floor(A.image.height*Z),Ot=k!==null?k.x:0,wt=k!==null?k.y:0;Zt.setTexture2D(A,0),xt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Ot,wt,J,St),xt.unbindTexture()},this.copyTextureToTexture=function(A,k,K=null,Z=null,J=0,St=0){let Ot,wt,Lt,qt,ee,de,Ht,ue,$e,Ne=A.isCompressedTexture?A.mipmaps[St]:A.image;if(K!==null)Ot=K.max.x-K.min.x,wt=K.max.y-K.min.y,Lt=K.isBox3?K.max.z-K.min.z:1,qt=K.min.x,ee=K.min.y,de=K.isBox3?K.min.z:0;else{let ve=Math.pow(2,-J);Ot=Math.floor(A.width*ve),wt=Math.floor(A.height*ve),A.isDataArrayTexture?Lt=Ne.depth:A.isData3DTexture?Lt=Math.floor(Ne.depth*ve):Lt=1,qt=0,ee=0,de=0}Z!==null?(Ht=Z.x,ue=Z.y,$e=Z.z):(Ht=0,ue=0,$e=0);let Ie=_t.convert(k.format),gn=_t.convert(k.type),Bt;k.isData3DTexture?(Zt.setTexture3D(k,0),Bt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Zt.setTexture2DArray(k,0),Bt=U.TEXTURE_2D_ARRAY):(Zt.setTexture2D(k,0),Bt=U.TEXTURE_2D),xt.activeTexture(U.TEXTURE0),xt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),xt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),xt.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Tn=xt.getParameter(U.UNPACK_ROW_LENGTH),we=xt.getParameter(U.UNPACK_IMAGE_HEIGHT),Fs=xt.getParameter(U.UNPACK_SKIP_PIXELS),xn=xt.getParameter(U.UNPACK_SKIP_ROWS),va=xt.getParameter(U.UNPACK_SKIP_IMAGES);xt.pixelStorei(U.UNPACK_ROW_LENGTH,Ne.width),xt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ne.height),xt.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),xt.pixelStorei(U.UNPACK_SKIP_ROWS,ee),xt.pixelStorei(U.UNPACK_SKIP_IMAGES,de);let cs=A.isDataArrayTexture||A.isData3DTexture,zs=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ve=zt.get(A),ln=zt.get(k),si=zt.get(ve.__renderTarget),Be=zt.get(ln.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,si.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let en=0;en<Lt;en++)cs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,J,de+en),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(k).__webglTexture,St,$e+en)),U.blitFramebuffer(qt,ee,qt+Ot,ee+wt,Ht,ue,Ht+Ot,ue+wt,U.DEPTH_BUFFER_BIT,U.NEAREST);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||zt.has(A)){let ve=zt.get(A),ln=zt.get(k);xt.bindFramebuffer(U.READ_FRAMEBUFFER,H),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let si=0;si<Lt;si++)cs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.__webglTexture,J,de+si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,J),zs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,St,$e+si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,St),J!==0?U.blitFramebuffer(qt,ee,qt+Ot,ee+wt,Ht,ue,Ht+Ot,ue+wt,U.COLOR_BUFFER_BIT,U.NEAREST):zs?U.copyTexSubImage3D(Bt,St,Ht,ue,$e+si,qt,ee,Ot,wt):U.copyTexSubImage2D(Bt,St,Ht,ue,qt,ee,Ot,wt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else zs?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Bt,St,Ht,ue,$e,Ot,wt,Lt,Ie,gn,Ne.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,St,Ht,ue,$e,Ne.width,Ne.height,Lt,Ie,Ne.data):U.texSubImage3D(Bt,St,Ht,ue,$e,Ot,wt,Lt,Ie,gn,Ne):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,St,Ht,ue,Ot,wt,Ie,gn,Ne.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,St,Ht,ue,Ne.width,Ne.height,Ie,Ne.data):U.texSubImage2D(U.TEXTURE_2D,St,Ht,ue,Ot,wt,Ie,gn,Ne);xt.pixelStorei(U.UNPACK_ROW_LENGTH,Tn),xt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we),xt.pixelStorei(U.UNPACK_SKIP_PIXELS,Fs),xt.pixelStorei(U.UNPACK_SKIP_ROWS,xn),xt.pixelStorei(U.UNPACK_SKIP_IMAGES,va),St===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Bt),xt.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),xt.unbindTexture()},this.resetState=function(){q=0,B=0,N=null,xt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Yt={time:{value:0},night:{value:0},wet:{value:0},hor:{value:new Ut},top:{value:new Ut},sun:{value:new z(0,1,0)},sunc:{value:new Ut}},Cc=new Ut,tn={v:0},Yp={},G=i=>Yp[i]||(Cc.set(i),Yp[i]=[Cc.r,Cc.g,Cc.b]);function pn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var re=class{constructor(t=!1,e=!1){this.p=[],this.n=[],this.c=[],this.f=t?[]:null,this.l=e?[]:null,this.i=[],this.lw=[0,0]}v(t,e,n,s,r,o,a,l=0,c=0,h=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.f&&this.f.push(l,c,h),this.l&&this.l.push(this.lw[0],this.lw[1]),this.p.length/3-1}quad(t,e,n,s,r,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],d=s[0]-t[0],f=s[1]-t[1],u=s[2]-t[2];o=[c*u-h*f,h*d-l*u,l*f-c*d];let p=Math.hypot(...o)||1;o=o.map(g=>g/p)}let a=[t,e,n,s].map(l=>this.v(l[0],l[1],l[2],o[0],o[1],o[2],r));this.i.push(a[0],a[1],a[2],a[0],a[2],a[3])}box(t,e,n,s,r,o,a,l=0,c=1,h=1,d=!1){let f=Math.cos(l),u=Math.sin(l),p=s/2,g=o/2,m=(y,M,w)=>[t+y*f+w*u,M,n-y*u+w*f],x=[m(-p,e,-g),m(p,e,-g),m(p,e,g),m(-p,e,g)],_=[m(-p*c,e+r,-g*h),m(p*c,e+r,-g*h),m(p*c,e+r,g*h),m(-p*c,e+r,g*h)];for(let y=0;y<4;y++){let M=(y+1)%4;this.quad(x[M],x[y],_[y],_[M],a)}this.quad(_[3],_[2],_[1],_[0],a),d&&this.quad(x[0],x[1],x[2],x[3],a)}cyl(t,e,n,s,r,o,a=8,l="y",c=s,h=o){let d=[],f=l==="x";for(let u=0;u<=a;u++){let p=u/a*Math.PI*2,g=Math.cos(p),m=Math.sin(p);f?d.push(this.v(t,e+g*s,n+m*s,0,g,m,o),this.v(t+r,e+g*c,n+m*c,0,g,m,o)):d.push(this.v(t+m*s,e,n+g*s,m,0,g,o),this.v(t+m*c,e+r,n+g*c,m,0,g,o))}for(let u=0;u<a;u++){let p=u*2;this.i.push(d[p],d[p+2],d[p+1],d[p+1],d[p+2],d[p+3])}for(let u of f?[0,1]:[1]){let p=u?c:s;if(p<.01)continue;let g=f?[u?1:-1,0,0]:[0,1,0],m=f?this.v(t+u*r,e,n,...g,h):this.v(t,e+r,n,...g,h),x=[];for(let _=0;_<=a;_++){let y=_/a*Math.PI*2,M=Math.cos(y)*p,w=Math.sin(y)*p;x.push(f?this.v(t+u*r,e+M,n+w,...g,h):this.v(t+w,e+r,n+M,...g,h))}for(let _=0;_<a;_++)u?this.i.push(m,x[_],x[_+1]):this.i.push(m,x[_+1],x[_])}}ball(t,e,n,s,r,o,a,l=a,c=7,h=5,d=0,f=Math.random){let u=[],p=[];for(let g=0;g<=h;g++)for(let m=0;m<=c;m++)p.push(m===c?p[p.length-c]:1+(f()-.5)*d);for(let g=0;g<=h;g++){let m=g/h*Math.PI,x=Math.cos(m),_=Math.sin(m);for(let y=0;y<=c;y++){let M=y/c*Math.PI*2,w=p[g*(c+1)+y],S=(x+1)/2,v=[0,1,2].map(b=>l[b]+(a[b]-l[b])*S);u.push(this.v(t+Math.sin(M)*_*s*w,e+x*r*w,n+Math.cos(M)*_*o*w,Math.sin(M)*_,x,Math.cos(M)*_,v))}}for(let g=0;g<h;g++)for(let m=0;m<c;m++){let x=g*(c+1)+m,_=x+c+1;this.i.push(u[x],u[_],u[x+1],u[x+1],u[_],u[_+1])}}loft(t,e,n=!0){let s=t.map(([h,d])=>[...d.map(([f,u])=>[f,u,h]),...d.slice().reverse().map(([f,u])=>[-f,u,h])]),r=s[0].length,o=s.map(h=>h.map(()=>[0,0,0])),a=[];for(let h=0;h<s.length-1;h++)for(let d=0;d<r;d++){let f=(d+1)%r;a.push([[h,d],[h,f],[h+1,d]],[[h+1,d],[h,f],[h+1,f]])}let l=h=>s[h].reduce((d,f)=>d+f[1],0)/r;for(let h of a){let[d,f,u]=h.map(([y,M])=>s[y][M]),p=[0,1,2].map(y=>f[y]-d[y]),g=[0,1,2].map(y=>u[y]-d[y]),m=[p[1]*g[2]-p[2]*g[1],p[2]*g[0]-p[0]*g[2],p[0]*g[1]-p[1]*g[0]],x=l(h[0][0]);m[0]*(d[0]+f[0]+u[0])+m[1]*(d[1]+f[1]+u[1]-3*x)<0&&(m=m.map(y=>-y),h.reverse());for(let[y,M]of h)for(let w=0;w<3;w++)o[y][M][w]+=m[w]}let c=s.map((h,d)=>h.map((f,u)=>{let p=o[d][u],g=Math.hypot(...p)||1;return this.v(f[0],f[1],f[2],p[0]/g,p[1]/g,p[2]/g,e)}));for(let h of a)this.i.push(...h.map(([d,f])=>c[d][f]));if(n)for(let h of[0,s.length-1]){let d=[0,0,s[h][0][2]>s[s.length-1-h][0][2]?1:-1],f=s[h].map(u=>this.v(u[0],u[1],u[2],...d,e));for(let u=1;u<r-1;u++)d[2]>0?this.i.push(f[0],f[u],f[u+1]):this.i.push(f[0],f[u+1],f[u])}}geo(){let t=new be,e=(n,s,r)=>t.setAttribute(n,new Ue(new Float32Array(s),r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.f&&e("fuv",this.f,3),this.l&&e("limb",this.l,2),t.setIndex(this.p.length/3>65535?new Ue(new Uint32Array(this.i),1):new Ue(new Uint16Array(this.i),1)),t}},rn='"Baloo 2","Noto Sans Devanagari",sans-serif';function In(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n}function ti(i,t){let e=new Li(i);return e.colorSpace=yn,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Vs),e}function jp(i,t){let e=new Uint8Array(i*i*4*t.length);t.forEach((s,r)=>{let o=In(i,i,h=>{h.fillStyle="#000",h.fillRect(0,0,i,i),h.scale(i/256,i/256)}),l=In(i,i,h=>{h.scale(i/256,i/256),s(h,o.getContext("2d"),pn(r*77+5))}).getContext("2d").getImageData(0,0,i,i).data,c=o.getContext("2d").getImageData(0,0,i,i).data;for(let h=0;h<i;h++)for(let d=0;d<i;d++){let f=(h*i+d)*4,u=(r*i*i+(i-1-h)*i+d)*4;e[u]=l[f],e[u+1]=l[f+1],e[u+2]=l[f+2],e[u+3]=c[f]}});let n=new Ws(e,i,i,t.length);return n.colorSpace=yn,n.wrapS=n.wrapT=Vs,n.minFilter=ji,n.magFilter=hn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var py=`varying vec3 vW, vNw; uniform vec3 hor, top, sunD, sunc; uniform float night, wet;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec3 skyAt(vec3 r){ vec3 c = mix(hor, top, pow(clamp(r.y * 1.5, 0., 1.), .6)); float s = max(dot(r, sunD), 0.); return c + sunc * (pow(s, 40.) * .35 + pow(s, 500.) * 4.) * (1. - night) * step(0., sunD.y); }
`,Qp=i=>{Object.assign(i.uniforms,{hor:Yt.hor,top:Yt.top,sunD:Yt.sun,sunc:Yt.sunc,night:Yt.night,wet:Yt.wet}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+py)},tm="if (wet > .01) { vec3 V = normalize(cameraPosition - vW); float pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float t = time * 1.4; vec2 q = fract(vW.xz * .9) - .5; float id = h2(floor(vW.xz * .9)), rg = fract(t + id); float rr = sin((length(q) - rg * .5) * 40.) * exp(-14. * abs(length(q) - rg * .5)) * (1. - rg); vec3 N = normalize(vec3(rr * q.x * 1.2, 1., rr * q.y * 1.2)); float f = pow(1. - max(dot(N, V), 0.), 4.); totalEmissiveRadiance += skyAt(reflect(-V, N)) * (.03 + .8 * f) * mix(.28, 1., pd) * wet * (1. - night * .3); }";function Yu(i){return tn.v||(i.onBeforeCompile=t=>{Qp(t),t.uniforms.time=Yt.time,t.fragmentShader=t.fragmentShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= (.8 + .4 * n2(vW.xz * .045)) * (.9 + .2 * n2(vW.xz * .31)) * mix(1., .62, wet);`).replace("#include <emissivemap_fragment>",tm)}),i}function $u(i,t=!1,e=!1){let n=new Ee({vertexColors:!0});return n.customProgramCacheKey=()=>`city${tn.v}${t?"w":"r"}${e?1:0}`,tn.v?(n.onBeforeCompile=s=>{s.uniforms.night=Yt.night,s.uniforms.wet=Yt.wet,i&&(s.uniforms.tA={value:i}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`);let r=i?"tx = texture(tA, vec3(vF.xy, floor(vF.z + .5)));":t?"vec2 c = fract(vF.xy * 2.); float shop = step(9.5, vF.z), w = shop > .5 ? step(.08, c.x) * step(c.x, .92) * step(.05, vF.y) * step(vF.y, .68) : step(.25, c.x) * step(c.x, .72) * step(.32, c.y) * step(c.y, .74); tx = vec4(mix(vec3(.9), shop > .5 ? vec3(.14, .09, .06) : vec3(.1, .15, .19), w), w);":"float l = floor(vF.z + .5); tx = vec4(l < 3.5 ? vec3(.14) : l < 4.5 ? vec3(.42, .26, .19) : l < 5.5 ? vec3(.2, .17, .14) : l < 6.5 ? vec3(.32, .26, .08) : l < 7.5 ? vec3(.46, .44, .39) : vec3(.5), 0.);";s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${i?"uniform highp sampler2DArray tA; ":""}uniform float night, wet; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>",`{ ${r} } diffuseColor.rgb *= tx.rgb * mix(1., ${t?".85":".7"}, wet);`),t&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>","if (night > .01) { vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; totalEmissiveRadiance += mix(vec3(1., .8, .5) * .5, tx.rgb, .5) * tx.a * night * (.2 + 1.2 * step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5))); }"))},n):(n.onBeforeCompile=s=>{Qp(s),s.uniforms.tA={value:i},s.uniforms.time=Yt.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray tA; uniform float time; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>","tx = texture(tA, vec3(vF.xy, floor(vF.z + .5))); diffuseColor.rgb *= tx.rgb; "+(t?"{ float g = n2(vec2(vW.x + vW.z, vW.y) * vec2(.55, .16)), g2 = n2(vec2(vW.x - vW.z, vW.y * .5) * 1.7); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .75, .67), smoothstep(.5, .95, g) * .55) * (.92 + .16 * g2) * mix(1., .8, wet); }":"diffuseColor.rgb *= (.84 + .32 * n2(vW.xz * .07)) * (.93 + .14 * n2(vW.xz * .8)) * mix(1., .5, wet);")).replace("#include <normal_fragment_maps>",t&&e?"{ vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition); float l = dot(tx.rgb, vec3(.33)); vec2 dl = vec2(dFdx(l), dFdy(l)) * .1 * (1. - smoothstep(25., 60., length(vViewPosition))); vec3 r1 = cross(dp2, normal), r2 = cross(normal, dp1); float dt = dot(dp1, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dl.x * r1 + dl.y * r2)); }":"").replace("#include <emissivemap_fragment>",t?`vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; float on = step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5));
        totalEmissiveRadiance += tx.rgb * tx.a * night * (.25 + 1.9 * on);
        if (vF.z < 7.5) { float gl = smoothstep(.8, .95, tx.a); if (gl > 0.) { vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(vNw)); R = normalize(R + (vec3(h2(cell), h2(cell + 3.), h2(cell + 5.)) - .5) * .07); vec3 c = R.y > 0. ? skyAt(R) : hor * vec3(.42, .36, .28); float f = .1 + .75 * pow(1. - max(dot(vNw, V), 0.), 3.); totalEmissiveRadiance += c * f * gl * (1. - night * .75); diffuseColor.rgb *= 1. - gl * f * .6; } }`:tm)},n)}var sr=(i,t,e,n,s=.12,r=3)=>{i.globalAlpha=s;for(let o=0;o<e;o++)i.fillStyle=n[o%n.length],i.fillRect(t()*256,t()*256,1+t()*r,1+t()*r);i.globalAlpha=1};function ts(i,t,e="#f2ede2"){i.fillStyle=e,i.fillRect(0,0,256,256),sr(i,t,500,["#fff","#b5a88f","#8d8371"],.1,5);for(let n=0;n<7;n++){let s=t()*256,r=i.createLinearGradient(0,0,0,200);r.addColorStop(0,"rgba(70,58,42,.13)"),r.addColorStop(1,"rgba(70,58,42,0)"),i.fillStyle=r,i.fillRect(s,0,4+t()*12,90+t()*110)}}function Yn(i,t,e,n,s,r,o={}){i.fillStyle="rgba(40,30,20,.35)",i.fillRect(e-3,n+r,s+10,7),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e-4,n-4,s+8,r+8);let a=i.createLinearGradient(e,n,e+s,n+r);if(a.addColorStop(0,"#2c3a44"),a.addColorStop(.5,"#5c7482"),a.addColorStop(1,"#22303a"),i.fillStyle=a,i.fillRect(e,n,s,r),o.curtain&&(i.fillStyle=o.curtain,i.globalAlpha=.65,i.fillRect(e,n,s*.33,r),i.globalAlpha=1),i.fillStyle=o.frame||"#6b4a30",i.fillRect(e+s/2-1.5,n,3,r),o.grill!==!1){i.strokeStyle="#d9d3c6",i.lineWidth=1.2,i.beginPath();for(let l=1;l<6;l++)i.moveTo(e,n+r*l/6),i.lineTo(e+s,n+r*l/6);i.stroke()}o.chajja!==!1&&(i.fillStyle="#cfc6b4",i.fillRect(e-12,n-16,s+24,8),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(e-12,n-8,s+24,7)),t.fillStyle="#fff",t.fillRect(e,n,s,r)}function Xu(i){i.fillStyle="#d6cdbb",i.fillRect(0,0,256,6),i.fillRect(0,128,256,6),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,6,256,4),i.fillRect(0,134,256,4)}function $p(i,t,e){i.fillStyle="#e8e8e4",i.fillRect(t,e,26,17),i.fillStyle="#7d8080",i.beginPath(),i.arc(t+10,e+8.5,6.5,0,7),i.fill(),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(t,e+17,26,4)}var my=[(i,t,e)=>{ts(i,e),Xu(i);for(let n of[40,168])Yn(i,t,32,n,56,56,{curtain:"#c9784a"}),Yn(i,t,164,n,56,56,{curtain:"#7a9a6a"})},(i,t,e)=>{ts(i,e);for(let n of[0,128]){i.fillStyle="rgba(30,24,18,.35)",i.fillRect(8,n+14,240,78),i.fillStyle="#5a3c26",i.fillRect(38,n+26,40,68),Yn(i,t,120,n+30,90,44,{chajja:!1,grill:!1}),i.fillStyle="#e6dfd0",i.fillRect(0,n+92,256,10),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(0,n+102,256,6),i.strokeStyle="#4a4e52",i.lineWidth=2,i.beginPath();for(let s=4;s<256;s+=9)i.moveTo(s,n+62),i.lineTo(s,n+92);i.moveTo(0,n+62),i.lineTo(256,n+62),i.stroke()}i.fillStyle="#c4524a",i.fillRect(150,66,16,24),i.fillStyle="#3f7fae",i.fillRect(172,66,20,18),i.fillStyle="#e8b93c",i.fillRect(60,194,18,22)},(i,t,e)=>{ts(i,e),i.fillStyle="rgba(150,72,40,.55)",i.fillRect(0,0,36,256),i.fillRect(120,0,16,256),Xu(i);for(let n of[40,168])Yn(i,t,48,n,60,50,{frame:"#f4f4f0"}),Yn(i,t,156,n,60,50,{frame:"#f4f4f0"});$p(i,60,104),$p(i,178,232)},(i,t,e)=>{ts(i,e),Xu(i);for(let n of[36,164])for(let s of[18,104,190])Yn(i,t,s,n,44,62,{frame:"#3d5c78",chajja:!1})},(i,t,e)=>{i.fillStyle="#b9c2c6",i.fillRect(0,0,256,256);for(let n of[16,144]){for(let s=0;s<256;s+=32){let r=i.createLinearGradient(s,n,s+32,n+86);r.addColorStop(0,"#6f97ab"),r.addColorStop(.5,"#36566a"),r.addColorStop(1,"#4d7487"),i.fillStyle=r,i.fillRect(s+1,n,30,86),t.fillStyle="#ddd",t.fillRect(s+1,n,30,86)}i.fillStyle="#dfe3e4",i.fillRect(0,n+90,256,12)}},(i,t,e)=>{ts(i,e,"#efe3cc"),i.fillStyle="#a4502f",i.fillRect(0,0,256,18),i.fillRect(0,128,256,18),i.fillRect(120,0,14,256);for(let n of[40,168])Yn(i,t,16,n,88,58,{frame:"#f4f4f0",grill:!1}),Yn(i,t,150,n,88,58,{frame:"#f4f4f0",grill:!1})},(i,t,e)=>{ts(i,e,"#e6dfd0"),sr(i,e,60,["#8b8171","#6f685a"],.05,40),i.fillStyle="#8b8f8e",i.fillRect(200,0,5,256),i.fillRect(196,80,13,4),i.fillRect(196,210,13,4),Yn(i,t,70,44,34,34,{chajja:!1})},(i,t,e)=>{i.fillStyle="#a65a3a",i.fillRect(0,0,256,256);for(let n=0;n<32;n++)for(let s=-1;s<16;s++)i.fillStyle=["#b4653f","#9c4f31","#a85c3b","#bb7048"][e()*4|0],i.fillRect(s*17+n%2*8,n*8,15.5,6.6);i.fillStyle="#a59c8d",i.fillRect(0,0,256,9),i.fillRect(0,128,256,9),i.fillRect(0,0,10,256),Yn(i,t,90,44,60,52,{chajja:!1}),Yn(i,t,90,172,60,52,{chajja:!1})}];function Zp(i,t,e,n,s,r,o,a){i.fillStyle="#cfc7b6",i.fillRect(e,0,128,256),i.fillStyle=s,i.fillRect(e+3,14,122,58),i.strokeStyle=r,i.lineWidth=2.5,i.strokeRect(e+7,18,114,50),t.fillStyle="#999",t.fillRect(e+3,14,122,58),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle";let l=34;do i.font=`700 ${l}px ${rn}`,l-=2;while(i.measureText(n).width>104&&l>10);if(i.fillText(n,e+64,46),a){i.fillStyle="#8f9aa0",i.fillRect(e+8,80,112,164),i.fillStyle="rgba(30,40,46,.4)";for(let c=80;c<244;c+=8)i.fillRect(e+8,c,112,3)}else{let c=i.createLinearGradient(0,80,0,244);c.addColorStop(0,"#5b4630"),c.addColorStop(1,"#2a2019"),i.fillStyle=c,i.fillRect(e+8,80,112,164),t.fillStyle="#e8e8e8",t.fillRect(e+8,80,112,130);let h=["#d6453d","#f0b429","#3f8f5f","#3b78b5","#eee","#c96fa0","#e67e35"],d=o()*3|0,f=e+8;if(d===0)for(let u=0;u<4;u++){let p=112+u*26;i.fillStyle="#7a5a3a",i.fillRect(f,p,112,3);for(let g=0;g<9;g++){let m=11+o()*9,x=h[o()*7|0],_=7+o()*4;o()<.12||(i.fillStyle=x,i.globalAlpha=.8,i.fillRect(f+3+g*12.2,p-m,_,m),i.fillStyle="#fff",i.globalAlpha=.35,i.fillRect(f+4+g*12.2,p-m*.7,_-2,m*.3),i.globalAlpha=1)}}else if(d===1){for(let u=0;u<8;u++){let p=h[o()*7|0],g=48+o()*48;i.fillStyle=p,i.globalAlpha=.82,i.fillRect(f+3+u*13.6,86,11.5,g),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(f+10+u*13.6,86,4,g),i.fillStyle="#ffe9a8",i.fillRect(f+3+u*13.6,82+g,11.5,3),i.globalAlpha=1}i.fillStyle="rgba(20,14,10,.45)",i.fillRect(f,182,112,22)}else{for(let u=0;u<14;u++){i.fillStyle=h[u*3%7];for(let p=0;p<5;p++)i.fillRect(f+2+u*8,84+p*7,6,5.5)}i.fillStyle="#e8d9b8",i.beginPath(),i.arc(f+78,148,8,0,7),i.fill(),i.fillStyle="#8a5a3c",i.beginPath(),i.arc(f+78,147,7,0,7),i.fill(),i.fillStyle=h[o()*4|0],i.fillRect(f+64,156,28,48);for(let u=0;u<4;u++)i.fillStyle=["#d9b36a","#c98a4a","#e9dcc0","#b9803f"][u],i.beginPath(),i.ellipse(f+10+u*13,194,7,10,0,0,7),i.fill()}i.fillStyle="#8a6a48",i.fillRect(e+8,204,112,40),i.fillStyle="#b08a5e",i.fillRect(e+8,200,112,7)}i.fillStyle="#9a9284",i.fillRect(e,244,128,12)}var Jp=[["\u0938\u0902\u0917\u0935\u093E\u0930\u0940 \u0915\u093F\u0930\u093E\u0928\u093E","#c62f2b","#fff7dd"],["\u0926\u0935\u0908 \u0926\u0941\u0915\u093E\u0928","#fff","#138a4b"],["\u092C\u0941\u0927\u093E\u0930\u0942 \u091A\u093E\u0939\u093E","#f3b21b","#7c1f14"],["\u092E\u094B\u092C\u093E\u0907\u0932 \u0938\u0941\u0927\u093E\u0930","#1f3f8f","#ffe14d"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E","#e8621d","#fff6d8"],["\u092A\u093E\u0928 \u0920\u0947\u0932\u093E","#17603a","#ffe14d"],["\u0932\u0941\u0917\u0930\u093E \u0926\u0941\u0915\u093E\u0928","#a3195b","#fff"],["\u0920\u0947\u0920\u0930\u0940 \u0916\u0941\u0930\u092E\u0940","#ffd23d","#b3201c"],["\u092A\u0928\u0939\u0940 \u0926\u0941\u0915\u093E\u0928","#28577a","#fff"],["\u0917\u0941\u092A\u091A\u0941\u092A","#23232b","#7fe0ff"],["\u092E\u0939\u0924\u093E\u0930\u0940 \u092D\u094B\u091C\u0928\u093E\u0932\u092F","#f0f0ea","#c0261f"],["\u0938\u093E\u0917 \u092D\u093E\u091C\u0940","#e9f5ff","#1f7a3d"]],gy=[(i,t,e)=>{ts(i,e),i.fillStyle="#b8a98d",i.fillRect(0,150,256,106),Yn(i,t,26,70,62,74,{curtain:"#c9a24a"}),i.fillStyle="#5a3a22",i.fillRect(150,62,62,194),i.fillStyle="#7a5233",i.fillRect(156,70,23,180),i.fillRect(183,70,23,180),i.fillStyle="#cfc6b4",i.fillRect(136,44,90,9)},(i,t,e)=>{ts(i,e,"#e9e0cf"),i.fillStyle="#2f4a62",i.fillRect(40,96,130,160),i.strokeStyle="#8fa9bd",i.lineWidth=3,i.beginPath();for(let n=48;n<170;n+=13)i.moveTo(n,100),i.lineTo(n,250);i.stroke(),i.fillStyle="#b05c3a",i.fillRect(24,76,16,180),i.fillRect(170,76,16,180),Yn(i,t,200,96,40,60),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,0,256,20)},...[0,2,4,6,8,10].map(i=>(t,e,n)=>{Zp(t,e,0,...Jp[i],n),Zp(t,e,128,...Jp[i+1],n,i%4===2)}),(i,t,e)=>{ts(i,e,"#efe3cc"),i.fillStyle="rgba(50,40,34,.8)";for(let n of[20,148])i.fillRect(n,90,88,166),i.beginPath(),i.arc(n+44,90,44,Math.PI,0),i.fill(),t.fillStyle="#888",t.fillRect(n,90,88,130);i.fillStyle="#a4502f",i.fillRect(0,0,256,22),i.fillRect(118,22,20,234)}],em=i=>jp(i,[...my,...gy]),ra=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,256,256),sr(i,t,2600,["#2b2b2d","#8d8a84","#55534f","#a8a29a"],.16,2.4),i.strokeStyle="rgba(25,25,26,.28)",i.lineWidth=1.2;for(let n=0;n<4;n++){i.beginPath();let s=40+t()*176,r=t()*256;i.moveTo(s,r);for(let o=0;o<7;o++)i.lineTo(s+=(t()-.5)*34,r+=t()*22);i.stroke()}i.fillStyle="rgba(35,35,37,.22)";for(let n=0;n<3;n++)i.fillRect(30+t()*150,t()*200,26+t()*34,20+t()*34)},qu=(i,t,e=.9)=>{for(let n of[0,1]){let s=i.createLinearGradient(n?256:0,0,n?256-t:t,0);s.addColorStop(0,`rgba(186,160,120,${e})`),s.addColorStop(1,"rgba(186,160,120,0)"),i.fillStyle=s,i.fillRect(n?256-t:0,0,t,256)}},Kp=i=>{for(let t of[70,186]){let e=i.createLinearGradient(t-26,0,t+26,0);e.addColorStop(0,"rgba(30,30,32,0)"),e.addColorStop(.5,"rgba(30,30,32,.2)"),e.addColorStop(1,"rgba(30,30,32,0)"),i.fillStyle=e,i.fillRect(t-26,0,52,256)}},nm=i=>jp(i,[(t,e,n)=>{ra(t,n,"#6a6967"),Kp(t),qu(t,16),t.fillStyle="#e9dfb8",t.globalAlpha=.85,t.fillRect(124,0,7,128),t.fillStyle="#efece2",t.fillRect(12,0,4,256),t.fillRect(240,0,4,256),t.globalAlpha=1},(t,e,n)=>{ra(t,n,"#646362"),Kp(t),qu(t,12),t.fillStyle="#efece2",t.globalAlpha=.85,t.fillRect(125,0,6,100),t.fillRect(10,0,5,256),t.fillStyle="#e8c34a",t.fillRect(241,0,5,256),t.globalAlpha=1},(t,e,n)=>{ra(t,n,"#6f6d69"),qu(t,26,.8)},(t,e,n)=>ra(t,n,"#646362"),(t,e,n)=>{t.fillStyle="#b9a893",t.fillRect(0,0,256,256);for(let s=0;s<16;s++)for(let r=0;r<8;r++)t.fillStyle=(r+s)%2?["#b8674a","#ad5e43","#c07152"][n()*3|0]:["#c3b7a2","#b5a993"][n()*2|0],t.fillRect(r*32+1,s*16+1,30,14)},(t,e,n)=>{t.fillStyle="#8b8074",t.fillRect(0,0,256,256),sr(t,n,4200,["#5d554c","#b5aa9b","#75695c"],.5,5);for(let s=0;s<10;s++)t.fillStyle="#b3aea4",t.fillRect(48,s*25.6+6,160,9);for(let s of[76,172])t.fillStyle="#5b3a28",t.fillRect(s,0,8,256),t.fillStyle="#d5d2cc",t.fillRect(s+2,0,3.4,256)},t=>{for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8b81f":"#26262a",t.fillRect(0,e*64,256,64)},(t,e,n)=>{t.fillStyle="#b9b4a9",t.fillRect(0,0,256,256),sr(t,n,900,["#8f8a80","#d8d4ca","#6d695f"],.16,7),t.fillStyle="rgba(60,56,50,.4)",t.fillRect(0,0,256,2)},(t,e,n)=>{ra(t,n,"#646362"),t.fillStyle="#efece2",t.globalAlpha=.82;for(let s=0;s<8;s++)t.fillRect(s*32+6,0,18,256);t.globalAlpha=1}]),im=()=>ti(In(512,512,i=>{i.scale(2,2);let t=pn(9);i.fillStyle="#b8a283",i.fillRect(0,0,256,256),sr(i,t,5200,["#9b8566","#cdb999","#ab9474","#857457"],.2,1.8);for(let e=0;e<900;e++){i.fillStyle=["#8d9656","#7d8748","#a3a066"][t()*3|0],i.globalAlpha=.13;let n=t()*256,s=t()*256,r=1+t()*13;i.beginPath(),i.arc(n,s,r,0,7),i.fill()}i.globalAlpha=1}),!0),sm=()=>ti(In(256,256,i=>{let t=pn(4);i.fillStyle="#728a43",i.fillRect(0,0,256,256),sr(i,t,5e3,["#4f6b2c","#8fa556","#a3a864","#5f7a36"],.35,4)}),!0);function es(i,t={}){let e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.); vColor.rgb = color;
#ifdef USE_INSTANCING_COLOR
if (min(color.r, min(color.g, color.b)) > .98) vColor.rgb *= instanceColor.rgb;
#endif`),t.glow&&(n.uniforms.night=Yt.night,n.uniforms.brake=t.brake||{value:0},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float night, brake;`).replace("#include <emissivemap_fragment>","if (vColor.r > .97 && vColor.b > .6 && vColor.b < .75) totalEmissiveRadiance += vec3(1., .84, .5) * night * 5.; else if (vColor.r > .6 && vColor.r < .66 && vColor.g < .012 && vColor.b < .012) totalEmissiveRadiance += vec3(1., .03, .02) * (.1 + night * 1.6 + brake * 3.);"))},i}function xy(){return ti(In(256,256,t=>{let e=pn(21);for(let n=0;n<230;n++){let s=e()*6.283,r=Math.sqrt(e())*104,o=120+e()*135|0;t.save(),t.translate(128+Math.cos(s)*r,128+Math.sin(s)*r),t.rotate(e()*6.283),t.fillStyle=`rgb(${o},${o},${o})`,t.beginPath(),t.ellipse(0,0,15+e()*8,6+e()*3,0,0,7),t.fill(),t.strokeStyle="rgba(40,40,40,.35)",t.lineWidth=1,t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke(),t.restore()}t.fillStyle="#fff",t.fillRect(0,226,30,30)}))}function rm(){let i=new Ee({map:xy(),alphaTest:.38,vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Yt.time,t.uniforms.wet=Yt.wet,t.vertexShader=`uniform float time, wet;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; { float k = max(0., position.y - 1.6) * (.012 + wet * .02), p = time * 1.7 + instanceMatrix[3].x + position.y * .8; transformed.x += sin(p) * k; transformed.z += cos(p * .83) * k; }")},i}var ye=G("#17181b"),gi=G("#1c2a33"),Lc=G("#1a1a1c"),Bi=G("#b9bdc0"),He=G("#ffffff"),ns=G("#d01818"),s2=G("#ff9a1f"),xi=G("#fff6d8"),Oi=G("#8a5a3c"),oa=G("#15100d");function lm(i=.31,t=.2){let e=new re;if(t<.06)return cm(e,0,0,0,i,t),e.geo();e.cyl(-t/2,0,0,i,t,Lc,14,"x"),e.cyl(-t/2-.012,0,0,i*.62,t+.024,Bi,10,"x"),e.cyl(-t/2-.02,0,0,i*.2,t+.04,ye,6,"x");for(let n=0;n<5;n++){let s=n/5*6.283;e.box(0,Math.cos(s)*i*.4-.03,Math.sin(s)*i*.4,t+.03,.06,.06,ye)}return e.geo()}function cm(i,t,e,n,s,r){let a=(l,c,h)=>[t+h,e+Math.cos(l)*c,n+Math.sin(l)*c];for(let l=0;l<18;l++){let c=l/18*6.283,h=(l+1)/18*6.283;for(let[d,f,u]of[[s,r/2,Lc],[s*.9,r*.3,Bi]]){let p=d*.92;for(let g of[1,-1]){let m=[a(c,d,g*f),a(h,d,g*f),a(h,p,g*f),a(c,p,g*f)];g<0&&m.reverse(),i.quad(...m,u)}i.quad(a(c,d,-f),a(h,d,-f),a(h,d,f),a(c,d,f),u),i.quad(a(h,p,-f),a(c,p,-f),a(c,p,f),a(h,p,f),u)}if(l%2)for(let d of[.004,-.004]){let f=.006/s,u=[a(c-f,s*.85,d),a(c+f,s*.85,d),a(c+.3,.02,d),a(c-.3,.02,d)];d<0&&u.reverse(),i.quad(...u,Bi)}}i.cyl(t-.04,e,n,.028,.08,Bi,6,"x")}var $n=(i,t,e,n,s,r=.2)=>{if(r<.045)return cm(i,t,e,n,s,r);i.cyl(t-r/2,e,n,s,r,Lc,12,"x"),i.cyl(t-r/2-.012,e,n,s*.6,r+.024,Bi,8,"x")},Se=(i,t,e,n=.1)=>[[i*.8,t],[i,t+n],[i,(t+e)/2],[i*.985,e-n],[i*.88,e]],Ic=(i,t,e,n)=>[[i,t],[e+(i-e)*.12,n-.07],[e-.07,n]];function Pc(i,t,e,n,s,r={}){i.box(t,e,n,.38,.55,.24,s,0,.9,.8),i.ball(t,e+.72,n,.115,.14,.125,r.helmet||oa,r.helmet||Oi,8,6),i.box(t,e+.62,n+.07,.15,.12,.1,Oi),r.legs!==!1&&(i.box(t,e-.06,n+.22,.36,.16,.46,r.pants||G("#2d3444")),i.box(t,e-.42,n+.42,.32,.42,.14,r.pants||G("#2d3444")));for(let o of[-1,1])i.box(t+o*.23,e+.2,n+.17,.09,.1,.42,r.arms||s)}var zi=(i,t,e)=>{let n=e-t;return[[i*.8,t],[i*.955,t+n*.07],[i*.992,t+n*.26],[i,t+n*.55],[i*.985,t+n*.78],[i*.945,t+n*.92],[i*.84,e]]},Zu=(i,t,e,n,s,r,o)=>{let a=[[t[0],t[1],t[2]-n],[t[0],t[1],t[2]+n],[e[0],e[1],e[2]+s],[e[0],e[1],e[2]-s]];r>0&&a.reverse(),i.quad(...a,o)};function om(i,t,e){let n=t.w/2,s=t.l/2,r=.24,o=t.belt,a=He,l=t.cab,c=t.box?1:0,h=G("#c9cdd0");i.loft([[-s,zi(n*.84,r+.16,o-.16)],[-s+.05,zi(n*.92,r+.06,o-.06)],[-s+.2,zi(n*.98,r,o)],[-s*.5,zi(n,r-.02,o+.02)],[s*.3,zi(n,r-.02,o+.01)],[l[3]+.02,zi(n*.995,r-.01,o-.02)],[s*.78,zi(n*.975,r,o-.08-(1-c)*.04)],[s-.2,zi(n*.93,r+.02,o-.15-(1-c)*.06)],[s-.06,zi(n*.86,r+.06,o-.19-(1-c)*.04)],[s,zi(n*.8,r+.12,o-.26-(1-c)*.02)]],a);let d=n*.9,f=n*.73,u=t.h-.05;i.loft([[l[0],Ic(n*.86,o-.06,n*.7,o)],[l[1],Ic(d+.02,o-.06,f+.01,u)],[l[2],Ic(d+.02,o-.06,f+.01,u)],[l[3],Ic(n*.88,o-.14,n*.74,o-.02)]],gi);let p=(g,m)=>[[f*g+.035,m-.075],[f*g+.02,m-.02],[f*g*.8,m+.012],[f*g*.4,m+.03]];i.loft([[l[1]-.16,p(.94,u-.035)],[l[1]+.05,p(1,u+.01)],[(l[1]+l[2])/2,p(1.01,u+.035)],[l[2]-.1,p(1,u+.01)],[l[2]+.1,p(.95,u-.05)]],a);for(let g of[-1,1]){let m=M=>g*(d+.045+(f-d)*M),x=l[1],_=l[2],y=(x+_)/2+.12;Zu(i,[m(0),o-.03,l[3]-.1],[m(1),u-.03,_+.02],.055,.05,g,a),Zu(i,[m(0),o-.03,y],[m(1),u-.03,y-.04],.05,.045,g,ye),Zu(i,[m(0),o-.03,x-.02+(c?-.05:.1)],[m(1),u-.03,x+.1],c?.15:.24,.16,g,a),i.box(g*(d+.035),o-.035,(l[3]+x)/2,.03,.035,l[3]-x+.1,ye);for(let M of[t.wz,-t.wz])i.cyl(g*n-(g>0?.1:-.085),.33,M,.4,.017,ye,18,"x"),e&&$n(i,g*(n-.09),.31,M,.31);i.box(g*n*.74,o-.47,s-.065,.36,.18,.17,ye,g*.42),i.box(g*n*.75,o-.445,s-.055,.29,.13,.17,xi,g*.42),i.box(g*n*.62,r+.14,s-.035,.13,.07,.1,xi,g*.1),i.box(g*(n-.17),o-.44,-s+.075,.2,.32,.13,ns,-g*.3),i.box(g*(n-.17),o-.3,-s+.07,.21,.05,.135,He,-g*.3),i.box(g*(n+.1),o+0,l[2]+.16,.2,.14,.1,a),i.box(g*(n+.1),o+.015,l[2]+.105,.16,.1,.02,gi),i.box(g*(n+.02),o+.02,l[2]+.17,.12,.04,.05,ye);for(let M of[y-.06,l[2]+.28,x+.18])i.box(g*n*.994,r+.2,M,.018,o-r-.28,.014,ye);for(let M of[y+.1,x+.34])i.box(g*(n+.002),o-.2,M,.025,.035,.17,h);i.box(g*n*.985,r+.03,0,.05,.1,t.wz*1.38,ye),i.box(g*n*.998,r+.3,0,.02,.05,t.wz*1.32,ye)}i.box(0,o-.47,s-.035,t.w*.56,.17,.1,ye),i.box(0,o-.32,s-.03,t.w*.54,.022,.1,h),i.box(0,r+.12,s-.04,t.w*.48,.1,.1,ye),i.box(0,r+0,s-.12,t.w*.8,.07,.16,ye),i.box(0,r+.03,-s+.09,t.w*.82,.13,.17,ye),i.box(0,o-.2,-s+.02,t.w*.36,.03,.06,h),i.box(0,u-.03,l[1]-.16,n*1.2,.035,.16,a),i.box(0,u-.055,l[1]-.235,.3,.022,.02,ns),i.box(0,r+.26,s+0,.44,.1,.03,He),i.box(0,r+.3,-s-.005,.44,.1,.03,He),i.cyl(-.3,u+.02,l[1]+.12,.008,.32,ye,4)}var hm={car(i,t){om(i,{w:1.66,l:3.75,belt:.92,h:1.5,wz:1.16,cab:[-1.8,-1.35,.3,1.02]},t)},suv(i,t){om(i,{w:1.8,l:4.25,belt:1.06,h:1.74,wz:1.32,cab:[-2.02,-1.8,.4,1.05],box:1},t);for(let e of[-1,1])i.box(e*.62,1.75,-.7,.05,.06,1.7,ye)},police(i,t){hm.suv(i,t),i.box(0,1.76,-.1,1.2,.07,.22,ye),i.box(-.36,1.83,-.1,.42,.13,.2,G("#ff2020")),i.box(.36,1.83,-.1,.42,.13,.2,G("#2050ff"));for(let e of[-1,1])i.box(e*.905,.62,-.1,.012,.2,2.6,G("#1c3f9e"))},ambulance(i,t){let e=G("#c81e28"),n=G("#2050ff"),s=.95,r=2.45;i.loft([[-r,Se(s*.97,.34,2.18,.12)],[-r+.1,Se(s,.3,2.24,.14)],[.95,Se(s,.3,2.24,.14)],[1.45,Se(s*.99,.3,1.75,.12)],[1.62,Se(s*.98,.3,1.2,.12)],[r-.1,Se(s*.92,.34,1.02,.12)],[r,Se(s*.82,.4,.9,.1)]],He),i.quad([-.78,1.24,1.62],[.78,1.24,1.62],[.74,2.02,1.16],[-.74,2.02,1.16],gi);for(let o of[-1,1]){i.box(o*(s+.004),1.3,.95,.02,.5,.7,gi),i.box(o*(s+.004),1,-.6,.015,.16,3.5,e),i.box(o*.7,.72,r-.06,.3,.18,.1,xi),i.box(o*.8,.9,-r,.16,.4,.05,ns),i.box(o*.42,2.24,.5,.5,.16,.24,o>0?n:e);for(let a of[1.5,-1.5])i.cyl(o*s-(o>0?.1:-.085),.36,a,.42,.015,ye,14,"x"),t&&$n(i,o*(s-.09),.34,a,.34)}i.box(0,1.35,-r,1.5,.55,.04,gi),i.box(0,.3,r-.04,1.6,.14,.12,ye),i.box(0,.3,-r,1.7,.14,.1,ye)},auto(i,t){let e=He,n=G("#f2c313"),s=G("#1d1e20");i.loft([[1.28,Se(.2,.42,.86,.05)],[1.1,Se(.38,.34,1.02)],[.72,Se(.6,.3,1.08)],[.55,Se(.64,.28,1.06)]],e),i.box(0,.28,-.25,1.24,.1,1.7,s),i.loft([[-.35,Se(.65,.3,.86)],[-1.28,Se(.64,.34,.92)],[-1.36,Se(.55,.42,.86)]],e),i.box(0,.86,-.72,1.12,.12,.5,s),i.box(0,.95,-1,1.12,.5,.12,s),i.box(0,.62,.22,.52,.1,.36,s),i.loft([[.86,[[.5,1.58],[.52,1.66],[.42,1.74]]],[.3,[[.64,1.6],[.65,1.72],[.5,1.84]]],[-1.1,[[.65,1.55],[.65,1.7],[.5,1.84]]],[-1.4,[[.6,1.3],[.58,1.5],[.46,1.64]]]],n),i.quad([-.52,1.06,.74],[.52,1.06,.74],[.47,1.6,.84],[-.47,1.6,.84],gi),i.quad([.5,.9,-1.345],[-.5,.9,-1.345],[-.5,1.35,-1.41],[.5,1.35,-1.41],s);for(let r of[-1,1])i.box(r*.56,1,.75,.05,.62,.05,s,0),i.box(r*.62,.84,-.36,.05,.78,.05,s),i.box(r*.62,.84,-1.24,.05,.72,.08,n),i.box(r*.45,.5,-1.36,.16,.12,.05,ns),t&&$n(i,r*.56,.23,-.95,.23,.14);t&&$n(i,0,.23,1.02,.23,.12),i.cyl(-.02,.86,1.24,.12,.04,xi,8,"x"),i.box(0,.8,1.27,.2,.16,.05,xi),t&&Pc(i,0,.74,.18,G("#a8875a"),{pants:G("#8a7049")})},bike(i,t){i.box(0,.5,.02,.22,.22,.55,ye),i.loft([[.42,Se(.1,.74,.98,.04)],[.15,Se(.17,.7,1.02,.05)],[-.15,Se(.14,.72,.92,.04)]],He),i.loft([[-.1,Se(.13,.76,.88,.03)],[-.85,Se(.11,.84,.97,.03)]],am),i.loft([[-.35,Se(.12,.56,.78,.03)],[-.98,Se(.06,.78,.9,.03)]],He),t&&(i.box(0,.34,.62,.08,.7,.08,Bi,0),i.box(0,1.03,.5,.64,.05,.05,ye),i.box(0,.82,.7,.18,.2,.1,xi)),i.box(0,.8,-1,.12,.08,.05,ns),i.cyl(-.17,.36,-.5,.055,.06,Bi,8,"x"),i.box(.16,.32,-.45,.08,.09,.7,Bi),t&&($n(i,0,.3,.68,.3,.1),$n(i,0,.3,-.62,.3,.12))},cycle(i,t){let e=(n,s,r,o)=>{let a=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],l=Math.hypot(...a),c=6,h=[],d=[1,0,0],f=[0,a[2]/l,-a[1]/l];for(let u=0;u<=c;u++){let p=u/c*6.283,g=Math.cos(p),m=Math.sin(p),x=[d[0]*g,f[1]*m,f[2]*m];for(let _ of[n,s])h.push(i.v(_[0]+x[0]*r,_[1]+x[1]*r,_[2]+x[2]*r,...x,o))}for(let u=0;u<c;u++){let p=u*2;i.i.push(h[p],h[p+1],h[p+2],h[p+1],h[p+3],h[p+2],h[p],h[p+2],h[p+1],h[p+1],h[p+2],h[p+3])}};e([0,.32,.02],[0,.86,-.24],.02,He),e([0,.32,.02],[0,.8,.42],.02,He),e([0,.82,-.22],[0,.84,.42],.02,He);for(let n of[-1,1])e([n*.05,.32,.02],[n*.06,.33,-.52],.012,He),e([n*.04,.82,-.22],[n*.06,.33,-.52],.012,He),i.box(n*.07,.68,-.62,.015,.02,.44,ye);i.box(0,.69,-.62,.16,.02,.44,ye),i.box(0,.88,-.3,.15,.07,.26,ye,0,.8,.8),i.box(0,.56,-.86,.07,.06,.03,ns),i.box(0,.64,-.52,.07,.02,.4,am),t&&($n(i,0,.33,.56,.33,.04),$n(i,0,.33,-.52,.33,.04),i.box(0,.33,.54,.05,.72,.05,Bi),i.box(0,1.02,.4,.5,.03,.03,ye),Pc(i,0,.94,-.28,G("#4f7f5a"),{pants:G("#c9bda0")}))},jeep(i,t){let s=He,r=G("#c9cdd0"),o=G("#1d1e20"),a=G("#6b4a34");i.loft([[.62,Se(.84*.8,.42,1,.06)],[.8,Se(.84*.8,.42,1.04,.08)],[1.85-.1,Se(.84*.72,.42,.98,.08)],[1.85,Se(.84*.7,.46,.94,.06)]],s),i.box(0,.38,-.45,.84*1.9,.1,2.3,o);for(let l of[-1,1])if(i.box(l*(.84-.03),.46,-1.2,.07,.56,1.2,s),i.box(l*(.84-.03),.46,-.32,.07,.3,.7,s),i.box(l*(.84-.03),.46,.34,.07,.56,.62,s),i.box(l*.84*.9,.8,1.28,.34,.07,.92,s),i.box(l*.84*.9,.62,.84,.34,.24,.08,s),i.box(l*.84*.9,.84,-1.2,.3,.06,.95,s),i.cyl(l*.42-.1,.78,1.85-.02,.12,0,xi,10,"x"),i.box(l*.4,.68,1.85+.005,.2,.2,.04,xi),i.box(l*(.84-.1),.56,-1.85+.04,.16,.2,.06,ns),i.box(l*.72,1.02,.6,.05,.56,.05,o),i.box(l*.72,1,-.95,.06,.72,.06,o),i.box(l*.72,1.36,-1.34,.06,.06,.84,o),i.box(l*.72,1,-1.74,.06,.4,.06,o),i.box(l*.36,.48,-.32,.5,.24,.5,a),i.box(l*.36,.7,-.62,.5,.58,.13,a),t)for(let c of[1.18,-1.18])$n(i,l*(.84-.06),.36,c,.36,.22);i.box(0,.46,-1.85+.06,.84*1.9,.56,.07,s),i.box(0,.72,-1.5,1.4,.1,.4,a),i.box(0,1.55,.6,1.49,.05,.05,o),i.box(0,1.02,.6,1.49,.05,.05,o),i.box(0,1.67,-.95,1.5,.06,.06,o),i.box(0,.96,.5,1.44,.14,.26,o);for(let l=-3;l<=3;l++)i.box(l*.08,.6,1.85+.005,.035,.26,.03,o);i.box(0,.4,1.85+.06,1.5,.13,.1,r),i.box(0,.4,-1.85-.02,1.5,.13,.1,r),i.cyl(-.09,.82,-1.85-.06,.33,.18,Lc,14,"x"),t&&Pc(i,-.36,.74,-.3,G("#e9e4d6"))},bus(i,t){let s=He;i.loft([[-4.9,Se(1.2*.97,.38,2.95,.2)],[-4.9+.15,Se(1.2,.34,3.05,.2)],[4.9-.3,Se(1.2,.34,3.05,.2)],[4.9,Se(1.2*.95,.4,2.9,.25)]],s);for(let r of[-1,1]){i.box(r*(1.2+.003),1.45,-.2,.02,.95,8.9,gi);for(let o=-4.2;o<4.4;o+=1.42)i.box(r*(1.2+.01),1.45,o,.02,.95,.1,s);i.box(r*(1.2+.006),.95,0,.02,.22,9.4,G("#e9e4d6"));for(let o of[3.1,-2.9])i.cyl(r*1.2-(r>0?.1:-.085),.5,o,.58,.015,ye,14,"x"),t&&$n(i,r*(1.2-.14),.48,o,.48,.26);i.box(r*.85,.7,4.9+0,.3,.2,.06,xi),i.box(r*.95,.9,-4.9,.2,.4,.05,ns)}i.box(0,1.35,4.9-.03,2.05,1.15,.06,gi),i.box(0,2.56,4.9-.06,1.7,.28,.1,G("#ffb02e")),i.box(0,1.6,-4.9+.01,1.8,.9,.05,gi)},truck(i,t){let e=He,n=G("#7a4a2a");i.loft([[3.6,Se(1,.55,2.25,.15)],[3.45,Se(1.1,.5,2.4,.15)],[2.1,Se(1.1,.5,2.45,.15)]],e),i.box(0,1.45,3.58,1.85,.72,.06,gi),i.box(0,2.45,2.75,2.1,.45,1.2,G("#f0c020"),0,.96,.8),i.box(0,.55,-.8,.9,.25,6,ye),i.box(0,.8,-.95,2.3,.15,5.6,ye);for(let s of[-1,1]){i.box(s*1.13,.95,-.95,.08,1.35,5.6,n);for(let r=-3.4;r<1.8;r+=.86)i.box(s*1.18,.9,r,.06,1.45,.1,G("#e2b13c"));i.box(s*1.112,1.5,2.8,.02,.6,.8,gi),i.box(s*.8,.75,3.6,.3,.22,.08,xi),i.box(s*.95,.7,-3.78,.22,.16,.06,ns);for(let r of[2.8,-1.7,-2.8])$n(i,s*.95,.48,r,.48,.3)}i.box(0,.95,-3.75,2.3,1.35,.08,G("#d4552a")),i.box(0,.95,1.82,2.3,1.35,.08,n),i.box(0,1.9,-.95,2.16,.3,5.4,G("#b79a6a"),0,.7,.92)}},am=G("#202124"),Ae={car:{n:"Hatchback",hw:.83,hl:1.88,top:33,acc:8.2,grip:8,wb:2.32,r:.31,track:.74,ch:1.35,cd:6.2,tone:1,cols:["#d8dadc","#c5342b","#2f5f9e","#e9e6dd","#6f7478","#e0a21c","#1f2a36","#8c2f39"]},suv:{n:"SUV",hw:.9,hl:2.13,top:36,acc:8.6,grip:6.6,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f1f1ee","#23262a","#5a2d2d","#4c5a48","#a7adb2"]},auto:{n:"Auto",hw:.65,hl:1.33,top:17.5,acc:5.2,grip:7,wb:2,r:.23,track:.56,ch:1.4,cd:5.2,tone:1.7,cols:["#1f7a3d","#1f7a3d","#262729","#2b6cb0"]},bike:{n:"Bike",hw:.33,hl:1,top:35,acc:11,grip:9,wb:1.3,r:.3,track:0,ch:1.35,cd:4.6,tone:1.5,cols:["#b3201c","#1d1f24","#2353a5","#e07b1a"]},cycle:{n:"Cycle",hw:.28,hl:.92,top:9.5,acc:4.2,grip:10,wb:1.08,r:.33,track:0,ch:1.4,cd:4,tone:0,cols:["#1f2a36","#a3231d","#1f6a3d","#2353a5"]},jeep:{n:"Jeep",hw:.84,hl:1.9,top:31,acc:8,grip:6.4,wb:2.36,r:.36,track:.78,ch:1.55,cd:6,tone:.8,cols:["#4c5a38","#b03a26","#e0a21c","#d8d2c0","#2b4f6e"]},bus:{n:"City bus",hw:1.2,hl:4.95,top:21,acc:3.6,grip:6,wb:6,r:.48,track:1.06,ch:2.9,cd:13,tone:.5,cols:["#2f8fc4","#c94436","#3d8f5a"]},truck:{n:"Truck",hw:1.18,hl:3.8,top:20,acc:3.4,grip:6,wb:4.6,r:.48,track:.95,ch:2.6,cd:11,tone:.45,cols:["#e06a1f","#c23a2a","#d99a1c"]},ambulance:{n:"Ambulance",hw:.95,hl:2.45,top:34,acc:8,grip:6.8,wb:3,r:.34,track:.86,ch:2,cd:7.6,tone:.75,cols:["#f7f7f5"]},police:{n:"Police",hw:.9,hl:2.13,top:34,acc:9.4,grip:7.4,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f4f5f7"]}},Ju={};function aa(i,t,e){let n=i+(t?1:0)+(e?"p":"");if(!Ju[n]){let s=new re;hm[i](s,t||i==="truck"),i==="bike"&&t&&!e&&Pc(s,0,.92,-.3,G("#4a6a8a"),{helmet:G("#c9c9c9")}),Ju[n]=s.geo()}return Ju[n]}function Ku(i){let t=new re(!1,!0),e=i==="sari"?He:G(i==="kurta"?"#e6e0d2":"#2b3345"),n=i==="shirt"?Oi:He;if(i==="sari"){t.cyl(0,.07,0,.25,.42,He,12,"y",.225),t.cyl(0,.49,0,.225,.56,He,12,"y",.165);for(let s of[-1,1])t.lw=[s,.86],t.box(s*.09,.02,.07,.1,.07,.24,Oi)}else for(let s of[-1,1])t.lw=[s,.86],t.cyl(s*.1,.1,0,.058,.37,e,7,"y",.078),t.cyl(s*.1,.47,0,.078,.41,e,7,"y",.1),t.ball(s*.1,.47,0,.078,.07,.078,e,e,7,4),t.box(s*.1,.02,.05,.12,.09,.26,ye);t.lw=[0,0];{let s=i==="kurta"?.62:i==="sari"?.97:.84;t.loft([[-.125,[[.1,s+.03],[.15,1.2],[.1,1.38]]],[-.09,[[.17,s],[.19,1.18],[.15,1.41]]],[.09,[[.17,s],[.19,1.18],[.15,1.41]]],[.125,[[.1,s+.03],[.15,1.2],[.1,1.38]]]],He)}t.cyl(0,1.38,0,.05,.12,Oi,7),t.ball(0,1.565,.012,.098,.135,.11,Oi,Oi,9,7),t.ball(0,1.615,-.022,.108,.115,.115,oa,oa,9,6),t.box(0,1.535,.112,.024,.045,.026,Oi);for(let s of[-1,1])t.box(s*.04,1.572,.103,.024,.014,.014,ye);t.box(0,1.49,.098,.045,.01,.014,G("#5a2e22")),i==="sari"&&(t.ball(0,1.6,-.06,.13,.16,.11,oa,oa,7,5),t.box(.08,.9,.13,.16,.52,.05,G("#f0c84a")));for(let s of[-1,1])t.lw=[-s,1.38],t.cyl(s*.215,.84,0,.036,.26,n,7,"y",.046),t.cyl(s*.215,1.1,0,.046,.28,n,7,"y",.058),t.ball(s*.2,1.37,0,.066,.05,.07,He,He,7,5),t.ball(s*.215,.81,0,.042,.06,.045,Oi,Oi,6,4),i==="shirt"&&t.cyl(s*.215,1.17,0,.068,.22,He,7,"y",.062);return t.geo()}function um(){let i=new re,t=G("#e9e0d0"),e=G("#bda88a"),n=(s,r,o)=>[[s*.5,r],[s,r+(o-r)*.3],[s,r+(o-r)*.7],[s*.45,o]];i.loft([[.75,n(.2,.85,1.35)],[.45,n(.3,.68,1.42)],[-.4,n(.32,.62,1.36)],[-.85,n(.26,.74,1.36)],[-.98,n(.12,.95,1.3)]],t),i.ball(0,1.42,.4,.16,.17,.22,t,t),i.loft([[1.3,n(.09,1.2,1.38)],[1.05,n(.14,1.2,1.52)],[.7,n(.16,1,1.42)]],t),i.box(0,1.18,1.32,.15,.14,.08,e);for(let s of[-1,1])i.box(s*.17,0,.5,.12,.8,.14,e),i.box(s*.18,0,-.68,.13,.85,.16,e),i.box(s*.22,1.4,1.02,.2,.05,.1,e),i.cyl(s*.1,1.5,1,.035,.22,G("#4a4038"),5,"y",.005),i.box(s*.1,1.36,1.17,.04,.05,.04,ye);return i.box(0,.55,-.98,.05,.75,.05,e),i.box(0,.45,-.98,.09,.16,.08,ye),i.geo()}function ju(i){let t=new re,e=pn(i*31+3),n=G("#5d4632");if(i===2){for(let a=0;a<7;a++)t.cyl(Math.sin(a*.3)*.16,a*1,a*.06,.17-a*.008,1.05,G(a%2?"#7d6a52":"#8a765c"),6);for(let a=0;a<11;a++){let l=a/11*6.283+e()*.3,c=Math.sin(l),h=Math.cos(l),d=2.5+e()*.6,f=.15,u=7,p=.12;for(let g=1;g<=4;g++){let m=g/4,x=.15+m*d,_=7+Math.sin(m*2.4)*.75-m*m*1.5,y=g===4?.02:.34,M=(S,v,b,E)=>[c*S+h*b*E,v-b*.35,h*S-c*b*E+.36],w=G(g%2?"#5f8a34":"#6f9a3e");for(let S of[1,-1]){let v=[c*f,u,h*f+.36],b=M(f,u,p,S),E=M(x,_,y,S),R=[c*x,_,h*x+.36];t.quad(v,b,E,R,w,[0,1,0]),t.quad(R,E,b,v,w,[0,1,0])}f=x,u=_,p=y}}return t.geo()}let s=[["#7f9c3f","#3c5422"],["#8fae49","#465f26"],0,["#e2562a","#6b6a28"]][i].map(G),r=[3.1,2.5,0,2.7][i];t.cyl(0,0,0,.2,r,n,6,"y",.13);for(let a of[.6,2.7,4.7]){let l=Math.sin(a)*.5,c=Math.cos(a)*.5;t.quad([-.06,r-.7,0],[.06,r-.7,0],[l+.05,r+.6,c],[l-.05,r+.6,c],n,[0,0,1]),t.quad([l-.05,r+.6,c],[l+.05,r+.6,c],[.06,r-.7,0],[-.06,r-.7,0],n,[0,0,1])}let o=i===3?8:9;for(let a=0;a<o;a++){let l=a*2.4,c=a?.55+e()*1.25:0,h=r+.5+(a?e()*1.5:1.5)*(i===3?.55:1),d=.85+e()*.55,f=.8+e()*.35;t.ball(Math.sin(l)*c,h,Math.cos(l)*c,d*1.08,d*.74,d*1.08,s[0].map(u=>u*f),s[1].map(u=>u*f),8,5,.34,e)}return t.geo()}function Dc(i,t=!1){let e=new re(!0),n=pn(i*31+5),s=G("#6a5340"),r=i===4,o=[["#93b04a","#34491c"],["#a5c257","#3d5820"],0,["#f0693a","#74601f"],["#90ab50","#3b5022"]][i].map(G),a=[3.2,2.6,0,2.7,.1][i],l=[2.5,2.1,0,2.5,.85][i],c=[1.75,1.9,0,1.15,.6][i],h=r?.45:a+c*.62,d=(_,y,M,w,S,v,b)=>{let E=[_,y,M,w].map((R,P)=>e.v(R[0],R[1],R[2],S[0],S[1],S[2],v[P],b[P][0],b[P][1]));e.i.push(E[0],E[1],E[2],E[0],E[2],E[3],E[0],E[2],E[1],E[0],E[3],E[2])},f=[[.03,.03],[.06,.03],[.06,.06],[.03,.06]];if(!r){let _=e.p.length/3;if(e.cyl(0,0,0,.21,a+.5,s,t?4:7,"y",.12),!t)for(let y of[.6,2.7,4.7]){let M=Math.sin(y)*1.1,w=Math.cos(y)*1.1;d([-.07,a-.7,0],[.07,a-.7,0],[M+.04,a+.9,w],[M-.04,a+.9,w],[0,.3,1],[s,s,s,s],f)}for(let y=_;y<e.p.length/3;y++)e.f[y*3]=.04,e.f[y*3+1]=.04}{let _=e.p.length/3;e.ball(0,h,0,l*.62,c*.62,l*.62,o[1].map(y=>y*1.25),o[1].map(y=>y*.6),7,5,.4,n);for(let y=_;y<e.p.length/3;y++)e.f[y*3]=.04,e.f[y*3+1]=.04}let u=r?t?4:9:t?9:30,p=r?.75:t?2.1:1.35;for(let _=0;_<u;_++){let y=1-(_+.5)/u*1.8,M=Math.sqrt(Math.max(0,1-y*y)),w=_*2.39996+n()*.4,S=[Math.sin(w)*M,y,Math.cos(w)*M],v=.72+n()*.2,b=[S[0]*l*v,h+S[1]*c*v,S[2]*l*v],E=p*(.8+n()*.5),R=[S[0]+(n()-.5)*.9,S[1]+(n()-.5)*.9+.25,S[2]+(n()-.5)*.9],P=Math.hypot(...R)||1;R=R.map(Q=>Q/P);let O=[R[2],0,-R[0]],D=Math.hypot(...O)||1;O=O.map(Q=>Q/D);let H=[R[1]*O[2]-R[2]*O[1],R[2]*O[0]-R[0]*O[2],R[0]*O[1]-R[1]*O[0]],W=(Q,lt)=>[0,1,2].map(dt=>b[dt]+(O[dt]*Q+H[dt]*lt)*E),q=[S[0]*.8,S[1]*.7+.45,S[2]*.8],B=Math.hypot(...q),N=q.map(Q=>Q/B),F=.85+n()*.3,V=Q=>{let lt=Math.max(0,Math.min(1,(Q-h+c)/(2*c)));return[0,1,2].map(dt=>(o[1][dt]+(o[0][dt]-o[1][dt])*lt)*F*1.25)},j=W(-1,-1),tt=W(1,-1),ot=W(1,1),X=W(-1,1);d(j,tt,ot,X,N,[V(j[1]),V(tt[1]),V(ot[1]),V(X[1])],[[.12,.12],[.96,.06],[.96,.96],[.06,.96]])}let g=e.geo(),m=g.attributes.fuv,x=new Float32Array(m.count*2);for(let _=0;_<m.count;_++)x[_*2]=m.getX(_),x[_*2+1]=m.getY(_);return g.deleteAttribute("fuv"),g.setAttribute("uv",new Ue(x,2)),g}function fm(){let i=new re,t=G("#8f979c");i.cyl(0,0,0,.1,7.4,t,6,"y",.06);for(let e of[-1,1])i.quad([0,7.2,-.04],[e*1.7,7.75,-.04],[e*1.7,7.83,-.04],[0,7.3,-.04],t),i.quad([e*1.7,7.75,.04],[0,7.2,.04],[0,7.3,.04],[e*1.7,7.83,.04],t),i.box(e*1.85,7.7,0,.7,.12,.24,t),i.box(e*1.85,7.66,0,.6,.05,.2,xi,0,1,1,!0);return i.geo()}function dm(){let i=new re,t=G("#a39c90");i.cyl(0,0,0,.13,7.6,t,6,"y",.09),i.box(0,7,0,1.5,.1,.1,G("#55504a")),i.box(0,6.3,0,1.1,.1,.1,G("#55504a"));for(let e of[-.65,0,.65])i.cyl(e,7.1,0,.05,.16,G("#f0ece4"),5);return i.geo()}function pm(){let i=new re,t=G("#9a6a3c");i.box(0,.72,0,1.1,.1,1.9,t);for(let s of[-1,1])i.box(s*.52,.8,0,.05,.22,1.9,G("#c23a2a")),$n(i,s*.5,.36,.5,.36,.05),$n(i,s*.5,.36,-.5,.36,.05);let e=pn(3),n=["#e8b53a","#d9682c","#7fae3d","#c93b32","#f0e3c0"].map(G);for(let s=0;s<24;s++)i.ball((s%4-1.5)*.25,.88+e()*.06,(Math.floor(s/4)-2.5)*.29,.12,.11,.12,n[s/5|0],void 0,5,4);i.cyl(0,.8,0,.025,1.6,Bi,5);for(let s=0;s<8;s++){let r=s/8*6.283,o=(s+1)/8*6.283,a=G(s%2?"#f6f0e0":"#e2632b"),l=(c,h,d)=>[Math.sin(c)*h,d,Math.cos(c)*h];i.quad(l(r,1.35,2.05),l(o,1.35,2.05),l(o,.02,2.5),l(r,.02,2.5),He.map((c,h)=>a[h])),i.quad(l(o,1.35,2.05),l(r,1.35,2.05),l(r,.02,2.48),l(o,.02,2.48),a.map(c=>c*.6))}return i.geo()}var Fn=G("#17181b"),rr=G("#ffffff"),is=G("#8a5a3c"),Fc=G("#15100d"),Qu=G("#b9bdc0"),vy=i=>`attribute vec2 limb; uniform float time; ${i?"attribute vec3 act;":"uniform vec3 act;"}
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
}`,yy="attribute vec2 limb; attribute vec3 act; uniform float time; void walk(inout vec3 p, inout vec3 n, bool nrm) { if (limb.y > 0.) { float a = sin(act.x + (limb.x < 0. ? 3.1416 : 0.)) * .6 * min(act.y, 1.); float d = limb.y - p.y; p.z += d * sin(a); p.y = limb.y - d * cos(a); } else { float t = max(0., -p.z - .3); p.x += sin(time * 11.) * t * .5; p.y += abs(cos(act.x)) * .025 * min(act.y, 1.); if (p.z > .3) p.y += sin(time * 1.7 + act.x * .3) * .03; } }";function Oc(i,t){let e={act:{value:new z},time:Yt.time},n=t?yy:vy(i),s=(r,o)=>(r.onBeforeCompile=a=>{Object.assign(a.uniforms,e),a.vertexShader=n+`
`+a.vertexShader.replace("#include <beginnormal_vertex>",o?`#include <beginnormal_vertex>
{ vec3 q = position; walk(q, objectNormal, true); }`:"#include <beginnormal_vertex>").replace("#include <begin_vertex>","vec3 transformed = position; { vec3 q = vec3(0., 1., 0.); walk(transformed, q, false); }")},r.customProgramCacheKey=()=>`body${i?1:0}${t?1:0}${o?1:0}`,r);return{m:es(s(new Ee({vertexColors:!0}),!0)),depth:s(new zr({depthPacking:bu}),!1),u:e}}function gm(){let i=new Ee({vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=Yt.time,t.vertexShader=`uniform float time;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; { float k = instanceMatrix[3].x * .7 + instanceMatrix[3].z, h = smoothstep(.62, 1.15, position.z), t = step(position.z, -.94) * step(position.x * position.x, .003);
    transformed.y += h * (sin(time * .7 + k) * .1 - .05 + sin(time * 5. + k) * .008); transformed.x += h * sin(time * .45 + k) * .12; transformed.x += t * sin(time * 2.6 + k) * .32 * max(0., 1.3 - position.y); }`)},es(i)}function xm(){let i=new re(!1,!0),t=(e,n,s)=>[[e*.5,n],[e,n+(s-n)*.35],[e,n+(s-n)*.7],[e*.45,s]];i.loft([[.3,t(.09,.34,.6)],[.12,t(.115,.3,.6)],[-.2,t(.09,.36,.58)],[-.34,t(.06,.42,.56)]],rr),i.loft([[.5,t(.075,.56,.76)],[.4,t(.085,.52,.78)],[.24,t(.07,.42,.64)]],rr),i.box(0,.57,.55,.075,.08,.16,rr),i.box(0,.62,.635,.04,.035,.03,Fn);for(let e of[-1,1])i.box(e*.06,.74,.4,.045,.1,.03,rr,0,.3,1),i.box(e*.045,.68,.497,.02,.02,.02,Fn);i.quad([-.02,.54,-.32],[.02,.54,-.32],[.012,.78,-.52],[-.012,.78,-.52],rr),i.quad([.02,.54,-.32],[-.02,.54,-.32],[-.012,.78,-.52],[.012,.78,-.52],rr);for(let[e,n,s]of[[.07,.2,1],[-.07,.2,-1],[.06,-.25,-1],[-.06,-.25,1]])i.lw=[s,.4],i.cyl(e,0,n,.022,.42,rr,5,"y",.042);return i.geo()}var mm=new z(0,1,0),Nc=new z,or=new z,Es=new z,Yr=new z,Ts=new z,Uc=(i,t,e,n,s)=>{let r=new re;return r.cyl(0,0,0,t,i,n,7,"y",e),r.ball(0,0,0,t,t,t,n,n,7,4),s&&s(r,i),r.geo()},My=(i,t)=>i.ball(0,t+.02,0,.045,.055,.045,is,is,6,4),by=(i,t)=>i.box(0,t-.03,.05,.1,.08,.24,Fn),tf={bike:{hip:[0,.9,-.3],lean:.3,bar:[0,1.04,.46],grip:[.31,0,-.06],peg:[.17,.36,-.12],ground:1,helmet:1},cycle:{hip:[0,.98,-.34],lean:.34,bar:[0,1.02,.42],grip:[.24,0,-.1],crank:[.12,.32,.02,.16],ground:1},auto:{hip:[0,.78,.14],lean:.12,bar:[0,1,.66],grip:[.26,0,-.06],peg:[.16,.4,.52]},jeep:{hip:[-.36,.72,-.22],lean:-.06,wheel:[-.36,1.06,.32,.17],peg:[.12,.42,.52]}},zc=class{constructor(t,e,n){let s=this.s=tf[t];this.g=new An,this.t=0,this.crank=0,this.stand=0,this.ax=0;let r=f=>{let u=new Kt(f,e);return u.castShadow=n,u},o=G("#d9482b"),a=G("#29405e");{let f=new re;f.loft([[-.12,[[.1,0],[.14,.3],[.09,.5]]],[-.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.085,[[.155,-.05],[.18,.32],[.14,.53]]],[.12,[[.1,0],[.14,.3],[.09,.5]]]],o),f.cyl(0,.5,0,.05,.1,is,7),this.torso=r(f.geo())}{let f=new re;f.ball(0,.14,.012,.098,.135,.11,is,is,9,7);let u=G("#e8b53a");s.helmet?(f.ball(0,.18,-.02,.135,.14,.15,u,u,10,7),f.box(0,.13,.1,.17,.07,.05,G("#1c2a33"))):f.ball(0,.19,-.022,.108,.115,.115,Fc,Fc,9,6),f.box(0,.11,.112,.024,.045,.026,is),this.head=r(f.geo()),this.head.position.y=.57,this.torso.add(this.head)}this.torso.rotation.order=this.head.rotation.order="YXZ",this.g.add(this.torso);let l=Uc(.29,.058,.046,o),c=Uc(.27,.043,.034,is,My),h=Uc(.42,.092,.068,a),d=Uc(.42,.066,.05,a,by);this.limbs=[1,-1].flatMap(f=>[{s:f,arm:1,a:r(l),b:r(c),l:.29,k:.29},{s:f,arm:0,a:r(h),b:r(d),l:.42,k:.42}]);for(let f of this.limbs)this.g.add(f.a,f.b);if(s.bar){let f=new re,u=s.grip[0];f.cyl(-u-.06,0,s.grip[2],.02,u*2+.12,Fn,6,"x");for(let p of[-1,1])f.cyl(p*u-.06,0,s.grip[2],.03,.12,Fn,6,"x");if(t!=="auto"){if(f.box(0,-.72,.17,.07,.74,.07,Qu),t==="bike"){f.box(0,-.22,.25,.18,.2,.1,G("#fff6d8"));for(let p of[-1,1])f.cyl(p*.26,.02,-.02,.008,.16,Fn,4),f.ball(p*.27,.2,-.02,.06,.04,.015,Fn,Fn,6,4)}}else f.box(0,-.4,0,.07,.42,.07,Fn);this.bar=r(f.geo()),this.bar.position.set(...s.bar)}if(s.wheel){let f=new re,u=s.wheel[3];for(let p=0;p<14;p++){let g=p/14*6.283;f.ball(Math.sin(g)*u,Math.cos(g)*u,0,.038,.038,.02,Fn,Fn,5,3)}f.box(0,-.012,0,u*1.9,.03,.02,Fn),f.box(0,-u,0,.03,u,.02,Fn),this.bar=r(f.geo()),this.bar.position.set(...s.wheel.slice(0,3)),this.bar.rotation.order="ZYX"}if(this.g.add(this.bar),s.crank){let f=new re,u=s.crank[3];for(let p of[-1,1])f.box(p*.07,p>0?0:-u,0,.02,u,.025,Qu),f.box(p*.12,p*u-.012,0,.1,.025,.07,Fn);f.cyl(-.06,0,0,.09,.012,Qu,12,"x"),this.pedal=r(f.geo()),this.pedal.position.set(0,s.crank[1],s.crank[2]),this.g.add(this.pedal)}}reach(t,e,n,s){Es.subVectors(n,e);let r=Es.length()||.01,o=t.l+t.k-.004;r>o&&(n.copy(e).addScaledVector(Es,o/r),Es.subVectors(n,e),r=o),Es.divideScalar(r);let a=(t.l*t.l-t.k*t.k+r*r)/(2*r),l=Math.sqrt(Math.max(0,t.l*t.l-a*a));if(Ts.copy(s).addScaledVector(Es,-s.dot(Es)).normalize(),Yr.copy(e).addScaledVector(Es,a).addScaledVector(Ts,l),t.a.position.copy(e),t.a.quaternion.setFromUnitVectors(mm,Ts.subVectors(Yr,e).normalize()),t.b.position.copy(Yr),Ts.subVectors(n,Yr).normalize(),t.arm)t.b.quaternion.setFromUnitVectors(mm,Ts);else{let c=Ts.clone(),h=new z().crossVectors(c,new z(0,0,1)).normalize(),d=new z().crossVectors(h,c);t.b.quaternion.setFromRotationMatrix(new _e().makeBasis(h,c,d))}}update(t,e){let n=this.s,s=e.vf||0,r=Math.min(1,t*7),o=e.steer||0;this.t+=t,this.ax+=((e.ax||0)-this.ax)*r;let a=Math.abs(s)<1.3?1:0;this.stand+=(a*(n.ground||0)-this.stand)*Math.min(1,t*6),n.crank&&(this.crank+=s*t*1.25,this.pedal.rotation.x=this.crank);let l=e.lean||0,c=n.crank?Math.sin(this.crank)*.05*Math.min(1,Math.abs(s)/4):0,h=this.torso;h.position.set(...n.hip),h.position.y+=Math.sin(this.t*1.7)*.004+(e.hv||0)*.02,h.rotation.set(n.lean+Math.min(.28,Math.max(0,s)*.009)*(n.ground||.2)-this.ax*.011,-o*.12,-l*.35+c-(n.ground?0:(e.roll||0)*1.6)),this.head.rotation.set(-h.rotation.x*.85+Math.sin(this.t*.5)*.03,o*.9+(a?Math.sin(this.t*.7)*.35:Math.sin(this.t*.33)*.08),-l*.4-c),n.wheel?this.bar.rotation.set(-.45,0,-o*3.2):this.bar.rotation.y=o*(n.ground?.8:1.1),this.torso.updateMatrix(),this.bar.updateMatrix();for(let d of this.limbs){let f=d.s;if(d.arm)Nc.set(f*.17,.47,0).applyMatrix4(h.matrix),n.wheel?or.set(f*n.wheel[3]*.96,.05,-.02).applyMatrix4(this.bar.matrix):or.set(f*n.grip[0],n.grip[1]+.03,n.grip[2]).applyMatrix4(this.bar.matrix),this.reach(d,Nc,or,Ts.set(f*.8,-.7,-.35).clone());else{if(Nc.set(n.hip[0]+f*.1,n.hip[1],n.hip[2]+.04),n.crank){let u=this.crank+(f>0?0:Math.PI);or.set(f*n.crank[0],n.crank[1]+Math.cos(u)*n.crank[3]+.05,n.crank[2]+Math.sin(u)*n.crank[3])}else or.set((n.wheel?n.hip[0]:0)+f*n.peg[0],n.peg[1]+.04,n.peg[2]+(n.wheel&&f<0?Math.max(0,this.ax)*.004:0));f>0&&n.ground&&(Yr.set(.36,.07/Math.max(.2,1),n.hip[2]+.12),or.lerp(Yr,this.stand)),this.reach(d,Nc,or,Ts.set(f*.25,.5,1).clone())}}}};function _m(){let i=new re,t=G("#c04a8a");i.box(.26,.98,-.7,.36,.55,.24,t,0,.9,.8),i.ball(.26,1.68,-.68,.1,.135,.11,is,is,8,6),i.ball(.26,1.73,-.71,.112,.12,.12,Fc,Fc,8,5),i.box(.26,.92,-.46,.34,.16,.5,t),i.box(.26,.5,-.24,.3,.44,.14,t);for(let e of[-1,1])i.box(.26+e*.21,1.16,-.54,.08,.1,.36,t);return i.geo()}var $r=G("#efe6d2"),ar=G("#f4f1ea"),Zn=G("#22262a"),Zr=G("#b9b2a4"),vm=G("#1c2f3b"),ei=G("#c9cdd0"),ef=G("#fff6d8"),nf=G("#d9a62e"),Jr=G("#b3201c"),sf=G("#1f7a46"),ym=[["\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","CITY CENTER MALL","#7a1420","#ffe7b0"],["\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","LALGANGA SHOPPING MALL","#17365c","#ffffff"],["\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D MART","#f4f1ea","#1d6b3c"],["\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","VISHAL MEGA MART","#f3c62c","#a3141c"],["\u092D\u093F\u0932\u093E\u0908 - \u0926\u0941\u0930\u094D\u0917","BHILAI - DURG","#0b5a3c","#ffffff"],["\u0924\u093E\u0932\u093E \u0932\u0917\u0947 \u0939\u0947","LOCKED","#b3201c","#ffffff"],["\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","JAISTAMBH CHOWK","#0f8a63","#ffffff"]],Sy=[["\u0938\u0947\u0932","50% \u0924\u0915 \u091B\u0942\u091F","#e4572e","#fff3d0"],["\u0928\u0935\u093E \u0938\u093F\u0928\u0947\u092E\u093E","\u0930\u094B\u091C 4 \u0936\u094B","#2b2350","#ffd27a"],["\u092B\u0942\u0921 \u0915\u094B\u0930\u094D\u091F","\u092B\u0930\u093E, \u091A\u0940\u0932\u093E, \u0921\u094B\u0938\u093E","#1f7a46","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"]],Bc=class{constructor(t,e){this.W=t,this.m=new re,this.g=new re,this.q={p:[],uv:[],ix:[]},this.folk=[],t.parked=[],this.tex=ti(tn.v?In(512,512,o=>{o.scale(.5,.5),this.paint(o)}):In(1024,1024,o=>this.paint(o))),this.tex.anisotropy=8,this.mall(e.citymall,0,{w:58,h:17,bay:24,trim:"#a3323a"}),this.mall(e.lalganga,1,{w:36,h:14.5,bay:14,trim:"#2f5f8e"}),this.dmart(e.dmart),this.vishal(e.vishal1),this.vishal(e.vishal2),this.jai(e.jai),this.clock(e.ghadi),this.gate(e.gate),t.addPlain(this.m,!0);let n=new Kt(this.g.geo(),this.pane=new Ee({vertexColors:!0}));tn.v||(this.pane.onBeforeCompile=o=>{Object.assign(o.uniforms,{uh:Yt.hor,ut:Yt.top,un:Yt.night}),o.fragmentShader=`uniform vec3 uh, ut; uniform float un;
`+o.fragmentShader.replace("#include <opaque_fragment>",`vec3 rv = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float fr = .16 + .5 * pow(1. - abs(dot(normalize(vViewPosition), normal)), 2.); outgoingLight += mix(uh, ut, smoothstep(.02, .55, rv.y)) * (rv.y < 0. ? .45 : 1.) * fr * (1. - un * .85);
#include <opaque_fragment>`)}),this.pane.emissive=new Ut("#ffd890"),t.scene.add(n);let s=this.q,r=new be;r.setAttribute("position",new oe(s.p,3)),r.setAttribute("uv",new oe(s.uv,2)),r.setIndex(s.ix),r.computeVertexNormals(),t.scene.add(new Kt(r,this.ink=new Ee({map:this.tex,emissive:16777215,emissiveMap:this.tex,emissiveIntensity:.3})))}paint(t){t.textAlign="center",t.textBaseline="middle";let e=(n,s,r,o=700)=>{do t.font=`${o} ${n--}px ${rn}`;while(t.measureText(s).width>r)};ym.forEach(([n,s,r,o],a)=>{let l=a*100;t.fillStyle=r,t.fillRect(0,l,1024,100),t.fillStyle=o,e(70,n,480),t.fillText(n,262,l+55),e(56,s,460),t.fillText(s,772,l+54)}),Sy.forEach(([n,s,r,o],a)=>{let l=a*256;if(t.fillStyle=r,t.fillRect(l,704,256,320),t.strokeStyle=o,t.lineWidth=5,t.strokeRect(l+12,716,232,296),t.fillStyle=o,a<3){if(t.beginPath(),a===0)for(let c=0;c<16;c++){let h=c%2?44:62,d=c/16*6.283;t.lineTo(l+128+Math.sin(d)*h,800+Math.cos(d)*h)}else a===1?t.arc(l+128,800,52,0,7):t.ellipse(l+128,812,66,34,0,0,7);t.fill(),t.fillStyle=r,a===1&&(t.beginPath(),t.moveTo(l+112,772),t.lineTo(l+156,800),t.lineTo(l+112,828),t.fill()),a===0&&(t.font=`700 58px ${rn}`,t.fillText("%",l+128,806)),t.fillStyle=o}e(58,n,214),t.fillText(n,l+128,a<3?910:830),e(34,s,214,600),t.fillText(s,l+128,a<3?966:890)})}pic(t,e,n,s,r,o,a){let l=Math.cos(o),c=Math.sin(o),h=this.q,d=h.p.length/3;for(let[f,u]of[[-1,0],[1,0],[1,1],[-1,1]])h.p.push(t+l*f*s/2,e+u*r,n-c*f*s/2),h.uv.push((a[0]+(f+1)/2*a[2])/1024,1-(a[1]+(1-u)*a[3])/1024);h.ix.push(d,d+1,d+2,d,d+2,d+3)}wall(t,e){let n=this.W,s=n.dry(t.x,t.z,150,4)||n.nearest(t.x,t.z,200),r=t.x-s.x,o=t.z-s.z,a=Math.hypot(r,o)||1;if(a<14){let b=t.side||1;r=s.dz*b,o=-s.dx*b}else r/=a,o/=a;let l=s.e.w/2+1,c=null,h=s.x+s.dx*(t.along||0),d=s.z+s.dz*(t.along||0);for(;l<a+60&&(c=n.hit(h+r*l,d+o*l,.1),!(c&&!c[3]));l+=.25);if(!c)return null;let f=c[0],u=c[1],p=Math.atan2(f,u),g=Math.cos(p),m=-Math.sin(p),x=h+r*l+f*c[2],_=d+o*l+u*c[2],y=b=>n.hit(x+g*b-f*.7,_+m*b-u*.7,.05)&&!n.hit(x+g*b+f*1.6,_+m*b+u*1.6,.05),M=0,w=0;for(;M>-70&&y(M-1);)M--;for(;w<70&&y(w+1);)w++;let S=Math.min(e,w-M-.4),v=Math.max(M+S/2+.2,Math.min(w-S/2-.2,0));return x+=g*v,_+=m*v,this.frame(t,x,_,p,S,s)}frame(t,e,n,s,r,o){let a=Math.sin(s),l=Math.cos(s),c=Math.cos(s),h=-Math.sin(s),d=(u,p)=>[e+c*u+a*p,n+h*u+l*p],f={at:d,a:s,w:r,nx:a,nz:l,box:(u,p,g,m,x,_,y,M,...w)=>{let[S,v]=d(u,g);(M?this.g:this.m).box(S,p,v,m,x,_,y,s,...w)},pic:(u,p,g,m,x,_)=>{let[y,M]=d(u,g);this.pic(y,p,M,m,x,s,_)},man:(u,p,g,m,x=0)=>{let[_,y]=d(u,p);this.W.hit(_,y,.3)||this.folk.push({x:_,z:y,k:g,c:m,h:s+x,ph:u*3,sv:0,talk:1,jump:0})},car:(u,p,g,m=0)=>{let[x,_]=d(p,g);if(!this.W.free(x,_,1.2,.4))return;let y=Ae[u].cols;this.W.place({items:this.W.parked},u,x,_,s+m,1,0,y[Math.abs(Math.round(p*7))%y.length]),this.W.solid(x,_,1)}};t.x=e+a*4,t.z=n+l*4,t.rx=o.x,t.rz=o.z,t.dx=o.dx,t.dz=o.dz,t.e=o.e,t.w=o.e.w;for(let u=-r/2;u<=r/2;u+=1.6){let[p,g]=d(u,.5);this.W.solid(p,g,.9)}return f}glass(t,e,n,s,r,o,a,l){t.box(e,n,s,r,o,.16,vm,1);for(let c=0;c<=a;c++)t.box(e-r/2+r*c/a,n,s+.08,.1,o,.12,ei);for(let c=0;c<=l;c++)t.box(e,n+(o-.1)*c/l,s+.08,r,.1,.12,ei)}mall(t,e,n){let s=this.wall(t,n.w);if(!s)return;let r=s.w,o=n.h,a=Math.min(n.bay,r*.5),l=G(n.trim),c=(r-a)/2;s.box(0,0,.55,r,o-2,1.1,$r),s.box(0,o-2,.65,r+.4,.5,1.5,l),s.box(0,0,1,a+2.4,o+1.2,1.4,l),this.glass(s,0,4.9,1.75,a,o-8.4,Math.round(a/2),4),s.box(0,o-3.1,1.9,a+.6,3.2,.3,G(ym[e][2])),s.pic(0,o-2.7,2.07,a,a*.1,[0,e*100,1024,100]),this.glass(s,0,.2,1.75,a*.62,3.5,6,1),s.box(0,3.9,3.4,a*.8,.45,4.6,ar),s.box(0,3.84,3.4,a*.7,.06,3.6,ef,1,1,1,!0);for(let h of[-1,1]){s.box(h*a*.36,0,5.2,.5,3.9,.5,ei);let[d,f]=s.at(h*a*.36,5.2);this.W.solid(d,f,.4)}s.box(0,0,3.6,a*.86,.12,5,Zr);for(let h of[-1,1]){let d=Math.max(1,Math.floor(c/7.5));for(let f=0;f<d;f++){let u=h*(a/2+1.4+(c-1.4)*(f+.5)/d),p=Math.min(5.6,(c-1.4)/d-1);this.glass(s,u,.3,1.2,p,3.2,3,1),s.box(u,3.7,1.7,p+.5,.16,1.3,l),s.box(u,5.2,1.18,p*.74+.3,p*.92+.3,.14,Zn),s.pic(u,5.35,1.27,p*.74,p*.92,[(f+(h>0?2:0))%4*256,704,256,320]),s.box(u,o-4.2,1.18,p,.3,.2,l),s.box(u-h*p*.62,0,1.35,.45,o-2,.7,ar)}}for(let h=-2;h<=2;h++)if(h){let[d,f]=s.at(h*a*.22,7);this.m.cyl(d,0,f,.55,.6,G("#b5654a"),10,"y",.7),this.m.ball(d,1,f,.75,.6,.75,G("#6f9a3a"),G("#3f5e25"),7,5),this.W.solid(d,f,.7)}[["shirt","#2f6fae"],["sari","#c04a8a"],["kurta","#e8b53a"],["shirt","#3f8f5f"],["sari","#d9482b"],["shirt","#f0ece0"]].forEach(([,h],d)=>s.man((d-2.5)*2.1,5.8+d%3*.9,[0,2,1,0,2,0][d],h,d%2?1.3:-1.6));for(let h=0;h<8;h++)s.car(h%3?"bike":h%2?"car":"suv",(h<4?-1:1)*(a*.55+3+h%4*3),8.5,h%2?.1:Math.PI)}dmart(t){let e=this.W,n=e.dry(t.x,t.z,150,5)||e.nearest(t.x,t.z,200),s=Math.atan2(n.x-t.x,n.z-t.z),r=Math.sin(s),o=Math.cos(s),a=38,l=24,c=10.5,h=t.x,d=t.z,f=(m,x)=>{for(let _=-a/2;_<=a/2;_+=4)for(let y=-l;y<=12;y+=4)if(e.hit(m+Math.cos(s)*_+r*y,x-Math.sin(s)*_+o*y,1.5)||(e.nearest(m+Math.cos(s)*_+r*y,x-Math.sin(s)*_+o*y,20)?.d??99)<7)return!1;return!0};t:for(let m=0;m<70;m+=4)for(let x=0;x<16;x++){let _=x/16*6.283,y=t.x+Math.sin(_)*m,M=t.z+Math.cos(_)*m;if(f(y,M)){h=y,d=M;break t}}let u=this.frame(t,h,d,s,a,n);u.box(0,0,-l/2,a,c,l,ar),u.box(0,c,-l/2,a+.5,.5,l+.5,sf),u.box(0,c-2.9,.15,a,.5,.4,G("#e98a1f"));for(let m=-a/2+2;m<a/2;m+=3.4)for(let x=-l+2;x<0;x+=3.4){let[_,y]=u.at(m,x);e.solid(_,y,2.5)}u.box(0,c-2.2,.2,19,2.3,.5,G("#f4f1ea")),u.pic(0,c-2,.47,18,1.8,[0,200,1024,100]),this.glass(u,0,.2,.2,13,3.6,7,1),u.box(0,4,2.2,16,.4,4.4,sf),u.box(0,3.95,2.2,14,.05,3.6,ef,1,1,1,!0);for(let m of[-1,1])u.box(m*7.6,0,4,.4,4,.4,ei),this.glass(u,m*13,1,.15,8,2.6,4,1),u.box(m*13,4.3,.15,2.6,3,.1,Zn),u.pic(m*13,4.4,.23,2.24,2.8,[m>0?512:0,704,256,320]),u.box(m*a*.47,0,.1,1.2,c,.5,sf);let p=this.m,g=G("#aeb4b8");for(let m=0;m<7;m++){let[x,_]=u.at(9.4+m*.42,2.2);p.box(x,.45,_,.3,.5,.95,m%2?g:ei,s,1.25,1.1),p.box(x,.98,_,.34,.05,.1,Jr,s);for(let y of[-.35,.35]){let[M,w]=u.at(9.4+m*.42,2.2+y);p.box(M,.05,w,.2,.4,.06,g,s)}}u.box(0,0,9,a,.05,14,G("#8f8b84"));for(let m=-a/2+1;m<a/2;m+=3)u.box(m,.05,12,.1,.02,5,ar);for(let m=0;m<9;m++)u.car(["car","suv","car","auto","car"][m%5],-a/2+2.5+m*3+(m>4?6:0),12,m%3?0:Math.PI);for(let m=0;m<6;m++)u.car("bike",-16+m*1.3,4,.2);[[-3,5,0,"#2f6fae",1.2],[-1.9,5.4,2,"#c04a8a",-1.5],[2.4,6,1,"#e8b53a",.4],[5,5,0,"#d9482b",2],[8.4,4.2,2,"#1f8a8a",-.6]].forEach(m=>u.man(...m))}vishal(t){let e=this.wall(t,26);if(!e)return;let n=e.w,s=9.6,r=G("#f3c62c");e.box(0,0,.5,n,s,1,G("#a3141c")),e.box(0,s-3.1,.8,n-.6,2.5,.8,r);let o=Math.min(n-1.4,21);e.pic(0,s-3,1.22,o,o*.11,[0,300,1024,100]);let a=Math.max(2,Math.round((n-6)/6)),l=(n-6)/a;this.glass(e,0,.15,1.05,4.6,3.3,4,1),e.box(0,3.6,2,6,.3,2.4,r),e.box(0,3.55,2,5,.05,1.8,ef,1,1,1,!0);for(let c=0;c<a;c++){let h=(c<a/2?-1:1)*(3+l*((c<a/2?c:c-Math.ceil(a/2))+.5));this.glass(e,h,.5,1.05,l-.8,2.9,3,1),e.box(h,3.9,1.03,2.1,2.4,.1,Zn),e.pic(h,3.98,1.1,1.8,2.25,[c%3*256,704,256,320]);for(let d of[-.8,.8]){let[f,u]=e.at(h+d,1.2);this.m.cyl(f,.7,u,.16,.95,G(["#e4572e","#2f6fae","#3f8f5f","#c04a8a"][(c+(d>0?1:0))%4]),7,"y",.13),this.m.ball(f,1.82,u,.1,.13,.1,Zr,Zr,7,5)}}e.man(-1.6,3.6,0,"#e8b53a",1.4),e.man(-.5,3.8,2,"#1f8a8a",-1.6),e.man(4,3.2,1,"#f0ece0",.3);for(let c=0;c<5;c++)e.car("bike",-n/2+1.5+c*1.3,3.6,.15)}jai(t){let e=this.m,n=this.W,s=t.x,r=t.z,o=G("#f0b51f"),a=G("#17181a"),l=G("#c98f74"),c=G("#f3efe8");e.cyl(s,0,r,5.9,.09,G("#b9a99c"),40),e.cyl(s,.09,r,5,.5,G("#b8876c"),32),e.cyl(s,.59,r,4.1,.06,G("#b79a55"),28),e.cyl(s,.65,r,2.3,.22,l,8),e.cyl(s,.87,r,1.75,.22,G("#9c5f49"),8);for(let f=0;f<44;f++){let u=f/44*6.283,p=f%2?o:a;e.box(s+Math.sin(u)*5.02,.06,r+Math.cos(u)*5.02,.72,.42,.3,p,u,1,.7)}for(let f=0;f<14;f++){let u=(f+.5)/14*6.283,p=4.5,g=Math.sin(u),m=Math.cos(u),x=s+g*p,_=r+m*p,y=Math.PI/14,M=s+Math.sin(u+y)*4.6,w=r+Math.cos(u+y)*4.6;e.box(x,.66,_,1.5,.82,.09,c,u),e.box(x+g*.06,.78,_+m*.06,1.15,.56,.03,G("#d9b8a6"),u),e.box(M,.55,w,.16,1.5,.16,a,u+y);for(let S of[1.62,1.86])e.box(x,S,_,2,.05,.05,a,u)}e.box(s,1.09,r,2,5.4,2,c,0,.66,.66),e.box(s,6.49,r,1.32,.5,1.32,c,0,.45,.45),e.cyl(s,6.99,r,.2,.16,c,8),e.ball(s,7.24,r,.17,.2,.17,c,c,8,6);for(let f=0;f<4;f++){let u=f*Math.PI/2,p=Math.sin(u),g=Math.cos(u);e.box(s+p*.985,1.35,r+g*.985,.92,.62,.06,G("#3a3230"),u);for(let m=0;m<4;m++)e.box(s+p*1.02,1.46+m*.11,r+g*1.02,.7-m%2*.16,.035,.04,G("#c9b27a"),u);e.cyl(s+p*.79,4.9,r+g*.79,.2,.07,G("#d8d0c2"),12,f%2?"x":"z")}let h=[];for(let f of new Set([...n.near(s,r,40)].map(u=>u[0])))if(f.o&&f.k<=2)for(let u=0;u<f.N-1;u++){let p=Math.hypot(f.x[u]-s,f.z[u]-r),g=Math.hypot(f.x[u+1]-s,f.z[u+1]-r);if((p-24)*(g-24)>=0)continue;let m=(24-p)/(g-p),x=Math.hypot(f.x[u+1]-f.x[u],f.z[u+1]-f.z[u]);h.push([f.x[u]+(f.x[u+1]-f.x[u])*m,f.z[u]+(f.z[u+1]-f.z[u])*m,(f.x[u+1]-f.x[u])/x,(f.z[u+1]-f.z[u])/x])}this.frames=0;let d=new Set;h.forEach((f,u)=>{if(d.has(u))return;let p=h.findIndex((M,w)=>w>u&&!d.has(w)&&f[2]*M[2]+f[3]*M[3]<-.7&&Math.hypot(f[0]-M[0],f[1]-M[1])<18);if(p<0)return;d.add(p),this.frames++;let g=(f[0]+h[p][0])/2,m=(f[1]+h[p][1])/2,x=Math.atan2(g-s,m-r),_=Math.cos(x),y=Math.sin(x);e.box(g,0,m,.5,5.6,.5,o,x),e.box(g,5.2,m,8.4,.16,.16,o,x),e.box(g,5.7,m,8.4,.16,.16,o,x),e.box(g,0,m,.9,.7,.9,a,x),n.solid(g,m,.45);for(let M of[-2.6,2.6]){let w=g+_*M,S=m-y*M;e.box(w,5.05,S,2.9,.95,.1,o,x);for(let v of[1,-1])this.pic(w+y*.07*v,5.12,S+_*.07*v,2.75,.8,v>0?x:x+Math.PI,[M>0==v>0?512:0,600,512,100])}})}clock(t){let e=this.m,[n,s]=t.tower,r=G("#a4452c"),o=this.faces=[];for(let[l,c,h,d]of[[0,5.2,.35,Zr],[.35,4.3,.35,Zr],[.7,3.4,1.2,r],[1.9,2.5,7.4,$r],[9.3,3,.3,r],[9.6,2.7,2.7,ar],[12.3,3.1,.3,r],[14.2,2.5,.22,r],[14.42,2.1,.9,$r]])e.box(n,l,s,c,h,c,d,0,l>14.3?.15:1,l>14.3?.15:1);for(let l of[-1,1])for(let c of[-1,1])e.box(n+l*.95,12.6,s+c*.95,.3,1.6,.3,$r),e.box(n+l*1.2,1.9,s+c*1.2,.28,7.4,.28,r);e.cyl(n,13,s,.55,.75,nf,12,"y",.28),e.ball(n,12.95,s,.13,.13,.13,Zn,Zn,6,4),e.cyl(n,15.3,s,.05,.7,nf,5);for(let l=0;l<4;l++){let c=l*Math.PI/2,h=Math.sin(c),d=Math.cos(c),f=(g,m,x)=>[n+h*x+d*g,10.95+m,s+d*x-h*g],u=[h,0,d],p=(g,m,x)=>{for(let _=0;_<24;_+=2){let y=w=>(_+w)/24*6.283,M=w=>f(Math.sin(y(w))*g,Math.cos(y(w))*g,m);e.quad(f(0,0,m),M(2),M(1),M(0),x,u)}};p(1.06,1.37,r),p(.93,1.39,G("#fffdf4"));for(let g=0;g<12;g++){let m=g/12*6.283,x=g%3?.78:.7,_=g%3?.02:.04,y=Math.sin(m),M=Math.cos(m);e.quad(f(y*x+M*-_,M*x+y*_,1.4),f(y*x+M*_,M*x-y*_,1.4),f(y*.88+M*_,M*.88-y*_,1.4),f(y*.88-M*_,M*.88+y*_,1.4),Zn,u)}o.push([n+h*1.42,10.95,s+d*1.42,c])}let a=new fn(1,1).translate(0,.42,0);this.hands=new Qe(a,new un({color:1380365,side:Je}),8),this.hands.frustumCulled=!1,this.W.scene.add(this.hands),this.o=new Pe,this.o.rotation.order="YXZ",this.min=-1}gate(t){let e=this.W,n=e.nearest(t.x,t.z,40,1),s=[...e.near(t.x,t.z,40)].map(([_,y])=>_!==n.e&&_.k<=1?e.proj(_,y,t.x,t.z):null).filter(Boolean).sort((_,y)=>_.d-y.d)[0]||n,r=(n.x+s.x)/2,o=(n.z+s.z)/2,a=n.dx,l=n.dz;a>0&&(a=-a,l=-l);let c=Math.atan2(-a,-l),h=Math.hypot(n.x-s.x,n.z-s.z)/2+5.4,d=(_,y)=>[r+Math.cos(c)*_-a*y,o-Math.sin(c)*_-l*y],f=this.m,u=(_,y,M,w,S,v,b,E=0)=>{let[R,P]=d(_,M);f.box(R,y,P,w,S,v,b,c+E)};t.x=r-a*6,t.z=o-l*6;{let[_,y]=d(5,36),M=e.nearest(_,y,40,1)||n;Object.assign(t,{rx:M.x,rz:M.z,dx:M.dx,dz:M.dz,e:M.e,w:M.e.w})}this.gateAt={x:r,z:o};for(let _ of[-1,1]){u(_*h,0,0,1.6,9.2,1.6,$r),u(_*h,0,0,2,.9,2,Jr),u(_*h,9.2,0,2,.4,2,Jr);for(let y=1.6;y<26;y+=2.4){u(_*(h+y),0,0,.12,2.6,.12,ei),u(_*(h+y+1.2),2.4,0,2.4,.08,.06,ei),u(_*(h+y+1.2),.5,0,2.4,.08,.06,ei);for(let M=.3;M<2.4;M+=.4)u(_*(h+y+M),.5,0,.03,1.9,.03,ei)}}u(0,7.4,0,h*2,1.8,1.1,$r),u(0,9.2,0,h*2+1.4,.3,1.5,Jr);{let[_,y]=d(0,.58),M=Math.min(17,h*2-3);this.pic(_,7.5,y,M,1.6,c,[0,400,1024,100]);let[w,S]=d(0,.2);f.box(w,5.9,S,7,1.1,.16,Jr,c);let[v,b]=d(0,.3);this.pic(v,5.98,b,6.8,.92,c,[0,500,1024,100]);for(let E of[-3,3])u(E,6.9,.2,.08,.6,.08,Zn)}for(let _ of[-1,1]){let y=h-.9;u(_*(h-1),0,1.4,.5,1.25,.5,Zn);for(let M=0;M<10;M++)u(_*(h-1-y*(M+.5)/10),1.02,1.4,y/10,.16,.1,M%2?Jr:ar);for(let M=0;M<3;M++){let w=_*(2+M*2.9);u(w,0,3.4,2,.3,.6,Zr),u(w,.3,3.4,2,.55,.35,M%2?G("#e8b11f"):Zn,0)}}{let _=h+5,[y,M]=d(_,4);f.box(y,0,M,2.6,2.6,2.4,G("#3f6f9a"),c),f.box(y,2.6,M,3.2,.16,3,ar,c);let[w,S]=d(_,5.23);f.box(w,1.1,S,1.7,1.1,.06,vm,c),e.solid(y,M,1.7),this.folk.push({x:d(h+2.6,4)[0],z:d(h+2.6,4)[1],k:0,c:"#b59a62",h:c,ph:1,sv:0,talk:1,jump:0},{x:d(-h-1.8,3)[0],z:d(-h-1.8,3)[1],k:0,c:"#b59a62",h:c-.5,ph:3,sv:0,talk:1,jump:0})}for(let _=-h-26;_<=h+26;_+=.9){let[y,M]=d(_,Math.abs(_)<h?1.4:0);e.solid(y,M,.6,"gate")}let p=new re;p.box(0,-.95,0,1.9,1.5,.7,nf,0,.96,.9,!0),p.box(0,-.1-.35,.37,.3,.3,.06,Zn),p.box(0,-.75,.37,.14,.34,.06,Zn),p.box(0,-.45,-.4,.3,.3,.06,Zn),p.box(0,-.75,-.4,.14,.34,.06,Zn);for(let _ of[-1,1])p.cyl(_*.58,.5,0,.13,.5,ei,8);for(let _=0;_<10;_++){let y=(_+.5)/10*Math.PI;p.ball(Math.cos(y)*.58,1+Math.sin(y)*.55,0,.15,.15,.13,ei,ei,7,5)}this.lock=new Kt(p.geo(),e.shiny);let[g,m]=d(0,-3);this.lock.position.set(g,3.1,m),this.lock.scale.setScalar(1.25),e.scene.add(this.lock);let x=new Set([n.e,s.e].filter(_=>e.proj(_,0,r,o)));for(let _=!0;_;){_=!1;for(let y of e.edges)if(!x.has(y)&&y.o&&y.k<=1){let M=e.nodes[y.b].e.filter(w=>w!==y&&!(w.o&&w.b===y.b));(!M.length&&Math.abs(y.x[y.N-1]-r)<700&&Math.abs(y.z[y.N-1]-o)<500||M.length&&M.every(w=>x.has(w)))&&(x.add(y),_=!0)}}for(let _ of x)_.shut=1;for(let _ of e.edges)_.k<=1&&Math.min(_.x[0],_.x[_.N-1])<r&&Math.abs(_.z[0]-o)<260&&(_.shut=1)}update(t,e){this.lock.rotation.y=t*.9;let n=Yt.night.value;this.pane.emissiveIntensity=n*.8,this.ink.emissiveIntensity=.3+n*.45;let s=new Date(Date.now()+198e5),r=s.getUTCMinutes();if(r===this.min)return;this.min=r;let o=s.getUTCHours()%12+r/60;this.faces.forEach(([a,l,c,h],d)=>{[[o/12,.52,.09],[r/60,.76,.06]].forEach(([f,u,p],g)=>{let m=this.o;m.position.set(a+Math.sin(h)*g*.01,l,c+Math.cos(h)*g*.01),m.rotation.set(0,h,-f*6.283),m.scale.set(p,u,1),m.updateMatrix(),this.hands.setMatrixAt(d*2+g,m.matrix)})}),this.hands.instanceMatrix.needsUpdate=!0}};var kc=[["gol","\u0917\u094B\u0932 \u091A\u094C\u0915, DD \u0928\u0917\u0930","Gole Chowk, DD Nagar",81.60116,21.23673],["tanki","\u092A\u093E\u0928\u0940 \u091F\u0902\u0915\u0940, \u0938\u0947\u0915\u094D\u091F\u0930 1","Water Tank, Sector 1",81.5978,21.2337],["raipura","\u0930\u093E\u092F\u092A\u0941\u0930\u093E \u091A\u094C\u0915","Raipura Chowk",81.6021,21.2317],["nit","NIT \u0930\u093E\u092F\u092A\u0941\u0930","NIT Main Gate",81.60375,21.24805],["science","\u0938\u093E\u0907\u0902\u0938 \u0915\u0949\u0932\u0947\u091C","Science College",81.6016,21.2469],["nalanda","\u0928\u093E\u0932\u0902\u0926\u093E \u092A\u0930\u093F\u0938\u0930","Nalanda Parisar",81.6055,21.2466],["anupam","\u0905\u0928\u0941\u092A\u092E \u0917\u093E\u0930\u094D\u0921\u0928","Anupam Garden",81.6092,21.2442],["ashram","\u0906\u0936\u094D\u0930\u092E \u091A\u094C\u0915","Ashram Chowk",81.6215,21.2407],["tatya","\u0924\u093E\u0924\u094D\u092F\u093E\u092A\u093E\u0930\u093E \u091A\u094C\u0915","Tatyapara Chowk",81.6305,21.2407],["sharda","\u0936\u093E\u0930\u0926\u093E \u091A\u094C\u0915","Sharda Chowk",81.63435,21.24314],["jai","\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","Jaistambh Chowk",81.63562,21.24353],["ghadi","\u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Ghadi Chowk",81.6432,21.245],["gudi","\u0917\u094B\u0932 \u092C\u093E\u091C\u093C\u093E\u0930","Gol Bazar",81.6365,21.24],["budha","\u092C\u0942\u0922\u093C\u093E \u0924\u093E\u0932\u093E\u092C","Budha Talab",81.633,21.2351],["mahamaya","\u092E\u0939\u093E\u092E\u093E\u092F\u093E \u092E\u0902\u0926\u093F\u0930","Mahamaya Mandir",81.6286,21.2319],["station","\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928","Railway Station",81.6305,21.256],["fafadih","\u092B\u093E\u092B\u093E\u0921\u0940\u0939 \u091A\u094C\u0915","Fafadih Chowk",81.6361,21.2565],["mekahara","\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Ambedkar Hospital",81.6412,21.2487],["oxy","\u0911\u0915\u094D\u0938\u0940\u091C\u093C\u094B\u0928","Oxyzone Park",81.6452,21.2465],["raja","\u0930\u093E\u091C\u093E \u0924\u093E\u0932\u093E\u092C","Raja Talab",81.6528,21.247],["gandhi","\u0917\u093E\u0902\u0927\u0940 \u0909\u0926\u094D\u092F\u093E\u0928","Gandhi Udyan",81.653,21.2428],["katora","\u0915\u091F\u094B\u0930\u093E \u0924\u093E\u0932\u093E\u092C","Katora Talab",81.6547,21.2368],["marine","\u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E","Marine Drive, Telibandha",81.6592,21.2412],["kali","\u0915\u093E\u0932\u0940\u092C\u093E\u0921\u093C\u0940","Kalibadi",81.6385,21.2341]],Mm=[["netaji","\u0928\u0947\u0924\u093E\u091C\u0940 \u0939\u094B\u091F\u0932","Netaji Hotel, Katora Talab",81.65115,21.23465,"1956 \u0932\u0947","#b3201c","#fff3d6","sweet"],["central","\u0938\u0947\u0902\u091F\u094D\u0930\u0932 \u092C\u0941\u0915 \u0939\u093E\u0909\u0938","Central Book House, Sadar Bazar",81.63268,21.23829,"1965 \u0932\u0947","#1f4f7f","#ffffff","book"],["girnar","\u0917\u093F\u0930\u0928\u093E\u0930 \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Girnar Restaurant, Jaistambh Chowk",81.63533,21.24373,"1971 \u0932\u0947","#17603a","#ffe9a8","food"],["mamta","\u092E\u0902\u091C\u0942 \u092E\u092E\u0924\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Manju Mamta Restaurant, MG Road",81.6338,21.24417,"1977 \u0932\u0947","#f6efe0","#a3195b","food"],["madhu","\u092E\u0927\u0941 \u0938\u094D\u0935\u0940\u091F\u094D\u0938","Madhu Sweets, opposite Raj Talkies",81.63643,21.24419,"40 \u0938\u093E\u0932 \u0932\u0947","#e8621d","#fff6d8","sweet"],["atj","\u0905\u0928\u094B\u092A\u091A\u0902\u0926 \u0924\u093F\u0932\u094B\u0915\u091A\u0902\u0926 \u091C\u094D\u0935\u0947\u0932\u0930\u094D\u0938","Anopchand Tilokchand Jewellers, Sadar Bazar",81.63349,21.23818,"60 \u0938\u093E\u0932 \u0932\u0947 \u091C\u093E\u0926\u093E","#3a1a10","#ffd27a","gold"]],rf=[["bikaner","\u092C\u0940\u0915\u093E\u0928\u0947\u0930","Bikaner, Gole Chowk",25,11,"\u092E\u093F\u0920\u093E\u0908, \u0928\u092E\u0915\u0940\u0928","#c22a1e","#fff3cf","sweet"],["ibank","\u0907\u0902\u0921\u093F\u092F\u0928 \u092C\u0948\u0902\u0915","Indian Bank, Gole Chowk",25,-1.5,"DD \u0928\u0917\u0930 \u0936\u093E\u0916\u093E","#f4f1e6","#1d3f7a","bank"]],of=[["citymall","\u0938\u093F\u091F\u0940 \u0938\u0947\u0902\u091F\u0930 \u092E\u0949\u0932","City Center Mall, Pandri",81.64642,21.25488],["lalganga","\u0932\u093E\u0932\u0917\u0902\u0917\u093E \u0936\u0949\u092A\u093F\u0902\u0917 \u092E\u0949\u0932","Lalganga Shopping Mall, GE Road",81.63938,21.24493],["dmart","\u0921\u0940 \u092E\u093E\u0930\u094D\u091F","D Mart, DD Nagar side of Ring Road",81.59231,21.23561],["vishal1","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F","Vishal Mega Mart, Guru Ghasidas Plaza",81.62506,21.24038,-1,0],["vishal2","\u0935\u093F\u0936\u093E\u0932 \u092E\u0947\u0917\u093E \u092E\u093E\u0930\u094D\u091F, \u092A\u0902\u0921\u0930\u0940","Vishal Mega Mart, Pandri",81.65325,21.25676,1,0],["gate","\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917 \u0917\u0947\u091F","Gate to Bhilai and Durg",81.58991,21.25638]];var af=3.3,bm=3.2,Ze=25,Sm=[.15,.14,.125,.11,.095,.08],lf=["#f3ead8","#efe0bd","#f0cfae","#e8b99a","#d9a27a","#f2d98c","#cfe0cf","#b9d4c4","#c5dbe6","#a9c6da","#e7c4cb","#f7f4ec","#f7f4ec","#d8cfc2","#dfb7a0","#e9d3b0"].map(G),As=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Hc=class i{constructor(t,e,n,s){Object.assign(this,{map:t,scene:n,q:s,hx:t.hx,hz:t.hz,chunks:new Map,items:{},solids:new Map,queue:[]}),this.readRoads(),this.readBuildings(e),this.water=t.water.flatMap(([r,o])=>o.map(a=>{let l=a.map(u=>u.map(p=>p/5)),c=1e9,h=-1e9,d=1e9,f=-1e9;for(let u=0;u<l[0].length;u+=2)c=Math.min(c,l[0][u]),h=Math.max(h,l[0][u]),d=Math.min(d,l[0][u+1]),f=Math.max(f,l[0][u+1]);return{n:r,r:l,x0:c,x1:h,z0:d,z1:f}})),this.green=t.green.flatMap(([r,o,a])=>a.map(l=>({k:r,r:l.map(c=>c.map(h=>h/5))}))),this.fac=$u(s.tex?em(s.tex):null,!0,s.tex>200),this.leaf=s.leaf?rm():null,this.road=$u(s.tex?nm(256):null),this.plain=es(new Ee({vertexColors:!0})),this.shiny=s.shine?es(new Ks({vertexColors:!0,roughness:.36,metalness:.12,envMapIntensity:.8}),{glow:!0}):es(new Ee({vertexColors:!0}),{glow:!0}),this.wire=new Dr({color:1776413,transparent:!0,opacity:.75}),this.group=new An,n.add(this.group),this.fixed(),this.instancers(),this.landmarks()}at(t,e){let n=this.map;return[(t-n.lon0)*n.kx,-(e-n.lat0)*n.kz]}readRoads(){let t=this.map;this.nodes=[];for(let e=0;e<t.nodes.length;e+=2)this.nodes.push({x:t.nodes[e]/5,z:t.nodes[e+1]/5,e:[],w:0});this.segs=new Map,this.edges=t.edges.map(([e,n,s,r,o,a,l,c],h)=>{let d=l.length/2,f=new Float32Array(d),u=new Float32Array(d),p=new Float32Array(d),g=new Float32Array(d),m=0,x=0;for(let y=0;y<d;y++)m+=l[y*2],x+=l[y*2+1],f[y]=m/5,u[y]=x/5,c&&(p[y]=c[y]/10),y&&(g[y]=g[y-1]+Math.hypot(f[y]-f[y-1],u[y]-u[y-1]));let _={id:h,a:e,b:n,k:s,w:r/10,o,n:t.names[a],x:f,z:u,y:p,s:g,N:d,len:g[d-1],br:!!c};this.nodes[e].e.push(_),n!==e&&this.nodes[n].e.push(_);for(let y of[e,n])this.nodes[y].w=Math.max(this.nodes[y].w,_.w);for(let y=0;y<d-1;y++){let M=_.w/2+2,w=Math.floor((Math.min(f[y],f[y+1])-M)/Ze),S=Math.floor((Math.max(f[y],f[y+1])+M)/Ze),v=Math.floor((Math.min(u[y],u[y+1])-M)/Ze),b=Math.floor((Math.max(u[y],u[y+1])+M)/Ze);for(let E=w;E<=S;E++)for(let R=v;R<=b;R++){let P=E*4096+R,O=this.segs.get(P);O||this.segs.set(P,O=[]),O.push(_,y)}}return _})}*near(t,e,n){let s=new Set;for(let r=Math.floor((t-n)/Ze);r<=Math.floor((t+n)/Ze);r++)for(let o=Math.floor((e-n)/Ze);o<=Math.floor((e+n)/Ze);o++){let a=this.segs.get(r*4096+o);if(a)for(let l=0;l<a.length;l+=2){let c=a[l].id*512+a[l+1];s.has(c)||(s.add(c),yield[a[l],a[l+1]])}}}proj(t,e,n,s){let r=t.x[e],o=t.z[e],a=t.x[e+1]-r,l=t.z[e+1]-o,c=a*a+l*l||1e-6,h=Math.max(0,Math.min(1,((n-r)*a+(s-o)*l)/c)),d=r+a*h,f=o+l*h,u=Math.sqrt(c);return{e:t,i:e,t:h,x:d,z:f,d:Math.hypot(n-d,s-f),dx:a/u,dz:l/u,y:t.y[e]+(t.y[e+1]-t.y[e])*h,s:t.s[e]+u*h}}nearest(t,e,n=40,s=9,r=null){let o=null;for(let[a,l]of this.near(t,e,n)){if(a.k>s)continue;let c=this.proj(a,l,t,e);if(r!==null&&Math.abs(c.y-r)>2.2)continue;let h=c.d-a.w*.3;c.d<n&&(!o||h<o.sc)&&(c.sc=h,o=c)}return o}height(t,e,n){let s=0,r=this.segs.get(Math.floor(t/Ze)*4096+Math.floor(e/Ze));if(r){for(let o=0;o<r.length;o+=2)if(r[o].br){let a=this.proj(r[o],r[o+1],t,e);a.d<r[o].w/2+.7&&a.y<n+1.5&&a.y>s&&(s=a.y)}}return s}dry(t,e,n,s){let r=null;for(let[o,a]of this.near(t,e,n)){if(o.k>s||o.br)continue;let l=this.proj(o,a,t,e);l.d<n&&(!r||l.d<r.d)&&!this.inWater(l.x,l.z)&&(r=l)}return r}readBuildings(t){let e=this.map,n=new Uint8Array(t),s=new DataView(t).getUint32(0,!0),r=e.nx*e.nz;this.start=new Uint32Array(r+1);let o=new DataView(t,4);for(let c=0;c<r;c++)this.start[c+1]=this.start[c]+o.getUint16(c*2,!0);let a=4+r*2,l=this.b={n:s,x:new Float32Array(s),z:new Float32Array(s),w:new Float32Array(s),d:new Float32Array(s),c:new Float32Array(s),s:new Float32Array(s),f:new Uint8Array(s),k:new Uint8Array(s)};this.bg=new Map;for(let c=0;c<s;c++){l.x[c]=(n[a+c]+n[a+s+c]*256)/65535*2*e.hx-e.hx,l.z[c]=(n[a+2*s+c]+n[a+3*s+c]*256)/65535*2*e.hz-e.hz,l.w[c]=n[a+4*s+c]/8,l.d[c]=n[a+5*s+c]/8;let h=n[a+6*s+c]/256*Math.PI;l.c[c]=Math.cos(h),l.s[c]=Math.sin(h);let d=n[a+7*s+c];l.f[c]=d&15,l.k[c]=d>>4;let f=Math.abs(l.w[c]*l.c[c])+Math.abs(l.d[c]*l.s[c]),u=Math.abs(l.w[c]*l.s[c])+Math.abs(l.d[c]*l.c[c]);for(let p=Math.floor((l.x[c]-f)/Ze);p<=Math.floor((l.x[c]+f)/Ze);p++)for(let g=Math.floor((l.z[c]-u)/Ze);g<=Math.floor((l.z[c]+u)/Ze);g++){let m=p*4096+g,x=this.bg.get(m);x||this.bg.set(m,x=[]),x.push(c)}}}bh(t){return af+(this.b.f[t]-1)*bm+.7}hit(t,e,n,s=0){let r=this.b,o=null;for(let a=Math.floor((t-n)/Ze);a<=Math.floor((t+n)/Ze);a++)for(let l=Math.floor((e-n)/Ze);l<=Math.floor((e+n)/Ze);l++){for(let c of this.bg.get(a*4096+l)||[]){if(this.bh(c)<s)continue;let h=t-r.x[c],d=e-r.z[c],f=h*r.c[c]+d*r.s[c],u=-h*r.s[c]+d*r.c[c],p=r.w[c],g=r.d[c];if(Math.abs(f)>p+n||Math.abs(u)>g+n)continue;let m=Math.max(-p,Math.min(p,f)),x=Math.max(-g,Math.min(g,u)),_=f-m,y=u-x,M=Math.hypot(_,y),w;if(!(M>n)){if(M>1e-4)w=n-M,_/=M,y/=M;else{let S=p-Math.abs(f),v=g-Math.abs(u);S<v?(_=Math.sign(f)||1,y=0,w=S+n):(_=0,y=Math.sign(u)||1,w=v+n)}(!o||w>o[2])&&(o=[_*r.c[c]-y*r.s[c],_*r.s[c]+y*r.c[c],w])}}if(s<1.5)for(let c of this.solids.get(a*4096+l)||[]){let h=t-c[0],d=e-c[1],f=Math.hypot(h,d),u=n+c[2]-f;u>0&&(!o||u>o[2])&&(o=[h/(f||1),d/(f||1),u,c[3]])}}return o}byGate(t,e){let n=this.sites?.gateAt;return n&&Math.hypot(n.x+12-t,n.z+3-e)<34}solid(t,e,n,s){let r=[t,e,n,s];r.in=[];for(let o=Math.floor((t-n)/Ze);o<=Math.floor((t+n)/Ze);o++)for(let a=Math.floor((e-n)/Ze);a<=Math.floor((e+n)/Ze);a++){let l=o*4096+a,c=this.solids.get(l);c||this.solids.set(l,c=[]),c.push(r),r.in.push(c)}return r}static pip(t,e,n){let s=!1;for(let r of t)for(let o=0,a=r.length-2;o<r.length;a=o,o+=2)r[o+1]>n!=r[a+1]>n&&e<(r[a]-r[o])*(n-r[o+1])/(r[a+1]-r[o+1])+r[o]&&(s=!s);return s}inWater(t,e){for(let n of this.water)if(t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1&&i.pip(n.r,t,e))return n;return null}free(t,e,n,s=1){if(this.hit(t,e,n))return!1;let r=this.nearest(t,e,14);return r&&r.d<r.e.w/2+s?!1:!this.inWater(t,e)}fixed(){let t=this.ground=new Kt(new fn(2400,2400,48,48).rotateX(-Math.PI/2),Yu(new Ee({map:im()})));t.material.map.repeat.set(240,240),t.receiveShadow=!0,this.scene.add(t);let e=(h,d,f)=>{let u=[],p=[],g=[],m=[];for(let _ of h){let y=E=>{let R=[];for(let P=0;P<E.length;P+=2)R.push(new gt(E[P],E[P+1]));return R},M=y(_.r[0]);hi.isClockWise(M)&&M.reverse();let w=_.r.slice(1).map(E=>{let R=y(E);return hi.isClockWise(R)||R.reverse(),R}),S=u.length/3,v=[M,...w].flat(),b=f(_);for(let E of v)u.push(E.x,d,E.y),p.push(E.x/9,E.y/9),g.push(...b);for(let E of hi.triangulateShape(M,w))m.push(S+E[0],S+E[2],S+E[1])}let x=new be;return x.setAttribute("position",new oe(u,3)),x.setAttribute("uv",new oe(p,2)),x.setAttribute("color",new oe(g,3)),x.setIndex(m),x.computeVertexNormals(),x},n=[G("#ffffff"),G("#f0d09a"),G("#e8d8a4")],s=new Kt(e(this.green,.035,h=>n[h.k]),Yu(new Ee({map:sm(),vertexColors:!0})));s.receiveShadow=!0,this.scene.add(s),this.waterMat=new qe({fog:!0,uniforms:Mc.merge([At.fog,{time:{value:0},sky:{value:new Ut},deep:{value:new Ut},sun:{value:new z},sunc:{value:new Ut}}]),vertexShader:`#include <common>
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
}`}),this.waterLite=tn.v?new Ee({color:"#3f7f8c"}):null,this.scene.add(new Kt(e(this.water,.05,()=>[1,1,1]),this.waterLite||this.waterMat));let r=new re,o=G("#c9b79a"),a=G("#a8583c");for(let h of this.water)for(let d of h.r)for(let f=0;f<d.length;f+=2){let u=(f+2)%d.length,p=d[f],g=d[f+1],m=d[u],x=d[u+1],_=Math.hypot(m-p,x-g);if(_<.5)continue;let y=Math.atan2(-(x-g),m-p),M=Math.ceil(_/6);for(let w=0;w<M;w++){let S=(w+.5)/M,v=p+(m-p)*S,b=g+(x-g)*S,E=this.nearest(v,b,8);E&&E.d<E.e.w/2+.6||(r.box(v,0,b,_/M+.1,.3,1.5,o,y),r.box(v,.3,b,_/M+.1,.42,.22,a,y))}}this.addPlain(r);let l=new re(!0);for(let h of this.map.rail)this.ribbon(l,h.map(d=>d/5),3.2,.06,5,5);let c=new Kt(l.geo(),this.road);c.receiveShadow=!0,this.scene.add(c)}addPlain(t,e=!1){let n=new Kt(t.geo(),this.plain);return n.receiveShadow=!0,n.castShadow=e,this.scene.add(n),n}ribbon(t,e,n,s,r,o){let a=0;for(let l=0;l<e.length-2;l+=2){let c=e[l+2]-e[l],h=e[l+3]-e[l+1],d=Math.hypot(c,h);if(d<.01)continue;let f=h/d*n/2,u=-c/d*n/2,p=[1,1,1],g=t.v(e[l]-f,s,e[l+1]-u,0,1,0,p,1,a/o,r),m=t.v(e[l]+f,s,e[l+1]+u,0,1,0,p,0,a/o,r),x=t.v(e[l+2]+f,s,e[l+3]+u,0,1,0,p,0,(a+d)/o,r),_=t.v(e[l+2]-f,s,e[l+3]-u,0,1,0,p,1,(a+d)/o,r);t.i.push(g,_,m,m,_,x),a+=d}}instancers(){let t={},e=(u,p,g,m,x)=>{let _=y=>{let M=new Qe(y,y.attributes.uv?this.leaf:Ae[u]?this.shiny:this.plain,g);return M.frustumCulled=!1,M.count=0,M.receiveShadow=!1,M.castShadow=!x&&this.q.shadow>0,this.scene.add(M),M};t[u]={m:_(p),dist:m,max:g,list:[],far:x&&{m:_(x),dist:this.q.view}},x&&(t[u].m.castShadow=this.q.shadow>0)},n=(u,p,g)=>{let m=new re;return m.cyl(0,0,0,.18,g,G("#5d4632"),4),m.ball(0,g+1.1,0,2,1.5,2,G(u),G(p),6,4,.3,pn(3)),m.geo()},s=this.q.treeNear,r=(u,p,g,m)=>this.leaf?[Dc(u),Dc(u,!0)]:[ju(u),n(p,g,m)],[o,a]=r(0,"#7f9c3f","#3c5422",3),[l,c]=r(1,"#8fae49","#465f26",2.4),[h,d]=r(3,"#d9582c","#6b6a28",2.7);e("t0",o,160,s,a),e("t1",l,160,s,c),e("t2",ju(2),100,this.q.view*.7),e("t3",h,80,s,d);for(let u of["t0","t1","t3"]){t[u].far.max=700;let p=t[u].far.m,g=new Qe(p.geometry,p.material,700);g.frustumCulled=!1,this.scene.remove(p),this.scene.add(g),t[u].far.m=g}{let u=new re,p=pn(8),g=G("#7f9a45"),m=G("#44592a");for(let x=0;x<4;x++)u.ball((p()-.5)*1.1,.3+p()*.25,(p()-.5)*1.1,.55,.5,.55,g,m,6,4,.4,p);e("bush",this.leaf?Dc(4):u.geo(),260,s*1.5)}e("lamp",fm(),160,this.q.view*.8),e("pole",dm(),260,this.q.view*.55),e("thela",pm(),30,180),e("cow",um(),24,200),t.cow.m.material=gm();for(let u of["car","suv","auto","bike"])e(u,aa(u,!0,!0),60,this.q.view*.45);this.T=t;let f=ti(In(64,64,u=>{let p=u.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,214,140,1)"),p.addColorStop(.25,"rgba(255,190,100,.45)"),p.addColorStop(1,"rgba(255,170,80,0)"),u.fillStyle=p,u.fillRect(0,0,64,64)}));this.glow=new Qe(new fn(17,17).rotateX(-Math.PI/2),new un({map:f,transparent:!0,blending:di,depthWrite:!1,opacity:.5,fog:!1}),160),this.glow.frustumCulled=!1,this.glow.count=0,this.scene.add(this.glow),this.halo=new Ys(new be().setAttribute("position",new Ue(new Float32Array(960),3)),new gs({map:f,size:3.4,transparent:!0,blending:di,depthWrite:!1,fog:!1})),this.halo.frustumCulled=!1,this.scene.add(this.halo)}place(t,e,n,s,r=0,o=1,a=0,l=null){let c=Math.cos(r)*o,h=Math.sin(r)*o,d={x:n,z:s,y:a,a:r,m:[c,0,-h,0,0,o,0,0,h,0,c,0,n,a,s,1],col:l&&G(l),t:e,c:l};return t.items.push(d),d}refill(t,e,n,s){for(let c in this.T)this.T[c].list.length=0;for(let c of this.parked){let h=c.x-t,d=c.z-e;c.d=h*h+d*d,c.d<9e4&&h*n+d*s>-14&&this.T[c.t].list.push(c)}for(let c of this.chunks.values())if(c.done){if((c.cx-t)*n+(c.cz-e)*s<-190)continue;for(let h of c.items)if(!h.gone){let d=h.x-t,f=h.z-e;if(d*n+f*s<-14)continue;h.d=d*d+f*f,this.T[h.t].list.push(h)}}for(let c in this.T){let h=this.T[c],d=0,f=0,u=h.dist*h.dist;h.list.length>h.max&&h.list.sort((p,g)=>p.d-g.d);for(let p of h.list)p.d<u&&d<h.max?(h.m.instanceMatrix.array.set(p.m,d*16),p.col&&(h.m.instanceColor||h.m.setColorAt(0,new Ut),h.m.instanceColor.array.set(p.col,d*3)),d++):h.far&&f<h.far.max&&(h.far.m.instanceMatrix.array.set(p.m,f*16),f++);h.m.count=d,h.m.instanceMatrix.needsUpdate=!0,h.m.instanceColor&&(h.m.instanceColor.needsUpdate=!0),h.far&&(h.far.m.count=f,h.far.m.instanceMatrix.needsUpdate=!0)}let r=this.T.lamp.list,o=Yt.night.value>.3,a=0,l=this.halo.geometry.attributes.position;if(o)for(let c of r){if(a>=160)break;for(let h of[-1,1]){if(a>=160)break;let d=c.m,f=d[12]+d[0]*1.85*h,u=d[14]+d[2]*1.85*h;this.glow.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,f,c.y+.24,u,1],a*16),l.setXYZ(a,f,c.y+7.7,u),a++}}this.glow.count=a,this.glow.instanceMatrix.needsUpdate=!0,l.needsUpdate=!0,this.halo.geometry.setDrawRange(0,a)}update(t,e,n=1){let s=this.map,r=this.q.view+60,o=s.ch;this.ground.position.set(Math.round(t/10)*10,0,Math.round(e/10)*10);let a=Math.floor((t+s.hx)/o),l=Math.floor((e+s.hz)/o),c=Math.ceil(r/o),h=[];for(let d=a-c;d<=a+c;d++)for(let f=l-c;f<=l+c;f++){if(d<0||f<0||d>=s.nx||f>=s.nz)continue;let u=(d+.5)*o-s.hx,p=(f+.5)*o-s.hz,g=Math.hypot(u-t,p-e);if(g<r+100){let m=f*s.nx+d;this.chunks.has(m)||h.push([g,m,u,p])}}for(let[d,f]of this.chunks)Math.hypot(f.cx-t,f.cz-e)>r+260&&(this.drop(f),this.chunks.delete(d));h.sort((d,f)=>d[0]-f[0]);for(let[,d,f,u]of h.slice(0,n))this.chunks.set(d,this.build(d,f,u));return h.length}drop(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose();for(let e of t.solids)for(let n of e.in){let s=n.indexOf(e);s>=0&&n.splice(s,1)}}build(t,e,n){let s={cx:e,cz:n,items:[],meshes:[],solids:[],done:!0},r=this.map.ch/2,o=pn(t*7919+13),a=new re(!0),l=new re,c=new re(!0),h=[];for(let u=this.start[t];u<this.start[t+1];u++)this.house(u,a,l);let d=new Set;for(let[u,p]of this.near(e,n,r)){let g=(u.x[p]+u.x[p+1])/2,m=(u.z[p]+u.z[p+1])/2;Math.abs(g-e)<=r&&Math.abs(m-n)<=r&&this.roadSeg(u,p,c,l,s,o,h);for(let x of[u.a,u.b])if(!d.has(x)){d.add(x);let _=this.nodes[x];Math.abs(_.x-e)<=r&&Math.abs(_.z-n)<=r&&this.junction(_,c)}}this.nature(s,e,n,r,o);let f=(u,p,g)=>{if(!u.p.length)return;let m=new Kt(u.geo(),p);m.castShadow=g&&this.q.shadow>0,m.receiveShadow=!0,m.geometry.computeBoundingSphere(),this.group.add(m),s.meshes.push(m)};if(f(a,this.fac,!0),f(l,this.plain,!0),f(c,this.road,!1),h.length){let u=new be;u.setAttribute("position",new oe(h,3));let p=new qs(u,this.wire);this.group.add(p),s.meshes.push(p)}return s}house(t,e,n){let s=this.b,r=s.x[t],o=s.z[t],a=s.w[t],l=s.d[t],c=s.c[t],h=s.s[t],d=s.f[t],f=s.k[t],u=pn(t*131+7),p=a*l*4,g=this.bh(t),m=f===2?G("#fff6e2"):p>500&&f===1?G("#eef1f0"):u()<.06?G("#ffffff"):lf[u()*lf.length|0],x=m===lf[13]&&u()<.5,_=f===2?5:f===1?p>420&&d>2?4:[0,2,3,2,1][u()*5|0]:f===3?3:[0,1,1,2,0,3][u()*6|0];(x||f===0&&u()<.07)&&(_=7);let y=this.nearest(r,o,45,f===1?3:9),M=0,w=1;if(y){let q=y.d||1;M=(y.x-r)/q,w=(y.z-o)/q}let S=[[-a,-l],[a,-l],[a,l],[-a,l]].map(([q,B])=>[r+q*c-B*h,o+q*h+B*c]),v=[1,1,1],b=_===7?[1,1,1]:m,E=_===7?[1,1,1]:m,R=af,P=10+(u()*6|0);for(let q=0;q<4;q++){let B=S[(q+1)%4],N=S[q],F=Math.hypot(B[0]-N[0],B[1]-N[1]),V=-(B[1]-N[1])/F*-1,j=(B[0]-N[0])/F*-1,tt=V*M+j*w,ot=tt>.6||f===1&&tt>-.25&&F>5.5,X=Math.max(1,Math.round(F/3.2))/2,Q=t%5/2,lt=f===2?16:f===1&&ot?P+0:ot?8+(t&1):(F<2.4||!(tt>-.3),6),dt=F<2.2?6:ot||f>1||_===4?_:u()<.34?6:_===1?0:_,at=f===1&&ot?v:b,Tt=As(at,.62),kt=f===1&&ot?Math.max(1,Math.round(F/3.6))/2:X;if(f===1&&ot){let Mt=Math.ceil(kt);for(let ft=0;ft<Mt;ft++){let Nt=ft/kt,Rt=Math.min(1,(ft+1)/kt),Qt=zt=>[N[0]+(B[0]-N[0])*zt,N[1]+(B[1]-N[1])*zt],Wt=Qt(Rt),ie=Qt(Nt),U=10+(P+ft*5+q*2+t)%6,Re=(Rt-Nt)*kt,te=e.v(Wt[0],0,Wt[1],V,0,j,Tt,0,0,U),xe=e.v(ie[0],0,ie[1],V,0,j,Tt,Re,0,U),xt=e.v(ie[0],R,ie[1],V,0,j,at,Re,1,U),Ce=e.v(Wt[0],R,Wt[1],V,0,j,at,0,1,U);e.i.push(te,xe,xt,te,xt,Ce)}}else{let Mt=e.v(B[0],0,B[1],V,0,j,Tt,Q,0,lt),ft=e.v(N[0],0,N[1],V,0,j,Tt,Q+kt,0,lt),Nt=e.v(N[0],R,N[1],V,0,j,at,Q+kt,lt===6?.5:1,lt),Rt=e.v(B[0],R,B[1],V,0,j,at,Q,lt===6?.5:1,lt);e.i.push(Mt,ft,Nt,Mt,Nt,Rt)}if(ot&&F>4&&this.q.detail){let Mt=(B[0]+N[0])/2,ft=(B[1]+N[1])/2,Nt=Math.atan2(V,j),Rt=Wt=>[Mt+V*Wt,ft+j*Wt];if(f===1){let Wt=kt*2,ie=F/Wt,U=(B[0]-N[0])/F,Re=(B[1]-N[1])/F;for(let te=0;te<Wt;te++){let xe=u();if(xe>.55)continue;let xt=G(["#c8402f","#2f7f5a","#2d65a0","#e0a02a","#efe7d2"][xe*1e3%5|0]),Ce=(Zt,C,T)=>[N[0]+U*ie*(te+Zt)+V*C,T,N[1]+Re*ie*(te+Zt)+j*C],zt=[Ce(.05,.02,2.42),Ce(.95,.02,2.42),Ce(.95,1.15,2.08),Ce(.05,1.15,2.08)];n.quad(zt[0],zt[3],zt[2],zt[1],xt,[V*.3,.95,j*.3]),n.quad(zt[1],zt[2],zt[3],zt[0],As(xt,.55),[0,-1,0])}}let Qt=f===0&&d>1&&u()<.62&&!(y&&y.d<y.e.w/2+1.5);for(let Wt=1;Wt<d;Wt++){let ie=af+(Wt-1)*bm;if(Qt){let[U,Re]=Rt(.5),[te,xe]=Rt(.98),xt=F*.92;n.box(U,ie-.12,Re,xt,.14,1,As(m,.95),Nt,1,1,!0),n.box(te,ie,xe,xt,.82,.06,u()<.5?As(m,.85):G("#7b7f82"),Nt)}else if(Wt%2){let[U,Re]=Rt(.12);n.box(U,ie-.1,Re,F,.14,.28,As(E,.97),Nt,1,1,!0)}}}let Dt=(g-R)/6.4,Xt=As(E,.9),Gt=e.v(B[0],R,B[1],V,0,j,Xt,Q,0,dt),nt=e.v(N[0],R,N[1],V,0,j,Xt,Q+X,0,dt),pt=e.v(N[0],g,N[1],V,0,j,E,Q+X,Dt,dt),mt=e.v(B[0],g,B[1],V,0,j,E,Q,Dt,dt);e.i.push(Gt,nt,pt,Gt,pt,mt)}let O=Math.atan2(-h,c),D=G(["#a99f90","#b8ad9c","#9c8f80","#a8604a"][u()*4|0]),H=(q,B)=>[r+q*c-B*h,o+q*h+B*c],W=g-.75;{let q=S.map(N=>n.v(N[0],W,N[1],0,1,0,D));n.i.push(q[0],q[2],q[1],q[0],q[3],q[2]);let B=As(m,.7);for(let N=0;N<4;N++){let F=S[N],V=S[(N+1)%4];n.quad([F[0],W,F[1]],[V[0],W,V[1]],[V[0],g,V[1]],[F[0],g,F[1]],B)}}if(p>45){if(u()<.6){let[B,N]=H((u()-.5)*a,(u()-.5)*l);n.box(B,W,N,2.6,2.3,2.9,As(m,.92),O)}let q=p>260?3:1;for(let B=0;B<q;B++)if(u()<.75){let[N,F]=H((u()-.5)*a*1.4,(u()-.5)*l*1.4),V=G(["#1b1c1e","#1b1c1e","#e8e8e4","#2d6fa8"][u()*4|0]);n.box(N,W,F,1.1,.6,1.1,G("#b0a797"),O),n.cyl(N,W+.6,F,.56,1.05,V,8,"y",.56),n.cyl(N,W+1.65,F,.56,.22,V,8,"y",.2)}if(f!==1&&d<4&&u()<.35)for(let[B,N]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[F,V]=H(B*(a-.3),N*(l-.3));n.box(F,W,V,.28,.9,.28,G("#a59c8d"),O)}}}roadSeg(t,e,n,s,r,o,a){let l=t.x[e],c=t.z[e],h=t.x[e+1],d=t.z[e+1],f=t.s[e+1]-t.s[e];if(f<.01)return;let u=(h-l)/f,p=(d-c)/f,g=t.w/2,m=Sm[t.k],x=N=>{if(N<=0||N>=t.N-1)return[(N<=0,p),-u];let F=Math.hypot(t.x[N]-t.x[N-1],t.z[N]-t.z[N-1])||1,V=Math.hypot(t.x[N+1]-t.x[N],t.z[N+1]-t.z[N])||1,j=(t.z[N]-t.z[N-1])/F+(t.z[N+1]-t.z[N])/V,tt=-(t.x[N]-t.x[N-1])/F-(t.x[N+1]-t.x[N])/V,ot=Math.hypot(j,tt)||1;j/=ot,tt/=ot;let X=Math.min(1.8,1/Math.max(.4,j*p-tt*u));return[j*X,tt*X]},_=x(e),y=x(e+1),M=t.y[e]+m,w=t.y[e+1]+m,S=t.k<=3?t.o?1:0:t.k===5&&this.concrete(t.x[0],t.z[0])?7:2,v=S===7?[.92,.88,.82]:[1,1,1],b=8,E=(N,F,V,j,tt,ot=0,X=1,Q=b,lt=1,dt=0)=>{let at=(Rt,Qt)=>{let Wt=[_[0]+(y[0]-_[0])*Rt,_[1]+(y[1]-_[1])*Rt];return[l+(h-l)*Rt+Wt[0]*Qt,M+(w-M)*Rt,c+(d-c)*Rt+Wt[1]*Qt]},Tt=at(ot,N),kt=at(ot,F),Dt=at(X,F),Xt=at(X,N),Gt=(t.s[e]+f*ot)/Q,nt=(t.s[e]+f*X)/Q,pt=(Rt,Qt,Wt,ie)=>n.v(Rt[0],Rt[1]+Qt,Rt[2],0,1,0,v,Wt,ie,tt),mt=pt(Tt,V,lt,Gt),Mt=pt(kt,j,dt,Gt),ft=pt(Dt,j,dt,nt),Nt=pt(Xt,V,lt,nt);n.i.push(mt,Nt,Mt,Mt,Nt,ft)};E(-g,g,0,0,S);let R=this.nodes[t.a].e.length>2,P=this.nodes[t.b].e.length>2,O=N=>{let F=R?Math.max(0,N-t.s[e]):0,V=P?Math.max(0,N-(t.len-t.s[e+1])):0;return F+V>=f-.5?null:[F/f,1-V/f]},D=t.y[e]>.3||t.y[e+1]>.3;if(t.k<=2&&!D){let N=O(6.5);if(N)for(let F of t.o?[1]:[1,-1]){let V=F*(g+.1),j=F*(g+2);F>0?E(V,j,.14,.14,4,N[0],N[1],2):E(j,V,.14,.14,4,N[0],N[1],2),F>0?E(V-.2,V,-.05,.14,6,N[0],N[1],6):E(V,V+.2,.14,-.05,6,N[0],N[1],6)}if(t.o&&t.k<=1){let F=O(9);F&&(E(-g-.55,-g-.5,-.1,.32,6,F[0],F[1],6),E(-g-.5,-g+.1,.32,.32,6,F[0],F[1],6),E(-g+.1,-g+.15,.32,-.1,6,F[0],F[1],6))}if(t.k<=2){for(let[F,V,j]of[[R,e===0,0],[P,e===t.N-2,1]])if(F&&V&&f>14){let tt=this.nodes[j?t.b:t.a];if(tt.e.some(ot=>ot.k<=3&&ot!==t&&Math.abs(this.dirAt(ot,tt)[0]*u+this.dirAt(ot,tt)[1]*p)<.6)){let ot=7/f,X=10/f,Q=j?[1-X,1-ot]:[ot,X],lt=M;E(-g+.3,g-.3,.015,.015,8,Q[0],Q[1],8)}}}}let H=(N,F,V=0)=>{for(let j=Math.ceil((t.s[e]-V)/N)*N+V;j<t.s[e+1];j+=N){let tt=(j-t.s[e])/f;F(l+u*f*tt,c+p*f*tt,j,t.y[e]+(t.y[e+1]-t.y[e])*tt)}},W=Math.atan2(u,p),q=p,B=-u;if(t.br){let N=G("#b3aca0"),F=G("#8f887d"),V=[t.y[e],t.y[e+1]];for(let tt of[1,-1]){let ot=(Gt,nt)=>Gt?[h+y[0]*nt,d+y[1]*nt]:[l+_[0]*nt,c+_[1]*nt],X=ot(0,tt*g),Q=ot(1,tt*g),lt=ot(0,tt*(g-.28)),dt=ot(1,tt*(g-.28)),at=V.map(Gt=>Gt<3.2?-.1:Gt-1.1),Tt=V.map(Gt=>Gt>.25?Gt+1:Gt+.1),kt=[q*tt,0,B*tt],Dt=[-q*tt,0,-B*tt],Xt=(Gt,nt,pt,mt,Mt,ft)=>{let Nt=[s.v(Gt[0],pt[0],Gt[1],...Mt,ft),s.v(nt[0],pt[1],nt[1],...Mt,ft),s.v(nt[0],mt[1],nt[1],...Mt,ft),s.v(Gt[0],mt[0],Gt[1],...Mt,ft)];s.i.push(Nt[0],Nt[1],Nt[2],Nt[0],Nt[2],Nt[3],Nt[0],Nt[2],Nt[1],Nt[0],Nt[3],Nt[2])};Xt(X,Q,at,Tt,kt,N),!(R&&e<1)&&!(P&&e>t.N-3)&&Xt(lt,dt,V,Tt,Dt,G("#d9d2c4"))}let j=[[l-_[0]*g,V[0]-1.1,c-_[1]*g],[l+_[0]*g,V[0]-1.1,c+_[1]*g],[h+y[0]*g,V[1]-1.1,d+y[1]*g],[h-y[0]*g,V[1]-1.1,d-y[1]*g]];Math.max(...V)>3.2&&s.quad(j[0],j[1],j[2],j[3],F,[0,-1,0]),H(26,(tt,ot,X,Q)=>{if(Q>3.6){let lt=this.nearest(tt,ot,9,5,0);if(lt&&lt.d<lt.e.w/2+.3)return;s.box(tt,0,ot,1.3,Q-1.6,1.7,N,W),s.box(tt,Q-1.8,ot,t.w*.9,.7,1.5,F,W),r.solids.push(this.solid(tt,ot,.95))}}),t.k<=1&&H(34,(tt,ot,X,Q)=>{Q>2&&t.o&&!this.byGate(tt,ot)&&this.place(r,"lamp",tt-q*(g-.1),ot-B*(g-.1),W,1,Q)});return}if(t.k<=2&&t.len>30&&H(36,(N,F,V)=>{if(V<10||V>t.len-10)return;let j=t.o?-g-.25:g+1.5,tt=N+q*j,ot=F+B*j;this.hit(tt,ot,.3)||this.byGate(tt,ot)||(this.place(r,"lamp",tt,ot,W),r.solids.push(this.solid(tt,ot,.14)))},12),t.k>=3&&t.len>34){let N=null,F=g+.75;H(31,(V,j,tt)=>{let ot=V+q*F,X=j+B*F;if(tt<3||tt>t.len-3||this.hit(ot,X,.2)||this.byGate(ot,X)||this.inWater(ot,X)){N=null;return}if(this.place(r,"pole",ot,X,W),r.solids.push(this.solid(ot,X,.14)),N&&Math.hypot(N[0]-ot,N[1]-X)<36)for(let[Q,lt]of[[-.65,7.2],[0,7.2],[.65,7.2],[-.4,6.4]]){let dt=N[0]+q*Q,at=N[1]+B*Q,Tt=ot+q*Q,kt=X+B*Q;for(let Dt=0;Dt<5;Dt++){let Xt=Dt/5,Gt=(Dt+1)/5;a.push(dt+(Tt-dt)*Xt,lt-3*Xt*(1-Xt),at+(kt-at)*Xt,dt+(Tt-dt)*Gt,lt-3*Gt*(1-Gt),at+(kt-at)*Gt)}}N=[ot,X]},6)}(t.k>=3||!t.o)&&H(23,(N,F,V)=>{let j=o();if(V<9||V>t.len-9||j>.5)return;let tt=o()<.5?1:-1,ot=["bike","bike","car","auto","bike","suv","car"][o()*7|0],X=Ae[ot].hw,Q=t.k<=3?g+(t.k<=2?1:.7):g-X*.2,lt=N+q*Q*tt,dt=F+B*Q*tt;if(t.w<5&&ot!=="bike"||this.hit(lt,dt,X+.15)||this.inWater(lt,dt))return;let at=Ae[ot].cols,Tt=ot==="bike"?W+1.2*tt:W+(tt<0?Math.PI:0),kt=this.place(r,ot,lt,dt,Tt,1,0,at[o()*at.length|0]);kt.solid=this.solid(lt,dt,X*.95),r.solids.push(kt.solid)}),t.k<=4&&H(74,(N,F,V)=>{if(V<14||V>t.len-14||o()>.5)return;let j=g+(t.k<=2?3:1.7),tt=N+q*j,ot=F+B*j;this.free(tt,ot,.9,.6)&&(this.place(r,"thela",tt,ot,W),r.solids.push(this.solid(tt,ot,.8)))},20),t.k>=2&&H(170,(N,F,V)=>{if(V<12||V>t.len-12||o()>.5)return;let j=(o()<.5?-1:1)*t.w*(.38+o()*.2),tt=N+q*j,ot=F+B*j;this.hit(tt,ot,.5)||(this.place(r,"cow",tt,ot,o()*6.3),r.solids.push(this.solid(tt,ot,.75,"cow")))},70)}dirAt(t,e){let n=this.nodes[t.a]===e,s=n?0:t.N-1,r=n?1:t.N-2,o=t.x[r]-t.x[s],a=t.z[r]-t.z[s],l=Math.hypot(o,a)||1;return[o/l,a/l]}concrete(t,e){let n=Math.sin(Math.floor(t/420)*12.9+Math.floor(e/420)*78.2)*43758.5;return n-Math.floor(n)<.4}junction(t,e){if(t.e.length<3)return;let n=t.e.slice().sort((h,d)=>h.k-d.k);if(n[2].k>n[0].k+1&&n[2].k>3||n[0].br||t.e.some(h=>h.br))return;let s=n[Math.min(2,n.length-1)].w*.52,r=Sm[n[0].k]+.008,o=n[0].k===5?this.concrete(n[0].x[0],n[0].z[0])?7:2:3,a=o===7?[.92,.88,.82]:[1,1,1],l=e.v(t.x,r,t.z,0,1,0,a,.5,.5,o),c=[];for(let h=0;h<=12;h++){let d=h/12*6.2832;c.push(e.v(t.x+Math.sin(d)*s,r,t.z+Math.cos(d)*s,0,1,0,a,.5+Math.sin(d)*.3,.5+Math.cos(d)*.3,o))}for(let h=0;h<12;h++)e.i.push(l,c[h],c[h+1])}nature(t,e,n,s,r){let o=this.green.filter(c=>{let h=c.r[0];for(let d=0;d<h.length;d+=2)if(Math.abs(h[d]-e)<s*2.2&&Math.abs(h[d+1]-n)<s*2.2)return!0;return i.pip(c.r,e,n)}),a=(c,h)=>this.map.rail.some(d=>{for(let f=0;f<d.length-2;f+=2){let u=d[f]/5,p=d[f+1]/5,g=d[f+2]/5-u,m=d[f+3]/5-p,x=g*g+m*m||1,_=Math.max(0,Math.min(1,((c-u)*g+(h-p)*m)/x));if(Math.hypot(c-u-g*_,h-p-m*_)<5)return!0}return!1}),l=(c,h)=>this.places.some(d=>d.kind&&Math.hypot((d.x+d.rx)/2-c,(d.z+d.rz)/2-h)<(d.kind==="big"?26:10))||this.places.some(d=>d.kind==="big"&&Math.hypot(d.x-c,d.z-h)<28);for(let c=0;c<this.q.trees;c++){let h=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,f=o.find(m=>i.pip(m.r,h,d)),u=r();if((f?f.k===1||f.k===2&&u>.5:u>.62)||!this.free(h,d,1.5,.9)||a(h,d)||l(h,d))continue;let p=r(),g=p<.45?"t0":p<.8?"t1":p<.9?"t2":"t3";this.place(t,g,h,d,r()*6.3,.75+r()*.6),t.solids.push(this.solid(h,d,.22))}for(let c=0;c<this.q.trees;c++){let h=e+(r()-.5)*2*s,d=n+(r()-.5)*2*s,f=.6+r()*.8;this.free(h,d,.7,.5)&&!a(h,d)&&!l(h,d)&&this.place(t,"bush",h,d,r()*6.3,f)}}landmarks(){let t=new re,e=G("#efe9dc"),n=G("#b9ab95"),s=G("#c79a3a"),r=G("#a4452c"),o=G("#5f8a34");this.places=[...kc,...Mm,...rf.map(([d,f,u,,,p,g,m,x])=>[d,f,u,kc[0][3],kc[0][4],"",g,m,x,p]),...of.map(([d,f,u,p,g])=>[d,f,u,p,g,"","","","big","big"])].map(([d,f,u,p,g,m,x,_,y,M])=>{let[w,S]=this.at(p,g),v=this.dry(w,S,120,d==="gol"?9:4)||this.nearest(w,S,200);return{id:d,hi:f,en:u,old:m,tag:M,bg:x,fg:_,kind:y,x:w,z:S,rx:v.x,rz:v.z,dx:v.dx,dz:v.dz,w:v.e.w,e:v.e,y:v.y}});let a=Object.fromEntries(this.places.map(d=>[d.id,d]));for(let d of of)a[d[0]].side=d[5],a[d[0]].along=d[6];let l=(d,f,u)=>{t.cyl(d,0,f,u,.34,G("#e6d9bd"),24),t.cyl(d,.34,f,u-.35,.1,o,24);for(let p=0;p<12;p++){let g=p/12*6.283;t.ball(d+Math.sin(g)*(u-1),.6,f+Math.cos(g)*(u-1),.45,.4,.45,G(p%2?"#d8436a":"#f0b52e"),o,6,4)}this.solid(d,f,u)},c=d=>{let f=d.flatMap(g=>[...g.x].map((m,x)=>[m,g.z[x]])),u=f.map(g=>g[0]),p=f.map(g=>g[1]);return[(Math.min(...u)+Math.max(...u))/2,(Math.min(...p)+Math.max(...p))/2]};{let[d,f]=c(this.edges.filter(E=>E.n==="Goal chowk"));a.gol.x=d,a.gol.z=f;for(let[E,,,R,P]of rf)a[E].x=a[E].rx=d+R,a[E].z=a[E].rz=f+P;let u=G("#8f6a3a"),p=G("#54391c"),g=G("#efe6d2"),m=G("#d9cfbb");t.cyl(d,0,f,10.8,.13,G("#8c8780"),40),t.cyl(d,.13,f,2.6,.06,G("#b5654a"),28),t.cyl(d,0,f,1.62,.94,g,32),t.cyl(d,.94,f,1.7,.1,r,32),t.cyl(d,1.04,f,1.5,.05,G("#6f9a3a"),32);let x=pn(77);for(let E=0;E<150;E++){let R=x()*6.283,P=.5+Math.sqrt(x())*.95,O=d+Math.sin(R)*P,D=f+Math.cos(R)*P,H=x()*6.28,W=.1+x()*.1,q=G(["#5f8a30","#7ba53f","#88b04a"][E%3]),B=Math.sin(H)*.04,N=Math.cos(H)*.04;if(!(P>1.45))for(let F of[1,-1])t.quad([O-B*F,1.08,D-N*F],[O+B*F,1.08,D+N*F],[O+B*F*.2,1.08+W,D],[O-B*F*.2,1.08+W,D],q,[0,1,0])}t.box(d,1.05,f,.92,.16,.92,m),t.box(d,1.21,f,.72,1.25,.72,g,0,.92,.92),t.box(d,2.46,f,.86,.12,.86,m);let _=this.edges.filter(E=>E.n==="Goal chowk")[0],y=Math.atan2(_.x[0]-d,_.z[0]-f),M=Math.cos(y),w=Math.sin(y),S=new re,v=(E,R,P,O,D,H,W=u,q=u)=>S.ball(E,R,P,O,D,H,W,q,14,10);S.loft([[-.2,[[.2,2.6],[.33,2.78],[.27,2.98],[.08,3.06]]],[-.1,[[.3,2.58],[.45,2.78],[.36,3.03],[.1,3.14]]],[.06,[[.3,2.58],[.45,2.78],[.35,3.02],[.1,3.12]]],[.2,[[.2,2.6],[.32,2.76],[.22,2.94],[.06,3]]]],u),S.cyl(0,3,0,.115,.2,u,12,"y",.1),v(0,3.36,0,.165,.225,.19,u,p),v(0,3.24,.06,.125,.12,.12),v(0,3.5,-.03,.172,.11,.185,p,p),v(0,3.335,.185,.026,.05,.032);for(let E of[-1,1])v(E*.165,3.35,-.01,.022,.05,.035),S.box(E*.068,3.375,.172,.085,.058,.02,p),S.box(E*.068,3.383,.177,.062,.04,.02,G("#b98f56")),S.box(E*.13,3.4,.1,.012,.014,.17,p);S.box(0,3.4,.186,.05,.012,.012,p),v(0,3.268,.172,.062,.02,.025,p,p),S.box(0,3.222,.165,.06,.012,.02,p),S.box(0,2.72,.2,.02,.3,.02,p);for(let E of[-1,1])S.box(E*.07,3.02,.13,.1,.05,.06,p,E*.5);let b=t.p.length/3;for(let E=0;E<S.p.length;E+=3){let R=S.p[E],P=S.p[E+2],O=S.n[E],D=S.n[E+2];t.p.push(d+R*M+P*w,S.p[E+1],f-R*w+P*M),t.n.push(O*M+D*w,S.n[E+1],-O*w+D*M),t.c.push(S.c[E],S.c[E+1],S.c[E+2])}for(let E of S.i)t.i.push(E+b);this.solid(d,f,1.7),this.golBoard={x:d+w*.368,z:f+M*.368,a:y};for(let E=0;E<4;E++){let R=y+.785+E*1.571,P=d+Math.sin(R)*9.6,O=f+Math.cos(R)*9.6;t.cyl(P,0,O,.07,5.2,G("#3c4448"),7),t.ball(P,5.35,O,.24,.24,.24,G("#fff2c4"),G("#fff2c4"),8,6),this.solid(P,O,.15)}}{let[d,f]=c(this.edges.filter(u=>u.n==="Jaistambh Chowk"));a.jai.x=d,a.jai.z=f,this.solid(d,f,5.5)}let h=(d,f,u=60)=>{for(let p=6;p<u;p+=2)for(let g=0;g<20;g++){let m=g/20*6.283,x=d.x+Math.sin(m)*p,_=d.z+Math.cos(m)*p;if(this.free(x,_,f,f+1.5))return[x,_]}return[d.x,d.z]};{let[d,f]=h(a.ghadi,2.4);a.ghadi.tower=[d,f],this.solid(d,f,2.5)}{let d=a.tanki,f=d.x,u=d.z,p=G("#d9d2c2");for(let g=0;g<8;g++){let m=g/8*6.283;t.cyl(f+Math.sin(m)*5,0,u+Math.cos(m)*5,.35,15,p,6)}for(let g of[5,10])t.cyl(f,g,u,5.3,.4,n,16);t.cyl(f,15,u,5.4,1.6,p,20,"y",7.4),t.cyl(f,16.6,u,7.4,4.2,G("#e8e2d2"),20),t.cyl(f,18,u,7.44,.9,G("#2f7fb8"),20),t.cyl(f,20.8,u,7.6,1.6,p,20,"y",1),this.solid(f,u,5.6)}{let[d,f]=this.at(81.6335,21.233),u=G("#a87832"),p=G("#6f4b1c");t.cyl(d,0,f,5.5,.8,n,20),t.box(d,.8,f,6,2.4,6,G("#c9805a")),t.box(d,3.2,f,5,.5,5,e),t.ball(d,4.6,f,2.5,1,1.9,u,p,12,6),t.box(d,4.4,f,2.4,3.8,1.5,u,0,.72,.8),t.ball(d,9.1,f,.72,.92,.78,u,u,12,8),t.ball(d,9.7,f,.95,.55,.95,u,u,12,6);for(let g of[-1,1])t.ball(d+g*1.25,6.6,f,.42,1.4,.5,u,p,8,6),t.ball(d+g*.6,5.3,f-.95,.85,.36,.36,u,p,8,5);this.solid(d,f,5)}{let d=a.station,f=[d.dz,-d.dx],u=(d.x-d.rx)*f[0]+(d.z-d.rz)*f[1]>0?1:-1;this.stationAt=[d.x,d.z]}{let[d,f]=this.at(81.60375,21.24815),[u,p]=h({x:d,z:f},1,40),g=a.nit,m=Math.atan2(g.dx,g.dz),x=g.dz,_=-g.dx,y=(d-g.rx)*x+(f-g.rz)*_>=0?1:-1,M=g.w/2+6,w=g.rx+x*y*M,S=g.rz+_*y*M;for(let v of[-1,1]){let b=w+g.dx*6*v,E=S+g.dz*6*v;t.box(b,0,E,1.4,6.4,1.4,G("#b5563a"),m),this.solid(b,E,1)}t.box(w,6.4,S,1.6,1.7,14.6,G("#f1e6cc"),m),this.nitBoard={x:w,z:S,a:m+Math.PI/2,o:y}}this.addPlain(t,!0);{let d=a.marine,f=this.water.filter(E=>E.n==="Telibandha Talab")[0],u=null,p=f.r[0];for(let E=0;E<p.length;E+=2){let R=Math.hypot(p[E]-d.x,p[E+1]-d.z);(!u||R<u[0])&&(u=[R,p[E],p[E+1]])}let g=(f.x0+f.x1)/2,m=(f.z0+f.z1)/2,x=Math.hypot(g-u[1],m-u[2]),_=u[1]+(g-u[1])/x*7,y=u[2]+(m-u[2])/x*7,M=new re;M.cyl(_,0,y,5,1.1,e,20),M.cyl(_,1.1,y,.75,81,G("#dfe3e5"),10,"y",.3),this.addPlain(M,!0),this.solid(_,y,5);let w=ti(In(384,256,E=>{E.fillStyle="#ff9933",E.fillRect(0,0,384,86),E.fillStyle="#fff",E.fillRect(0,85,384,86),E.fillStyle="#138808",E.fillRect(0,171,384,85),E.strokeStyle="#000080",E.lineWidth=4,E.beginPath(),E.arc(192,128,36,0,7),E.stroke(),E.lineWidth=1.6;for(let R=0;R<24;R++){let P=R/24*6.283;E.beginPath(),E.moveTo(192,128),E.lineTo(192+Math.sin(P)*35,128+Math.cos(P)*35),E.stroke()}})),S=new fn(32,21.3,24,8).translate(16,0,0),v=new Ee({map:w,side:Je});v.onBeforeCompile=E=>{E.uniforms.time=Yt.time,E.vertexShader=`uniform float time;
`+E.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; float k = position.x / 32.; transformed.z += sin(position.x * .42 - time * 3.2) * 1.7 * k + sin(position.x * .19 + position.y * .2 - time * 2.) * 1.3 * k; transformed.y -= k * k * 1.6;")};let b=this.flag=new Kt(S,v);b.position.set(_,70.5,y),b.rotation.y=.5,b.frustumCulled=!1,this.scene.add(b),a.marine.flag=[_,y]}this.boards(a),this.oldShops(),this.sites=new Bc(this,a)}oldShops(){let t=this.places.filter(u=>u.kind&&u.kind!=="big"),e=new re,n=new re,s=pn(5),r=G("#6c7378"),o=[],a=[],l=[],c=In(1024,1024,u=>{u.textAlign="center",u.textBaseline="middle",t.forEach((p,g)=>{let m=g*110;u.fillStyle=p.bg,u.fillRect(0,m,1024,110),u.strokeStyle=p.fg,u.lineWidth=6,u.strokeRect(9,m+8,1006,94),u.fillStyle=p.fg;let x=68;do u.font=`700 ${x--}px ${rn}`;while(u.measureText(p.hi).width>650);u.fillText(p.hi,360,m+60),u.fillRect(716,m+22,4,66),x=44;do u.font=`700 ${x--}px ${rn}`;while(u.measureText(p.old||p.tag).width>250);u.fillText(p.old||p.tag,866,m+58)}),u.fillStyle="#efe6d2",u.fillRect(0,880,1024,144),u.fillStyle="#3a2a1c",u.font=`700 72px ${rn}`,u.fillText("\u092A\u0902. \u0926\u0940\u0928\u0926\u092F\u093E\u0932 \u0909\u092A\u093E\u0927\u094D\u092F\u093E\u092F",512,958)}),h=(u,p,g,m,x,_,y,M)=>{let w=Math.cos(_),S=Math.sin(_),v=o.length/3;for(let[b,E]of[[-1,0],[1,0],[1,1],[-1,1]])o.push(u+w*b*m/2,p+E*x,g-S*b*m/2),a.push((b+1)/2,1-(y+(1-E)*M)/1024);l.push(v,v+1,v+2,v,v+2,v+3)};this.stars=[],t.forEach((u,p)=>{let g=this.dry(u.x,u.z,60,5)||u,m=u.x-g.x,x=u.z-g.z,_=Math.hypot(m,x)||1,y=m/_,M=x/_;u.rx=g.x,u.rz=g.z,g.e&&(u.e=g.e,u.dx=g.dx,u.dz=g.dz,u.w=g.e.w);let w=u.w/2+.6,S=null;for(;w<_+14&&(S=this.hit(g.x+y*w,g.z+M*w,.1),!S);w+=.25);let v=-y,b=-M,E=g.x+y*w,R=g.z+M*w;S?(v=S[0],b=S[1],E+=v*S[2],R+=b*S[2]):(E=u.x,R=u.z,e.box(u.x-v*2.5,0,u.z-b*2.5,7,4.6,5,G("#e9dcc0"),Math.atan2(v,b)),this.solid(u.x-v*2.5,u.z-b*2.5,2.6));let P=Math.atan2(v,b),O=Math.cos(P),D=-Math.sin(P),H=(X,Q)=>[E+O*X+v*Q,R+D*X+b*Q],W=u.kind==="bank"?1.2:0,[q,B]=H(0,.32+W/2);e.box(q,3,B,7.5,1.15,.3+W,G(u.bg),P,1,1,!0);let[N,F]=H(0,.48+W);if(h(N,3.05,F,7.4,.9*1.17,P,p*110,110),u.kind==="bank"){let X=G("#1c2a33"),Q=G("#c9cdd0");for(let at of[-2.4,0,2.4]){let[Tt,kt]=H(at,.06);e.box(Tt,.35,kt,2.2,2.45,.1,Q,P);let[Dt,Xt]=H(at,.1);e.box(Dt,.45,Xt,2,2.25,.1,X,P)}let[lt,dt]=H(0,.9);e.box(lt,0,dt,3,.18,1.6,G("#b9b2a4"),P)}else for(let X=0;X<9;X++){let Q=-3.6+X*.8,lt=X%2?G("#fff6e0"):G(u.kind==="gold"?"#8a1c2c":"#c8402f"),dt=H(Q,.1),at=H(Q+.8,.1),Tt=H(Q+.8,1.7),kt=H(Q,1.7);e.quad([dt[0],2.95,dt[1]],[kt[0],2.5,kt[1]],[Tt[0],2.5,Tt[1]],[at[0],2.95,at[1]],lt,[v*.3,.95,b*.3]),e.quad([at[0],2.95,at[1]],[Tt[0],2.5,Tt[1]],[kt[0],2.5,kt[1]],[dt[0],2.95,dt[1]],lt.map(Dt=>Dt*.5),[0,-1,0])}if(u.kind!=="bank"){let[X,Q]=H(-1.1,.75);e.box(X,0,Q,4,.95,.7,G("#8a5a34"),P),e.box(X,.95,Q,4.1,.06,.8,G("#d9d2c4"),P);let lt={sweet:["#f0a52a","#e9e2d0","#d9742a","#c9b04a"],food:["#e8b53a","#c9542a","#efe6d0","#8fae49"],book:["#c0392b","#2f6fae","#2e8b57","#e0a21c"],gold:["#ffcf4a","#ffdf7a","#e8b030","#fff0b0"]}[u.kind].map(G);for(let dt=0;dt<9;dt++){let[at,Tt]=H(-2.9+dt*.44,.75);if(u.kind==="book")for(let kt=0;kt<4;kt++)e.box(at,1.01+kt*.07,Tt,.3,.06,.4,lt[(dt+kt)%4],P+(s()-.5)*.3);else for(let kt=0;kt<3;kt++)for(let Dt=0;Dt<3-kt;Dt++)e.ball(at+(Dt-(2-kt)/2)*.13*O,1.08+kt*.11,Tt+(Dt-(2-kt)/2)*.13*D,.075,.065,.075,lt[dt%4],lt[dt%4],6,4)}}if(!u.old)return;let V=new xs;for(let X=0;X<10;X++){let Q=X%2?.42:1,lt=X/10*6.283;V[X?"lineTo":"moveTo"](Math.sin(lt)*Q,Math.cos(lt)*Q)}this.starG||(this.starG=new Zs(V,{depth:.24,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1}).translate(0,0,-.12),this.starM=new Ee({color:16758812,emissive:16751104,emissiveIntensity:.55}));let j=new Kt(this.starG,this.starM),[tt,ot]=H(0,2.2);j.position.set(tt,6.6,ot),j.scale.setScalar(.8),this.scene.add(j),this.stars.push(j)});{let u=this.golBoard;h(u.x,1.75,u.z,.66,.16,u.a,884,136)}let d=new be;d.setAttribute("position",new oe(o,3)),d.setAttribute("uv",new oe(a,2)),d.setIndex(l),d.computeVertexNormals();let f=ti(c);f.anisotropy=8,this.scene.add(new Kt(d,new Ee({map:f,emissive:16777215,emissiveMap:f,emissiveIntensity:.28}))),this.addPlain(e,!0)}boards(t){let e=this.places.filter(p=>!p.kind),n=In(1024,1024,p=>{e.forEach((m,x)=>{let _=x%4*256,y=Math.floor(x/4)*96;p.fillStyle="#0b5a3c",p.fillRect(_,y,256,96),p.strokeStyle="#fff",p.lineWidth=4,p.strokeRect(_+6,y+6,244,84),p.fillStyle="#fff",p.textAlign="center",p.textBaseline="middle";let M=38;do p.font=`700 ${M--}px ${rn}`;while(p.measureText(m.hi).width>226);p.fillText(m.hi,_+128,y+36),M=23;do p.font=`600 ${M--}px ${rn}`;while(p.measureText(m.en).width>226);p.fillText(m.en,_+128,y+70)}),[["\u0939\u0949\u0930\u094D\u0928 \u0927\u0940\u0930\u0947 \u092C\u091C\u093E\u0935\u0935","\u0917\u093E\u092F \u0938\u0941\u0924\u0924 \u0939\u0947","#f7c62f","#3a1a10"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E \u0916\u093E\u0935\u0935","\u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E\u0935","#e4572e","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"],["Excel \u0932\u0947 \u0932\u0947\u092C\u0932 \u091B\u093E\u092A\u0935","belvoid.com/labels","#fff3dc","#8a2a16"],["\u092A\u0939\u093F\u0932\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F, \u20B9199","belvoid.com/website-kit","#234f3c","#ffe9a8"],["\u091B\u0924\u094D\u0924\u0940\u0938\u0917\u0922\u093C\u093F\u092F\u093E","\u0938\u092C\u0932\u0947 \u092C\u0922\u093C\u093F\u092F\u093E","#2d4b8e","#ffffff"]].forEach((m,x)=>{let _=x%3*341,y=600+Math.floor(x/3)*190;p.fillStyle=m[2],p.fillRect(_,y,341,188),p.strokeStyle=m[3],p.lineWidth=5,p.strokeRect(_+10,y+10,321,168),p.fillStyle=m[3];let M=60;do p.font=`700 ${M--}px ${rn}`;while(p.measureText(m[0]).width>290);p.fillText(m[0],_+170,y+72),M=34;do p.font=`600 ${M--}px ${rn}`;while(p.measureText(m[1]).width>290);p.fillText(m[1],_+170,y+130)}),p.fillStyle="#f5c51c",p.fillRect(0,984,700,40),p.fillStyle="#111",p.font=`700 30px ${rn}`,p.fillText("\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928  RAIPUR JN",350,1005),p.fillStyle="#f1e6cc",p.fillRect(700,984,324,40),p.fillStyle="#7a2a18",p.font=`700 28px ${rn}`,p.fillText("NIT \u0930\u093E\u092F\u092A\u0941\u0930",862,1005)}),s=[],r=[],o=[],a=new re,l=G("#6c7378"),c=(p,g,m,x,_,y,M)=>{let w=Math.cos(y),S=Math.sin(y);for(let v of[1,-1]){let b=s.length/3;for(let[E,R]of[[-1,0],[1,0],[1,1],[-1,1]])s.push(p+(w*E*x/2+S*.08)*v,g+R*_,m+(-S*E*x/2+w*.08)*v),r.push((M[0]+(E+1)/2*M[2])/1024,1-(M[1]+(1-R)*M[3])/1024);o.push(b,b+1,b+2,b,b+2,b+3)}};e.forEach((p,g)=>{for(let m of[1,-1]){let x=p.w/2+1.6,_=p.rx+p.dz*x*m+p.dx*9,y=p.rz-p.dx*x*m+p.dz*9;if(this.hit(_,y,.5)||this.inWater(_,y))continue;let M=Math.atan2(p.dx,p.dz);for(let w of[-1.2,1.2])a.cyl(_+Math.cos(M)*w,0,y-Math.sin(M)*w,.06,3.6,l,5);c(_,2.3,y,3.4,1.28,M,[g%4*256,Math.floor(g/4)*96,256,96]);break}});let h=0,d=[];for(let p of this.edges){if(p.k>1||p.br||p.len<90)continue;let g=Math.floor(p.N/2)-1,m=(p.x[g]+p.x[g+1])/2,x=(p.z[g]+p.z[g+1])/2,_=Math.hypot(p.x[g+1]-p.x[g],p.z[g+1]-p.z[g])||1,y=(p.x[g+1]-p.x[g])/_,M=(p.z[g+1]-p.z[g])/_;if(d.some(E=>Math.hypot(E[0]-m,E[1]-x)<260))continue;let w=p.w/2+6.5,S=m+M*w,v=x-y*w;if(!this.free(S,v,3,2))continue;d.push([m,x]);let b=Math.atan2(-y,-M)+.25;for(let E of[-2.6,2.6])a.cyl(S+Math.cos(b)*E,0,v-Math.sin(b)*E,.13,6,l,6),this.solid(S+Math.cos(b)*E,v-Math.sin(b)*E,.2);a.box(S,4.9,v,8.2,4.7,.1,l,b,1,1,!0),c(S,5,v,8,4.4,b,[h%3*341,600+Math.floor(h%6/3)*190,341,188]),h++}{let p=t.station,g=this.nearest(p.x,p.z,60),m=Math.atan2(p.dx,p.dz),[x,_]=[p.rx+p.dz*(p.w/2+5)*-1+p.dx*22,p.rz-p.dx*(p.w/2+5)*-1+p.dz*22];for(let y of[-3.2,3.2])a.box(x+Math.cos(m)*y,0,_-Math.sin(m)*y,.3,3.2,.3,l,m);c(x,1.6,_,8,1.5,m,[0,984,700,40])}{let p=this.nitBoard;c(p.x+Math.sin(p.a)*.85,6.55,p.z+Math.cos(p.a)*.85,9,1.35,p.a,[700,984,324,40]),c(p.x-Math.sin(p.a)*.85,6.55,p.z-Math.cos(p.a)*.85,9,1.35,p.a,[700,984,324,40])}let f=new be;f.setAttribute("position",new oe(s,3)),f.setAttribute("uv",new oe(r,2)),f.setIndex(o),f.computeVertexNormals();let u=ti(n);u.anisotropy=8,this.boardMat=new Ee({map:u,emissive:16777215,emissiveMap:u,emissiveIntensity:.12}),this.scene.add(new Kt(f,this.boardMat)),this.addPlain(a,!0)}};var Le=(i,t,e)=>Math.max(t,Math.min(e,i)),Jn=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var Gc=class{constructor(t,e,n){this.w=t,this.scene=e,this.x=this.z=this.y=this.h=this.vx=this.vz=this.vy=0,this.steer=0,this.onFoot=!1,this.roll=this.pitch=0,this.root=new An,this.body=new An,this.root.add(this.body),e.add(this.root),this.mat=t.q.shine?new Ks({vertexColors:!0,roughness:.34,metalness:.15,envMapIntensity:1}):new Ee({vertexColors:!0}),this.brake={value:0},es(this.mat,{glow:!0,brake:this.brake}),this.shadow=t.q.shadow>0,this.walkMat=Oc(),this.man=new Kt(Ku("shirt"),this.walkMat.m),this.man.customDepthMaterial=this.walkMat.depth,this.man.visible=!1,this.man.castShadow=!0,e.add(this.man),this.phase=0,this.setVehicle("car","#c5342b")}setVehicle(t,e){this.type=t,this.col=e;let n=this.S=Ae[t];this.shell?.dispose(),this.body.clear(),this.root.children.filter(l=>l!==this.body).forEach(l=>this.root.remove(l)),this.wheels=[];let s=aa(t,!1).clone(),r=s.attributes.color,o=G(e);for(let l=0;l<r.count;l++)r.getX(l)>.98&&r.getY(l)>.98&&r.getZ(l)>.98&&r.setXYZ(l,...o);this.shell=s;let a=new Kt(s,this.mat);if(a.castShadow=!0,this.body.add(a),t!=="bus"&&t!=="truck"&&t!=="cycle"){let l={car:.58,suv:.59,police:.59,ambulance:.5,auto:.62,bike:.72,jeep:.44}[t];for(let c of t==="bike"||t==="auto"?[-1]:[1,-1]){let h=new Kt(new fn(t==="bike"?.26:.5,.13),wy());h.position.set(0,l,c*(n.hl+(t==="jeep"?.08:t==="auto"?.04:t==="bike"?.06:.035))),h.rotation.y=c<0?Math.PI:0,this.body.add(h)}}if(this.rider=tf[t]?new zc(t,this.w.plain,this.shadow):null,this.rider&&(this.body.add(this.rider.g),this.rider.update(1,{vf:0})),this.guest=null,t==="auto"&&(this.guest=new Kt(_m(),this.w.plain),this.guest.visible=!1,this.body.add(this.guest)),t!=="truck"){let l=lm(n.r,t==="cycle"?.045:t==="bike"?.11:t==="bus"?.26:t==="auto"?.14:.2),c=t==="cycle"?[[0,.56],[0,-.52]]:t==="bike"?[[0,.68],[0,-.62]]:t==="auto"?[[0,1.02],[.56,-.95],[-.56,-.95]]:t==="bus"?[[1.06,3.1],[-1.06,3.1],[1.06,-2.9],[-1.06,-2.9]]:[[n.track,n.wb/2],[-n.track,n.wb/2],[n.track,-n.wb/2],[-n.track,-n.wb/2]];for(let[h,d]of c){let f=new An,u=new Kt(l,this.w.plain);f.position.set(h,n.r,d),f.add(u),f.front=d>0,this.root.add(f),this.wheels.push(f),u.castShadow=!0}}}get speed(){return Math.hypot(this.vx,this.vz)}put(t,e,n,s=0){Object.assign(this,{x:t,z:e,h:n,y:s,vx:0,vz:0,vy:0,steer:0,yr:0,vf0:0,pv:0,rv:0,hv:0,roll:0,pitch:0,heave:0,lean:0}),this.w.height(t,e,s)}step(t,e,n){this.onFoot?this.walk(t,e):this.drive(t,e,n)}drive(t,e,n){let s=this.S,r=Math.sin(this.h),o=Math.cos(this.h),a=this.vx*r+this.vz*o,l=this.vx*o-this.vz*r,c=this.y>this.gy+.25,h=Math.min(.62,9.5*s.wb/(a*a+4)+.035),d=e.steer*h;this.steer+=Le(d-this.steer,-3.4*t,3.4*t)*(Math.abs(d)<Math.abs(this.steer)?1.7:1),this.road=this.w.nearest(this.x,this.z,16,9,this.y);let f=!this.road||this.road.d>this.road.e.w/2+1.4,u=s.top*(f?.5:1);if(c)this.slip=0;else{e.gas>0&&(a+=(a<0?16:s.acc*(1-Math.max(0,a)/u))*e.gas*t),e.brake>0&&(a+=(a>.4?-19:a>-8?-s.acc*.7:0)*e.brake*t),e.gas<=0&&e.brake<=0&&(a-=Math.sign(a)*Math.min(Math.abs(a),(1.6+Math.abs(a)*.1)*t)),a>u&&(a-=(a-u)*2*t),e.hand&&(a-=Math.sign(a)*Math.min(Math.abs(a),5.5*t));let E=e.hand&&Math.abs(a)>5,R=E?1.5:Math.abs(l)>3.4?s.grip*.42:s.grip;l*=Math.exp(-R*t);let P=a*Math.tan(this.steer)/s.wb;E&&(P=P*1.45+e.steer*.55*Math.sign(a)),P=Le(P,-2.5,2.5),this.yr=(this.yr||0)+(P-(this.yr||0))*Math.min(1,t*11),this.h=Jn(this.h+this.yr*t),this.slip=Math.abs(l)>2.6||E&&Math.abs(this.steer)>.05?Math.min(1,Math.abs(l)/6+.25):0}let p=Math.sin(this.h),g=Math.cos(this.h),m=r*a+o*l,x=o*a-r*l;a=m*p+x*g,l=m*g-x*p;let _=(this.yr||0)*a;this.vx=p*a+g*l,this.vz=g*a-p*l;let y=this.x,M=this.z;this.x+=this.vx*t,this.z+=this.vz*t,this.vf=a,this.collide(s,n,y,M),this.ground(t,y,M);let w=Math.min(1,t*8),S=this.type==="bike"||this.type==="cycle";this.spin=(this.spin||0)+a*t/s.r,this.springs(t,a,S?0:_,f),this.lean=(this.lean||0)+(S?Le(-_*.055,-.62,.62)-(this.lean||0):-(this.lean||0))*w,this.brake.value+=((e.brake>0&&a>.5?1:0)-this.brake.value)*Math.min(1,t*14),this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.h,0);let v=(this.w.height(this.x+p*1.4,this.z+g*1.4,this.y+.2)-this.w.height(this.x-p*1.4,this.z-g*1.4,this.y+.2))/2.8;this.tilt=(this.tilt||0)+(Le(-Math.atan(v),-.12,.12)-(this.tilt||0))*w,this.root.rotateX(this.tilt);let b=S?this.lean:0;this.body.rotation.set(this.pitch,0,S?b:this.roll),this.body.position.y=this.heave;for(let E of this.wheels)E.x0??=E.position.x,E.rotation.set(0,E.front?this.steer*1.1:0,b),S&&(E.position.x=-Math.sin(b)*s.r,E.position.y=Math.cos(b)*s.r),E.children[0].rotation.x=this.spin;this.rider?.update(t,this),this.off=f}springs(t,e,n,s){let r={bus:1.5,truck:1.4,auto:1.9,jeep:1.7,suv:1.25,police:1,ambulance:1.35,bike:.9,cycle:.3}[this.type]||1,o=Le((e-(this.vf0??e))/t,-24,14);this.vf0=e,this.ax=(this.ax||0)+(o-(this.ax||0))*Math.min(1,t*12);let a=95/r,l=6.2/Math.sqrt(r),c=Math.min(1,Math.abs(e)/14),h=this.spin*.33,d=(Math.sin(h*1.9)+Math.sin(h*4.7+1))*c*(s?1.5:.22),f=Math.sin(h*2.6+2)*c*(s?1.3:.16),u=this.type==="cycle"?0:Math.sin(this.hum=(this.hum||0)+t*75)*(1-c)*.04;this.pv=(this.pv||0)+((-this.ax*.0036*r-this.pitch)*a+d*.8-(this.pv||0)*l)*t,this.rv=(this.rv||0)+((n*.0085*r-this.roll)*a+f*1.1+u-(this.rv||0)*l)*t,this.heave||=0,this.hv=(this.hv||0)+(-this.heave*a+d*2+u-(this.hv||0)*l)*t,this.pitch=Le(this.pitch+this.pv*t,-.11,.11),this.roll=Le(this.roll+this.rv*t,-.17,.17),this.heave=Le(this.heave+this.hv*t,-.09,.12)}collide(t,e,n,s){let r=Math.max(1,Math.round(t.hl/t.hw)),o=Math.sin(this.h),a=Math.cos(this.h);for(let h=0;h<2;h++)for(let d=0;d<=r;d++){let f=(d/r*2-1)*(t.hl-t.hw*.9),u=this.w.hit(this.x+o*f,this.z+a*f,t.hw,this.y);if(!u)continue;this.x+=u[0]*u[2],this.z+=u[1]*u[2];let p=this.vx*u[0]+this.vz*u[1];if(p<0){this.vx-=u[0]*p*1.25,this.vz-=u[1]*p*1.25;let g=Math.min(1,-p*.05);if(this.vx*=1-g,this.vz*=1-g,this.yr=(this.yr||0)+Le((u[0]*a-u[1]*o)*Math.sign(f)*-p*.05,-1,1),-p>2.2){let m=Math.min(1.6,-p*.13);this.pv=(this.pv||0)+(u[0]*o+u[1]*a)*-m,this.rv=(this.rv||0)+(u[0]*a-u[1]*o)*m,this.hv=(this.hv||0)+m*.5,e.crash?.(-p,u[3])}}}this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=n,this.z=s,this.speed>3&&e.crash?.(4,"water"),this.vx*=-.35,this.vz*=-.35);let l=this.w.hx-8,c=this.w.hz-8;(Math.abs(this.x)>l||Math.abs(this.z)>c)&&(this.x=Le(this.x,-l,l),this.z=Le(this.z,-c,c),this.vx*=.8,this.vz*=.8,e.edge?.())}ground(t,e,n){let s=this.w.height(this.x,this.z,this.y);if(this.y>1.2&&s<this.y-1.2&&!this.vy){let r=this.w.nearest(e,n,14,9,this.y);if(r&&r.y>.6){let o=Math.max(0,r.e.w/2-1),a=r.d||1;this.x=r.x+(e-r.x)/a*Math.min(a,o),this.z=r.z+(n-r.z)/a*Math.min(a,o);let l=this.vx*r.dx+this.vz*r.dz;this.vx=r.dx*l*.97,this.vz=r.dz*l*.97,s=this.w.height(this.x,this.z,this.y)}}this.gy=s,this.y>s+.3?(this.vy=(this.vy||0)-22*t,this.y=Math.max(s,this.y+this.vy*t),this.y===s&&(this.hv=Math.max(-1.4,this.vy*.16),this.vy=0)):(this.vy=0,this.y+=(s-this.y)*Math.min(1,t*16))}walk(t,e){this.h=Jn(this.h+e.steer*2.6*t);let n=e.gas>0?e.hand?7.2:4.6:e.brake>0?-2:0;this.wv=(this.wv||0)+(n-(this.wv||0))*Math.min(1,t*9);let s=this.x,r=this.z;this.vx=Math.sin(this.h)*this.wv,this.vz=Math.cos(this.h)*this.wv,this.x+=this.vx*t,this.z+=this.vz*t;let o=this.w.hit(this.x,this.z,.35,this.y);o&&(this.x+=o[0]*o[2],this.z+=o[1]*o[2]),this.road=this.w.nearest(this.x,this.z,16,9,this.y),this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=s,this.z=r),this.ground(t,s,r),this.slip=0,this.vf=this.wv;let a=Math.abs(this.wv);this.phase+=this.wv*t*(3.5-Math.min(1.5,a*.3)),this.idle=a>.3?0:(this.idle||0)+t,this.walkMat.u.act.value.set(this.phase,a<.15?0:Math.min(1.5,.55+a*.16),this.idle>1.5?1:0),this.man.position.set(this.x,this.y+.12,this.z),this.man.rotation.y=this.h}exit(){this.onFoot=!0;let t=this.S.hw+.7,e=this.x-Math.cos(this.h)*t,n=this.z+Math.sin(this.h)*t;this.w.hit(e,n,.4)&&(e=this.x+Math.cos(this.h)*t,n=this.z-Math.sin(this.h)*t),this.left={t:this.type,c:this.col,x:this.x,z:this.z,h:this.h,y:this.y},this.x=e,this.z=n,this.vx=this.vz=this.wv=0,this.man.visible=!0}enter(t,e,n,s,r,o){this.onFoot=!1,this.man.visible=!1,this.root.visible=!0,this.setVehicle(t,e),this.put(n,s,r,o)}},cf;function wy(){return cf||(cf=new Ee({map:ti(In(256,64,i=>{i.fillStyle="#fff",i.fillRect(0,0,256,64),i.strokeStyle=i.fillStyle="#111",i.lineWidth=5,i.strokeRect(4,4,248,56),i.font="700 40px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("CG04 R 0001",128,35)}))})),cf}var wm=["car","bike","auto","bike","car","suv","auto","bike","bus","truck","car","auto","jeep","cycle","bike","cycle"],Vc=class{constructor(t,e,n){this.w=t,this.q=n,this.a=[],this.M={},this.cops=[];for(let c of Object.keys(Ae)){let h=new Qe(aa(c,!0),t.shiny,c==="police"?4:n.traffic);h.setColorAt(0,new Ut(1,1,1)),h.frustumCulled=!1,h.count=0,h.castShadow=n.shadow>0,e.add(h),this.M[c]=h}let s=Oc(!0),r=Oc(!0,!0);this.P=["shirt","kurta","sari","dog"].map(c=>{let h=c==="dog"?r:s,d=c==="dog"?xm():Ku(c),f=new Qe(d,h.m,n.peds+14);return f.act=new Xs(new Float32Array((n.peds+14)*3),3),d.setAttribute("act",f.act),f.customDepthMaterial=h.depth,f.setColorAt(0,new Ut(1,1,1)),f.frustumCulled=!1,f.count=0,f.castShadow=n.shadow>0,e.add(f),f}),this.peds=[];let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,6,32,32,32);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.6,"rgba(0,0,0,.4)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64),this.sh=new Qe(new fn(1,1).rotateX(-Math.PI/2),new un({map:new Li(o),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n.traffic+10),this.sh.frustumCulled=!1,this.sh.renderOrder=1,e.add(this.sh),this.li=new Qe(new fn(1,1).rotateX(-Math.PI/2),new un({map:Ey(),transparent:!0,blending:di,depthWrite:!1,fog:!1,opacity:.55}),n.traffic+6),this.li.frustumCulled=!1,this.li.renderOrder=2,e.add(this.li),this.o=new Pe,this.o.rotation.order="YXZ",this.c=new Ut,this.copT=0}path(t,e,n,s){n=Le(n,0,t.len);let r=e>0?n:t.len-n,o=0;for(;o<t.N-2&&t.s[o+1]<r;)o++;let a=t.s[o+1]-t.s[o]||1,l=Le((r-t.s[o])/a,0,1),c=(t.x[o+1]-t.x[o])/a*e,h=(t.z[o+1]-t.z[o])/a*e;return[t.x[o]+(t.x[o+1]-t.x[o])*l+h*s,t.z[o]+(t.z[o+1]-t.z[o])*l-c*s,c,h,t.y[o]+(t.y[o+1]-t.y[o])*l]}lane(t,e){let n=Ae[e].hw;return e==="cycle"?t.w/2-.75:t.o?(Math.random()-.35)*(t.w/2-n-.5)*1.1:Le(t.w/4+(Math.random()-.3)*.8,.2,t.w/2-n)}spawn(t,e){for(let n=0;n<14;n++){let s=Math.random()*6.283,r=e?25+Math.random()*200:120+Math.random()*130,o=t.x+Math.sin(s)*r,a=t.z+Math.cos(s)*r;if(!e&&Math.cos(s-this.camH)>.55&&r<190)continue;let l=this.w.nearest(o,a,60,Math.random()<.75?3:5)||this.w.nearest(o,a,40,5);if(!l||l.e.shut||l.e.len<14||l.e.w<4.7||Math.hypot(l.x-t.x,l.z-t.z)<(e?28:70)||this.a.some(g=>Math.hypot(g.x-l.x,g.z-l.z)<13))continue;let c=wm[Math.random()*wm.length|0];l.e.k>3&&(c==="bus"||c==="truck")&&(c="bike"),c==="cycle"&&l.e.k<2&&(c="bike");let h=l.e.o||Math.random()<.5?1:-1,d=h>0?l.s:l.e.len-l.s,f=this.lane(l.e,c),u=this.path(l.e,h,d,f),p=Ae[c].cols;return{t:c,c:p[Math.random()*p.length|0],e:l.e,dir:h,s:d,off:f,x:u[0],z:u[1],y:u[4],h:Math.atan2(u[2],u[3]),v:4,vm:.75+Math.random()*.45,stun:0,block:0,kx:0,kz:0}}return null}next(t){let e=this.w.nodes[t.dir>0?t.e.b:t.e.a],n=this.w.dirAt(t.e,e),s=t.t==="bus"||t.t==="truck",r=null,o=-1e9;for(let a of e.e){if(a===t.e)continue;let l=this.w.nodes[a.a]===e?1:-1;if(a.o&&l<0||a.w<4.5||a.shut)continue;let c=this.w.dirAt(a,e),h=-(c[0]*n[0]+c[1]*n[1]);if(h<-.75)continue;let d=h*1.4-Math.abs(a.k-Math.min(t.e.k,3))*.5-(s&&a.k>3?6:0)-(a.len<9&&a.k>3?2:0)+Math.random()*1.7;d>o&&(o=d,r=[a,l])}if(!r){if(t.e.o)return!1;r=[t.e,-t.dir]}return t.e=r[0],t.dir=r[1],t.s=0,t.off=this.lane(t.e,t.t),!0}update(t,e,n,s,r){this.camH=s;let o=this.a,a=e.speed;if(o.length<this.q.traffic){let l=this.spawn(e,this.fresh>0);l&&o.push(l),this.fresh>0&&this.fresh--}for(let l=o.length-1;l>=0;l--){let c=o[l],h=Ae[c.t],d=Math.hypot(c.x-e.x,c.z-e.z);if(d>290||c.block>9&&d>60){o.splice(l,1);continue}let f=Math.sin(c.h),u=Math.cos(c.h),p=Math.min(h.top*.62,[15,13,11,9.5,7,6][c.e.k])*c.vm,g=c.e.len-c.s;g<14&&(p=Math.min(p,5+g*.35));{let b=c.e.sg?.[c.dir>0?1:0];c.wait=0,b&&g<34&&g>b.back+h.hl-1.5&&this.lights.state(b)<2&&(g-b.back-h.hl>c.v*.55||c.v<3)&&(c.wait=1,p=Math.min(p,Math.max(0,(g-b.back-h.hl-.3)*.75)))}let m=1e9,x=null,_=(b,E,R,P)=>{let O=b-c.x,D=E-c.z,H=O*f+D*u,W=Math.abs(O*u-D*f);if(H>0&&H<24&&W<h.hw+R+.25){let q=H-h.hl-R;q<m&&(m=q,x=P)}};for(let b of o)if(b!==c&&Math.abs(b.y-c.y)<2){if(Math.cos(b.h-c.h)<-.3&&Math.hypot(b.x-c.x,b.z-c.z)<12&&l<o.indexOf(b))continue;_(b.x,b.z,Ae[b.t].hw+(Math.cos(b.h-c.h)>.7?Ae[b.t].hl*.8:0),b)}if(Math.abs(e.y-c.y)<2&&_(e.x,e.z,e.onFoot?.5:e.S.hw+.5,e),d<90)for(let b of this.w.solids.get(Math.floor((c.x+f*5)/25)*4096+Math.floor((c.z+u*5)/25))||[])b[3]==="cow"&&_(b[0],b[1],.7,"cow");if(m<16&&(p=Math.min(p,Math.max(0,(m-1.6)*1.1))),c.stun>0&&(c.stun-=t,p=0),x?.wait&&m<5&&(c.wait=1),m<4&&c.v<.6&&!c.wait?(c.block+=t,x===e&&!c.honk&&c.block>1.4&&(c.honk=1,n.honk?.(c,d)),c.block>4&&x!==e&&(c.off+=(Math.random()-.5)*2,c.s+=.6,c.block>6&&(c.block=2),(d>30||x==="cow")&&(c.x+=f*.8*t,c.z+=u*.8*t,p=Math.max(p,1.4)))):(c.block=0,m>8&&(c.honk=0)),x&&m<13&&g>22&&h.hl<3&&x.x!==void 0&&(x===e?e.speed<2&&!e.onFoot:x.v<5&&!x.wait&&!x.stun)){let b=(x.x-c.x)*u-(x.z-c.z)*f,E=h.hw+(x===e?e.S:Ae[x.t]).hw+.55,R=c.e.w/2-h.hw-.1,P=c.e.o?-R:h.hw+.1,O=c.off+b-E,D=c.off+b+E,H=O>=P-.3?O:D<=R+.3?D:null;H!==null&&Math.abs(H-c.off)>.05&&Math.abs(b)<E&&(c.off+=Le(H-c.off,-1.5*t,1.5*t),m<3&&(p=Math.max(p,1.2)),m<.8&&(p=Math.min(p,.5)))}if(c.v+=Le(p-c.v,-13*t,h.acc*.5*t),c.s+=c.v*t,c.s>=c.e.len&&!this.next(c)){o.splice(l,1);continue}e.type==="ambulance"&&!e.onFoot&&d<34&&(c.off+=(Math.max(c.off,c.e.w/2-h.hw*.7)-c.off)*Math.min(1,t*1.6),c.v=Math.min(c.v,5));let y=this.path(c.e,c.dir,c.s,c.off),M=this.path(c.e,c.dir,c.s+3+c.v*.35,c.off),w=Math.min(1,t*(1.5+c.v*.35)),S=c.x,v=c.z;if(c.x+=(y[0]-c.x)*w+y[2]*c.v*t*(1-w),c.z+=(y[1]-c.z)*w+y[3]*c.v*t*(1-w),c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=Math.exp(-3*t),c.kz*=Math.exp(-3*t),c.y+=(y[4]-c.y)*Math.min(1,t*6),c.v>.3){let b=c.x-S,E=c.z-v,R=Math.hypot(b,E)>.004?Math.atan2(b*.5+(M[0]-c.x)*.5*c.v*t/4,E*.5+(M[1]-c.z)*.5*c.v*t/4):c.h;c.h=Jn(c.h+Le(Jn(R-c.h),-2.6*t,2.6*t))}!e.onFoot&&Math.abs(e.y-c.y)<2&&d<9&&this.bump(e,c,h,n)}this.police(t,e,n,r),this.people(t,e,n,a);for(let l of o)this.sway(l,t);for(let l of this.cops)this.sway(l,t);this.draw(e)}sway(t,e){let n=t.t==="bike"||t.t==="cycle",s=Jn(t.h-(t.h0??t.h))/e,r=(t.v-(t.v0??t.v))/e,o=Math.min(1,e*6);t.h0=t.h,t.v0=t.v,t.roll=(t.roll||0)+(Le(s*t.v*(n?-.07:.011),n?-.42:-.1,n?.42:.1)-(t.roll||0))*o,t.pitch=(t.pitch||0)+(Le(-r*.006,-.05,.06)-(t.pitch||0))*o}bump(t,e,n,s){let r=[Math.sin(t.h),Math.cos(t.h)],o=[Math.sin(e.h),Math.cos(e.h)],a=t.S.hw*1.02,l=n.hw*1.02,c=t.S.hl-a*.9,h=n.hl-l*.9;for(let d of[-1,0,1])for(let f of n.hl>3?[-1,-.5,0,.5,1]:[-1,0,1]){let u=t.x+r[0]*c*d-e.x-o[0]*h*f,p=t.z+r[1]*c*d-e.z-o[1]*h*f,g=Math.hypot(u,p)||.01,m=a+l-g;if(m<=0)continue;let x=u/g,_=p/g,y=n.hl>3||e.cop?.85:n.hw<.5?.25:.55;t.x+=x*m*y,t.z+=_*m*y,e.cop||(e.x-=x*m*(1-y),e.z-=_*m*(1-y));let M=(t.vx-o[0]*e.v)*x+(t.vz-o[1]*e.v)*_;M<0&&(t.vx-=x*M*y*1.15,t.vz-=_*M*y*1.15,e.kx=(e.kx||0)+x*M*(1-y)*1.6,e.kz=(e.kz||0)+_*M*(1-y)*1.6,M<-2.5&&(e.stun=1.6,e.v*=.3,s.crash?.(-M,e.cop?"police":"vehicle",e)))}}police(t,e,n,s){let r=e.heat>=3?3:e.heat>=2?2:e.heat>=1?1:0;if(this.copT-=t,this.cops.length<r&&this.copT<=0){let a=Math.random()*6.283,l=this.w.nearest(e.x+Math.sin(a)*130,e.z+Math.cos(a)*130,70,5);l&&Math.hypot(l.x-e.x,l.z-e.z)>60?(this.cops.push({cop:1,x:l.x,z:l.z,y:l.y,h:Math.atan2(l.dx,l.dz),v:6,t:"police",c:"#f4f5f7",route:null,rt:0,off:0}),this.copT=3,n.siren?.()):this.copT=.4}!r&&this.cops.length&&this.cops.every(a=>Math.hypot(a.x-e.x,a.z-e.z)>60)&&(this.cops.length=0);let o=1e9;for(let a=this.cops.length-1;a>=0;a--){let l=this.cops[a],c=Math.hypot(e.x-l.x,e.z-l.z),h=Ae.police;if(o=Math.min(o,c),c>330){this.cops.splice(a,1),this.copT=4;continue}let d=e.x+e.vx*.4,f=e.z+e.vz*.4;if(l.rt-=t,r&&c>26){l.rt<=0&&(l.route=this.route(l.x,l.z,e.x,e.z,l.y),l.ri=0,l.rt=1.6+Math.random()*.6);let x=l.route;if(x&&x.length>2){for(;l.ri<x.length-1&&Math.hypot(x[l.ri][0]-l.x,x[l.ri][1]-l.z)<7+l.v*.3;)l.ri++;d=x[l.ri][0],f=x[l.ri][1]}}let u=Jn(Math.atan2(d-l.x,f-l.z)-l.h),p=r?Math.min(h.top*.92,9+c*.35+e.speed*.9):5;Math.abs(u)>.5&&(p=Math.min(p,9)),c<9&&(p=Math.min(p,e.speed+1.5)),r||(u=0),l.back>0&&(l.back-=t,p=-5,u=-u),l.v+=Le(p-l.v,-16*t,h.acc*t),l.h=Jn(l.h+Le(u*3,-2.1,2.1)*t*Le(Math.abs(l.v)/5,0,1)*Math.sign(l.v||1));let g=l.x,m=l.z;l.x+=Math.sin(l.h)*l.v*t,l.z+=Math.cos(l.h)*l.v*t;for(let x of[-1.2,1.2]){let _=this.w.hit(l.x+Math.sin(l.h)*x,l.z+Math.cos(l.h)*x,.85,l.y);_&&(l.x+=_[0]*_[2],l.z+=_[1]*_[2],l.v*=.93)}Math.hypot(l.x-g,l.z-m)<.25*Math.abs(l.v)*t+.002&&c>8?(l.stuck=(l.stuck||0)+t,l.stuck>.8&&(l.back=1.1,l.stuck=0)):l.stuck=0,l.y+=(this.w.height(l.x,l.z,l.y+.4)-l.y)*Math.min(1,t*10);for(let x of this.cops)if(x!==l){let _=l.x-x.x,y=l.z-x.z,M=Math.hypot(_,y);M<3&&M>.01&&(l.x+=_/M*(3-M)*.5,l.z+=y/M*(3-M)*.5)}!e.onFoot&&c<9&&Math.abs(e.y-l.y)<2&&this.bump(e,l,h,{crash:(x,_)=>n.crash?.(x*.5,"police")})}this.copD=o}route(t,e,n,s,r=0){let o=this.w,a=o.nearest(t,e,120,9,r)||o.nearest(t,e,200),l=o.nearest(n,s,120);if(!a||!l)return null;let c=new Map,h=new Map,d=[],f=(b,E)=>{let R=d.length;for(d.push([b,E]);R;){let P=R-1>>1;if(d[P][0]<=b)break;d[R]=d[P],R=P}d[R]=[b,E]},u=()=>{let b=d[0],E=d.pop();if(d.length){let R=0;for(;;){let P=R*2+1;if(P>=d.length||(P+1<d.length&&d[P+1][0]<d[P][0]&&P++,d[P][0]>=E[0]))break;d[R]=d[P],R=P}d[R]=E}return b},p=b=>Math.hypot(o.nodes[b].x-l.x,o.nodes[b].z-l.z),g=(b,E)=>{E<(c.get(b)??1e9)&&(c.set(b,E),h.set(b,null),f(E+p(b),b))};g(a.e.b,a.e.len-a.s),a.e.o||g(a.e.a,a.s);let m=new Set,x=null,_=l.e.a,y=l.e.o?-1:l.e.b,M=0;if(a.e===l.e&&(!a.e.o||l.s>a.s))return this.cut(a.e,a.s,l.s);for(;d.length&&M++<9e3;){let[,b]=u();if(m.has(b))continue;if(m.add(b),b===_||b===y){x=b;break}let E=c.get(b);for(let R of o.nodes[b].e){let P=R.a===b;if(!P&&R.o)continue;let O=P?R.b:R.a,D=E+R.len*[1,1,1.05,1.1,1.4,1.7][R.k];D<(c.get(O)??1e9)&&(c.set(O,D),h.set(O,[b,R,P]),f(D+p(O),O))}}if(x===null)return null;let w=[],S=x;for(;;){let b=h.get(S);if(!b)break;let E=[];for(let R=0;R<b[1].N;R++){let P=b[2]?R:b[1].N-1-R;E.push([b[1].x[P],b[1].z[P]])}w.push(E),S=b[0]}let v=this.cut(a.e,a.s,S===a.e.b?a.e.len:0);return w.reverse().forEach(b=>v.push(...b)),v.push(...this.cut(l.e,x===l.e.a?0:l.e.len,l.s)),v}cut(t,e,n){let s=[],r=this.path(t,1,e,0),o=this.path(t,1,n,0);s.push([r[0],r[1]]);let a=[...Array(t.N).keys()].filter(l=>t.s[l]>Math.min(e,n)&&t.s[l]<Math.max(e,n));e>n&&a.reverse();for(let l of a)s.push([t.x[l],t.z[l]]);return s.push([o[0],o[1]]),s}people(t,e,n,s){let r=this.peds;if(r.length<this.q.peds){let o=Math.random()*6.283,a=25+Math.random()*60,l=this.w.nearest(e.x+Math.sin(o)*a,e.z+Math.cos(o)*a,30,5);if(l&&!l.e.br&&l.e.len>10){let c=Math.random()<.5?1:-1,h=l.e.o?c:Math.random()<.5?1:-1;r.push({e:l.e,dir:c,s:c>0?l.s:l.e.len-l.s,off:h*(l.e.w/2+(l.e.k<=2?1:.3)),k:Math.random()<.1?3:Math.random()*3|0,ph:Math.random()*6,c:["#d9482b","#2f6fae","#e8b53a","#3f8f5f","#c04a8a","#f0ece0","#6a4a9a","#1f8a8a"][Math.random()*8|0],v:1+Math.random()*.5,jump:0,x:l.x,z:l.z,jx:0,jz:0,new:1});let d=r[r.length-1];if(d.k===3)d.c=["#a8784a","#d8c4a0","#3a2c24","#e8e2d6"][Math.random()*4|0],d.v=1.3+Math.random()*1.2;else if(Math.random()<.28&&r.length<this.q.peds){d.talk=1;let f=this.path(d.e,d.dir,d.s,d.off);this.w.hit(f[0],f[1],.3)||r.push({...d,k:(d.k+1)%3,c:"#2f6fae",ph:d.ph+2,talk:-1})}}}for(let o=r.length-1;o>=0;o--){let a=r[o],l=a.x,c=a.z;a.talk||(a.s+=a.v*t*(a.jump>0?0:1)),a.s>a.e.len&&(a.dir*=-1,a.s=0,a.off*=-1);let h=this.path(a.e,a.dir,a.s,a.off);if(a.jump>0){a.jump-=t,a.x+=a.jx*t,a.z+=a.jz*t;let x=this.w.hit(a.x,a.z,.4);x&&(a.x+=x[0]*x[2],a.z+=x[1]*x[2])}else{let x=a.new?1:Math.min(1,t*3);a.new=0;let _=(a.talk||0)*.42;a.x+=(h[0]+h[2]*_-a.x)*x,a.z+=(h[1]+h[3]*_-a.z)*x;let y=Math.atan2(h[2],h[3])+(a.talk>0?Math.PI:0);if(a.h=a.h===void 0?y:Jn(a.h+Jn(y-a.h)*Math.min(1,t*7)),this.w.hit(a.x,a.z,.1)){r.splice(o,1);continue}}let d=a.x-e.x,f=a.z-e.z,u=Math.hypot(d,f);if(u>105){r.splice(o,1);continue}if(!e.onFoot&&s>3.5&&a.jump<=0&&u<3+s*.42){let x=e.vx/s,_=e.vz/s,y=d*x+f*_,M=d*_-f*x;if(y>-1&&Math.abs(M)<e.S.hw+1.1){let w=M>=0?1:-1,S=(e.S.hw+1.7-Math.abs(M))/Math.max(.18,Math.min(.5,y/s));a.jump=.55,a.jx=_*w*Math.min(14,S),a.jz=-x*w*Math.min(14,S),a.h=Math.atan2(a.jx,a.jz),y<5&&n.scare?.(a)}}let p=e.onFoot?.6:e.S.hw+.35;u<p&&!e.onFoot&&(a.x+=d/(u||1)*(p-u+.3),a.z+=f/(u||1)*(p-u+.3));let g=Math.min(7,Math.hypot(a.x-l,a.z-c)/t),m=a.k===3;a.sv=(a.sv||0)+(g-(a.sv||0))*Math.min(1,t*10),a.ph+=a.sv*t*(m?7:a.sv>2.5?2:3.5)}}blocks(t){let e=this.eye;if(!e)return!1;let n=Ae[t.t],s=t.x-e.x,r=t.z-e.z,o=Math.sin(t.h),a=Math.cos(t.h);if(Math.abs(s*o+r*a)<n.hl+1.6&&Math.abs(s*a-r*o)<n.hw+1)return!0;let l=this.at.x-e.x,c=this.at.z-e.z,h=Math.hypot(l,c)||1,d=(s*l+r*c)/h;return n.ch>1.7&&d>0&&d<h-1&&Math.abs(s*c-r*l)/h<n.hw+1.2}draw(t){let e={},n=this.o;for(let d in this.M)e[d]=0;let s=0,r=0,o=Yt.night.value>.3,a=(d,f,u,p,g)=>{n.position.set(d,f+.19,u),n.rotation.set(0,p,0),n.scale.set(g.hw*2.7,1,g.hl*2.35),n.updateMatrix(),this.sh.setMatrixAt(s++,n.matrix),o&&(n.position.set(d+Math.sin(p)*(g.hl+13/2-.4),f+.22,u+Math.cos(p)*(g.hl+13/2-.4)),n.scale.set(8,1,13),n.updateMatrix(),this.li.setMatrixAt(r++,n.matrix))};for(let d of[...this.a,...this.cops]){let f=this.M[d.t];if(e[d.t]>=f.instanceMatrix.count||this.blocks(d))continue;n.position.set(d.x,d.y,d.z),n.rotation.set(d.pitch||0,d.h,(d.roll||0)+(d.t==="cycle"?Math.sin(Yt.time.value*5+d.vm*40)*.025:0)),n.scale.set(1,1,1),n.updateMatrix(),f.setMatrixAt(e[d.t],n.matrix);let u=G(d.c);this.c.setRGB(u[0],u[1],u[2],ps),f.setColorAt(e[d.t]++,this.c),s<this.q.traffic+9&&a(d.x,d.y,d.z,d.h,Ae[d.t])}(!t.onFoot||t.root.visible)&&a(t.root.position.x,t.root.position.y,t.root.position.z,t.root.rotation.y,t.S);for(let d in this.M){let f=this.M[d];f.count=e[d],f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0}this.sh.count=s,this.sh.instanceMatrix.needsUpdate=!0,this.li.count=r,this.li.instanceMatrix.needsUpdate=!0;let l=[0,0,0,0],c=this.hail,h=this.w.sites.folk.filter(d=>Math.abs(d.x-t.x)<95&&Math.abs(d.z-t.z)<95).slice(0,13);c&&h.unshift(c);for(let d of[...this.peds,...h]){let f=this.P[d.k];f.act.setXYZ(l[d.k],d.ph,d.sv<.15?0:Math.min(1.5,.55+d.sv*.2),d===c?2:d.talk?1:0),n.position.set(d.x,.12+(d.jump>0?Math.sin((.55-d.jump)/.55*3.14)*.5:0),d.z),n.rotation.set(0,d.h||0,0),n.scale.set(1,1,1),n.updateMatrix(),f.setMatrixAt(l[d.k],n.matrix);let u=G(d.c);this.c.setRGB(u[0],u[1],u[2],ps),f.setColorAt(l[d.k]++,this.c)}this.P.forEach((d,f)=>{d.count=l[f],d.act.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0})}};function Ey(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d"),e=t.createImageData(64,128);for(let n=0;n<128;n++)for(let s=0;s<64;s++){let r=n/127,o=.16+r*.8,a=Math.abs(s/31.5-1)/o,l=Math.max(0,1-a*a)*Math.min(1,r*9)*(1-r)**1.3,c=(n*64+s)*4;e.data[c]=255,e.data[c+1]=232,e.data[c+2]=180,e.data[c+3]=l*255}return t.putImageData(e,0,0),new Li(i)}var hf={morning:{hi:"\u092C\u093F\u0939\u0928\u093F\u092F\u093E",el:38,az:120,top:"#3f86c9",hor:"#d9e6ea",sun:"#fff1d8",si:3.6,sky:"#bcd8f0",gr:"#a58c66",hi_:1.6,fog:"#cfdde2",night:0,exp:1.08,cloud:.55},evening:{hi:"\u0938\u0902\u091D\u093E",el:21,az:248,top:"#3f86d6",hor:"#ffd9a0",sun:"#ffd09a",si:4.4,sky:"#b9d2f2",gr:"#c09a70",hi_:1.5,fog:"#f3d0a2",night:0,exp:1.16,cloud:.6},night:{hi:"\u0930\u0924\u093F\u0939\u093E",el:48,az:200,top:"#0a1230",hor:"#3a3550",sun:"#9fb4ff",si:1.1,sky:"#6474b0",gr:"#5a4a50",hi_:1.7,fog:"#2c2a40",night:1,exp:1.3,cloud:.25}};hf.rain={hi:"\u092A\u093E\u0928\u0940 \u0917\u093F\u0930\u0924 \u0939\u0947",el:52,az:150,top:"#6d7c88",hor:"#a9b4b8",sun:"#dfe6ea",si:.7,sky:"#aebcc6",gr:"#6f675c",hi_:1.75,fog:"#a3afb4",night:0,wet:1,exp:1,cloud:1.1};var Rs=Object.keys(hf),Wc=class{constructor(t,e,n){if(Object.assign(this,{scene:t,ren:e,q:n}),this.hemi=new Ho,this.sun=new Xo,t.add(this.hemi,this.sun,this.sun.target),this.dir=new z,n.shadow){let s=this.sun;s.castShadow=!0,s.shadow.mapSize.set(n.shadow,n.shadow);let r=s.shadow.camera,o=this.r=n.shadow>1500?95:62;r.left=r.bottom=-o,r.right=r.top=o,r.near=10,r.far=420,s.shadow.bias=-6e-4,s.shadow.normalBias=.06}this.mat=new qe({side:dn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ut},hor:{value:new Ut},sunc:{value:new Ut},sun:{value:this.dir},time:Yt.time,night:Yt.night,cl:{value:.5},wet:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top, hor, sunc, sun; uniform float time, night, cl, wet;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d); float y = max(v.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, y), .62)); float s = max(dot(v, sun), 0.); c += sunc * (pow(s, 9.) * .22 * (1. - night) + (1. - wet) * pow(s, 900.) * (night > .5 ? 2.5 : 9.) + pow(s, 60.) * .22);
        if (v.y > .02) { vec2 p = v.xz / (v.y + .16) * 1.5 + time * .004; float f = n(p) * .55 + n(p * 2.3) * .28 + n(p * 5.1) * .17; float k = smoothstep(.52 - wet * .35, .86, f) * cl * smoothstep(.02, .2, v.y); c = mix(c, mix(hor * 1.05, vec3(1.) * (1. - night * .8) * (1. - wet * .72), .55) + sunc * pow(s, 4.) * .3, k); }
        if (night > .5 && v.y > .05) { vec2 g = floor(v.xz / (v.y + .3) * 130.); c += step(.9965, h(g)) * h(g + 3.) * .9; } gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.dome=new Kt(new Js(1,24,14),this.mat),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,tn.v<2?t.add(this.dome):t.background=new Ut,this.pm=n.shine?new Wr(e):null,t.fog=new bo(16777215,n.view*.28,n.view)}set(t,e){let n=hf[this.name=t],s=n.el*Math.PI/180,r=n.az*Math.PI/180;this.dir.set(Math.cos(s)*Math.sin(r),Math.sin(s),-Math.cos(s)*Math.cos(r));let o=this.mat.uniforms;if(o.top.value.set(n.top),o.hor.value.set(n.hor),o.sunc.value.set(n.sun),o.cl.value=n.cloud,Yt.night.value=n.night,Yt.wet.value=n.wet||0,Yt.hor.value.set(n.hor),Yt.top.value.set(n.top),Yt.sun.value.copy(this.dir),Yt.sunc.value.set(n.sun).multiplyScalar(n.wet?0:1),o.wet.value=n.wet||0,this.sun.color.set(n.sun),this.sun.intensity=n.si,this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.gr),this.hemi.intensity=n.hi_*1.5,this.scene.fog.color.set(n.fog),this.ren.toneMappingExposure=n.exp,e){let h=e.waterMat.uniforms;h.sky.value.set(n.hor).lerp(new Ut(n.top),.72),h.deep.value.set(n.night?"#0a1220":"#1f4a48"),h.sun.value.copy(this.dir),h.sunc.value.set(n.sun).multiplyScalar(n.night?.25:1),e.boardMat.emissiveIntensity=n.night?.8:.1}if(this.scene.background&&this.scene.background.set(n.fog),!this.pm)return this.env=null,n.hi;let a=new Ji,l=this.dome.clone();l.material=this.mat,a.add(l);let c=new Kt(new Io(.98,24).rotateX(-Math.PI/2).translate(0,-.12,0),new un({color:n.night?"#141420":"#8d7758"}));return a.add(c),this.rt?.dispose(),this.rt=this.pm.fromScene(a,.02,.1,5),this.scene.environment=null,this.env=this.rt.texture,e?.shiny.isMeshStandardMaterial&&(e.shiny.envMap=this.env,e.shiny.needsUpdate=!0),n.hi}follow(t,e,n){if(this.sun.castShadow){let s=this.r*2/this.q.shadow*8;t=Math.round(t/s)*s,n=Math.round(n/s)*s}this.sun.target.position.set(t,e,n),this.sun.position.set(t,e,n).addScaledVector(this.dir,210)}};var Xc=class{constructor(){this.on=!0}start(){if(this.ac){this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t,n=(d,f)=>{let u=e.createGain();return u.gain.value=d,u.connect(f),u};this.out=n(this.on?.5:0,e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=500,this.eg=n(0,this.out),this.lp.connect(this.eg),this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="square";let s=n(.35,this.lp);this.o1.connect(this.lp),this.o2.connect(s),this.o1.start(),this.o2.start();let r=this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate),o=r.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=r,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=1.4,this.sg=n(0,this.out),a.connect(l),l.connect(this.sg);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=420,this.wg=n(0,this.out),a.connect(c),c.connect(this.wg);let h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2200,this.rg=n(0,this.out),a.connect(h),h.connect(this.rg),a.start(),this.si=e.createOscillator(),this.si.type="triangle",this.ig=n(0,this.out),this.si.connect(this.ig),this.si.start()}mute(t){this.on=!t,this.out&&(this.out.gain.value=t?0:.5)}engine(t,e,n,s,r,o,a){if(!this.ac)return;let l=this.ac.currentTime,c=(f,u)=>f.setTargetAtTime(u,l,.06),h=Math.min(4,Math.floor(t/7.5)),d=r?0:.28+(t-h*7.5)/7.5*.55+h*.05+e*.1;c(this.o1.frequency,(38+d*92)*n),c(this.o2.frequency,(19+d*46)*n),c(this.lp.frequency,260+d*900+e*500),c(this.eg.gain,r?0:.05+e*.055+d*.03),c(this.sg.gain,s*.16),c(this.wg.gain,Math.min(.12,t*.0035)),c(this.ig.gain,o<150?.07*(1-o/150):0),this.si.frequency.value=760+Math.sin(a*5)*260}tone(t,e,n=.15,s="square",r=t,o=0){if(!this.ac)return;let a=this.ac,l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=s,c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(r,l+e),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(n,l+.015),h.gain.setValueAtTime(n,l+e*.7),h.gain.linearRampToValueAtTime(0,l+e),c.connect(h),h.connect(this.out),c.start(l),c.stop(l+e+.02)}horn(t){t==="bus"||t==="truck"?[392,494,587,494,659].forEach((e,n)=>this.tone(e,.13,.13,"sawtooth",e,n*.13)):t==="ambulance"?[660,880,660,880].forEach((e,n)=>this.tone(e,.2,.1,"triangle",e,n*.22)):t==="bike"?this.tone(620,.16,.1):t==="auto"?(this.tone(300,.12,.12),this.tone(300,.2,.12,"square",290,.16)):(this.tone(420,.28,.08),this.tone(530,.28,.08))}crash(t){if(!this.ac)return;let e=this.ac,n=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.buffer=this.nb,s.gain.setValueAtTime(Math.min(.55,t*.045),e.currentTime),s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.32),n.connect(r),r.connect(s),s.connect(this.out),n.start(),n.stop(e.currentTime+.34),this.tone(90,.14,Math.min(.3,t*.03),"sine",45)}moo(){this.tone(170,.9,.16,"sawtooth",115),this.tone(173,.9,.1,"triangle",118)}win(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.16,.12,"triangle",t,e*.09))}chime(){[587,659,784,880,784,659,587].forEach((t,e)=>this.tone(t,.26,.06,"triangle",t,e*.24));for(let t=0;t<3;t++)for(let[e,n]of[[392,.09],[784,.04],[1046,.025]])this.tone(e,1.5,n,"sine",e,2+t*1.5)}tick(){this.tone(880,.07,.09,"triangle")}lose(){this.tone(330,.22,.12,"triangle",300),this.tone(220,.4,.12,"triangle",180,.2)}};var Ty="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",qc=class{constructor(t,e){this.ren=t,this.ao=e;let n=(r={})=>new Cn(4,4,{type:qn,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:4,depthTexture:new fi(4,4,Wn)}),this.a=n(),this.b1=n(),this.b2=n(),this.c1=n(),this.c2=n(),this.cam=new js(-1,1,1,-1,0,1),this.quad=new Kt(new fn(2,2)),this.quad.frustumCulled=!1,this.sc=new Ji,this.sc.add(this.quad);let s=(r,o,a=!1)=>new qe({vertexShader:Ty,fragmentShader:`varying vec2 u;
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
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`,{t:this.main.texture,ao:this.a.texture,b:this.b1.texture,c:this.c1.texture,px:new gt,useAo:e?1:0},!0)}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e),this.a.setSize(t>>1,e>>1);for(let n of[this.b1,this.b2])n.setSize(t>>2,e>>2);for(let n of[this.c1,this.c2])n.setSize(t>>4||1,e>>4||1)}pass(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.sc,this.cam)}blur(t,e,n,s,r){let o=this.mBl.uniforms;o.t.value=t,o.px.value.set(1/s,0),this.pass(this.mBl,n),o.t.value=n.texture,o.px.value.set(0,1/r),this.pass(this.mBl,e)}render(t,e){let n=this.ren,s=n.getDrawingBufferSize(new gt);(s.x!==this.w||s.y!==this.h)&&this.size(s.x,s.y);let{w:r,h:o}=this,a=n.shadowMap.autoUpdate;if(n.setRenderTarget(this.main),n.render(t,e),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.shadowMap.autoUpdate=!1,this.ao){let l=this.mAo.uniforms,c=Math.tan(e.fov*Math.PI/360);l.px.value.set(1/r,1/o),l.nf.value.set(e.near,e.far),l.tn.value.set(c*e.aspect,c),this.pass(this.mAo,this.a),this.mOut.uniforms.px.value.set(2/r,2/o)}this.mBr.uniforms.t.value=this.main.texture,this.mBr.uniforms.px.value.set(1/r,1/o),this.pass(this.mBr,this.b1),this.blur(this.b1.texture,this.b1,this.b2,r>>2,o>>2),this.blur(this.b1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.blur(this.c1.texture,this.c1,this.c2,r>>4||1,o>>4||1),this.pass(this.mOut,null),n.shadowMap.autoUpdate=a}};var Yc=class{constructor(t,e){let n=new Float32Array(e*6);for(let o=0;o<e;o++){let a=Math.random()*44,l=Math.random()*24,c=Math.random()*44;n.set([a,l,c,a,l,c],o*6)}let s=new Float32Array(e*2);for(let o=0;o<e;o++)s[o*2+1]=1;let r=new be;r.setAttribute("position",new Ue(n,3)),r.setAttribute("end",new Ue(s,1)),this.m=new qs(r,new qe({transparent:!0,depthWrite:!1,uniforms:{time:Yt.time,c:{value:new z},vel:{value:new gt}},vertexShader:"attribute float end; uniform float time; uniform vec3 c; uniform vec2 vel; varying float a; void main(){ vec3 q = position; q.y -= time * 21.; q = mod(q - c, vec3(44., 24., 44.)) + c - vec3(22., 9., 22.); vec3 d = vec3(.05 - vel.x * .012, .62, .02 - vel.y * .012); q += d * end; a = .34 * (1. - end * .8) * smoothstep(1., 4., distance(q, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(.8, .86, .92, a); }"})),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m)}update(t,e){this.m.visible=Yt.wet.value>0,this.m.visible&&(this.m.material.uniforms.c.value.copy(t.position),this.m.material.uniforms.vel.value.set(e.vx,e.vz))}},$c=class{constructor(t,e){let n=t.map.rail.map(a=>{let l=[];for(let c=0;c<a.length;c+=2)l.push([a[c]/5,a[c+1]/5]);return l}),s=(a,l)=>Math.hypot(a[0]-l[0],a[1]-l[1]);for(let a=!0;a;){a=!1,n.sort((l,c)=>c.length-l.length);t:for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++)for(let[h,d]of[[0,0],[0,1],[1,0],[1,1]]){let f=n[l],u=n[c];h||(f=f.slice().reverse()),d&&(u=u.slice().reverse());let p=f[f.length-1],g=f[f.length-2],m=u[0],x=u[1];if(!(s(p,m)>1||((p[0]-g[0])*(x[0]-m[0])+(p[1]-g[1])*(x[1]-m[1]))/(s(p,g)*s(m,x)||1)<.8)){n.splice(c,1),n[l]=[...f,...u.slice(1)],a=!0;break t}}}let r=a=>a.reduce((l,c,h)=>l+(h?s(c,a[h-1]):0),0);this.l=n.sort((a,l)=>r(l)-r(a))[0],this.s=[0];for(let a=1;a<this.l.length;a++)this.s.push(this.s[a-1]+s(this.l[a],this.l[a-1]));this.len=this.s[this.s.length-1],this.p=this.len*.35,this.v=17,this.n=Math.max(4,Math.min(11,Math.floor(this.len/60)));let o=a=>{let l=new re,c=G(a?"#c4452e":"#2c5fa3"),h=G("#e9c84a"),d=G("#1b1d20"),f=G("#22303a"),u=G("#dfe5ea");l.box(0,.75,0,2.9,2.6,20,c),l.box(0,3.35,0,2.9,.5,20,u,0,.7,.99),l.box(0,1.35,0,2.94,.14,20.02,h),l.box(0,.35,0,2.2,.45,18,d);for(let p of[-7.4,-5,5,7.4])for(let g of[-.75,.75])l.cyl(g-.06,.48,p,.46,.12,d,10,"x");if(a){for(let p of[1,-1])l.box(0,2.1,p*10,2.3,.95,.06,f),l.box(0,3.2,p*10.02,.5,.25,.06,G("#fff6d8"));for(let p of[-1,1])for(let g of[-4,0,4])l.box(p*1.46,1.9,g,.03,.9,2.6,d)}else for(let p of[-1,1]){for(let g=-8;g<=8;g+=1.6)l.box(p*1.46,2.05,g,.03,.78,1,f);for(let g of[-9.2,9.2])l.box(p*1.46,1,g,.03,2.1,.8,G("#1d4276"))}return l.geo()};this.loco=new Kt(o(!0),t.shiny),this.co=new Qe(o(!1),t.shiny,this.n);for(let a of[this.loco,this.co])a.frustumCulled=!1,a.castShadow=t.q.shadow>0,e.add(a);this.o=new Pe,this.cars=[]}at(t){let e=this.s,n=e.length;t=Math.max(0,Math.min(this.len,t));let s=0;for(;s<n-2&&e[s+1]<t;)s++;let r=this.l[s],o=this.l[s+1],a=(t-e[s])/(e[s+1]-e[s]||1);return[r[0]+(o[0]-r[0])*a,r[1]+(o[1]-r[1])*a]}update(t){let n=this.n*21;this.p+=this.v*t,this.p>this.len+260&&(this.p=n+20),this.cars.length=0;let s=this.o;for(let r=0;r<=this.n;r++){let o=this.p-r*21,a=this.at(o+8),l=this.at(o-8),c=o>10&&o<this.len-10,h=(a[0]+l[0])/2,d=(a[1]+l[1])/2;s.position.set(h,c?.12:-60,d),s.rotation.set(0,Math.atan2(a[0]-l[0],a[1]-l[1]),0),s.updateMatrix(),c&&this.cars.push([h,d,s.rotation.y]),r?this.co.setMatrixAt(r-1,s.matrix):(this.loco.position.copy(s.position),this.loco.rotation.copy(s.rotation))}this.co.instanceMatrix.needsUpdate=!0}push(t){if(t.y>3)return 0;for(let[e,n,s]of this.cars){let r=t.x-e,o=t.z-n;if(r*r+o*o>200)continue;let a=Math.sin(s)*r+Math.cos(s)*o,l=Math.cos(s)*r-Math.sin(s)*o,c=1.6+(t.onFoot?.4:t.S.hw);if(Math.abs(a)<10.5+c&&Math.abs(l)<c){let h=l>=0?1:-1,d=(c-Math.abs(l))*h+h*.1;return t.x+=Math.cos(s)*d,t.z-=Math.sin(s)*d,t.vx=Math.cos(s)*h*4,t.vz=-Math.sin(s)*h*4,7}}return 0}},Ay=[0,2,4,7,9,12,14,16],Zc=class{constructor(t){this.snd=t,this.on=!1,this.t=0,this.i=0,this.n=3,this.sta=0}toggle(){this.on=!this.on;let t=this.snd.ac;return this.on&&t&&(this.t=t.currentTime+.08,this.i=0,this.sta=Math.random()*3|0),this.on}update(){let t=this.snd.ac;if(!this.on||!t)return;let e=[104,92,118][this.sta],n=60/e/4,s=[220,196,247][this.sta];for(this.t<t.currentTime&&(this.t=t.currentTime+.05);this.t<t.currentTime+.25;)this.note(this.i++,this.t,n,s),this.t+=n}hit(t,e,n,s,r,o="sine"){let a=this.snd.ac,l=a.createOscillator(),c=a.createGain();l.type=o,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(e,r+n*.7),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(.001,r+n),l.connect(c),c.connect(this.snd.out),l.start(r),l.stop(r+n+.02)}note(t,e,n,s){let r=t%16,o=Math.floor(t/16);if([0,6,8,11].includes(r)&&this.hit(128,62,.24,r?.2:.3,e),[2,4,7,10,12,14,15].includes(r)&&this.hit(430,330,.07,r%4?.07:.11,e,"triangle"),r%2===0&&this.hit(5200,4200,.025,.018,e,"square"),r===0)for(let a of[.5,.75]){let l=this.snd.ac,c=l.createOscillator(),h=l.createGain();c.type="triangle",c.frequency.value=s*a,h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(.035,e+.2),h.gain.linearRampToValueAtTime(0,e+n*16),c.connect(h),h.connect(this.snd.out),c.start(e),c.stop(e+n*16+.05)}if(o%4<3&&r%2===0&&Math.random()<(r%4?.38:.75)){this.n=Math.max(0,Math.min(7,this.n+[-2,-1,-1,1,1,2][Math.random()*6|0])),r===0&&o%4===0&&(this.n=5);let a=this.snd.ac,l=a.createOscillator(),c=a.createOscillator(),h=a.createGain(),d=a.createGain(),f=n*(Math.random()<.4?4:2),u=s*2*2**(Ay[this.n]/12);l.type="sine",l.frequency.setValueAtTime(u*.97,e),l.frequency.linearRampToValueAtTime(u,e+.05),c.frequency.value=5.5,h.gain.value=u*.009,c.connect(h),h.connect(l.frequency),d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(.075,e+.04),d.gain.setValueAtTime(.06,e+f*.7),d.gain.linearRampToValueAtTime(0,e+f),l.connect(d),d.connect(this.snd.out),l.start(e),c.start(e),l.stop(e+f+.02),c.stop(e+f+.02)}}},Jc=class{constructor(t,e){this.ap=[];let n=new re,s=G("#3d4347"),r=G("#e8b820"),o=e.nodes.filter(f=>f.e.length>2&&!f.e.some(u=>u.br)&&f.e.filter(u=>u.k<=2).length>1),a=[],l=f=>f.e.reduce((u,p)=>u+(p.k<=2?4-p.k:0),0);o.sort((f,u)=>l(u)-l(f));for(let f of o){if(a.length>=45)break;if(a.some(_=>Math.hypot(_.x-f.x,_.z-f.z)<210))continue;let u=e.nodes.filter(_=>Math.hypot(_.x-f.x,_.z-f.z)<42),p=new Set(u),g=[];for(let _ of u)for(let y of _.e){if(y.br||y.k>3||y.len<38)continue;let M=e.nodes[y.a],w=e.nodes[y.b],S=w===_;if(p.has(M)&&p.has(w)||!S&&y.o||_.e.length<3)continue;let v=e.dirAt(y,_),b=-v[0],E=-v[1],R=11.5,P=y.w/2;g.push({e:y,end:S,dx:b,dz:E,w:y.w,two:!y.o,k:y.k,x:_.x+v[0]*R,z:_.z+v[1]*R,back:R})}if(g.filter(_=>_.k<=2).length<3)continue;let m=g[0];for(let _ of g)_.ph=Math.abs(_.dx*m.dx+_.dz*m.dz)>.7?0:1;if(!g.some(_=>_.ph))continue;let x={x:f.x,z:f.z,off:f.x*7+f.z*3&31};a.push(x);for(let _ of g){_.g=x;let y=_.w/2+.7,M=_.x+_.dz*y,w=_.z-_.dx*y;if(e.hit(M,w,.3)){_.g=null;continue}e.solid(M,w,.2);let S=Math.atan2(-_.dx,-_.dz),v=Math.min(4.2,_.w/(_.two?2:1));n.cyl(M,0,w,.1,5.7,s,7,"y",.07);for(let b=0;b<3;b++)n.box(M,b*.5,w,.24,.25,.24,b%2?s:r);n.box(M-_.dz*v/2,5.5,w+_.dx*v/2,v,.1,.1,s,S),_.L=[[M-_.dx*.16,3,w-_.dz*.16],[M-_.dz*v-_.dx*.16,4.75,w+_.dx*v-_.dz*.16]];for(let b of _.L)n.box(b[0]+_.dx*.16,b[1]-.16,b[2]+_.dz*.16,.42,1.22,.26,s,S);(_.e.sg||=[null,null])[_.end?1:0]=_,this.ap.push(_)}}this.used=a,this.ap=this.ap.filter(f=>f.g);let c=this.ap.length*6;this.body=new Kt(n.geo(),e.plain),t.add(this.body),this.I=new Qe(new Js(.145,8,6),new un({toneMapped:!1}),Math.max(1,c)),this.I.frustumCulled=!1,this.I.count=c;let h=new _e,d=0;for(let f of this.ap)for(let u of f.L)for(let p=0;p<3;p++)h.makeTranslation(u[0],u[1]+.82-p*.37,u[2]),this.I.setMatrixAt(d,h),this.I.setColorAt(d++,new Ut(.05,.05,.05));t.add(this.I),this.t=-1,this.now=0}state(t){let e=(this.now+t.g.off)%30;return t.ph&&(e=(e+15)%30),e<12.5?2:e<14.5?1:0}update(t){if(this.now=t,t-this.t<.25&&t>=this.t)return;this.t=t;let e=this.C||=[[2.6,.12,.06],[2.4,1.2,.08],[.1,2.2,.55]].map(r=>new Ut(...r)),n=this.D||=[[.16,.02,.02],[.14,.08,.01],[.01,.12,.04]].map(r=>new Ut(...r)),s=0;for(let r of this.ap){let o=this.state(r);for(let a=0;a<2;a++)for(let l=0;l<3;l++)this.I.setColorAt(s++,l===o?e[l]:n[l])}this.I.instanceColor.needsUpdate=!0}jumped(t){let e=null;for(let n of this.ap){let s=t.x-n.x,r=t.z-n.z;if(Math.abs(s)>25||Math.abs(r)>25){n.p=null;continue}let o=s*n.dx+r*n.dz,a=s*n.dz-r*n.dx,l=n.p;n.p=o,l!=null&&l<0&&o>=0&&o-l<3&&a>(n.two?-.3:-n.w/2-.5)&&a<n.w/2+1&&this.state(n)===0&&(e=n)}return e}};var Kc=class{constructor(t,e){let n=new re;n.cyl(-.05,0,0,.42,.1,G("#ffc21f"),18,"x"),n.cyl(-.062,0,0,.3,.124,G("#ffe27a"),14,"x"),this.w=t,this.n=36,this.a=[],this.t=0,this.o=new Pe,this.m=new Qe(n.geo(),new Ee({vertexColors:!0,emissive:16752640,emissiveIntensity:.4}),this.n),this.m.frustumCulled=!1,e.add(this.m)}update(t,e,n,s,r){this.t-=t;for(let a=this.a.length-1;a>=0;a--){let l=this.a[a],c=Math.hypot(l.x-e.x,l.z-e.z);c>190?this.a.splice(a,1):c<(e.onFoot?1.2:e.S.hw+1.1)&&Math.abs(l.y-e.y)<2.5&&(this.a.splice(a,1),r(l))}if(this.t<0&&this.a.length<=this.n-6){this.t=.5;let a=e.h+(Math.random()-.5)*2.6,l=55+Math.random()*90,c=this.w.nearest(e.x+Math.sin(a)*l,e.z+Math.cos(a)*l,40,5);if(c&&!c.e.br&&c.e.len>50&&c.e.w>4&&!this.a.some(h=>Math.hypot(h.x-c.x,h.z-c.z)<60)){let h=Math.max(12,Math.min(c.e.len-42,c.s)),d=c.e.o?0:c.e.w/4;for(let f=0;f<6;f++){let u=s(c.e,1,h+f*5,d);this.a.push({x:u[0],z:u[1],y:u[4]})}}}let o=this.o;this.a.forEach((a,l)=>{o.position.set(a.x,a.y+.95+Math.sin(n*3+l)*.08,a.z),o.rotation.y=n*3+l*.4,o.updateMatrix(),this.m.setMatrixAt(l,o.matrix)}),this.m.count=this.a.length,this.m.instanceMatrix.needsUpdate=!0}},jc=class{constructor(t,e=16){let n=[],s=[],r=[];for(let a=0;a<e;a++)for(let l of[[[0,0,.3,0],[0,0,-.25,0],[.62,.02,-.1,1]],[[0,0,-.25,0],[0,0,.3,0],[-.62,.02,-.1,1]],[[-.05,0,-.2,0],[.05,0,-.2,0],[0,.02,-.5,0]]])for(let c of l)n.push(c[0],c[1],c[2]),s.push(c[3]),r.push(a);let o=new be;o.setAttribute("position",new oe(n,3)),o.setAttribute("w",new oe(s,1)),o.setAttribute("k",new oe(r,1)),this.c=new z,this.m=new Kt(o,new qe({side:Je,uniforms:{time:Yt.time,night:Yt.night,c:{value:this.c},hor:Yt.hor},vertexShader:"attribute float w, k; uniform float time; uniform vec3 c; varying float d; void main(){ float r = 26. + mod(k * 7.3, 17.), a = time * (.26 + mod(k, 3.) * .012) + k * .23, g = sin(time * .4 + k); vec3 p = position * 1.15; p.y += w * (.12 + .5 * sin(time * 9. + k * 1.9) * smoothstep(-.4, .3, g)); float h = -a, s = sin(h), q = cos(h); p.xz = vec2(p.x * q + p.z * s, -p.x * s + p.z * q); vec3 o = c + vec3(cos(a) * r, 19. + mod(k * 3.7, 8.) + g * 1.5, sin(a) * r) ; vec4 m = viewMatrix * vec4(o + p, 1.); d = clamp(-m.z / 260., 0., 1.); gl_Position = projectionMatrix * m; }",fragmentShader:`uniform vec3 hor; varying float d; void main(){ gl_FragColor = vec4(mix(vec3(.05, .05, .06), hor, d * .8), 1.);
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,t.add(this.m),this.t=0}update(t,e){this.m.visible=Yt.night.value<.5&&!Yt.wet.value;let n=this.c;Math.hypot(n.x-e.x,n.z-e.z)>150?n.set(e.x+Math.sin(e.h)*70,0,e.z+Math.cos(e.h)*70):(n.x+=(e.x+Math.sin(e.h)*45-n.x)*t*.05,n.z+=(e.z+Math.cos(e.h)*45-n.z)*t*.05)}},Qc=class{constructor(t,e=260){this.n=e,this.i=0,this.last=[];let n=this.g=new be,s=[];for(let r=0;r<e;r++)s.push(r*4,r*4+1,r*4+2,r*4+1,r*4+3,r*4+2);n.setAttribute("position",new Ue(new Float32Array(e*12),3)),n.setIndex(s),this.m=new Kt(n,new un({color:789258,transparent:!0,opacity:.42,depthWrite:!1,side:Je,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}update(t){if(!(t.slip>.28)||t.onFoot||t.off){this.last.length=0;return}let e=Math.sin(t.h),n=Math.cos(t.h),s=-t.S.wb/2,r=this.g.attributes.position,o=0;for(let a of t.S.track?[t.S.track,-t.S.track]:[0]){let l=t.x+e*s+n*a,c=t.z+n*s-e*a,h=this.last[o];if(h){let d=l-h[0],f=c-h[1],u=Math.hypot(d,f);if(u<.35){o++;continue}if(u<4){let p=f/u*.09,g=-d/u*.09,m=this.i*4,x=t.y+.2,_=h[2]||[h[0]+p,h[3],h[1]+g,h[0]-p,h[3],h[1]-g],y=[l+p,x,c+g,l-p,x,c-g];r.array.set(_,m*3),r.array.set(y,m*3+6),this.i=(this.i+1)%this.n,r.needsUpdate=!0,this.last[o++]=[l,c,y,x];continue}}this.last[o++]=[l,c,null,t.y+.2]}}},th=class{constructor(t,e,n){let s=new re,r=G("#7d7a3c"),o=G("#c3b56e");for(let h=0;h<7;h++){let d=h*.9,f=.05+h%3*.06,u=.22+h%4*.07,p=Math.sin(d)*f,g=Math.cos(d)*f,m=Math.cos(d)*.035,x=-Math.sin(d)*.035;s.quad([p-m,0,g-x],[p+m,0,g+x],[p*2.4+m*.2,u,g*2.4+x*.2],[p*2.4-m*.2,u,g*2.4-x*.2],h%2?r:o,[0,1,0])}let a=new re;a.ball(0,.02,0,.16,.1,.13,G("#a89c86"),G("#7c7264"),6,4),a.ball(.24,.01,.1,.08,.05,.07,G("#9a8f7b"),G("#7c7264"),5,3);let l=new Ee({vertexColors:!0,side:Je});tn.v||(l.onBeforeCompile=h=>{h.uniforms.time=Yt.time,h.vertexShader=h.vertexShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3; transformed.x += position.y * position.y * sin(time * 1.9 + ph) * .55; transformed.z += position.y * position.y * cos(time * 1.4 + ph) * .3;`)}),this.w=t,this.n=n,this.c=new Map,this.q=[],this.o=new Pe,this.k=null;let c=(h,d)=>{let f=new Qe(h,d,n);return f.count=0,f.frustumCulled=!1,e.add(f),f};this.g=c(s.geo(),l),this.s=c(a.geo(),new Ee({vertexColors:!0})),this.big=t.places.filter(h=>h.kind==="big"),this.isl=t.places.filter(h=>["gol","jai"].includes(h.id))}update(t,e){let s=tn.v?10:15,r=Math.floor(t/2.6),o=Math.floor(e/2.6),a=r+","+o;if(a!==this.k){this.k=a;for(let[d,f]of this.c)(Math.abs(f.i-r)>s||Math.abs(f.j-o)>s)&&this.c.delete(d);this.q.length=0;for(let d=-s;d<=s;d++)for(let f=-s;f<=s;f++){let u=(r+d)*65536+o+f;d*d+f*f<=s*s&&!this.c.has(u)&&this.q.push([u,r+d,o+f])}this.dirty=1}if(this.q.length){for(let d=0;d<(tn.v?24:70)&&this.q.length;d++){let[f,u,p]=this.q.pop(),g=M=>{let w=Math.sin(u*127.1+p*311.7+M*74.7)*43758.5453;return w-Math.floor(w)},m=(u+g(1))*2.6,x=(p+g(2))*2.6,_=Math.sin(m*.11)+Math.cos(x*.13+m*.05),y={i:u,j:p,x:m,z:x,a:g(3)*6.28,s:0,t:0};g(4)<.44+_*.3&&this.w.free(m,x,.4,3.3)&&!this.big.some(M=>Math.hypot(M.x-m,M.z-x)<34)&&!this.isl.some(M=>Math.hypot(M.x-m,M.z-x)<12)&&(y.s=.9+g(5)*1.3,y.t=g(6)<.82?1:2),this.c.set(f,y)}this.dirty=1}if(!this.dirty)return;this.dirty=0;let l=this.o,c=0,h=0;for(let d of this.c.values())!d.t||(d.t===1?c:h)>=this.n||(l.position.set(d.x,.02,d.z),l.rotation.y=d.a,l.scale.setScalar(d.s),l.updateMatrix(),d.t===1?this.g.setMatrixAt(c++,l.matrix):this.s.setMatrixAt(h++,l.matrix));this.g.count=c,this.s.count=h,this.g.instanceMatrix.needsUpdate=this.s.instanceMatrix.needsUpdate=!0}},eh=class{constructor(t){let e=[],n=[],s=[],r=["#e4572e","#f3c62c","#2f6fae","#d8436a","#3f8f5f"].map(l=>G(l)),o=G("#fff6dc");for(let l=0;l<5;l++){let c=r[l],h=(d,f)=>{for(let u of d)e.push(...u),n.push(...f),s.push(l)};h([[0,1,0],[-.8,.1,0],[0,.1,.06]],c),h([[0,1,0],[0,.1,.06],[.8,.1,0]],o),h([[-.8,.1,0],[0,-.9,0],[0,.1,.06]],o),h([[0,.1,.06],[0,-.9,0],[.8,.1,0]],c);for(let d=0;d<4;d++)h([[-.12,-.95-d*.45,0],[.12,-.95-d*.45,0],[0,-1.3-d*.45,0]],d%2?o:c)}let a=new be;a.setAttribute("position",new oe(e,3)),a.setAttribute("c",new oe(n,3)),a.setAttribute("k",new oe(s,1)),this.c=new z,this.m=new Kt(a,new qe({side:Je,uniforms:{time:Yt.time,c:{value:this.c},hor:Yt.hor},vertexShader:"attribute vec3 c; attribute float k; uniform float time; uniform vec3 hor; varying vec3 v; varying float d; void main(){ float t = time * .5 + k * 2.1, a = k * 1.257 + .5; vec3 p = position * 2.6; if (p.y < -2.4) p.x += sin(time * 5. + p.y * 1.6 + k) * .28; float r = sin(t * 1.7) * .45, q = cos(r), s = sin(r); p.xy = vec2(p.x * q - p.y * s, p.x * s + p.y * q); vec3 o = cc + vec3(cos(a) * (70. + k * 9.) + sin(t) * 7., 34. + k * 4. + sin(t * 1.3) * 3.5, sin(a) * (70. + k * 9.) + cos(t * .8) * 5.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec4 m = viewMatrix * vec4(o + right * p.x + vec3(0., p.y, 0.), 1.); v = c; d = clamp(-m.z / 320., 0., .7); gl_Position = projectionMatrix * m; }".replace("uniform vec3 hor;","uniform vec3 cc;"),fragmentShader:`uniform vec3 hor; varying vec3 v; varying float d; void main(){ gl_FragColor = vec4(mix(v, hor, d), 1.);
#include <colorspace_fragment>
}`})),this.m.material.uniforms.cc={value:this.c},delete this.m.material.uniforms.c,this.m.frustumCulled=!1,t.add(this.m)}update(t,e){this.m.visible=Yt.night.value<.3&&!Yt.wet.value;let n=190,s=(Math.floor(t/n)+.5)*n,r=(Math.floor(e/n)+.5)*n;(Math.abs(this.c.x-t)>n*.8||Math.abs(this.c.z-e)>n*.8)&&this.c.set(s,0,r)}};var me=i=>document.querySelector(i),Ry=document.documentElement.dataset.base||"./",Hi=new URLSearchParams(location.search),gf="https://belvoid.com/raipur",On=matchMedia("(pointer: coarse)").matches||Hi.has("touch");On&&document.body.classList.add("touch");var dh={basic:{view:230,tex:0,shadow:0,trees:34,treeNear:32,traffic:9,peds:5,pr:1,rain:200},low:{view:300,tex:128,shadow:0,trees:60,treeNear:45,traffic:14,peds:8,pr:1.25},mid:{view:440,tex:256,shadow:1024,trees:95,treeNear:70,traffic:20,peds:14,lamp:1,pr:1.5,leaf:1,shine:1,detail:1,rain:900,post:On?0:1},high:{view:760,tex:512,shadow:2048,trees:150,treeNear:130,traffic:34,peds:26,lamp:1,pr:On?1.75:2,leaf:1,shine:1,detail:1,rain:1800,post:2}},Oe={get(i,t){try{return JSON.parse(localStorage.getItem("raftaar_"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("raftaar_"+i,JSON.stringify(t))}catch{}}},Em=["high","mid","low","basic"],Vm=i=>Em[Math.min(3,Em.indexOf(i)+1)],wn=dh[Hi.get("q")]?Hi.get("q"):Oe.get("q",null);dh[wn]||(wn=On?"low":"high");Oe.get("run",null)===wn&&!dh[Hi.get("q")]&&(wn=Vm(wn),Oe.set("q",wn)),Hi.has("test")||Oe.set("run",wn);var Dn={...dh[wn]};tn.v=wn==="basic"?2:wn==="low"?1:0;var no=()=>Oe.set("run",null);addEventListener("pagehide",no);document.addEventListener("visibilitychange",()=>{document.hidden&&no()});async function Cy(){let i=me("#bar i"),t=async(r,o,a)=>{for(let l=0;;l++)try{return await e(r,o,a)}catch(c){if(l>3)throw c;await new Promise(h=>setTimeout(h,500*2**l))}},e=async(r,o,a)=>{let l=await fetch(Ry+r);if(!l.ok)throw new Error(r+" "+l.status);let c=r.endsWith("bin")?462e3:585e3,h=l.body?.getReader();if(!h)return l.arrayBuffer();let d=[],f=0;for(;;){let{done:p,value:g}=await h.read();if(p)break;d.push(g),f+=g.length,i.style.width=o+(a-o)*Math.min(1,f/c)+"%"}let u=new Uint8Array(f);f=0;for(let p of d)u.set(p,f),f+=p.length;return u.buffer},[n,s]=await Promise.all([t("map.json",5,45),t("buildings.bin",45,80),document.fonts.load('700 30px "Baloo 2"',"\u0930\u093E\u092F\u092A\u0941\u0930 A").catch(()=>{})]);return i.style.width="88%",await new Promise(r=>setTimeout(r,30)),[JSON.parse(new TextDecoder().decode(n)),s]}var Wm=new Xc,Tm=["\u0938\u094B\u092E\u093E\u0930\u0942","\u092C\u093F\u0938\u093E\u0932\u093F\u0915","\u0926\u0941\u0932\u093E\u0930\u0940","\u092B\u0941\u0932\u0917\u091C\u0930\u093E","\u0930\u092E\u094C\u0924\u0940\u0928","\u0938\u0941\u0915\u093E\u0930\u094B","\u092E\u0902\u0917\u0932\u0942"],hr=new Set(Oe.get("own",["car"])),Ds=Oe.get("cols",{car:"#eceae2"}),pa=Oe.get("ups",{}),En=Oe.get("mine","car"),Nn=null,Xm,lh,ch=new Zc(Wm),ze={a:0,p:.2,d:9},as=null,_i="car",hh,xf,qm,Ym,$m,Zm,Am=0,Rm=-9,mn,Ye,he,Vi,Pt,I,Me,De=Wm,Ge="title",Ve=0,fa=0,cn=0,la=0,lr=1,Is=0,oh=0,io=0;var Y=null,an=null,on=null,_f=0,vi=Oe.get("cash",0),Bn=new Set(Oe.get("found",[])),jr=Oe.get("best",null),cr,ni,Ef,uh,Pn={steer:0,gas:0,brake:0,hand:!1},zn={},ls={},uf={crash(i,t){fa=Math.min(1,i*.06),De.crash(i),t==="cow"?(De.moo(),ge("\u0905\u0930\u0947! \u0917\u090A \u092E\u093E\u0924\u093E \u0939\u0947","Slow down for cows")):t==="vehicle"&&i>5?yf(.22+i*.02):t==="police"&&i>4?yf(.08):t==="gate"?vf():t==="water"&&ge("\u0906\u0918\u0942 \u0924\u0930\u093F\u092F\u093E \u0939\u0947!","Water ahead"),Wy(i),Y?.type==="sawari"&&Y.on&&i>5&&(Y.fare=Math.max(10,Y.fare-5)),Y?.type==="rescue"&&Y.i&&i>4&&(Y.left-=4,ge("\u0927\u0940\u0930\u0947! \u092E\u0930\u0940\u091C \u0939\u0947","-4 s"))},scare(){Math.random()<.5&&Py(["\u090F \u092D\u0907\u092F\u093E!","\u0926\u0947\u0916 \u0915\u0947 \u0917\u093E!","\u0905\u0930\u0947 \u0926\u0926\u093E!","\u0927\u0940\u0930\u0947 \u091A\u0932\u0935!"][Math.random()*4|0])},honk(i,t){t<60&&De.horn(i.t)},siren(){ge("\u092A\u0941\u0932\u093F\u0938 \u092A\u093E\u091B\u0942 \u092A\u0930\u0947 \u0939\u0947!","Lose them or pay the challan")},edge(){I.x<40-Pt.hx?vf():ge("\u0928\u0915\u094D\u0938\u093E \u0938\u093F\u0930\u093E\u0917\u0947","The map ends here")}};function vf(){ge("\u092D\u093F\u0932\u093E\u0908-\u0926\u0941\u0930\u094D\u0917 \u092E \u0924\u093E\u0932\u093E \u0939\u0947","The road to Bhilai and Durg is locked for now",3e3)}var Cm=-99,Im=-99;function Iy(){let i=Pt.sites.gateAt,t=Ln("ghadi").tower;Math.hypot(I.x-i.x,I.z-i.z)<55&&(Ve-Cm>25&&Bn.has("gate")&&(vf(),De.lose()),Cm=Ve),Math.hypot(I.x-t[0],I.z-t[1])<70&&(Ve-Im>90&&De.chime(),Im=Ve)}function yf(i){let t=Math.floor(I.heat);I.heat=Math.min(3,I.heat+i),Math.floor(I.heat)>t&&De.tick()}var Pm;function ge(i,t="",e=2300){let n=me("#toast");n.querySelector("b").textContent=i,n.querySelector("span").textContent=t,n.classList.toggle("mid",e<1e3),n.classList.add("on"),clearTimeout(Pm),Pm=setTimeout(()=>n.classList.remove("on"),On?Math.min(e,1900):e)}var Lm;function Py(i){let t=me("#bubble");t.textContent=i,t.classList.add("on"),clearTimeout(Lm),Lm=setTimeout(()=>t.classList.remove("on"),900)}function Kn(i){vi=Math.max(0,vi+i),Oe.set("cash",vi);let t=me("#cash");t.textContent="\u20B9"+vi.toLocaleString("en-IN"),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}var Qr=me("#mini"),ne=Qr.getContext("2d"),da,ff=On?.18:.36;function Jm(i,t,e={}){let n=o=>(o+Pt.hx)*t,s=o=>(o+Pt.hz)*t;i.fillStyle="#e9dcc2",i.fillRect(0,0,2*Pt.hx*t,2*Pt.hz*t);let r=o=>{i.beginPath();for(let a of o){for(let l=0;l<a.length;l+=2)l?i.lineTo(n(a[l]),s(a[l+1])):i.moveTo(n(a[l]),s(a[l+1]));i.closePath()}i.fill("evenodd")};for(let o of Pt.green)i.fillStyle=["#a9c77c","#d8cf94","#ddd3a6"][o.k],r(o.r);i.fillStyle="#6fb0cf";for(let o of Pt.water)r(o.r);i.strokeStyle="#7b6d60",i.lineWidth=Math.max(1,3*t),i.setLineDash([4,3]);for(let o of Pt.map.rail){i.beginPath();for(let a=0;a<o.length;a+=2)i.lineTo(n(o[a]/5),s(o[a+1]/5));i.stroke()}i.setLineDash([]),i.lineCap=i.lineJoin="round";for(let o of[0,1])for(let a of[5,4,3,2,1,0]){i.beginPath();for(let c of Pt.edges)if(c.k===a){i.moveTo(n(c.x[0]),s(c.z[0]));for(let h=1;h<c.N;h++)i.lineTo(n(c.x[h]),s(c.z[h]))}let l=[12,12,10,8,5,4.4][a]*t;o?(i.strokeStyle=a<=1?"#f2b134":a<=3?"#fff6e0":"#fbf5e8",i.lineWidth=Math.max(a>3?.5:1,l)):(i.strokeStyle="#a08a68",i.lineWidth=Math.max(a>3?.5:1,l)+(a>3?0:1.6)),i.stroke()}}function Ly(){let i=Qr.width,t=I.speed>15?.9:1.25,e=devicePixelRatio>1?1.4:1;ne.save(),ne.clearRect(0,0,i,i),ne.beginPath(),ne.arc(i/2,i/2,i/2,0,7),ne.clip(),ne.fillStyle="#cdbd9b",ne.fillRect(0,0,i,i),ne.translate(i/2,i*.62),ne.rotate(cn+Math.PI);let n=t*e/1.15;if(ne.scale(n,n),ne.drawImage(da,-Pt.hx-I.x,-Pt.hz-I.z,2*Pt.hx,2*Pt.hz),on){ne.strokeStyle="#7a1fd0",ne.lineWidth=7,ne.lineJoin=ne.lineCap="round",ne.beginPath();for(let o of on)ne.lineTo(o[0]-I.x,o[1]-I.z);ne.stroke()}let s=(o,a,l,c)=>{ne.fillStyle=l,ne.strokeStyle="#fff",ne.lineWidth=1.6,ne.beginPath(),ne.arc(o-I.x,a-I.z,c,0,7),ne.fill(),ne.stroke()};for(let o of Pt.places)Math.hypot(o.x-I.x,o.z-I.z)<200&&s(o.x,o.z,Bn.has(o.id)?"#1f8a4d":o.old?"#ffb81c":"#e4572e",5);for(let o of Me.cops)s(o.x,o.z,Math.floor(Ve*5)%2?"#e02020":"#2050e0",5);ne.restore(),ne.save();let r=ur();if(r){let o=r.x-I.x,a=r.z-I.z,l=cn+Math.PI,c=Math.cos(l),h=Math.sin(l),d=(o*c-a*h)*n,f=(o*h+a*c)*n+i*.12,u=Math.hypot(d,f),p=i/2-9;u>p&&(d*=p/u,f*=p/u),ne.fillStyle="#7a1fd0",ne.strokeStyle="#fff",ne.lineWidth=2.5,ne.beginPath(),ne.arc(i/2+d,i/2+f,7,0,7),ne.fill(),ne.stroke()}ne.translate(i/2,i*.62),ne.rotate(-(I.h-cn)),ne.fillStyle="#c1121f",ne.strokeStyle="#fff",ne.lineWidth=2,ne.beginPath(),ne.moveTo(0,-10),ne.lineTo(7,8),ne.lineTo(0,4),ne.lineTo(-7,8),ne.closePath(),ne.fill(),ne.stroke(),ne.restore()}var ur=()=>Y?Y.stops[Y.i]:an;function Ns(){let i=ur();on=i?Me.route(I.x,I.z,i.x,i.z,I.y):null,_f=1.5}var yi=i=>{let t=Pt.nearest(i.rx??i.x,i.rz??i.z,80,i.id&&i.id!=="gol"?4:9)||Pt.nearest(i.x,i.z,200);return{x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz,name:i.hi||"",en:i.en||"",w:t.e.w}},Ln=i=>Pt.places.find(t=>t.id===i);function Dy(){let i=Y&&(Y.type==="sawari"&&!Y.on||Y.type==="rescue"&&!Y.i||Y.type==="poha")?Y.stops[Y.i]:null;if(I.guest&&(I.guest.visible=Y?.type==="sawari"&&!!Y.on),!i){Me.hail=null;return}if(Me.hail?.g!==i){let e=Pt.nearest(i.x,i.z,30,5)||{dx:0,dz:1,e:{w:5}},n=(e.e.w||5)/2+.7,s=1;Pt.hit(i.x+e.dz*n,i.z-e.dx*n,.4)&&(s=-1),Me.hail={g:i,k:Y.i%3,c:["#e8b53a","#d9482b","#c04a8a"][Y.i%3],ph:0,sv:0,jump:0,x:i.x+e.dz*n*s,z:i.z-e.dx*n*s,h:0}}let t=Me.hail;t.h=Math.atan2(I.x-t.x,I.z-t.z)}function Mf(i,t){let e=null;for(let n=0;n<9;n++){let s=Km(I,i,t);if(s.len=Gi(I,s),(!e||s.len<e.len)&&(e=s),s.len>60&&s.len<260)break}return e}function Km(i,t,e){for(let n=0;n<60;n++){let s=Math.random()*6.283,r=t+Math.random()*(e-t),o=Pt.nearest(i.x+Math.sin(s)*r,i.z+Math.cos(s)*r,40,5);if(o&&!o.e.br&&o.e.w>4.5&&o.e.len>20)return{x:o.x,z:o.z,name:o.e.n||"",en:"",w:o.e.w}}return yi(Ln("gol"))}function Ny(i){if(i.id!=="gol"&&i.id!=="jai")return yi(i);let t=null;for(let r of Pt.edges)if(!r.br&&r.len>45)for(let o of[0,1]){if(o&&r.o)continue;let a=o?0:r.N-1,l=Math.hypot(r.x[a]-i.x,r.z[a]-i.z);l<(i.id==="gol"?26:19)&&(!t||r.k*100+l<t[0])&&(t=[r.k*100+l,r,o])}if(!t)return yi(i);let[,e,n]=t,s=Me.path(e,n?-1:1,e.len-34,0);return{x:s[0],z:s[1],e,dx:s[2],dz:s[3],w:e.w}}function ki(i,t,e){let n=i.id?Ny(i):i,s=n.e,r=s.o?0:s.w/4,o=Math.atan2(n.dx,n.dz);I.enter(t||(I.onFoot?En:I.type),e||(I.onFoot?Ds[En]:I.col),n.x+n.dz*r,n.z-n.dx*r,o,0),I.heat=0,Me.cops.length=0,Me.a.length=0,Me.peds.length=0,Me.fresh=Dn.traffic,cn=o;for(let a=0;a<40&&Pt.update(I.x,I.z,4);a++);}var Gi=(i,t)=>{let e=Me.route(i.x,i.z,t.x,t.z),n=0;if(e)for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n||Math.hypot(i.x-t.x,i.z-t.z)*1.4},df={poha:()=>{ki(Ln("gol"),"bike","#e07b1a");let i=I,t=[];for(let e=0;e<5;e++){let n=null,s=1e9;for(let r=0;r<7&&s>750;r++){let o=Km(i,200,440),a=Gi(i,o);a<s&&(n=o,s=a)}t.push(n),i=n}Y={type:"poha",stops:t,i:0,left:14+Gi(I,t[0])/7.5,sum:0,r:8,stop:4},ge("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, 5 \u0918\u0930!","Deliver before it gets cold")},race:()=>{ki(Ln("jai"),...pf("car","#c5342b")),Y={type:"race",stops:["ghadi","gandhi","marine"].map(i=>yi(Ln(i))),i:0,t:0,r:16,go:3},ge("\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935","As fast as you can",3200)},sawari:()=>{ki(Ln("station"),"auto","#1f7a3d"),Y={type:"sawari",stops:[Mf(60,170)],i:0,n:0,sum:0,left:70,r:8,stop:3.5,on:!1},ge("\u0938\u0935\u093E\u0930\u0940 \u092C\u0907\u0920\u093E\u0930\u0935","Pick up the passenger")},daily:()=>{let i=Uy(),t=pn(i.n*7919),e=Pt.places.filter(s=>!s.kind&&!["tanki","gudi"].includes(s.id)),n=[e[t()*e.length|0]];for(;n.length<4;){let s=n[n.length-1],r=e.filter(o=>{let a=Math.hypot(o.x-s.x,o.z-s.z);return!n.includes(o)&&a>450&&a<1700});if(!r.length)break;n.push(r[t()*r.length|0])}ki(n[0],...pf("car","#2f5f9e")),Y={type:"race",day:i.k,from:n[0].hi,stops:n.slice(1).map(yi),i:0,t:0,r:16,go:3},ge("\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C",n.map(s=>s.en).join(" \u2192 "),4200)},rescue:()=>{let i=Pt.places.filter(s=>{let r=Math.hypot(s.x-Ln("mekahara").x,s.z-Ln("mekahara").z);return r>900&&r<3200&&s.id!=="gate"}),t=i[Math.random()*i.length|0];ki(t,"ambulance","#f7f7f5");let e=Mf(150,420),n=yi(Ln("mekahara"));n.name="\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",Y={type:"rescue",stops:[e,n],i:0,left:12+Gi(I,e)/11,r:8,stop:4,sum:0},ge("\u092E\u0930\u0940\u091C \u0932\u093E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935","Fetch the patient, then Ambedkar Hospital",3600)},bus:()=>{let i=["station","fafadih","sharda","jai","ghadi","oxy","gandhi","marine"];ki(Ln("station"),"bus","#2f8fc4"),Y={type:"bus",stops:i.slice(1).map(t=>yi(Ln(t))),i:0,sum:0,n:6,left:40,r:13,stop:3},Y.left+=Gi(I,Y.stops[0])/8,ge("\u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u093E\u0932\u0942!","Stop at every board, station to Marine Drive",3600)},chase:()=>{let i=Pt.places.filter(e=>e.e.k<4&&e.id!=="gate"),t=i[Math.random()*i.length|0];ki(t,...pf("car","#1f2a36")),I.heat=2,Y={type:"chase",stops:[],i:0,t:0,sum:0},ge("\u092A\u0941\u0932\u093F\u0938 \u0932\u0947 \u092D\u093E\u0917\u0935!","Stay free for 90 seconds",3400)}},pf=(i,t)=>["bus","truck","auto"].includes(En)?[i,t]:[En,Ds[En]||Ae[En].cols[0]],Uy=()=>{let i=new Date(Date.now()+198e5);return{n:Math.floor(i/864e5),k:i.toISOString().slice(0,10)}},nh=Oe.get("coach",0),rs=0,Ps=(i,t,e)=>{let n=me("#coach");n.dataset.k!==i&&(n.dataset.k=i,n.hidden=!i,n.querySelector("b").textContent=i,n.querySelector("span").textContent=t||"",document.querySelectorAll(".pulse").forEach(s=>s.classList.remove("pulse")),e&&me(e).classList.add("pulse"))};function jm(){let i=Pt.places.filter(t=>!Bn.has(t.id)&&!t.tag).map(t=>({p:t,d:Math.hypot(t.rx-I.x,t.rz-I.z)})).filter(t=>t.d>60).sort((t,e)=>t.d-e.d).slice(0,4).map(t=>({p:t.p,d:Gi(I,yi(t.p))})).sort((t,e)=>t.d-e.d)[0];return i?(an={...yi(i.p),auto:1},Ns(),`${i.p.en}, ${i.d<950?Math.round(i.d/10)*10+" m":(i.d/1e3).toFixed(1)+" km"}`):""}function Fy(i){if(Y||I.onFoot){Ps("");return}if(rs+=i,nh===0)Ps(On?"\u0930\u0947\u0938 \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935":"W \u0932\u093E \u0926\u092C\u093E \u0915\u0947 \u0930\u0916\u0935",On?"Hold the green button to drive":"Hold W or the up arrow to drive","#right .go"),I.speed>6&&(nh=1,rs=0);else if(nh===1){if(Ps(On?"\u092A\u093F\u0902\u092F\u0930 \u0917\u094B\u0932\u093E \u0932\u093E \u0916\u093F\u0938\u0915\u093E\u0935\u0935":"A \u0905\u0909 D \u0932\u0947 \u092E\u094B\u0921\u093C\u0935",On?"Slide the yellow circle to steer":"Steer with A and D or the arrows","#steer"),Math.abs(Pn.steer)<.25&&(rs-=i*.8),rs>.7){nh=2,rs=0;let t=jm();Ps("\u0924\u0940\u0930 \u0915\u0947 \u092A\u093E\u091B\u0942 \u091A\u0932\u0935","Next: "+t),Oe.set("coach",2)}}else rs>(On?3.2:5)&&Ps("")}function zy(){if(!(Y||!an?.auto))if(an=null,on=null,Bn.size<6){let i=jm();i&&setTimeout(()=>{!Y&&an?.auto&&(Ps("\u0905\u092C \u0907\u0939\u093E\u0901 \u091A\u0932\u0935",i),rs=0)},3300)}else setTimeout(()=>{Y||(Ps("\u0905\u092C \u0924\u094B\u0930 \u092E\u0928!","Go anywhere, or pick a job from the menu","#tools [data-do=menu]"),rs=0)},3300)}var Qm=0;function xa(i){Ps(""),rs=0,Qm=df[i]?Ve:-9,Tf.text="",Sn(),Ge="play",document.body.classList.add("play"),De.start(),an=null,Y=null,df[i]&&df[i](),Ns(),so()}function Cs(i,t,e,n){De[i?"win":"lose"]();let s=Y;Y=null,on=null,an=null,Ge="over",me("#end h2").textContent=t,me("#end p").textContent=e,me("#end .again").dataset.job=s.type,Tf.text=n,Sn("end"),so()}var ss=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`;function Oy(i){if(!Y){an&&!an.auto&&Math.hypot(I.x-an.x,I.z-an.z)<18&&(ge("\u092A\u0939\u0941\u0901\u091A \u0917\u0947\u0935!",an.en||""),an=null,on=null,De.win());return}if(Y.type==="chase"){Y.t+=i,I.heat=Math.max(I.heat,Y.t>45?3:2),Y.t>=90&&(I.heat=0,Kn(700),Cs(!0,"\u092C\u093E\u0901\u091A \u0917\u0947\u0935!","90 s, \u0907\u0928\u093E\u092E \u20B9700","\u0930\u0907\u092A\u0941\u0930 \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 90 \u0938\u0947\u0915\u0902\u0921 \u092C\u093E\u0901\u091A \u0915\u0947 \u092D\u093E\u0917 \u0917\u0947\u0902\u0935!"));return}let t=Y.stops[Y.i],e=Math.hypot(I.x-t.x,I.z-t.z),n=e<Y.r+t.w*.3&&(!Y.stop||I.speed<Y.stop);if(Y.type==="race"){if(Y.go>0){let s=Math.ceil(Y.go);Y.go-=i,I.vx=I.vz=0,Math.ceil(Y.go)!==s&&(Y.go>0?(ge(String(s-1),"",700),De.tick()):(ge("\u091A\u0932\u0935!","",900),De.win()));return}if(Y.t+=i,n){if(Y.i++,De.win(),Y.i>=Y.stops.length&&Y.day){let s=Y.t,r=Oe.get("day",{}),o=r.k!==Y.day||s<r.t,a=o?s:r.t,l=o?500:200;return o&&Oe.set("day",{k:Y.day,t:s}),Kn(l),Cs(!0,"\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${ss(s)}, \u0907\u0928\u093E\u092E \u20B9${l}. Today's best: ${ss(a)}`,`\u0906\u091C \u0915\u0947 \u0930\u0907\u092A\u0941\u0930 \u0926\u0909\u0921\u093C: ${Y.from} \u0932\u0947 ${t.name}, ${ss(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}if(Y.i>=Y.stops.length){let s=Y.t,r=!jr||s<jr;r&&(jr=s,Oe.set("best",s));let o=s<150?1e3:s<200?600:300;return Kn(o),Cs(!0,r?"\u0928\u0935\u093E \u0930\u093F\u0915\u0949\u0930\u094D\u0921!":"\u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${ss(s)}, \u0907\u0928\u093E\u092E \u20B9${o}. Best: ${ss(jr)}`,`\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, ${ss(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}ge(t.name,`${Y.i}/${Y.stops.length}  ${ss(Y.t)}`),Ns()}return}if(Y.left-=i,Y.left<=0)return Cs(Y.sum>0,"\u0938\u092E\u0947 \u0938\u093F\u0930\u093E\u0917\u0947!",Y.type==="rescue"?"\u092B\u0947\u0930 \u0915\u094B\u0938\u093F\u0938 \u0915\u0930\u0935":Y.type==="bus"?`${Y.i} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`:Y.type==="poha"?`${Y.i}/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`:`${Y.n} \u0938\u0935\u093E\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,Y.type==="rescue"?"":Y.type==="bus"?`\u0930\u0907\u092A\u0941\u0930 \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:Y.type==="poha"?`\u0930\u0907\u092A\u0941\u0930 \u092E ${Y.i} \u0918\u0930 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:`\u0930\u0907\u092A\u0941\u0930 \u092E \u0911\u091F\u094B \u091A\u0932\u093E\u090F\u0902\u0935, ${Y.n} \u0938\u0935\u093E\u0930\u0940, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);if(n){if(De.win(),Y.type==="rescue"){if(!Y.i)return Y.i=1,Y.left+=8+Gi(I,Y.stops[1])/12,ge("\u0905\u092C \u0905\u0938\u094D\u092A\u0924\u093E\u0932!","Gently: every crash costs time",2600),Ns();let s=300+Math.round(Y.left)*8;return Kn(s),Cs(!0,"\u092E\u0930\u0940\u091C \u092C\u093E\u0901\u091A \u0917\u0947!",`\u0915\u092E\u093E\u0908 \u20B9${s}`,"\u0930\u0907\u092A\u0941\u0930 \u092E \u090F\u092E\u094D\u092C\u0941\u0932\u0947\u0902\u0938 \u091A\u0932\u093E\u0915\u0947 \u092E\u0930\u0940\u091C \u0932\u093E \u091F\u0947\u092E \u092E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935!")}if(Y.type==="bus"){let s=Math.min(Y.n,1+Math.random()*6|0),r=2+Math.random()*8|0,o=s*10+40;return Y.sum+=o,Kn(o),Y.i++,Y.i>=Y.stops.length?Cs(!0,"\u092C\u0938 \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`${Y.stops.length} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,`\u0930\u0907\u092A\u0941\u0930 \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u091F\u0947\u0938\u0928 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`):(Y.n+=r-s,Y.left=Math.min(Y.left,45)+8+Gi(I,Y.stops[Y.i])/8,ge(t.name,`-${s} +${r}, \u20B9${o}`),Ns())}if(Y.type==="poha"){let s=60+Math.round(Y.left)*4;if(Y.sum+=s,Kn(s),Y.i++,Y.i>=5)return Cs(!0,"\u091C\u092E\u094D\u092E\u094B \u092B\u0930\u093E \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`5/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Y.sum}`,`\u0930\u0907\u092A\u0941\u0930 \u092E 5 \u0918\u0930 \u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Y.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);Y.left+=6+Gi(I,Y.stops[Y.i])/8.5,ge(`\u0921\u093F\u0932\u0940\u0935\u0930\u0940 ${Y.i}/5`,`+\u20B9${s}`)}else if(Y.on)Y.n++,Y.sum+=Y.fare,Kn(Y.fare),ge(`\u092D\u093E\u0921\u093C\u093E \u20B9${Y.fare}`,`${Y.n} \u0938\u0935\u093E\u0930\u0940 \u0939\u094B\u0917\u0947`),Y.on=!1,Y.stops=[Mf(70,200)],Y.i=0,Y.left+=8+Y.stops[0].len/8;else{let s=Pt.places.filter(l=>{let c=Math.hypot(l.x-I.x,l.z-I.z);return c>350&&c<1500&&l.id!=="gate"}),r=s[Math.random()*s.length|0]||Ln("jai"),o=yi(r),a=Gi(I,o);Y.on=!0,Y.stops=[o],Y.i=0,Y.fare=Math.round(20+a*.06),Y.left+=a/8.5+4,Y.who=Tm[Math.random()*Tm.length|0],ge(`${Y.who}: ${r.hi} \u091A\u0932\u0935!`,`${r.en}, fare \u20B9${Y.fare}`,3e3)}Ns()}}function By(){for(let i of Pt.places)if(!Bn.has(i.id)&&Math.min(Math.hypot(i.x-I.x,i.z-I.z),Math.hypot(i.rx-I.x,i.rz-I.z))<(i.old?20:i.kind==="big"?36:i.kind?16:34)){Bn.add(i.id),Oe.set("found",[...Bn]);let t=i.old?100:50;Kn(t),De.win(),ge(i.hi,i.old?`\u092A\u0941\u0930\u093E\u0928\u093E \u0926\u0941\u0915\u093E\u0928, ${i.old}. ${i.en}, +\u20B9${t}`:`${i.en}: ${Bn.size}/${Pt.places.length} \u091C\u0917\u093E \u092E\u093F\u0932\u093F\u0938, +\u20B9${t}`,3200),so(),Bn.size===Pt.places.length&&ge("\u092A\u0942\u0930\u093E \u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E \u0921\u093E\u0930\u0947\u0935!",`All ${Pt.places.length} places found`,5e3),an?.auto&&(an.en===i.en||Math.hypot(I.x-an.x,I.z-an.z)<60)&&zy();break}}function Sn(i){as==="garage"&&i!=="garage"&&(I.setVehicle(Ls[0],Ls[1]),I.root.visible=!Ls[2],I.man.visible=Ls[2]),i==="garage"&&(Ls=[I.type,I.col,I.onFoot],I.root.visible=!0),as=i,document.body.classList.toggle("photo",i==="photo"||i==="garage"),document.querySelectorAll(".panel").forEach(t=>{t.hidden=t.id!==i}),document.body.classList.toggle("paneled",!!i),!i&&Ge!=="title"?Ge="play":i&&Ge==="play"&&i!=="title"&&(Ge="pause")}var Ls,ma={car:0,cycle:200,bike:800,auto:1200,jeep:2500,suv:3e3,bus:5e3,truck:6e3},ky={car:"\u0915\u093E\u0930",cycle:"\u0938\u093E\u0907\u0915\u093F\u0932",jeep:"\u091C\u0940\u092A",bike:"\u092B\u091F\u092B\u091F\u0940",auto:"\u0911\u091F\u094B",suv:"\u092C\u0921\u093C\u0947 \u0917\u093E\u0921\u093C\u0940",bus:"\u092C\u0938",truck:"\u091F\u094D\u0930\u0915"},Dm=Object.fromEntries(Object.entries(Ae).map(([i,t])=>[i,{top:t.top,acc:t.acc}])),bf=()=>{for(let i in ma){let t=hr.has(i)&&pa[i]||0;Ae[i].top=Dm[i].top*(1+t*.06),Ae[i].acc=Dm[i].acc*(1+t*.1)}};bf();function to(i=En){_i=i;let t=hr.has(i),e=Ds[i]||Ae[i].cols[0],n=pa[i]||0,s=me("#gar");I.setVehicle(i,e);let r=o=>{let a=document.createElement("div");return a.innerHTML=o,a};s.replaceChildren(r(`<div class="tabs">${Object.keys(ma).map(o=>`<button data-do="gt" data-v="${o}" class="${o===i?"sel":""}">${ky[o]}${hr.has(o)?"":`<small>\u20B9${ma[o].toLocaleString("en-IN")}</small>`}</button>`).join("")}</div>`),r(`<div class="sw">${Ae[i].cols.concat(["#c21f7a","#0f8f86","#f2c313"]).filter((o,a,l)=>l.indexOf(o)===a).map(o=>`<button data-do="gc" data-v="${o}" aria-label="\u0930\u0902\u0917 ${o}" style="background:${o}" class="${o===e?"sel":""}"></button>`).join("")}</div>`),r(`<p class="fine">Top speed ${Math.round(Ae[i].top*3.6)} km/h. \u0907\u0902\u091C\u0928 ${n}/3. \u0924\u094B\u0930 \u0924\u0940\u0930 \u20B9${vi.toLocaleString("en-IN")}</p>`),r(t?`<div class="two"><button data-do="gu" ${n>2?"disabled":""}>${n>2?"\u0907\u0902\u091C\u0928 \u092A\u0942\u0930\u093E":`\u0907\u0902\u091C\u0928 \u092C\u0922\u093C\u093E\u0935\u0935 \u20B9${600*(n+1)}`}</button><button class="main" data-do="gs">\u090F\u0932\u093E \u091A\u0932\u093E\u0935\u0935</button></div>`:`<button class="main" data-do="gb">\u092C\u093F\u0938\u093E\u0935\u0935 \u20B9${ma[i].toLocaleString("en-IN")}</button>`))}var Nm=i=>vi<i?(ge("\u092A\u0907\u0938\u093E \u0915\u092E\u0924\u0940 \u0939\u0947",`\u20B9${i-vi} more needed`),!1):(Kn(-i),De.win(),!0),Um={gt:i=>to(i),gc:i=>{Ds[_i]=i,hr.has(_i)&&Oe.set("cols",Ds),to(_i)},gb:()=>{Nm(ma[_i])&&(hr.add(_i),Oe.set("own",[...hr]),Oe.set("cols",Ds),bf(),to(_i))},gu:()=>{let i=pa[_i]||0;i<3&&Nm(600*(i+1))&&(pa[_i]=i+1,Oe.set("ups",pa),bf(),to(_i))},gs:()=>{En=_i,Oe.set("mine",En),Ls=[En,Ds[En]||Ae[En].cols[0],!1];let i=I.onFoot,t=I.x,e=I.z,n=I.h,s=I.y;Sn(),(i||Ge==="play")&&I.enter(Ls[0],Ls[1],t,e,n,s),document.body.classList.contains("play")||xa("free")}};async function Hy(){Af();let i=me("#view"),t=Math.min(1,1600/Math.max(i.width,i.height)),e=document.createElement("canvas");e.width=i.width*t,e.height=i.height*t;let n=e.getContext("2d");n.drawImage(i,0,0,e.width,e.height);let s=Math.min(e.width,e.height*1.2)/100,r=13*s;n.fillStyle="#c1272d",n.fillRect(0,e.height-r,e.width,r),n.fillStyle="#fff",n.textBaseline="middle",n.font=`700 ${8*s}px ${rn}`,n.fillText("\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E",4*s,e.height-r*.47),n.textAlign="right",n.font=`600 ${4.4*s}px ${rn}`,n.fillText(gf.replace("https://",""),e.width-4*s,e.height-r*.47),n.font=`600 ${2.2*s}px ${rn}`,n.fillStyle="#ffffffc8",n.fillText("Map \xA9 OpenStreetMap contributors",e.width-2*s,e.height-r-2.4*s);let o=await new Promise(c=>e.toBlob(c,"image/jpeg",.9)),a=new File([o],"raipuriha.jpg",{type:"image/jpeg"});if(De.tick(),On&&navigator.canShare?.({files:[a]}))try{await navigator.share({files:[a],text:`\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: ${gf}`});return}catch(c){if(c.name==="AbortError")return}let l=document.createElement("a");l.href=URL.createObjectURL(o),l.download=a.name,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),ge("\u092B\u094B\u091F\u094B \u092C\u0928 \u0917\u0947!","Saved to your downloads")}var Tf={text:""};function t0(){return`${Tf.text||`\u0930\u0907\u092A\u0941\u0930 \u092E ${Bn.size}/${Pt.places.length} \u091C\u0917\u093E \u0916\u094B\u091C \u0921\u093E\u0930\u0947\u0902\u0935, \u20B9${vi} \u0915\u092E\u093E\u090F\u0902\u0935!`}
\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: \u0905\u092A\u0928 \u0930\u0907\u092A\u0941\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u091A\u0932\u093E\u0935\u0935, \u092B\u094D\u0930\u0940 \u092E: ${gf}`}function eo(){let i=me("#mapbox"),t=me("#mapc"),e=Math.max((i.clientHeight||innerHeight*.6)/(2*Pt.hz),i.clientWidth/(2*Pt.hx),.15),n=2*Pt.hz*e,s=Math.min(2,devicePixelRatio||1);t.width=2*Pt.hx*e*s,t.height=n*s,t.style.width=2*Pt.hx*e+"px",t.style.height=n+"px";let r=t.getContext("2d");r.scale(s,s),Jm(r,e);let o=h=>(h+Pt.hx)*e,a=h=>(h+Pt.hz)*e,l=ur()&&Me.route(I.x,I.z,ur().x,ur().z);if(l){r.strokeStyle="#7a1fd0",r.lineWidth=4,r.beginPath();for(let h of l)r.lineTo(o(h[0]),a(h[1]));r.stroke()}r.textAlign="center",r.lineJoin="round";let c=[];for(let h of Pt.places){r.fillStyle=Bn.has(h.id)?"#1f8a4d":h.old?"#ffb81c":"#e4572e",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.arc(o(h.x),a(h.z),5,0,7),r.fill(),r.stroke(),h.id==="gate"&&(r.fillStyle="#2b1a10",r.fillRect(o(h.x)-9,a(h.z)-6,18,14),r.strokeStyle="#2b1a10",r.lineWidth=3,r.beginPath(),r.arc(o(h.x),a(h.z)-6,6,Math.PI,0),r.stroke()),r.font=`700 13px ${rn}`;let d=r.measureText(h.hi).width,f=[[0,-9],[0,19],[d/2+9,5],[-d/2-9,5],[0,-23],[0,32]].map(([g,m])=>[o(h.x)+g,a(h.z)+m]).find(([g,m])=>!c.some(x=>Math.abs(x[0]-g)<(x[2]+d)/2+3&&Math.abs(x[1]-m)<14));if(!f)continue;let[u,p]=f;c.push([u,p,d]),r.lineWidth=4,r.strokeStyle="#fffaf0",r.strokeText(h.hi,u,p),r.fillStyle="#2b1a10",r.fillText(h.hi,u,p)}r.save(),r.translate(o(I.x),a(I.z)),r.rotate(Math.PI-I.h),r.fillStyle="#c1121f",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-12),r.lineTo(8,9),r.lineTo(0,5),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore(),i.scrollLeft=o(I.x)-i.clientWidth/2,i.scrollTop=a(I.z)-i.clientHeight/2,me("#mapgo").hidden=!0,t.onclick=h=>{let d=t.getBoundingClientRect(),f=(h.clientX-d.left)/e-Pt.hx,u=(h.clientY-d.top)/e-Pt.hz,p=Pt.places.find(x=>Math.hypot(x.x-f,x.z-u)*e<20),g=p||Pt.nearest(f,u,160,5);if(!g)return;let m=p?yi(p):{x:g.x,z:g.z,e:g.e,dx:g.dx,dz:g.dz,w:g.e.w,name:g.e.n,en:g.e.n};eo.t=m,me("#mapgo").hidden=!1,me("#mapgo b").textContent=p?p.hi:g.e.n||"\u090F \u0938\u0921\u093C\u0915"}}document.addEventListener("click",i=>{let t=i.target.closest("[data-do]");if(!t)return;let e=t.dataset.do;if(De.start(),e==="job")Gm(),xa(t.dataset.job);else if(e==="free")Gm(),xa("free");else if(e==="menu")Y=null,on=null,Sn("menu"),so();else if(e==="close")Ge==="over"&&(Ge="pause"),Sn();else if(e==="map")Sn("map"),eo();else if(e==="time"){let n=(Rs.indexOf(Vi.name)+1)%Rs.length;ga(Rs[n])}else e==="cam"?io=(io+1)%3:e==="horn"?e0():e==="exit"?n0():e==="mute"?(De.mute(De.on),t.classList.toggle("off",!De.on)):Um[e]?Um[e](t.dataset.v):e==="garage"?(Y=null,on=null,Sn("garage"),to(I.onFoot||!hr.has(I.type)?En:I.type)):e==="photo"?(ze={a:I.h+2.5,p:.16,d:I.onFoot?4:I.S.cd*1.15},Sn("photo")):e==="snap"?Hy():e==="radio"?document.querySelectorAll("[data-do=radio]").forEach(n=>n.classList.toggle("sel",ch.toggle()||ch.on)):e==="gps"?(Y=null,an=eo.t,Sn(),Ns()):e==="jump"?(Y=null,an=null,on=null,ki(eo.t),Sn()):e==="copy"?navigator.clipboard?.writeText(t0()).then(()=>ge("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947","Paste it anywhere")).catch(()=>{}):e==="q"?(Oe.set("q",t.dataset.q),no(),location.reload()):e==="reload"&&(no(),location.reload())});document.querySelectorAll(".wa").forEach(i=>i.addEventListener("click",()=>{i.href="https://wa.me/?text="+encodeURIComponent(t0())}));function e0(){De.horn(I.type);for(let i of Me.peds)Math.hypot(i.x-I.x,i.z-I.z)<14&&i.jump<=0&&(i.v=2.6)}function n0(){if(I.onFoot){let i=null,t=(e,n)=>{e<4.6&&(!i||e<i[0])&&(i=[e,n])};I.left&&t(Math.hypot(I.left.x-I.x,I.left.z-I.z)-1,()=>I.enter(I.left.t,I.left.c,I.left.x,I.left.z,I.left.h,I.left.y));for(let e of Me.a)t(Math.hypot(e.x-I.x,e.z-I.z)-1,()=>{Me.a.splice(Me.a.indexOf(e),1),I.enter(e.t,e.c,e.x,e.z,e.h,e.y),yf(.3)});for(let e of Pt.chunks.values())if(Math.hypot(e.cx-I.x,e.cz-I.z)<190)for(let n of e.items)Ae[n.t]&&!n.gone&&t(Math.hypot(n.x-I.x,n.z-I.z),()=>{n.gone=!0;let s=n.solid;s&&(s[2]=-9),I.enter(n.t,n.c,n.x,n.z,n.a,0)});i?(i[1](),ge(Ae[I.type].n,""),I.left&&(I.left=null)):ge("\u0924\u0940\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u0928\u0907 \u0939\u0947","Walk up to any vehicle")}else I.speed<5?(I.exit(),ge("\u0930\u0947\u0902\u0917\u0924 \u091A\u0932\u0935","Walk up to any vehicle to take it")):ge("\u092A\u0939\u093F\u0932\u0940 \u0930\u0941\u0915\u0935","Stop first")}var os;function ga(i){Dn.lamp&&!os&&(os=new Wo(16769712,0,48,.62,.7,1.1),Ye.add(os,os.target)),os&&(os.intensity=i==="night"?46:0);let t=Vi.set(i,Pt);Vi.env&&(I.mat.envMap=Vi.env,I.mat.needsUpdate=!0),Pt.waterLite&&Pt.waterLite.color.set(i==="night"?"#14263a":i==="rain"?"#5b757c":"#3f7f8c"),(Ge==="play"||as==="photo")&&ge(t,""),wf=0}addEventListener("keydown",i=>{if(i.repeat)return;let t=i.code;zn[t]=1,Ge==="play"?(t==="KeyH"&&e0(),(t==="KeyF"||t==="Enter")&&n0(),t==="KeyC"&&(io=(io+1)%3),t==="KeyT"&&ga(Rs[(Rs.indexOf(Vi.name)+1)%Rs.length]),t==="KeyM"&&(Sn("map"),eo()),(t==="Escape"||t==="KeyP")&&Sn("menu"),/Arrow|Space/.test(t)&&i.preventDefault()):(t==="Escape"||t==="KeyM")&&Ge==="pause"&&Sn(),t==="KeyN"&&ch.toggle(),t==="KeyG"&&Ge==="play"&&(ze={a:I.h+2.5,p:.16,d:I.onFoot?4:I.S.cd*1.15},Sn("photo"))});addEventListener("keyup",i=>{delete zn[i.code]});addEventListener("blur",()=>{for(let i in zn)delete zn[i];for(let i in ls)ls[i]=0});document.querySelectorAll("[data-hold]").forEach(i=>{let t=i.dataset.hold,e=n=>s=>{if(s.preventDefault(),ls[t]=n,i.classList.toggle("dn",!!n),n&&i.setPointerCapture)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0))});{let i=me("#steer"),t=i.querySelector("i"),e=null,n=r=>{let o=i.getBoundingClientRect(),a=Le(((r.clientX-o.left)/o.width-.5)*2.5,-1,1);ls.st=-Math.sign(a)*Math.abs(a)**1.25,t.style.transform=`translateX(${a*o.width*.32}px)`},s=()=>{e=null,ls.st=0,t.style.transform=""};i.addEventListener("pointerdown",r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}n(r)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&n(r)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,s)}{let i=me("#view"),t=new Map,e=n=>{let s=t.get(n.pointerId);if(!(!s||as!=="photo")){if(t.size>1){let r=[...t].find(([l])=>l!==n.pointerId)[1],o=Math.hypot(s[0]-r[0],s[1]-r[1]),a=Math.hypot(n.clientX-r[0],n.clientY-r[1]);ze.d=Le(ze.d*o/(a||1),2.5,40)}else ze.a-=(n.clientX-s[0])*.007,ze.p=Le(ze.p+(n.clientY-s[1])*.005,-.05,1.3);s[0]=n.clientX,s[1]=n.clientY}};i.addEventListener("pointerdown",n=>t.set(n.pointerId,[n.clientX,n.clientY])),addEventListener("pointermove",e);for(let n of["pointerup","pointercancel"])addEventListener(n,s=>t.delete(s.pointerId));addEventListener("wheel",n=>{as==="photo"&&(ze.d=Le(ze.d*(1+n.deltaY*.001),2.5,40))},{passive:!0})}{let i=me("#view"),t=null,e=0;i.addEventListener("pointerdown",n=>{t=n.pointerId,e=n.clientX}),addEventListener("pointermove",n=>{n.pointerId===t&&(Is-=(n.clientX-e)*.006,e=n.clientX,oh=1.6)}),addEventListener("pointerup",n=>{n.pointerId===t&&(t=null)})}document.addEventListener("contextmenu",i=>{Ge==="play"&&i.preventDefault()});function Gy(){let i=zn.ArrowLeft||zn.KeyA,t=zn.ArrowRight||zn.KeyD,e=(i?1:0)-(t?1:0)||ls.st||0,n=navigator.getGamepads?.()[0];Pn.gas=zn.ArrowUp||zn.KeyW||ls.gas?1:0,Pn.brake=zn.ArrowDown||zn.KeyS||ls.brake?1:0,Pn.hand=!!(zn.Space||ls.hand),n&&(Math.abs(n.axes[0])>.12&&(e=-n.axes[0]),Pn.gas=Math.max(Pn.gas,n.buttons[7]?.value||0),Pn.brake=Math.max(Pn.brake,n.buttons[6]?.value||0),Pn.hand||=!!n.buttons[0]?.pressed),Pn.steer=e}function Vy(){let i=(e,n,s,r)=>{let o=new be;o.setAttribute("position",new Ue(new Float32Array(e*3).fill(-99),3));let a=document.createElement("canvas");a.width=a.height=32;let l=a.getContext("2d"),c=l.createRadialGradient(16,16,0,16,16,16);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,32);let h=new Ys(o,new gs({map:new Li(a),color:n,size:s,transparent:!0,depthWrite:!1,opacity:r?1:.34,blending:r?di:bs}));return h.frustumCulled=!1,Ye.add(h),{p:h,n:e,i:0,v:new Float32Array(e*3),life:new Float32Array(e),up:r?-12:1.2}};Ef=i(40,16760928,.28,!0),uh=i(70,14207150,2.4,!1),cr=new Kt(new Po(1,1,1,28,1,!0).translate(0,.5,0),new qe({transparent:!0,depthWrite:!1,side:Je,blending:di,uniforms:{time:Yt.time},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float time; varying vec2 u; void main(){ float a = pow(1. - u.y, 2.2) * (.55 + .25 * sin(u.y * 26. - time * 6.)); gl_FragColor = vec4(1., .62, .08, a * .8); }"})),cr.visible=!1,cr.renderOrder=3,Ye.add(cr);let t=new xs;t.moveTo(0,1.1),t.lineTo(.75,-.1),t.lineTo(.28,-.1),t.lineTo(.28,-.9),t.lineTo(-.28,-.9),t.lineTo(-.28,-.1),t.lineTo(-.75,-.1),ni=new Kt(new Zs(t,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).rotateX(Math.PI/2).translate(0,.08,0),new Ee({color:16753951,emissive:16742912,emissiveIntensity:.45,fog:!1})),ni.scale.setScalar(.62),ni.rotation.order="YXZ",ni.rotation.x=-.75,ni.visible=!1,Ye.add(ni)}function Sf(i,t,e,n,s,r,o,a){let l=i.i=(i.i+1)%i.n;i.p.geometry.attributes.position.setXYZ(l,t,e,n),i.v.set([s,r,o],l*3),i.life[l]=a}function Wy(i){for(let t=0;t<Math.min(16,i*1.5);t++)Sf(Ef,I.x+Math.sin(I.h)*I.S.hl,I.y+.6,I.z+Math.cos(I.h)*I.S.hl,(Math.random()-.5)*9,Math.random()*6,(Math.random()-.5)*9,.5)}function Xy(i){for(let t of[Ef,uh]){let e=t.p.geometry.attributes.position;for(let n=0;n<t.n;n++)t.life[n]>0&&(t.life[n]-=i,t.v[n*3+1]+=t.up*i,e.setXYZ(n,e.getX(n)+t.v[n*3]*i,e.getY(n)+t.v[n*3+1]*i,e.getZ(n)+t.v[n*3+2]*i),t.life[n]<=0&&e.setY(n,-99));e.needsUpdate=!0}}var Fm=new z,ih=new z;function i0(i,t){let e=I.S,n=I.onFoot,s=I.vf<-1.5&&!n,r=I.h,o=Math.min(1,i*(n?5:3.2+I.speed*.07));t&&(o=1),oh>0?oh-=i:Is+=(0-Is)*Math.min(1,i*4),cn=Jn(cn+Jn(r-cn)*o);let a=cn+Is+(s&&oh<=0&&I.vf<-5,0),l=I.speed,c=io,h=(n?4.2:c===1?e.cd*1.6:e.cd)+l*.035,d=n?2.3:c===1?e.ch*2.6+1.6:e.ch*1.15+.95,f=n?1.55:e.ch*.95;la+=(I.y-la)*(t?1:Math.min(1,i*7));let u=he.aspect<.8,p=h*(u?1.25:1);if(c===2&&!n)he.position.set(I.x+Math.sin(I.h)*(e.hl*.35),I.y+e.ch*.98+.1,I.z+Math.cos(I.h)*e.hl*.35),ih.set(I.x+Math.sin(I.h+Is)*20,I.y+e.ch*.9,I.z+Math.cos(I.h+Is)*20),he.lookAt(ih);else{ih.set(I.x+Math.sin(a)*(n?0:1.6),la+f,I.z+Math.cos(a)*(n?0:1.6));let m=1;for(let x=1;x<=8;x++){let _=x/8,y=I.x-Math.sin(a)*p*_,M=I.z-Math.cos(a)*p*_,w=Pt.hit(y,M,.35,la+f+(d-f)*_);if(w&&!w[3]&&w[2]>.02){let S=_-.125;m=Math.max(.22,S);break}}lr+=(m-lr)*(t?1:Math.min(1,i*(m<lr?14:2.5))),Fm.set(I.x-Math.sin(a)*p*lr,la+f+(d-f)*lr+(1-lr)*1.2,I.z-Math.cos(a)*p*lr),he.position.copy(Fm),he.lookAt(ih)}fa>.01&&(he.position.x+=(Math.random()-.5)*fa*.3,he.position.y+=(Math.random()-.5)*fa*.3,fa*=Math.exp(-7*i));let g=(u?72:58)+Math.min(16,l*.42);Math.abs(g-he.fov)>.1&&(he.fov+=(g-he.fov)*Math.min(1,i*4),he.updateProjectionMatrix())}var sh=20,wf=0,Kr=0,ca=0,zm="";function so(){me("#cash").textContent="\u20B9"+vi.toLocaleString("en-IN"),me("#found").textContent=`${Bn.size}/${Pt.places.length}`;let i=Math.floor(I.heat+.02);document.querySelectorAll("#heat i").forEach((a,l)=>a.classList.toggle("on",l<i)),me("#kmh").textContent=Math.round(I.speed*3.6*(I.onFoot?.4:1));let t=me("#job");if(t.hidden=!Y,Y){let a=Y.type==="chase"?Math.ceil(90-Y.t)+"s":Y.type==="race"?ss(Y.t):Math.max(0,Math.ceil(Y.left))+"s",l=Y.stops[Y.i],c=l?Math.round(Math.hypot(l.x-I.x,l.z-I.z)/10)*10:0;t.querySelector("b").textContent=a,t.classList.toggle("hot",Y.left<10),t.querySelector("span").textContent=Y.type==="chase"?"\u092D\u093E\u0917\u0935!":Y.type==="rescue"?`${Y.i?"\u0905\u0938\u094D\u092A\u0924\u093E\u0932":"\u092E\u0930\u0940\u091C"}, ${c} m`:Y.type==="bus"?`${l.name}, ${c} m`:Y.type==="poha"?`\u092B\u0930\u093E-\u091A\u0940\u0932\u093E ${Y.i+1}/5, ${c} m`:Y.type==="race"?`${l?.name}, ${c} m`:Y.on?`${l?.name}, ${c} m`:`\u0938\u0935\u093E\u0930\u0940 ${c} m`}let e=I.road&&I.road.d<14?I.road.e.n:"",n=/cho?wk/i.test(e)?"":e,s=260,r=null;for(let a of Pt.places){let l=Math.hypot(a.x-I.x,a.z-I.z);l<s&&(s=l,r=a)}let o=r?r.hi+(n&&n!==r.en?" \xB7 "+n:""):n||"\u0930\u0907\u092A\u0941\u0930";o!==zm&&(me("#road").textContent=zm=o)}function s0(i){Ve+=i,Yt.time.value=Ve,ch.update(),lh.update(i),hh.update(Ve);{let n=Ge==="play"?lh.push(I):0;n&&uf.crash(n,"train")}if(Pt.waterMat.uniforms.time.value=Ve,Ge==="play"){Gy(),Y?.go>0&&(Pn.gas=Pn.brake=0);let n=Math.ceil(i/.02);for(let s=0;s<n;s++)I.step(i/n,Pn,uf);if(hh.jumped(I)&&!I.onFoot&&I.speed>2.5&&I.type!=="ambulance"&&!(I.heat>0)&&!["race","chase"].includes(Y?.type)&&Ve-Rm>6){Rm=Ve;let r=Math.min(vi,20);r&&Kn(-r),ge("\u0938\u093F\u0917\u094D\u0928\u0932 \u0924\u094B\u0921\u093C \u0926\u0947\u0935!",r?"Red light, fine \u20B920":"Red light. Stop next time")}if(Me.at=I,Me.eye=he.position,Dy(),Ym.update(I),xf.update(i,I,Ve,(...s)=>Me.path(...s),()=>{Am++,Kn(5),De.tick(),Am===1&&ge("\u0938\u093F\u0915\u094D\u0915\u093E!","\u20B95 each. Collect them on the road")}),Me.update(i,I,uf,cn,Ve),Oy(i),Fy(i),Kr%12===0&&Ve-Qm>4&&(By(),Iy()),I.heat>0)if(Me.copD>95&&(I.heat=Math.max(0,I.heat-i*.045)),Me.cops.length&&Me.copD<8.5&&I.speed<2.6){if(ca+=i,ca>1.8){let s=Math.min(vi,200*Math.max(1,Math.ceil(I.heat)));Kn(-s),ge("\u091A\u093E\u0932\u093E\u0928 \u0915\u091F \u0917\u0947!",s?`Fine \u20B9${s}`:"Warning only, wallet empty",3500),De.lose(),I.heat=0,Me.cops.forEach(r=>{r.back=0}),Me.copD=1e9,ca=0,Y?.type==="chase"&&Cs(!1,"\u092A\u0915\u0921\u093C\u093E \u0917\u0947\u0935!",`${Math.floor(Y.t)} s`,`\u0930\u0907\u092A\u0941\u0930 \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 ${Math.floor(Y.t)} \u0938\u0947\u0915\u0902\u0921 \u092D\u093E\u0917\u0947\u0902\u0935!`)}}else ca=Math.max(0,ca-i);if(I.slip>0&&!I.onFoot){let s=-I.S.hl*.7;Sf(uh,I.x+Math.sin(I.h)*s+(Math.random()-.5),I.y+.3,I.z+Math.cos(I.h)*s+(Math.random()-.5),I.vx*.12,.5,I.vz*.12,.7)}else I.off&&I.speed>7&&Kr%3===0&&Sf(uh,I.x-Math.sin(I.h)*I.S.hl,.3,I.z-Math.cos(I.h)*I.S.hl,0,.6,0,.8);_f-=i,ur()&&_f<0&&Ns(),i0(i),De.engine(I.speed,Pn.gas,I.S.tone,I.slip,I.onFoot,Me.cops.length?Me.copD:1e9,Ve)}else if(Ge==="title"){Me.eye=null;let n=Ve*.07+2.2,s=Pt.places[0];I.root.visible=!0,Me.update(i,I,{},n+Math.PI,Ve);let r=36,o=13+Math.sin(Ve*.2)*2;for(;r>12&&Pt.hit(s.x+Math.sin(n)*r,s.z+Math.cos(n)*r,3,o-2);)r-=1.5;sh+=(r-sh)*Math.min(1,i*1.2),he.position.set(s.x+Math.sin(n)*sh,o,s.z+Math.cos(n)*sh),he.lookAt(s.x,4,s.z),cn=n+Math.PI}else De.engine(0,0,1,0,!0,1e9,Ve);if(as==="garage"||as==="photo"){let n=as==="garage";n&&(ze.a=Ve*.35,ze.p=.2,ze.d=I.S.cd*(he.aspect<.8?2:1.25),I.onFoot&&I.root.position.set(I.x,I.y,I.z));let s=I.x,r=I.y+(I.onFoot&&!n?1.2:I.S.ch*.55),o=I.z,a=ze.d;for(let h=2;h<=8;h++){let d=h/8,f=Pt.hit(s+Math.sin(ze.a)*ze.d*d,o+Math.cos(ze.a)*ze.d*d,.3,r+ze.d*d*Math.sin(ze.p));if(f&&!f[3]&&f[2]>.02){a=Math.max(2.2,ze.d*(d-.16));break}}let l=Math.cos(ze.p);he.position.set(s+Math.sin(ze.a)*a*l,Math.max(I.y+.35,r+Math.sin(ze.p)*a),o+Math.cos(ze.a)*a*l);let c=he.aspect>1.1;if(he.lookAt(s,r,o),n){let h=he.position.distanceTo(new z(s,r,o));he.translateX(c?h*.24:0),he.translateY(c?0:-h*.2)}cn=ze.a+Math.PI,he.fov!==50&&(he.fov=50,he.updateProjectionMatrix())}if(Pt.sites.update(Ve,I),$m?.update(he.position.x,he.position.z),Zm?.update(he.position.x,he.position.z),qm.update(i,Ge==="title"?{x:Pt.places[0].x,z:Pt.places[0].z,h:cn}:I),Xm.update(he,I),De.rg&&(De.rg.gain.value=Yt.wet.value*.11),os){let n=Math.sin(I.h),s=Math.cos(I.h),r=I.onFoot?0:I.S.hl;os.position.set(I.x+n*r,I.y+1.15,I.z+s*r),os.target.position.set(I.x+n*(r+14),I.y+.1,I.z+s*(r+14))}for(let n of Pt.stars)n.rotation.y=Ve*1.6;Xy(i);let t=ur(),e=Ge==="play";if(cr.visible=ni.visible=!!t&&e,t){let n=Y?Y.r*.62:6;cr.position.set(t.x,Pt.height(t.x,t.z,0),t.z),cr.scale.set(n,26,n);let s=t.x,r=t.z;if(on){let a=0,l=1e9;for(let c=0;c<on.length;c++){let h=Math.hypot(on[c][0]-I.x,on[c][1]-I.z);h<l&&(l=h,a=c)}for(let c=a;c<on.length;c++)if(Math.hypot(on[c][0]-I.x,on[c][1]-I.z)>22){s=on[c][0],r=on[c][1];break}}ni.position.set(I.x,I.y+(I.onFoot?2.6:I.S.ch+1.15)+Math.sin(Ve*4)*.07,I.z);let o=Math.atan2(s-I.x,r-I.z);ni.rotation.y=ni.rotation.y+Jn(o-ni.rotation.y)*Math.min(1,i*8),io===2&&(ni.visible=!1)}Kr%10===0&&Pt.update(Ge==="title"?he.position.x:I.x,Ge==="title"?he.position.z:I.z,1),--wf<=0&&(Pt.refill(he.position.x,he.position.z,Math.sin(cn+Is),Math.cos(cn+Is)),wf=as==="photo"?2:6),Vi.follow(I.x+Math.sin(cn)*24,I.y,I.z+Math.cos(cn)*24),e&&Kr%(tn.v?4:2)===0&&Ly(),Kr%6===0&&e&&so(),Kr++}var Af=()=>{Nn?Nn.render(Ye,he):mn.render(Ye,he)},fh=!1,rh=0,Om=0,ha=0,mf=0,ua=0,Bm=me("#fps");function r0(i){requestAnimationFrame(r0);let t=(i-Om)/1e3;if(Om=i,document.hidden||fh)return;let e=Math.min(.05,t||.016);if(s0(e),Af(),rh++,(rh===12||rh===90)&&Yy(),rh===900){no();try{sessionStorage.removeItem("gl")}catch{}}if(mf++,ua+=t,ua>2){let n=mf/ua;Hi.has("fps")&&(Bm.hidden=!1,Bm.textContent=`${n.toFixed(0)} fps, ${Nn?Nn.calls:mn.info.render.calls} calls, ${((Nn?Nn.tris:mn.info.render.triangles)/1e3).toFixed(0)}k`),Ge==="play"&&ua<8&&(ha=n<27?ha+1:Math.max(0,ha-1),ha>=3&&(ha=0,qy())),mf=0,ua=0}}function qy(){let i=mn.getPixelRatio();Nn?Nn.ao?(Nn.ao=0,Nn.mOut.uniforms.useAo.value=0):(Nn.main.dispose(),Nn=null):i>.85?(mn.setPixelRatio(Math.max(.8,i*.8)),ah()):Vi.sun.castShadow?(Vi.sun.castShadow=!1,Ye.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})):Dn.view>240&&(Dn.view=Math.max(230,Dn.view*.8),Ye.fog.far=Dn.view,Ye.fog.near=Dn.view*.28)}var km=0,Hm=0;function ah(){let i=me("#view"),t=i.clientWidth||innerWidth,e=i.clientHeight||innerHeight;if(t===km&&e===Hm)return;km=t,Hm=e,mn.setSize(t,e,!1),he.aspect=t/e,he.updateProjectionMatrix();let n=Math.round((Qr.clientWidth||150)*Math.min(2,devicePixelRatio||1));Qr.width!==n&&(Qr.width=Qr.height=n)}function o0(i){if(fh)return;fh=!0;let t=document.hidden,e=0;try{e=+sessionStorage.gl||0,sessionStorage.gl=e+1,Ge!=="title"&&I&&(sessionStorage.at=JSON.stringify([I.onFoot&&I.left?I.left.t:I.type,I.onFoot&&I.left?I.left.c:I.col,I.x,I.z,I.h,I.y,Vi.name]))}catch{}!t&&i!=="back"&&Oe.set("q",Vm(wn)),no();let n=()=>{e<4?location.reload():a0()};t?document.addEventListener("visibilitychange",()=>{document.hidden||n()}):(me("#load p").textContent="\u0939\u0932\u094D\u0915\u093E \u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u092E \u0916\u0941\u0932\u0924 \u0939\u0947\u2026 Opening with lighter graphics",document.body.classList.remove("ready"),setTimeout(n,700))}function a0(i="\u0917\u094D\u0930\u093E\u092B\u093C\u093F\u0915\u094D\u0938 \u0930\u0941\u0915 \u0917\u0947\u0964 Tap to open again. If it keeps failing, close other apps or open in Chrome."){document.body.classList.remove("ready","play"),me("#load p").textContent=i,me("#bar").hidden=!0,me("#retry").hidden=!1;try{sessionStorage.removeItem("gl")}catch{}}function Yy(){if(document.hidden)return;let i=mn.getContext(),t=i.drawingBufferWidth,e=new Uint8Array(t*4);for(let n of[.35,.5,.62]){i.readPixels(0,i.drawingBufferHeight*n|0,t,1,i.RGBA,i.UNSIGNED_BYTE,e);for(let s=4;s<e.length;s+=4)if(Math.abs(e[s]-e[0])+Math.abs(e[s+1]-e[1])+Math.abs(e[s+2]-e[2])>12)return}wn!=="basic"&&o0("blank")}function Gm(){if(!(!On||document.fullscreenElement))try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{})}catch{}}(async()=>{try{let[i,t]=await Cy();mn=new Tc({canvas:me("#view"),antialias:!tn.v,powerPreference:On?"default":"high-performance",preserveDrawingBuffer:Hi.has("test")}),me("#view").addEventListener("webglcontextlost",e=>{e.preventDefault(),o0("lost")}),mn.setPixelRatio(Math.min(devicePixelRatio||1,Dn.pr)),mn.toneMapping=qo,mn.shadowMap.enabled=Dn.shadow>0,mn.shadowMap.type=Qs,Ye=new Ji,he=new Mn(58,1,.4,1600),ah(),addEventListener("resize",ah),new ResizeObserver(ah).observe(me("#view")),Pt=new Hc(i,t,Ye,Dn),Vi=new Wc(Ye,mn,Dn),I=new Gc(Pt,Ye),I.heat=0,Me=new Vc(Pt,Ye,Dn),Vy(),Xm=new Yc(Ye,Dn.rain||500),lh=new $c(Pt,Ye),Me.lights=hh=new Jc(Ye,Pt),xf=new Kc(Pt,Ye),tn.v<2&&($m=new th(Pt,Ye,{high:420,mid:300}[wn]||110)),tn.v||(Zm=new eh(Ye)),qm=new jc(Ye),Ym=new Qc(Ye);for(let e of[...Bn])Ln(e)||Bn.delete(e);Dn.post&&(Nn=new qc(mn,Dn.post>1)),da=document.createElement("canvas"),da.width=2*Pt.hx*ff,da.height=2*Pt.hz*ff,Jm(da.getContext("2d"),ff),ki(Ln("gol"),En,Ds[En]||Ae[En].cols[0]),ga(Rs.includes(Hi.get("t"))?Hi.get("t"):"evening"),document.querySelectorAll(".lvl").forEach(e=>e.classList.toggle("sel",e.dataset.q===(wn==="basic"?"low":wn))),me("#best").textContent=jr?`Best ${ss(jr)}`:"",so(),me("#bar i").style.width="100%",Pt.refill(I.x,I.z,0,0);try{await Promise.race([mn.compileAsync(Ye,he),new Promise(e=>setTimeout(e,6e3))])}catch{}if(fh)return;document.body.classList.add("ready"),Sn("title");try{let e=JSON.parse(sessionStorage.at||"null");if(sessionStorage.removeItem("at"),e){xa("free"),I.enter(...e.slice(0,6)),cn=I.h;for(let n=0;n<40&&Pt.update(I.x,I.z,4);n++);ga(e[6])}}catch{}window.RAFTAAR={get P(){return I},get W(){return Pt},get T(){return Me},step:s0,camera:i0,jump:ki,begin:xa,setTime:ga,panel:Sn,fullMap:eo,inp:Pn,keys:zn,get cam(){return he},draw:Af,get orb(){return ze},garage:to,get train(){return lh},get lights(){return hh},get coins(){return xf},earn:Kn,setV:(e,n)=>I.setVehicle(e,n),info2:()=>({calls:Nn?.calls,tris:Nn?.tris}),get job(){return Y},set state(e){Ge=e},get state(){return Ge},info:()=>({...mn.info.render,geo:mn.info.memory.geometries}),byId:Ln,set camH(e){cn=e},get route(){return on},level:wn},Hi.has("test")||requestAnimationFrame(r0)}catch(i){console.error(i);try{if(/\d{3}$|fetch|network/i.test(i.message)&&!sessionStorage.rl){sessionStorage.rl=1,location.reload();return}}catch{}a0(/webgl/i.test(i.message)?"3D \u0938\u0941\u0930\u0942 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Tap to try again, or open this page in Chrome.":"\u0932\u094B\u0921 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Check the internet and try again.")}})();
