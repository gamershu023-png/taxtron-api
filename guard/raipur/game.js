/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pf=0,xh=1,Lf=2;var Ns=1,Df=2,Mr=3,ss=0,en=1,Tn=2,Us=0,rs=1,ei=2,_h=3,vh=4,Nf=5;var Fs=100,Uf=101,Ff=102,Of=103,Bf=104,zf=200,kf=201,Hf=202,Gf=203,yh=204,Mh=205,Vf=206,Wf=207,Xf=208,qf=209,Yf=210,$f=211,Zf=212,Jf=213,Kf=214,Po=0,Lo=1,Do=2,cr=3,No=4,Uo=5,Fo=6,Oo=7,dl=0,jf=1,Qf=2,xi=0,Sh=1,bh=2,wh=3,wa=4,Eh=5,Th=6,Ah=7;var Rh=300,Ui=301,as=302,Ea=303,Ta=304,Ts=1e3,li=1001,Bo=1002,Be=1003,pl=1004;var Ch=1005;var tn=1006,td=1007;var Fi=1008;var An=1009,Ih=1010,Ph=1011,Sr=1012,ml=1013,Un=1014,Fn=1015,On=1016,gl=1017,xl=1018,Os=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,ni=1023,hi=1026,_i=1027,_l=1028,vl=1029,os=1030,yl=1031;var Ml=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,Sl=35840,bl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Il=37489,Pa=37490,Pl=37491,Ll=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Hl=37817,Gl=37818,Vl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,$l=36495,Zl=36283,Jl=36284,La=36285,Kl=36286;var Yr=2300,zo=2301,Co=2302,sh=2303,rh=2400,ah=2401,oh=2402;var ed=3200;var Da=0,nd=1,Oi="",ln="srgb",Ki="srgb-linear",$r="linear",ve="srgb";var Io=7680;var id=519,sd=512,rd=513,ad=514,Fh=515,od=516,ld=517,Oh=518,Bh=519,cd=35044;var zh="300 es",Hn=2e3,hr=2001;function tm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(em.Float16Array=Float16Array);function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){let i=Zr("canvas");return i.style.display="block",i}var Wu={},ur=null;function kh(...i){let t="THREE."+i.shift();ur?ur("log",t,...i):console.log(t,...i)}function ud(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=ud(i);let t="THREE."+i.shift();if(ur)ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=ud(i);let t="THREE."+i.shift();if(ur)ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in Wu||(Wu[t]=!0,qt(...i))}function fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var dd={[Po]:Po,[Do]:Fo,[No]:No,[cr]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:cr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,Jr=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function im(i,t){return(i%t+t)%t}function Pc(i,t,e){return(1-e)*i+e*t}function jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+d*o,c=c*g+u*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+p*o,f=f*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new k,Xu=new fi,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],y=s[4],S=s[7],R=s[2],b=s[5],_=s[8];return r[0]=a*x+o*v+l*R,r[3]=a*m+o*y+l*b,r[6]=a*g+o*S+l*_,r[1]=c*x+h*v+f*R,r[4]=c*m+h*y+f*b,r[7]=c*g+h*S+f*_,r[2]=d*x+u*v+p*R,r[5]=d*m+u*y+p*b,r[8]=d*g+u*S+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new ne,qu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var he=am();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=Zr("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var lm=0,Uc=new k,xn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=tn,a=Fi,o=ni,l=An,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=br(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Rh;xn.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,S=(u+1)/2,R=(g+1)/2,b=(h+d)/4,_=(f+x)/4,M=(p+m)/4;return y>S&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=_/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},As=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),a=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Yi.crossVectors(n,In),Yi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Yi.crossVectors(n,In)),Yi.normalize(),Ja.crossVectors(In,Yi),s[0]=Yi.x,s[4]=Ja.x,s[8]=In.x,s[1]=Yi.y,s[5]=Ja.y,s[9]=In.y,s[2]=Yi.z,s[6]=Ja.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],S=n[11],R=n[15],b=s[0],_=s[4],M=s[8],T=s[12],A=s[1],I=s[5],B=s[9],D=s[13],H=s[2],V=s[6],W=s[10],O=s[14],N=s[3],F=s[7],G=s[11],K=s[15];return r[0]=a*b+o*A+l*H+c*N,r[4]=a*_+o*I+l*V+c*F,r[8]=a*M+o*B+l*W+c*G,r[12]=a*T+o*D+l*O+c*K,r[1]=h*b+f*A+d*H+u*N,r[5]=h*_+f*I+d*V+u*F,r[9]=h*M+f*B+d*W+u*G,r[13]=h*T+f*D+d*O+u*K,r[2]=p*b+x*A+m*H+g*N,r[6]=p*_+x*I+m*V+g*F,r[10]=p*M+x*B+m*W+g*G,r[14]=p*T+x*D+m*O+g*K,r[3]=v*b+y*A+S*H+R*N,r[7]=v*_+y*I+S*V+R*F,r[11]=v*M+y*B+S*W+R*G,r[15]=v*T+y*D+S*O+R*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*u-c*d,y=o*u-c*f,S=o*d-l*f,R=a*u-c*h,b=a*d-l*h,_=a*f-o*h;return e*(x*v-m*y+g*S)-n*(p*v-m*R+g*b)+s*(p*y-x*R+g*_)-r*(p*S-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,y=e*l-s*a,S=e*c-r*a,R=n*l-s*o,b=n*c-r*o,_=s*c-r*l,M=h*x-f*p,T=h*m-d*p,A=h*g-u*p,I=f*m-d*x,B=f*g-u*x,D=d*g-u*m,H=v*D-y*B+S*I+R*A-b*T+_*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return t[0]=(o*D-l*B+c*I)*V,t[1]=(s*B-n*D-r*I)*V,t[2]=(x*_-m*b+g*R)*V,t[3]=(d*b-f*_-u*R)*V,t[4]=(l*A-a*D-c*T)*V,t[5]=(e*D-s*A+r*T)*V,t[6]=(m*S-p*_-g*y)*V,t[7]=(h*_-d*S+u*y)*V,t[8]=(a*B-o*A+c*M)*V,t[9]=(n*A-e*B-r*M)*V,t[10]=(p*b-x*S+g*v)*V,t[11]=(f*S-h*b-u*v)*V,t[12]=(o*T-a*I-l*M)*V,t[13]=(e*I-n*T+s*M)*V,t[14]=(x*y-p*R-m*v)*V,t[15]=(h*R-f*y+d*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,x=a*h,m=a*f,g=o*f,v=l*c,y=l*h,S=l*f,R=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*R,s[1]=(u+S)*R,s[2]=(p-y)*R,s[3]=0,s[4]=(u-S)*b,s[5]=(1-(d+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+y)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zs.set(s[0],s[1],s[2]).length(),o=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,f=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Hn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Hn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zs=new k,qn=new ye,cm=new k(0,0,0),hm=new k(1,1,1),Yi=new k,Ja=new k,In=new k,$u=new ye,Zu=new fi,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,Ju=new k,Js=new fi,Ri=new ye,Ka=new k,Or=new k,fm=new k,dm=new fi,Ku=new k(1,0,0),ju=new k(0,1,0),Qu=new k(0,0,1),tf={type:"added"},pm={type:"removed"},Ks={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0,He=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new di,n=new fi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ne}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Or,Ka,this.up):Ri.lookAt(Ka,Or,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ri),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};He.DEFAULT_UP=new k(0,1,0);var Ln=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=im(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return he.workingToColorSpace(on.copy(this),t),Math.round(le(on.r*255,0,255))*65536+Math.round(le(on.g*255,0,255))*256+Math.round(le(on.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=ln){he.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Ms),Yn.s===0&&(Yn.h=Ms.h),Ms.s===0&&(Ms.h=Yn.h);let n=Pc(Yn.h,Ms.h,e),s=Pc(Yn.s,Ms.s,e),r=Pc(Yn.l,Ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Bt;Bt.NAMES=pd;var jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ni=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new k,Ci=new k,kc=new k,Ii=new k,js=new k,Qs=new k,ef=new k,Hc=new k,Gc=new k,Vc=new k,Wc=new Ce,Xc=new Ce,qc=new Ce,Qr=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ci.subVectors(n,e),kc.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Ci),l=$n.dot(kc),c=Ci.dot(Ci),h=Ci.dot(kc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),qc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ci.subVectors(t,e),$n.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),$n.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Qs.subVectors(r,n),Hc.subVectors(t,n);let l=js.dot(Hc),c=Qs.dot(Hc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=js.dot(Gc),f=Qs.dot(Gc);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(js,a);Vc.subVectors(t,r);let u=js.dot(Vc),p=Qs.dot(Vc);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Qs,o);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return ef.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(ef,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),Qa.subVectors(this.max,Br),tr.subVectors(t.a,Br),er.subVectors(t.b,Br),nr.subVectors(t.c,Br),!Yc(gm,tr,er,nr,Qa)))return!1;$i.subVectors(er,tr),Zi.subVectors(nr,er),Ss.subVectors(tr,nr);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-Ss.z,Ss.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,Ss.z,0,-Ss.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-Ss.y,Ss.x,0];return Yc(e,tr,er,nr,Qa)?(to.crossVectors($i,Zi),e=[to.x,to.y,to.z],Yc(e,tr,er,nr,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new k,new k,new k,new k,new k,new k,new k,new k],Zn=new k,ja=new pi,tr=new k,er=new k,nr=new k,$i=new k,Zi=new k,Ss=new k,Br=new k,Qa=new k,to=new k,bs=new k,gm=[1,0,0,0,1,0,0,0,1];function Yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bs.fromArray(i,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xe=new k,eo=new mt,xm=0,Ne=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cd,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rm(t,this.array)}};var ta=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=new pi,zr=new k,$c=new k,mi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add($c)),this.expandByPoint(zr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,kn=new ye,Zc=new He,ir=new k,Pn=new pi,kr=new pi,ai=new k,no=new k,io=new k,Ie=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,Pn.min),io.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(Pn.min,kr.min),io.addVectors(Pn.max,kr.max),Pn.expandByPoint(no),Pn.expandByPoint(io)):(Pn.expandByPoint(kr.min),Pn.expandByPoint(kr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),ai.add(ir)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new k,l[T]=new k;let h=new k,f=new k,d=new k,u=new mt,p=new mt,x=new mt,m=new k,g=new k;function v(T,A,I){c[T]=c[A]=c[I]=1,h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(B),o[T].add(m),o[A].add(m),o[I].add(m),l[T].add(g),l[A].add(g),l[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,A=y.length;T<A;++T){let I=y[T],B=I.start,D=I.count;for(let H=B,V=Math.min(t.count,B+D);H<V;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let S=new k,R=new k,b=new k,_=new k;function M(T){b.fromBufferAttribute(s,T),_.copy(b);let A=o[T];S.copy(A),S.sub(b.multiplyScalar(b.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),R.crossVectors(_,A);let B=R.dot(l[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,B)}for(let T=0,A=n.count;T<A;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new Ne(d,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new k,ym=new k,Mm=new ne,Jn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,jn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=br(),this.name="",this.type="Material",this.blending=rs,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=Mh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new k,Kc=new k,so=new k,ro=new k,pr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(so,d),u}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,S=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,M,T,A,I,B,D,H,V,W,O,N;if(S>=R&&S>=b?(T=l,B=f,V=p,N=g,l>=0?(_=c,M=h,A=d,I=u,D=x,H=m,W=v,O=y):(_=h,M=c,A=u,I=d,D=m,H=x,W=y,O=v)):R>=b?(T=c,B=d,V=x,N=v,c>=0?(_=h,M=l,A=u,I=f,D=m,H=p,W=y,O=g):(_=l,M=h,A=f,I=u,D=p,H=m,W=g,O=y)):(T=h,B=u,V=m,N=y,h>=0?(_=l,M=c,A=f,I=d,D=p,H=x,W=g,O=v):(_=c,M=l,A=d,I=f,D=x,H=p,W=v,O=g)),T===0)return null;let F=_/T,G=M/T,K=1/T,tt=A-F*B,st=I-G*B,X=D-F*V,et=H-G*V,ot=W-F*N,xt=O-G*N,lt=ot*et-xt*X,vt=tt*xt-st*ot,Yt=X*st-et*tt;if(s){if(lt<0||vt<0||Yt<0)return null}else if((lt<0||vt<0||Yt<0)&&(lt>0||vt>0||Yt>0))return null;let Nt=lt+vt+Yt;if(Nt===0)return null;let Xt=K*(lt*B+vt*V+Yt*N);return(Nt>0?Xt<0:Xt>0)?null:this.at(Xt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nf=new ye,ws=new pr,ao=new mi,sf=new k,oo=new k,lo=new k,co=new k,rf=new k,af=new k,of=new k,ho=new mt,uo=new mt,fo=new mt,jc=new Ce,po=new Ce,lf=new k,mo=new k,ae=class extends He{constructor(t=new Ie,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(jc.fromBufferAttribute(a[c],e),o?po.addScaledVector(jc,f):po.addScaledVector(jc.sub(n),f))}n.add(po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(ao.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ao,sf)===null||ws.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(nf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=v,R=y;S<R;S+=3){let b=o.getX(S),_=o.getX(S+1),M=o.getX(S+2);s=go(this,g,t,n,c,h,f,b,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),y=o.getX(m+1),S=o.getX(m+2);s=go(this,a,t,n,c,h,f,v,y,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=v,R=y;S<R;S+=3){let b=S,_=S+1,M=S+2;s=go(this,g,t,n,c,h,f,b,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let v=m,y=m+1,S=m+2;s=go(this,a,t,n,c,h,f,v,y,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bm(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ss,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",c,co);let h=bm(i,t,e,n,oo,lo,co,lf);if(h){let f=new k;Qr.getBarycoord(lf,oo,lo,co,f),s&&(i.getVertexAttribute("uv",o,ho),i.getVertexAttribute("uv",l,uo),i.getVertexAttribute("uv",c,fo),h.uv=new mt().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),r&&(i.getVertexAttribute("uv1",o,ho),i.getVertexAttribute("uv1",l,uo),i.getVertexAttribute("uv1",c,fo),h.uv1=new mt().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),a&&(i.getVertexAttribute("normal",o,rf),i.getVertexAttribute("normal",l,af),i.getVertexAttribute("normal",c,of),h.normal=new k().addScaledVector(rf,f.x).addScaledVector(af,f.y).addScaledVector(of,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Qr.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=f}return h}var na=class extends xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,h=Be,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ia=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new ye,cf=new ye,xo=[],hf=new pi,wm=new ye,Hr=new ae,Gr=new mi,En=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),hf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Gr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),cf.multiplyMatrices(n,sr),Hr.matrixWorld=cf,Hr.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,_l,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new mi,Em=new mt(.5,.5),_o=new k,ji=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],y=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,u-h,g-p,R-v).normalize(),s[1].setComponents(c+a,u+h,g+p,R+v).normalize(),s[2].setComponents(c+o,u+f,g+x,R+y).normalize(),s[3].setComponents(c-o,u-f,g-x,R-y).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,u-d,g-m,R-S).normalize();else if(s[4].setComponents(c-l,u-d,g-m,R-S).normalize(),e===Hn)s[5].setComponents(c+l,u+d,g+m,R+S).normalize();else if(e===hr)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Em.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uf=new ye,Vo=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(uf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var mr=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wo=new k,Xo=new k,ff=new ye,Vr=new pr,vo=new mi,Qc=new k,df=new k,qo=class extends He{constructor(t=new Ie,e=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new pe(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;ff.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(ff);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),y=yo(this,t,Vr,l,g,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=yo(this,t,Vr,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=u,m=p-1;x<m;x+=c){let g=yo(this,t,Vr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=yo(this,t,Vr,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(Wo,Xo,Qc,df)>n)return;Qc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qc);if(!(c<t.near||c>t.far))return{distance:c,point:df.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pf=new k,mf=new k,Rs=class extends qo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pf.fromBufferAttribute(e,s),mf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pf.distanceTo(mf);t.setAttribute("lineDistance",new pe(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qi=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gf=new ye,lh=new pr,Mo=new mi,So=new k,Cs=class extends He{constructor(t=new Ie,e=new Qi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;gf.copy(s).invert(),lh.copy(t.ray).applyMatrix4(gf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);So.fromBufferAttribute(f,m),xf(So,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,x=u;p<x;p++)So.fromBufferAttribute(f,p),xf(So,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xf(i,t,e,n,s,r,a){let o=lh.distanceSqToPoint(i);if(o<e){let l=new k;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends xn{constructor(t=[],e=Ui,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gi=class extends xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends xn{constructor(t,e,n=Un,s,r,a,o=Be,l=Be,c,h=hi,f=1){if(h!==hi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends ti{constructor(t,e=Un,n=Ui,s,r,a=Be,o=Be,l,c=hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gr=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(f,2));function p(x,m,g,v,y,S,R,b,_,M,T){let A=S/_,I=R/M,B=S/2,D=R/2,H=b/2,V=_+1,W=M+1,O=0,N=0,F=new k;for(let G=0;G<W;G++){let K=G*I-D;for(let tt=0;tt<V;tt++){let st=tt*A-B;F[x]=st*v,F[m]=K*y,F[g]=H,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[g]=b>0?1:-1,h.push(F.x,F.y,F.z),f.push(tt/_),f.push(1-G/M),O+=1}}for(let G=0;G<M;G++)for(let K=0;K<_;K++){let tt=d+K+V*G,st=d+K+V*(G+1),X=d+(K+1)+V*(G+1),et=d+(K+1)+V*G;l.push(tt,st,et),l.push(st,X,et),N+=6}o.addGroup(u,N,T),u+=N,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oa=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},la=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(u,2));function v(){let S=new k,R=new k,b=0,_=(e-t)/n;for(let M=0;M<=r;M++){let T=[],A=M/r,I=A*(e-t)+t;for(let B=0;B<=s;B++){let D=B/s,H=D*l+o,V=Math.sin(H),W=Math.cos(H);R.x=I*V,R.y=-A*n+m,R.z=I*W,f.push(R.x,R.y,R.z),S.set(V,_,W).normalize(),d.push(S.x,S.y,S.z),u.push(D,1-A),T.push(p++)}x.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let A=x[T][M],I=x[T+1][M],B=x[T+1][M+1],D=x[T][M+1];(t>0||T!==0)&&(h.push(A,I,D),b+=3),(e>0||T!==r-1)&&(h.push(I,B,D),b+=3)}c.addGroup(g,b,0),g+=b}function y(S){let R=p,b=new mt,_=new k,M=0,T=S===!0?t:e,A=S===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*A,0),d.push(0,A,0),u.push(.5,.5),p++;let I=p;for(let B=0;B<=s;B++){let H=B/s*l+o,V=Math.cos(H),W=Math.sin(H);_.x=T*W,_.y=m*A,_.z=T*V,f.push(_.x,_.y,_.z),d.push(0,A,0),b.x=V*.5+.5,b.y=W*.5*A+.5,u.push(b.x,b.y),p++}for(let B=0;B<s;B++){let D=R+B,H=I+B;S===!0?h.push(H,H+1,D):h.push(H+1,H,D),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new ye;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yo=class extends xr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var _f=new k,vf=new k,th=new Gh,eh=new Gh,nh=new Gh,$o=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_f.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_f),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),th.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),eh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),nh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),eh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),nh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(th.calc(l),eh.calc(l),nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Tm(i,t){let e=1-i;return e*e*t}function Am(i,t){return 2*(1-i)*i*t}function Rm(i,t){return i*i*t}function Xr(i,t,e,n){return Tm(i,t)+Am(i,e)+Rm(i,n)}function Cm(i,t){let e=1-i;return e*e*e*t}function Im(i,t){let e=1-i;return 3*e*e*i*t}function Pm(i,t){return 3*(1-i)*i*i*t}function Lm(i,t){return i*i*i*t}function qr(i,t,e,n,s){return Cm(i,t)+Im(i,e)+Pm(i,n)+Lm(i,s)}var ca=class extends Dn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends Dn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y),qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Dn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Dn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Dn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Dn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y),Xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(yf(o,l.x,c.x,h.x,f.x),yf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:$o,CubicBezierCurve:ca,CubicBezierCurve3:Zo,EllipseCurve:xr,LineCurve:ha,LineCurve3:Jo,QuadraticBezierCurve:ua,QuadraticBezierCurve3:Ko,SplineCurve:fa}),jo=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ch[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},da=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ca(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new xr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ts=class extends da{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new da().fromJSON(s))}return this}};function Dm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=md(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return pa(r,a,e,o,l,c,0),a}function md(i,t,e,n,s){let r;if(s===Zm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mf(a/n|0,i[a],i[a+1],r);return r&&_r(r,r.next)&&(ga(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Um(i,n,s,r):Nm(i)){t.push(l.i,i.i,c.i),ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fm(Is(i),t),pa(i,t,e,n,s,r,2)):a===2&&Om(i,t,e,n,s,r):pa(Is(i),t,e,n,s,r,1);break}}}function Nm(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Wr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Um(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,f,d),x=Math.max(o,l,c),m=Math.max(h,f,d),g=hh(u,p,t,e,n),v=hh(x,m,t,e,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=g&&S&&S.z<=v;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Wr(o,h,l,f,c,d,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=u&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Wr(o,h,l,f,c,d,S.x,S.y)&&Oe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Wr(o,h,l,f,c,d,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=u&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Wr(o,h,l,f,c,d,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&xd(n,e,e.next,s)&&ma(n,s)&&ma(s,n)&&(t.push(n.i,e.i,s.i),ga(e),ga(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function Om(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qm(a,o)){let l=_d(a,o);a=Is(a,a.next),l=Is(l,l.next),pa(a,t,e,n,s,r,0),pa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=md(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xm(c))}s.sort(zm);for(let r=0;r<s.length;r++)e=km(s[r],e);return e}function zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function km(i,t){let e=Hm(i,t);if(!e)return t;let n=_d(e,i);return Is(n,n.next),Is(e,e.next)}function Hm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ma(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Gm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Gm(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Vm(i,t,e,n){let s=i;do s.z===0&&(s.z=hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&gd(i,t,e,n,s,r,a,o)}function qm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ym(i,t)&&(ma(i,t)&&ma(t,i)&&$m(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||_r(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function xd(i,t,e,n){let s=wo(Oe(i,t,e)),r=wo(Oe(i,t,n)),a=wo(Oe(e,n,i)),o=wo(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||a===0&&bo(e,i,n)||o===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function Ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function $m(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _d(i,t){let e=uh(i.i,i.x,i.y),n=uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mf(i,t,e,n){let s=uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fh=class{static triangulate(t,e,n=2){return Dm(t,e,n)}},Kn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sf(t),bf(n,t);let a=t.length;e.forEach(Sf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bf(n,e[l]);let o=fh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ps=class i extends Ie{constructor(t=new ts([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Jm,y,S=!1,R,b,_,M;if(g){y=g.getSpacedPoints(h),S=!0,d=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,nt),b=new k,_=new k,M=new k}d||(m=0,u=0,p=0,x=0);let T=o.extractPoints(c),A=T.shape,I=T.holes;!Kn.isClockWise(A)&&(A=A.reverse());for(let nt=0,dt=I.length;nt<dt;nt++){let pt=I[nt];Kn.isClockWise(pt)&&(I[nt]=pt.reverse())}function D(nt){let pt=10000000000000001e-36,St=nt[0];for(let ft=1;ft<=nt.length;ft++){let Lt=ft%nt.length,Rt=nt[Lt],Kt=Rt.x-St.x,Vt=Rt.y-St.y,ee=Kt*Kt+Vt*Vt,U=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(St.x),Math.abs(St.y)),Me=pt*U*U;if(ee<=Me){nt.splice(Lt,1),ft--;continue}St=Rt}}D(A),I.forEach(D);let H=I.length,V=A;for(let nt=0;nt<H;nt++){let dt=I[nt];A=A.concat(dt)}function W(nt,dt,pt){return dt||Zt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(dt,pt)}let O=A.length;function N(nt,dt,pt){let St,ft,Lt,Rt=nt.x-dt.x,Kt=nt.y-dt.y,Vt=pt.x-nt.x,ee=pt.y-nt.y,U=Rt*Rt+Kt*Kt,Me=Rt*ee-Kt*Vt;if(Math.abs(Me)>Number.EPSILON){let jt=Math.sqrt(U),de=Math.sqrt(Vt*Vt+ee*ee),gt=dt.x-Kt/jt,Se=dt.y+Rt/jt,Ut=pt.x-ee/de,$t=pt.y+Vt/de,C=((Ut-gt)*ee-($t-Se)*Vt)/(Rt*ee-Kt*Vt);St=gt+Rt*C-nt.x,ft=Se+Kt*C-nt.y;let w=St*St+ft*ft;if(w<=2)return new mt(St,ft);Lt=Math.sqrt(w/2)}else{let jt=!1;Rt>Number.EPSILON?Vt>Number.EPSILON&&(jt=!0):Rt<-Number.EPSILON?Vt<-Number.EPSILON&&(jt=!0):Math.sign(Kt)===Math.sign(ee)&&(jt=!0),jt?(St=-Kt,ft=Rt,Lt=Math.sqrt(U)):(St=Rt,ft=Kt,Lt=Math.sqrt(U/2))}return new mt(St/Lt,ft/Lt)}let F=[];for(let nt=0,dt=V.length,pt=dt-1,St=nt+1;nt<dt;nt++,pt++,St++)pt===dt&&(pt=0),St===dt&&(St=0),F[nt]=N(V[nt],V[pt],V[St]);let G=[],K,tt=F.concat();for(let nt=0,dt=H;nt<dt;nt++){let pt=I[nt];K=[];for(let St=0,ft=pt.length,Lt=ft-1,Rt=St+1;St<ft;St++,Lt++,Rt++)Lt===ft&&(Lt=0),Rt===ft&&(Rt=0),K[St]=N(pt[St],pt[Lt],pt[Rt]);G.push(K),tt=tt.concat(K)}let st;if(m===0)st=Kn.triangulateShape(V,I);else{let nt=[],dt=[];for(let pt=0;pt<m;pt++){let St=pt/m,ft=u*Math.cos(St*Math.PI/2),Lt=p*Math.sin(St*Math.PI/2)+x;for(let Rt=0,Kt=V.length;Rt<Kt;Rt++){let Vt=W(V[Rt],F[Rt],Lt);vt(Vt.x,Vt.y,-ft),St===0&&nt.push(Vt)}for(let Rt=0,Kt=H;Rt<Kt;Rt++){let Vt=I[Rt];K=G[Rt];let ee=[];for(let U=0,Me=Vt.length;U<Me;U++){let jt=W(Vt[U],K[U],Lt);vt(jt.x,jt.y,-ft),St===0&&ee.push(jt)}St===0&&dt.push(ee)}}st=Kn.triangulateShape(nt,dt)}let X=st.length,et=p+x;for(let nt=0;nt<O;nt++){let dt=d?W(A[nt],tt[nt],et):A[nt];S?(_.copy(R.normals[0]).multiplyScalar(dt.x),b.copy(R.binormals[0]).multiplyScalar(dt.y),M.copy(y[0]).add(_).add(b),vt(M.x,M.y,M.z)):vt(dt.x,dt.y,0)}for(let nt=1;nt<=h;nt++)for(let dt=0;dt<O;dt++){let pt=d?W(A[dt],tt[dt],et):A[dt];S?(_.copy(R.normals[nt]).multiplyScalar(pt.x),b.copy(R.binormals[nt]).multiplyScalar(pt.y),M.copy(y[nt]).add(_).add(b),vt(M.x,M.y,M.z)):vt(pt.x,pt.y,f/h*nt)}for(let nt=m-1;nt>=0;nt--){let dt=nt/m,pt=u*Math.cos(dt*Math.PI/2),St=p*Math.sin(dt*Math.PI/2)+x;for(let ft=0,Lt=V.length;ft<Lt;ft++){let Rt=W(V[ft],F[ft],St);vt(Rt.x,Rt.y,f+pt)}for(let ft=0,Lt=I.length;ft<Lt;ft++){let Rt=I[ft];K=G[ft];for(let Kt=0,Vt=Rt.length;Kt<Vt;Kt++){let ee=W(Rt[Kt],K[Kt],St);S?vt(ee.x,ee.y+y[h-1].y,y[h-1].x+pt):vt(ee.x,ee.y,f+pt)}}}ot(),xt();function ot(){let nt=s.length/3;if(d){let dt=0,pt=O*dt;for(let St=0;St<X;St++){let ft=st[St];Yt(ft[2]+pt,ft[1]+pt,ft[0]+pt)}dt=h+m*2,pt=O*dt;for(let St=0;St<X;St++){let ft=st[St];Yt(ft[0]+pt,ft[1]+pt,ft[2]+pt)}}else{for(let dt=0;dt<X;dt++){let pt=st[dt];Yt(pt[2],pt[1],pt[0])}for(let dt=0;dt<X;dt++){let pt=st[dt];Yt(pt[0]+O*h,pt[1]+O*h,pt[2]+O*h)}}n.addGroup(nt,s.length/3-nt,0)}function xt(){let nt=s.length/3,dt=0;lt(V,dt),dt+=V.length;for(let pt=0,St=I.length;pt<St;pt++){let ft=I[pt];lt(ft,dt),dt+=ft.length}n.addGroup(nt,s.length/3-nt,1)}function lt(nt,dt){let pt=nt.length;for(;--pt>=0;){let St=pt,ft=pt-1;ft<0&&(ft=nt.length-1);for(let Lt=0,Rt=h+m*2;Lt<Rt;Lt++){let Kt=O*Lt,Vt=O*(Lt+1),ee=dt+St+Kt,U=dt+ft+Kt,Me=dt+ft+Vt,jt=dt+St+Vt;Nt(ee,U,Me,jt)}}}function vt(nt,dt,pt){l.push(nt),l.push(dt),l.push(pt)}function Yt(nt,dt,pt){Xt(nt),Xt(dt),Xt(pt);let St=s.length/3,ft=v.generateTopUV(n,s,St-3,St-2,St-1);Ht(ft[0]),Ht(ft[1]),Ht(ft[2])}function Nt(nt,dt,pt,St){Xt(nt),Xt(dt),Xt(St),Xt(dt),Xt(pt),Xt(St);let ft=s.length/3,Lt=v.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Ht(Lt[0]),Ht(Lt[1]),Ht(Lt[3]),Ht(Lt[1]),Ht(Lt[2]),Ht(Lt[3])}function Xt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Ht(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Km(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ch[s.type]().fromJSON(s)),new i(n,t.options)}},Jm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-f),new mt(d,1-p),new mt(x,1-g)]:[new mt(o,1-l),new mt(h,1-f),new mt(u,1-p),new mt(m,1-g)]}};function Km(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let y=0;y<c;y++){let S=y*f-r;p.push(S,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,S=v+c*(g+1),R=v+1+c*(g+1),b=v+1+c*g;u.push(y,S,b),u.push(S,R,b)}this.setIndex(u),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var xa=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new k,d=new k,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,S=a+y*o,R=t*Math.cos(S),b=Math.sqrt(t*t-R*R),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let T=M/e,A=s+T*r;f.x=-b*Math.cos(A),f.y=R,f.z=b*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let y=h[g][v+1],S=h[g][v],R=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&u.push(y,S,b),(g!==n-1||l<Math.PI)&&u.push(S,R,b)}this.setIndex(u),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wf(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Ql={clone:Bs,merge:hn},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ls=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ye=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tl=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=t,o=2*e-n;break;case oh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=t,l=2*n-e;break;case oh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-u)*m+(1.5+u)*x+.5*p,S=u*m-u*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+v*a[c+R]+y*a[l+R]+S*a[f+R];return r}},il=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},sl=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=u*d+p*2,v=f[g],y=f[g+1],S=t*d+p*2,R=h[S],b=h[S+1],_=n0(n,e,v,R,s);r[p]=vd(_,x,y,b,m)}return r}};function vd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=vd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=e0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Eo(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Eo(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Eo(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=zo;var ns=class extends Nn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Yr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="color";var ol=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="number";var ll=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)fi.slerpFlat(r,0,a,c-o,a,c,l);return r}},_a=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Nn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Yr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},va=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ih=new ye,Af=new k,Rf=new k,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new k,Ao=new fi,oi=new k,Ma=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Ao,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(To,Ao,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new k,Cf=new mt,If=new mt,cn=class extends Ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,If),e.subVectors(If,Cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dh=class extends ya{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Jr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Sa=class extends vr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Ds=class extends Ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ph=class extends ya{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,or=1,yr=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new cn(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new cn(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new cn(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new cn(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new cn(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",i0=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",s0="[^"+Wh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",Xh),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),c0=new RegExp("^"+r0+a0+o0+l0+"$"),h0=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],mh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(e.objectIndex)||Ro.includes(s)||Ro.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=mh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);var gh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function qh(i,t,e,n){let s=u0(n);switch(e){case Nh:return i*t;case _l:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case yl:return i*t*2/s.components*s.byteLength;case Uh:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:case El:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:case Cl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Pa:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ql:case Yl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case An:case Ih:return{byteLength:1,components:1};case Sr:case Ph:case On:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Un:case ml:case Fn:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let x=d[u],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++u,d[u]=m)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:w0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:rg,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:vg,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:bg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Tg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Kg,shadowmask_pars_fragment:jg,skinbase_vertex:Qg,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ax,transmission_fragment:ox,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:hx,uv_vertex:ux,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:_x,depth_vert:vx,depth_frag:yx,distance_vert:Mx,distance_frag:Sx,equirect_vert:bx,equirect_frag:wx,linedashed_vert:Ex,linedashed_frag:Tx,meshbasic_vert:Ax,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Ix,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Hx,points_frag:Gx,shadow_vert:Vx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},Fa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gr(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Us});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=tn),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new ae(new gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ic(i,t,e){return new Fa(i,{minFilter:Fi,generateMipmaps:t,type:On,colorSpace:Ki,depthBuffer:e})}function Tr(i,t,e){return new qe({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:en,blending:Us,depthTest:!1,depthWrite:!1})}function Md(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sd(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yx=256,bd=256,$x=512,Zh=class{constructor(t){this._cubeMapGenerator=new nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jl(6/r),16),Yx),o=Math.min(2*a,bd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ic(a,!1,!1),n.texture.minFilter=tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zx());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jl(s),bd),$x);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zx(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},yi={basic:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:hn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:hn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:hn([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:hn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:hn([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:hn([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:hn([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:hn([At.lights,At.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};yi.physical={uniforms:hn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var tc={r:0,b:0,g:0},Jx=new ye,Vd=new ne;Vd.set(-1,0,0,0,1,0,0,0,1);function Kx(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function x(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ui||_===as||_===Ea||_===Ta)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(R):b=t.get(b)}return b}function m(R){let b=R.background,_=u.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(R,_));let M=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==M){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Zh(i)),_.renderTarget=p.fromTexture(b,M,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(R){let b=!1,_=x(R);_===null?y(a,o):_&&_.isColor&&(y(_,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new ae(new gr(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Bs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=he.getTransfer(_.colorSpace)!==ve,(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ae(new vn(2,2),new qe({name:"BackgroundMaterial",uniforms:Bs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function y(R,b){R.getRGB(tc,Vh(i)),e.buffers.color.setClear(tc.r,tc.g,tc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,y(a,o)},render:g,addToRenderList:v,dispose:S}}function jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,B,D,H,V){let W=!1,O=f(I,H,D,B);r!==O&&(r=O,c(r.object)),W=u(I,H,D,V),W&&p(I,H,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(I,B,D,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,B,D,H){let V=H.wireframe===!0,W=n[B.id];W===void 0&&(W={},n[B.id]=W);let O=I.isInstancedMesh===!0?I.id:0,N=W[O];N===void 0&&(N={},W[O]=N);let F=N[D.id];F===void 0&&(F={},N[D.id]=F);let G=F[V];return G===void 0&&(G=d(l()),F[V]=G),G}function d(I){let B=[],D=[],H=[];for(let V=0;V<e;V++)B[V]=0,D[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:H,object:I,attributes:{},index:null}}function u(I,B,D,H){let V=r.attributes,W=B.attributes,O=0,N=D.getAttributes();for(let F in N)if(N[F].location>=0){let K=V[F],tt=W[F];if(tt===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),K===void 0||K.attribute!==tt||tt&&K.data!==tt.data)return!0;O++}return r.attributesNum!==O||r.index!==H}function p(I,B,D,H){let V={},W=B.attributes,O=0,N=D.getAttributes();for(let F in N)if(N[F].location>=0){let K=W[F];K===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let tt={};tt.attribute=K,K&&K.data&&(tt.data=K.data),V[F]=tt,O++}r.attributes=V,r.attributesNum=O,r.index=H}function x(){let I=r.newAttributes;for(let B=0,D=I.length;B<D;B++)I[B]=0}function m(I){g(I,0)}function g(I,B){let D=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;D[I]=1,H[I]===0&&(i.enableVertexAttribArray(I),H[I]=1),V[I]!==B&&(i.vertexAttribDivisor(I,B),V[I]=B)}function v(){let I=r.newAttributes,B=r.enabledAttributes;for(let D=0,H=B.length;D<H;D++)B[D]!==I[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function y(I,B,D,H,V,W,O){O===!0?i.vertexAttribIPointer(I,B,D,V,W):i.vertexAttribPointer(I,B,D,H,V,W)}function S(I,B,D,H){x();let V=H.attributes,W=D.getAttributes(),O=B.defaultAttributeValues;for(let N in W){let F=W[N];if(F.location>=0){let G=V[N];if(G===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let K=G.normalized,tt=G.itemSize,st=t.get(G);if(st===void 0)continue;let X=st.buffer,et=st.type,ot=st.bytesPerElement,xt=et===i.INT||et===i.UNSIGNED_INT||G.gpuType===ml;if(G.isInterleavedBufferAttribute){let lt=G.data,vt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Yt=G.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Nt=0;Nt<F.locationSize;Nt++)g(F.location+Nt,lt.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Nt=0;Nt<F.locationSize;Nt++)m(F.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Nt=0;Nt<F.locationSize;Nt++)y(F.location+Nt,tt/F.locationSize,et,K,vt*ot,(Yt+tt/F.locationSize*Nt)*ot,xt)}else{if(G.isInstancedBufferAttribute){for(let lt=0;lt<F.locationSize;lt++)g(F.location+lt,G.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let lt=0;lt<F.locationSize;lt++)m(F.location+lt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let lt=0;lt<F.locationSize;lt++)y(F.location+lt,tt/F.locationSize,et,K,tt*ot,tt/F.locationSize*lt*ot,xt)}}else if(O!==void 0){let K=O[N];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(F.location,K);break;case 3:i.vertexAttrib3fv(F.location,K);break;case 4:i.vertexAttrib4fv(F.location,K);break;default:i.vertexAttrib1fv(F.location,K)}}}}v()}function R(){T();for(let I in n){let B=n[I];for(let D in B){let H=B[D];for(let V in H){let W=H[V];for(let O in W)h(W[O].object),delete W[O];delete H[V]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let B=n[I.id];for(let D in B){let H=B[D];for(let V in H){let W=H[V];for(let O in W)h(W[O].object),delete W[O];delete H[V]}}delete n[I.id]}function _(I){for(let B in n){let D=n[B];for(let H in D){let V=D[H];if(V[I.id]===void 0)continue;let W=V[I.id];for(let O in W)h(W[O].object),delete W[O];delete V[I.id]}}}function M(I){for(let B in n){let D=n[B],H=I.isInstancedMesh===!0?I.id:0,V=D[H];if(V!==void 0){for(let W in V){let O=V[W];for(let N in O)h(O[N].object),delete O[N];delete V[W]}delete D[H],Object.keys(D).length===0&&delete n[B]}}}function T(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Qx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ni&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==An&&_!==Fn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:R,samples:b}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,S=g.clippingState||null;l.value=S,S=h(p,d,y,u);for(let R=0;R!==y;++R)S[R]=e[R];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,S=u;y!==x;++y,S+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var wd=256,n_=3,i_=20,Wd=256,Xd=16,s_=3,r_=new k,a_=new Bt,Er=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=r_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(a_));let m=new yr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wd,jl(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===as?this._setSize(t.image.length===0?wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ic(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o_(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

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
	`)}function l_(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function c_(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ea||u===Ta)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Fa(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===Ea||u===Ta,x=u===Ui||u===as;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Er(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Er(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===Ea?d.mapping=Ui:u===Ta&&(d.mapping=as),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,y=m.count>=65535?ea:ta,S=new y(Math.ceil(v/3)*6,1),R=S.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,T=0;M<v;M+=3){let A=_[M+0],I=_[M+1],B=_[M+2];R[T++]=A,R[T++]=I,R[T++]=I,R[T++]=B,R[T++]=B,R[T++]=A}}else{g=m.version;for(let _=0,M=0;_<v;_+=3){let T=_+0,A=_+1,I=_+2;R[M++]=T,R[M++]=A,R[M++]=A,R[M++]=I,R[M++]=I,R[M++]=T}}S.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function d_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let T=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let S=o.attributes.position.count*y,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*R*4*f),_=new As(b,S,R,f);_.type=Fn,_.needsUpdate=!0;let M=y*4;for(let A=0;A<f;A++){let I=m[A],B=g[A],D=v[A],H=S*R*4*A;for(let V=0;V<I.count;V++){let W=V*M;u===!0&&(s.fromBufferAttribute(I,V),b[H+W+0]=s.x,b[H+W+1]=s.y,b[H+W+2]=s.z,b[H+W+3]=0),p===!0&&(s.fromBufferAttribute(B,V),b[H+W+4]=s.x,b[H+W+5]=s.y,b[H+W+6]=s.z,b[H+W+7]=0),x===!0&&(s.fromBufferAttribute(D,V),b[H+W+8]=s.x,b[H+W+9]=s.y,b[H+W+10]=s.z,b[H+W+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new mt(S,R)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var x_={[Sh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function __(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ie;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));let f=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ae(h,f),u=new Ds(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,y=[],S=!1,R=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let M=0;M<y.length;M++){let T=y[M];T.setSize&&T.setSize(b,_)}},this.setEffects=function(b){y=b,S=y.length>0&&y[0].isRenderPass===!0;let _=a.width,M=a.height;y.length>0&&o===null&&(o=new _n(_,M,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new _n(_,M,{type:On,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&y.some(A=>A.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new ti(_,M),r===!0&&(c.format=_i,c.type=Os)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let A=0;A<y.length;A++){let I=y[A];I.setSize&&I.setSize(_,M),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===xi&&y.length===0)return!1;if(v=_,_!==null){let M=_.width,T=_.height;(a.width!==M||a.height!==T)&&this.setSize(M,T)}return S===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),M=(_-R)/1e3;R=_;let T=a,A=o;for(let I=0;I<y.length;I++){let B=y[I];B.enabled!==!1&&(B.render(b,A,T,M),B.needsSwap!==!1&&(T=A,A=A===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},he.getTransfer(p)===ve&&(f.defines.SRGB_TRANSFER="");let I=x_[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(v),b.render(d,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var qd=new xn,Yd=new ti(1,1),$d=new ra(1),Zd=new As,Jd=new Go,Kd=new sa,Ed=[],Td=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ed[s];if(r===void 0&&(r=new Float32Array(s),Ed[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rc(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),Je(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),Je(e,n)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),Je(e,n)}}function T_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function ac(i){return i.version===0&&(i.compareFunction=Bh,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ac(Yd):r=qd,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jd,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ac($d):r=Kd,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zd,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return w_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function H_(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function G_(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function V_(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function $_(i,t){i.uniform3iv(this.addr,t)}function Z_(i,t){i.uniform4iv(this.addr,t)}function J_(i,t){i.uniform1uiv(this.addr,t)}function K_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function tv(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ac(Yd):a=qd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jd,r[a])}function nv(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ac($d):a=Kd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function iv(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function sv(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return K_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function Id(i,t){i.seq.push(t),i.map[t.id]=t}function rv(i,t,e){let n=i.name,s=n.length;for(Yh.lastIndex=0;;){let r=Yh.exec(n),a=Yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Id(e,c===void 0?new Jh(o,i,t):new Kh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new jh(o),Id(e,f)),e=f}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var av=37297,ov=0;function lv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ld=new ne;function cv(i){he._getMatrix(Ld,he.workingColorSpace,i);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(t),o)}else return r}function hv(i,t){let e=cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[Sh]:"Linear",[bh]:"Reinhard",[wh]:"Cineon",[wa]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[Eh]:"Custom"};function fv(i,t){let e=uv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ec=new k;function dv(){he.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function mv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ua(i){return i!==""}function Nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(xv,_v)}function _v(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(vv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mv={[Ns]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Sv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[as]:"ENVMAP_MODE_REFRACTION"};function wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[dl]:"ENVMAP_BLENDING_MULTIPLY",[jf]:"ENVMAP_BLENDING_MIX",[Qf]:"ENVMAP_BLENDING_ADD"};function Tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wv(e),f=Tv(e),d=pv(e),u=mv(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ua).join(`
`),m.length>0&&(m+=`
`)):(x=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),m=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?re.tonemapping_pars_fragment:"",e.toneMapping!==xi?fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=Qh(a),a=Nd(a,e),a=Ud(a,e),o=Qh(o),o=Nd(o,e),o=Ud(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,y=g+m+o,S=Pd(s,s.VERTEX_SHADER,v),R=Pd(s,s.FRAGMENT_SHADER,y);s.attachShader(p,S),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(R)||"",H=I.trim(),V=B.trim(),W=D.trim(),O=!0,N=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,R);else{let F=Dd(s,S,"vertex"),G=Dd(s,R,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+F+`
`+G)}else H!==""?qt("WebGLProgram: Program Info Log:",H):(V===""||W==="")&&(N=!1);N&&(A.diagnostics={runnable:O,programLog:H,vertexShader:{log:V,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(R),_=new wr(s,p),M=gv(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,av)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var Rv=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eu(t),e.set(t,n)),n}},eu=class{constructor(t){this.id=Rv++,this.code=t,this.usedTimes=0}};function Cv(i){return i===os||i===Pa||i===La}function Iv(i,t,e,n,s,r){let a=new Kr,o=new tu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,T,A,I,B){let D=A.fog,H=I.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||V,W),N=d[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let G=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,K=G!==void 0?G.length:0,tt=0;H.morphAttributes.position!==void 0&&(tt=1),H.morphAttributes.normal!==void 0&&(tt=2),H.morphAttributes.color!==void 0&&(tt=3);let st,X,et,ot;if(N){let It=yi[N];st=It.vertexShader,X=It.fragmentShader}else{st=_.vertexShader,X=_.fragmentShader;let It=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,It,se),et=It.id,ot=se.id}let xt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),vt=I.isInstancedMesh===!0,Yt=I.isBatchedMesh===!0,Nt=!!_.map,Xt=!!_.matcap,Ht=!!O,nt=Ht&&O.isPMREMTexture===!0,dt=!!_.aoMap,pt=!!_.lightMap,St=!!_.bumpMap&&_.wireframe===!1,ft=!!_.normalMap,Lt=!!_.displacementMap,Rt=!!_.emissiveMap,Kt=!!_.metalnessMap,Vt=!!_.roughnessMap,ee=_.anisotropy>0,U=_.clearcoat>0,Me=_.diffuseRoughness>0,jt=_.dispersion>0,de=_.retroreflectivity>0,gt=_.iridescence>0,Se=_.sheen>0,Ut=_.transmission>0,$t=ee&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,w=U&&!!_.clearcoatNormalMap,q=U&&!!_.clearcoatRoughnessMap,ct=Me&&!!_.diffuseRoughnessMap,at=gt&&!!_.iridescenceMap,yt=gt&&!!_.iridescenceThicknessMap,bt=Se&&!!_.sheenColorMap,it=Se&&!!_.sheenRoughnessMap,rt=!!_.specularMap,Mt=!!_.specularColorMap,Dt=!!_.specularIntensityMap,P=Ut&&!!_.transmissionMap,Q=Ut&&!!_.thicknessMap,ht=!!_.gradientMap,_t=!!_.alphaMap,Tt=_.alphaTest>0,Ct=!!_.alphaHash,Jt=!!_.extensions,ut=xi;_.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ie=nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Gt={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:X,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Yt,batchingColor:Yt&&I._colorsTexture!==null,instancing:vt,instancingColor:vt&&I.instanceColor!==null,instancingMorph:vt&&I.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:Xt,envMap:Ht,envMapMode:Ht&&O.mapping,envMapPMREM:nt,envMapMaxLod:nt?ie.length-1:null,envMapSize:nt?ie[0].width:null,aoMap:dt,lightMap:pt,bumpMap:St,normalMap:ft,displacementMap:Lt,emissiveMap:Rt,normalMapObjectSpace:ft&&_.normalMapType===nd,normalMapTangentSpace:ft&&_.normalMapType===Da,packedNormalMap:ft&&_.normalMapType===Da&&Cv(_.normalMap.format),metalnessMap:Kt,roughnessMap:Vt,anisotropy:ee,anisotropyMap:$t,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:Me,diffuseRoughnessMap:ct,dispersion:jt,retroreflection:de,iridescence:gt,iridescenceMap:at,iridescenceThicknessMap:yt,sheen:Se,sheenColorMap:bt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:Mt,specularIntensityMap:Dt,transmission:Ut,transmissionMap:P,thicknessMap:Q,gradientMap:ht,opaque:_.transparent===!1&&_.blending===rs&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Tt,alphaHash:Ct,combine:_.combine,mapUv:Nt&&u(_.map.channel),aoMapUv:dt&&u(_.aoMap.channel),lightMapUv:pt&&u(_.lightMap.channel),bumpMapUv:St&&u(_.bumpMap.channel),normalMapUv:ft&&u(_.normalMap.channel),displacementMapUv:Lt&&u(_.displacementMap.channel),emissiveMapUv:Rt&&u(_.emissiveMap.channel),metalnessMapUv:Kt&&u(_.metalnessMap.channel),roughnessMapUv:Vt&&u(_.roughnessMap.channel),anisotropyMapUv:$t&&u(_.anisotropyMap.channel),clearcoatMapUv:C&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&u(_.sheenRoughnessMap.channel),specularMapUv:rt&&u(_.specularMap.channel),specularColorMapUv:Mt&&u(_.specularColorMap.channel),specularIntensityMapUv:Dt&&u(_.specularIntensityMap.channel),transmissionMapUv:P&&u(_.transmissionMap.channel),thicknessMapUv:Q&&u(_.thicknessMap.channel),alphaMapUv:_t&&u(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ft||ee),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Nt||_t),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:tt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Rt&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)M.push(T),M.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=d[_.type],T;if(M){let A=yi[M];T=Ql.clone(A.uniforms)}else T=_.uniforms;return T}function y(_,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new Av(i,M,_,s),c.push(T),h.set(M,T)),T}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:b}}function Pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,x,m,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,u,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let y=o(d,u,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(d,u,p,x,m,g){let v=o(d,u,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||Lv),n.length>1&&n.sort(u||Bd),s.length>1&&s.sort(u||Bd)}function f(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Dv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new zd,i.set(n,[a])):s>=r.length?(a=new zd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Bt};break;case"SpotLight":e={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fv=0;function Ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){let t=new Nv,e=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ye,a=new ye;function o(c){let h=0,f=0,d=0,u=0,p=0,x=0,m=0,g=0,v=0,y=0,S=0,R=0,b=0,_=0,M=0,T=0;c.sort(Ov);for(let I=0,B=c.length;I<B;I++){let D=c[I],H=D.color,V=D.intensity,W=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===os?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*V,f+=H.g*V,d+=H.b*V;else if(D.isSunLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=O;let K=F.getViewportCount();for(let tt=0;tt<K;tt++)n.sunShadowMatrix[x+tt]=F.getMatrix(tt),n.sunShadowCascade[x+tt]=F._cascadeData[tt];x+=K,p++}n.sun[u]=N,u++}else if(D.isDirectionalLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=D.shadow.matrix,R++}n.directional[m]=N,m++}else if(D.isSpotLight){let N=t.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(H).multiplyScalar(V),N.distance=W,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[v]=N;let F=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,F.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=F.matrix,D.castShadow){let G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=O,_++}v++}else if(D.isRectAreaLight){let N=t.get(D);N.color.copy(H).multiplyScalar(V),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=N,y++}else if(D.isPointLight){let N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let F=D.shadow,G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=N,g++}else if(D.isHemisphereLight){let N=t.get(D);N.skyColor.copy(D.color).multiplyScalar(V),N.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[S]=N,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==R||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,A.sunLength=u,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=R,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=M,n.version=Fv++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let S=c[v];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function kd(i){let t=new Bv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kd(i),t.set(s,[o])):r>=a.length?(o=new kd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
}`,Gv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Vv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Hd=new ye,Na=new k,$h=new k;function Wv(i,t,e){let n=new ji,s=new mt,r=new mt,a=new Ce,o=new tl,l=new el,c={},h=e.maxTextureSize,f={[ss]:en,[en]:ss,[Tn]:Tn},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:kv,fragmentShader:Hv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let g=this.type;this.render=function(b,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Df&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let T=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Us),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=b.length;H<V;H++){let W=b[H],O=W.shadow;if(O===void 0){qt("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let N=O.getFrameExtents();s.multiply(N),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,O.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=F,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Mr){if(W.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new _n(s.x,s.y,{format:os,type:On,minFilter:tn,magFilter:tn,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new ti(s.x,s.y,Fn),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=hi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be}else W.isPointLight?(O.map=new Fa(s.x),O.map.depthTexture=new ra(s.x,Un)):(O.map=new _n(s.x,s.y),O.map.depthTexture=new ti(s.x,s.y,Un)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=hi,this.type===Ns?(O.map.depthTexture.compareFunction=F?Oh:Fh,O.map.depthTexture.minFilter=tn,O.map.depthTexture.magFilter=tn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let G=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,M);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let tt=0;tt<G;tt++){let st=O.getCamera(tt);if(W.isPointLight){let X=O.camera,et=O.matrix,ot=W.distance||X.far;ot!==X.far&&(X.far=ot,X.updateProjectionMatrix()),Na.setFromMatrixPosition(W.matrixWorld),X.position.copy(Na),$h.copy(X.position),$h.add(Gv[tt]),X.up.copy(Vv[tt]),X.lookAt($h),X.updateMatrixWorld(),et.makeTranslation(-Na.x,-Na.y,-Na.z),Hd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Hd,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(tt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),B.viewport(a)}n=O.getFrustum(tt),S(_,M,st,W,K,this.type)}O.isPointLightShadow!==!0&&this.type===Mr&&v(O,M),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,A,I)};function v(b,_){let M=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(s.x,s.y,{format:os,type:On}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,M,u,x,null)}function y(b,_,M,T){let A=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=A.uuid,D=_.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let V=H[D];V===void 0&&(V=A.clone(),H[D]=V,_.addEventListener("dispose",R)),A=V}if(A.visible=_.visible,A.wireframe=_.wireframe,T===Mr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=M}return A}function S(b,_,M,T,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Mr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let H=t.update(b),V=b.material;if(Array.isArray(V)){let W=H.groups;for(let O=0,N=W.length;O<N;O++){let F=W[O],G=V[F.materialIndex];if(G&&G.visible){let K=y(b,G,T,I);b.onBeforeShadow(i,b,_,M,H,K,F),i.renderBufferDirect(M,null,H,K,b,F),b.onAfterShadow(i,b,_,M,H,K,F)}}}else if(V.visible){let W=y(b,V,T,I);b.onBeforeShadow(i,b,_,M,H,W,null),i.renderBufferDirect(M,null,H,W,b,null),b.onAfterShadow(i,b,_,M,H,W,null)}}let D=b.children;for(let H=0,V=D.length;H<V;H++)S(D[H],_,M,T,A,I)}function R(b){b.target.removeEventListener("dispose",R);for(let M in c){let T=c[M],A=b.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function Xv(i,t){function e(){let P=!1,Q=new Ce,ht=null,_t=new Ce(0,0,0,0);return{setMask:function(Tt){ht!==Tt&&!P&&(i.colorMask(Tt,Tt,Tt,Tt),ht=Tt)},setLocked:function(Tt){P=Tt},setClear:function(Tt,Ct,Jt,ut,ie){ie===!0&&(Tt*=ut,Ct*=ut,Jt*=ut),Q.set(Tt,Ct,Jt,ut),_t.equals(Q)===!1&&(i.clearColor(Tt,Ct,Jt,ut),_t.copy(Q))},reset:function(){P=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let P=!1,Q=!1,ht=null,_t=null,Tt=null;return{setReversed:function(Ct){if(Q!==Ct){let Jt=t.get("EXT_clip_control");Ct?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),Q=Ct;let ut=Tt;Tt=null,this.setClear(ut)}},getReversed:function(){return Q},setTest:function(Ct){Ct?lt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Ct){ht!==Ct&&!P&&(i.depthMask(Ct),ht=Ct)},setFunc:function(Ct){if(Q&&(Ct=dd[Ct]),_t!==Ct){switch(Ct){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ct}},setLocked:function(Ct){P=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,Q&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){P=!1,ht=null,_t=null,Tt=null,Q=!1}}}function s(){let P=!1,Q=null,ht=null,_t=null,Tt=null,Ct=null,Jt=null,ut=null,ie=null;return{setTest:function(Gt){P||(Gt?lt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Gt){Q!==Gt&&!P&&(i.stencilMask(Gt),Q=Gt)},setFunc:function(Gt,It,se){(ht!==Gt||_t!==It||Tt!==se)&&(i.stencilFunc(Gt,It,se),ht=Gt,_t=It,Tt=se)},setOp:function(Gt,It,se){(Ct!==Gt||Jt!==It||ut!==se)&&(i.stencilOp(Gt,It,se),Ct=Gt,Jt=It,ut=se)},setLocked:function(Gt){P=Gt},setClear:function(Gt){ie!==Gt&&(i.clearStencil(Gt),ie=Gt)},reset:function(){P=!1,Q=null,ht=null,_t=null,Tt=null,Ct=null,Jt=null,ut=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,S=null,R=null,b=null,_=null,M=new Bt(0,0,0),T=0,A=!1,I=null,B=null,D=null,H=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,N=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=N>=2);let G=null,K={},tt=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),X=new Ce().fromArray(tt),et=new Ce().fromArray(st);function ot(P,Q,ht,_t){let Tt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(P,Ct),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<ht;Jt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Q+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Ct}let xt={};xt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(cr),ft(!1),Lt(xh),lt(i.CULL_FACE),pt(Us);function lt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function vt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Yt(P,Q){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Q&&d[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),d[i.DRAW_FRAMEBUFFER]=Q,d[i.READ_FRAMEBUFFER]=Q,!0):d[P]===Q?!1:(i.bindFramebuffer(P,Q),d[P]=Q,!0)}function Nt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function Xt(P,Q){let ht=p,_t=!1;if(P){ht=u.get(Q),ht===void 0&&(ht=[],u.set(Q,ht));let Tt=P.textures;if(ht.length!==Tt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Jt=Tt.length;Ct<Jt;Ct++)ht[Ct]=i.COLOR_ATTACHMENT0+Ct;ht.length=Tt.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function Ht(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let nt={[Fs]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};nt[Of]=i.MIN,nt[Bf]=i.MAX;let dt={[zf]:i.ZERO,[kf]:i.ONE,[Hf]:i.SRC_COLOR,[yh]:i.SRC_ALPHA,[Yf]:i.SRC_ALPHA_SATURATE,[Xf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[Mh]:i.ONE_MINUS_SRC_ALPHA,[qf]:i.ONE_MINUS_DST_COLOR,[Wf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Zf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(P,Q,ht,_t,Tt,Ct,Jt,ut,ie,Gt){if(P===Us){m===!0&&(vt(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),P!==Nf){if(P!==g||Gt!==A){if((v!==Fs||R!==Fs)&&(i.blendEquation(i.FUNC_ADD),v=Fs,R=Fs),Gt)switch(P){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",P);break}else switch(P){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",P);break}y=null,S=null,b=null,_=null,M.set(0,0,0),T=0,g=P,A=Gt}return}Tt=Tt||Q,Ct=Ct||ht,Jt=Jt||_t,(Q!==v||Tt!==R)&&(i.blendEquationSeparate(nt[Q],nt[Tt]),v=Q,R=Tt),(ht!==y||_t!==S||Ct!==b||Jt!==_)&&(i.blendFuncSeparate(dt[ht],dt[_t],dt[Ct],dt[Jt]),y=ht,S=_t,b=Ct,_=Jt),(ut.equals(M)===!1||ie!==T)&&(i.blendColor(ut.r,ut.g,ut.b,ie),M.copy(ut),T=ie),g=P,A=!1}function St(P,Q){P.side===Tn?vt(i.CULL_FACE):lt(i.CULL_FACE);let ht=P.side===en;Q&&(ht=!ht),ft(ht),P.blending===rs&&P.transparent===!1?pt(Us):pt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let _t=P.stencilWrite;o.setTest(_t),_t&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Kt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(P){I!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),I=P)}function Lt(P){P!==Pf?(lt(i.CULL_FACE),P!==B&&(P===xh?i.cullFace(i.BACK):P===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),B=P}function Rt(P){P!==D&&(O&&i.lineWidth(P),D=P)}function Kt(P,Q,ht){P?(lt(i.POLYGON_OFFSET_FILL),(H!==Q||V!==ht)&&(H=Q,V=ht,a.getReversed()&&(Q=-Q,ht=-ht),i.polygonOffset(Q,ht))):vt(i.POLYGON_OFFSET_FILL)}function Vt(P){P?lt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function ee(P){P===void 0&&(P=i.TEXTURE0+W-1),G!==P&&(i.activeTexture(P),G=P)}function U(P,Q,ht){ht===void 0&&(G===null?ht=i.TEXTURE0+W-1:ht=G);let _t=K[ht];_t===void 0&&(_t={type:void 0,texture:void 0},K[ht]=_t),(_t.type!==P||_t.texture!==Q)&&(G!==ht&&(i.activeTexture(ht),G=ht),i.bindTexture(P,Q||xt[P]),_t.type=P,_t.texture=Q)}function Me(){let P=K[G];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function gt(){try{i.texSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Se(){try{i.texSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function q(){try{i.texImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function ct(){try{i.texImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function at(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function yt(P,Q){f[P]!==Q&&(i.pixelStorei(P,Q),f[P]=Q)}function bt(P){X.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function it(P){et.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),et.copy(P))}function rt(P,Q){let ht=c.get(Q);ht===void 0&&(ht=new WeakMap,c.set(Q,ht));let _t=ht.get(P);_t===void 0&&(_t=i.getUniformBlockIndex(Q,P.name),i.uniformBlockBinding(Q,_t,_t),ht.set(P,_t))}function Mt(P,Q,ht){let Tt=c.get(Q).get(P);l[Tt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ht),l[Tt]=ht)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,K={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,S=null,R=null,b=null,_=null,M=new Bt(0,0,0),T=0,A=!1,I=null,B=null,D=null,H=null,V=null,X.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:vt,bindFramebuffer:Yt,getBoundFramebuffer:Nt,drawBuffers:Xt,useProgram:Ht,setBlending:pt,setMaterial:St,setFlipSided:ft,setCullFace:Lt,setLineWidth:Rt,setPolygonOffset:Kt,setScissorTest:Vt,activeTexture:ee,bindTexture:U,unbindTexture:Me,compressedTexImage2D:jt,compressedTexImage3D:de,texImage2D:q,texImage3D:ct,pixelStorei:yt,getParameter:at,updateUBOMapping:rt,uniformBlockBinding:Mt,texStorage2D:C,texStorage3D:w,texSubImage2D:gt,texSubImage3D:Se,compressedTexSubImage2D:Ut,compressedTexSubImage3D:$t,scissor:bt,viewport:it,reset:Dt}}function qv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Zr("canvas")}function v(C,w,q){let ct=1,at=$t(C);if((at.width>q||at.height>q)&&(ct=q/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(ct*at.width),bt=Math.floor(ct*at.height);d===void 0&&(d=g(yt,bt));let it=w?g(yt,bt):d;return it.width=yt,it.height=bt,it.getContext("2d").drawImage(C,0,0,yt,bt),qt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+yt+"x"+bt+")."),it}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function y(C){return C.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,w,q,ct,at,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=w;if(w===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8),q===i.UNSIGNED_SHORT&&bt&&(it=bt.R16_EXT),q===i.SHORT&&bt&&(it=bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),w===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8),q===i.UNSIGNED_SHORT&&bt&&(it=bt.RG16_EXT),q===i.SHORT&&bt&&(it=bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&bt&&(it=bt.RGB16_EXT),q===i.SHORT&&bt&&(it=bt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),w===i.RGBA){let rt=yt?$r:he.getTransfer(at);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=rt===ve?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&bt&&(it=bt.RGBA16_EXT),q===i.SHORT&&bt&&(it=bt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(C,w){let q;return C?w===null||w===Un||w===Os?q=i.DEPTH24_STENCIL8:w===Fn?q=i.DEPTH32F_STENCIL8:w===Sr&&(q=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===Os?q=i.DEPTH_COMPONENT24:w===Fn?q=i.DEPTH_COMPONENT32F:w===Sr&&(q=i.DEPTH_COMPONENT16),q}function M(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==tn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),x.register(C,w,w)}function A(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function I(C){D(C.target)}function B(C){H(C.target)}function D(C){C.removeEventListener("dispose",I),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function H(C){C.removeEventListener("dispose",B),A(C),N(C)}function V(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?H(w):D(w))}p.clear(),f.clear()}function W(C){let w=n.get(C);if(w.__webglInit===void 0)return;let q=C.source,ct=u.get(q);if(ct){let at=ct[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&O(C),Object.keys(ct).length===0&&u.delete(q)}n.remove(C)}function O(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let q=C.source,ct=u.get(q);delete ct[w.__cacheKey],a.memory.textures--}function N(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&D(q),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let yt=0;yt<w.__webglFramebuffer[at].length;yt++)i.deleteFramebuffer(w.__webglFramebuffer[at][yt]);else i.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)i.deleteFramebuffer(w.__webglFramebuffer[at]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=C.textures;for(let at=0,yt=ct.length;at<yt;at++){let bt=n.get(ct[at]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ct[at])}n.remove(C)}let F=0;function G(){F=0}function K(){return F}function tt(C){F=C}function st(){let C=F;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function X(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function et(C,w){let q=n.get(C);if(C.isVideoTexture&&Se(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let ct=C.image;if(ct===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(q,C,w);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function ot(C,w){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){pt(q,C,w);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function xt(C,w){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){pt(q,C,w);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function lt(C,w){let q=n.get(C);if(C.version>0&&q.__version!==C.version){St(q,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let vt={[Ts]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},Yt={[Be]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Ch]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[td]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Nt={[sd]:i.NEVER,[Bh]:i.ALWAYS,[rd]:i.LESS,[Fh]:i.LEQUAL,[ad]:i.EQUAL,[Oh]:i.GEQUAL,[od]:i.GREATER,[ld]:i.NOTEQUAL};function Xt(C,w){let q=w.magFilter,ct=w.minFilter;if(w.type===Fn&&w.format!==hi&&w.format!==_i&&t.has("OES_texture_float_linear")===!1&&((q!==Be||ct!==Be&&ct!==pl)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Be,ct=ct!==Be&&ct!==tn&&w.mipmaps.length>0?pl:Be),i.texParameteri(C,i.TEXTURE_WRAP_S,vt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,vt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,vt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Yt[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Yt[ct]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Be||w.minFilter!==Ch&&w.minFilter!==Fi||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ht(C,w){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),T(w));let ct=w.source,at=u.get(ct);at===void 0&&(at={},u.set(ct,at));let yt=X(w);if(yt!==C.__cacheKey){at[yt]===void 0&&(at[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[yt].usedTimes++;let bt=at[C.__cacheKey];bt!==void 0&&(at[C.__cacheKey].usedTimes--,bt.usedTimes===0&&O(w)),C.__cacheKey=yt,C.__webglTexture=at[yt].texture}return q}function nt(C,w,q){return Math.floor(Math.floor(C/q)/w)}function dt(C,w,q,ct){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,ct,w.data);else{yt.sort((Dt,P)=>Dt.start-P.start);let bt=0;for(let Dt=1;Dt<yt.length;Dt++){let P=yt[bt],Q=yt[Dt],ht=P.start+P.count,_t=nt(Q.start,w.width,4),Tt=nt(P.start,w.width,4);Q.start<=ht+1&&_t===Tt&&nt(Q.start+Q.count-1,w.width,4)===_t?P.count=Math.max(P.count,Q.start+Q.count-P.start):(++bt,yt[bt]=Q)}yt.length=bt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Dt=0,P=yt.length;Dt<P;Dt++){let Q=yt[Dt],ht=Math.floor(Q.start/4),_t=Math.ceil(Q.count/4),Tt=ht%w.width,Ct=Math.floor(ht/w.width),Jt=_t,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Ct,Jt,ut,q,ct,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function pt(C,w,q){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let at=Ht(C,w),yt=w.source;e.bindTexture(ct,C.__webglTexture,i.TEXTURE0+q);let bt=n.get(yt);if(yt.version!==bt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ut=he.getPrimaries(he.workingColorSpace),ie=w.colorSpace===Oi?null:he.getPrimaries(w.colorSpace),Gt=w.colorSpace===Oi||ut===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let rt=v(w.image,!1,s.maxTextureSize);rt=Ut(w,rt);let Mt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),P=b(w.internalFormat,Mt,Dt,w.normalized,w.colorSpace,w.isVideoTexture);Xt(ct,w);let Q,ht=w.mipmaps,_t=w.isVideoTexture!==!0,Tt=bt.__version===void 0||at===!0,Ct=yt.dataReady,Jt=M(w,rt);if(w.isDepthTexture)P=_(w.format===_i,w.type),Tt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,P,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,P,rt.width,rt.height,0,Mt,Dt,null));else if(w.isDataTexture)if(ht.length>0){_t&&Tt&&e.texStorage2D(i.TEXTURE_2D,Jt,P,ht[0].width,ht[0].height);for(let ut=0,ie=ht.length;ut<ie;ut++)Q=ht[ut],_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,Mt,Dt,Q.data):e.texImage2D(i.TEXTURE_2D,ut,P,Q.width,Q.height,0,Mt,Dt,Q.data);w.generateMipmaps=!1}else _t?(Tt&&e.texStorage2D(i.TEXTURE_2D,Jt,P,rt.width,rt.height),Ct&&dt(w,rt,Mt,Dt)):e.texImage2D(i.TEXTURE_2D,0,P,rt.width,rt.height,0,Mt,Dt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_t&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,P,ht[0].width,ht[0].height,rt.depth);for(let ut=0,ie=ht.length;ut<ie;ut++)if(Q=ht[ut],w.format!==ni)if(Mt!==null)if(_t){if(Ct)if(w.layerUpdates.size>0){let Gt=qh(Q.width,Q.height,w.format,w.type);for(let It of w.layerUpdates){let se=Q.data.subarray(It*Gt/Q.data.BYTES_PER_ELEMENT,(It+1)*Gt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,It,Q.width,Q.height,1,Mt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,rt.depth,Mt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,P,Q.width,Q.height,rt.depth,0,Q.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,rt.depth,Mt,Dt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,P,Q.width,Q.height,rt.depth,0,Mt,Dt,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_t&&Tt&&e.texStorage2D(i.TEXTURE_2D,Jt,P,ht[0].width,ht[0].height);for(let ut=0,ie=ht.length;ut<ie;ut++)Q=ht[ut],w.format!==ni?Mt!==null?_t?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,Mt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,P,Q.width,Q.height,0,Q.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,Mt,Dt,Q.data):e.texImage2D(i.TEXTURE_2D,ut,P,Q.width,Q.height,0,Mt,Dt,Q.data)}else if(w.isDataArrayTexture)if(_t){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,P,rt.width,rt.height,rt.depth),Ct)if(w.layerUpdates.size>0){let ut=qh(rt.width,rt.height,w.format,w.type);for(let ie of w.layerUpdates){let Gt=rt.data.subarray(ie*ut/rt.data.BYTES_PER_ELEMENT,(ie+1)*ut/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,rt.width,rt.height,1,Mt,Dt,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Dt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,rt.width,rt.height,rt.depth,0,Mt,Dt,rt.data);else if(w.isData3DTexture)_t?(Tt&&e.texStorage3D(i.TEXTURE_3D,Jt,P,rt.width,rt.height,rt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Dt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,P,rt.width,rt.height,rt.depth,0,Mt,Dt,rt.data);else if(w.isFramebufferTexture){if(Tt)if(_t)e.texStorage2D(i.TEXTURE_2D,Jt,P,rt.width,rt.height);else{let ut=rt.width,ie=rt.height;for(let Gt=0;Gt<Jt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,P,ut,ie,0,Mt,Dt,null),ut>>=1,ie>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ut){ut.appendChild(rt),f.add(w),ut.onpaint=se=>{let We=se.changedElements;for(let Wn of f)We.includes(Wn.image)&&(Wn.needsUpdate=!0)},ut.requestPaint();return}let ie;try{ie=ut.getElementImageDefaultSize(rt)}catch(se){if(se.name!=="InvalidStateError")throw se;ut.requestPaint();return}let Gt=Math.ceil(ie.width),It=Math.ceil(ie.height);if(Gt===0||It===0)return;(Tt||C.__width!==Gt||C.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Gt,C.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Gt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(_t&&Tt){let ut=$t(ht[0]);e.texStorage2D(i.TEXTURE_2D,Jt,P,ut.width,ut.height)}for(let ut=0,ie=ht.length;ut<ie;ut++)Q=ht[ut],_t?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt,Dt,Q):e.texImage2D(i.TEXTURE_2D,ut,P,Mt,Dt,Q);w.generateMipmaps=!1}else if(_t){if(Tt){let ut=$t(rt);e.texStorage2D(i.TEXTURE_2D,Jt,P,ut.width,ut.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Dt,rt)}else e.texImage2D(i.TEXTURE_2D,0,P,Mt,Dt,rt);y(w)&&w.mipmapsAutoUpdate===!0&&S(ct),bt.__version=yt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function St(C,w,q){if(w.image.length!==6)return;let ct=Ht(C,w),at=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let yt=n.get(at);if(at.version!==yt.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let bt=he.getPrimaries(he.workingColorSpace),it=w.colorSpace===Oi?null:he.getPrimaries(w.colorSpace),rt=w.colorSpace===Oi||bt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Dt=w.image[0]&&w.image[0].isDataTexture,P=[];for(let It=0;It<6;It++)!Mt&&!Dt?P[It]=v(w.image[It],!0,s.maxCubemapSize):P[It]=Dt?w.image[It].image:w.image[It],P[It]=Ut(w,P[It]);let Q=P[0],ht=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Tt=b(w.internalFormat,ht,_t,w.normalized,w.colorSpace),Ct=w.isVideoTexture!==!0,Jt=yt.__version===void 0||ct===!0,ut=at.dataReady,ie=M(w,Q);Xt(i.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(Tt=_(w.format===_i,w.type),Jt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,Q.width,Q.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Tt,Q.width,Q.height,0,ht,_t,null)}else if(Mt){Ct&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Tt,Q.width,Q.height);for(let It=0;It<6;It++){Gt=P[It].mipmaps;for(let se=0;se<Gt.length;se++){let We=Gt[se];w.format!==ni?ht!==null?Ct?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,0,0,We.width,We.height,ht,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,Tt,We.width,We.height,0,We.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,0,0,We.width,We.height,ht,_t,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,Tt,We.width,We.height,0,ht,_t,We.data)}}}else{if(Gt=w.mipmaps,Ct&&Jt){Gt.length>0&&ie++;let It=$t(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Tt,It.width,It.height)}for(let It=0;It<6;It++)if(Dt){Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,P[It].width,P[It].height,ht,_t,P[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Tt,P[It].width,P[It].height,0,ht,_t,P[It].data);for(let se=0;se<Gt.length;se++){let Wn=Gt[se].image[It].image;Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,0,0,Wn.width,Wn.height,ht,_t,Wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,Tt,Wn.width,Wn.height,0,ht,_t,Wn.data)}}else{Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ht,_t,P[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Tt,ht,_t,P[It]);for(let se=0;se<Gt.length;se++){let We=Gt[se];Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,0,0,ht,_t,We.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,Tt,ht,_t,We.image[It])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),yt.__version=at.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ft(C,w,q,ct,at,yt){let bt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),rt=b(q.internalFormat,bt,it,q.normalized,q.colorSpace),Mt=n.get(w),Dt=n.get(q);if(Dt.__renderTarget=w,!Mt.__hasExternalTextures){let P=Math.max(1,w.width>>yt),Q=Math.max(1,w.height>>yt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,yt,rt,P,Q,w.depth,0,bt,it,null):e.texImage2D(at,yt,rt,P,Q,0,bt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,Dt.__webglTexture,0,de(w)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,Dt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ct=w.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,yt=_(w.stencilBuffer,at),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),yt,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),yt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,yt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,C)}else{let ct=w.textures;for(let at=0;at<ct.length;at++){let yt=ct[at],bt=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),rt=b(yt.internalFormat,bt,it,yt.normalized,yt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(w),rt,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(C,w,q){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(w.depthTexture);at.__renderTarget=w;let yt=ct?w.depthTexture.image[0]:w.depthTexture.image;(!at.__webglTexture||yt.width!==w.width||yt.height!==w.height)&&(yt.width=w.width,yt.height=w.height,w.depthTexture.needsUpdate=!0),ct?lt(w.depthTexture,0):et(w.depthTexture,0);let bt=at.__webglTexture,it=de(w),rt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Mt=w.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===hi)gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,rt,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,rt,bt,0);else if(w.depthTexture.format===_i)gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,rt,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,rt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(C){let w=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ct=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=ct}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)Rt(w.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?Rt(w.__webglFramebuffer[0],C,0):Rt(w.__webglFramebuffer,C,0);else if(q){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),Lt(w.__webglDepthbuffer[ct],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Lt(w.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(C,w,q){let ct=n.get(C);w!==void 0&&ft(ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Kt(C)}function ee(C){let w=C.texture,q=n.get(C),ct=n.get(w);C.addEventListener("dispose",B),T(C);let at=C.textures,yt=C.isWebGLCubeRenderTarget===!0,bt=at.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,a.memory.textures++),yt){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let rt=0;rt<w.mipmaps.length;rt++)q.__webglFramebuffer[it][rt]=i.createFramebuffer()}else q.__webglFramebuffer[it]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)q.__webglFramebuffer[it]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(bt)for(let it=0,rt=at.length;it<rt;it++){let Mt=n.get(at[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&gt(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let rt=at[it];q.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let Mt=r.convert(rt.format,rt.colorSpace),Dt=r.convert(rt.type),P=b(rt.internalFormat,Mt,Dt,rt.normalized,rt.colorSpace,C.isXRRenderTarget===!0),Q=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,q.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)ft(q.__webglFramebuffer[it][rt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else ft(q.__webglFramebuffer[it],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);y(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let it=0,rt=at.length;it<rt;it++){let Mt=at[it],Dt=n.get(Mt),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Dt.__webglTexture),Xt(P,Mt),ft(q.__webglFramebuffer,C,Mt,i.COLOR_ATTACHMENT0+it,P,0),y(Mt)&&S(P)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),Xt(it,w),w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)ft(q.__webglFramebuffer[rt],C,w,i.COLOR_ATTACHMENT0,it,rt);else ft(q.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,it,0);y(w)?S(it):w.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Kt(C)}function U(C){let w=C.textures;for(let q=0,ct=w.length;q<ct;q++){let at=w[q];if(y(at)&&at.mipmapsAutoUpdate===!0){let yt=R(C),bt=n.get(at).__webglTexture;e.bindTexture(yt,bt),S(yt),e.unbindTexture()}}}let Me=[];function jt(C){if(C.samples>0){if(gt(C)===!1){let w=C.textures,q=C.width,ct=C.height,at=i.COLOR_BUFFER_BIT,yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(C),it=w.length>1;if(it)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Dt=n.get(w[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,q,ct,0,0,q,ct,at,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Me.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Dt=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function gt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Se(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Ut(C,w){let q=C.colorSpace,ct=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Ki&&q!==Oi&&(he.getTransfer(q)===ve?(ct!==ni||at!==An)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),w}function $t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=tt,this.setTexture2D=et,this.setTexture2DArray=ot,this.setTexture3D=xt,this.setTextureCube=lt,this.rebindTextures=Vt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=gt,this.dispose=V}function Yv(i,t){function e(n,s=Oi){let r,a=he.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===ni)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===bl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pa||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===La||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:$v,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new nu,g={},v=e.getContextAttributes(),y=null,S=null,R=[],b=[],_=new mt,M=null,T=null,A=new cn;A.viewport=new Ce;let I=new cn;I.viewport=new Ce;let B=[A,I],D=new fl,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=R[X];return et===void 0&&(et=new dr,R[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=R[X];return et===void 0&&(et=new dr,R[X]=et),et.getGripSpace()},this.getHand=function(X){let et=R[X];return et===void 0&&(et=new dr,R[X]=et),et.getHandSpace()};function W(X){let et=b.indexOf(X.inputSource);if(et===-1)return;let ot=R[et];ot!==void 0&&(ot.update(X.inputSource,X.frame,c||a),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",N);for(let X=0;X<R.length;X++){let et=b[X];et!==null&&(b[X]=null,R[X].disconnect(et))}H=null,V=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(y),u=null,d=null,f=null,s=null,S=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",O),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,xt=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?_i:hi,xt=v.stencil?Os:Un);let vt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new _n(d.textureWidth,d.textureHeight,{format:ni,type:An,depthTexture:new ti(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new _n(u.framebufferWidth,u.framebufferHeight,{format:ni,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(X){for(let et=0;et<X.removed.length;et++){let ot=X.removed[et],xt=b.indexOf(ot);xt>=0&&(b[xt]=null,R[xt].disconnect(ot))}for(let et=0;et<X.added.length;et++){let ot=X.added[et],xt=b.indexOf(ot);if(xt===-1){for(let vt=0;vt<R.length;vt++)if(vt>=b.length){b.push(ot),xt=vt;break}else if(b[vt]===null){b[vt]=ot,xt=vt;break}if(xt===-1)break}let lt=R[xt];lt&&lt.connect(ot)}}function F(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,ot=X.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),D.near=I.near=A.near=et,D.far=I.far=A.far=ot,(H!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,V=D.far),D.layers.mask=X.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let xt=X.parent,lt=D.cameras;F(D,xt);for(let vt=0;vt<lt.length;vt++)F(lt[vt],xt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),G(X,D,xt)};function G(X,et,ot){ot===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Jr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return g[X]};let K=null;function tt(X,et){if(h=et.getViewerPose(c||a),p=et,h!==null){let ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let xt=!1;ot.length!==D.cameras.length&&(D.cameras.length=0,xt=!0);for(let Nt=0;Nt<ot.length;Nt++){let Xt=ot[Nt],Ht=null;if(u!==null)Ht=u.getViewport(Xt);else{let dt=f.getViewSubImage(d,Xt);Ht=dt.viewport,Nt===0&&(t.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(S))}let nt=B[Nt];nt===void 0&&(nt=new cn,nt.layers.enable(Nt),nt.viewport=new Ce,B[Nt]=nt),nt.matrix.fromArray(Xt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Xt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Nt===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),xt===!0&&D.cameras.push(nt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Nt=f.getDepthInformation(ot[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<ot.length;Nt++){let Xt=ot[Nt].camera;if(Xt){let Ht=g[Xt];Ht||(Ht=new aa,g[Xt]=Ht);let nt=f.getCameraImage(Xt);Ht.sourceTexture=nt}}}}for(let ot=0;ot<R.length;ot++){let xt=b[ot],lt=R[ot];xt!==null&&lt!==void 0&&lt.update(xt,et,c||a)}K&&K(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let st=new Gd;st.setAnimationLoop(tt),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},Jv=new ye,jd=new ne;jd.set(-1,0,0,0,1,0,0,0,1);function Kv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Vh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,S=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,t,e,n){let s={},r={};function a(v,y){let S=y.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,y){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(v,R);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let y=i.createBuffer(),S=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],S=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,_=S.length;b<_;b++){let M=S[b];if(Array.isArray(M))for(let T=0,A=M.length;T<A;T++)h(M[T],b,T,R);else h(M,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,S,R){if(d(v,y,S,R)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let T=0;T<_.length;T++){let A=_[T],I=x(A,!0);f(A,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function d(v,y,S,R){let b=v.value,_=y+"_"+S;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let M=R[_],T=!1;for(let A=0;A<b.length;A++)u(b[A],M,A)===!0&&(T=!0);return T}return u(b,R,_)}function u(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{let R=y[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let y=v.uniforms,S=0,R=16;for(let _=0,M=y.length;_<M;_++){let T=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,I=T.length;A<I;A++){let B=T[A],D=Array.isArray(B.value)?B.value:[B.value],H=Array.isArray(y[_])||Array.isArray(B.value),V=S;for(let O=0,N=D.length;O<N;O++){let F=D[O],G=x(F,H),K=S%R,tt=K%G.boundary,st=K+tt;S+=tt,st!==0&&R-st<G.storage&&(S+=R-st),O===0&&(V=S),S+=G.storage}let W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((S-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let b=S%R;return b>0&&(S+=R-b),v.__size=S,v.__cache={},this}function x(v,y){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function t1(){return vi===null&&(vi=new na(Qv,16,16,os,On),vi.name="DFG_LUT",vi.minFilter=tn,vi.magFilter=tn,vi.wrapS=li,vi.wrapT=li,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var sc=class{constructor(t={}){let{canvas:e=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=u,m=new Set([Ml,yl,vl]),g=new Set([An,Un,Sr,Os,gl,xl]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,B=null,D=null,H=null,V=null;this._outputColorSpace=ln;let W=0,O=0,N=null,F=-1,G=null,K=new Ce,tt=new Ce,st=null,X=new Bt(0),et=0,ot=e.width,xt=e.height,lt=1,vt=null,Yt=null,Nt=new Ce(0,0,ot,xt),Xt=new Ce(0,0,ot,xt),Ht=!1,nt=new ji,dt=new Vo,pt=!1,St=!1,ft=new ye,Lt=new k,Rt=new Ce,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function ee(){return N===null?lt:1}let U=n;function Me(E,z){return e.getContext(E,z)}let jt,de,gt,Se,Ut,$t,C,w,q,ct,at,yt,bt,it,rt,Mt,Dt,P,Q,ht,_t,Tt,Ct;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",It,!1),U===null){let z="webgl2";if(U=Me(z,E),U===null)throw Me(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(E){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Zt("WebGLRenderer: "+E.message),E}function Jt(){jt=new u_(U),jt.init(),_t=new Yv(U,jt),de=new t_(U,jt,t,_t),gt=new Xv(U,jt),de.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),D=U.createFramebuffer(),H=U.createFramebuffer(),V=U.createFramebuffer(),Se=new p_(U),Ut=new Pv,$t=new qv(U,jt,gt,Ut,de,_t,Se),C=new h_(A),w=new d0(U),Tt=new jx(U,w),q=new f_(U,w,Se,Tt),ct=new g_(U,q,w,Tt,Se),P=new m_(U,de,$t),rt=new e_(Ut),at=new Iv(A,C,jt,de,Tt,rt),yt=new Kv(A,Ut),bt=new Dv,it=new zv(jt),Dt=new Kx(A,C,gt,ct,p,l),Mt=new Wv(A,ct,de),Ct=new jv(U,Se,de,gt),Q=new Qx(U,jt,Se),ht=new d_(U,jt,Se),Se.programs=at.programs,A.capabilities=de,A.extensions=jt,A.properties=Ut,A.renderLists=bt,A.shadowMap=Mt,A.state=gt,A.info=Se}x!==An&&(T=new __(x,e.width,e.height,o,s,r));let ut=new iu(A,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=jt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=jt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(E){E===void 0||E===lt||(lt=E,this.setSize(ot,xt,!1))},this.getSize=function(E){return E.set(ot,xt)},this.setSize=function(E,z,J=!0){if(ut.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=E,xt=z,e.width=Math.floor(E*lt),e.height=Math.floor(z*lt),J===!0&&(e.style.width=E+"px",e.style.height=z+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ot*lt,xt*lt).floor()},this.setDrawingBufferSize=function(E,z,J){ot=E,xt=z,lt=J,e.width=Math.floor(E*J),e.height=Math.floor(z*J),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===An){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,z,J,Y){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,z,J,Y),gt.viewport(K.copy(Nt).multiplyScalar(ee()).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,z,J,Y){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,z,J,Y),gt.scissor(tt.copy(Xt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(E){gt.setScissorTest(Ht=E)},this.setOpaqueSort=function(E){vt=E},this.setTransparentSort=function(E){Yt=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,J=!0){let Y=0;if(E){let $=!1;if(N!==null){let wt=N.texture.format;$=m.has(wt)}if($){let wt=N.texture.type,Ft=g.has(wt),Et=Dt.getClearColor(),Pt=Dt.getClearAlpha(),Wt=Et.r,Qt=Et.g,ce=Et.b;Ft?(v[0]=Wt,v[1]=Qt,v[2]=ce,v[3]=Pt,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=Wt,y[1]=Qt,y[2]=ce,y[3]=Pt,U.clearBufferiv(U.COLOR,0,y))}else Y|=U.COLOR_BUFFER_BIT}z&&(Y|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),T!==null&&T.dispose(),Dt.dispose(),bt.dispose(),it.dispose(),$t.dispose(),Ut.dispose(),C.dispose(),ct.dispose(),q.dispose(),Tt.dispose(),Ct.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Nu),ut.removeEventListener("sessionend",Uu),_s.stop()};function ie(E){E.preventDefault(),kh("WebGLRenderer: Context Lost."),I=!0}function Gt(){kh("WebGLRenderer: Context Restored."),I=!1;let E=Se.autoReset,z=Mt.enabled,J=Mt.autoUpdate,Y=Mt.needsUpdate,$=Mt.type;Jt(),Se.autoReset=E,Mt.enabled=z,Mt.autoUpdate=J,Mt.needsUpdate=Y,Mt.type=$}function It(E){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let z=E.target;z.removeEventListener("dispose",se),We(z)}function We(E){Wn(E),Ut.remove(E)}function Wn(E){let z=Ut.get(E).programs;z!==void 0&&(z.forEach(function(J){at.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,J,Y,$,wt){z===null&&(z=Kt);let Ft=$.isMesh&&$.matrixWorld.determinantAffine()<0,Et=Kp(E,z,J,Y,$);gt.setMaterial(Y,Ft);let Pt=J.index,Wt=1;if(Y.wireframe===!0){if(Pt=q.getWireframeAttribute(J),Pt===void 0)return;Wt=2}let Qt=J.drawRange,ce=J.attributes.position,zt=Qt.start*Wt,oe=(Qt.start+Qt.count)*Wt;wt!==null&&(zt=Math.max(zt,wt.start*Wt),oe=Math.min(oe,(wt.start+wt.count)*Wt)),Pt!==null?(zt=Math.max(zt,0),oe=Math.min(oe,Pt.count)):ce!=null&&(zt=Math.max(zt,0),oe=Math.min(oe,ce.count));let ke=oe-zt;if(ke<0||ke===1/0)return;Tt.setup($,Y,Et,J,Pt);let Re,Ee=Q;if(Pt!==null&&(Re=w.get(Pt),Ee=ht,Ee.setIndex(Re)),$.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*ee()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if($.isLine){let sn=Y.linewidth;sn===void 0&&(sn=1),gt.setLineWidth(sn*ee()),$.isLineSegments?Ee.setMode(U.LINES):$.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else $.isPoints?Ee.setMode(U.POINTS):$.isSprite&&Ee.setMode(U.TRIANGLES);if($.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let sn=$._multiDrawStarts,Ot=$._multiDrawCounts,gn=$._multiDrawCount,_e=Pt?w.get(Pt).bytesPerElement:1,vs=Ut.get(Y).currentProgram.getUniforms();for(let rn=0;rn<gn;rn++)vs.setValue(U,"_gl_DrawID",rn),Ee.render(sn[rn]/_e,Ot[rn])}else if($.isInstancedMesh)Ee.renderInstances(zt,ke,$.count);else if(J.isInstancedBufferGeometry){let sn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ot=Math.min(J.instanceCount,sn);Ee.renderInstances(zt,ke,Ot)}else Ee.render(zt,ke)};function Du(E,z,J,Y){B!==null&&E.isNodeMaterial&&B.setObject(Y,E),pt===!0&&rt.setState(E,J,!1),E.transparent===!0&&E.side===Tn&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Fr(E,z,Y),E.side=ss,E.needsUpdate=!0,Fr(E,z,Y),E.side=Tn):Fr(E,z,Y)}this.compile=function(E,z,J=null){J===null&&(J=E),B!==null&&B.renderStart(E,z,J),b=it.get(J),b.init(z),M.push(b),J.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),E!==J&&E.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),St=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,St),pt===!0&&rt.setGlobalState(this.clippingPlanes,z),B!==null&&Mt.render(b.state.shadowsArray,J,z);let Y=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let wt=$.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let Et=wt[Ft];Du(Et,J,z,$),Y.add(Et)}else Du(wt,J,z,$),Y.add(wt)}),b=M.pop(),B!==null&&B.renderEnd(),Y},this.compileAsync=function(E,z,J=null){let Y=this.compile(E,z,J);return new Promise($=>{function wt(){if(Y.forEach(function(Ft){let Pt=Ut.get(Ft).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Ft)}),Y.size===0){$(E);return}setTimeout(wt,10)}jt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Rc=null;function Zp(E){Rc&&Rc(E)}function Nu(){_s.stop()}function Uu(){_s.start()}let _s=new Gd;_s.setAnimationLoop(Zp),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(E){Rc=E,ut.setAnimationLoop(E),E===null?_s.stop():_s.start()},ut.addEventListener("sessionstart",Nu),ut.addEventListener("sessionend",Uu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(E,z);let J=ut.enabled===!0&&ut.isPresenting===!0,Y=T!==null&&(N===null||J)&&T.begin(A,N);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(z),z=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,N),b=it.get(E,M.length),b.init(z),b.state.textureUnits=$t.getTextureUnits(),M.push(b),ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?dt.setFromArrayCamera(z):nt.setFromProjectionMatrix(ft,Hn,z.reversedDepth),St=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,St),R=bt.get(E,_.length),R.init(),_.push(R),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ft=A.xr.getDepthSensingMesh();Ft!==null&&Cc(Ft,z,-1/0,A.sortObjects)}Cc(E,z,0,A.sortObjects),R.finish(),B!==null&&B.updateLights(b.state.lightsArray),A.sortObjects===!0&&R.sort(vt,Yt),Vt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Vt&&Dt.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),pt===!0&&rt.beginShadows();let $=b.state.shadowsArray;if(Mt.render($,E,z),pt===!0&&rt.endShadows(),(Y&&T.hasRenderPass())===!1){let Ft=R.opaque,Et=R.transmissive;if(b.setupLights(),z.isArrayCamera){let Pt=z.cameras;if(Et.length>0)for(let Wt=0,Qt=Pt.length;Wt<Qt;Wt++){let ce=Pt[Wt];Ou(Ft,Et,E,ce)}Vt&&Dt.render(E);for(let Wt=0,Qt=Pt.length;Wt<Qt;Wt++){let ce=Pt[Wt];Fu(R,E,ce,ce.viewport)}}else Et.length>0&&Ou(Ft,Et,E,z),Vt&&Dt.render(E),Fu(R,E,z)}N!==null&&O===0&&($t.updateMultisampleRenderTarget(N),$t.updateRenderTargetMipmap(N)),Y&&T.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),Tt.resetDefaultState(),F=-1,G=null,M.pop(),M.length>0?(b=M[M.length-1],$t.setTextureUnits(b.state.textureUnits),pt===!0&&rt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,B!==null&&B.renderEnd()};function Cc(E,z,J,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Ft=z.isArrayCamera?dt:nt;if(!E.frustumCulled||E.intersectsFrustum(Ft)){Y&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ft);let Et=ct.update(E),Pt=E.material;Pt.visible&&R.push(E,Et,Pt,J,Rt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ft=z.isArrayCamera?dt:nt;if(!E.frustumCulled||E.intersectsFrustum(Ft)){let Et=ct.update(E),Pt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Rt.copy(Et.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(ft)),Array.isArray(Pt)){let Wt=Et.groups;for(let Qt=0,ce=Wt.length;Qt<ce;Qt++){let zt=Wt[Qt],oe=Pt[zt.materialIndex];oe&&oe.visible&&R.push(E,Et,oe,J,Rt.z,zt,z)}}else Pt.visible&&R.push(E,Et,Pt,J,Rt.z,null,z)}}}let wt=E.children;for(let Ft=0,Et=wt.length;Ft<Et;Ft++)Cc(wt[Ft],z,J,Y)}function Fu(E,z,J,Y){let{opaque:$,transmissive:wt,transparent:Ft}=E;b.setupLightsView(J),pt===!0&&rt.setGlobalState(A.clippingPlanes,J),Y&&gt.viewport(K.copy(Y)),$.length>0&&$a($,z,J),wt.length>0&&$a(wt,z,J),Ft.length>0&&$a(Ft,z,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Ou(E,z,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let zt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new _n(1,1,{generateMipmaps:!0,type:zt?On:An,minFilter:Fi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let wt=b.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||K;wt.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(wt),A.getClearColor(X),et=A.getClearAlpha(),et<1&&A.setClearColor(16777215,.5),A.clear(),Vt&&Dt.render(J);let Qt=A.toneMapping;A.toneMapping=xi;let ce=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),pt===!0&&rt.setGlobalState(A.clippingPlanes,Y),$a(E,J,Y),$t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let oe=0,ke=z.length;oe<ke;oe++){let Re=z[oe],{object:Ee,geometry:sn,material:Ot,group:gn}=Re;if(Ot.side===Tn&&Ee.layers.test(Y.layers)){let _e=Ot.side;Ot.side=en,Ot.needsUpdate=!0,Bu(Ee,J,Y,sn,Ot,gn),Ot.side=_e,Ot.needsUpdate=!0,zt=!0}}zt===!0&&($t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt))}A.setRenderTarget(Et,Pt,Wt),A.setClearColor(X,et),ce!==void 0&&(Y.viewport=ce),A.toneMapping=Qt}function $a(E,z,J){let Y=z.isScene===!0?z.overrideMaterial:null;for(let $=0,wt=E.length;$<wt;$++){let Ft=E[$],{object:Et,geometry:Pt,group:Wt}=Ft,Qt=Ft.material;Qt.allowOverride===!0&&Y!==null&&(Qt=Y),Et.layers.test(J.layers)&&Bu(Et,z,J,Pt,Qt,Wt)}}function Bu(E,z,J,Y,$,wt){B!==null&&$.isNodeMaterial&&B.setObject(E,$),E.onBeforeRender(A,z,J,Y,$,wt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(A,z,J,Y,E,wt),$.transparent===!0&&$.side===Tn&&$.forceSinglePass===!1?($.side=en,$.needsUpdate=!0,A.renderBufferDirect(J,z,Y,$,E,wt),$.side=ss,$.needsUpdate=!0,A.renderBufferDirect(J,z,Y,$,E,wt),$.side=Tn):A.renderBufferDirect(J,z,Y,$,E,wt),E.onAfterRender(A,z,J,Y,$,wt)}function zu(E){let z=0;for(let J of E)J.texture!==null&&z++;return z}function Fr(E,z,J){z.isScene!==!0&&(z=Kt);let Y=Ut.get(E),$=b.state.lights,wt=b.state.shadowsArray,Ft=$.state.version,Et=at.getParameters(E,$.state,wt,z,J,b.state.lightProbeGridArray),Pt=at.getProgramCacheKey(Et),Wt=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=C.get(E.envMap||Y.environment,Qt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",se),Wt=new Map,Y.programs=Wt,Y.programVariants=new Map);let ce=Wt.get(Pt);if(ce!==void 0){if(Y.currentProgram===ce&&Y.lightsStateVersion===Ft)return Hu(E,Et),ce}else Et.uniforms=at.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,J,Et),E.onBeforeCompile(Et,A),ce=at.acquireProgram(Et,Pt),Wt.set(Pt,ce),Y.uniforms=Et.uniforms;let zt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=rt.uniform),Hu(E,Et),Y.needsLights=Qp(E),Y.lightsStateVersion=Ft,Y.needsLights&&(zt.ambientLightColor.value=$.state.ambient,zt.sunLights.value=$.state.sun,zt.sunLightShadows.value=$.state.sunShadow,zt.directionalLights.value=$.state.directional,zt.directionalLightShadows.value=$.state.directionalShadow,zt.spotLights.value=$.state.spot,zt.spotLightShadows.value=$.state.spotShadow,zt.rectAreaLights.value=$.state.rectArea,zt.ltc_1.value=$.state.rectAreaLTC1,zt.ltc_2.value=$.state.rectAreaLTC2,zt.pointLights.value=$.state.point,zt.pointLightShadows.value=$.state.pointShadow,zt.hemisphereLights.value=$.state.hemi,zt.sunShadowMatrix.value=$.state.sunShadowMatrix,zt.sunShadowCascade.value=$.state.sunShadowCascade,zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,zt.spotLightMatrix.value=$.state.spotLightMatrix,zt.spotLightMap.value=$.state.spotLightMap,zt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=zu(b.state.lightProbeGridArray),Y.currentProgram=ce,Y.uniformsList=null,ce}function Jp(E,z,J,Y,$){let wt=Ut.get(E),Ft=wt.currentProgram.id+","+Y+","+$,Et=wt.programVariants.get(Ft);return Et===void 0?(Et=Fr(E,z,J),wt.programVariants.set(Ft,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=Y,wt.toneMapping=$),Et}function ku(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=wr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Hu(E,z){let J=Ut.get(E);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Kp(E,z,J,Y,$){z.isScene!==!0&&(z=Kt),$t.resetTextureUnits();let wt=z.fog,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Et=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:he.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Wt=C.get(Y.envMap||Ft,Pt),Qt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ce=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,ke=!!J.morphAttributes.color,Re=xi;Y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Re=A.toneMapping);let Ee=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,sn=Ee!==void 0?Ee.length:0,Ot=Ut.get(Y),gn=b.state.lights;if(pt===!0&&(St===!0||E!==G)){let Le=E===G&&Y.id===F;rt.setState(Y,E,Le)}let _e=!1,vs=!1;Y.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==gn.state.version||$.isBatchedMesh&&Ot.batching===!1||!$.isBatchedMesh&&Ot.batching===!0||$.isBatchedMesh&&Ot.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ot.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ot.instancing===!1||!$.isInstancedMesh&&Ot.instancing===!0||$.isSkinnedMesh&&Ot.skinning===!1||!$.isSkinnedMesh&&Ot.skinning===!0||$.isInstancedMesh&&Ot.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ot.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ot.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ot.instancingMorph===!1&&$.morphTexture!==null||Ot.envMap!==Wt||Y.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==rt.numPlanes||Ot.numIntersection!==rt.numIntersection)||Ot.vertexAlphas!==Qt||Ot.vertexTangents!==ce||Ot.morphTargets!==zt||Ot.morphNormals!==oe||Ot.morphColors!==ke||Ot.morphTargetsCount!==sn||Ot.numLightProbeGrids!==zu(b.state.lightProbeGridArray)?_e=!0:(Ot.outputColorSpace!==Et||Ot.toneMapping!==Re)&&(vs=!0):(_e=!0,Ot.__version=Y.version);let rn=Ot.currentProgram;(_e===!0||vs===!0)&&(rn=vs===!0?Jp(Y,z,$,Et,Re):Fr(Y,z,$),B&&Y.isNodeMaterial&&B.onUpdateProgram(Y,rn,Ot));let Za=!1,qi=!1,ys=!1,me=rn.getUniforms(),je=Ot.uniforms;if(gt.useProgram(rn.program)&&(Za=!0,qi=!0,ys=!0),Y.id!==F&&(F=Y.id,qi=!0),Za||G!==E){gt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(U,"projectionMatrix",E.projectionMatrix),me.setValue(U,"viewMatrix",E.matrixWorldInverse);let $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(U,Lt.setFromMatrixPosition(E.matrixWorld)),de.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&me.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,qi=!0,ys=!0)}if(Ot.needsLights&&(gn.state.sunShadowMap.length>0&&me.setValue(U,"sunShadowMap",gn.state.sunShadowMap,$t),gn.state.directionalShadowMap.length>0&&me.setValue(U,"directionalShadowMap",gn.state.directionalShadowMap,$t),gn.state.spotShadowMap.length>0&&me.setValue(U,"spotShadowMap",gn.state.spotShadowMap,$t),gn.state.pointShadowMap.length>0&&me.setValue(U,"pointShadowMap",gn.state.pointShadowMap,$t)),$.isSkinnedMesh){me.setOptional(U,$,"bindMatrix"),me.setOptional(U,$,"bindMatrixInverse");let Le=$.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),me.setValue(U,"boneTexture",Le.boneTexture,$t))}$.isBatchedMesh&&(me.setOptional(U,$,"batchingTexture"),me.setValue(U,"batchingTexture",$._matricesTexture,$t),me.setOptional(U,$,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",$._indirectTexture,$t),me.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",$._colorsTexture,$t));let Xn=J.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&P.update($,J,rn),(qi||Ot.receiveShadow!==$.receiveShadow)&&(Ot.receiveShadow=$.receiveShadow,me.setValue(U,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(je.envMapIntensity.value=z.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=t1()),qi){if(me.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&jp(je,ys),wt&&Y.fog===!0&&yt.refreshFogUniforms(je,wt),yt.refreshMaterialUniforms(je,Y,lt,xt,b.state.transmissionRenderTarget[E.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Le=S,$e=0;for(let ri of b.state.lightProbeGridArray)ri.texture!==null&&(Le.textures[$e]=ri.texture,Le.min[$e]=ri.boundingBox.min,Le.max[$e]=ri.boundingBox.max,Le.resolution[$e]=ri.resolution,Le.intensity[$e]=ri.intensity,$e++);for(let ri in Le)Le[ri].length=$e;je.probesSH.value=Le.textures,je.probesMin.value=Le.min,je.probesMax.value=Le.max,je.probesResolution.value=Le.resolution,je.probesIntensity.value=Le.intensity}wr.upload(U,ku(Ot),je,$t)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(wr.upload(U,ku(Ot),je,$t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&me.setValue(U,"center",$.center),me.setValue(U,"modelViewMatrix",$.modelViewMatrix),me.setValue(U,"normalMatrix",$.normalMatrix),me.setValue(U,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Le=Y.uniformsGroups;for(let $e=0,ri=Le.length;$e<ri;$e++){let Vu=Le[$e];Ct.update(Vu,rn),Ct.bind(Vu,rn)}}return rn}function jp(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Qp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,z,J){let Y=Ut.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ut.get(E.texture).__webglTexture=z,Ut.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let J=Ut.get(E);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,J=0){N=E,W=z,O=J;let Y=null,$=!1,wt=!1;if(E){let Et=Ut.get(E);if(Et.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,Et.__webglFramebuffer),K.copy(E.viewport),tt.copy(E.scissor),st=E.scissorTest,gt.viewport(K),gt.scissor(tt),gt.setScissorTest(st),F=-1;return}else if(Et.__webglFramebuffer===void 0)$t.setupRenderTarget(E);else if(Et.__hasExternalTextures)$t.rebindTextures(E,Ut.get(E.texture).__webglTexture,Ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Ut.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(wt=!0);let Wt=Ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?Y=Wt[z][J]:Y=Wt[z],$=!0):E.samples>0&&$t.useMultisampledRTT(E)===!1?Y=Ut.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?Y=Wt[J]:Y=Wt,K.copy(E.viewport),tt.copy(E.scissor),st=E.scissorTest}else K.copy(Nt).multiplyScalar(lt).round(),tt.copy(Xt).multiplyScalar(lt).round(),st=Ht;if(J!==0&&(Y=D),gt.bindFramebuffer(U.FRAMEBUFFER,Y)&&gt.drawBuffers(E,Y),gt.viewport(K),gt.scissor(tt),gt.setScissorTest(st),$){let Et=Ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,J)}else if(wt){let Et=z;for(let Pt=0;Pt<E.textures.length;Pt++){let Wt=Ut.get(E.textures[Pt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Pt,Wt.__webglTexture,J,Et)}}else if(E!==null&&J!==0){let Et=Ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,J)}F=-1};function Gu(E){let z=Ut.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=de.textureFormatReadable(E.format),z.__typeReadable=de.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,J,Y,$,wt,Ft,Et=0){if(!(E&&E.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Wt=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);try{let Qt=E.textures[Et],ce=Qt.format,zt=Qt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let oe=Gu(Qt);if(oe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&J>=0&&J<=E.height-$&&U.readPixels(z,J,Y,$,_t.convert(ce),_t.convert(zt),wt)}finally{gt.bindFramebuffer(U.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,z,J,Y,$,wt,Ft,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(z>=0&&z<=E.width-Y&&J>=0&&J<=E.height-$){let Wt=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);let Qt=E.textures[Et],ce=Qt.format,zt=Qt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let oe=Gu(Qt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.bufferData(U.PIXEL_PACK_BUFFER,wt.byteLength,U.STREAM_READ),U.readPixels(z,J,Y,$,_t.convert(ce),_t.convert(zt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(U.READ_FRAMEBUFFER,Wt);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fd(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,wt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ke),U.deleteSync(Re),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,J=0){let Y=Math.pow(2,-J),$=Math.floor(E.image.width*Y),wt=Math.floor(E.image.height*Y),Ft=z!==null?z.x:0,Et=z!==null?z.y:0;$t.setTexture2D(E,0),gt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Ft,Et,$,wt),gt.unbindTexture()},this.copyTextureToTexture=function(E,z,J=null,Y=null,$=0,wt=0){let Ft,Et,Pt,Wt,Qt,ce,zt,oe,ke,Re=E.isCompressedTexture?E.mipmaps[wt]:E.image;if(J!==null)Ft=J.max.x-J.min.x,Et=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,Wt=J.min.x,Qt=J.min.y,ce=J.isBox3?J.min.z:0;else{let me=Math.pow(2,-$);Ft=Math.floor(E.width*me),Et=Math.floor(E.height*me),E.isDataArrayTexture?Pt=Re.depth:E.isData3DTexture?Pt=Math.floor(Re.depth*me):Pt=1,Wt=0,Qt=0,ce=0}Y!==null?(zt=Y.x,oe=Y.y,ke=Y.z):(zt=0,oe=0,ke=0);let Ee=_t.convert(z.format),sn=_t.convert(z.type),Ot;z.isData3DTexture?($t.setTexture3D(z,0),Ot=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($t.setTexture2DArray(z,0),Ot=U.TEXTURE_2D_ARRAY):($t.setTexture2D(z,0),Ot=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let gn=gt.getParameter(U.UNPACK_ROW_LENGTH),_e=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),vs=gt.getParameter(U.UNPACK_SKIP_PIXELS),rn=gt.getParameter(U.UNPACK_SKIP_ROWS),Za=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,ce);let qi=E.isDataArrayTexture||E.isData3DTexture,ys=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let me=Ut.get(E),je=Ut.get(z),Xn=Ut.get(me.__renderTarget),Le=Ut.get(je.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Xn.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let $e=0;$e<Pt;$e++)qi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(E).__webglTexture,$,ce+$e),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,wt,ke+$e)),U.blitFramebuffer(Wt,Qt,Wt+Ft,Qt+Et,zt,oe,zt+Ft,oe+Et,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Ut.has(E)){let me=Ut.get(E),je=Ut.get(z);gt.bindFramebuffer(U.READ_FRAMEBUFFER,H),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Xn=0;Xn<Pt;Xn++)qi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.__webglTexture,$,ce+Xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,$),ys?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,wt,ke+Xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,wt),$!==0?U.blitFramebuffer(Wt,Qt,Wt+Ft,Qt+Et,zt,oe,zt+Ft,oe+Et,U.COLOR_BUFFER_BIT,U.NEAREST):ys?U.copyTexSubImage3D(Ot,wt,zt,oe,ke+Xn,Wt,Qt,Ft,Et):U.copyTexSubImage2D(Ot,wt,zt,oe,Wt,Qt,Ft,Et);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ys?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ot,wt,zt,oe,ke,Ft,Et,Pt,Ee,sn,Re.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,wt,zt,oe,ke,Re.width,Re.height,Pt,Ee,Re.data):U.texSubImage3D(Ot,wt,zt,oe,ke,Ft,Et,Pt,Ee,sn,Re):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,wt,zt,oe,Ft,Et,Ee,sn,Re.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,wt,zt,oe,Re.width,Re.height,Ee,Re.data):U.texSubImage2D(U.TEXTURE_2D,wt,zt,oe,Ft,Et,Ee,sn,Re);gt.pixelStorei(U.UNPACK_ROW_LENGTH,gn),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,vs),gt.pixelStorei(U.UNPACK_SKIP_ROWS,rn),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Za),wt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Ot),gt.unbindTexture()},this.initRenderTarget=function(E){Ut.get(E).__webglFramebuffer===void 0&&$t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$t.setTextureCube(E,0):E.isData3DTexture?$t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$t.setTexture2DArray(E,0):$t.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){W=0,O=0,N=null,gt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var ge={time:{value:0},night:{value:0},wet:{value:0},hor:{value:new Bt},top:{value:new Bt},sun:{value:new k(0,1,0)},sunc:{value:new Bt}},oc=new Bt,Qd={},j=i=>Qd[i]||(oc.set(i),Qd[i]=[oc.r,oc.g,oc.b]);function nn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var be=class{constructor(t=!1,e=!1){this.p=[],this.n=[],this.c=[],this.f=t?[]:null,this.l=e?[]:null,this.i=[],this.lw=[0,0]}v(t,e,n,s,r,a,o,l=0,c=0,h=0){return this.p.push(t,e,n),this.n.push(s,r,a),this.c.push(o[0],o[1],o[2]),this.f&&this.f.push(l,c,h),this.l&&this.l.push(this.lw[0],this.lw[1]),this.p.length/3-1}quad(t,e,n,s,r,a){if(!a){let l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],f=s[0]-t[0],d=s[1]-t[1],u=s[2]-t[2];a=[c*u-h*d,h*f-l*u,l*d-c*f];let p=Math.hypot(...a)||1;a=a.map(x=>x/p)}let o=[t,e,n,s].map(l=>this.v(l[0],l[1],l[2],a[0],a[1],a[2],r));this.i.push(o[0],o[1],o[2],o[0],o[2],o[3])}box(t,e,n,s,r,a,o,l=0,c=1,h=1,f=!1){let d=Math.cos(l),u=Math.sin(l),p=s/2,x=a/2,m=(y,S,R)=>[t+y*d+R*u,S,n-y*u+R*d],g=[m(-p,e,-x),m(p,e,-x),m(p,e,x),m(-p,e,x)],v=[m(-p*c,e+r,-x*h),m(p*c,e+r,-x*h),m(p*c,e+r,x*h),m(-p*c,e+r,x*h)];for(let y=0;y<4;y++){let S=(y+1)%4;this.quad(g[S],g[y],v[y],v[S],o)}this.quad(v[3],v[2],v[1],v[0],o),f&&this.quad(g[0],g[1],g[2],g[3],o)}cyl(t,e,n,s,r,a,o=8,l="y",c=s,h=a){let f=[],d=l==="x";for(let u=0;u<=o;u++){let p=u/o*Math.PI*2,x=Math.cos(p),m=Math.sin(p);d?f.push(this.v(t,e+x*s,n+m*s,0,x,m,a),this.v(t+r,e+x*c,n+m*c,0,x,m,a)):f.push(this.v(t+m*s,e,n+x*s,m,0,x,a),this.v(t+m*c,e+r,n+x*c,m,0,x,a))}for(let u=0;u<o;u++){let p=u*2;this.i.push(f[p],f[p+2],f[p+1],f[p+1],f[p+2],f[p+3])}for(let u of d?[0,1]:[1]){let p=u?c:s;if(p<.01)continue;let x=d?[u?1:-1,0,0]:[0,1,0],m=d?this.v(t+u*r,e,n,...x,h):this.v(t,e+r,n,...x,h),g=[];for(let v=0;v<=o;v++){let y=v/o*Math.PI*2,S=Math.cos(y)*p,R=Math.sin(y)*p;g.push(d?this.v(t+u*r,e+S,n+R,...x,h):this.v(t+R,e+r,n+S,...x,h))}for(let v=0;v<o;v++)u?this.i.push(m,g[v],g[v+1]):this.i.push(m,g[v+1],g[v])}}ball(t,e,n,s,r,a,o,l=o,c=7,h=5,f=0,d=Math.random){let u=[],p=[];for(let x=0;x<=h;x++)for(let m=0;m<=c;m++)p.push(m===c?p[p.length-c]:1+(d()-.5)*f);for(let x=0;x<=h;x++){let m=x/h*Math.PI,g=Math.cos(m),v=Math.sin(m);for(let y=0;y<=c;y++){let S=y/c*Math.PI*2,R=p[x*(c+1)+y],b=(g+1)/2,_=[0,1,2].map(M=>l[M]+(o[M]-l[M])*b);u.push(this.v(t+Math.sin(S)*v*s*R,e+g*r*R,n+Math.cos(S)*v*a*R,Math.sin(S)*v,g,Math.cos(S)*v,_))}}for(let x=0;x<h;x++)for(let m=0;m<c;m++){let g=x*(c+1)+m,v=g+c+1;this.i.push(u[g],u[v],u[g+1],u[g+1],u[v],u[v+1])}}loft(t,e,n=!0){let s=t.map(([h,f])=>[...f.map(([d,u])=>[d,u,h]),...f.slice().reverse().map(([d,u])=>[-d,u,h])]),r=s[0].length,a=s.map(h=>h.map(()=>[0,0,0])),o=[];for(let h=0;h<s.length-1;h++)for(let f=0;f<r;f++){let d=(f+1)%r;o.push([[h,f],[h,d],[h+1,f]],[[h+1,f],[h,d],[h+1,d]])}let l=h=>s[h].reduce((f,d)=>f+d[1],0)/r;for(let h of o){let[f,d,u]=h.map(([y,S])=>s[y][S]),p=[0,1,2].map(y=>d[y]-f[y]),x=[0,1,2].map(y=>u[y]-f[y]),m=[p[1]*x[2]-p[2]*x[1],p[2]*x[0]-p[0]*x[2],p[0]*x[1]-p[1]*x[0]],g=l(h[0][0]);m[0]*(f[0]+d[0]+u[0])+m[1]*(f[1]+d[1]+u[1]-3*g)<0&&(m=m.map(y=>-y),h.reverse());for(let[y,S]of h)for(let R=0;R<3;R++)a[y][S][R]+=m[R]}let c=s.map((h,f)=>h.map((d,u)=>{let p=a[f][u],x=Math.hypot(...p)||1;return this.v(d[0],d[1],d[2],p[0]/x,p[1]/x,p[2]/x,e)}));for(let h of o)this.i.push(...h.map(([f,d])=>c[f][d]));if(n)for(let h of[0,s.length-1]){let f=[0,0,s[h][0][2]>s[s.length-1-h][0][2]?1:-1],d=s[h].map(u=>this.v(u[0],u[1],u[2],...f,e));for(let u=1;u<r-1;u++)f[2]>0?this.i.push(d[0],d[u],d[u+1]):this.i.push(d[0],d[u+1],d[u])}}geo(){let t=new Ie,e=(n,s,r)=>t.setAttribute(n,new Ne(new Float32Array(s),r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.f&&e("fuv",this.f,3),this.l&&e("limb",this.l,2),t.setIndex(this.p.length/3>65535?new Ne(new Uint32Array(this.i),1):new Ne(new Uint16Array(this.i),1)),t}},un='"Baloo 2","Noto Sans Devanagari",sans-serif';function Gn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n}function Mi(i,t){let e=new gi(i);return e.colorSpace=ln,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ts),e}function sp(i,t){let e=new Uint8Array(i*i*4*t.length);t.forEach((s,r)=>{let a=Gn(i,i,h=>{h.fillStyle="#000",h.fillRect(0,0,i,i),h.scale(i/256,i/256)}),l=Gn(i,i,h=>{h.scale(i/256,i/256),s(h,a.getContext("2d"),nn(r*77+5))}).getContext("2d").getImageData(0,0,i,i).data,c=a.getContext("2d").getImageData(0,0,i,i).data;for(let h=0;h<i;h++)for(let f=0;f<i;f++){let d=(h*i+f)*4,u=(r*i*i+(i-1-h)*i+f)*4;e[u]=l[d],e[u+1]=l[d+1],e[u+2]=l[d+2],e[u+3]=c[d]}});let n=new As(e,i,i,t.length);return n.colorSpace=ln,n.wrapS=n.wrapT=Ts,n.minFilter=Fi,n.magFilter=tn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var e1=`varying vec3 vW, vNw; uniform vec3 hor, top, sunD, sunc; uniform float night, wet;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec3 skyAt(vec3 r){ vec3 c = mix(hor, top, pow(clamp(r.y * 1.5, 0., 1.), .6)); float s = max(dot(r, sunD), 0.); return c + sunc * (pow(s, 40.) * .35 + pow(s, 500.) * 4.) * (1. - night) * step(0., sunD.y); }
`,rp=i=>{Object.assign(i.uniforms,{hor:ge.hor,top:ge.top,sunD:ge.sun,sunc:ge.sunc,night:ge.night,wet:ge.wet}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz; vNw = normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+e1)},ap="if (wet > .01) { vec3 V = normalize(cameraPosition - vW); float pd = smoothstep(.5, .66, n2(vW.xz * .28) * .65 + n2(vW.xz * 1.1) * .35) * wet; float t = time * 1.4; vec2 q = fract(vW.xz * .9) - .5; float id = h2(floor(vW.xz * .9)), rg = fract(t + id); float rr = sin((length(q) - rg * .5) * 40.) * exp(-14. * abs(length(q) - rg * .5)) * (1. - rg); vec3 N = normalize(vec3(rr * q.x * 1.2, 1., rr * q.y * 1.2)); float f = pow(1. - max(dot(N, V), 0.), 4.); totalEmissiveRadiance += skyAt(reflect(-V, N)) * (.03 + .8 * f) * mix(.28, 1., pd) * wet * (1. - night * .3); }";function au(i){return i.onBeforeCompile=t=>{rp(t),t.uniforms.time=ge.time,t.fragmentShader=t.fragmentShader.replace("#include <common>",`uniform float time;
#include <common>`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= (.8 + .4 * n2(vW.xz * .045)) * (.9 + .2 * n2(vW.xz * .31)) * mix(1., .62, wet);`).replace("#include <emissivemap_fragment>",ap)},i}function ou(i,t=!1,e=!1){let n=new Ye({vertexColors:!0});return n.onBeforeCompile=s=>{rp(s),s.uniforms.tA={value:i},s.uniforms.time=ge.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fuv; varying vec3 vF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vF = fuv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler2DArray tA; uniform float time; varying vec3 vF; vec4 tx;`).replace("#include <map_fragment>","tx = texture(tA, vec3(vF.xy, floor(vF.z + .5))); diffuseColor.rgb *= tx.rgb; "+(t?"{ float g = n2(vec2(vW.x + vW.z, vW.y) * vec2(.55, .16)), g2 = n2(vec2(vW.x - vW.z, vW.y * .5) * 1.7); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .75, .67), smoothstep(.5, .95, g) * .55) * (.92 + .16 * g2) * mix(1., .8, wet); }":"diffuseColor.rgb *= (.84 + .32 * n2(vW.xz * .07)) * (.93 + .14 * n2(vW.xz * .8)) * mix(1., .5, wet);")).replace("#include <normal_fragment_maps>",t&&e?"{ vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition); float l = dot(tx.rgb, vec3(.33)); vec2 dl = vec2(dFdx(l), dFdy(l)) * .1 * (1. - smoothstep(25., 60., length(vViewPosition))); vec3 r1 = cross(dp2, normal), r2 = cross(normal, dp1); float dt = dot(dp1, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dl.x * r1 + dl.y * r2)); }":"").replace("#include <emissivemap_fragment>",t?`vec2 cell = floor(vF.xy * 2.) + floor(vF.z + .5) * 7.; float on = step(.42, fract(sin(dot(cell, vec2(12.99, 78.23))) * 437.5));
        totalEmissiveRadiance += tx.rgb * tx.a * night * (.25 + 1.9 * on);
        if (vF.z < 7.5) { float gl = smoothstep(.8, .95, tx.a); if (gl > 0.) { vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(vNw)); R = normalize(R + (vec3(h2(cell), h2(cell + 3.), h2(cell + 5.)) - .5) * .07); vec3 c = R.y > 0. ? skyAt(R) : hor * vec3(.42, .36, .28); float f = .1 + .75 * pow(1. - max(dot(vNw, V), 0.), 3.); totalEmissiveRadiance += c * f * gl * (1. - night * .75); diffuseColor.rgb *= 1. - gl * f * .6; } }`:ap)},n}var zs=(i,t,e,n,s=.12,r=3)=>{i.globalAlpha=s;for(let a=0;a<e;a++)i.fillStyle=n[a%n.length],i.fillRect(t()*256,t()*256,1+t()*r,1+t()*r);i.globalAlpha=1};function Bi(i,t,e="#f2ede2"){i.fillStyle=e,i.fillRect(0,0,256,256),zs(i,t,500,["#fff","#b5a88f","#8d8371"],.1,5);for(let n=0;n<7;n++){let s=t()*256,r=i.createLinearGradient(0,0,0,200);r.addColorStop(0,"rgba(70,58,42,.13)"),r.addColorStop(1,"rgba(70,58,42,0)"),i.fillStyle=r,i.fillRect(s,0,4+t()*12,90+t()*110)}}function Bn(i,t,e,n,s,r,a={}){i.fillStyle="rgba(40,30,20,.35)",i.fillRect(e-3,n+r,s+10,7),i.fillStyle=a.frame||"#6b4a30",i.fillRect(e-4,n-4,s+8,r+8);let o=i.createLinearGradient(e,n,e+s,n+r);if(o.addColorStop(0,"#2c3a44"),o.addColorStop(.5,"#5c7482"),o.addColorStop(1,"#22303a"),i.fillStyle=o,i.fillRect(e,n,s,r),a.curtain&&(i.fillStyle=a.curtain,i.globalAlpha=.65,i.fillRect(e,n,s*.33,r),i.globalAlpha=1),i.fillStyle=a.frame||"#6b4a30",i.fillRect(e+s/2-1.5,n,3,r),a.grill!==!1){i.strokeStyle="#d9d3c6",i.lineWidth=1.2,i.beginPath();for(let l=1;l<6;l++)i.moveTo(e,n+r*l/6),i.lineTo(e+s,n+r*l/6);i.stroke()}a.chajja!==!1&&(i.fillStyle="#cfc6b4",i.fillRect(e-12,n-16,s+24,8),i.fillStyle="rgba(40,30,20,.4)",i.fillRect(e-12,n-8,s+24,7)),t.fillStyle="#fff",t.fillRect(e,n,s,r)}function su(i){i.fillStyle="#d6cdbb",i.fillRect(0,0,256,6),i.fillRect(0,128,256,6),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,6,256,4),i.fillRect(0,134,256,4)}function tp(i,t,e){i.fillStyle="#e8e8e4",i.fillRect(t,e,26,17),i.fillStyle="#7d8080",i.beginPath(),i.arc(t+10,e+8.5,6.5,0,7),i.fill(),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(t,e+17,26,4)}var n1=[(i,t,e)=>{Bi(i,e),su(i);for(let n of[40,168])Bn(i,t,32,n,56,56,{curtain:"#c9784a"}),Bn(i,t,164,n,56,56,{curtain:"#7a9a6a"})},(i,t,e)=>{Bi(i,e);for(let n of[0,128]){i.fillStyle="rgba(30,24,18,.35)",i.fillRect(8,n+14,240,78),i.fillStyle="#5a3c26",i.fillRect(38,n+26,40,68),Bn(i,t,120,n+30,90,44,{chajja:!1,grill:!1}),i.fillStyle="#e6dfd0",i.fillRect(0,n+92,256,10),i.fillStyle="rgba(40,30,20,.35)",i.fillRect(0,n+102,256,6),i.strokeStyle="#4a4e52",i.lineWidth=2,i.beginPath();for(let s=4;s<256;s+=9)i.moveTo(s,n+62),i.lineTo(s,n+92);i.moveTo(0,n+62),i.lineTo(256,n+62),i.stroke()}i.fillStyle="#c4524a",i.fillRect(150,66,16,24),i.fillStyle="#3f7fae",i.fillRect(172,66,20,18),i.fillStyle="#e8b93c",i.fillRect(60,194,18,22)},(i,t,e)=>{Bi(i,e),i.fillStyle="rgba(150,72,40,.55)",i.fillRect(0,0,36,256),i.fillRect(120,0,16,256),su(i);for(let n of[40,168])Bn(i,t,48,n,60,50,{frame:"#f4f4f0"}),Bn(i,t,156,n,60,50,{frame:"#f4f4f0"});tp(i,60,104),tp(i,178,232)},(i,t,e)=>{Bi(i,e),su(i);for(let n of[36,164])for(let s of[18,104,190])Bn(i,t,s,n,44,62,{frame:"#3d5c78",chajja:!1})},(i,t,e)=>{i.fillStyle="#b9c2c6",i.fillRect(0,0,256,256);for(let n of[16,144]){for(let s=0;s<256;s+=32){let r=i.createLinearGradient(s,n,s+32,n+86);r.addColorStop(0,"#6f97ab"),r.addColorStop(.5,"#36566a"),r.addColorStop(1,"#4d7487"),i.fillStyle=r,i.fillRect(s+1,n,30,86),t.fillStyle="#ddd",t.fillRect(s+1,n,30,86)}i.fillStyle="#dfe3e4",i.fillRect(0,n+90,256,12)}},(i,t,e)=>{Bi(i,e,"#efe3cc"),i.fillStyle="#a4502f",i.fillRect(0,0,256,18),i.fillRect(0,128,256,18),i.fillRect(120,0,14,256);for(let n of[40,168])Bn(i,t,16,n,88,58,{frame:"#f4f4f0",grill:!1}),Bn(i,t,150,n,88,58,{frame:"#f4f4f0",grill:!1})},(i,t,e)=>{Bi(i,e,"#e6dfd0"),zs(i,e,60,["#8b8171","#6f685a"],.05,40),i.fillStyle="#8b8f8e",i.fillRect(200,0,5,256),i.fillRect(196,80,13,4),i.fillRect(196,210,13,4),Bn(i,t,70,44,34,34,{chajja:!1})},(i,t,e)=>{i.fillStyle="#a65a3a",i.fillRect(0,0,256,256);for(let n=0;n<32;n++)for(let s=-1;s<16;s++)i.fillStyle=["#b4653f","#9c4f31","#a85c3b","#bb7048"][e()*4|0],i.fillRect(s*17+n%2*8,n*8,15.5,6.6);i.fillStyle="#a59c8d",i.fillRect(0,0,256,9),i.fillRect(0,128,256,9),i.fillRect(0,0,10,256),Bn(i,t,90,44,60,52,{chajja:!1}),Bn(i,t,90,172,60,52,{chajja:!1})}];function ep(i,t,e,n,s,r,a,o){i.fillStyle="#cfc7b6",i.fillRect(e,0,128,256),i.fillStyle=s,i.fillRect(e+3,14,122,58),i.strokeStyle=r,i.lineWidth=2.5,i.strokeRect(e+7,18,114,50),t.fillStyle="#999",t.fillRect(e+3,14,122,58),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle";let l=34;do i.font=`700 ${l}px ${un}`,l-=2;while(i.measureText(n).width>104&&l>10);if(i.fillText(n,e+64,46),o){i.fillStyle="#8f9aa0",i.fillRect(e+8,80,112,164),i.fillStyle="rgba(30,40,46,.4)";for(let c=80;c<244;c+=8)i.fillRect(e+8,c,112,3)}else{let c=i.createLinearGradient(0,80,0,244);c.addColorStop(0,"#5b4630"),c.addColorStop(1,"#2a2019"),i.fillStyle=c,i.fillRect(e+8,80,112,164),t.fillStyle="#e8e8e8",t.fillRect(e+8,80,112,130);let h=["#d6453d","#f0b429","#3f8f5f","#3b78b5","#eee","#c96fa0","#e67e35"],f=a()*3|0,d=e+8;if(f===0)for(let u=0;u<4;u++){let p=112+u*26;i.fillStyle="#7a5a3a",i.fillRect(d,p,112,3);for(let x=0;x<9;x++){let m=11+a()*9,g=h[a()*7|0],v=7+a()*4;a()<.12||(i.fillStyle=g,i.globalAlpha=.8,i.fillRect(d+3+x*12.2,p-m,v,m),i.fillStyle="#fff",i.globalAlpha=.35,i.fillRect(d+4+x*12.2,p-m*.7,v-2,m*.3),i.globalAlpha=1)}}else if(f===1){for(let u=0;u<8;u++){let p=h[a()*7|0],x=48+a()*48;i.fillStyle=p,i.globalAlpha=.82,i.fillRect(d+3+u*13.6,86,11.5,x),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(d+10+u*13.6,86,4,x),i.fillStyle="#ffe9a8",i.fillRect(d+3+u*13.6,82+x,11.5,3),i.globalAlpha=1}i.fillStyle="rgba(20,14,10,.45)",i.fillRect(d,182,112,22)}else{for(let u=0;u<14;u++){i.fillStyle=h[u*3%7];for(let p=0;p<5;p++)i.fillRect(d+2+u*8,84+p*7,6,5.5)}i.fillStyle="#e8d9b8",i.beginPath(),i.arc(d+78,148,8,0,7),i.fill(),i.fillStyle="#8a5a3c",i.beginPath(),i.arc(d+78,147,7,0,7),i.fill(),i.fillStyle=h[a()*4|0],i.fillRect(d+64,156,28,48);for(let u=0;u<4;u++)i.fillStyle=["#d9b36a","#c98a4a","#e9dcc0","#b9803f"][u],i.beginPath(),i.ellipse(d+10+u*13,194,7,10,0,0,7),i.fill()}i.fillStyle="#8a6a48",i.fillRect(e+8,204,112,40),i.fillStyle="#b08a5e",i.fillRect(e+8,200,112,7)}i.fillStyle="#9a9284",i.fillRect(e,244,128,12)}var np=[["\u0938\u0902\u0917\u0935\u093E\u0930\u0940 \u0915\u093F\u0930\u093E\u0928\u093E","#c62f2b","#fff7dd"],["\u0926\u0935\u0908 \u0926\u0941\u0915\u093E\u0928","#fff","#138a4b"],["\u092C\u0941\u0927\u093E\u0930\u0942 \u091A\u093E\u0939\u093E","#f3b21b","#7c1f14"],["\u092E\u094B\u092C\u093E\u0907\u0932 \u0938\u0941\u0927\u093E\u0930","#1f3f8f","#ffe14d"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E","#e8621d","#fff6d8"],["\u092A\u093E\u0928 \u0920\u0947\u0932\u093E","#17603a","#ffe14d"],["\u0932\u0941\u0917\u0930\u093E \u0926\u0941\u0915\u093E\u0928","#a3195b","#fff"],["\u0920\u0947\u0920\u0930\u0940 \u0916\u0941\u0930\u092E\u0940","#ffd23d","#b3201c"],["\u092A\u0928\u0939\u0940 \u0926\u0941\u0915\u093E\u0928","#28577a","#fff"],["\u0917\u0941\u092A\u091A\u0941\u092A","#23232b","#7fe0ff"],["\u092E\u0939\u0924\u093E\u0930\u0940 \u092D\u094B\u091C\u0928\u093E\u0932\u092F","#f0f0ea","#c0261f"],["\u0938\u093E\u0917 \u092D\u093E\u091C\u0940","#e9f5ff","#1f7a3d"]],i1=[(i,t,e)=>{Bi(i,e),i.fillStyle="#b8a98d",i.fillRect(0,150,256,106),Bn(i,t,26,70,62,74,{curtain:"#c9a24a"}),i.fillStyle="#5a3a22",i.fillRect(150,62,62,194),i.fillStyle="#7a5233",i.fillRect(156,70,23,180),i.fillRect(183,70,23,180),i.fillStyle="#cfc6b4",i.fillRect(136,44,90,9)},(i,t,e)=>{Bi(i,e,"#e9e0cf"),i.fillStyle="#2f4a62",i.fillRect(40,96,130,160),i.strokeStyle="#8fa9bd",i.lineWidth=3,i.beginPath();for(let n=48;n<170;n+=13)i.moveTo(n,100),i.lineTo(n,250);i.stroke(),i.fillStyle="#b05c3a",i.fillRect(24,76,16,180),i.fillRect(170,76,16,180),Bn(i,t,200,96,40,60),i.fillStyle="rgba(40,30,20,.3)",i.fillRect(0,0,256,20)},...[0,2,4,6,8,10].map(i=>(t,e,n)=>{ep(t,e,0,...np[i],n),ep(t,e,128,...np[i+1],n,i%4===2)}),(i,t,e)=>{Bi(i,e,"#efe3cc"),i.fillStyle="rgba(50,40,34,.8)";for(let n of[20,148])i.fillRect(n,90,88,166),i.beginPath(),i.arc(n+44,90,44,Math.PI,0),i.fill(),t.fillStyle="#888",t.fillRect(n,90,88,130);i.fillStyle="#a4502f",i.fillRect(0,0,256,22),i.fillRect(118,22,20,234)}],op=i=>sp(i,[...n1,...i1]),Oa=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,256,256),zs(i,t,2600,["#2b2b2d","#8d8a84","#55534f","#a8a29a"],.16,2.4),i.strokeStyle="rgba(25,25,26,.28)",i.lineWidth=1.2;for(let n=0;n<4;n++){i.beginPath();let s=40+t()*176,r=t()*256;i.moveTo(s,r);for(let a=0;a<7;a++)i.lineTo(s+=(t()-.5)*34,r+=t()*22);i.stroke()}i.fillStyle="rgba(35,35,37,.22)";for(let n=0;n<3;n++)i.fillRect(30+t()*150,t()*200,26+t()*34,20+t()*34)},ru=(i,t,e=.9)=>{for(let n of[0,1]){let s=i.createLinearGradient(n?256:0,0,n?256-t:t,0);s.addColorStop(0,`rgba(186,160,120,${e})`),s.addColorStop(1,"rgba(186,160,120,0)"),i.fillStyle=s,i.fillRect(n?256-t:0,0,t,256)}},ip=i=>{for(let t of[70,186]){let e=i.createLinearGradient(t-26,0,t+26,0);e.addColorStop(0,"rgba(30,30,32,0)"),e.addColorStop(.5,"rgba(30,30,32,.2)"),e.addColorStop(1,"rgba(30,30,32,0)"),i.fillStyle=e,i.fillRect(t-26,0,52,256)}},lp=i=>sp(i,[(t,e,n)=>{Oa(t,n,"#6a6967"),ip(t),ru(t,16),t.fillStyle="#e9dfb8",t.globalAlpha=.85,t.fillRect(124,0,7,128),t.fillStyle="#efece2",t.fillRect(12,0,4,256),t.fillRect(240,0,4,256),t.globalAlpha=1},(t,e,n)=>{Oa(t,n,"#646362"),ip(t),ru(t,12),t.fillStyle="#efece2",t.globalAlpha=.85,t.fillRect(125,0,6,100),t.fillRect(10,0,5,256),t.fillStyle="#e8c34a",t.fillRect(241,0,5,256),t.globalAlpha=1},(t,e,n)=>{Oa(t,n,"#6f6d69"),ru(t,26,.8)},(t,e,n)=>Oa(t,n,"#646362"),(t,e,n)=>{t.fillStyle="#b9a893",t.fillRect(0,0,256,256);for(let s=0;s<16;s++)for(let r=0;r<8;r++)t.fillStyle=(r+s)%2?["#b8674a","#ad5e43","#c07152"][n()*3|0]:["#c3b7a2","#b5a993"][n()*2|0],t.fillRect(r*32+1,s*16+1,30,14)},(t,e,n)=>{t.fillStyle="#8b8074",t.fillRect(0,0,256,256),zs(t,n,4200,["#5d554c","#b5aa9b","#75695c"],.5,5);for(let s=0;s<10;s++)t.fillStyle="#b3aea4",t.fillRect(48,s*25.6+6,160,9);for(let s of[76,172])t.fillStyle="#5b3a28",t.fillRect(s,0,8,256),t.fillStyle="#d5d2cc",t.fillRect(s+2,0,3.4,256)},t=>{for(let e=0;e<4;e++)t.fillStyle=e%2?"#e8b81f":"#26262a",t.fillRect(0,e*64,256,64)},(t,e,n)=>{t.fillStyle="#b9b4a9",t.fillRect(0,0,256,256),zs(t,n,900,["#8f8a80","#d8d4ca","#6d695f"],.16,7),t.fillStyle="rgba(60,56,50,.4)",t.fillRect(0,0,256,2)},(t,e,n)=>{Oa(t,n,"#646362"),t.fillStyle="#efece2",t.globalAlpha=.82;for(let s=0;s<8;s++)t.fillRect(s*32+6,0,18,256);t.globalAlpha=1}]),cp=()=>Mi(Gn(512,512,i=>{i.scale(2,2);let t=nn(9);i.fillStyle="#b8a283",i.fillRect(0,0,256,256),zs(i,t,5200,["#9b8566","#cdb999","#ab9474","#857457"],.2,1.8);for(let e=0;e<900;e++){i.fillStyle=["#8d9656","#7d8748","#a3a066"][t()*3|0],i.globalAlpha=.13;let n=t()*256,s=t()*256,r=1+t()*13;i.beginPath(),i.arc(n,s,r,0,7),i.fill()}i.globalAlpha=1}),!0),hp=()=>Mi(Gn(256,256,i=>{let t=nn(4);i.fillStyle="#728a43",i.fillRect(0,0,256,256),zs(i,t,5e3,["#4f6b2c","#8fa556","#a3a864","#5f7a36"],.35,4)}),!0);function ks(i,t={}){let e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.); vColor.rgb = color;
#ifdef USE_INSTANCING_COLOR
if (min(color.r, min(color.g, color.b)) > .98) vColor.rgb *= instanceColor.rgb;
#endif`),t.glow&&(n.uniforms.night=ge.night,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float night;`).replace("#include <emissivemap_fragment>","if (vColor.r > .97 && vColor.b > .6 && vColor.b < .75) totalEmissiveRadiance += vec3(1., .84, .5) * night * 5.; else if (vColor.r > .6 && vColor.r < .66 && vColor.g < .012 && vColor.b < .012) totalEmissiveRadiance += vec3(1., .03, .02) * (.1 + night * 1.6);"))},i}function s1(){return Mi(Gn(256,256,t=>{let e=nn(21);for(let n=0;n<230;n++){let s=e()*6.283,r=Math.sqrt(e())*104,a=120+e()*135|0;t.save(),t.translate(128+Math.cos(s)*r,128+Math.sin(s)*r),t.rotate(e()*6.283),t.fillStyle=`rgb(${a},${a},${a})`,t.beginPath(),t.ellipse(0,0,15+e()*8,6+e()*3,0,0,7),t.fill(),t.strokeStyle="rgba(40,40,40,.35)",t.lineWidth=1,t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke(),t.restore()}t.fillStyle="#fff",t.fillRect(0,226,30,30)}))}function up(){let i=new Ye({map:s1(),alphaTest:.38,vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.time=ge.time,t.uniforms.wet=ge.wet,t.vertexShader=`uniform float time, wet;
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; { float k = max(0., position.y - 1.6) * (.012 + wet * .02), p = time * 1.7 + instanceMatrix[3].x + position.y * .8; transformed.x += sin(p) * k; transformed.z += cos(p * .83) * k; }")},i}var Ge=j("#17181b"),Si=j("#1c2a33"),dp=j("#1a1a1c"),Cr=j("#b9bdc0"),yn=j("#ffffff"),Rr=j("#d01818"),OS=j("#ff9a1f"),cs=j("#fff6d8"),hs=j("#8a5a3c"),cc=j("#15100d");function pp(i=.31,t=.2){let e=new be;e.cyl(-t/2,0,0,i,t,dp,14,"x"),e.cyl(-t/2-.012,0,0,i*.62,t+.024,Cr,10,"x"),e.cyl(-t/2-.02,0,0,i*.2,t+.04,Ge,6,"x");for(let n=0;n<5;n++){let s=n/5*6.283;e.box(0,Math.cos(s)*i*.4-.03,Math.sin(s)*i*.4,t+.03,.06,.06,Ge)}return e.geo()}var bi=(i,t,e,n,s,r=.2)=>{i.cyl(t-r/2,e,n,s,r,dp,12,"x"),i.cyl(t-r/2-.012,e,n,s*.6,r+.024,Cr,8,"x")},ue=(i,t,e,n=.1)=>[[i*.8,t],[i,t+n],[i,(t+e)/2],[i*.985,e-n],[i*.88,e]],lc=(i,t,e,n)=>[[i,t],[e+(i-e)*.12,n-.07],[e-.07,n]];function cu(i,t,e,n,s,r={}){i.box(t,e,n,.38,.55,.24,s,0,.9,.8),i.ball(t,e+.72,n,.115,.14,.125,r.helmet||cc,r.helmet||hs,8,6),i.box(t,e+.62,n+.07,.15,.12,.1,hs),r.legs!==!1&&(i.box(t,e-.06,n+.22,.36,.16,.46,r.pants||j("#2d3444")),i.box(t,e-.42,n+.42,.32,.42,.14,r.pants||j("#2d3444")));for(let a of[-1,1])i.box(t+a*.23,e+.2,n+.17,.09,.1,.42,r.arms||s)}function fp(i,t,e){let n=t.w/2,s=t.l/2,r=.24,a=t.belt,o=yn;i.loft([[-s,ue(n*.86,r+.12,a-.12)],[-s+.16,ue(n*.97,r,a)],[-s*.5,ue(n,r-.02,a+.02)],[s*.35,ue(n,r-.02,a)],[s*.72,ue(n*.98,r,a-.1)],[s-.13,ue(n*.9,r+.02,a-.24)],[s,ue(n*.76,r+.1,a-.34)]],o);let l=t.cab;i.loft([[l[0],lc(n*.88,a-.06,n*.7,a)],[l[1],lc(n*.93,a-.06,n*.74,t.h-.03)],[l[2],lc(n*.93,a-.06,n*.74,t.h-.03)],[l[3],lc(n*.88,a-.14,n*.72,a-.02)]],Si),i.loft([[l[1]-.1,[[n*.73,t.h-.07],[n*.7,t.h-.01],[n*.4,t.h+.015]]],[l[2]+.06,[[n*.73,t.h-.07],[n*.7,t.h-.01],[n*.4,t.h+.015]]]],o);for(let c of[-1,1]){let h=c*n*.84;i.box(h,a-.04,(l[1]+l[2])/2,.05,t.h-a,.09,o,0,.9,1);for(let f of[t.wz,-t.wz])i.cyl(c*n-(c>0?.1:-.085),.33,f,.385,.015,Ge,14,"x"),e&&bi(i,c*(n-.09),.31,f,.31);i.box(c*(n-.28),a-.42,s-.15,.34,.15,.16,cs,c*.35),i.box(c*(n-.2),a-.36,-s+.06,.22,.24,.12,Rr,-c*.25),i.box(c*(n+.1),a-.02,l[2]+.12,.2,.13,.09,o),i.box(c*(n+.004),a-.2,.1,.02,.035,.18,Ge),i.box(c*(n+.004),a-.2,-.85,.02,.035,.18,Ge),i.box(c*n*.995,r+.04,0,.03,.09,t.wz*1.35,Ge)}i.box(0,r+.1,s-.05,t.w*.5,.16,.08,Ge),i.box(0,r+.02,s-.1,t.w*.84,.1,.16,Ge),i.box(0,r+.02,-s+.08,t.w*.84,.16,.16,Ge),i.box(0,r+.28,s-.015,.44,.1,.03,yn),i.box(0,r+.3,-s-.005,.44,.1,.03,yn)}var mp={car(i,t){fp(i,{w:1.66,l:3.75,belt:.92,h:1.5,wz:1.16,cab:[-1.8,-1.35,.3,1.02]},t)},suv(i,t){fp(i,{w:1.8,l:4.25,belt:1.06,h:1.74,wz:1.32,cab:[-2.02,-1.8,.4,1.05]},t);for(let e of[-1,1])i.box(e*.62,1.75,-.7,.05,.06,1.7,Ge)},police(i,t){mp.suv(i,t),i.box(0,1.76,-.1,1.2,.07,.22,Ge),i.box(-.36,1.83,-.1,.42,.13,.2,j("#ff2020")),i.box(.36,1.83,-.1,.42,.13,.2,j("#2050ff"));for(let e of[-1,1])i.box(e*.905,.62,-.1,.012,.2,2.6,j("#1c3f9e"))},ambulance(i,t){let e=j("#c81e28"),n=j("#2050ff"),s=.95,r=2.45;i.loft([[-r,ue(s*.97,.34,2.18,.12)],[-r+.1,ue(s,.3,2.24,.14)],[.95,ue(s,.3,2.24,.14)],[1.45,ue(s*.99,.3,1.75,.12)],[1.62,ue(s*.98,.3,1.2,.12)],[r-.1,ue(s*.92,.34,1.02,.12)],[r,ue(s*.82,.4,.9,.1)]],yn),i.quad([-.78,1.24,1.62],[.78,1.24,1.62],[.74,2.02,1.16],[-.74,2.02,1.16],Si);for(let a of[-1,1]){i.box(a*(s+.004),1.3,.95,.02,.5,.7,Si),i.box(a*(s+.004),1,-.6,.015,.16,3.5,e),i.box(a*.7,.72,r-.06,.3,.18,.1,cs),i.box(a*.8,.9,-r,.16,.4,.05,Rr),i.box(a*.42,2.24,.5,.5,.16,.24,a>0?n:e);for(let o of[1.5,-1.5])i.cyl(a*s-(a>0?.1:-.085),.36,o,.42,.015,Ge,14,"x"),t&&bi(i,a*(s-.09),.34,o,.34)}i.box(0,1.35,-r,1.5,.55,.04,Si),i.box(0,.3,r-.04,1.6,.14,.12,Ge),i.box(0,.3,-r,1.7,.14,.1,Ge)},auto(i,t){let e=yn,n=j("#f2c313"),s=j("#1d1e20");i.loft([[1.28,ue(.2,.42,.86,.05)],[1.1,ue(.38,.34,1.02)],[.72,ue(.6,.3,1.08)],[.55,ue(.64,.28,1.06)]],e),i.box(0,.28,-.25,1.24,.1,1.7,s),i.loft([[-.35,ue(.65,.3,.86)],[-1.28,ue(.64,.34,.92)],[-1.36,ue(.55,.42,.86)]],e),i.box(0,.86,-.72,1.12,.12,.5,s),i.box(0,.95,-1,1.12,.5,.12,s),i.box(0,.62,.22,.52,.1,.36,s),i.loft([[.86,[[.5,1.58],[.52,1.66],[.42,1.74]]],[.3,[[.64,1.6],[.65,1.72],[.5,1.84]]],[-1.1,[[.65,1.55],[.65,1.7],[.5,1.84]]],[-1.4,[[.6,1.3],[.58,1.5],[.46,1.64]]]],n),i.quad([-.52,1.06,.74],[.52,1.06,.74],[.47,1.6,.84],[-.47,1.6,.84],Si),i.quad([.5,.9,-1.345],[-.5,.9,-1.345],[-.5,1.35,-1.41],[.5,1.35,-1.41],s);for(let r of[-1,1])i.box(r*.56,1,.75,.05,.62,.05,s,0),i.box(r*.62,.84,-.36,.05,.78,.05,s),i.box(r*.62,.84,-1.24,.05,.72,.08,n),i.box(r*.45,.5,-1.36,.16,.12,.05,Rr),t&&bi(i,r*.56,.23,-.95,.23,.14);t&&bi(i,0,.23,1.02,.23,.12),i.cyl(-.02,.86,1.24,.12,.04,cs,8,"x"),i.box(0,.8,1.27,.2,.16,.05,cs),cu(i,0,.74,.18,j("#a8875a"),{pants:j("#8a7049")})},bike(i,t){i.box(0,.5,.02,.22,.22,.55,Ge),i.loft([[.42,ue(.1,.74,.98,.04)],[.15,ue(.17,.7,1.02,.05)],[-.15,ue(.14,.72,.92,.04)]],yn),i.loft([[-.1,ue(.13,.76,.88,.03)],[-.85,ue(.11,.84,.97,.03)]],r1),i.loft([[-.35,ue(.12,.56,.78,.03)],[-.98,ue(.06,.78,.9,.03)]],yn),i.box(0,.34,.62,.08,.7,.08,Cr,0),i.box(0,1.03,.5,.64,.05,.05,Ge),i.box(0,.82,.7,.18,.2,.1,cs),i.box(0,.8,-1,.12,.08,.05,Rr),i.cyl(-.17,.36,-.5,.055,.06,Cr,8,"x"),i.box(.16,.32,-.45,.08,.09,.7,Cr),t&&(bi(i,0,.3,.68,.3,.1),bi(i,0,.3,-.62,.3,.12))},bus(i,t){let s=yn;i.loft([[-4.9,ue(1.2*.97,.38,2.95,.2)],[-4.9+.15,ue(1.2,.34,3.05,.2)],[4.9-.3,ue(1.2,.34,3.05,.2)],[4.9,ue(1.2*.95,.4,2.9,.25)]],s);for(let r of[-1,1]){i.box(r*(1.2+.003),1.45,-.2,.02,.95,8.9,Si);for(let a=-4.2;a<4.4;a+=1.42)i.box(r*(1.2+.01),1.45,a,.02,.95,.1,s);i.box(r*(1.2+.006),.95,0,.02,.22,9.4,j("#e9e4d6"));for(let a of[3.1,-2.9])i.cyl(r*1.2-(r>0?.1:-.085),.5,a,.58,.015,Ge,14,"x"),t&&bi(i,r*(1.2-.14),.48,a,.48,.26);i.box(r*.85,.7,4.9+0,.3,.2,.06,cs),i.box(r*.95,.9,-4.9,.2,.4,.05,Rr)}i.box(0,1.35,4.9-.03,2.05,1.15,.06,Si),i.box(0,2.56,4.9-.06,1.7,.28,.1,j("#ffb02e")),i.box(0,1.6,-4.9+.01,1.8,.9,.05,Si)},truck(i,t){let e=yn,n=j("#7a4a2a");i.loft([[3.6,ue(1,.55,2.25,.15)],[3.45,ue(1.1,.5,2.4,.15)],[2.1,ue(1.1,.5,2.45,.15)]],e),i.box(0,1.45,3.58,1.85,.72,.06,Si),i.box(0,2.45,2.75,2.1,.45,1.2,j("#f0c020"),0,.96,.8),i.box(0,.55,-.8,.9,.25,6,Ge),i.box(0,.8,-.95,2.3,.15,5.6,Ge);for(let s of[-1,1]){i.box(s*1.13,.95,-.95,.08,1.35,5.6,n);for(let r=-3.4;r<1.8;r+=.86)i.box(s*1.18,.9,r,.06,1.45,.1,j("#e2b13c"));i.box(s*1.112,1.5,2.8,.02,.6,.8,Si),i.box(s*.8,.75,3.6,.3,.22,.08,cs),i.box(s*.95,.7,-3.78,.22,.16,.06,Rr);for(let r of[2.8,-1.7,-2.8])bi(i,s*.95,.48,r,.48,.3)}i.box(0,.95,-3.75,2.3,1.35,.08,j("#d4552a")),i.box(0,.95,1.82,2.3,1.35,.08,n),i.box(0,1.9,-.95,2.16,.3,5.4,j("#b79a6a"),0,.7,.92)}},r1=j("#202124"),Te={car:{n:"Hatchback",hw:.83,hl:1.88,top:33,acc:8.2,grip:8,wb:2.32,r:.31,track:.74,ch:1.35,cd:6.2,tone:1,cols:["#d8dadc","#c5342b","#2f5f9e","#e9e6dd","#6f7478","#e0a21c","#1f2a36","#8c2f39"]},suv:{n:"SUV",hw:.9,hl:2.13,top:36,acc:8.6,grip:6.6,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f1f1ee","#23262a","#5a2d2d","#4c5a48","#a7adb2"]},auto:{n:"Auto",hw:.65,hl:1.33,top:17.5,acc:5.2,grip:7,wb:2,r:.23,track:.56,ch:1.4,cd:5.2,tone:1.7,cols:["#1f7a3d","#1f7a3d","#262729","#2b6cb0"]},bike:{n:"Bike",hw:.33,hl:1,top:35,acc:11,grip:9,wb:1.3,r:.3,track:0,ch:1.35,cd:4.6,tone:1.5,cols:["#b3201c","#1d1f24","#2353a5","#e07b1a"]},bus:{n:"City bus",hw:1.2,hl:4.95,top:21,acc:3.6,grip:6,wb:6,r:.48,track:1.06,ch:2.9,cd:13,tone:.5,cols:["#2f8fc4","#c94436","#3d8f5a"]},truck:{n:"Truck",hw:1.18,hl:3.8,top:20,acc:3.4,grip:6,wb:4.6,r:.48,track:.95,ch:2.6,cd:11,tone:.45,cols:["#e06a1f","#c23a2a","#d99a1c"]},ambulance:{n:"Ambulance",hw:.95,hl:2.45,top:34,acc:8,grip:6.8,wb:3,r:.34,track:.86,ch:2,cd:7.6,tone:.75,cols:["#f7f7f5"]},police:{n:"Police",hw:.9,hl:2.13,top:34,acc:9.4,grip:7.4,wb:2.64,r:.31,track:.81,ch:1.5,cd:6.9,tone:.85,cols:["#f4f5f7"]}},lu={};function Ba(i,t,e){let n=i+(t?1:0)+(e?"p":"");if(!lu[n]){let s=new be;mp[i](s,t||i==="truck"),i==="bike"&&t&&!e&&cu(s,0,.92,-.3,j("#4a6a8a"),{helmet:j("#c9c9c9")}),lu[n]=s.geo()}return lu[n]}function gp(){let i=new be;return cu(i,0,.92,-.3,j("#d9482b"),{helmet:j("#20242c"),pants:j("#29405e")}),i.geo()}function hu(i){let t=new be(!1,!0),e=i==="sari"?yn:j(i==="kurta"?"#e6e0d2":"#2b3345"),n=i==="shirt"?hs:yn;if(i==="sari")t.cyl(0,.05,0,.25,.95,yn,10,"y",.155);else for(let s of[-1,1])t.lw=[s,.86],t.cyl(s*.1,.1,0,.062,.78,e,7,"y",.098),t.box(s*.1,.02,.05,.12,.09,.26,Ge);t.lw=[0,0];{let s=i==="kurta"?.62:.84;t.loft([[-.125,[[.1,s+.03],[.15,1.2],[.1,1.38]]],[-.09,[[.17,s],[.19,1.18],[.15,1.41]]],[.09,[[.17,s],[.19,1.18],[.15,1.41]]],[.125,[[.1,s+.03],[.15,1.2],[.1,1.38]]]],yn)}t.cyl(0,1.38,0,.05,.12,hs,7),t.ball(0,1.58,0,.105,.135,.12,cc,hs,8,6),t.box(0,1.5,.06,.13,.12,.09,hs),i==="sari"&&(t.ball(0,1.6,-.06,.13,.16,.11,cc,cc,7,5),t.box(.08,.9,.13,.16,.52,.05,j("#f0c84a")));for(let s of[-1,1])t.lw=[-s,1.38],t.cyl(s*.235,.84,0,.036,.54,n,6,"y",.055),t.ball(s*.235,.81,0,.042,.06,.045,hs,hs,6,4),i==="shirt"&&t.cyl(s*.235,1.17,0,.068,.22,yn,7,"y",.062);return t.geo()}function xp(){let i=new be,t=j("#e9e0d0"),e=j("#bda88a"),n=(s,r,a)=>[[s*.5,r],[s,r+(a-r)*.3],[s,r+(a-r)*.7],[s*.45,a]];i.loft([[.75,n(.2,.85,1.35)],[.45,n(.3,.68,1.42)],[-.4,n(.32,.62,1.36)],[-.85,n(.26,.74,1.36)],[-.98,n(.12,.95,1.3)]],t),i.ball(0,1.42,.4,.16,.17,.22,t,t),i.loft([[1.3,n(.09,1.2,1.38)],[1.05,n(.14,1.2,1.52)],[.7,n(.16,1,1.42)]],t),i.box(0,1.18,1.32,.15,.14,.08,e);for(let s of[-1,1])i.box(s*.17,0,.5,.12,.8,.14,e),i.box(s*.18,0,-.68,.13,.85,.16,e),i.box(s*.22,1.4,1.02,.2,.05,.1,e),i.cyl(s*.1,1.5,1,.035,.22,j("#4a4038"),5,"y",.005),i.box(s*.1,1.36,1.17,.04,.05,.04,Ge);return i.box(0,.55,-.98,.05,.75,.05,e),i.box(0,.45,-.98,.09,.16,.08,Ge),i.geo()}function uu(i){let t=new be,e=nn(i*31+3),n=j("#5d4632");if(i===2){for(let o=0;o<7;o++)t.cyl(Math.sin(o*.3)*.16,o*1,o*.06,.17-o*.008,1.05,j(o%2?"#7d6a52":"#8a765c"),6);for(let o=0;o<11;o++){let l=o/11*6.283+e()*.3,c=Math.sin(l),h=Math.cos(l),f=2.5+e()*.6,d=.15,u=7,p=.12;for(let x=1;x<=4;x++){let m=x/4,g=.15+m*f,v=7+Math.sin(m*2.4)*.75-m*m*1.5,y=x===4?.02:.34,S=(b,_,M,T)=>[c*b+h*M*T,_-M*.35,h*b-c*M*T+.36],R=j(x%2?"#5f8a34":"#6f9a3e");for(let b of[1,-1]){let _=[c*d,u,h*d+.36],M=S(d,u,p,b),T=S(g,v,y,b),A=[c*g,v,h*g+.36];t.quad(_,M,T,A,R,[0,1,0]),t.quad(A,T,M,_,R,[0,1,0])}d=g,u=v,p=y}}return t.geo()}let s=[["#7f9c3f","#3c5422"],["#8fae49","#465f26"],0,["#e2562a","#6b6a28"]][i].map(j),r=[3.1,2.5,0,2.7][i];t.cyl(0,0,0,.2,r,n,6,"y",.13);for(let o of[.6,2.7,4.7]){let l=Math.sin(o)*.5,c=Math.cos(o)*.5;t.quad([-.06,r-.7,0],[.06,r-.7,0],[l+.05,r+.6,c],[l-.05,r+.6,c],n,[0,0,1]),t.quad([l-.05,r+.6,c],[l+.05,r+.6,c],[.06,r-.7,0],[-.06,r-.7,0],n,[0,0,1])}let a=i===3?8:9;for(let o=0;o<a;o++){let l=o*2.4,c=o?.55+e()*1.25:0,h=r+.5+(o?e()*1.5:1.5)*(i===3?.55:1),f=.85+e()*.55,d=.8+e()*.35;t.ball(Math.sin(l)*c,h,Math.cos(l)*c,f*1.08,f*.74,f*1.08,s[0].map(u=>u*d),s[1].map(u=>u*d),8,5,.34,e)}return t.geo()}function hc(i,t=!1){let e=new be(!0),n=nn(i*31+5),s=j("#6a5340"),r=i===4,a=[["#93b04a","#34491c"],["#a5c257","#3d5820"],0,["#f0693a","#74601f"],["#90ab50","#3b5022"]][i].map(j),o=[3.2,2.6,0,2.7,.1][i],l=[2.5,2.1,0,2.5,.85][i],c=[1.75,1.9,0,1.15,.6][i],h=r?.45:o+c*.62,f=(v,y,S,R,b,_,M)=>{let T=[v,y,S,R].map((A,I)=>e.v(A[0],A[1],A[2],b[0],b[1],b[2],_[I],M[I][0],M[I][1]));e.i.push(T[0],T[1],T[2],T[0],T[2],T[3],T[0],T[2],T[1],T[0],T[3],T[2])},d=[[.03,.03],[.06,.03],[.06,.06],[.03,.06]];if(!r){let v=e.p.length/3;if(e.cyl(0,0,0,.21,o+.5,s,t?4:7,"y",.12),!t)for(let y of[.6,2.7,4.7]){let S=Math.sin(y)*1.1,R=Math.cos(y)*1.1;f([-.07,o-.7,0],[.07,o-.7,0],[S+.04,o+.9,R],[S-.04,o+.9,R],[0,.3,1],[s,s,s,s],d)}for(let y=v;y<e.p.length/3;y++)e.f[y*3]=.04,e.f[y*3+1]=.04}{let v=e.p.length/3;e.ball(0,h,0,l*.62,c*.62,l*.62,a[1].map(y=>y*1.25),a[1].map(y=>y*.6),7,5,.4,n);for(let y=v;y<e.p.length/3;y++)e.f[y*3]=.04,e.f[y*3+1]=.04}let u=r?t?4:9:t?9:30,p=r?.75:t?2.1:1.35;for(let v=0;v<u;v++){let y=1-(v+.5)/u*1.8,S=Math.sqrt(Math.max(0,1-y*y)),R=v*2.39996+n()*.4,b=[Math.sin(R)*S,y,Math.cos(R)*S],_=.72+n()*.2,M=[b[0]*l*_,h+b[1]*c*_,b[2]*l*_],T=p*(.8+n()*.5),A=[b[0]+(n()-.5)*.9,b[1]+(n()-.5)*.9+.25,b[2]+(n()-.5)*.9],I=Math.hypot(...A)||1;A=A.map(et=>et/I);let B=[A[2],0,-A[0]],D=Math.hypot(...B)||1;B=B.map(et=>et/D);let H=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],V=(et,ot)=>[0,1,2].map(xt=>M[xt]+(B[xt]*et+H[xt]*ot)*T),W=[b[0]*.8,b[1]*.7+.45,b[2]*.8],O=Math.hypot(...W),N=W.map(et=>et/O),F=.85+n()*.3,G=et=>{let ot=Math.max(0,Math.min(1,(et-h+c)/(2*c)));return[0,1,2].map(xt=>(a[1][xt]+(a[0][xt]-a[1][xt])*ot)*F*1.25)},K=V(-1,-1),tt=V(1,-1),st=V(1,1),X=V(-1,1);f(K,tt,st,X,N,[G(K[1]),G(tt[1]),G(st[1]),G(X[1])],[[.12,.12],[.96,.06],[.96,.96],[.06,.96]])}let x=e.geo(),m=x.attributes.fuv,g=new Float32Array(m.count*2);for(let v=0;v<m.count;v++)g[v*2]=m.getX(v),g[v*2+1]=m.getY(v);return x.deleteAttribute("fuv"),x.setAttribute("uv",new Ne(g,2)),x}function _p(){let i=new be,t=j("#8f979c");i.cyl(0,0,0,.1,7.4,t,6,"y",.06);for(let e of[-1,1])i.quad([0,7.2,-.04],[e*1.7,7.75,-.04],[e*1.7,7.83,-.04],[0,7.3,-.04],t),i.quad([e*1.7,7.75,.04],[0,7.2,.04],[0,7.3,.04],[e*1.7,7.83,.04],t),i.box(e*1.85,7.7,0,.7,.12,.24,t),i.box(e*1.85,7.66,0,.6,.05,.2,cs,0,1,1,!0);return i.geo()}function vp(){let i=new be,t=j("#a39c90");i.cyl(0,0,0,.13,7.6,t,6,"y",.09),i.box(0,7,0,1.5,.1,.1,j("#55504a")),i.box(0,6.3,0,1.1,.1,.1,j("#55504a"));for(let e of[-.65,0,.65])i.cyl(e,7.1,0,.05,.16,j("#f0ece4"),5);return i.geo()}function yp(){let i=new be,t=j("#9a6a3c");i.box(0,.72,0,1.1,.1,1.9,t);for(let s of[-1,1])i.box(s*.52,.8,0,.05,.22,1.9,j("#c23a2a")),bi(i,s*.5,.36,.5,.36,.05),bi(i,s*.5,.36,-.5,.36,.05);let e=nn(3),n=["#e8b53a","#d9682c","#7fae3d","#c93b32","#f0e3c0"].map(j);for(let s=0;s<24;s++)i.ball((s%4-1.5)*.25,.88+e()*.06,(Math.floor(s/4)-2.5)*.29,.12,.11,.12,n[s/5|0],void 0,5,4);i.cyl(0,.8,0,.025,1.6,Cr,5);for(let s=0;s<8;s++){let r=s/8*6.283,a=(s+1)/8*6.283,o=j(s%2?"#f6f0e0":"#e2632b"),l=(c,h,f)=>[Math.sin(c)*h,f,Math.cos(c)*h];i.quad(l(r,1.35,2.05),l(a,1.35,2.05),l(a,.02,2.5),l(r,.02,2.5),yn.map((c,h)=>o[h])),i.quad(l(a,1.35,2.05),l(r,1.35,2.05),l(r,.02,2.48),l(a,.02,2.48),o.map(c=>c*.6))}return i.geo()}var Mp=[["gol","\u0917\u094B\u0932 \u091A\u094C\u0915, DD \u0928\u0917\u0930","Gole Chowk, DD Nagar",81.60116,21.23673],["tanki","\u092A\u093E\u0928\u0940 \u091F\u0902\u0915\u0940, \u0938\u0947\u0915\u094D\u091F\u0930 1","Water Tank, Sector 1",81.5978,21.2337],["raipura","\u0930\u093E\u092F\u092A\u0941\u0930\u093E \u091A\u094C\u0915","Raipura Chowk",81.6021,21.2317],["nit","NIT \u0930\u093E\u092F\u092A\u0941\u0930","NIT Main Gate",81.60375,21.24805],["science","\u0938\u093E\u0907\u0902\u0938 \u0915\u0949\u0932\u0947\u091C","Science College",81.6016,21.2469],["nalanda","\u0928\u093E\u0932\u0902\u0926\u093E \u092A\u0930\u093F\u0938\u0930","Nalanda Parisar",81.6055,21.2466],["anupam","\u0905\u0928\u0941\u092A\u092E \u0917\u093E\u0930\u094D\u0921\u0928","Anupam Garden",81.6092,21.2442],["ashram","\u0906\u0936\u094D\u0930\u092E \u091A\u094C\u0915","Ashram Chowk",81.6215,21.2407],["tatya","\u0924\u093E\u0924\u094D\u092F\u093E\u092A\u093E\u0930\u093E \u091A\u094C\u0915","Tatyapara Chowk",81.6305,21.2407],["sharda","\u0936\u093E\u0930\u0926\u093E \u091A\u094C\u0915","Sharda Chowk",81.63435,21.24314],["jai","\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915","Jaistambh Chowk",81.63562,21.24353],["ghadi","\u0918\u0921\u093C\u0940 \u091A\u094C\u0915","Ghadi Chowk",81.6432,21.245],["gudi","\u0917\u094B\u0932 \u092C\u093E\u091C\u093C\u093E\u0930","Gol Bazar",81.6365,21.24],["budha","\u092C\u0942\u0922\u093C\u093E \u0924\u093E\u0932\u093E\u092C","Budha Talab",81.633,21.2351],["mahamaya","\u092E\u0939\u093E\u092E\u093E\u092F\u093E \u092E\u0902\u0926\u093F\u0930","Mahamaya Mandir",81.6286,21.2319],["station","\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928","Railway Station",81.6305,21.256],["fafadih","\u092B\u093E\u092B\u093E\u0921\u0940\u0939 \u091A\u094C\u0915","Fafadih Chowk",81.6361,21.2565],["mekahara","\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932","Ambedkar Hospital",81.6412,21.2487],["oxy","\u0911\u0915\u094D\u0938\u0940\u091C\u093C\u094B\u0928","Oxyzone Park",81.6452,21.2465],["raja","\u0930\u093E\u091C\u093E \u0924\u093E\u0932\u093E\u092C","Raja Talab",81.6528,21.247],["gandhi","\u0917\u093E\u0902\u0927\u0940 \u0909\u0926\u094D\u092F\u093E\u0928","Gandhi Udyan",81.653,21.2428],["katora","\u0915\u091F\u094B\u0930\u093E \u0924\u093E\u0932\u093E\u092C","Katora Talab",81.6547,21.2368],["marine","\u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u0924\u0947\u0932\u0940\u092C\u093E\u0902\u0927\u093E","Marine Drive, Telibandha",81.6592,21.2412],["kali","\u0915\u093E\u0932\u0940\u092C\u093E\u0921\u093C\u0940","Kalibadi",81.6385,21.2341]],Sp=[["madrasi","\u092E\u0926\u094D\u0930\u093E\u0938\u0940 \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Madrasi Restaurant, Malviya Road",81.63605,21.24173,"1943 \u0932\u0947","#f2c22e","#7a1712","food"],["netaji","\u0928\u0947\u0924\u093E\u091C\u0940 \u0939\u094B\u091F\u0932","Netaji Hotel, Katora Talab",81.65115,21.23465,"1956 \u0932\u0947","#b3201c","#fff3d6","sweet"],["central","\u0938\u0947\u0902\u091F\u094D\u0930\u0932 \u092C\u0941\u0915 \u0939\u093E\u0909\u0938","Central Book House, Sadar Bazar",81.63268,21.23829,"1965 \u0932\u0947","#1f4f7f","#ffffff","book"],["girnar","\u0917\u093F\u0930\u0928\u093E\u0930 \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Girnar Restaurant, Jaistambh Chowk",81.63533,21.24373,"1971 \u0932\u0947","#17603a","#ffe9a8","food"],["mamta","\u092E\u0902\u091C\u0942 \u092E\u092E\u0924\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F","Manju Mamta Restaurant, MG Road",81.6338,21.24417,"1977 \u0932\u0947","#f6efe0","#a3195b","food"],["madhu","\u092E\u0927\u0941 \u0938\u094D\u0935\u0940\u091F\u094D\u0938","Madhu Sweets, opposite Raj Talkies",81.63643,21.24419,"40 \u0938\u093E\u0932 \u0932\u0947","#e8621d","#fff6d8","sweet"],["atj","\u0905\u0928\u094B\u092A\u091A\u0902\u0926 \u0924\u093F\u0932\u094B\u0915\u091A\u0902\u0926 \u091C\u094D\u0935\u0947\u0932\u0930\u094D\u0938","Anopchand Tilokchand Jewellers, Sadar Bazar",81.63349,21.23818,"60 \u0938\u093E\u0932 \u0932\u0947 \u091C\u093E\u0926\u093E","#3a1a10","#ffd27a","gold"]];var fu=3.3,bp=3.2,Ue=25,wp=[.15,.14,.125,.11,.095,.08],du=["#f3ead8","#efe0bd","#f0cfae","#e8b99a","#d9a27a","#f2d98c","#cfe0cf","#b9d4c4","#c5dbe6","#a9c6da","#e7c4cb","#f7f4ec","#f7f4ec","#d8cfc2","#dfb7a0","#e9d3b0"].map(j),us=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],uc=class i{constructor(t,e,n,s){Object.assign(this,{map:t,scene:n,q:s,hx:t.hx,hz:t.hz,chunks:new Map,items:{},solids:new Map,queue:[]}),this.readRoads(),this.readBuildings(e),this.water=t.water.flatMap(([r,a])=>a.map(o=>{let l=o.map(u=>u.map(p=>p/5)),c=1e9,h=-1e9,f=1e9,d=-1e9;for(let u=0;u<l[0].length;u+=2)c=Math.min(c,l[0][u]),h=Math.max(h,l[0][u]),f=Math.min(f,l[0][u+1]),d=Math.max(d,l[0][u+1]);return{n:r,r:l,x0:c,x1:h,z0:f,z1:d}})),this.green=t.green.flatMap(([r,a,o])=>o.map(l=>({k:r,r:l.map(c=>c.map(h=>h/5))}))),this.fac=ou(op(s.tex),!0,s.tex>200),this.leaf=s.leaf?up():null,this.road=ou(lp(256)),this.plain=ks(new Ye({vertexColors:!0})),this.shiny=s.shine?ks(new Ls({vertexColors:!0,roughness:.36,metalness:.12,envMapIntensity:.8}),{glow:!0}):ks(new Ye({vertexColors:!0}),{glow:!0}),this.wire=new mr({color:1776413,transparent:!0,opacity:.75}),this.group=new Ln,n.add(this.group),this.fixed(),this.instancers(),this.landmarks()}at(t,e){let n=this.map;return[(t-n.lon0)*n.kx,-(e-n.lat0)*n.kz]}readRoads(){let t=this.map;this.nodes=[];for(let e=0;e<t.nodes.length;e+=2)this.nodes.push({x:t.nodes[e]/5,z:t.nodes[e+1]/5,e:[],w:0});this.segs=new Map,this.edges=t.edges.map(([e,n,s,r,a,o,l,c],h)=>{let f=l.length/2,d=new Float32Array(f),u=new Float32Array(f),p=new Float32Array(f),x=new Float32Array(f),m=0,g=0;for(let y=0;y<f;y++)m+=l[y*2],g+=l[y*2+1],d[y]=m/5,u[y]=g/5,c&&(p[y]=c[y]/10),y&&(x[y]=x[y-1]+Math.hypot(d[y]-d[y-1],u[y]-u[y-1]));let v={id:h,a:e,b:n,k:s,w:r/10,o:a,n:t.names[o],x:d,z:u,y:p,s:x,N:f,len:x[f-1],br:!!c};this.nodes[e].e.push(v),n!==e&&this.nodes[n].e.push(v);for(let y of[e,n])this.nodes[y].w=Math.max(this.nodes[y].w,v.w);for(let y=0;y<f-1;y++){let S=v.w/2+2,R=Math.floor((Math.min(d[y],d[y+1])-S)/Ue),b=Math.floor((Math.max(d[y],d[y+1])+S)/Ue),_=Math.floor((Math.min(u[y],u[y+1])-S)/Ue),M=Math.floor((Math.max(u[y],u[y+1])+S)/Ue);for(let T=R;T<=b;T++)for(let A=_;A<=M;A++){let I=T*4096+A,B=this.segs.get(I);B||this.segs.set(I,B=[]),B.push(v,y)}}return v})}*near(t,e,n){let s=new Set;for(let r=Math.floor((t-n)/Ue);r<=Math.floor((t+n)/Ue);r++)for(let a=Math.floor((e-n)/Ue);a<=Math.floor((e+n)/Ue);a++){let o=this.segs.get(r*4096+a);if(o)for(let l=0;l<o.length;l+=2){let c=o[l].id*512+o[l+1];s.has(c)||(s.add(c),yield[o[l],o[l+1]])}}}proj(t,e,n,s){let r=t.x[e],a=t.z[e],o=t.x[e+1]-r,l=t.z[e+1]-a,c=o*o+l*l||1e-6,h=Math.max(0,Math.min(1,((n-r)*o+(s-a)*l)/c)),f=r+o*h,d=a+l*h,u=Math.sqrt(c);return{e:t,i:e,t:h,x:f,z:d,d:Math.hypot(n-f,s-d),dx:o/u,dz:l/u,y:t.y[e]+(t.y[e+1]-t.y[e])*h,s:t.s[e]+u*h}}nearest(t,e,n=40,s=9,r=null){let a=null;for(let[o,l]of this.near(t,e,n)){if(o.k>s)continue;let c=this.proj(o,l,t,e);if(r!==null&&Math.abs(c.y-r)>2.2)continue;let h=c.d-o.w*.3;c.d<n&&(!a||h<a.sc)&&(c.sc=h,a=c)}return a}height(t,e,n){let s=0,r=this.segs.get(Math.floor(t/Ue)*4096+Math.floor(e/Ue));if(r){for(let a=0;a<r.length;a+=2)if(r[a].br){let o=this.proj(r[a],r[a+1],t,e);o.d<r[a].w/2+.7&&o.y<n+1.5&&o.y>s&&(s=o.y)}}return s}dry(t,e,n,s){let r=null;for(let[a,o]of this.near(t,e,n)){if(a.k>s||a.br)continue;let l=this.proj(a,o,t,e);l.d<n&&(!r||l.d<r.d)&&!this.inWater(l.x,l.z)&&(r=l)}return r}readBuildings(t){let e=this.map,n=new Uint8Array(t),s=new DataView(t).getUint32(0,!0),r=e.nx*e.nz;this.start=new Uint32Array(r+1);let a=new DataView(t,4);for(let c=0;c<r;c++)this.start[c+1]=this.start[c]+a.getUint16(c*2,!0);let o=4+r*2,l=this.b={n:s,x:new Float32Array(s),z:new Float32Array(s),w:new Float32Array(s),d:new Float32Array(s),c:new Float32Array(s),s:new Float32Array(s),f:new Uint8Array(s),k:new Uint8Array(s)};this.bg=new Map;for(let c=0;c<s;c++){l.x[c]=(n[o+c]+n[o+s+c]*256)/65535*2*e.hx-e.hx,l.z[c]=(n[o+2*s+c]+n[o+3*s+c]*256)/65535*2*e.hz-e.hz,l.w[c]=n[o+4*s+c]/8,l.d[c]=n[o+5*s+c]/8;let h=n[o+6*s+c]/256*Math.PI;l.c[c]=Math.cos(h),l.s[c]=Math.sin(h);let f=n[o+7*s+c];l.f[c]=f&15,l.k[c]=f>>4;let d=Math.abs(l.w[c]*l.c[c])+Math.abs(l.d[c]*l.s[c]),u=Math.abs(l.w[c]*l.s[c])+Math.abs(l.d[c]*l.c[c]);for(let p=Math.floor((l.x[c]-d)/Ue);p<=Math.floor((l.x[c]+d)/Ue);p++)for(let x=Math.floor((l.z[c]-u)/Ue);x<=Math.floor((l.z[c]+u)/Ue);x++){let m=p*4096+x,g=this.bg.get(m);g||this.bg.set(m,g=[]),g.push(c)}}}bh(t){return fu+(this.b.f[t]-1)*bp+.7}hit(t,e,n,s=0){let r=this.b,a=null;for(let o=Math.floor((t-n)/Ue);o<=Math.floor((t+n)/Ue);o++)for(let l=Math.floor((e-n)/Ue);l<=Math.floor((e+n)/Ue);l++){for(let c of this.bg.get(o*4096+l)||[]){if(this.bh(c)<s)continue;let h=t-r.x[c],f=e-r.z[c],d=h*r.c[c]+f*r.s[c],u=-h*r.s[c]+f*r.c[c],p=r.w[c],x=r.d[c];if(Math.abs(d)>p+n||Math.abs(u)>x+n)continue;let m=Math.max(-p,Math.min(p,d)),g=Math.max(-x,Math.min(x,u)),v=d-m,y=u-g,S=Math.hypot(v,y),R;if(!(S>n)){if(S>1e-4)R=n-S,v/=S,y/=S;else{let b=p-Math.abs(d),_=x-Math.abs(u);b<_?(v=Math.sign(d)||1,y=0,R=b+n):(v=0,y=Math.sign(u)||1,R=_+n)}(!a||R>a[2])&&(a=[v*r.c[c]-y*r.s[c],v*r.s[c]+y*r.c[c],R])}}if(s<1.5)for(let c of this.solids.get(o*4096+l)||[]){let h=t-c[0],f=e-c[1],d=Math.hypot(h,f),u=n+c[2]-d;u>0&&(!a||u>a[2])&&(a=[h/(d||1),f/(d||1),u,c[3]])}}return a}solid(t,e,n,s){let r=[t,e,n,s];for(let a=Math.floor((t-n)/Ue);a<=Math.floor((t+n)/Ue);a++)for(let o=Math.floor((e-n)/Ue);o<=Math.floor((e+n)/Ue);o++){let l=a*4096+o,c=this.solids.get(l);c||this.solids.set(l,c=[]),c.push(r)}return r}static pip(t,e,n){let s=!1;for(let r of t)for(let a=0,o=r.length-2;a<r.length;o=a,a+=2)r[a+1]>n!=r[o+1]>n&&e<(r[o]-r[a])*(n-r[a+1])/(r[o+1]-r[a+1])+r[a]&&(s=!s);return s}inWater(t,e){for(let n of this.water)if(t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1&&i.pip(n.r,t,e))return n;return null}free(t,e,n,s=1){if(this.hit(t,e,n))return!1;let r=this.nearest(t,e,14);return r&&r.d<r.e.w/2+s?!1:!this.inWater(t,e)}fixed(){let t=this.ground=new ae(new vn(2400,2400,48,48).rotateX(-Math.PI/2),au(new Ye({map:cp()})));t.material.map.repeat.set(240,240),t.receiveShadow=!0,this.scene.add(t);let e=(h,f,d)=>{let u=[],p=[],x=[],m=[];for(let v of h){let y=T=>{let A=[];for(let I=0;I<T.length;I+=2)A.push(new mt(T[I],T[I+1]));return A},S=y(v.r[0]);Kn.isClockWise(S)&&S.reverse();let R=v.r.slice(1).map(T=>{let A=y(T);return Kn.isClockWise(A)||A.reverse(),A}),b=u.length/3,_=[S,...R].flat(),M=d(v);for(let T of _)u.push(T.x,f,T.y),p.push(T.x/9,T.y/9),x.push(...M);for(let T of Kn.triangulateShape(S,R))m.push(b+T[0],b+T[2],b+T[1])}let g=new Ie;return g.setAttribute("position",new pe(u,3)),g.setAttribute("uv",new pe(p,2)),g.setAttribute("color",new pe(x,3)),g.setIndex(m),g.computeVertexNormals(),g},n=[j("#ffffff"),j("#f0d09a"),j("#e8d8a4")],s=new ae(e(this.green,.035,h=>n[h.k]),au(new Ye({map:hp(),vertexColors:!0})));s.receiveShadow=!0,this.scene.add(s),this.waterMat=new qe({fog:!0,uniforms:Ql.merge([At.fog,{time:{value:0},sky:{value:new Bt},deep:{value:new Bt},sun:{value:new k},sunc:{value:new Bt}}]),vertexShader:`#include <common>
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
}`}),this.scene.add(new ae(e(this.water,.05,()=>[1,1,1]),this.waterMat));let r=new be,a=j("#c9b79a"),o=j("#a8583c");for(let h of this.water)for(let f of h.r)for(let d=0;d<f.length;d+=2){let u=(d+2)%f.length,p=f[d],x=f[d+1],m=f[u],g=f[u+1],v=Math.hypot(m-p,g-x);if(v<.5)continue;let y=Math.atan2(-(g-x),m-p),S=Math.ceil(v/6);for(let R=0;R<S;R++){let b=(R+.5)/S,_=p+(m-p)*b,M=x+(g-x)*b,T=this.nearest(_,M,8);T&&T.d<T.e.w/2+.6||(r.box(_,0,M,v/S+.1,.3,1.5,a,y),r.box(_,.3,M,v/S+.1,.42,.22,o,y))}}this.addPlain(r);let l=new be(!0);for(let h of this.map.rail)this.ribbon(l,h.map(f=>f/5),3.2,.06,5,5);let c=new ae(l.geo(),this.road);c.receiveShadow=!0,this.scene.add(c)}addPlain(t,e=!1){let n=new ae(t.geo(),this.plain);return n.receiveShadow=!0,n.castShadow=e,this.scene.add(n),n}ribbon(t,e,n,s,r,a){let o=0;for(let l=0;l<e.length-2;l+=2){let c=e[l+2]-e[l],h=e[l+3]-e[l+1],f=Math.hypot(c,h);if(f<.01)continue;let d=h/f*n/2,u=-c/f*n/2,p=[1,1,1],x=t.v(e[l]-d,s,e[l+1]-u,0,1,0,p,1,o/a,r),m=t.v(e[l]+d,s,e[l+1]+u,0,1,0,p,0,o/a,r),g=t.v(e[l+2]+d,s,e[l+3]+u,0,1,0,p,0,(o+f)/a,r),v=t.v(e[l+2]-d,s,e[l+3]-u,0,1,0,p,1,(o+f)/a,r);t.i.push(x,v,m,m,v,g),o+=f}}instancers(){let t={},e=(u,p,x,m,g)=>{let v=y=>{let S=new En(y,y.attributes.uv?this.leaf:Te[u]?this.shiny:this.plain,x);return S.frustumCulled=!1,S.count=0,S.receiveShadow=!1,S.castShadow=!g&&this.q.shadow>0,this.scene.add(S),S};t[u]={m:v(p),dist:m,max:x,list:[],far:g&&{m:v(g),dist:this.q.view}},g&&(t[u].m.castShadow=this.q.shadow>0)},n=(u,p,x)=>{let m=new be;return m.cyl(0,0,0,.18,x,j("#5d4632"),4),m.ball(0,x+1.1,0,2,1.5,2,j(u),j(p),6,4,.3,nn(3)),m.geo()},s=this.q.treeNear,r=(u,p,x,m)=>this.leaf?[hc(u),hc(u,!0)]:[uu(u),n(p,x,m)],[a,o]=r(0,"#7f9c3f","#3c5422",3),[l,c]=r(1,"#8fae49","#465f26",2.4),[h,f]=r(3,"#d9582c","#6b6a28",2.7);e("t0",a,160,s,o),e("t1",l,160,s,c),e("t2",uu(2),100,this.q.view*.7),e("t3",h,80,s,f);for(let u of["t0","t1","t3"]){t[u].far.max=700;let p=t[u].far.m,x=new En(p.geometry,p.material,700);x.frustumCulled=!1,this.scene.remove(p),this.scene.add(x),t[u].far.m=x}{let u=new be,p=nn(8),x=j("#7f9a45"),m=j("#44592a");for(let g=0;g<4;g++)u.ball((p()-.5)*1.1,.3+p()*.25,(p()-.5)*1.1,.55,.5,.55,x,m,6,4,.4,p);e("bush",this.leaf?hc(4):u.geo(),260,s*1.5)}e("lamp",_p(),160,this.q.view*.8),e("pole",vp(),260,this.q.view*.55),e("thela",yp(),30,180),e("cow",xp(),24,200);for(let u of["car","suv","auto","bike"])e(u,Ba(u,!0,!0),60,this.q.view*.45);this.T=t;let d=Mi(Gn(64,64,u=>{let p=u.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,214,140,1)"),p.addColorStop(.25,"rgba(255,190,100,.45)"),p.addColorStop(1,"rgba(255,170,80,0)"),u.fillStyle=p,u.fillRect(0,0,64,64)}));this.glow=new En(new vn(17,17).rotateX(-Math.PI/2),new Qn({map:d,transparent:!0,blending:ei,depthWrite:!1,opacity:.5,fog:!1}),160),this.glow.frustumCulled=!1,this.glow.count=0,this.scene.add(this.glow),this.halo=new Cs(new Ie().setAttribute("position",new Ne(new Float32Array(960),3)),new Qi({map:d,size:3.4,transparent:!0,blending:ei,depthWrite:!1,fog:!1})),this.halo.frustumCulled=!1,this.scene.add(this.halo)}place(t,e,n,s,r=0,a=1,o=0,l=null){let c=Math.cos(r)*a,h=Math.sin(r)*a,f={x:n,z:s,y:o,a:r,m:[c,0,-h,0,0,a,0,0,h,0,c,0,n,o,s,1],col:l&&j(l),t:e,c:l};return t.items.push(f),f}refill(t,e,n,s){for(let c in this.T)this.T[c].list.length=0;for(let c of this.chunks.values())if(c.done){if((c.cx-t)*n+(c.cz-e)*s<-190)continue;for(let h of c.items)if(!h.gone){let f=h.x-t,d=h.z-e;if(f*n+d*s<-14)continue;h.d=f*f+d*d,this.T[h.t].list.push(h)}}for(let c in this.T){let h=this.T[c],f=0,d=0,u=h.dist*h.dist;h.list.length>h.max&&h.list.sort((p,x)=>p.d-x.d);for(let p of h.list)p.d<u&&f<h.max?(h.m.instanceMatrix.array.set(p.m,f*16),p.col&&(h.m.instanceColor||h.m.setColorAt(0,new Bt),h.m.instanceColor.array.set(p.col,f*3)),f++):h.far&&d<h.far.max&&(h.far.m.instanceMatrix.array.set(p.m,d*16),d++);h.m.count=f,h.m.instanceMatrix.needsUpdate=!0,h.m.instanceColor&&(h.m.instanceColor.needsUpdate=!0),h.far&&(h.far.m.count=d,h.far.m.instanceMatrix.needsUpdate=!0)}let r=this.T.lamp.list,a=ge.night.value>.3,o=0,l=this.halo.geometry.attributes.position;if(a)for(let c of r){if(o>=160)break;for(let h of[-1,1]){if(o>=160)break;let f=c.m,d=f[12]+f[0]*1.85*h,u=f[14]+f[2]*1.85*h;this.glow.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,d,c.y+.24,u,1],o*16),l.setXYZ(o,d,c.y+7.7,u),o++}}this.glow.count=o,this.glow.instanceMatrix.needsUpdate=!0,l.needsUpdate=!0,this.halo.geometry.setDrawRange(0,o)}update(t,e,n=1){let s=this.map,r=this.q.view+60,a=s.ch;this.ground.position.set(Math.round(t/10)*10,0,Math.round(e/10)*10);let o=Math.floor((t+s.hx)/a),l=Math.floor((e+s.hz)/a),c=Math.ceil(r/a),h=[];for(let f=o-c;f<=o+c;f++)for(let d=l-c;d<=l+c;d++){if(f<0||d<0||f>=s.nx||d>=s.nz)continue;let u=(f+.5)*a-s.hx,p=(d+.5)*a-s.hz,x=Math.hypot(u-t,p-e);if(x<r+100){let m=d*s.nx+f;this.chunks.has(m)||h.push([x,m,u,p])}}for(let[f,d]of this.chunks)Math.hypot(d.cx-t,d.cz-e)>r+260&&(this.drop(d),this.chunks.delete(f));h.sort((f,d)=>f[0]-d[0]);for(let[,f,d,u]of h.slice(0,n))this.chunks.set(f,this.build(f,d,u));return h.length}drop(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose();for(let e of t.solids)for(let n of[this.solids.get(Math.floor(e[0]/Ue)*4096+Math.floor(e[1]/Ue))])if(n){let s=n.indexOf(e);s>=0&&n.splice(s,1)}}build(t,e,n){let s={cx:e,cz:n,items:[],meshes:[],solids:[],done:!0},r=this.map.ch/2,a=nn(t*7919+13),o=new be(!0),l=new be,c=new be(!0),h=[];for(let u=this.start[t];u<this.start[t+1];u++)this.house(u,o,l);let f=new Set;for(let[u,p]of this.near(e,n,r)){let x=(u.x[p]+u.x[p+1])/2,m=(u.z[p]+u.z[p+1])/2;Math.abs(x-e)<=r&&Math.abs(m-n)<=r&&this.roadSeg(u,p,c,l,s,a,h);for(let g of[u.a,u.b])if(!f.has(g)){f.add(g);let v=this.nodes[g];Math.abs(v.x-e)<=r&&Math.abs(v.z-n)<=r&&this.junction(v,c)}}this.nature(s,e,n,r,a);let d=(u,p,x)=>{if(!u.p.length)return;let m=new ae(u.geo(),p);m.castShadow=x&&this.q.shadow>0,m.receiveShadow=!0,m.geometry.computeBoundingSphere(),this.group.add(m),s.meshes.push(m)};if(d(o,this.fac,!0),d(l,this.plain,!0),d(c,this.road,!1),h.length){let u=new Ie;u.setAttribute("position",new pe(h,3));let p=new Rs(u,this.wire);this.group.add(p),s.meshes.push(p)}return s}house(t,e,n){let s=this.b,r=s.x[t],a=s.z[t],o=s.w[t],l=s.d[t],c=s.c[t],h=s.s[t],f=s.f[t],d=s.k[t],u=nn(t*131+7),p=o*l*4,x=this.bh(t),m=d===2?j("#fff6e2"):p>500&&d===1?j("#eef1f0"):u()<.06?j("#ffffff"):du[u()*du.length|0],g=m===du[13]&&u()<.5,v=d===2?5:d===1?p>420&&f>2?4:[0,2,3,2,1][u()*5|0]:d===3?3:[0,1,1,2,0,3][u()*6|0];(g||d===0&&u()<.07)&&(v=7);let y=this.nearest(r,a,45,d===1?3:9),S=0,R=1;if(y){let W=y.d||1;S=(y.x-r)/W,R=(y.z-a)/W}let b=[[-o,-l],[o,-l],[o,l],[-o,l]].map(([W,O])=>[r+W*c-O*h,a+W*h+O*c]),_=[1,1,1],M=v===7?[1,1,1]:m,T=v===7?[1,1,1]:m,A=fu,I=10+(u()*6|0);for(let W=0;W<4;W++){let O=b[(W+1)%4],N=b[W],F=Math.hypot(O[0]-N[0],O[1]-N[1]),G=-(O[1]-N[1])/F*-1,K=(O[0]-N[0])/F*-1,tt=G*S+K*R,st=tt>.6||d===1&&tt>-.25&&F>5.5,X=Math.max(1,Math.round(F/3.2))/2,et=t%5/2,ot=d===2?16:d===1&&st?I+0:st?8+(t&1):(F<2.4||!(tt>-.3),6),xt=F<2.2?6:st||d>1||v===4?v:u()<.34?6:v===1?0:v,lt=d===1&&st?_:M,vt=us(lt,.62),Yt=d===1&&st?Math.max(1,Math.round(F/3.6))/2:X;if(d===1&&st){let St=Math.ceil(Yt);for(let ft=0;ft<St;ft++){let Lt=ft/Yt,Rt=Math.min(1,(ft+1)/Yt),Kt=Ut=>[N[0]+(O[0]-N[0])*Ut,N[1]+(O[1]-N[1])*Ut],Vt=Kt(Rt),ee=Kt(Lt),U=10+(I+ft*5+W*2+t)%6,Me=(Rt-Lt)*Yt,jt=e.v(Vt[0],0,Vt[1],G,0,K,vt,0,0,U),de=e.v(ee[0],0,ee[1],G,0,K,vt,Me,0,U),gt=e.v(ee[0],A,ee[1],G,0,K,lt,Me,1,U),Se=e.v(Vt[0],A,Vt[1],G,0,K,lt,0,1,U);e.i.push(jt,de,gt,jt,gt,Se)}}else{let St=e.v(O[0],0,O[1],G,0,K,vt,et,0,ot),ft=e.v(N[0],0,N[1],G,0,K,vt,et+Yt,0,ot),Lt=e.v(N[0],A,N[1],G,0,K,lt,et+Yt,ot===6?.5:1,ot),Rt=e.v(O[0],A,O[1],G,0,K,lt,et,ot===6?.5:1,ot);e.i.push(St,ft,Lt,St,Lt,Rt)}if(st&&F>4&&this.q.detail){let St=(O[0]+N[0])/2,ft=(O[1]+N[1])/2,Lt=Math.atan2(G,K),Rt=Vt=>[St+G*Vt,ft+K*Vt];if(d===1){let Vt=Yt*2,ee=F/Vt,U=(O[0]-N[0])/F,Me=(O[1]-N[1])/F;for(let jt=0;jt<Vt;jt++){let de=u();if(de>.55)continue;let gt=j(["#c8402f","#2f7f5a","#2d65a0","#e0a02a","#efe7d2"][de*1e3%5|0]),Se=($t,C,w)=>[N[0]+U*ee*(jt+$t)+G*C,w,N[1]+Me*ee*(jt+$t)+K*C],Ut=[Se(.05,.02,2.42),Se(.95,.02,2.42),Se(.95,1.15,2.08),Se(.05,1.15,2.08)];n.quad(Ut[0],Ut[3],Ut[2],Ut[1],gt,[G*.3,.95,K*.3]),n.quad(Ut[1],Ut[2],Ut[3],Ut[0],us(gt,.55),[0,-1,0])}}let Kt=d===0&&f>1&&u()<.62&&!(y&&y.d<y.e.w/2+1.5);for(let Vt=1;Vt<f;Vt++){let ee=fu+(Vt-1)*bp;if(Kt){let[U,Me]=Rt(.5),[jt,de]=Rt(.98),gt=F*.92;n.box(U,ee-.12,Me,gt,.14,1,us(m,.95),Lt,1,1,!0),n.box(jt,ee,de,gt,.82,.06,u()<.5?us(m,.85):j("#7b7f82"),Lt)}else if(Vt%2){let[U,Me]=Rt(.12);n.box(U,ee-.1,Me,F,.14,.28,us(T,.97),Lt,1,1,!0)}}}let Nt=(x-A)/6.4,Xt=us(T,.9),Ht=e.v(O[0],A,O[1],G,0,K,Xt,et,0,xt),nt=e.v(N[0],A,N[1],G,0,K,Xt,et+X,0,xt),dt=e.v(N[0],x,N[1],G,0,K,T,et+X,Nt,xt),pt=e.v(O[0],x,O[1],G,0,K,T,et,Nt,xt);e.i.push(Ht,nt,dt,Ht,dt,pt)}let B=Math.atan2(-h,c),D=j(["#a99f90","#b8ad9c","#9c8f80","#a8604a"][u()*4|0]),H=(W,O)=>[r+W*c-O*h,a+W*h+O*c],V=x-.75;{let W=b.map(N=>n.v(N[0],V,N[1],0,1,0,D));n.i.push(W[0],W[2],W[1],W[0],W[3],W[2]);let O=us(m,.7);for(let N=0;N<4;N++){let F=b[N],G=b[(N+1)%4];n.quad([F[0],V,F[1]],[G[0],V,G[1]],[G[0],x,G[1]],[F[0],x,F[1]],O)}}if(p>45){if(u()<.6){let[O,N]=H((u()-.5)*o,(u()-.5)*l);n.box(O,V,N,2.6,2.3,2.9,us(m,.92),B)}let W=p>260?3:1;for(let O=0;O<W;O++)if(u()<.75){let[N,F]=H((u()-.5)*o*1.4,(u()-.5)*l*1.4),G=j(["#1b1c1e","#1b1c1e","#e8e8e4","#2d6fa8"][u()*4|0]);n.box(N,V,F,1.1,.6,1.1,j("#b0a797"),B),n.cyl(N,V+.6,F,.56,1.05,G,8,"y",.56),n.cyl(N,V+1.65,F,.56,.22,G,8,"y",.2)}if(d!==1&&f<4&&u()<.35)for(let[O,N]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[F,G]=H(O*(o-.3),N*(l-.3));n.box(F,V,G,.28,.9,.28,j("#a59c8d"),B)}}}roadSeg(t,e,n,s,r,a,o){let l=t.x[e],c=t.z[e],h=t.x[e+1],f=t.z[e+1],d=t.s[e+1]-t.s[e];if(d<.01)return;let u=(h-l)/d,p=(f-c)/d,x=t.w/2,m=wp[t.k],g=N=>{if(N<=0||N>=t.N-1)return[(N<=0,p),-u];let F=Math.hypot(t.x[N]-t.x[N-1],t.z[N]-t.z[N-1])||1,G=Math.hypot(t.x[N+1]-t.x[N],t.z[N+1]-t.z[N])||1,K=(t.z[N]-t.z[N-1])/F+(t.z[N+1]-t.z[N])/G,tt=-(t.x[N]-t.x[N-1])/F-(t.x[N+1]-t.x[N])/G,st=Math.hypot(K,tt)||1;K/=st,tt/=st;let X=Math.min(1.8,1/Math.max(.4,K*p-tt*u));return[K*X,tt*X]},v=g(e),y=g(e+1),S=t.y[e]+m,R=t.y[e+1]+m,b=t.k<=3?t.o?1:0:t.k===5&&this.concrete(t.x[0],t.z[0])?7:2,_=b===7?[.92,.88,.82]:[1,1,1],M=8,T=(N,F,G,K,tt,st=0,X=1,et=M,ot=1,xt=0)=>{let lt=(Rt,Kt)=>{let Vt=[v[0]+(y[0]-v[0])*Rt,v[1]+(y[1]-v[1])*Rt];return[l+(h-l)*Rt+Vt[0]*Kt,S+(R-S)*Rt,c+(f-c)*Rt+Vt[1]*Kt]},vt=lt(st,N),Yt=lt(st,F),Nt=lt(X,F),Xt=lt(X,N),Ht=(t.s[e]+d*st)/et,nt=(t.s[e]+d*X)/et,dt=(Rt,Kt,Vt,ee)=>n.v(Rt[0],Rt[1]+Kt,Rt[2],0,1,0,_,Vt,ee,tt),pt=dt(vt,G,ot,Ht),St=dt(Yt,K,xt,Ht),ft=dt(Nt,K,xt,nt),Lt=dt(Xt,G,ot,nt);n.i.push(pt,Lt,St,St,Lt,ft)};T(-x,x,0,0,b);let A=this.nodes[t.a].e.length>2,I=this.nodes[t.b].e.length>2,B=N=>{let F=A?Math.max(0,N-t.s[e]):0,G=I?Math.max(0,N-(t.len-t.s[e+1])):0;return F+G>=d-.5?null:[F/d,1-G/d]},D=t.y[e]>.3||t.y[e+1]>.3;if(t.k<=2&&!D){let N=B(6.5);if(N)for(let F of t.o?[1]:[1,-1]){let G=F*(x+.1),K=F*(x+2);F>0?T(G,K,.14,.14,4,N[0],N[1],2):T(K,G,.14,.14,4,N[0],N[1],2),F>0?T(G-.2,G,-.05,.14,6,N[0],N[1],6):T(G,G+.2,.14,-.05,6,N[0],N[1],6)}if(t.o&&t.k<=1){let F=B(9);F&&(T(-x-.55,-x-.5,-.1,.32,6,F[0],F[1],6),T(-x-.5,-x+.1,.32,.32,6,F[0],F[1],6),T(-x+.1,-x+.15,.32,-.1,6,F[0],F[1],6))}if(t.k<=2){for(let[F,G,K]of[[A,e===0,0],[I,e===t.N-2,1]])if(F&&G&&d>14){let tt=this.nodes[K?t.b:t.a];if(tt.e.some(st=>st.k<=3&&st!==t&&Math.abs(this.dirAt(st,tt)[0]*u+this.dirAt(st,tt)[1]*p)<.6)){let st=7/d,X=10/d,et=K?[1-X,1-st]:[st,X],ot=S;T(-x+.3,x-.3,.015,.015,8,et[0],et[1],8)}}}}let H=(N,F,G=0)=>{for(let K=Math.ceil((t.s[e]-G)/N)*N+G;K<t.s[e+1];K+=N){let tt=(K-t.s[e])/d;F(l+u*d*tt,c+p*d*tt,K,t.y[e]+(t.y[e+1]-t.y[e])*tt)}},V=Math.atan2(u,p),W=p,O=-u;if(t.br){let N=j("#b3aca0"),F=j("#8f887d"),G=[t.y[e],t.y[e+1]];for(let tt of[1,-1]){let st=(Ht,nt)=>Ht?[h+y[0]*nt,f+y[1]*nt]:[l+v[0]*nt,c+v[1]*nt],X=st(0,tt*x),et=st(1,tt*x),ot=st(0,tt*(x-.28)),xt=st(1,tt*(x-.28)),lt=G.map(Ht=>Ht<3.2?-.1:Ht-1.1),vt=G.map(Ht=>Ht>.25?Ht+1:Ht+.1),Yt=[W*tt,0,O*tt],Nt=[-W*tt,0,-O*tt],Xt=(Ht,nt,dt,pt,St,ft)=>{let Lt=[s.v(Ht[0],dt[0],Ht[1],...St,ft),s.v(nt[0],dt[1],nt[1],...St,ft),s.v(nt[0],pt[1],nt[1],...St,ft),s.v(Ht[0],pt[0],Ht[1],...St,ft)];s.i.push(Lt[0],Lt[1],Lt[2],Lt[0],Lt[2],Lt[3],Lt[0],Lt[2],Lt[1],Lt[0],Lt[3],Lt[2])};Xt(X,et,lt,vt,Yt,N),!(A&&e<1)&&!(I&&e>t.N-3)&&Xt(ot,xt,G,vt,Nt,j("#d9d2c4"))}let K=[[l-v[0]*x,G[0]-1.1,c-v[1]*x],[l+v[0]*x,G[0]-1.1,c+v[1]*x],[h+y[0]*x,G[1]-1.1,f+y[1]*x],[h-y[0]*x,G[1]-1.1,f-y[1]*x]];Math.max(...G)>3.2&&s.quad(K[0],K[1],K[2],K[3],F,[0,-1,0]),H(26,(tt,st,X,et)=>{if(et>3.6){let ot=this.nearest(tt,st,9,5,0);if(ot&&ot.d<ot.e.w/2+.3)return;s.box(tt,0,st,1.3,et-1.6,1.7,N,V),s.box(tt,et-1.8,st,t.w*.9,.7,1.5,F,V),r.solids.push(this.solid(tt,st,.95))}}),t.k<=1&&H(34,(tt,st,X,et)=>{et>2&&t.o&&this.place(r,"lamp",tt-W*(x-.1),st-O*(x-.1),V,1,et)});return}if(t.k<=2&&t.len>30&&H(36,(N,F,G)=>{if(G<10||G>t.len-10)return;let K=t.o?-x-.25:x+1.5,tt=N+W*K,st=F+O*K;this.hit(tt,st,.3)||(this.place(r,"lamp",tt,st,V),r.solids.push(this.solid(tt,st,.14)))},12),t.k>=3&&t.len>34){let N=null,F=x+.75;H(31,(G,K,tt)=>{let st=G+W*F,X=K+O*F;if(tt<3||tt>t.len-3||this.hit(st,X,.2)||this.inWater(st,X)){N=null;return}if(this.place(r,"pole",st,X,V),r.solids.push(this.solid(st,X,.14)),N&&Math.hypot(N[0]-st,N[1]-X)<36)for(let[et,ot]of[[-.65,7.2],[0,7.2],[.65,7.2],[-.4,6.4]]){let xt=N[0]+W*et,lt=N[1]+O*et,vt=st+W*et,Yt=X+O*et;for(let Nt=0;Nt<5;Nt++){let Xt=Nt/5,Ht=(Nt+1)/5;o.push(xt+(vt-xt)*Xt,ot-3*Xt*(1-Xt),lt+(Yt-lt)*Xt,xt+(vt-xt)*Ht,ot-3*Ht*(1-Ht),lt+(Yt-lt)*Ht)}}N=[st,X]},6)}(t.k>=3||!t.o)&&H(23,(N,F,G)=>{let K=a();if(G<9||G>t.len-9||K>.5)return;let tt=a()<.5?1:-1,st=["bike","bike","car","auto","bike","suv","car"][a()*7|0],X=Te[st].hw,et=t.k<=3?x+(t.k<=2?1:.7):x-X*.2,ot=N+W*et*tt,xt=F+O*et*tt;if(t.w<5&&st!=="bike"||this.hit(ot,xt,X+.15)||this.inWater(ot,xt))return;let lt=Te[st].cols,vt=st==="bike"?V+1.2*tt:V+(tt<0?Math.PI:0),Yt=this.place(r,st,ot,xt,vt,1,0,lt[a()*lt.length|0]);Yt.solid=this.solid(ot,xt,X*.95),r.solids.push(Yt.solid)}),t.k<=4&&H(74,(N,F,G)=>{if(G<14||G>t.len-14||a()>.5)return;let K=x+(t.k<=2?3:1.7),tt=N+W*K,st=F+O*K;this.free(tt,st,.9,.6)&&(this.place(r,"thela",tt,st,V),r.solids.push(this.solid(tt,st,.8)))},20),t.k>=2&&H(170,(N,F,G)=>{if(G<12||G>t.len-12||a()>.5)return;let K=(a()<.5?-1:1)*t.w*(.38+a()*.2),tt=N+W*K,st=F+O*K;this.hit(tt,st,.5)||(this.place(r,"cow",tt,st,a()*6.3),r.solids.push(this.solid(tt,st,.75,"cow")))},70)}dirAt(t,e){let n=this.nodes[t.a]===e,s=n?0:t.N-1,r=n?1:t.N-2,a=t.x[r]-t.x[s],o=t.z[r]-t.z[s],l=Math.hypot(a,o)||1;return[a/l,o/l]}concrete(t,e){let n=Math.sin(Math.floor(t/420)*12.9+Math.floor(e/420)*78.2)*43758.5;return n-Math.floor(n)<.4}junction(t,e){if(t.e.length<3)return;let n=t.e.slice().sort((h,f)=>h.k-f.k);if(n[2].k>n[0].k+1&&n[2].k>3||n[0].br||t.e.some(h=>h.br))return;let s=n[Math.min(2,n.length-1)].w*.52,r=wp[n[0].k]+.008,a=n[0].k===5?this.concrete(n[0].x[0],n[0].z[0])?7:2:3,o=a===7?[.92,.88,.82]:[1,1,1],l=e.v(t.x,r,t.z,0,1,0,o,.5,.5,a),c=[];for(let h=0;h<=12;h++){let f=h/12*6.2832;c.push(e.v(t.x+Math.sin(f)*s,r,t.z+Math.cos(f)*s,0,1,0,o,.5+Math.sin(f)*.3,.5+Math.cos(f)*.3,a))}for(let h=0;h<12;h++)e.i.push(l,c[h],c[h+1])}nature(t,e,n,s,r){let a=this.green.filter(c=>{let h=c.r[0];for(let f=0;f<h.length;f+=2)if(Math.abs(h[f]-e)<s*2.2&&Math.abs(h[f+1]-n)<s*2.2)return!0;return i.pip(c.r,e,n)}),o=(c,h)=>this.map.rail.some(f=>{for(let d=0;d<f.length-2;d+=2){let u=f[d]/5,p=f[d+1]/5,x=f[d+2]/5-u,m=f[d+3]/5-p,g=x*x+m*m||1,v=Math.max(0,Math.min(1,((c-u)*x+(h-p)*m)/g));if(Math.hypot(c-u-x*v,h-p-m*v)<5)return!0}return!1}),l=(c,h)=>this.places.some(f=>f.old&&Math.hypot((f.x+f.rx)/2-c,(f.z+f.rz)/2-h)<10);for(let c=0;c<this.q.trees;c++){let h=e+(r()-.5)*2*s,f=n+(r()-.5)*2*s,d=a.find(m=>i.pip(m.r,h,f)),u=r();if((d?d.k===1||d.k===2&&u>.5:u>.62)||!this.free(h,f,1.5,.9)||o(h,f)||l(h,f))continue;let p=r(),x=p<.45?"t0":p<.8?"t1":p<.9?"t2":"t3";this.place(t,x,h,f,r()*6.3,.75+r()*.6),t.solids.push(this.solid(h,f,.22))}for(let c=0;c<this.q.trees;c++){let h=e+(r()-.5)*2*s,f=n+(r()-.5)*2*s,d=.6+r()*.8;this.free(h,f,.7,.5)&&!o(h,f)&&!l(h,f)&&this.place(t,"bush",h,f,r()*6.3,d)}}landmarks(){let t=new be,e=j("#efe9dc"),n=j("#b9ab95"),s=j("#c79a3a"),r=j("#a4452c"),a=j("#5f8a34");this.places=[...Mp,...Sp].map(([f,d,u,p,x,m,g,v,y])=>{let[S,R]=this.at(p,x),b=this.dry(S,R,120,f==="gol"?9:4)||this.nearest(S,R,200);return{id:f,hi:d,en:u,old:m,bg:g,fg:v,kind:y,x:S,z:R,rx:b.x,rz:b.z,dx:b.dx,dz:b.dz,w:b.e.w,e:b.e,y:b.y}});let o=Object.fromEntries(this.places.map(f=>[f.id,f])),l=(f,d,u)=>{t.cyl(f,0,d,u,.34,j("#e6d9bd"),24),t.cyl(f,.34,d,u-.35,.1,a,24);for(let p=0;p<12;p++){let x=p/12*6.283;t.ball(f+Math.sin(x)*(u-1),.6,d+Math.cos(x)*(u-1),.45,.4,.45,j(p%2?"#d8436a":"#f0b52e"),a,6,4)}this.solid(f,d,u)},c=f=>{let d=f.flatMap(x=>[...x.x].map((m,g)=>[m,x.z[g]])),u=d.map(x=>x[0]),p=d.map(x=>x[1]);return[(Math.min(...u)+Math.max(...u))/2,(Math.min(...p)+Math.max(...p))/2]};{let[f,d]=c(this.edges.filter(T=>T.n==="Goal chowk"));o.gol.x=f,o.gol.z=d;let u=j("#8f6a3a"),p=j("#54391c"),x=j("#efe6d2"),m=j("#d9cfbb");t.cyl(f,0,d,10.8,.13,j("#8c8780"),40),t.cyl(f,.13,d,2.6,.06,j("#b5654a"),28),t.cyl(f,0,d,1.62,.94,x,32),t.cyl(f,.94,d,1.7,.1,r,32),t.cyl(f,1.04,d,1.5,.05,j("#6f9a3a"),32);let g=nn(77);for(let T=0;T<150;T++){let A=g()*6.283,I=.5+Math.sqrt(g())*.95,B=f+Math.sin(A)*I,D=d+Math.cos(A)*I,H=g()*6.28,V=.1+g()*.1,W=j(["#5f8a30","#7ba53f","#88b04a"][T%3]),O=Math.sin(H)*.04,N=Math.cos(H)*.04;if(!(I>1.45))for(let F of[1,-1])t.quad([B-O*F,1.08,D-N*F],[B+O*F,1.08,D+N*F],[B+O*F*.2,1.08+V,D],[B-O*F*.2,1.08+V,D],W,[0,1,0])}t.box(f,1.05,d,.92,.16,.92,m),t.box(f,1.21,d,.72,1.25,.72,x,0,.92,.92),t.box(f,2.46,d,.86,.12,.86,m);let v=this.edges.filter(T=>T.n==="Goal chowk")[0],y=Math.atan2(v.x[0]-f,v.z[0]-d),S=Math.cos(y),R=Math.sin(y),b=new be,_=(T,A,I,B,D,H,V=u,W=u)=>b.ball(T,A,I,B,D,H,V,W,14,10);b.loft([[-.2,[[.2,2.6],[.33,2.78],[.27,2.98],[.08,3.06]]],[-.1,[[.3,2.58],[.45,2.78],[.36,3.03],[.1,3.14]]],[.06,[[.3,2.58],[.45,2.78],[.35,3.02],[.1,3.12]]],[.2,[[.2,2.6],[.32,2.76],[.22,2.94],[.06,3]]]],u),b.cyl(0,3,0,.115,.2,u,12,"y",.1),_(0,3.36,0,.165,.225,.19,u,p),_(0,3.24,.06,.125,.12,.12),_(0,3.5,-.03,.172,.11,.185,p,p),_(0,3.335,.185,.026,.05,.032);for(let T of[-1,1])_(T*.165,3.35,-.01,.022,.05,.035),b.box(T*.068,3.375,.172,.085,.058,.02,p),b.box(T*.068,3.383,.177,.062,.04,.02,j("#b98f56")),b.box(T*.13,3.4,.1,.012,.014,.17,p);b.box(0,3.4,.186,.05,.012,.012,p),_(0,3.268,.172,.062,.02,.025,p,p),b.box(0,3.222,.165,.06,.012,.02,p),b.box(0,2.72,.2,.02,.3,.02,p);for(let T of[-1,1])b.box(T*.07,3.02,.13,.1,.05,.06,p,T*.5);let M=t.p.length/3;for(let T=0;T<b.p.length;T+=3){let A=b.p[T],I=b.p[T+2],B=b.n[T],D=b.n[T+2];t.p.push(f+A*S+I*R,b.p[T+1],d-A*R+I*S),t.n.push(B*S+D*R,b.n[T+1],-B*R+D*S),t.c.push(b.c[T],b.c[T+1],b.c[T+2])}for(let T of b.i)t.i.push(T+M);this.solid(f,d,1.7),this.golBoard={x:f+R*.368,z:d+S*.368,a:y};for(let T=0;T<4;T++){let A=y+.785+T*1.571,I=f+Math.sin(A)*9.6,B=d+Math.cos(A)*9.6;t.cyl(I,0,B,.07,5.2,j("#3c4448"),7),t.ball(I,5.35,B,.24,.24,.24,j("#fff2c4"),j("#fff2c4"),8,6),this.solid(I,B,.15)}}{let f=this.edges.filter(x=>x.n==="Jaistambh Chowk"),[d,u]=c(f);o.jai.x=d,o.jai.z=u,l(d,u,5.5),t.box(d,.4,u,4.2,.6,4.2,n),t.box(d,1,u,3,.6,3,e),t.box(d,1.6,u,1.7,1.8,1.7,e),t.box(d,3.4,u,1.25,8.5,1.25,e,0,.55,.55),t.box(d,11.9,u,1.1,.3,1.1,n),t.ball(d,12.6,u,.45,.55,.45,s,s)}let h=(f,d,u=60)=>{for(let p=6;p<u;p+=2)for(let x=0;x<20;x++){let m=x/20*6.283,g=f.x+Math.sin(m)*p,v=f.z+Math.cos(m)*p;if(this.free(g,v,d,d+1.5))return[g,v]}return[f.x,f.z]};{let[f,d]=h(o.ghadi,2.4);t.box(f,0,d,4.6,.8,4.6,n),t.box(f,.8,d,3,10,3,j("#f2e2c0"),0,.9,.9),t.box(f,10.8,d,3.4,.35,3.4,r),t.box(f,11.15,d,2.7,3,2.7,j("#f2e2c0")),t.box(f,14.15,d,3.3,.3,3.3,r),t.box(f,14.45,d,2.8,1.8,2.8,r,0,.1,.1);for(let u=0;u<4;u++){let p=u*Math.PI/2,x=Math.sin(p),m=Math.cos(p),g=(v,y,S)=>[f+x*S+m*v,12.65+y,d+m*S-x*v];t.quad(g(-1.05,-1.05,1.37),g(1.05,-1.05,1.37),g(1.05,1.05,1.37),g(-1.05,1.05,1.37),j("#ffffff")),t.quad(g(-.06,-.1,1.39),g(.06,-.1,1.39),g(.06,.85,1.39),g(-.06,.85,1.39),j("#111111")),t.quad(g(-.05,-.07,1.39),g(.62,.32,1.39),g(.56,.44,1.39),g(-.05,.07,1.39),j("#111111"))}this.solid(f,d,2.5)}{let f=o.tanki,d=f.x,u=f.z,p=j("#d9d2c2");for(let x=0;x<8;x++){let m=x/8*6.283;t.cyl(d+Math.sin(m)*5,0,u+Math.cos(m)*5,.35,15,p,6)}for(let x of[5,10])t.cyl(d,x,u,5.3,.4,n,16);t.cyl(d,15,u,5.4,1.6,p,20,"y",7.4),t.cyl(d,16.6,u,7.4,4.2,j("#e8e2d2"),20),t.cyl(d,18,u,7.44,.9,j("#2f7fb8"),20),t.cyl(d,20.8,u,7.6,1.6,p,20,"y",1),this.solid(d,u,5.6)}{let[f,d]=this.at(81.6335,21.233),u=j("#a87832"),p=j("#6f4b1c");t.cyl(f,0,d,5.5,.8,n,20),t.box(f,.8,d,6,2.4,6,j("#c9805a")),t.box(f,3.2,d,5,.5,5,e),t.ball(f,4.6,d,2.5,1,1.9,u,p,12,6),t.box(f,4.4,d,2.4,3.8,1.5,u,0,.72,.8),t.ball(f,9.1,d,.72,.92,.78,u,u,12,8),t.ball(f,9.7,d,.95,.55,.95,u,u,12,6);for(let x of[-1,1])t.ball(f+x*1.25,6.6,d,.42,1.4,.5,u,p,8,6),t.ball(f+x*.6,5.3,d-.95,.85,.36,.36,u,p,8,5);this.solid(f,d,5)}{let f=o.station,d=[f.dz,-f.dx],u=(f.x-f.rx)*d[0]+(f.z-f.rz)*d[1]>0?1:-1;this.stationAt=[f.x,f.z]}{let[f,d]=this.at(81.60375,21.24815),[u,p]=h({x:f,z:d},1,40),x=o.nit,m=Math.atan2(x.dx,x.dz),g=x.dz,v=-x.dx,y=(f-x.rx)*g+(d-x.rz)*v>=0?1:-1,S=x.w/2+6,R=x.rx+g*y*S,b=x.rz+v*y*S;for(let _ of[-1,1]){let M=R+x.dx*6*_,T=b+x.dz*6*_;t.box(M,0,T,1.4,6.4,1.4,j("#b5563a"),m),this.solid(M,T,1)}t.box(R,6.4,b,1.6,1.7,14.6,j("#f1e6cc"),m),this.nitBoard={x:R,z:b,a:m+Math.PI/2,o:y}}this.addPlain(t,!0);{let f=o.marine,d=this.water.filter(T=>T.n==="Telibandha Talab")[0],u=null,p=d.r[0];for(let T=0;T<p.length;T+=2){let A=Math.hypot(p[T]-f.x,p[T+1]-f.z);(!u||A<u[0])&&(u=[A,p[T],p[T+1]])}let x=(d.x0+d.x1)/2,m=(d.z0+d.z1)/2,g=Math.hypot(x-u[1],m-u[2]),v=u[1]+(x-u[1])/g*7,y=u[2]+(m-u[2])/g*7,S=new be;S.cyl(v,0,y,5,1.1,e,20),S.cyl(v,1.1,y,.75,81,j("#dfe3e5"),10,"y",.3),this.addPlain(S,!0),this.solid(v,y,5);let R=Mi(Gn(384,256,T=>{T.fillStyle="#ff9933",T.fillRect(0,0,384,86),T.fillStyle="#fff",T.fillRect(0,85,384,86),T.fillStyle="#138808",T.fillRect(0,171,384,85),T.strokeStyle="#000080",T.lineWidth=4,T.beginPath(),T.arc(192,128,36,0,7),T.stroke(),T.lineWidth=1.6;for(let A=0;A<24;A++){let I=A/24*6.283;T.beginPath(),T.moveTo(192,128),T.lineTo(192+Math.sin(I)*35,128+Math.cos(I)*35),T.stroke()}})),b=new vn(32,21.3,24,8).translate(16,0,0),_=new Ye({map:R,side:Tn});_.onBeforeCompile=T=>{T.uniforms.time=ge.time,T.vertexShader=`uniform float time;
`+T.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position; float k = position.x / 32.; transformed.z += sin(position.x * .42 - time * 3.2) * 1.7 * k + sin(position.x * .19 + position.y * .2 - time * 2.) * 1.3 * k; transformed.y -= k * k * 1.6;")};let M=this.flag=new ae(b,_);M.position.set(v,70.5,y),M.rotation.y=.5,M.frustumCulled=!1,this.scene.add(M),o.marine.flag=[v,y]}this.boards(o),this.oldShops()}oldShops(){let t=this.places.filter(u=>u.old),e=new be,n=new be,s=nn(5),r=j("#6c7378"),a=[],o=[],l=[],c=Gn(1024,1024,u=>{u.textAlign="center",u.textBaseline="middle",t.forEach((p,x)=>{let m=x*124;u.fillStyle=p.bg,u.fillRect(0,m,1024,124),u.strokeStyle=p.fg,u.lineWidth=6,u.strokeRect(9,m+9,1006,106),u.fillStyle=p.fg;let g=74;do u.font=`700 ${g--}px ${un}`;while(u.measureText(p.hi).width>650);u.fillText(p.hi,360,m+68),u.fillRect(716,m+26,4,72),g=46;do u.font=`700 ${g--}px ${un}`;while(u.measureText(p.old).width>250);u.fillText(p.old,866,m+66)}),u.fillStyle="#efe6d2",u.fillRect(0,880,1024,144),u.fillStyle="#3a2a1c",u.font=`700 72px ${un}`,u.fillText("\u092A\u0902. \u0926\u0940\u0928\u0926\u092F\u093E\u0932 \u0909\u092A\u093E\u0927\u094D\u092F\u093E\u092F",512,958)}),h=(u,p,x,m,g,v,y,S)=>{let R=Math.cos(v),b=Math.sin(v),_=a.length/3;for(let[M,T]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(u+R*M*m/2,p+T*g,x-b*M*m/2),o.push((M+1)/2,1-(y+(1-T)*S)/1024);l.push(_,_+1,_+2,_,_+2,_+3)};this.stars=[],t.forEach((u,p)=>{let x=this.dry(u.x,u.z,60,5)||u,m=u.x-x.x,g=u.z-x.z,v=Math.hypot(m,g)||1,y=m/v,S=g/v;u.rx=x.x,u.rz=x.z,x.e&&(u.e=x.e,u.dx=x.dx,u.dz=x.dz,u.w=x.e.w);let R=u.w/2+.6,b=null;for(;R<v+14&&(b=this.hit(x.x+y*R,x.z+S*R,.1),!b);R+=.25);let _=-y,M=-S,T=x.x+y*R,A=x.z+S*R;b?(_=b[0],M=b[1],T+=_*b[2],A+=M*b[2]):(T=u.x,A=u.z,e.box(u.x-_*2.5,0,u.z-M*2.5,7,4.6,5,j("#e9dcc0"),Math.atan2(_,M)),this.solid(u.x-_*2.5,u.z-M*2.5,2.6));let I=Math.atan2(_,M),B=Math.cos(I),D=-Math.sin(I),H=(st,X)=>[T+B*st+_*X,A+D*st+M*X],[V,W]=H(0,.32);u.x=T,u.z=A,e.box(V,3,W,7.5,1.15,.3,j(u.bg),I,1,1,!0);let[O,N]=H(0,.48);h(O,3.05,N,7.4,.9*1.17,I,p*124,124);for(let st=0;st<9;st++){let X=-3.6+st*.8,et=st%2?j("#fff6e0"):j(u.kind==="gold"?"#8a1c2c":"#c8402f"),ot=H(X,.1),xt=H(X+.8,.1),lt=H(X+.8,1.7),vt=H(X,1.7);e.quad([ot[0],2.95,ot[1]],[vt[0],2.5,vt[1]],[lt[0],2.5,lt[1]],[xt[0],2.95,xt[1]],et,[_*.3,.95,M*.3]),e.quad([xt[0],2.95,xt[1]],[lt[0],2.5,lt[1]],[vt[0],2.5,vt[1]],[ot[0],2.95,ot[1]],et.map(Yt=>Yt*.5),[0,-1,0])}{let[st,X]=H(-1.1,.75);e.box(st,0,X,4,.95,.7,j("#8a5a34"),I),e.box(st,.95,X,4.1,.06,.8,j("#d9d2c4"),I);let et={sweet:["#f0a52a","#e9e2d0","#d9742a","#c9b04a"],food:["#e8b53a","#c9542a","#efe6d0","#8fae49"],book:["#c0392b","#2f6fae","#2e8b57","#e0a21c"],gold:["#ffcf4a","#ffdf7a","#e8b030","#fff0b0"]}[u.kind].map(j);for(let ot=0;ot<9;ot++){let[xt,lt]=H(-2.9+ot*.44,.75);if(u.kind==="book")for(let vt=0;vt<4;vt++)e.box(xt,1.01+vt*.07,lt,.3,.06,.4,et[(ot+vt)%4],I+(s()-.5)*.3);else for(let vt=0;vt<3;vt++)for(let Yt=0;Yt<3-vt;Yt++)e.ball(xt+(Yt-(2-vt)/2)*.13*B,1.08+vt*.11,lt+(Yt-(2-vt)/2)*.13*D,.075,.065,.075,et[ot%4],et[ot%4],6,4)}}let F=new ts;for(let st=0;st<10;st++){let X=st%2?.42:1,et=st/10*6.283;F[st?"lineTo":"moveTo"](Math.sin(et)*X,Math.cos(et)*X)}this.starG||(this.starG=new Ps(F,{depth:.24,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1}).translate(0,0,-.12),this.starM=new Ye({color:16758812,emissive:16751104,emissiveIntensity:.55}));let G=new ae(this.starG,this.starM),[K,tt]=H(0,2.2);G.position.set(K,6.6,tt),G.scale.setScalar(.8),this.scene.add(G),this.stars.push(G)});{let u=this.golBoard;h(u.x,1.75,u.z,.66,.16,u.a,884,136)}let f=new Ie;f.setAttribute("position",new pe(a,3)),f.setAttribute("uv",new pe(o,2)),f.setIndex(l),f.computeVertexNormals();let d=Mi(c);d.anisotropy=8,this.scene.add(new ae(f,new Ye({map:d,emissive:16777215,emissiveMap:d,emissiveIntensity:.28}))),this.addPlain(e,!0)}boards(t){let e=this.places.filter(p=>!p.old),n=Gn(1024,1024,p=>{e.forEach((m,g)=>{let v=g%4*256,y=Math.floor(g/4)*96;p.fillStyle="#0b5a3c",p.fillRect(v,y,256,96),p.strokeStyle="#fff",p.lineWidth=4,p.strokeRect(v+6,y+6,244,84),p.fillStyle="#fff",p.textAlign="center",p.textBaseline="middle";let S=38;do p.font=`700 ${S--}px ${un}`;while(p.measureText(m.hi).width>226);p.fillText(m.hi,v+128,y+36),S=23;do p.font=`600 ${S--}px ${un}`;while(p.measureText(m.en).width>226);p.fillText(m.en,v+128,y+70)}),[["\u0939\u0949\u0930\u094D\u0928 \u0927\u0940\u0930\u0947 \u092C\u091C\u093E\u0935\u0935","\u0917\u093E\u092F \u0938\u0941\u0924\u0924 \u0939\u0947","#f7c62f","#3a1a10"],["\u092B\u0930\u093E \u091A\u0940\u0932\u093E \u0916\u093E\u0935\u0935","\u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E\u0935","#e4572e","#fff6dc"],["belvoid.com","\u0930\u0907\u092A\u0941\u0930 \u092E \u092C\u0928\u0947 \u0939\u0947","#0f2a3f","#ffd27a"],["Excel \u0932\u0947 \u0932\u0947\u092C\u0932 \u091B\u093E\u092A\u0935","belvoid.com/labels","#fff3dc","#8a2a16"],["\u092A\u0939\u093F\u0932\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F, \u20B9199","belvoid.com/website-kit","#234f3c","#ffe9a8"],["\u091B\u0924\u094D\u0924\u0940\u0938\u0917\u0922\u093C\u093F\u092F\u093E","\u0938\u092C\u0932\u0947 \u092C\u0922\u093C\u093F\u092F\u093E","#2d4b8e","#ffffff"]].forEach((m,g)=>{let v=g%3*341,y=600+Math.floor(g/3)*190;p.fillStyle=m[2],p.fillRect(v,y,341,188),p.strokeStyle=m[3],p.lineWidth=5,p.strokeRect(v+10,y+10,321,168),p.fillStyle=m[3];let S=60;do p.font=`700 ${S--}px ${un}`;while(p.measureText(m[0]).width>290);p.fillText(m[0],v+170,y+72),S=34;do p.font=`600 ${S--}px ${un}`;while(p.measureText(m[1]).width>290);p.fillText(m[1],v+170,y+130)}),p.fillStyle="#f5c51c",p.fillRect(0,984,700,40),p.fillStyle="#111",p.font=`700 30px ${un}`,p.fillText("\u0930\u093E\u092F\u092A\u0941\u0930 \u091C\u0902\u0915\u094D\u0936\u0928  RAIPUR JN",350,1005),p.fillStyle="#f1e6cc",p.fillRect(700,984,324,40),p.fillStyle="#7a2a18",p.font=`700 28px ${un}`,p.fillText("NIT \u0930\u093E\u092F\u092A\u0941\u0930",862,1005)}),s=[],r=[],a=[],o=new be,l=j("#6c7378"),c=(p,x,m,g,v,y,S)=>{let R=Math.cos(y),b=Math.sin(y);for(let _ of[1,-1]){let M=s.length/3;for(let[T,A]of[[-1,0],[1,0],[1,1],[-1,1]])s.push(p+(R*T*g/2+b*.08)*_,x+A*v,m+(-b*T*g/2+R*.08)*_),r.push((S[0]+(T+1)/2*S[2])/1024,1-(S[1]+(1-A)*S[3])/1024);a.push(M,M+1,M+2,M,M+2,M+3)}};e.forEach((p,x)=>{for(let m of[1,-1]){let g=p.w/2+1.6,v=p.rx+p.dz*g*m+p.dx*9,y=p.rz-p.dx*g*m+p.dz*9;if(this.hit(v,y,.5)||this.inWater(v,y))continue;let S=Math.atan2(p.dx,p.dz);for(let R of[-1.2,1.2])o.cyl(v+Math.cos(S)*R,0,y-Math.sin(S)*R,.06,3.6,l,5);c(v,2.3,y,3.4,1.28,S,[x%4*256,Math.floor(x/4)*96,256,96]);break}});let h=0,f=[];for(let p of this.edges){if(p.k>1||p.br||p.len<90)continue;let x=Math.floor(p.N/2)-1,m=(p.x[x]+p.x[x+1])/2,g=(p.z[x]+p.z[x+1])/2,v=Math.hypot(p.x[x+1]-p.x[x],p.z[x+1]-p.z[x])||1,y=(p.x[x+1]-p.x[x])/v,S=(p.z[x+1]-p.z[x])/v;if(f.some(T=>Math.hypot(T[0]-m,T[1]-g)<260))continue;let R=p.w/2+6.5,b=m+S*R,_=g-y*R;if(!this.free(b,_,3,2))continue;f.push([m,g]);let M=Math.atan2(-y,-S)+.25;for(let T of[-2.6,2.6])o.cyl(b+Math.cos(M)*T,0,_-Math.sin(M)*T,.13,6,l,6),this.solid(b+Math.cos(M)*T,_-Math.sin(M)*T,.2);o.box(b,4.9,_,8.2,4.7,.1,l,M,1,1,!0),c(b,5,_,8,4.4,M,[h%3*341,600+Math.floor(h%6/3)*190,341,188]),h++}{let p=t.station,x=this.nearest(p.x,p.z,60),m=Math.atan2(p.dx,p.dz),[g,v]=[p.rx+p.dz*(p.w/2+5)*-1+p.dx*22,p.rz-p.dx*(p.w/2+5)*-1+p.dz*22];for(let y of[-3.2,3.2])o.box(g+Math.cos(m)*y,0,v-Math.sin(m)*y,.3,3.2,.3,l,m);c(g,1.6,v,8,1.5,m,[0,984,700,40])}{let p=this.nitBoard;c(p.x+Math.sin(p.a)*.85,6.55,p.z+Math.cos(p.a)*.85,9,1.35,p.a,[700,984,324,40]),c(p.x-Math.sin(p.a)*.85,6.55,p.z-Math.cos(p.a)*.85,9,1.35,p.a,[700,984,324,40])}let d=new Ie;d.setAttribute("position",new pe(s,3)),d.setAttribute("uv",new pe(r,2)),d.setIndex(a),d.computeVertexNormals();let u=Mi(n);u.anisotropy=8,this.boardMat=new Ye({map:u,emissive:16777215,emissiveMap:u,emissiveIntensity:.12}),this.scene.add(new ae(d,this.boardMat)),this.addPlain(o,!0)}};var Ve=(i,t,e)=>Math.max(t,Math.min(e,i)),wi=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};var fc=class{constructor(t,e,n){this.w=t,this.scene=e,this.x=this.z=this.y=this.h=this.vx=this.vz=this.vy=0,this.steer=0,this.onFoot=!1,this.roll=this.pitch=0,this.root=new Ln,this.body=new Ln,this.root.add(this.body),e.add(this.root),this.mat=new Ls({vertexColors:!0,roughness:.34,metalness:.15,envMapIntensity:1}),ks(this.mat,{glow:!0}),this.walkMat=Tp(),this.man=new ae(hu("shirt"),this.walkMat.m),this.man.visible=!1,this.man.castShadow=!0,e.add(this.man),this.phase=0,this.setVehicle("car","#c5342b")}setVehicle(t,e){this.type=t,this.col=e;let n=this.S=Te[t];this.body.clear(),this.root.children.filter(l=>l!==this.body).forEach(l=>this.root.remove(l)),this.wheels=[];let s=Ba(t,!1).clone(),r=s.attributes.color,a=j(e);for(let l=0;l<r.count;l++)r.getX(l)>.98&&r.getY(l)>.98&&r.getZ(l)>.98&&r.setXYZ(l,...a);let o=new ae(s,this.mat);if(o.castShadow=!0,this.body.add(o),t!=="bus"&&t!=="truck"){let l={car:.58,suv:.59,police:.59,ambulance:.5,auto:.62,bike:.72}[t];for(let c of t==="bike"||t==="auto"?[-1]:[1,-1]){let h=new ae(new vn(t==="bike"?.26:.5,.13),o1());h.position.set(0,l,c*(n.hl+(t==="auto"?.04:t==="bike"?.06:.035))),h.rotation.y=c<0?Math.PI:0,this.body.add(h)}}if(t==="bike"){let l=new ae(gp(),this.w.plain);l.castShadow=!0,this.body.add(l)}if(t!=="truck"){let l=pp(n.r,t==="bike"?.11:t==="bus"?.26:t==="auto"?.14:.2),c=t==="bike"?[[0,.68],[0,-.62]]:t==="auto"?[[0,1.02],[.56,-.95],[-.56,-.95]]:t==="bus"?[[1.06,3.1],[-1.06,3.1],[1.06,-2.9],[-1.06,-2.9]]:[[n.track,n.wb/2],[-n.track,n.wb/2],[n.track,-n.wb/2],[-n.track,-n.wb/2]];for(let[h,f]of c){let d=new Ln,u=new ae(l,this.w.plain);d.position.set(h,n.r,f),d.add(u),d.front=f>0,this.root.add(d),this.wheels.push(d),u.castShadow=!0}}}get speed(){return Math.hypot(this.vx,this.vz)}put(t,e,n,s=0){Object.assign(this,{x:t,z:e,h:n,y:s,vx:0,vz:0,vy:0,steer:0}),this.w.height(t,e,s)}step(t,e,n){this.onFoot?this.walk(t,e):this.drive(t,e,n)}drive(t,e,n){let s=this.S,r=Math.sin(this.h),a=Math.cos(this.h),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r,c=this.y>this.gy+.25,h=Math.min(.62,9.5*s.wb/(o*o+4)+.035),f=e.steer*h;this.steer+=Ve(f-this.steer,-3.4*t,3.4*t)*(Math.abs(f)<Math.abs(this.steer)?1.7:1),this.road=this.w.nearest(this.x,this.z,16,9,this.y);let d=!this.road||this.road.d>this.road.e.w/2+1.4,u=s.top*(d?.5:1);if(c)this.slip=0;else{e.gas>0&&(o+=(o<0?16:s.acc*(1-Math.max(0,o)/u))*e.gas*t),e.brake>0&&(o+=(o>.4?-19:o>-8?-s.acc*.7:0)*e.brake*t),e.gas<=0&&e.brake<=0&&(o-=Math.sign(o)*Math.min(Math.abs(o),(1.6+Math.abs(o)*.1)*t)),o>u&&(o-=(o-u)*2*t),e.hand&&(o-=Math.sign(o)*Math.min(Math.abs(o),5.5*t));let M=e.hand&&Math.abs(o)>5,T=M?1.5:Math.abs(l)>3.4?s.grip*.42:s.grip;l*=Math.exp(-T*t);let A=o*Math.tan(this.steer)/s.wb;M&&(A=A*1.45+e.steer*.55*Math.sign(o)),A=Ve(A,-2.5,2.5),this.yr=(this.yr||0)+(A-(this.yr||0))*Math.min(1,t*11),this.h=wi(this.h+this.yr*t),this.slip=Math.abs(l)>2.6||M&&Math.abs(this.steer)>.05?Math.min(1,Math.abs(l)/6+.25):0}let p=Math.sin(this.h),x=Math.cos(this.h),m=r*o+a*l,g=a*o-r*l;o=m*p+g*x,l=m*x-g*p;let v=(this.yr||0)*o;this.vx=p*o+x*l,this.vz=x*o-p*l;let y=this.x,S=this.z;this.x+=this.vx*t,this.z+=this.vz*t,this.vf=o,this.collide(s,n,y,S),this.ground(t,y,S);let R=Math.min(1,t*8),b=(e.gas>0?1:0)-(e.brake>0&&o>1?1.6:0);this.roll+=((this.type==="bike"?-v*.055:v*.0075*(this.type==="auto"?1.8:1))-this.roll)*R,this.pitch+=(-b*.014-this.pitch)*R,this.spin=(this.spin||0)+o*t/s.r,this.root.position.set(this.x,this.y,this.z),this.root.rotation.set(0,this.h,0);let _=(this.w.height(this.x+p*1.4,this.z+x*1.4,this.y+.2)-this.w.height(this.x-p*1.4,this.z-x*1.4,this.y+.2))/2.8;this.tilt=(this.tilt||0)+(Ve(-Math.atan(_),-.12,.12)-(this.tilt||0))*R,this.root.rotateX(this.tilt),this.body.rotation.set(this.pitch,0,Ve(this.roll,-.6,.6)),this.body.position.y=d?Math.sin(this.spin*1.7)*.018*Math.min(1,Math.abs(o)/8):0;for(let M of this.wheels)M.rotation.set(0,M.front?this.steer*1.1:0,this.type==="bike"?Ve(this.roll,-.6,.6):0),M.children[0].rotation.x=this.spin;this.off=d}collide(t,e,n,s){let r=Math.max(1,Math.round(t.hl/t.hw)),a=Math.sin(this.h),o=Math.cos(this.h);for(let h=0;h<2;h++)for(let f=0;f<=r;f++){let d=(f/r*2-1)*(t.hl-t.hw*.9),u=this.w.hit(this.x+a*d,this.z+o*d,t.hw,this.y);if(!u)continue;this.x+=u[0]*u[2],this.z+=u[1]*u[2];let p=this.vx*u[0]+this.vz*u[1];if(p<0){this.vx-=u[0]*p*1.25,this.vz-=u[1]*p*1.25;let x=Math.min(1,-p*.05);this.vx*=1-x,this.vz*=1-x,this.yr=(this.yr||0)+Ve((u[0]*o-u[1]*a)*Math.sign(d)*-p*.05,-1,1),-p>2.2&&e.crash?.(-p,u[3])}}this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=n,this.z=s,this.speed>3&&e.crash?.(4,"water"),this.vx*=-.35,this.vz*=-.35);let l=this.w.hx-8,c=this.w.hz-8;(Math.abs(this.x)>l||Math.abs(this.z)>c)&&(this.x=Ve(this.x,-l,l),this.z=Ve(this.z,-c,c),this.vx*=.8,this.vz*=.8,e.edge?.())}ground(t,e,n){let s=this.w.height(this.x,this.z,this.y);if(this.y>1.2&&s<this.y-1.2&&!this.vy){let r=this.w.nearest(e,n,14,9,this.y);if(r&&r.y>.6){let a=Math.max(0,r.e.w/2-1),o=r.d||1;this.x=r.x+(e-r.x)/o*Math.min(o,a),this.z=r.z+(n-r.z)/o*Math.min(o,a);let l=this.vx*r.dx+this.vz*r.dz;this.vx=r.dx*l*.97,this.vz=r.dz*l*.97,s=this.w.height(this.x,this.z,this.y)}}this.gy=s,this.y>s+.3?(this.vy=(this.vy||0)-22*t,this.y=Math.max(s,this.y+this.vy*t),this.y===s&&(this.vy=0)):(this.vy=0,this.y+=(s-this.y)*Math.min(1,t*16))}walk(t,e){this.h=wi(this.h+e.steer*2.6*t);let n=e.gas>0?e.hand?7.2:4.6:e.brake>0?-2:0;this.wv=(this.wv||0)+(n-(this.wv||0))*Math.min(1,t*9);let s=this.x,r=this.z;this.vx=Math.sin(this.h)*this.wv,this.vz=Math.cos(this.h)*this.wv,this.x+=this.vx*t,this.z+=this.vz*t;let a=this.w.hit(this.x,this.z,.35,this.y);a&&(this.x+=a[0]*a[2],this.z+=a[1]*a[2]),this.road=this.w.nearest(this.x,this.z,16,9,this.y),this.y<1&&!(this.road&&this.road.d<this.road.e.w/2+1)&&this.w.inWater(this.x,this.z)&&(this.x=s,this.z=r),this.ground(t,s,r),this.slip=0,this.vf=this.wv,this.phase+=this.wv*t*2.1,this.walkMat.u.ph.value=this.phase,this.walkMat.u.am.value=Math.min(1,Math.abs(this.wv)/4),this.man.position.set(this.x,this.y+.12,this.z),this.man.rotation.y=this.h}exit(){this.onFoot=!0;let t=this.S.hw+.7,e=this.x-Math.cos(this.h)*t,n=this.z+Math.sin(this.h)*t;this.w.hit(e,n,.4)&&(e=this.x+Math.cos(this.h)*t,n=this.z-Math.sin(this.h)*t),this.left={t:this.type,c:this.col,x:this.x,z:this.z,h:this.h,y:this.y},this.x=e,this.z=n,this.vx=this.vz=this.wv=0,this.man.visible=!0}enter(t,e,n,s,r,a){this.onFoot=!1,this.man.visible=!1,this.root.visible=!0,this.setVehicle(t,e),this.put(n,s,r,a)}};function Tp(i){let t=new Ye({vertexColors:!0}),e={ph:{value:0},am:{value:1},time:ge.time};return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=`attribute vec2 limb; uniform float ph, am, time;
`+n.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; ${i?"float P = time * 6.5 + instanceMatrix[3].x * 0. + float(gl_InstanceID) * 1.7;":"float P = ph;"} float A = sin(P) * .62 * am * limb.x; if (limb.y > 0.) { float dy = position.y - limb.y; transformed.y = limb.y + dy * cos(A); transformed.z = position.z * cos(A) - dy * sin(A); } transformed.y += abs(cos(P)) * .035 * am;`)},ks(t),{m:t,u:e}}var pu;function o1(){return pu||(pu=new Ye({map:Mi(Gn(256,64,i=>{i.fillStyle="#fff",i.fillRect(0,0,256,64),i.strokeStyle=i.fillStyle="#111",i.lineWidth=5,i.strokeRect(4,4,248,56),i.font="700 40px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("CG04 R 0001",128,35)}))})),pu}var Ep=["car","bike","auto","bike","car","suv","auto","bike","bus","truck","car","auto"],dc=class{constructor(t,e,n){this.w=t,this.q=n,this.a=[],this.M={},this.cops=[];for(let o of Object.keys(Te)){let l=new En(Ba(o,!0),t.shiny,o==="police"?4:n.traffic);l.setColorAt(0,new Bt(1,1,1)),l.frustumCulled=!1,l.count=0,l.castShadow=n.shadow>0,e.add(l),this.M[o]=l}this.P=["shirt","kurta","sari"].map(o=>{let l=new En(hu(o),Tp(!0).m,n.peds);return l.setColorAt(0,new Bt(1,1,1)),l.frustumCulled=!1,l.count=0,l.castShadow=n.shadow>0,e.add(l),l}),this.peds=[];let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d"),a=r.createRadialGradient(32,32,6,32,32,32);a.addColorStop(0,"rgba(0,0,0,.62)"),a.addColorStop(.6,"rgba(0,0,0,.4)"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,64,64),this.sh=new En(new vn(1,1).rotateX(-Math.PI/2),new Qn({map:new gi(s),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n.traffic+10),this.sh.frustumCulled=!1,this.sh.renderOrder=1,e.add(this.sh),this.li=new En(new vn(1,1).rotateX(-Math.PI/2),new Qn({map:l1(),transparent:!0,blending:ei,depthWrite:!1,fog:!1,opacity:.55}),n.traffic+6),this.li.frustumCulled=!1,this.li.renderOrder=2,e.add(this.li),this.o=new He,this.c=new Bt,this.copT=0}path(t,e,n,s){n=Ve(n,0,t.len);let r=e>0?n:t.len-n,a=0;for(;a<t.N-2&&t.s[a+1]<r;)a++;let o=t.s[a+1]-t.s[a]||1,l=Ve((r-t.s[a])/o,0,1),c=(t.x[a+1]-t.x[a])/o*e,h=(t.z[a+1]-t.z[a])/o*e;return[t.x[a]+(t.x[a+1]-t.x[a])*l+h*s,t.z[a]+(t.z[a+1]-t.z[a])*l-c*s,c,h,t.y[a]+(t.y[a+1]-t.y[a])*l]}lane(t,e){let n=Te[e].hw;return t.o?(Math.random()-.35)*(t.w/2-n-.5)*1.1:Ve(t.w/4+(Math.random()-.3)*.8,.2,t.w/2-n)}spawn(t,e){for(let n=0;n<14;n++){let s=Math.random()*6.283,r=e?25+Math.random()*200:120+Math.random()*130,a=t.x+Math.sin(s)*r,o=t.z+Math.cos(s)*r;if(!e&&Math.cos(s-this.camH)>.55&&r<190)continue;let l=this.w.nearest(a,o,60,Math.random()<.75?3:5)||this.w.nearest(a,o,40,5);if(!l||l.e.len<14||l.e.w<4.7||Math.hypot(l.x-t.x,l.z-t.z)<(e?14:70)||this.a.some(x=>Math.hypot(x.x-l.x,x.z-l.z)<13))continue;let c=Ep[Math.random()*Ep.length|0];l.e.k>3&&(c==="bus"||c==="truck")&&(c="bike");let h=l.e.o||Math.random()<.5?1:-1,f=h>0?l.s:l.e.len-l.s,d=this.lane(l.e,c),u=this.path(l.e,h,f,d),p=Te[c].cols;return{t:c,c:p[Math.random()*p.length|0],e:l.e,dir:h,s:f,off:d,x:u[0],z:u[1],y:u[4],h:Math.atan2(u[2],u[3]),v:4,vm:.75+Math.random()*.45,stun:0,block:0,kx:0,kz:0}}return null}next(t){let e=this.w.nodes[t.dir>0?t.e.b:t.e.a],n=this.w.dirAt(t.e,e),s=t.t==="bus"||t.t==="truck",r=null,a=-1e9;for(let o of e.e){if(o===t.e)continue;let l=this.w.nodes[o.a]===e?1:-1;if(o.o&&l<0||o.w<4.5)continue;let c=this.w.dirAt(o,e),h=-(c[0]*n[0]+c[1]*n[1]);if(h<-.75)continue;let f=h*1.4-Math.abs(o.k-Math.min(t.e.k,3))*.5-(s&&o.k>3?6:0)-(o.len<9&&o.k>3?2:0)+Math.random()*1.7;f>a&&(a=f,r=[o,l])}if(!r){if(t.e.o)return!1;r=[t.e,-t.dir]}return t.e=r[0],t.dir=r[1],t.s=0,t.off=this.lane(t.e,t.t),!0}update(t,e,n,s,r){this.camH=s;let a=this.a,o=e.speed;if(a.length<this.q.traffic){let l=this.spawn(e,this.fresh>0);l&&a.push(l),this.fresh>0&&this.fresh--}for(let l=a.length-1;l>=0;l--){let c=a[l],h=Te[c.t],f=Math.hypot(c.x-e.x,c.z-e.z);if(f>290||c.block>9&&f>60){a.splice(l,1);continue}let d=Math.sin(c.h),u=Math.cos(c.h),p=Math.min(h.top*.62,[15,13,11,9.5,7,6][c.e.k])*c.vm,x=c.e.len-c.s;x<14&&(p=Math.min(p,5+x*.35));let m=1e9,g=null,v=(M,T,A,I)=>{let B=M-c.x,D=T-c.z,H=B*d+D*u,V=Math.abs(B*u-D*d);if(H>0&&H<24&&V<h.hw+A+.25){let W=H-h.hl-A;W<m&&(m=W,g=I)}};for(let M of a)if(M!==c&&Math.abs(M.y-c.y)<2){if(Math.cos(M.h-c.h)<-.3&&Math.hypot(M.x-c.x,M.z-c.z)<12&&l<a.indexOf(M))continue;v(M.x,M.z,Te[M.t].hw+(Math.cos(M.h-c.h)>.7?Te[M.t].hl*.8:0),M)}if(Math.abs(e.y-c.y)<2&&v(e.x,e.z,e.onFoot?.5:e.S.hw+.5,e),f<90)for(let M of this.w.solids.get(Math.floor((c.x+d*5)/25)*4096+Math.floor((c.z+u*5)/25))||[])M[3]==="cow"&&v(M[0],M[1],.7,"cow");if(m<16&&(p=Math.min(p,Math.max(0,(m-1.6)*1.1))),c.stun>0&&(c.stun-=t,p=0),m<4&&c.v<.6?(c.block+=t,g===e&&!c.honk&&c.block>1.4&&(c.honk=1,n.honk?.(c,f)),c.block>4&&g!==e&&(c.off+=(Math.random()-.5)*2,c.s+=.6,c.block>6&&(c.block=2),(f>30||g==="cow")&&(c.x+=d*.8*t,c.z+=u*.8*t,p=Math.max(p,1.4)))):(c.block=0,m>8&&(c.honk=0)),c.v+=Ve(p-c.v,-13*t,h.acc*.5*t),c.s+=c.v*t,c.s>=c.e.len&&!this.next(c)){a.splice(l,1);continue}e.type==="ambulance"&&!e.onFoot&&f<34&&(c.off+=(Math.max(c.off,c.e.w/2-h.hw*.7)-c.off)*Math.min(1,t*1.6),c.v=Math.min(c.v,5));let y=this.path(c.e,c.dir,c.s,c.off),S=this.path(c.e,c.dir,c.s+3+c.v*.35,c.off),R=Math.min(1,t*(1.5+c.v*.35)),b=c.x,_=c.z;if(c.x+=(y[0]-c.x)*R+y[2]*c.v*t*(1-R),c.z+=(y[1]-c.z)*R+y[3]*c.v*t*(1-R),c.x+=c.kx*t,c.z+=c.kz*t,c.kx*=Math.exp(-3*t),c.kz*=Math.exp(-3*t),c.y+=(y[4]-c.y)*Math.min(1,t*6),c.v>.3){let M=c.x-b,T=c.z-_,A=Math.hypot(M,T)>.004?Math.atan2(M*.5+(S[0]-c.x)*.5*c.v*t/4,T*.5+(S[1]-c.z)*.5*c.v*t/4):c.h;c.h=wi(c.h+Ve(wi(A-c.h),-2.6*t,2.6*t))}!e.onFoot&&Math.abs(e.y-c.y)<2&&f<9&&this.bump(e,c,h,n)}this.police(t,e,n,r),this.people(t,e,n,o),this.draw(e)}bump(t,e,n,s){let r=[Math.sin(t.h),Math.cos(t.h)],a=[Math.sin(e.h),Math.cos(e.h)],o=t.S.hw*1.02,l=n.hw*1.02,c=t.S.hl-o*.9,h=n.hl-l*.9;for(let f of[-1,0,1])for(let d of n.hl>3?[-1,-.5,0,.5,1]:[-1,0,1]){let u=t.x+r[0]*c*f-e.x-a[0]*h*d,p=t.z+r[1]*c*f-e.z-a[1]*h*d,x=Math.hypot(u,p)||.01,m=o+l-x;if(m<=0)continue;let g=u/x,v=p/x,y=n.hl>3||e.cop?.85:n.hw<.5?.25:.55;t.x+=g*m*y,t.z+=v*m*y,e.cop||(e.x-=g*m*(1-y),e.z-=v*m*(1-y));let S=(t.vx-a[0]*e.v)*g+(t.vz-a[1]*e.v)*v;S<0&&(t.vx-=g*S*y*1.15,t.vz-=v*S*y*1.15,e.kx=(e.kx||0)+g*S*(1-y)*1.6,e.kz=(e.kz||0)+v*S*(1-y)*1.6,S<-2.5&&(e.stun=1.6,e.v*=.3,s.crash?.(-S,e.cop?"police":"vehicle",e)))}}police(t,e,n,s){let r=e.heat>=3?3:e.heat>=2?2:e.heat>=1?1:0;if(this.copT-=t,this.cops.length<r&&this.copT<=0){let o=Math.random()*6.283,l=this.w.nearest(e.x+Math.sin(o)*130,e.z+Math.cos(o)*130,70,5);l&&Math.hypot(l.x-e.x,l.z-e.z)>60?(this.cops.push({cop:1,x:l.x,z:l.z,y:l.y,h:Math.atan2(l.dx,l.dz),v:6,t:"police",c:"#f4f5f7",route:null,rt:0,off:0}),this.copT=3,n.siren?.()):this.copT=.4}!r&&this.cops.length&&this.cops.every(o=>Math.hypot(o.x-e.x,o.z-e.z)>60)&&(this.cops.length=0);let a=1e9;for(let o=this.cops.length-1;o>=0;o--){let l=this.cops[o],c=Math.hypot(e.x-l.x,e.z-l.z),h=Te.police;if(a=Math.min(a,c),c>330){this.cops.splice(o,1),this.copT=4;continue}let f=e.x+e.vx*.4,d=e.z+e.vz*.4;if(l.rt-=t,r&&c>26){l.rt<=0&&(l.route=this.route(l.x,l.z,e.x,e.z,l.y),l.ri=0,l.rt=1.6+Math.random()*.6);let g=l.route;if(g&&g.length>2){for(;l.ri<g.length-1&&Math.hypot(g[l.ri][0]-l.x,g[l.ri][1]-l.z)<7+l.v*.3;)l.ri++;f=g[l.ri][0],d=g[l.ri][1]}}let u=wi(Math.atan2(f-l.x,d-l.z)-l.h),p=r?Math.min(h.top*.92,9+c*.35+e.speed*.9):5;Math.abs(u)>.5&&(p=Math.min(p,9)),c<9&&(p=Math.min(p,e.speed+1.5)),r||(u=0),l.back>0&&(l.back-=t,p=-5,u=-u),l.v+=Ve(p-l.v,-16*t,h.acc*t),l.h=wi(l.h+Ve(u*3,-2.1,2.1)*t*Ve(Math.abs(l.v)/5,0,1)*Math.sign(l.v||1));let x=l.x,m=l.z;l.x+=Math.sin(l.h)*l.v*t,l.z+=Math.cos(l.h)*l.v*t;for(let g of[-1.2,1.2]){let v=this.w.hit(l.x+Math.sin(l.h)*g,l.z+Math.cos(l.h)*g,.85,l.y);v&&(l.x+=v[0]*v[2],l.z+=v[1]*v[2],l.v*=.93)}Math.hypot(l.x-x,l.z-m)<.25*Math.abs(l.v)*t+.002&&c>8?(l.stuck=(l.stuck||0)+t,l.stuck>.8&&(l.back=1.1,l.stuck=0)):l.stuck=0,l.y+=(this.w.height(l.x,l.z,l.y+.4)-l.y)*Math.min(1,t*10);for(let g of this.cops)if(g!==l){let v=l.x-g.x,y=l.z-g.z,S=Math.hypot(v,y);S<3&&S>.01&&(l.x+=v/S*(3-S)*.5,l.z+=y/S*(3-S)*.5)}!e.onFoot&&c<9&&Math.abs(e.y-l.y)<2&&this.bump(e,l,h,{crash:(g,v)=>n.crash?.(g*.5,"police")})}this.copD=a}route(t,e,n,s,r=0){let a=this.w,o=a.nearest(t,e,120,9,r)||a.nearest(t,e,200),l=a.nearest(n,s,120);if(!o||!l)return null;let c=new Map,h=new Map,f=[],d=(M,T)=>{let A=f.length;for(f.push([M,T]);A;){let I=A-1>>1;if(f[I][0]<=M)break;f[A]=f[I],A=I}f[A]=[M,T]},u=()=>{let M=f[0],T=f.pop();if(f.length){let A=0;for(;;){let I=A*2+1;if(I>=f.length||(I+1<f.length&&f[I+1][0]<f[I][0]&&I++,f[I][0]>=T[0]))break;f[A]=f[I],A=I}f[A]=T}return M},p=M=>Math.hypot(a.nodes[M].x-l.x,a.nodes[M].z-l.z),x=(M,T)=>{T<(c.get(M)??1e9)&&(c.set(M,T),h.set(M,null),d(T+p(M),M))};x(o.e.b,o.e.len-o.s),o.e.o||x(o.e.a,o.s);let m=new Set,g=null,v=l.e.a,y=l.e.o?-1:l.e.b,S=0;if(o.e===l.e&&(!o.e.o||l.s>o.s))return this.cut(o.e,o.s,l.s);for(;f.length&&S++<9e3;){let[,M]=u();if(m.has(M))continue;if(m.add(M),M===v||M===y){g=M;break}let T=c.get(M);for(let A of a.nodes[M].e){let I=A.a===M;if(!I&&A.o)continue;let B=I?A.b:A.a,D=T+A.len*[1,1,1.05,1.1,1.4,1.7][A.k];D<(c.get(B)??1e9)&&(c.set(B,D),h.set(B,[M,A,I]),d(D+p(B),B))}}if(g===null)return null;let R=[],b=g;for(;;){let M=h.get(b);if(!M)break;let T=[];for(let A=0;A<M[1].N;A++){let I=M[2]?A:M[1].N-1-A;T.push([M[1].x[I],M[1].z[I]])}R.push(T),b=M[0]}let _=this.cut(o.e,o.s,b===o.e.b?o.e.len:0);return R.reverse().forEach(M=>_.push(...M)),_.push(...this.cut(l.e,g===l.e.a?0:l.e.len,l.s)),_}cut(t,e,n){let s=[],r=this.path(t,1,e,0),a=this.path(t,1,n,0);s.push([r[0],r[1]]);let o=[...Array(t.N).keys()].filter(l=>t.s[l]>Math.min(e,n)&&t.s[l]<Math.max(e,n));e>n&&o.reverse();for(let l of o)s.push([t.x[l],t.z[l]]);return s.push([a[0],a[1]]),s}people(t,e,n,s){let r=this.peds;if(r.length<this.q.peds){let a=Math.random()*6.283,o=25+Math.random()*60,l=this.w.nearest(e.x+Math.sin(a)*o,e.z+Math.cos(a)*o,30,5);if(l&&!l.e.br&&l.e.len>10){let c=Math.random()<.5?1:-1,h=Math.random()<.5?1:-1;r.push({e:l.e,dir:h,s:h>0?l.s:l.e.len-l.s,off:c*(l.e.w/2+(l.e.k<=2?1:.1)),k:Math.random()*3|0,c:["#d9482b","#2f6fae","#e8b53a","#3f8f5f","#c04a8a","#f0ece0","#6a4a9a","#1f8a8a"][Math.random()*8|0],v:1+Math.random()*.5,jump:0,x:l.x,z:l.z,jx:0,jz:0,new:1})}}for(let a=r.length-1;a>=0;a--){let o=r[a];o.s+=o.v*t*(o.jump>0?0:1),o.s>o.e.len&&(o.dir*=-1,o.s=0,o.off*=-1);let l=this.path(o.e,o.dir,o.s,o.off);if(o.jump>0){o.jump-=t,o.x+=o.jx*t,o.z+=o.jz*t;let u=this.w.hit(o.x,o.z,.4);u&&(o.x+=u[0]*u[2],o.z+=u[1]*u[2])}else{let u=o.new?1:Math.min(1,t*3);if(o.new=0,o.x+=(l[0]-o.x)*u,o.z+=(l[1]-o.z)*u,o.h=Math.atan2(l[2],l[3]),this.w.hit(o.x,o.z,.1)){r.splice(a,1);continue}}let c=o.x-e.x,h=o.z-e.z,f=Math.hypot(c,h);if(f>105){r.splice(a,1);continue}if(!e.onFoot&&s>3.5&&o.jump<=0&&f<3+s*.42){let u=e.vx/s,p=e.vz/s,x=c*u+h*p,m=c*p-h*u;if(x>-1&&Math.abs(m)<e.S.hw+1.1){let g=m>=0?1:-1,v=(e.S.hw+1.7-Math.abs(m))/Math.max(.18,Math.min(.5,x/s));o.jump=.55,o.jx=p*g*Math.min(14,v),o.jz=-u*g*Math.min(14,v),o.h=Math.atan2(o.jx,o.jz),x<5&&n.scare?.(o)}}let d=e.onFoot?.6:e.S.hw+.35;f<d&&!e.onFoot&&(o.x+=c/(f||1)*(d-f+.3),o.z+=h/(f||1)*(d-f+.3))}}blocks(t){let e=this.eye;if(!e)return!1;let n=Te[t.t],s=t.x-e.x,r=t.z-e.z,a=Math.sin(t.h),o=Math.cos(t.h);if(Math.abs(s*a+r*o)<n.hl+1.6&&Math.abs(s*o-r*a)<n.hw+1)return!0;let l=this.at.x-e.x,c=this.at.z-e.z,h=Math.hypot(l,c)||1,f=(s*l+r*c)/h;return n.ch>1.7&&f>0&&f<h-1&&Math.abs(s*c-r*l)/h<n.hw+1.2}draw(t){let e={},n=this.o;for(let c in this.M)e[c]=0;let s=0,r=0,a=ge.night.value>.3,o=(c,h,f,d,u)=>{n.position.set(c,h+.19,f),n.rotation.set(0,d,0),n.scale.set(u.hw*2.7,1,u.hl*2.35),n.updateMatrix(),this.sh.setMatrixAt(s++,n.matrix),a&&(n.position.set(c+Math.sin(d)*(u.hl+13/2-.4),h+.22,f+Math.cos(d)*(u.hl+13/2-.4)),n.scale.set(8,1,13),n.updateMatrix(),this.li.setMatrixAt(r++,n.matrix))};for(let c of[...this.a,...this.cops]){let h=this.M[c.t];if(e[c.t]>=h.instanceMatrix.count||this.blocks(c))continue;n.position.set(c.x,c.y,c.z),n.rotation.set(0,c.h,0),n.scale.set(1,1,1),n.updateMatrix(),h.setMatrixAt(e[c.t],n.matrix);let f=j(c.c);this.c.setRGB(f[0],f[1],f[2],Ki),h.setColorAt(e[c.t]++,this.c),s<this.q.traffic+9&&o(c.x,c.y,c.z,c.h,Te[c.t])}(!t.onFoot||t.root.visible)&&o(t.root.position.x,t.root.position.y,t.root.position.z,t.root.rotation.y,t.S);for(let c in this.M){let h=this.M[c];h.count=e[c],h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0}this.sh.count=s,this.sh.instanceMatrix.needsUpdate=!0,this.li.count=r,this.li.instanceMatrix.needsUpdate=!0;let l=[0,0,0];for(let c of this.peds){let h=this.P[c.k];n.position.set(c.x,.12+(c.jump>0?Math.sin((.55-c.jump)/.55*3.14)*.5:0),c.z),n.rotation.set(0,c.h||0,0),n.scale.set(1,1,1),n.updateMatrix(),h.setMatrixAt(l[c.k],n.matrix);let f=j(c.c);this.c.setRGB(f[0],f[1],f[2],Ki),h.setColorAt(l[c.k]++,this.c)}this.P.forEach((c,h)=>{c.count=l[h],c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0})}};function l1(){let i=document.createElement("canvas");i.width=64,i.height=128;let t=i.getContext("2d"),e=t.createImageData(64,128);for(let n=0;n<128;n++)for(let s=0;s<64;s++){let r=n/127,a=.16+r*.8,o=Math.abs(s/31.5-1)/a,l=Math.max(0,1-o*o)*Math.min(1,r*9)*(1-r)**1.3,c=(n*64+s)*4;e.data[c]=255,e.data[c+1]=232,e.data[c+2]=180,e.data[c+3]=l*255}return t.putImageData(e,0,0),new gi(i)}var mu={morning:{hi:"\u092C\u093F\u0939\u0928\u093F\u092F\u093E",el:38,az:120,top:"#3f86c9",hor:"#d9e6ea",sun:"#fff1d8",si:3.6,sky:"#bcd8f0",gr:"#a58c66",hi_:1.6,fog:"#cfdde2",night:0,exp:1.08,cloud:.55},evening:{hi:"\u0938\u0902\u091D\u093E",el:21,az:248,top:"#3f86d6",hor:"#ffd9a0",sun:"#ffd09a",si:4.4,sky:"#b9d2f2",gr:"#c09a70",hi_:1.5,fog:"#f3d0a2",night:0,exp:1.16,cloud:.6},night:{hi:"\u0930\u0924\u093F\u0939\u093E",el:48,az:200,top:"#0a1230",hor:"#3a3550",sun:"#9fb4ff",si:1.1,sky:"#6474b0",gr:"#5a4a50",hi_:1.7,fog:"#2c2a40",night:1,exp:1.3,cloud:.25}};mu.rain={hi:"\u092A\u093E\u0928\u0940 \u0917\u093F\u0930\u0924 \u0939\u0947",el:52,az:150,top:"#6d7c88",hor:"#a9b4b8",sun:"#dfe6ea",si:.7,sky:"#aebcc6",gr:"#6f675c",hi_:1.75,fog:"#a3afb4",night:0,wet:1,exp:1,cloud:1.1};var fs=Object.keys(mu),pc=class{constructor(t,e,n){if(Object.assign(this,{scene:t,ren:e,q:n}),this.hemi=new va,this.sun=new ba,t.add(this.hemi,this.sun,this.sun.target),this.dir=new k,n.shadow){let s=this.sun;s.castShadow=!0,s.shadow.mapSize.set(n.shadow,n.shadow);let r=s.shadow.camera,a=this.r=n.shadow>1500?95:62;r.left=r.bottom=-a,r.right=r.top=a,r.near=10,r.far=420,s.shadow.bias=-6e-4,s.shadow.normalBias=.06}this.mat=new qe({side:en,depthWrite:!1,fog:!1,uniforms:{top:{value:new Bt},hor:{value:new Bt},sunc:{value:new Bt},sun:{value:this.dir},time:ge.time,night:ge.night,cl:{value:.5},wet:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 top, hor, sunc, sun; uniform float time, night, cl, wet;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d); float y = max(v.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, y), .62)); float s = max(dot(v, sun), 0.); c += sunc * (pow(s, 9.) * .22 * (1. - night) + (1. - wet) * pow(s, 900.) * (night > .5 ? 2.5 : 9.) + pow(s, 60.) * .22);
        if (v.y > .02) { vec2 p = v.xz / (v.y + .16) * 1.5 + time * .004; float f = n(p) * .55 + n(p * 2.3) * .28 + n(p * 5.1) * .17; float k = smoothstep(.52 - wet * .35, .86, f) * cl * smoothstep(.02, .2, v.y); c = mix(c, mix(hor * 1.05, vec3(1.) * (1. - night * .8) * (1. - wet * .72), .55) + sunc * pow(s, 4.) * .3, k); }
        if (night > .5 && v.y > .05) { vec2 g = floor(v.xz / (v.y + .3) * 130.); c += step(.9965, h(g)) * h(g + 3.) * .9; } gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.dome=new ae(new xa(1,24,14),this.mat),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,t.add(this.dome),this.pm=new Er(e),t.fog=new jr(16777215,n.view*.28,n.view)}set(t,e){let n=mu[this.name=t],s=n.el*Math.PI/180,r=n.az*Math.PI/180;this.dir.set(Math.cos(s)*Math.sin(r),Math.sin(s),-Math.cos(s)*Math.cos(r));let a=this.mat.uniforms;if(a.top.value.set(n.top),a.hor.value.set(n.hor),a.sunc.value.set(n.sun),a.cl.value=n.cloud,ge.night.value=n.night,ge.wet.value=n.wet||0,ge.hor.value.set(n.hor),ge.top.value.set(n.top),ge.sun.value.copy(this.dir),ge.sunc.value.set(n.sun).multiplyScalar(n.wet?0:1),a.wet.value=n.wet||0,this.sun.color.set(n.sun),this.sun.intensity=n.si,this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.gr),this.hemi.intensity=n.hi_*1.5,this.scene.fog.color.set(n.fog),this.ren.toneMappingExposure=n.exp,e){let h=e.waterMat.uniforms;h.sky.value.set(n.hor).lerp(new Bt(n.top),.72),h.deep.value.set(n.night?"#0a1220":"#1f4a48"),h.sun.value.copy(this.dir),h.sunc.value.set(n.sun).multiplyScalar(n.night?.25:1),e.boardMat.emissiveIntensity=n.night?.8:.1}let o=new Ni,l=this.dome.clone();l.material=this.mat,o.add(l);let c=new ae(new oa(.98,24).rotateX(-Math.PI/2).translate(0,-.12,0),new Qn({color:n.night?"#141420":"#8d7758"}));return o.add(c),this.rt?.dispose(),this.rt=this.pm.fromScene(o,.02,.1,5),this.scene.environment=null,this.env=this.rt.texture,e?.shiny.isMeshStandardMaterial&&(e.shiny.envMap=this.env,e.shiny.needsUpdate=!0),n.hi}follow(t,e,n){if(this.sun.castShadow){let s=this.r*2/this.q.shadow*8;t=Math.round(t/s)*s,n=Math.round(n/s)*s}this.sun.target.position.set(t,e,n),this.sun.position.set(t,e,n).addScaledVector(this.dir,210)}};var mc=class{constructor(){this.on=!0}start(){if(this.ac){this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t,n=(f,d)=>{let u=e.createGain();return u.gain.value=f,u.connect(d),u};this.out=n(this.on?.5:0,e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=500,this.eg=n(0,this.out),this.lp.connect(this.eg),this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="square";let s=n(.35,this.lp);this.o1.connect(this.lp),this.o2.connect(s),this.o1.start(),this.o2.start();let r=this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate),a=r.getChannelData(0);for(let f=0;f<a.length;f++)a[f]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=r,o.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=1.4,this.sg=n(0,this.out),o.connect(l),l.connect(this.sg);let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=420,this.wg=n(0,this.out),o.connect(c),c.connect(this.wg);let h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2200,this.rg=n(0,this.out),o.connect(h),h.connect(this.rg),o.start(),this.si=e.createOscillator(),this.si.type="triangle",this.ig=n(0,this.out),this.si.connect(this.ig),this.si.start()}mute(t){this.on=!t,this.out&&(this.out.gain.value=t?0:.5)}engine(t,e,n,s,r,a,o){if(!this.ac)return;let l=this.ac.currentTime,c=(d,u)=>d.setTargetAtTime(u,l,.06),h=Math.min(4,Math.floor(t/7.5)),f=r?0:.28+(t-h*7.5)/7.5*.55+h*.05+e*.1;c(this.o1.frequency,(38+f*92)*n),c(this.o2.frequency,(19+f*46)*n),c(this.lp.frequency,260+f*900+e*500),c(this.eg.gain,r?0:.05+e*.055+f*.03),c(this.sg.gain,s*.16),c(this.wg.gain,Math.min(.12,t*.0035)),c(this.ig.gain,a<150?.07*(1-a/150):0),this.si.frequency.value=760+Math.sin(o*5)*260}tone(t,e,n=.15,s="square",r=t,a=0){if(!this.ac)return;let o=this.ac,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=s,c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(r,l+e),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(n,l+.015),h.gain.setValueAtTime(n,l+e*.7),h.gain.linearRampToValueAtTime(0,l+e),c.connect(h),h.connect(this.out),c.start(l),c.stop(l+e+.02)}horn(t){t==="bus"||t==="truck"?[392,494,587,494,659].forEach((e,n)=>this.tone(e,.13,.13,"sawtooth",e,n*.13)):t==="ambulance"?[660,880,660,880].forEach((e,n)=>this.tone(e,.2,.1,"triangle",e,n*.22)):t==="bike"?this.tone(620,.16,.1):t==="auto"?(this.tone(300,.12,.12),this.tone(300,.2,.12,"square",290,.16)):(this.tone(420,.28,.08),this.tone(530,.28,.08))}crash(t){if(!this.ac)return;let e=this.ac,n=e.createBufferSource(),s=e.createGain(),r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.buffer=this.nb,s.gain.setValueAtTime(Math.min(.55,t*.045),e.currentTime),s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.32),n.connect(r),r.connect(s),s.connect(this.out),n.start(),n.stop(e.currentTime+.34),this.tone(90,.14,Math.min(.3,t*.03),"sine",45)}moo(){this.tone(170,.9,.16,"sawtooth",115),this.tone(173,.9,.1,"triangle",118)}win(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.16,.12,"triangle",t,e*.09))}tick(){this.tone(880,.07,.09,"triangle")}lose(){this.tone(330,.22,.12,"triangle",300),this.tone(220,.4,.12,"triangle",180,.2)}};var c1="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",gc=class{constructor(t,e){this.ren=t,this.ao=e;let n=(r={})=>new _n(4,4,{type:On,depthBuffer:!1,...r});this.main=n({depthBuffer:!0,samples:4,depthTexture:new ti(4,4,Un)}),this.a=n(),this.b1=n(),this.b2=n(),this.c1=n(),this.c2=n(),this.cam=new Ds(-1,1,1,-1,0,1),this.quad=new ae(new vn(2,2)),this.quad.frustumCulled=!1,this.sc=new Ni,this.sc.add(this.quad);let s=(r,a,o=!1)=>new qe({vertexShader:c1,fragmentShader:`varying vec2 u;
`+r,uniforms:Object.fromEntries(Object.entries(a).map(([l,c])=>[l,{value:c}])),depthTest:!1,depthWrite:!1,toneMapped:o});this.mAo=s(`uniform highp sampler2D d; uniform vec2 px, nf, tn;
      vec3 P(vec2 q){ q = (floor(q / px) + .5) * px; float z = texture2D(d, q).r * 2. - 1.; float e = 2. * nf.x * nf.y / (nf.y + nf.x - z * (nf.y - nf.x)); return vec3((q * 2. - 1.) * tn * e, -e); }
      void main(){ vec3 p = P(u); if (-p.z > 130.) { gl_FragColor = vec4(1.); return; } vec2 c = (floor(u / px) + .5) * px; vec3 a = P(c + vec2(px.x, 0.)) - p, a2 = p - P(c - vec2(px.x, 0.)), b = P(c + vec2(0., px.y)) - p, b2 = p - P(c - vec2(0., px.y)); if (abs(a2.z) < abs(a.z)) a = a2; if (abs(b2.z) < abs(b.z)) b = b2; vec3 n = normalize(cross(a, b));
        float r = 1.5, o = 0., w = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283; vec2 s = min(vec2(.16), r / (-p.z) / tn * .5);
        for (int i = 0; i < 10; i++) { float t = (float(i) + .6) / 10., g = w + float(i) * 2.4; vec3 v = P(u + vec2(cos(g), sin(g)) * s * t) - p; float l = dot(v, v); o += max(0., dot(v, n) - .03 + p.z * .002) / (l + .12) * step(l, r * r * 2.2); }
        gl_FragColor = vec4(mix(clamp(1. - o * .2, .25, 1.), 1., smoothstep(70., 130., -p.z))); }`,{d:this.main.depthTexture,px:new mt,nf:new mt,tn:new mt}),this.mBr=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) c += min(texture2D(t, u + vec2(i, j) * px).rgb, vec3(12.)); c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.05, 2.6, l), 1.); }",{t:null,px:new mt}),this.mBl=s("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, u).rgb * .227; c += (texture2D(t, u + px * 1.385).rgb + texture2D(t, u - px * 1.385).rgb) * .316; c += (texture2D(t, u + px * 3.23).rgb + texture2D(t, u - px * 3.23).rgb) * .0703; gl_FragColor = vec4(c, 1.); }",{t:null,px:new mt}),this.mOut=s(`uniform sampler2D t, ao, b, c; uniform vec2 px; uniform float useAo;
      void main(){ vec3 k = texture2D(t, u).rgb; if (useAo > .5) { float o = 0.; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) o += texture2D(ao, u + (vec2(i, j) - 1.5) * px).r; k *= o / 16.; }
        k += texture2D(b, u).rgb * .22 + texture2D(c, u).rgb * .28; gl_FragColor = vec4(k, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.07); g = mix(g, g * g * (3. - 2. * g), .22); vec2 q = u - .5; g *= 1. - dot(q, q) * .34; gl_FragColor.rgb = g; }`,{t:this.main.texture,ao:this.a.texture,b:this.b1.texture,c:this.c1.texture,px:new mt,useAo:e?1:0},!0)}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e),this.a.setSize(t>>1,e>>1);for(let n of[this.b1,this.b2])n.setSize(t>>2,e>>2);for(let n of[this.c1,this.c2])n.setSize(t>>4||1,e>>4||1)}pass(t,e){this.quad.material=t,this.ren.setRenderTarget(e),this.ren.render(this.sc,this.cam)}blur(t,e,n,s,r){let a=this.mBl.uniforms;a.t.value=t,a.px.value.set(1/s,0),this.pass(this.mBl,n),a.t.value=n.texture,a.px.value.set(0,1/r),this.pass(this.mBl,e)}render(t,e){let n=this.ren,s=n.getDrawingBufferSize(new mt);(s.x!==this.w||s.y!==this.h)&&this.size(s.x,s.y);let{w:r,h:a}=this,o=n.shadowMap.autoUpdate;if(n.setRenderTarget(this.main),n.render(t,e),this.calls=n.info.render.calls,this.tris=n.info.render.triangles,n.shadowMap.autoUpdate=!1,this.ao){let l=this.mAo.uniforms,c=Math.tan(e.fov*Math.PI/360);l.px.value.set(1/r,1/a),l.nf.value.set(e.near,e.far),l.tn.value.set(c*e.aspect,c),this.pass(this.mAo,this.a),this.mOut.uniforms.px.value.set(2/r,2/a)}this.mBr.uniforms.t.value=this.main.texture,this.mBr.uniforms.px.value.set(1/r,1/a),this.pass(this.mBr,this.b2),this.blur(this.b2.texture,this.b1,this.b2,r>>2,a>>2),this.blur(this.b1.texture,this.c1,this.c2,r>>4||1,a>>4||1),this.blur(this.c1.texture,this.c1,this.c2,r>>4||1,a>>4||1),this.pass(this.mOut,null),n.shadowMap.autoUpdate=o}};var xc=class{constructor(t,e){let n=new Float32Array(e*6);for(let a=0;a<e;a++){let o=Math.random()*44,l=Math.random()*24,c=Math.random()*44;n.set([o,l,c,o,l,c],a*6)}let s=new Float32Array(e*2);for(let a=0;a<e;a++)s[a*2+1]=1;let r=new Ie;r.setAttribute("position",new Ne(n,3)),r.setAttribute("end",new Ne(s,1)),this.m=new Rs(r,new qe({transparent:!0,depthWrite:!1,uniforms:{time:ge.time,c:{value:new k},vel:{value:new mt}},vertexShader:"attribute float end; uniform float time; uniform vec3 c; uniform vec2 vel; varying float a; void main(){ vec3 q = position; q.y -= time * 21.; q = mod(q - c, vec3(44., 24., 44.)) + c - vec3(22., 9., 22.); vec3 d = vec3(.05 - vel.x * .012, .62, .02 - vel.y * .012); q += d * end; a = .34 * (1. - end * .8) * smoothstep(1., 4., distance(q, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(.8, .86, .92, a); }"})),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m)}update(t,e){this.m.visible=ge.wet.value>0,this.m.visible&&(this.m.material.uniforms.c.value.copy(t.position),this.m.material.uniforms.vel.value.set(e.vx,e.vz))}},_c=class{constructor(t,e){let n=t.map.rail.map(o=>{let l=[];for(let c=0;c<o.length;c+=2)l.push([o[c]/5,o[c+1]/5]);return l}),s=(o,l)=>Math.hypot(o[0]-l[0],o[1]-l[1]);for(let o=!0;o;){o=!1,n.sort((l,c)=>c.length-l.length);t:for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++)for(let[h,f]of[[0,0],[0,1],[1,0],[1,1]]){let d=n[l],u=n[c];h||(d=d.slice().reverse()),f&&(u=u.slice().reverse());let p=d[d.length-1],x=d[d.length-2],m=u[0],g=u[1];if(!(s(p,m)>1||((p[0]-x[0])*(g[0]-m[0])+(p[1]-x[1])*(g[1]-m[1]))/(s(p,x)*s(m,g)||1)<.8)){n.splice(c,1),n[l]=[...d,...u.slice(1)],o=!0;break t}}}let r=o=>o.reduce((l,c,h)=>l+(h?s(c,o[h-1]):0),0);this.l=n.sort((o,l)=>r(l)-r(o))[0],this.s=[0];for(let o=1;o<this.l.length;o++)this.s.push(this.s[o-1]+s(this.l[o],this.l[o-1]));this.len=this.s[this.s.length-1],this.p=this.len*.35,this.v=17,this.n=Math.max(4,Math.min(11,Math.floor(this.len/60)));let a=o=>{let l=new be,c=j(o?"#c4452e":"#2c5fa3"),h=j("#e9c84a"),f=j("#1b1d20"),d=j("#22303a"),u=j("#dfe5ea");l.box(0,.75,0,2.9,2.6,20,c),l.box(0,3.35,0,2.9,.5,20,u,0,.7,.99),l.box(0,1.35,0,2.94,.14,20.02,h),l.box(0,.35,0,2.2,.45,18,f);for(let p of[-7.4,-5,5,7.4])for(let x of[-.75,.75])l.cyl(x-.06,.48,p,.46,.12,f,10,"x");if(o){for(let p of[1,-1])l.box(0,2.1,p*10,2.3,.95,.06,d),l.box(0,3.2,p*10.02,.5,.25,.06,j("#fff6d8"));for(let p of[-1,1])for(let x of[-4,0,4])l.box(p*1.46,1.9,x,.03,.9,2.6,f)}else for(let p of[-1,1]){for(let x=-8;x<=8;x+=1.6)l.box(p*1.46,2.05,x,.03,.78,1,d);for(let x of[-9.2,9.2])l.box(p*1.46,1,x,.03,2.1,.8,j("#1d4276"))}return l.geo()};this.loco=new ae(a(!0),t.shiny),this.co=new En(a(!1),t.shiny,this.n);for(let o of[this.loco,this.co])o.frustumCulled=!1,o.castShadow=t.q.shadow>0,e.add(o);this.o=new He,this.cars=[]}at(t){let e=this.s,n=e.length;t=Math.max(0,Math.min(this.len,t));let s=0;for(;s<n-2&&e[s+1]<t;)s++;let r=this.l[s],a=this.l[s+1],o=(t-e[s])/(e[s+1]-e[s]||1);return[r[0]+(a[0]-r[0])*o,r[1]+(a[1]-r[1])*o]}update(t){let n=this.n*21;this.p+=this.v*t,this.p>this.len+260&&(this.p=n+20),this.cars.length=0;let s=this.o;for(let r=0;r<=this.n;r++){let a=this.p-r*21,o=this.at(a+8),l=this.at(a-8),c=a>10&&a<this.len-10,h=(o[0]+l[0])/2,f=(o[1]+l[1])/2;s.position.set(h,c?.12:-60,f),s.rotation.set(0,Math.atan2(o[0]-l[0],o[1]-l[1]),0),s.updateMatrix(),c&&this.cars.push([h,f,s.rotation.y]),r?this.co.setMatrixAt(r-1,s.matrix):(this.loco.position.copy(s.position),this.loco.rotation.copy(s.rotation))}this.co.instanceMatrix.needsUpdate=!0}push(t){if(t.y>3)return 0;for(let[e,n,s]of this.cars){let r=t.x-e,a=t.z-n;if(r*r+a*a>200)continue;let o=Math.sin(s)*r+Math.cos(s)*a,l=Math.cos(s)*r-Math.sin(s)*a,c=1.6+(t.onFoot?.4:t.S.hw);if(Math.abs(o)<10.5+c&&Math.abs(l)<c){let h=l>=0?1:-1,f=(c-Math.abs(l))*h+h*.1;return t.x+=Math.cos(s)*f,t.z-=Math.sin(s)*f,t.vx=Math.cos(s)*h*4,t.vz=-Math.sin(s)*h*4,7}}return 0}},h1=[0,2,4,7,9,12,14,16],vc=class{constructor(t){this.snd=t,this.on=!1,this.t=0,this.i=0,this.n=3,this.sta=0}toggle(){this.on=!this.on;let t=this.snd.ac;return this.on&&t&&(this.t=t.currentTime+.08,this.i=0,this.sta=Math.random()*3|0),this.on}update(){let t=this.snd.ac;if(!this.on||!t)return;let e=[104,92,118][this.sta],n=60/e/4,s=[220,196,247][this.sta];for(this.t<t.currentTime&&(this.t=t.currentTime+.05);this.t<t.currentTime+.25;)this.note(this.i++,this.t,n,s),this.t+=n}hit(t,e,n,s,r,a="sine"){let o=this.snd.ac,l=o.createOscillator(),c=o.createGain();l.type=a,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(e,r+n*.7),c.gain.setValueAtTime(s,r),c.gain.exponentialRampToValueAtTime(.001,r+n),l.connect(c),c.connect(this.snd.out),l.start(r),l.stop(r+n+.02)}note(t,e,n,s){let r=t%16,a=Math.floor(t/16);if([0,6,8,11].includes(r)&&this.hit(128,62,.24,r?.2:.3,e),[2,4,7,10,12,14,15].includes(r)&&this.hit(430,330,.07,r%4?.07:.11,e,"triangle"),r%2===0&&this.hit(5200,4200,.025,.018,e,"square"),r===0)for(let o of[.5,.75]){let l=this.snd.ac,c=l.createOscillator(),h=l.createGain();c.type="triangle",c.frequency.value=s*o,h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(.035,e+.2),h.gain.linearRampToValueAtTime(0,e+n*16),c.connect(h),h.connect(this.snd.out),c.start(e),c.stop(e+n*16+.05)}if(a%4<3&&r%2===0&&Math.random()<(r%4?.38:.75)){this.n=Math.max(0,Math.min(7,this.n+[-2,-1,-1,1,1,2][Math.random()*6|0])),r===0&&a%4===0&&(this.n=5);let o=this.snd.ac,l=o.createOscillator(),c=o.createOscillator(),h=o.createGain(),f=o.createGain(),d=n*(Math.random()<.4?4:2),u=s*2*2**(h1[this.n]/12);l.type="sine",l.frequency.setValueAtTime(u*.97,e),l.frequency.linearRampToValueAtTime(u,e+.05),c.frequency.value=5.5,h.gain.value=u*.009,c.connect(h),h.connect(l.frequency),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(.075,e+.04),f.gain.setValueAtTime(.06,e+d*.7),f.gain.linearRampToValueAtTime(0,e+d),l.connect(f),f.connect(this.snd.out),l.start(e),c.start(e),l.stop(e+d+.02),c.stop(e+d+.02)}}};var we=i=>document.querySelector(i),u1=document.documentElement.dataset.base||"./",Gs=new URLSearchParams(location.search),Mu="https://belvoid.com/raipur",Ys=matchMedia("(pointer: coarse)").matches||Gs.has("touch");Ys&&document.body.classList.add("touch");var Ap={low:{view:300,tex:128,shadow:0,trees:60,treeNear:45,traffic:14,peds:8,pr:1},mid:{view:440,tex:256,shadow:1024,trees:95,treeNear:70,traffic:20,peds:14,lamp:1,pr:1.5,leaf:1,shine:1,detail:1,rain:900,post:Ys?0:1},high:{view:760,tex:512,shadow:2048,trees:150,treeNear:130,traffic:34,peds:26,lamp:1,pr:Ys?1.75:2,leaf:1,shine:1,detail:1,rain:1800,post:2}},Ke={get(i,t){try{return JSON.parse(localStorage.getItem("raftaar_"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("raftaar_"+i,JSON.stringify(t))}catch{}}},Su=Gs.get("q")||Ke.get("q",null)||(Ys?(navigator.deviceMemory||4)<=3||(navigator.hardwareConcurrency||4)<=4?"low":"mid":"high"),bn={...Ap[Su]||Ap.mid};async function f1(){let i=we("#bar i"),t=async(s,r,a)=>{let o=await fetch(u1+s);if(!o.ok)throw new Error(s+" "+o.status);let l=s.endsWith("bin")?462e3:585e3,c=o.body?.getReader();if(!c)return o.arrayBuffer();let h=[],f=0;for(;;){let{done:u,value:p}=await c.read();if(u)break;h.push(p),f+=p.length,i.style.width=r+(a-r)*Math.min(1,f/l)+"%"}let d=new Uint8Array(f);f=0;for(let u of h)d.set(u,f),f+=u.length;return d.buffer},[e,n]=await Promise.all([t("map.json",5,45),t("buildings.bin",45,80),document.fonts.load('700 30px "Baloo 2"',"\u0930\u093E\u092F\u092A\u0941\u0930 A").catch(()=>{})]);return i.style.width="88%",await new Promise(s=>setTimeout(s,30)),[JSON.parse(new TextDecoder().decode(e)),n]}var Bp=new mc,Rp=["\u0938\u094B\u092E\u093E\u0930\u0942","\u092C\u093F\u0938\u093E\u0932\u093F\u0915","\u0926\u0941\u0932\u093E\u0930\u0940","\u092B\u0941\u0932\u0917\u091C\u0930\u093E","\u0930\u092E\u094C\u0924\u0940\u0928","\u0938\u0941\u0915\u093E\u0930\u094B","\u092E\u0902\u0917\u0932\u0942"],Xs=new Set(Ke.get("own",["car"])),gs=Ke.get("cols",{car:"#eceae2"}),Xa=Ke.get("ups",{}),mn=Ke.get("mine","car"),wn=null,zp,bc,wc=new vc(Bp),Pe={a:0,p:.2,d:9},Gi=null,ii="car",Sn,fn,fe,xs,kt,L,Ae,Fe=Bp,ze="title",Mn=0,Va=0,dn=0,za=0,Hs=1,ps=0,Sc=0,Nr=0;var Z=null,Ti=null,Qe=null,bu=0,Ai=Ke.get("cash",0),Hi=new Set(Ke.get("found",[])),Pr=Ke.get("best",null),Vs,Vn,Iu,Ec,Rn={steer:0,gas:0,brake:0,hand:!1},Cn={},Vi={},gu={crash(i,t){Va=Math.min(1,i*.06),Fe.crash(i),t==="cow"?(Fe.moo(),xe("\u0905\u0930\u0947! \u0917\u090A \u092E\u093E\u0924\u093E \u0939\u0947","Slow down for cows")):t==="vehicle"&&i>5?wu(.22+i*.02):t==="police"&&i>4?wu(.08):t==="water"&&xe("\u0906\u0918\u0942 \u0924\u0930\u093F\u092F\u093E \u0939\u0947!","Water ahead"),b1(i),Z?.type==="sawari"&&Z.on&&i>5&&(Z.fare=Math.max(10,Z.fare-5)),Z?.type==="rescue"&&Z.i&&i>4&&(Z.left-=4,xe("\u0927\u0940\u0930\u0947! \u092E\u0930\u0940\u091C \u0939\u0947","-4 s"))},scare(){Math.random()<.5&&d1(["\u090F \u092D\u0907\u092F\u093E!","\u0926\u0947\u0916 \u0915\u0947 \u0917\u093E!","\u0905\u0930\u0947 \u0926\u0926\u093E!","\u0927\u0940\u0930\u0947 \u091A\u0932\u0935!"][Math.random()*4|0])},honk(i,t){t<60&&Fe.horn(i.t)},siren(){xe("\u092A\u0941\u0932\u093F\u0938 \u092A\u093E\u091B\u0942 \u092A\u0930\u0947 \u0939\u0947!","Lose them or pay the challan")},edge(){xe("\u0928\u0915\u094D\u0938\u093E \u0938\u093F\u0930\u093E\u0917\u0947","The map ends here")}};function wu(i){let t=Math.floor(L.heat);L.heat=Math.min(3,L.heat+i),Math.floor(L.heat)>t&&Fe.tick()}var Cp;function xe(i,t="",e=2300){let n=we("#toast");n.querySelector("b").textContent=i,n.querySelector("span").textContent=t,n.classList.add("on"),clearTimeout(Cp),Cp=setTimeout(()=>n.classList.remove("on"),e)}var Ip;function d1(i){let t=we("#bubble");t.textContent=i,t.classList.add("on"),clearTimeout(Ip),Ip=setTimeout(()=>t.classList.remove("on"),900)}function si(i){Ai=Math.max(0,Ai+i),Ke.set("cash",Ai);let t=we("#cash");t.textContent="\u20B9"+Ai.toLocaleString("en-IN"),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}var qa=we("#mini"),te=qa.getContext("2d"),Wa,xu=Ys?.26:.36;function kp(i,t,e={}){let n=a=>(a+kt.hx)*t,s=a=>(a+kt.hz)*t;i.fillStyle="#e9dcc2",i.fillRect(0,0,2*kt.hx*t,2*kt.hz*t);let r=a=>{i.beginPath();for(let o of a){for(let l=0;l<o.length;l+=2)l?i.lineTo(n(o[l]),s(o[l+1])):i.moveTo(n(o[l]),s(o[l+1]));i.closePath()}i.fill("evenodd")};for(let a of kt.green)i.fillStyle=["#a9c77c","#d8cf94","#ddd3a6"][a.k],r(a.r);i.fillStyle="#6fb0cf";for(let a of kt.water)r(a.r);i.strokeStyle="#7b6d60",i.lineWidth=Math.max(1,3*t),i.setLineDash([4,3]);for(let a of kt.map.rail){i.beginPath();for(let o=0;o<a.length;o+=2)i.lineTo(n(a[o]/5),s(a[o+1]/5));i.stroke()}i.setLineDash([]),i.lineCap=i.lineJoin="round";for(let a of[0,1])for(let o of[5,4,3,2,1,0]){i.beginPath();for(let c of kt.edges)if(c.k===o){i.moveTo(n(c.x[0]),s(c.z[0]));for(let h=1;h<c.N;h++)i.lineTo(n(c.x[h]),s(c.z[h]))}let l=[12,12,10,8,5,4.4][o]*t;a?(i.strokeStyle=o<=1?"#f2b134":o<=3?"#fff6e0":"#fbf5e8",i.lineWidth=Math.max(o>3?.5:1,l)):(i.strokeStyle="#a08a68",i.lineWidth=Math.max(o>3?.5:1,l)+(o>3?0:1.6)),i.stroke()}}function p1(){let i=qa.width,t=L.speed>15?.9:1.25,e=devicePixelRatio>1?1.4:1;te.save(),te.clearRect(0,0,i,i),te.beginPath(),te.arc(i/2,i/2,i/2,0,7),te.clip(),te.fillStyle="#cdbd9b",te.fillRect(0,0,i,i),te.translate(i/2,i*.62),te.rotate(dn+Math.PI);let n=t*e/1.15;if(te.scale(n,n),te.drawImage(Wa,-kt.hx-L.x,-kt.hz-L.z,2*kt.hx,2*kt.hz),Qe){te.strokeStyle="#7a1fd0",te.lineWidth=7,te.lineJoin=te.lineCap="round",te.beginPath();for(let a of Qe)te.lineTo(a[0]-L.x,a[1]-L.z);te.stroke()}let s=(a,o,l,c)=>{te.fillStyle=l,te.strokeStyle="#fff",te.lineWidth=1.6,te.beginPath(),te.arc(a-L.x,o-L.z,c,0,7),te.fill(),te.stroke()};for(let a of kt.places)Math.hypot(a.x-L.x,a.z-L.z)<200&&s(a.x,a.z,Hi.has(a.id)?"#1f8a4d":a.old?"#ffb81c":"#e4572e",5);for(let a of Ae.cops)s(a.x,a.z,Math.floor(Mn*5)%2?"#e02020":"#2050e0",5);te.restore(),te.save();let r=qs();if(r){let a=r.x-L.x,o=r.z-L.z,l=dn+Math.PI,c=Math.cos(l),h=Math.sin(l),f=(a*c-o*h)*n,d=(a*h+o*c)*n+i*.12,u=Math.hypot(f,d),p=i/2-9;u>p&&(f*=p/u,d*=p/u),te.fillStyle="#7a1fd0",te.strokeStyle="#fff",te.lineWidth=2.5,te.beginPath(),te.arc(i/2+f,i/2+d,7,0,7),te.fill(),te.stroke()}te.translate(i/2,i*.62),te.rotate(-(L.h-dn)),te.fillStyle="#c1121f",te.strokeStyle="#fff",te.lineWidth=2,te.beginPath(),te.moveTo(0,-10),te.lineTo(7,8),te.lineTo(0,4),te.lineTo(-7,8),te.closePath(),te.fill(),te.stroke(),te.restore()}var qs=()=>Z?Z.stops[Z.i]:Ti;function Ws(){let i=qs();Qe=i?Ae.route(L.x,L.z,i.x,i.z,L.y):null,bu=1.5}var Wi=i=>{let t=kt.nearest(i.rx??i.x,i.rz??i.z,80,i.id&&i.id!=="gol"?4:9)||kt.nearest(i.x,i.z,200);return{x:t.x,z:t.z,e:t.e,dx:t.dx,dz:t.dz,name:i.hi||"",en:i.en||"",w:t.e.w}},zn=i=>kt.places.find(t=>t.id===i);function Eu(i,t){let e=null;for(let n=0;n<9;n++){let s=Hp(L,i,t);if(s.len=Xi(L,s),(!e||s.len<e.len)&&(e=s),s.len>60&&s.len<260)break}return e}function Hp(i,t,e){for(let n=0;n<60;n++){let s=Math.random()*6.283,r=t+Math.random()*(e-t),a=kt.nearest(i.x+Math.sin(s)*r,i.z+Math.cos(s)*r,40,5);if(a&&!a.e.br&&a.e.w>4.5&&a.e.len>20)return{x:a.x,z:a.z,name:a.e.n||"",en:"",w:a.e.w}}return Wi(zn("gol"))}function m1(i){if(i.id!=="gol"&&i.id!=="jai")return Wi(i);let t=null;for(let r of kt.edges)if(!r.br&&r.len>45)for(let a of[0,1]){if(a&&r.o)continue;let o=a?0:r.N-1,l=Math.hypot(r.x[o]-i.x,r.z[o]-i.z);l<(i.id==="gol"?26:19)&&(!t||r.k*100+l<t[0])&&(t=[r.k*100+l,r,a])}if(!t)return Wi(i);let[,e,n]=t,s=Ae.path(e,n?-1:1,e.len-34,0);return{x:s[0],z:s[1],e,dx:s[2],dz:s[3],w:e.w}}function Ei(i,t,e){let n=i.id?m1(i):i,s=n.e,r=s.o?0:s.w/4,a=Math.atan2(n.dx,n.dz);L.enter(t||(L.onFoot?mn:L.type),e||(L.onFoot?gs[mn]:L.col),n.x+n.dz*r,n.z-n.dx*r,a,0),L.heat=0,Ae.cops.length=0,Ae.a.length=0,Ae.peds.length=0,Ae.fresh=bn.traffic,dn=a;for(let o=0;o<40&&kt.update(L.x,L.z,4);o++);}var Xi=(i,t)=>{let e=Ae.route(i.x,i.z,t.x,t.z),n=0;if(e)for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n||Math.hypot(i.x-t.x,i.z-t.z)*1.4},_u={poha:()=>{Ei(zn("gol"),"bike","#e07b1a");let i=L,t=[];for(let e=0;e<5;e++){let n=null,s=1e9;for(let r=0;r<7&&s>750;r++){let a=Hp(i,200,440),o=Xi(i,a);o<s&&(n=a,s=o)}t.push(n),i=n}Z={type:"poha",stops:t,i:0,left:14+Xi(L,t[0])/7.5,sum:0,r:8,stop:4},xe("\u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E, 5 \u0918\u0930!","Deliver before it gets cold")},race:()=>{Ei(zn("jai"),...vu("car","#c5342b")),Z={type:"race",stops:["ghadi","gandhi","marine"].map(i=>Wi(zn(i))),i:0,t:0,r:16,go:3},xe("\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935","As fast as you can",3200)},sawari:()=>{Ei(zn("station"),"auto","#1f7a3d"),Z={type:"sawari",stops:[Eu(60,170)],i:0,n:0,sum:0,left:70,r:8,stop:3.5,on:!1},xe("\u0938\u0935\u093E\u0930\u0940 \u092C\u0907\u0920\u093E\u0930\u0935","Pick up the passenger")},daily:()=>{let i=g1(),t=nn(i.n*7919),e=kt.places.filter(s=>!!s.old&&!["tanki","gudi"].includes(s.id)),n=[e[t()*e.length|0]];for(;n.length<4;){let s=n[n.length-1],r=e.filter(a=>{let o=Math.hypot(a.x-s.x,a.z-s.z);return!n.includes(a)&&o>450&&o<1700});if(!r.length)break;n.push(r[t()*r.length|0])}Ei(n[0],...vu("car","#2f5f9e")),Z={type:"race",day:i.k,from:n[0].hi,stops:n.slice(1).map(Wi),i:0,t:0,r:16,go:3},xe("\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C",n.map(s=>s.en).join(" \u2192 "),4200)},rescue:()=>{let i=kt.places.filter(s=>{let r=Math.hypot(s.x-zn("mekahara").x,s.z-zn("mekahara").z);return r>900&&r<3200}),t=i[Math.random()*i.length|0];Ei(t,"ambulance","#f7f7f5");let e=Eu(150,420),n=Wi(zn("mekahara"));n.name="\u0905\u0902\u092C\u0947\u0921\u0915\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932",Z={type:"rescue",stops:[e,n],i:0,left:12+Xi(L,e)/11,r:8,stop:4,sum:0},xe("\u092E\u0930\u0940\u091C \u0932\u093E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u0935\u0935","Fetch the patient, then Ambedkar Hospital",3600)},bus:()=>{let i=["station","fafadih","sharda","jai","ghadi","oxy","gandhi","marine"];Ei(zn("station"),"bus","#2f8fc4"),Z={type:"bus",stops:i.slice(1).map(t=>Wi(zn(t))),i:0,sum:0,n:6,left:40,r:13,stop:3},Z.left+=Xi(L,Z.stops[0])/8,xe("\u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u093E\u0932\u0942!","Stop at every board, station to Marine Drive",3600)},chase:()=>{let i=kt.places.filter(e=>e.e.k<4),t=i[Math.random()*i.length|0];Ei(t,...vu("car","#1f2a36")),L.heat=2,Z={type:"chase",stops:[],i:0,t:0,sum:0},xe("\u092A\u0941\u0932\u093F\u0938 \u0932\u0947 \u092D\u093E\u0917\u0935!","Stay free for 90 seconds",3400)}},vu=(i,t)=>["bus","truck","auto"].includes(mn)?[i,t]:[mn,gs[mn]||Te[mn].cols[0]],g1=()=>{let i=new Date(Date.now()+198e5);return{n:Math.floor(i/864e5),k:i.toISOString().slice(0,10)}},Gp=0;function Tc(i){Gp=_u[i]?Mn:-9,Pu.text="",pn(),ze="play",document.body.classList.add("play"),Fe.start(),Ti=null,Z=null,_u[i]&&_u[i](),Ws(),Ur()}function ds(i,t,e,n){Fe[i?"win":"lose"]();let s=Z;Z=null,Qe=null,Ti=null,ze="over",we("#end h2").textContent=t,we("#end p").textContent=e,we("#end .again").dataset.job=s.type,Pu.text=n,pn("end"),Ur()}var zi=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`;function x1(i){if(!Z){Ti&&Math.hypot(L.x-Ti.x,L.z-Ti.z)<18&&(xe("\u092A\u0939\u0941\u0901\u091A \u0917\u0947\u0935!",Ti.en||""),Ti=null,Qe=null,Fe.win());return}if(Z.type==="chase"){Z.t+=i,L.heat=Math.max(L.heat,Z.t>45?3:2),Z.t>=90&&(L.heat=0,si(700),ds(!0,"\u092C\u093E\u0901\u091A \u0917\u0947\u0935!","90 s, \u0907\u0928\u093E\u092E \u20B9700","\u0930\u0907\u092A\u0941\u0930 \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 90 \u0938\u0947\u0915\u0902\u0921 \u092C\u093E\u0901\u091A \u0915\u0947 \u092D\u093E\u0917 \u0917\u0947\u0902\u0935!"));return}let t=Z.stops[Z.i],e=Math.hypot(L.x-t.x,L.z-t.z),n=e<Z.r+t.w*.3&&(!Z.stop||L.speed<Z.stop);if(Z.type==="race"){if(Z.go>0){let s=Math.ceil(Z.go);Z.go-=i,L.vx=L.vz=0,Math.ceil(Z.go)!==s&&(Z.go>0?(xe(String(s-1),"",700),Fe.tick()):(xe("\u091A\u0932\u0935!","",900),Fe.win()));return}if(Z.t+=i,n){if(Z.i++,Fe.win(),Z.i>=Z.stops.length&&Z.day){let s=Z.t,r=Ke.get("day",{}),a=r.k!==Z.day||s<r.t,o=a?s:r.t,l=a?500:200;return a&&Ke.set("day",{k:Z.day,t:s}),si(l),ds(!0,"\u0906\u091C \u0915\u0947 \u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${zi(s)}, \u0907\u0928\u093E\u092E \u20B9${l}. Today's best: ${zi(o)}`,`\u0906\u091C \u0915\u0947 \u0930\u0907\u092A\u0941\u0930 \u0926\u0909\u0921\u093C: ${Z.from} \u0932\u0947 ${t.name}, ${zi(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}if(Z.i>=Z.stops.length){let s=Z.t,r=!Pr||s<Pr;r&&(Pr=s,Ke.set("best",s));let a=s<150?1e3:s<200?600:300;return si(a),ds(!0,r?"\u0928\u0935\u093E \u0930\u093F\u0915\u0949\u0930\u094D\u0921!":"\u0926\u0909\u0921\u093C \u092A\u0942\u0930\u093E \u0939\u094B\u0917\u0947!",`${zi(s)}, \u0907\u0928\u093E\u092E \u20B9${a}. Best: ${zi(Pr)}`,`\u091C\u092F\u0938\u094D\u0924\u0902\u092D \u091A\u094C\u0915 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, ${zi(s)} \u092E! \u0924\u0948\u0902 \u0915\u0930 \u0938\u0915\u092C\u0947?`)}xe(t.name,`${Z.i}/${Z.stops.length}  ${zi(Z.t)}`),Ws()}return}if(Z.left-=i,Z.left<=0)return ds(Z.sum>0,"\u0938\u092E\u0947 \u0938\u093F\u0930\u093E\u0917\u0947!",Z.type==="rescue"?"\u092B\u0947\u0930 \u0915\u094B\u0938\u093F\u0938 \u0915\u0930\u0935":Z.type==="bus"?`${Z.i} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Z.sum}`:Z.type==="poha"?`${Z.i}/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Z.sum}`:`${Z.n} \u0938\u0935\u093E\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Z.sum}`,Z.type==="rescue"?"":Z.type==="bus"?`\u0930\u0907\u092A\u0941\u0930 \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u20B9${Z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:Z.type==="poha"?`\u0930\u0907\u092A\u0941\u0930 \u092E ${Z.i} \u0918\u0930 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`:`\u0930\u0907\u092A\u0941\u0930 \u092E \u0911\u091F\u094B \u091A\u0932\u093E\u090F\u0902\u0935, ${Z.n} \u0938\u0935\u093E\u0930\u0940, \u20B9${Z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);if(n){if(Fe.win(),Z.type==="rescue"){if(!Z.i)return Z.i=1,Z.left+=8+Xi(L,Z.stops[1])/12,xe("\u0905\u092C \u0905\u0938\u094D\u092A\u0924\u093E\u0932!","Gently: every crash costs time",2600),Ws();let s=300+Math.round(Z.left)*8;return si(s),ds(!0,"\u092E\u0930\u0940\u091C \u092C\u093E\u0901\u091A \u0917\u0947!",`\u0915\u092E\u093E\u0908 \u20B9${s}`,"\u0930\u0907\u092A\u0941\u0930 \u092E \u090F\u092E\u094D\u092C\u0941\u0932\u0947\u0902\u0938 \u091A\u0932\u093E\u0915\u0947 \u092E\u0930\u0940\u091C \u0932\u093E \u091F\u0947\u092E \u092E \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935!")}if(Z.type==="bus"){let s=Math.min(Z.n,1+Math.random()*6|0),r=2+Math.random()*8|0,a=s*10+40;return Z.sum+=a,si(a),Z.i++,Z.i>=Z.stops.length?ds(!0,"\u092C\u0938 \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`${Z.stops.length} \u0938\u094D\u091F\u0949\u092A, \u0915\u092E\u093E\u0908 \u20B9${Z.sum}`,`\u0930\u0907\u092A\u0941\u0930 \u092E \u0938\u093F\u091F\u0940 \u092C\u0938 \u091A\u0932\u093E\u090F\u0902\u0935, \u091F\u0947\u0938\u0928 \u0932\u0947 \u092E\u0930\u0940\u0928 \u0921\u094D\u0930\u093E\u0907\u0935, \u20B9${Z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`):(Z.n+=r-s,Z.left=Math.min(Z.left,45)+8+Xi(L,Z.stops[Z.i])/8,xe(t.name,`-${s} +${r}, \u20B9${a}`),Ws())}if(Z.type==="poha"){let s=60+Math.round(Z.left)*4;if(Z.sum+=s,si(s),Z.i++,Z.i>=5)return ds(!0,"\u091C\u092E\u094D\u092E\u094B \u092B\u0930\u093E \u092A\u0939\u0941\u0901\u091A \u0917\u0947!",`5/5 \u0921\u093F\u0932\u0940\u0935\u0930\u0940, \u0915\u092E\u093E\u0908 \u20B9${Z.sum}`,`\u0930\u0907\u092A\u0941\u0930 \u092E 5 \u0918\u0930 \u0924\u093E\u0924\u0947-\u0924\u093E\u0924 \u092B\u0930\u093E-\u091A\u0940\u0932\u093E \u092A\u0939\u0941\u0901\u091A\u093E\u090F\u0902\u0935, \u20B9${Z.sum} \u0915\u092E\u093E\u090F\u0902\u0935!`);Z.left+=6+Xi(L,Z.stops[Z.i])/8.5,xe(`\u0921\u093F\u0932\u0940\u0935\u0930\u0940 ${Z.i}/5`,`+\u20B9${s}`)}else if(Z.on)Z.n++,Z.sum+=Z.fare,si(Z.fare),xe(`\u092D\u093E\u0921\u093C\u093E \u20B9${Z.fare}`,`${Z.n} \u0938\u0935\u093E\u0930\u0940 \u0939\u094B\u0917\u0947`),Z.on=!1,Z.stops=[Eu(70,200)],Z.i=0,Z.left+=8+Z.stops[0].len/8;else{let s=kt.places.filter(l=>{let c=Math.hypot(l.x-L.x,l.z-L.z);return c>350&&c<1500}),r=s[Math.random()*s.length|0]||zn("jai"),a=Wi(r),o=Xi(L,a);Z.on=!0,Z.stops=[a],Z.i=0,Z.fare=Math.round(20+o*.06),Z.left+=o/8.5+4,Z.who=Rp[Math.random()*Rp.length|0],xe(`${Z.who}: ${r.hi} \u091A\u0932\u0935!`,`${r.en}, fare \u20B9${Z.fare}`,3e3)}Ws()}}function _1(){for(let i of kt.places)if(!Hi.has(i.id)&&Math.min(Math.hypot(i.x-L.x,i.z-L.z),Math.hypot(i.rx-L.x,i.rz-L.z))<(i.old?20:34)){Hi.add(i.id),Ke.set("found",[...Hi]);let t=i.old?100:50;si(t),Fe.win(),xe(i.hi,i.old?`\u092A\u0941\u0930\u093E\u0928\u093E \u0926\u0941\u0915\u093E\u0928, ${i.old}. ${i.en}, +\u20B9${t}`:`${i.en}: ${Hi.size}/${kt.places.length} \u091C\u0917\u093E \u092E\u093F\u0932\u093F\u0938, +\u20B9${t}`,3200),Ur(),Hi.size===kt.places.length&&xe("\u092A\u0942\u0930\u093E \u0930\u0907\u092A\u0941\u0930 \u0918\u0942\u092E \u0921\u093E\u0930\u0947\u0935!",`All ${kt.places.length} places found`,5e3);break}}function pn(i){Gi==="garage"&&i!=="garage"&&(L.setVehicle(ms[0],ms[1]),L.root.visible=!ms[2],L.man.visible=ms[2]),i==="garage"&&(ms=[L.type,L.col,L.onFoot],L.root.visible=!0),Gi=i,document.body.classList.toggle("photo",i==="photo"||i==="garage"),document.querySelectorAll(".panel").forEach(t=>{t.hidden=t.id!==i}),document.body.classList.toggle("paneled",!!i),!i&&ze!=="title"?ze="play":i&&ze==="play"&&i!=="title"&&(ze="pause")}var ms,Ya={car:0,bike:800,auto:1200,suv:3e3,bus:5e3,truck:6e3},v1={car:"\u0915\u093E\u0930",bike:"\u092B\u091F\u092B\u091F\u0940",auto:"\u0911\u091F\u094B",suv:"\u092C\u0921\u093C\u0947 \u0917\u093E\u0921\u093C\u0940",bus:"\u092C\u0938",truck:"\u091F\u094D\u0930\u0915"},Pp=Object.fromEntries(Object.entries(Te).map(([i,t])=>[i,{top:t.top,acc:t.acc}])),Tu=()=>{for(let i in Ya){let t=Xs.has(i)&&Xa[i]||0;Te[i].top=Pp[i].top*(1+t*.06),Te[i].acc=Pp[i].acc*(1+t*.1)}};Tu();function Lr(i=mn){ii=i;let t=Xs.has(i),e=gs[i]||Te[i].cols[0],n=Xa[i]||0,s=we("#gar");L.setVehicle(i,e);let r=a=>{let o=document.createElement("div");return o.innerHTML=a,o};s.replaceChildren(r(`<div class="tabs">${Object.keys(Ya).map(a=>`<button data-do="gt" data-v="${a}" class="${a===i?"sel":""}">${v1[a]}${Xs.has(a)?"":`<small>\u20B9${Ya[a].toLocaleString("en-IN")}</small>`}</button>`).join("")}</div>`),r(`<div class="sw">${Te[i].cols.concat(["#c21f7a","#0f8f86","#f2c313"]).filter((a,o,l)=>l.indexOf(a)===o).map(a=>`<button data-do="gc" data-v="${a}" aria-label="\u0930\u0902\u0917 ${a}" style="background:${a}" class="${a===e?"sel":""}"></button>`).join("")}</div>`),r(`<p class="fine">Top speed ${Math.round(Te[i].top*3.6)} km/h. \u0907\u0902\u091C\u0928 ${n}/3. \u0924\u094B\u0930 \u0924\u0940\u0930 \u20B9${Ai.toLocaleString("en-IN")}</p>`),r(t?`<div class="two"><button data-do="gu" ${n>2?"disabled":""}>${n>2?"\u0907\u0902\u091C\u0928 \u092A\u0942\u0930\u093E":`\u0907\u0902\u091C\u0928 \u092C\u0922\u093C\u093E\u0935\u0935 \u20B9${600*(n+1)}`}</button><button class="main" data-do="gs">\u090F\u0932\u093E \u091A\u0932\u093E\u0935\u0935</button></div>`:`<button class="main" data-do="gb">\u092C\u093F\u0938\u093E\u0935\u0935 \u20B9${Ya[i].toLocaleString("en-IN")}</button>`))}var Lp=i=>Ai<i?(xe("\u092A\u0907\u0938\u093E \u0915\u092E\u0924\u0940 \u0939\u0947",`\u20B9${i-Ai} more needed`),!1):(si(-i),Fe.win(),!0),Dp={gt:i=>Lr(i),gc:i=>{gs[ii]=i,Xs.has(ii)&&Ke.set("cols",gs),Lr(ii)},gb:()=>{Lp(Ya[ii])&&(Xs.add(ii),Ke.set("own",[...Xs]),Ke.set("cols",gs),Tu(),Lr(ii))},gu:()=>{let i=Xa[ii]||0;i<3&&Lp(600*(i+1))&&(Xa[ii]=i+1,Ke.set("ups",Xa),Tu(),Lr(ii))},gs:()=>{mn=ii,Ke.set("mine",mn),ms=[mn,gs[mn]||Te[mn].cols[0],!1];let i=L.onFoot,t=L.x,e=L.z,n=L.h,s=L.y;pn(),(i||ze==="play")&&L.enter(ms[0],ms[1],t,e,n,s),document.body.classList.contains("play")||Tc("free")}};async function y1(){Lu();let i=we("#view"),t=Math.min(1,1600/Math.max(i.width,i.height)),e=document.createElement("canvas");e.width=i.width*t,e.height=i.height*t;let n=e.getContext("2d");n.drawImage(i,0,0,e.width,e.height);let s=Math.min(e.width,e.height*1.2)/100,r=13*s;n.fillStyle="#c1272d",n.fillRect(0,e.height-r,e.width,r),n.fillStyle="#fff",n.textBaseline="middle",n.font=`700 ${8*s}px ${un}`,n.fillText("\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E",4*s,e.height-r*.47),n.textAlign="right",n.font=`600 ${4.4*s}px ${un}`,n.fillText(Mu.replace("https://",""),e.width-4*s,e.height-r*.47),n.font=`600 ${2.2*s}px ${un}`,n.fillStyle="#ffffffc8",n.fillText("Map \xA9 OpenStreetMap contributors",e.width-2*s,e.height-r-2.4*s);let a=await new Promise(c=>e.toBlob(c,"image/jpeg",.9)),o=new File([a],"raipuriha.jpg",{type:"image/jpeg"});if(Fe.tick(),Ys&&navigator.canShare?.({files:[o]}))try{await navigator.share({files:[o],text:`\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: ${Mu}`});return}catch(c){if(c.name==="AbortError")return}let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o.name,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),xe("\u092B\u094B\u091F\u094B \u092C\u0928 \u0917\u0947!","Saved to your downloads")}var Pu={text:""};function Vp(){return`${Pu.text||`\u0930\u0907\u092A\u0941\u0930 \u092E ${Hi.size}/${kt.places.length} \u091C\u0917\u093E \u0916\u094B\u091C \u0921\u093E\u0930\u0947\u0902\u0935, \u20B9${Ai} \u0915\u092E\u093E\u090F\u0902\u0935!`}
\u0930\u0907\u092A\u0941\u0930\u093F\u0939\u093E: \u0905\u092A\u0928 \u0930\u0907\u092A\u0941\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u091A\u0932\u093E\u0935\u0935, \u092B\u094D\u0930\u0940 \u092E: ${Mu}`}function Dr(){let i=we("#mapbox"),t=we("#mapc"),e=Math.max((i.clientHeight||innerHeight*.6)/(2*kt.hz),i.clientWidth/(2*kt.hx),.11),n=2*kt.hz*e,s=Math.min(2,devicePixelRatio||1);t.width=2*kt.hx*e*s,t.height=n*s,t.style.width=2*kt.hx*e+"px",t.style.height=n+"px";let r=t.getContext("2d");r.scale(s,s),kp(r,e);let a=h=>(h+kt.hx)*e,o=h=>(h+kt.hz)*e,l=qs()&&Ae.route(L.x,L.z,qs().x,qs().z);if(l){r.strokeStyle="#7a1fd0",r.lineWidth=4,r.beginPath();for(let h of l)r.lineTo(a(h[0]),o(h[1]));r.stroke()}r.textAlign="center",r.lineJoin="round";let c=[];for(let h of kt.places){r.fillStyle=Hi.has(h.id)?"#1f8a4d":h.old?"#ffb81c":"#e4572e",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.arc(a(h.x),o(h.z),5,0,7),r.fill(),r.stroke(),r.font=`700 13px ${un}`;let f=r.measureText(h.hi).width,d=o(h.z)-9;for(let u of[-9,19,-23,32])if(d=o(h.z)+u,!c.some(p=>Math.abs(p[0]-a(h.x))<(p[2]+f)/2&&Math.abs(p[1]-d)<13))break;c.push([a(h.x),d,f]),r.lineWidth=4,r.strokeStyle="#fffaf0",r.strokeText(h.hi,a(h.x),d),r.fillStyle="#2b1a10",r.fillText(h.hi,a(h.x),d)}r.save(),r.translate(a(L.x),o(L.z)),r.rotate(Math.PI-L.h),r.fillStyle="#c1121f",r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-12),r.lineTo(8,9),r.lineTo(0,5),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore(),i.scrollLeft=a(L.x)-i.clientWidth/2,i.scrollTop=o(L.z)-i.clientHeight/2,we("#mapgo").hidden=!0,t.onclick=h=>{let f=t.getBoundingClientRect(),d=(h.clientX-f.left)/e-kt.hx,u=(h.clientY-f.top)/e-kt.hz,p=kt.places.find(g=>Math.hypot(g.x-d,g.z-u)*e<20),x=p||kt.nearest(d,u,160,5);if(!x)return;let m=p?Wi(p):{x:x.x,z:x.z,e:x.e,dx:x.dx,dz:x.dz,w:x.e.w,name:x.e.n,en:x.e.n};Dr.t=m,we("#mapgo").hidden=!1,we("#mapgo b").textContent=p?p.hi:x.e.n||"\u090F \u0938\u0921\u093C\u0915"}}document.addEventListener("click",i=>{let t=i.target.closest("[data-do]");if(!t)return;let e=t.dataset.do;if(Fe.start(),e==="job")Tc(t.dataset.job);else if(e==="free")Tc("free");else if(e==="menu")Z=null,Qe=null,pn("menu"),Ur();else if(e==="close")ze==="over"&&(ze="pause"),pn();else if(e==="map")pn("map"),Dr();else if(e==="time"){let n=(fs.indexOf(xs.name)+1)%fs.length;Ac(fs[n])}else e==="cam"?Nr=(Nr+1)%3:e==="horn"?Wp():e==="exit"?Xp():e==="mute"?(Fe.mute(Fe.on),t.classList.toggle("off",!Fe.on)):Dp[e]?Dp[e](t.dataset.v):e==="garage"?(Z=null,Qe=null,pn("garage"),Lr(L.onFoot||!Xs.has(L.type)?mn:L.type)):e==="photo"?(Pe={a:L.h+2.5,p:.16,d:L.onFoot?4:L.S.cd*1.15},pn("photo")):e==="snap"?y1():e==="radio"?document.querySelectorAll("[data-do=radio]").forEach(n=>n.classList.toggle("sel",wc.toggle()||wc.on)):e==="gps"?(Z=null,Ti=Dr.t,pn(),Ws()):e==="jump"?(Z=null,Ti=null,Qe=null,Ei(Dr.t),pn()):e==="copy"?navigator.clipboard?.writeText(Vp()).then(()=>xe("\u0915\u0949\u092A\u0940 \u0939\u094B\u0917\u0947","Paste it anywhere")).catch(()=>{}):e==="q"&&(Ke.set("q",t.dataset.q),location.reload())});document.querySelectorAll(".wa").forEach(i=>i.addEventListener("click",()=>{i.href="https://wa.me/?text="+encodeURIComponent(Vp())}));function Wp(){Fe.horn(L.type);for(let i of Ae.peds)Math.hypot(i.x-L.x,i.z-L.z)<14&&i.jump<=0&&(i.v=2.6)}function Xp(){if(L.onFoot){let i=null,t=(e,n)=>{e<4.6&&(!i||e<i[0])&&(i=[e,n])};L.left&&t(Math.hypot(L.left.x-L.x,L.left.z-L.z)-1,()=>L.enter(L.left.t,L.left.c,L.left.x,L.left.z,L.left.h,L.left.y));for(let e of Ae.a)t(Math.hypot(e.x-L.x,e.z-L.z)-1,()=>{Ae.a.splice(Ae.a.indexOf(e),1),L.enter(e.t,e.c,e.x,e.z,e.h,e.y),wu(.3)});for(let e of kt.chunks.values())if(Math.hypot(e.cx-L.x,e.cz-L.z)<190)for(let n of e.items)Te[n.t]&&!n.gone&&t(Math.hypot(n.x-L.x,n.z-L.z),()=>{n.gone=!0;let s=n.solid;s&&(s[2]=-9),L.enter(n.t,n.c,n.x,n.z,n.a,0)});i?(i[1](),xe(Te[L.type].n,""),L.left&&(L.left=null)):xe("\u0924\u0940\u0930 \u092E \u0917\u093E\u0921\u093C\u0940 \u0928\u0907 \u0939\u0947","Walk up to any vehicle")}else L.speed<5?(L.exit(),xe("\u0930\u0947\u0902\u0917\u0924 \u091A\u0932\u0935","Walk up to any vehicle to take it")):xe("\u092A\u0939\u093F\u0932\u0940 \u0930\u0941\u0915\u0935","Stop first")}var ki;function Ac(i){bn.lamp&&!ki&&(ki=new Sa(16769712,0,48,.62,.7,1.1),fn.add(ki,ki.target)),ki&&(ki.intensity=i==="night"?46:0);let t=xs.set(i,kt);L.mat.envMap=xs.env,L.mat.needsUpdate=!0,(ze==="play"||Gi==="photo")&&xe(t,""),Ru=0}addEventListener("keydown",i=>{if(i.repeat)return;let t=i.code;Cn[t]=1,ze==="play"?(t==="KeyH"&&Wp(),(t==="KeyF"||t==="Enter")&&Xp(),t==="KeyC"&&(Nr=(Nr+1)%3),t==="KeyT"&&Ac(fs[(fs.indexOf(xs.name)+1)%fs.length]),t==="KeyM"&&(pn("map"),Dr()),(t==="Escape"||t==="KeyP")&&pn("menu"),/Arrow|Space/.test(t)&&i.preventDefault()):(t==="Escape"||t==="KeyM")&&ze==="pause"&&pn(),t==="KeyN"&&wc.toggle(),t==="KeyG"&&ze==="play"&&(Pe={a:L.h+2.5,p:.16,d:L.onFoot?4:L.S.cd*1.15},pn("photo"))});addEventListener("keyup",i=>{delete Cn[i.code]});addEventListener("blur",()=>{for(let i in Cn)delete Cn[i];for(let i in Vi)Vi[i]=0});document.querySelectorAll("[data-hold]").forEach(i=>{let t=i.dataset.hold,e=n=>s=>{if(s.preventDefault(),Vi[t]=n,i.classList.toggle("dn",!!n),n&&i.setPointerCapture)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0))});{let i=we("#steer"),t=i.querySelector("i"),e=null,n=r=>{let a=i.getBoundingClientRect(),o=Ve(((r.clientX-a.left)/a.width-.5)*2.5,-1,1);Vi.st=-Math.sign(o)*Math.abs(o)**1.25,t.style.transform=`translateX(${o*a.width*.32}px)`},s=()=>{e=null,Vi.st=0,t.style.transform=""};i.addEventListener("pointerdown",r=>{e=r.pointerId;try{i.setPointerCapture(e)}catch{}n(r)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&n(r)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,s)}{let i=we("#view"),t=new Map,e=n=>{let s=t.get(n.pointerId);if(!(!s||Gi!=="photo")){if(t.size>1){let r=[...t].find(([l])=>l!==n.pointerId)[1],a=Math.hypot(s[0]-r[0],s[1]-r[1]),o=Math.hypot(n.clientX-r[0],n.clientY-r[1]);Pe.d=Ve(Pe.d*a/(o||1),2.5,40)}else Pe.a-=(n.clientX-s[0])*.007,Pe.p=Ve(Pe.p+(n.clientY-s[1])*.005,-.05,1.3);s[0]=n.clientX,s[1]=n.clientY}};i.addEventListener("pointerdown",n=>t.set(n.pointerId,[n.clientX,n.clientY])),addEventListener("pointermove",e);for(let n of["pointerup","pointercancel"])addEventListener(n,s=>t.delete(s.pointerId));addEventListener("wheel",n=>{Gi==="photo"&&(Pe.d=Ve(Pe.d*(1+n.deltaY*.001),2.5,40))},{passive:!0})}{let i=we("#view"),t=null,e=0;i.addEventListener("pointerdown",n=>{t=n.pointerId,e=n.clientX}),addEventListener("pointermove",n=>{n.pointerId===t&&(ps-=(n.clientX-e)*.006,e=n.clientX,Sc=1.6)}),addEventListener("pointerup",n=>{n.pointerId===t&&(t=null)})}document.addEventListener("contextmenu",i=>{ze==="play"&&i.preventDefault()});function M1(){let i=Cn.ArrowLeft||Cn.KeyA,t=Cn.ArrowRight||Cn.KeyD,e=(i?1:0)-(t?1:0)||Vi.st||0,n=navigator.getGamepads?.()[0];Rn.gas=Cn.ArrowUp||Cn.KeyW||Vi.gas?1:0,Rn.brake=Cn.ArrowDown||Cn.KeyS||Vi.brake?1:0,Rn.hand=!!(Cn.Space||Vi.hand),n&&(Math.abs(n.axes[0])>.12&&(e=-n.axes[0]),Rn.gas=Math.max(Rn.gas,n.buttons[7]?.value||0),Rn.brake=Math.max(Rn.brake,n.buttons[6]?.value||0),Rn.hand||=!!n.buttons[0]?.pressed),Rn.steer=e}function S1(){let i=(e,n,s,r)=>{let a=new Ie;a.setAttribute("position",new Ne(new Float32Array(e*3).fill(-99),3));let o=document.createElement("canvas");o.width=o.height=32;let l=o.getContext("2d"),c=l.createRadialGradient(16,16,0,16,16,16);c.addColorStop(0,"#fff"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,32);let h=new Cs(a,new Qi({map:new gi(o),color:n,size:s,transparent:!0,depthWrite:!1,opacity:r?1:.34,blending:r?ei:rs}));return h.frustumCulled=!1,fn.add(h),{p:h,n:e,i:0,v:new Float32Array(e*3),life:new Float32Array(e),up:r?-12:1.2}};Iu=i(40,16760928,.28,!0),Ec=i(70,14207150,2.4,!1),Vs=new ae(new la(1,1,1,28,1,!0).translate(0,.5,0),new qe({transparent:!0,depthWrite:!1,side:Tn,blending:ei,uniforms:{time:ge.time},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float time; varying vec2 u; void main(){ float a = pow(1. - u.y, 2.2) * (.55 + .25 * sin(u.y * 26. - time * 6.)); gl_FragColor = vec4(1., .62, .08, a * .8); }"})),Vs.visible=!1,Vs.renderOrder=3,fn.add(Vs);let t=new ts;t.moveTo(0,1.1),t.lineTo(.75,-.1),t.lineTo(.28,-.1),t.lineTo(.28,-.9),t.lineTo(-.28,-.9),t.lineTo(-.28,-.1),t.lineTo(-.75,-.1),Vn=new ae(new Ps(t,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).rotateX(Math.PI/2).translate(0,.08,0),new Ye({color:16753951,emissive:16742912,emissiveIntensity:.45,fog:!1})),Vn.scale.setScalar(.62),Vn.rotation.order="YXZ",Vn.rotation.x=-.75,Vn.visible=!1,fn.add(Vn)}function Au(i,t,e,n,s,r,a,o){let l=i.i=(i.i+1)%i.n;i.p.geometry.attributes.position.setXYZ(l,t,e,n),i.v.set([s,r,a],l*3),i.life[l]=o}function b1(i){for(let t=0;t<Math.min(16,i*1.5);t++)Au(Iu,L.x+Math.sin(L.h)*L.S.hl,L.y+.6,L.z+Math.cos(L.h)*L.S.hl,(Math.random()-.5)*9,Math.random()*6,(Math.random()-.5)*9,.5)}function w1(i){for(let t of[Iu,Ec]){let e=t.p.geometry.attributes.position;for(let n=0;n<t.n;n++)t.life[n]>0&&(t.life[n]-=i,t.v[n*3+1]+=t.up*i,e.setXYZ(n,e.getX(n)+t.v[n*3]*i,e.getY(n)+t.v[n*3+1]*i,e.getZ(n)+t.v[n*3+2]*i),t.life[n]<=0&&e.setY(n,-99));e.needsUpdate=!0}}var Np=new k,yc=new k;function qp(i,t){let e=L.S,n=L.onFoot,s=L.vf<-1.5&&!n,r=L.h,a=Math.min(1,i*(n?5:3.2+L.speed*.07));t&&(a=1),Sc>0?Sc-=i:ps+=(0-ps)*Math.min(1,i*4),dn=wi(dn+wi(r-dn)*a);let o=dn+ps+(s&&Sc<=0&&L.vf<-5,0),l=L.speed,c=Nr,h=(n?4.2:c===1?e.cd*1.6:e.cd)+l*.035,f=n?2.3:c===1?e.ch*2.6+1.6:e.ch*1.15+.95,d=n?1.55:e.ch*.95;za+=(L.y-za)*(t?1:Math.min(1,i*7));let u=fe.aspect<.8,p=h*(u?1.25:1);if(c===2&&!n)fe.position.set(L.x+Math.sin(L.h)*(e.hl*.35),L.y+e.ch*.98+.1,L.z+Math.cos(L.h)*e.hl*.35),yc.set(L.x+Math.sin(L.h+ps)*20,L.y+e.ch*.9,L.z+Math.cos(L.h+ps)*20),fe.lookAt(yc);else{yc.set(L.x+Math.sin(o)*(n?0:1.6),za+d,L.z+Math.cos(o)*(n?0:1.6));let m=1;for(let g=1;g<=8;g++){let v=g/8,y=L.x-Math.sin(o)*p*v,S=L.z-Math.cos(o)*p*v,R=kt.hit(y,S,.35,za+d+(f-d)*v);if(R&&!R[3]&&R[2]>.02){let b=v-.125;m=Math.max(.22,b);break}}Hs+=(m-Hs)*(t?1:Math.min(1,i*(m<Hs?14:2.5))),Np.set(L.x-Math.sin(o)*p*Hs,za+d+(f-d)*Hs+(1-Hs)*1.2,L.z-Math.cos(o)*p*Hs),fe.position.copy(Np),fe.lookAt(yc)}Va>.01&&(fe.position.x+=(Math.random()-.5)*Va*.3,fe.position.y+=(Math.random()-.5)*Va*.3,Va*=Math.exp(-7*i));let x=(u?72:58)+Math.min(16,l*.42);Math.abs(x-fe.fov)>.1&&(fe.fov+=(x-fe.fov)*Math.min(1,i*4),fe.updateProjectionMatrix())}var Mc=20,Ru=0,Ir=0,ka=0,Up="";function Ur(){we("#cash").textContent="\u20B9"+Ai.toLocaleString("en-IN"),we("#found").textContent=`${Hi.size}/${kt.places.length}`;let i=Math.floor(L.heat+.02);document.querySelectorAll("#heat i").forEach((o,l)=>o.classList.toggle("on",l<i)),we("#kmh").textContent=Math.round(L.speed*3.6*(L.onFoot?.4:1));let t=we("#job");if(t.hidden=!Z,Z){let o=Z.type==="chase"?Math.ceil(90-Z.t)+"s":Z.type==="race"?zi(Z.t):Math.max(0,Math.ceil(Z.left))+"s",l=Z.stops[Z.i],c=l?Math.round(Math.hypot(l.x-L.x,l.z-L.z)/10)*10:0;t.querySelector("b").textContent=o,t.classList.toggle("hot",Z.left<10),t.querySelector("span").textContent=Z.type==="chase"?"\u092D\u093E\u0917\u0935!":Z.type==="rescue"?`${Z.i?"\u0905\u0938\u094D\u092A\u0924\u093E\u0932":"\u092E\u0930\u0940\u091C"}, ${c} m`:Z.type==="bus"?`${l.name}, ${c} m`:Z.type==="poha"?`\u092B\u0930\u093E-\u091A\u0940\u0932\u093E ${Z.i+1}/5, ${c} m`:Z.type==="race"?`${l?.name}, ${c} m`:Z.on?`${l?.name}, ${c} m`:`\u0938\u0935\u093E\u0930\u0940 ${c} m`}let e=L.road&&L.road.d<14?L.road.e.n:"",n=/cho?wk/i.test(e)?"":e,s=260,r=null;for(let o of kt.places){let l=Math.hypot(o.x-L.x,o.z-L.z);l<s&&(s=l,r=o)}let a=r?r.hi+(n&&n!==r.en?" \xB7 "+n:""):n||"\u0930\u0907\u092A\u0941\u0930";a!==Up&&(we("#road").textContent=Up=a)}function Yp(i){Mn+=i,ge.time.value=Mn,wc.update(),bc.update(i);{let n=ze==="play"?bc.push(L):0;n&&gu.crash(n,"train")}if(kt.waterMat.uniforms.time.value=Mn,ze==="play"){M1(),Z?.go>0&&(Rn.gas=Rn.brake=0);let n=Math.ceil(i/.02);for(let s=0;s<n;s++)L.step(i/n,Rn,gu);if(Ae.at=L,Ae.eye=fe.position,Ae.update(i,L,gu,dn,Mn),x1(i),Ir%12===0&&Mn-Gp>4&&_1(),L.heat>0)if(Ae.copD>95&&(L.heat=Math.max(0,L.heat-i*.045)),Ae.cops.length&&Ae.copD<8.5&&L.speed<2.6){if(ka+=i,ka>1.8){let s=Math.min(Ai,200*Math.max(1,Math.ceil(L.heat)));si(-s),xe("\u091A\u093E\u0932\u093E\u0928 \u0915\u091F \u0917\u0947!",s?`Fine \u20B9${s}`:"Warning only, wallet empty",3500),Fe.lose(),L.heat=0,Ae.cops.forEach(r=>{r.back=0}),Ae.copD=1e9,ka=0,Z?.type==="chase"&&ds(!1,"\u092A\u0915\u0921\u093C\u093E \u0917\u0947\u0935!",`${Math.floor(Z.t)} s`,`\u0930\u0907\u092A\u0941\u0930 \u092A\u0941\u0932\u093F\u0938 \u0932\u0947 ${Math.floor(Z.t)} \u0938\u0947\u0915\u0902\u0921 \u092D\u093E\u0917\u0947\u0902\u0935!`)}}else ka=Math.max(0,ka-i);if(L.slip>0&&!L.onFoot){let s=-L.S.hl*.7;Au(Ec,L.x+Math.sin(L.h)*s+(Math.random()-.5),L.y+.3,L.z+Math.cos(L.h)*s+(Math.random()-.5),L.vx*.12,.5,L.vz*.12,.7)}else L.off&&L.speed>7&&Ir%3===0&&Au(Ec,L.x-Math.sin(L.h)*L.S.hl,.3,L.z-Math.cos(L.h)*L.S.hl,0,.6,0,.8);bu-=i,qs()&&bu<0&&Ws(),qp(i),Fe.engine(L.speed,Rn.gas,L.S.tone,L.slip,L.onFoot,Ae.cops.length?Ae.copD:1e9,Mn)}else if(ze==="title"){Ae.eye=null;let n=Mn*.07+2.2,s=kt.places[0];L.root.visible=!0,Ae.update(i,L,{},n+Math.PI,Mn);let r=36,a=13+Math.sin(Mn*.2)*2;for(;r>12&&kt.hit(s.x+Math.sin(n)*r,s.z+Math.cos(n)*r,3,a-2);)r-=1.5;Mc+=(r-Mc)*Math.min(1,i*1.2),fe.position.set(s.x+Math.sin(n)*Mc,a,s.z+Math.cos(n)*Mc),fe.lookAt(s.x,4,s.z),dn=n+Math.PI}else Fe.engine(0,0,1,0,!0,1e9,Mn);if(Gi==="garage"||Gi==="photo"){let n=Gi==="garage";n&&(Pe.a=Mn*.35,Pe.p=.2,Pe.d=L.S.cd*(fe.aspect<.8?2:1.25),L.onFoot&&L.root.position.set(L.x,L.y,L.z));let s=L.x,r=L.y+(L.onFoot&&!n?1.2:L.S.ch*.55),a=L.z,o=Pe.d;for(let h=2;h<=8;h++){let f=h/8,d=kt.hit(s+Math.sin(Pe.a)*Pe.d*f,a+Math.cos(Pe.a)*Pe.d*f,.3,r+Pe.d*f*Math.sin(Pe.p));if(d&&!d[3]&&d[2]>.02){o=Math.max(2.2,Pe.d*(f-.16));break}}let l=Math.cos(Pe.p);fe.position.set(s+Math.sin(Pe.a)*o*l,Math.max(L.y+.35,r+Math.sin(Pe.p)*o),a+Math.cos(Pe.a)*o*l);let c=fe.aspect>1.1;if(fe.lookAt(s,r,a),n){let h=fe.position.distanceTo(new k(s,r,a));fe.translateX(c?h*.24:0),fe.translateY(c?0:-h*.2)}dn=Pe.a+Math.PI,fe.fov!==50&&(fe.fov=50,fe.updateProjectionMatrix())}if(zp.update(fe,L),Fe.rg&&(Fe.rg.gain.value=ge.wet.value*.11),ki){let n=Math.sin(L.h),s=Math.cos(L.h),r=L.onFoot?0:L.S.hl;ki.position.set(L.x+n*r,L.y+1.15,L.z+s*r),ki.target.position.set(L.x+n*(r+14),L.y+.1,L.z+s*(r+14))}for(let n of kt.stars)n.rotation.y=Mn*1.6;w1(i);let t=qs(),e=ze==="play";if(Vs.visible=Vn.visible=!!t&&e,t){let n=Z?Z.r*.62:6;Vs.position.set(t.x,kt.height(t.x,t.z,0),t.z),Vs.scale.set(n,26,n);let s=t.x,r=t.z;if(Qe){let o=0,l=1e9;for(let c=0;c<Qe.length;c++){let h=Math.hypot(Qe[c][0]-L.x,Qe[c][1]-L.z);h<l&&(l=h,o=c)}for(let c=o;c<Qe.length;c++)if(Math.hypot(Qe[c][0]-L.x,Qe[c][1]-L.z)>22){s=Qe[c][0],r=Qe[c][1];break}}Vn.position.set(L.x,L.y+(L.onFoot?2.6:L.S.ch+1.15)+Math.sin(Mn*4)*.07,L.z);let a=Math.atan2(s-L.x,r-L.z);Vn.rotation.y=Vn.rotation.y+wi(a-Vn.rotation.y)*Math.min(1,i*8),Nr===2&&(Vn.visible=!1)}Ir%10===0&&kt.update(ze==="title"?fe.position.x:L.x,ze==="title"?fe.position.z:L.z,1),--Ru<=0&&(kt.refill(fe.position.x,fe.position.z,Math.sin(dn+ps),Math.cos(dn+ps)),Ru=Gi==="photo"?2:6),xs.follow(L.x+Math.sin(dn)*24,L.y,L.z+Math.cos(dn)*24),e&&Ir%2===0&&p1(),Ir%6===0&&e&&Ur(),Ir++}var Lu=()=>{wn?wn.render(fn,fe):Sn.render(fn,fe)},Fp=0,Ha=0,yu=0,Ga=0,Op=we("#fps");function $p(i){requestAnimationFrame($p);let t=(i-Fp)/1e3;if(Fp=i,document.hidden)return;let e=Math.min(.05,t||.016);if(Yp(e),Lu(),yu++,Ga+=t,Ga>2){let n=yu/Ga;Gs.has("fps")&&(Op.hidden=!1,Op.textContent=`${n.toFixed(0)} fps, ${wn?wn.calls:Sn.info.render.calls} calls, ${((wn?wn.tris:Sn.info.render.triangles)/1e3).toFixed(0)}k`),ze==="play"&&Ga<8&&(Ha=n<27?Ha+1:Math.max(0,Ha-1),Ha>=3&&(Ha=0,E1())),yu=0,Ga=0}}function E1(){let i=Sn.getPixelRatio();wn?wn.ao?(wn.ao=0,wn.mOut.uniforms.useAo.value=0):(wn.main.dispose(),wn=null):i>.85?(Sn.setPixelRatio(Math.max(.8,i*.8)),Cu()):xs.sun.castShadow?(xs.sun.castShadow=!1,fn.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})):bn.view>240&&(bn.view=Math.max(230,bn.view*.8),fn.fog.far=bn.view,fn.fog.near=bn.view*.28)}function Cu(){let i=innerWidth,t=innerHeight;Sn.setSize(i,t),fe.aspect=i/t,fe.updateProjectionMatrix()}(async()=>{try{let[i,t]=await f1();Sn=new sc({canvas:we("#view"),antialias:!Ys||Su!=="low",powerPreference:"high-performance",preserveDrawingBuffer:Gs.has("test")}),Sn.setPixelRatio(Math.min(devicePixelRatio||1,bn.pr)),Sn.toneMapping=wa,Sn.shadowMap.enabled=bn.shadow>0,Sn.shadowMap.type=Ns,fn=new Ni,fe=new cn(58,1,.4,1600),Cu(),addEventListener("resize",Cu),kt=new uc(i,t,fn,bn),xs=new pc(fn,Sn,bn),L=new fc(kt,fn),L.heat=0,Ae=new dc(kt,fn,bn),S1(),zp=new xc(fn,bn.rain||500),bc=new _c(kt,fn),bn.post&&(wn=new gc(Sn,bn.post>1)),Wa=document.createElement("canvas"),Wa.width=2*kt.hx*xu,Wa.height=2*kt.hz*xu,kp(Wa.getContext("2d"),xu);{let e=Math.round((qa.clientWidth||150)*Math.min(2,devicePixelRatio||1));qa.width=qa.height=e}Ei(zn("gol"),mn,gs[mn]||Te[mn].cols[0]),Ac(fs.includes(Gs.get("t"))?Gs.get("t"):"evening"),document.querySelectorAll(".lvl").forEach(e=>e.classList.toggle("sel",e.dataset.q===Su)),we("#best").textContent=Pr?`Best ${zi(Pr)}`:"",Ur(),we("#bar i").style.width="100%",document.body.classList.add("ready"),pn("title"),window.RAFTAAR={get P(){return L},get W(){return kt},get T(){return Ae},step:Yp,camera:qp,jump:Ei,begin:Tc,setTime:Ac,panel:pn,fullMap:Dr,inp:Rn,keys:Cn,get cam(){return fe},draw:Lu,get orb(){return Pe},garage:Lr,get train(){return bc},earn:si,setV:(e,n)=>L.setVehicle(e,n),info2:()=>({calls:wn?.calls,tris:wn?.tris}),get job(){return Z},set state(e){ze=e},get state(){return ze},info:()=>({...Sn.info.render,geo:Sn.info.memory.geometries}),byId:zn,set camH(e){dn=e},get route(){return Qe}},Gs.has("test")||requestAnimationFrame($p)}catch(i){console.error(i),we("#load p").textContent=/webgl/i.test(i.message)?"\u090F \u092B\u094B\u0928 \u092E 3D \u0928\u0907 \u091A\u0932\u0924 \u0939\u0947\u0964 Open this page in Chrome.":"\u0932\u094B\u0921 \u0928\u0907 \u0939\u094B\u0907\u0938\u0964 Check the internet and open again.",we("#bar").hidden=!0}})();
