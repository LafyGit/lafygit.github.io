(()=>{var od=0,Sh=1,ld=2;var _r=1,cd=2,jr=3,nr=0,ai=1,Fi=2,xr=0,ta=1,bh=2,wh=3,Th=4,hd=5;var vr=100,ud=101,dd=102,fd=103,pd=104,md=200,gd=201,_d=202,xd=203,Eh=204,Ah=205,vd=206,yd=207,Md=208,Sd=209,bd=210,wd=211,Td=212,Ed=213,Ad=214,tl=0,el=1,nl=2,Gr=3,il=4,sl=5,rl=6,al=7,Rh=0,Rd=1,Cd=2,_s=0,Ch=1,Ih=2,Ph=3,Lh=4,Dh=5,Nh=6,Qa=7;var Uh=300,Fs=301,ir=302,ja=303,to=304,ol=1e3,ds=1001,ll=1002,Rn=1003,Bl=1004;var Fh=1005;var xi=1006,Id=1007;var yr=1008;var wi=1009,Oh=1010,Bh=1011,ea=1012,zl=1013,is=1014,Xi=1015,ss=1016,kl=1017,Vl=1018,Mr=1020,zh=35902,kh=35899,Vh=1021,Gh=1022,rs=1023,fs=1026,xs=1027,Hh=1028,Gl=1029,sr=1030,Hl=1031;var Wl=1033,eo=33776,no=33777,io=33778,so=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,$l=37492,Kl=37496,Ql=37488,jl=37489,ro=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,_c=36495,xc=36283,vc=36284,ao=36285,yc=36286;var va=2300,cl=2301,Qo=2302,uh=2303,dh=2400,fh=2401,ph=2402;var Pd=3200;var Mc=0,Ld=1,Os="",Ii="srgb",ya="srgb-linear",Ma="linear",ln="srgb";var jo=7680;var Dd=519,Nd=512,Ud=513,Fd=514,Wh=515,Od=516,Bd=517,Xh=518,qh=519,zd=35044,Yh=35048;var Zh="300 es",Gi=2e3,Hr=2001;function Xf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(qf.Float16Array=Float16Array);function Yf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=Sa("canvas");return i.style.display="block",i}var Au={},Wr=null;function Jh(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function Vd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ge(...i){i=Vd(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Vd(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hi(...i){let t=i.join(" ");t in Au||(Au[t]=!0,ge(...i))}function Gd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hd={[tl]:tl,[nl]:rl,[il]:il,[Gr]:sl,[el]:el,[rl]:nl,[al]:al,[sl]:Gr},ps=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bc=Math.PI/180,hl=180/Math.PI;function na(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function Zf(i,t){return(i%t+t)%t}function zc(i,t,e){return(1-e)*i+e*t}function Sc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $f(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nu=class nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nu.prototype.isVector2=!0;var pt=nu,vi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],h=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(p!==x||o!==h||c!==d||u!==_){let m=o*h+c*d+u*_+p*x;m<0&&(h=-h,d=-d,_=-_,x=-x,m=-m);let f=1-l;if(m<.9995){let S=Math.acos(m),A=Math.sin(S);f=Math.sin(f*S)/A,l=Math.sin(l*S)/A,o=o*f+h*l,c=c*f+d*l,u=u*f+_*l,p=p*f+x*l}else{o=o*f+h*l,c=c*f+d*l,u=u*f+_*l,p=p*f+x*l;let S=1/Math.sqrt(o*o+c*c+u*u+p*p);o*=S,c*=S,u*=S,p*=S}}t[e]=o,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],p=r[a],h=r[a+1],d=r[a+2],_=r[a+3];return t[e]=l*_+u*p+o*d-c*h,t[e+1]=o*_+u*h+c*p-l*d,t[e+2]=c*_+u*d+l*h-o*p,t[e+3]=u*_-l*p-o*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),p=l(r/2),h=o(n/2),d=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=h*u*p+c*d*_,this._y=c*d*p-h*u*_,this._z=c*u*_+h*d*p,this._w=c*u*p-h*d*_;break;case"YXZ":this._x=h*u*p+c*d*_,this._y=c*d*p-h*u*_,this._z=c*u*_-h*d*p,this._w=c*u*p+h*d*_;break;case"ZXY":this._x=h*u*p-c*d*_,this._y=c*d*p+h*u*_,this._z=c*u*_+h*d*p,this._w=c*u*p-h*d*_;break;case"ZYX":this._x=h*u*p-c*d*_,this._y=c*d*p+h*u*_,this._z=c*u*_-h*d*p,this._w=c*u*p+h*d*_;break;case"YZX":this._x=h*u*p+c*d*_,this._y=c*d*p+h*u*_,this._z=c*u*_-h*d*p,this._w=c*u*p-h*d*_;break;case"XZY":this._x=h*u*p-c*d*_,this._y=c*d*p-h*u*_,this._z=c*u*_+h*d*p,this._w=c*u*p+h*d*_;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],u=e[6],p=e[10],h=n+l+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(u-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+u)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,u=e._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,e=Math.sin(e*c)/u,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},iu=class iu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),u=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+o*c+a*p-l*u,this.y=n+o*u+l*c-r*p,this.z=s+o*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};iu.prototype.isVector3=!0;var P=iu,kc=new P,Ru=new vi,su=class su{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],p=n[7],h=n[2],d=n[5],_=n[8],x=s[0],m=s[3],f=s[6],S=s[1],A=s[4],T=s[7],R=s[2],w=s[5],g=s[8];return r[0]=a*x+l*S+o*R,r[3]=a*m+l*A+o*w,r[6]=a*f+l*T+o*g,r[1]=c*x+u*S+p*R,r[4]=c*m+u*A+p*w,r[7]=c*f+u*T+p*g,r[2]=h*x+d*S+_*R,r[5]=h*m+d*A+_*w,r[8]=h*f+d*T+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8];return e*a*u-e*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8],p=u*a-l*c,h=l*o-u*r,d=c*r-a*o,_=e*p+n*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=p*x,t[1]=(s*c-u*n)*x,t[2]=(l*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=d*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};su.prototype.isMatrix3=!0;var we=su,Vc=new we,Cu=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){let i={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ln&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ln&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ya]:{primaries:t,whitePoint:n,transfer:Ma,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ii},outputColorSpaceConfig:{drawingBufferColorSpace:Ii}},[Ii]:{primaries:t,whitePoint:n,transfer:ln,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ii}}}),i}var qe=Kf();function Ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=Sa("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ps(e[n]/255)*255):e[n]=Ps(e[n]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qf=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Gc(s[a].image)):r.push(Gc(s[a]))}else r=Gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var jf=0,Hc=new P,yi=class i extends ps{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ds,s=ds,r=xi,a=yr,l=rs,o=wi,c=i.DEFAULT_ANISOTROPY,u=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=na(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ol:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ol:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=Uh;yi.DEFAULT_ANISOTROPY=1;var ru=class ru{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],u=o[4],p=o[8],h=o[1],d=o[5],_=o[9],x=o[2],m=o[6],f=o[10];if(Math.abs(u-h)<.01&&Math.abs(p-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,T=(d+1)/2,R=(f+1)/2,w=(u+h)/4,g=(p+x)/4,b=(_+m)/4;return A>T&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=g/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=b/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(p-x)*(p-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(p-x)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ru.prototype.isVector4=!0;var vn=ru,dl=class extends ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new vn(0,0,t,e),this.scissorTest=!1,this.viewport=new vn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends yi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends yi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ol=class Ol{constructor(t,e,n,s,r,a,l,o,c,u,p,h,d,_,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,u,p,h,d,_,x,m)}set(t,e,n,s,r,a,l,o,c,u,p,h,d,_,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=u,f[10]=p,f[14]=h,f[3]=d,f[7]=_,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ol().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),a=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*p,_=l*u,x=l*p;e[0]=o*u,e[4]=-o*p,e[8]=c,e[1]=d+_*c,e[5]=h-x*c,e[9]=-l*o,e[2]=x-h*c,e[6]=_+d*c,e[10]=a*o}else if(t.order==="YXZ"){let h=o*u,d=o*p,_=c*u,x=c*p;e[0]=h+x*l,e[4]=_*l-d,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-l,e[2]=d*l-_,e[6]=x+h*l,e[10]=a*o}else if(t.order==="ZXY"){let h=o*u,d=o*p,_=c*u,x=c*p;e[0]=h-x*l,e[4]=-a*p,e[8]=_+d*l,e[1]=d+_*l,e[5]=a*u,e[9]=x-h*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let h=a*u,d=a*p,_=l*u,x=l*p;e[0]=o*u,e[4]=_*c-d,e[8]=h*c+x,e[1]=o*p,e[5]=x*c+h,e[9]=d*c-_,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let h=a*o,d=a*c,_=l*o,x=l*c;e[0]=o*u,e[4]=x-h*p,e[8]=_*p+d,e[1]=p,e[5]=a*u,e[9]=-l*u,e[2]=-c*u,e[6]=d*p+_,e[10]=h-x*p}else if(t.order==="XZY"){let h=a*o,d=a*c,_=l*o,x=l*c;e[0]=o*u,e[4]=-p,e[8]=c*u,e[1]=h*p+x,e[5]=a*u,e[9]=d*p-_,e[2]=_*p-d,e[6]=l*u,e[10]=x*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ws.crossVectors(n,Ri),Ws.lengthSq()===0&&(Math.abs(n.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ws.crossVectors(n,Ri)),Ws.normalize(),To.crossVectors(Ri,Ws),s[0]=Ws.x,s[4]=To.x,s[8]=Ri.x,s[1]=Ws.y,s[5]=To.y,s[9]=Ri.y,s[2]=Ws.z,s[6]=To.z,s[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],p=n[5],h=n[9],d=n[13],_=n[2],x=n[6],m=n[10],f=n[14],S=n[3],A=n[7],T=n[11],R=n[15],w=s[0],g=s[4],b=s[8],F=s[12],C=s[1],B=s[5],k=s[9],U=s[13],G=s[2],q=s[6],J=s[10],X=s[14],nt=s[3],Z=s[7],rt=s[11],At=s[15];return r[0]=a*w+l*C+o*G+c*nt,r[4]=a*g+l*B+o*q+c*Z,r[8]=a*b+l*k+o*J+c*rt,r[12]=a*F+l*U+o*X+c*At,r[1]=u*w+p*C+h*G+d*nt,r[5]=u*g+p*B+h*q+d*Z,r[9]=u*b+p*k+h*J+d*rt,r[13]=u*F+p*U+h*X+d*At,r[2]=_*w+x*C+m*G+f*nt,r[6]=_*g+x*B+m*q+f*Z,r[10]=_*b+x*k+m*J+f*rt,r[14]=_*F+x*U+m*X+f*At,r[3]=S*w+A*C+T*G+R*nt,r[7]=S*g+A*B+T*q+R*Z,r[11]=S*b+A*k+T*J+R*rt,r[15]=S*F+A*U+T*X+R*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],u=t[2],p=t[6],h=t[10],d=t[14],_=t[3],x=t[7],m=t[11],f=t[15],S=o*d-c*h,A=l*d-c*p,T=l*h-o*p,R=a*d-c*u,w=a*h-o*u,g=a*p-l*u;return e*(x*S-m*A+f*T)-n*(_*S-m*R+f*w)+s*(_*A-x*R+f*g)-r*(_*T-x*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],u=t[10];return e*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],u=t[8],p=t[9],h=t[10],d=t[11],_=t[12],x=t[13],m=t[14],f=t[15],S=e*l-n*a,A=e*o-s*a,T=e*c-r*a,R=n*o-s*l,w=n*c-r*l,g=s*c-r*o,b=u*x-p*_,F=u*m-h*_,C=u*f-d*_,B=p*m-h*x,k=p*f-d*x,U=h*f-d*m,G=S*U-A*k+T*B+R*C-w*F+g*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return t[0]=(l*U-o*k+c*B)*q,t[1]=(s*k-n*U-r*B)*q,t[2]=(x*g-m*w+f*R)*q,t[3]=(h*w-p*g-d*R)*q,t[4]=(o*C-a*U-c*F)*q,t[5]=(e*U-s*C+r*F)*q,t[6]=(m*T-_*g-f*A)*q,t[7]=(u*g-h*T+d*A)*q,t[8]=(a*k-l*C+c*b)*q,t[9]=(n*C-e*k-r*b)*q,t[10]=(_*w-x*T+f*S)*q,t[11]=(p*T-u*w-d*S)*q,t[12]=(l*F-a*B-o*b)*q,t[13]=(e*B-n*F+s*b)*q,t[14]=(x*A-_*R-m*S)*q,t[15]=(u*R-p*A+h*S)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,u=a+a,p=l+l,h=r*c,d=r*u,_=r*p,x=a*u,m=a*p,f=l*p,S=o*c,A=o*u,T=o*p,R=n.x,w=n.y,g=n.z;return s[0]=(1-(x+f))*R,s[1]=(d+T)*R,s[2]=(_-A)*R,s[3]=0,s[4]=(d-T)*w,s[5]=(1-(h+f))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(_+A)*g,s[9]=(m-S)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cr.set(s[0],s[1],s[2]).length(),l=Cr.set(s[4],s[5],s[6]).length(),o=Cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qi.copy(this);let c=1/a,u=1/l,p=1/o;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=u,Qi.elements[5]*=u,Qi.elements[6]*=u,Qi.elements[8]*=p,Qi.elements[9]*=p,Qi.elements[10]*=p,e.setFromRotationMatrix(Qi),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Gi,o=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),_,x;if(o)_=r/(a-r),x=a*r/(a-r);else if(l===Gi)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Hr)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Gi,o=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),_,x;if(o)_=1/(a-r),x=a/(a-r);else if(l===Gi)_=-2/(a-r),x=-(a+r)/(a-r);else if(l===Hr)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ol.prototype.isMatrix4=!0;var on=Ol,Cr=new P,Qi=new on,tp=new P(0,0,0),ep=new P(1,1,1),Ws=new P,To=new P,Ri=new P,Pu=new on,Lu=new vi,Ls=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],p=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ie(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Du=new P,Ir=new vi,Es=new on,Eo=new P,da=new P,ip=new P,sp=new vi,Nu=new P(1,0,0),Uu=new P(0,1,0),Fu=new P(0,0,1),Ou={type:"added"},rp={type:"removed"},Pr={type:"childadded",child:null},Wc={type:"childremoved",child:null},Xc=!0,qc=!0,bi=class i extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Ls,n=new vi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new we}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Xc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(da,Eo,this.up):Es.lookAt(Eo,da,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Es),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Wc.child=t,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Es.multiply(t.parent.matrixWorld)),t.applyMatrix4(Es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let p=o[c];r(t.shapes,p)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),h=a(t.skeletons),d=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=t}};bi.DEFAULT_UP=new P(0,1,0);var jt=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=Zf(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yc(a,r,t+1/3),this.g=Yc(a,r,t),this.b=Yc(a,r,t-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ii){function n(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ii){let n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ii){return qe.workingToColorSpace(fi.copy(this),t),Math.round(Ie(fi.r*255,0,255))*65536+Math.round(Ie(fi.g*255,0,255))*256+Math.round(Ie(fi.b*255,0,255))}getHexString(t=Ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(fi.copy(this),e);let n=fi.r,s=fi.g,r=fi.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let p=a-l;switch(c=u<=.5?p/(a+l):p/(2-a-l),a){case n:o=(s-r)/p+(s<r?6:0);break;case s:o=(r-n)/p+2;break;case r:o=(n-s)/p+4;break}o/=6}return t.h=o,t.s=c,t.l=u,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=Ii){qe.workingToColorSpace(fi.copy(this),t);let e=fi.r,n=fi.g,s=fi.b;return t!==Ii?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(hr),ji.s===0&&(ji.h=hr.h),hr.s===0&&(hr.h=ji.h);let n=zc(ji.h,hr.h,e),s=zc(ji.s,hr.s,e),r=zc(ji.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new _e;_e.NAMES=Wd;var Zr=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=new P,As=new P,Zc=new P,Rs=new P,Lr=new P,Dr=new P,Bu=new P,Jc=new P,$c=new P,Kc=new P,Qc=new vn,jc=new vn,th=new vn,wa=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ts.subVectors(s,e),As.subVectors(n,e),Zc.subVectors(t,e);let a=ts.dot(ts),l=ts.dot(As),o=ts.dot(Zc),c=As.dot(As),u=As.dot(Zc),p=a*c-l*l;if(p===0)return r.set(0,0,0),null;let h=1/p,d=(c*o-l*u)*h,_=(a*u-l*o)*h;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Rs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Rs.x),o.addScaledVector(a,Rs.y),o.addScaledVector(l,Rs.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qc.setScalar(0),jc.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,n,s){return ts.subVectors(n,e),As.subVectors(t,e),ts.cross(As).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),As.subVectors(this.a,this.b),ts.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Lr.subVectors(s,n),Dr.subVectors(r,n),Jc.subVectors(t,n);let o=Lr.dot(Jc),c=Dr.dot(Jc);if(o<=0&&c<=0)return e.copy(n);$c.subVectors(t,s);let u=Lr.dot($c),p=Dr.dot($c);if(u>=0&&p<=u)return e.copy(s);let h=o*p-u*c;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),e.copy(n).addScaledVector(Lr,a);Kc.subVectors(t,r);let d=Lr.dot(Kc),_=Dr.dot(Kc);if(_>=0&&d<=_)return e.copy(r);let x=d*c-o*_;if(x<=0&&c>=0&&_<=0)return l=c/(c-_),e.copy(n).addScaledVector(Dr,l);let m=u*_-d*p;if(m<=0&&p-u>=0&&d-_>=0)return Bu.subVectors(r,s),l=(p-u)/(p-u+(d-_)),e.copy(s).addScaledVector(Bu,l);let f=1/(m+x+h);return a=x*f,l=h*f,e.copy(n).addScaledVector(Lr,a).addScaledVector(Dr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zs=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,es):es.fromBufferAttribute(r,a),es.applyMatrix4(t.matrixWorld),this.expandByPoint(es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,es),es.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fa),Ro.subVectors(this.max,fa),Nr.subVectors(t.a,fa),Ur.subVectors(t.b,fa),Fr.subVectors(t.c,fa),!eh(op,Nr,Ur,Fr,Ro)))return!1;Xs.subVectors(Ur,Nr),qs.subVectors(Fr,Ur),ur.subVectors(Nr,Fr);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-ur.z,ur.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,ur.z,0,-ur.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-ur.y,ur.x,0];return eh(e,Nr,Ur,Fr,Ro)?(Co.crossVectors(Xs,qs),e=[Co.x,Co.y,Co.z],eh(e,Nr,Ur,Fr,Ro)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cs=[new P,new P,new P,new P,new P,new P,new P,new P],es=new P,Ao=new Zs,Nr=new P,Ur=new P,Fr=new P,Xs=new P,qs=new P,ur=new P,fa=new P,Ro=new P,Co=new P,dr=new P,op=[1,0,0,0,1,0,0,0,1];function eh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let l=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),o=t.dot(dr),c=e.dot(dr),u=n.dot(dr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Xn=new P,Io=new pt,lp=0,Pi=class extends ps{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix3(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var Ta=class extends Pi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ea=class extends Pi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends Pi{constructor(t,e,n){super(new Float32Array(t),e,n)}},cp=new Zs,pa=new P,nh=new P,Js=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(nh)),this.expandByPoint(pa.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hp=0,Vi=new on,ih=new bi,Or=new P,Ci=new Zs,ma=new Zs,hs=new P,Po=new P,Lo=new P,ni=class i extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xf(t)?Ea:Ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,Ci.min),Lo.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ma.setFromBufferAttribute(l),this.morphTargetsRelative?(Po.addVectors(Ci.min,ma.min),Lo.addVectors(Ci.max,ma.max),Ci.expandByPoint(Po),Ci.expandByPoint(Lo)):(Ci.expandByPoint(ma.min),Ci.expandByPoint(ma.max))}Ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hs.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hs));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)hs.fromBufferAttribute(l,c),o&&(Or.fromBufferAttribute(t,c),hs.add(Or)),s=Math.max(s,n.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)l[F]=new P,o[F]=new P;let u=new P,p=new P,h=new P,d=new pt,_=new pt,x=new pt,m=new P,f=new P;function S(F,C,B){c[F]=c[C]=c[B]=1,u.fromBufferAttribute(n,F),p.fromBufferAttribute(n,C),h.fromBufferAttribute(n,B),d.fromBufferAttribute(r,F),_.fromBufferAttribute(r,C),x.fromBufferAttribute(r,B),p.sub(u),h.sub(u),_.sub(d),x.sub(d);let k=1/(_.x*x.y-x.x*_.y);isFinite(k)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(h,-_.y).multiplyScalar(k),f.copy(h).multiplyScalar(_.x).addScaledVector(p,-x.x).multiplyScalar(k),l[F].add(m),l[C].add(m),l[B].add(m),o[F].add(f),o[C].add(f),o[B].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let F=0,C=A.length;F<C;++F){let B=A[F],k=B.start,U=B.count;for(let G=k,q=Math.min(t.count,k+U);G<q;G+=3)S(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let T=new P,R=new P,w=new P,g=new P;function b(F){w.fromBufferAttribute(s,F),g.copy(w);let C=l[F];T.copy(C),T.sub(w.multiplyScalar(w.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),R.crossVectors(g,C);let k=R.dot(o[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,k)}for(let F=0,C=n.count;F<C;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,l=new P,o=new P,c=new P,u=new P,p=new P;if(t)for(let h=0,d=t.count;h<d;h+=3){let _=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(u),o.add(u),c.add(u),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hs.fromBufferAttribute(t,e),hs.normalize(),t.setXYZ(e,hs.x,hs.y,hs.z)}toNonIndexed(){function t(l,o){let c=l.array,u=l.itemSize,p=l.normalized,h=new c.constructor(o.length*u),d=0,_=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?d=o[x]*l.data.stride+l.offset:d=o[x]*u;for(let f=0;f<u;f++)h[_++]=c[d++]}return new Pi(h,u,p)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,p=c.length;u<p;u++){let h=c[u],d=t(h,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let p=0,h=c.length;p<h;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[o]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new P,up=new P,dp=new we,qn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sh.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fp=0,Ds=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=na(),this.name="",this.type="Material",this.blending=ta,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Ah,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Is=new P,rh=new P,Do=new P,No=new P,Aa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),No.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Do),l=No.dot(this.direction),o=-No.dot(Do),c=No.lengthSq(),u=Math.abs(1-a*a),p,h,d,_;if(u>0)if(p=a*o-l,h=a*l-o,_=r*u,p>=0)if(h>=-_)if(h<=_){let x=1/u;p*=x,h*=x,d=p*(p+a*h+2*l)+h*(a*p+h+2*o)+c}else h=r,p=Math.max(0,-(a*h+l)),d=-p*p+h*(h+2*o)+c;else h=-r,p=Math.max(0,-(a*h+l)),d=-p*p+h*(h+2*o)+c;else h<=-_?(p=Math.max(0,-(-a*r+l)),h=p>0?-r:Math.min(Math.max(-r,-o),r),d=-p*p+h*(h+2*o)+c):h<=_?(p=0,h=Math.min(Math.max(-r,-o),r),d=h*(h+2*o)+c):(p=Math.max(0,-(a*r+l)),h=p>0?r:Math.min(Math.max(-r,-o),r),d=-p*p+h*(h+2*o)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+l)),d=-p*p+h*(h+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(rh).addScaledVector(Do,h),d}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let n=Is.dot(this.direction),s=Is.dot(Is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-h.z)*p,o=(t.max.z-h.z)*p):(l=(t.max.z-h.z)*p,o=(t.min.z-h.z)*p),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,p=t.x-a.x,h=t.y-a.y,d=t.z-a.z,_=e.x-a.x,x=e.y-a.y,m=e.z-a.z,f=n.x-a.x,S=n.y-a.y,A=n.z-a.z,T=Math.abs(o),R=Math.abs(c),w=Math.abs(u),g,b,F,C,B,k,U,G,q,J,X,nt;if(T>=R&&T>=w?(F=o,k=p,q=_,nt=f,o>=0?(g=c,b=u,C=h,B=d,U=x,G=m,J=S,X=A):(g=u,b=c,C=d,B=h,U=m,G=x,J=A,X=S)):R>=w?(F=c,k=h,q=x,nt=S,c>=0?(g=u,b=o,C=d,B=p,U=m,G=_,J=A,X=f):(g=o,b=u,C=p,B=d,U=_,G=m,J=f,X=A)):(F=u,k=d,q=m,nt=A,u>=0?(g=o,b=c,C=p,B=h,U=_,G=x,J=f,X=S):(g=c,b=o,C=h,B=p,U=x,G=_,J=S,X=f)),F===0)return null;let Z=g/F,rt=b/F,At=1/F,Ft=C-Z*k,ee=B-rt*k,$=U-Z*q,Pt=G-rt*q,Ht=J-Z*nt,Yt=X-rt*nt,Lt=Ht*Pt-Yt*$,Zt=Ft*Yt-ee*Ht,ze=$*ee-Pt*Ft;if(s){if(Lt<0||Zt<0||ze<0)return null}else if((Lt<0||Zt<0||ze<0)&&(Lt>0||Zt>0||ze>0))return null;let re=Lt+Zt+ze;if(re===0)return null;let pe=At*(Lt*k+Zt*q+ze*nt);return(re>0?pe<0:pe>0)?null:this.at(pe/re,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wi=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zu=new on,fr=new Aa,Uo=new Js,ku=new P,Fo=new P,Oo=new P,Bo=new P,Vu=new P,Gu=new P,Hu=new P,zo=new pt,ko=new pt,Vo=new pt,ah=new vn,Go=new vn,Wu=new P,Ho=new P,ri=class extends bi{constructor(t=new ni,e=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Go.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=o[c];p!==0&&(ah.fromBufferAttribute(a[c],e),l?Go.addScaledVector(ah,p):Go.addScaledVector(ah.sub(n),p))}n.add(Go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(Uo.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Uo,ku)===null||fr.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(zu.copy(r).invert(),fr.copy(t.ray).applyMatrix4(zu),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){let m=h[_],f=a[m.materialIndex],S=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=S,R=A;T<R;T+=3){let w=l.getX(T),g=l.getX(T+1),b=l.getX(T+2);s=Wo(this,f,t,n,c,u,p,w,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=_,f=x;m<f;m+=3){let S=l.getX(m),A=l.getX(m+1),T=l.getX(m+2);s=Wo(this,a,t,n,c,u,p,S,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){let m=h[_],f=a[m.materialIndex],S=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=S,R=A;T<R;T+=3){let w=T,g=T+1,b=T+2;s=Wo(this,f,t,n,c,u,p,w,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=_,f=x;m<f;m+=3){let S=m,A=m+1,T=m+2;s=Wo(this,a,t,n,c,u,p,S,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pp(i,t,e,n,s,r,a,l){let o;if(t.side===ai?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===nr,l),o===null)return null;Ho.copy(l),Ho.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:i}}function Wo(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Fo),i.getVertexAttribute("position",o,Oo),i.getVertexAttribute("position",c,Bo);let u=pp(i,t,e,n,Fo,Oo,Bo,Wu);if(u){let p=new P;wa.getBarycoord(Wu,Fo,Oo,Bo,p),s&&(i.getVertexAttribute("uv",l,zo),i.getVertexAttribute("uv",o,ko),i.getVertexAttribute("uv",c,Vo),u.uv=new pt().addScaledVector(zo,p.x).addScaledVector(ko,p.y).addScaledVector(Vo,p.z)),r&&(i.getVertexAttribute("uv1",l,zo),i.getVertexAttribute("uv1",o,ko),i.getVertexAttribute("uv1",c,Vo),u.uv1=new pt().addScaledVector(zo,p.x).addScaledVector(ko,p.y).addScaledVector(Vo,p.z)),a&&(i.getVertexAttribute("normal",l,Vu),i.getVertexAttribute("normal",o,Gu),i.getVertexAttribute("normal",c,Hu),u.normal=new P().addScaledVector(Vu,p.x).addScaledVector(Gu,p.y).addScaledVector(Hu,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:o,c,normal:new P,materialIndex:0};wa.getNormal(Fo,Oo,Bo,h.normal),u.face=h,u.barycoord=p}return u}var pl=class extends yi{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Rn,u=Rn,p,h){super(null,a,l,o,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=new Js,mp=new pt(.5,.5),Xo=new P,$s=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],p=r[5],h=r[6],d=r[7],_=r[8],x=r[9],m=r[10],f=r[11],S=r[12],A=r[13],T=r[14],R=r[15];if(s[0].setComponents(c-a,d-u,f-_,R-S).normalize(),s[1].setComponents(c+a,d+u,f+_,R+S).normalize(),s[2].setComponents(c+l,d+p,f+x,R+A).normalize(),s[3].setComponents(c-l,d-p,f-x,R-A).normalize(),n)s[4].setComponents(o,h,m,T).normalize(),s[5].setComponents(c-o,d-h,f-m,R-T).normalize();else if(s[4].setComponents(c-o,d-h,f-m,R-T).normalize(),e===Gi)s[5].setComponents(c+o,d+h,f+m,R+T).normalize();else if(e===Hr)s[5].setComponents(o,h,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=mp.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xu=new on,ml=class i{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $s),n[s].setFromProjectionMatrix(Xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ra=class extends yi{constructor(t=[],e=Fs,n,s,r,a,l,o,c,u){super(t,e,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ca=class extends yi{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ns=class extends yi{constructor(t,e,n=is,s,r,a,l=Rn,o=Rn,c,u=fs,p=1){if(u!==fs&&u!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends Ns{constructor(t,e=is,n=Fs,s,r,a=Rn,l=Rn,o,c=fs){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,l,o,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pa=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ks=class i extends ni{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],p=[],h=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function _(x,m,f,S,A,T,R,w,g,b,F){let C=T/g,B=R/b,k=T/2,U=R/2,G=w/2,q=g+1,J=b+1,X=0,nt=0,Z=new P;for(let rt=0;rt<J;rt++){let At=rt*B-U;for(let Ft=0;Ft<q;Ft++){let ee=Ft*C-k;Z[x]=ee*S,Z[m]=At*A,Z[f]=G,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[f]=w>0?1:-1,u.push(Z.x,Z.y,Z.z),p.push(Ft/g),p.push(1-rt/b),X+=1}}for(let rt=0;rt<b;rt++)for(let At=0;At<g;At++){let Ft=h+At+q*rt,ee=h+At+q*(rt+1),$=h+(At+1)+q*(rt+1),Pt=h+(At+1)+q*rt;o.push(Ft,ee,Pt),o.push(ee,$,Pt),nt+=6}l.addGroup(d,nt,F),d+=nt,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Di=class i extends ni{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],u=e/2,p=Math.PI/2*t,h=e,d=2*p+h,_=n*2+r,x=s+1,m=new P,f=new P;for(let S=0;S<=_;S++){let A=0,T=0,R=0,w=0;if(S<=n){let F=S/n,C=F*Math.PI/2;T=-u-t*Math.cos(C),R=t*Math.sin(C),w=-t*Math.cos(C),A=F*p}else if(S<=n+r){let F=(S-n)/r;T=-u+F*e,R=t,w=0,A=p+F*h}else{let F=(S-n-r)/n,C=F*Math.PI/2;T=u+t*Math.sin(C),R=t*Math.cos(C),w=t*Math.sin(C),A=p+h+F*p}let g=Math.max(0,Math.min(1,A/d)),b=0;S===0?b=-.5/s:S===_&&(b=.5/s);for(let F=0;F<=s;F++){let C=F/s,B=C*Math.PI*2,k=Math.sin(B),U=Math.cos(B);f.x=-R*U,f.y=T,f.z=R*k,l.push(f.x,f.y,f.z),m.set(-R*U,w,R*k),m.normalize(),o.push(m.x,m.y,m.z),c.push(C+b,g)}if(S>0){let F=(S-1)*x;for(let C=0;C<s;C++){let B=F+C,k=F+C+1,U=S*x+C,G=S*x+C+1;a.push(B,k,U),a.push(k,G,U)}}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},La=class i extends ni{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],c=new P,u=new pt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let p=0,h=3;p<=e;p++,h+=3){let d=n+p/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,o.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends ni{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],d=[],_=0,x=[],m=n/2,f=0;S(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function S(){let T=new P,R=new P,w=0,g=(e-t)/n;for(let b=0;b<=r;b++){let F=[],C=b/r,B=C*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,G=U*o+l,q=Math.sin(G),J=Math.cos(G);R.x=B*q,R.y=-C*n+m,R.z=B*J,p.push(R.x,R.y,R.z),T.set(q,g,J).normalize(),h.push(T.x,T.y,T.z),d.push(U,1-C),F.push(_++)}x.push(F)}for(let b=0;b<s;b++)for(let F=0;F<r;F++){let C=x[F][b],B=x[F+1][b],k=x[F+1][b+1],U=x[F][b+1];(t>0||F!==0)&&(u.push(C,B,U),w+=3),(e>0||F!==r-1)&&(u.push(B,k,U),w+=3)}c.addGroup(f,w,0),f+=w}function A(T){let R=_,w=new pt,g=new P,b=0,F=T===!0?t:e,C=T===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,m*C,0),h.push(0,C,0),d.push(.5,.5),_++;let B=_;for(let k=0;k<=s;k++){let G=k/s*o+l,q=Math.cos(G),J=Math.sin(G);g.x=F*J,g.y=m*C,g.z=F*q,p.push(g.x,g.y,g.z),h.push(0,C,0),w.x=q*.5+.5,w.y=J*.5*C+.5,d.push(w.x,w.y),_++}for(let k=0;k<s;k++){let U=R+k,G=B+k;T===!0?u.push(G,G+1,U):u.push(G+1,G,U),b+=3}c.addGroup(f,b,T===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new pt:new P);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],l=new P,o=new on;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(o.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends Ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=o-this.aX,d=c-this.aY;o=h*u-d*p+this.aX,c=h*p+d*u+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends Jr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,p){let h=(a-r)/c-(l-r)/(c+u)+(l-a)/u,d=(l-a)/u-(o-a)/(u+p)+(o-l)/p;h*=u,d*=u,s(a,l,h,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var qu=new P,Yu=new P,oh=new Kh,lh=new Kh,ch=new Kh,ms=class extends Ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Yu.subVectors(s[0],s[1]).add(s[0]),c=Yu);let p=s[l%r],h=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),oh.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,_,x,m),lh.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,_,x,m),ch.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,_,x,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),lh.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),ch.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return n.set(oh.calc(o),lh.calc(o),ch.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function gp(i,t){let e=1-i;return e*e*t}function _p(i,t){return 2*(1-i)*i*t}function xp(i,t){return i*i*t}function _a(i,t,e,n){return gp(i,t)+_p(i,e)+xp(i,n)}function vp(i,t){let e=1-i;return e*e*e*t}function yp(i,t){let e=1-i;return 3*e*e*i*t}function Mp(i,t){return 3*(1-i)*i*i*t}function Sp(i,t){return i*i*i*t}function xa(i,t,e,n,s){return vp(i,t)+yp(i,e)+Mp(i,n)+Sp(i,s)}var Da=class extends Ni{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(xa(t,s.x,r.x,a.x,l.x),xa(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_l=class extends Ni{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(xa(t,s.x,r.x,a.x,l.x),xa(t,s.y,r.y,a.y,l.y),xa(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Ni{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends Ni{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Ni{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Ni{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y),_a(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Zu(l,o.x,c.x,u.x,p.x),Zu(l,o.y,c.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:ms,CubicBezierCurve:Da,CubicBezierCurve3:_l,EllipseCurve:Jr,LineCurve:Na,LineCurve3:xl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:Oa}),yl=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ba=class extends yl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Na(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Da(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let c=new Jr(t,e,n,s,r,a,l,o);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ns=class extends Ba{constructor(t){super(t),this.uuid=na(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ba().fromJSON(s))}return this}};function bp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=Rp(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let u=l,p=o;for(let h=e;h<s;h+=e){let d=i[h],_=i[h+1];d<l&&(l=d),_<o&&(o=_),d>u&&(u=d),_>p&&(p=_)}c=Math.max(u-l,p-o),c=c!==0?32767/c:0}return za(r,a,e,l,o,c,0),a}function Xd(i,t,e,n,s){let r;if(s===zp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ju(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ju(a/n|0,i[a],i[a+1],r);return r&&$r(r,r.next)&&(Va(r),r=r.next),r}function gr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($r(e,e.next)||An(e.prev,e,e.next)===0)){if(Va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Dp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?Tp(i,n,s,r):wp(i)){t.push(o.i,i.i,c.i),Va(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=Ep(gr(i),t),za(i,t,e,n,s,r,2)):a===2&&Ap(i,t,e,n,s,r):za(gr(i),t,e,n,s,r,1);break}}}function wp(i){let t=i.prev,e=i,n=i.next;if(An(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,u=Math.min(s,r,a),p=Math.min(l,o,c),h=Math.max(s,r,a),d=Math.max(l,o,c),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=h&&_.y>=p&&_.y<=d&&ga(s,l,r,o,a,c,_.x,_.y)&&An(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Tp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(An(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,u=s.y,p=r.y,h=a.y,d=Math.min(l,o,c),_=Math.min(u,p,h),x=Math.max(l,o,c),m=Math.max(u,p,h),f=mh(d,_,t,e,n),S=mh(x,m,t,e,n),A=i.prevZ,T=i.nextZ;for(;A&&A.z>=f&&T&&T.z<=S;){if(A.x>=d&&A.x<=x&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&ga(l,u,o,p,c,h,A.x,A.y)&&An(A.prev,A,A.next)>=0||(A=A.prevZ,T.x>=d&&T.x<=x&&T.y>=_&&T.y<=m&&T!==s&&T!==a&&ga(l,u,o,p,c,h,T.x,T.y)&&An(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;A&&A.z>=f;){if(A.x>=d&&A.x<=x&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&ga(l,u,o,p,c,h,A.x,A.y)&&An(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;T&&T.z<=S;){if(T.x>=d&&T.x<=x&&T.y>=_&&T.y<=m&&T!==s&&T!==a&&ga(l,u,o,p,c,h,T.x,T.y)&&An(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Ep(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$r(n,s)&&Yd(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Va(e),Va(e.next),e=i=s),e=e.next}while(e!==i);return gr(e)}function Ap(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Fp(a,l)){let o=Zd(a,l);a=gr(a,a.next),o=gr(o,o.next),za(a,t,e,n,s,r,0),za(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Rp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=Xd(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(Up(c))}s.sort(Cp);for(let r=0;r<s.length;r++)e=Ip(s[r],e);return e}function Cp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ip(i,t){let e=Pp(i,t);if(!e)return t;let n=Zd(e,i);return gr(n,n.next),gr(e,e.next)}function Pp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if($r(i,e))return e;do{if($r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&qd(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&Lp(a,e)))&&(a=e,u=p)}e=e.next}while(e!==l);return a}function Lp(i,t){return An(i.prev,i,t.prev)<0&&An(t.next,i,i.next)<0}function Dp(i,t,e,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qd(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function ga(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&qd(i,t,e,n,s,r,a,l)}function Fp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Op(i,t)&&(ka(i,t)&&ka(t,i)&&Bp(i,t)&&(An(i.prev,i,t.prev)||An(i,t.prev,t))||$r(i,t)&&An(i.prev,i,i.next)>0&&An(t.prev,t,t.next)>0)}function An(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $r(i,t){return i.x===t.x&&i.y===t.y}function Yd(i,t,e,n){let s=Yo(An(i,t,e)),r=Yo(An(i,t,n)),a=Yo(An(e,n,i)),l=Yo(An(e,n,t));return!!(s!==r&&a!==l||s===0&&qo(i,e,t)||r===0&&qo(i,n,t)||a===0&&qo(e,i,n)||l===0&&qo(e,t,n))}function qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yo(i){return i>0?1:i<0?-1:0}function Op(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return An(i.prev,i,i.next)<0?An(i,t,i.next)>=0&&An(i,i.prev,t)>=0:An(i,t,i.prev)<0||An(i,i.next,t)<0}function Bp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zd(i,t){let e=gh(i.i,i.x,i.y),n=gh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=gh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _h=class{static triangulate(t,e,n=2){return bp(t,e,n)}},mr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$u(t),Ku(n,t);let a=t.length;e.forEach($u);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,Ku(n,e[o]);let l=_h.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function $u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ga=class i extends ni{constructor(t=new ns([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(l){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:kp,A,T=!1,R,w,g,b;if(f){A=f.getSpacedPoints(u),T=!0,h=!1;let it=f.isCatmullRomCurve3?f.closed:!1;R=f.computeFrenetFrames(u,it),w=new P,g=new P,b=new P}h||(m=0,d=0,_=0,x=0);let F=l.extractPoints(c),C=F.shape,B=F.holes;!mr.isClockWise(C)&&(C=C.reverse());for(let it=0,St=B.length;it<St;it++){let mt=B[it];mr.isClockWise(mt)&&(B[it]=mt.reverse())}function U(it){let mt=10000000000000001e-36,kt=it[0];for(let bt=1;bt<=it.length;bt++){let ye=bt%it.length,Wt=it[ye],Re=Wt.x-kt.x,De=Wt.y-kt.y,Ye=Re*Re+De*De,O=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(kt.x),Math.abs(kt.y)),nn=mt*O*O;if(Ye<=nn){it.splice(ye,1),bt--;continue}kt=Wt}}U(C),B.forEach(U);let G=B.length,q=C;for(let it=0;it<G;it++){let St=B[it];C=C.concat(St)}function J(it,St,mt){return St||fe("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(St,mt)}let X=C.length;function nt(it,St,mt){let kt,bt,ye,Wt=it.x-St.x,Re=it.y-St.y,De=mt.x-it.x,Ye=mt.y-it.y,O=Wt*Wt+Re*Re,nn=Wt*Ye-Re*De;if(Math.abs(nn)>Number.EPSILON){let Me=Math.sqrt(O),sn=Math.sqrt(De*De+Ye*Ye),xt=St.x-Re/Me,gn=St.y+Wt/Me,ie=mt.x-Ye/sn,Jt=mt.y+De/sn,E=((ie-xt)*Ye-(Jt-gn)*De)/(Wt*Ye-Re*De);kt=xt+Wt*E-it.x,bt=gn+Re*E-it.y;let v=kt*kt+bt*bt;if(v<=2)return new pt(kt,bt);ye=Math.sqrt(v/2)}else{let Me=!1;Wt>Number.EPSILON?De>Number.EPSILON&&(Me=!0):Wt<-Number.EPSILON?De<-Number.EPSILON&&(Me=!0):Math.sign(Re)===Math.sign(Ye)&&(Me=!0),Me?(kt=-Re,bt=Wt,ye=Math.sqrt(O)):(kt=Wt,bt=Re,ye=Math.sqrt(O/2))}return new pt(kt/ye,bt/ye)}let Z=[];for(let it=0,St=q.length,mt=St-1,kt=it+1;it<St;it++,mt++,kt++)mt===St&&(mt=0),kt===St&&(kt=0),Z[it]=nt(q[it],q[mt],q[kt]);let rt=[],At,Ft=Z.concat();for(let it=0,St=G;it<St;it++){let mt=B[it];At=[];for(let kt=0,bt=mt.length,ye=bt-1,Wt=kt+1;kt<bt;kt++,ye++,Wt++)ye===bt&&(ye=0),Wt===bt&&(Wt=0),At[kt]=nt(mt[kt],mt[ye],mt[Wt]);rt.push(At),Ft=Ft.concat(At)}let ee;if(m===0)ee=mr.triangulateShape(q,B);else{let it=[],St=[];for(let mt=0;mt<m;mt++){let kt=mt/m,bt=d*Math.cos(kt*Math.PI/2),ye=_*Math.sin(kt*Math.PI/2)+x;for(let Wt=0,Re=q.length;Wt<Re;Wt++){let De=J(q[Wt],Z[Wt],ye);Zt(De.x,De.y,-bt),kt===0&&it.push(De)}for(let Wt=0,Re=G;Wt<Re;Wt++){let De=B[Wt];At=rt[Wt];let Ye=[];for(let O=0,nn=De.length;O<nn;O++){let Me=J(De[O],At[O],ye);Zt(Me.x,Me.y,-bt),kt===0&&Ye.push(Me)}kt===0&&St.push(Ye)}}ee=mr.triangulateShape(it,St)}let $=ee.length,Pt=_+x;for(let it=0;it<X;it++){let St=h?J(C[it],Ft[it],Pt):C[it];T?(g.copy(R.normals[0]).multiplyScalar(St.x),w.copy(R.binormals[0]).multiplyScalar(St.y),b.copy(A[0]).add(g).add(w),Zt(b.x,b.y,b.z)):Zt(St.x,St.y,0)}for(let it=1;it<=u;it++)for(let St=0;St<X;St++){let mt=h?J(C[St],Ft[St],Pt):C[St];T?(g.copy(R.normals[it]).multiplyScalar(mt.x),w.copy(R.binormals[it]).multiplyScalar(mt.y),b.copy(A[it]).add(g).add(w),Zt(b.x,b.y,b.z)):Zt(mt.x,mt.y,p/u*it)}for(let it=m-1;it>=0;it--){let St=it/m,mt=d*Math.cos(St*Math.PI/2),kt=_*Math.sin(St*Math.PI/2)+x;for(let bt=0,ye=q.length;bt<ye;bt++){let Wt=J(q[bt],Z[bt],kt);Zt(Wt.x,Wt.y,p+mt)}for(let bt=0,ye=B.length;bt<ye;bt++){let Wt=B[bt];At=rt[bt];for(let Re=0,De=Wt.length;Re<De;Re++){let Ye=J(Wt[Re],At[Re],kt);T?Zt(Ye.x,Ye.y+A[u-1].y,A[u-1].x+mt):Zt(Ye.x,Ye.y,p+mt)}}}Ht(),Yt();function Ht(){let it=s.length/3;if(h){let St=0,mt=X*St;for(let kt=0;kt<$;kt++){let bt=ee[kt];ze(bt[2]+mt,bt[1]+mt,bt[0]+mt)}St=u+m*2,mt=X*St;for(let kt=0;kt<$;kt++){let bt=ee[kt];ze(bt[0]+mt,bt[1]+mt,bt[2]+mt)}}else{for(let St=0;St<$;St++){let mt=ee[St];ze(mt[2],mt[1],mt[0])}for(let St=0;St<$;St++){let mt=ee[St];ze(mt[0]+X*u,mt[1]+X*u,mt[2]+X*u)}}n.addGroup(it,s.length/3-it,0)}function Yt(){let it=s.length/3,St=0;Lt(q,St),St+=q.length;for(let mt=0,kt=B.length;mt<kt;mt++){let bt=B[mt];Lt(bt,St),St+=bt.length}n.addGroup(it,s.length/3-it,1)}function Lt(it,St){let mt=it.length;for(;--mt>=0;){let kt=mt,bt=mt-1;bt<0&&(bt=it.length-1);for(let ye=0,Wt=u+m*2;ye<Wt;ye++){let Re=X*ye,De=X*(ye+1),Ye=St+kt+Re,O=St+bt+Re,nn=St+bt+De,Me=St+kt+De;re(Ye,O,nn,Me)}}}function Zt(it,St,mt){o.push(it),o.push(St),o.push(mt)}function ze(it,St,mt){pe(it),pe(St),pe(mt);let kt=s.length/3,bt=S.generateTopUV(n,s,kt-3,kt-2,kt-1);ke(bt[0]),ke(bt[1]),ke(bt[2])}function re(it,St,mt,kt){pe(it),pe(St),pe(kt),pe(St),pe(mt),pe(kt);let bt=s.length/3,ye=S.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);ke(ye[0]),ke(ye[1]),ke(ye[3]),ke(ye[1]),ke(ye[2]),ke(ye[3])}function pe(it){s.push(o[it*3+0]),s.push(o[it*3+1]),s.push(o[it*3+2])}function ke(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vl[s.type]().fromJSON(s)),new i(n,t.options)}},kp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],o=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new pt(r,a),new pt(l,o),new pt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[n*3],u=t[n*3+1],p=t[n*3+2],h=t[s*3],d=t[s*3+1],_=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(l-u)<Math.abs(a-c)?[new pt(a,1-o),new pt(c,1-p),new pt(h,1-_),new pt(x,1-f)]:[new pt(l,1-o),new pt(u,1-p),new pt(d,1-_),new pt(m,1-f)]}};function Vp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class i extends ni{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/e,p=new P,h=new pt,d=new P,_=new P,x=new P,m=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,d.x=f*1,d.y=-m,d.z=f*0,x.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,d.x=f*1,d.y=-m,d.z=f*0,_.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),o.push(d.x,d.y,d.z),x.copy(_)}for(let S=0;S<=e;S++){let A=n+S*u*s,T=Math.sin(A),R=Math.cos(A);for(let w=0;w<=t.length-1;w++){p.x=t[w].x*T,p.y=t[w].y,p.z=t[w].x*R,a.push(p.x,p.y,p.z),h.x=S/e,h.y=w/(t.length-1),l.push(h.x,h.y);let g=o[3*w+0]*T,b=o[3*w+1],F=o[3*w+0]*R;c.push(g,b,F)}}for(let S=0;S<e;S++)for(let A=0;A<t.length-1;A++){let T=A+S*t.length,R=T,w=T+t.length,g=T+t.length+1,b=T+1;r.push(R,w,b),r.push(g,b,w)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2)),this.setAttribute("normal",new Ke(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Us=class i extends ni{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,p=t/l,h=e/o,d=[],_=[],x=[],m=[];for(let f=0;f<u;f++){let S=f*h-a;for(let A=0;A<c;A++){let T=A*p-r;_.push(T,-S,0),x.push(0,0,1),m.push(A/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let S=0;S<l;S++){let A=S+c*f,T=S+c*(f+1),R=S+1+c*(f+1),w=S+1+c*f;d.push(A,T,w),d.push(T,R,w)}this.setIndex(d),this.setAttribute("position",new Ke(_,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pe=class i extends ni{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],p=new P,h=new P,d=[],_=[],x=[],m=[];for(let f=0;f<=n;f++){let S=[],A=f/n,T=a+A*l,R=t*Math.cos(T),w=Math.sqrt(t*t-R*R),g=0;f===0&&a===0?g=.5/e:f===n&&o===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let F=b/e,C=s+F*r;p.x=-w*Math.cos(C),p.y=R,p.z=w*Math.sin(C),_.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),m.push(F+g,1-A),S.push(c++)}u.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let A=u[f][S+1],T=u[f][S],R=u[f+1][S],w=u[f+1][S+1];(f!==0||a>0)&&d.push(A,T,w),(f!==n-1||o<Math.PI)&&d.push(T,R,w)}this.setIndex(d),this.setAttribute("position",new Ke(_,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class i extends ni{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],p=[],h=new P,d=new P,_=new P;for(let x=0;x<=n;x++){let m=a+x/n*l;for(let f=0;f<=s;f++){let S=f/s*r;d.x=(t+e*Math.cos(m))*Math.cos(S),d.y=(t+e*Math.cos(m))*Math.sin(S),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(S),h.y=t*Math.sin(S),_.subVectors(d,h).normalize(),u.push(_.x,_.y,_.z),p.push(f/s),p.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let f=(s+1)*x+m-1,S=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,T=(s+1)*x+m;o.push(f,S,T),o.push(S,A,T)}this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Kr=class i extends ni{constructor(t=new Fa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new P,o=new P,c=new pt,u=new P,p=[],h=[],d=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),S(),f()}function m(A){u=t.getPointAt(A/e,u);let T=a.normals[A],R=a.binormals[A];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,b=Math.sin(g),F=-Math.cos(g);o.x=F*T.x+b*R.x,o.y=F*T.y+b*R.y,o.z=F*T.z+b*R.z,o.normalize(),h.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,p.push(l.x,l.y,l.z)}}function f(){for(let A=1;A<=e;A++)for(let T=1;T<=s;T++){let R=(s+1)*(A-1)+(T-1),w=(s+1)*A+(T-1),g=(s+1)*A+T,b=(s+1)*(A-1)+T;_.push(R,w,b),_.push(w,g,b)}}function S(){for(let A=0;A<=e;A++)for(let T=0;T<=s;T++)c.x=A/e,c.y=T/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new vl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ha=class extends Ds{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qu(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pi(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let s in n)t[s]=n[s]}return t}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var Jd={clone:Sr,merge:pi},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gs=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new we().fromArray(s.value);break;case"m4":this.uniforms[n].value=new on().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ml=class extends gs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sl=class extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends Sl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bl=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case fh:r=t,l=2*e-n;break;case ph:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,o=2*n-e;break;case ph:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),x=_*_,m=x*_,f=-h*m+2*h*x-h*_,S=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*_+1,A=(-1-d)*m+(1.5+d)*x+.5*_,T=d*m-d*x;for(let R=0;R!==l;++R)r[R]=f*a[u+R]+S*a[c+R]+A*a[o+R]+T*a[p+R];return r}},El=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,u=(n-e)/(s-e),p=1-u;for(let h=0;h!==l;++h)r[h]=a[c+h]*p+a[o+h]*u;return r}},Al=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends js{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,u=this.inTangents,p=this.outTangents;if(!u||!p){let _=(n-e)/(s-e),x=1-_;for(let m=0;m!==l;++m)r[m]=a[c+m]*x+a[o+m]*_;return r}let h=l*2,d=t-1;for(let _=0;_!==l;++_){let x=a[c+_],m=a[o+_],f=d*h+_*2,S=p[f],A=p[f+1],T=t*h+_*2,R=u[T],w=u[T+1],g=qp(n,e,S,R,s);r[_]=$d(g,x,A,w,m)}return r}};function $d(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=$d(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Xp(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Zo(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Zo(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Zo(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){fe("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){fe("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Yf(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],u=t[l+1];if(c!==u&&(l!==1||c!==t[0]))if(s)o=!0;else{let p=l*n,h=p-n,d=p+n;for(let _=0;_!==n;++_){let x=e[p+_];if(x!==e[h+_]||x!==e[d+_]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let p=l*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=cl;var tr=class extends Ui{constructor(t,e,n){super(t,e,n)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=va;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="color";var Il=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="number";var Pl=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let u=c+l;c!==u;c+=4)vi.slerpFlat(r,0,a,c-l,a,c,o);return r}},Xa=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Ui{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=va;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let d=c[p],_=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kd=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends bi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ya=class extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new on,ed=new P,nd=new P,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new P,$o=new vi,us=new P,Za=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,$o,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,$o,us.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Jo,$o,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,$o,us.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new P,id=new pt,sd=new pt,_i=class extends Za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ja=class extends Za{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xh=class extends Ul{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zr=-90,kr=1,Qr=class extends bi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _i(zr,kr,t,e);s.layers=this.layers,this.add(s);let r=new _i(zr,kr,t,e);r.layers=this.layers,this.add(r);let a=new _i(zr,kr,t,e);a.layers=this.layers,this.add(a);let l=new _i(zr,kr,t,e);l.layers=this.layers,this.add(l);let o=new _i(zr,kr,t,e);o.layers=this.layers,this.add(o);let c=new _i(zr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,h,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Fl=class extends _i{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jh="\\[\\]\\.:\\/",Yp=new RegExp("["+jh+"]","g"),tu="[^"+jh+"]",Zp="[^"+jh.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",tu),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),jp=new RegExp("^"+Jp+$p+Kp+Qp+"$"),tm=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],vh=class{constructor(t,e,n){let s=n||Sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=jp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(e.objectIndex)||Ko.includes(s)||Ko.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=vh;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var rd=new on,Ka=class{constructor(t,e,n=0,s=1/0){this.ray=new Aa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,n=[]){return yh(t,this,n,e),n.sort(ad),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yh(t[s],this,n,e);return n.sort(ad),n}};function ad(i,t){return i.distance-t.distance}function yh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)yh(r[a],t,e,!0)}}var au=class au{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};au.prototype.isMatrix2=!0;var Mh=au;function eu(i,t,e,n){let s=em(n);switch(e){case Vh:return i*t;case Hh:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case sr:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case rs:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case $l:case Ql:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kl:case ro:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(i){switch(i){case wi:case Oh:return{byteLength:1,components:1};case ea:case Bh:case ss:return{byteLength:2,components:1};case kl:case Vl:return{byteLength:2,components:4};case is:case zl:case Xi:return{byteLength:4,components:1};case zh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function im(i){let t=new WeakMap;function e(o,c){let u=o.array,p=o.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,p),o.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,u){let p=c.array,h=c.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,p);else{h.sort(s);let d=0;for(let _=1;_<h.length;_++){let x=h[d],m=h[_];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let _=0,x=h.length;_<x;_++){let m=h[_];i.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,e(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ANISOTROPY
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`uniform sampler2D dfgLUT;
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:_m,bumpmap_pars_fragment:xm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:Sm,color_fragment:bm,color_pars_fragment:wm,color_pars_vertex:Tm,color_vertex:Em,common:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Im,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Dm,colorspace_pars_fragment:Nm,envmap_fragment:Um,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Jm,envmap_vertex:zm,fog_vertex:km,fog_pars_vertex:Vm,fog_fragment:Gm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:$m,lights_toon_pars_fragment:Km,lights_phong_fragment:Qm,lights_phong_pars_fragment:jm,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:h0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:_0,morphnormal_vertex:x0,morphtarget_pars_vertex:v0,morphtarget_vertex:y0,normal_fragment_begin:M0,normal_fragment_maps:S0,normal_pars_fragment:b0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:I0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:N0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:k0,shadowmap_vertex:V0,shadowmask_pars_fragment:G0,skinbase_vertex:H0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:Y0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:$0,transmission_fragment:K0,transmission_pars_fragment:Q0,uv_pars_fragment:j0,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:ag,cube_vert:og,cube_frag:lg,depth_vert:cg,depth_frag:hg,distance_vert:ug,distance_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:_g,meshbasic_frag:xg,meshlambert_vert:vg,meshlambert_frag:yg,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:bg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Eg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Ig,points_vert:Pg,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Ug,sprite_frag:Fg},co=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ks(5,5,5),r=new gs({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:xr});r.uniforms.tEquirect.value=e;let a=new ri(s,r),l=e.minFilter;return e.minFilter===yr&&(e.minFilter=xi),new Qr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new ri(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fs||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(i,t,e){return new co(i,{minFilter:yr,generateMipmaps:t,type:ss,colorSpace:ya,depthBuffer:e})}function ra(i,t,e){return new gs({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:ai,blending:xr,depthTest:!1,depthWrite:!1})}function Qd(i){return ra(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jd(i){return ra(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Og=256,tf=256,Bg=512,cu=class{constructor(t){this._cubeMapGenerator=new Tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sc(6/r),16),Og),l=Math.min(2*a,tf),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ec(a,!1,!1),n.texture.minFilter=xi);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zg());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fs||t.mapping===ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sc(s),tf),Bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zg(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},ys={basic:{uniforms:pi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:pi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:pi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:pi([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:pi([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:pi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:pi([Ut.points,Ut.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:pi([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:pi([Ut.common,Ut.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:pi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:pi([Ut.sprite,Ut.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:pi([Ut.common,Ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:pi([Ut.lights,Ut.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};ys.physical={uniforms:pi([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var bc={r:0,b:0,g:0},kg=new on,Mf=new we;Mf.set(-1,0,0,0,1,0,0,0,1);function Vg(i,t,e,n,s,r){let a=new _e(0),l=s===!0?0:1,o,c,u=null,p=0,h=null,d=new WeakMap,_=null;function x(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===Fs||g===ir||g===ja||g===to)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,g=d.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(R,g));let b=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==b){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;_===null&&(_=new cu(i)),g.renderTarget=_.fromTexture(w,b,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function f(R){let w=!1,g=x(R);g===null?A(a,l):g&&g.isColor&&(A(g,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(R,w){let g=x(w);g&&g.isCubeTexture?(c===void 0&&(c=new ri(new Ks(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:Sr(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=qe.getTransfer(g.colorSpace)!==ln,(u!==g||p!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,p=g.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new ri(new Us(2,2),new gs({name:"BackgroundMaterial",uniforms:Sr(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=qe.getTransfer(g.colorSpace)!==ln,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||p!==g.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=g,p=g.version,h=i.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function A(R,w){R.getRGB(bc,Qh(i)),e.buffers.color.setClear(bc.r,bc.g,bc.b,w,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),l=w,A(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,A(a,l)},render:f,addToRenderList:S,dispose:T}}function Gg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(B,k,U,G,q){let J=!1,X=p(B,G,U,k);r!==X&&(r=X,c(r.object)),J=d(B,G,U,q),J&&_(B,G,U,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,T(B,k,U,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function o(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function p(B,k,U,G){let q=G.wireframe===!0,J=n[k.id];J===void 0&&(J={},n[k.id]=J);let X=B.isInstancedMesh===!0?B.id:0,nt=J[X];nt===void 0&&(nt={},J[X]=nt);let Z=nt[U.id];Z===void 0&&(Z={},nt[U.id]=Z);let rt=Z[q];return rt===void 0&&(rt=h(o()),Z[q]=rt),rt}function h(B){let k=[],U=[],G=[];for(let q=0;q<e;q++)k[q]=0,U[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:G,object:B,attributes:{},index:null}}function d(B,k,U,G){let q=r.attributes,J=k.attributes,X=0,nt=U.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let At=q[Z],Ft=J[Z];if(Ft===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(Ft=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(Ft=B.instanceColor)),At===void 0||At.attribute!==Ft||Ft&&At.data!==Ft.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function _(B,k,U,G){let q={},J=k.attributes,X=0,nt=U.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let At=J[Z];At===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(At=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(At=B.instanceColor));let Ft={};Ft.attribute=At,At&&At.data&&(Ft.data=At.data),q[Z]=Ft,X++}r.attributes=q,r.attributesNum=X,r.index=G}function x(){let B=r.newAttributes;for(let k=0,U=B.length;k<U;k++)B[k]=0}function m(B){f(B,0)}function f(B,k){let U=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;U[B]=1,G[B]===0&&(i.enableVertexAttribArray(B),G[B]=1),q[B]!==k&&(i.vertexAttribDivisor(B,k),q[B]=k)}function S(){let B=r.newAttributes,k=r.enabledAttributes;for(let U=0,G=k.length;U<G;U++)k[U]!==B[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function A(B,k,U,G,q,J,X){X===!0?i.vertexAttribIPointer(B,k,U,q,J):i.vertexAttribPointer(B,k,U,G,q,J)}function T(B,k,U,G){x();let q=G.attributes,J=U.getAttributes(),X=k.defaultAttributeValues;for(let nt in J){let Z=J[nt];if(Z.location>=0){let rt=q[nt];if(rt===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor)),rt!==void 0){let At=rt.normalized,Ft=rt.itemSize,ee=t.get(rt);if(ee===void 0)continue;let $=ee.buffer,Pt=ee.type,Ht=ee.bytesPerElement,Yt=Pt===i.INT||Pt===i.UNSIGNED_INT||rt.gpuType===zl;if(rt.isInterleavedBufferAttribute){let Lt=rt.data,Zt=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,ze=rt.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let re=0;re<Z.locationSize;re++)f(Z.location+re,Lt.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let re=0;re<Z.locationSize;re++)m(Z.location+re);i.bindBuffer(i.ARRAY_BUFFER,$);for(let re=0;re<Z.locationSize;re++)A(Z.location+re,Ft/Z.locationSize,Pt,At,Zt*Ht,(ze+Ft/Z.locationSize*re)*Ht,Yt)}else{if(rt.isInstancedBufferAttribute){for(let Lt=0;Lt<Z.locationSize;Lt++)f(Z.location+Lt,rt.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<Z.locationSize;Lt++)m(Z.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Lt=0;Lt<Z.locationSize;Lt++)A(Z.location+Lt,Ft/Z.locationSize,Pt,At,Ft*Ht,Ft/Z.locationSize*Lt*Ht,Yt)}}else if(X!==void 0){let At=X[nt];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(Z.location,At);break;case 3:i.vertexAttrib3fv(Z.location,At);break;case 4:i.vertexAttrib4fv(Z.location,At);break;default:i.vertexAttrib1fv(Z.location,At)}}}}S()}function R(){F();for(let B in n){let k=n[B];for(let U in k){let G=k[U];for(let q in G){let J=G[q];for(let X in J)u(J[X].object),delete J[X];delete G[q]}}delete n[B]}}function w(B){if(n[B.id]===void 0)return;let k=n[B.id];for(let U in k){let G=k[U];for(let q in G){let J=G[q];for(let X in J)u(J[X].object),delete J[X];delete G[q]}}delete n[B.id]}function g(B){for(let k in n){let U=n[k];for(let G in U){let q=U[G];if(q[B.id]===void 0)continue;let J=q[B.id];for(let X in J)u(J[X].object),delete J[X];delete q[B.id]}}}function b(B){for(let k in n){let U=n[k],G=B.isInstancedMesh===!0?B.id:0,q=U[G];if(q!==void 0){for(let J in q){let X=q[J];for(let nt in X)u(X[nt].object),delete X[nt];delete q[J]}delete U[G],Object.keys(U).length===0&&delete n[k]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:F,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Hg(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),e.update(c,n,u))}function l(o,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==rs&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let b=g===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==wi&&g!==Xi&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=o(c);u!==c&&(ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:T,maxSamples:R,samples:w}}function Xg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,l=new we,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||n!==0||s;return s=h,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,d){let _=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,A=S*4,T=f.clippingState||null;o.value=T,T=u(_,h,A,d);for(let R=0;R!==A;++R)T[R]=e[R];f.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,d,_){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=o.value,_!==!0||m===null){let f=d+x*4,S=h.matrixWorldInverse;l.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,T=d;A!==x;++A,T+=4)a.copy(p[A]).applyMatrix4(S,l),a.normal.toArray(m,T),m[T+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ef=256,qg=3,Yg=20,Sf=256,bf=16,Zg=3,Jg=new P,$g=new _e,sa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Jg}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=o.autoClear,h=o.autoClearColor,d=o.autoClearDepth,_=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor($g));let m=new Qr(n,s,u);return m.position.copy(l),m.update(o,t),o.autoClear=p,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=_,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ef,Sc(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===ir?this._setSize(t.image.length===0?ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ec(t,!1,!1),n=Math.log2(t)-qg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kg(),this._integrationMaterial=Qg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Zg)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Sf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Kg(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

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
	`)}function Qg(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function jg(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yg}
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
	`)}function t_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ja||d===to)if(t.has(h)){let _=t.get(h).texture;return l(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let x=new co(_.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),l(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,_=d===ja||d===to,x=d===Fs||d===ir;if(_||x){let m=e.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new sa(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return _&&S&&S.height>0||x&&S&&o(S)?(n===null&&(n=new sa(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function l(h,d){return d===ja?h.mapping=Fs:d===to&&(h.mapping=ir),h}function o(h){let d=0,_=6;for(let x=0;x<_;x++)h[x]!==void 0&&d++;return d===_}function c(h){let d=h.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function e_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hi("WebGLRenderer: "+n+" extension not supported."),s}}}function n_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(_){let x=_.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function p(_){let x=_.index,m=_.attributes.position,f=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,A=m.count>=65535?Ea:Ta,T=new A(Math.ceil(S/3)*6,1),R=T.array;if(x!==null){let g=x.array;f=x.version;for(let b=0,F=0;b<S;b+=3){let C=g[b+0],B=g[b+1],k=g[b+2];R[F++]=C,R[F++]=B,R[F++]=B,R[F++]=k,R[F++]=k,R[F++]=C}}else{f=m.version;for(let g=0,b=0;g<S;g+=3){let F=g+0,C=g+1,B=g+2;R[b++]=F,R[b++]=C,R[b++]=C,R[b++]=B,R[b++]=B,R[b++]=F}}T.version=f;let w=r.get(_);w&&t.remove(w),r.set(_,T)}function h(_){let x=r.get(_);if(x){let m=_.index;m!==null&&x.version<m.version&&p(_)}else p(_);return r.get(_)}function d(){for(let _ in s){let x=s[_].deref();x!==void 0&&o(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function i_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function o(p,h){i.drawElements(n,h,r,p*a),e.update(h,n,1)}function c(p,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,p*a,d),e.update(h,n,d))}function u(p,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function s_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r_(i,t,e){let n=new WeakMap,s=new vn;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==p){let F=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let d=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],A=0;d===!0&&(A=1),_===!0&&(A=2),x===!0&&(A=3);let T=l.attributes.position.count*A,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let w=new Float32Array(T*R*4*p),g=new ba(w,T,R,p);g.type=Xi,g.needsUpdate=!0;let b=A*4;for(let C=0;C<p;C++){let B=m[C],k=f[C],U=S[C],G=T*R*4*C;for(let q=0;q<B.count;q++){let J=q*b;d===!0&&(s.fromBufferAttribute(B,q),w[G+J+0]=s.x,w[G+J+1]=s.y,w[G+J+2]=s.z,w[G+J+3]=0),_===!0&&(s.fromBufferAttribute(k,q),w[G+J+4]=s.x,w[G+J+5]=s.y,w[G+J+6]=s.z,w[G+J+7]=0),x===!0&&(s.fromBufferAttribute(U,q),w[G+J+8]=s.x,w[G+J+9]=s.y,w[G+J+10]=s.z,w[G+J+11]=U.itemSize===4?s.w:1)}}h={count:p,texture:g,size:new pt(T,R)},n.set(l,h),l.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let _=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",_),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function a_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var o_={[Ch]:"LINEAR_TONE_MAPPING",[Ih]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Qa]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function l_(i,t,e,n,s,r){let a=new Li(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new ni;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let p=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ri(u,p),d=new Ja(-1,1,1,-1,0,1),_=null,x=null,m=!1,f,S=null,A=[],T=!1,R=performance.now();this.setSize=function(w,g){a.setSize(w,g),l!==null&&l.setSize(w,g),o!==null&&o.setSize(w,g);for(let b=0;b<A.length;b++){let F=A[b];F.setSize&&F.setSize(w,g)}},this.setEffects=function(w){A=w,T=A.length>0&&A[0].isRenderPass===!0;let g=a.width,b=a.height;A.length>0&&l===null&&(l=new Li(g,b,{type:ss,depthBuffer:!1,stencilBuffer:!1}),o=new Li(g,b,{type:ss,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&A.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Ns(g,b),r===!0&&(c.format=xs,c.type=Mr)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<A.length;C++){let B=A[C];B.setSize&&B.setSize(g,b),F&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===_s&&A.length===0)return!1;if(S=g,g!==null){let b=g.width,F=g.height;(a.width!==b||a.height!==F)&&this.setSize(b,F)}return T===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=_s,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=f,m=!0;let g=performance.now(),b=(g-R)/1e3;R=g;let F=a,C=l;for(let B=0;B<A.length;B++){let k=A[B];k.enabled!==!1&&(k.render(w,C,F,b),k.needsSwap!==!1&&(F=C,C=C===l?o:l))}if(_!==w.outputColorSpace||x!==w.toneMapping){_=w.outputColorSpace,x=w.toneMapping,p.defines={},qe.getTransfer(_)===ln&&(p.defines.SRGB_TRANSFER="");let B=o_[x];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(S),w.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var wf=new yi,Tf=new Ns(1,1),Ef=new Ia(1),Af=new ba,Rf=new fl,Cf=new Ra,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ac(i,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;i.uniform2fv(this.addr,t),Zn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Yn(e,t))return;i.uniform3fv(this.addr,t),Zn(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;i.uniform4fv(this.addr,t),Zn(e,t)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),Zn(e,n)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),Zn(e,n)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),Zn(e,n)}}function g_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;i.uniform2iv(this.addr,t),Zn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;i.uniform3iv(this.addr,t),Zn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;i.uniform4iv(this.addr,t),Zn(e,t)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;i.uniform2uiv(this.addr,t),Zn(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;i.uniform3uiv(this.addr,t),Zn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;i.uniform4uiv(this.addr,t),Zn(e,t)}}function Rc(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Tf):r=wf,e.setTexture2D(t||r,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rf,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Ef):r=Cf,e.setTextureCube(t||r,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Af,s)}function R_(i){switch(i){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return M_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(i,t){i.uniform1fv(this.addr,t)}function I_(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function L_(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N_(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U_(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F_(i,t){i.uniform1iv(this.addr,t)}function O_(i,t){i.uniform2iv(this.addr,t)}function B_(i,t){i.uniform3iv(this.addr,t)}function z_(i,t){i.uniform4iv(this.addr,t)}function k_(i,t){i.uniform1uiv(this.addr,t)}function V_(i,t){i.uniform2uiv(this.addr,t)}function G_(i,t){i.uniform3uiv(this.addr,t)}function H_(i,t){i.uniform4uiv(this.addr,t)}function W_(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rc(Tf):a=wf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function X_(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rf,r[a])}function q_(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rc(Ef):a=Cf;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Y_(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Af,r[a])}function Z_(i){switch(i){case 5126:return C_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return k_;case 36294:return V_;case 36295:return G_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}var hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R_(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z_(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function lf(i,t){i.seq.push(t),i.map[t.id]=t}function J_(i,t,e){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){lf(e,c===void 0?new hu(l,i,t):new uu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new du(l),lf(e,p)),e=p}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);J_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $_=37297,K_=0;function Q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var hf=new we;function j_(i){qe._getMatrix(hf,qe.workingColorSpace,i);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(i)){case Ma:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q_(i.getShaderSource(t),l)}else return r}function tx(i,t){let e=j_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ex={[Ch]:"Linear",[Ih]:"Reinhard",[Ph]:"Cineon",[Lh]:"ACESFilmic",[Nh]:"AgX",[Qa]:"Neutral",[Dh]:"Custom"};function nx(i,t){let e=ex[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new P;function ix(){qe.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ax(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function lo(i){return i!==""}function df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(ox,lx)}function lx(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(i){return i.replace(cx,hx)}function hx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ux={[_r]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function dx(i){return ux[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fx={[ir]:"ENVMAP_MODE_REFRACTION"};function px(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mx={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Cd]:"ENVMAP_BLENDING_ADD"};function gx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mx[i.combine]||"ENVMAP_BLENDING_NONE"}function _x(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=dx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=px(e),p=gx(e),h=sx(e),d=rx(r),_=s.createProgram(),x,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(x=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?Le.tonemapping_pars_fragment:"",e.toneMapping!==_s?nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,tx("linearToOutputTexel",e.outputColorSpace),ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),a=fu(a),a=df(a,e),a=ff(a,e),l=fu(l),l=df(l,e),l=ff(l,e),a=pf(a),l=pf(l),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=f+x+a,A=f+m+l,T=cf(s,s.VERTEX_SHADER,S),R=cf(s,s.FRAGMENT_SHADER,A);s.attachShader(_,T),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(R)||"",G=B.trim(),q=k.trim(),J=U.trim(),X=!0,nt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,R);else{let Z=uf(s,T,"vertex"),rt=uf(s,R,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+Z+`
`+rt)}else G!==""?ge("WebGLProgram: Program Info Log:",G):(q===""||J==="")&&(nt=!1);nt&&(C.diagnostics={runnable:X,programLog:G,vertexShader:{log:q,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(T),s.deleteShader(R),g=new ia(s,_),b=ax(s,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,$_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=R,this}var xx=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mu(t),e.set(t,n)),n}},mu=class{constructor(t){this.id=xx++,this.code=t,this.usedTimes=0}};function vx(i){return i===sr||i===ro||i===ao}function yx(i,t,e,n,s,r){let a=new qr,l=new pu,o=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return o.add(g),g===0?"uv":`uv${g}`}function _(g,b,F,C,B,k){let U=C.fog,G=B.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=t.get(g.envMap||q,J),nt=h[g.type],Z=n.precision;g.precision!==null&&(Z=n.getMaxPrecision(g.precision),Z!==g.precision&&ge("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,At=rt!==void 0?rt.length:0,Ft=0;G.morphAttributes.position!==void 0&&(Ft=1),G.morphAttributes.normal!==void 0&&(Ft=2),G.morphAttributes.color!==void 0&&(Ft=3);let ee,$,Pt,Ht;if(nt){let Dt=ys[nt];ee=Dt.vertexShader,$=Dt.fragmentShader}else{ee=g.vertexShader,$=g.fragmentShader;let Dt=l.getVertexShaderStage(g),le=l.getFragmentShaderStage(g);l.update(g,Dt,le),Pt=Dt.id,Ht=le.id}let Yt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Zt=B.isInstancedMesh===!0,ze=B.isBatchedMesh===!0,re=!!g.map,pe=!!g.matcap,ke=!!X,it=ke&&X.isPMREMTexture===!0,St=!!g.aoMap,mt=!!g.lightMap,kt=!!g.bumpMap&&g.wireframe===!1,bt=!!g.normalMap,ye=!!g.displacementMap,Wt=!!g.emissiveMap,Re=!!g.metalnessMap,De=!!g.roughnessMap,Ye=g.anisotropy>0,O=g.clearcoat>0,nn=g.diffuseRoughness>0,Me=g.dispersion>0,sn=g.retroreflectivity>0,xt=g.iridescence>0,gn=g.sheen>0,ie=g.transmission>0,Jt=Ye&&!!g.anisotropyMap,E=O&&!!g.clearcoatMap,v=O&&!!g.clearcoatNormalMap,H=O&&!!g.clearcoatRoughnessMap,ct=nn&&!!g.diffuseRoughnessMap,K=xt&&!!g.iridescenceMap,dt=xt&&!!g.iridescenceThicknessMap,wt=gn&&!!g.sheenColorMap,j=gn&&!!g.sheenRoughnessMap,tt=!!g.specularMap,vt=!!g.specularColorMap,Nt=!!g.specularIntensityMap,L=ie&&!!g.transmissionMap,Q=ie&&!!g.thicknessMap,ot=!!g.gradientMap,gt=!!g.alphaMap,_t=g.alphaTest>0,Tt=!!g.alphaHash,ue=!!g.extensions,ht=_s;g.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let xe=it?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xt={shaderID:nt,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:$,defines:g.defines,customVertexShaderID:Pt,customFragmentShaderID:Ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:ze,batchingColor:ze&&B._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&B.instanceColor!==null,instancingMorph:Zt&&B.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:pe,envMap:ke,envMapMode:ke&&X.mapping,envMapPMREM:it,envMapMaxLod:it?xe.length-1:null,envMapSize:it?xe[0].width:null,aoMap:St,lightMap:mt,bumpMap:kt,normalMap:bt,displacementMap:ye,emissiveMap:Wt,normalMapObjectSpace:bt&&g.normalMapType===Ld,normalMapTangentSpace:bt&&g.normalMapType===Mc,packedNormalMap:bt&&g.normalMapType===Mc&&vx(g.normalMap.format),metalnessMap:Re,roughnessMap:De,anisotropy:Ye,anisotropyMap:Jt,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:nn,diffuseRoughnessMap:ct,dispersion:Me,retroreflection:sn,iridescence:xt,iridescenceMap:K,iridescenceThicknessMap:dt,sheen:gn,sheenColorMap:wt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:vt,specularIntensityMap:Nt,transmission:ie,transmissionMap:L,thicknessMap:Q,gradientMap:ot,opaque:g.transparent===!1&&g.blending===ta&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:Tt,combine:g.combine,mapUv:re&&d(g.map.channel),aoMapUv:St&&d(g.aoMap.channel),lightMapUv:mt&&d(g.lightMap.channel),bumpMapUv:kt&&d(g.bumpMap.channel),normalMapUv:bt&&d(g.normalMap.channel),displacementMapUv:ye&&d(g.displacementMap.channel),emissiveMapUv:Wt&&d(g.emissiveMap.channel),metalnessMapUv:Re&&d(g.metalnessMap.channel),roughnessMapUv:De&&d(g.roughnessMap.channel),anisotropyMapUv:Jt&&d(g.anisotropyMap.channel),clearcoatMapUv:E&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(g.sheenRoughnessMap.channel),specularMapUv:tt&&d(g.specularMap.channel),specularColorMapUv:vt&&d(g.specularColorMap.channel),specularIntensityMapUv:Nt&&d(g.specularIntensityMap.channel),transmissionMapUv:L&&d(g.transmissionMap.channel),thicknessMapUv:Q&&d(g.thicknessMap.channel),alphaMapUv:gt&&d(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(bt||Ye),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(re||gt),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&bt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Lt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&qe.getTransfer(g.map.colorSpace)===ln,decodeVideoTextureEmissive:Wt&&g.emissiveMap.isVideoTexture===!0&&qe.getTransfer(g.emissiveMap.colorSpace)===ln,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fi,flipSided:g.side===ai,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ue&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&g.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xt.vertexUv1s=o.has(1),Xt.vertexUv2s=o.has(2),Xt.vertexUv3s=o.has(3),o.clear(),Xt}function x(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)b.push(F),b.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(m(b,g),f(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let b=h[g.type],F;if(b){let C=ys[b];F=Jd.clone(C.uniforms)}else F=g.uniforms;return F}function A(g,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new _x(i,b,g,s),c.push(F),u.set(b,F)),F}function T(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function R(g){l.remove(g)}function w(){l.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:S,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:w}}function Mx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _f(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function l(h,d,_,x,m,f){let S=i[t];return S===void 0?(S={id:h.id,object:h,geometry:d,material:_,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:f},i[t]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=_,S.materialVariant=a(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=m,S.group=f),t++,S}function o(h,d,_,x,m,f,S){S.reversedDepth===!0&&(m=-m);let A=l(h,d,_,x,m,f);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(h,d,_,x,m,f){let S=l(h,d,_,x,m,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function u(h,d){e.length>1&&e.sort(h||Sx),n.length>1&&n.sort(d||gf),s.length>1&&s.sort(d||gf)}function p(){for(let h=t,d=i.length;h<d;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:p,sort:u}}function bx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _f,i.set(n,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new _e};break;case"SpotLight":e={position:new P,direction:new P,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ex=0;function Ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i){let t=new wx,e=Tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new on,a=new on;function l(c){let u=0,p=0,h=0,d=0,_=0,x=0,m=0,f=0,S=0,A=0,T=0,R=0,w=0,g=0,b=0,F=0;c.sort(Ax);for(let B=0,k=c.length;B<k;B++){let U=c[B],G=U.color,q=U.intensity,J=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===sr?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=G.r*q,p+=G.g*q,h+=G.b*q;else if(U.isSunLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,rt=e.get(U);rt.shadowIntensity=Z.intensity,rt.shadowBias=Z.bias,rt.shadowNormalBias=Z.normalBias,rt.shadowRadius=Z.radius,rt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[_]=rt,n.sunShadowMap[_]=X;let At=Z.getViewportCount();for(let Ft=0;Ft<At;Ft++)n.sunShadowMatrix[x+Ft]=Z.getMatrix(Ft),n.sunShadowCascade[x+Ft]=Z._cascadeData[Ft];x+=At,_++}n.sun[d]=nt,d++}else if(U.isDirectionalLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,rt=e.get(U);rt.shadowIntensity=Z.intensity,rt.shadowBias=Z.bias,rt.shadowNormalBias=Z.normalBias,rt.shadowRadius=Z.radius,rt.shadowMapSize=Z.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=U.shadow.matrix,R++}n.directional[m]=nt,m++}else if(U.isSpotLight){let nt=t.get(U);nt.position.setFromMatrixPosition(U.matrixWorld),nt.color.copy(G).multiplyScalar(q),nt.distance=J,nt.coneCos=Math.cos(U.angle),nt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),nt.decay=U.decay,n.spot[S]=nt;let Z=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,Z.updateMatrices(U),U.castShadow&&F++),n.spotLightMatrix[S]=Z.matrix,U.castShadow){let rt=e.get(U);rt.shadowIntensity=Z.intensity,rt.shadowBias=Z.bias,rt.shadowNormalBias=Z.normalBias,rt.shadowRadius=Z.radius,rt.shadowMapSize=Z.mapSize,n.spotShadow[S]=rt,n.spotShadowMap[S]=X,g++}S++}else if(U.isRectAreaLight){let nt=t.get(U);nt.color.copy(G).multiplyScalar(q),nt.halfWidth.set(U.width*.5,0,0),nt.halfHeight.set(0,U.height*.5,0),n.rectArea[A]=nt,A++}else if(U.isPointLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),nt.distance=U.distance,nt.decay=U.decay,U.castShadow){let Z=U.shadow,rt=e.get(U);rt.shadowIntensity=Z.intensity,rt.shadowBias=Z.bias,rt.shadowNormalBias=Z.normalBias,rt.shadowRadius=Z.radius,rt.shadowMapSize=Z.mapSize,rt.shadowCameraNear=Z.camera.near,rt.shadowCameraFar=Z.camera.far,n.pointShadow[f]=rt,n.pointShadowMap[f]=X,n.pointShadowMatrix[f]=U.shadow.matrix,w++}n.point[f]=nt,f++}else if(U.isHemisphereLight){let nt=t.get(U);nt.skyColor.copy(U.color).multiplyScalar(q),nt.groundColor.copy(U.groundColor).multiplyScalar(q),n.hemi[T]=nt,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==S||C.rectAreaLength!==A||C.hemiLength!==T||C.numSunShadows!==_||C.numDirectionalShadows!==R||C.numPointShadows!==w||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,C.sunLength=d,C.directionalLength=m,C.pointLength=f,C.spotLength=S,C.rectAreaLength=A,C.hemiLength=T,C.numSunShadows=_,C.numDirectionalShadows=R,C.numPointShadows=w,C.numSpotShadows=g,C.numSpotMaps=b,n.version=Ex++)}function o(c,u){let p=0,h=0,d=0,_=0,x=0,m=0,f=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let T=c[S];if(T.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(f),p++}else if(T.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),h++}else if(T.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),_++}else if(T.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(f),d++}else if(T.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:n}}function xf(i){let t=new Rx(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function o(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Cx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new xf(i),t.set(s,[l])):r>=a.length?(l=new xf(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
}`,Lx=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Dx=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],vf=new on,oo=new P,lu=new P;function Nx(i,t,e){let n=new $s,s=new pt,r=new pt,a=new vn,l=new bl,o=new wl,c={},u=e.maxTextureSize,p={[nr]:ai,[ai]:nr,[Fi]:Fi},h=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Ix,fragmentShader:Px}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let _=new ni;_.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ri(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let f=this.type;this.render=function(w,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===cd&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),k=i.state;k.setBlending(xr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=f!==this.type;U&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=w.length;G<q;G++){let J=w[G],X=J.shadow;if(X===void 0){ge("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let nt=X.getFrameExtents();s.multiply(nt),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,X.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===jr){if(J.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Li(s.x,s.y,{format:sr,type:ss,minFilter:xi,magFilter:xi,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Ns(s.x,s.y,Xi),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=fs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Rn,X.map.depthTexture.magFilter=Rn}else J.isPointLight?(X.map=new co(s.x),X.map.depthTexture=new Ia(s.x,is)):(X.map=new Li(s.x,s.y),X.map.depthTexture=new Ns(s.x,s.y,is)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=fs,this.type===_r?(X.map.depthTexture.compareFunction=Z?Xh:Wh,X.map.depthTexture.minFilter=xi,X.map.depthTexture.magFilter=xi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Rn,X.map.depthTexture.magFilter=Rn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let rt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,b);let At=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Ft=0;Ft<rt;Ft++){let ee=X.getCamera(Ft);if(J.isPointLight){let $=X.camera,Pt=X.matrix,Ht=J.distance||$.far;Ht!==$.far&&($.far=Ht,$.updateProjectionMatrix()),oo.setFromMatrixPosition(J.matrixWorld),$.position.copy(oo),lu.copy($.position),lu.add(Lx[Ft]),$.up.copy(Dx[Ft]),$.lookAt(lu),$.updateMatrixWorld(),Pt.makeTranslation(-oo.x,-oo.y,-oo.z),vf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(vf,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ft),i.clear();else{Ft===0&&(i.setRenderTarget(X.map),i.clear());let $=X.getViewport(Ft);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}n=X.getFrustum(Ft),T(g,b,ee,J,At,this.type)}X.isPointLightShadow!==!0&&this.type===jr&&S(X,b),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,B)};function S(w,g){let b=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Li(s.x,s.y,{format:sr,type:ss}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,b,h,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,b,d,x,null)}function A(w,g,b,F){let C=null,B=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)C=B;else if(C=b.isPointLight===!0?o:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=C.uuid,U=g.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let q=G[U];q===void 0&&(q=C.clone(),G[U]=q,g.addEventListener("dispose",R)),C=q}if(C.visible=g.visible,C.wireframe=g.wireframe,F===jr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:p[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=b}return C}function T(w,g,b,F,C,B){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===jr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let G=t.update(w),q=w.material;if(Array.isArray(q)){let J=G.groups;for(let X=0,nt=J.length;X<nt;X++){let Z=J[X],rt=q[Z.materialIndex];if(rt&&rt.visible){let At=A(w,rt,F,B);w.onBeforeShadow(i,w,g,b,G,At,Z),i.renderBufferDirect(b,null,G,At,w,Z),w.onAfterShadow(i,w,g,b,G,At,Z)}}}else if(q.visible){let J=A(w,q,F,B);w.onBeforeShadow(i,w,g,b,G,J,null),i.renderBufferDirect(b,null,G,J,w,null),w.onAfterShadow(i,w,g,b,G,J,null)}}let U=w.children;for(let G=0,q=U.length;G<q;G++)T(U[G],g,b,F,C,B)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let F=c[b],C=w.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function Ux(i,t){function e(){let L=!1,Q=new vn,ot=null,gt=new vn(0,0,0,0);return{setMask:function(_t){ot!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),ot=_t)},setLocked:function(_t){L=_t},setClear:function(_t,Tt,ue,ht,xe){xe===!0&&(_t*=ht,Tt*=ht,ue*=ht),Q.set(_t,Tt,ue,ht),gt.equals(Q)===!1&&(i.clearColor(_t,Tt,ue,ht),gt.copy(Q))},reset:function(){L=!1,ot=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,ot=null,gt=null,_t=null;return{setReversed:function(Tt){if(Q!==Tt){let ue=t.get("EXT_clip_control");Tt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),Q=Tt;let ht=_t;_t=null,this.setClear(ht)}},getReversed:function(){return Q},setTest:function(Tt){Tt?Lt(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Tt){ot!==Tt&&!L&&(i.depthMask(Tt),ot=Tt)},setFunc:function(Tt){if(Q&&(Tt=Hd[Tt]),gt!==Tt){switch(Tt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Tt}},setLocked:function(Tt){L=Tt},setClear:function(Tt){_t!==Tt&&(_t=Tt,Q&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){L=!1,ot=null,gt=null,_t=null,Q=!1}}}function s(){let L=!1,Q=null,ot=null,gt=null,_t=null,Tt=null,ue=null,ht=null,xe=null;return{setTest:function(Xt){L||(Xt?Lt(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Xt){Q!==Xt&&!L&&(i.stencilMask(Xt),Q=Xt)},setFunc:function(Xt,Dt,le){(ot!==Xt||gt!==Dt||_t!==le)&&(i.stencilFunc(Xt,Dt,le),ot=Xt,gt=Dt,_t=le)},setOp:function(Xt,Dt,le){(Tt!==Xt||ue!==Dt||ht!==le)&&(i.stencilOp(Xt,Dt,le),Tt=Xt,ue=Dt,ht=le)},setLocked:function(Xt){L=Xt},setClear:function(Xt){xe!==Xt&&(i.clearStencil(Xt),xe=Xt)},reset:function(){L=!1,Q=null,ot=null,gt=null,_t=null,Tt=null,ue=null,ht=null,xe=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,u={},p={},h={},d=new WeakMap,_=[],x=null,m=!1,f=null,S=null,A=null,T=null,R=null,w=null,g=null,b=new _e(0,0,0),F=0,C=!1,B=null,k=null,U=null,G=null,q=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,nt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=nt>=1):Z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=nt>=2);let rt=null,At={},Ft=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),$=new vn().fromArray(Ft),Pt=new vn().fromArray(ee);function Ht(L,Q,ot,gt){let _t=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(L,Tt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<ot;ue++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Q+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Tt}let Yt={};Yt[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Lt(i.DEPTH_TEST),a.setFunc(Gr),bt(!1),ye(Sh),Lt(i.CULL_FACE),mt(xr);function Lt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Zt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function ze(L,Q){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Q&&h[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),h[i.DRAW_FRAMEBUFFER]=Q,h[i.READ_FRAMEBUFFER]=Q,!0):h[L]===Q?!1:(i.bindFramebuffer(L,Q),h[L]=Q,!0)}function re(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function pe(L,Q){let ot=_,gt=!1;if(L){ot=d.get(Q),ot===void 0&&(ot=[],d.set(Q,ot));let _t=L.textures;if(ot.length!==_t.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,ue=_t.length;Tt<ue;Tt++)ot[Tt]=i.COLOR_ATTACHMENT0+Tt;ot.length=_t.length,gt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ot)}function ke(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let it={[vr]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};it[fd]=i.MIN,it[pd]=i.MAX;let St={[md]:i.ZERO,[gd]:i.ONE,[_d]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[vd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[Ah]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(L,Q,ot,gt,_t,Tt,ue,ht,xe,Xt){if(L===xr){m===!0&&(Zt(i.BLEND),m=!1);return}if(m===!1&&(Lt(i.BLEND),m=!0),L!==hd){if(L!==f||Xt!==C){if((S!==vr||R!==vr)&&(i.blendEquation(i.FUNC_ADD),S=vr,R=vr),Xt)switch(L){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",L);break}else switch(L){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",L);break}A=null,T=null,w=null,g=null,b.set(0,0,0),F=0,f=L,C=Xt}return}_t=_t||Q,Tt=Tt||ot,ue=ue||gt,(Q!==S||_t!==R)&&(i.blendEquationSeparate(it[Q],it[_t]),S=Q,R=_t),(ot!==A||gt!==T||Tt!==w||ue!==g)&&(i.blendFuncSeparate(St[ot],St[gt],St[Tt],St[ue]),A=ot,T=gt,w=Tt,g=ue),(ht.equals(b)===!1||xe!==F)&&(i.blendColor(ht.r,ht.g,ht.b,xe),b.copy(ht),F=xe),f=L,C=!1}function kt(L,Q){L.side===Fi?Zt(i.CULL_FACE):Lt(i.CULL_FACE);let ot=L.side===ai;Q&&(ot=!ot),bt(ot),L.blending===ta&&L.transparent===!1?mt(xr):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;l.setTest(gt),gt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Re(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(L){B!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),B=L)}function ye(L){L!==od?(Lt(i.CULL_FACE),L!==k&&(L===Sh?i.cullFace(i.BACK):L===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),k=L}function Wt(L){L!==U&&(X&&i.lineWidth(L),U=L)}function Re(L,Q,ot){L?(Lt(i.POLYGON_OFFSET_FILL),(G!==Q||q!==ot)&&(G=Q,q=ot,a.getReversed()&&(Q=-Q,ot=-ot),i.polygonOffset(Q,ot))):Zt(i.POLYGON_OFFSET_FILL)}function De(L){L?Lt(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Ye(L){L===void 0&&(L=i.TEXTURE0+J-1),rt!==L&&(i.activeTexture(L),rt=L)}function O(L,Q,ot){ot===void 0&&(rt===null?ot=i.TEXTURE0+J-1:ot=rt);let gt=At[ot];gt===void 0&&(gt={type:void 0,texture:void 0},At[ot]=gt),(gt.type!==L||gt.texture!==Q)&&(rt!==ot&&(i.activeTexture(ot),rt=ot),i.bindTexture(L,Q||Yt[L]),gt.type=L,gt.texture=Q)}function nn(){let L=At[rt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function sn(){try{i.compressedTexImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function xt(){try{i.texSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function gn(){try{i.texSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function ct(){try{i.texImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function K(L){return p[L]!==void 0?p[L]:i.getParameter(L)}function dt(L,Q){p[L]!==Q&&(i.pixelStorei(L,Q),p[L]=Q)}function wt(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function j(L){Pt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Pt.copy(L))}function tt(L,Q){let ot=c.get(Q);ot===void 0&&(ot=new WeakMap,c.set(Q,ot));let gt=ot.get(L);gt===void 0&&(gt=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,gt,gt),ot.set(L,gt))}function vt(L,Q,ot){let _t=c.get(Q).get(L);o[_t]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,ot),o[_t]=ot)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},rt=null,At={},h={},o={},d=new WeakMap,_=[],x=null,m=!1,f=null,S=null,A=null,T=null,R=null,w=null,g=null,b=new _e(0,0,0),F=0,C=!1,B=null,k=null,U=null,G=null,q=null,$.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Lt,disable:Zt,bindFramebuffer:ze,getBoundFramebuffer:re,drawBuffers:pe,useProgram:ke,setBlending:mt,setMaterial:kt,setFlipSided:bt,setCullFace:ye,setLineWidth:Wt,setPolygonOffset:Re,setScissorTest:De,activeTexture:Ye,bindTexture:O,unbindTexture:nn,compressedTexImage2D:Me,compressedTexImage3D:sn,texImage2D:H,texImage3D:ct,pixelStorei:dt,getParameter:K,updateUBOMapping:tt,uniformBlockBinding:vt,texStorage2D:E,texStorage3D:v,texSubImage2D:xt,texSubImage3D:gn,compressedTexSubImage2D:ie,compressedTexSubImage3D:Jt,scissor:wt,viewport:j,reset:Nt}}function Fx(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,p=new Set,h,d=new WeakMap,_=new Set,x=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,v){return m?new OffscreenCanvas(E,v):Sa("canvas")}function S(E,v,H){let ct=1,K=Jt(E);if((K.width>H||K.height>H)&&(ct=H/Math.max(K.width,K.height)),ct<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let dt=Math.floor(ct*K.width),wt=Math.floor(ct*K.height);h===void 0&&(h=f(dt,wt));let j=v?f(dt,wt):h;return j.width=dt,j.height=wt,j.getContext("2d").drawImage(E,0,0,dt,wt),ge("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+dt+"x"+wt+")."),j}else return"data"in E&&ge("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function A(E){return E.type===Xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,v,H,ct,K,dt=!1){if(E!==null){if(i[E]!==void 0)return i[E];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let wt;ct&&(wt=t.get("EXT_texture_norm16"),wt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&wt&&(j=wt.R16_EXT),H===i.SHORT&&wt&&(j=wt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),v===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&wt&&(j=wt.RG16_EXT),H===i.SHORT&&wt&&(j=wt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(H===i.UNSIGNED_SHORT&&wt&&(j=wt.RGB16_EXT),H===i.SHORT&&wt&&(j=wt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let tt=dt?Ma:qe.getTransfer(K);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=tt===ln?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&wt&&(j=wt.RGBA16_EXT),H===i.SHORT&&wt&&(j=wt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(E,v){let H;return E?v===null||v===is||v===Mr?H=i.DEPTH24_STENCIL8:v===Xi?H=i.DEPTH32F_STENCIL8:v===ea&&(H=i.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===is||v===Mr?H=i.DEPTH_COMPONENT24:v===Xi?H=i.DEPTH_COMPONENT32F:v===ea&&(H=i.DEPTH_COMPONENT16),H}function b(E,v){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Rn&&E.minFilter!==xi?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function F(E){let v=new WeakRef(E);n.get(E).__ref=v,_.add(v),x.register(E,v,v)}function C(E){let v=n.get(E).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function B(E){U(E.target)}function k(E){G(E.target)}function U(E){E.removeEventListener("dispose",B),C(E),J(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&p.delete(E)}function G(E){E.removeEventListener("dispose",k),C(E),nt(E)}function q(){for(let E of _){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):U(v))}_.clear(),p.clear()}function J(E){let v=n.get(E);if(v.__webglInit===void 0)return;let H=E.source,ct=d.get(H);if(ct){let K=ct[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&X(E),Object.keys(ct).length===0&&d.delete(H)}n.remove(E)}function X(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let H=E.source,ct=d.get(H);delete ct[v.__cacheKey],a.memory.textures--}function nt(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&U(H),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let dt=0;dt<v.__webglFramebuffer[K].length;dt++)i.deleteFramebuffer(v.__webglFramebuffer[K][dt]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ct=E.textures;for(let K=0,dt=ct.length;K<dt;K++){let wt=n.get(ct[K]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(ct[K])}n.remove(E)}let Z=0;function rt(){Z=0}function At(){return Z}function Ft(E){Z=E}function ee(){let E=Z;return E>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,E}function $(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Pt(E,v){let H=n.get(E);if(E.isVideoTexture&&gn(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let ct=E.image;if(ct===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(H,E,v);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function Ht(E,v){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){mt(H,E,v);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function Yt(E,v){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){mt(H,E,v);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function Lt(E,v){let H=n.get(E);if(E.version>0&&H.__version!==E.version){kt(H,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}let Zt={[ol]:i.REPEAT,[ds]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},ze={[Rn]:i.NEAREST,[Bl]:i.NEAREST_MIPMAP_NEAREST,[Fh]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[Id]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},re={[Nd]:i.NEVER,[qh]:i.ALWAYS,[Ud]:i.LESS,[Wh]:i.LEQUAL,[Fd]:i.EQUAL,[Xh]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function pe(E,v){let H=v.magFilter,ct=v.minFilter;if(v.type===Xi&&v.format!==fs&&v.format!==xs&&t.has("OES_texture_float_linear")===!1&&((H!==Rn||ct!==Rn&&ct!==Bl)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Rn,ct=ct!==Rn&&ct!==xi&&v.mipmaps.length>0?Bl:Rn),i.texParameteri(E,i.TEXTURE_WRAP_S,Zt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Zt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Zt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ze[H]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ze[ct]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,re[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Rn||v.minFilter!==Fh&&v.minFilter!==yr||v.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ke(E,v){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",B),F(v));let ct=v.source,K=d.get(ct);K===void 0&&(K={},d.set(ct,K));let dt=$(v);if(dt!==E.__cacheKey){K[dt]===void 0&&(K[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),K[dt].usedTimes++;let wt=K[E.__cacheKey];wt!==void 0&&(K[E.__cacheKey].usedTimes--,wt.usedTimes===0&&X(v)),E.__cacheKey=dt,E.__webglTexture=K[dt].texture}return H}function it(E,v,H){return Math.floor(Math.floor(E/H)/v)}function St(E,v,H,ct){let dt=E.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,H,ct,v.data);else{dt.sort((Nt,L)=>Nt.start-L.start);let wt=0;for(let Nt=1;Nt<dt.length;Nt++){let L=dt[wt],Q=dt[Nt],ot=L.start+L.count,gt=it(Q.start,v.width,4),_t=it(L.start,v.width,4);Q.start<=ot+1&&gt===_t&&it(Q.start+Q.count-1,v.width,4)===gt?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++wt,dt[wt]=Q)}dt.length=wt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Nt=0,L=dt.length;Nt<L;Nt++){let Q=dt[Nt],ot=Math.floor(Q.start/4),gt=Math.ceil(Q.count/4),_t=ot%v.width,Tt=Math.floor(ot/v.width),ue=gt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Tt,ue,ht,H,ct,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function mt(E,v,H){let ct=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ct=i.TEXTURE_3D);let K=ke(E,v),dt=v.source;e.bindTexture(ct,E.__webglTexture,i.TEXTURE0+H);let wt=n.get(dt);if(dt.version!==wt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let ht=qe.getPrimaries(qe.workingColorSpace),xe=v.colorSpace===Os?null:qe.getPrimaries(v.colorSpace),Xt=v.colorSpace===Os||ht===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let tt=S(v.image,!1,s.maxTextureSize);tt=ie(v,tt);let vt=r.convert(v.format,v.colorSpace),Nt=r.convert(v.type),L=w(v.internalFormat,vt,Nt,v.normalized,v.colorSpace,v.isVideoTexture);pe(ct,v);let Q,ot=v.mipmaps,gt=v.isVideoTexture!==!0,_t=wt.__version===void 0||K===!0,Tt=dt.dataReady,ue=b(v,tt);if(v.isDepthTexture)L=g(v.format===xs,v.type),_t&&(gt?e.texStorage2D(i.TEXTURE_2D,1,L,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,vt,Nt,null));else if(v.isDataTexture)if(ot.length>0){gt&&_t&&e.texStorage2D(i.TEXTURE_2D,ue,L,ot[0].width,ot[0].height);for(let ht=0,xe=ot.length;ht<xe;ht++)Q=ot[ht],gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,vt,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,ht,L,Q.width,Q.height,0,vt,Nt,Q.data);v.generateMipmaps=!1}else gt?(_t&&e.texStorage2D(i.TEXTURE_2D,ue,L,tt.width,tt.height),Tt&&St(v,tt,vt,Nt)):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,vt,Nt,tt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){gt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,L,ot[0].width,ot[0].height,tt.depth);for(let ht=0,xe=ot.length;ht<xe;ht++)if(Q=ot[ht],v.format!==rs)if(vt!==null)if(gt){if(Tt)if(v.layerUpdates.size>0){let Xt=eu(Q.width,Q.height,v.format,v.type);for(let Dt of v.layerUpdates){let le=Q.data.subarray(Dt*Xt/Q.data.BYTES_PER_ELEMENT,(Dt+1)*Xt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Dt,Q.width,Q.height,1,vt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,tt.depth,vt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,L,Q.width,Q.height,tt.depth,0,Q.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,tt.depth,vt,Nt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,L,Q.width,Q.height,tt.depth,0,vt,Nt,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{gt&&_t&&e.texStorage2D(i.TEXTURE_2D,ue,L,ot[0].width,ot[0].height);for(let ht=0,xe=ot.length;ht<xe;ht++)Q=ot[ht],v.format!==rs?vt!==null?gt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,L,Q.width,Q.height,0,Q.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,vt,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,ht,L,Q.width,Q.height,0,vt,Nt,Q.data)}else if(v.isDataArrayTexture)if(gt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,L,tt.width,tt.height,tt.depth),Tt)if(v.layerUpdates.size>0){let ht=eu(tt.width,tt.height,v.format,v.type);for(let xe of v.layerUpdates){let Xt=tt.data.subarray(xe*ht/tt.data.BYTES_PER_ELEMENT,(xe+1)*ht/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,tt.width,tt.height,1,vt,Nt,Xt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Nt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,tt.width,tt.height,tt.depth,0,vt,Nt,tt.data);else if(v.isData3DTexture)gt?(_t&&e.texStorage3D(i.TEXTURE_3D,ue,L,tt.width,tt.height,tt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Nt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,L,tt.width,tt.height,tt.depth,0,vt,Nt,tt.data);else if(v.isFramebufferTexture){if(_t)if(gt)e.texStorage2D(i.TEXTURE_2D,ue,L,tt.width,tt.height);else{let ht=tt.width,xe=tt.height;for(let Xt=0;Xt<ue;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,L,ht,xe,0,vt,Nt,null),ht>>=1,xe>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ht){ht.appendChild(tt),p.add(v),ht.onpaint=le=>{let Tn=le.changedElements;for(let Vn of p)Tn.includes(Vn.image)&&(Vn.needsUpdate=!0)},ht.requestPaint();return}let xe;try{xe=ht.getElementImageDefaultSize(tt)}catch(le){if(le.name!=="InvalidStateError")throw le;ht.requestPaint();return}let Xt=Math.ceil(xe.width),Dt=Math.ceil(xe.height);if(Xt===0||Dt===0)return;(_t||E.__width!==Xt||E.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Xt,E.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Xt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(gt&&_t){let ht=Jt(ot[0]);e.texStorage2D(i.TEXTURE_2D,ue,L,ht.width,ht.height)}for(let ht=0,xe=ot.length;ht<xe;ht++)Q=ot[ht],gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,vt,Nt,Q):e.texImage2D(i.TEXTURE_2D,ht,L,vt,Nt,Q);v.generateMipmaps=!1}else if(gt){if(_t){let ht=Jt(tt);e.texStorage2D(i.TEXTURE_2D,ue,L,ht.width,ht.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Nt,tt)}else e.texImage2D(i.TEXTURE_2D,0,L,vt,Nt,tt);A(v)&&v.mipmapsAutoUpdate===!0&&T(ct),wt.__version=dt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function kt(E,v,H){if(v.image.length!==6)return;let ct=ke(E,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let dt=n.get(K);if(K.version!==dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+H);let wt=qe.getPrimaries(qe.workingColorSpace),j=v.colorSpace===Os?null:qe.getPrimaries(v.colorSpace),tt=v.colorSpace===Os||wt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let vt=v.isCompressedTexture||v.image[0].isCompressedTexture,Nt=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Dt=0;Dt<6;Dt++)!vt&&!Nt?L[Dt]=S(v.image[Dt],!0,s.maxCubemapSize):L[Dt]=Nt?v.image[Dt].image:v.image[Dt],L[Dt]=ie(v,L[Dt]);let Q=L[0],ot=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),_t=w(v.internalFormat,ot,gt,v.normalized,v.colorSpace),Tt=v.isVideoTexture!==!0,ue=dt.__version===void 0||ct===!0,ht=K.dataReady,xe=b(v,Q);pe(i.TEXTURE_CUBE_MAP,v);let Xt;if(v.isDepthTexture){if(_t=g(v.format===xs,v.type),ue)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,Q.width,Q.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,_t,Q.width,Q.height,0,ot,gt,null)}else if(vt){Tt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,_t,Q.width,Q.height);for(let Dt=0;Dt<6;Dt++){Xt=L[Dt].mipmaps;for(let le=0;le<Xt.length;le++){let Tn=Xt[le];v.format!==rs?ot!==null?Tt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,0,0,Tn.width,Tn.height,ot,Tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,_t,Tn.width,Tn.height,0,Tn.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,0,0,Tn.width,Tn.height,ot,gt,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,_t,Tn.width,Tn.height,0,ot,gt,Tn.data)}}}else{if(Xt=v.mipmaps,Tt&&ue){Xt.length>0&&xe++;let Dt=Jt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,_t,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Nt){Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,L[Dt].width,L[Dt].height,ot,gt,L[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,_t,L[Dt].width,L[Dt].height,0,ot,gt,L[Dt].data);for(let le=0;le<Xt.length;le++){let Vn=Xt[le].image[Dt].image;Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,0,0,Vn.width,Vn.height,ot,gt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,_t,Vn.width,Vn.height,0,ot,gt,Vn.data)}}else{Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ot,gt,L[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,_t,ot,gt,L[Dt]);for(let le=0;le<Xt.length;le++){let Tn=Xt[le];Tt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,0,0,ot,gt,Tn.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,_t,ot,gt,Tn.image[Dt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),dt.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function bt(E,v,H,ct,K,dt){let wt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),tt=w(H.internalFormat,wt,j,H.normalized,H.colorSpace),vt=n.get(v),Nt=n.get(H);if(Nt.__renderTarget=v,!vt.__hasExternalTextures){let L=Math.max(1,v.width>>dt),Q=Math.max(1,v.height>>dt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,dt,tt,L,Q,v.depth,0,wt,j,null):e.texImage2D(K,dt,tt,L,Q,0,wt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),xt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,Nt.__webglTexture,0,sn(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,Nt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(E,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let ct=v.depthTexture,K=ct&&ct.isDepthTexture?ct.type:null,dt=g(v.stencilBuffer,K),wt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,sn(v),dt,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,sn(v),dt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,dt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,E)}else{let ct=v.textures;for(let K=0;K<ct.length;K++){let dt=ct[K],wt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),tt=w(dt.internalFormat,wt,j,dt.normalized,dt.colorSpace);xt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,sn(v),tt,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,sn(v),tt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,tt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(E,v,H){let ct=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(v.depthTexture);K.__renderTarget=v;let dt=ct?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||dt.width!==v.width||dt.height!==v.height)&&(dt.width=v.width,dt.height=v.height,v.depthTexture.needsUpdate=!0),ct?Lt(v.depthTexture,0):Pt(v.depthTexture,0);let wt=K.__webglTexture,j=sn(v),tt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,vt=v.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===fs)xt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,wt,0);else if(v.depthTexture.format===xs)xt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(E){let v=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ct=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ct){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ct.removeEventListener("dispose",K)};ct.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=ct}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let ct=0;ct<6;ct++)Wt(v.__webglFramebuffer[ct],E,ct);else E.texture.mipmaps.length>0?Wt(v.__webglFramebuffer[0],E,0):Wt(v.__webglFramebuffer,E,0);else if(H){v.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ct]),v.__webglDepthbuffer[ct]===void 0)v.__webglDepthbuffer[ct]=i.createRenderbuffer(),ye(v.__webglDepthbuffer[ct],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,dt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ye(v.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(E,v,H){let ct=n.get(E);v!==void 0&&bt(ct.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Re(E)}function Ye(E){let v=E.texture,H=n.get(E),ct=n.get(v);E.addEventListener("dispose",k),F(E);let K=E.textures,dt=E.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=v.version,a.memory.textures++),dt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let tt=0;tt<v.mipmaps.length;tt++)H.__webglFramebuffer[j][tt]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(wt)for(let j=0,tt=K.length;j<tt;j++){let vt=n.get(K[j]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&xt(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let tt=K[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let vt=r.convert(tt.format,tt.colorSpace),Nt=r.convert(tt.type),L=w(tt.internalFormat,vt,Nt,tt.normalized,tt.colorSpace,E.isXRRenderTarget===!0),Q=sn(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),pe(i.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)bt(H.__webglFramebuffer[j][tt],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else bt(H.__webglFramebuffer[j],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let j=0,tt=K.length;j<tt;j++){let vt=K[j],Nt=n.get(vt),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Nt.__webglTexture),pe(L,vt),bt(H.__webglFramebuffer,E,vt,i.COLOR_ATTACHMENT0+j,L,0),A(vt)&&T(L)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ct.__webglTexture),pe(j,v),v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)bt(H.__webglFramebuffer[tt],E,v,i.COLOR_ATTACHMENT0,j,tt);else bt(H.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,j,0);A(v)?T(j):v.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Re(E)}function O(E){let v=E.textures;for(let H=0,ct=v.length;H<ct;H++){let K=v[H];if(A(K)&&K.mipmapsAutoUpdate===!0){let dt=R(E),wt=n.get(K).__webglTexture;e.bindTexture(dt,wt),T(dt),e.unbindTexture()}}}let nn=[];function Me(E){if(E.samples>0){if(xt(E)===!1){let v=E.textures,H=E.width,ct=E.height,K=i.COLOR_BUFFER_BIT,dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(E),j=v.length>1;if(j)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let Nt=n.get(v[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,H,ct,0,0,H,ct,K,i.NEAREST),o===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&nn.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let Nt=n.get(v[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function sn(E){return Math.min(s.maxSamples,E.samples)}function xt(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function gn(E){let v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function ie(E,v){let H=E.colorSpace,ct=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==ya&&H!==Os&&(qe.getTransfer(H)===ln?(ct!==rs||K!==wi)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",H)),v}function Jt(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=rt,this.getTextureUnits=At,this.setTextureUnits=Ft,this.setTexture2D=Pt,this.setTexture2DArray=Ht,this.setTexture3D=Yt,this.setTextureCube=Lt,this.rebindTextures=De,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=xt,this.dispose=q}function Ox(i,t){function e(n,s=Os){let r,a=qe.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Xi)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===rs)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===Hh)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(a===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===ro||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===$l)return a===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return a===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===ao||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gs({vertexShader:Bx,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ri(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends ps{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,p=null,h=null,d=null,_=null,x=typeof XRWebGLBinding!="undefined",m=new gu,f={},S=e.getContextAttributes(),A=null,T=null,R=[],w=[],g=new pt,b=null,F=null,C=new _i;C.viewport=new vn;let B=new _i;B.viewport=new vn;let k=[C,B],U=new Fl,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Pt=R[$];return Pt===void 0&&(Pt=new Yr,R[$]=Pt),Pt.getTargetRaySpace()},this.getControllerGrip=function($){let Pt=R[$];return Pt===void 0&&(Pt=new Yr,R[$]=Pt),Pt.getGripSpace()},this.getHand=function($){let Pt=R[$];return Pt===void 0&&(Pt=new Yr,R[$]=Pt),Pt.getHandSpace()};function J($){let Pt=w.indexOf($.inputSource);if(Pt===-1)return;let Ht=R[Pt];Ht!==void 0&&(Ht.update($.inputSource,$.frame,c||a),Ht.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",nt);for(let $=0;$<R.length;$++){let Pt=w[$];Pt!==null&&(w[$]=null,R[$].disconnect(Pt))}G=null,q=null,m.reset();for(let $ in f)delete f[$];if(t.setRenderTarget(A),d=null,h=null,p=null,s=null,T=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",nt),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Yt=null,Lt=null;S.depth&&(Lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=S.stencil?xs:fs,Yt=S.stencil?Mr:is);let Zt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new Li(h.textureWidth,h.textureHeight,{format:rs,type:wi,depthTexture:new Ns(h.textureWidth,h.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ht={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Li(d.framebufferWidth,d.framebufferHeight,{format:rs,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let Pt=0;Pt<$.removed.length;Pt++){let Ht=$.removed[Pt],Yt=w.indexOf(Ht);Yt>=0&&(w[Yt]=null,R[Yt].disconnect(Ht))}for(let Pt=0;Pt<$.added.length;Pt++){let Ht=$.added[Pt],Yt=w.indexOf(Ht);if(Yt===-1){for(let Zt=0;Zt<R.length;Zt++)if(Zt>=w.length){w.push(Ht),Yt=Zt;break}else if(w[Zt]===null){w[Zt]=Ht,Yt=Zt;break}if(Yt===-1)break}let Lt=R[Yt];Lt&&Lt.connect(Ht)}}function Z($,Pt){Pt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Pt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Pt=$.near,Ht=$.far;m.texture!==null&&(m.depthNear>0&&(Pt=m.depthNear),m.depthFar>0&&(Ht=m.depthFar)),U.near=B.near=C.near=Pt,U.far=B.far=C.far=Ht,(G!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,q=U.far),U.layers.mask=$.layers.mask|6,C.layers.mask=U.layers.mask&-5,B.layers.mask=U.layers.mask&-3;let Yt=$.parent,Lt=U.cameras;Z(U,Yt);for(let Zt=0;Zt<Lt.length;Zt++)Z(Lt[Zt],Yt);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),rt($,U,Yt)};function rt($,Pt,Ht){Ht===null?$.matrix.copy(Pt.matrixWorld):($.matrix.copy(Ht.matrixWorld),$.matrix.invert(),$.matrix.multiply(Pt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Pt.projectionMatrix),$.projectionMatrixInverse.copy(Pt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=hl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function($){o=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return f[$]};let At=null;function Ft($,Pt){if(u=Pt.getViewerPose(c||a),_=Pt,u!==null){let Ht=u.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let Yt=!1;Ht.length!==U.cameras.length&&(U.cameras.length=0,Yt=!0);for(let re=0;re<Ht.length;re++){let pe=Ht[re],ke=null;if(d!==null)ke=d.getViewport(pe);else{let St=p.getViewSubImage(h,pe);ke=St.viewport,re===0&&(t.setRenderTargetTextures(T,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(T))}let it=k[re];it===void 0&&(it=new _i,it.layers.enable(re),it.viewport=new vn,k[re]=it),it.matrix.fromArray(pe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(pe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ke.x,ke.y,ke.width,ke.height),re===0&&(U.matrix.copy(it.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Yt===!0&&U.cameras.push(it)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let re=p.getDepthInformation(Ht[0]);re&&re.isValid&&re.texture&&m.init(re,s.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let re=0;re<Ht.length;re++){let pe=Ht[re].camera;if(pe){let ke=f[pe];ke||(ke=new Pa,f[pe]=ke);let it=p.getCameraImage(pe);ke.sourceTexture=it}}}}for(let Ht=0;Ht<R.length;Ht++){let Yt=w[Ht],Lt=R[Ht];Yt!==null&&Lt!==void 0&&Lt.update(Yt,Pt,c||a)}At&&At($,Pt),Pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pt}),_=null}let ee=new yf;ee.setAnimationLoop(Ft),this.setAnimationLoop=function($){At=$},this.dispose=function(){}}},kx=new on,If=new we;If.set(-1,0,0,0,1,0,0,0,1);function Vx(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Qh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,A,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&d(m,f,T)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,S,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ai&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ai&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=t.get(f),A=S.envMap,T=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(If),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,S,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=A*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ai&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gx(i,t,e,n){let s={},r={};function a(S,A){let T=A.program;n.uniformBlockBinding(S,T,s[S.id])}function l(S,A){let T=s[S.id];T===void 0&&(_(S),T=o(S),s[S.id]=T,S.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(S,R);let w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function o(S){let A=i.createBuffer(),T=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],T=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,g=T.length;w<g;w++){let b=T[w];if(Array.isArray(b))for(let F=0,C=b.length;F<C;F++)u(b[F],w,F,R);else u(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,A,T,R){if(h(S,A,T,R)===!0){let w=S.__offset,g=S.value;if(Array.isArray(g)){let b=0;for(let F=0;F<g.length;F++){let C=g[F],B=x(C,!0);p(C,S.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function p(S,A,T){typeof S=="number"||typeof S=="boolean"?A[T]=S:S.isMatrix3?(A[T]=S.elements[0],A[T+1]=S.elements[1],A[T+2]=S.elements[2],A[T+3]=0,A[T+4]=S.elements[3],A[T+5]=S.elements[4],A[T+6]=S.elements[5],A[T+7]=0,A[T+8]=S.elements[6],A[T+9]=S.elements[7],A[T+10]=S.elements[8],A[T+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-T),T):S.toArray(A,T)}function h(S,A,T,R){let w=S.value,g=A+"_"+T;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let b=R[g],F=!1;for(let C=0;C<w.length;C++)d(w[C],b,C)===!0&&(F=!0);return F}return d(w,R,g)}function d(S,A,T){if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:ArrayBuffer.isView(S)?A[T]=S.slice():A[T]=S.clone(),!0;{let R=A[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function _(S){let A=S.uniforms,T=0,R=16;for(let g=0,b=A.length;g<b;g++){let F=Array.isArray(A[g])?A[g]:[A[g]];for(let C=0,B=F.length;C<B;C++){let k=F[C],U=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(A[g])||Array.isArray(k.value),q=T;for(let X=0,nt=U.length;X<nt;X++){let Z=U[X],rt=x(Z,G),At=T%R,Ft=At%rt.boundary,ee=At+Ft;T+=Ft,ee!==0&&R-ee<rt.storage&&(T+=R-ee),X===0&&(q=T),T+=rt.storage}let J=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new J((T-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let w=T%R;return w>0&&(T+=R-w),S.__size=T,S.__cache={},this}function x(S,A){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){let A=S.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:f}}var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;function Wx(){return vs===null&&(vs=new pl(Hx,16,16,sr,ss),vs.name="DFG_LUT",vs.minFilter=xi,vs.magFilter=xi,vs.wrapS=ds,vs.wrapT=ds,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var ho=class{constructor(t={}){let{canvas:e=kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=wi}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=d,m=new Set([Wl,Hl,Gl]),f=new Set([wi,is,ea,Mr,kl,Vl]),S=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,g=[],b=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,k=null,U=null,G=null,q=null;this._outputColorSpace=Ii;let J=0,X=0,nt=null,Z=-1,rt=null,At=new vn,Ft=new vn,ee=null,$=new _e(0),Pt=0,Ht=e.width,Yt=e.height,Lt=1,Zt=null,ze=null,re=new vn(0,0,Ht,Yt),pe=new vn(0,0,Ht,Yt),ke=!1,it=new $s,St=new ml,mt=!1,kt=!1,bt=new on,ye=new P,Wt=new vn,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Ye(){return nt===null?Lt:1}let O=n;function nn(y,N){return e.getContext(y,N)}let Me,sn,xt,gn,ie,Jt,E,v,H,ct,K,dt,wt,j,tt,vt,Nt,L,Q,ot,gt,_t,Tt;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),O===null){let N="webgl2";if(O=nn(N,y),O===null)throw nn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(y){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),fe("WebGLRenderer: "+y.message),y}function ue(){Me=new e_(O),Me.init(),gt=new Ox(O,Me),sn=new Wg(O,Me,t,gt),xt=new Ux(O,Me),sn.reversedDepthBuffer&&h&&xt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),G=O.createFramebuffer(),q=O.createFramebuffer(),gn=new s_(O),ie=new Mx,Jt=new Fx(O,Me,xt,ie,sn,gt,gn),E=new t_(C),v=new im(O),_t=new Gg(O,v),H=new n_(O,v,gn,_t),ct=new a_(O,H,v,_t,gn),L=new r_(O,sn,Jt),tt=new Xg(ie),K=new yx(C,E,Me,sn,_t,tt),dt=new Vx(C,ie),wt=new bx,j=new Cx(Me),Nt=new Vg(C,E,xt,ct,_,o),vt=new Nx(C,ct,sn),Tt=new Gx(O,gn,sn,xt),Q=new Hg(O,Me,gn),ot=new i_(O,Me,gn),gn.programs=K.programs,C.capabilities=sn,C.extensions=Me,C.properties=ie,C.renderLists=wt,C.shadowMap=vt,C.state=xt,C.info=gn}x!==wi&&(F=new l_(x,e.width,e.height,l,s,r));let ht=new _u(C,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=Me.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Me.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(y){y===void 0||y===Lt||(Lt=y,this.setSize(Ht,Yt,!1))},this.getSize=function(y){return y.set(Ht,Yt)},this.setSize=function(y,N,Y=!0){if(ht.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=y,Yt=N,e.width=Math.floor(y*Lt),e.height=Math.floor(N*Lt),Y===!0&&(e.style.width=y+"px",e.style.height=N+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Ht*Lt,Yt*Lt).floor()},this.setDrawingBufferSize=function(y,N,Y){Ht=y,Yt=N,Lt=Y,e.width=Math.floor(y*Y),e.height=Math.floor(N*Y),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(x===wi){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(At)},this.getViewport=function(y){return y.copy(re)},this.setViewport=function(y,N,Y,V){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,N,Y,V),xt.viewport(At.copy(re).multiplyScalar(Ye()).round())},this.getScissor=function(y){return y.copy(pe)},this.setScissor=function(y,N,Y,V){y.isVector4?pe.set(y.x,y.y,y.z,y.w):pe.set(y,N,Y,V),xt.scissor(Ft.copy(pe).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(y){xt.setScissorTest(ke=y)},this.setOpaqueSort=function(y){Zt=y},this.setTransparentSort=function(y){ze=y},this.getClearColor=function(y){return y.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,Y=!0){let V=0;if(y){let W=!1;if(nt!==null){let ft=nt.texture.format;W=m.has(ft)}if(W){let ft=nt.texture.type,Vt=f.has(ft),Rt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Qt=Rt.r,ce=Rt.g,Ne=Rt.b;Vt?(S[0]=Qt,S[1]=ce,S[2]=Ne,S[3]=Ct,O.clearBufferuiv(O.COLOR,0,S)):(A[0]=Qt,A[1]=ce,A[2]=Ne,A[3]=Ct,O.clearBufferiv(O.COLOR,0,A))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),F!==null&&F.dispose(),Nt.dispose(),wt.dispose(),j.dispose(),Jt.dispose(),ie.dispose(),E.dispose(),ct.dispose(),H.dispose(),_t.dispose(),Tt.dispose(),K.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ji),ht.removeEventListener("sessionend",Ms),as.stop()};function xe(y){y.preventDefault(),Jh("WebGLRenderer: Context Lost."),B=!0}function Xt(){Jh("WebGLRenderer: Context Restored."),B=!1;let y=gn.autoReset,N=vt.enabled,Y=vt.autoUpdate,V=vt.needsUpdate,W=vt.type;ue(),gn.autoReset=y,vt.enabled=N,vt.autoUpdate=Y,vt.needsUpdate=V,vt.type=W}function Dt(y){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function le(y){let N=y.target;N.removeEventListener("dispose",le),Tn(N)}function Tn(y){Vn(y),ie.remove(y)}function Vn(y){let N=ie.get(y).programs;N!==void 0&&(N.forEach(function(Y){K.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,Y,V,W,ft){N===null&&(N=Re);let Vt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Rt=yo(y,N,Y,V,W);xt.setMaterial(V,Vt);let Ct=Y.index,Qt=1;if(V.wireframe===!0){if(Ct=H.getWireframeAttribute(Y),Ct===void 0)return;Qt=2}let ce=Y.drawRange,Ne=Y.attributes.position,Ot=ce.start*Qt,Se=(ce.start+ce.count)*Qt;ft!==null&&(Ot=Math.max(Ot,ft.start*Qt),Se=Math.min(Se,(ft.start+ft.count)*Qt)),Ct!==null?(Ot=Math.max(Ot,0),Se=Math.min(Se,Ct.count)):Ne!=null&&(Ot=Math.max(Ot,0),Se=Math.min(Se,Ne.count));let yn=Se-Ot;if(yn<0||yn===1/0)return;_t.setup(W,V,Rt,Y,Ct);let Gt,Ue=Q;if(Ct!==null&&(Gt=v.get(Ct),Ue=ot,Ue.setIndex(Gt)),W.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*Ye()),Ue.setMode(O.LINES)):Ue.setMode(O.TRIANGLES);else if(W.isLine){let fn=V.linewidth;fn===void 0&&(fn=1),xt.setLineWidth(fn*Ye()),W.isLineSegments?Ue.setMode(O.LINES):W.isLineLoop?Ue.setMode(O.LINE_LOOP):Ue.setMode(O.LINE_STRIP)}else W.isPoints?Ue.setMode(O.POINTS):W.isSprite&&Ue.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Ue.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let fn=W._multiDrawStarts,zt=W._multiDrawCounts,Gn=W._multiDrawCount,Ve=Ct?v.get(Ct).bytesPerElement:1,oi=ie.get(V).currentProgram.getUniforms();for(let Un=0;Un<Gn;Un++)oi.setValue(O,"_gl_DrawID",Un),Ue.render(fn[Un]/Ve,zt[Un])}else if(W.isInstancedMesh)Ue.renderInstances(Ot,yn,W.count);else if(Y.isInstancedBufferGeometry){let fn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,zt=Math.min(Y.instanceCount,fn);Ue.renderInstances(Ot,yn,zt)}else Ue.render(Ot,yn)};function rr(y,N,Y,V){k!==null&&y.isNodeMaterial&&k.setObject(V,y),mt===!0&&tt.setState(y,Y,!1),y.transparent===!0&&y.side===Fi&&y.forceSinglePass===!1?(y.side=ai,y.needsUpdate=!0,Ss(y,N,V),y.side=nr,y.needsUpdate=!0,Ss(y,N,V),y.side=Fi):Ss(y,N,V)}this.compile=function(y,N,Y=null){Y===null&&(Y=y),k!==null&&k.renderStart(y,N,Y),w=j.get(Y),w.init(N),b.push(w),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),y!==Y&&y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),kt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,kt),mt===!0&&tt.setGlobalState(this.clippingPlanes,N),k!==null&&vt.render(w.state.shadowsArray,Y,N);let V=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let Vt=0;Vt<ft.length;Vt++){let Rt=ft[Vt];rr(Rt,Y,N,W),V.add(Rt)}else rr(ft,Y,N,W),V.add(ft)}),w=b.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(y,N,Y=null){let V=this.compile(y,N,Y);return new Promise(W=>{function ft(){if(V.forEach(function(Vt){let Ct=ie.get(Vt).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(Vt)}),V.size===0){W(y);return}setTimeout(ft,10)}Me.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ii=null;function ar(y){ii&&ii(y)}function Ji(){as.stop()}function Ms(){as.start()}let as=new yf;as.setAnimationLoop(ar),typeof self!="undefined"&&as.setContext(self),this.setAnimationLoop=function(y){ii=y,ht.setAnimationLoop(y),y===null?as.stop():as.start()},ht.addEventListener("sessionstart",Ji),ht.addEventListener("sessionend",Ms),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(y,N);let Y=ht.enabled===!0&&ht.isPresenting===!0,V=F!==null&&(nt===null||Y)&&F.begin(C,nt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(N),N=ht.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,N,nt),w=j.get(y,b.length),w.init(N),w.state.textureUnits=Jt.getTextureUnits(),b.push(w),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?St.setFromArrayCamera(N):it.setFromProjectionMatrix(bt,Gi,N.reversedDepth),kt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,kt),R=wt.get(y,g.length),R.init(),g.push(R),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Vt=C.xr.getDepthSensingMesh();Vt!==null&&or(Vt,N,-1/0,C.sortObjects)}or(y,N,0,C.sortObjects),R.finish(),k!==null&&k.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(Zt,ze),De=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,De&&Nt.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),mt===!0&&tt.beginShadows();let W=w.state.shadowsArray;if(vt.render(W,y,N),mt===!0&&tt.endShadows(),(V&&F.hasRenderPass())===!1){let Vt=R.opaque,Rt=R.transmissive;if(w.setupLights(),N.isArrayCamera){let Ct=N.cameras;if(Rt.length>0)for(let Qt=0,ce=Ct.length;Qt<ce;Qt++){let Ne=Ct[Qt];lr(Vt,Rt,y,Ne)}De&&Nt.render(y);for(let Qt=0,ce=Ct.length;Qt<ce;Qt++){let Ne=Ct[Qt];la(R,y,Ne,Ne.viewport)}}else Rt.length>0&&lr(Vt,Rt,y,N),De&&Nt.render(y),la(R,y,N)}nt!==null&&X===0&&(Jt.updateMultisampleRenderTarget(nt),Jt.updateRenderTargetMipmap(nt)),V&&F.end(C),y.isScene===!0&&y.onAfterRender(C,y,N),_t.resetDefaultState(),Z=-1,rt=null,b.pop(),b.length>0?(w=b[b.length-1],Jt.setTextureUnits(w.state.textureUnits),mt===!0&&tt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,k!==null&&k.renderEnd()};function or(y,N,Y,V){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Vt=N.isArrayCamera?St:it;if(!y.frustumCulled||y.intersectsFrustum(Vt)){V&&Wt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(bt);let Rt=ct.update(y),Ct=y.material;Ct.visible&&R.push(y,Rt,Ct,Y,Wt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Vt=N.isArrayCamera?St:it;if(!y.frustumCulled||y.intersectsFrustum(Vt)){let Rt=ct.update(y),Ct=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Wt.copy(y.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Wt.copy(Rt.boundingSphere.center)),Wt.applyMatrix4(y.matrixWorld).applyMatrix4(bt)),Array.isArray(Ct)){let Qt=Rt.groups;for(let ce=0,Ne=Qt.length;ce<Ne;ce++){let Ot=Qt[ce],Se=Ct[Ot.materialIndex];Se&&Se.visible&&R.push(y,Rt,Se,Y,Wt.z,Ot,N)}}else Ct.visible&&R.push(y,Rt,Ct,Y,Wt.z,null,N)}}}let ft=y.children;for(let Vt=0,Rt=ft.length;Vt<Rt;Vt++)or(ft[Vt],N,Y,V)}function la(y,N,Y,V){let{opaque:W,transmissive:ft,transparent:Vt}=y;w.setupLightsView(Y),mt===!0&&tt.setGlobalState(C.clippingPlanes,Y),V&&xt.viewport(At.copy(V)),W.length>0&&zs(W,N,Y),ft.length>0&&zs(ft,N,Y),Vt.length>0&&zs(Vt,N,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function lr(y,N,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Ot=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Li(1,1,{generateMipmaps:!0,type:Ot?ss:wi,minFilter:yr,samples:Math.max(4,sn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ft=w.state.transmissionRenderTarget[V.id],Vt=V.viewport||At;ft.setSize(Vt.z*C.transmissionResolutionScale,Vt.w*C.transmissionResolutionScale);let Rt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Qt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor($),Pt=C.getClearAlpha(),Pt<1&&C.setClearColor(16777215,.5),C.clear(),De&&Nt.render(Y);let ce=C.toneMapping;C.toneMapping=_s;let Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),mt===!0&&tt.setGlobalState(C.clippingPlanes,V),zs(y,Y,V),Jt.updateMultisampleRenderTarget(ft),Jt.updateRenderTargetMipmap(ft),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Se=0,yn=N.length;Se<yn;Se++){let Gt=N[Se],{object:Ue,geometry:fn,material:zt,group:Gn}=Gt;if(zt.side===Fi&&Ue.layers.test(V.layers)){let Ve=zt.side;zt.side=ai,zt.needsUpdate=!0,_o(Ue,Y,V,fn,zt,Gn),zt.side=Ve,zt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Jt.updateMultisampleRenderTarget(ft),Jt.updateRenderTargetMipmap(ft))}C.setRenderTarget(Rt,Ct,Qt),C.setClearColor($,Pt),Ne!==void 0&&(V.viewport=Ne),C.toneMapping=ce}function zs(y,N,Y){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ft=y.length;W<ft;W++){let Vt=y[W],{object:Rt,geometry:Ct,group:Qt}=Vt,ce=Vt.material;ce.allowOverride===!0&&V!==null&&(ce=V),Rt.layers.test(Y.layers)&&_o(Rt,N,Y,Ct,ce,Qt)}}function _o(y,N,Y,V,W,ft){k!==null&&W.isNodeMaterial&&k.setObject(y,W),y.onBeforeRender(C,N,Y,V,W,ft),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(C,N,Y,V,y,ft),W.transparent===!0&&W.side===Fi&&W.forceSinglePass===!1?(W.side=ai,W.needsUpdate=!0,C.renderBufferDirect(Y,N,V,W,y,ft),W.side=nr,W.needsUpdate=!0,C.renderBufferDirect(Y,N,V,W,y,ft),W.side=Fi):C.renderBufferDirect(Y,N,V,W,y,ft),y.onAfterRender(C,N,Y,V,W,ft)}function cr(y){let N=0;for(let Y of y)Y.texture!==null&&N++;return N}function Ss(y,N,Y){N.isScene!==!0&&(N=Re);let V=ie.get(y),W=w.state.lights,ft=w.state.shadowsArray,Vt=W.state.version,Rt=K.getParameters(y,W.state,ft,N,Y,w.state.lightProbeGridArray),Ct=K.getProgramCacheKey(Rt),Qt=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let ce=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=E.get(y.envMap||V.environment,ce),V.envMapRotation=V.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Qt===void 0&&(y.addEventListener("dispose",le),Qt=new Map,V.programs=Qt,V.programVariants=new Map);let Ne=Qt.get(Ct);if(Ne!==void 0){if(V.currentProgram===Ne&&V.lightsStateVersion===Vt)return vo(y,Rt),Ne}else Rt.uniforms=K.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,Y,Rt),y.onBeforeCompile(Rt,C),Ne=K.acquireProgram(Rt,Ct),Qt.set(Ct,Ne),V.uniforms=Rt.uniforms;let Ot=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),vo(y,Rt),V.needsLights=So(y),V.lightsStateVersion=Vt,V.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.sunLights.value=W.state.sun,Ot.sunLightShadows.value=W.state.sunShadow,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.sunShadowMatrix.value=W.state.sunShadowMatrix,Ot.sunShadowCascade.value=W.state.sunShadowCascade,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=cr(w.state.lightProbeGridArray),V.currentProgram=Ne,V.uniformsList=null,Ne}function Cc(y,N,Y,V,W){let ft=ie.get(y),Vt=ft.currentProgram.id+","+V+","+W,Rt=ft.programVariants.get(Vt);return Rt===void 0?(Rt=Ss(y,N,Y),ft.programVariants.set(Vt,Rt)):(ft.currentProgram=Rt,ft.uniformsList=null,ft.outputColorSpace=V,ft.toneMapping=W),Rt}function xo(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=ia.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function vo(y,N){let Y=ie.get(y);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function yo(y,N,Y,V,W){N.isScene!==!0&&(N=Re),Jt.resetTextureUnits();let ft=N.fog,Vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Rt=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:qe.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Qt=E.get(V.envMap||Vt,Ct),ce=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ne=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ot=!!Y.morphAttributes.position,Se=!!Y.morphAttributes.normal,yn=!!Y.morphAttributes.color,Gt=_s;V.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Gt=C.toneMapping);let Ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,fn=Ue!==void 0?Ue.length:0,zt=ie.get(V),Gn=w.state.lights;if(mt===!0&&(kt===!0||y!==rt)){let pn=y===rt&&V.id===Z;tt.setState(V,y,pn)}let Ve=!1,oi=!1;V.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Gn.state.version||W.isBatchedMesh&&zt.batching===!1||!W.isBatchedMesh&&zt.batching===!0||W.isBatchedMesh&&zt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&zt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&zt.instancing===!1||!W.isInstancedMesh&&zt.instancing===!0||W.isSkinnedMesh&&zt.skinning===!1||!W.isSkinnedMesh&&zt.skinning===!0||W.isInstancedMesh&&zt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&zt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&zt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&zt.instancingMorph===!1&&W.morphTexture!==null||zt.envMap!==Qt||V.fog===!0&&zt.fog!==ft||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==tt.numPlanes||zt.numIntersection!==tt.numIntersection)||zt.vertexAlphas!==ce||zt.vertexTangents!==Ne||zt.morphTargets!==Ot||zt.morphNormals!==Se||zt.morphColors!==yn||zt.morphTargetsCount!==fn||zt.numLightProbeGrids!==cr(w.state.lightProbeGridArray)?Ve=!0:(zt.outputColorSpace!==Rt||zt.toneMapping!==Gt)&&(oi=!0):(Ve=!0,zt.__version=V.version);let Un=zt.currentProgram;(Ve===!0||oi===!0)&&(Un=oi===!0?Cc(V,N,W,Rt,Gt):Ss(V,N,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Un,zt));let $i=!1,li=!1,Mi=!1,me=Un.getUniforms(),Hn=zt.uniforms;if(xt.useProgram(Un.program)&&($i=!0,li=!0,Mi=!0),V.id!==Z&&(Z=V.id,li=!0),$i||rt!==y){xt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),me.setValue(O,"projectionMatrix",y.projectionMatrix),me.setValue(O,"viewMatrix",y.matrixWorldInverse);let It=me.map.cameraPosition;It!==void 0&&It.setValue(O,ye.setFromMatrixPosition(y.matrixWorld)),sn.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&me.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),rt!==y&&(rt=y,li=!0,Mi=!0)}if(zt.needsLights&&(Gn.state.sunShadowMap.length>0&&me.setValue(O,"sunShadowMap",Gn.state.sunShadowMap,Jt),Gn.state.directionalShadowMap.length>0&&me.setValue(O,"directionalShadowMap",Gn.state.directionalShadowMap,Jt),Gn.state.spotShadowMap.length>0&&me.setValue(O,"spotShadowMap",Gn.state.spotShadowMap,Jt),Gn.state.pointShadowMap.length>0&&me.setValue(O,"pointShadowMap",Gn.state.pointShadowMap,Jt)),W.isSkinnedMesh){me.setOptional(O,W,"bindMatrix"),me.setOptional(O,W,"bindMatrixInverse");let pn=W.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),me.setValue(O,"boneTexture",pn.boneTexture,Jt))}W.isBatchedMesh&&(me.setOptional(O,W,"batchingTexture"),me.setValue(O,"batchingTexture",W._matricesTexture,Jt),me.setOptional(O,W,"batchingIdTexture"),me.setValue(O,"batchingIdTexture",W._indirectTexture,Jt),me.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&me.setValue(O,"batchingColorTexture",W._colorsTexture,Jt));let Ei=Y.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&L.update(W,Y,Un),(li||zt.receiveShadow!==W.receiveShadow)&&(zt.receiveShadow=W.receiveShadow,me.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Hn.envMapIntensity.value=N.environmentIntensity),Hn.dfgLUT!==void 0&&(Hn.dfgLUT.value=Wx()),li){if(me.setValue(O,"toneMappingExposure",C.toneMappingExposure),zt.needsLights&&Mo(Hn,Mi),ft&&V.fog===!0&&dt.refreshFogUniforms(Hn,ft),dt.refreshMaterialUniforms(Hn,V,Lt,Yt,w.state.transmissionRenderTarget[y.id]),zt.needsLights&&zt.numLightProbeGrids>0){let pn=T,It=0;for(let Bi of w.state.lightProbeGridArray)Bi.texture!==null&&(pn.textures[It]=Bi.texture,pn.min[It]=Bi.boundingBox.min,pn.max[It]=Bi.boundingBox.max,pn.resolution[It]=Bi.resolution,pn.intensity[It]=Bi.intensity,It++);for(let Bi in pn)pn[Bi].length=It;Hn.probesSH.value=pn.textures,Hn.probesMin.value=pn.min,Hn.probesMax.value=pn.max,Hn.probesResolution.value=pn.resolution,Hn.probesIntensity.value=pn.intensity}ia.upload(O,xo(zt),Hn,Jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ia.upload(O,xo(zt),Hn,Jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&me.setValue(O,"center",W.center),me.setValue(O,"modelViewMatrix",W.modelViewMatrix),me.setValue(O,"normalMatrix",W.normalMatrix),me.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let pn=V.uniformsGroups;for(let It=0,Bi=pn.length;It<Bi;It++){let Tr=pn[It];Tt.update(Tr,Un),Tt.bind(Tr,Un)}}return Un}function Mo(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function So(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(y,N,Y){let V=ie.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ie.get(y.texture).__webglTexture=N,ie.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let Y=ie.get(y);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,Y=0){nt=y,J=N,X=Y;let V=null,W=!1,ft=!1;if(y){let Rt=ie.get(y);if(Rt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,Rt.__webglFramebuffer),At.copy(y.viewport),Ft.copy(y.scissor),ee=y.scissorTest,xt.viewport(At),xt.scissor(Ft),xt.setScissorTest(ee),Z=-1;return}else if(Rt.__webglFramebuffer===void 0)Jt.setupRenderTarget(y);else if(Rt.__hasExternalTextures)Jt.rebindTextures(y,ie.get(y.texture).__webglTexture,ie.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ce=y.depthTexture;if(Rt.__boundDepthTexture!==ce){if(ce!==null&&ie.has(ce)&&(y.width!==ce.image.width||y.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(y)}}let Ct=y.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ft=!0);let Qt=ie.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Qt[N])?V=Qt[N][Y]:V=Qt[N],W=!0):y.samples>0&&Jt.useMultisampledRTT(y)===!1?V=ie.get(y).__webglMultisampledFramebuffer:Array.isArray(Qt)?V=Qt[Y]:V=Qt,At.copy(y.viewport),Ft.copy(y.scissor),ee=y.scissorTest}else At.copy(re).multiplyScalar(Lt).round(),Ft.copy(pe).multiplyScalar(Lt).round(),ee=ke;if(Y!==0&&(V=U),xt.bindFramebuffer(O.FRAMEBUFFER,V)&&xt.drawBuffers(y,V),xt.viewport(At),xt.scissor(Ft),xt.setScissorTest(ee),W){let Rt=ie.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,Y)}else if(ft){let Rt=N;for(let Ct=0;Ct<y.textures.length;Ct++){let Qt=ie.get(y.textures[Ct]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ct,Qt.__webglTexture,Y,Rt)}}else if(y!==null&&Y!==0){let Rt=ie.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,Y)}Z=-1};function ca(y){let N=ie.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=sn.textureFormatReadable(y.format),N.__typeReadable=sn.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,Y,V,W,ft,Vt,Rt=0){if(!(y&&y.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ct=Ct[Vt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Qt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);try{let ce=y.textures[Rt],Ne=ce.format,Ot=ce.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let Se=ca(ce);if(Se.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-V&&Y>=0&&Y<=y.height-W&&O.readPixels(N,Y,V,W,gt.convert(Ne),gt.convert(Ot),ft)}finally{xt.bindFramebuffer(O.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(y,N,Y,V,W,ft,Vt,Rt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ct=Ct[Vt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(N>=0&&N<=y.width-V&&Y>=0&&Y<=y.height-W){let Qt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);let ce=y.textures[Rt],Ne=ce.format,Ot=ce.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let Se=ca(ce);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,yn),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(N,Y,V,W,gt.convert(Ne),gt.convert(Ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(O.READ_FRAMEBUFFER,Qt);let Gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Gd(O,Gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,yn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(yn),O.deleteSync(Gt),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(y.image.width*V),ft=Math.floor(y.image.height*V),Vt=N!==null?N.x:0,Rt=N!==null?N.y:0;Jt.setTexture2D(y,0),xt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Vt,Rt,W,ft),xt.unbindTexture()},this.copyTextureToTexture=function(y,N,Y=null,V=null,W=0,ft=0){let Vt,Rt,Ct,Qt,ce,Ne,Ot,Se,yn,Gt=y.isCompressedTexture?y.mipmaps[ft]:y.image;if(Y!==null)Vt=Y.max.x-Y.min.x,Rt=Y.max.y-Y.min.y,Ct=Y.isBox3?Y.max.z-Y.min.z:1,Qt=Y.min.x,ce=Y.min.y,Ne=Y.isBox3?Y.min.z:0;else{let me=Math.pow(2,-W);Vt=Math.floor(y.width*me),Rt=Math.floor(y.height*me),y.isDataArrayTexture?Ct=Gt.depth:y.isData3DTexture?Ct=Math.floor(Gt.depth*me):Ct=1,Qt=0,ce=0,Ne=0}V!==null?(Ot=V.x,Se=V.y,yn=V.z):(Ot=0,Se=0,yn=0);let Ue=gt.convert(N.format),fn=gt.convert(N.type),zt;N.isData3DTexture?(Jt.setTexture3D(N,0),zt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Jt.setTexture2DArray(N,0),zt=O.TEXTURE_2D_ARRAY):(Jt.setTexture2D(N,0),zt=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Gn=xt.getParameter(O.UNPACK_ROW_LENGTH),Ve=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),oi=xt.getParameter(O.UNPACK_SKIP_PIXELS),Un=xt.getParameter(O.UNPACK_SKIP_ROWS),$i=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Gt.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Gt.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Qt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,ce),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ne);let li=y.isDataArrayTexture||y.isData3DTexture,Mi=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let me=ie.get(y),Hn=ie.get(N),Ei=ie.get(me.__renderTarget),pn=ie.get(Hn.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Ei.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let It=0;It<Ct;It++)li&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get(y).__webglTexture,W,Ne+It),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get(N).__webglTexture,ft,yn+It)),O.blitFramebuffer(Qt,ce,Qt+Vt,ce+Rt,Ot,Se,Ot+Vt,Se+Rt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||ie.has(y)){let me=ie.get(y),Hn=ie.get(N);xt.bindFramebuffer(O.READ_FRAMEBUFFER,G),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let Ei=0;Ei<Ct;Ei++)li?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,me.__webglTexture,W,Ne+Ei):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,W),Mi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Hn.__webglTexture,ft,yn+Ei):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Hn.__webglTexture,ft),W!==0?O.blitFramebuffer(Qt,ce,Qt+Vt,ce+Rt,Ot,Se,Ot+Vt,Se+Rt,O.COLOR_BUFFER_BIT,O.NEAREST):Mi?O.copyTexSubImage3D(zt,ft,Ot,Se,yn+Ei,Qt,ce,Vt,Rt):O.copyTexSubImage2D(zt,ft,Ot,Se,Qt,ce,Vt,Rt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Mi?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(zt,ft,Ot,Se,yn,Vt,Rt,Ct,Ue,fn,Gt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,ft,Ot,Se,yn,Gt.width,Gt.height,Ct,Ue,Gt.data):O.texSubImage3D(zt,ft,Ot,Se,yn,Vt,Rt,Ct,Ue,fn,Gt):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Ot,Se,Vt,Rt,Ue,fn,Gt.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Ot,Se,Gt.width,Gt.height,Ue,Gt.data):O.texSubImage2D(O.TEXTURE_2D,ft,Ot,Se,Vt,Rt,Ue,fn,Gt);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Gn),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ve),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,oi),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Un),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,$i),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(zt),xt.unbindTexture()},this.initRenderTarget=function(y){ie.get(y).__webglFramebuffer===void 0&&Jt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Jt.setTextureCube(y,0):y.isData3DTexture?Jt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Jt.setTexture2DArray(y,0):Jt.setTexture2D(y,0),xt.unbindTexture()},this.resetState=function(){J=0,X=0,nt=null,xt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var uo=new P;function qi(i,t,e,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;uo.copy(t),uo[n]=0,uo.normalize();let c=.5*a/(a+l),u=1-uo.angleTo(i)/o;return Math.sign(uo[e])===1?u*c:l/(a+l)+c+c*(1-u)}var oa=class i extends Ks{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new P,c=new P,u=new P(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,_=p.length/6,x=new P,m=.5/a;for(let f=0,S=0;f<p.length;f+=3,S+=2)switch(o.fromArray(p,f),c.copy(o),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[f+0]=u.x*Math.sign(o.x)+c.x*r,p[f+1]=u.y*Math.sign(o.y)+c.y*r,p[f+2]=u.z*Math.sign(o.z)+c.z*r,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/_)){case 0:x.set(1,0,0),d[S+0]=qi(x,c,"z","y",r,n),d[S+1]=1-qi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[S+0]=1-qi(x,c,"z","y",r,n),d[S+1]=1-qi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[S+0]=1-qi(x,c,"x","z",r,t),d[S+1]=qi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[S+0]=1-qi(x,c,"x","z",r,t),d[S+1]=1-qi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[S+0]=1-qi(x,c,"x","y",r,t),d[S+1]=1-qi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[S+0]=qi(x,c,"x","y",r,t),d[S+1]=1-qi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Zi=document.querySelector(".scene"),Xx=document.documentElement,Uf=Xx.classList.contains("still")||matchMedia("(prefers-reduced-motion: reduce)").matches,cn="#1d1b1a",se="#fffaf0",Yi="#e98d63",Ti="#58a07b",dn="#f2ab2e",kn="#5577d3",hn="#dc452c",Bs="#cfc5b4",Be=(i,t,e)=>Math.min(e,Math.max(t,i)),en=(i,t,e)=>i+(t-i)*e,oe=i=>(i=Be(i,0,1),i*i*(3-2*i)),br=i=>(i=Be(i,0,1)-1,1+2.4*i*i*i+1.4*i*i),po={uO:{value:new P},uR:{value:99}},Pf=[Yi,Ti,dn,kn,hn,"#dd6f86"],qx=[[0,"#7d3f2b"],[1,"#24543f"],[2,"#8a5a12"],[3,"#34427a"],[5,"#7c2f47"],[2,"#5a3416"]],wr=[Pf,["#f0b184","#3c9792","#f3c65a","#2f6d9c","#e8694a","#7fc0b8"],["#f2a0a4","#8578c4","#f7c76c","#6550a4","#db4f70","#c194d6"],["#e5ab5c","#6b9854","#f1cf68","#2f7568","#cb583e","#a9b768"],["#f6a578","#b9597a","#ffd183","#5f5094","#e9614c","#f08f9f"],["#e6b39a","#7d9f94","#efd49a","#46597a","#de6d50","#cba09f"]].map(i=>{let t=i.map(e=>new _e(e));return t.concat(qx.map((e,n)=>i===Pf?new _e(e[1]):t[e[0]].clone().multiplyScalar(n===5?.16:.24)))}),Ff=[],Lf=(i,t,e)=>{if(t===wr[0])return e.copy(i);let n=100,s=0,r=0,a=0;return wr[0].forEach((l,o)=>{let c=i.r-l.r,u=i.g-l.g,p=i.b-l.b,h=1/(c*c+u*u+p*p+1e-6),d=t[o];n+=h,s+=(d.r-l.r)*h,r+=(d.g-l.g)*h,a+=(d.b-l.b)*h}),e.setRGB(Math.max(0,i.r+s/n),Math.max(0,i.g+r/n),Math.max(0,i.b+a/n))},xu=wr[0],mo=wr[0],go="",Df=i=>Ff.forEach(t=>{let e=t.userData;e.crew===i&&(Lf(t.color,i?wr[0]:xu,e.a.value),Lf(t.color,i?wr[0]:mo,e.b.value))}),Yx=i=>t=>{Object.assign(t.uniforms,po,{uC0:i.userData.a,uC1:i.userData.b}),t.vertexShader=`varying vec3 vWp;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=`varying vec3 vWp; uniform vec3 uO; uniform float uR; uniform vec3 uC0, uC1;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float wd = distance(vWp, uO), wk = smoothstep(uR, uR - 0.9, wd), wr = smoothstep(0.55, 0.0, abs(wd - uR + 0.3)); diffuseColor.rgb = mix(uC0, uC1, wk); diffuseColor.rgb += (vec3(1.0) - diffuseColor.rgb) * wr * 0.38;`).replace("#include <opaque_fragment>",`float rimL = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.2); outgoingLight += (diffuseColor.rgb * 0.55 + vec3(0.10, 0.085, 0.07)) * rimL * 0.62;
#include <opaque_fragment>`)},Oi=i=>{let t=new Wa(i);return t.userData={a:{value:t.color.clone()},b:{value:t.color.clone()},crew:!!go},Ff.push(t),t.onBeforeCompile=Yx(t),t.customProgramCacheKey=()=>"toy",t},Nf={},fo=(i,t=.52)=>Nf[go+i+t]||(Nf[go+i+t]=Oi({color:i,roughness:t,clearcoat:.7,clearcoatRoughness:.16}));function Of(i,t){let e=i;e.shadowMap.enabled=!0,e.localClippingEnabled=!0,e.shadowMap.type=_r,e.toneMapping=Qa,e.toneMappingExposure=1.01;let n=new Zr,s=new _i(24,1,.1,60),r=new jt;n.add(r);{let M=new Zr,D=(st,lt,yt,ut,Ge,Ae,Qe="#ffffff")=>{let Fe=new ri(new Us(st,lt),new Wi({color:new _e(Qe).multiplyScalar(Ae),side:Fi}));Fe.position.set(yt,ut,Ge),Fe.lookAt(0,1,0),M.add(Fe)};M.add(new ri(new Pe(20,32,20),new Wi({color:"#a9a097",side:ai})));let I=new ri(new La(16,40),new Wi({color:"#d9c8b2"}));I.rotation.x=-Math.PI/2,I.position.y=-4,M.add(I),D(7,5,-8,8,7,9,"#fffaf2"),D(1.6,9,10,4,5,7,"#fff9f2"),D(9,6,0,13,-1,3.4),D(5,3,6,6,-11,6,"#ffe2c4"),D(3,6,-11,3,-6,3,"#dfe8ff");let z=new sa(e);n.environment=z.fromScene(M,.012).texture,n.environmentIntensity=.72}n.add(new Ya("#fffaf2","#dcb592",.72));let a=new $a("#fff6ea",2.75);a.position.set(-3,10.6,7.2),a.target.position.set(0,1.6,0),n.add(a.target),a.castShadow=!0,a.shadow.mapSize.set(4096,4096),a.shadow.radius=5,a.shadow.bias=-2e-4,a.shadow.normalBias=.014,Object.assign(a.shadow.camera,{left:-3.7,right:3.7,top:3.9,bottom:-3.9,near:3,far:22}),n.add(a);let l=new ri(new Us(40,40),new Ha({color:"#5a3a22",opacity:.2}));l.rotation.x=-Math.PI/2,l.position.y=-.26,l.receiveShadow=!0,n.add(l);let o=(M,D,I,z=0,st=0,lt=0)=>{let yt=new ri(M,typeof D=="string"?fo(D):D);return yt.position.set(z,st,lt),yt.castShadow=yt.receiveShadow=!0,M.boundingSphere||M.computeBoundingSphere(),M.boundingSphere.radius<.045&&(yt.castShadow=!1),I.add(yt),yt},c=(M,D,I,z)=>new oa(M,D,I,5,Math.min(z,M/2,D/2,I/2-.001)),u=(M,D,I=.03)=>{let z=new Ga(M,{depth:D-2*I,bevelEnabled:!0,bevelThickness:I,bevelSize:I,bevelOffset:-I,bevelSegments:4,curveSegments:26});return z.translate(0,0,I-D/2),z},p=(M,D,I)=>{let z=new ns,st=M/2,lt=D/2;return z.moveTo(-st+I,-lt),z.lineTo(st-I,-lt),z.absarc(st-I,-lt+I,I,-Math.PI/2,0),z.lineTo(st,lt-I),z.absarc(st-I,lt-I,I,0,Math.PI/2),z.lineTo(-st+I,lt),z.absarc(-st+I,lt-I,I,Math.PI/2,Math.PI),z.lineTo(-st,-lt+I),z.absarc(-st+I,-lt+I,I,Math.PI,Math.PI*1.5),z},h=(M,D,I,z,st)=>u(p(M,D,Math.min(z,M/2-.001,D/2-.001)),I,st===void 0?Math.min(.03,I*.3):st),d=(M,D,I)=>{let z=new ns;return z.absarc(0,0,M,D,D+I),z.closePath(),z},_=(()=>{let M=document.createElement("canvas");M.width=M.height=128;let D=M.getContext("2d"),I=D.createRadialGradient(64,64,4,64,64,64);return I.addColorStop(0,"rgba(70,38,16,.62)"),I.addColorStop(.45,"rgba(70,38,16,.3)"),I.addColorStop(1,"rgba(70,38,16,0)"),D.fillStyle=I,D.fillRect(0,0,128,128),new Ca(M)})(),x=(M,D,I,z,st=0)=>{let lt=new ri(new Us(M,D),new Wi({map:_,transparent:!0,depthWrite:!1,toneMapped:!1}));return lt.rotation.set(-Math.PI/2,0,st),lt.position.set(I,.004,z),lt.renderOrder=1,m.g.add(lt),lt},m=null,f=0,S=new P(0,1,0),A=new P,T=new P,R=new vi,w=(M,D,I)=>{A.subVectors(I,D);let z=A.length()||.001;M.position.copy(D).addScaledVector(A,.5),M.scale.y=z,M.quaternion.setFromUnitVectors(S,A.divideScalar(z))};function g(M,D,I,z){let st=new Te(I,I,1,32);this.a=o(st,D,M),this.b=o(st,D,M),this.j=o(new Pe(I,32,20),D,M),this.s=o(new Pe(I,32,20),D,M),this.len=z,this.k=new P}g.prototype.set=function(M,D,I){let z=T.subVectors(D,M),st=Math.min(z.length(),this.len*1.995);z.normalize();let lt=Math.sqrt(Math.max(0,this.len*this.len-st*st/4)),yt=I.clone().addScaledVector(z,-I.dot(z)).normalize();this.k.copy(M).addScaledVector(z,st/2).addScaledVector(yt,lt);let ut=M.clone().addScaledVector(z,st);return w(this.a,M,this.k),w(this.b,this.k,ut),this.j.position.copy(this.k),this.s.position.copy(M),ut};let b=[[-.1,0],[0,.24],[.08,.33],[.2,.362],[.35,.37],[.5,.35],[.62,.345],[.74,.4],[.84,.43],[.93,.42],[1.05,.33],[1.15,0]],F=M=>{if(M<=b[0][0]||M>=b[b.length-1][0])return 0;let D=1;for(;M>b[D][0];)D++;let I=b[D-1],z=b[D];return en(I[1],z[1],(M-I[0])/(z[0]-I[0]))},C=new P,B=(M,D,I,z,st)=>{C.copy(M).applyMatrix4(D);let lt=F(C.y);if(!lt)return M;let yt=lt+z,ut=Math.hypot(C.x,C.z);return ut>=yt?M:(ut<.02?(C.x=st*yt,C.z=0):(C.x*=yt/ut,C.z*=yt/ut),M.copy(C.applyMatrix4(I)))},k=20,U=14,G=new on;function q(M,D,I){let z=new ni,st=(k+1)*U,lt=[];this.p=new Float32Array(st*3),this.n=new Float32Array(st*3);for(let yt=0;yt<k;yt++)for(let ut=0;ut<U;ut++){let Ge=yt*U+ut,Ae=yt*U+(ut+1)%U;lt.push(Ge,Ae,Ge+U,Ae,Ae+U,Ge+U)}z.setIndex(lt),["position","normal"].forEach((yt,ut)=>z.setAttribute(yt,new Pi(ut?this.n:this.p,3).setUsage(Yh))),z.setAttribute("uv",new Pi(new Float32Array(st*2),2)),z.boundingSphere=new Js(new P,9),this.m=o(z,D,M),this.m.frustumCulled=!1,this.s=o(new Pe(I*1.2,32,20),D,M),this.g=z,this.r=I,this.c=Array.from({length:k+1},()=>new P),this.t=new P,this.e=new P}let J=new P,X=new P,nt=new P,Z=new P;q.prototype.set=function(M,D,I,z,st,lt,yt){J.subVectors(D,M);let ut=J.length()||.001;J.divideScalar(ut);let Ge=z*2.3;ut>Ge&&(ut=Ge);let Ae=Math.max(z,ut/1.985),Qe=Math.sqrt(Math.max(0,Ae*Ae-ut*ut/4));X.copy(I).addScaledVector(J,-I.dot(J)).normalize(),this.e.copy(M).addScaledVector(J,ut),nt.copy(M).addScaledVector(J,ut*.5).addScaledVector(X,Qe*1.12),B(nt,lt,st,this.r*1.3,yt);for(let te=0;te<=k;te++){let qt=te/k,Ee=1-qt,Mt=Ee*Ee*Ee+3*Ee*Ee*qt*.12,Et=3*Ee*Ee*qt*.88+3*Ee*qt*qt*.82,ne=qt*qt*qt+3*Ee*qt*qt*.18,He=this.c[te].set(M.x*Mt+nt.x*Et+this.e.x*ne,M.y*Mt+nt.y*Et+this.e.y*ne,M.z*Mt+nt.z*Et+this.e.z*ne);B(He,lt,st,this.r*en(-1.1,.95,oe(qt/.32)),yt)}for(let te=0;te<2;te++)for(let qt=2;qt<k;qt++)this.c[qt].lerp(J.addVectors(this.c[qt-1],this.c[qt+1]).multiplyScalar(.5),.5);Z.set(0,0,1);let Fe=Be(1-(ut/(z*2)-.9)*.5,.82,1.06);for(let te=0;te<=k;te++){let qt=this.c[te];J.subVectors(this.c[Math.min(k,te+1)],this.c[Math.max(0,te-1)]).normalize(),Z.addScaledVector(J,-Z.dot(J)),Z.lengthSq()<1e-4&&Z.set(J.y,-J.x,.01),Z.normalize(),X.crossVectors(J,Z);let Ee=this.r*Fe*en(1.16,.88,te/k)*(te>k-2?te===k?.3:.62:1);for(let Mt=0;Mt<U;Mt++){let Et=Mt/U*Math.PI*2,ne=Math.cos(Et),He=Math.sin(Et),he=(te*U+Mt)*3,un=Z.x*ne+X.x*He,an=Z.y*ne+X.y*He,ae=Z.z*ne+X.z*He;this.n[he]=un,this.n[he+1]=an,this.n[he+2]=ae,this.p[he]=qt.x+un*Ee,this.p[he+1]=qt.y+an*Ee,this.p[he+2]=qt.z+ae*Ee}}return this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0,this.s.position.copy(M),this.t.subVectors(this.c[k],this.c[k-3]).normalize(),this.e};let rt=new Di(.036,.052,8,16),At=(M,D)=>{let I=1;for(;I<D.length-1&&M>D[I][0];)I++;let z=D[I-1],st=D[I],lt=oe((M-z[0])/(st[0]-z[0]));return z.slice(1).map((yt,ut)=>en(yt,st[ut+1],lt))},Ft=[new P,new P],ee=(M,D)=>{let I=new P(...M).normalize(),z=new P(...D);return z.addScaledVector(I,-z.dot(I)).normalize(),new vi().setFromRotationMatrix(new on().makeBasis(new P().crossVectors(I,z),I,z))};function $(M,D,I,z,st={}){let lt=this.wx=st.wide||1,yt=this.hyk=st.tall||1;this.o=st;let ut=this.g=new jt;ut.scale.setScalar(z),m.g.add(ut);let Ge=this.b=new jt;ut.add(Ge);let Ae=new jt;Ae.matrixAutoUpdate=!1,Ge.add(Ae),this.m=Ae,this.mm=new on,this.q={},this.walk=null,this.grip=[0,0];let Qe=[[0,0],[.2,.005],[.3,.05],[.355,.16],[.365,.32],[.345,.5],[.32,.68],[.29,.82],[.22,.93],[.12,.985],[0,1]].map(Mt=>new pt(Mt[0],Mt[1])),Fe=(Mt,Et)=>new ms(Mt.map(ne=>new P(ne.x,ne.y,0))).getPoints(Et).map(ne=>new pt(Math.max(0,ne.x),ne.y));o(new Qs(Fe(Qe,48),72),M,Ae);let te=Fe(Qe,48).filter(Mt=>Mt.y<.33).map(Mt=>new pt(Mt.x+.014,Mt.y-.008));te.push(new pt(.365,.345)),o(new Qs(te,72),D,Ae);{let Mt=o(new zn(.368,.013,10,80),D,Ae,0,.338,0);Mt.rotation.x=Math.PI/2}{let Mt=o(h(.34,.27,.05,.06,.018),D,Ae,0,.415,.347);Mt.rotation.x=-.06;let Et=o(h(.17,.12,.03,.035,.01),D,Mt,0,-.03,.034);o(c(.17,.012,.034,.005),I===D?se:M,Et,0,.04,.003)}[-1,1].forEach(Mt=>{let Et=new ms([[.135,.5,.345],[.215,.545,.285],[.3,.575,.14],[.325,.57,-.04],[.25,.5,-.225],[.13,.36,-.34]].map(He=>new P(He[0]*Mt,He[1],He[2])));o(new Kr(Et,40,.024,12),D,Ae);let ne=o(new Te(.03,.03,.022,24),dn,Ae,Mt*.128,.497,.372);ne.rotation.x=Math.PI/2-.1});let qt=this.f=new jt;Ae.add(qt),this.eyes=[-1,1].map(Mt=>{let Et=o(new Pe(.05,32,24),fo("#17130f",.12),qt,Mt*.125,.69,.298);Et.scale.set(1,1.3,.55),Et.castShadow=!1;let ne=new Wi({color:"#ffffff"}),He=o(new Pe(.0155,16,12),ne,Et,.017,.021,.042),he=o(new Pe(.008,12,8),ne,Et,-.017,-.016,.044);return He.castShadow=he.castShadow=!1,Et}),[-1,1].forEach(Mt=>{let Et=o(new Pe(.052,28,18),"#f08a72",qt,Mt*.205,.61,.262);Et.scale.set(1,.65,.3),Et.rotation.y=Mt*.7,Et.castShadow=!1}),this.smile=o(new zn(.045,.012,12,32,Math.PI),cn,qt,0,.635,.328),this.open=new jt,this.open.position.set(0,.632,.322),qt.add(this.open);{let Mt=o(u(d(.062,Math.PI,Math.PI),.03,.008),"#4a1712",this.open);Mt.castShadow=!1;let Et=o(new Pe(.03,20,14),"#ea6a5e",this.open,0,-.04,.008);Et.scale.set(1,.55,.4),Et.castShadow=!1}if(this.smile.rotation.z=Math.PI,this.smile.castShadow=!1,st.glasses){[-1,1].forEach(Et=>{let ne=o(new zn(.086,.015,14,44),cn,qt,Et*.125,.69,.335);ne.rotation.y=Et*.28,ne.castShadow=!1});let Mt=o(new Te(.013,.013,.08,8),cn,qt,0,.7,.35);Mt.rotation.z=Math.PI/2}st.tash&&[-1,1].forEach(Mt=>{let Et=o(new Di(.027,.075,10,20),st.tash,qt,Mt*.048,.632,.335);Et.rotation.z=Math.PI/2-Mt*.35,Et.castShadow=!1});let Ee=this.h=new jt;if(Ee.position.y=.8,Ae.add(Ee),st.top==="beret"){let Mt=o(new Pe(.36,64,32),I,Ee,.06,.13,-.03);Mt.scale.set(1,.36,1),Mt.rotation.z=-.2,o(new Te(.285,.295,.07,64),D,Ee,0,.04,0),o(new Di(.02,.06,4,8),I,Ee,.1,.28,-.03)}else if(st.top==="visor"){[[0,0],[.09,-.35],[-.09,.35]].forEach(ne=>{let He=o(new Di(.05,.14,6,12),D,Ee,ne[0],.24,0);He.rotation.z=ne[1]});let Mt=o(new Te(.312,.335,.09,56,1,!0),Oi({color:I,roughness:.5,side:Fi}),Ee,0,.07,0),Et=o(new Te(.34,.34,.03,56,1,!1,-Math.PI/2,Math.PI),I,Ee,0,.055,.1);Et.scale.z=1,Et.rotation.x=-.04}else if(st.top==="cap"){let Mt=o(new Pe(.345,64,32,0,Math.PI*2,0,Math.PI/2),I,Ee);Mt.scale.y=.82;let Et=new jt;Et.rotation.y=.75,Ee.add(Et);let ne=o(new Te(.27,.27,.035,36),D,Et,0,.02,.27);ne.scale.z=.8,o(new Pe(.035,12,8),D,Ee,0,.285,0)}else if(st.top==="phones"){[[0,0],[.09,-.35],[-.09,.35]].forEach(Et=>{let ne=o(new Di(.05,.14,6,12),D,Ee,Et[0],.24,0);ne.rotation.z=Et[1]});let Mt=o(new zn(.33,.035,12,36,Math.PI),I,Ee,0,-.06,0);Mt.scale.y=1.02,[-1,1].forEach(Et=>{let ne=o(new Te(.115,.115,.09,28),I,Ee,Et*.325,-.1,0);ne.rotation.z=Math.PI/2;let He=o(new Te(.08,.08,.11,28),cn,Ee,Et*.33,-.1,0);He.rotation.z=Math.PI/2})}else{let Mt=o(new Pe(.345,64,32,0,Math.PI*2,0,Math.PI/2),I,Ee);Mt.scale.y=.94;let Et=new jt;Et.position.set(0,.008,.035),Et.scale.z=1.12,Ee.add(Et),o(new Te(.395,.395,.03,72),I,Et);let ne=o(new zn(.395,.021,14,72),I,Et);ne.rotation.x=Math.PI/2,[[0,.046],[-.42,.03],[.42,.03]].forEach(he=>{let un=o(new zn(.322*Math.cos(he[0]*.5),he[1],14,48,Math.PI),I,Ee,Math.sin(he[0])*.24,0,0);un.rotation.y=Math.PI/2,un.scale.y=.96-Math.abs(he[0])*.16});let He=o(new Te(.062,.062,.03,32),I===se?dn:se,Ee,0,.15,.325);He.rotation.x=Math.PI/2-.42}this.arms=[0,1].map(()=>new q(ut,M,.07)),this.legs=[0,1].map(()=>new g(ut,D,.088,.2)),this.hands=[1,-1].map(Mt=>{let Et=new jt;ut.add(Et),o(new Pe(.092,32,24),se,Et,0,.02,0).scale.set(1,1,.78);let He=Et.k=new jt;He.position.set(0,.075,0),Et.add(He),He.fs=[-1,0,1].map(an=>{let ae=new jt;return ae.position.set(an*.05,an?-.006:.004,0),ae.rotation.order="ZXY",ae.rotation.z=-an*.2,He.add(ae),o(rt,se,ae,0,.04,0).castShadow=!0,ae.c=.5,ae});let he=Et.t=new jt;he.position.set(-Mt*.06,.005,.025),he.rotation.z=Mt*.85,Et.add(he),o(new Di(.034,.055,8,16),se,he,0,.045,0).castShadow=!0;let un=o(new zn(.064,.028,14,32),se,Et,0,-.07,0);return un.geometry=un.geometry.clone().rotateX(Math.PI/2),Et.cf=un,Et.c=.5,Et.w=new P,Et}),this.feet=[0,1].map(()=>{let Mt=new jt;ut.add(Mt),o(new Pe(.13,40,26),cn,Mt,0,.083,.045).scale.set(.86,.7,1.3);let ne=o(new Di(.108,.09,10,32),"#e9dcc6",Mt,0,.022,.048);ne.rotation.x=Math.PI/2,ne.scale.set(1.02,1,.2);let He=o(new zn(.083,.025,14,32),cn,Mt,0,.155,0);return He.rotation.x=Math.PI/2,Mt}),this.blink=2,this.yaw=0,this.sq=0,this.hy=0,this.hv=0}$.prototype.sp=function(M,D,I,z,st){let lt=this.q[M]||(this.q[M]={x:D,v:0}),yt=Math.min(st,.05)/2;if(st)for(let ut=0;ut<2;ut++)lt.v+=((D-lt.x)*I-lt.v*z)*yt,lt.x+=lt.v*yt;return lt.x},$.prototype.tread=function(M,D,I=.05,z=.26,st=.1){let lt=this.walk||(this.walk=M.map(ut=>({p:ut.clone(),a:ut.clone(),t:1,r:0}))),yt=lt.map((ut,Ge)=>ut.p.distanceTo(M[Ge]));return lt.forEach((ut,Ge)=>{let Ae=lt[1-Ge];ut.t>=1&&Ae.t>.82&&yt[Ge]>I&&(Ae.t<1||yt[Ge]>=yt[1-Ge])&&(ut.t=0,ut.a.copy(ut.p))}),lt.forEach((ut,Ge)=>{ut.t<1?(ut.t=Math.min(1,ut.t+D/z),ut.p.copy(ut.a).lerp(M[Ge],oe(ut.t)),ut.p.y+=Math.sin(ut.t*Math.PI)*st,ut.r=ut.t<.5?Math.sin(ut.t*2*Math.PI)*.6:-Math.sin((ut.t-.5)*2*Math.PI)*.42):ut.r=0}),this.bob=Math.max(...lt.map(ut=>ut.t<1?Math.sin(ut.t*Math.PI):0)),this.side=(lt[0].t<1?Math.sin(lt[0].t*Math.PI):0)-(lt[1].t<1?Math.sin(lt[1].t*Math.PI):0),lt},$.prototype.pose=function(M,D){let I=M.jump||{y:0,v:0,q:0,crouch:0},z=I.y,st=M.look||[0,0],lt=(Xe,$t,_n,In)=>this.sp(Xe,$t,_n,In,D),yt=M.idle===void 0?1:M.idle,ut=lt("lx",Be(st[0],-1,1),70,13),Ge=lt("ly",Be(st[1],-1,1),70,13),Ae=Math.sin(f*1.15+this.wx*9)*yt,Qe=lt("hip",M.hip-I.crouch*.085+(this.bob||0)*.03,300,24)+z+Math.sin(f*2.3+this.wx*7)*.006,Fe=lt("x",(M.x||0)+Ae*.022,90,15),te=lt("z",M.z||0,90,15),qt=lt("pit",(M.pitch||0)+I.crouch*.2-Ge*.06,130,15),Ee=lt("tw",(M.twist||0)+ut*.2,110,14),Mt=lt("ro",(M.roll||0)-Ae*.028-(this.side||0)*.055,130,14),Et=this.q,ne=lt("bz",Be(-Et.pit.v*.06-(M.az||0),-.3,.3),170,11),He=lt("bx",Be(Et.ro.v*.06-(M.ax||0),-.3,.3),170,11),he=Be(lt("sq",(M.squash||0)+I.crouch*.12-Math.min(.1,Math.abs(I.v)*.028),260,20)+I.q,-.2,.3),un=1-he,an=1/Math.sqrt(un),ae=this.b;ae.position.set(Fe,Qe,te),ae.rotation.set(qt,Ee,Mt),ae.scale.set(an,un,an),ae.updateMatrix(),this.m.matrix.set(this.wx,He,0,0,0,this.hyk,0,0,0,ne,this.wx,0,0,0,0,1),this.m.matrixWorldNeedsUpdate=!0;let Wn=this.mm.multiplyMatrices(ae.matrix,this.m.matrix),Fn=M.toe||0,Jn=(this.im||(this.im=new on)).copy(Wn).invert();[1,-1].forEach((Xe,$t)=>{let _n=new P(Xe*.3,.47,.06).applyMatrix4(Wn),In=new P(Xe*.15,.07,0).applyMatrix4(Wn),xn=M.grip&&M.grip[$t],Ce=xn?M.hands[$t]:B(M.hands[$t].clone().add(Ft[$t].set(Math.sin(f*1.15+$t*2+this.wx*9)*.018,Math.sin(f*2.3+this.wx*7)*.009,Math.sin(f*1.6+$t*2.6)*.026).multiplyScalar(yt)),Jn,Wn,.09,Xe),We=Ft[$t];this.hq||(this.hq=[0,1].map(bn=>({p:M.hands[bn].clone(),v:new P})));let de=this.hq[$t];if(xn)de.o||(de.o=new P),!de.g||!de.l?(de.o.subVectors(de.p,Ce),de.l=Ce.clone()):de.l.distanceTo(Ce)>.07&&de.o.add(de.l).sub(Ce),de.l.copy(Ce),D?de.o.multiplyScalar(Math.exp(-D*13)):de.o.set(0,0,0),We.copy(Ce).add(de.o),D&&de.v.copy(We).sub(de.p).divideScalar(D).clampLength(0,3),de.p.copy(We);else if(D){let bn=Math.min(D,.05)/2,mi=M.stiff||170,Ln=mi>250?26:17;for(let wn=0;wn<2;wn++)We.copy(Ce).sub(de.p).multiplyScalar(mi),de.v.addScaledVector(We,bn).multiplyScalar(Math.exp(-Ln*bn)).clampLength(0,5),de.p.addScaledVector(de.v,bn)}de.g=xn,_n.addScaledVector(We.subVectors(de.p,_n),.07),_n.y+=Be(We.y,0,.6)*.05,de.k=xn?0:Math.min(1,(de.k===void 0?1:de.k)+D*5),xn||de.p.lerp(B(We.copy(de.p),Jn,Wn,.07,Xe),de.k);let Ze=this.hands[$t],be=this.arms[$t];Ze.position.copy(be.set(_n,de.p,new P(Xe*.9,M.elbow===void 0?-.7:M.elbow,-.25),.27,Wn,Jn,Xe)),D&&Ze.w.lerp(We.copy(de.v).multiplyScalar(xn?0:-.2).clampLength(0,.75),1-Math.exp(-D*16));let $n=new P().copy(be.t).add(Ze.w);M.wrist&&M.wrist[$t]&&$n.add(M.wrist[$t]),$n.normalize();let rn=new P(-Xe*Math.max(0,.35+$n.y),Math.max(0,$n.z)*.9,Math.max(.12,-$n.y));rn.addScaledVector($n,-rn.dot($n)).normalize();let Mn=rn.multiplyScalar(-Xe);if(R.setFromRotationMatrix(G.makeBasis(Mn,$n,We.crossVectors(Mn,$n))),M.turn&&M.turn[$t]){R.copy(M.turn[$t]),We.set(0,1,0).applyQuaternion(R);let bn=We.angleTo(be.t);bn>.5&&R.premultiply(new vi().setFromAxisAngle(rn.crossVectors(We,be.t).normalize(),bn-.5))}D?Ze.quaternion.rotateTowards(R,Math.min(D*15,Ze.quaternion.angleTo(R)*(1-Math.exp(-D*24)))):Ze.quaternion.copy(R);{let bn=R.copy(Ze.quaternion).invert();We.copy(be.t).applyQuaternion(bn),Ze.cf.position.copy(We).multiplyScalar(-.078),Ze.cf.quaternion.setFromUnitVectors($n.set(0,1,0),We)}let En=M.curl&&M.curl[$t]!==void 0?M.curl[$t]:xn?1.75:M.joy?.12:.6;{let bn=Array.isArray(En),mi=D?1-Math.exp(-D*18):0;Ze.c+=((bn?En[1]:En)-Ze.c)*mi,Ze.k.fs.forEach((Ln,wn)=>{Ln.c+=((bn?En[Xe>0?wn:2-wn]:En)-Ln.c)*mi,Ln.rotation.x=Ln.c})}Ze.t.rotation.y=-Xe*Ze.c*.5;let Pn=M.feet[$t],Kn=(Array.isArray(Fn)?Fn[$t]:Fn)+(z>.015?Be(I.v*.28,-.2,.55):0),ci=Pn.y+z*(z>.015?.86:0)+Math.max(0,Math.sin(Kn))*.1;We.set(Pn.x,ci,Pn.z);let os=new P(Pn.x,ci+.13,Pn.z-Math.sin(Kn)*.05);this.legs[$t].set(In,os,new P(Xe*.2,.1,1)),this.feet[$t].position.copy(We),this.feet[$t].rotation.set(Kn,Xe*.18,0)}),D&&(this.blink-=D,this.blink<-.12&&(this.blink=1.5+Math.random()*3.5),this.hv+=(-this.hy*240-this.hv*13-(Qe-(this.lh===void 0?Qe:this.lh))/D*10)*D,this.lh=Qe,this.hy=Be(this.hy+this.hv*D,0,.17));let Cn=lt("sqn",M.squint||0,200,24);this.eyes.forEach((Xe,$t)=>{Xe.scale.y=this.blink<0?.12:(M.joy?1.42:1.3)*(1-Cn*.62),Xe.position.x=($t?1:-1)*.125+Be(st[0]-ut,-1,1)*.016}),this.f.rotation.y=ut*.4,this.f.position.y=Ge*.035,this.open.visible=!!M.joy&&!this.o.tash,this.smile.visible=!this.open.visible,this.smile.scale.setScalar(M.joy?1.4:1),this.h.position.y=.8+this.hy,this.h.rotation.set((this.o.top?0:-.1)+this.hy*.8+Be(Et.bz.x*.5,-.14,.14),0,.03-Be(Et.bx.x*.6,-.16,.16))};function Pt(){let M=(et,Kt,Je)=>new P(et,Kt,Je),D=(et,Kt,Je,at=.3)=>oe((et-Kt)/at)*(1-oe((et-Je)/at)),I=(et,Kt,Je)=>et>Kt&&et<Kt+Je?Math.sin((et-Kt)/Je*Math.PI):0;l.visible=!1,n.add(r),a.shadow.mapSize.set(1024,1024),a.shadow.radius=4,a.position.set(-3,9,7),a.target.position.set(0,.8,0),Object.assign(a.shadow.camera,{left:-1.9,right:1.9,top:1.9,bottom:-1.9}),go="steps";let z=et=>Oi({color:et,roughness:.5,clearcoat:.5,clearcoatRoughness:.25}),st=()=>{let et=new jt;return r.add(et),m={g:et},et},lt=[M(.16,0,.05),M(-.16,0,.05)],yt=(et,Kt,Je,at)=>{let Oe=o(c(.07,.2,.06,.025),Je,et,-.055*Kt,-.01*Kt,at),$e=o(c(.07,.36,.06,.025),Je,et,.07*Kt,.05*Kt,at);Oe.rotation.z=.8,$e.rotation.z=-.62,Oe.scale.setScalar(Kt),$e.scale.setScalar(Kt)},ut=()=>({y:0,v:0,q:0,qv:0,crouch:0,pend:0,wind:0}),Ge=(et,Kt,Je)=>{if(Kt){!et.y&&!et.pend&&(et.pend=Kt,et.wind=.17);return}et.pend&&(et.wind-=Je,et.wind<=0&&(et.v=et.pend,et.pend=0,et.y=.001,et.qv-=2.6)),et.crouch+=((et.pend?1:0)-et.crouch)*Math.min(1,Je*(et.pend?17:30)),et.y>0&&(et.v-=11*Je,et.y+=et.v*Je,et.y<=0&&(et.qv+=Math.min(5.2,-et.v*1.9),et.y=et.v=0)),et.qv+=(-et.q*380-et.qv*15)*Je,et.q+=et.qv*Je},Ae=st(),Qe=new $("#9b86d8","#4d3f88",se,1.06,{tall:.94,wide:1.08,glasses:!0});Qe.g.position.set(-.3,0,0),Qe.g.rotation.y=.1,x(1.15,1,-.3,.05);let Fe=new jt;Qe.g.add(Fe),o(h(.46,.58,.05,.06),"#b98552",Fe),o(h(.4,.49,.03,.03,.008),se,Fe,0,-.02,.035),o(c(.17,.07,.06,.025),"#8d9299",Fe,0,.27,.04);let te=[.3,.24,.3,.18].map((et,Kt)=>{let Je=new jt;return Je.position.set(-.15,.13-Kt*.095,.055),Fe.add(Je),o(c(et,.03,.012,.006),Kt===3?hn:cn,Je,et/2,0,0),{o:Je,w:et}}),qt=new jt;Qe.hands[1].add(qt),qt.rotation.set(Math.PI-.1,0,.1),qt.position.set(.015,.2,.104);let Ee=qt.position.clone(),Mt=ee([.72,.3,-.6],[.1,-.75,-.6]),Et=ee([-.8,.45,.1],[0,.15,1]);o(new Te(.026,.026,.3,20),dn,qt,0,.22,0);{let et=o(new Te(.026,.002,.07,20),"#efd6ab",qt,0,.035,0);o(new Te(.027,.027,.045,20),hn,qt,0,.39,0)}let ne=new jt;ne.position.set(.66,1.46,.1),Ae.add(ne),o(h(.84,.5,.16,.2,.05),se,ne);{let et=new ns;et.moveTo(0,0),et.lineTo(.2,.02),et.lineTo(.22,-.2),et.closePath(),o(u(et,.14,.03),se,ne,.08,-.2,0)}let He=[Yi,kn,Ti].map((et,Kt)=>o(new Pe(.066,24,18),et,ne,-.2+Kt*.2,0,.09)),he=(et,Kt)=>{let at=f%8,Oe=D(at,3.1,6.1,.35),$e=1-oe((at-2.9)/.3),Si=I(at,.9,.45)+I(at,1.35,.45)+I(at,2.3,.5)+I(at,6.7,.45),hi=Be((at-3.4)/2.6,0,.999)*4,Nn=Math.floor(hi),Ai=Be((hi-Nn)/.82,0,1),gi=at<7.7;ne.scale.setScalar(Math.max(.001,br((at-.15)/.4)*$e)),He.forEach((cs,ti)=>{cs.position.y=Math.max(0,Math.sin(at*7.5-ti*.9))*.09}),te.forEach((cs,ti)=>{let ei=at<3.3?0:ti<Nn?1:ti===Nn?Ai:0,Ki=gi?ei:ei*(1-oe((at-7.7)/.25));cs.o.visible=Ki>.02,cs.o.scale.x=Math.max(.001,Ki)});let ws=M(.26,.47+Oe*.02,.56);Fe.scale.setScalar(.86),Fe.position.copy(ws).add(M(-.18,.04,.03)),Fe.rotation.set(-.62-Oe*.1,.1,.06),Fe.updateMatrix();let Ts=te[Nn],ls=cs=>oe((cs-.82)/.18),Gs=M(-.15+Ts.w*Ai,.13-Nn*.095+Math.sin(at*31)*.012,.062+(hi-Nn>.82?Math.sin((hi-Nn-.82)/.18*Math.PI)*.07:0)).applyMatrix4(Fe.matrix),ui=M(-.47,.5+Math.sin(at*2)*.015,.46),ki=ui.lerp(Gs.sub(Ee.clone().applyQuaternion(Mt)),Oe),Hs=Mt;Qe.pose({hip:.27,pitch:Oe*.13+Si*.15-$e*.03,roll:$e*.07,twist:Oe*.05,hands:[ws.clone().add(M(.03,-.12,-.05)),ki],grip:[1,Oe>.9?1:0],curl:[.35,[.62,.78,1.15]],turn:[Et,Hs],stiff:190,feet:lt,look:Oe>.5?[.12,-1]:[Kt[0],Kt[1]+.1],joy:at>6.4&&at<7.6,elbow:-.6,idle:Oe>.5?.2:1},et),qt.quaternion.copy(Qe.hands[1].quaternion).invert().multiply(new vi().setFromUnitVectors(M(0,1,0),M(-.8+Math.sin(at*31)*.03*Oe,.36,.5).normalize()))},un=st(),an=new $("#3fa9a3","#1d5a57",dn,1.02,{tall:.98,wide:1,glasses:!0,top:"visor"});an.g.position.set(-.34,0,.34),an.g.rotation.y=.12,x(1.1,1,-.42,.39),x(1.05,.7,.66,.08);let ae=new jt;ae.position.set(.66,.58,.02),ae.rotation.set(-.12,-.34,0),un.add(ae),o(h(.86,1.16,.22,.13,.05),cn,ae),o(h(.8,1.1,.24,.11,.05),"#f0dfc0",ae);let Wn=o(h(.66,.27,.05,.05,.015),z("#dcebd3"),ae,0,.36,.12),Fn=[0,1,2,3,4].map(et=>o(c(.07,.12,.02,.01),cn,ae,.24-et*.115,.36,.15)),Jn=new jt;Jn.position.set(0,.35,.13),ae.add(Jn),yt(Jn,.62,Ti,.02);let Cn=[];for(let et=0;et<3;et++)for(let Kt=0;Kt<3;Kt++)Cn.push(o(c(.17,.17,.1,.04),Kt===2?dn:"#f0a27f",ae,-.23+Kt*.23,.08-et*.215,.15));let Xe=Cn[8];Xe.material=fo(hn);let $t=new jt;an.g.add($t),o(h(.46,.6,.035,.05,.01),se,$t),[[.3,.2],[.24,.12],[.28,.04]].forEach(et=>o(c(et[0],.028,.014,.006),Bs,$t,-.17+et[0]/2,et[1],.02));{let et=o(new Te(.115,.115,.035,36),hn,$t,.06,-.14,.025);et.rotation.x=Math.PI/2;let Kt=new jt;Kt.position.set(.055,-.145,.045),$t.add(Kt),yt(Kt,.42,se,0)}let _n=[.045,.172,0],In=(et,Kt)=>Kt.clone().sub(M(-_n[0],_n[1],_n[2]).applyQuaternion(et)),xn=et=>{let Kt=et.clone().sub(M(.3,.74,.2)).normalize();return ee([Kt.x,Kt.y,Kt.z-.25],[.1,-1,-.2])},Ce=ee([.5,.8,.3],[-.35,.1,.9]),We=ee([.16,-.95,.2],[-.9,0,.3]),de=ee([.25,.9,-.1],[.3,0,1]),Ze=[[.45,0],[.85,4],[1.25,1],[1.65,6],[2.05,5],[2.6,8]],be=(et,Kt)=>{let at=f%8,Oe=D(at,.02,2.85,.25),$e=D(at,3.3,7.1,.4),Si=I(at,4.3,.45)+I(at,4.75,.45)+I(at,6.2,.5),hi=Ze[0],Nn=Ze[0],Ai=0,gi=0;Ze.forEach((ti,ei)=>{at>ti[0]-.25&&(Nn=ti,hi=Ze[Math.max(0,ei-1)]),Ai=Math.max(Ai,I(at,ti[0]-.09,.2)),Cn[ti[1]].position.z=.15,at>ti[0]&&(gi=ei+1)}),Ze.forEach(ti=>{Cn[ti[1]].position.z=Math.min(Cn[ti[1]].position.z,.15-I(at,ti[0]-.05,.22)*.06)}),Fn.forEach((ti,ei)=>{ti.visible=gi>0&&gi<6&&ei<gi}),Jn.scale.setScalar(Math.max(.001,br((at-2.62)/.35)*(1-oe((at-7.6)/.25))));let ws=Cn[hi[1]].position.clone().lerp(Cn[Nn[1]].position,oe((at-Nn[0]+.25)/.2));ws.z=.3-Ai*.1,r.updateMatrixWorld();let Ts=an.g.worldToLocal(ae.localToWorld(ws)),ls=xn(Ts),Gs=In(ls,Ts),ui=M(.44,.76+Math.sin(at*5)*.025,.34),ki=M(.46,.5,.2),Hs=ki.clone().lerp(ui,$e*D(at,3.9,6.6,.35)).lerp(Gs,Oe),cs=M(-.45,.44,.2).lerp(M(-.45,.62,.36),$e);an.pose({hip:.27,pitch:Oe*.07+Si*.14,twist:Oe*.5-$e*.06,roll:$e*.05,hands:[Hs,cs],curl:[Oe>.4?[.05,1.55,1.7]:$e>.5?[.1,.25,.4]:.6,$e>.3?1.35:.6],grip:[Oe>.95,0],turn:[Oe>.3?ls:$e>.4&&at>3.9&&at<6.6?Ce:0,$e>.3?de:0],stiff:210,feet:lt,look:Oe>.5?[.95,-.35]:at>3.4&&at<4.1?[-.5,-.3]:Kt,joy:at>4.2&&at<7,elbow:-.55,idle:Oe>.5?.2:1},et),$t.position.copy(an.hands[1].position).add(M(-0,.33,.04)),$t.rotation.set(-.08,.12,.08+Math.sin(at*2.2)*.03),$t.scale.setScalar(Math.max(.001,br((at-3.35)/.45)*(1-oe((at-7.05)/.3))))},$n=st(),rn=new $("#e8705c","#8a2f26","#2f4a6b",1,{tall:1,wide:1.02,top:"beret",tash:"#4a1d18"});rn.g.position.set(-.46,0,.36),rn.g.rotation.y=.1,x(1.1,1,-.46,.41),x(1.15,.7,.62,.02);let Mn=new jt;Mn.position.set(.62,.92,-.05),Mn.rotation.set(-.05,-.3,0),$n.add(Mn),o(h(.98,1.78,.18,.18,.05),cn,Mn),o(h(1,1.8,.09,.19,.03),"#a8adb5",Mn),o(h(.86,1.66,.04,.13,.012),se,Mn,0,0,.08),o(h(.26,.07,.04,.034,.01),cn,Mn,0,.73,.1);let En=[kn,Ti,"#8f7ad0"].map(et=>new _e(et)),Pn=z(kn),Kn=z(hn),ci=o(h(.72,.5,.09,.08,.03),Pn,Mn,0,.36,.12),os=o(new Pe(.1,24,18),se,ci,.18,.08,.04);os.scale.z=.4;let bn=[[.5,0],[.36,-.08]].map(et=>o(c(et[0],.042,.03,.012),et[1]?Bs:cn,Mn,-.36+et[0]/2,et[1],.11)),mi=[-1,1].map((et,Kt)=>o(h(.34,.3,.08,.06,.025),Kt?dn:"#7fbfb6",Mn,et*.19,-.29,.12)),Ln=o(h(.72,.19,.1,.09,.035),Kn,Mn,0,-.6,.13);o(c(.26,.035,.03,.012),se,Ln,0,0,.05);let wn=ee([-.5,.8,.3],[.35,.1,.9]),Qn=[[.75,0,-.58],[2,.02,.34],[3.1,-.19,-.29]],ve=(et,Kt)=>{let at=f%7.8,Oe=Math.floor(f/7.8),$e=D(at,.1,3.45,.3),Si=D(at,3.9,7.3,.35),hi=Qn[0],Nn=hi,Ai=0;Qn.forEach((ei,Ki)=>{at>ei[0]-.5&&(Nn=ei,hi=Qn[Math.max(0,Ki-1)]),Ai=Math.max(Ai,I(at,ei[0]-.12,.26))});let gi=oe((at-Nn[0]+.5)/.4),ws=M(en(hi[1],Nn[1],gi),en(hi[2],Nn[2],gi),.31-Ai*.12);r.updateMatrixWorld();let Ts=rn.g.worldToLocal(Mn.localToWorld(ws)),ls=xn(Ts),Gs=In(ls,Ts);Ln.position.z=.13-I(at,.7,.22)*.05;let ui=I(at,.85,.5),ki=I(at,2.05,.5),Hs=I(at,3.15,.5);ci.position.z=.12+ui*.12+ki*.16,ci.scale.setScalar(1+ki*.08),Pn.color.lerp(En[(Oe+(at>2.05?1:0))%3],Math.min(1,et*9)),mi.forEach((ei,Ki)=>{ei.position.z=.12+ui*.08+(Ki?I(at,3.3,.5):Hs)*.16,ei.rotation.z=(Ki?-1:1)*oe((at-3.15-Ki*.15)/.5)*Math.PI/2*(at<7.7?1:0)}),bn.forEach((ei,Ki)=>{ei.scale.x=at>.85&&at<1.6?Math.max(.05,oe((at-.95-Ki*.12)/.35)):1,ei.position.x=-.36+(Ki?.36:.5)/2*ei.scale.x});let cs=M(.5,.8+Math.sin(at*3)*.02,.4).lerp(M(.46,.5,.2),1-Si).lerp(Gs,$e),ti=M(-.45,.46,.18).lerp(M(-.5,.78+Math.sin(at*7)*.03,.26),D(at,4.3,6.4));rn.pose({hip:.27+oe((Nn[2]+.1)*1.5)*$e*.05,pitch:$e*.05+(I(at,4.6,.45)+I(at,5.05,.45))*.14,twist:$e*.45+Si*.08,roll:Si*-.05,hands:[cs,ti],curl:[$e>.4?[.05,1.55,1.7]:Si>.4?[.08,.2,.35]:.6,at>4.3&&at<6.6?[.1,.2,.35]:.6],grip:[$e>.95,0],turn:[$e>.3?ls:Si>.4?Ce:0,at>4.3&&at<6.6?wn:0],stiff:200,feet:lt,look:$e>.5?[.95,Nn[2]*.7]:Kt,joy:Si>.5,elbow:-.5,idle:$e>.5?.2:1},et)},tn=st(),mn=new $("#f2b93b","#8a5f14",se,.98,{tall:1.06,wide:.95});mn.g.position.set(-.5,0,0),mn.g.rotation.y=.1,x(1.05,1,-.5,.05),x(.62,.55,.16,.22),x(.95,.8,.82,-.05);let On=ut();o(new Te(.15,.19,.4,40),se,tn,.16,.2,.22),o(new Te(.17,.17,.05,40),cn,tn,.16,.42,.22);let jn=o(new Pe(.12,36,20,0,Math.PI*2,0,Math.PI/2),hn,tn,.16,.44,.22);o(new Te(.34,.38,.1,56),cn,tn,.82,.05,-.05),o(new Te(.27,.27,.04,48),dn,tn,.82,.11,-.05);let je=new jt;tn.add(je),o(new Qs(new ms([[0,.12],[.13,.12],[.2,.3],[.225,.55],[.19,.82],[.11,1.02]].map(et=>new P(et[0],et[1],0))).getPoints(40).map(et=>new pt(Math.max(0,et.x),et.y)),48),se,je),o(new Qs(new ms([[.135,.97],[.1,1.08],[.045,1.2],[0,1.25]].map(et=>new P(et[0],et[1],0))).getPoints(20).map(et=>new pt(Math.max(0,et.x),et.y)),48),hn,je);{let et=o(new zn(.09,.025,14,36),dn,je,0,.68,.2);et.rotation.x=-.12;let Kt=o(new Pe(.085,28,18),kn,je,0,.68,.195);Kt.scale.z=.35,o(new Te(.12,.15,.08,36),cn,je,0,.1,0);for(let Je=0;Je<3;Je++){let at=new ns;at.moveTo(.17,.42),at.quadraticCurveTo(.37,.32,.38,.06),at.quadraticCurveTo(.28,.16,.17,.17),at.closePath();let Oe=new jt;Oe.rotation.y=[0,Math.PI,-Math.PI/2][Je],je.add(Oe),o(u(at,.07,.025),hn,Oe)}}let si=new jt;je.add(si);{let et=o(new Pe(.11,24,18),new Wi({color:"#f59a2b",toneMapped:!1}),si,0,-.08,0),Kt=o(new Pe(.06,20,14),new Wi({color:"#ffe9a8",toneMapped:!1}),si,0,-.02,.07);et.scale.y=1.9,Kt.scale.y=1.7,et.castShadow=Kt.castShadow=!1}let Ar=Array.from({length:12},(et,Kt)=>{let Je=o(new Pe(.15,24,18),"#fff6e6",tn);return Je.a=Kt/12*Math.PI*2,Je.w=.7+Kt*37%10/16,Je}),zi=ee([.95,-.05,.3],[0,-1,0]),bs=(et,Kt)=>{let at=f%7.6,Oe=I(at,1.45,.5),$e=D(at,.75,1.95,.3),Si=at-2.2,hi=Si>0?1.5*Si*Si:0,Nn=at>3.25&&at<5.5,Ai=at>1.7&&at<2.3?Math.sin(at*90)*.012:0,gi=at>2.75&&at<5.2;at>2.8&&bs.h!==1&&at<3.3&&(bs.h=1,Ge(On,2.1,0)),at>3.75&&bs.h===1&&(bs.h=2,Ge(On,1.7,0)),at<1&&(bs.h=0),Ge(On,0,et),jn.position.y=.44-Oe*.06;let ws=Nn?.001:at>=5.5?Math.max(.001,br((at-5.5)/.55)):1-oe((hi-.45)/.95)*.999;je.visible=!Nn,je.position.set(.82+Ai,.08+(at>=5.5?0:hi),-.05),je.scale.setScalar(ws),je.rotation.z=Ai*1.5,je.rotation.y=-.25,si.visible=at>1.75&&!Nn&&at<5,si.scale.set(1,.8+Math.sin(at*55)*.25,1),Ar.forEach(ui=>{let ki=Be((at-1.8-ui.w%.3)/1.5,0,1),Hs=.12+oe(ki)*.34*ui.w;ui.visible=ki>0&&ki<1,ui.position.set(.82+Math.cos(ui.a)*Hs*1.05,.1+ki*.26*ui.w,-.05+Math.sin(ui.a)*Hs),ui.scale.setScalar(Math.max(.001,Math.sin(Math.pow(ki,.6)*Math.PI)*ui.w))}),r.updateMatrixWorld();let Ts=mn.g.worldToLocal(tn.localToWorld(M(.07,.575-Oe*.06+(at<1.4?.12*oe((at-.9)/.3):0),.2))),ls=M(.44,.5,.2).lerp(Ts,$e),Gs=M(-.44,.48,.2);gi&&(ls.set(.54,1.06+Math.sin(at*9)*.05+On.y,.16),Gs.set(-.54,1.06-Math.sin(at*9)*.05+On.y,.16)),mn.pose({hip:.27-Oe*.05,pitch:$e*.1+Oe*.1,twist:$e*.22,jump:On,hands:[ls,Gs],curl:[gi?.15:$e>.5?.12:.6,gi?.15:.6],grip:[$e>.97,0],turn:[$e>.3?zi:0,0],stiff:230,feet:lt,look:$e>.4&&at<1.6?[.6,-.5]:at>1.8&&at<4.4?[.6,Be(-.2+hi,-.2,1)]:Kt,joy:gi||at<.7,elbow:gi?.2:-.6,idle:1},et)},Oc=[he,be,ve,bs],Bt=[Ae,un,$n,tn],Bn=[0,0,0,0],Dn=2.16,ks=1.2,Vs=9;s.aspect=ks,s.fov=2*Math.atan(Dn/2/Vs)*180/Math.PI,s.position.set(.13,1.62,Vs),s.lookAt(.13,.99,0),s.updateProjectionMatrix();let Wf=(et,Kt,Je,at)=>{if(Bt.forEach((Oe,$e)=>{Oe.visible=$e===et}),f=Bn[et]+=Kt,Oc[et](Kt,Je||[0,.05]),at){Df(!0),e.render(n,s);let Oe=at.canvas;at.clearRect(0,0,Oe.width,Oe.height),at.drawImage(e.domElement,0,0,Oe.width,Oe.height)}};return go="",{draw:Wf,clocks:Bn,size:(et,Kt)=>{e.setPixelRatio(1),e.setSize(et,Kt,!1)},asp:ks}}if(t)return Pt();let Ht=[],Yt=[0,1,2].map(M=>{let D=new jt,I=new jt;return D.rotation.y=M*Math.PI*2/3,D.add(I),r.add(D),{g:I,turn:D,bits:[],s:M?0:1,live:!M}});m=Yt[0];let Lt=o(new Te(2.86,2.86,.2,160),"#f1dfc3",r,0,-.1,0);o(new Te(2.9,2.9,.07,160),cn,r,0,-.21,0);{let M=o(new zn(2.835,.026,12,160),"#f1dfc3",r,0,-.012,0);M.rotation.x=Math.PI/2}for(let M=0;M<36;M++){let D=M/36*Math.PI*2,I=o(new Di(.018,.06,4,8),M%12?"#c9b391":hn,r,Math.sin(D)*2.86,-.1,Math.cos(D)*2.86);I.castShadow=!1}let Zt=(M,D=0)=>{let I={o:M,home:M.position.clone(),hr:M.rotation.clone(),off:new P,v:new P,r:new P,rv:new P,free:0,delay:D};return m.bits.push(I),I},ze=new jt;ze.position.set(-.35,1.62,-.25),m.g.add(ze),o(h(4.5,3.24,.3,.22,.055),se,ze),o(h(4.52,.52,.33,.22,.055),Yi,ze,0,1.37,.005),x(5.4,1.1,-.35,-.2),[hn,dn,Ti].forEach((M,D)=>{let I=o(new Pe(.082,20,14),M,ze,-1.98+D*.26,1.37,.17);I.scale.z=.5,Zt(I,.1+D*.05)}),Zt(o(c(1.9,.17,.1,.05),se,ze,.5,1.37,.17),.2),[[1.62,.3,.72],[1.22,.3,.31]].forEach((M,D)=>Zt(o(c(M[0],M[1],.16,.08),cn,ze,-1.92+M[0]/2,M[2],.2),.25+D*.1)),[[1.5,-.08],[1.32,-.28],[.9,-.48]].forEach((M,D)=>Zt(o(c(M[0],.09,.08,.04),Bs,ze,-1.92+M[0]/2,M[1],.17),.45+D*.06));let re=Zt(o(c(1.04,.38,.2,.1),hn,ze,-1.4,-.98,.22),.7);o(c(.5,.07,.04,.02),se,re.o,0,0,.1),o(c(1.96,2,.06,.03),"#efe4d2",ze,.98,-.32,.14);let pe=new jt;m.g.add(pe);let ke=[Ti,kn,dn,Yi],it=0,St=o(c(1.84,1.88,.16,.078),Oi({color:ke[0],roughness:.5,clearcoat:.35,clearcoatRoughness:.45}),pe),mt=o(new Pe(.27,28,20),se,pe,.38,.3,.08);mt.scale.z=.35;let kt=(M,D,I,z,st)=>{let lt=o(new Te(M,M,.08,48,1,!1,Math.PI/2,Math.PI),z,pe,D,I,st);return lt.rotation.x=Math.PI/2,lt};kt(.52,-.28,-.86,cn,.1),kt(.4,.4,-.86,se,.13);let bt="#8d9299",ye=o(new zn(.085,.026,12,28),bt,pe,0,1,0);o(c(.26,.07,.12,.03),bt,pe,0,.93,0);let Wt=new jt;m.g.add(Wt);{let M=o(new zn(.085,.028,12,28,Math.PI*1.45),bt,Wt,0,0,0);M.rotation.set(0,Math.PI/2,0),M.rotation.z=Math.PI*.72,o(new Te(.03,.04,.13,14),bt,Wt,0,.15,0),o(new Pe(.05,16,12),hn,Wt,0,.23,0)}let Re=fo("#b98552",.85),De=o(new Te(.027,.027,1,12),Re,m.g),Ye=o(new Te(.027,.027,1,12),Re,m.g),O=o(new Te(.027,.027,1,12),Re,m.g),nn=new jt;nn.position.set(1.93,1.24,.92),nn.rotation.set(-.05,-.16,0),m.g.add(nn),o(h(1.32,2.48,.24,.24,.05),cn,nn),o(h(1.35,2.51,.11,.25,.03),"#a8adb5",nn),o(h(1.16,2.32,.04,.17,.012),se,nn,0,0,.117),o(h(.36,.1,.04,.049,.012),cn,nn,0,1.02,.145),x(1.9,.9,1.93,.95),Zt(o(c(.92,.62,.13,.06),kn,nn,0,.56,.18),.5),[[Yi,-.24,.02],[dn,.24,.02],[Ti,-.24,-.45],[hn,.24,-.45]].forEach((M,D)=>Zt(o(c(.42,.4,.13,.06),M[0],nn,M[1],M[2],.18),.6+D*.08)),Zt(o(c(.92,.24,.12,.055),cn,nn,0,-.88,.17),.95);let Me=new $(kn,"#34427a",dn,1,{tall:1.13,wide:.92}),sn=new $(Yi,"#7d3f2b",se,.82,{tall:.92,wide:1.1,glasses:!0}),xt=3.24,gn=.63,ie=-.25;Me.g.position.set(gn,xt,ie-.02),sn.g.position.set(-.02,1.23,0),nn.add(sn.g),m=Yt[1];let Jt=new jt;Jt.position.set(-.12,2.1,.05),Jt.rotation.set(-.07,.1,0),m.g.add(Jt),x(3.2,1.2,-.12,.1),x(1.35,1.35,1.72,1.08),x(1.05,1.05,-1.52,1.5),o(h(2.3,4.14,.34,.4,.07),cn,Jt),o(h(2.34,4.18,.16,.42,.04),"#a8adb5",Jt);let E=o(h(2.06,3.9,.06,.3,.02),Oi({color:se,roughness:.45,clearcoat:.5,clearcoatRoughness:.3}),Jt,0,0,.165);o(h(.62,.16,.06,.079,.02),cn,Jt,0,1.72,.2),[[1.19,.75,.5],[-1.19,.95,.3],[-1.19,.5,.3]].forEach(M=>o(c(.06,M[2],.1,.028),"#8b9098",Jt,M[0],M[1],0));let v=Zt(o(h(1.62,.42,.18,.2),Oi({color:hn,roughness:.5,clearcoat:.4}),Jt,0,-1.4,.28),.9),H=o(u((()=>{let M=new ns;return M.moveTo(-.07,-.1),M.lineTo(.11,0),M.lineTo(-.07,.1),M.closePath(),M})(),.06,.012),se,v.o,0,0,.1),ct=[0,1,2].map(M=>o(new Pe(.05,16,12),Bs,Jt,-.2+M*.2,-1.77,.21)),K=[0,1,2].map(()=>{let M=new jt;return M.position.z=.2,Jt.add(M),{g:M,els:[]}}),dt=(M,D)=>(K[M].els.push(D),D);dt(0,o(h(.98,.3,.1,.149),cn,K[0].g,-.42,1.3,.04));let wt=dt(0,o(new Te(.16,.16,.08,28),dn,K[0].g,.72,1.3,.06));wt.rotation.x=Math.PI/2;let j=[Yi,kn,dn,Ti,hn,kn,dn,Yi,Ti],tt=j.map((M,D)=>{let I=dt(0,o(h(.52,.52,.16,.14),M,K[0].g,-.6+D%3*.6,.72-(D/3|0)*.6,.07)),z=D%4,st=z===0?o(new Pe(.13,20,14),se,I,0,0,.07):z===1?o(h(.21,.21,.07,.04,.015),se,I,0,0,.1):z===2?o(new zn(.1,.036,10,26),se,I,0,0,.09):o(u(d(.15,0,Math.PI),.07,.015),se,I,0,-.06,.1);return z===0&&(st.scale.z=.4),z===1&&(st.rotation.z=Math.PI/4),I});dt(0,o(h(1.72,.15,.07,.074),Bs,K[0].g,0,-.98,.03));let vt=dt(0,o(h(.9,.15,.1,.074),Ti,K[0].g,-.41,-.98,.085)),Nt=new jt;Nt.position.set(0,.6,.1),K[1].g.add(Nt),dt(1,Nt);{let M=o(new Te(.8,.8,.1,64),"#121113",Nt);M.rotation.x=Math.PI/2,[.7,.58,.46].forEach(z=>o(new zn(z,.009,6,64),"#5b5960",Nt,0,0,.05));let D=o(new Te(.31,.31,.04,40),hn,Nt,0,0,.05);D.rotation.x=Math.PI/2,o(u(d(.3,0,Math.PI),.05,.01),dn,Nt,0,0,.06);let I=o(new Te(.045,.045,.08,20),se,Nt,0,0,.07);I.rotation.x=Math.PI/2}let L=new jt;L.position.set(.8,1.42,.16),K[1].g.add(L),dt(1,L),o(new Pe(.09,18,14),Bs,L);{let M=o(new Te(.026,.026,.78,12),Bs,L,-.13,-.36,.02);M.rotation.z=-.35}o(h(.12,.2,.09,.03),dn,L,-.27,-.75,0);let Q=[0,1,2,3,4,5,6].map(M=>{let D=new jt;return D.position.set(-.72+M*.24,-1.05,.05),K[1].g.add(D),dt(1,D),o(c(.14,1,.1,.045),[Yi,dn,hn,kn,hn,dn,Yi][M],D)});dt(2,o(h(1.76,1.95,.1,.22),"#8fc49a",K[2].g,0,.5,.03)),[[-.55,1.12,.42,.36],[.52,.1,.46,.4],[-.52,.02,.34,.3]].forEach((M,D)=>dt(2,o(h(M[2],M[3],.18+D*.05,.06),[se,Yi,dn][D],K[2].g,M[0],M[1],.13)));let ot=new ms([[-.74,-.32],[-.12,-.28],[-.1,.38],[.02,.72],[.55,.74],[.6,1.16]].map(M=>new P(M[0],M[1],.09))),gt=dt(2,o(new Kr(ot,60,.07,10),se,K[2].g));gt.scale.z=1;let _t=new jt;K[2].g.add(_t),dt(2,_t);{let M=o(new Te(.13,.012,.26,24),hn,_t,0,.14,0);o(new Pe(.15,24,18),hn,_t,0,.3,0),o(new Pe(.06,16,12),se,_t,0,.31,.11)}let Tt=new jt;K[2].g.add(Tt),dt(2,Tt),o(h(.3,.17,.14,.06),kn,Tt,0,0,.06),o(h(.15,.13,.1,.04),se,Tt,-.01,0,.15),dt(2,o(h(1.76,.42,.1,.12),cn,K[2].g,0,-.86,.04)),dt(2,o(h(.72,.09,.05,.044,.012),se,K[2].g,-.4,-.79,.11)),dt(2,o(h(.46,.07,.05,.034,.012),Bs,K[2].g,-.53,-.94,.11));let ue=[se,"#2c2a3d","#eaf1e4"].map(M=>new _e(M)),ht=[hn,dn,Ti].map(M=>new _e(M)),xe=new jt;xe.position.set(1.08,1.98,.24),Jt.add(xe),o(new Pe(.21,28,20),hn,xe),o(c(.05,.17,.05,.02),se,xe,0,0,.2);let Xt=new $(Ti,"#24543f",dn,1,{tall:1.02,wide:.98,top:"phones"});Xt.g.position.set(1.72,0,1.08),Xt.g.rotation.y=-.16;let Dt=o(new Te(.42,.46,.26,72),Yi,m.g,1.72,.13,1.08),le=new $("#dd6f86","#7c2f47",kn,.68,{tall:.96,wide:1.06,top:"cap"}),Tn=[[-1.52,.29,1.5,kn,.1],[-1.47,.82,1.48,dn,-.22]].map((M,D)=>{let I=new jt;I.position.set(M[0],M[1],M[2]),I.rotation.y=M[4],m.g.add(I),o(new oa(D?.5:.58,D?.5:.58,D?.5:.58,6,.12),M[3],I);let z=D?o(new zn(.12,.038,10,28),se,I,0,0,.26):o(u(d(.17,0,Math.PI),.06,.015),se,I,0,-.07,.3);return I});le.g.position.set(-1.47,1.07,1.48),le.g.rotation.y=.3;let Vn=new jt;m.g.add(Vn),o(h(.46,.46,.16,.13),hn,Vn);{let M=o(new Pe(.12,20,14),se,Vn,0,0,.07);M.scale.z=.4;let D=o(new Pe(.12,20,14),se,Vn,0,0,-.07);D.scale.z=.4}m=Yt[2];let rr=-.3,ii=new jt;ii.position.set(rr,1.86,-.45),ii.rotation.x=-.05,m.g.add(ii);let ar=[[kn,se,dn,hn],[hn,se,"#ffc59b",cn],[Ti,se,dn,cn],[dn,cn,se,hn]].map(M=>M.map(D=>new _e(D))),Ji=3.5,Ms=3.1;o(h(Ji+.16,Ms+.16,.16,.34),se,ii,0,0,-.06),[-1,1].forEach(M=>{o(new Di(.06,1.9,6,14),"#b98552",ii,M*1.25,-.95,-.3).rotation.set(.12,0,M*.1)});let as=Oi({color:kn,roughness:.5,clearcoat:.35}),or=Oi({color:kn,roughness:.28,clearcoat:.9,clearcoatRoughness:.2}),la=new qn,lr=[new qn,new qn,new qn],zs=Oi({color:kn,roughness:.28,clearcoat:.9,clearcoatRoughness:.2});or.clippingPlanes=[la],zs.clippingPlanes=lr;let _o=o(h(Ji,Ms,.15,.28),zs,ii,0,0,.045),cr=[new qn,new qn,new qn],Ss=Oi({color:kn,roughness:.28,clearcoat:.9,clearcoatRoughness:.2});Ss.clippingPlanes=cr;let Cc=o(h(Ji,Ms,.15,.28),Ss,ii,0,0,.045);x(4.3,1.3,rr,-.5);let xo=x(1.15,1,2,.9);x(.95,.85,-1.72,1.42),x(1.15,.95,-.72,1.88),x(1.5,1.2,.42,1.85),o(h(Ji,Ms,.14,.28),as,ii,0,0,.04),o(h(Ji,Ms,.15,.28),or,ii,0,0,.045);let vo=()=>Oi({color:se,roughness:.45,clearcoat:.4}),yo=()=>u(d(.7,0,Math.PI),.2,.045),Mo=[u(d(.52,0,Math.PI*2),.2,.045),yo(),yo(),new zn(.4,.14,20,56)].map(M=>{let D=vo();return{o:o(M,D,ii,0,0,.2),m:D,p:new P(0,0,.2),v:new P,r:0,s:1,k:0,c:0}}),So=[[[-.62,.5,0,.5],[0,-.34,Math.PI,1.18],[0,1.02,0,.62],[.62,.5,0,.62]],[[-.1,.3,0,1.2],[-.7,-.92,0,1],[.7,-.92,0,1.12],[1.05,.95,0,.56]],[[0,.98,0,.42],[-.14,.1,Math.PI/2,1.3],[.14,.1,-Math.PI/2,1.3],[0,-1.06,0,.6]],[[-.72,.72,0,.72],[.36,.3,0,1.05],[-.36,.3,Math.PI,1.05],[.76,-.72,0,.86]]],ca=[[1,1,2,2],[2,1,3,1],[3,1,2,1],[3,1,2,1]],y=[],N=M=>{let D=Oi({color:ar[0][M],roughness:.5,clearcoat:.35});return y.push({m:D,i:M}),D},Y=new jt;Y.position.set(-1.72,0,1.42),m.g.add(Y),o(new Te(.27,.2,.62,40),se,Y,0,.31,0),o(new Te(.262,.224,.3,40),N(0),Y,0,.32,0),o(new Te(.29,.29,.06,40),cn,Y,0,.64,0);{let M=o(new Pe(.085,20,14),N(1),Y,.05,.33,.235);M.scale.z=.3}let V=new jt;V.position.set(-.72,0,1.86),V.rotation.y=.28,m.g.add(V),o(new oa(.62,.46,.42,5,.05),N(0),V,0,.23,0),o(c(.13,.47,.43,.02),N(2),V,.16,.232,0);{let M=o(u(d(.12,0,Math.PI),.03,.008),N(1),V,-.12,.19,.215)}let W=new jt;W.position.set(.42,.05,2.02),m.g.add(W),[0,1,2,3].forEach(M=>{let D=new jt;D.rotation.y=-.5+M*.34,D.position.y=M*.028,W.add(D);let I=o(h(.24,.78,.035,.05,.01),N(3-M),D,0,0,-.3);I.rotation.x=-Math.PI/2});let ft=new $(dn,"#8a5a12",hn,1,{tall:1.06,wide:1.04,top:"beret",tash:"#5a3416"});ft.g.position.set(2,0,.85);let Vt=new jt;ft.g.add(Vt);{let M=new ns;M.absellipse(0,0,.29,.22,0,Math.PI*2);let D=o(u(M,.05,.015),"#c99763",Vt);D.rotation.x=-Math.PI/2,[[-.14,.06,hn],[-.02,-.11,kn],[.13,-.06,Ti],[.12,.09,se]].forEach(I=>{let z=o(new Pe(.055,16,12),I[2],Vt,I[0],.03,I[1]);z.scale.y=.5})}let Rt=o(new Te(.034,.034,1,24),"#c08a55",m.g),Ct=new jt,Qt=new jt;m.g.add(Ct),Ct.add(Qt);let ce=Oi({color:kn,roughness:.3,clearcoat:.9,clearcoatRoughness:.2}),Ne="#9aa0a8";{let M=o(new Te(.128,.128,.62,48),se,Qt),D=o(new Te(.142,.142,.54,48),ce,Qt);M.rotation.z=D.rotation.z=Math.PI/2,[-.27,.27].forEach(z=>{let st=o(new zn(.128,.015,10,40),ce,Qt,z,0,0);st.rotation.y=Math.PI/2});let I=(z,st,lt,yt)=>{let ut=o(new Te(.02,.02,1,16),Ne,Ct);w(ut,new P(z,st,0),new P(lt,yt,0)),o(new Pe(.02,16,12),Ne,Ct,lt,yt,0)};I(.27,0,.4,0),I(.4,0,.4,-.23),I(.4,-.23,0,-.27),I(0,-.27,0,-.36),o(new Te(.046,.04,.2,24),hn,Ct,0,-.42,0)}let Ot={x:0,y:0,on:0},Se=Math.PI*2/3,yn=-.4,Gt={rot:0,v:0,at:0,nod:yn,pitch:0,idle:0},Ue=null,fn=null,zt=0,Gn=0,Ve=()=>({y:0,v:0,q:0,qv:0,crouch:0,pend:0,wind:0}),oi=Ve(),Un=Ve(),$i=Ve(),li=Ve(),Mi=Ve(),me=(M,D,I)=>{if(D){!M.y&&!M.pend&&(M.pend=D,M.wind=.17);return}I&&(M.pend&&(M.wind-=I,M.wind<=0&&(M.v=M.pend,M.pend=0,M.y=.001,M.qv-=2.6)),M.crouch+=((M.pend?1:0)-M.crouch)*Math.min(1,I*(M.pend?17:30)),M.y>0&&(M.v-=11*I,M.y+=M.v*I,M.y<=0&&(M.qv+=Math.min(5.2,-M.v*1.9),M.y=0,M.v=0)),M.qv+=(-M.q*380-M.qv*15)*I,M.q+=M.qv*I)},Hn=.99,Ei=1.3,pn=ie+.25,It=(M,D,I)=>new P(M,D,I),Bi=9.8,Tr=M=>(M%3+3)%3,ha=99,Ic=[],Pc=new P;function Lc(M){ha>.9&&(xu=mo,Ic.length||(Ic=wr.filter(I=>I!==mo).sort(()=>Math.random()-.5)),mo=Ic.pop(),ha=0,Pc.copy(M||r.localToWorld(new P(0,2,1))),po.uO.value.copy(Pc),po.uR.value=0);let D=new P;Yt[Tr(Gt.at)].bits.forEach(I=>{I.o.getWorldPosition(D),I.wait=D.distanceTo(Pc)/7.5}),me(oi,1.3,0),me($i,2.1,0),me(li,2.1,0),me(Mi,2.1,0),me(Un,1.5,0),Gn=1.6}function vu(M){M.bits.forEach(D=>{D.off.set(.3+Math.random()*.9,.4+Math.random()*1.1,.8+Math.random()*1.1),D.v.set(0,0,0),D.r.set(Math.random()*2.4,Math.random()*2.4,0)})}let Bf=(M,D)=>M.forEach(I=>{I.wait!==void 0&&(I.wait-=D,I.wait<=0&&(I.wait=void 0,I.v.z+=3.2,I.rv.y+=2.4)),I.free>0?(I.free-=D,I.v.y-=9*D,I.off.addScaledVector(I.v,D),I.r.addScaledVector(I.rv,D),I.free<=0&&I.v.multiplyScalar(.3)):I.off.lengthSq()+I.v.lengthSq()+I.r.lengthSq()>1e-7&&(I.v.addScaledVector(I.off,-95*D).multiplyScalar(Math.exp(-9.5*D)),I.off.addScaledVector(I.v,D),I.rv.addScaledVector(I.r,-95*D).multiplyScalar(Math.exp(-10*D)),I.r.addScaledVector(I.rv,D)),I.off.z<0&&(I.off.z=0,I.v.z=Math.abs(I.v.z)*.25),I.o.position.copy(I.home).add(I.off),I.o.rotation.set(I.hr.x+I.r.x,I.hr.y+I.r.y,I.hr.z+I.r.z)});function yu(M,D){let I=yu,z=f%Bi;z<(I.u||0)&&(it=(it+1)%ke.length,St.material.color.set(ke[it])),I.u=z;let st=4,lt=1.3,yt=.82,ut=lt+st*yt,Ge=Be((z-lt)/yt,0,st),Ae=Math.min(st-1,Math.floor(Ge)),Qe=Be(Ge-Ae,0,1),Fe=Be((Qe-.24)/.5,0,1),te=1-Math.pow(1-Fe,2.4),qt=Qe>.74?Math.sin((Qe-.74)/.26*Math.PI)*.1:0,Ee=(Ae+te-qt)/st,Mt=z>1.2&&z<ut+.3,Et=oe((z-ut)/.32),ne=oe((z-9.15)/.4),He=br((z-.05)/.5),he=ut+.3,un=z>lt&&z<ut?Math.sin(Math.min(1,Fe)*Math.PI):0,an=Mt?Math.sin(z*4.6)*.055*(1-Et)*(.5+un*.5):0,ae=en(Hn,Ei,Ee)+en(0,.02,Et),Wn=en(1.05-Ee*.4,pn,Et),Fn=gn+an*.8;pe.position.set(Fn,ae+(z<.55?(1-He)*1.4:0),Wn),pe.rotation.set(0,an,an*.9),pe.scale.setScalar(Math.max(.001,(z<.55?Be(He,.001,1.1):1)*(1-ne))),z>=he&&!I.hit&&(I.hit=1,zt=1,I.hop=0,me(Un,1.5,0)),z<he-.2&&(I.hit=0,I.hop=9),I.hop<2&&z>he+.32+I.hop*.78&&(I.hop++,me(oi,2.2,0));let Jn=Math.sin(zt*18)*zt*zt*.018;ze.rotation.x=-Jn*1.4,ze.position.y=1.62+Jn*.6,mt.position.y=z<he+.1?-.45:en(-.45,.3,br((z-he-.2)/.7)),mt.visible=z>he+.16;let Cn=z>he+.2&&z<he+1.75,Xe=z>he+1.95&&z<he+3.1,$t=z>lt&&z<ut,_n=z>.98&&z<he+.06,In=Ae%2,xn=.5,Ce=$t?Ae%2?-1:1:0,We=[0,1].map(je=>{let si=je?-1:1,Ar=It(si*.37,.33,.1);if(_n){if(!$t)return It(si*.02,z<lt?je?.44:.16:.56-je*.2,xn-.02);if(je===In)return It(si*.012,en(.15,.6,te)-qt*.1,xn-te*.06);let zi=oe((Qe-.1)/.55);return It(si*(.012+Math.sin(zi*Math.PI)*.13),en(.6,.15,zi),xn-.06+zi*.06+Math.sin(zi*Math.PI)*.16)}if(Cn)return It(si*(.5+Math.sin(f*9+je)*.04),1.16+Math.sin(f*9+(je?Math.PI:0))*.17,.16).add(It(0,oi.y-oi.crouch*.5,0));if(Xe&&!je){let zi=(z-he-1.95)/1.15;return It(en(-.12,.34,oe(zi*1.5-.2)),1.02-oe(zi*3-2)*.5,.4-oe(zi*3-2)*.2)}return z<.98?It(si*.3,.3,.34):Ar}),de=_n||z<.98,Ze=Me.tread([It(.17,0,de?.15:.05),It(-.17,0,de?-.14:.03)],M);Me.pose({hip:_n?$t?.195+te*.075:.2:z<.98?.22:.27,pitch:$t?en(.3,-.34,te)+qt*.6:_n?.22:z<.98?.36:Xe?.1:0,twist:Ce*en(-.26,.24,te),roll:Ce*en(.06,-.07,te),z:$t?en(.02,-.13,te):0,squint:$t?Math.sin(Fe*Math.PI):Xe?.7:0,jump:oi,hands:We,grip:[_n&&z>1.18,_n&&z>1.18],feet:Ze.map(je=>je.p),toe:Ze.map(je=>je.r),look:_n?[0,en(-1,.3,$t?te:0)]:z<.98?[.1,-1]:D||(Xe?[-.2,-.2]:[Math.sin(f*.8)*.7,.1]),joy:Cn,curl:_n?[1.75,1.75]:Cn?[oi.y>.02?0:1.75,oi.y>.02?0:1.75]:Xe?[.3,1.2]:z<.98?[.2,.2]:[1.2,1.2],elbow:Cn?-.2:_n?-.5:Xe?.1:-.25,idle:_n?0:1},M);let be=z>1.2&&z<he+.02,$n=oe((z-.8)/.4),rn=pe.localToWorld(It(0,1.06,0));zf.worldToLocal(rn),ye.visible=z<he+.1,Wt.visible=z>.86&&z<he+.04,De.visible=Ye.visible=O.visible=Wt.visible;let Mn=je=>Me.hands[je].position.clone().multiplyScalar(Me.g.scale.x).add(Me.g.position),En=Mn(0),Pn=Mn(1),Kn=En.y<Pn.y?En:Pn,ci=En.y<Pn.y?Pn:En,os=Kn.clone().add(It(0,-.55,.25)),bn=be?rn:os.lerp(rn,$n),mi=Kn.clone().sub(bn).normalize();Wt.position.copy(bn).addScaledVector(mi,.02),Wt.quaternion.setFromUnitVectors(S,mi);let Ln=bn.clone().addScaledVector(mi,.23);w(De,Ln,Kn),w(Ye,Kn,ci),w(O,ci,It(gn-.3,xt+.04,ie-.08));let wn=z>he+.25&&z<he+1.7,Qn=!wn&&(Gn>0||z>8&&z<9.6),ve=$t?te:0,tn=Math.abs(Math.sin(f*10.5)),mn=Math.sin(f*2.1),On=Math.sin(f*2.1+2.2),jn=wn?1.9:1;sn.pose({hip:0,z:-.02,pitch:wn?.06:$t?en(-.12,.12,ve):Qn?-.05:-.15,roll:Qn?-.1:0,twist:Qn?.12:0,jump:Un,squash:wn?tn*.03:0,hands:wn?[It(.04+(1-tn)*.22,.4,.47),It(-.12-(1-tn)*.22,.4,.47)]:[Qn?It(.72+Math.sin(f*8.4)*.19,.98-Math.sin(f*8.4)*.1,.16):$t?It(.52,en(.52,1,ve),.1):It(.42,0,-.1),It(-.42,0,-.1)],curl:[Qn?0:wn?.05:$t?1.75:.9,wn?.05:.9],stiff:wn||Qn?420:170,elbow:Qn?-.55:wn?-.7:-.45,feet:[It(.17,-.3+mn*.035*jn,.35+mn*.1*jn),It(-.17,-.3+On*.035*jn,.35+On*.1*jn)],toe:[-.25-mn*.2,-.25-On*.2],look:D&&!$t?D:$t||wn?[-.5,.95]:Qn?[-.1,.1]:[Math.sin(f*.6)*.7,0],joy:Qn||wn||$t&&Fe>.3},M)}let zf=Yt[0].g,kf=[ee([-.1,.55,.8],[-1,0,0]),ee([.1,.55,.8],[1,0,0])];function Mu(M,D){let z=Math.floor(f/4.6),st=f%4.6,lt=.82,yt=Mu;yt.on===void 0&&(yt.on=z%3,yt.a=f-9),st>=lt&&yt.k!==z&&(yt.k!==void 0&&(yt.was=yt.on,yt.on=(yt.on+1)%3,yt.a=f),yt.k=z);let ut=f-yt.a,Ge=st>lt-.06&&st<lt+.16?1:0;v.o.position.z-=Ge*.08;let Ae=Math.min(1,M*7);if(E.material.color.lerp(ue[yt.on],Ae),v.o.material.color.lerp(ht[yt.on],Ae),K.forEach((ve,tn)=>{let mn=tn===yt.on,On=mn||tn===yt.was&&ut<.6;ve.g.visible=On,On&&ve.els.forEach((jn,je)=>{let si=mn?Be(br((ut-.18-je*.035)/.42),.001,1.2):1-oe((ut-je*.012)/.2);jn.scale.setScalar(Math.max(.001,si)),jn!==Nt&&jn!==wt&&jn!==_t&&jn!==Tt&&(jn.rotation.y=(1-Math.min(1,si))*1.3)})}),ct.forEach((ve,tn)=>{ve.scale.setScalar(en(ve.scale.x,tn===yt.on?1.55:1,Ae)),ve.material=fo(tn===yt.on?yt.on===1?se:cn:Bs)}),yt.on===0){let ve=Math.floor(ut*2.6)%9,tn=ut*2.6%1;tt.forEach((mn,On)=>{let jn=ut>1&&On===[0,4,8,2,6,1,5,3,7][ve];mn.position.z=.07+(jn?Math.sin(tn*Math.PI)*.32:0),jn&&(mn.rotation.y=oe(tn)*Math.PI*2)}),wt.rotation.z=ut*4,vt.scale.x*=.3+Math.min(.7,ut*.24),vt.position.x=-.86+.45*vt.scale.x}if(yt.on===1&&(Nt.rotation.z=-ut*2.6,Nt.position.z=.1,L.rotation.z=en(.5,0,oe((ut-.5)/.5)),Q.forEach((ve,tn)=>{let mn=.18+.3*Math.abs(Math.sin(f*(3.1+tn*.7)+tn*1.7));ve.scale.y=mn,ve.position.y=mn/2-.12})),yt.on===2){let ve=oe((ut-.5)/2.3),tn=ot.getPoint(ve),mn=ot.getTangent(ve);Tt.position.copy(tn),Tt.position.z=.13,Tt.rotation.z=Math.atan2(mn.y,mn.x);let On=ot.getPoint(1);_t.position.set(On.x,On.y,.16+Math.abs(Math.sin(f*3.4))*.1),_t.rotation.x=.5}let Qe=ut-.5;xe.scale.setScalar(Qe<0?1:1+Math.sin(Math.min(1,Qe/.5)*Math.PI)*.3),xe.rotation.z=Qe>0&&Qe<.8?Math.sin(Qe*26)*.3*(1-Qe/.8):0,Jt.rotation.z=ut<.5?Math.sin(ut*22)*.012*(1-ut*2):0;let Fe=.26,te=oe((st-.18)/.34)*(1-oe((st-.56)/.16)),qt=oe((st-.58)/.2)*(1-oe((st-lt-.16)/.34)),Ee=st>1.35&&st<4.6-.15?1:0,Mt=Ee?yt.on:-1,Et=f*Math.PI*2*1.05,ne=Math.sin(Et),He=Math.abs(Math.cos(Et)),he=v.o.getWorldPosition(It(0,0,0)).add(It(.7,0,.2));Xt.g.worldToLocal(he),he.length()<1.5?yt.at=he.clone():he.copy(yt.at||It(-.75,.6,.2));let un=It(.42,.52,.16),an=It(-.42,.5,.18),ae=0,Wn=0,Fn=0,Jn=.27,Cn=[-.7,.1],Xe=[0,0],$t=0,_n=-.6;if(te>.01&&(an.lerp(It(-.56,1.04,-.02),te),un.lerp(It(.5,.62,.1),te),Fn=.34*te,ae=-.12*te,Jn-=.035*te),qt>.01&&(an.copy(It(-.56,1.04,-.02)).lerp(he,qt),st>lt+.1&&an.copy(It(-.42,.5,.18)).lerp(he,qt),Fn=en(.34,-.42,qt)*(st>lt+.1?qt:1),ae=.2*qt,Jn-=.05*qt,Cn=[-.8,-.5]),Mt===0){let ve=Math.sin(Et*.5);un=It(.42,.82+Math.max(0,ve)*.34,.22),an=It(-.42,.82+Math.max(0,-ve)*.34,.22),Wn=ve*.07,!yt.j&&st>2&&(yt.j=1,me($i,2.1,0))}if(Mt===1){Wn=ne*.15,$t=ne*.075,Jn=.235+He*.05,Fn=Math.sin(Et*.5)*.28;{let ve=Math.sin(Et*.5);un=It(.56+ve*.06,.72+ve*.36,.24-ve*.08),an=It(-.56+ve*.06,.72-ve*.36,.24+ve*.08)}Xe=[Math.max(0,-ne)*.42,Math.max(0,ne)*.42],Cn=[Math.sin(Et*.5)*.5,.1-He*.3]}if(Mt===2){let ve=Be((ut-.5)/2.3,0,1);un=It(.13,.98,.4),an=It(-.52,.62+ve*.34,.34),ae=-.05-ve*.05,Fn=-.2,Cn=[-1,-.2+ve*1.1],_n=-.2}st<1&&(yt.j=0);let In=Xt.tread([It(.17,0,.04),It(-.17,0,qt>.3?.13:.04)],M);Xt.pose({hip:Jn+Fe,x:$t,pitch:ae,twist:Fn,roll:Wn,jump:$i,hands:[un.add(It($t,$i.y,0)),an.add(It(qt>.5?0:$t,$i.y,0))],grip:[0,qt>.9&&st<lt+.1],curl:qt>.05?[.6,0]:te>.1?[.6,.1]:Mt===1?[1.75,1.75]:Mt===0?[.05,.05]:Mt===2?[.3,0]:[.7,.7],stiff:qt>.1||te>.1?420:190,feet:In.map(ve=>ve.p.clone().add(It(0,Fe,0))),toe:In.map((ve,tn)=>ve.r+Xe[tn]),look:D&&!qt&&Mt<0?D:Cn,joy:Mt===0||Mt===1||Mt===2&&st>3.6,squint:Mt===1?.35:0,elbow:_n,idle:Mt===1?0:1},M);let xn=2.3,Ce=f%xn,We=.52,de=1.72,Ze=Be((Ce-We)/(de-We),0,1),be=4*Ze*(1-Ze),$n=.74,rn=Ce>We&&Ce<de,Mn=Ce<We?oe(Ce/.34)*(1-oe((Ce-.38)/.14)):0,En=Ce>.38&&Ce<.8?Math.sin((Ce-.38)/.42*Math.PI):0,Pn=Ce>=de?Math.sin(Be((Ce-de)/.42,0,1)*Math.PI):0,Kn=oe((Ce-1.3)/.3),ci=Math.sin(Math.floor(f/xn)*2.4)*.05,os=Ce>=de?Ce-de:Ce+xn-de,bn=rn?1:At(os,[[0,1],[.22,.5],[.55,.56],[.9,.36],[1.1,1.02]])[0],mi=rn?.21+(1-Kn)*.12*oe((Ce-We)/.3):.2,Ln=rn?ci*Kn:ci*(Ce>=de?1:1-oe(Ce/.4)),wn=le.tread([It(.16+Ln,0,.04),It(-.16+Ln,0,.04)],M,.03,.16,.07);le.pose({hip:.27-Mn*.1+En*.05-Pn*.085,x:Ln,pitch:Mn*.16-En*.12-(rn?.1:0),squash:Mn*.1-En*.09+Pn*.13,jump:Mi,hands:[1,-1].map((ve,tn)=>{if(!rn)return It(ve*.43+Ln,bn+Mi.y,.6);let mn=At(Ce-We,[[0,.43,1.02,.6],[.14,.46,1.16,.46],[.45,.52,.7,.3],[.7,.52,.7,.32],[1,.47,.95,.54],[1.2,.43,1,.6]]);return It(ve*(mn[0]+Math.sin(f*9+tn)*.012)+Ln,mn[1]+Mi.y,mn[2])}),turn:rn&&!(Kn>.4)?0:kf,curl:rn?Kn>.4?[0,0]:[.35,.35]:[.12,.12],grip:[!rn,!rn],stiff:420,feet:wn.map(ve=>ve.p),toe:wn.map(ve=>ve.r+En*.5),look:[rn?ci*3:0,rn?.3+be*.7:Ce<We?-.1+oe((Ce-.3)/.2)*.5:.1],joy:rn&&be>.3,squint:Mn*.6+Pn*.5,elbow:.1,idle:rn?0:.4},M);let Qn=It(rn?ci*Ze:Ln,(rn?en(1.02,1,Ze):bn)+.02+Mi.y,.68).multiplyScalar(le.g.scale.x);Qn.applyAxisAngle(S,le.g.rotation.y).add(le.g.position),Vn.position.copy(Qn),Vn.position.y+=be*1.16,Vn.rotation.set(Ze*Math.PI*2*(Math.floor(f/xn)%3===2?1:0),.2+oe(Ze)*Math.PI*2,be*.2+(rn?0:le.q.ro.x*.6)),Tn[1].rotation.z=Be(le.q.sq.x*.12,-.03,.03)+le.q.ro.x*.15}function Su(M,D){let z=Math.floor(f/11),st=f%11,lt=Su,yt=ar.length,ut=ar[z%yt],Ge=ar[(z+yt-1)%yt],Ae=6,Qe=6,Fe=Ji/Qe,te=Ji/2-Fe/2,qt=Ms/2-.13;lt.k!==z&&(lt.k===void 0&&Mo.forEach((Bt,Bn)=>{Bt.k=z+yt-1;let Dn=So[Bt.k%4][Bn];Bt.p.set(Dn[0],Dn[1],.2),Bt.r=Dn[2],Bt.s=Dn[3],Bt.m.color.copy(Ge[ca[Bt.k%4][Bn]])}),lt.k=z,or.color.copy(ut[0]),zs.color.copy(ut[0]),Ss.color.copy(ut[0]),ce.color.copy(ut[0]),as.color.copy(Ge[0]),y.forEach(Bt=>{lt.first===void 0&&Bt.m.color.copy(Ge[Bt.i])}),lt.first=1);let Ee=Be(st/Ae,0,.9999)*Qe,Mt=Math.floor(Ee),Et=Ee-Mt,ne=oe(Et/.72),He=oe((Et-.72)/.28),he=Mt%2===0,un=he?en(-qt,qt,ne):en(qt,-qt,ne),an=en(te-Mt*Fe,Math.max(-te,te-(Mt+1)*Fe),He),ae=st<Ae,Wn=Ji/2-Mt*Fe,Fn=(Bt,Bn,Dn,ks,Vs)=>Bt.setFromNormalAndCoplanarPoint(It(ks,Vs,0).transformDirection(ii.matrixWorld),ii.localToWorld(It(Bn,Dn,0)));Fn(la,ae?Wn:-9,0,1,0),_o.visible=ae,Fn(lr[0],Wn-Fe,0,1,0),Fn(lr[1],Wn,0,-1,0);let Jn=un+(he?1:-1)*.2*oe((ne-.8)/.2);Fn(lr[2],0,Jn,0,he?-1:1);let Cn=ae&&He>0&&Mt<Qe-1;Cc.visible=Cn,Cn&&(Fn(cr[0],an-.29,0,1,0),Fn(cr[1],Wn-Fe+.002,0,-1,0),Fn(cr[2],0,un,0,he?1:-1)),Mo.forEach((Bt,Bn)=>{Bt.k!==z&&(!ae||Wn-Fe*.6<Bt.p.x)&&(Bt.k=z,Bt.v.z+=5);let Dn=So[Bt.k%4][Bn],ks=Math.min(1,M);Bt.v.x+=(Dn[0]-Bt.p.x)*90*ks,Bt.v.y+=(Dn[1]-Bt.p.y)*90*ks,Bt.v.z+=(.2+Bn*.012-Bt.p.z)*90*ks,Bt.v.multiplyScalar(Math.exp(-10*M)),Bt.p.addScaledVector(Bt.v,M),Bt.p.z<.14&&(Bt.p.z=.14);let Vs=Math.min(1,M*7);Bt.r+=(Dn[2]-Bt.r)*Vs,Bt.s+=(Dn[3]-Bt.s)*Vs,Bt.m.color.lerp(ar[Bt.k%yt][ca[Bt.k%4][Bn]],Vs),Bt.o.position.copy(Bt.p),Bt.o.rotation.z=Bt.r,Bt.o.scale.set(Bt.s,Bt.s,1)}),y.forEach(Bt=>Bt.m.color.lerp(st>Ae*.8?ut[Bt.i]:Ge[Bt.i],Math.min(1,M*5))),[Y,V,W].forEach((Bt,Bn)=>{let Dn=st-Ae*.85-Bn*.14;Bt.position.y=(Bn===2?.05:0)+(Dn>0&&Dn<.5?Math.sin(Dn/.5*Math.PI)*.22:0),Bn<2&&(Bt.rotation.y=(Bn?.28:0)+(Dn>0?oe(Dn/.6)*Math.PI*2:0))});let Xe=st-Ae,$t=ae?un/qt:st>10.35?-1:0,_n=oe((st-8.35)/1.9),In=st>8.35&&st<10.35,xn=Xe>.15&&Xe<1.35,Ce=Xe>1.35&&st<8.2,We=ae?1:st>10.35?oe((st-10.35)/.55):1-oe(Xe/.4),de=ae?oe(($t-.25)/.7):0,Ze=ae?oe((-$t-.1)/.85):st>10.35?We:0;lt.w||(lt.w={x:rr+te+.86,z:.92,vx:0,vz:0,ry:-.3});let be=lt.w,$n=rr+.86+(ae?en(te-Mt*Fe,Math.max(-te,te-(Mt+1)*Fe),oe((Et-.66)/.34)):en(-te,te,_n)),rn=xn||Ce?1.16:In?1.02:.92,Mn=In?1.05:xn?-.75:Ce?.12:-.34;if(M){let Bt=Math.min(M,.05),Bn=be.vx;be.vx+=(($n-be.x)*95-be.vx*19)*Bt,be.vz+=((rn-be.z)*60-be.vz*15)*Bt,be.x+=be.vx*Bt,be.z+=be.vz*Bt,be.ry+=(Mn-be.ry)*Math.min(1,M*6.5),be.a=(be.vx-Bn)/Bt}ft.g.position.set(be.x,0,be.z),ft.g.rotation.y=be.ry,xo.position.set(be.x,.004,be.z);let En=Math.cos(be.ry),Pn=Math.sin(be.ry),Kn=Math.hypot(be.vx,be.vz),ci=[1,-1].map(Bt=>It(be.x+Bt*.16*En+Pn*.04+Be(be.vx*.17,-.24,.24),0,be.z-Bt*.16*Pn+En*.04+Be(be.vz*.17,-.2,.2))),os=ft.tread(ci,M,Kn>.25?.1:.05,Kn>.7?.24:.27,.085),bn=Bt=>{let Bn=Bt.x-be.x,Dn=Bt.z-be.z;return It(Bn*En-Dn*Pn,Bt.y,Bn*Pn+Dn*En)};Ce&&!lt.hop&&(lt.hop=1,me(li,2.3,0)),st>7.550000000000001+.35&&lt.hop===1&&(lt.hop=2,me(li,1.7,0)),st<1&&(lt.hop=0);let mi=xn?Math.max(0,Math.sin((Xe-.5)*9))*(Xe>.5?1:0):0,Ln=In&&ft.side||0,wn=It(-.42,.74+$t*.42,.3),Qn=It(-.66,.6+Ln*.02,.06),ve=It(-.56,1.06+Math.sin(f*9)*.05,.14),tn=It(-.44,.62,.22),mn=(Ce?ve:In?Qn:tn).lerp(wn,We);mn.y+=li.y+(ae?de*.07-Ze*.05:0);let On=Ce?It(.56,.92,.26):In?It(.44,.5,.2+Ln*.14):It(.45,.5+de*.1-Ze*.04,.3);On.y+=li.y,ft.pose({hip:.27+de*.06-Ze*.1,pitch:ae?Ze*.22-de*.1:mi*.16+(In?.07:xn?-.08:0),roll:ae?-$t*.06:0,twist:ae?-.12-$t*.1:-Ln*.12,ax:Be((be.a||0)*En*.006,-.12,.12),jump:li,hands:[On,mn],curl:[1.1,1.75],stiff:ae?420:180,feet:os.map(Bt=>bn(Bt.p)),toe:os.map(Bt=>Bt.r+(Bt.t>=1?de*.55:0)),look:We>.5?[-.75,$t]:xn?[-.8,.5-mi*.6]:In?[.25,.1]:D||[0,.1],joy:Ce,squint:xn?.3:0,elbow:In?-.8:-.45,idle:ae||In?0:1},M),Vt.position.copy(ft.hands[0].position).add(It(.1,.1,.1)),Vt.rotation.set(.32+Be(ft.hq[0].v.y*.1,-.25,.25),.3,-.12-Be(ft.hq[0].v.x*.1,-.25,.25)),ft.g.updateMatrixWorld();let jn=Bt=>Yt[2].g.worldToLocal(ft.g.localToWorld(Bt)),je=jn(ft.hands[1].position.clone()),si=Yt[2].g.worldToLocal(ii.localToWorld(It(ae?an:st>10.2?te:-te,ae?un:st>10.2?-qt:0,.27))),Ar=In?oe((st-8.35)/.4)*(1-oe((st-10.049999999999999)/.3)):0,zi=je.clone().add(It(-.1,1.06,.1).lerp(It(-.62,.78,-.4),Ar)).lerp(si,We);Ct.position.copy(zi),Ct.rotation.set(en(0,-.05,We),en(.35,0,We),en(Math.sin(f*5)*.05+Ar*.6,0,We)),Qt.rotation.x=ae?-un/.142:0,Ct.updateMatrix();let bs=It(0,-.46,0).applyMatrix4(Ct.matrix),Oc=bs.clone().sub(je).normalize();w(Rt,je.clone().addScaledVector(Oc,-.2),bs)}let Vf=[yu,Mu,Su];function Dc(M,D){if(f+=M,Ot.on-=M,zt=Math.max(0,zt-M*2.2),Gn=Math.max(0,Gn-M),me(oi,0,M),me($i,0,M),me(li,0,M),me(Mi,0,M),me(Un,0,M),ha+=M,po.uR.value=ha*7.5,ha>1.6&&(xu=mo),fn)Gt.rot+=(fn.to-Gt.rot)*Math.min(1,M*20),Gt.idle=-14;else if(!Ue){Gt.idle+=M,Gt.idle>13.5&&(Gt.idle=0,ua(Gt.at+1));let z=-Gt.at*Se;Gt.v+=(z-Gt.rot)*34*M,Gt.v*=Math.exp(-8.2*M),Gt.rot+=Gt.v*M}Gt.nod+=((Ot.on>0?Ot.x*.16:Math.sin(f*.35)*.07)+yn-Gt.nod)*Math.min(1,M*3),Gt.pitch+=((Ot.on>0?-Ot.y*.05:0)-Gt.pitch)*Math.min(1,M*3),r.rotation.set(Gt.pitch,Gt.nod+Gt.rot,0);let I=Ot.on>0?[Ot.x,Ot.y]:null;Yt.forEach((z,st)=>{let lt=Math.cos(Gt.rot+st*Se),yt=oe((lt-.18)/.62);yt>.02&&!z.live&&(z.live=!0,vu(z)),yt<=.02&&(z.live=!1),z.g.visible=z.live,z.live&&(z.g.scale.setScalar(Math.max(.02,yt)),z.g.position.y=(1-yt)*-.2,r.updateMatrixWorld(),Bf(z.bits,M),Vf[st](M,I))}),D||(Df(!1),e.render(n,s))}let bu=[].slice.call(document.querySelectorAll(".svc button"));function ua(M){Gt.at=M;let D=Tr(M);bu.forEach((I,z)=>{I.setAttribute("aria-pressed",z===D?"true":"false")}),[].forEach.call(document.querySelectorAll(".svc-p > span"),(I,z)=>{I.classList.toggle("on",z===D),I.setAttribute("aria-hidden",z===D?"false":"true")})}bu.forEach((M,D)=>M.addEventListener("click",()=>{let I=(D-Tr(Gt.at)+4)%3-1;Gt.idle=-14,I?ua(Gt.at+I):Lc()}));let Gf=matchMedia("(pointer: coarse)").matches,bo=1,Nc=0,Uc=0,Hf=1.14;function Fc(){let M=e.domElement.clientWidth||Zi.clientWidth;if(!M)return;let D=Math.min(Math.max(devicePixelRatio||1,2),3,2100/M);e.setPixelRatio(Math.max(Gf?1.75:1.25,D*bo)),e.setSize(M,M,!1),s.aspect=1,s.fov=2*Math.atan(Math.tan(12*Math.PI/180)*Hf)*180/Math.PI,s.position.set(0,4.3,14.3),s.lookAt(.02,1.86,0),s.updateProjectionMatrix()}Fc(),new ResizeObserver(Fc).observe(Zi),vu(Yt[0]);let Er=e.domElement;addEventListener("pointermove",M=>{let D=Zi.getBoundingClientRect();Ot.x=Be((M.clientX-D.left-D.width/2)/(D.width*.7),-1,1),Ot.y=Be(-(M.clientY-D.top-D.width/2)/(D.height*.7),-1,1),Ot.on=2.5},{passive:!0}),Er.addEventListener("pointerdown",M=>{Ue={x:M.clientX,m:0,t:performance.now()},Gt.v=0,Er.setPointerCapture(M.pointerId)}),Er.addEventListener("pointermove",M=>{if(!Ue)return;let D=M.clientX-Ue.x,I=performance.now(),z=4.4/Zi.clientWidth;Ue.x=M.clientX,Ue.m+=Math.abs(D),Gt.rot+=D*z,Gt.v=en(Gt.v,D*z/Math.max(.008,(I-Ue.t)/1e3),.35),Ue.t=I,Gt.idle=-14});let wu=new Ka,Tu=M=>{if(!Ue)return;let D=Ue.m;if(Ue=null,D<6){if(Gt.v=0,M.type==="pointerup"){Gt.idle=-8;let I=Er.getBoundingClientRect();wu.setFromCamera(new pt((M.clientX-I.left)/I.width*2-1,1-(M.clientY-I.top)/I.height*2),s);let z=wu.intersectObject(r,!0).filter(st=>st.object.visible)[0];Lc(z&&z.point)}return}Gt.v=Be(Gt.v,-9,9),ua(-Math.round((Gt.rot+Gt.v*.16)/Se))};Er.addEventListener("pointerup",Tu),Er.addEventListener("pointercancel",Tu),window.lafySwipe&&window.lafySwipe(Zi.closest(".intro")||Zi,{start:()=>{fn={at:Gt.at,sum:0,to:Gt.rot},Gt.v=0},move:M=>{fn.sum=Be(fn.sum-M*4.4/Zi.clientWidth,-Se,Se),fn.to=fn.sum-fn.at*Se},end:M=>{let D=fn;fn=null;let I=-D.sum/Se;ua(D.at+(Math.abs(I)>.5||Math.abs(I)>.07&&Math.sign(I)===M?Math.sign(I):0))}}),window.lafyScene={info:e.info,cast:{A:Me,B:sn,C:ft,D:Xt,E:le},sun:a,extra:{C:[Rt,Ct],D:[Dt],E:[Vn,...Tn]},U:po,world:r,tick:Dc,set:M=>{f=M},boom:Lc,sides:Yt,view:Gt,go:ua};let Eu=!0,wo=0;new IntersectionObserver(M=>{Eu=M[M.length-1].isIntersecting}).observe(Zi),Dc(1e-4),Zi.classList.add("ready"),window.lafyHold||requestAnimationFrame(function M(D){if(Eu&&!document.hidden){if(wo){let I=D-wo;I<250&&D>4e3&&(Uc+=I,++Nc===100&&(Uc/Nc>44&&bo>.6&&(bo*=.8,bo<.7&&a.shadow.mapSize.set(2048,2048),Fc()),Nc=Uc=0)),Dc(Math.min(.04,I/1e3))}wo=D}else wo=0;requestAnimationFrame(M)})}if(Zi&&!Uf)try{let i=document.createElement("canvas"),t=new ho({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});i.setAttribute("aria-hidden","true"),Zi.insertBefore(i,Zi.querySelector(".svc")),Of(t)}catch{}(()=>{let i=[].slice.call(document.querySelectorAll(".steps > li"));if(!i.length||Uf)return;let t=null,e=0,n=0,s=i.map(()=>!1),r=[],a={x:0,y:0,on:0},l=matchMedia("(pointer: coarse)").matches,o=()=>{let h=Math.min(860,Math.round(r[0].canvas.clientWidth*Math.min(3,Math.max(2,devicePixelRatio||1)))),d=Math.round(h/t.asp);!h||r[0].canvas.width===h||(t.size(h,d),r.forEach(_=>{_.canvas.width=h,_.canvas.height=d}))},c=()=>{try{t=Of(new ho({antialias:!0,alpha:!0,powerPreference:"low-power"}),1)}catch{return t=null,!1}return i.forEach((h,d)=>{let _=document.createElement("canvas");_.setAttribute("aria-hidden","true"),h.insertBefore(_,h.firstChild),r.push(_.getContext("2d"))}),i[0].parentNode.classList.add("acting"),o(),new ResizeObserver(o).observe(r[0].canvas),t.clocks.forEach((h,d)=>{for(let _=0;_<50;_++)t.draw(d,.02*0+.001);t.clocks[d]=0,t.draw(d,.001,null,r[d])}),window.lafyHold&&(window.lafyCrew={K:t,cv:r}),!0},u=h=>{if(!s.some(Boolean)){e=0,u.on=!1;return}if(requestAnimationFrame(u),document.hidden){e=0;return}let d=e?Math.min(.05,(h-e)/1e3):.016;l&&++n%2&&d<.024||(e=h,h-a.on>2500&&(a.x=a.y=0),i.forEach((_,x)=>{if(!s[x])return;let m=r[x].canvas.getBoundingClientRect(),f=h-a.on<2500?[Be((a.cx-m.left-m.width*.4)/420,-.8,.8),Be(-(a.cy-m.top-m.height*.4)/420,-.6,.6)]:null;t.draw(x,d,f,r[x])}))};if(l||addEventListener("pointermove",h=>{a.cx=h.clientX,a.cy=h.clientY,a.on=performance.now()},{passive:!0}),window.lafyHold){c();return}new IntersectionObserver((h,d)=>{if(!h.some(x=>x.isIntersecting)||(d.disconnect(),!c()))return;let _=new IntersectionObserver(x=>{x.forEach(m=>{s[i.indexOf(m.target)]=m.isIntersecting}),!u.on&&s.some(Boolean)&&(u.on=!0,requestAnimationFrame(u))});i.forEach(x=>_.observe(x))},{rootMargin:"500px"}).observe(i[0].parentNode)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
