var Vu="170";var Fm=0,tf=1,zm=2;var A0=1,Gu=2,er=3,Rr=0,un=1,Rt=2,Ii=0,Os=1,Hi=2,nf=3,rf=4,Nm=5,es=100,Bm=101,Om=102,Vm=103,Gm=104,Wm=200,qm=201,Xm=202,Ym=203,_h=204,Mh=205,$m=206,Zm=207,Km=208,Jm=209,jm=210,Qm=211,eg=212,tg=213,ng=214,bh=0,Th=1,Sh=2,qs=3,Rh=4,Ah=5,Ch=6,Ph=7,tc=0,ig=1,rg=2,Tr=0,sg=1,ag=2,og=3,lg=4,cg=5,hg=6,Wu=7,sf="attached",qu="detached",C0=300,Xs=301,Ys=302,Za=303,Ih=304,nc=306,Li=1e3,Pi=1001,Hh=1002,Kn=1003,ug=1004;var Wo=1005;var Un=1006,Bc=1007;var nr=1008;var si=1009,P0=1010,I0=1011,Ka=1012,Xu=1013,is=1014,xi=1015,pn=1016,Yu=1017,$u=1018,$s=1020,H0=35902,L0=1021,D0=1022,Rn=1023,U0=1024,k0=1025,Vs=1026,Zs=1027,Zu=1028,Ku=1029,F0=1030,Ju=1031;var ju=1033,wl=33776,_l=33777,Ml=33778,bl=33779,Lh=35840,Dh=35841,Uh=35842,kh=35843,Fh=36196,zh=37492,Nh=37496,Bh=37808,Oh=37809,Vh=37810,Gh=37811,Wh=37812,qh=37813,Xh=37814,Yh=37815,$h=37816,Zh=37817,Kh=37818,Jh=37819,jh=37820,Qh=37821,Tl=36492,eu=36494,tu=36495,z0=36283,nu=36284,iu=36285,ru=36286;var Sl=2300,su=2301,Oc=2302,af=2400,of=2401,lf=2402;var dg=3200,fg=3201;var ic=0,pg=1,ri="",Ot="srgb",Hr="srgb-linear",rc="linear",Wt="srgb";var Ms=7680;var cf=519,mg=512,gg=513,vg=514,N0=515,xg=516,yg=517,Eg=518,wg=519,hf=35044,sr=35048;var uf="300 es",ir=2e3,Rl=2001,Ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,Wa=Math.PI/180,Ks=180/Math.PI;function Lr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function cn(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function _g(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Mg(n,e,t){return n!==e?(t-n)/(e-n):0}function qa(n,e,t){return(1-t)*n+t*e}function bg(n,e,t,i){return qa(n,e,1-Math.exp(-t*i))}function Tg(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function Sg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ag(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cg(n,e){return n+Math.random()*(e-n)}function Pg(n){return n*(.5-Math.random())}function Ig(n){n!==void 0&&(df=n);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hg(n){return n*Wa}function Lg(n){return n*Ks}function Dg(n){return(n&n-1)===0&&n!==0}function Ug(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fg(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ar={DEG2RAD:Wa,RAD2DEG:Ks,generateUUID:Lr,clamp:cn,euclideanModulo:Qu,mapLinear:_g,inverseLerp:Mg,lerp:qa,damp:bg,pingpong:Tg,smoothstep:Sg,smootherstep:Rg,randInt:Ag,randFloat:Cg,randFloatSpread:Pg,seededRandom:Ig,degToRad:Hg,radToDeg:Lg,isPowerOfTwo:Dg,ceilPowerOfTwo:Ug,floorPowerOfTwo:kg,setQuaternionFromProperEuler:Fg,normalize:Ln,denormalize:zs},re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],g=r[0],v=r[3],p=r[6],y=r[1],E=r[4],x=r[7],b=r[2],R=r[5],S=r[8];return s[0]=a*g+o*y+l*b,s[3]=a*v+o*E+l*R,s[6]=a*p+o*x+l*S,s[1]=c*g+h*y+u*b,s[4]=c*v+h*E+u*R,s[7]=c*p+h*x+u*S,s[2]=d*g+f*y+m*b,s[5]=d*v+f*E+m*R,s[8]=d*p+f*x+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,m=t*u+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(r*c-h*i)*g,e[2]=(o*i-r*a)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new Mt;function B0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zg(){let n=Ja("canvas");return n.style.display="block",n}var ff={};function Va(n){n in ff||(ff[n]=!0,console.warn(n))}function Ng(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Bg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Og(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dt={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Wt&&(n.r=rr(n.r),n.g=rr(n.g),n.b=rr(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Wt&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ri?rc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pf=[.64,.33,.3,.6,.15,.06],mf=[.2126,.7152,.0722],gf=[.3127,.329],vf=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Dt.define({[Hr]:{primaries:pf,whitePoint:gf,transfer:rc,toXYZ:vf,fromXYZ:xf,luminanceCoefficients:mf,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:pf,whitePoint:gf,transfer:Wt,toXYZ:vf,fromXYZ:xf,luminanceCoefficients:mf,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});var bs,au=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=Ja("canvas")),bs.width=e.width,bs.height=e.height;let i=bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=rr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vg=0,Al=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Gc(r[a].image)):s.push(Gc(r[a]))}else s=Gc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?au.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gg=0,kn=class n extends Ar{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,r=Pi,s=Un,a=nr,o=Rn,l=si,c=n.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Lr(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=C0;kn.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],g=l[2],v=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+v)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(f+1)/2,b=(p+1)/2,R=(h+d)/4,S=(u+g)/4,_=(m+v)/4;return E>x&&E>b?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=R/i,s=S/i):x>b?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=R/r,s=_/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=S/s,r=_/s),this.set(i,r,s,t),this}let y=Math.sqrt((v-m)*(v-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(v-m)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ou=class extends Ar{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new kn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends ou{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Cl=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lu=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _t=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],m=s[a+2],g=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==m){let v=1-o,p=l*d+c*f+h*m+u*g,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let b=Math.sqrt(E),R=Math.atan2(b,p*y);v=Math.sin(v*R)/b,o=Math.sin(o*R)/b}let x=o*y;if(l=l*v+d*x,c=c*v+f*x,h=h*v+m*x,u=u*v+g*x,v===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new M,yf=new _t,Jn=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),Xo.subVectors(this.max,Da),Ts.subVectors(e.a,Da),Ss.subVectors(e.b,Da),Rs.subVectors(e.c,Da),yr.subVectors(Ss,Ts),Er.subVectors(Rs,Ss),Yr.subVectors(Ts,Rs);let t=[0,-yr.z,yr.y,0,-Er.z,Er.y,0,-Yr.z,Yr.y,yr.z,0,-yr.x,Er.z,0,-Er.x,Yr.z,0,-Yr.x,-yr.y,yr.x,0,-Er.y,Er.x,0,-Yr.y,Yr.x,0];return!qc(t,Ts,Ss,Rs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,Ts,Ss,Rs,Xo))?!1:(Yo.crossVectors(yr,Er),t=[Yo.x,Yo.y,Yo.z],qc(t,Ts,Ss,Rs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new M,new M,new M,new M,new M,new M,new M,new M],mi=new M,qo=new Jn,Ts=new M,Ss=new M,Rs=new M,yr=new M,Er=new M,Yr=new M,Da=new M,Xo=new M,Yo=new M,$r=new M;function qc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){$r.fromArray(n,s);let o=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),l=e.dot($r),c=t.dot($r),h=i.dot($r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wg=new Jn,Ua=new M,Xc=new M,Fn=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);let t=Ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ua,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(Xc)),this.expandByPoint(Ua.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ki=new M,Yc=new M,$o=new M,wr=new M,$c=new M,Zo=new M,Zc=new M,rs=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Yc.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Yc);let s=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=wr.dot(this.direction),l=-wr.dot($o),c=wr.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yc).addScaledVector($o,d),f}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,r,s){$c.subVectors(t,e),Zo.subVectors(i,e),Zc.crossVectors($c,Zo);let a=this.direction.dot(Zc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wr.subVectors(this.origin,e);let l=o*this.direction.dot(Zo.crossVectors(wr,Zo));if(l<0)return null;let c=o*this.direction.dot($c.cross(wr));if(c<0||l+c>a)return null;let h=-o*wr.dot(Zc);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,d,f,m,g,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,d,f,m,g,v)}set(e,t,i,r,s,a,o,l,c,h,u,d,f,m,g,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,g=c*u;t[0]=d+g*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qg,e,Xg)}lookAt(e,t,i){let r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),_r.crossVectors(i,Xn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),_r.crossVectors(i,Xn)),_r.normalize(),Ko.crossVectors(Xn,_r),r[0]=_r.x,r[4]=Ko.x,r[8]=Xn.x,r[1]=_r.y,r[5]=Ko.y,r[9]=Xn.y,r[2]=_r.z,r[6]=Ko.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],g=i[6],v=i[10],p=i[14],y=i[3],E=i[7],x=i[11],b=i[15],R=r[0],S=r[4],_=r[8],w=r[12],T=r[1],A=r[5],C=r[9],I=r[13],P=r[2],D=r[6],U=r[10],O=r[14],z=r[3],W=r[7],J=r[11],ee=r[15];return s[0]=a*R+o*T+l*P+c*z,s[4]=a*S+o*A+l*D+c*W,s[8]=a*_+o*C+l*U+c*J,s[12]=a*w+o*I+l*O+c*ee,s[1]=h*R+u*T+d*P+f*z,s[5]=h*S+u*A+d*D+f*W,s[9]=h*_+u*C+d*U+f*J,s[13]=h*w+u*I+d*O+f*ee,s[2]=m*R+g*T+v*P+p*z,s[6]=m*S+g*A+v*D+p*W,s[10]=m*_+g*C+v*U+p*J,s[14]=m*w+g*I+v*O+p*ee,s[3]=y*R+E*T+x*P+b*z,s[7]=y*S+E*A+x*D+b*W,s[11]=y*_+E*C+x*U+b*J,s[15]=y*w+E*I+x*O+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],g=e[7],v=e[11],p=e[15];return m*(+s*l*u-r*c*u-s*o*d+i*c*d+r*o*f-i*l*f)+g*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+v*(+t*c*u-t*o*f-s*a*u+i*a*f+s*o*h-i*c*h)+p*(-r*o*h-t*l*u+t*o*d+r*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],g=e[13],v=e[14],p=e[15],y=u*v*c-g*d*c+g*l*f-o*v*f-u*l*p+o*d*p,E=m*d*c-h*v*c-m*l*f+a*v*f+h*l*p-a*d*p,x=h*g*c-m*u*c+m*o*f-a*g*f-h*o*p+a*u*p,b=m*u*l-h*g*l-m*o*d+a*g*d+h*o*v-a*u*v,R=t*y+i*E+r*x+s*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/R;return e[0]=y*S,e[1]=(g*d*s-u*v*s-g*r*f+i*v*f+u*r*p-i*d*p)*S,e[2]=(o*v*s-g*l*s+g*r*c-i*v*c-o*r*p+i*l*p)*S,e[3]=(u*l*s-o*d*s-u*r*c+i*d*c+o*r*f-i*l*f)*S,e[4]=E*S,e[5]=(h*v*s-m*d*s+m*r*f-t*v*f-h*r*p+t*d*p)*S,e[6]=(m*l*s-a*v*s-m*r*c+t*v*c+a*r*p-t*l*p)*S,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*f+t*l*f)*S,e[8]=x*S,e[9]=(m*u*s-h*g*s-m*i*f+t*g*f+h*i*p-t*u*p)*S,e[10]=(a*g*s-m*o*s+m*i*c-t*g*c-a*i*p+t*o*p)*S,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*f-t*o*f)*S,e[12]=b*S,e[13]=(h*g*r-m*u*r+m*i*d-t*g*d-h*i*v+t*u*v)*S,e[14]=(m*o*r-a*g*r-m*i*l+t*g*l+a*i*v-t*o*v)*S,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*d+t*o*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,m=s*u,g=a*h,v=a*u,p=o*u,y=l*c,E=l*h,x=l*u,b=i.x,R=i.y,S=i.z;return r[0]=(1-(g+p))*b,r[1]=(f+x)*b,r[2]=(m-E)*b,r[3]=0,r[4]=(f-x)*R,r[5]=(1-(d+p))*R,r[6]=(v+y)*R,r[7]=0,r[8]=(m+E)*S,r[9]=(v-y)*S,r[10]=(1-(d+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=As.set(r[0],r[1],r[2]).length(),a=As.set(r[4],r[5],r[6]).length(),o=As.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],gi.copy(this);let c=1/s,h=1/a,u=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ir){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f,m;if(o===ir)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Rl)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ir){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),d=(t+e)*c,f=(i+r)*h,m,g;if(o===ir)m=(a+s)*u,g=-2*u;else if(o===Rl)m=s*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},As=new M,gi=new Ge,qg=new M(0,0,0),Xg=new M(1,1,1),_r=new M,Ko=new M,Xn=new M,Ef=new Ge,wf=new _t,Bt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wf.setFromEuler(this),this.setFromQuaternion(wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yg=0,_f=new M,Cs=new _t,Ji=new Ge,Jo=new M,ka=new M,$g=new M,Zg=new _t,Mf=new M(1,0,0),bf=new M(0,1,0),Tf=new M(0,0,1),Sf={type:"added"},Kg={type:"removed"},Ps={type:"childadded",child:null},Kc={type:"childremoved",child:null},tn=class n extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new M,t=new Bt,i=new _t,r=new M(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Mt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jo.copy(e):Jo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ka,Jo,this.up):Ji.lookAt(Jo,ka,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Cs.setFromRotationMatrix(Ji),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};tn.DEFAULT_UP=new M(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new M,ji=new M,Jc=new M,Qi=new M,Is=new M,Hs=new M,Rf=new M,jc=new M,Qc=new M,eh=new M,th=new St,nh=new St,ih=new St,ts=class n{constructor(e=new M,t=new M,i=new M){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),vi.subVectors(e,t),r.cross(vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){vi.subVectors(r,t),ji.subVectors(i,t),Jc.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(ji),l=vi.dot(Jc),c=ji.dot(ji),h=ji.dot(Jc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(th,s.x),a.addScaledVector(nh,s.y),a.addScaledVector(ih,s.z),a}static isFrontFacing(e,t,i,r){return vi.subVectors(i,t),ji.subVectors(e,t),vi.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),vi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Is.subVectors(r,i),Hs.subVectors(s,i),jc.subVectors(e,i);let l=Is.dot(jc),c=Hs.dot(jc);if(l<=0&&c<=0)return t.copy(i);Qc.subVectors(e,r);let h=Is.dot(Qc),u=Hs.dot(Qc);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Is,a);eh.subVectors(e,s);let f=Is.dot(eh),m=Hs.dot(eh);if(m>=0&&f<=m)return t.copy(s);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Hs,o);let v=h*m-f*u;if(v<=0&&u-h>=0&&f-m>=0)return Rf.subVectors(s,r),o=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(Rf,o);let p=1/(v+g+d);return a=g*p,o=d*p,t.copy(i).addScaledVector(Is,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},jo={h:0,s:0,l:0};function rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=Qu(e,1),t=cn(t,0,1),i=cn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=rh(a,s,e+1/3),this.g=rh(a,s,e),this.b=rh(a,s,e-1/3)}return Dt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ot){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=O0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Dt.fromWorkingColorSpace(Sn.copy(this),e),Math.round(cn(Sn.r*255,0,255))*65536+Math.round(cn(Sn.g*255,0,255))*256+Math.round(cn(Sn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Sn.copy(this),t);let i=Sn.r,r=Sn.g,s=Sn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Ot){Dt.fromWorkingColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,r=Sn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(jo);let i=qa(Mr.h,jo.h,t),r=qa(Mr.s,jo.s,t),s=qa(Mr.l,jo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new he;he.NAMES=O0;var Jg=0,yi=class extends Ar{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Lr(),this.name="",this.blending=Os,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=Mh,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_h&&(i.blendSrc=this.blendSrc),this.blendDst!==Mh&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ei=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tr=jg();function jg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Qg(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=cn(n,-65504,65504),tr.floatView[0]=n;let e=tr.uint32View[0],t=e>>23&511;return tr.baseTable[t]+((e&8388607)>>tr.shiftTable[t])}function e1(n){let e=n>>10;return tr.uint32View[0]=tr.mantissaTable[tr.offsetTable[e]+(n&1023)]+tr.exponentTable[e],tr.floatView[0]}var oa={toHalfFloat:Qg,fromHalfFloat:e1},ln=new M,Qo=new re,rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hf,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),r=Ln(r,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hf&&(e.usage=this.usage),e}};var Js=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pl=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ie=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},t1=0,ii=new Ge,sh=new tn,Ls=new M,Yn=new Jn,Fa=new Jn,mn=new M,dt=class n extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B0(e)?Pl:Js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Mt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Yn.min,Fa.min),Yn.expandByPoint(mn),mn.addVectors(Yn.max,Fa.max),Yn.expandByPoint(mn)):(Yn.expandByPoint(Fa.min),Yn.expandByPoint(Fa.max))}Yn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(mn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),mn.add(Ls)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new M,l[_]=new M;let c=new M,h=new M,u=new M,d=new re,f=new re,m=new re,g=new M,v=new M;function p(_,w,T){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,T),d.fromBufferAttribute(s,_),f.fromBufferAttribute(s,w),m.fromBufferAttribute(s,T),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(A),v.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),o[_].add(g),o[w].add(g),o[T].add(g),l[_].add(v),l[w].add(v),l[T].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,w=y.length;_<w;++_){let T=y[_],A=T.start,C=T.count;for(let I=A,P=A+C;I<P;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let E=new M,x=new M,b=new M,R=new M;function S(_){b.fromBufferAttribute(r,_),R.copy(b);let w=o[_];E.copy(w),E.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(R,w);let A=x.dot(l[_])<0?-1:1;a.setXYZW(_,E.x,E.y,E.z,A)}for(let _=0,w=y.length;_<w;++_){let T=y[_],A=T.start,C=T.count;for(let I=A,P=A+C;I<P;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new M,s=new M,a=new M,o=new M,l=new M,c=new M,h=new M,u=new M;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),g=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let g=0,v=l.length;g<v;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Af=new Ge,Zr=new rs,el=new Fn,Cf=new M,tl=new M,nl=new M,il=new M,ah=new M,rl=new M,Pf=new M,sl=new M,ne=class extends tn{constructor(e=new dt,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){rl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ah.fromBufferAttribute(u,e),a?rl.addScaledVector(ah,h):rl.addScaledVector(ah.sub(t),h))}t.add(rl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(s),Zr.copy(e.ray).recast(e.near),!(el.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(el,Cf)===null||Zr.origin.distanceToSquared(Cf)>(e.far-e.near)**2))&&(Af.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(Af),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=a[v.materialIndex],y=Math.max(v.start,f.start),E=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let x=y,b=E;x<b;x+=3){let R=o.getX(x),S=o.getX(x+1),_=o.getX(x+2);r=al(this,p,e,i,c,h,u,R,S,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let v=m,p=g;v<p;v+=3){let y=o.getX(v),E=o.getX(v+1),x=o.getX(v+2);r=al(this,a,e,i,c,h,u,y,E,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=a[v.materialIndex],y=Math.max(v.start,f.start),E=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let x=y,b=E;x<b;x+=3){let R=x,S=x+1,_=x+2;r=al(this,p,e,i,c,h,u,R,S,_),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let v=m,p=g;v<p;v+=3){let y=v,E=v+1,x=v+2;r=al(this,a,e,i,c,h,u,y,E,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function n1(n,e,t,i,r,s,a,o){let l;if(e.side===un?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Rr,o),l===null)return null;sl.copy(o),sl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(sl);return c<t.near||c>t.far?null:{distance:c,point:sl.clone(),object:n}}function al(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,tl),n.getVertexPosition(l,nl),n.getVertexPosition(c,il);let h=n1(n,e,t,i,tl,nl,il,Pf);if(h){let u=new M;ts.getBarycoord(Pf,tl,nl,il,u),r&&(h.uv=ts.getInterpolatedAttribute(r,o,l,c,u,new re)),s&&(h.uv1=ts.getInterpolatedAttribute(s,o,l,c,u,new re)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,u,new M),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new M,materialIndex:0};ts.getNormal(tl,nl,il,d.normal),h.face=d,h.barycoord=u}return h}var vt=class n extends dt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function m(g,v,p,y,E,x,b,R,S,_,w){let T=x/S,A=b/_,C=x/2,I=b/2,P=R/2,D=S+1,U=_+1,O=0,z=0,W=new M;for(let J=0;J<U;J++){let ee=J*A-I;for(let fe=0;fe<D;fe++){let ve=fe*T-C;W[g]=ve*y,W[v]=ee*E,W[p]=P,c.push(W.x,W.y,W.z),W[g]=0,W[v]=0,W[p]=R>0?1:-1,h.push(W.x,W.y,W.z),u.push(fe/S),u.push(1-J/_),O+=1}}for(let J=0;J<_;J++)for(let ee=0;ee<S;ee++){let fe=d+ee+D*J,ve=d+ee+D*(J+1),K=d+(ee+1)+D*(J+1),le=d+(ee+1)+D*J;l.push(fe,ve,le),l.push(ve,K,le),z+=6}o.addGroup(f,z,w),f+=z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Dn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let r in i)e[r]=i[r]}return e}function i1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function V0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var or={clone:js,merge:Dn},r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends yi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=s1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=i1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Il=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},br=new M,If=new re,Hf=new re,hn=class extends Il{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,If,Hf),t.subVectors(Hf,If)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ds=-90,Us=1,Qa=class extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hn(Ds,Us,e,t);r.layers=this.layers,this.add(r);let s=new hn(Ds,Us,e,t);s.layers=this.layers,this.add(s);let a=new hn(Ds,Us,e,t);a.layers=this.layers,this.add(a);let o=new hn(Ds,Us,e,t);o.layers=this.layers,this.add(o);let l=new hn(Ds,Us,e,t);l.layers=this.layers,this.add(l);let c=new hn(Ds,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ir)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Hl=class extends kn{constructor(e,t,i,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vt(5,5,5),s=new Tt({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ii});s.uniforms.tEquirect.value=t;let a=new ne(r,s),o=t.minFilter;return t.minFilter===nr&&(t.minFilter=Un),new Qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},oh=new M,a1=new M,o1=new Mt,$n=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=oh.subVectors(i,t).cross(a1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(oh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||o1.getNormalMatrix(e),r=this.coplanarPoint(oh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kr=new Fn,ol=new M,Di=class{constructor(e=new $n,t=new $n,i=new $n,r=new $n,s=new $n,a=new $n){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ir){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],m=r[9],g=r[10],v=r[11],p=r[12],y=r[13],E=r[14],x=r[15];if(i[0].setComponents(l-s,d-c,v-f,x-p).normalize(),i[1].setComponents(l+s,d+c,v+f,x+p).normalize(),i[2].setComponents(l+a,d+h,v+m,x+y).normalize(),i[3].setComponents(l-a,d-h,v-m,x-y).normalize(),i[4].setComponents(l-o,d-u,v-g,x-E).normalize(),t===ir)i[5].setComponents(l+o,d+u,v+g,x+E).normalize();else if(t===Rl)i[5].setComponents(o,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){return Kr.center.set(0,0,0),Kr.radius=.7071067811865476,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ol.x=r.normal.x>0?e.max.x:e.min.x,ol.y=r.normal.y>0?e.max.y:e.min.y,ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function G0(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function l1(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Yt=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],g=[],v=[];for(let p=0;p<h;p++){let y=p*d-a;for(let E=0;E<c;E++){let x=E*u-s;m.push(x,-y,0),g.push(0,0,1),v.push(E/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let E=y+c*p,x=y+c*(p+1),b=y+1+c*(p+1),R=y+1+c*p;f.push(E,x,R),f.push(x,b,R)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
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
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v1=`#ifdef USE_BATCHING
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
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H1=`#define PI 3.141592653589793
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
} // validated`,L1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ev=`uniform bool receiveShadow;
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
#endif`,tv=`#ifdef USE_ENVMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,ov=`struct PhysicalMaterial {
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,Ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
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
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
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
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,$v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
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
}`,wx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,Rx=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,kx=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:c1,alphahash_pars_fragment:h1,alphamap_fragment:u1,alphamap_pars_fragment:d1,alphatest_fragment:f1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:v1,batching_vertex:x1,begin_vertex:y1,beginnormal_vertex:E1,bsdfs:w1,iridescence_fragment:_1,bumpmap_pars_fragment:M1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:T1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:R1,color_fragment:A1,color_pars_fragment:C1,color_pars_vertex:P1,color_vertex:I1,common:H1,cube_uv_reflection_fragment:L1,defaultnormal_vertex:D1,displacementmap_pars_vertex:U1,displacementmap_vertex:k1,emissivemap_fragment:F1,emissivemap_pars_fragment:z1,colorspace_fragment:N1,colorspace_pars_fragment:B1,envmap_fragment:O1,envmap_common_pars_fragment:V1,envmap_pars_fragment:G1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:tv,envmap_vertex:q1,fog_vertex:X1,fog_pars_vertex:Y1,fog_fragment:$1,fog_pars_fragment:Z1,gradientmap_pars_fragment:K1,lightmap_pars_fragment:J1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:Q1,lights_pars_begin:ev,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:rv,lights_phong_pars_fragment:sv,lights_physical_fragment:av,lights_physical_pars_fragment:ov,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:vv,map_particle_pars_fragment:xv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Ev,morphinstance_vertex:wv,morphcolor_vertex:_v,morphnormal_vertex:Mv,morphtarget_pars_vertex:bv,morphtarget_vertex:Tv,normal_fragment_begin:Sv,normal_fragment_maps:Rv,normal_pars_fragment:Av,normal_pars_vertex:Cv,normal_vertex:Pv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Uv,opaque_fragment:kv,packing:Fv,premultiplied_alpha_fragment:zv,project_vertex:Nv,dithering_fragment:Bv,dithering_pars_fragment:Ov,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:qv,shadowmap_vertex:Xv,shadowmask_pars_fragment:Yv,skinbase_vertex:$v,skinning_pars_vertex:Zv,skinning_vertex:Kv,skinnormal_vertex:Jv,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:ex,tonemapping_pars_fragment:tx,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:rx,uv_pars_vertex:sx,uv_vertex:ax,worldpos_vertex:ox,background_vert:lx,background_frag:cx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:fx,depth_vert:px,depth_frag:mx,distanceRGBA_vert:gx,distanceRGBA_frag:vx,equirect_vert:xx,equirect_frag:yx,linedashed_vert:Ex,linedashed_frag:wx,meshbasic_vert:_x,meshbasic_frag:Mx,meshlambert_vert:bx,meshlambert_frag:Tx,meshmatcap_vert:Sx,meshmatcap_frag:Rx,meshnormal_vert:Ax,meshnormal_frag:Cx,meshphong_vert:Px,meshphong_frag:Ix,meshphysical_vert:Hx,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Ux,points_vert:kx,points_frag:Fx,shadow_vert:zx,shadow_frag:Nx,sprite_vert:Bx,sprite_frag:Ox},We={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Zn={basic:{uniforms:Dn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Dn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new he(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Dn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Dn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Dn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new he(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Dn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Dn([We.points,We.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Dn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Dn([We.common,We.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Dn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Dn([We.sprite,We.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Dn([We.common,We.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Dn([We.lights,We.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Zn.physical={uniforms:Dn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var ll={r:0,b:0,g:0},Jr=new Bt,Vx=new Ge;function Gx(n,e,t,i,r,s,a){let o=new he(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let E=y.isScene===!0?y.background:null;return E&&E.isTexture&&(E=(y.backgroundBlurriness>0?t:e).get(E)),E}function g(y){let E=!1,x=m(y);x===null?p(o,l):x&&x.isColor&&(p(x,1),E=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,E){let x=m(E);x&&(x.isCubeTexture||x.mapping===nc)?(h===void 0&&(h=new ne(new vt(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:js(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Jr.copy(E.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Jr)),h.material.toneMapped=Dt.getTransfer(x.colorSpace)!==Wt,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ne(new Yt(2,2),new Tt({name:"BackgroundMaterial",uniforms:js(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(x.colorSpace)!==Wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,E){y.getRGB(ll,V0(n)),i.buffers.color.setClear(ll.r,ll.g,ll.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),l=E,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:g,addToRenderList:v}}function Wx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(T,A,C,I,P){let D=!1,U=u(I,C,A);s!==U&&(s=U,c(s.object)),D=f(T,I,C,P),D&&m(T,I,C,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(T,A,C,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,A,C){let I=C.wireframe===!0,P=i[T.id];P===void 0&&(P={},i[T.id]=P);let D=P[A.id];D===void 0&&(D={},P[A.id]=D);let U=D[I];return U===void 0&&(U=d(l()),D[I]=U),U}function d(T){let A=[],C=[],I=[];for(let P=0;P<t;P++)A[P]=0,C[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:I,object:T,attributes:{},index:null}}function f(T,A,C,I){let P=s.attributes,D=A.attributes,U=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let J=P[z],ee=D[z];if(ee===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor)),J===void 0||J.attribute!==ee||ee&&J.data!==ee.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function m(T,A,C,I){let P={},D=A.attributes,U=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let J=D[z];J===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));let ee={};ee.attribute=J,J&&J.data&&(ee.data=J.data),P[z]=ee,U++}s.attributes=P,s.attributesNum=U,s.index=I}function g(){let T=s.newAttributes;for(let A=0,C=T.length;A<C;A++)T[A]=0}function v(T){p(T,0)}function p(T,A){let C=s.newAttributes,I=s.enabledAttributes,P=s.attributeDivisors;C[T]=1,I[T]===0&&(n.enableVertexAttribArray(T),I[T]=1),P[T]!==A&&(n.vertexAttribDivisor(T,A),P[T]=A)}function y(){let T=s.newAttributes,A=s.enabledAttributes;for(let C=0,I=A.length;C<I;C++)A[C]!==T[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function E(T,A,C,I,P,D,U){U===!0?n.vertexAttribIPointer(T,A,C,P,D):n.vertexAttribPointer(T,A,C,I,P,D)}function x(T,A,C,I){g();let P=I.attributes,D=C.getAttributes(),U=A.defaultAttributeValues;for(let O in D){let z=D[O];if(z.location>=0){let W=P[O];if(W===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),W!==void 0){let J=W.normalized,ee=W.itemSize,fe=e.get(W);if(fe===void 0)continue;let ve=fe.buffer,K=fe.type,le=fe.bytesPerElement,Re=K===n.INT||K===n.UNSIGNED_INT||W.gpuType===Xu;if(W.isInterleavedBufferAttribute){let ue=W.data,be=ue.stride,Fe=W.offset;if(ue.isInstancedInterleavedBuffer){for(let Pe=0;Pe<z.locationSize;Pe++)p(z.location+Pe,ue.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Pe=0;Pe<z.locationSize;Pe++)v(z.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let Pe=0;Pe<z.locationSize;Pe++)E(z.location+Pe,ee/z.locationSize,K,J,be*le,(Fe+ee/z.locationSize*Pe)*le,Re)}else{if(W.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)p(z.location+ue,W.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ue=0;ue<z.locationSize;ue++)v(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let ue=0;ue<z.locationSize;ue++)E(z.location+ue,ee/z.locationSize,K,J,ee*le,ee/z.locationSize*ue*le,Re)}}else if(U!==void 0){let J=U[O];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}y()}function b(){_();for(let T in i){let A=i[T];for(let C in A){let I=A[C];for(let P in I)h(I[P].object),delete I[P];delete A[C]}delete i[T]}}function R(T){if(i[T.id]===void 0)return;let A=i[T.id];for(let C in A){let I=A[C];for(let P in I)h(I[P].object),delete I[P];delete A[C]}delete i[T.id]}function S(T){for(let A in i){let C=i[A];if(C[T.id]===void 0)continue;let I=C[T.id];for(let P in I)h(I[P].object),delete I[P];delete C[T.id]}}function _(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:_,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:v,disableUnusedAttributes:y}}function qx(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==Rn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let _=S===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==si&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==xi&&!_)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:b,maxSamples:R}}function Yx(n){let e=this,t=null,i=0,r=!1,s=!1,a=new $n,o=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,v=u.clipShadows,p=n.get(u);if(!r||m===null||m.length===0||s&&!v)s?h(null):c();else{let y=s?0:i,E=y*4,x=p.clippingState||null;l.value=x,x=h(m,d,E,f);for(let b=0;b!==E;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,v=null;if(g!==0){if(v=l.value,m!==!0||v===null){let p=f+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<p)&&(v=new Float32Array(p));for(let E=0,x=f;E!==g;++E,x+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function $x(n){let e=new WeakMap;function t(a,o){return o===Za?a.mapping=Xs:o===Ih&&(a.mapping=Ys),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Za||o===Ih)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new eo(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Qs=class extends Il{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=4,Lf=[.125,.215,.35,.446,.526,.582],ns=20,lh=new Qs,Df=new he,ch=null,hh=0,uh=0,dh=!1,Qr=(1+Math.sqrt(5))/2,ks=1/Qr,Uf=[new M(-Qr,ks,0),new M(Qr,ks,0),new M(-ks,0,Qr),new M(ks,0,Qr),new M(0,Qr,-ks),new M(0,Qr,ks),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)],ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,hh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:pn,format:Rn,colorSpace:Hr,depthBuffer:!1},r=kf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zx(s)),this._blurMaterial=Kx(s,e,t)}return r}_compileMaterial(e){let t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,i,r){let o=new hn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Df),h.toneMapping=Tr,h.autoClear=!1;let f=new Ei({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new ne(new vt,f),g=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,g=!0):(f.color.copy(Df),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let E=this._cubeSize;cl(r,y*E,p>2?E:0,E,E),h.setRenderTarget(r),g&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Xs||e.mapping===Ys;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ne(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;cl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,lh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Uf[(r-s-1)%Uf.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ne(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ns-1),g=s/m,v=isFinite(s)?1+Math.floor(h*g):ns;v>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ns}`);let p=[],y=0;for(let S=0;S<ns;++S){let _=S/g,w=Math.exp(-_*_/2);p.push(w),S===0?y+=w:S<v&&(y+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=m,d.mipInt.value=E-i;let x=this._sizeLods[r],b=3*x*(r>E-Ns?r-E+Ns:0),R=4*(this._cubeSize-x);cl(t,b,R,3*x,2*x),l.setRenderTarget(t),l.render(u,lh)}};function Zx(n){let e=[],t=[],i=[],r=n,s=n-Ns+1+Lf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Ns?l=Lf[a-n+Ns-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,v=2,p=1,y=new Float32Array(g*m*f),E=new Float32Array(v*m*f),x=new Float32Array(p*m*f);for(let R=0;R<f;R++){let S=R%3*2/3-1,_=R>2?0:-1,w=[S,_,0,S+2/3,_,0,S+2/3,_+1,0,S,_,0,S+2/3,_+1,0,S,_+1,0];y.set(w,g*m*R),E.set(d,v*m*R);let T=[R,R,R,R,R,R];x.set(T,p*m*R)}let b=new dt;b.setAttribute("position",new rt(y,g)),b.setAttribute("uv",new rt(E,v)),b.setAttribute("faceIndex",new rt(x,p)),e.push(b),r>Ns&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kf(n,e,t){let i=new en(n,e,t);return i.texture.mapping=nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Kx(n,e,t){let i=new Float32Array(ns),r=new M(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ed(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ff(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ed(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function zf(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ed(){return`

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
	`}function Jx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Za||l===Ih,h=l===Xs||l===Ys;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ea(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new ea(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function jx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Va("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Qx(n,e,t,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let g=d.morphAttributes[m];for(let v=0,p=g.length;v<p;v++)e.remove(g[v])}d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let g=f[m];for(let v=0,p=g.length;v<p;v++)e.update(g[v],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let E=0,x=y.length;E<x;E+=3){let b=y[E+0],R=y[E+1],S=y[E+2];d.push(b,R,R,S,S,b)}}else if(m!==void 0){let y=m.array;g=m.version;for(let E=0,x=y.length/3-1;E<x;E+=3){let b=E+0,R=E+1,S=E+2;d.push(b,R,R,S,S,b)}}else return;let v=new(B0(d)?Pl:Js)(d,1);v.version=g;let p=s.get(u);p&&e.remove(p),s.set(u,v)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function e2(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,d*a,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let v=0;for(let p=0;p<m;p++)v+=f[p];t.update(v,i,1)}function u(d,f,m,g){if(m===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{v.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,g,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*g[y];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function n2(n,e,t){let i=new WeakMap,r=new St;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),g===!0&&(E=3);let x=o.attributes.position.count*E,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*b*4*u),S=new Cl(R,x,b,u);S.type=xi,S.needsUpdate=!0;let _=E*4;for(let T=0;T<u;T++){let A=v[T],C=p[T],I=y[T],P=x*b*4*T;for(let D=0;D<A.count;D++){let U=D*_;f===!0&&(r.fromBufferAttribute(A,D),R[P+U+0]=r.x,R[P+U+1]=r.y,R[P+U+2]=r.z,R[P+U+3]=0),m===!0&&(r.fromBufferAttribute(C,D),R[P+U+4]=r.x,R[P+U+5]=r.y,R[P+U+6]=r.z,R[P+U+7]=0),g===!0&&(r.fromBufferAttribute(I,D),R[P+U+8]=r.x,R[P+U+9]=r.y,R[P+U+10]=r.z,R[P+U+11]=I.itemSize===4?r.w:1)}}d={count:u,texture:S,size:new re(x,b)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function i2(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var ss=class extends kn{constructor(e,t,i,r,s,a,o,l,c,h=Vs){if(h!==Vs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Vs&&(i=is),i===void 0&&h===Zs&&(i=$s),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Kn,this.minFilter=l!==void 0?l:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},W0=new kn,Nf=new ss(1,1),q0=new Cl,X0=new lu,Y0=new Hl,Bf=[],Of=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function la(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Bf[r];if(s===void 0&&(s=new Float32Array(r),Bf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sc(n,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function l2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),fn(t,i)}}function c2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),fn(t,i)}}function h2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Vf.set(i),n.uniformMatrix4fv(this.addr,!1,Vf),fn(t,i)}}function u2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function f2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function p2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function m2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function v2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function y2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Nf.compareFunction=N0,s=Nf):s=W0,t.setTexture2D(e||s,r)}function E2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||X0,r)}function w2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Y0,r)}function _2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||q0,r)}function M2(n){switch(n){case 5126:return r2;case 35664:return s2;case 35665:return a2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return h2;case 5124:case 35670:return u2;case 35667:case 35671:return d2;case 35668:case 35672:return f2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return _2}}function b2(n,e){n.uniform1fv(this.addr,e)}function T2(n,e){let t=la(e,this.size,2);n.uniform2fv(this.addr,t)}function S2(n,e){let t=la(e,this.size,3);n.uniform3fv(this.addr,t)}function R2(n,e){let t=la(e,this.size,4);n.uniform4fv(this.addr,t)}function A2(n,e){let t=la(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function C2(n,e){let t=la(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P2(n,e){let t=la(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I2(n,e){n.uniform1iv(this.addr,e)}function H2(n,e){n.uniform2iv(this.addr,e)}function L2(n,e){n.uniform3iv(this.addr,e)}function D2(n,e){n.uniform4iv(this.addr,e)}function U2(n,e){n.uniform1uiv(this.addr,e)}function k2(n,e){n.uniform2uiv(this.addr,e)}function F2(n,e){n.uniform3uiv(this.addr,e)}function z2(n,e){n.uniform4uiv(this.addr,e)}function N2(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||W0,s[a])}function B2(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||X0,s[a])}function O2(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Y0,s[a])}function V2(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||q0,s[a])}function G2(n){switch(n){case 5126:return b2;case 35664:return T2;case 35665:return S2;case 35666:return R2;case 35674:return A2;case 35675:return C2;case 35676:return P2;case 5124:case 35670:return I2;case 35667:case 35671:return H2;case 35668:case 35672:return L2;case 35669:case 35673:return D2;case 5125:return U2;case 36294:return k2;case 36295:return F2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return V2}}var cu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M2(t.type)}},hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G2(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},fh=/(\w+)(\])?(\[|\.)?/g;function qf(n,e){n.seq.push(e),n.map[e.id]=e}function W2(n,e,t){let i=n.name,r=i.length;for(fh.lastIndex=0;;){let s=fh.exec(i),a=fh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){qf(t,c===void 0?new cu(o,n,e):new hu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new uu(o),qf(t,u)),t=u}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);W2(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var q2=37297,X2=0;function Y2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Yf=new Mt;function $2(n){Dt._getMatrix(Yf,Dt.workingColorSpace,n);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case rc:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $f(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Y2(n.getShaderSource(e),a)}else return r}function Z2(n,e){let t=$2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K2(n,e){let t;switch(e){case sg:t="Linear";break;case ag:t="Reinhard";break;case og:t="Cineon";break;case lg:t="ACESFilmic";break;case hg:t="AgX";break;case Wu:t="Neutral";break;case cg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new M;function J2(){Dt.getLuminanceCoefficients(hl);let n=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Q2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ey(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ga(n){return n!==""}function Zf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(ty,iy)}var ny=new Map;function iy(n,e){let t=ht[e];if(t===void 0){let i=ny.get(e);if(i!==void 0)t=ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return du(t)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(n){return n.replace(ry,sy)}function sy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ay(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===A0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function oy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case Ys:e="ENVMAP_TYPE_CUBE";break;case nc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ly(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function cy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tc:e="ENVMAP_BLENDING_MULTIPLY";break;case ig:e="ENVMAP_BLENDING_MIX";break;case rg:e="ENVMAP_BLENDING_ADD";break}return e}function hy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function uy(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ay(t),c=oy(t),h=ly(t),u=cy(t),d=hy(t),f=j2(t),m=Q2(s),g=r.createProgram(),v,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ga).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ga).join(`
`),p.length>0&&(p+=`
`)):(v=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),p=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Tr?K2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Z2("linearToOutputTexel",t.outputColorSpace),J2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=du(a),a=Zf(a,t),a=Kf(a,t),o=du(o),o=Zf(o,t),o=Kf(o,t),a=Jf(a),o=Jf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=y+v+a,x=y+p+o,b=Xf(r,r.VERTEX_SHADER,E),R=Xf(r,r.FRAGMENT_SHADER,x);r.attachShader(g,b),r.attachShader(g,R),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(A){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(g).trim(),I=r.getShaderInfoLog(b).trim(),P=r.getShaderInfoLog(R).trim(),D=!0,U=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,b,R);else{let O=$f(r,b,"vertex"),z=$f(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+O+`
`+z)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(I===""||P==="")&&(U=!1);U&&(A.diagnostics={runnable:D,programLog:C,vertexShader:{log:I,prefix:v},fragmentShader:{log:P,prefix:p}})}r.deleteShader(b),r.deleteShader(R),_=new Ws(r,g),w=ey(r,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(g,q2)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var dy=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pu(e),t.set(e,i)),i}},pu=class{constructor(e){this.id=dy++,this.code=e,this.usedTimes=0}};function fy(n,e,t,i,r,s,a){let o=new ja,l=new fu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function v(w,T,A,C,I){let P=C.fog,D=I.geometry,U=w.isMeshStandardMaterial?C.environment:null,O=(w.isMeshStandardMaterial?t:e).get(w.envMap||U),z=O&&O.mapping===nc?O.image.height:null,W=m[w.type];w.precision!==null&&(f=r.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=J!==void 0?J.length:0,fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let ve,K,le,Re;if(W){let $=Zn[W];ve=$.vertexShader,K=$.fragmentShader}else ve=w.vertexShader,K=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),Re=l.getFragmentShaderID(w);let ue=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,Pe=I.isBatchedMesh===!0,it=!!w.map,ce=!!w.matcap,ye=!!O,N=!!w.aoMap,Se=!!w.lightMap,me=!!w.bumpMap,Oe=!!w.normalMap,ke=!!w.displacementMap,ot=!!w.emissiveMap,Ve=!!w.metalnessMap,k=!!w.roughnessMap,L=w.anisotropy>0,j=w.clearcoat>0,pe=w.dispersion>0,ge=w.iridescence>0,de=w.sheen>0,je=w.transmission>0,Be=L&&!!w.anisotropyMap,qe=j&&!!w.clearcoatMap,X=j&&!!w.clearcoatNormalMap,B=j&&!!w.clearcoatRoughnessMap,Q=ge&&!!w.iridescenceMap,ie=ge&&!!w.iridescenceThicknessMap,Me=de&&!!w.sheenColorMap,ae=de&&!!w.sheenRoughnessMap,Te=!!w.specularMap,ze=!!w.specularColorMap,lt=!!w.specularIntensityMap,V=je&&!!w.transmissionMap,He=je&&!!w.thicknessMap,oe=!!w.gradientMap,te=!!w.alphaMap,Le=w.alphaTest>0,Ce=!!w.alphaHash,Xe=!!w.extensions,xt=Tr;w.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(xt=n.toneMapping);let ft={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:K,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:Re,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Hr,alphaToCoverage:!!w.alphaToCoverage,map:it,matcap:ce,envMap:ye,envMapMode:ye&&O.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:Se,bumpMap:me,normalMap:Oe,displacementMap:d&&ke,emissiveMap:ot,normalMapObjectSpace:Oe&&w.normalMapType===pg,normalMapTangentSpace:Oe&&w.normalMapType===ic,metalnessMap:Ve,roughnessMap:k,anisotropy:L,anisotropyMap:Be,clearcoat:j,clearcoatMap:qe,clearcoatNormalMap:X,clearcoatRoughnessMap:B,dispersion:pe,iridescence:ge,iridescenceMap:Q,iridescenceThicknessMap:ie,sheen:de,sheenColorMap:Me,sheenRoughnessMap:ae,specularMap:Te,specularColorMap:ze,specularIntensityMap:lt,transmission:je,transmissionMap:V,thicknessMap:He,gradientMap:oe,opaque:w.transparent===!1&&w.blending===Os&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:Le,alphaHash:Ce,combine:w.combine,mapUv:it&&g(w.map.channel),aoMapUv:N&&g(w.aoMap.channel),lightMapUv:Se&&g(w.lightMap.channel),bumpMapUv:me&&g(w.bumpMap.channel),normalMapUv:Oe&&g(w.normalMap.channel),displacementMapUv:ke&&g(w.displacementMap.channel),emissiveMapUv:ot&&g(w.emissiveMap.channel),metalnessMapUv:Ve&&g(w.metalnessMap.channel),roughnessMapUv:k&&g(w.roughnessMap.channel),anisotropyMapUv:Be&&g(w.anisotropyMap.channel),clearcoatMapUv:qe&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:X&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&g(w.sheenRoughnessMap.channel),specularMapUv:Te&&g(w.specularMap.channel),specularColorMapUv:ze&&g(w.specularColorMap.channel),specularIntensityMapUv:lt&&g(w.specularIntensityMap.channel),transmissionMapUv:V&&g(w.transmissionMap.channel),thicknessMapUv:He&&g(w.thicknessMap.channel),alphaMapUv:te&&g(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Oe||L),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(it||te),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:I.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:it&&w.map.isVideoTexture===!0&&Dt.getTransfer(w.map.colorSpace)===Wt,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(w.emissiveMap.colorSpace)===Wt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rt,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&w.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)T.push(A),T.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(y(T,w),E(T,w),T.push(n.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function E(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let T=m[w.type],A;if(T){let C=Zn[T];A=or.clone(C.uniforms)}else A=w.uniforms;return A}function b(w,T){let A;for(let C=0,I=h.length;C<I;C++){let P=h[C];if(P.cacheKey===T){A=P,++A.usedTimes;break}}return A===void 0&&(A=new uy(n,T,w,s),h.push(A)),A}function R(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function _(){l.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:R,releaseShaderCache:S,programs:h,dispose:_}}function py(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function my(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function e0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,f,m,g,v){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:v},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=v),e++,p}function o(u,d,f,m,g,v){let p=a(u,d,f,m,g,v);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,d,f,m,g,v){let p=a(u,d,f,m,g,v);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||my),i.length>1&&i.sort(d||Qf),r.length>1&&r.sort(d||Qf)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function gy(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new e0,n.set(i,[a])):r>=s.length?(a=new e0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new he};break;case"SpotLight":t={position:new M,direction:new M,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new M,halfWidth:new M,halfHeight:new M};break}return n[e.id]=t,t}}}function xy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yy=0;function Ey(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wy(n){let e=new vy,t=xy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new M);let r=new M,s=new Ge,a=new Ge;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,g=0,v=0,p=0,y=0,E=0,x=0,b=0,R=0,S=0;c.sort(Ey);for(let w=0,T=c.length;w<T;w++){let A=c[w],C=A.color,I=A.intensity,P=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*I,u+=C.g*I,d+=C.b*I;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],I);S++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,z=t.get(A);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=A.shadow.matrix,y++}i.directional[f]=U,f++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(C).multiplyScalar(I),U.distance=P,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[g]=U;let O=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,O.updateMatrices(A),A.castShadow&&R++),i.spotLightMatrix[g]=O.matrix,A.castShadow){let z=t.get(A);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[g]=z,i.spotShadowMap[g]=D,x++}g++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(C).multiplyScalar(I),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[v]=U,v++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let O=A.shadow,z=t.get(A);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=A.shadow.matrix,E++}i.point[m]=U,m++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(I),U.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[p]=U,p++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let _=i.hash;(_.directionalLength!==f||_.pointLength!==m||_.spotLength!==g||_.rectAreaLength!==v||_.hemiLength!==p||_.numDirectionalShadows!==y||_.numPointShadows!==E||_.numSpotShadows!==x||_.numSpotMaps!==b||_.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=v,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=x+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=S,_.directionalLength=f,_.pointLength=m,_.spotLength=g,_.rectAreaLength=v,_.hemiLength=p,_.numDirectionalShadows=y,_.numPointShadows=E,_.numSpotShadows=x,_.numSpotMaps=b,_.numLightProbes=S,i.version=yy++)}function l(c,h){let u=0,d=0,f=0,m=0,g=0,v=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let E=c[p];if(E.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),u++}else if(E.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(v),f++}else if(E.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(v),a.identity(),s.copy(E.matrixWorld),s.premultiply(v),a.extractRotation(s),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(v),d++}else if(E.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:i}}function t0(n){let e=new wy(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function _y(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new t0(n),e.set(r,[o])):s>=a.length?(o=new t0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var mu=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gu=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`;function Ty(n,e,t){let i=new Di,r=new re,s=new re,a=new St,o=new mu({depthPacking:fg}),l=new gu,c={},h=t.maxTextureSize,u={[Rr]:un,[un]:Rr,[Rt]:Rt},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:My,fragmentShader:by}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ne(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=A0;let p=this.type;this.render=function(R,S,_){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;let w=n.getRenderTarget(),T=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ii),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=p!==er&&this.type===er,P=p===er&&this.type!==er;for(let D=0,U=R.length;D<U;D++){let O=R[D],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let W=z.getFrameExtents();if(r.multiply(W),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,z.mapSize.y=s.y)),z.map===null||I===!0||P===!0){let ee=this.type!==er?{minFilter:Kn,magFilter:Kn}:{};z.map!==null&&z.map.dispose(),z.map=new en(r.x,r.y,ee),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let J=z.getViewportCount();for(let ee=0;ee<J;ee++){let fe=z.getViewport(ee);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),C.viewport(a),z.updateMatrices(O,ee),i=z.getFrustum(),x(S,_,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===er&&y(z,_),z.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(w,T,A)};function y(R,S){let _=e.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new en(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(S,null,_,d,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(S,null,_,f,g,null)}function E(R,S,_,w){let T=null,A=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)T=A;else if(T=_.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let C=T.uuid,I=S.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let D=P[I];D===void 0&&(D=T.clone(),P[I]=D,S.addEventListener("dispose",b)),T=D}if(T.visible=S.visible,T.wireframe=S.wireframe,w===er?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:u[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=n.properties.get(T);C.light=_}return T}function x(R,S,_,w,T){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===er)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let I=e.update(R),P=R.material;if(Array.isArray(P)){let D=I.groups;for(let U=0,O=D.length;U<O;U++){let z=D[U],W=P[z.materialIndex];if(W&&W.visible){let J=E(R,W,w,T);R.onBeforeShadow(n,R,S,_,I,J,z),n.renderBufferDirect(_,null,I,J,R,z),R.onAfterShadow(n,R,S,_,I,J,z)}}}else if(P.visible){let D=E(R,P,w,T);R.onBeforeShadow(n,R,S,_,I,D,null),n.renderBufferDirect(_,null,I,D,R,null),R.onAfterShadow(n,R,S,_,I,D,null)}}let C=R.children;for(let I=0,P=C.length;I<P;I++)x(C[I],S,_,w,T)}function b(R){R.target.removeEventListener("dispose",b);for(let _ in c){let w=c[_],T=R.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var Sy={[bh]:Th,[Sh]:Ch,[Rh]:Ph,[qs]:Ah,[Th]:bh,[Ch]:Sh,[Ph]:Rh,[Ah]:qs};function Ry(n,e){function t(){let V=!1,He=new St,oe=null,te=new St(0,0,0,0);return{setMask:function(Le){oe!==Le&&!V&&(n.colorMask(Le,Le,Le,Le),oe=Le)},setLocked:function(Le){V=Le},setClear:function(Le,Ce,Xe,xt,ft){ft===!0&&(Le*=xt,Ce*=xt,Xe*=xt),He.set(Le,Ce,Xe,xt),te.equals(He)===!1&&(n.clearColor(Le,Ce,Xe,xt),te.copy(He))},reset:function(){V=!1,oe=null,te.set(-1,0,0,0)}}}function i(){let V=!1,He=!1,oe=null,te=null,Le=null;return{setReversed:function(Ce){if(He!==Ce){let Xe=e.get("EXT_clip_control");He?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let xt=Le;Le=null,this.setClear(xt)}He=Ce},getReversed:function(){return He},setTest:function(Ce){Ce?ue(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!V&&(n.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(He&&(Ce=Sy[Ce]),te!==Ce){switch(Ce){case bh:n.depthFunc(n.NEVER);break;case Th:n.depthFunc(n.ALWAYS);break;case Sh:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case Rh:n.depthFunc(n.EQUAL);break;case Ah:n.depthFunc(n.GEQUAL);break;case Ch:n.depthFunc(n.GREATER);break;case Ph:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=Ce}},setLocked:function(Ce){V=Ce},setClear:function(Ce){Le!==Ce&&(He&&(Ce=1-Ce),n.clearDepth(Ce),Le=Ce)},reset:function(){V=!1,oe=null,te=null,Le=null,He=!1}}}function r(){let V=!1,He=null,oe=null,te=null,Le=null,Ce=null,Xe=null,xt=null,ft=null;return{setTest:function($){V||($?ue(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function($){He!==$&&!V&&(n.stencilMask($),He=$)},setFunc:function($,xe,_e){(oe!==$||te!==xe||Le!==_e)&&(n.stencilFunc($,xe,_e),oe=$,te=xe,Le=_e)},setOp:function($,xe,_e){(Ce!==$||Xe!==xe||xt!==_e)&&(n.stencilOp($,xe,_e),Ce=$,Xe=xe,xt=_e)},setLocked:function($){V=$},setClear:function($){ft!==$&&(n.clearStencil($),ft=$)},reset:function(){V=!1,He=null,oe=null,te=null,Le=null,Ce=null,Xe=null,xt=null,ft=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,v=null,p=null,y=null,E=null,x=null,b=null,R=null,S=new he(0,0,0),_=0,w=!1,T=null,A=null,C=null,I=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=O>=2);let W=null,J={},ee=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),ve=new St().fromArray(ee),K=new St().fromArray(fe);function le(V,He,oe,te){let Le=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(V,Ce),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<oe;Xe++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(He,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(He+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Ce}let Re={};Re[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(qs),me(!1),Oe(tf),ue(n.CULL_FACE),N(Ii);function ue(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function be(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function Fe(V,He){return u[V]!==He?(n.bindFramebuffer(V,He),u[V]=He,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=He),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=He),!0):!1}function Pe(V,He){let oe=f,te=!1;if(V){oe=d.get(He),oe===void 0&&(oe=[],d.set(He,oe));let Le=V.textures;if(oe.length!==Le.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Xe=Le.length;Ce<Xe;Ce++)oe[Ce]=n.COLOR_ATTACHMENT0+Ce;oe.length=Le.length,te=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,te=!0);te&&n.drawBuffers(oe)}function it(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let ce={[es]:n.FUNC_ADD,[Bm]:n.FUNC_SUBTRACT,[Om]:n.FUNC_REVERSE_SUBTRACT};ce[Vm]=n.MIN,ce[Gm]=n.MAX;let ye={[Wm]:n.ZERO,[qm]:n.ONE,[Xm]:n.SRC_COLOR,[_h]:n.SRC_ALPHA,[jm]:n.SRC_ALPHA_SATURATE,[Km]:n.DST_COLOR,[$m]:n.DST_ALPHA,[Ym]:n.ONE_MINUS_SRC_COLOR,[Mh]:n.ONE_MINUS_SRC_ALPHA,[Jm]:n.ONE_MINUS_DST_COLOR,[Zm]:n.ONE_MINUS_DST_ALPHA,[Qm]:n.CONSTANT_COLOR,[eg]:n.ONE_MINUS_CONSTANT_COLOR,[tg]:n.CONSTANT_ALPHA,[ng]:n.ONE_MINUS_CONSTANT_ALPHA};function N(V,He,oe,te,Le,Ce,Xe,xt,ft,$){if(V===Ii){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),V!==Nm){if(V!==v||$!==w){if((p!==es||x!==es)&&(n.blendEquation(n.FUNC_ADD),p=es,x=es),$)switch(V){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hi:n.blendFunc(n.ONE,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,E=null,b=null,R=null,S.set(0,0,0),_=0,v=V,w=$}return}Le=Le||He,Ce=Ce||oe,Xe=Xe||te,(He!==p||Le!==x)&&(n.blendEquationSeparate(ce[He],ce[Le]),p=He,x=Le),(oe!==y||te!==E||Ce!==b||Xe!==R)&&(n.blendFuncSeparate(ye[oe],ye[te],ye[Ce],ye[Xe]),y=oe,E=te,b=Ce,R=Xe),(xt.equals(S)===!1||ft!==_)&&(n.blendColor(xt.r,xt.g,xt.b,ft),S.copy(xt),_=ft),v=V,w=!1}function Se(V,He){V.side===Rt?be(n.CULL_FACE):ue(n.CULL_FACE);let oe=V.side===un;He&&(oe=!oe),me(oe),V.blending===Os&&V.transparent===!1?N(Ii):N(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let te=V.stencilWrite;o.setTest(te),te&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(V){T!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),T=V)}function Oe(V){V!==Fm?(ue(n.CULL_FACE),V!==A&&(V===tf?n.cullFace(n.BACK):V===zm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),A=V}function ke(V){V!==C&&(U&&n.lineWidth(V),C=V)}function ot(V,He,oe){V?(ue(n.POLYGON_OFFSET_FILL),(I!==He||P!==oe)&&(n.polygonOffset(He,oe),I=He,P=oe)):be(n.POLYGON_OFFSET_FILL)}function Ve(V){V?ue(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function k(V){V===void 0&&(V=n.TEXTURE0+D-1),W!==V&&(n.activeTexture(V),W=V)}function L(V,He,oe){oe===void 0&&(W===null?oe=n.TEXTURE0+D-1:oe=W);let te=J[oe];te===void 0&&(te={type:void 0,texture:void 0},J[oe]=te),(te.type!==V||te.texture!==He)&&(W!==oe&&(n.activeTexture(oe),W=oe),n.bindTexture(V,He||Re[V]),te.type=V,te.texture=He)}function j(){let V=J[W];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function pe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function je(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function B(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(V){ve.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ve.copy(V))}function ae(V){K.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function Te(V,He){let oe=c.get(He);oe===void 0&&(oe=new WeakMap,c.set(He,oe));let te=oe.get(V);te===void 0&&(te=n.getUniformBlockIndex(He,V.name),oe.set(V,te))}function ze(V,He){let te=c.get(He).get(V);l.get(He)!==te&&(n.uniformBlockBinding(He,te,V.__bindingPointIndex),l.set(He,te))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,J={},u={},d=new WeakMap,f=[],m=null,g=!1,v=null,p=null,y=null,E=null,x=null,b=null,R=null,S=new he(0,0,0),_=0,w=!1,T=null,A=null,C=null,I=null,P=null,ve.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:be,bindFramebuffer:Fe,drawBuffers:Pe,useProgram:it,setBlending:N,setMaterial:Se,setFlipSided:me,setCullFace:Oe,setLineWidth:ke,setPolygonOffset:ot,setScissorTest:Ve,activeTexture:k,bindTexture:L,unbindTexture:j,compressedTexImage2D:pe,compressedTexImage3D:ge,texImage2D:Q,texImage3D:ie,updateUBOMapping:Te,uniformBlockBinding:ze,texStorage2D:X,texStorage3D:B,texSubImage2D:de,texSubImage3D:je,compressedTexSubImage2D:Be,compressedTexSubImage3D:qe,scissor:Me,viewport:ae,reset:lt}}function n0(n,e,t,i){let r=Ay(i);switch(t){case L0:return n*e;case U0:return n*e;case k0:return n*e*2;case Zu:return n*e/r.components*r.byteLength;case Ku:return n*e/r.components*r.byteLength;case F0:return n*e*2/r.components*r.byteLength;case Ju:return n*e*2/r.components*r.byteLength;case D0:return n*e*3/r.components*r.byteLength;case Rn:return n*e*4/r.components*r.byteLength;case ju:return n*e*4/r.components*r.byteLength;case wl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:case kh:return Math.max(n,16)*Math.max(e,8)/4;case Lh:case Uh:return Math.max(n,8)*Math.max(e,8)/2;case Fh:case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case z0:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case iu:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ay(n){switch(n){case si:case P0:return{byteLength:1,components:1};case Ka:case I0:case pn:return{byteLength:2,components:1};case Yu:case $u:return{byteLength:2,components:4};case is:case Xu:case xi:return{byteLength:4,components:1};case H0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Cy(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,L){return f?new OffscreenCanvas(k,L):Ja("canvas")}function g(k,L,j){let pe=1,ge=Ve(k);if((ge.width>j||ge.height>j)&&(pe=j/Math.max(ge.width,ge.height)),pe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let de=Math.floor(pe*ge.width),je=Math.floor(pe*ge.height);u===void 0&&(u=m(de,je));let Be=L?m(de,je):u;return Be.width=de,Be.height=je,Be.getContext("2d").drawImage(k,0,0,de,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+de+"x"+je+")."),Be}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),k;return k}function v(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(k,L,j,pe,ge=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let de=L;if(L===n.RED&&(j===n.FLOAT&&(de=n.R32F),j===n.HALF_FLOAT&&(de=n.R16F),j===n.UNSIGNED_BYTE&&(de=n.R8)),L===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(de=n.R8UI),j===n.UNSIGNED_SHORT&&(de=n.R16UI),j===n.UNSIGNED_INT&&(de=n.R32UI),j===n.BYTE&&(de=n.R8I),j===n.SHORT&&(de=n.R16I),j===n.INT&&(de=n.R32I)),L===n.RG&&(j===n.FLOAT&&(de=n.RG32F),j===n.HALF_FLOAT&&(de=n.RG16F),j===n.UNSIGNED_BYTE&&(de=n.RG8)),L===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(de=n.RG8UI),j===n.UNSIGNED_SHORT&&(de=n.RG16UI),j===n.UNSIGNED_INT&&(de=n.RG32UI),j===n.BYTE&&(de=n.RG8I),j===n.SHORT&&(de=n.RG16I),j===n.INT&&(de=n.RG32I)),L===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(de=n.RGB8UI),j===n.UNSIGNED_SHORT&&(de=n.RGB16UI),j===n.UNSIGNED_INT&&(de=n.RGB32UI),j===n.BYTE&&(de=n.RGB8I),j===n.SHORT&&(de=n.RGB16I),j===n.INT&&(de=n.RGB32I)),L===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),j===n.UNSIGNED_INT&&(de=n.RGBA32UI),j===n.BYTE&&(de=n.RGBA8I),j===n.SHORT&&(de=n.RGBA16I),j===n.INT&&(de=n.RGBA32I)),L===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),L===n.RGBA){let je=ge?rc:Dt.getTransfer(pe);j===n.FLOAT&&(de=n.RGBA32F),j===n.HALF_FLOAT&&(de=n.RGBA16F),j===n.UNSIGNED_BYTE&&(de=je===Wt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function x(k,L){let j;return k?L===null||L===is||L===$s?j=n.DEPTH24_STENCIL8:L===xi?j=n.DEPTH32F_STENCIL8:L===Ka&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===is||L===$s?j=n.DEPTH_COMPONENT24:L===xi?j=n.DEPTH_COMPONENT32F:L===Ka&&(j=n.DEPTH_COMPONENT16),j}function b(k,L){return v(k)===!0||k.isFramebufferTexture&&k.minFilter!==Kn&&k.minFilter!==Un?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function R(k){let L=k.target;L.removeEventListener("dispose",R),_(L),L.isVideoTexture&&h.delete(L)}function S(k){let L=k.target;L.removeEventListener("dispose",S),T(L)}function _(k){let L=i.get(k);if(L.__webglInit===void 0)return;let j=k.source,pe=d.get(j);if(pe){let ge=pe[L.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&w(k),Object.keys(pe).length===0&&d.delete(j)}i.remove(k)}function w(k){let L=i.get(k);n.deleteTexture(L.__webglTexture);let j=k.source,pe=d.get(j);delete pe[L.__cacheKey],a.memory.textures--}function T(k){let L=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(L.__webglFramebuffer[pe]))for(let ge=0;ge<L.__webglFramebuffer[pe].length;ge++)n.deleteFramebuffer(L.__webglFramebuffer[pe][ge]);else n.deleteFramebuffer(L.__webglFramebuffer[pe]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[pe])}else{if(Array.isArray(L.__webglFramebuffer))for(let pe=0;pe<L.__webglFramebuffer.length;pe++)n.deleteFramebuffer(L.__webglFramebuffer[pe]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let pe=0;pe<L.__webglColorRenderbuffer.length;pe++)L.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[pe]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let j=k.textures;for(let pe=0,ge=j.length;pe<ge;pe++){let de=i.get(j[pe]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(j[pe])}i.remove(k)}let A=0;function C(){A=0}function I(){let k=A;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),A+=1,k}function P(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function D(k,L){let j=i.get(k);if(k.isVideoTexture&&ke(k),k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){let pe=k.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(j,k,L);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+L)}function U(k,L){let j=i.get(k);if(k.version>0&&j.__version!==k.version){K(j,k,L);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+L)}function O(k,L){let j=i.get(k);if(k.version>0&&j.__version!==k.version){K(j,k,L);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+L)}function z(k,L){let j=i.get(k);if(k.version>0&&j.__version!==k.version){le(j,k,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+L)}let W={[Li]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Hh]:n.MIRRORED_REPEAT},J={[Kn]:n.NEAREST,[ug]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Bc]:n.LINEAR_MIPMAP_NEAREST,[nr]:n.LINEAR_MIPMAP_LINEAR},ee={[mg]:n.NEVER,[wg]:n.ALWAYS,[gg]:n.LESS,[N0]:n.LEQUAL,[vg]:n.EQUAL,[Eg]:n.GEQUAL,[xg]:n.GREATER,[yg]:n.NOTEQUAL};function fe(k,L){if(L.type===xi&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Un||L.magFilter===Bc||L.magFilter===Wo||L.magFilter===nr||L.minFilter===Un||L.minFilter===Bc||L.minFilter===Wo||L.minFilter===nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,W[L.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,W[L.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,W[L.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,J[L.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,J[L.minFilter]),L.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,ee[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Kn||L.minFilter!==Wo&&L.minFilter!==nr||L.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function ve(k,L){let j=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",R));let pe=L.source,ge=d.get(pe);ge===void 0&&(ge={},d.set(pe,ge));let de=P(L);if(de!==k.__cacheKey){ge[de]===void 0&&(ge[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ge[de].usedTimes++;let je=ge[k.__cacheKey];je!==void 0&&(ge[k.__cacheKey].usedTimes--,je.usedTimes===0&&w(L)),k.__cacheKey=de,k.__webglTexture=ge[de].texture}return j}function K(k,L,j){let pe=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(pe=n.TEXTURE_3D);let ge=ve(k,L),de=L.source;t.bindTexture(pe,k.__webglTexture,n.TEXTURE0+j);let je=i.get(de);if(de.version!==je.__version||ge===!0){t.activeTexture(n.TEXTURE0+j);let Be=Dt.getPrimaries(Dt.workingColorSpace),qe=L.colorSpace===ri?null:Dt.getPrimaries(L.colorSpace),X=L.colorSpace===ri||Be===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let B=g(L.image,!1,r.maxTextureSize);B=ot(L,B);let Q=s.convert(L.format,L.colorSpace),ie=s.convert(L.type),Me=E(L.internalFormat,Q,ie,L.colorSpace,L.isVideoTexture);fe(pe,L);let ae,Te=L.mipmaps,ze=L.isVideoTexture!==!0,lt=je.__version===void 0||ge===!0,V=de.dataReady,He=b(L,B);if(L.isDepthTexture)Me=x(L.format===Zs,L.type),lt&&(ze?t.texStorage2D(n.TEXTURE_2D,1,Me,B.width,B.height):t.texImage2D(n.TEXTURE_2D,0,Me,B.width,B.height,0,Q,ie,null));else if(L.isDataTexture)if(Te.length>0){ze&&lt&&t.texStorage2D(n.TEXTURE_2D,He,Me,Te[0].width,Te[0].height);for(let oe=0,te=Te.length;oe<te;oe++)ae=Te[oe],ze?V&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ae.width,ae.height,Q,ie,ae.data):t.texImage2D(n.TEXTURE_2D,oe,Me,ae.width,ae.height,0,Q,ie,ae.data);L.generateMipmaps=!1}else ze?(lt&&t.texStorage2D(n.TEXTURE_2D,He,Me,B.width,B.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,B.width,B.height,Q,ie,B.data)):t.texImage2D(n.TEXTURE_2D,0,Me,B.width,B.height,0,Q,ie,B.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ze&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,Me,Te[0].width,Te[0].height,B.depth);for(let oe=0,te=Te.length;oe<te;oe++)if(ae=Te[oe],L.format!==Rn)if(Q!==null)if(ze){if(V)if(L.layerUpdates.size>0){let Le=n0(ae.width,ae.height,L.format,L.type);for(let Ce of L.layerUpdates){let Xe=ae.data.subarray(Ce*Le/ae.data.BYTES_PER_ELEMENT,(Ce+1)*Le/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ce,ae.width,ae.height,1,Q,Xe)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ae.width,ae.height,B.depth,Q,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Me,ae.width,ae.height,B.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ae.width,ae.height,B.depth,Q,ie,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Me,ae.width,ae.height,B.depth,0,Q,ie,ae.data)}else{ze&&lt&&t.texStorage2D(n.TEXTURE_2D,He,Me,Te[0].width,Te[0].height);for(let oe=0,te=Te.length;oe<te;oe++)ae=Te[oe],L.format!==Rn?Q!==null?ze?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ae.width,ae.height,Q,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Me,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?V&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ae.width,ae.height,Q,ie,ae.data):t.texImage2D(n.TEXTURE_2D,oe,Me,ae.width,ae.height,0,Q,ie,ae.data)}else if(L.isDataArrayTexture)if(ze){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,Me,B.width,B.height,B.depth),V)if(L.layerUpdates.size>0){let oe=n0(B.width,B.height,L.format,L.type);for(let te of L.layerUpdates){let Le=B.data.subarray(te*oe/B.data.BYTES_PER_ELEMENT,(te+1)*oe/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,B.width,B.height,1,Q,ie,Le)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,Q,ie,B.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,B.width,B.height,B.depth,0,Q,ie,B.data);else if(L.isData3DTexture)ze?(lt&&t.texStorage3D(n.TEXTURE_3D,He,Me,B.width,B.height,B.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,Q,ie,B.data)):t.texImage3D(n.TEXTURE_3D,0,Me,B.width,B.height,B.depth,0,Q,ie,B.data);else if(L.isFramebufferTexture){if(lt)if(ze)t.texStorage2D(n.TEXTURE_2D,He,Me,B.width,B.height);else{let oe=B.width,te=B.height;for(let Le=0;Le<He;Le++)t.texImage2D(n.TEXTURE_2D,Le,Me,oe,te,0,Q,ie,null),oe>>=1,te>>=1}}else if(Te.length>0){if(ze&&lt){let oe=Ve(Te[0]);t.texStorage2D(n.TEXTURE_2D,He,Me,oe.width,oe.height)}for(let oe=0,te=Te.length;oe<te;oe++)ae=Te[oe],ze?V&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Q,ie,ae):t.texImage2D(n.TEXTURE_2D,oe,Me,Q,ie,ae);L.generateMipmaps=!1}else if(ze){if(lt){let oe=Ve(B);t.texStorage2D(n.TEXTURE_2D,He,Me,oe.width,oe.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,ie,B)}else t.texImage2D(n.TEXTURE_2D,0,Me,Q,ie,B);v(L)&&p(pe),je.__version=de.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function le(k,L,j){if(L.image.length!==6)return;let pe=ve(k,L),ge=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+j);let de=i.get(ge);if(ge.version!==de.__version||pe===!0){t.activeTexture(n.TEXTURE0+j);let je=Dt.getPrimaries(Dt.workingColorSpace),Be=L.colorSpace===ri?null:Dt.getPrimaries(L.colorSpace),qe=L.colorSpace===ri||je===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let X=L.isCompressedTexture||L.image[0].isCompressedTexture,B=L.image[0]&&L.image[0].isDataTexture,Q=[];for(let te=0;te<6;te++)!X&&!B?Q[te]=g(L.image[te],!0,r.maxCubemapSize):Q[te]=B?L.image[te].image:L.image[te],Q[te]=ot(L,Q[te]);let ie=Q[0],Me=s.convert(L.format,L.colorSpace),ae=s.convert(L.type),Te=E(L.internalFormat,Me,ae,L.colorSpace),ze=L.isVideoTexture!==!0,lt=de.__version===void 0||pe===!0,V=ge.dataReady,He=b(L,ie);fe(n.TEXTURE_CUBE_MAP,L);let oe;if(X){ze&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Te,ie.width,ie.height);for(let te=0;te<6;te++){oe=Q[te].mipmaps;for(let Le=0;Le<oe.length;Le++){let Ce=oe[Le];L.format!==Rn?Me!==null?ze?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Ce.width,Ce.height,Me,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,Te,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Ce.width,Ce.height,Me,ae,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,Te,Ce.width,Ce.height,0,Me,ae,Ce.data)}}}else{if(oe=L.mipmaps,ze&&lt){oe.length>0&&He++;let te=Ve(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Te,te.width,te.height)}for(let te=0;te<6;te++)if(B){ze?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Q[te].width,Q[te].height,Me,ae,Q[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Te,Q[te].width,Q[te].height,0,Me,ae,Q[te].data);for(let Le=0;Le<oe.length;Le++){let Xe=oe[Le].image[te].image;ze?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,Xe.width,Xe.height,Me,ae,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,Te,Xe.width,Xe.height,0,Me,ae,Xe.data)}}else{ze?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me,ae,Q[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Te,Me,ae,Q[te]);for(let Le=0;Le<oe.length;Le++){let Ce=oe[Le];ze?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,Me,ae,Ce.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,Te,Me,ae,Ce.image[te])}}}v(L)&&p(n.TEXTURE_CUBE_MAP),de.__version=ge.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function Re(k,L,j,pe,ge,de){let je=s.convert(j.format,j.colorSpace),Be=s.convert(j.type),qe=E(j.internalFormat,je,Be,j.colorSpace),X=i.get(L),B=i.get(j);if(B.__renderTarget=L,!X.__hasExternalTextures){let Q=Math.max(1,L.width>>de),ie=Math.max(1,L.height>>de);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,de,qe,Q,ie,L.depth,0,je,Be,null):t.texImage2D(ge,de,qe,Q,ie,0,je,Be,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Oe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ge,B.__webglTexture,0,me(L)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,ge,B.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(k,L,j){if(n.bindRenderbuffer(n.RENDERBUFFER,k),L.depthBuffer){let pe=L.depthTexture,ge=pe&&pe.isDepthTexture?pe.type:null,de=x(L.stencilBuffer,ge),je=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=me(L);Oe(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,de,L.width,L.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,de,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,de,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,je,n.RENDERBUFFER,k)}else{let pe=L.textures;for(let ge=0;ge<pe.length;ge++){let de=pe[ge],je=s.convert(de.format,de.colorSpace),Be=s.convert(de.type),qe=E(de.internalFormat,je,Be,de.colorSpace),X=me(L);j&&Oe(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,qe,L.width,L.height):Oe(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,qe,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,qe,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(k,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=i.get(L.depthTexture);pe.__renderTarget=L,(!pe.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),D(L.depthTexture,0);let ge=pe.__webglTexture,de=me(L);if(L.depthTexture.format===Vs)Oe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(L.depthTexture.format===Zs)Oe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Fe(k){let L=i.get(k),j=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let pe=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),pe){let ge=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,pe.removeEventListener("dispose",ge)};pe.addEventListener("dispose",ge),L.__depthDisposeCallback=ge}L.__boundDepthTexture=pe}if(k.depthTexture&&!L.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");be(L.__webglFramebuffer,k)}else if(j){L.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[pe]),L.__webglDepthbuffer[pe]===void 0)L.__webglDepthbuffer[pe]=n.createRenderbuffer(),ue(L.__webglDepthbuffer[pe],k,!1);else{let ge=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=L.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,de)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),ue(L.__webglDepthbuffer,k,!1);else{let pe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(k,L,j){let pe=i.get(k);L!==void 0&&Re(pe.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Fe(k)}function it(k){let L=k.texture,j=i.get(k),pe=i.get(L);k.addEventListener("dispose",S);let ge=k.textures,de=k.isWebGLCubeRenderTarget===!0,je=ge.length>1;if(je||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=L.version,a.memory.textures++),de){j.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(L.mipmaps&&L.mipmaps.length>0){j.__webglFramebuffer[Be]=[];for(let qe=0;qe<L.mipmaps.length;qe++)j.__webglFramebuffer[Be][qe]=n.createFramebuffer()}else j.__webglFramebuffer[Be]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){j.__webglFramebuffer=[];for(let Be=0;Be<L.mipmaps.length;Be++)j.__webglFramebuffer[Be]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(je)for(let Be=0,qe=ge.length;Be<qe;Be++){let X=i.get(ge[Be]);X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&Oe(k)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Be=0;Be<ge.length;Be++){let qe=ge[Be];j.__webglColorRenderbuffer[Be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Be]);let X=s.convert(qe.format,qe.colorSpace),B=s.convert(qe.type),Q=E(qe.internalFormat,X,B,qe.colorSpace,k.isXRRenderTarget===!0),ie=me(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Q,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,j.__webglColorRenderbuffer[Be])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(j.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),fe(n.TEXTURE_CUBE_MAP,L);for(let Be=0;Be<6;Be++)if(L.mipmaps&&L.mipmaps.length>0)for(let qe=0;qe<L.mipmaps.length;qe++)Re(j.__webglFramebuffer[Be][qe],k,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,qe);else Re(j.__webglFramebuffer[Be],k,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);v(L)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Be=0,qe=ge.length;Be<qe;Be++){let X=ge[Be],B=i.get(X);t.bindTexture(n.TEXTURE_2D,B.__webglTexture),fe(n.TEXTURE_2D,X),Re(j.__webglFramebuffer,k,X,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,0),v(X)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Be=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Be=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Be,pe.__webglTexture),fe(Be,L),L.mipmaps&&L.mipmaps.length>0)for(let qe=0;qe<L.mipmaps.length;qe++)Re(j.__webglFramebuffer[qe],k,L,n.COLOR_ATTACHMENT0,Be,qe);else Re(j.__webglFramebuffer,k,L,n.COLOR_ATTACHMENT0,Be,0);v(L)&&p(Be),t.unbindTexture()}k.depthBuffer&&Fe(k)}function ce(k){let L=k.textures;for(let j=0,pe=L.length;j<pe;j++){let ge=L[j];if(v(ge)){let de=y(k),je=i.get(ge).__webglTexture;t.bindTexture(de,je),p(de),t.unbindTexture()}}}let ye=[],N=[];function Se(k){if(k.samples>0){if(Oe(k)===!1){let L=k.textures,j=k.width,pe=k.height,ge=n.COLOR_BUFFER_BIT,de=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,je=i.get(k),Be=L.length>1;if(Be)for(let qe=0;qe<L.length;qe++)t.bindFramebuffer(n.FRAMEBUFFER,je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let qe=0;qe<L.length;qe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),Be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,je.__webglColorRenderbuffer[qe]);let X=i.get(L[qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,j,pe,0,0,j,pe,ge,n.NEAREST),l===!0&&(ye.length=0,N.length=0,ye.push(n.COLOR_ATTACHMENT0+qe),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ye.push(de),N.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Be)for(let qe=0;qe<L.length;qe++){t.bindFramebuffer(n.FRAMEBUFFER,je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.RENDERBUFFER,je.__webglColorRenderbuffer[qe]);let X=i.get(L[qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let L=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function me(k){return Math.min(r.maxSamples,k.samples)}function Oe(k){let L=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ke(k){let L=a.render.frame;h.get(k)!==L&&(h.set(k,L),k.update())}function ot(k,L){let j=k.colorSpace,pe=k.format,ge=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||j!==Hr&&j!==ri&&(Dt.getTransfer(j)===Wt?(pe!==Rn||ge!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),L}function Ve(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=Pe,this.setupRenderTarget=it,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Oe}function Py(n,e){function t(i,r=ri){let s,a=Dt.getTransfer(r);if(i===si)return n.UNSIGNED_BYTE;if(i===Yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===H0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===P0)return n.BYTE;if(i===I0)return n.SHORT;if(i===Ka)return n.UNSIGNED_SHORT;if(i===Xu)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===L0)return n.ALPHA;if(i===D0)return n.RGB;if(i===Rn)return n.RGBA;if(i===U0)return n.LUMINANCE;if(i===k0)return n.LUMINANCE_ALPHA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===Zu)return n.RED;if(i===Ku)return n.RED_INTEGER;if(i===F0)return n.RG;if(i===Ju)return n.RG_INTEGER;if(i===ju)return n.RGBA_INTEGER;if(i===wl||i===_l||i===Ml||i===bl)if(a===Wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lh||i===Dh||i===Uh||i===kh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fh||i===zh||i===Nh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fh||i===zh)return a===Wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bh||i===Oh||i===Vh||i===Gh||i===Wh||i===qh||i===Xh||i===Yh||i===$h||i===Zh||i===Kh||i===Jh||i===jh||i===Qh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$h)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return a===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===eu||i===tu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Tl)return a===Wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===z0||i===nu||i===iu||i===ru)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ru)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vu=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iy={type:"move"},Xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),p=this._getHandJoint(c,g);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Iy)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new kn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Tt({vertexShader:Hy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Ar{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,g=new xu,v=t.getContextAttributes(),p=null,y=null,E=[],x=[],b=new re,R=null,S=new hn;S.viewport=new St;let _=new hn;_.viewport=new St;let w=[S,_],T=new vu,A=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=E[K];return le===void 0&&(le=new Xa,E[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=E[K];return le===void 0&&(le=new Xa,E[K]=le),le.getGripSpace()},this.getHand=function(K){let le=E[K];return le===void 0&&(le=new Xa,E[K]=le),le.getHandSpace()};function I(K){let le=x.indexOf(K.inputSource);if(le===-1)return;let Re=E[le];Re!==void 0&&(Re.update(K.inputSource,K.frame,c||a),Re.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",D);for(let K=0;K<E.length;K++){let le=x[K];le!==null&&(x[K]=null,E[K].disconnect(le))}A=null,C=null,g.reset(),e.setRenderTarget(p),f=null,d=null,u=null,r=null,y=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",P),r.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new en(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let le=null,Re=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?Zs:Vs,Re=v.stencil?$s:is);let be={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new en(d.textureWidth,d.textureHeight,{format:Rn,type:si,depthTexture:new ss(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(K){for(let le=0;le<K.removed.length;le++){let Re=K.removed[le],ue=x.indexOf(Re);ue>=0&&(x[ue]=null,E[ue].disconnect(Re))}for(let le=0;le<K.added.length;le++){let Re=K.added[le],ue=x.indexOf(Re);if(ue===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=x.length){x.push(Re),ue=Fe;break}else if(x[Fe]===null){x[Fe]=Re,ue=Fe;break}if(ue===-1)break}let be=E[ue];be&&be.connect(Re)}}let U=new M,O=new M;function z(K,le,Re){U.setFromMatrixPosition(le.matrixWorld),O.setFromMatrixPosition(Re.matrixWorld);let ue=U.distanceTo(O),be=le.projectionMatrix.elements,Fe=Re.projectionMatrix.elements,Pe=be[14]/(be[10]-1),it=be[14]/(be[10]+1),ce=(be[9]+1)/be[5],ye=(be[9]-1)/be[5],N=(be[8]-1)/be[0],Se=(Fe[8]+1)/Fe[0],me=Pe*N,Oe=Pe*Se,ke=ue/(-N+Se),ot=ke*-N;if(le.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ot),K.translateZ(ke),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),be[10]===-1)K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Ve=Pe+ke,k=it+ke,L=me-ot,j=Oe+(ue-ot),pe=ce*it/k*Ve,ge=ye*it/k*Ve;K.projectionMatrix.makePerspective(L,j,pe,ge,Ve,k),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function W(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let le=K.near,Re=K.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),T.near=_.near=S.near=le,T.far=_.far=S.far=Re,(A!==T.near||C!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),A=T.near,C=T.far),S.layers.mask=K.layers.mask|2,_.layers.mask=K.layers.mask|4,T.layers.mask=S.layers.mask|_.layers.mask;let ue=K.parent,be=T.cameras;W(T,ue);for(let Fe=0;Fe<be.length;Fe++)W(be[Fe],ue);be.length===2?z(T,S,_):T.projectionMatrix.copy(S.projectionMatrix),J(K,T,ue)};function J(K,le,Re){Re===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(Re.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ks*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)};let ee=null;function fe(K,le){if(h=le.getViewerPose(c||a),m=le,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;Re.length!==T.cameras.length&&(T.cameras.length=0,ue=!0);for(let Fe=0;Fe<Re.length;Fe++){let Pe=Re[Fe],it=null;if(f!==null)it=f.getViewport(Pe);else{let ye=u.getViewSubImage(d,Pe);it=ye.viewport,Fe===0&&(e.setRenderTargetTextures(y,ye.colorTexture,d.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(y))}let ce=w[Fe];ce===void 0&&(ce=new hn,ce.layers.enable(Fe),ce.viewport=new St,w[Fe]=ce),ce.matrix.fromArray(Pe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Pe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(it.x,it.y,it.width,it.height),Fe===0&&(T.matrix.copy(ce.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ue===!0&&T.cameras.push(ce)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")){let Fe=u.getDepthInformation(Re[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(e,Fe,r.renderState)}}for(let Re=0;Re<E.length;Re++){let ue=x[Re],be=E[Re];ue!==null&&be!==void 0&&be.update(ue,le,c||a)}ee&&ee(K,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}let ve=new G0;ve.setAnimationLoop(fe),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}},jr=new Bt,Dy=new Ge;function Uy(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,V0(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,y,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(v,p):p.isMeshToonMaterial?(s(v,p),u(v,p)):p.isMeshPhongMaterial?(s(v,p),h(v,p)):p.isMeshStandardMaterial?(s(v,p),d(v,p),p.isMeshPhysicalMaterial&&f(v,p,x)):p.isMeshMatcapMaterial?(s(v,p),m(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),g(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,y,E):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===un&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===un&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,x=y.envMapRotation;E&&(v.envMap.value=E,jr.copy(x),jr.x*=-1,jr.y*=-1,jr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),v.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(jr)),v.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,y,E){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*y,v.scale.value=E*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function d(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function f(v,p,y){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function g(v,p){let y=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ky(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){let x=E.program;i.uniformBlockBinding(y,x)}function c(y,E){let x=r[y.id];x===void 0&&(m(y),x=h(y),r[y.id]=x,y.addEventListener("dispose",v));let b=E.program;i.updateUBOMapping(y,b);let R=e.render.frame;s[y.id]!==R&&(d(y),s[y.id]=R)}function h(y){let E=u();y.__bindingPointIndex=E;let x=n.createBuffer(),b=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let E=r[y.id],x=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let R=0,S=x.length;R<S;R++){let _=Array.isArray(x[R])?x[R]:[x[R]];for(let w=0,T=_.length;w<T;w++){let A=_[w];if(f(A,R,w,b)===!0){let C=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],P=0;for(let D=0;D<I.length;D++){let U=I[D],O=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,C+P,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,E,x,b){let R=y.value,S=E+"_"+x;if(b[S]===void 0)return typeof R=="number"||typeof R=="boolean"?b[S]=R:b[S]=R.clone(),!0;{let _=b[S];if(typeof R=="number"||typeof R=="boolean"){if(_!==R)return b[S]=R,!0}else if(_.equals(R)===!1)return _.copy(R),!0}return!1}function m(y){let E=y.uniforms,x=0,b=16;for(let S=0,_=E.length;S<_;S++){let w=Array.isArray(E[S])?E[S]:[E[S]];for(let T=0,A=w.length;T<A;T++){let C=w[T],I=Array.isArray(C.value)?C.value:[C.value];for(let P=0,D=I.length;P<D;P++){let U=I[P],O=g(U),z=x%b,W=z%O.boundary,J=z+W;x+=W,J!==0&&b-J<O.storage&&(x+=b-J),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=O.storage}}}let R=x%b;return R>0&&(x+=b-R),y.__size=x,y.__cache={},this}function g(y){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function v(y){let E=y.target;E.removeEventListener("dispose",v);let x=a.indexOf(E.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(let y in r)n.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Ll=class{constructor(e={}){let{canvas:t=zg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Tr,this.toneMappingExposure=1;let x=this,b=!1,R=0,S=0,_=null,w=-1,T=null,A=new St,C=new St,I=null,P=new he(0),D=0,U=t.width,O=t.height,z=1,W=null,J=null,ee=new St(0,0,U,O),fe=new St(0,0,U,O),ve=!1,K=new Di,le=!1,Re=!1,ue=new Ge,be=new Ge,Fe=new M,Pe=new St,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ye(){return _===null?z:1}let N=i;function Se(H,G){return t.getContext(H,G)}try{let H={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vu}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),N===null){let G="webgl2";if(N=Se(G,H),N===null)throw Se(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let me,Oe,ke,ot,Ve,k,L,j,pe,ge,de,je,Be,qe,X,B,Q,ie,Me,ae,Te,ze,lt,V;function He(){me=new jx(N),me.init(),ze=new Py(N,me),Oe=new Xx(N,me,e,ze),ke=new Ry(N,me),Oe.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),ot=new t2(N),Ve=new py,k=new Cy(N,me,ke,Ve,Oe,ze,ot),L=new $x(x),j=new Jx(x),pe=new l1(N),lt=new Wx(N,pe),ge=new Qx(N,pe,ot,lt),de=new i2(N,ge,pe,ot),Me=new n2(N,Oe,k),B=new Yx(Ve),je=new fy(x,L,j,me,Oe,lt,B),Be=new Uy(x,Ve),qe=new gy,X=new _y(me),ie=new Gx(x,L,j,ke,de,f,l),Q=new Ty(x,de,Oe),V=new ky(N,ot,Oe,ke),ae=new qx(N,me,ot),Te=new e2(N,me,ot),ot.programs=je.programs,x.capabilities=Oe,x.extensions=me,x.properties=Ve,x.renderLists=qe,x.shadowMap=Q,x.state=ke,x.info=ot}He();let oe=new yu(x,N);this.xr=oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let H=me.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=me.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(H){H!==void 0&&(z=H,this.setSize(U,O,!1))},this.getSize=function(H){return H.set(U,O)},this.setSize=function(H,G,Y=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=H,O=G,t.width=Math.floor(H*z),t.height=Math.floor(G*z),Y===!0&&(t.style.width=H+"px",t.style.height=G+"px"),this.setViewport(0,0,H,G)},this.getDrawingBufferSize=function(H){return H.set(U*z,O*z).floor()},this.setDrawingBufferSize=function(H,G,Y){U=H,O=G,z=Y,t.width=Math.floor(H*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,H,G)},this.getCurrentViewport=function(H){return H.copy(A)},this.getViewport=function(H){return H.copy(ee)},this.setViewport=function(H,G,Y,Z){H.isVector4?ee.set(H.x,H.y,H.z,H.w):ee.set(H,G,Y,Z),ke.viewport(A.copy(ee).multiplyScalar(z).round())},this.getScissor=function(H){return H.copy(fe)},this.setScissor=function(H,G,Y,Z){H.isVector4?fe.set(H.x,H.y,H.z,H.w):fe.set(H,G,Y,Z),ke.scissor(C.copy(fe).multiplyScalar(z).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(H){ke.setScissorTest(ve=H)},this.setOpaqueSort=function(H){W=H},this.setTransparentSort=function(H){J=H},this.getClearColor=function(H){return H.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(H=!0,G=!0,Y=!0){let Z=0;if(H){let q=!1;if(_!==null){let we=_.texture.format;q=we===ju||we===Ju||we===Ku}if(q){let we=_.texture.type,De=we===si||we===is||we===Ka||we===$s||we===Yu||we===$u,$e=ie.getClearColor(),Je=ie.getClearAlpha(),mt=$e.r,gt=$e.g,Qe=$e.b;De?(m[0]=mt,m[1]=gt,m[2]=Qe,m[3]=Je,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=mt,g[1]=gt,g[2]=Qe,g[3]=Je,N.clearBufferiv(N.COLOR,0,g))}else Z|=N.COLOR_BUFFER_BIT}G&&(Z|=N.DEPTH_BUFFER_BIT),Y&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),qe.dispose(),X.dispose(),Ve.dispose(),L.dispose(),j.dispose(),de.dispose(),lt.dispose(),V.dispose(),je.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ne),oe.removeEventListener("sessionend",Ke),Ue.stop()};function te(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let H=ot.autoReset,G=Q.enabled,Y=Q.autoUpdate,Z=Q.needsUpdate,q=Q.type;He(),ot.autoReset=H,Q.enabled=G,Q.autoUpdate=Y,Q.needsUpdate=Z,Q.type=q}function Ce(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Xe(H){let G=H.target;G.removeEventListener("dispose",Xe),xt(G)}function xt(H){ft(H),Ve.remove(H)}function ft(H){let G=Ve.get(H).programs;G!==void 0&&(G.forEach(function(Y){je.releaseProgram(Y)}),H.isShaderMaterial&&je.releaseShaderCache(H))}this.renderBufferDirect=function(H,G,Y,Z,q,we){G===null&&(G=it);let De=q.isMesh&&q.matrixWorld.determinant()<0,$e=bt(H,G,Y,Z,q);ke.setMaterial(Z,De);let Je=Y.index,mt=1;if(Z.wireframe===!0){if(Je=ge.getWireframeAttribute(Y),Je===void 0)return;mt=2}let gt=Y.drawRange,Qe=Y.attributes.position,Ht=gt.start*mt,Xt=(gt.start+gt.count)*mt;we!==null&&(Ht=Math.max(Ht,we.start*mt),Xt=Math.min(Xt,(we.start+we.count)*mt)),Je!==null?(Ht=Math.max(Ht,0),Xt=Math.min(Xt,Je.count)):Qe!=null&&(Ht=Math.max(Ht,0),Xt=Math.min(Xt,Qe.count));let $t=Xt-Ht;if($t<0||$t===1/0)return;lt.setup(q,Z,$e,Y,Je);let zn,zt=ae;if(Je!==null&&(zn=pe.get(Je),zt=Te,zt.setIndex(zn)),q.isMesh)Z.wireframe===!0?(ke.setLineWidth(Z.wireframeLinewidth*ye()),zt.setMode(N.LINES)):zt.setMode(N.TRIANGLES);else if(q.isLine){let at=Z.linewidth;at===void 0&&(at=1),ke.setLineWidth(at*ye()),q.isLineSegments?zt.setMode(N.LINES):q.isLineLoop?zt.setMode(N.LINE_LOOP):zt.setMode(N.LINE_STRIP)}else q.isPoints?zt.setMode(N.POINTS):q.isSprite&&zt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)zt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))zt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let at=q._multiDrawStarts,$i=q._multiDrawCounts,Nt=q._multiDrawCount,pi=Je?pe.get(Je).bytesPerElement:1,_s=Ve.get(Z).currentProgram.getUniforms();for(let qn=0;qn<Nt;qn++)_s.setValue(N,"_gl_DrawID",qn),zt.render(at[qn]/pi,$i[qn])}else if(q.isInstancedMesh)zt.renderInstances(Ht,$t,q.count);else if(Y.isInstancedBufferGeometry){let at=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,$i=Math.min(Y.instanceCount,at);zt.renderInstances(Ht,$t,$i)}else zt.render(Ht,$t)};function $(H,G,Y){H.transparent===!0&&H.side===Rt&&H.forceSinglePass===!1?(H.side=un,H.needsUpdate=!0,ut(H,G,Y),H.side=Rr,H.needsUpdate=!0,ut(H,G,Y),H.side=Rt):ut(H,G,Y)}this.compile=function(H,G,Y=null){Y===null&&(Y=H),p=X.get(Y),p.init(G),E.push(p),Y.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),H!==Y&&H.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let Z=new Set;return H.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let we=q.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){let $e=we[De];$($e,Y,q),Z.add($e)}else $(we,Y,q),Z.add(we)}),E.pop(),p=null,Z},this.compileAsync=function(H,G,Y=null){let Z=this.compile(H,G,Y);return new Promise(q=>{function we(){if(Z.forEach(function(De){Ve.get(De).currentProgram.isReady()&&Z.delete(De)}),Z.size===0){q(H);return}setTimeout(we,10)}me.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xe=null;function _e(H){xe&&xe(H)}function Ne(){Ue.stop()}function Ke(){Ue.start()}let Ue=new G0;Ue.setAnimationLoop(_e),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(H){xe=H,oe.setAnimationLoop(H),H===null?Ue.stop():Ue.start()},oe.addEventListener("sessionstart",Ne),oe.addEventListener("sessionend",Ke),this.render=function(H,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(G),G=oe.getCamera()),H.isScene===!0&&H.onBeforeRender(x,H,G,_),p=X.get(H,E.length),p.init(G),E.push(p),be.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K.setFromProjectionMatrix(be),Re=this.localClippingEnabled,le=B.init(this.clippingPlanes,Re),v=qe.get(H,y.length),v.init(),y.push(v),oe.enabled===!0&&oe.isPresenting===!0){let we=x.xr.getDepthSensingMesh();we!==null&&Ae(we,G,-1/0,x.sortObjects)}Ae(H,G,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(W,J),ce=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ce&&ie.addToRenderList(v,H),this.info.render.frame++,le===!0&&B.beginShadows();let Y=p.state.shadowsArray;Q.render(Y,H,G),le===!0&&B.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=v.opaque,q=v.transmissive;if(p.setupLights(),G.isArrayCamera){let we=G.cameras;if(q.length>0)for(let De=0,$e=we.length;De<$e;De++){let Je=we[De];et(Z,q,H,Je)}ce&&ie.render(H);for(let De=0,$e=we.length;De<$e;De++){let Je=we[De];Ze(v,H,Je,Je.viewport)}}else q.length>0&&et(Z,q,H,G),ce&&ie.render(H),Ze(v,H,G);_!==null&&(k.updateMultisampleRenderTarget(_),k.updateRenderTargetMipmap(_)),H.isScene===!0&&H.onAfterRender(x,H,G),lt.resetDefaultState(),w=-1,T=null,E.pop(),E.length>0?(p=E[E.length-1],le===!0&&B.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?v=y[y.length-1]:v=null};function Ae(H,G,Y,Z){if(H.visible===!1)return;if(H.layers.test(G.layers)){if(H.isGroup)Y=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(G);else if(H.isLight)p.pushLight(H),H.castShadow&&p.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||K.intersectsSprite(H)){Z&&Pe.setFromMatrixPosition(H.matrixWorld).applyMatrix4(be);let De=de.update(H),$e=H.material;$e.visible&&v.push(H,De,$e,Y,Pe.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||K.intersectsObject(H))){let De=de.update(H),$e=H.material;if(Z&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),Pe.copy(H.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Pe.copy(De.boundingSphere.center)),Pe.applyMatrix4(H.matrixWorld).applyMatrix4(be)),Array.isArray($e)){let Je=De.groups;for(let mt=0,gt=Je.length;mt<gt;mt++){let Qe=Je[mt],Ht=$e[Qe.materialIndex];Ht&&Ht.visible&&v.push(H,De,Ht,Y,Pe.z,Qe)}}else $e.visible&&v.push(H,De,$e,Y,Pe.z,null)}}let we=H.children;for(let De=0,$e=we.length;De<$e;De++)Ae(we[De],G,Y,Z)}function Ze(H,G,Y,Z){let q=H.opaque,we=H.transmissive,De=H.transparent;p.setupLightsView(Y),le===!0&&B.setGlobalState(x.clippingPlanes,Y),Z&&ke.viewport(A.copy(Z)),q.length>0&&st(q,G,Y),we.length>0&&st(we,G,Y),De.length>0&&st(De,G,Y),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function et(H,G,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new en(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?pn:si,minFilter:nr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let we=p.state.transmissionRenderTarget[Z.id],De=Z.viewport||A;we.setSize(De.z,De.w);let $e=x.getRenderTarget();x.setRenderTarget(we),x.getClearColor(P),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),ce&&ie.render(Y);let Je=x.toneMapping;x.toneMapping=Tr;let mt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),le===!0&&B.setGlobalState(x.clippingPlanes,Z),st(H,Y,Z),k.updateMultisampleRenderTarget(we),k.updateRenderTargetMipmap(we),me.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Qe=0,Ht=G.length;Qe<Ht;Qe++){let Xt=G[Qe],$t=Xt.object,zn=Xt.geometry,zt=Xt.material,at=Xt.group;if(zt.side===Rt&&$t.layers.test(Z.layers)){let $i=zt.side;zt.side=un,zt.needsUpdate=!0,tt($t,Y,Z,zn,zt,at),zt.side=$i,zt.needsUpdate=!0,gt=!0}}gt===!0&&(k.updateMultisampleRenderTarget(we),k.updateRenderTargetMipmap(we))}x.setRenderTarget($e),x.setClearColor(P,D),mt!==void 0&&(Z.viewport=mt),x.toneMapping=Je}function st(H,G,Y){let Z=G.isScene===!0?G.overrideMaterial:null;for(let q=0,we=H.length;q<we;q++){let De=H[q],$e=De.object,Je=De.geometry,mt=Z===null?De.material:Z,gt=De.group;$e.layers.test(Y.layers)&&tt($e,G,Y,Je,mt,gt)}}function tt(H,G,Y,Z,q,we){H.onBeforeRender(x,G,Y,Z,q,we),H.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),q.onBeforeRender(x,G,Y,Z,H,we),q.transparent===!0&&q.side===Rt&&q.forceSinglePass===!1?(q.side=un,q.needsUpdate=!0,x.renderBufferDirect(Y,G,Z,q,H,we),q.side=Rr,q.needsUpdate=!0,x.renderBufferDirect(Y,G,Z,q,H,we),q.side=Rt):x.renderBufferDirect(Y,G,Z,q,H,we),H.onAfterRender(x,G,Y,Z,q,we)}function ut(H,G,Y){G.isScene!==!0&&(G=it);let Z=Ve.get(H),q=p.state.lights,we=p.state.shadowsArray,De=q.state.version,$e=je.getParameters(H,q.state,we,G,Y),Je=je.getProgramCacheKey($e),mt=Z.programs;Z.environment=H.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(H.isMeshStandardMaterial?j:L).get(H.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&H.envMap===null?G.environmentRotation:H.envMapRotation,mt===void 0&&(H.addEventListener("dispose",Xe),mt=new Map,Z.programs=mt);let gt=mt.get(Je);if(gt!==void 0){if(Z.currentProgram===gt&&Z.lightsStateVersion===De)return Et(H,$e),gt}else $e.uniforms=je.getUniforms(H),H.onBeforeCompile($e,x),gt=je.acquireProgram($e,Je),mt.set(Je,gt),Z.uniforms=$e.uniforms;let Qe=Z.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Qe.clippingPlanes=B.uniform),Et(H,$e),Z.needsLights=ct(H),Z.lightsStateVersion=De,Z.needsLights&&(Qe.ambientLightColor.value=q.state.ambient,Qe.lightProbe.value=q.state.probe,Qe.directionalLights.value=q.state.directional,Qe.directionalLightShadows.value=q.state.directionalShadow,Qe.spotLights.value=q.state.spot,Qe.spotLightShadows.value=q.state.spotShadow,Qe.rectAreaLights.value=q.state.rectArea,Qe.ltc_1.value=q.state.rectAreaLTC1,Qe.ltc_2.value=q.state.rectAreaLTC2,Qe.pointLights.value=q.state.point,Qe.pointLightShadows.value=q.state.pointShadow,Qe.hemisphereLights.value=q.state.hemi,Qe.directionalShadowMap.value=q.state.directionalShadowMap,Qe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Qe.spotShadowMap.value=q.state.spotShadowMap,Qe.spotLightMatrix.value=q.state.spotLightMatrix,Qe.spotLightMap.value=q.state.spotLightMap,Qe.pointShadowMap.value=q.state.pointShadowMap,Qe.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=gt,Z.uniformsList=null,gt}function Ye(H){if(H.uniformsList===null){let G=H.currentProgram.getUniforms();H.uniformsList=Ws.seqWithValue(G.seq,H.uniforms)}return H.uniformsList}function Et(H,G){let Y=Ve.get(H);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function bt(H,G,Y,Z,q){G.isScene!==!0&&(G=it),k.resetTextureUnits();let we=G.fog,De=Z.isMeshStandardMaterial?G.environment:null,$e=_===null?x.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Hr,Je=(Z.isMeshStandardMaterial?j:L).get(Z.envMap||De),mt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,gt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Qe=!!Y.morphAttributes.position,Ht=!!Y.morphAttributes.normal,Xt=!!Y.morphAttributes.color,$t=Tr;Z.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&($t=x.toneMapping);let zn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,zt=zn!==void 0?zn.length:0,at=Ve.get(Z),$i=p.state.lights;if(le===!0&&(Re===!0||H!==T)){let ni=H===T&&Z.id===w;B.setState(Z,H,ni)}let Nt=!1;Z.version===at.__version?(at.needsLights&&at.lightsStateVersion!==$i.state.version||at.outputColorSpace!==$e||q.isBatchedMesh&&at.batching===!1||!q.isBatchedMesh&&at.batching===!0||q.isBatchedMesh&&at.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&at.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&at.instancing===!1||!q.isInstancedMesh&&at.instancing===!0||q.isSkinnedMesh&&at.skinning===!1||!q.isSkinnedMesh&&at.skinning===!0||q.isInstancedMesh&&at.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&at.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&at.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&at.instancingMorph===!1&&q.morphTexture!==null||at.envMap!==Je||Z.fog===!0&&at.fog!==we||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==B.numPlanes||at.numIntersection!==B.numIntersection)||at.vertexAlphas!==mt||at.vertexTangents!==gt||at.morphTargets!==Qe||at.morphNormals!==Ht||at.morphColors!==Xt||at.toneMapping!==$t||at.morphTargetsCount!==zt)&&(Nt=!0):(Nt=!0,at.__version=Z.version);let pi=at.currentProgram;Nt===!0&&(pi=ut(Z,G,q));let _s=!1,qn=!1,Ha=!1,Zt=pi.getUniforms(),Ci=at.uniforms;if(ke.useProgram(pi.program)&&(_s=!0,qn=!0,Ha=!0),Z.id!==w&&(w=Z.id,qn=!0),_s||T!==H){ke.buffers.depth.getReversed()?(ue.copy(H.projectionMatrix),Bg(ue),Og(ue),Zt.setValue(N,"projectionMatrix",ue)):Zt.setValue(N,"projectionMatrix",H.projectionMatrix),Zt.setValue(N,"viewMatrix",H.matrixWorldInverse);let vr=Zt.map.cameraPosition;vr!==void 0&&vr.setValue(N,Fe.setFromMatrixPosition(H.matrixWorld)),Oe.logarithmicDepthBuffer&&Zt.setValue(N,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Zt.setValue(N,"isOrthographic",H.isOrthographicCamera===!0),T!==H&&(T=H,qn=!0,Ha=!0)}if(q.isSkinnedMesh){Zt.setOptional(N,q,"bindMatrix"),Zt.setOptional(N,q,"bindMatrixInverse");let ni=q.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),Zt.setValue(N,"boneTexture",ni.boneTexture,k))}q.isBatchedMesh&&(Zt.setOptional(N,q,"batchingTexture"),Zt.setValue(N,"batchingTexture",q._matricesTexture,k),Zt.setOptional(N,q,"batchingIdTexture"),Zt.setValue(N,"batchingIdTexture",q._indirectTexture,k),Zt.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&Zt.setValue(N,"batchingColorTexture",q._colorsTexture,k));let La=Y.morphAttributes;if((La.position!==void 0||La.normal!==void 0||La.color!==void 0)&&Me.update(q,Y,pi),(qn||at.receiveShadow!==q.receiveShadow)&&(at.receiveShadow=q.receiveShadow,Zt.setValue(N,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ci.envMap.value=Je,Ci.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Ci.envMapIntensity.value=G.environmentIntensity),qn&&(Zt.setValue(N,"toneMappingExposure",x.toneMappingExposure),at.needsLights&&Ct(Ci,Ha),we&&Z.fog===!0&&Be.refreshFogUniforms(Ci,we),Be.refreshMaterialUniforms(Ci,Z,z,O,p.state.transmissionRenderTarget[H.id]),Ws.upload(N,Ye(at),Ci,k)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ws.upload(N,Ye(at),Ci,k),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Zt.setValue(N,"center",q.center),Zt.setValue(N,"modelViewMatrix",q.modelViewMatrix),Zt.setValue(N,"normalMatrix",q.normalMatrix),Zt.setValue(N,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let ni=Z.uniformsGroups;for(let vr=0,xr=ni.length;vr<xr;vr++){let ef=ni[vr];V.update(ef,pi),V.bind(ef,pi)}}return pi}function Ct(H,G){H.ambientLightColor.needsUpdate=G,H.lightProbe.needsUpdate=G,H.directionalLights.needsUpdate=G,H.directionalLightShadows.needsUpdate=G,H.pointLights.needsUpdate=G,H.pointLightShadows.needsUpdate=G,H.spotLights.needsUpdate=G,H.spotLightShadows.needsUpdate=G,H.rectAreaLights.needsUpdate=G,H.hemisphereLights.needsUpdate=G}function ct(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(H,G,Y){Ve.get(H.texture).__webglTexture=G,Ve.get(H.depthTexture).__webglTexture=Y;let Z=Ve.get(H);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(H,G){let Y=Ve.get(H);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(H,G=0,Y=0){_=H,R=G,S=Y;let Z=!0,q=null,we=!1,De=!1;if(H){let Je=Ve.get(H);if(Je.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(Je.__webglFramebuffer===void 0)k.setupRenderTarget(H);else if(Je.__hasExternalTextures)k.rebindTextures(H,Ve.get(H.texture).__webglTexture,Ve.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let Qe=H.depthTexture;if(Je.__boundDepthTexture!==Qe){if(Qe!==null&&Ve.has(Qe)&&(H.width!==Qe.image.width||H.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(H)}}let mt=H.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(De=!0);let gt=Ve.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(gt[G])?q=gt[G][Y]:q=gt[G],we=!0):H.samples>0&&k.useMultisampledRTT(H)===!1?q=Ve.get(H).__webglMultisampledFramebuffer:Array.isArray(gt)?q=gt[Y]:q=gt,A.copy(H.viewport),C.copy(H.scissor),I=H.scissorTest}else A.copy(ee).multiplyScalar(z).floor(),C.copy(fe).multiplyScalar(z).floor(),I=ve;if(ke.bindFramebuffer(N.FRAMEBUFFER,q)&&Z&&ke.drawBuffers(H,q),ke.viewport(A),ke.scissor(C),ke.setScissorTest(I),we){let Je=Ve.get(H.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Je.__webglTexture,Y)}else if(De){let Je=Ve.get(H.texture),mt=G||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,Y||0,mt)}w=-1},this.readRenderTargetPixels=function(H,G,Y,Z,q,we,De){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Ve.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&De!==void 0&&($e=$e[De]),$e){ke.bindFramebuffer(N.FRAMEBUFFER,$e);try{let Je=H.texture,mt=Je.format,gt=Je.type;if(!Oe.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=H.width-Z&&Y>=0&&Y<=H.height-q&&N.readPixels(G,Y,Z,q,ze.convert(mt),ze.convert(gt),we)}finally{let Je=_!==null?Ve.get(_).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(H,G,Y,Z,q,we,De){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Ve.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&De!==void 0&&($e=$e[De]),$e){let Je=H.texture,mt=Je.format,gt=Je.type;if(!Oe.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=H.width-Z&&Y>=0&&Y<=H.height-q){ke.bindFramebuffer(N.FRAMEBUFFER,$e);let Qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.bufferData(N.PIXEL_PACK_BUFFER,we.byteLength,N.STREAM_READ),N.readPixels(G,Y,Z,q,ze.convert(mt),ze.convert(gt),0);let Ht=_!==null?Ve.get(_).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,Ht);let Xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ng(N,Xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,we),N.deleteBuffer(Qe),N.deleteSync(Xt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(H,G=null,Y=0){H.isTexture!==!0&&(Va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,H=arguments[1]);let Z=Math.pow(2,-Y),q=Math.floor(H.image.width*Z),we=Math.floor(H.image.height*Z),De=G!==null?G.x:0,$e=G!==null?G.y:0;k.setTexture2D(H,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,De,$e,q,we),ke.unbindTexture()},this.copyTextureToTexture=function(H,G,Y=null,Z=null,q=0){H.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,H=arguments[1],G=arguments[2],q=arguments[3]||0,Y=null);let we,De,$e,Je,mt,gt,Qe,Ht,Xt,$t=H.isCompressedTexture?H.mipmaps[q]:H.image;Y!==null?(we=Y.max.x-Y.min.x,De=Y.max.y-Y.min.y,$e=Y.isBox3?Y.max.z-Y.min.z:1,Je=Y.min.x,mt=Y.min.y,gt=Y.isBox3?Y.min.z:0):(we=$t.width,De=$t.height,$e=$t.depth||1,Je=0,mt=0,gt=0),Z!==null?(Qe=Z.x,Ht=Z.y,Xt=Z.z):(Qe=0,Ht=0,Xt=0);let zn=ze.convert(G.format),zt=ze.convert(G.type),at;G.isData3DTexture?(k.setTexture3D(G,0),at=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(k.setTexture2DArray(G,0),at=N.TEXTURE_2D_ARRAY):(k.setTexture2D(G,0),at=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let $i=N.getParameter(N.UNPACK_ROW_LENGTH),Nt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pi=N.getParameter(N.UNPACK_SKIP_PIXELS),_s=N.getParameter(N.UNPACK_SKIP_ROWS),qn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,$t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),N.pixelStorei(N.UNPACK_SKIP_ROWS,mt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,gt);let Ha=H.isDataArrayTexture||H.isData3DTexture,Zt=G.isDataArrayTexture||G.isData3DTexture;if(H.isRenderTargetTexture||H.isDepthTexture){let Ci=Ve.get(H),La=Ve.get(G),ni=Ve.get(Ci.__renderTarget),vr=Ve.get(La.__renderTarget);ke.bindFramebuffer(N.READ_FRAMEBUFFER,ni.__webglFramebuffer),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,vr.__webglFramebuffer);for(let xr=0;xr<$e;xr++)Ha&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.get(H).__webglTexture,q,gt+xr),H.isDepthTexture?(Zt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.get(G).__webglTexture,q,Xt+xr),N.blitFramebuffer(Je,mt,we,De,Qe,Ht,we,De,N.DEPTH_BUFFER_BIT,N.NEAREST)):Zt?N.copyTexSubImage3D(at,q,Qe,Ht,Xt+xr,Je,mt,we,De):N.copyTexSubImage2D(at,q,Qe,Ht,Xt+xr,Je,mt,we,De);ke.bindFramebuffer(N.READ_FRAMEBUFFER,null),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Zt?H.isDataTexture||H.isData3DTexture?N.texSubImage3D(at,q,Qe,Ht,Xt,we,De,$e,zn,zt,$t.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(at,q,Qe,Ht,Xt,we,De,$e,zn,$t.data):N.texSubImage3D(at,q,Qe,Ht,Xt,we,De,$e,zn,zt,$t):H.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,q,Qe,Ht,we,De,zn,zt,$t.data):H.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,q,Qe,Ht,$t.width,$t.height,zn,$t.data):N.texSubImage2D(N.TEXTURE_2D,q,Qe,Ht,we,De,zn,zt,$t);N.pixelStorei(N.UNPACK_ROW_LENGTH,$i),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pi),N.pixelStorei(N.UNPACK_SKIP_ROWS,_s),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qn),q===0&&G.generateMipmaps&&N.generateMipmap(at),ke.unbindTexture()},this.copyTextureToTexture3D=function(H,G,Y=null,Z=null,q=0){return H.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,H=arguments[2],G=arguments[3],q=arguments[4]||0),Va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(H,G,Y,Z,q)},this.initRenderTarget=function(H){Ve.get(H).__webglFramebuffer===void 0&&k.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?k.setTextureCube(H,0):H.isData3DTexture?k.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?k.setTexture2DArray(H,0):k.setTexture2D(H,0),ke.unbindTexture()},this.resetState=function(){R=0,S=0,_=null,ke.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}},Dl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var to=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bt,this.environmentIntensity=1,this.environmentRotation=new Bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var i0=new M,r0=new St,s0=new St,Fy=new M,a0=new Ge,ul=new M,ph=new Fn,o0=new Ge,mh=new rs,no=class extends ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ul),this.boundingSphere.expandByPoint(ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ph.copy(this.boundingSphere),ph.applyMatrix4(r),e.ray.intersectsSphere(ph)!==!1&&(o0.copy(r).invert(),mh.copy(e.ray).applyMatrix4(o0),!(this.boundingBox!==null&&mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;r0.fromBufferAttribute(r.attributes.skinIndex,e),s0.fromBufferAttribute(r.attributes.skinWeight,e),i0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=s0.getComponent(s);if(a!==0){let o=r0.getComponent(s);a0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Fy.copy(i0).applyMatrix4(a0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pr=class extends kn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Kn,h=Kn,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},l0=new Ge,zy=new Ge,io=class n{constructor(e=[],t=[]){this.uuid=Lr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:zy;l0.multiplyMatrices(o,t[s]),l0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Pr(t,e,e,Rn,xi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Cr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Ui=class extends rt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Ge,c0=new Ge,dl=[],h0=new Jn,Ny=new Ge,za=new ne,Na=new Fn,Vt=class extends ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ny)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),h0.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(h0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),Na.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),e.ray.intersectsSphere(Na)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),c0.multiplyMatrices(i,Fs),za.matrixWorld=c0,za.raycast(e,dl);for(let a=0,o=dl.length;a<o;a++){let l=dl[a];l.instanceId=s,l.object=this,t.push(l)}dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(r*this.count),r,this.count,Zu,xi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var as=class extends yi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ul=new M,kl=new M,u0=new Ge,Ba=new rs,fl=new Fn,gh=new M,d0=new M,ta=class extends tn{constructor(e=new dt,t=new as){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ul.fromBufferAttribute(t,r-1),kl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ul.distanceTo(kl);e.setAttribute("lineDistance",new Ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(r),fl.radius+=s,e.ray.intersectsSphere(fl)===!1)return;u0.copy(r).invert(),Ba.copy(e.ray).applyMatrix4(u0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,v=m-1;g<v;g+=c){let p=h.getX(g),y=h.getX(g+1),E=pl(this,e,Ba,l,p,y);E&&t.push(E)}if(this.isLineLoop){let g=h.getX(m-1),v=h.getX(f),p=pl(this,e,Ba,l,g,v);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,v=m-1;g<v;g+=c){let p=pl(this,e,Ba,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){let g=pl(this,e,Ba,l,m-1,f);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function pl(n,e,t,i,r,s){let a=n.geometry.attributes.position;if(Ul.fromBufferAttribute(a,r),kl.fromBufferAttribute(a,s),t.distanceSqToSegment(Ul,kl,gh,d0)>i)return;gh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gh);if(!(l<e.near||l>e.far))return{distance:l,point:d0.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var f0=new M,p0=new M,Fl=class extends ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)f0.fromBufferAttribute(t,r),p0.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+f0.distanceTo(p0);e.setAttribute("lineDistance",new Ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Eu=class extends yi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},m0=new Ge,wu=new rs,ml=new Fn,gl=new M,ro=class extends tn{constructor(e=new dt,t=new Eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),ml.radius+=s,e.ray.intersectsSphere(ml)===!1)return;m0.copy(r).invert(),wu.copy(e.ray).applyMatrix4(m0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,g=f;m<g;m++){let v=c.getX(m);gl.fromBufferAttribute(u,v),g0(gl,v,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,g=f;m<g;m++)gl.fromBufferAttribute(u,m),g0(gl,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function g0(n,e,t,i,r,s,a){let o=wu.distanceSqToPoint(n);if(o<t){let l=new M;wu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var gn=class extends kn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new re:new M);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new M,r=[],s=[],a=[],o=new M,l=new Ge;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new M)}s[0]=new M,a[0]=new M;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(cn(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(cn(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},so=class extends ai{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_u=class extends so{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function td(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var vl=new M,vh=new td,xh=new td,yh=new td,xn=class extends ai{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new M){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(vl.subVectors(r[0],r[1]).add(r[0]),c=vl);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(vl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=vl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),vh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,g,v),xh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,g,v),yh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,g,v)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(vh.calc(l),xh.calc(l),yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new M().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function v0(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function By(n,e){let t=1-n;return t*t*e}function Oy(n,e){return 2*(1-n)*n*e}function Vy(n,e){return n*n*e}function Ya(n,e,t,i){return By(n,e)+Oy(n,t)+Vy(n,i)}function Gy(n,e){let t=1-n;return t*t*t*e}function Wy(n,e){let t=1-n;return 3*t*t*n*e}function qy(n,e){return 3*(1-n)*n*n*e}function Xy(n,e){return n*n*n*e}function $a(n,e,t,i,r){return Gy(n,e)+Wy(n,t)+qy(n,i)+Xy(n,r)}var zl=class extends ai{constructor(e=new re,t=new re,i=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new re){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set($a(e,r.x,s.x,a.x,o.x),$a(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mu=class extends ai{constructor(e=new M,t=new M,i=new M,r=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new M){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set($a(e,r.x,s.x,a.x,o.x),$a(e,r.y,s.y,a.y,o.y),$a(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends ai{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends ai{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends ai{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ya(e,r.x,s.x,a.x),Ya(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends ai{constructor(e=new M,t=new M,i=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new M){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ya(e,r.x,s.x,a.x),Ya(e,r.y,s.y,a.y),Ya(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(v0(o,l.x,c.x,h.x,u.x),v0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:_u,CatmullRomCurve3:xn,CubicBezierCurve:zl,CubicBezierCurve3:Mu,EllipseCurve:so,LineCurve:Nl,LineCurve3:bu,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:Ol,SplineCurve:Vl}),Tu=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Gl[r.type]().fromJSON(r))}return this}},ao=class extends Tu{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Nl(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Bl(this.currentPoint.clone(),new re(e,t),new re(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new zl(this.currentPoint.clone(),new re(e,t),new re(i,r),new re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new so(e,t,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wi=class n extends dt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=cn(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new M,d=new re,f=new M,m=new M,g=new M,v=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:v=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-v,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:v=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-v,f.z=p*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(m)}for(let y=0;y<=t;y++){let E=i+y*h*r,x=Math.sin(E),b=Math.cos(E);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*x,u.y=e[R].y,u.z=e[R].x*b,a.push(u.x,u.y,u.z),d.x=y/t,d.y=R/(e.length-1),o.push(d.x,d.y);let S=l[3*R+0]*x,_=l[3*R+1],w=l[3*R+0]*b;c.push(S,_,w)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let x=E+y*e.length,b=x,R=x+e.length,S=x+e.length+1,_=x+1;s.push(b,R,_),s.push(S,_,R)}this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Wl=class n extends wi{constructor(e=1,t=1,i=4,r=8){let s=new ao;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Ir=class n extends dt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new M,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class n extends dt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,g=[],v=i/2,p=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function y(){let x=new M,b=new M,R=0,S=(t-e)/i;for(let _=0;_<=s;_++){let w=[],T=_/s,A=T*(t-e)+e;for(let C=0;C<=r;C++){let I=C/r,P=I*l+o,D=Math.sin(P),U=Math.cos(P);b.x=A*D,b.y=-T*i+v,b.z=A*U,u.push(b.x,b.y,b.z),x.set(D,S,U).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-T),w.push(m++)}g.push(w)}for(let _=0;_<r;_++)for(let w=0;w<s;w++){let T=g[w][_],A=g[w+1][_],C=g[w+1][_+1],I=g[w][_+1];(e>0||w!==0)&&(h.push(T,A,I),R+=3),(t>0||w!==s-1)&&(h.push(A,C,I),R+=3)}c.addGroup(p,R,0),p+=R}function E(x){let b=m,R=new re,S=new M,_=0,w=x===!0?e:t,T=x===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,v*T,0),d.push(0,T,0),f.push(.5,.5),m++;let A=m;for(let C=0;C<=r;C++){let P=C/r*l+o,D=Math.cos(P),U=Math.sin(P);S.x=w*U,S.y=v*T,S.z=w*D,u.push(S.x,S.y,S.z),d.push(0,T,0),R.x=D*.5+.5,R.y=U*.5*T+.5,f.push(R.x,R.y),m++}for(let C=0;C<r;C++){let I=b+C,P=A+C;x===!0?h.push(P,P+1,I):h.push(P+1,P,I),_+=3}c.addGroup(p,_,x===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ki=class n extends Pt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ql=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new M,x=new M,b=new M;for(let R=0;R<t.length;R+=3)f(t[R+0],E),f(t[R+1],x),f(t[R+2],b),l(E,x,b,y)}function l(y,E,x,b){let R=b+1,S=[];for(let _=0;_<=R;_++){S[_]=[];let w=y.clone().lerp(x,_/R),T=E.clone().lerp(x,_/R),A=R-_;for(let C=0;C<=A;C++)C===0&&_===R?S[_][C]=w:S[_][C]=w.clone().lerp(T,C/A)}for(let _=0;_<R;_++)for(let w=0;w<2*(R-_)-1;w++){let T=Math.floor(w/2);w%2===0?(d(S[_][T+1]),d(S[_+1][T]),d(S[_][T])):(d(S[_][T+1]),d(S[_+1][T+1]),d(S[_+1][T]))}}function c(y){let E=new M;for(let x=0;x<s.length;x+=3)E.x=s[x+0],E.y=s[x+1],E.z=s[x+2],E.normalize().multiplyScalar(y),s[x+0]=E.x,s[x+1]=E.y,s[x+2]=E.z}function h(){let y=new M;for(let E=0;E<s.length;E+=3){y.x=s[E+0],y.y=s[E+1],y.z=s[E+2];let x=v(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;a.push(x,1-b)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let E=a[y+0],x=a[y+2],b=a[y+4],R=Math.max(E,x,b),S=Math.min(E,x,b);R>.9&&S<.1&&(E<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,E){let x=y*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function m(){let y=new M,E=new M,x=new M,b=new M,R=new re,S=new re,_=new re;for(let w=0,T=0;w<s.length;w+=9,T+=6){y.set(s[w+0],s[w+1],s[w+2]),E.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),R.set(a[T+0],a[T+1]),S.set(a[T+2],a[T+3]),_.set(a[T+4],a[T+5]),b.copy(y).add(E).add(x).divideScalar(3);let A=v(b);g(R,T+0,y,A),g(S,T+2,E,A),g(_,T+4,x,A)}}function g(y,E,x,b){b<0&&y.x===1&&(a[E]=y.x-1),x.x===0&&x.z===0&&(a[E]=b/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var An=class extends ao{constructor(e){super(e),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ao().fromJSON(r))}return this}},Yy={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=$0(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,f;if(i&&(s=jy(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return oo(s,a,t,o,l,f,0),a}};function $0(n,e,t,i,r){let s,a;if(r===cE(n,e,t,i)>0)for(s=e;s<t;s+=i)a=x0(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=x0(s,n[s],n[s+1],a);return a&&ac(a,a.next)&&(co(a),a=a.next),a}function os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ac(t,t.next)||Qt(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oo(n,e,t,i,r,s,a){if(!n)return;!a&&s&&iE(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?Zy(n,i,r,s):$y(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),co(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ky(os(n),e,t),oo(n,e,t,i,r,s,2)):a===2&&Jy(n,e,t,i,r,s):oo(os(n),e,t,i,r,s,1);break}}}function $y(n){let e=n.prev,t=n,i=n.next;if(Qt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Bs(r,o,s,l,a,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zy(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Qt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,v=h>u?h>d?h:d:u>d?u:d,p=Su(f,m,e,t,i),y=Su(g,v,e,t,i),E=n.prevZ,x=n.nextZ;for(;E&&E.z>=p&&x&&x.z<=y;){if(E.x>=f&&E.x<=g&&E.y>=m&&E.y<=v&&E!==r&&E!==a&&Bs(o,h,l,u,c,d,E.x,E.y)&&Qt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=f&&x.x<=g&&x.y>=m&&x.y<=v&&x!==r&&x!==a&&Bs(o,h,l,u,c,d,x.x,x.y)&&Qt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=g&&E.y>=m&&E.y<=v&&E!==r&&E!==a&&Bs(o,h,l,u,c,d,E.x,E.y)&&Qt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=g&&x.y>=m&&x.y<=v&&x!==r&&x!==a&&Bs(o,h,l,u,c,d,x.x,x.y)&&Qt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ky(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!ac(r,s)&&Z0(r,i,i.next,s)&&lo(r,s)&&lo(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),co(i),co(i.next),i=n=s),i=i.next}while(i!==n);return os(i)}function Jy(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&aE(a,o)){let l=K0(a,o);a=os(a,a.next),l=os(l,l.next),oo(a,e,t,i,r,s,0),oo(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function jy(n,e,t,i){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=$0(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(sE(c));for(r.sort(Qy),s=0;s<r.length;s++)t=eE(r[s],t);return t}function Qy(n,e){return n.x-e.x}function eE(n,e){let t=tE(n,e);if(!t)return e;let i=K0(t,n);return os(i,i.next),os(t,t.next)}function tE(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>i&&(i=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Bs(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(s-t.x),lo(t,n)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&nE(r,t)))&&(r=t,h=u)),t=t.next;while(t!==o);return r}function nE(n,e){return Qt(n.prev,n,e.prev)<0&&Qt(e.next,n,n.next)<0}function iE(n,e,t,i){let r=n;do r.z===0&&(r.z=Su(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,rE(r)}function rE(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function Su(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Bs(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function aE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!oE(n,e)&&(lo(n,e)&&lo(e,n)&&lE(n,e)&&(Qt(n.prev,n,e.prev)||Qt(n,e.prev,e))||ac(n,e)&&Qt(n.prev,n,n.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ac(n,e){return n.x===e.x&&n.y===e.y}function Z0(n,e,t,i){let r=yl(Qt(n,e,t)),s=yl(Qt(n,e,i)),a=yl(Qt(t,i,n)),o=yl(Qt(t,i,e));return!!(r!==s&&a!==o||r===0&&xl(n,t,e)||s===0&&xl(n,i,e)||a===0&&xl(t,n,i)||o===0&&xl(t,e,i))}function xl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yl(n){return n>0?1:n<0?-1:0}function oE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Z0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function lo(n,e){return Qt(n.prev,n,n.next)<0?Qt(n,e,n.next)>=0&&Qt(n,n.prev,e)>=0:Qt(n,e,n.prev)<0||Qt(n,n.next,e)<0}function lE(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function K0(n,e){let t=new Ru(n.i,n.x,n.y),i=new Ru(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function x0(n,e,t,i){let r=new Ru(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ru(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cE(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Sr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];y0(e),E0(i,e);let a=e.length;t.forEach(y0);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,E0(i,t[l]);let o=Yy.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function y0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function E0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _i=class n extends dt{constructor(e=new An([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ie(r,3)),this.setAttribute("uv",new Ie(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:hE,E,x=!1,b,R,S,_;p&&(E=p.getSpacedPoints(h),x=!0,d=!1,b=p.computeFrenetFrames(h,!1),R=new M,S=new M,_=new M),d||(v=0,f=0,m=0,g=0);let w=o.extractPoints(c),T=w.shape,A=w.holes;if(!Sr.isClockWise(T)){T=T.reverse();for(let ce=0,ye=A.length;ce<ye;ce++){let N=A[ce];Sr.isClockWise(N)&&(A[ce]=N.reverse())}}let I=Sr.triangulateShape(T,A),P=T;for(let ce=0,ye=A.length;ce<ye;ce++){let N=A[ce];T=T.concat(N)}function D(ce,ye,N){return ye||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ye,N)}let U=T.length,O=I.length;function z(ce,ye,N){let Se,me,Oe,ke=ce.x-ye.x,ot=ce.y-ye.y,Ve=N.x-ce.x,k=N.y-ce.y,L=ke*ke+ot*ot,j=ke*k-ot*Ve;if(Math.abs(j)>Number.EPSILON){let pe=Math.sqrt(L),ge=Math.sqrt(Ve*Ve+k*k),de=ye.x-ot/pe,je=ye.y+ke/pe,Be=N.x-k/ge,qe=N.y+Ve/ge,X=((Be-de)*k-(qe-je)*Ve)/(ke*k-ot*Ve);Se=de+ke*X-ce.x,me=je+ot*X-ce.y;let B=Se*Se+me*me;if(B<=2)return new re(Se,me);Oe=Math.sqrt(B/2)}else{let pe=!1;ke>Number.EPSILON?Ve>Number.EPSILON&&(pe=!0):ke<-Number.EPSILON?Ve<-Number.EPSILON&&(pe=!0):Math.sign(ot)===Math.sign(k)&&(pe=!0),pe?(Se=-ot,me=ke,Oe=Math.sqrt(L)):(Se=ke,me=ot,Oe=Math.sqrt(L/2))}return new re(Se/Oe,me/Oe)}let W=[];for(let ce=0,ye=P.length,N=ye-1,Se=ce+1;ce<ye;ce++,N++,Se++)N===ye&&(N=0),Se===ye&&(Se=0),W[ce]=z(P[ce],P[N],P[Se]);let J=[],ee,fe=W.concat();for(let ce=0,ye=A.length;ce<ye;ce++){let N=A[ce];ee=[];for(let Se=0,me=N.length,Oe=me-1,ke=Se+1;Se<me;Se++,Oe++,ke++)Oe===me&&(Oe=0),ke===me&&(ke=0),ee[Se]=z(N[Se],N[Oe],N[ke]);J.push(ee),fe=fe.concat(ee)}for(let ce=0;ce<v;ce++){let ye=ce/v,N=f*Math.cos(ye*Math.PI/2),Se=m*Math.sin(ye*Math.PI/2)+g;for(let me=0,Oe=P.length;me<Oe;me++){let ke=D(P[me],W[me],Se);ue(ke.x,ke.y,-N)}for(let me=0,Oe=A.length;me<Oe;me++){let ke=A[me];ee=J[me];for(let ot=0,Ve=ke.length;ot<Ve;ot++){let k=D(ke[ot],ee[ot],Se);ue(k.x,k.y,-N)}}}let ve=m+g;for(let ce=0;ce<U;ce++){let ye=d?D(T[ce],fe[ce],ve):T[ce];x?(S.copy(b.normals[0]).multiplyScalar(ye.x),R.copy(b.binormals[0]).multiplyScalar(ye.y),_.copy(E[0]).add(S).add(R),ue(_.x,_.y,_.z)):ue(ye.x,ye.y,0)}for(let ce=1;ce<=h;ce++)for(let ye=0;ye<U;ye++){let N=d?D(T[ye],fe[ye],ve):T[ye];x?(S.copy(b.normals[ce]).multiplyScalar(N.x),R.copy(b.binormals[ce]).multiplyScalar(N.y),_.copy(E[ce]).add(S).add(R),ue(_.x,_.y,_.z)):ue(N.x,N.y,u/h*ce)}for(let ce=v-1;ce>=0;ce--){let ye=ce/v,N=f*Math.cos(ye*Math.PI/2),Se=m*Math.sin(ye*Math.PI/2)+g;for(let me=0,Oe=P.length;me<Oe;me++){let ke=D(P[me],W[me],Se);ue(ke.x,ke.y,u+N)}for(let me=0,Oe=A.length;me<Oe;me++){let ke=A[me];ee=J[me];for(let ot=0,Ve=ke.length;ot<Ve;ot++){let k=D(ke[ot],ee[ot],Se);x?ue(k.x,k.y+E[h-1].y,E[h-1].x+N):ue(k.x,k.y,u+N)}}}K(),le();function K(){let ce=r.length/3;if(d){let ye=0,N=U*ye;for(let Se=0;Se<O;Se++){let me=I[Se];be(me[2]+N,me[1]+N,me[0]+N)}ye=h+v*2,N=U*ye;for(let Se=0;Se<O;Se++){let me=I[Se];be(me[0]+N,me[1]+N,me[2]+N)}}else{for(let ye=0;ye<O;ye++){let N=I[ye];be(N[2],N[1],N[0])}for(let ye=0;ye<O;ye++){let N=I[ye];be(N[0]+U*h,N[1]+U*h,N[2]+U*h)}}i.addGroup(ce,r.length/3-ce,0)}function le(){let ce=r.length/3,ye=0;Re(P,ye),ye+=P.length;for(let N=0,Se=A.length;N<Se;N++){let me=A[N];Re(me,ye),ye+=me.length}i.addGroup(ce,r.length/3-ce,1)}function Re(ce,ye){let N=ce.length;for(;--N>=0;){let Se=N,me=N-1;me<0&&(me=ce.length-1);for(let Oe=0,ke=h+v*2;Oe<ke;Oe++){let ot=U*Oe,Ve=U*(Oe+1),k=ye+Se+ot,L=ye+me+ot,j=ye+me+Ve,pe=ye+Se+Ve;Fe(k,L,j,pe)}}}function ue(ce,ye,N){l.push(ce),l.push(ye),l.push(N)}function be(ce,ye,N){Pe(ce),Pe(ye),Pe(N);let Se=r.length/3,me=y.generateTopUV(i,r,Se-3,Se-2,Se-1);it(me[0]),it(me[1]),it(me[2])}function Fe(ce,ye,N,Se){Pe(ce),Pe(ye),Pe(Se),Pe(ye),Pe(N),Pe(Se);let me=r.length/3,Oe=y.generateSideWallUV(i,r,me-6,me-3,me-2,me-1);it(Oe[0]),it(Oe[1]),it(Oe[3]),it(Oe[1]),it(Oe[2]),it(Oe[3])}function Pe(ce){r.push(l[ce*3+0]),r.push(l[ce*3+1]),r.push(l[ce*3+2])}function it(ce){s.push(ce.x),s.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uE(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gl[r.type]().fromJSON(r)),new n(i,e.options)}},hE={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new re(s,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],m=e[r*3+2],g=e[s*3],v=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-m),new re(g,1-p)]:[new re(o,1-l),new re(h,1-u),new re(f,1-m),new re(v,1-p)]}};function uE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ls=class n extends ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Xl=class n extends dt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/r,f=new M,m=new re;for(let g=0;g<=r;g++){for(let v=0;v<=i;v++){let p=s+v/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<r;g++){let v=g*(i+1);for(let p=0;p<i;p++){let y=p+v,E=y,x=y+i+1,b=y+i+2,R=y+1;o.push(E,x,R),o.push(x,b,R)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},na=class n extends dt{constructor(e=new An([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(s,3)),this.setAttribute("uv",new Ie(a,2));function c(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Sr.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,p=m.length;v<p;v++){let y=m[v];Sr.isClockWise(y)===!0&&(m[v]=y.reverse())}let g=Sr.triangulateShape(f,m);for(let v=0,p=m.length;v<p;v++){let y=m[v];f=f.concat(y)}for(let v=0,p=f.length;v<p;v++){let y=f[v];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let v=0,p=g.length;v<p;v++){let y=g[v],E=y[0]+u,x=y[1]+u,b=y[2]+u;i.push(E,x,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return dE(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}};function dE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Kt=class n extends dt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new M,d=new M,f=[],m=[],g=[],v=[];for(let p=0;p<=i;p++){let y=[],E=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t;u.x=-e*Math.cos(r+R*s)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(r+R*s)*Math.sin(a+E*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),v.push(R+x,1-E),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let E=h[p][y+1],x=h[p][y],b=h[p+1][y],R=h[p+1][y+1];(p!==0||a>0)&&f.push(E,x,R),(p!==i-1||l<Math.PI)&&f.push(x,b,R)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Yl=class n extends ql{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ho=class n extends dt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new M,u=new M,d=new M;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){let g=m/r*s,v=f/i*Math.PI*2;u.x=(e+t*Math.cos(v))*Math.cos(g),u.y=(e+t*Math.cos(v))*Math.sin(g),u.z=t*Math.sin(v),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){let g=(r+1)*f+m-1,v=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,y=(r+1)*f+m;a.push(g,v,y),a.push(v,p,y)}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Mi=class n extends dt{constructor(e=new Ol(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new M,l=new M,c=new re,h=new M,u=[],d=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function g(){for(let E=0;E<t;E++)v(E);v(s===!1?t:0),y(),p()}function v(E){h=e.getPointAt(E/t,h);let x=a.normals[E],b=a.binormals[E];for(let R=0;R<=r;R++){let S=R/r*Math.PI*2,_=Math.sin(S),w=-Math.cos(S);l.x=w*x.x+_*b.x,l.y=w*x.y+_*b.y,l.z=w*x.z+_*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=t;E++)for(let x=1;x<=r;x++){let b=(r+1)*(E-1)+(x-1),R=(r+1)*E+(x-1),S=(r+1)*E+x,_=(r+1)*(E-1)+x;m.push(b,R,_),m.push(R,S,_)}}function y(){for(let E=0;E<=t;E++)for(let x=0;x<=r;x++)c.x=E/t,c.y=x/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ee=class extends yi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends Ee{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},$l=class extends yi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new he(16777215),this.specular=new he(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ia=class extends yi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function El(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ra=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Au=class extends ra{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case of:s=e,o=2*t-i;break;case lf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case of:a=e,l=2*i-t;break;case lf:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),g=m*m,v=g*m,p=-d*v+2*d*g-d*m,y=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*m+1,E=(-1-f)*v+(1.5+f)*g+.5*m,x=f*v-f*g;for(let b=0;b!==o;++b)s[b]=p*a[h+b]+y*a[c+b]+E*a[l+b]+x*a[u+b];return s}},Cu=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Pu=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=El(t,this.TimeBufferType),this.values=El(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:El(e.times,Array),values:El(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Au(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sl:t=this.InterpolantFactoryMethodDiscrete;break;case su:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sl;case this.InterpolantFactoryMethodLinear:return su;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&fE(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Oc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let g=t[u+m];if(g!==t[d+m]||g!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=su;var cs=class extends bi{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Sl;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends bi{};Iu.prototype.ValueTypeName="color";var Hu=class extends bi{};Hu.prototype.ValueTypeName="number";var Lu=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)_t.slerpFlat(s,0,a,c-o,a,c,l);return s}},Zl=class extends bi{InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}};Zl.prototype.ValueTypeName="quaternion";Zl.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends bi{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Sl;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Du=class extends bi{};Du.prototype.ValueTypeName="vector";var w0={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Uu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},pE=new Uu,uo=class{constructor(e){this.manager=e!==void 0?e:pE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ku=class extends uo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=w0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Ja("img");function l(){h(),w0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var fo=class extends uo{constructor(e){super(e)}load(e,t,i,r){let s=new kn,a=new ku(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},sa=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kl=class extends sa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eh=new Ge,_0=new M,M0=new M,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_0.setFromMatrixPosition(e.matrixWorld),t.position.copy(_0),M0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(M0),t.updateMatrixWorld(),Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fu=class extends po{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ks*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jl=class extends sa{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},b0=new Ge,Oa=new M,wh=new M,zu=class extends po{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Oa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Oa),wh.copy(i.position),wh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wh),i.updateMatrixWorld(),r.makeTranslation(-Oa.x,-Oa.y,-Oa.z),b0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(b0)}},mo=class extends sa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Nu=class extends po{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jl=class extends sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ql=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ec=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=T0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=T0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function T0(){return performance.now()}var nd="\\[\\]\\.:\\/",mE=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",gE="[^"+nd.replace("\\.","")+"]",vE=/((?:WC+[\/:])*)/.source.replace("WC",id),xE=/(WCOD+)?/.source.replace("WCOD",gE),yE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),EE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),wE=new RegExp("^"+vE+xE+yE+EE+"$"),_E=["material","materials","bones","map"],Bu=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mE,"")}static parseTrackName(e){let t=wE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);_E.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Bu;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hb=new Float32Array(1);var S0=new Ge,aa=class{constructor(e,t,i=0,r=1/0){this.ray=new rs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return S0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(S0),this}intersectObject(e,t=!0,i=[]){return Ou(e,this,i,t),i.sort(R0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Ou(e[r],this,i,t);return i.sort(R0),i}};function R0(n,e){return n.distance-e.distance}function Ou(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Ou(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vu);var oc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},bE=new Qs(-1,1,1,-1,0,1),rd=class extends dt{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}},TE=new rd,oi=class{constructor(e){this._mesh=new ne(TE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var us=class extends Ti{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=or.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new oi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var go=class extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},lc=class extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var cc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new re);this._width=i.width,this._height=i.height,t=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new us(oc),this.copyPass.material.blending=Ii,this.clock=new ec}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}go!==void 0&&(a instanceof go?i=!0:a instanceof lc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var J0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new he(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ca=class n extends Ti{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new he(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new en(s,a,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new en(s,a,{type:pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new en(s,a,{type:pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=J0;this.highPassUniforms=or.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new re(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=oc;this.copyUniforms=or.clone(h.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new he,this.oldClearAlpha=1,this.basic=new Ei,this.fsQuad=new oi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ca.BlurDirectionX=new re(1,0);ca.BlurDirectionY=new re(0,1);var j0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new re(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			
		}`};function vn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new dt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Q0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let m=Q0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Q0(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new rt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let g=h.getComponent(d,m);o.setComponent(d+u,m,g)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function ep(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,E=o.length;y<E;y++){let x=o[y],b=n.attributes[x];l[x]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let R=n.morphAttributes[x];R&&(c[x]||(c[x]=[]),R.forEach((S,_)=>{let w=new S.array.constructor(S.count*S.itemSize);c[x][_]=new S.constructor(w,S.itemSize,S.normalized)}))}let f=e*.5,m=Math.log10(1/e),g=Math.pow(10,m),v=f*g;for(let y=0;y<s;y++){let E=i?i.getX(y):y,x="";for(let b=0,R=o.length;b<R;b++){let S=o[b],_=n.getAttribute(S),w=_.itemSize;for(let T=0;T<w;T++)x+=`${~~(_[u[T]](E)*g+v)},`}if(x in t)h.push(t[x]);else{for(let b=0,R=o.length;b<R;b++){let S=o[b],_=n.getAttribute(S),w=n.morphAttributes[S],T=_.itemSize,A=l[S],C=c[S];for(let I=0;I<T;I++){let P=u[I],D=d[I];if(A[D](a,_[P](E)),w)for(let U=0,O=w.length;U<O;U++)C[U][D](a,w[U][P](E))}}t[x]=a,h.push(a),a++}}let p=n.clone();for(let y in n.attributes){let E=l[y];if(p.setAttribute(y,new E.constructor(E.array.slice(0,a*E.itemSize),E.itemSize,E.normalized)),y in c)for(let x=0;x<c[y].length;x++){let b=c[y][x];p.morphAttributes[y][x]=new b.constructor(b.array.slice(0,a*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(h),p}function yt(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Dd(n){return()=>(n=n*16807%2147483647)/2147483647}function an(n){return n-Math.floor(n)}function Ud(n,e,t){let i=n*374761393+e*668265263+t*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function SE(n,e,t,i){let r=n*374761393+e*668265263+t*2246822519+i*3266489917|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var _c=n=>n*n*n*(n*(n*6-15)+10),nn=(n,e,t)=>n+(e-n)*t;function ti(n,e,t,i,r,s=new Float64Array(n*n),a=1){let o=v=>{let p=new Int32Array(n),y=new Int32Array(n),E=new Float64Array(n);for(let x=0;x<n;x++){let b=x/n*v,R=Math.floor(b);p[x]=(R%i+i)%i,y[x]=(p[x]+1)%i,E[x]=_c(b-R)}return{low:p,high:y,fade:E}},l=o(e),c=o(t),h=v=>{let p=new Float64Array(i);for(let y=0;y<i;y++)p[y]=Ud(y,v,r);return p},u=null,d=null,{low:f,high:m,fade:g}=l;for(let v=0,p=0;v<n;v++){(!u||c.low[v]!==c.low[v-1])&&(u=h(c.low[v]),d=h(c.high[v]));let y=c.fade[v];for(let E=0;E<n;E++,p++){let x=f[E],b=m[E],R=g[E],S=nn(u[x],u[b],R);s[p]+=a*nn(S,nn(d[x],d[b],R),y)}}return s}function Vr(n,e,t,{octaves:i=5,period:r=8,seed:s=1}={}){let a=new Float64Array(n*n),o=0;for(let l=0,c=.5,h=1;l<i;l++,c*=.5,h*=2)ti(n,e*h,t*h,r*h,s+l*17,a,c),o+=c;for(let l=0;l<a.length;l++)a[l]/=o;return a}function kd(n,e,t,i=7){let r=Math.floor(n),s=Math.floor(e),a=Math.floor(t),o=n-r,l=e-s,c=t-a,h=_c(o),u=_c(l),d=_c(c),f=(m,g,v)=>SE(r+m,s+g,a+v,i);return nn(nn(nn(f(0,0,0),f(1,0,0),h),nn(f(0,1,0),f(1,1,0),h),u),nn(nn(f(0,0,1),f(1,0,1),h),nn(f(0,1,1),f(1,1,1),h),u),d)*2-1}function on(n,e,t,i=3,r=7){let s=.5,a=0,o=0,l=1;for(let c=0;c<i;c++)a+=s*kd(n*l,e*l,t*l,r+c*31),o+=s,s*=.5,l*=2.03;return a/o}function kt(n,e=3){return kd(n,e*1.37,e*.71,e)}var bn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),se=(n,e,t)=>{let i=bn((t-n)/(e-n));return i*i*(3-2*i)},_n=(n,e,t,i)=>nn(n,e,1-Math.exp(-t*i)),Xr=4;function RE(n){Xr=n}function Ro(n,e,t){let i=new Pr(n,e,e,Rn);return i.wrapS=i.wrapT=Li,i.generateMipmaps=!0,i.minFilter=nr,i.magFilter=Un,i.anisotropy=Xr,t&&(i.colorSpace=Ot),i.needsUpdate=!0,i}function ws(n,{heightFn:e,colorFn:t,roughFn:i,normalStrength:r=2}){let s=n*n,a=null,o=null,l=null,c=()=>{if(!a){let d=e(n);a=new Float32Array(s);for(let f=0,m=0;f<n;f++)for(let g=0;g<n;g++,m++)a[m]=d(g/n,f/n,m)}return a},h=()=>{let d=c(),f=new Uint8Array(s*4);for(let m=0;m<n;m++)for(let g=0;g<n;g++){let v=m*n+g,p=d[m*n+(g-1+n)%n],y=d[m*n+(g+1)%n],E=d[(m-1+n)%n*n+g],x=d[(m+1)%n*n+g],b=(p-y)*r*n/256,R=(x-E)*r*n/256,S=1,_=Math.sqrt(b*b+R*R+1);b/=_,R/=_,S/=_,f[v*4]=(b*.5+.5)*255,f[v*4+1]=(R*.5+.5)*255,f[v*4+2]=(S*.5+.5)*255,f[v*4+3]=255}return Ro(f,n,!1)},u=()=>{let d=c(),f=t(n),m=new Uint8Array(s*4),g=new Uint8Array(s*4);for(let v=0;v<n;v++)for(let p=0;p<n;p++){let y=v*n+p,E=p/n,x=v/n,b=f(E,x,d[y],y);m[y*4]=bn(b[0])*255,m[y*4+1]=bn(b[1])*255,m[y*4+2]=bn(b[2])*255,m[y*4+3]=255;let R=i?i(E,x,d[y]):.8;g[y*4]=g[y*4+1]=g[y*4+2]=bn(R)*255,g[y*4+3]=255}return{map:Ro(m,n,!0),roughnessMap:Ro(g,n,!1)}};return{get map(){return(l||(l=u())).map},get roughnessMap(){return(l||(l=u())).roughnessMap},get normalMap(){return o||(o=h())}}}var sd=new Map;function Ai(n,e){return sd.has(n)||sd.set(n,e()),sd.get(n)}function Rd(n=512,e=3,t=[.42,.4,.38]){return Ai(`concrete2${n}${e}`,()=>ws(n,{heightFn:i=>{let r=Vr(i,3,3,{octaves:5,period:3,seed:e}),s=ti(i,3,260,3,e+7),a=ti(i,220,220,220,e+9),o=ti(i,40,40,40,e+4);return(l,c,h)=>{let u=o[h]>.93?(o[h]-.93)*5:0;return r[h]*.25+s[h]*.1+a[h]*.12-u*.35}},colorFn:i=>{let r=Vr(i,2,2,{octaves:4,period:2,seed:e+2}),s=Vr(i,5,5,{octaves:3,period:5,seed:e+5}),a=ti(i,300,300,300,e+11);return(o,l,c,h)=>{let u=.8+(r[h]-.5)*.1+(c-.3)*.18-Math.max(0,s[h]-.68)*.35;return a[h]>.82?u*=.88:a[h]<.12&&(u*=1.06),[t[0]*u,t[1]*u,t[2]*u]}},roughFn:(i,r,s)=>.8+(1-s)*.12,normalStrength:2.2}))}function AE(n=512,e=5,t=[.3,.22,.16]){return Ai(`wood${n}${e}`,()=>ws(n,{heightFn:i=>{let r=Vr(i,2,8,{octaves:3,period:2,seed:e}),s=ti(i,8,240,8,e+3);return(a,o,l)=>.5+Math.sin((o*40+r[l]*6)*Math.PI)*.18+s[l]*.25},colorFn:()=>(i,r,s)=>{let a=.55+s*.6;return[t[0]*a,t[1]*a,t[2]*a]},roughFn:(i,r,s)=>.7+(1-s)*.2,normalStrength:1.8}))}function tp(n=512,e=8,t=[.78,.76,.72],i=6){return Ai(`siding${n}${e}${i}`,()=>ws(n,{heightFn:r=>{let s=ti(r,6,220,6,e);return(a,o,l)=>{let c=o*i%1;return(c<.06?c/.06*.3:.3+(c-.06)*.7)+s[l]*.05}},colorFn:r=>{let s=Vr(r,4,4,{octaves:3,period:4,seed:e+1});return(a,o,l,c)=>{let h=(.82-s[c]*.25)*(o*i%1<.05?.45:1);return[t[0]*h,t[1]*h,t[2]*h]}},roughFn:()=>.62,normalStrength:5}))}function CE(n=512,e=11){let t=yt(e),i=Array.from({length:256},()=>.62+t()*.5),r=Array.from({length:64},()=>t()),s=Array.from({length:256},()=>.7+t()*.6),a=10,o=8,l=(c,h)=>{let u=Math.floor(h*a),d=c*o+r[u&63]*o,f=Math.floor(d),m=d-f,g=s[u*31+f&255];return{r:u,c:f,f:m/Math.min(1,g),b:h*a%1}};return Ai(`shingles2${n}${e}`,()=>ws(n,{heightFn:c=>{let h=ti(c,260,260,260,e);return(u,d,f)=>{let m=l(u,d),g=m.f<.025||m.f>.995?.25:1;return m.b*.7*g+h[f]*.22}},colorFn:c=>{let h=ti(c,420,420,420,e+3);return(u,d,f,m)=>{let g=l(u,d),v=i[g.r*13+g.c*7&255],p=g.b<.14?.55+g.b*3:1,y=v*p*(.82+h[m]*.36)*(.62+f*.45);return[.205*y,.195*y,.19*y]}},roughFn:()=>.92,normalStrength:4}))}function PE(n=256,e=17){return Ai(`paper2${n}${e}`,()=>ws(n,{heightFn:t=>{let i=Vr(t,4,30,{octaves:4,period:4,seed:e});return(r,s,a)=>i[a]},colorFn:t=>{let i=Vr(t,2,12,{octaves:3,period:2,seed:e+5});return(r,s,a,o)=>{let l=i[o]>.55?[.64,.61,.55]:i[o]>.42?[.5,.46,.41]:[.37,.34,.3],c=.8+a*.4;return[l[0]*c,l[1]*c,l[2]*c]}},roughFn:()=>.95,normalStrength:2}))}function IE({size:n=512,tint:e="rgba(70,40,25,0.55)",vein:t="rgba(30,18,12,0.95)",seed:i=23,cells:r=7}={}){return Ai(`wing${n}${i}${e}`,()=>{let s=document.createElement("canvas");s.width=n,s.height=n/2;let a=s.getContext("2d"),o=s.width,l=s.height,c=yt(i),h=a.createLinearGradient(0,0,0,l);h.addColorStop(0,e),h.addColorStop(1,e.replace(/[\d.]+\)$/,"0.25)")),a.fillStyle=h,a.fillRect(0,0,o,l),a.strokeStyle=t,a.lineCap="round",a.lineWidth=5,a.beginPath(),a.moveTo(0,4),a.lineTo(o,6),a.stroke();let u=[];for(let f=0;f<5;f++){let m=10+f*(l-20)/5,g=[];a.lineWidth=2.6-f*.35,a.beginPath(),a.moveTo(0,l*.15+f*2);for(let v=0;v<=o;v+=o/8){let p=l*.12+m*(.4+.6*(v/o))+(c()-.5)*6;g.push([v,p]),a.lineTo(v,p)}a.stroke(),u.push(g)}a.lineWidth=1.5;for(let f=0;f<u.length-1;f++)for(let m=0;m<r;m++){let g=1+Math.floor(c()*7),v=u[f][g],p=u[f+1][Math.min(8,g+(c()>.5?1:0))];a.beginPath(),a.moveTo(v[0],v[1]),a.lineTo(p[0],p[1]),a.stroke()}a.fillStyle=t,a.beginPath(),a.ellipse(o*.7,9,o*.05,5,0,0,Math.PI*2),a.fill();let d=new gn(s);return d.colorSpace=Ot,d.anisotropy=Xr,d})}function HE(n=64){return Ai(`dot${n}`,()=>{let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,n,n);let r=new gn(e);return r.colorSpace=Ot,r})}function LE(n=512,e=37){return Ai(`bark${n}${e}`,()=>ws(n,{heightFn:t=>{let i=Vr(t,4,2,{octaves:3,period:4,seed:e}),r=ti(t,90,30,90,e+1);return(s,a,o)=>Math.abs(Math.sin((s*18+i[o]*3)*Math.PI))*.7+r[o]*.3},colorFn:()=>(t,i,r)=>{let s=.35+r*.6;return[.27*s,.2*s,.15*s]},roughFn:()=>.95,normalStrength:5}))}function DE(n=512,e=41){return Ai(`mulch${n}${e}`,()=>ws(n,{heightFn:t=>{let i=ti(t,60,14,60,e),r=ti(t,14,60,14,e+3),s=ti(t,200,200,200,e+5);return(a,o,l)=>Math.max(i[l],r[l])*.8+s[l]*.2},colorFn:()=>(t,i,r)=>{let s=.25+r*.7;return[.24*s,.14*s,.09*s]},roughFn:()=>.9,normalStrength:5}))}ht.opaque_fragment.includes("hdrGuard")||(ht.opaque_fragment+=`
/* hdrGuard */ gl_FragColor.rgb = min(max(gl_FragColor.rgb, vec3(0.0)), vec3(512.0));`);ht.lights_fragment_begin=ht.lights_fragment_begin.replaceAll("RE_Direct( directLight,","if ( directLight.visible ) RE_Direct( directLight,");var UE={uniforms:{tColor:{value:null},tDepth:{value:null},tAO:{value:null},aoOn:{value:0},near:{value:.1},far:{value:1e3},focus:{value:5},range:{value:2},maxBlur:{value:6},falloff:{value:0},resolution:{value:new re(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
    precision highp float;
    uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tAO; uniform float aoOn;
    uniform float near, far, focus, range, maxBlur, falloff; uniform vec2 resolution;
    float aoAt(vec2 uv){ if (aoOn < 0.5) return 1.; vec2 t = 2. / resolution; float s = 0.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) s += texture2D(tAO, uv + vec2(float(x), float(y)) * t).x; return s / 9.; }
    varying vec2 vUv;
    float viewZ(float d){ float z = d*2.-1.; return (2.*near*far)/(far+near - z*(far-near)); }
    float cocAt(float d){ float z = viewZ(d); float c = clamp((abs(z-focus) - range*0.25)/range, 0., 1.); return c >= 0. ? c : 0.; }
    float coc(vec2 uv){ return cocAt(texture2D(tDepth, uv).x); }
    // no NaN or overflow ever leaves this pass (comparisons with NaN are false)
    vec4 clean(vec4 c){ c.rgb = min(c.rgb, vec3(512.)); return vec4(c.r >= 0. ? c.r : 0., c.g >= 0. ? c.g : 0., c.b >= 0. ? c.b : 0., 1.); }
    void main(){
      float d0 = texture2D(tDepth, vUv).x;
      float c0 = cocAt(d0);
      vec4 base = clean(texture2D(tColor, vUv));
      float ao = aoAt(vUv); ao = ao >= 0. && ao <= 1. ? ao : 1.;
      if (c0 < 0.02 || maxBlur < 0.5) {
        #ifdef SHARP
        // the plane of focus resolves a little crisper: fine texture is lifted, edges that are
        // already hard are left alone, and nothing goes past its neighbours (no halos)
        if (c0 < 0.02) {
          vec2 px = 1. / resolution;
          vec3 a = clean(texture2D(tColor, vUv + vec2(px.x, 0.))).rgb, b = clean(texture2D(tColor, vUv - vec2(px.x, 0.))).rgb;
          vec3 c = clean(texture2D(tColor, vUv + vec2(0., px.y))).rgb, d = clean(texture2D(tColor, vUv - vec2(0., px.y))).rgb;
          vec3 mn = min(base.rgb, min(min(a, b), min(c, d))), mx = max(base.rgb, max(max(a, b), max(c, d)));
          float k = 0.22 * (1. - c0 * 50.) * (1. - smoothstep(0.15, 0.6, (mx.g - mn.g) / (mx.g + mn.g + 0.02)));
          base.rgb = clamp(base.rgb + (base.rgb * 4. - a - b - c - d) * k, mn, mx);
        }
        #endif
        // where the lens blur is off (small phones), the out-of-focus ground in close-ups falls
        // away a little in light and colour instead, so the subject still stands apart
        float f = d0 < 0.9999 ? falloff * c0 : 0.;
        base.rgb = mix(base.rgb, vec3(dot(base.rgb, vec3(.299,.587,.114))), f * 0.8) * (1. - f);
        gl_FragColor = vec4(base.rgb * ao, base.a); return;
      }
      vec4 sum = base; float wsum = 1.;
      float r = c0 * maxBlur;
      const float GA = 2.39996323;
      // toward the corners the lens barrel clips the aperture, so the blur discs narrow along the
      // line to the centre (cat's-eye bokeh)
      vec2 q = (vUv - .5) * vec2(resolution.x / resolution.y, 1.); float ql = dot(q, q);
      vec2 rad = q * inversesqrt(max(ql, 1e-4)); float squeeze = 0.34 * smoothstep(0.06, 0.7, ql);
      // the spiral is turned by a different amount at every pixel, so a wide blur resolves into
      // fine grain instead of ghost copies of every edge
      float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float rot = jit * 6.2831853;
      for (int i = 1; i < TAPS; i++) {
        float fi = float(i);
        float rr = sqrt((fi - 0.5 + (jit - 0.5) * 0.6) / float(TAPS - 1)) * r;
        vec2 o = vec2(cos(fi*GA + rot), sin(fi*GA + rot)) * rr;
        o = (o - rad * dot(o, rad) * squeeze) / resolution;
        float cs = coc(vUv + o);
        float w = smoothstep(0., 1., cs * maxBlur - rr + 1.);
        vec4 s = clean(texture2D(tColor, vUv + o));
        float lum = dot(s.rgb, vec3(.299,.587,.114));
        w *= 1. + smoothstep(1.4, 5., lum) * 2.;
        sum += s * w; wsum += w;
      }
      vec4 o = clean(sum / wsum); gl_FragColor = vec4(o.rgb * ao, 1.);
    }`},kE={uniforms:{tDepth:{value:null},projInv:{value:new Ge},proj:{value:new Ge},radius:{value:20},strength:{value:.9},resolution:{value:new re(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
    precision highp float;
    uniform sampler2D tDepth; uniform mat4 projInv, proj; uniform float radius, strength; uniform vec2 resolution;
    varying vec2 vUv;
    vec3 P(vec2 uv){ float d = texture2D(tDepth, uv).x; vec4 p = projInv * vec4(uv * 2. - 1., d * 2. - 1., 1.); return p.xyz / p.w; }
    void main(){
      float d0 = texture2D(tDepth, vUv).x;
      if (d0 >= 0.9999) { gl_FragColor = vec4(1.); return; }
      vec3 p = P(vUv);
      vec2 px = 1. / resolution;
      vec3 r1 = P(vUv + vec2(px.x, 0.)) - p, l1 = p - P(vUv - vec2(px.x, 0.));
      vec3 u1 = P(vUv + vec2(0., px.y)) - p, d1 = p - P(vUv - vec2(0., px.y));
      vec3 dx = abs(r1.z) < abs(l1.z) ? r1 : l1, dy = abs(u1.z) < abs(d1.z) ? u1 : d1;
      vec3 cr = cross(dx, dy); float cl = length(cr);
      if (!(cl > 1e-12)) { gl_FragColor = vec4(1.); return; }
      vec3 n = cr / cl;
      // screen-space radius of the world radius at this depth
      vec4 e = proj * vec4(p + vec3(radius, 0., 0.), 1.); vec4 c = proj * vec4(p, 1.);
      float rs = abs(e.x / e.w - c.x / c.w) * 0.5;
      if (rs * resolution.x < 1.5) { gl_FragColor = vec4(1.); return; }
      float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float occ = 0.;
      for (int i = 0; i < 12; i++) {
        float fi = float(i) + noise;
        float ang = fi * 2.39996323 + noise * 6.2831853;
        float rr = sqrt((fi + 0.5) / 12.) * rs;
        vec2 o = vec2(cos(ang), sin(ang)) * rr * vec2(1., resolution.x / resolution.y);
        vec3 v = P(vUv + o) - p;
        float dist = length(v);
        occ += max(0., dot(n, v) / (dist + 1e-4) - 0.12) * (1. - smoothstep(radius * 0.6, radius * 1.4, dist));
      }
      float ao = clamp(1. - strength * occ / 12. * 1.6, 0., 1.);
      gl_FragColor = vec4(vec3(ao >= 0. && ao <= 1. ? ao : 1.), 1.);
    }`},FE={uniforms:{tDepth:{value:null},tColor:{value:null},sunUV:{value:new re(.5,.5)},aspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
    precision highp float;
    uniform sampler2D tDepth, tColor; uniform vec2 sunUV; uniform float aspect; varying vec2 vUv;
    void main(){
      vec2 toSun = sunUV - vUv;
      float dist = length(toSun * vec2(aspect, 1.));
      vec2 st = toSun / 24. * 0.92;
      float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float sum = 0., w = 1., ws = 0.;
      for (int i = 0; i < 24; i++) {
        vec2 q = vUv + st * (float(i) + j);
        float inside = step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.);
        float sky = step(0.99999, texture2D(tDepth, q).x) * inside;
        float lum = dot(texture2D(tColor, q).rgb, vec3(0.3, 0.59, 0.11));
        sum += sky * min(lum, 3.) * w; ws += w; w *= 0.955;
      }
      float s = sum / ws * exp(-dist * 1.4);
      gl_FragColor = vec4(vec3(s >= 0. && s < 100. ? s : 0.), 1.);
    }`},zE={uniforms:{tDiffuse:{value:null},tShafts:{value:null},shaftOn:{value:0},shaftCol:{value:new he(1,.8,.5)},time:{value:0},vignette:{value:.6},grain:{value:.018},ca:{value:25e-5},lensScale:{value:new re(1,1)},grainPx:{value:1},tHalo:{value:null},tGlare:{value:null},tStreak:{value:null},glow:{value:0},fade:{value:1},exposure:{value:1},warm:{value:0},tDepth:{value:null},lens:{value:new St(1,1,1,1)},falloff:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
    precision highp float;
    #ifdef DIRECT
    uniform sampler2D tDepth; uniform vec4 lens; uniform float falloff;   // lens: near, far, focus, range
    #endif
    uniform sampler2D tDiffuse, tShafts; uniform float shaftOn; uniform vec3 shaftCol;
    uniform float time, vignette, grain, ca, grainPx, glow, fade, exposure, warm; uniform vec2 lensScale; varying vec2 vUv;
    uniform sampler2D tHalo, tGlare, tStreak;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + fract(time)*7.13) * 43758.5453); }
    vec3 neutral(vec3 c){
      const float S = 0.76, D = 0.15;
      float x = min(c.r, min(c.g, c.b));
      c -= x < 0.08 ? x - 6.25 * x * x : 0.04;
      float peak = max(c.r, max(c.g, c.b));
      if (peak < S) return c;
      float d = 1. - S, np = 1. - d * d / (peak + d - S);
      c *= np / peak;
      return mix(c, vec3(np), 1. - 1. / (D * (peak - np) + 1.));
    }
    vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
    void main(){
      vec2 d = vUv - .5;
      float r2 = dot(d*lensScale, d*lensScale);
      vec2 off = d * ca * (1. + r2*3.);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;
      #ifdef DIRECT
      // the scene comes straight in, with no lens pass before this one: the same guard against
      // stray values, and the same falling away of the out-of-focus ground in close-ups
      col = vec3(col.r >= 0. ? min(col.r, 512.) : 0., col.g >= 0. ? min(col.g, 512.) : 0., col.b >= 0. ? min(col.b, 512.) : 0.);
      float d0 = texture2D(tDepth, vUv).x;
      if (falloff > 0. && d0 < 0.9999) {
        float z = 2. * lens.x * lens.y / (lens.y + lens.x - (d0 * 2. - 1.) * (lens.y - lens.x));
        float f = falloff * clamp((abs(z - lens.z) - lens.w * 0.25) / lens.w, 0., 1.);
        col = mix(col, vec3(dot(col, vec3(.299, .587, .114))), f * 0.8) * (1. - f);
      }
      #endif
      if (shaftOn > 0.001) col += texture2D(tShafts, vUv).r * shaftCol * shaftOn;
      #ifdef GLOW
      // the lens answers bright lamps and lit glass: a tight red-orange halo (light scattering back
      // through the film) and a wider warm glare, both read from the glow's own blurs
      col += (dot(texture2D(tHalo, vUv).rgb, vec3(0.2126, 0.7152, 0.0722)) * vec3(0.13, 0.039, 0.01) + texture2D(tGlare, vUv).rgb * vec3(0.12, 0.103, 0.084)) * glow;
      #endif
      #ifdef STREAK
      col += texture2D(tStreak, vUv).rgb * glow;
      #endif
      col = max(col, 0.);
      col *= mix(.3, 1., 1. - smoothstep(.2, 1.3, r2 * vignette * 1.5));
      col = clamp(neutral(col * exposure), 0., 1.);
      // grade: shadows toward teal and highlights toward amber at golden hour, cooler at blue hour
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 lo = mix(vec3(0.93, 0.98, 1.09), vec3(0.94, 1.0, 1.06), warm);
      vec3 hi = mix(vec3(1.0, 0.99, 0.98), vec3(1.07, 1.0, 0.89), warm);
      col *= mix(lo, hi, smoothstep(0.04, 0.55, l));
      col = srgb(clamp(col, 0., 1.));
      // a gentle filmic S-curve and a little more colour
      col = mix(col, col * col * (3. - 2. * col), 0.16);
      float y = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(y), col, 1.05 + 0.07 * warm);
      // film grain: the same size on every screen, strongest in the lower mid-tones, gone in pure black
      vec2 gp = floor(gl_FragCoord.xy / grainPx);
      col += (h(gp * 0.731) - .5) * grain * 2.6 * sqrt(y) * (1. - y);
      // dither of one 8-bit step per channel, so smooth skies never band
      float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(time) * 61., vec2(0.06711056, 0.00583715))));
      col += (fract(n + vec3(0., 0.333, 0.667)) - .5) / 255.;
      gl_FragColor = vec4(clamp(col, 0., 1.) * fade, 1.);
    }`},NE={uniforms:{tSrc:{value:null},knee:{value:2.5},gain:{value:.9}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
    precision highp float;
    uniform sampler2D tSrc; uniform float knee, gain; varying vec2 vUv;
    void main(){
      vec3 s = vec3(0.); float ws = 0.;
      for (int i = -15; i <= 15; i++) {
        float f = float(i), w = exp(-abs(f) * 0.24);
        vec3 c = texture2D(tSrc, vUv + vec2(f * STEP, 0.)).rgb;
        s += c * smoothstep(knee, knee * 2.5, dot(c, vec3(0.2126, 0.7152, 0.0722))) * w; ws += w;
      }
      s = min(s / ws * gain, vec3(4.));
      gl_FragColor = vec4(s.r >= 0. ? s.r : 0., s.g >= 0. ? s.g : 0., s.b >= 0. ? s.b : 0., 1.);
    }`},BE=class extends us{constructor(n){let e=!!n.bloom&&n.quality.glow,t=e&&n.quality.streak,i={};e&&(i.GLOW=1),t&&(i.STREAK=1),n.direct&&(i.DIRECT=1),super({...zE,defines:i}),this.engine=n,e&&(this.uniforms.tHalo.value=n.bloom.renderTargetsVertical[1].texture,this.uniforms.tGlare.value=n.bloom.renderTargetsVertical[3].texture),t&&(this.streakTarget=new en(8,8,{type:pn,depthBuffer:!1}),this.streakQuad=new oi(new Tt({...NE,defines:{STEP:"0.0125"}})),this.streakQuad.material.uniforms.tSrc.value=n.bloom.renderTargetsVertical[0].texture,this.uniforms.tStreak.value=this.streakTarget.texture)}render(n,e,t,i,r){let s=this.engine,a=!!s.bloom&&s.bloom.enabled;if(this.uniforms.glow.value=a?1:0,a&&this.streakTarget){let o=Math.max(8,s.mainTarget.width>>4),l=Math.max(8,s.mainTarget.height>>2),c=this.streakTarget;(c.width!==o||c.height!==l)&&c.setSize(o,l),n.setRenderTarget(c),this.streakQuad.render(n)}if(s.direct){let o=this.uniforms;t=s.mainTarget,o.tDepth.value=t.depthTexture,o.lens.value.set(s.camera.near,s.camera.far,s.dof.focus,s.dof.range),o.falloff.value=.14*s.closeness}super.render(n,e,t,i,r)}},OE=class extends Ti{constructor(n){super(),this.engine=n,this.dofQuad=new oi(new Tt({...UE,defines:{TAPS:n.quality.mobile?16:n.quality.bokeh?40:28,...n.quality.sharp?{SHARP:1}:null}})),this.aoQuad=new oi(new Tt(kE)),this.shaftQuad=new oi(new Tt(FE)),this.needsSwap=!n.direct}render(n,e){let t=this.engine,i=t.mainTarget;if(n.setRenderTarget(i),t.unseen?.hide(t.camera,i.height),n.render(t.scene,t.camera),t.unseen?.restore(),t.direct)return;let r=t.quality.ao&&t.ao.enabled;if(r){let l=Math.max(1,i.width>>1),c=Math.max(1,i.height>>1);this.aoTarget?(this.aoTarget.width!==l||this.aoTarget.height!==c)&&this.aoTarget.setSize(l,c):this.aoTarget=new en(l,c,{type:si,depthBuffer:!1});let h=this.aoQuad.material.uniforms;h.tDepth.value=i.depthTexture,h.projInv.value.copy(t.camera.projectionMatrixInverse),h.proj.value.copy(t.camera.projectionMatrix),h.radius.value=t.ao.radius,h.strength.value=t.ao.strength,h.resolution.value.set(l,c),n.setRenderTarget(this.aoTarget),this.aoQuad.render(n)}let s=t.shafts;if(t.quality.shafts&&s.strength>.01){let l=Math.max(1,i.width>>2),c=Math.max(1,i.height>>2);this.shaftTarget?(this.shaftTarget.width!==l||this.shaftTarget.height!==c)&&this.shaftTarget.setSize(l,c):this.shaftTarget=new en(l,c,{type:pn,depthBuffer:!1});let h=this.shaftQuad.material.uniforms;h.tDepth.value=i.depthTexture,h.tColor.value=i.texture,h.sunUV.value.set(s.x,s.y),h.aspect.value=i.width/i.height,n.setRenderTarget(this.shaftTarget),this.shaftQuad.render(n),t.shaftTexture=this.shaftTarget.texture}else t.shaftTexture=null;n.setRenderTarget(this.renderToScreen?null:e);let a=this.dofQuad.material.uniforms;a.tColor.value=i.texture,a.tDepth.value=i.depthTexture,a.tAO.value=r?this.aoTarget.texture:null,a.aoOn.value=r?1:0,a.near.value=t.camera.near,a.far.value=t.camera.far,a.focus.value=t.dof.focus,a.range.value=t.dof.range;let o=t.closeness;a.maxBlur.value=t.dof.enabled&&t.quality.dof?t.dof.maxBlur*t.pixelRatio*(1+t.quality.bokeh*o):0,a.falloff.value=a.maxBlur.value?0:.14*o,a.resolution.value.set(i.width,i.height),this.dofQuad.render(n)}};function VE({budgetMs:n=250}={}){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)return{ms:1/0,renderer:""};let i=(v,p)=>{let y=t.createShader(v);return t.shaderSource(y,p),t.compileShader(y),y},r=t.createProgram();if(t.attachShader(r,i(t.VERTEX_SHADER,`#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`)),t.attachShader(r,i(t.FRAGMENT_SHADER,`#version 300 es
    precision highp float; uniform float t; out vec4 o;
    void main(){
      vec2 u = gl_FragCoord.xy / 512.; vec3 a = vec3(u, t);
      for (int i = 0; i < 160; i++) { a = sin(a.yzx * 1.7 + a * 0.9 + float(i) * 0.013) * 0.97 + cos(a.zxy * 2.3) * 0.21; }
      o = vec4(a * 0.5 + 0.5, 1.);
    }`)),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))return{ms:1/0,renderer:""};t.useProgram(r);let s=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let a=t.getAttribLocation(r,"p");t.enableVertexAttribArray(a),t.vertexAttribPointer(a,2,t.FLOAT,!1,0,0);let o=t.getUniformLocation(r,"t"),l=new Uint8Array(4),c=v=>{t.uniform1f(o,v*.37),t.drawArrays(t.TRIANGLES,0,3),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,l)},h=performance.now();c(0),c(1);let u=performance.now()-h,d=0;if(h=performance.now(),u<n)for(;d<12&&performance.now()-h<n;)c(2+d++);let f=d?(performance.now()-h)/d:1/0,m=t.getExtension("WEBGL_debug_renderer_info"),g=m?t.getParameter(m.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER);return t.getExtension("WEBGL_lose_context")?.loseContext(),{ms:f,renderer:String(g||"")}}var GE=/swiftshader|llvmpipe|softpipe|basic render|software/i,WE=/intel(?!.*\barc\b)|radeon(\(tm\))?( vega \d+)? graphics/i,ad={run:"asp-demo-running",care:"asp-demo-light",get(n){try{return+localStorage.getItem(n)||0}catch{return 0}},set(n,e){try{e?localStorage.setItem(n,String(Date.now())):localStorage.removeItem(n)}catch{}},start(){let n=this.get(this.run);n&&Date.now()-n<864e5&&this.set(this.care,!0);let e=()=>this.set(this.run,!document.hidden);return e(),document.addEventListener("visibilitychange",e),window.addEventListener("pagehide",()=>this.set(this.run,!1)),Date.now()-this.get(this.care)<6048e5}};function jp({tier:n=null,gpu:e=null,careful:t=!1}={}){let i=window.innerWidth,r=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent)||i<760,s=navigator.deviceMemory||(r?6:8),a=n;if(!a){let l=e?e.ms:1/0,c=e&&/Apple/i.test(e.renderer);a=l<=(c?12:8)?"high":l<=(c?24:18)?"mid":"low",a==="high"&&(s<=3||!r&&WE.test(e?.renderer||""))&&(a="mid"),t&&(a=a==="high"?"mid":"low")}let o={desktop:{high:{maxPixels:42e5,maxDpr:2,samples:4,bloom:!0,dof:!0,ao:!0,shafts:!0,density:1,texSize:1024,shadowSize:2048},mid:{maxPixels:28e5,maxDpr:1.5,samples:4,bloom:!0,dof:!0,ao:!0,shafts:!0,density:.8,texSize:1024,shadowSize:2048},low:{maxPixels:17e5,maxDpr:1.25,samples:2,bloom:!0,dof:!1,ao:!1,shafts:!0,density:.6,texSize:1024,shadowSize:1024}},mobile:{high:{maxPixels:32e5,maxDpr:2,samples:4,bloom:!0,dof:!0,ao:!0,shafts:!0,density:.85,texSize:1024,shadowSize:2048},mid:{maxPixels:22e5,maxDpr:1.5,samples:2,bloom:!0,dof:!0,ao:!1,shafts:!0,density:.6,texSize:1024,shadowSize:2048},low:{maxPixels:12e5,maxDpr:1,samples:0,bloom:!1,dof:!1,ao:!1,shafts:!1,density:.4,texSize:512,shadowSize:1024}}}[r?"mobile":"desktop"][a];return!r&&Math.min(window.devicePixelRatio||1,o.maxDpr)>=1.5&&(o.samples=2),t&&(o.maxPixels*=.6),{mobile:r,tier:a,low:a==="low",light:r&&a!=="high",minDpr:.6,shadows:!0,fxaa:o.samples===0,glow:o.bloom&&a!=="low",streak:o.bloom&&a==="high",sharp:a==="high"||!r&&a==="mid",bokeh:!r&&a==="high"?.4:0,...o}}var qE=class{constructor(n,{quality:e=jp()}={}){this.canvas=n,this.quality=e,this.renderer=new Ll({canvas:n,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});let t=this.renderer;t.debug.checkShaderErrors=new URLSearchParams(location.search).has("debug"),t.toneMapping=Wu,this.exposureScale=.88,t.toneMappingExposure=1,t.outputColorSpace=Ot,t.shadowMap.enabled=e.shadows,t.shadowMap.type=Gu,t.info.autoReset=!1,this.lostHooks=[],n.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.stop();for(let s of this.lostHooks)s()}),document.addEventListener("visibilitychange",()=>{document.hidden?this.stop():this.started&&!this.lost&&this.start()}),this._lastInput=performance.now();let i=()=>{this._lastInput=performance.now(),this._napping&&!document.hidden&&this.start()};for(let r of["pointermove","pointerdown","touchstart","wheel","keydown","focus"])window.addEventListener(r,i,{passive:!0});if(this.degradeLevel=0,this.degradeHooks=[],RE(Math.min(8,t.capabilities.getMaxAnisotropy())),this.maxPixels=e.maxPixels,this.pixelRatio=this.topRatio,this.scene=new to,this.camera=new hn(32,1,.3,6e4),this.dof={enabled:!0,focus:10,range:2,maxBlur:6},this.ao={enabled:!0,radius:20,strength:.9},this.shafts={x:.5,y:.5,strength:0,color:new he(1,.8,.5)},this.grade={warm:0},this.shaftTexture=null,this.time=0,this.frameHooks=[],this.adaptive=!0,this._ft=[],this._lastAdapt=0,this.direct=!e.bloom&&!e.dof&&!e.ao&&!e.shafts,this.composer=new cc(t,new en(1,1,{type:this.direct?si:pn,depthBuffer:!1})),this.scenePass=new OE(this),this.composer.addPass(this.scenePass),e.bloom){this.bloom=new ca(new re(256,256),.28,.5,.9);for(let r of[this.bloom.renderTargetBright,...this.bloom.renderTargetsHorizontal,...this.bloom.renderTargetsVertical])r.depthBuffer=!1;this.composer.addPass(this.bloom)}this.finalPass=new BE(this),this.composer.addPass(this.finalPass),e.fxaa&&(this.fxaa=new us(j0),this.composer.addPass(this.fxaa)),this.resize(),window.addEventListener("resize",()=>this.resize())}get topRatio(){return Math.min(window.devicePixelRatio||1,this.quality.maxDpr,Math.sqrt(this.maxPixels/(window.innerWidth*window.innerHeight)))}get lowRatio(){return Math.min(this.topRatio,this.quality.minDpr,Math.sqrt(9e5/(window.innerWidth*window.innerHeight)))}resize(){if(this.raf){this._resizePending=!0;return}this._applyResize()}_applyResize(){this._resizePending=!1,this.width=window.innerWidth,this.height=window.innerHeight,(this._full!==!1||this.pixelRatio>this.topRatio)&&(this.pixelRatio=this.topRatio),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.bloom&&this.bloom.setSize(this.width*this.pixelRatio*.5,this.height*this.pixelRatio*.5);{let t=this.width/this.height;this.finalPass.uniforms.lensScale.value.set(Math.max(t,1),t<1?.8/t:1),this.finalPass.uniforms.grainPx.value=Math.max(1,this.pixelRatio*.75)}this.fxaa&&this.fxaa.material.uniforms.resolution.value.set(1/(this.width*this.pixelRatio),1/(this.height*this.pixelRatio));let n=Math.max(1,Math.floor(this.width*this.pixelRatio)),e=Math.max(1,Math.floor(this.height*this.pixelRatio));this.mainTarget?(this.mainTarget.depthTexture.image.width=n,this.mainTarget.depthTexture.image.height=e,this.mainTarget.setSize(n,e)):this.mainTarget=new en(n,e,{type:pn,samples:this.quality.samples,depthTexture:new ss(n,e)}),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix()}get closeness(){return 1-Math.min(1,Math.max(0,(this.dof.focus-150)/450))}onFrame(n){this.frameHooks.push(n)}setPixelRatio(n){n=bn(n,this.lowRatio,this.topRatio),!(Math.abs(n-this.pixelRatio)<.04)&&(this.pixelRatio=n,this._full=n>this.topRatio-.02,this.resize())}finish(){this.renderer.setRenderTarget(null);let n=this.renderer.getContext();n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,this._px||=new Uint8Array(4))}calibrate(n=10){let e=r=>{this.setPixelRatio(r),this.composer.render(.016666666666666666),this.finish();let s=1/0;for(let a=0;a<2;a++){let o=performance.now();this.composer.render(.016666666666666666),this.finish(),s=Math.min(s,performance.now()-o)}return s},t=this.topRatio,i=e(t*.5)*3.4;return i<60&&(i=e(t)),i<n*.5&&!this.quality.mobile?(this.maxPixels*=1.6,this.setPixelRatio(this.topRatio)):i>n?(this.setPixelRatio(t*Math.sqrt(n/i)),i*(this.pixelRatio/t)**2>n*2.2&&this.degrade()):this.setPixelRatio(t),i}stop(){this.raf&&cancelAnimationFrame(this.raf),this.raf=null}onLost(n){this.lostHooks.push(n)}onDegrade(n){this.degradeHooks.push(n)}start(){if(this.raf||this.lost)return;this.started=!0,this._napping=!1;let n=performance.now(),e=n,t=0,i=[],r=s=>{this.raf=requestAnimationFrame(r),i.push(s-e),e=s,i.length>40&&(this._skip=Math.max(1,Math.floor(16.9/i.sort((l,c)=>l-c)[20])),i.length=0);let a=s-this._lastInput;if(a>3e5){this.stop(),this._napping=!0;return}if(this._idle=a>6e4||!document.hasFocus(),++t%((this._skip||1)*(this._idle?2:1)))return;let o=s-n;n=s,this._late=o,this.frame(Math.min(o/1e3,.1))};this.raf=requestAnimationFrame(r)}frame(n){this._resizePending&&this._applyResize(),this.time+=n;for(let t of this.frameHooks)t(n,this.time);let e=this.finalPass.uniforms;e.time.value=Ri?0:this.time,e.exposure.value=this.renderer.toneMappingExposure,e.warm.value=this.grade.warm,e.shaftOn.value=this.shaftTexture?this.shafts.strength:0,e.tShafts.value=this.shaftTexture,e.shaftCol.value.copy(this.shafts.color),this.renderer.info.reset(),this.composer.render(n),this.adapt(n)}degrade(){this.degradeLevel++,this.degradeLevel===1&&(this._fxWas={dof:this.dof.enabled,ao:this.ao.enabled},this.dof.enabled=!1,this.ao.enabled=!1),this.degradeLevel===2&&this.bloom&&(this._bloomWas=this.bloom.enabled,this.bloom.enabled=!1);for(let n of this.degradeHooks)n(this.degradeLevel)}restore(){if(this.degradeLevel===2)this.bloom&&(this.bloom.enabled=this._bloomWas??!0),this.degradeLevel--;else if(this.degradeLevel===1)this.dof.enabled=this._fxWas?.dof??!0,this.ao.enabled=this._fxWas?.ao??!0,this.degradeLevel--;else return!1;return!0}adapt(n){let e=this._ft;if(!this.raf||this._idle){e.length=0;return}if(e.push(n),e.length>=10){let a=[...e.slice(-10)].sort((o,l)=>o-l)[5];if(a>1/22&&this.time-this._lastAdapt>.6){e.length=0,this._lastAdapt=this.time,this._noUpUntil=this.time+20,this._cut=null,this.pixelRatio>this.lowRatio+.04?this.setPixelRatio(this.pixelRatio*Math.max(.5,Math.sqrt(.018/a))):this.degradeLevel<3&&this.degrade();return}}if(this.time<(this.adaptiveDelay||0))return;if(this.adaptHold){e.length=Math.min(e.length,10),this._holdUntil=this.time+1;return}if(this.time<(this._holdUntil||0))return;let t=this.quality.mobile;if(e.length<(t?50:90))return;let i=[...e].sort((a,o)=>a-o),r=i[Math.floor(i.length*.9)];if(e.length=0,this.time-this._lastAdapt<(t?1.2:2.5))return;let s=this.topRatio;if(t){let a=this.time<(this._capUntil??0)?Math.min(s,this._cap):s,o=this._cut;if(this._cut=null,o&&r>o.before*.88){o.res?this.setPixelRatio(o.res):this.restore(),this._pace=r,this._paceN=Math.min(8,(this._paceN||.5)*2),this._paceUntil=this.time+20*this._paceN,this._capUntil=0,this._lastAdapt=this.time;return}o&&(this._paceN=0);let l=r>1/45&&!(this.time<(this._paceUntil??0)&&r<this._pace*1.25);if(l&&this.pixelRatio>this.lowRatio+.05)this._cut={before:r,res:this.pixelRatio},this._cap=this.pixelRatio*.92,this._capUntil=this.time+15,this.setPixelRatio(this.pixelRatio*(r>1/36?.75:.85)),this._lastAdapt=this.time,this._noUpUntil=this.time+4;else if(l&&r>1/30&&this.degradeLevel<2)this._cut={before:r},this.degrade(),this._lastAdapt=this.time,this._noUpUntil=this.time+4;else if(r<1/55&&this.time>(this._noUpUntil??0))if(this.pixelRatio<a-.05){let c=this.pixelRatio*1.15;this.setPixelRatio(c>a-.06?a:c),this._lastAdapt=this.time}else this.pixelRatio>=s-.05&&this.restore()&&(this._lastAdapt=this.time,this._noUpUntil=this.time+4);return}r>1/45&&this.pixelRatio>this.lowRatio+.05?(this.setPixelRatio(this.pixelRatio*.85),this._lastAdapt=this.time,this._noUpUntil=this.time+30,this._ups=(this._ups??4)-1):r>1/30&&this.degradeLevel<3?(this.degrade(),this._lastAdapt=this.time,this._noUpUntil=this.time+30):r<1/57&&this.pixelRatio<s&&this.time>(this._noUpUntil??0)&&(this._ups??4)>0&&(this.setPixelRatio(Math.min(s,this.pixelRatio*1.12)),this._lastAdapt=this.time)}},F={x0:-600,x1:600,z0:-400,z1:400,floor:45,wallTop:320,overhang:50,pitch:.42};F.ridge=F.wallTop+(F.z1-F.z0)/2*F.pitch;F.eaveY=F.wallTop-F.overhang*F.pitch;F.soffit=F.eaveY-16;var Gt={anchor:[-628,4,-305],slab:{x0:-715,x1:-600,z0:-400,z1:360,top:4}},XE=[[F.x1-14,F.z0],[F.x0+14,F.z1],[F.x1-14,F.z1]],Pn={pos:[-540,F.soffit,-428]},Gn={pos:[-220,.5,-938]},mr=[[58,.15,-800],[66,.15,-778],[76,.15,-752],[88,.15,-726],[98,.15,-698],[103,.15,-676],[104.4,.15,-662.5]],At={bucket:[-110,0,-1090],bucketR:15,bucketH:37,fenceZ:-1900,grass:{cx:-150,cz:-980,w:520,d:520}},It={x0:-150,x1:450,z0:-660,z1:-400,top:4},ur={x:300},sn={x:160},On=[[.33,[-522,244,-455]],[.335,[-508,230,-442]],[.36,[-472,204,-548]],[.39,[-370,104,-722]],[.418,[-266,38,-862]],[.44,[-226,17,-932]],[.458,[-215.5,2.2,-945]],[.484,[-198,17,-966]],[.52,[-114,50,-1094]],[.53,[-109,37.5,-1082]],[.536,[-108.3,33.4,-1075.8]],[.6,[-108.3,33.4,-1075.8]]],YE=.536,np=(n,e)=>n===0||n>=On.length-1||On[n][0]>=YE?0:(On[n+1][1][e]-On[n-1][1][e])/(On[n+1][0]-On[n-1][0]);function _a(n,e=[0,0,0]){if(n<=On[0][0])return e[0]=On[0][1][0],e[1]=On[0][1][1],e[2]=On[0][1][2],e;for(let t=0;t<On.length-1;t++){let[i,r]=On[t],[s,a]=On[t+1];if(n<=s||t===On.length-2){let o=s-i,l=Math.min(1,Math.max(0,(n-i)/o)),c=l*l,h=c*l,u=2*h-3*c+1,d=h-2*c+l,f=-2*h+3*c,m=h-c;for(let g=0;g<3;g++)e[g]=u*r[g]+d*o*np(t,g)+f*a[g]+m*o*np(t+1,g);return e}}return e}var Sa=[[-1700,-700,1.3],[-1760,860,1.1],[2350,-1450,1.85],[2700,1500,1.2],[-2700,-1750,1.7],[2900,-1800,1.4],[-3200,400,1.6],[3300,-200,1.5],[400,2800,1.3],[-1900,2600,1.4]],Do={myrtles:[[1600,900,.85]],rockers:[[372,-478,.25],[430,-492,-.12]],mailbox:[1330,2050]},$E="varying vec2 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",ZE=`
  uniform vec2 c, hs; uniform float rad, fall, k;
  varying vec2 vW;
  void main() {
    vec2 q = abs(vW - c) - hs + rad;
    float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rad;   // < 0 inside the footprint
    float a = d < 0. ? 1. : exp(-d / fall) * (1. - smoothstep(fall * 2.5, fall * 3.2, d));
    gl_FragColor = vec4(0., 0., 0., a * k);
  }`;function ha({center:n,half:e,radius:t=2,falloff:i=30,strength:r=.5,y:s=.2,area:a=null}){let o=i*3.2,[l,c,h,u]=a||[n[0]-e[0]-o,n[0]+e[0]+o,n[1]-e[1]-o,n[1]+e[1]+o],d=new Yt(c-l,u-h);d.rotateX(-Math.PI/2);let f=new Tt({vertexShader:$E,fragmentShader:ZE,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{c:{value:new re(...n)},hs:{value:new re(...e)},rad:{value:t},fall:{value:i},k:{value:r}}}),m=new ne(d,f);return m.position.set((l+c)/2,s,(h+u)/2),m.renderOrder=1,m}var ip="/demo/textures/",od={siding:{size:[240,120]},roof:{size:[323,323]},concrete:{size:[150,150]},bark:{size:[60,60]},mulch:{size:[80,80]},fence:{size:[117,117]}},Ad=null;async function KE(n){try{let e=await createImageBitmap(await(await fetch(n)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=e.width,i=e.height/2,r=document.createElement("canvas");r.width=t,r.height=i*2;let s=r.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0),e.close?.();let a=s.getImageData(0,0,t,i*2).data,o=new Uint16Array(t*i*4);for(let c=0;c<i;c++){let h=c*t*4,u=(i-1-c)*t*4,d=(c+i)*t*4;for(let f=0;f<t;f++){let m=h+f*4,g=a[d+f*4],v=u+f*4,p=g?Math.pow(2,g-136):0;o[v]=oa.toHalfFloat(a[m]*p),o[v+1]=oa.toHalfFloat(a[m+1]*p),o[v+2]=oa.toHalfFloat(a[m+2]*p),o[v+3]=oa.toHalfFloat(1)}}let l=new Pr(o,t,i,Rn,pn);return l.mapping=Za,l.colorSpace=Hr,l.magFilter=l.minFilter=Un,l.generateMipmaps=!1,l.needsUpdate=!0,l}catch{return null}}var pr=n=>Ad&&Ad[n]||null;function JE(n,e,t,i){return new Promise(r=>{n.load(e,s=>{s.wrapS=s.wrapT=Li,s.colorSpace=t?Ot:ri,s.anisotropy=i,r(s)},void 0,()=>r(null))})}async function jE({onProgress:n=()=>{},aniso:e=8,timeout:t=15e3}={}){let i=new fo,r=[],s={},a=0,o=()=>n(++a/l);for(let c of Object.keys(od)){s[c]={size:od[c].size};for(let[h,u,d]of[["map",`${c}_c.webp`,!0],["normalMap",`${c}_n.webp`,!1],["orm",`${c}_orm.webp`,!1]])r.push(JE(i,ip+u,d,e).then(f=>{s[c][h]=f,o()}))}r.push(KE(ip+"dusk_env.webp").then(c=>{s.sky=c,o()}));let l=r.length;await Promise.race([Promise.all(r),new Promise(c=>setTimeout(c,t))]);for(let c of Object.keys(od)){let h=s[c];h.map&&h.normalMap&&h.orm||delete s[c]}return Ad=s,s}function ui(n,{w:e=null,h:t=null,perUnit:i=null}={}){let r=i?i/n.size[0]:e/n.size[0],s=i?i/n.size[1]:t/n.size[1],a=l=>{let c=l.clone();return c.needsUpdate=!0,c.repeat.set(r,s),c},o=a(n.orm);return{map:a(n.map),normalMap:a(n.normalMap),roughnessMap:o,aoMap:o,aoMapIntensity:1,roughness:1}}function Qp(n,e,{scale:t=8,strength:i=.6}={}){let r=n.onBeforeCompile;n.onBeforeCompile=(a,o)=>{r?.call(n,a,o),a.uniforms.detailNormal={value:e},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D detailNormal;`).replace("#include <normal_fragment_maps>",ht.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale;
         vec3 dN = texture2D(detailNormal, vNormalMapUv * ${t.toFixed(2)}).xyz * 2. - 1.;
         mapN = normalize(vec3(mapN.xy + dN.xy * ${i.toFixed(2)}, mapN.z));`))};let s=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${s}|detail${t}${i}`,n}function ld(n,{splash:e=[45,100],dust:t=[.36,.3,.23],amount:i=.38,streaks:r=.1,damp:s=0}={}){let a=n.onBeforeCompile;n.onBeforeCompile=(l,c)=>{a?.call(n,l,c),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWthr;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWthr = (modelMatrix * vec4(transformed, 1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWthr;
        float wH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(wH(i), wH(i + vec2(1, 0)), f.x), mix(wH(i + vec2(0, 1)), wH(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          float a = vWthr.x + vWthr.z;                                   // along the wall
          float n = wN(vec2(a / 23., vWthr.y / 9.)) * 0.6 + wN(vec2(a / 5.5, vWthr.y / 3.)) * 0.4;
          float sp = (1. - smoothstep(${e[0].toFixed(1)}, ${e[1].toFixed(1)} + n * 25., vWthr.y)) * (0.45 + 0.55 * n);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${t.map(h=>h.toFixed(3)).join(",")}) * (0.7 + 0.5 * n), sp * ${i.toFixed(3)});
          float st = smoothstep(0.62, 0.92, wN(vec2(a / 7., vWthr.y / 260.))) * smoothstep(120., 300., vWthr.y);
          diffuseColor.rgb *= 1. - st * ${r.toFixed(3)};
          ${s?`diffuseColor.rgb *= 1. - ${s.toFixed(3)} * (1. - smoothstep(0., 9. + n * 6., vWthr.y));`:""}
        }`)};let o=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${o}|wthr${e}${i}${s}`,n}var em={value:new re},Go={value:0},Ao={x0:-2400,z0:-2100,size:4800,reach:80},hc=53,Uo=[[F.x0,F.x1,F.z0,F.z1,0],[Gt.slab.x0,Gt.slab.x1,Gt.slab.z0,Gt.slab.z1,Gt.slab.top],[It.x0,It.x1,It.z0,It.z1,It.top],[sn.x-60,sn.x+60,F.z1+150,F.z1+900,3],[sn.x-90,sn.x+90,F.z1,F.z1+154,0],[700,1250,F.z1-300,F.z1+1700,1.2],[F.x1+45,F.x1+135,-265,-175,0],[F.x0,sn.x-110,F.z1,F.z1+112,0],[sn.x+110,F.x1,F.z1,F.z1+112,0],[F.x0+80,It.x0-10,F.z0-102,F.z0,0]],QE=[[[708,800],[560,742],[390,652],[252,604]],[[770,96],[812,-80],[800,-260],[690,-420],[452,-545]]];function Fd(n,e,t){let i=1e9;for(let r=0;r<Uo.length;r++){let s=Uo[r],a=Math.max(s[0]-n,n-s[1]),o=Math.max(s[2]-e,e-s[3]),l=a>0&&o>0?Math.sqrt(a*a+o*o):Math.max(a,o);l<i&&(i=l,t&&(t.along=o>a?1:0))}return i}function ew(n,e,t,i){let r=i[0]-t[0],s=i[1]-t[1],a=bn(((n-t[0])*r+(e-t[1])*s)/(r*r+s*s));return Math.hypot(n-t[0]-r*a,e-t[1]-s*a)}function Hn(n,e,t,i,r){let s=yt(i),a=new Float32Array(t*t),o=new Uint16Array(e),l=new Uint16Array(e),c=new Float32Array(e);for(let h=0;h<a.length;h++)a[h]=s();for(let h=0;h<e;h++){let u=h*t/e,d=Math.floor(u);o[h]=d,l[h]=(d+1)%t,c[h]=(u-d)*(u-d)*(3-2*(u-d))}for(let h=0;h<e;h++){let u=o[h]*t,d=l[h]*t,f=c[h];for(let m=0;m<e;m++){let g=a[u+o[m]],v=a[d+o[m]];g+=(a[u+l[m]]-g)*c[m],v+=(a[d+l[m]]-v)*c[m],n[h*e+m]+=(g+(v-g)*f)*r}}return n}function tm(n,e,t,i,r,s,a,o,l,c){let{size:h,depth:u,data:d}=n,f=h-1,m=Math.ceil(r*1.4),g=Math.max(1,Math.ceil(s*.75)),v=r/m;for(let p=0;p<=m;p++){let y=p/m,E=Math.cos(i),x=Math.sin(i),b=s*.5*Math.min(1,.55+y*1.8)*Math.min(1,(1-y)*2.6+.12),R=o+.3*y*(2-y),S=l*(.5+.5*Math.min(1,y*1.6)),_=c+(y>.86?(y-.86)*3.5:0);for(let w=-g;w<=g;w++){let T=w/g,A=(Math.floor(t+E*T*b)&f)*h+(Math.floor(e-x*T*b)&f)|0;u[A]>R||(u[A]=R,A*=4,d[A]=255*Math.min(1,S*(1-.22*(1-Math.abs(T)))),d[A+1]=255*Math.min(1,_),d[A+2]=127.5-92*x*T,d[A+3]=127.5+92*E*T)}e+=E*v,t+=x*v,i+=a/m}}function nm(n){return{size:n,depth:new Float32Array(n*n),data:new Uint8Array(n*n*4)}}function zc(n,e,t){let i=Ro(n,e,!1);return i.anisotropy=t,i}function tw(n){let e=nm(n),t=yt(31),i=n/110,r=n>512;for(let s=0;s<e.data.length;s+=4)e.data[s]=26+t()*26,e.data[s+1]=150,e.data[s+2]=e.data[s+3]=128;for(let s=0,a=r?1900:1250;s<a;s++){let o=t()*n,l=t()*n,c=.4+t()*.42,h=t()*.5,u=t()<.09?.42:.03,d=t()*6.283,f=(1+t()*2.2)*i;for(let m=0,g=r?11:9;m<g;m++){let v=d+(t()-.5)*4.4,p=t()*f,y=t()<.07;tm(e,o+Math.cos(v)*p,l+Math.sin(v)*p,v+(t()-.5)*.9,(2.4+t()*3.4)*i,(r?.26+t()*.22:.36+t()*.22)*i,(t()-.5)*1.5,h+t()*.3,c*(.72+t()*.56)*(.72+h*.55),y?.6+t()*.35:u+t()*.16)}}return zc(e.data,n,r?Math.min(8,Xr):2)}function nw(n){let e=nm(n),{depth:t,data:i}=e,r=yt(47),s=n/13.75,a=n-1;for(let o=0;o<i.length;o+=4)i[o]=20+r()*16,i[o+1]=128,i[o+2]=i[o+3]=128;for(let o=0;o<5200;o++){let l=Math.pow(r(),3),c=(.05+.2*l)*s,h=r()*n,u=r()*n,d=r()*.22+l*.12,f=(.2+r()*.26)*(.75+d),m=r()<.13?.16+r()*.12:.46+r()*.16,g=Math.ceil(c*1.3),v=.75+r()*.6,p=.75+r()*.6,y=(r()-.5)*1.1;for(let E=-g;E<=g;E++)for(let x=-g;x<=g;x++){let b=(x*x*v+E*E*p+x*E*y)/(c*c)+(r()-.5)*.3;if(b>1)continue;b=Math.max(0,b);let R=(Math.floor(u+E)&a)*n+(Math.floor(h+x)&a)|0,S=d+.12*(1-b);t[R]>S||(t[R]=S,R*=4,i[R]=255*f*(1.12-.55*b),i[R+1]=255*m,i[R+2]=127.5+100*x/c,i[R+3]=127.5+100*E/c)}}for(let o=0;o<210;o++){let l=r()<.24,c=.14+r()*r()*.6;tm(e,r()*n,r()*n,r()*6.283,(1.4+r()*3.6)*s,(.07+r()*r()*.26)*s,(r()-.5)*1.8,c,(l?.36:.24+r()*r()*.46)*(.62+c*.7),l?.08+r()*.14:.72+r()*.28)}return zc(i,n,Math.min(4,Xr))}function iw(n){let e=n*n,t=new Float32Array(e),i=new Float32Array(e),r=new Uint8Array(e*4),s=n-1;Hn(t,n,46,5,.42),Hn(t,n,27,6,.34),Hn(t,n,9,7,.24),Hn(i,n,38,8,.45),Hn(i,n,13,9,.55);for(let a=0;a<n;a++)for(let o=0;o<n;o++){let l=a*n+o;r[l*4]=255*t[l],r[l*4+1]=255*i[l],r[l*4+2]=bn(.5+(t[a*n+(o-1&s)]-t[a*n+(o+1&s)])*1.6)*255,r[l*4+3]=bn(.5+(t[(a-1&s)*n+o]-t[(a+1&s)*n+o])*1.6)*255}return zc(r,n,Math.min(4,Xr))}function rw(n){let e=n*n,{x0:t,z0:i,size:r,reach:s}=Ao,a=new Uint8Array(e*4),o=new Float32Array(e),l=new Float32Array(e),c=new Float32Array(e),h=r/n,u={along:0},d=Sa.filter(([m,g])=>m>t-300&&m<t+r+300&&g>i-300&&g<i+r+300);Hn(o,n,9,61,.5),Hn(o,n,24,62,.32),Hn(o,n,80,63,.18),Hn(l,n,17,64,.6),Hn(l,n,47,65,.4),Hn(c,n,8,66,26);for(let m=0;m<n;m++)for(let g=0;g<n;g++){let v=m*n+g,p=t+(g+.5)*h,y=i+(m+.5)*h,E=Fd(p,y,u);if(E<-30)continue;let x=.75*se(.55,.78,o[v])-.7*se(.6,.78,l[v]),b=1-se(hc*2-8,hc*2+8,E),R=(p+y)*.7071+c[v],S=Math.sin(R*Math.PI/hc),_=-Math.sin(E*Math.PI/hc),w=1-se(1500,2150,Math.hypot(p,y-250));S=S/Math.sqrt(S*S+.1)*(1-b)*w,_=_/Math.sqrt(_*_+.1)*b*w;let T=-.7071*S+(u.along?_:0),A=.7071*S+(u.along?0:_);E<60&&E>0&&(x+=(.55-x*.3)*(1-se(4,60,E))*(.4+o[v]));for(let C of QE)for(let I=0;I+1<C.length;I++){let P=C[I],D=C[I+1];if(p<Math.min(P[0],D[0])-70||p>Math.max(P[0],D[0])+70||y<Math.min(P[1],D[1])-70||y>Math.max(P[1],D[1])+70)continue;let U=ew(p,y,P,D);U<60&&(x=Math.max(x,1.05*(1-se(10,60,U+(l[v]-.5)*34))))}for(let C of d){let I=p-C[0],P=y-C[1];if(I*I+P*P>6e4)continue;let D=Math.sqrt(I*I+P*P)-24*C[2];x=Math.max(x,.95*(1-se(20,190,D))),E=Math.min(E,D)}v*=4,a[v]=255*bn(E/s),a[v+1]=127.5+127*T,a[v+2]=127.5+127*A,a[v+3]=127.5+127*bn(x,-1,1)}let f=zc(a,n,Math.min(4,Xr));return f.wrapS=f.wrapT=Pi,f}var zd=n=>Ai("turfSet",()=>({turfTex:{value:tw(n.low?512:1024)},thatchTex:{value:nw(n.low?512:1024)},clumpTex:{value:iw(256)},yardTex:{value:rw(n.low?320:768)},lawnSnap:em,lawnWind:Go})),im=`
  uniform sampler2D turfTex, clumpTex, yardTex;
  uniform float lawnWind;
  vec4 yardAt(vec2 w){ return texture2D(yardTex, (w - vec2(${Ao.x0.toFixed(1)}, ${Ao.z0.toFixed(1)})) / ${Ao.size.toFixed(1)}); }
  // worn: how much of the green is gone; lush: clover and damp ground; tone: brightness of the clump
  vec3 turfTint(float worn, float lush, float tone){
    vec3 c = mix(vec3(0.045, 0.063, 0.020), vec3(0.083, 0.094, 0.030), tone);
    c = mix(c, vec3(0.036, 0.062, 0.027), lush * 0.75);
    return mix(c, vec3(0.150, 0.112, 0.058), worn);
  }
  // blades pushed over by the mower look pale from behind and dark head on, so each stripe
  // changes places with its neighbor as the lens comes round the house
  float turfSheen(vec2 lean, vec2 w){ return dot(lean, normalize(w - cameraPosition.xz + 1e-3)); }
  float turfGust(vec2 w){
    return pow(max(sin(w.y * 0.0042 - w.x * 0.0013 + lawnWind * 0.85), 0.), 5.) * (0.6 + 0.4 * sin(lawnWind * 0.31 + w.x * 0.003));
  }
`;function rm(n,e){n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
      float turfOpen = 1., turfAlong = 0., turfThrough = 1.;
      void RE_Direct_Turf(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
        float nl = dot(geometryNormal, directLight.direction);
        float side = sqrt(max(1. - nl * nl, 0.));
        reflectedLight.directDiffuse += (max(nl, 0.) * 0.8 + side * 0.5 * smoothstep(-0.05, 0.2, nl)) * directLight.color * RECIPROCAL_PI * material.diffuseColor;
      }
      #undef RE_Direct
      #define RE_Direct RE_Direct_Turf
      #undef RE_IndirectSpecular`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += iblIrradiance * RECIPROCAL_PI * material.diffuseColor;
      { vec3 up = viewMatrix[1].xyz;
        float low = 1. - max(dot(up, geometryViewDir), 0.);
        // the sky, caught on the tips where the lawn is seen at a low angle
        reflectedLight.indirectSpecular += iblIrradiance * RECIPROCAL_PI * turfOpen * (0.004 + 0.016 * low * low * low * low) * (1. + 0.5 * turfAlong);
        #if NUM_DIR_LIGHTS > 0
        vec3 sun = directionalLights[0].direction;
        float graze = 1. - clamp(dot(normal, sun), 0., 1.);
        float back = max(dot(-geometryViewDir, sun), 0.);
        reflectedLight.directDiffuse += material.diffuseColor * directionalLights[0].color * turfThrough * (vec3(0.095, 0.1, 0.066) * graze + vec3(0.16, 0.15, 0.05) * back * back * back) * ${e.userData.baked?"bakeGlowVis":"1."};
        #endif
      }`)}function sw(n){let e=new Ee({roughness:1,envMapIntensity:.35});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,zd(n)),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 lawnSnap;
varying vec2 vLawnW, vLawnR;`).replace("#include <uv_vertex>",`#include <uv_vertex>
        vLawnW = (modelMatrix * vec4(position, 1.)).xz;
        vLawnR = (vLawnW - lawnSnap) / 110.;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vLawnW, vLawnR;
        uniform sampler2D thatchTex;
        vec2 turfSlope = vec2(0.);
        #ifdef TURF_LOW
        const float turfBias = 0.;
        #else
        const float turfBias = -0.6;
        #endif
        ${im}`).replace("#include <map_fragment>",`
        float turfD = length(vViewPosition);
        vec4 yd = yardAt(vLawnW), cl = texture2D(clumpTex, vLawnW / 440.), bl = texture2D(turfTex, vLawnR, turfBias);
        { float edge = yd.r * ${Ao.reach.toFixed(1)}, state = yd.a * 2. - 1.;
          turfAlong = turfSheen(yd.gb * 2. - 1., vLawnW);
          turfSlope = (bl.ba - 0.5) * 0.9 + (cl.ba - 0.5) * 0.8;
          // bare spots open up between the clumps rather than fading in evenly
          float worn = smoothstep(0.34, 0.95, bl.g) * 0.8;
          worn = max(worn, smoothstep(0.25, 1., state * 0.8 + (cl.g - 0.5) * 0.9 + (0.32 - bl.r) * 0.7) * 0.85);
          vec3 c = turfTint(worn, clamp(-state, 0., 1.), cl.r * 0.7 + cl.g * 0.5 - 0.1);
          c *= (0.12 + 2.35 * bl.r) * (0.5 + 0.96 * cl.r);
          c *= 1. + 0.22 * turfAlong;
          #ifndef TURF_LOW
          c *= 1. + turfGust(vLawnW) * 0.08 * (1. - smoothstep(2500., 9000., turfD));
          #endif
          // a dark line of soil and shade where the grass meets paving, a wall or a trunk
          c *= mix(0.42, 1., smoothstep(0.5, 7., edge));
          // close to, look down between the stems
          float into = 1. - smoothstep(26., 120., turfD);
          if (into > 0.001) {
            vec4 th = texture2D(thatchTex, vLawnR * 8.);
            vec3 g = mix(mix(vec3(0.050, 0.064, 0.020), vec3(0.074, 0.052, 0.034), smoothstep(0.12, 0.45, th.g)), vec3(0.150, 0.112, 0.066), smoothstep(0.55, 0.95, th.g));
            g *= (0.12 + 2.1 * th.r) * (0.6 + 0.8 * bl.r + 0.2 * cl.r);
            c = mix(c, g, into);
            turfSlope = mix(turfSlope, (th.ba - 0.5) * 1.5 + (bl.ba - 0.5) * 0.3, into);
          }
          turfThrough = smoothstep(25., 160., turfD);
          turfOpen = turfThrough * (0.4 + 1.2 * bl.r);
          diffuseColor.rgb = c; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = normalize((viewMatrix * vec4(turfSlope.x, 1., turfSlope.y, 0.)).xyz);`),rm(t,e)},n.low&&(e.defines={...e.defines,TURF_LOW:1}),e.customProgramCacheKey=()=>"lawn",e}function sm(n,{mean:e,scale:t=5.3,near:i=40,far:r=260,micro:s=23,amount:a=.8}={}){let o=n.onBeforeCompile;n.onBeforeCompile=(c,h)=>{o?.call(n,c,h),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        { float fdD = length(vViewPosition);
          float fdK = 1. - smoothstep(${i.toFixed(1)}, ${r.toFixed(1)}, fdD);
          if (fdK > 0.001) {
            vec3 fd = texture2D(map, vMapUv * ${t.toFixed(2)} + vec2(0.37, 0.11)).rgb;
            diffuseColor.rgb *= mix(vec3(1.), clamp(fd / vec3(${e.map(u=>u.toFixed(4)).join(", ")}), 0.4, 2.2), ${a.toFixed(2)} * fdK);
            float fdM = 1. - smoothstep(6., 46., fdD);
            if (fdM > 0.001) {
              vec3 fm = texture2D(map, vMapUv * ${s.toFixed(2)} + vec2(0.71, 0.53)).rgb;
              diffuseColor.rgb *= mix(1., clamp(dot(fm, vec3(0.3, 0.6, 0.1)) / ${(.3*e[0]+.6*e[1]+.1*e[2]).toFixed(4)}, 0.45, 2.), 0.7 * fdM);
            }
          } }`)};let l=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${l}|fine${t}${i}${r}`,n}function Mo(n,{contrast:e=.45,desat:t=.55,lift:i=1.12,broom:r="x",broomAmt:s=.07,stain:a=.08,ties:o=!1,pores:l=!1,wall:c=!1,key:h=""}={}){let u=n.onBeforeCompile;n.onBeforeCompile=(f,m)=>{u?.call(n,f,m),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCfW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCfW = (modelMatrix * vec4(transformed, 1.)).xyz;`);let g=r==="z"?"vCfW.z":"vCfW.x",v=r==="z"?"vCfW.x":"vCfW.z";f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCfW;
float cfH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cfN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(cfH(i), cfH(i + vec2(1, 0)), f.x), mix(cfH(i + vec2(0, 1)), cfH(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 c = diffuseColor.rgb;
  #ifdef USE_MAP
    vec3 cm = texture2D(map, vMapUv, 12.).rgb * diffuse;
  #else
    vec3 cm = diffuse;
  #endif
  float lm = max(dot(cm, vec3(0.2126, 0.7152, 0.0722)), 1e-4), lc = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  vec3 chroma = mix(c / lc, vec3(1.), ${t.toFixed(2)});
  c = lm * mix(1., lc / lm, ${e.toFixed(2)}) * chroma * ${i.toFixed(2)};
  ${r?`float bw = fwidth(${v}) * 9.;
  float br = cfN(vec2(${g} * 0.35, ${v} * 9.)) * 0.65 + cfN(vec2(${g} * 0.9, ${v} * 23.)) * 0.35;
  c *= 1. + (br - 0.5) * ${(s*2).toFixed(3)} * (1. - smoothstep(0.6, 1.6, bw));`:""}
  float st = cfN(vCfW.xz / 70. + vCfW.y / 90.) * 0.6 + cfN(vCfW.xz / 23. + 7.1) * 0.4;
  c *= 1. - ${a.toFixed(3)} * smoothstep(0.45, 0.9, st);
  ${o?`{ float al = vCfW.x + vCfW.z, aw = fwidth(al) + fwidth(vCfW.y);
    vec2 q = vec2((fract(al / 61. + 0.25) - 0.5) * 61., vCfW.y - (vCfW.y < 22.5 ? 11. : 33.5));
    float r = length(q);
    float tie = (1. - smoothstep(0.55, 0.85 + aw, r)) * 0.55 - (smoothstep(0.85, 1.1, r) - smoothstep(1.2, 1.8 + aw, r)) * 0.08;
    float seam = (1. - smoothstep(0.08, 0.3 + aw, abs(vCfW.y - 22.5))) * 0.22 + (1. - smoothstep(0.1, 0.35 + aw, abs(fract(al / 244. + 0.13) - 0.5) * 244. - 121.8)) * 0.0;
    c *= 1. - tie - seam; }`:""}
  ${l?`{ vec2 pq = vCfW.xz * 3.4; float pw = fwidth(pq.x) + fwidth(pq.y);
    vec2 cell = floor(pq), fr = fract(pq) - 0.5;
    vec2 jit = vec2(cfH(cell), cfH(cell + 17.3)) - 0.5;
    float pd = length(fr - jit * 0.7), ps = 0.035 + 0.07 * cfH(cell + 3.1);
    float pit = (1. - smoothstep(ps, ps + 0.04 + pw, pd)) * step(0.8, cfH(cell + 9.7)) * (0.5 + 0.5 * cfH(cell + 5.5));
    float sp = cfN(vCfW.xz * 9.) * cfN(vCfW.xz * 4.3 + 2.);
    float fade = 1. - smoothstep(0.35, 1.1, pw);
    c *= 1. - fade * (0.32 * pit - 0.16 * (sp - 0.25)); }`:""}
  ${c?`{ // a poured wall up close: the air voids left against the form, a hairline shrinkage crack
    // every few feet running down from the sill, and lime bloom weeping below the form seam
    float al = vCfW.x + vCfW.z, aw = fwidth(al) + fwidth(vCfW.y), fade = 1. - smoothstep(0.4, 1.4, aw);
    vec2 pq = vec2(al, vCfW.y) * 0.6, cell = floor(pq), fr = fract(pq) - 0.5;
    vec2 jit = vec2(cfH(cell), cfH(cell + 17.3)) - 0.5;
    float ps = 0.03 + 0.09 * cfH(cell + 3.1) * cfH(cell + 3.1);
    float pit = (1. - smoothstep(ps, ps + 0.04 + aw * 0.6, length(fr - jit * 0.7))) * step(0.86, cfH(cell + 9.7));
    float ci = floor((al - 68.5) / 137. + 0.5);
    float wob = (cfN(vec2(vCfW.y / 7., ci)) - 0.5) * 9. + (cfN(vec2(vCfW.y / 1.6, ci + 9.)) - 0.5) * 1.4;
    float cw = 0.03 + 0.06 * cfN(vec2(vCfW.y / 5., ci + 3.));
    float crack = (1. - smoothstep(cw, cw + 0.05 + aw, abs(al - ci * 137. - 68.5 - wob)))
      * step(0.3, cfH(vec2(ci, 8.))) * smoothstep(4. + 30. * cfH(vec2(ci, 2.)), 16. + 30. * cfH(vec2(ci, 2.)), vCfW.y);
    c *= 1. - fade * (0.26 * pit + 0.5 * crack);
    float bloom = smoothstep(0.5, 0.85, cfN(vec2(al / 9., 3.))) * (1. - smoothstep(21., 22.3, vCfW.y)) * smoothstep(6., 19., vCfW.y) * (0.4 + 0.6 * cfN(vec2(al / 1.3, vCfW.y / 14.)));
    c = mix(c, vec3(lm * 1.45), bloom * 0.2); }`:""}
  diffuseColor.rgb = c; }`)};let d=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${d}|cf${e}${t}${i}${r}${s}${a}${o}${l}${c}${h}`,r?Zw(n):n}function aw(n,{period:e=6,amount:t=.22}={}){let i=n.onBeforeCompile;n.onBeforeCompile=(s,a)=>{i?.call(n,s,a),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        float mvH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float mvN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(mvH(i), mvH(i + vec2(1, 0)), f.x), mix(mvH(i + vec2(0, 1)), mvH(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
        { vec2 q = vMapUv / ${e.toFixed(2)};
          float v = mvN(q) * 0.6 + mvN(q * 2.7 + 13.1) * 0.3 + mvN(q * 7.3 + 5.7) * 0.1;
          diffuseColor.rgb *= 1. + (v - 0.5) * ${(t*2).toFixed(3)}; }`)};let r=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${r}|macro${e}${t}`,n}var cd={meta:"/demo/textures/bake.json",a:"/demo/textures/bake_a.webp",b:"/demo/textures/bake_b.webp"},hr={bakeA:{value:null},bakeB:{value:null},bakeAtlas:{value:new re(1,1)},bakeO:{value:[0,1,2,3,4].map(()=>new St)},bakeN:{value:[0,1,2,3,4].map(()=>new St)},bakeT:{value:[0,1,2,3,4].map(()=>new St)},bakeCount:{value:0},bakeOn:{value:1},bakeGlowOn:{value:1},bakeSpecK:{value:.6}},Nd=null,ow=()=>Nd;function rp(n){return new Promise(e=>{new fo().load(n,t=>e(t),void 0,()=>e(null))})}async function lw({timeout:n=15e3}={}){try{let e=(async()=>{let a=await(await fetch(cd.meta)).json(),[o,l]=await Promise.all([rp(cd.a),rp(cd.b)]);if(!o||!l||!a?.volumes?.length)return null;for(let c of[o,l])c.colorSpace=ri,c.flipY=!1,c.generateMipmaps=!1,c.magFilter=c.minFilter=Un,c.wrapS=c.wrapT=Pi,c.needsUpdate=!0;return{meta:a,a:o,b:l}})(),t=await Promise.race([e,new Promise(a=>setTimeout(()=>a(null),n))]);if(!t)return null;let{meta:i,a:r,b:s}=t;return hr.bakeA.value=r,hr.bakeB.value=s,hr.bakeAtlas.value.set(i.atlas[0],i.atlas[1]),i.volumes.slice(0,5).forEach((a,o)=>{hr.bakeO.value[o].set(a.origin[0],a.origin[1],a.origin[2],a.voxel),hr.bakeN.value[o].set(a.n[0],a.n[1],a.n[2],a.cols),hr.bakeT.value[o].set(a.at[0],a.at[1],a.fade,a.origin[1]<=0?1:0)}),hr.bakeCount.value=Math.min(5,i.volumes.length),Nd=i,i}catch{return null}}var sp=`
uniform sampler2D bakeA, bakeB;
uniform vec2 bakeAtlas;
uniform vec4 bakeO[5], bakeN[5], bakeT[5];
uniform int bakeCount;
uniform float bakeOn, bakeGlowOn, bakeSpecK, bakeStrength;
vec2 bakeUV(int i, float s, vec2 xz) {
  float cols = bakeN[i].w;
  vec2 tile = vec2(mod(s, cols), floor(s / cols));
  return (bakeT[i].xy + tile * bakeN[i].xz + xz + 0.5) / bakeAtlas;
}
// returns the visible sky (L1 direction xyz, average) and, in extra, (afterglow, ground-bounce openness)
vec4 bakeLookup(vec3 p, vec3 n, out vec2 extra) {
  vec4 acc = vec4(0.); vec2 x = vec2(0.); float rem = 1.;
  for (int i = 0; i < 5; i++) {
    if (i >= bakeCount || rem < 0.002) break;
    vec3 N = bakeN[i].xyz;
    float vox = bakeO[i].w;
    // lift the lookup off the surface by about a cell, so it reads the open air in front of it
    vec3 c = (p + n * vox * 0.9 - bakeO[i].xyz) / vox - 0.5;
    vec3 edge = min(c, N - 1. - c);
    // fade out toward the sides and the top, and the bottom unless the grid sits on the ground
    float e = min(min(edge.x, edge.z), bakeT[i].w > 0.5 ? N.y - 1. - c.y : edge.y);
    float w = clamp(e / bakeT[i].z, 0., 1.);
    if (w <= 0.) continue;
    c = clamp(c, vec3(0.), N - 1.);
    float s0 = floor(c.y), t = c.y - s0, s1 = min(s0 + 1., N.y - 1.);
    vec2 u0 = bakeUV(i, s0, c.xz), u1 = bakeUV(i, s1, c.xz);
    vec3 A = mix(texture2D(bakeA, u0).rgb, texture2D(bakeA, u1).rgb, t);
    vec3 B = mix(texture2D(bakeB, u0).rgb, texture2D(bakeB, u1).rgb, t);
    float k = rem * w;
    acc += vec4(A - 0.5, B.x * 0.5) * k; x += B.yz * k;
    rem *= 1. - w;
  }
  acc += vec4(0., 0.5, 0., 0.5) * rem; x += rem;   // outside every grid: open sky
  extra = x;
  return acc;
}
// fraction of the light a surface facing n would get from an open sky and open ground, given what it can see
float bakeVisible(vec4 bk, float ground, vec3 n) {
  return clamp(clamp(bk.w + dot(bk.xyz, n), 0., 1.) + ground * (0.5 - 0.5 * n.y), 0., 1.);
}
`,cw=`
// occluded directions aren't black: they see nearby surfaces that pass some light on, more so
// the lighter those surfaces are (Jimenez et al. 2016, multi-bounce fit). Uses this surface's
// brightness, not its colour, so warm concrete and brick don't tint their own corners orange.
vec3 bakeBounce(float v, vec3 al) {
  float l = dot(al, vec3(0.2126, 0.7152, 0.0722));
  float a = 2.0404 * l - 0.3324, b = -4.7951 * l + 0.6417, c = 2.7552 * l + 0.6903;
  return vec3(max(v, ((v * a + b) * v + c) * v));
}
`;function hw(n,e,{vertex:t=!1}={}){if(!n||!n.isMeshStandardMaterial||n.userData.baked)return n;n.userData.baked=!0;let i=n.onBeforeCompile,r=t?`varying vec3 vBakeP;
varying vec4 vBakeK;
varying vec2 vBakeX;`:"varying vec3 vBakeP;";n.onBeforeCompile=(a,o)=>{i?.call(n,a,o),Object.assign(a.uniforms,hr,{bakeStrength:e}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${r}
${t?sp:""}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 bkp = vec4(transformed, 1.);
          #ifdef USE_BATCHING
          bkp = batchingMatrix * bkp;
          #endif
          #ifdef USE_INSTANCING
          bkp = instanceMatrix * bkp;
          #endif
          vBakeP = (modelMatrix * bkp).xyz;
          ${t?"vBakeK = bakeLookup(vBakeP, normalize(inverseTransformDirection(transformedNormal, viewMatrix)), vBakeX);":""} }`);let l=ht.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
#if UNROLLED_LOOP_INDEX == 0
 directLight.color *= bakeGlowVis;
#endif`);a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${r}
${sp}
${cw}`).replace("#include <lights_fragment_begin>",`
        float bakeVis = 1., bakeSpec = 1., bakeGlowVis = 1.;
        if (bakeOn > 0.5) {
          vec3 bkN = inverseTransformDirection(normal, viewMatrix);
          vec3 bkG = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
          ${t?"vec2 bkX = vBakeX; vec4 bk = vBakeK;":"vec2 bkX; vec4 bk = bakeLookup(vBakeP, bkG, bkX);"}
          vec3 bkR = reflect(normalize(vBakeP - cameraPosition), bkN);
          bakeVis = bakeVisible(bk, bkX.y, bkN);
          bakeSpec = mix(1., bakeVisible(bk, bkX.y, bkR), bakeStrength * bakeSpecK);
          bakeGlowVis = mix(1., bkX.x, bakeStrength * bakeGlowOn);
        }
        ${l}`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= mix(vec3(1.), bakeBounce(bakeVis, clamp(material.diffuseColor, 0., 1.)), bakeStrength);
        reflectedLight.indirectSpecular *= bakeSpec;
        #ifdef USE_CLEARCOAT
        clearcoatSpecularIndirect *= bakeSpec;
        #endif
        #ifdef USE_SHEEN
        sheenSpecularIndirect *= mix(1., bakeVis, bakeStrength);
        #endif`)};let s=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${s}|baked${t?"V":""}`,n.needsUpdate=!0,n}function ap(n,e={value:1},{vertex:t=()=>!1}={}){if(!Nd)return 0;let i=0;for(let r of n)r?.traverse(s=>{if(!(!s.isMesh||s.userData.noBake))for(let a of Array.isArray(s.material)?s.material:[s.material])a?.isMeshStandardMaterial&&!a.userData.baked&&(hw(a,e,{vertex:t(s)}),i++)});return i}var lr=(n,e=[0,0,0])=>{let t=_a(n);return[t[0]+e[0],t[1]+e[1],t[2]+e[2]]},op=Gt.anchor,hd=Pn.pos,vo=At.bucket,uw=[hd[0],hd[1]-4,hd[2]],Dr=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],lp=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],ud=(n,e,t=0,i=.004)=>{let r=_a(n-i),s=_a(n+i),a=_a(n),o=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],l=Math.hypot(...o)||1;return[a[0]-o[0]/l*e,a[1]-o[1]/l*e+t,a[2]-o[2]/l*e]},cp=(n,e,t,i)=>{let r=_a(n),s=Math.cos(t*Math.PI/180),a=Math.sin(t*Math.PI/180),o=i*Math.PI/180;return[r[0]-e*s*Math.sin(o),r[1]-e*a,r[2]+e*s*Math.cos(o)]},ko=[{id:"recluse",label:"Recluse",start:.94,land:.08},{id:"wasp",label:"Paper wasp",start:.19,land:.27},{id:"yard",label:"Backyard",start:.385,land:.45},{id:"foundation",label:"Foundation",start:.59,land:.645},{id:"home",label:"The home",start:.74,land:.812}],Si=[[.08,"landing","the opening: low on the slab with the brown recluse crawling in front of the logs"],[.112,"spider","eased back off the spider, the logs and the slab around it"],[.14,"woodpile","up off the slab to where the woodpile meets the siding: a cellar spider in the web between them"],[.192,"eave","up past the corner and along the back eave: the nest revealed, the funnel weaver in the corner"],[.262,"nest","into the paper wasp nest, from the house side"],[.458,"ticks","a mosquito leaves the eave; the camera lets it go out over the yard, picks it up low in the grass, and settles on a tick at the roots with the mosquito behind"],[.537,"bucket","the mosquito flies on to the bucket and lands inside it: eggs and larvae"],[.612,"anthill","down behind the anthill: ants coming out of it, the trail setting off through the grass toward the patio"],[.632,"ants","over the lawn toward the lit back of the house, down the ant trail to where it climbs onto the patio"],[.672,"found","up the foundation with the ants as they climb into the gap under the siding"],[.684,"ants2","along the crack to the foundation, the ants going in"],[.718,"recurring","the back door"],[.812,"home","pulling back along the back of the house and round: the house, with its hotspots"],[.873,"about","the front of the house"],[.923,"area","the house from the side yard"]];function dw(n=Si){let e=n.length,t=an;return n.map(([i],r)=>{let s=n[(r-1+e)%e][0],a=n[(r+1)%e][0],o=t(i-s),l=t(a-i);return[t(i-Math.min(o*.3,.014)),t(i-Math.min(o*.08,.004)),t(i+Math.min(l*.06,.003)),t(i+Math.min(l*.22,.011))]})}var uc={floor:.25,blur:.003,hold:1.3,regions:[[.985,.1,.35,.02],[.1,.205,.6,.02],[.936,.985,.4,.015]]},fw={maxTurn:70,maxTravel:4.5,minDur:1.1,maxDur:3.4,turnLimit:100,scale:(n,e)=>up(n)&&up(e)?1.35:fp(n)&&fp(e)?1.45:pp(n)&&pp(e)?1.15:dp(n)&&dp(e)?hp.scale:gp(n)&&gp(e)?1.5:mp(n)&&mp(e)?1.2:xp(n)&&xp(e)?pw:vp(n)&&vp(e)?1.25:1,weight:n=>1+hp.extra*dc(n,.25,.262,.358,.374)+.9*dc(n,.35,.372,.41,.43)+1.7*dc(n,.418,.438,.4585,.459)+6*dc(n,.508,.515,.5372,.5376)},hp={extra:1.2,scale:1.9};function up(n){return n>=.92||n<=.081}function dp(n){return n>=.261&&n<=.459}function fp(n){return n>=.079&&n<=.193}function pp(n){return n>=.191&&n<=.263}function mp(n){return n>=.536&&n<=.613}function gp(n){return n>=.457&&n<=.538}function vp(n){return n>=.671&&n<=.719}var pw=2.2;function xp(n){return n>=.611&&n<=.633}function dc(n,e,t,i,r){let s=(a,o,l)=>{let c=Math.min(1,Math.max(0,(l-a)/(o-a)));return c*c*(3-2*c)};return s(e,t,n)*(1-s(i,r,n))}var Nr={restOut:5,restIn:.7,still:.002,phone:.6,floatX:.005,floatY:.003,floatRates:[.23,.61,.19],wander:.0013,wanderHz:[.071,.173,.397],roll:5e-4,rollHz:[.053,.131],breath:.0012,breathHz:.21,pointerX:.035,pointerY:.021,pointerRate:5,touchX:.015,touchSpan:.5,touchRate:6,settle:.01,settleIn:2.5,settleOut:.8,focusPull:1.1,focusIn:4,focusOut:2.4,inspectTighten:.35,kickTau:.28,kickMax:.3},Yi=[{p:0,look:[-638,20,-316],pos:[-760,66,-35],fov:28,exposure:1.02,key:.85,aperture:.4,rim:.1,trace:0},{p:.04,look:[-630,9,-308],pos:[-671,28,-215],fov:24,exposure:1.03,key:.95,aperture:.1,rim:.12,trace:0},{p:.08,look:Dr(op,[0,1.4,-1]),pos:Dr(op,[-8,6,17]),fov:21,exposure:1.05,key:1,aperture:.08,rim:.12,trace:0,tangent:{px:0,py:0,pz:0,tx:150,ty:30,tz:-118.75,fov:0,exposure:0,tod:.15347}},{p:.112,look:[-650,30,-350],pos:[-768,84,-160],fov:30,exposure:1.12,key:1,aperture:.34,rim:.12,trace:0,keyY:1.4,pull:1.3,pan:8.5,tilt:3.3},{p:.14,look:[-615,42,-340],pos:[-664,64,-246],fov:22,exposure:1.16,key:1,aperture:.16,rim:.12,trace:0},{p:.153,look:[-613,56,-360],pos:[-812,104,-318],fov:30,exposure:1.12,key:1,aperture:.4,rim:.12,trace:0},{p:.166,look:[-611,118,-388],pos:[-905,148,-505],fov:32,exposure:1.05,key:.95,aperture:.45,rim:.1,trace:0},{p:.192,look:[-605,195,-405],pos:[-980,195,-740],fov:36,exposure:1.03,key:.85,aperture:.6,rim:.08,trace:0,tangent:{px:0,py:833.3333,pz:0,tx:903.8462,ty:2632.134,tz:-872.8288,fov:0,exposure:0}},{p:.228,look:[-560,258,-432],tilt:5,pos:[-700,205,-505],fov:31,exposure:1.03,key:.95,aperture:.3,rim:.12,trace:0},{p:.262,look:Dr(uw,[0,-2,-3]),tilt:5,pos:[-575,236,-412],fov:30,exposure:1.04,key:1,aperture:.18,rim:.12,trace:0,tangent:{px:509.434,py:666.0479,tx:56.6038,tz:25.2912}},{p:.315,look:[-538,275,-436],pos:[-600,238,-432],fov:30,exposure:1.05,key:1,aperture:.15,rim:.12,trace:0,tangent:{pz:-248.5914}},{p:.335,look:lr(.335),pos:cp(.335,30,3,65),fov:30,exposure:.86,key:.95,aperture:.14,rim:.24,trace:0},{p:.36,look:lr(.36),pos:cp(.36,16,-26,43),fov:30,exposure:1.03,key:.95,aperture:.14,rim:.26,trace:0},{p:.39,look:lr(.39),pos:ud(.39,15,5,.02),fov:30,exposure:1.03,key:.95,aperture:.14,rim:.28,trace:0},{p:.418,look:lr(.418),pos:ud(.418,13,3,.016),fov:30,exposure:1.04,key:.97,aperture:.12,rim:.3,trace:0},{p:.44,look:lr(.44),pos:(()=>{let n=ud(.44,7.5,1.6,.012),e=lp(n,[Gn.pos[0]-2.35*2.6,0,Gn.pos[2]+2.95*2.6],.55);return[e[0],n[1],e[2]]})(),fov:30,exposure:1.05,key:1,aperture:.09,rim:.3,trace:0},{p:.458,look:[Gn.pos[0],.3,Gn.pos[2]],pos:[Gn.pos[0]-2.35,.86,Gn.pos[2]+2.95],fov:32,exposure:1.06,key:1,aperture:.17,rim:.3,trace:0,keyY:1.4},{p:.492,look:lp(lr(.492),Dr(vo,[0,30,0]),.3),pos:lr(.492,[-34,26,-16]),fov:32,exposure:1.05,key:1,aperture:.12,rim:.22,trace:0},{p:.514,look:lr(.514),pos:lr(.514,[-6,20,-66]),fov:36,exposure:1.05,key:1,aperture:.2,rim:.16,trace:0,pull:1.2},{p:.537,look:Dr(vo,[3,43,10]),pos:Dr(vo,[-10,63,-47]),fov:46,exposure:1.06,key:1,aperture:.5,rim:.14,trace:0,pull:1.7,tilt:1.5},{p:.566,look:Dr(vo,[60,30,120]),pos:Dr(vo,[0,78,-10]),fov:36,exposure:1.04,key:.9,aperture:.4,rim:.12,trace:0},{p:.59,look:[70,8,-745],pos:[-60,75,-950],fov:32,exposure:1.02,key:.85,aperture:.3,rim:.1,trace:0},{p:.612,look:[57,3,-801],pos:[48,25,-826],fov:31,exposure:1.03,key:.92,aperture:.2,rim:.12,trace:0,pull:1.4,tangent:{px:0,py:0,pz:0,tx:0,ty:0,tz:0}},{p:.6187,look:[75.7,1.5,-752.8],pos:[63.8,18.7,-782.8],fov:31,exposure:1.04,key:.94,aperture:.21,rim:.11,trace:0},{p:.6253,look:[93.8,2,-709.6],pos:[83.1,17.3,-736.6],fov:30.5,exposure:1.045,key:.97,aperture:.23,rim:.1,trace:0},{p:.632,look:[103,2.5,-664],pos:[93.3,16,-687.8],fov:30,exposure:1.05,key:1,aperture:.25,rim:.1,trace:0},{p:.658,look:[128,5,-540],pos:[104,42,-612],fov:30,exposure:1.22,key:1,aperture:.3,rim:.1,trace:0},{p:.672,look:[172.5,37,-401],pos:[143,44,-498],fov:30,exposure:1.3,key:1,aperture:.4,rim:.1,trace:0,pull:1.15},{p:.684,look:[178,44,-403],pos:[145,85,-530],fov:33,exposure:1.2,key:1,aperture:.4,rim:.1,trace:0,tangent:{px:1441.4922,py:902.8202,pz:0,tx:2823.2137,ty:1162.1067,tz:0,amb:-1.85878,tod:2.24897}},{p:.701,look:[236,60,-405],pos:[168,92,-640],fov:31,exposure:1.02,key:.9,aperture:.3,rim:.1,trace:.05},{p:.718,look:[280,125,-405],pos:[70,175,-1110],fov:32,exposure:1,key:.85,aperture:.3,rim:.08,trace:.1},{p:.778,look:[80,150,-150],pos:[1050,430,-1450],fov:34,exposure:1,key:.5,aperture:.6,rim:.06,trace:.6,pull:1.35,shift:1.9},{p:.832,look:[0,165,0],pos:[2050,620,900],fov:34,exposure:1,key:.5,aperture:.7,rim:.06,trace:1,pull:1.7,shift:1.9},{p:.88,look:[-80,160,0],pos:[480,360,2150],fov:34,exposure:1,key:.5,aperture:.7,rim:.06,trace:1,pull:1.7},{p:.922,look:[-430,105,120],pos:[-1560,250,1280],fov:34,exposure:1,key:.55,aperture:.6,rim:.06,trace:.8,pull:1.28,tangent:{py:-3890.599,pz:-61472.906,tx:-12165.23,ty:-3303.058}},{p:.938,look:[-590,58,-205],pos:[-1229,185,791],fov:32,exposure:1,key:.7,aperture:.35,rim:.08,trace:.3},{p:.966,look:[-646,30,-325],pos:[-923,120,274],fov:31,exposure:1.01,key:.8,aperture:.38,rim:.1,trace:.1}];for(let n of Yi)n.shift??(n.shift=n.p>=.76&&n.p<=.93?1.5:1);for(let n of Yi)n.aperture*=n.aperture>=.2?1.6:1.25;for(let n of Yi)n.keyY??(n.keyY=n.p>=.205&&n.p<=.325?-.55:.85);var mw=[[.922,1],[.938,1.05],[.966,1.1],[0,1.12],[.04,1.2],[.08,1.3],[.112,1.25],[.14,1.2],[.155,1.15],[.18,1.1],[.192,1.1],[.212,1.65],[.32,1.65],[.343,1.35],[.365,1.05],[.503,1.05],[.522,1.3],[.572,1.1],[.598,1.12],[.672,1.15],[.732,1]],gw=n=>{let e=mw.map(([t,i])=>[t<.5&&n>.9?t+1:t>.9&&n<.5?t-1:t,i]).sort((t,i)=>t[0]-i[0]);if(n<=e[0][0])return e[0][1];for(let t=0;t<e.length-1;t++)if(n<=e[t+1][0])return e[t][1]+(e[t+1][1]-e[t][1])*(n-e[t][0])/(e[t+1][0]-e[t][0]);return e[e.length-1][1]};for(let n of Yi)n.amb??(n.amb=+gw(n.p).toFixed(3));for(let n of Yi)(n.p>=.335&&n.p<=.484||n.p>=.588&&n.p<=.632)&&(n.exposure+=.08);var Fi=[[0,.15],[.04,.03],[.08,.012],[.2,.03],[.32,.08],[.4,.2],[.46,.3],[.54,.42],[.57,.46],[.61,.52],[.65,.58],[.69,.66],[.72,.74],[.76,.84],[.81,.96],[.83,1],[.925,1],[.938,.75],[.966,.4],[1,.15]],vw=n=>{for(let e=0;e<Fi.length-1;e++)if(n<=Fi[e+1][0])return Fi[e][1]+(Fi[e+1][1]-Fi[e][1])*(n-Fi[e][0])/(Fi[e+1][0]-Fi[e][0]);return Fi[Fi.length-1][1]};for(let n of Yi)n.tod??(n.tod=+vw(n.p).toFixed(3));for(let n of Yi)n.pull??(n.pull=1);for(let n of Yi)n.tilt??(n.tilt=0);for(let n of Yi)n.pan??(n.pan=0);var xw=["exposure","key","aperture","rim","trace","shift","keyY","amb","pull","tod","tilt","pan"];function yw(n,e,t,i){let r=n/t,s=e/i;if(r*s<=0)return 0;let a=(r*i+s*t)/(t+i),o=3*Math.min(Math.abs(r),Math.abs(s));return Math.sign(a)*Math.min(Math.abs(a),o)}var Ew=class{constructor(n,e,t=0,i=!0,r=null){this.xs=n,this.ys=e,this.wrap=t,this.n=n.length,this.m=new Float64Array(this.n);for(let s=0;s<this.n;s++){if(r&&r[s]!==void 0){this.m[s]=r[s];continue}let[a,o]=this.at(s-1),[l,c]=this.at(s),[h,u]=this.at(s+1),d=l-a,f=h-l;this.m[s]=i?yw(c-o,u-c,d,f):((u-c)/f*d+(c-o)/d*f)/(d+f)}}at(n){let e=this.n,t=Math.floor(n/e),i=n-t*e;return[this.xs[i]+t,this.ys[i]+t*this.wrap]}sample(n){n=n-Math.floor(n);let e=this.n-1;for(let f=0;f<this.n;f++)if(this.xs[f]>n){e=f-1;break}let[t,i]=this.at(e),[r,s]=this.at(e+1),a=this.m[(e%this.n+this.n)%this.n],o=this.m[(e+1)%this.n],l=n;e<0&&(l=n);let c=r-t,h=(l-t)/c,u=h*h,d=u*h;return(2*d-3*u+1)*i+(d-2*u+h)*c*a+(-2*d+3*u)*s+(d-u)*c*o}},ww=class{constructor(n,e=[]){n=[...n].sort((r,s)=>r.p-s.p),this.keys=n;let t=n.map(r=>r.p),i=(r,s)=>new Ew(t,n.map(r),0,!0,n.some(a=>a.tangent?.[s]!==void 0)?n.map(a=>a.tangent?.[s]):null);this.ch={px:i(r=>r.pos[0],"px"),py:i(r=>r.pos[1],"py"),pz:i(r=>r.pos[2],"pz"),tx:i(r=>r.look[0],"tx"),ty:i(r=>r.look[1],"ty"),tz:i(r=>r.look[2],"tz"),fov:i(r=>r.fov??35,"fov")},this.params={};for(let r of e)this.params[r]=i(s=>s[r]??0,r)}sample(n,e={pos:[0,0,0],look:[0,0,0],fov:35,r:1,params:{}}){let t=this.ch;e.look[0]=t.tx.sample(n),e.look[1]=t.ty.sample(n),e.look[2]=t.tz.sample(n),e.pos[0]=t.px.sample(n),e.pos[1]=t.py.sample(n),e.pos[2]=t.pz.sample(n),e.fov=t.fov.sample(n),e.r=Math.max(.5,Math.hypot(e.look[0]-e.pos[0],e.look[1]-e.pos[1],e.look[2]-e.pos[2]));for(let i in this.params)e.params[i]=this.params[i].sample(n);return e}};function Bn(n,e,t,i,r){let s=an,a=d=>s(d-e),o=a(t),l=a(i),c=a(r),h=a(n);if(h>c)return 0;let u=(d,f,m)=>{let g=Math.min(1,Math.max(0,(m-d)/(f-d)));return g*g*(3-2*g)};return h<o?u(0,o,h):h<=l?1:1-u(l,c,h)}var _w=class{constructor(n,{samples:e=4e3,floor:t=.45,blur:i=.012,holds:r=[],regions:s=[],plateaus:a=[]}={}){let o=e,l={pos:[0,0,0],look:[0,0,0],fov:35,r:1,params:{}},c=new Float64Array(o*3),h=new Float64Array(o*3),u=new Float64Array(o);for(let y=0;y<o;y++){n.sample(y/o,l);for(let E=0;E<3;E++)c[y*3+E]=l.pos[E],h[y*3+E]=l.look[E]-l.pos[E];u[y]=l.r}let d=new Float64Array(o);for(let y=0;y<o;y++){let E=(y+1)%o,x=c[E*3]-c[y*3],b=c[E*3+1]-c[y*3+1],R=c[E*3+2]-c[y*3+2],S=Math.hypot(x,b,R)/Math.max(1,Math.min(u[y],u[E])),_=Math.hypot(h[y*3],h[y*3+1],h[y*3+2]),w=Math.hypot(h[E*3],h[E*3+1],h[E*3+2]),T=(h[y*3]*h[E*3]+h[y*3+1]*h[E*3+1]+h[y*3+2]*h[E*3+2])/(_*w);d[y]=S+Math.acos(Math.min(1,Math.max(-1,T)))*2}let f=y=>{let E=Math.max(1,Math.round(i*o)),x=new Float64Array(o),b=0;for(let R=-E;R<=E;R++)b+=y[(R+o)%o];for(let R=0;R<o;R++)x[R]=b/(2*E+1),b+=y[(R+E+1)%o]-y[(R-E+o)%o];return x},m=f(f(d)),g=0;for(let y=0;y<o;y++)g+=m[y];g/=o;for(let y=0;y<o;y++){let E=t;for(let[x,b,R]of r){let S=y/o,_=(S-x+1)%1,w=(b-x+1)%1;_<=w&&(E=Math.max(E,R))}m[y]=Math.max(m[y],0)+E*g;for(let[x,b,R,S=.02]of s){let _=y/o,w=(_-x+1)%1,T=(b-x+1)%1;if(w>T)continue;let A=Math.min(1,w/S,(T-w)/S),C=A*A*(3-2*A),I=a.some(([P,D])=>{let U=(_-P+1)%1,O=(D-P+1)%1;return U<=O})?Math.sqrt(R):R;m[y]*=1+(I-1)*C}}let v=f(m);this.n=o,this.U=new Float64Array(o+1);for(let y=0;y<o;y++)this.U[y+1]=this.U[y]+v[y];let p=this.U[o];for(let y=0;y<=o;y++)this.U[y]/=p;this.density=v,this.mean=g}toScroll(n){let e=Math.floor(n),t=(n-e)*this.n,i=Math.min(this.n-1,Math.floor(t)),r=t-i;return e+this.U[i]+(this.U[i+1]-this.U[i])*r}toFilm(n){let e=Math.floor(n),t=n-e,i=this.U,r=0,s=this.n;for(;s-r>1;){let o=r+s>>1;i[o]<=t?r=o:s=o}let a=(t-i[r])/Math.max(1e-12,i[r+1]-i[r]);return e+(r+a)/this.n}};function Mw(n,e,{maxTurn:t,maxTravel:i,minDur:r,maxDur:s,turnLimit:a,scale:o,n:l=600}){let c=an,h={pos:[0,0,0],look:[0,0,0],params:{}},u={pos:[0,0,0],look:[0,0,0],params:{}},d=f=>{let m=[f.look[0]-f.pos[0],f.look[1]-f.pos[1],f.look[2]-f.pos[2]],g=Math.hypot(...m)||1;return m.map(v=>v/g)};return(f,m)=>{let g=new Float64Array(l+1),v=new Float64Array(l+1);n.sample(c(e.toFilm(f)),h);let p=d(h),y=h.pos.slice(),E=h.look.slice(),x=h.r;for(let T=1;T<=l;T++){let A=c(e.toFilm(f+(m-f)*T/l));n.sample(A,u);let C=d(u),I=Math.acos(Math.min(1,p[0]*C[0]+p[1]*C[1]+p[2]*C[2])),P=Math.hypot(u.pos[0]-u.look[0]-y[0]+E[0],u.pos[1]-u.look[1]-y[1]+E[1],u.pos[2]-u.look[2]-y[2]+E[2]),D=Math.hypot(u.look[0]-E[0],u.look[1]-E[1],u.look[2]-E[2]),U=(P+.45*D)/Math.max(1,Math.min(x,u.r));v[T]=v[T-1]+I*180/Math.PI,g[T]=g[T-1]+(I*180/Math.PI/t+U/i+1e-5),p=C,y=u.pos.slice(),E=u.look.slice(),x=u.r}let b=g[l],R=0;for(let T=1;T<=l;T++){let A=g[T]-g[T-1];A>0&&(R=Math.max(R,(v[T]-v[T-1])/A))}let S=R*b*1.5/a,_=new Float64Array(l+1),w=0;for(let T=0;T<=l;T++){let A=b*T/l;for(;w<l&&g[w+1]<A;)w++;let C=w<l?(A-g[w])/Math.max(1e-12,g[w+1]-g[w]):0;_[T]=f+(m-f)*Math.min(1,(w+C)/l)}return{dur:Math.max(Math.min(s,Math.max(r,1.8*b)),Math.min(s*1.4,S))*o(c(e.toFilm(f)),c(e.toFilm(m))),map:_,need:Math.max(r,1.8*b)}}}var bw=class{constructor(){this.live=!1,this.moving=!1,this.touch=0,this.pull=0,this.rangeMul=1,this.t=0,this.rest=0,this.s=new Float64Array(10)}spring(n,e,t,i){let r=this.s,s=r[n]-e,a=r[n+1]+t*s,o=Math.exp(-t*i);return r[n+1]=(r[n+1]-t*a*i)*o,r[n]=e+(s+a*i)*o}wave(n,e,t){let i=this.t*6.2832;return(Math.sin(i*n[0]+t)+.5*Math.sin(i*n[1]+t*2.3+1.3)+(n[2]?.25*Math.sin(i*n[2]+t*3.1+4.1):0))*e}aim(n,e,t,i,r,s,a,o,l,c){if(!s||!this.live){this.s.fill(0),this.rest=this.pull=0,this.rangeMul=1;return}let h=Nr,u=this.moving;this.t+=i,this.rest=_n(this.rest,u?0:1,u?h.restOut:h.restIn,i);let d=this.spring(0,r.x,h.pointerRate,i),f=this.spring(2,r.y,h.pointerRate,i),m=this.spring(4,this.touch,h.touchRate,i),g=this.spring(6,u?1:0,u?h.settleIn:h.settleOut,i),v=this.rest,p=v*(l?h.phone:1),y=h.floatRates,E=this.t,x=n.fov*Math.PI/180;this.pull=h.focusPull*this.spring(8,u?1:0,u?h.focusIn:h.focusOut,i),this.rangeMul=1-h.inspectTighten*c,n.position.addScaledVector(a,t*(d*h.pointerX-m*h.touchX+v*h.floatX*(Math.sin(E*y[0])+.3*Math.sin(E*y[1]+2)))).addScaledVector(o,t*(f*h.pointerY+v*h.floatY*Math.sin(E*y[2]+1)+p*h.breath*Math.sin(E*6.2832*h.breathHz+.6*Math.sin(E*.83)))),n.lookAt(e),n.translateZ(t*h.settle*g),n.rotateY(this.wave(h.wanderHz,p*h.wander*x,.4)),n.rotateX(this.wave(h.wanderHz,p*h.wander*x*.8,2.9)),n.rotateZ(this.wave(h.rollHz,p*h.roll,5.2))}},Ma=new bw,Ra=new M(.47,0,-.88).normalize();function hi(n,e,t,i){return i<.45?n+(e-n)*(i/.45):e+(t-e)*((i-.45)/.55)}var ua=(n,e,t,i,r)=>r.setRGB(hi(n[0],e[0],t[0],i),hi(n[1],e[1],t[1],i),hi(n[2],e[2],t[2],i));function am(n,e=new M){let t=ar.degToRad(hi(7,.4,-6,n));return e.set(Ra.x*Math.cos(t),Math.sin(t),Ra.z*Math.cos(t))}var In={sun:{x:Ra.x,y:.1,z:Ra.z},sunCol:{x:1,y:.8,z:.5},params:{x:0,y:.0015,z:6,w:0},mist:{x:0,y:1/80,z:0,w:0}};ht.fog_pars_vertex=`
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif`;ht.fog_vertex=`
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;   // world-space offset from the camera
#endif`;ht.fog_pars_fragment=`
#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	varying vec3 vFogRay;
	uniform vec3 hazeSun;
	uniform vec3 hazeSunCol;
	uniform vec4 hazeParams;
	uniform vec4 hazeMist;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`;ht.fog_fragment=`
#ifdef USE_FOG
	float fogFactor;
	vec3 fogCol = fogColor;
	if ( hazeParams.w > 0.5 ) {
		float fogL = length( vFogRay );
		vec3 fogD = vFogRay / max( fogL, 1e-3 );
		// optical depth of exponential height fog along the ray from the camera to this point
		float fb = hazeParams.y, fdy = fogD.y * fogL * fb;
		float fogOD = hazeParams.x * exp( - max( cameraPosition.y, 0.0 ) * fb ) * fogL * ( abs( fdy ) > 1e-4 ? ( 1.0 - exp( - fdy ) ) / fdy : 1.0 - 0.5 * fdy );
		if ( hazeMist.x > 0.0 ) {
			// a knee-high layer of mist lying on the ground, in soft patches; the same integral
			// written from the two heights the ray runs between, so it can never overflow
			vec3 fogW = cameraPosition + vFogRay;
			float mb = hazeMist.y, my0 = max( cameraPosition.y, 0.0 ) * mb, my1 = max( fogW.y, 0.0 ) * mb, mdy = my1 - my0;
			float mp = 0.62 + 0.38 * sin( fogW.x * 0.0019 + hazeMist.z ) * sin( fogW.z * 0.0023 - hazeMist.z * 0.7 + 1.3 );
			fogOD += hazeMist.x * mp * fogL * ( abs( mdy ) > 1e-3 ? ( exp( - my0 ) - exp( - my1 ) ) / mdy : exp( - my0 ) );
		}
		fogFactor = 1.0 - exp( - fogOD );
		fogCol = mix( fogColor, hazeSunCol, pow( max( dot( fogD, hazeSun ), 0.0 ), hazeParams.z ) );
	} else {
		#ifdef FOG_EXP2
			fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
		#else
			fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
		#endif
	}
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, fogFactor );
#endif`;for(let n of Object.keys(Zn)){let e=Zn[n].uniforms;!e||!e.fogColor||(e.hazeSun={value:In.sun},e.hazeSunCol={value:In.sunCol},e.hazeParams={value:In.params},e.hazeMist={value:In.mist})}function yp(n,e={}){let t=Math.min(1,Math.max(0,n));return e.tod=t,e.sunDir=am(t,e.sunDir||new M),e.sunCol=ua([1,.74,.5],[1,.5,.25],[1,.627,.44],t,e.sunCol||new he),e.sunI=hi(4.6,2.5,1.3,t),e.hemiSky=ua([.66,.76,1],[.56,.6,.86],[.659,.698,.824],t,e.hemiSky||new he),e.hemiGround=ua([.5,.4,.26],[.38,.28,.2],[.29,.227,.17],t,e.hemiGround||new he),e.hemiI=hi(1.05,1.25,1.7,t),e.envI=hi(.62,.58,.85,t),e.fogCol=ua([.5,.56,.68],[.36,.33,.44],[.17,.18,.28],t,e.fogCol||new he),e.hazeSunCol=ua([1.55,1.05,.56],[1.35,.64,.3],[.5,.3,.25],t,e.hazeSunCol||new he),e.hazeDensity=hi(13e-6,2e-5,4e-5,t),e.mist=3e-4*se(.08,.3,t)*(1-.2*se(.6,1,t)),e.hazeFalloff=1/hi(650,550,450,t),e.hazeLobe=hi(9,10,5,t),e.exposure=hi(.74,.86,1,t),e.lights=se(.42,.82,t),e.stars=se(.62,1,t),e.keyCol=ua([1,.9,.78],[1,.88,.78],[1,.94,.88],t,e.keyCol||new he),e.shafts=se(.62,0,t),e.gradeWarm=hi(1,.8,.25,t),e}var om=`
  uniform vec3 sunDir; uniform float tod; uniform float time; uniform float stars; uniform float drift;
  varying vec3 vDir;
  float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float a = 0.5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
  // value noise that repeats every 'per' cells across, so it can wrap right round the horizon
  float vnp(vec2 p, float per){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    float x0 = mod(i.x, per), x1 = mod(i.x + 1., per);
    return mix(mix(h2(vec2(x0, i.y)), h2(vec2(x1, i.y)), f.x), mix(h2(vec2(x0, i.y + 1.)), h2(vec2(x1, i.y + 1.)), f.x), f.y); }
  vec3 tri3(vec3 a, vec3 b, vec3 c, float t){ return t < 0.45 ? mix(a, b, t / 0.45) : mix(b, c, (t - 0.45) / 0.55); }
  float CLOUD;   // cloud cover of the last sky() lookup (stars hide behind it)
  // sky radiance in direction d (linear, HDR). withSun: draw the sun's disc (the visible sky does;
  // the environment map doesn't, because the sun light itself makes the highlights)
  vec3 sky(vec3 d, float withSun){
    float t = clamp(tod, 0., 1.);
    float el = d.y;
    vec3 sh = normalize(vec3(sunDir.x, 0., sunDir.z));
    float s = max(dot(normalize(vec3(d.x, 0., d.z) + vec3(1e-5)), sh), 0.);   // toward the sun's bearing
    float mu = dot(d, sunDir);                                                  // toward the sun itself
    vec3 zen = tri3(vec3(0.15, 0.28, 0.6), vec3(0.085, 0.15, 0.36), vec3(0.035, 0.065, 0.17), t);
    vec3 mid = tri3(vec3(0.34, 0.48, 0.76), vec3(0.2, 0.26, 0.5), vec3(0.10, 0.14, 0.29), t);
    vec3 horA = tri3(vec3(0.82, 0.78, 0.76), vec3(0.62, 0.47, 0.6), vec3(0.40, 0.31, 0.38), t);   // horizon, away from the sun
    vec3 horS = tri3(vec3(1.9, 1.3, 0.72), vec3(2.3, 1.0, 0.4), vec3(0.95, 0.5, 0.3), t);          // horizon, toward it
    vec3 col = mix(mix(horA, horS, pow(s, 3.)), mid, smoothstep(0.0, 0.2, el));
    col = mix(col, zen, smoothstep(0.15, 0.8, el));
    // dusk: a band of green-blue between the afterglow and the deep blue on the sun's side; on the
    // far side the earth's shadow, slate blue along the horizon, under a pink band
    float sc = dot(normalize(vec3(d.x, 0., d.z) + vec3(1e-5)), sh), dusk = smoothstep(0.45, 1., t), eu = max(el, 0.);
    col = mix(col, vec3(0.15, 0.25, 0.29), dusk * s * s * smoothstep(0.03, 0.13, eu) * (1. - smoothstep(0.13, 0.42, eu)) * 0.5);
    float anti = (1. - smoothstep(-0.75, 0.25, sc)) * dusk;
    col = mix(col, vec3(0.12, 0.14, 0.24), anti * (1. - smoothstep(0.0, 0.07, eu)) * 0.75);
    float pk = (eu - 0.1) / 0.05; // squared by hand: pow() of a negative is undefined on some phones
    col += vec3(0.26, 0.11, 0.15) * anti * exp(-pk * pk) * 0.55;
    // the afterglow: warm light low around the sun's bearing
    float glow = pow(s, 4.0) * exp(-max(el, 0.0) * mix(4.5, 7.0, t));
    float band = pow(s, 1.5) * exp(-max(el, 0.0) * 18.0);
    col += tri3(vec3(0.7, 0.45, 0.2), vec3(1.2, 0.48, 0.18), vec3(1.35, 0.62, 0.24), t) * glow
         + tri3(vec3(0.3, 0.18, 0.08), vec3(0.9, 0.34, 0.18), vec3(0.55, 0.2, 0.11), t) * band;
    // the sun: a halo of light scattered in the haze, and the disc while it's above the horizon
    float up = smoothstep(-0.03, 0.01, sunDir.y);
    float m = max(mu, 0.);
    col += tri3(vec3(1.5, 1.0, 0.5), vec3(1.8, 0.75, 0.28), vec3(0.4, 0.16, 0.08), t) * (pow(m, 24.) * 1.1 + pow(m, 6.) * 0.32 + pow(m, 600.) * 5. * up);
    col += tri3(vec3(70., 48., 26.), vec3(55., 22., 7.), vec3(0.), t) * smoothstep(0.99994, 0.99998, mu) * up * smoothstep(-0.006, 0.004, el) * withSun;
    // clouds: a broken layer of soft streaks, lit gold (then pink) on the side toward the sun,
    // with a bright edge where they cross in front of it
    CLOUD = 0.;
    if (el > 0.0) {
      vec2 uv = d.xz / (el + 0.06) * 0.55;
      uv.x *= 0.55;
      float n = fbm(uv * 1.6 + vec2(time * 0.004, 0.)) * 0.75 + fbm(uv * 5.2) * 0.25;
      float cover = smoothstep(0.52, 0.74, n) * smoothstep(0.015, 0.1, el) * (1. - smoothstep(0.35, 0.8, el));
      float lit = pow(s, 2.5) * (0.55 + 0.45 * smoothstep(0.6, 0.85, n));
      vec3 cc = tri3(vec3(0.62, 0.62, 0.7), vec3(0.32, 0.27, 0.38), vec3(0.16, 0.15, 0.22), t);
      cc += tri3(vec3(1.5, 1.05, 0.6), vec3(1.7, 0.62, 0.35), vec3(1.0, 0.5, 0.32), t) * lit * 1.1;
      cc += vec3(0.9, 0.35, 0.3) * pow(s, 1.2) * 0.18 * smoothstep(0.3, 0.8, t);
      cc += tri3(vec3(3.0, 2.1, 1.1), vec3(2.6, 1.1, 0.45), vec3(0.), t) * pow(m, 30.) * (1. - smoothstep(0.62, 0.86, n)) * up * 1.6;
      CLOUD = cover;
      col = mix(col, cc, cover * 0.88);
      // far cloud along the horizon: long thin bars, dark against the glow with their thin edges
      // catching the last light; they wrap right round and drift very slowly
      float per = 14., amp = 0.5, bars = 0.;
      vec2 bp = vec2((atan(d.x, d.z) / 6.2831853 + 0.5) * per + drift * 0.0009, el * 30.);
      for (int i = 0; i < 4; i++) { bars += amp * vnp(bp, per); bp = bp * 2. + vec2(0., 7.3); per *= 2.; amp *= 0.5; }
      bars /= 0.9375;
      float bc = smoothstep(0.5, 0.66, bars) * smoothstep(0.012, 0.045, el) * (1. - smoothstep(0.15, 0.3, el));
      float edge = bc * (1. - bc) * 4.;
      vec3 bcol = tri3(vec3(0.6, 0.58, 0.64), vec3(0.3, 0.25, 0.36), vec3(0.11, 0.11, 0.19), t);
      bcol += tri3(vec3(1.3, 0.95, 0.6), vec3(1.5, 0.6, 0.32), vec3(1.05, 0.42, 0.3), t) * (0.1 + 0.9 * s * s) * (0.25 + 0.75 * edge) * 0.55;
      col = mix(col, bcol, bc * 0.8);
      CLOUD = max(CLOUD, bc);
    }
    // below the horizon: the land (only reflections and the environment see it)
    col = mix(col, tri3(vec3(0.3, 0.27, 0.2), vec3(0.17, 0.13, 0.12), vec3(0.07, 0.065, 0.08), t), 1. - smoothstep(-0.06, 0.0, el));
    return col;
  }
`;function Tw(n=4e4){let e=new Tt({uniforms:{sunDir:{value:am(0)},tod:{value:0},time:{value:0},stars:{value:0},drift:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:om+`
      void main(){
        vec3 d = normalize(vDir);
        vec3 col = sky(d, 1.);
        // the first stars: soft points of mixed brightness, out first on the dark side of the sky and
        // high up, hidden by cloud and by the afterglow
        {
          vec3 sp = d * 260., cell = floor(sp);
          float hs = h(cell);
          if (hs > 0.992 && stars > 0.) {
            vec3 o = (vec3(h(cell + 1.7), h(cell + 5.3), h(cell + 9.1)) - 0.5) * 0.5;
            float pt = 1. - smoothstep(0.03, 0.26, length(fract(sp) - 0.5 - o));
            float mag = (hs - 0.992) / 0.008;
            float sunSide = pow(max(dot(normalize(vec3(d.x, 0., d.z) + vec3(1e-5)), normalize(vec3(sunDir.x, 0., sunDir.z))), 0.), 1.5);
            float seen = smoothstep(0.03, 0.2, d.y) * (1. - 0.9 * sunSide * (1. - smoothstep(0.25, 0.7, d.y))) * (1. - CLOUD);
            col += mix(vec3(0.75, 0.83, 1.0), vec3(1.0, 0.9, 0.78), h(cell + 2.3)) * pt * (0.18 + 1.5 * mag * mag * mag) * stars * seen
                 * (0.75 + 0.25 * sin(drift * 1.1 + hs * 4000.));
          }
        }
        // a thin new moon low in the afterglow, its lit edge toward the sun that has just set and
        // the rest of the disc faintly shown by earthshine
        {
          vec3 M = normalize(vec3(-0.372, 0.108, -0.922));
          float R = 0.0105;
          vec3 mx = normalize(cross(M, vec3(0., 1., 0.))), my = cross(mx, M);
          vec2 q = vec2(dot(d - M, mx), dot(d - M, my)) / R;
          float rr = length(q);
          if (rr < 7.) {
            vec3 sp = sunDir - M * dot(sunDir, M);
            vec2 sv = normalize(vec2(dot(sp, mx), dot(sp, my)));
            float u = dot(q, sv), v = dot(q, vec2(-sv.y, sv.x));
            float limb = 1. - smoothstep(0.94, 1.02, rr);
            float lit = smoothstep(-0.07, 0.07, u - 0.62 * sqrt(max(0., 1. - v * v)));
            float show = smoothstep(0.4, 0.9, tod) * (1. - CLOUD * 0.85);
            col += vec3(0.045, 0.055, 0.085) * limb * show;
            col = mix(col, vec3(1.0, 0.93, 0.8) * 2.6 * (0.8 + 0.2 * vn(q * 2.6 + 4.)), limb * lit * show);
            col += vec3(0.5, 0.46, 0.5) * exp(-rr * rr * 0.12) * 0.05 * show;
          }
        }
        // the evening star, lower and nearer the glow
        {
          vec3 dv = d - normalize(vec3(-0.207, 0.07, -0.976));
          float a2 = dot(dv, dv);
          col += vec3(1.0, 0.95, 0.85) * (exp(-a2 / 1.6e-6) * 3. + exp(-a2 / 6e-5) * 0.12) * smoothstep(0.55, 0.95, tod) * (1. - CLOUD);
        }
        // a jet's trail high enough to still be in sunlight: a short bright line that widens and
        // fades behind it
        {
          vec3 C = normalize(vec3(-0.54, 0.105, -0.835));
          if (dot(d, C) > 0.9) {
            vec3 cx = normalize(cross(C, vec3(0., 1., 0.))), cy = cross(cx, C);
            vec2 q = vec2(dot(d - C, cx), dot(d - C, cy)), dir = vec2(0.94, 0.342);
            float lap = fract(drift / 500. + 0.45);
            float back = lap * 0.3 - 0.12 - dot(q, dir), across = dot(q, vec2(-dir.y, dir.x));
            float w = 0.0007 + max(back, 0.) * 0.02;
            float a = exp(-across * across / (w * w)) * smoothstep(0., 0.003, back) * pow(1. - smoothstep(0., 0.075, back), 1.6) * (0.0007 / w + 0.25);
            col += tri3(vec3(1.2, 1.0, 0.8), vec3(1.5, 0.8, 0.5), vec3(1.5, 0.62, 0.45), tod) * a * 0.8
                 * smoothstep(0.3, 0.75, tod) * smoothstep(0., 0.1, lap) * (1. - smoothstep(0.85, 1., lap)) * (1. - CLOUD);
          }
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,side:un,depthWrite:!1,fog:!1}),t=new ne(new Kt(n,48,24),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var Sw=class{constructor(n,e,t=128){this.renderer=n,this.scene=new to,this.mat=new Tt({uniforms:{sunDir:e.sunDir,tod:e.tod,time:{value:0},stars:{value:0},drift:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:om+"void main(){ gl_FragColor = vec4(sky(normalize(vDir), 0.), 1.0); }",side:un,depthWrite:!1}),this.scene.add(new ne(new Kt(10,48,24),this.mat)),this.cube=new eo(t,{type:pn,generateMipmaps:!1}),this.cubeCam=new Qa(.1,100,this.cube),this.pmrem=new ea(n),this.target=null,this.last=-1}update(n,{force:e=!1,step:t=.012}={}){return!e&&this.target&&Math.abs(n-this.last)<t?this.target.texture:(this.last=n,this.cubeCam.update(this.renderer,this.scene),this.target=this.pmrem.fromCubemap(this.cube.texture,this.target),this.target.texture)}};function Rw(){return new he(.15,.14,.2)}var Aw=class{constructor(n,e){this.sky=n.sky.material.uniforms,this.clock=0;let t=[],i=[],r=[],s=[],a=[],o=[-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],l=(d,f,m,g,v)=>{for(let p=0;p<12;p+=2)t.push(o[p],o[p+1],0),i.push(d.x,d.y,d.z),r.push(f.x,f.y,f.z),s.push(m.x,m.y,m.z),a.push(g,v)},c=new M,h=new M;for(let d of[n.house.lights.front,n.house.lights.back])l(d,c.set(95,105,24),h.set(0,0,0),1,.34);n.house.group.updateMatrixWorld(!0),n.house.group.traverse(d=>{let f=d.material?.uniforms;if(!d.isMesh||!f?.lit||!f.win||f.lit.value<.5)return;let m=new M().setFromMatrixPosition(d.matrixWorld),g=new M().setFromMatrixColumn(d.matrixWorld,2).normalize();g.x*m.x+g.z*m.z<0&&g.negate(),l(m.addScaledVector(g,12),new M().setFromMatrixColumn(d.matrixWorld,0).normalize().multiplyScalar(f.win.value.x*2.1),new M().setFromMatrixColumn(d.matrixWorld,1).normalize().multiplyScalar(f.win.value.y*1.9),0,.11)});let u=new dt;if(u.setAttribute("position",new Ie(t,3)),u.setAttribute("aC",new Ie(i,3)),u.setAttribute("aU",new Ie(r,3)),u.setAttribute("aV",new Ie(s,3)),u.setAttribute("aK",new Ie(a,2)),this.glow=new ne(u,new Tt({uniforms:{lights:{value:0}},vertexShader:`
        attribute vec3 aC, aU, aV; attribute vec2 aK; varying vec2 vQ; varying vec2 vK;
        void main(){
          vQ = position.xy; vK = aK;
          vec3 wp = aC + aU * position.x + aV * position.y;
          if (aK.x > 0.5) {
            // a halo faces the lens and sits a little toward it, clear of the wall behind the lamp
            vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
            wp = aC + normalize(cameraPosition - aC) * aU.z + r * position.x * aU.x + up * (position.y - 0.25) * aU.y;
            // the glow is light scattered in the air between, so it builds with distance; close by
            // the lantern itself is there to look at
            vK.y *= mix(0.3, 1., smoothstep(800., 2200., length(cameraPosition - aC)));
          }
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.);
        }`,fragmentShader:`
        uniform float lights; varying vec2 vQ; varying vec2 vK;
        void main(){
          float r2 = dot(vQ, vQ);
          float a = max(0., exp(-r2 * 4.) - 0.0183);
          gl_FragColor = vec4(vec3(1.0, 0.66, 0.36) * a * vK.y * lights, 1.);
        }`,blending:Hi,transparent:!0,depthWrite:!1,fog:!1})),this.glow.frustumCulled=!1,this.glow.renderOrder=6,n.scene.add(this.glow),this.geese=null,!e.low){let d=[],f=[],m=yt(77);for(let v=0;v<11;v++){let p=v===0?0:v%2?1:-1,y=Math.ceil(v/2),E=p*y*95+(m()-.5)*30,x=-y*120+(m()-.5)*40,b=(m()-.5)*30,R=m()*6.28;for(let S of[-1,1])d.push(E,b,x+34,E,b+S*5,x-6,E,b,x-30),f.push(0,R,0,R,0,R),d.push(E,b+2,x+14,E+S*50,b+2,x-6,E,b+2,x-16),f.push(0,R,1,R,0,R)}let g=new dt;g.setAttribute("position",new Ie(d,3)),g.setAttribute("aFlap",new Ie(f,2)),this.geese=new ne(g,new Tt({uniforms:{at:{value:new M},flap:{value:0},color:{value:new he},opacity:{value:0}},vertexShader:`
          attribute vec2 aFlap; uniform vec3 at; uniform float flap;
          void main(){
            // the skein flies along +x of its own frame, turned to its heading; wing tips beat
            vec3 p = position; p.y += aFlap.x * sin(flap + aFlap.y) * 26.;
            vec3 w = at + vec3(p.z * 0.992 - p.x * 0.125, p.y, -p.z * 0.125 - p.x * 0.992);
            gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
          }`,fragmentShader:"uniform vec3 color; uniform float opacity; void main(){ gl_FragColor = vec4(color, opacity); }",transparent:!0,depthWrite:!1,side:Rt,fog:!1})),this.geese.frustumCulled=!1,this.geese.renderOrder=-5,n.scene.add(this.geese)}}update(n,e){if(this.clock+=n,this.sky.drift.value=this.clock,In.mist.x=e.mist,In.mist.z=this.clock*.012,this.glow.material.uniforms.lights.value=e.lights,Xi.on.value=se(.34,.8,e.tod),Xi.blue.value=se(.72,.96,e.tod),this.glow.visible=e.lights>.01,this.geese){let t=this.geese.material.uniforms,i=(this.clock/150+.42)%1,r=se(.62,.86,e.tod)*se(0,.08,i)*(1-se(.92,1,i));this.geese.visible=r>.01,t.at.value.set(-9e3+16e3*i,1150+150*i,-7e3-2e3*i),t.flap.value=this.clock*9,t.color.value.setRGB(.02,.02,.035).lerp(e.fogCol,.4),t.opacity.value=r*.9}}},ba={keyDir:{value:new M(0,1,0)},keyColor:{value:new he(1,.94,.86)},glowDir:{value:new M(-.28,.2,-1).normalize()},glowColor:{value:new he(1,.6,.42)},ambient:{value:new he(.1,.105,.13)},viewH:{value:900}},Cw=`
  attribute vec3 aT; attribute float aSide; attribute float aRad; attribute float aVar;
  uniform float viewH;
  varying vec3 vT; varying vec3 vW; varying float vSide; varying float vFade; varying float vVar;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.);
    vec3 T = normalize(mat3(modelMatrix) * aT);
    vec3 V = normalize(cameraPosition - wp.xyz);
    vec3 S = cross(T, V); float sl = length(S);
    S = sl > 1e-5 ? S / sl : normalize(cross(T, vec3(0., 1., 0.01)));
    float depth = max(0.05, -(viewMatrix * wp).z);
    float px = 2. * depth / (projectionMatrix[1][1] * viewH);    // world size of one pixel here
    float w = max(aRad, 0.55 * px);
    vFade = aRad / w;
    wp.xyz += S * aSide * w;
    vT = T; vW = wp.xyz; vSide = aSide; vVar = aVar;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,Pw=`
  uniform vec3 keyDir, keyColor, glowDir, glowColor, ambient; uniform float opacity, glint;
  varying vec3 vT; varying vec3 vW; varying float vSide; varying float vFade; varying float vVar;
  float kk(vec3 T, vec3 H){ float d = dot(T, H); return sqrt(max(0., 1. - d * d)); }
  void main(){
    vec3 T = normalize(vT), V = normalize(cameraPosition - vW);
    // a tight glint (only a short stretch of each thread lines up with the light) on a faint sheen
    float hk = kk(T, normalize(keyDir + V)), hg = kk(T, normalize(glowDir + V));
    float spec = pow(hk, 900.) * 2.6 + pow(hk, 60.) * 0.14 + pow(hg, 500.) * 1.2;
    float diff = kk(T, keyDir) * 0.07;
    vec3 col = ambient * 0.9 + keyColor * (diff + spec * glint) * vVar + glowColor * (0.03 + spec * 0.2 * glint) * vVar;
    // soft across the ribbon, so a 1-pixel thread is a smooth line, not a stair-stepped bar
    float across = 1. - smoothstep(0.35, 1., abs(vSide));
    // a glinting thread scatters light well beyond its width, so it shows even when it's far thinner
    // than a pixel; a thread facing away from the light all but disappears, as real silk does
    float a = opacity * across * clamp(vFade * (0.17 + 1.7 * spec * glint), 0., 0.85);
    if (a < 0.003) discard;
    gl_FragColor = vec4(col, a);
  }`;function Iw({opacity:n=.6,glint:e=1}={}){return new Tt({uniforms:{...ba,opacity:{value:n},glint:{value:e}},vertexShader:Cw,fragmentShader:Pw,transparent:!0,depthWrite:!1,side:Rt})}function Bd(n,e={}){let t=0,i=0;for(let g of n)t+=g.pts.length*2,i+=(g.pts.length-1)*6;let r=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),l=new Float32Array(t),c=new Uint32Array(i),h=0,u=0,d=new M;for(let g of n){let v=g.pts.length,p=h;for(let y=0;y<v;y++){let E=g.pts[Math.max(0,y-1)],x=g.pts[Math.min(v-1,y+1)];d.subVectors(x,E).normalize();for(let b of[-1,1])r.set([g.pts[y].x,g.pts[y].y,g.pts[y].z],h*3),s.set([d.x,d.y,d.z],h*3),a[h]=b,o[h]=g.r*(y===0||y===v-1?.6:1),l[h]=g.v??1,h++;if(y<v-1){let b=p+y*2;c.set([b,b+1,b+2,b+1,b+3,b+2],u),u+=6}}}let f=new dt;f.setAttribute("position",new rt(r,3)),f.setAttribute("aT",new rt(s,3)),f.setAttribute("aSide",new rt(a,1)),f.setAttribute("aRad",new rt(o,1)),f.setAttribute("aVar",new rt(l,1)),f.setIndex(new rt(c,1)),f.computeBoundingSphere();let m=new ne(f,Iw(e));if(m.renderOrder=3,m.frustumCulled=!0,e.dew!==0){let g=Dd(1+n.length*7919),v=[];for(let p of n)for(let y=1;y<p.pts.length-1;y++)g()<(e.dew??.03)&&v.push([p.pts[y],Math.max(.025,p.r*(1.4+g()*2.2))]);if(v.length){let p=Math.min(v.length,60),y=new Vt(Hw,Lw,p),E=new Ge;for(let x=0;x<p;x++){let[b,R]=v[x];E.makeScale(R,R*.92,R).setPosition(b.x,b.y-R*.5,b.z),y.setMatrixAt(x,E)}y.userData.noBake=!0,y.computeBoundingSphere(),m.add(y)}}return m}var Hw=new ls(1,0),Lw=new Ee({color:14673642,roughness:.04,metalness:0,envMapIntensity:2.2,emissive:1711394});function Ic(n,e,t,i=14){let r=[],s=n.distanceTo(e);for(let a=0;a<=i;a++){let o=a/i,l=n.clone().lerp(e,o);l.y-=s*t*4*o*(1-o),r.push(l)}return r}function Dw(n,e,t,{count:i=160,seed:r=1,r:s=.006,droop:a=.25}={}){let o=yt(r),l=[],c=new M().crossVectors(e,t).normalize(),h=(u,d)=>{let f=(1-u*u)*(1-d*d)*a*Math.min(e.length(),t.length());return n.clone().addScaledVector(e,u).addScaledVector(t,d).addScaledVector(c,-f).add(new M(0,-f*.5,0))};for(let u=0;u<i;u++){let d=()=>(o()+o()+o())/1.5-1,f=d(),m=d(),g=o()*Math.PI,v=.15+o()*.6,p=Math.max(-1,Math.min(1,f+Math.cos(g)*v)),y=Math.max(-1,Math.min(1,m+Math.sin(g)*v)),E=[],x=(o()-.5)*.5;for(let b=0;b<=10;b++){let R=b/10,S=Math.sin(R*Math.PI)*x;E.push(h(f+(p-f)*R-Math.sin(g)*S,m+(y-m)*R+Math.cos(g)*S))}l.push({pts:E,r:s*(.4+o()*.8),v:.45+o()*.55})}return l}var da=null;function Uw(){if(da)return da;let n=512,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=yt(77);t.lineCap="round";for(let r=0;r<2600;r++){let s=n/2+(i()-.5)*n*.8*Math.sqrt(i()),a=n/2+(i()-.5)*n*.8*Math.sqrt(i()),o=20+i()*90,l=i()*Math.PI*2,c=(i()-.5)*40,h=Math.max(0,1-Math.hypot(s-n/2,a-n/2)/(n*.45));t.strokeStyle=`rgba(225,228,236,${(.02+i()*.07)*h})`,t.lineWidth=.4+i()*.6,t.beginPath(),t.moveTo(s-Math.cos(l)*o/2,a-Math.sin(l)*o/2),t.quadraticCurveTo(s+c,a-c,s+Math.cos(l)*o/2,a+Math.sin(l)*o/2),t.stroke()}return da=new gn(e),da.colorSpace=Ot,da.anisotropy=4,da}function kw(n,e,t,{opacity:i=.32,droop:r=.25}={}){let s=new Yt(2,2,8,8),a=s.attributes.position,o=new M().crossVectors(e,t).normalize(),l=new M;for(let h=0;h<a.count;h++){let u=a.getX(h)/2*2,d=a.getY(h)/2*2,f=(1-u*u)*(1-d*d)*r*Math.min(e.length(),t.length());l.copy(n).addScaledVector(e,u).addScaledVector(t,d).addScaledVector(o,-f),l.y-=f*.5,a.setXYZ(h,l.x,l.y,l.z)}s.computeVertexNormals();let c=new ne(s,new Ee({map:Uw(),transparent:!0,opacity:i,depthWrite:!1,side:Rt,roughness:.8,color:13224914,emissive:789776}));return c.renderOrder=2,c}var Fw=`
  varying vec3 vP; varying vec3 vCam;
  void main() {
    vP = position;
    vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,zw=`
  uniform vec3 room;      // half width, depth, x offset of the room centre from the window centre
  uniform vec2 yr;        // floor and ceiling height relative to the window centre
  uniform vec2 win;       // half size of the opening
  uniform float lit;      // 1 = lamp on, 0 = dark room
  uniform vec3 lamp;      // lamp position in room space
  uniform vec3 wallCol, floorCol, sofaCol, artCol;
  uniform float curtain;  // curtain width as a fraction of the half opening
  uniform float dusk;     // light coming in from outside
  uniform vec3 tv;        // light off a television on the right-hand wall (0 = no set in this room)
  varying vec3 vP; varying vec3 vCam;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  // ray / axis-aligned box, returns entry t (or 1e9) and the entry normal
  float box(vec3 ro, vec3 rd, vec3 lo, vec3 hi, out vec3 n) {
    vec3 inv = 1. / rd;
    vec3 t0 = (lo - ro) * inv, t1 = (hi - ro) * inv;
    vec3 tn = min(t0, t1), tf = max(t0, t1);
    float a = max(max(tn.x, tn.y), tn.z), b = min(min(tf.x, tf.y), tf.z);
    if (b < max(a, 0.) ) return 1e9;
    n = a == tn.x ? vec3(-sign(rd.x), 0., 0.) : a == tn.y ? vec3(0., -sign(rd.y), 0.) : vec3(0., 0., -sign(rd.z));
    return a;
  }

  void main() {
    vec3 ro = vP; ro.x -= room.z;
    vec3 rd = normalize(vP - vCam);
    rd.z = min(rd.z, -1e-3);
    if (abs(rd.x) < 1e-4) rd.x = 1e-4;
    if (abs(rd.y) < 1e-4) rd.y = 1e-4;
    float hw = room.x, D = room.y;

    float tx = ((rd.x > 0. ? hw : -hw) - ro.x) / rd.x;
    float ty = ((rd.y > 0. ? yr.y : yr.x) - ro.y) / rd.y;
    float tz = (-D - ro.z) / rd.z;
    float t = min(min(tx, ty), tz);
    vec3 h = ro + rd * t;
    vec3 n, base;
    int surf;
    if (t == tz) { n = vec3(0., 0., 1.); base = wallCol; surf = 0; }
    else if (t == tx) { n = vec3(-sign(rd.x), 0., 0.); base = wallCol * 0.93; surf = 1; }
    else if (rd.y < 0.) {
      n = vec3(0., 1., 0.); surf = 2;
      vec2 b = vec2(floor(h.x / 13.), floor((h.z + hash(vec2(floor(h.x / 13.), 3.)) * 90.) / 120.));
      base = floorCol * (0.82 + 0.3 * hash(b));
    } else { n = vec3(0., -1., 0.); base = vec3(0.86, 0.84, 0.8); surf = 3; }

    // skirting board along the walls
    if (surf < 2 && h.y < yr.x + 11.) base = vec3(0.88, 0.86, 0.82);
    // a framed picture on the back wall
    if (surf == 0) {
      vec2 q = vec2(h.x - hw * 0.2, h.y - (yr.x + 150.));
      if (abs(q.x) < 34. && abs(q.y) < 24.) base = (abs(q.x) < 29. && abs(q.y) < 19.) ? artCol : vec3(0.08, 0.06, 0.05);
    }

    // sofa against the back wall: seat block and a back cushion
    vec3 sn;
    float ts = box(ro, rd, vec3(-95., yr.x, -D), vec3(85., yr.x + 44., -D + 88.), sn);
    vec3 sn2;
    float ts2 = box(ro, rd, vec3(-95., yr.x, -D), vec3(85., yr.x + 82., -D + 26.), sn2);
    if (ts2 < ts) { ts = ts2; sn = sn2; }
    if (ts < t) { t = ts; h = ro + rd * t; n = sn; base = sofaCol * (0.9 + 0.1 * sin(h.x * 0.25)); surf = 4; }

    // lighting: a warm lamp in the room, a little cool dusk light through the window
    vec3 L = lamp - h; float dl = length(L); L /= dl;
    float diff = max(dot(n, L), 0.) * 0.7 + 0.3;
    float fall = 1. / (1. + dl * dl * 0.000035);
    // soft darkening into the room's corners
    float dX = hw - abs(h.x), dF = h.y - yr.x, dC = yr.y - h.y, dZ = D + h.z;
    if (surf == 1) dX = 1e3; if (surf == 2) dF = 1e3; if (surf == 3) dC = 1e3; if (surf == 0) dZ = 1e3;
    float ao = surf == 4 ? 0.8 : mix(0.5, 1., smoothstep(0., 50., min(min(dX, dF), min(dC, dZ))));
    vec3 warm = vec3(1., 0.64, 0.36);
    vec3 col = base * ao * (lit * warm * 2.3 * diff * fall + dusk * vec3(0.10, 0.11, 0.16) * (0.5 + 0.5 * smoothstep(-D, 0., h.z)));

    // a television on the right-hand wall, facing across the room: its light on everything it
    // faces, and the screen itself when the wall is in view
    if (tv.r + tv.g + tv.b > 0.) {
      vec3 tp = vec3(hw - 4., yr.x + 92., -D * 0.42);
      vec3 TL = tp - h; float td = length(TL); TL /= td;
      float tf = clamp(TL.x * 1.4 + 0.15, 0., 1.) / (1. + td * td * 0.00006);
      col += base * ao * tv * (max(dot(n, TL), 0.) * 0.75 + 0.25) * tf;
      vec2 sq = abs(vec2(h.z - tp.z, h.y - tp.y));
      if (surf == 1 && rd.x > 0. && sq.x < 46. && sq.y < 27.) col = (sq.x < 43. && sq.y < 24.) ? tv * 1.9 : vec3(0.004);
    }

    // the lamp itself: a drum shade, brightest in the middle, on a thin dark stand
    float s = (lamp.z - ro.z) / rd.z;
    if (s > 0. && s < t) {
      vec2 q = (ro + rd * s).xy - lamp.xy;
      float shade = (1. - smoothstep(11., 12.5, abs(q.y))) * (1. - smoothstep(13., 14.5, abs(q.x) + q.y * 0.3));
      float stand = (1. - smoothstep(0.9, 1.7, abs(q.x))) * step(q.y, -12.) * step(-58., q.y);
      col = mix(col, vec3(0.03, 0.022, 0.016), stand);
      col = mix(col, warm * (0.35 + lit * (2.3 - 0.09 * abs(q.x))), shade);
    }

    // curtains just inside the glass, lit from behind
    float tc = (-5. - ro.z) / rd.z;
    vec3 c = ro + rd * tc;
    float cx = abs(c.x + room.z) - win.x * (1. - curtain);
    if (curtain > 0. && cx > 0. && abs(c.y) < win.y + 20.) {
      float fold = 0.72 + 0.28 * sin(c.x * 0.9 + sin(c.y * 0.05) * 0.6);
      vec3 cc = vec3(0.86, 0.8, 0.7) * fold * (lit * warm * 1.25 + dusk * vec3(0.12, 0.12, 0.15));
      col = mix(col, cc, 0.93);
    }

    // the sky in the glass: faint seen square on, strong at a glancing angle, cut off below by
    // the dark line of the trees across the yard
    float day = clamp((dusk - 1.) / 2.2, 0., 1.);
    float az = rd.x / max(-rd.z, 0.08) * 5. + room.z;
    float crowns = 0.05 + 0.05 * sin(az * 1.3) * sin(az * 0.71 + 1.) + 0.018 * sin(az * 4.7);
    vec3 sky = mix(mix(vec3(0.3, 0.23, 0.32), vec3(0.08, 0.1, 0.2), smoothstep(0., 0.5, rd.y)),
                   mix(vec3(0.75, 0.66, 0.6), vec3(0.3, 0.42, 0.66), smoothstep(0., 0.6, rd.y)), day);
    sky = mix(vec3(0.012, 0.014, 0.014), sky, smoothstep(crowns - 0.012, crowns + 0.012, rd.y));
    float f1 = 1. - min(-rd.z, 1.);
    float glance = f1 * f1 * f1;
    col = mix(col, sky, 0.09 + 0.7 * glance);
    gl_FragColor = vec4(col, 1.);
  }`,Ep=[{wall:[.78,.7,.6],floor:[.42,.27,.16],sofa:[.25,.3,.34],art:[.3,.42,.45]},{wall:[.72,.73,.68],floor:[.5,.36,.22],sofa:[.42,.3,.22],art:[.6,.4,.25]},{wall:[.8,.74,.66],floor:[.36,.24,.15],sofa:[.32,.26,.3],art:[.25,.35,.28]}];function Nw({w:n,h:e,sill:t,lit:i,seed:r=1}){let s=Ep[r%Ep.length],a=u=>{let d=Math.sin(r*91.7+u*13.1)*43758.5453;return d-Math.floor(d)},o=-(t+e/2),l=244-t-e/2,c=170+a(1)*70,h=(a(2)-.5)*90;return new Tt({vertexShader:Fw,fragmentShader:zw,uniforms:{room:{value:new M(c,360+a(3)*120,h)},yr:{value:new re(o,l)},win:{value:new re(n/2,e/2)},lit:{value:i?1:.06},lamp:{value:new M((a(4)>.5?1:-1)*(c-45),o+135,-(220+a(5)*100))},wallCol:{value:new he(...s.wall)},floorCol:{value:new he(...s.floor)},sofaCol:{value:new he(...s.sofa)},artCol:{value:new he(...s.art)},curtain:{value:.22+a(6)*.14},dusk:{value:1},tv:{value:new M}}})}var yn=F.x1-F.x0,jt=F.z1-F.z0;function di(n,e,t){let i={};for(let[r,s]of Object.entries(n)){let a=s.clone();a.needsUpdate=!0,a.repeat.set(e,t),i[r]=a}return i}var wp={uniforms:{reveal:{value:0},time:{value:0},color:{value:new he(.85,.05,.07)},intensity:{value:1.1},hover:{value:0},fade:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`
    uniform float reveal, time, intensity, hover, fade; uniform vec3 color; varying vec2 vUv;
    void main(){
      float along = vUv.x;
      float on = 1. - smoothstep(reveal - 0.05, reveal, along);
      float head = (1. - smoothstep(0., 0.04, abs(along - reveal))) * step(0.001, reveal) * (1. - step(0.999, reveal));
      float pulse = smoothstep(0.94, 1., fract(along * 5. - time * 0.25)) * 0.5;
      float a = (on * (0.6 + pulse) + head * 1.2) * fade;
      gl_FragColor = vec4(color * intensity * (1. + hover * 1.2), a);
    }`},_p={uniforms:{reveal:{value:0},time:{value:0},color:{value:new he(.75,.04,.06)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`
    uniform float reveal, time; uniform vec3 color; varying vec2 vUv;
    void main(){
      float fade = (1. - vUv.y) * (1. - vUv.y);
      float a = fade * 0.13 * reveal;
      gl_FragColor = vec4(color, a);
    }`};function xo(n,e){let t=new xn(n,!1,"catmullrom",0),i=Math.max(16,Math.floor(t.getLength()/8)),r=new Mi(t,i,e,5,!1),s=new Tt({...wp,uniforms:or.clone(wp.uniforms),transparent:!0,depthWrite:!1,blending:Hi}),a=new ne(r,s);return a.renderOrder=5,a}function fc(n,e,t,i,r,s){return[[-t/2,-i/2],[t/2,-i/2],[t/2,i/2],[-t/2,i/2],[-t/2,-i/2+.01]].map(([a,o])=>r==="z"?new M(n+a,e+o,s):new M(s,e+o,n+a))}function Bw(n,e,t,i,r=null){let s=[...new Set([-n,n,...i.flatMap(d=>[d[0],d[2]])])].sort((d,f)=>d-f),a=[...new Set([e,t,...i.flatMap(d=>[d[1],d[3]])])].sort((d,f)=>d-f),o=[],l=[],c=(d,f)=>(o.push(d,f,0),o.length/3-1);for(let d=0;d<a.length-1;d++)for(let f=0;f<s.length-1;f++){let m=(s[f]+s[f+1])/2,g=(a[d]+a[d+1])/2;if(i.some(x=>m>x[0]&&m<x[2]&&g>x[1]&&g<x[3]))continue;let v=c(s[f],a[d]),p=c(s[f+1],a[d]),y=c(s[f+1],a[d+1]),E=c(s[f],a[d+1]);l.push(v,p,y,v,y,E)}if(r!==null){let d=s.map(m=>c(m,t)),f=c(0,r);for(let m=0;m<d.length-1;m++)l.push(d[m],d[m+1],f)}let h=new dt;h.setAttribute("position",new Ie(o,3));let u=[];for(let d=0;d<o.length;d+=3)u.push(o[d]/90,(o[d+1]-e)/90);return h.setAttribute("uv",new Ie(u,2)),h.setIndex(l),h.computeVertexNormals(),h}var yo=null;function Ow(){if(yo)return yo;let n=document.createElement("canvas");n.width=128,n.height=128;let e=n.getContext("2d"),t=e.createImageData(128,128);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=.55+.45*(i/127),a=.82+.18*Math.sin(r*.55+Math.sin(i*.05)*.8)*Math.sin(r*.13+1.1),o=((127-i)*128+r)*4,l=Math.round(255*Math.min(1,s*a));t.data[o]=l,t.data[o+1]=l,t.data[o+2]=l,t.data[o+3]=255}return e.putImageData(t,0,0),yo=new gn(n),yo.colorSpace=Ot,yo}var fa=null;function Od(){if(fa)return fa;let n=512,e=256,t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d"),r=yt(404),s=[o=>{let l=Math.pow(.5+.5*Math.cos(Math.PI*2*(o*3.6-.15)),.55);return .3*Math.pow(Math.sin(Math.PI*Math.min(1,o*1.02)),.75)*(.5+.5*l)*(o>.86?1-(o-.86)*2.4:1)},(o,l)=>.25*Math.pow(Math.sin(Math.PI*o),.85)*(1-.3*o)*(l>0&&o<.25?.85:1)*(1+.035*Math.abs(Math.sin(o*95))),null,o=>.075*Math.pow(Math.sin(Math.PI*o),.6)*(1-.35*o)],a=[["#64483a","#3a2a20","#7a5c48"],["#665642","#3f3528","#7c6b55"],["#4f3a2e","#2f231b","#62493a"],["#5c5442","#383328","#706752"]];for(let o=0;o<4;o++){let l=o%2*e,c=Math.floor(o/2)*e,h=l+e/2,u=e*.84,d=c+e*.92,f=d-u,[m,g,v]=a[o],p=new Path2D,y=[];if(o===2){let x=c+e*.54;for(let b=0;b<=240;b++){let R=b/240*Math.PI*2,S=Math.abs((R+Math.PI)%(Math.PI*2)-Math.PI),_=S*5/(Math.PI*2),w=Math.pow(1-2*Math.abs(_-Math.round(_)),1.25),T=e*(.16+.29*w+.022*Math.abs(Math.sin(R*27))*w)*(S>2.75?.6+(Math.PI-S)*1.2:1);y.push([h+Math.sin(R)*T,x-Math.cos(R)*T])}d=x+e*.06,f=x-e*.44}else{for(let x=0;x<=120;x++){let b=x/120;y.push([h+s[o](b,1)*e,d-b*u])}for(let x=120;x>=0;x--){let b=x/120;y.push([h-s[o](b,-1)*e,d-b*u])}}y.forEach(([x,b],R)=>R?p.lineTo(x,b):p.moveTo(x,b)),p.closePath(),i.save(),i.clip(p);let E=i.createLinearGradient(h-e*.3,0,h+e*.3,0);E.addColorStop(0,g),E.addColorStop(.35,m),E.addColorStop(.5,v),E.addColorStop(.65,m),E.addColorStop(1,g),i.fillStyle=E,i.fillRect(l,c,e,e);for(let x=0;x<60;x++)i.fillStyle=`rgba(${r()<.6?"40,24,12":"150,115,70"},${.05+r()*.13})`,i.beginPath(),i.ellipse(l+r()*e,c+r()*e,3+r()*14,2+r()*8,r()*3,0,Math.PI*2),i.fill();for(let x=0;x<1400;x++)i.fillStyle=`rgba(25,14,6,${r()*.14})`,i.fillRect(l+r()*e,c+r()*e,1,1);if(i.strokeStyle="rgba(190,155,105,0.5)",i.lineWidth=o===3?1.4:2.4,i.beginPath(),i.moveTo(h,d),i.lineTo(h,f+4),i.stroke(),i.lineWidth=1,i.strokeStyle="rgba(180,145,95,0.3)",o===2)for(let x of[-2.1,-1.05,0,1.05,2.1])i.beginPath(),i.moveTo(h,d),i.lineTo(h+Math.sin(x)*e*.42,d-Math.cos(x)*e*.42-e*.06),i.stroke();else{let x=o===3?14:9;for(let b=1;b<=x;b++){let R=b/(x+1),S=d-R*u;for(let _ of[-1,1]){let w=s[o](Math.min(1,R+.08),_)*e*.95;i.beginPath(),i.moveTo(h,S),i.quadraticCurveTo(h+_*w*.5,S-w*.25,h+_*w,S-w*.62),i.stroke()}}}if(i.lineWidth=10,i.strokeStyle="rgba(30,17,8,0.4)",i.stroke(p),i.lineWidth=3.5,i.strokeStyle="rgba(25,14,6,0.55)",i.stroke(p),i.restore(),o!==3){i.save(),i.globalCompositeOperation="destination-out";for(let x=0;x<2;x++)i.beginPath(),i.arc(h+(r()-.5)*e*.25,d-u*(.3+r()*.4),1.5+r()*3.5,0,Math.PI*2),i.fill();i.restore()}i.strokeStyle="rgba(55,35,18,1)",i.lineWidth=o===3?2:3.5,i.beginPath(),i.moveTo(h,d-3),i.lineTo(h+1.5,Math.min(c+e-2,d+16)),i.stroke()}return fa=new gn(t),fa.colorSpace=Ot,fa.anisotropy=4,fa}function Vw(n,e,t,i,r,s){let a=[[0,12.4],[0,.4],[.4,0],[9,0],[9.7,.9],[10.3,2.6],[10.5,5.6],[10.1,7.2],[10.5,8.4],[11.6,10.2],[12.3,11.6],[12.5,12.4],[12.1,12.9],[11.6,12.6]],o=.28,l=a.map(([v,p],y)=>{let E=a[Math.max(0,y-1)],x=a[Math.min(a.length-1,y+1)],b=x[0]-E[0],R=x[1]-E[1],S=Math.hypot(b,R)||1;return[v-R/S*o,p+b/S*o]}),c=new An,h=[...a,...l.reverse()];c.moveTo(-e*h[0][0],h[0][1]);for(let[v,p]of h.slice(1))c.lineTo(-e*v,p);c.closePath();let u=new _i(c,{depth:n,bevelEnabled:!1});e<0&&u.scale(1,1,1);let d=new An;d.moveTo(-e*a[0][0],a[0][1]);for(let[v,p]of a.slice(1,12))d.lineTo(-e*v,p);d.closePath();let f=[u];for(let v of[.15,n-.15]){let p=new na(d);p.translate(0,0,v),f.push(p.toNonIndexed())}for(let v of f)for(let p of Object.keys(v.attributes))p!=="position"&&p!=="normal"&&v.deleteAttribute(p);let m=vn(f);m.rotateY(Math.PI/2),m.translate(i,r,s),m.computeVertexNormals();let g=new ne(m,t);return g.castShadow=!0,g}function Gw(n,e,t,i,r=null,s=1.35){let a=[],o=[],l=[],c=u=>{let d=a.length/3;for(let f of u)a.push(...f),o.push(f[0]/90,(f[1]-e)/90);l.push(d,d+1,d+2,d,d+2,d+3)};for(let u=0;;u++){let d=Math.max(e,e-1+15*u),f=e-1+15*(u+1);if(f>(r??t))break;let m=r===null?f<=t?n:-1:f<=t?n:n*(r-f)/(r-t);if(m<=0)continue;let g=[[-Math.min(n,m),Math.min(n,m)]];for(let[v,p,y,E]of i)d<E&&f>p&&(g=g.flatMap(([x,b])=>b<=v||x>=y?[[x,b]]:[[x,Math.min(b,v)],[Math.max(x,y),b]].filter(([R,S])=>S-R>.5)));for(let[v,p]of g){c([[v,d,s],[p,d,s],[p,f,.2],[v,f,.2]]),c([[v,d,0],[p,d,0],[p,d,s],[v,d,s]]);for(let[y,E]of[[v,-1],[p,1]])c(E<0?[[y,d,0],[y,d,s],[y,f,.2],[y,f,0]]:[[y,d,s],[y,d,0],[y,f,0],[y,f,.2]])}}let h=new dt;return h.setAttribute("position",new Ie(a,3)),h.setAttribute("uv",new Ie(o,2)),h.setIndex(l),h.computeVertexNormals(),h}var Xi={map:{value:null},on:{value:0},blue:{value:0}},lm="light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );",Vd=`
vec2 hgWall(vec3 p) {
  vec2 e = abs(p.xz) - vec2(600., 400.);
  return e.y > e.x ? vec2(p.x, -2. - e.x) : vec2(p.z, -2. - e.y);
}
float hgH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float hgN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hgH(i), hgH(i + vec2(1, 0)), f.x), mix(hgH(i + vec2(0, 1)), hgH(i + vec2(1, 1)), f.x), f.y); }`;function Ww(n,e,t){let i=t?128:256,r=t?32:64,s=new Uint16Array(i*r*4*4),a=["front","back","right","left"],o=oa.toHalfFloat,l=(h,u,d)=>ar.smoothstep(d,h,u);a.forEach((h,u)=>{let d=u%2?-1:1,f=n.filter(g=>g[1]===h&&g[2]).map(([g,,,,v=100,p=132])=>[g,F.floor+e+p/2,v/2,p/2,1]),m=h==="front"?sn.x+78:h==="back"?ur.x-78:null;m!==null&&f.push([h==="front"?sn.x:ur.x,F.floor+152,30,35,.3]);for(let g=0;g<r;g++)for(let v=0;v<i;v++){let p=((v+.5)/i-.5)*1240,y=(g+.5)/r*300,E=0,x=0,b=0,R=0;if(m!==null){let _=m-p,w=F.floor+193-y,T=_*_+w*w+676,A=Math.sqrt(T),C=66e3/(T+1800)*(1-.8*l(.55,.85,-w/A));E+=C*_/A,x+=C*w/A,b+=C*26/A,R+=74e3/(T+18e3)}for(let[_,w,T,A,C]of f){let I=_-p,P=w-y,D=Math.hypot(Math.max(Math.abs(I)-T,0),Math.max(Math.abs(P)-A,0)),U=3.4*C*Math.exp(-D/28),O=Math.hypot(I,P)+1;E+=U*.6*I/O,x+=U*.6*P/O,b+=U*.8,R+=1.6*C*Math.exp(-D/78)*(1+.9*l(0,A+40,P))}let S=((u*r+g)*i+v)*4;s[S]=o(u<2?E:b*d),s[S+1]=o(x),s[S+2]=o(u<2?b*d:E),s[S+3]=o(R)}});let c=new Pr(s,i,r*4,Rn,pn);return c.magFilter=c.minFilter=Un,c.needsUpdate=!0,c}function dd(n,{lamp:e=1,sky:t=1}={}){let i=n.onBeforeCompile;n.userData.houseGlow=!0,n.onBeforeCompile=(s,a)=>{i?.call(n,s,a),s.uniforms.hgMap=Xi.map,s.uniforms.hgOn=Xi.on,s.uniforms.hgBlue=Xi.blue,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D hgMap; uniform float hgOn, hgBlue;
float hgShade = 0.;   // how deep in the shadow under a board this point is
${Vd}
vec4 hgRead(vec3 p) {
  vec2 e = abs(p.xz) - vec2(600., 400.);
  bool lng = e.y > e.x;
  float strip = lng ? (p.z > 0. ? 0. : 1.) : (p.x > 0. ? 2. : 3.);
  vec4 g = texture2D(hgMap, vec2((lng ? p.x : p.z) / 1240. + 0.5, (strip + clamp(p.y / 300., 0.02, 0.98)) * 0.25));
  return g * (1. - smoothstep(9., 26., max(e.x, e.y)));
}`).replace("#include <lights_pars_begin>",()=>ht.lights_pars_begin.replace(lm,o=>`${o}
		if ( pointLight.distance > 500. ) light.color = vec3( 0. );`)).replace("#include <lights_physical_pars_fragment>",()=>ht.lights_physical_pars_fragment.replace(/void RE_Direct_Physical\([^{]*\{/,o=>`${o}
	if ( directLight.color.g <= 0. ) return;`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #ifdef USE_FOG
        { vec3 n = inverseTransformDirection(normal, viewMatrix);
          vec4 g = hgRead(cameraPosition + vFogRay);
          float above = clamp(0.3 + g.y / (length(g.xyz) + 1e-3), 0., 1.);
          float e = max(dot(g.xyz, n), 0.) * (1. - 0.9 * hgShade * above) + g.w * (1. - 0.6 * hgShade);
          reflectedLight.directDiffuse += material.diffuseColor * RECIPROCAL_PI * e * hgOn * ${e.toFixed(2)} * mix(vec3(1., 0.44, 0.16), vec3(1., 0.61, 0.31), hgOn);
          reflectedLight.indirectDiffuse += material.diffuseColor * RECIPROCAL_PI * hgBlue * ${(t*2.6).toFixed(2)} * vec3(0.64, 0.72, 0.92) * (0.75 + 0.5 * n.y) * (1. - 0.8 * hgShade); }
        #endif`)};let r=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${r}|hg${e}${t}`,n}function qw(n){let e=n.onBeforeCompile;n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_FOG
        { vec3 p = cameraPosition + vFogRay;
          vec2 wl = hgWall(p);
          float al = wl.x, c = (p.y - 45.5) / 15.;
          float w = max(fwidth(c), 1e-3), wa = max(fwidth(al), 1e-3), f = fract(c), id = floor(c);
          float a = c - w * 0.5, b = c + w * 0.5, st = floor(b) - floor(a), fa = fract(a), fb = fract(b);
          float under = step(inverseTransformDirection(normalize(vNormal), viewMatrix).y, -0.5);
          float cov = clamp(0.085 * (st + exp((fb - 1.) / 0.085) - exp((fa - 1.) / 0.085)) / w, 0., 1.);
          float lip = clamp(0.035 * (st + exp(-fa / 0.035) - exp(-fb / 0.035)) / w, 0., 1.) * (1. - under);
          float seg = al / 366. + hgH(vec2(id, 3.));
          diffuseColor.rgb *= 1. + (hgH(vec2(id + 7., floor(seg))) - 0.5) * 0.24 * (1. - smoothstep(0.35, 1., w));
          float joint = (1. - smoothstep(0.1, 0.16 + wa, (0.5 - abs(fract(seg) - 0.5)) * 366.)) * min(1., 0.35 / wa);
          diffuseColor.rgb *= 1. - 0.5 * joint;
          float near = 1. - smoothstep(0.03, 0.09, w);
          if (near > 0.) {
            float nail = 1. - smoothstep(0.24, 0.36 + wa, length(vec2((fract(al / 40.6) - 0.5) * 40.6, f * 15. - 2.6)));
            float brush = hgN(vec2(al * 0.5, p.y * 6.)) * 0.6 + hgN(vec2(al * 1.9, p.y * 17.)) * 0.4;
            diffuseColor.rgb *= 1. + near * ((brush - 0.5) * 0.36 - 0.3 * nail);
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.195, 0.185), (1. - smoothstep(0.3, 0.4 + wa, abs(wl.y))) * min(1., 0.6 / wa));
          hgShade = max(cov, under);
          diffuseColor.rgb *= (1. - 0.62 * cov) * (1. + 0.34 * lip) * (1. - 0.6 * under); }
        #endif`)};let t=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${t}|lap`,n}function Xw(n){return n.onBeforeCompile=e=>{e.uniforms.hgOn=Xi.on,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float hgOn; float gapLeak = 0.;${Vd}`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_FOG
        { vec3 p = cameraPosition + vFogRay;
          float al = hgWall(p).x, wy = fwidth(p.y);
          float top = 42.4 + 0.3 * hgN(vec2(al * 0.16, 1.)) + 1.5 * max(hgN(vec2(al * 0.33, 3.)) - 0.62, 0.) + 0.16 * hgN(vec2(al * 2.1, 5.));
          float edge = 1. - smoothstep(top - 0.08, top + 0.08 + wy, p.y);
          float grit = 0.75 + 0.5 * hgN(vec2(al, p.y) * 4.);
          vec3 ledge = vec3(0.1, 0.088, 0.074) * grit * exp(-max(p.y - top, 0.) * 2.6);
          float board = smoothstep(43.9, 44.1, p.y) * (1. - smoothstep(44.9, 45.6, p.y));
          ledge += vec3(0.02, 0.013, 0.008) * board * (0.4 + 1.2 * hgN(vec2(al * 0.3, p.y * 9.)));
          diffuseColor.rgb = mix(ledge, vec3(0.14, 0.122, 0.098) * grit, edge);
          if (p.z < 0.) {
            vec2 q = vec2(al - 174.2 + 0.9 * (hgN(vec2(p.y * 2.3, 2.)) - 0.5), p.y - 44.1);
            gapLeak = (exp(-q.x * q.x * 0.55 - q.y * q.y * 6.) + 0.22 * exp(-q.x * q.x * 0.05 - q.y * q.y * 0.9)) * (1. - edge) * hgOn;
          } }
        #endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1., 0.56, 0.24) * gapLeak;`)},n.customProgramCacheKey=()=>"sillgap",n}function Yw(n){return n.onBeforeCompile=e=>{e.uniforms.hgBlue=Xi.blue,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float hgBlue;${Vd}`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_FOG
        { vec3 p = cameraPosition + vFogRay;
          float up = (450. - abs(p.z)) * 1.0846, c = up / 14.3, w = max(fwidth(c), 1e-3), id = floor(c);
          float a = c - w * 0.5, b = c + w * 0.5, st = floor(b) - floor(a), fa = fract(a), fb = fract(b);
          float cov = clamp(0.13 * (st + exp((fb - 1.) / 0.13) - exp((fa - 1.) / 0.13)) / w, 0., 1.);
          float u = (p.x + hgH(vec2(id, 1.)) * 97.) / 21., wu = max(fwidth(u), 1e-3), cell = floor(u), fu = fract(u);
          float cut = 0.35 + 0.4 * hgH(vec2(cell, id));
          float tab = 1. - smoothstep(cut - wu, cut + wu, fu);
          float shade = mix(0.62 + 0.2 * hgH(vec2(cell + 3., id)), 0.86 + 0.5 * hgH(vec2(cell, id + 9.)), tab);
          shade = mix(0.93, shade, 1. - smoothstep(0.45, 1.3, max(w, wu)));
          float drift = hgN(vec2(p.x, up) / 74.) * 0.6 + hgN(vec2(p.x, up) / 29. + 4.) * 0.4;
          vec3 grit = mix(vec3(1.), min(sampledDiffuseColor.rgb / max(texture2D(map, vMapUv, 12.).rgb, vec3(0.01)), vec3(2.5)), 0.4);
          diffuseColor.rgb = vec3(0.054, 0.053, 0.055) * grit * shade * (0.84 + 0.32 * drift) * (1. - 0.6 * cov)
            * mix(vec3(1.05, 1., 0.94), vec3(0.95, 1., 1.06), hgH(vec2(cell + 11., id))); }
        #endif`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #ifdef USE_FOG
        { float glance = 1. - clamp(abs(dot(normal, geometryViewDir)), 0., 1.);
          float ridge = exp(-abs(cameraPosition.z + vFogRay.z) / 42.);
          reflectedLight.indirectDiffuse += material.diffuseColor * RECIPROCAL_PI * hgBlue * (vec3(1., 1.18, 1.66) + vec3(1.7, 1.4, 1.7) * (glance * glance * glance + 0.6 * ridge)); }
        #endif`)},n.customProgramCacheKey=()=>"shingles",n}function $w(n){let e=new Set;n.traverse(t=>{for(let i of Array.isArray(t.material)?t.material:[t.material]){if(!i?.isMeshStandardMaterial||i.userData.houseGlow||e.has(i))continue;e.add(i);let r=i.onBeforeCompile,s=i.customProgramCacheKey?.()||"";i.onBeforeCompile=(a,o)=>{r?.call(i,a,o),a.fragmentShader=a.fragmentShader.replace("#include <lights_pars_begin>",()=>ht.lights_pars_begin.replace(lm,l=>`${l}
		if ( pointLight.distance > 500. ) {
			float d2 = lightDistance * lightDistance;
			light.color *= d2 / ( d2 + ( pointLight.distance > 700. ? 1800. : 16000. ) );
			if ( pointLight.distance < 1200. ) light.color *= 1. - 0.75 * smoothstep( 0.5, 0.85, - dot( viewMatrix[ 1 ].xyz, light.direction ) );
		}`))},i.customProgramCacheKey=()=>`${s}|lamps`}})}function Zw(n){let e=n.onBeforeCompile;n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.uniforms.hgOn=Xi.on,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float hgOn;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        { vec3 p = vec3(vCfW.x - (vCfW.z > 0. ? ${sn.x.toFixed(1)} : ${ur.x.toFixed(1)}), vCfW.y, abs(vCfW.z));
          if (p.z > 404. && abs(p.x) < 180.) {
            float k = (p.z - 402.) / (p.z - 318.);
            vec2 q = vec2(p.x * (1. - k), mix(p.y, 285., k) - 197.);
            float soft = 2. + 0.018 * (p.z - 402.);
            vec2 m = 1. - smoothstep(vec2(30., 35.) - soft, vec2(30., 35.) + soft, abs(q));
            float bars = max(1. - smoothstep(0.4, 1. + soft, abs(abs(q.x) - 10.)), 1. - smoothstep(0.4, 1. + soft, abs(q.y)));
            reflectedLight.directDiffuse += material.diffuseColor * RECIPROCAL_PI * hgOn * vec3(1., 0.62, 0.32) * 1.5 * m.x * m.y * (1. - 0.6 * bars);
          } }`)};let t=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${t}|panes`,n}function Kw(n){let e=new An;for(let[i,[r,s]]of[[1.1,.02],[1.6,.02],[1.84,-.78],[1.7,-.86],[1.46,-.12],[1.1,-.12]].entries())i?e.lineTo(-r,s):e.moveTo(-r,s);e.closePath();let t=new _i(e,{depth:n,bevelEnabled:!1});return t.rotateY(Math.PI/2),t.translate(-n/2,0,0),t}function Jw(n,e){let t=F.z0-3.5,i=e+4.4,r=It.x0-9,s=[146,110,74,38,2,-34,-70,-106,-142],a=[[r,-2,t-1.6],[r-.4,24,t-1.8],[r+.2,e-3,t-1.6],[r+1.6,i-1.2,t-.5],[r+5,i,t]];for(let c of s.slice().reverse())a.push([c,i,t],[c+18,i-.35,t]);a.push([178.4,i+.1,t-.1],[180.6,i+.4,t-.2],[181.3,i+.6,t+1],[181.4,i+.6,t+3]);let o=new xn(a.map(c=>new M(...c)),!1,"centripetal"),l=(c,h,u,d)=>{let f=new ne(c,n);return f.position.set(h,u,d),f};return[l(new Mi(o,190,.33,6),0,0,0),l(new Pt(.62,.8,.5,12).rotateX(-Math.PI/2),181.4,i+.6,t+.5),...s.map(c=>l(En(.9,1.5,.8,.25,1),c,i+.2,t+.1))]}var Mp=null;function jw(n){let e=new wt,t=(u,d,f,m)=>{let g=new ne(u,n);return g.position.set(d,f,m),e.add(g),g},i=(u,d,f)=>{let m=new M(...u),g=new M(...d),v=t(new vt(f,f,m.distanceTo(g)+f*.6),0,0,0);v.position.copy(m).lerp(g,.5),v.lookAt(g)},r=10,s=5.6,a=4.2,o=6,l=-10;t(En(9,21,1.4,.6),0,2,.7),t(new Mi(new xn([new M(0,6,1),new M(0,12.5,3),new M(0,16.4,7),new M(0,15.4,r),new M(0,12.5,r)]),16,.65,6),0,0,0),t(new Pt(3,10.6,4.6,4,1).rotateY(Math.PI/4),0,o+2.7,r),t(new Pt(1,3.6,2.4,4,1).rotateY(Math.PI/4),0,o+6,r);for(let[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let f=u===d?-u:u,m=u===d?d:-d;i([u*a,l,r+d*a],[u*s,o,r+d*s],.95),i([u*a,l,r+d*a],[f*a,l,r+m*a],1.1),i([u*s,o,r+d*s],[f*s,o,r+m*s],1)}t(new Pt(.5,1.3,1.6,8),0,l-.9,r),t(En(3.4,7.2,1.3,.5),-16.5,-87,.9),Mp||=new Tt({uniforms:{lights:Xi.on},vertexShader:`
    varying vec3 vP; varying vec3 vCam;
    void main(){
      vP = position; vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,fragmentShader:`
    uniform float lights; varying vec3 vP; varying vec3 vCam;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      vec3 warm = mix(vec3(1., 0.42, 0.14), vec3(1., 0.6, 0.3), lights);
      float on = 0.12 + 0.88 * lights;
      if (vP.y < -40.) { gl_FragColor = vec4(vec3(1., 0.93, 0.82) * on, 1.); return; }
      vec3 rd = normalize(vP - vCam);
      vec2 q = abs(vP.x) > abs(vP.z) ? vP.zy : vP.xy;
      // seeds: small bubbles in the glass that bend what is behind them
      vec2 cell = floor(q * 0.9), b = fract(q * 0.9) - 0.5 - (vec2(h(cell), h(cell + 7.)) - 0.5) * 0.5;
      float seed = (1. - smoothstep(0.06, 0.24, length(b))) * step(0.55, h(cell + 3.));
      rd += vec3(b.x, b.y, b.x) * seed * 0.6;
      rd += step(abs(rd), vec3(1e-3)) * 2e-3;
      // how near this line of sight passes the bulb
      vec3 c = vP + rd * max(-dot(vP.xz, rd.xz) / max(dot(rd.xz, rd.xz), 1e-4), 0.);
      float d = length(vec2(length(c.xz), max(abs(c.y + 0.6) - 1.9, 0.)));
      float bulb = 1. - smoothstep(0.7, 2.1, d);
      // what it meets at the far side of the lantern: a post, the lit wall, or the evening
      vec3 t = (sign(rd) * vec3(4.7, 9., 4.7) - vP) / rd;
      vec3 far = vP + rd * max(min(t.x, min(t.y, t.z)), 0.);
      float post = smoothstep(3.7, 4.2, abs(far.x)) * smoothstep(3.7, 4.2, abs(far.z));
      float wall = 1. - smoothstep(-4.6, -3.6, far.z);
      float lum = (0.1 + 0.2 * wall) * (1. - 0.8 * post) + 0.62 * exp(-d * 0.36) + seed * 0.08;
      lum *= 1. - 0.35 * smoothstep(3.2, 5.2, abs(q.x));
      vec3 col = warm * lum + vec3(1., 0.76, 0.48) * bulb * 1.9;
      float f = 1. - min(abs(dot(normalize(vP - vCam), abs(vP.x) > abs(vP.z) ? vec3(1., 0., 0.) : vec3(0., 0., 1.))), 1.);
      gl_FragColor = vec4(col * on + vec3(0.05, 0.055, 0.08) * (0.3 + f * f), 1.);
    }`});let c=new Xl(.7,1.25,18).translate(-16.5,-84.5,1.62-r),h=new ne(vn([new Pt(s*Math.SQRT2,a*Math.SQRT2,o-l,4,1).rotateY(Math.PI/4).translate(0,(o+l)/2+2,0),c]),Mp);return h.position.set(0,-2,r),e.add(h),e}function Qw(n){let e=new wt;e.name="house";let t=n.texSize,i=Rd(t,17,[.5,.49,.47]),r={found:pr("concrete"),siding:pr("siding"),roof:pr("roof"),concrete:pr("concrete")},s={},a=$=>s[$]||=dd(Mo(ld(r.found?sm(Qp(new Ee({...ui({...r.found,size:[110,110]},{w:$,h:F.floor}),color:13223357,normalScale:new re(.8,.8)}),i.normalMap,{scale:110/12,strength:.45}),{mean:[.1469,.1271,.0992],scale:6.1}):new Ee({...di(i,$/36,F.floor/36),roughness:.95,normalScale:new re(.45,.45)}),{splash:[0,14],dust:[.3,.26,.21],amount:.15,streaks:0,damp:.18}),{broom:null,ties:!0,wall:!0,contrast:.55,lift:1.05,stain:.12,key:"found"}),{lamp:.9,sky:.35}),o=tp(t,41,[.2,.205,.215],6),l=dd(new Ee({color:14276303,roughness:.55}),{lamp:.5,sky:.22}),c=tp(512,53,[.85,.84,.8],24),h=CE(t,11),u=new Ee({color:3879467,roughness:.34,metalness:.25,envMapIntensity:1.5,side:Rt});for(let[$,xe,_e,Ne]of[[yn,0,F.z1,0],[yn,0,F.z0,Math.PI],[jt,F.x1,0,Math.PI/2],[jt,F.x0,0,-Math.PI/2]]){let Ke=new ne(new Yt($,F.floor),a($));Ke.position.set(xe,F.floor/2,_e),Ke.rotation.y=Ne,Ke.receiveShadow=!0,e.add(Ke)}let d=new ne(new vt(yn,2,jt),a(yn));d.position.y=F.floor-1,e.add(d);let f=[[-420,"front",!0,3],[-200,"front",!0,5],[400,"front",!1,11,150,132],[-330,"back",!0,7],[30,"back",!1,13],[160,"left",!1,17],[-120,"right",!0,9]],m=92,g=2.2,v=1.5,p=F.floor+v,y=F.soffit-p,E=p+y/2,x=$=>F.ridge-Math.abs($)*F.pitch,b=dd(qw(ld(r.siding?new Ee({...ui(r.siding,{perUnit:90}),color:3816513,normalScale:new re(.38,.38)}):new Ee({...di(o,1,1),roughness:.74,normalScale:new re(.5,.5)}),{splash:[F.floor,F.floor+45],dust:[.2,.17,.13],amount:.2,streaks:.12})),{lamp:2.2,sky:2}),R=new Ee({color:1710877,roughness:.7}),S=Xw(new Ee({color:16777215,roughness:1})),_={front:{len:yn+2*g,x:0,z:F.z1+g,ry:0,local:$=>$,gable:!1},back:{len:yn+2*g,x:0,z:F.z0-g,ry:Math.PI,local:$=>-$,gable:!1},left:{len:jt+2*g,x:F.x0-g,z:0,ry:-Math.PI/2,local:$=>$,gable:!0},right:{len:jt+2*g,x:F.x1+g,z:0,ry:Math.PI/2,local:$=>-$,gable:!0}};for(let[$,xe]of Object.entries(_)){let _e=xe.len/2,Ne=f.filter(Et=>Et[1]===$).map(([Et,,,,bt=100,Ct=132])=>{let ct=xe.local(Et),H=F.floor+m;return[ct-bt/2,H,ct+bt/2,H+Ct]}),Ke=Bw(_e,p,x(jt/2+g),Ne,xe.gable?F.ridge:null),Ue=new ne(Ke,b);Ue.position.set(xe.x,0,xe.z),Ue.rotation.y=xe.ry,Ue.castShadow=Ue.receiveShadow=!0,e.add(Ue);{let Et=[[sn.x,"front"],[ur.x,"back"]].filter(([,Ct])=>Ct===$).map(([Ct])=>{let ct=xe.local(Ct);return[ct-58,0,ct+58,F.floor+218]}),bt=new ne(Gw(_e,p,x(jt/2+g),[...Ne,...Et],xe.gable?F.ridge:null),b);bt.position.copy(Ue.position),bt.rotation.y=xe.ry,bt.castShadow=bt.receiveShadow=!0,e.add(bt)}let Ae=xe.x,Ze=xe.z,et=xe.ry,st=xe.len,tt=new ne(new vt(st,1.2,g),R);tt.position.set(0,F.floor+v+.6,-g/2-.2),tt.applyMatrix4(new Ge().makeRotationY(et)),tt.position.add(new M(Ae,0,Ze)),e.add(tt);let ut=new ne(new Yt(st,v+3.2),S);ut.position.set(0,F.floor+v/2-1.5,-g+.25),ut.applyMatrix4(new Ge().makeRotationY(et)),ut.position.add(new M(Ae,0,Ze)),e.add(ut);let Ye=new ne(Kw(st+2.6),u);Ye.position.copy(new M(Ae,p,Ze)),Ye.rotation.y=et,e.add(Ye)}for(let[$,xe]of[[F.x0,F.z0],[F.x1,F.z0],[F.x0,F.z1],[F.x1,F.z1]]){let _e=new ne(new vt(11,y,11),l);_e.position.set($+Math.sign($)*3.5,E,xe+Math.sign(xe)*3.5),_e.castShadow=!0,e.add(_e)}let w=new Ee({color:1118481,roughness:.8});for(let $ of[1,-1]){let xe=new ne(new vt(4,50,40),l);xe.position.set($*(yn/2+3),F.wallTop+70,0),e.add(xe);let _e=new ne(new Yt(32,42),w);_e.position.set($*(yn/2+5.1),F.wallTop+70,0),_e.rotation.y=$*Math.PI/2,e.add(_e)}{let $=jt/2-8,xe=new An;xe.moveTo(-$,1),xe.lineTo($,1),xe.lineTo($,x($)-8),xe.lineTo(0,F.ridge-8),xe.lineTo(-$,x($)-8),xe.closePath();let _e=new _i(xe,{depth:yn-16,bevelEnabled:!1});_e.rotateY(Math.PI/2),_e.translate(F.x0+8,0,0);let Ne=new Ei({color:328708});e.add(new ne(_e,Ne))}let T=35,A=F.x0-T,C=F.x1+T,I=Math.hypot(jt/2+F.overhang,F.ridge-F.eaveY),P=Yw(new Ee({...r.roof?ui(r.roof,{perUnit:140}):di(h,1,1),roughness:r.roof?1:.92,normalScale:new re(.35,.35),side:Rt})),D=new Ee({...di(c,(C-A)/90,F.overhang/90),roughness:.75,side:Rt}),U=new Ee({color:2894633,roughness:.8});for(let $ of[1,-1]){let xe=$*(jt/2+F.overhang),_e=new dt;_e.setAttribute("position",new Ie([A,F.eaveY,xe,C,F.eaveY,xe,C,F.ridge,0,A,F.ridge,0],3));let Ne=(C-A)/140,Ke=I/140;_e.setAttribute("uv",new Ie([0,0,Ne,0,Ne,Ke,0,Ke],2)),_e.setIndex($>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]),_e.computeVertexNormals();let Ue=new ne(_e,P);Ue.castShadow=Ue.receiveShadow=!0,e.add(Ue);let Ae=new ne(new vt(C-A,20,3),l);Ae.position.set(0,F.eaveY-8,xe),Ae.castShadow=!0,e.add(Ae);let Ze=new ne(new Yt(C-A+3,F.overhang),D);Ze.rotation.x=Math.PI/2,Ze.position.set(0,F.soffit,$*(jt/2+F.overhang/2)),Ze.receiveShadow=!0,e.add(Ze);let et=new ne(new Yt(C-A-40,6),U);et.rotation.x=Math.PI/2,et.position.set(0,F.soffit-.2,$*(jt/2+F.overhang*.62)),e.add(et);let st=new ne(new vt(yn+6,14,2.5),l);st.position.set(0,F.soffit-7,$*(jt/2+g+1)),e.add(st);{let tt=C-A,ut=F.eaveY-13.6,Ye=xe+$*1.6;e.add(Vw(tt,$,u,A,ut,Ye));for(let Et=A+25;Et<C-10;Et+=60){let bt=new ne(new vt(1.2,.35,12.2),u);bt.position.set(Et,ut+11.9,Ye+$*6.1),e.add(bt)}}}for(let $ of[1,-1])for(let xe of[1,-1]){let _e=new M($*(yn/2+T),F.eaveY-8,xe*(jt/2+F.overhang)),Ne=new M($*(yn/2+T),F.ridge-8,0),Ke=_e.distanceTo(Ne),Ue=new ne(new vt(3,20,Ke),l);Ue.position.copy(_e).lerp(Ne,.5),Ue.lookAt(Ne),e.add(Ue)}for(let $ of[1,-1])for(let xe of[1,-1]){let _e=jt/2+g,Ne=new M($*(yn/2+g),F.ridge-_e*F.pitch,xe*_e),Ke=new M($*(yn/2+g),F.ridge,0),Ue=new ne(new vt(7,14,Ne.distanceTo(Ke)+6),l);Ue.position.copy(Ne).lerp(Ke,.5),Ue.lookAt(Ke),Ue.translateY(-7.3),e.add(Ue)}{let $=new Ee({...di(c,1,1),roughness:.75,side:Rt});for(let xe of[1,-1])for(let _e of[1,-1]){let Ne=xe*(yn/2+g),Ke=xe*(yn/2+T-1.5),Ue=_e*(jt/2+F.overhang),Ae=st=>F.ridge-Math.abs(st)*F.pitch-1.2,Ze=new dt;Ze.setAttribute("position",new Ie([Ne,Ae(Ue),Ue,Ke,Ae(Ue),Ue,Ke,Ae(0),0,Ne,Ae(0),0],3));let et=Math.hypot(jt/2+F.overhang,(jt/2+F.overhang)*F.pitch);Ze.setAttribute("uv",new Ie([0,0,(Ke-Ne)/90,0,(Ke-Ne)/90,et/90,0,et/90],2)),Ze.setIndex([0,1,2,0,2,3]),Ze.computeVertexNormals(),e.add(new ne(Ze,$))}}let O=new Ee({color:14276303,roughness:.55,side:Rt});for(let $ of[1,-1])for(let xe of[1,-1]){let _e=$*(yn/2+T),Ne=xe*(jt/2),Ke=xe*(jt/2+F.overhang+1.5),Ue=new dt;Ue.setAttribute("position",new Ie([_e,F.soffit-.5,Ne,_e,F.soffit-.5,Ke,_e,F.eaveY,Ke,_e,F.ridge-Math.abs(Ne)*F.pitch,Ne],3)),Ue.setIndex([0,1,2,0,2,3]),Ue.computeVertexNormals(),e.add(new ne(Ue,O))}let z=new ne(new vt(C-A,6,30),r.roof?new Ee({...ui(r.roof,{w:C-A,h:30}),color:8026748}):new Ee({...di(h,(C-A)/140,.2),roughness:.92}));z.position.set(0,F.ridge-1.5,0),z.scale.set(1,.5,.6),e.add(z);{let $=Math.atan(F.pitch),xe=Aa(new Ee({color:4144959,roughness:.95}),{scale:1.6,bump:.25,tone:.5,key:"ridgecap"}),_e=ct=>{let H=En(15,.7,31,.3,1);return H.translate(0,0,ct*8.2),H.rotateX(ct*$),H},Ne=vn([_e(1),_e(-1)]),Ke=C-A,Ue=Math.ceil(Ke/13.5),Ae=new Vt(Ne,xe,Ue),Ze=new Ge,et=new _t,st=new Bt,tt=new he,ut=yt(91);Ne.rotateY(Math.PI/2);for(let ct=0;ct<Ue;ct++)st.set((ut()-.5)*.01,0,-.045+(ut()-.5)*.012),Ze.compose(new M(A+7+ct*13.5,F.ridge+.9,0),et.setFromEuler(st),new M(1,1,1)),Ae.setMatrixAt(ct,Ze),Ae.setColorAt(ct,tt.setScalar(.85+ut()*.3));Ae.castShadow=!0,Ae.receiveShadow=!0,e.add(Ae);let Ye=new Ee({color:3879467,roughness:.4,metalness:.3}),Et=new Ee({color:1907997,roughness:.95});for(let ct of[1,-1]){let H=ct*(jt/2+F.overhang),G=new ne(new vt(Ke+2,2.2,.5),Ye);G.position.set(0,F.eaveY-.9,H+ct*.4),e.add(G);let Y=new ne(new vt(Ke,1.1,3.2),Et);Y.position.set(0,F.eaveY+.35,H-ct*1.2),e.add(Y);for(let Z of[A,C]){let q=new M(Z,F.eaveY+.3,H),we=new M(Z,F.ridge+.3,0),De=new ne(new vt(2.4,1.2,q.distanceTo(we)),Et);De.position.copy(q).lerp(we,.5),De.lookAt(we),De.translateX(Math.sign(Z)*-.6),e.add(De)}}let bt=(ct,H)=>new M(ct,F.ridge-Math.abs(H)*F.pitch,H),Ct=new Ee({color:2368548,roughness:.55,metalness:.35});for(let[ct,H]of[[-190,-95],[-60,-95],[240,95]]){let G=new wt,Y=new ne(En(46,1.2,46,.4),Ct),Z=new ne(En(30,13,26,2),Ct);Z.position.set(0,6.5,-4),Z.rotation.x=-.32,G.add(Y,Z),G.position.copy(bt(ct,H)),G.rotation.set(Math.sign(H)*$,H>0?0:Math.PI,0,"YXZ"),G.traverse(q=>q.isMesh&&(q.castShadow=!0)),e.add(G)}{let ct=bt(130,-150),H=new ne(new Pt(6.5,9,4,16),new Ee({color:1316371,roughness:.8})),G=new ne(new Pt(4.4,4.4,28,16),new Ee({color:3355441,roughness:.6}));H.position.copy(ct).add(new M(0,1.5,0)),G.position.copy(ct).add(new M(0,12,0)),G.castShadow=!0,e.add(H,G)}}let W={w:7,d:5,top:246,outletY:272},J=Mo(new Ee({color:7896177,roughness:.92}),{broom:null,stain:.2,key:"splash"});for(let[$,xe]of XE){let _e=Math.sign(xe),Ne=xe+_e*(g+W.d/2+.6),Ke=_e*(jt/2+F.overhang+7.5),Ue=W.top-16,Ae=new ne(En(W.w,Ue,W.d,.9),u);Ae.position.set($,16+Ue/2,Ne),Ae.castShadow=!0,e.add(Ae);for(let ut of[-1.9,1.9]){let Ye=new ne(new vt(.45,Ue,.35),u);Ye.position.set($+ut,16+Ue/2,Ne+_e*(W.d/2+.1)),e.add(Ye)}for(let ut of[55,135,215]){let Ye=new ne(new vt(W.w+.8,1.8,W.d+.8),u);Ye.position.set($,ut,Ne),e.add(Ye);for(let Et of[-1,1]){let bt=new ne(new vt(2.4,1.8,.5),u);bt.position.set($+Et*(W.w/2+1.4),ut,xe+_e*(g+.3)),e.add(bt)}}let Ze=new M($,W.top-2,Ne),et=new M($,W.outletY,Ke),st=new ne(En(W.w,W.d,Ze.distanceTo(et)+W.d,.9),u);st.position.copy(Ze).lerp(et,.5),st.lookAt(et),st.castShadow=!0,e.add(st);let tt=new ne(En(W.w,F.eaveY-9-W.outletY+2,W.d,.9),u);tt.position.set($,(W.outletY+F.eaveY-9)/2,Ke),e.add(tt);{let ut=new xn([new M($,18,Ne),new M($,12.5,Ne+_e*.6),new M($,8.6,Ne+_e*5),new M($,7.6,Ne+_e*11)]);for(let H=0;H<8;H++){let G=ut.getPointAt(H/8),Y=ut.getPointAt((H+1)/8),Z=new ne(En(W.w,G.distanceTo(Y)+.9,W.d,.9),u);Z.position.copy(G).lerp(Y,.5),Z.quaternion.setFromUnitVectors(new M(0,1,0),Y.clone().sub(G).normalize()),e.add(Z)}let Ye=new ne(En(W.w,26,W.d,.9),u);Ye.rotation.x=Math.PI/2-_e*.05,Ye.position.set($,7,Ne+_e*23),Ye.castShadow=!0,e.add(Ye);let Et=new An;Et.moveTo(-13,0),Et.lineTo(13,0),Et.lineTo(13,4.2),Et.lineTo(9.5,4.2),Et.quadraticCurveTo(0,-.6,-9.5,4.2),Et.lineTo(-13,4.2),Et.closePath();let bt=new _i(Et,{depth:52,bevelEnabled:!0,bevelThickness:.5,bevelSize:.5,bevelSegments:2,curveSegments:8}),Ct=bt.attributes.position;for(let H=0;H<Ct.count;H++){let G=Ct.getZ(H),Y=Ct.getY(H);Y>1&&Ct.setY(H,Y-G/52*1.6)}bt.computeVertexNormals();let ct=new ne(bt,J);ct.rotation.y=_e>0?0:Math.PI,ct.position.set($,.2,xe+_e*30),ct.castShadow=ct.receiveShadow=!0,e.add(ct)}}let ee=[],fe=null,ve=new Ee({color:1776670,roughness:.5}),K=new Cn({color:0,transparent:!0,opacity:.2,roughness:.04,clearcoat:1,envMapIntensity:1.1,depthWrite:!1}),le=new Cn({color:329482,transparent:!0,opacity:.55,roughness:.04,clearcoat:1,envMapIntensity:1.5,depthWrite:!1}),Re=new Ee({color:1118481,transparent:!0,opacity:.32,roughness:.8,depthWrite:!1}),ue=new Ee({color:9211020,metalness:.6,roughness:.5}),be=new Ee({color:15523532,roughness:.9,emissive:new he(1,.78,.55),emissiveIntensity:.32,side:Rt}),Fe=new Ee({color:11908533,roughness:.9,side:Rt}),Pe=($,xe,_e,Ne,Ke,Ue=100,Ae=132)=>{let Ze=new wt,et=F.floor+m+Ae/2,st=new ne(new Yt(Ue,Ae),Nw({w:Ue,h:Ae,sill:m,lit:Ne,seed:Ke}));st.position.z=-7,Ze.add(st),Ke===11&&(fe=st.material.uniforms.tv);let tt=(Y,Z,q,we,De,$e,Je=l,mt=!1)=>{let gt=new ne(En(Y,Z,q,Math.min(.45,Y/3,Z/3,q/3),1),Je);return gt.position.set(we,De,$e),gt.castShadow=mt,Ze.add(gt),gt},ut=Ue/2,Ye=Ae/2;for(let[Y,Z,q,we]of[[Ue,1.4,0,Ye-.7],[Ue,1.4,0,-Ye+.7],[1.4,Ae,ut-.7,0],[1.4,Ae,-ut+.7,0]])tt(Y,Z,7,q,we,-3.6);let Et=(Y,Z,q,we,De)=>{let $e=Ue-2.8;tt(4.6,Z,2.6,-$e/2+2.3,Y,q,ve),tt(4.6,Z,2.6,$e/2-2.3,Y,q,ve),tt($e,De,2.6,0,Y-Z/2+De/2,q,ve),tt($e,4.2,2.6,0,Y+Z/2-2.1,q,ve);let Je=$e-9.2,mt=Z-De-4.2,gt=Y-Z/2+De+mt/2;for(let Ht of[-Je/6,Je/6])tt(1.5,mt,1.3,Ht,gt,q+.4,ve);tt(Je,1.5,1.3,0,gt,q+.4,ve);let Qe=new ne(new Yt(Je,mt),we);Qe.position.set(0,gt,q-.2),Qe.renderOrder=2,Ze.add(Qe)};Et(Ye/2-.4,Ye-.6,-1.9,Ne?K:le,3.2),Et(-Ye/2+.4,Ye-.6,-4.6,Ne?K:le,6.4);{let Y=new ne(new Yt(Ue-3.4,Ye-1.2),Re);Y.position.set(0,-Ye/2+.2,-.75),Y.renderOrder=3,Ze.add(Y);for(let[Z,q,we,De]of[[Ue-3,1,0,-.4],[Ue-3,1,0,-Ye+.9],[1,Ye-1,ut-2,-Ye/2+.2],[1,Ye-1,-ut+2,-Ye/2+.2]])tt(Z,q,.8,we,De,-.75,ue)}for(let Y of[-1,1]){let Z=Ue*.2,q=new Yt(Z,Ae-8,14,1),we=q.attributes.position;for(let $e=0;$e<we.count;$e++){let Je=we.getX($e);we.setZ($e,Math.sin(Je/Z*Math.PI*5+Y)*1.1)}q.computeVertexNormals();let De=new ne(q,Ne?be:Fe);De.position.set(Y*(ut-Z/2-1.5),1,-6.4),Ze.add(De)}for(let[Y,Z,q,we]of[[9,Ae+20,Ue/2+4.5,-1],[9,Ae+20,-Ue/2-4.5,-1]])tt(Y,Z,3,q,we,1.2,l,!0);tt(Ue+22,12,3.2,0,Ae/2+6,1.3,l,!0),tt(Ue+26,2.2,5.2,0,Ae/2+13,2.2,l,!0),tt(Ue+26,1,5.6,0,Ae/2+14.4,2.3,l),tt(Ue+12,7,2.2,0,-Ae/2-16,.9,l);let bt=tt(Ue+24,3.6,8,0,-Ae/2-10.8,3.4,l,!0);bt.rotation.x=.08;let Ct=g+.5;_e==="front"&&Ze.position.set($,et,F.z1+Ct),_e==="back"&&(Ze.position.set($,et,F.z0-Ct),Ze.rotation.y=Math.PI),_e==="left"&&(Ze.position.set(F.x0-Ct,et,xe),Ze.rotation.y=-Math.PI/2),_e==="right"&&(Ze.position.set(F.x1+Ct,et,xe),Ze.rotation.y=Math.PI/2),e.add(Ze);let ct=Ue+30,H=Ae+32,G=Ct+6;return _e==="front"&&ee.push(fc($,et,ct,H,"z",F.z1+G)),_e==="back"&&ee.push(fc($,et,ct,H,"z",F.z0-G)),_e==="left"&&ee.push(fc(xe,et,ct,H,"x",F.x0-G)),_e==="right"&&ee.push(fc(xe,et,ct,H,"x",F.x1+G)),Ze};for(let[$,xe,_e,Ne,Ke,Ue]of f){let Ae=xe==="left"||xe==="right";Pe(Ae?0:$,Ae?$:0,xe,_e,Ne,Ke,Ue)}let it=new Ee({color:1315860,roughness:.42,metalness:.5,envMapIntensity:1.6}),ce=new Ee({color:11901798,metalness:.85,roughness:.36}),ye=new Ee({color:12162907,metalness:.9,roughness:.3}),N=new Ee({color:9211020,metalness:.7,roughness:.45}),Se=new Ee({color:8487039,roughness:.9}),me=new Cn({color:1708040,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.03,emissive:new he(1,.7,.42),emissiveIntensity:.42,emissiveMap:Ow(),envMapIntensity:1.4}),Oe=($,xe,_e)=>{let Ne=new wt,Ke=92,Ue=205,Ae=new ne(new vt(Ke,Ue,5),new Ee({color:_e,roughness:.45}));Ae.position.y=Ue/2,Ne.add(Ae);{let st=new Ee({color:new he(_e).multiplyScalar(.55),roughness:.55}),tt=new Ee({color:new he(_e).multiplyScalar(1.12),roughness:.42}),ut=new Ee({color:_e,roughness:.45}),Ye=(bt,Ct,ct,H,G)=>{let Y=new ne(bt,Ct);return Y.position.set(ct,H,G),Ne.add(Y),Y};for(let bt of[-21,21])Ye(new vt(31,78,.6),st,bt,58,2.5),Ye(new vt(25,72,1.6),tt,bt,58,2.7),Ye(new vt(19,66,2.2),ut,bt,58,2.7);Ye(new vt(66,76,.8),st,0,152,2.5),Ye(new vt(60,70,.5),me,0,152,2.9);for(let bt of[-10,10])Ye(new vt(1.8,70,1.6),ut,bt,152,3);Ye(new vt(60,1.8,1.6),ut,0,152,3),Ye(new Pt(3.6,3.6,.8,16).rotateX(Math.PI/2),ce,Ke/2-12,98,2.9),Ye(new Pt(2.6,2.6,1.6,16).rotateX(Math.PI/2),ce,Ke/2-12,116,3.2);let Et=xe==="back"?4.5:15;Ye(new vt(Ke+12,2.4,9),N,0,1.2,2),Ye(new vt(Ke+22,Et,9.4),Se,0,-Et/2,2).receiveShadow=!0}for(let[st,tt,ut,Ye]of[[Ke+22,11,0,Ue+5.5],[11,Ue+11,Ke/2+5.5,Ue/2],[11,Ue+11,-Ke/2-5.5,Ue/2]]){let Et=new ne(new vt(st,tt,4),l);Et.position.set(ut,Ye,1.5),Et.castShadow=!0,Ne.add(Et)}let Ze=new ne(new Kt(3,12,8),ye);Ze.position.set(Ke/2-12,98,5),Ne.add(Ze);{let st=jw(it);st.position.set(Ke/2+32,Ue-10,.5),Ne.add(st)}Ne.position.set($,F.floor,xe==="front"?F.z1+g+.5:F.z0-g-.5),xe==="back"&&(Ne.rotation.y=Math.PI),e.add(Ne);let et=xe==="front"?F.z1+10:F.z0-10;return ee.push([new M($-Ke/2-14,F.floor-2,et),new M($-Ke/2-14,F.floor+Ue+14,et),new M($+Ke/2+14,F.floor+Ue+14,et),new M($+Ke/2+14,F.floor-2,et)]),new M(xe==="front"?$+Ke/2+32:$-Ke/2-32,F.floor+Ue-10,xe==="front"?F.z1+30:F.z0-30)},ke=Oe(sn.x,"front",4853010),ot=Oe(ur.x,"back",2763566),Ve=Rd(512,25,[.46,.45,.43]),k=r.concrete?new Ee({...ui(r.concrete,{w:180,h:120}),color:15262940}):new Ee({...di(Ve,2,1.2),roughness:.92}),L=($,xe)=>r.concrete?Mo(new Ee({...ui(r.concrete,{w:$,h:xe}),color:15262940}),{broom:"x",key:"stoop"}):k,j=ms(sn.x-90,sn.x+90,F.z1,F.z1+120,F.floor-15,L(180,120),1.1);j.castShadow=!0,e.add(j);let pe=ms(sn.x-90,sn.x+90,F.z1+119.5,F.z1+154.5,(F.floor-15)/2,L(180,35),1.1);e.add(pe);for(let[$,xe,_e]of[[F.floor-4.5,36,18],[(F.floor-4)*.5+2,34,53]]){let Ne=r.concrete?ld(Mo(new Ee({...ui(r.concrete,{w:128,h:xe}),color:15262940}),{broom:"x",lift:1.4,key:"step"}),{splash:[0,10],dust:[.3,.26,.21],amount:.12,streaks:0,damp:.12}):k,Ke=ms(ur.x-64,ur.x+64,F.z0-_e-xe/2,F.z0-_e+xe/2,$,Ne,1.1);Ke.castShadow=!0,Ke.userData.noBake=!0,e.add(Ke)}{let $=Aa(new Ee({color:7623224,roughness:1}),{scale:9,bump:.05,tone:.55,key:"coir"}),xe=new Ee({color:3484191,roughness:1}),_e=new ne(En(74,1.3,26,.5),xe),Ne=new ne(En(68,1.4,21,.4),$);_e.position.set(ur.x,F.floor-4.5+.6,F.z0-17),Ne.position.set(ur.x,F.floor-4.5+.7,F.z0-17),_e.receiveShadow=Ne.receiveShadow=!0,e.add(_e,Ne)}let ge=-220,de=new wt,je=new ne(new vt(76,72,76),new Ee({color:9211794,roughness:.45,metalness:.35}));je.position.y=40,de.add(je);let Be=new ne(new Pt(30,30,2,24),new Ee({color:1710618,roughness:.6}));Be.position.y=77,de.add(Be);let qe=new ne(new vt(90,5,90),k);qe.position.y=2.5,de.add(qe),de.position.set(F.x1+90,0,ge),de.traverse($=>{$.isMesh&&($.castShadow=!0,$.receiveShadow=!0)}),e.add(de);let X=new Ee({color:1381653,roughness:.7}),B=new ne(new Mi(new xn([new M(F.x1+50,30,ge+20),new M(F.x1+20,32,ge+20),new M(F.x1+6,70,ge+20),new M(F.x1+3,78,ge+20)]),30,1.6,6),X);e.add(B),e.add(...Jw(X,p));let Q=new ne(new Pt(1.5,1.5,8,8),new Ee({color:9071162,metalness:.8,roughness:.35}));Q.rotation.z=Math.PI/2,Q.position.set(F.x1+6,60,120),e.add(Q);{let $=F.x1+g+1.6,xe=168,_e=[[F.x1+10.5,60,120],[F.x1+12,57,122],[$+3,48,131],[$+2.6,50,143]];for(let tt=0;tt<=60;tt++){let ut=-2.25+tt/60*(Math.PI*9+2.25),Ye=tt/12,Et=23+2.2*Math.sin(Ye*2.3),bt=18+1.6*Math.sin(Ye*1.7+1);_e.push([$+2.4+Ye*1.5+.5*Math.sin(ut*.5),103.3-(Et+1.2)*(1-Math.sin(ut)),xe+bt*Math.cos(ut)])}_e.push([$+10.3,62,xe-18.6],[$+10,46,xe-18],[$+9,33,xe-17.4]);let Ne=new xn(_e.map(tt=>new M(...tt)),!1,"centripetal"),Ke=new ne(new Mi(Ne,n.low?150:300,1.15,n.low?5:7),new Ee({color:1915174,roughness:.62})),Ue=new Ee({color:11901798,metalness:.85,roughness:.4}),Ae=new ne(new Pt(1.5,1.05,9,10),Ue),Ze=new ne(new Pt(1.6,1.6,2.6,10),Ue),et=new ne(En(4,3,13,.8),ve),st=new ne(En(4,6,2,.8),ve);Ae.position.set($+8.7,28,xe-17.2),Ae.rotation.z=-.07,Ze.rotation.z=Math.PI/2,Ze.position.set(F.x1+10.6,60,120),et.position.set($+5.5,100.5,xe),et.rotation.y=Math.PI/2,st.position.set($+11.5,102.5,xe),Ke.castShadow=Ke.receiveShadow=!0,e.add(Ke,Ae,Ze,et,st)}let ie=7,Me=1.2,ae=[new M(F.x0-ie,Me,F.z1+ie),new M(F.x1+ie,Me,F.z1+ie),new M(F.x1+ie,Me,F.z0-ie),new M(F.x0-ie,Me,F.z0-ie),new M(F.x0-ie,Me,F.z1+ie-.1)],Te=$=>[new M(A+10,F.soffit-1,$*(jt/2+F.overhang-6)),new M(C-10,F.soffit-1,$*(jt/2+F.overhang-6))],ze=[new M(F.x1+8,64,ge+10),new M(F.x1+8,92,ge+10),new M(F.x1+8,92,ge+30),new M(F.x1+8,64,ge+30),new M(F.x1+8,64,ge+10.1)],lt={foundation:[xo(ae,1.8)],openings:ee.map($=>xo($,.9)),eaves:[xo(Te(1),1.1),xo(Te(-1),1.1)],utility:[xo(ze,1.4)]};for(let $ of Object.values(lt))for(let xe of $)e.add(xe);let V=[[F.x0-ie,F.z1+ie],[F.x1+ie,F.z1+ie],[F.x1+ie,F.z0-ie],[F.x0-ie,F.z0-ie]],He=90,oe=[[F.x0-ie-He,F.z1+ie+He],[F.x1+ie+He,F.z1+ie+He],[F.x1+ie+He,F.z0-ie-He],[F.x0-ie-He,F.z0-ie-He]],te=[],Le=[],Ce=[];for(let $=0;$<4;$++){let xe=($+1)%4,_e=te.length/3;for(let[Ne,Ke]of[[V[$],0],[V[xe],0],[oe[xe],1],[oe[$],1]])te.push(Ne[0],5.5,Ne[1]),Le.push(0,Ke);Ce.push(_e,_e+2,_e+1,_e,_e+3,_e+2)}let Xe=new dt;Xe.setAttribute("position",new Ie(te,3)),Xe.setAttribute("uv",new Ie(Le,2)),Xe.setIndex(Ce);let xt=new ne(Xe,new Tt({..._p,uniforms:or.clone(_p.uniforms),transparent:!0,depthWrite:!1,blending:Hi,side:Rt}));xt.renderOrder=4,e.add(xt);let ft=[{id:"foundation",pos:new M(F.x1+8,6,F.z1+8),normal:new M(1,0,1).normalize(),group:"foundation"},{id:"door",pos:new M(sn.x,F.floor+215,F.z1+12),normal:new M(0,0,1),group:"openings"},{id:"window",pos:new M(-200,F.floor+92+132+20,F.z1+10),normal:new M(0,0,1),group:"openings"},{id:"eaves",pos:new M(-420,F.soffit-2,F.z1+F.overhang-6),normal:new M(0,-.3,1).normalize(),group:"eaves"},{id:"utility",pos:new M(F.x1+10,92,ge+20),normal:new M(1,0,0),group:"utility"}];return $w(e),Xi.map.value=Ww(f,m,n.low),{group:e,traces:lt,band:xt,hotspots:ft,lights:{front:ke,back:ot},tv:fe}}var e_={edgeZ:-2290,farZ:-5e4,x0:-8e4,x1:8e4,water:-9};function t_(){let n=document.createElement("canvas");n.width=512,n.height=128;let e=n.getContext("2d"),t=yt(5);e.lineCap="round";for(let r=0;r<230;r++){let s=t()*512,a=128*(.45+t()*.52),o=(t()-.5)*60,l=.55+t()*.45;e.strokeStyle=`rgb(${Math.round(60*l+t()*25)},${Math.round(150*l)},${Math.round(40*l)})`,e.lineWidth=1.2+t()*1.8,e.beginPath(),e.moveTo(s,128),e.quadraticCurveTo(s+o*.3,128-a*.6,s+o,128-a),e.stroke()}let i=new gn(n);return i.colorSpace=Ot,i.wrapS=Li,i.anisotropy=4,i}function n_(){let n=document.createElement("canvas");n.width=64,n.height=4;let e=n.getContext("2d"),t=e.createImageData(64,4);for(let r=0;r<64;r++){let s=Math.cos(r/64*Math.PI*2*4)*.6;for(let a=0;a<4;a++){let o=(a*64+r)*4;t.data[o]=128+s*127,t.data[o+1]=128,t.data[o+2]=255,t.data[o+3]=255}}e.putImageData(t,0,0);let i=new gn(n);return i.wrapS=i.wrapT=Li,i}function Cd(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=yt(9);e.fillStyle="#8a8276",e.fillRect(0,0,256,256);for(let r=0;r<2600;r++){let s=90+t()*110,a=.8+t()*2.6;e.fillStyle=`rgb(${s+12},${s+6},${s-6})`,e.beginPath(),e.ellipse(t()*256,t()*256,a,a*(.6+t()*.4),t()*3,0,Math.PI*2),e.fill()}for(let r=0;r<900;r++)e.fillStyle=`rgba(30,26,20,${.2+t()*.3})`,e.fillRect(t()*256,t()*256,1.5,1.5);let i=new gn(n);return i.colorSpace=Ot,i.wrapS=i.wrapT=Li,i.anisotropy=4,i}var bp=[[-4200,260,4e3,.4],[-9e3,520,6500,2.1],[-16e3,900,9e3,4],[-26e3,1300,13e3,1.2],[-4e4,1800,17e3,2.7]],fd=(n,e)=>n[0]+n[1]*Math.sin(e/n[2]+n[3]);function i_(n){let e=new Ee({color:16777215,roughness:.06,metalness:0});return e.onBeforeCompile=t=>{t.uniforms.time=n,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vFW = (modelMatrix * vec4(transformed, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFW; uniform float time;
        float fh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fh(i), fh(i + vec2(1, 0)), f.x), mix(fh(i + vec2(0, 1)), fh(i + vec2(1, 1)), f.x), f.y); }
        float CANOPY;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          // rows of rice run north-south (across the view from the yard), 30 cm apart; the band of
          // plants on each row widens with distance as the leaves hide the water between them
          vec3 V = normalize(cameraPosition - vFW);
          float rowU = vFW.z / 60.;
          float fw = fwidth(rowU);
          float cover = 0.3 + 0.45 * pow(1. - abs(V.y), 16.);
          float row = smoothstep(cover + fw, cover - fw, abs(fract(rowU) - 0.5) * 2.);
          row = mix(row, cover, smoothstep(0.15, 0.6, fw));
          float patchy = fn(vFW.xz / 900.) * 0.6 + fn(vFW.xz / 230.) * 0.4;
          CANOPY = clamp(row * (0.8 + 0.3 * patchy), 0., 1.);
          vec3 water = vec3(0.03, 0.028, 0.022);
          vec3 leaf = mix(vec3(0.16, 0.34, 0.07), vec3(0.3, 0.42, 0.1), patchy);
          diffuseColor.rgb = mix(water, leaf, CANOPY);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.05, 0.8, CANOPY);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // wind ripples on the open water (none where the plants are)
          vec2 p = vFW.xz;
          float e = 6.;
          float h0 = fn(p / 70. + vec2(time * 0.05, time * 0.03)) + 0.5 * fn(p / 23. - vec2(time * 0.08, 0.));
          float hx = fn((p + vec2(e, 0.)) / 70. + vec2(time * 0.05, time * 0.03)) + 0.5 * fn((p + vec2(e, 0.)) / 23. - vec2(time * 0.08, 0.));
          float hz = fn((p + vec2(0., e)) / 70. + vec2(time * 0.05, time * 0.03)) + 0.5 * fn((p + vec2(0., e)) / 23. - vec2(time * 0.08, 0.));
          vec3 nW = normalize(vec3(-(hx - h0) * 0.12, 1., -(hz - h0) * 0.12));
          nW = normalize(mix(nW, vec3(0., 1., 0.), CANOPY));
          normal = normalize((viewMatrix * vec4(nW, 0.)).xyz);
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          // the young leaves glow where the low sun shines through them
          vec3 V = normalize(cameraPosition - vFW);
          totalEmissiveRadiance += diffuseColor.rgb * hazeSunCol * CANOPY * pow(max(dot(-V, hazeSun), 0.), 5.) * 0.35;
        }`)},e.customProgramCacheKey=()=>"ricefield",e}function r_(n){let e=new Ee({alphaTest:.45,side:Rt,roughness:.8,...n});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        { vec4 lp = vec4(transformed, 1.);
          #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
          #endif
          vLW = (modelMatrix * lp).xyz; }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLW;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * hazeSunCol * pow(max(dot(normalize(vLW - cameraPosition), hazeSun), 0.), 4.) * 0.55;`)},e.customProgramCacheKey=()=>"leafy"+(n.map?"M":""),e}function Tp(n){return vn(n.map(([e,t])=>{let i=new he(t),r=e.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)i.toArray(s,a*3);return e.setAttribute("color",new rt(s,3))}))}function s_(n){let e=new wt;e.name="delta";let t=yt(404),i={value:0},r=e_,s=new Ge,a=new _t,o=new Bt,l=new M,c=new M,h=Cd();h.repeat.set(16e4/220,260/220);let u=new ne(new Yt(16e4,260,64,1),new Ee({map:h,roughness:.95}));u.rotation.x=-Math.PI/2,u.position.set(0,.6,-2090),u.receiveShadow=!0,e.add(u);let d=new ne(new Yt(16e4,90,64,1),new Ee({color:3885602,roughness:1}));d.rotation.x=-Math.PI/2+Math.atan2(-r.water,70),d.position.set(0,r.water/2,-2255),e.add(d);let f=new ne(new Yt(r.x1-r.x0,r.edgeZ-r.farZ,64,20),i_(i));f.rotation.x=-Math.PI/2,f.position.set((r.x0+r.x1)/2,r.water,(r.edgeZ+r.farZ)/2),e.add(f);let m=r_({map:t_(),color:12109722}),g=new Yt(400,62);g.translate(0,31,0);let v=[];for(let S=r.edgeZ-25;S>r.edgeZ-1500;S-=60)for(let _=-9e3;_<9e3;_+=400)Math.abs(_-3540)<380||t()<.04||t()<Math.max(0,(Math.abs(_-600)-5e3)/4e3)||t()<Math.max(0,(r.edgeZ-1100-S)/400)||v.push([_+(t()-.5)*80,S+(t()-.5)*6,.8+t()*.35,(t()-.5)*.06]);let p=Math.max(.5,n.density),y=new Vt(g,m,v.length),E=0;for(let[S,_,w,T]of v)t()>p||Math.abs(_-fd(bp[0],S))<90||(o.set(0,T,0),a.setFromEuler(o),y.setMatrixAt(E++,s.compose(l.set(S,r.water,_),a,c.set(1,w,1))));y.count=E,e.add(y);{let S=[[-170,-3],[-75,30],[0,44],[75,30],[170,-3]],_=[],w=[],T=[],A=520;for(let I of bp){let P=_.length/3;for(let D=0;D<=A;D++){let U=r.x0+(r.x1-r.x0)*(D/A),O=fd(I,U),z=-((fd(I,U+10)-O)/10),W=1,J=Math.hypot(z,W);for(let[ee,fe]of S){_.push(U+z/J*ee,r.water+fe,O+W/J*ee);let ve=.75+t()*.25;T.push(.2*ve,.3*ve,.1*ve)}if(D<A)for(let ee=0;ee<S.length-1;ee++){let fe=P+D*S.length+ee,ve=fe+S.length;w.push(fe,ve,fe+1,fe+1,ve,ve+1)}}}let C=new dt;C.setAttribute("position",new Ie(_,3)),C.setAttribute("color",new Ie(T,3)),C.setIndex(w),C.computeVertexNormals(),e.add(new ne(C,new Ee({vertexColors:!0,roughness:.95,side:Rt})))}{let S=new Ee({color:5062449,roughness:.9}),_=new Ee({color:10466472,roughness:.3}),w=3800,T=[];for(let J=-2600;J>-48e3;J-=4600)T.push(J+(t()-.5)*300);let A=new Pt(10,14,900,8);A.translate(0,450,0);let C=new vt(220,12,14);C.translate(0,840,0);let I=new Pt(3,4,16,6),P=new Vt(A,S,T.length),D=new Vt(C,S,T.length),U=new Vt(I,_,T.length*3);T.forEach((J,ee)=>{o.set((t()-.5)*.03,0,(t()-.5)*.03),a.setFromEuler(o),P.setMatrixAt(ee,s.compose(l.set(w,0,J),a,c.set(1,1,1))),D.setMatrixAt(ee,s.compose(l.set(w,0,J),a,c.set(1,1,1)));for(let fe=0;fe<3;fe++)U.setMatrixAt(ee*3+fe,s.compose(l.set(w-90+fe*90,854,J),new _t,c.set(1,1,1)))}),e.add(P,D,U);let O=new as({color:1381135});for(let J=0;J<3;J++){let ee=[];for(let fe=0;fe<T.length-1;fe++){let ve=T[fe],K=T[fe+1];for(let le=0;le<=12;le++){let Re=le/12;ee.push(new M(w-90+J*90,862-Math.sin(Re*Math.PI)*60,ve+(K-ve)*Re))}}e.add(new ta(new dt().setFromPoints(ee),O))}let z=Cd();z.repeat.set(300/220,46e3/220);let W=new ne(new vt(300,60,46e3),new Ee({map:z,roughness:.95}));W.position.set(w-260,8,-25240),e.add(W)}let x=[[300,-3080,2.4,1],[820,-3260,-.6,.95],[-650,-3400,1.2,1.05],[1900,-4300,.4,1]],b=new Vt(Tp([[new Kt(1,12,8).scale(9,11,22).rotateX(-.35).translate(0,62,0),16052972],[new Mi(new xn([new M(0,66,14),new M(0,84,22),new M(0,92,14),new M(0,104,22)]),12,2.6,6),16052972],[new Kt(4,10,8).translate(0,106,24),16052972],[new ki(1.3,14,6).rotateX(Math.PI/2+.15).translate(0,105,34),14264618],...[-3,3].map(S=>[new Pt(.9,.9,60,5).translate(S,30,-2),1709586])]),new Ee({vertexColors:!0,roughness:.6}),x.length);x.forEach(([S,_,w,T],A)=>b.setMatrixAt(A,s.compose(l.set(S,r.water,_),a.setFromEuler(o.set(0,w,0)),c.setScalar(T)))),b.computeBoundingSphere(),e.add(b);{let S=new Ee({color:1845782,roughness:1,side:Rt}),_=(T,A,C,I,P)=>{let D=yt(P),U=[];for(let ve=0;ve<T;ve+=450+D()*700)U.push([ve,380+D()*700,C+I*(.45+D()*.55)]);let O=n.low?170:110,z=Math.ceil(T/O)+1,W=[],J=[],ee=0;for(let ve=0;ve<z;ve++){let K=ve*O;for(;ee<U.length-1&&U[ee+1][0]-U[ee+1][1]*2<K-2e3;)ee++;let le=C*.8;for(let be=Math.max(0,ee-3);be<Math.min(U.length,ee+8);be++){let[Fe,Pe,it]=U[be],ce=Math.abs(K-Fe)/Pe;ce<1&&(le=Math.max(le,it*(1-Math.pow(ce,1.5+1.7*(Fe*.0137%1)))))}le*=.93+.14*D();let[Re,ue]=A(K);if(W.push(Re,-60,ue,Re,le,ue),ve<z-1){let be=ve*2;J.push(be,be+2,be+1,be+1,be+2,be+3)}}let fe=new dt;return fe.setAttribute("position",new Ie(W,3)),fe.setIndex(J),fe.computeVertexNormals(),new ne(fe,S)},w=32e4;e.add(_(w,T=>[T-w/2,r.farZ-600],900,1300,61)),e.add(_(w,T=>[T-w/2,r.farZ-2600],1200,1200,62)),e.add(_(4e4,T=>[26500,-9e3-T],800,1e3,63))}{let S=new Ee({color:13224388,metalness:.75,roughness:.38,normalMap:n_(),normalScale:new re(.6,.6)});S.normalMap.repeat.set(24,1);let _=new Ee({color:12105906,metalness:.7,roughness:.42}),w=new wt;for(let[C,I,P,D]of[[0,0,460,980],[1060,120,460,980],[2120,40,460,980],[520,1050,320,720],[1580,1060,320,720]]){let U=new ne(new Pt(P,P,D,28,1,!0),S);U.position.set(C,D/2,I),w.add(U);let O=new ne(new ki(P*1.02,P*.55,28),_);O.position.set(C,D+P*.275,I),w.add(O)}let T=new ne(new vt(160,3600,160),_);T.position.set(1060,1800,620),w.add(T);let A=new ne(new vt(300,260,260),_);A.position.set(1060,3650,620),w.add(A);for(let[C,I]of[[0,0],[2120,40],[520,1050],[1580,1060]]){let P=new M(1060,3500,620),D=new M(C,1150,I),U=new ne(new Pt(14,14,P.distanceTo(D),6),_);U.position.copy(P).lerp(D,.5),U.lookAt(D),U.rotateX(Math.PI/2),w.add(U)}w.position.set(-21e3,0,-36e3),w.rotation.y=.3,w.scale.setScalar(1.15),e.add(w)}{let S=new Ee({color:12897488,roughness:.5,metalness:.2}),_=new wt,w=4200;for(let C=0;C<4;C++){let I=C/4*Math.PI*2+Math.PI/4,P=new ne(new Pt(22,30,w,6),S);P.position.set(Math.cos(I)*320,w/2,Math.sin(I)*320),P.rotation.set(Math.sin(I)*.06,0,-Math.cos(I)*.06),_.add(P)}let T=new ne(new Kt(560,24,16),S);T.scale.y=.72,T.position.y=w+330,_.add(T);let A=new ne(new ki(260,160,16),S);A.position.y=w+780,_.add(A),_.position.set(32e3,0,-82e3),e.add(_)}let R=new wt;{let S=15250716;R.add(new ne(Tp([[new Pt(55,30,900,10).rotateZ(Math.PI/2),S],[new vt(260,14,1600).translate(120,-20,0),S],[new vt(140,10,520).translate(-400,10,0),S],[new vt(150,190,10).translate(-410,100,0),S],[new Kt(55,10,8).scale(1.4,.9,.8).translate(40,60,0),2236962]]),new Ee({vertexColors:!0,roughness:.45,metalness:.1})));let _=new ne(new Ir(130,16),new Ei({color:3355443,transparent:!0,opacity:.25,side:Rt,depthWrite:!1}));_.rotation.y=Math.PI/2,_.position.x=460,R.add(_)}R.visible=!1,e.add(R);for(let S of[b,R])S.traverse(_=>{_.isMesh&&(_.userData.dynamic=!0)});return{group:e,time:i,update(S,_){i.value=_;let w=(S-.33)/.15;if(R.visible=w>0&&w<1,R.visible){let T=6e4-w*12e4;R.position.set(T,1700-Math.sin(w*Math.PI)*900,-12e3-Math.sin(w*Math.PI)*2500),R.rotation.set(0,Math.PI,.18*Math.sin(w*Math.PI*2))}for(let T=0;T<x.length;T++){let[A,C,I,P]=x[T];o.set(0,I+Math.sin(_*.3+A)*.15,0),b.setMatrixAt(T,s.compose(l.set(A,r.water,C),a.setFromEuler(o),c.setScalar(P)))}b.instanceMatrix.needsUpdate=!0}}}var Mn={willow:[0,1,13],broad:[2,3,15],pine:[4,5],box:[6,7],myrtle:[8],bloom:9,shoot:10,drey:11,solid:12,fallen:14};function a_(n){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=n/4,r=yt(77),s=(f,m)=>`rgb(${f.map(g=>Math.min(255,Math.round(g*m))).join()})`,a=(f,m,g,v,p,y,E)=>{if(t.save(),t.translate(f,m),t.rotate(g),t.fillStyle=y,t.beginPath(),t.moveTo(0,0),E)for(let x=0;x<9;x++){let b=v*(x%2?.27:.66-.05*Math.abs(x-4));t.lineTo(v*.34+Math.cos((x-4)*.52)*b,Math.sin((x-4)*.52)*b)}else t.quadraticCurveTo(v*.42,p,v,0),t.quadraticCurveTo(v*.42,-p,0,0);t.fill(),t.restore()},o=(f,m)=>{t.save(),t.beginPath(),t.rect(f%4*i+2,Math.floor(f/4)*i+2,i-4,i-4),t.clip(),t.translate(f%4*i,Math.floor(f/4)*i),t.scale(i,i),t.lineCap="round",m(),t.restore()},l=(f,{rgb:m,twigs:g=10,leaves:v=8,len:p,wid:y,star:E=!1,spread:x=.95,reach:b=.44,height:R=.6,droop:S=0})=>o(f,()=>{let _=(r()-.5)*.16;t.strokeStyle="#372d21";for(let w=0;w<2;w++){t.lineWidth=.012,t.beginPath(),t.moveTo(.5,.99),t.quadraticCurveTo(.5,.6,.5+_,.98-R),t.stroke();for(let T=0;T<g;T++){let A=.06+.94*(T+r()*.5)/g,C=(T+w)%2?1:-1,I=.5+_*A*A,P=.98-R*A,D=-Math.PI/2+C*(x*(1-.45*A)+(r()-.5)*.35),U=b*(1-.5*A)*(.7+r()*.5),O=I+Math.cos(D)*U,z=P+Math.sin(D)*U+S*U;t.lineWidth=.007,t.beginPath(),t.moveTo(I,P),t.lineTo(O,z),t.stroke();for(let W=0;W<=v;W++){let J=.12+.88*W/v,ee=W===v?0:(W%2?1:-1)*(.55+r()*.5),fe=p*(.75+r()*.45),ve=w?.84+r()*.34:.5+r()*.26;a(I+(O-I)*J,P+(z-P)*J,D+ee+S*.6*C,fe,y*fe/p,s(m,ve),E)}}}}),c={rgb:[88,112,54],twigs:11,leaves:9,len:.135,wid:.036,reach:.42},h={rgb:[84,114,52],twigs:9,leaves:6,len:.128,wid:0,star:!0,reach:.42},u={rgb:[62,92,44],twigs:12,leaves:9,len:.082,wid:.064,reach:.4};l(0,c),l(1,c),l(13,{...c,spread:.7,droop:.35}),l(2,h),l(3,h),l(15,{...h,twigs:7,spread:1.15}),l(6,u),l(7,u),l(8,{rgb:[82,110,56],twigs:9,leaves:7,len:.13,wid:.09,reach:.4}),l(Mn.shoot,{rgb:[106,134,64],twigs:5,leaves:5,len:.13,wid:.095,reach:.24,spread:.7,height:.72});for(let f of Mn.pine)o(f,()=>{let m=(g,v,p)=>{for(let y=0;y<46;y++){let E=p+(r()-.5)*2.7,x=.17+r()*.11;t.strokeStyle=s([74,98,58],.5+r()*.65),t.lineWidth=.0085,t.beginPath(),t.moveTo(g,v),t.quadraticCurveTo(g+Math.cos(E)*x*.6,v+Math.sin(E)*x*.6,g+Math.cos(E)*x,v+Math.sin(E)*x+.02),t.stroke()}};t.strokeStyle="#3c2c20",t.lineWidth=.022,t.beginPath(),t.moveTo(.5,.99),t.lineTo(.5,.3),t.stroke();for(let g=0;g<7;g++){let v=g/6,p=g%2?1:-1;m(.5+p*(.24-.17*v)*(.7+r()*.5),.76-v*.5,-Math.PI/2+p*(.8-v*.6))}});o(Mn.bloom,()=>{for(let f=0;f<16;f++)a(.5,.9-r()*.2,-Math.PI/2+(r()-.5)*2.8,.2+r()*.1,.11,s([82,110,56],.6+r()*.5));for(let f=0;f<210;f++){let m=Math.pow(r(),.8),g=.3*(1-m*.85)*Math.min(1,.4+m*5),v=.017+r()*.02;t.fillStyle=s([200,88,122],.6+.35*(f/210)+r()*.2),t.beginPath(),t.arc(.5+(r()+r()-1)*g,.78-m*.68,v,0,6.3),t.fill()}}),o(Mn.drey,()=>{for(let f=0;f<150;f++){let m=r()*6.28,g=r()*.33;a(.5+Math.cos(m)*g,.52+Math.sin(m)*g*.8,m+(r()-.5)*2,.16,.075,s([88,68,46],.45+r()*.65))}}),o(Mn.solid,()=>{t.fillStyle=s([40,58,30],.6),t.fillRect(0,0,1,1);for(let f=0;f<520;f++)a(r(),r(),r()*6.28,.085,.068,s([60,88,43],.32+.62*(f/520)+r()*.14))}),o(Mn.fallen,()=>{a(.5,.96,-Math.PI/2,.9,.62,"rgb(122,86,46)"),a(.52,.9,-Math.PI/2,.78,.3,"rgb(142,104,58)"),t.strokeStyle="rgb(84,56,30)",t.lineWidth=.018,t.beginPath(),t.moveTo(.5,.99),t.lineTo(.5,.12);for(let f=0;f<5;f++){let m=.8-f*.13;t.moveTo(.36,m-.1),t.lineTo(.5,m),t.lineTo(.64,m-.1)}t.stroke()});let d=new gn(e);return d.colorSpace=Ot,d.anisotropy=4,d}var cm=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.lit=[],this.count=0}card(n,e,t,i,r,s,a,o,l,c=1,h=1){let u=a%4,d=3-Math.floor(a/4);for(let f=0;f<4;f++){let m=(f&1)-.5,g=f>>1,v=s.x+e.x*m*.8+t.x*(g-.4)*.6,p=s.y+e.y*m*.8+t.y*(g-.4)*.6,y=s.z+e.z*m*.8+t.z*(g-.4)*.6,E=127/(Math.hypot(v,p,y)||1);this.pos.push(n.x+e.x*m*i+t.x*g*r,n.y+e.y*m*i+t.y*g*r,n.z+e.z*m*i+t.z*g*r),this.nor.push(v*E,p*E,y*E,0),this.uv.push((u+.02+(m+.5)*.96)/4*65535,(d+.02+g*.96)/4*65535),this.lit.push(o*255,l*255,c*255,h*255)}this.count++}patch(n,e,t){for(let i=0;i<4;i++){let[r,s,a]=n[i];this.pos.push(r.x,r.y,r.z),this.nor.push(s.x*127,s.y*127,s.z*127,0),this.uv.push((e%4+.2+(i&1)*.6)/4*65535,(3-Math.floor(e/4)+.2+(i>>1)*.6)/4*65535),this.lit.push(t*255,30,a*255,a*255)}this.count++}shade(n,e){let t=this.pos,i=[1e9,1e9,1e9],r=[-1e9,-1e9,-1e9];for(let c=n*12;c<t.length;c++)i[c%3]=Math.min(i[c%3],t[c]),r[c%3]=Math.max(r[c%3],t[c]);let s=[0,1,2].map(c=>Math.ceil((r[c]-i[c])/e)+1),a=new Float32Array(s[0]*s[1]*s[2]),o=(c,h,u)=>{let d=Math.floor((c-i[0])/e),f=Math.floor((h-i[1])/e),m=Math.floor((u-i[2])/e);return d<0||f<0||m<0||d>=s[0]||f>=s[1]||m>=s[2]?-1:d+s[0]*(f+s[1]*m)},l=(c,h,u,d,f,m,g)=>{let v=0;for(let p=1;p<=g;p++){let y=o(c+d*e*p,h+f*e*p,u+m*e*p);if(y<0)break;v+=a[y]}return v};for(let c=n;c<this.count;c++){let h=c*12,u=Math.hypot(t[h+3]-t[h],t[h+4]-t[h+1],t[h+5]-t[h+2]),d=Math.hypot(t[h+6]-t[h],t[h+7]-t[h+1],t[h+8]-t[h+2]),f=o((t[h]+t[h+9])/2,(t[h+1]+t[h+10])/2,(t[h+2]+t[h+11])/2);f>=0&&(a[f]+=u*d*.5/(e*e))}for(let c=n*12,h=n*16;c<t.length;c+=3,h+=4){let u=t[c],d=t[c+1],f=t[c+2],m=Math.exp(-.34*l(u,d,f,0,1,0,5))*.4;for(let[g,v]of[[1,0],[-1,0],[0,1],[0,-1]])m+=Math.exp(-.34*l(u,d,f,g*.85,.35,v*.85,5))*.15;this.lit[h+2]=255*m,this.lit[h+3]=255*Math.exp(-.3*l(u,d,f,Ra.x,.04,Ra.z,7))}}mesh(n){let e=new dt,t=this.count,i=new(t*4>65535?Uint32Array:Uint16Array)(t*6);for(let s=0;s<t;s++)i.set([s*4,s*4+1,s*4+2,s*4+2,s*4+1,s*4+3],s*6);e.setIndex(new rt(i,1)),e.setAttribute("position",new rt(new Float32Array(this.pos),3)),e.setAttribute("normal",new rt(new Int8Array(this.nor),4,!0)),e.setAttribute("uv",new rt(new Uint16Array(this.uv),2,!0)),e.setAttribute("aLit",new rt(new Uint8Array(this.lit),4,!0));let r=new ne(e,n);return r.castShadow=!0,r}},o_=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.lit=[],this.idx=[]}tube(n,e,t,i,{lobes:r=0,phase:s=0,bark:a=1}={}){let o=this.pos.length/3,l=new M,c=new M,h=new M,u=new M().subVectors(n[n.length-1],n[0]).normalize(),d=Math.abs(u.y)>.8?new M(1,0,0):new M(0,1,0),f=0,m=Math.max(1,Math.round(6.28*e[0]/70));for(let g=0;g<n.length;g++){l.subVectors(n[Math.min(g+1,n.length-1)],n[Math.max(g-1,0)]).normalize(),c.crossVectors(l,d).normalize(),h.crossVectors(l,c),g&&(f+=n[g].distanceTo(n[g-1])/70);let v=r*Math.max(0,1-g/3);for(let p=0;p<=t;p++){let y=p/t*Math.PI*2,E=Math.cos(y),x=Math.sin(y),b=e[g]*(1+v*Math.cos(y*4+s));this.pos.push(n[g].x+(c.x*E+h.x*x)*b,n[g].y+(c.y*E+h.y*x)*b,n[g].z+(c.z*E+h.z*x)*b),this.nor.push((c.x*E+h.x*x)*127,(c.y*E+h.y*x)*127,(c.z*E+h.z*x)*127,0),this.uv.push(p/t*m,f);for(let R of i)this.lit.push(Math.sqrt(R)*255);if(this.lit.push(255*a),g&&p<t){let R=o+g*(t+1)+p,S=R-t-1;this.idx.push(S,R,S+1,S+1,R,R+1)}}}}mesh(n){let e=new dt;e.setIndex(this.idx),e.setAttribute("position",new rt(new Float32Array(this.pos),3)),e.setAttribute("normal",new rt(new Int8Array(this.nor),4,!0)),e.setAttribute("uv",new rt(new Float32Array(this.uv),2)),e.setAttribute("aLit",new rt(new Uint8Array(this.lit),4,!0));let t=new ne(e,n);return t.castShadow=!0,t}},li={willow:{cells:Mn.willow,bark:[.105,.09,.076],top:800,clear:225,lead:.8,girth:22,wide:300,limbs:24,sub:5,leafs:6,card:96,bow:.72,droop:.24,twig:.12,bare:.24,env:n=>Math.pow(Math.sin(Math.PI*(.2+.72*n)),.75),rise:n=>.02+.85*n+.6*n*n},oak:{cells:Mn.broad,bark:[.12,.105,.088],top:780,clear:240,lead:.62,girth:26,wide:345,limbs:18,sub:5,leafs:6,card:104,bow:.3,droop:0,twig:.3,bare:.28,env:n=>(.78+.22*Math.sin(Math.PI*Math.min(1,n*1.6)))*(1-.55*n*n),rise:n=>.14+.7*n+1.2*n*n},gum:{cells:Mn.broad,bark:[.1,.086,.074],top:830,clear:210,lead:.97,girth:18,wide:205,limbs:28,sub:4,leafs:5,card:90,bow:.4,droop:.05,twig:.15,bare:.25,env:n=>(1-.84*n)*(.72+.28*Math.min(1,n*5)),rise:n=>.28+.3*n},pine:{cells:Mn.pine,bark:[.13,.08,.055],top:960,clear:500,lead:.98,girth:16,wide:185,limbs:24,sub:4,leafs:4,card:100,bow:.15,droop:0,twig:.35,bare:.5,env:n=>(.8+.2*Math.sin(n*9))*(1-.68*n),rise:n=>.05+.45*n}},l_=[li.willow,li.gum,li.oak,li.gum,li.pine,li.pine,li.oak,li.willow,{...li.gum,clear:420,wide:215},{...li.oak,clear:400,wide:270,rise:n=>.4+.5*n+.8*n*n}];function Sp(n,e,[t,i,r],s,a,o,l=!1){let c=yt(a),h=(U,O,z)=>new M(U,O,z),u=h(0,1,0),d=e.count,f=s.top*r,m=s.clear*r,g=f*s.lead,v=c()*6.28,p=(c()-.5)*.07*f,y=(c()-.5)*.07*f,E=U=>{let O=U/f;return h(t+p*O*O+Math.sin(O*5+v)*.011*f*Math.min(1,O*4),U,i+y*O*O+Math.cos(O*4.3+v)*.011*f*Math.min(1,O*4))},x=U=>s.girth*r*Math.pow(Math.max(.02,1-U/(g*1.03)),.62),b=l?.45:[.75,.9,1][o],R=Math.round(s.limbs*b),S=l?2:o?s.sub:s.sub-1,_=l?3:[s.leafs-2,s.leafs-1,s.leafs][o],w=s.card*Math.pow(r,.7)*(l?1.7:[1.22,1.06,.94][o]),T=h(t,(m+f)/2,i),A=h(0,0,0),C=h(0,0,0),I=h(0,0,0),P=h(0,0,0),D=(U,O,z=1)=>{let W=w*z*(.78+c()*.44);I.set(O.x*.85+(c()-.5)*.9,O.y*.85+.1-s.droop+(c()-.5)*.7,O.z*.85+(c()-.5)*.9).normalize(),C.set(c()-.5,c()-.5,c()-.5).cross(I).normalize(),A.set((U.x-T.x)/(s.wide*r),(U.y-T.y)/((f-m)*.55)+.2,(U.z-T.z)/(s.wide*r)).normalize().multiplyScalar(.8).addScaledVector(O,.35),P.copy(U).addScaledVector(I,-W*.42),e.card(P,C,I,W,W,A,s.cells[Math.floor(c()*s.cells.length)],.32+c()*.4,c()*c()*.5)};{let U=[0,.012,.035,.09],O=[1.75,1.36,1.12,1],z=l?3:6;for(let W=1;W<=z;W++)U.push(.09+(s.lead-.09)*W/z);n.tube(U.map(W=>E(W*f)),U.map((W,J)=>x(W*f)*(O[J]??1)),l?5:o?10:7,s.bark,{lobes:l?0:.16,phase:v})}for(let U=0;U<R;U++){let O=Math.pow((U+c()*.8)/R,.9),z=U*2.39996+v+(c()-.5)*.8,W=nn(m,g*.98,O),J=s.env(O)*s.wide*r*(.78+c()*.38)*(1+.16*Math.cos(z-v))*(c()<.12?.5:1),ee=Math.min(f,W+J*s.rise(O))+(c()-.5)*.05*f,fe=Math.cos(z),ve=Math.sin(z),K=E(W),le=h(K.x+fe*J*.45,nn(W,ee,s.bow),K.z+ve*J*.45),Re=h(K.x+fe*J,ee,K.z+ve*J),ue=Se=>K.clone().multiplyScalar((1-Se)*(1-Se)).addScaledVector(le,2*Se*(1-Se)).addScaledVector(Re,Se*Se),be=Math.max(2.6*r,x(W)*(.62-.12*O)),Fe=l?2:o?4:3,Pe=[],it=[];for(let Se=0;Se<=Fe;Se++){let me=Se/Fe,Oe=ue(me);Se&&Se<Fe&&Oe.add(h((c()-.5)*.09*J,(c()-.5)*.07*J,(c()-.5)*.09*J)),Pe.push(Oe),it.push(be*(1-.82*me)+.5*r)}n.tube(Pe,it,l||!o?4:6,s.bark.map(Se=>Se*.7));let ce=Se=>{let me=Math.min(Fe-1,Math.floor(Se*Fe));return Pe[me].clone().lerp(Pe[me+1],Se*Fe-me)};for(let Se=0;Se<S;Se++){let me=s.bare+(.97-s.bare)*((Se+c()*.7)/S),Oe=ce(me),ke=ce(Math.min(1,me+.12)).sub(ce(Math.max(0,me-.12))).normalize(),ot=ke.clone().cross(u).normalize().multiplyScalar(Se%2?1:-1),Ve=ke.clone().multiplyScalar(.6).addScaledVector(ot,.6+c()*.35).addScaledVector(u,s.twig+(c()-.5)*1.1).normalize(),k=Math.max(48*r,J*(.52-.26*me)*(.75+c()*.5)),L=Oe.clone().addScaledVector(Ve,k);L.y-=s.droop*k*.35,!l&&(o||Se<1)&&n.tube([Oe,Oe.clone().lerp(L,.55).addScaledVector(u,k*.05),L],[it[Fe]+(be-it[Fe])*(1-me)*.55,1.5*r,.6*r],o>1?4:3,s.bark.map(j=>j*.55));for(let j=0;j<_;j++)D(Oe.clone().lerp(L,.3+.78*(j+c()*.8)/_),Ve)}let ye=ce(1),N=ye.clone().sub(ce(.7)).normalize();for(let Se=0;Se<(l?2:3);Se++)D(ye.clone().addScaledVector(N,(Se-1)*w*.3),N)}if(!l&&s===li.willow){let U=E(g*.9);for(let O=0;O<3;O++){let z=O/3*Math.PI;e.card(h(U.x+16*r,U.y-24*r,U.z),h(Math.cos(z),0,Math.sin(z)),u,64*r,52*r,h(0,.6,0),Mn.drey,.25,.2)}}e.shade(d,62*r)}function c_(n,e,[t,i,r],s,a){let o=yt(s),l=(v,p,y)=>new M(t+v*r,p*r,i+y*r),c=e.count,h=new M(0,1,0),u=new M,d=new M,f=new M,m=(a?46:60)*r,g=[.2,.135,.085];for(let v=0;v<7;v++){let p=v/7*6.28+o()*.5,y=24+o()*12,E=62+o()*30,x=(R,S,_=0)=>l(Math.cos(p+_)*R,S,Math.sin(p+_)*R),b=x(E,215+o()*30,.15);n.tube([x(6+o()*6,-4),x(y*.7,60),x(y,120),b],[5.4*r,4.6*r,4*r,3.2*r],a?7:5,g,{bark:0});for(let R of[-.42,.02,.4]){let S=x(E+30+o()*62,318+o()*78,R+(o()-.5)*.2),_=b.clone().lerp(S,.5).addScaledVector(h,14*r);n.tube([b,_,S],[2.7*r,1.9*r,1*r],a?5:4,g,{bark:0});let w=a?13:8;for(let T=0;T<=w;T++){let A=T===w||T===w-1&&o()<.5,C=A?S.clone():_.clone().lerp(S,.25+.8*o()),I=m*(A?.85:.8+o()*.5);f.subVectors(S,b).normalize().multiplyScalar(.7).add(u.set((o()-.5)*1.1,A?.7:(o()-.35)*.9,(o()-.5)*1.1)).normalize(),d.set(o()-.5,o()-.5,o()-.5).cross(f).normalize(),u.set((C.x-t)/(150*r),(C.y-300*r)/(90*r),(C.z-i)/(150*r)).normalize(),A||C.add(d.clone().multiplyScalar((o()-.5)*60*r)),e.card(C,d,f,I*(A?.8:1),I,u,A?Mn.bloom:Mn.myrtle[0],.4+o()*.35,A?0:o()*.3)}}}e.shade(c,38*r)}var hm=`
uniform float lawnWind;
float leafGust(vec2 p) { return pow(max(sin(p.y * 0.0042 - p.x * 0.0013 + lawnWind * 0.85), 0.), 5.) * (0.6 + 0.4 * sin(lawnWind * 0.31 + p.x * 0.003)); }
vec3 leafLean(vec3 p, float gust) {
  float flex = clamp((p.y - 60.) / 1000., 0., 1.);
  float sway = 0.45 * sin(lawnWind * 0.9 + p.x * 0.0021 + p.z * 0.0017) + 0.25 * sin(lawnWind * 1.7 + p.x * 0.005) + 1.3 * gust;
  return vec3(sway * 3., 0., -sway * 11.) * flex;
}`,Gd=`
vec3 geometryPosition = - vViewPosition, geometryNormal = normal, geometryViewDir = normalize( vViewPosition ), geometryClearcoatNormal = vec3( 0. );
IncidentLight directLight;
#if NUM_DIR_LIGHTS > 0
  directLight.direction = directionalLights[ 0 ].direction;
  directLight.color = directionalLights[ 0 ].color;
  directLight.visible = true;
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
vec3 iblIrradiance = vec3( 0. ), irradiance = getAmbientLightIrradiance( ambientLightColor );
#if NUM_HEMI_LIGHTS > 0
  irradiance += getHemisphereLightIrradiance( hemisphereLights[ 0 ], geometryNormal );
#endif`;function um(n,e,t){let i=new(t?ia:Ee)({map:n,alphaTest:.42,alphaToCoverage:e.samples>0,side:Rt});return t||(i.roughness=.62),i.onBeforeCompile=r=>{r.uniforms.lawnWind=Go,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLit; varying vec4 vLit; varying vec3 vLeafW; varying float vGust;${hm}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vLit = aLit; vLeafW = position; vGust = leafGust(position.xz);
        { float fl = lawnWind * 3.1 + dot(position, vec3(0.05, 0.031, 0.067));
          transformed += leafLean(position, vGust) ${t?"+ vec3(sin(fl), sin(fl * 1.3 + 1.), 0.) * (0.8 + 2.4 * vGust)":"* 2.2 + vec3(sin(fl), 0., cos(fl * 0.9)) * (0.12 + 0.5 * vGust) * smoothstep(8., 70., position.y)"}; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vLit; varying vec3 vLeafW; varying float vGust;`).replace("#include <map_fragment>",`{ // the sheet is clear between the leaves, so its average colour is already weighted by cover: divide
          // that out. Farther mips thin the leaves; give the cover back so crowns do not go bald with distance
          vec4 lf = texture2D(map, vMapUv);
          vec2 lx = dFdx(vMapUv) * ${n.image.width.toFixed(1)}, ly = dFdy(vMapUv) * ${n.image.width.toFixed(1)};
          float lod = max(0., 0.5 * log2(max(dot(lx, lx), dot(ly, ly)) + 1e-6));
          diffuseColor.rgb = min(lf.rgb / max(lf.a, 0.05), vec3(1.)) * (0.55 + 0.9 * vLit.x) * ${t?"vec3(0.46, 0.48, 0.52)":"vec3(0.62, 0.64, 0.7)"};
          diffuseColor.rgb *= mix(vec3(0.94, 1., 0.98), vec3(1.3, 1.1, 0.62), vLit.y);
          diffuseColor.a = lf.a * (1. + 0.12 * lod); }
        // a gust turns the leaves over and shows their paler undersides
        diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)) * vec3(1.45, 1.6, 1.2), vGust * ${t?"0.5":"0.28"} * vLit.z);`).replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;").replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= ${t?"0.1 + 1.25 * vLit.z":"0.06 + 0.94 * vLit.z"};
        reflectedLight.directDiffuse *= ${t?"vLit.w":"0.15 + 0.85 * vLit.z"};
        ${t?"":"reflectedLight.indirectSpecular *= 0.4 * vLit.z; reflectedLight.directSpecular *= vLit.z * vLit.z;"}
        { // the afterglow coming through the thin edge of the leaves
          float thru = pow(max(dot(normalize(vLeafW - cameraPosition), hazeSun), 0.), 4.) * vLit.w * vLit.w;
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.2, 1.1, 0.55) * hazeSunCol * thru * ${t?"0.95":"0.3"}; }`),t&&(r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_begin>",Gd))},i.customProgramCacheKey=()=>t?"treeleaf":"shrubleaf",i}function h_(n){let e=pr("bark"),t=new ia({map:e?e.map:null,normalMap:e&&!n.low?e.normalMap:null});return t.onBeforeCompile=i=>{i.uniforms.lawnWind=Go,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLit; varying vec4 vLit;${hm}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLit = aLit; transformed += leafLean(position, leafGust(position.xz));`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vLit;`).replace("#include <map_fragment>",`#ifdef USE_MAP
          // the bark photo as light and dark only; its colour comes from the kind of tree
          float bk = dot(texture2D(map, vMapUv).rgb, vec3(0.3, 0.6, 0.1)) / 0.21;
          diffuseColor.rgb = vLit.rgb * vLit.rgb * mix(1., clamp(bk, 0.3, 2.2), vLit.a * 0.85);
        #else
          diffuseColor.rgb = vLit.rgb * vLit.rgb;
        #endif`).replace("#include <lights_fragment_begin>",Gd)},t.customProgramCacheKey=()=>"treebark",t}function u_(n,e){let t=new wt,i=n.low?0:n.mobile?1:2,r=um(e,n,!0),s=h_(n),a=(n.low?[0]:[0,1]).map(()=>[new o_,new cm]),o=l=>a[l<0?0:a.length-1];Sa.forEach((l,c)=>Sp(...o(l[0]),l,l_[c],500+c,i)),f_.forEach(([l,c,h,u],d)=>Sp(...o(l),[l,c,h],li[u],600+d,i,!0)),Do.myrtles.forEach((l,c)=>c_(...o(l[0]),l,700+c,i));for(let[l,c]of a)t.add(l.mesh(s),c.mesh(r));for(let l of t.children)l.userData.dynamic=!0,l.castShadow=!n.low;return t}function d_(n,e,t){let i=yt(211),r=t.low?0:t.mobile?1:2,s=new cm,a=[104,140,210][r],o=[18.5,17.5,16.5][r],l=new M,c=new M,h=new M,u=new M,d=new M,f=(g,v)=>1.12/Math.pow(Math.pow(Math.abs(g.x),2.5)+Math.pow(Math.abs(g.y)*1.16,2.5)+Math.pow(Math.abs(g.z),2.5),.4)*(1+.09*on(g.x*2.2+v,g.y*2.2,g.z*2.2,2,5)),m=(g,v)=>{let p=9;for(let y=Math.floor(v/3)*3;y<Math.floor(v/3)*3+3;y++){if(y===v)continue;let[E,x,b,R]=n[y];h.set((g.x-E)/R,(g.y-x)/(R*.85),(g.z-b)/R),p=Math.min(p,h.length()/f(u.copy(h).normalize(),y))}return p};return n.forEach(([g,v,p,y],E)=>{for(let S=0;S<a;S++){let _=1-i()*1.62,w=i()*6.28,T=Math.sqrt(Math.max(0,1-_*_));l.set(T*Math.cos(w),_,T*Math.sin(w));let A=f(l,E),C=_>.1&&i()<.07,I=C?1:.9+i()*.12;c.set(g+l.x*y*A*I,v+l.y*y*.85*A*I,p+l.z*y*A*I),c.y<5&&(c.y=5+i()*7);let P=m(c,E);if(P<.86)continue;let D=(.3+.7*se(-.7,.75,_))*se(-6,34,c.y)*(.4+.6*se(.84,1.18,P))*(.55+.45*se(.88,1,I)),U=o*(C?.8:.8+i()*.45);if(C)u.set(l.x*.5+(i()-.5)*.5,1,l.z*.5+(i()-.5)*.5).normalize();else{let O=i()<.5?.25:.95;u.set(l.x*O+(i()-.5)*1.3,l.y*O+(i()-.35)*1.1,l.z*O+(i()-.5)*1.3).normalize()}d.set(i()-.5,i()-.5,i()-.5).addScaledVector(l,-.4).cross(u).normalize(),h.copy(l).addScaledVector(u,.2),c.addScaledVector(u,-U*(C?.25:.45)),s.card(c,d,u,U*(C?.75:1),U*(C?1.15:1),h,C?Mn.shoot:Mn.box[S%2],.28+i()*.42,C?.25:i()*i()*.35,D)}let x=r?8:6,b=r?14:10,R=(S,_)=>{let w=.05+S/x*2.25,T=_/b*6.2832,A=new M(Math.sin(w)*Math.cos(T),Math.cos(w),Math.sin(w)*Math.sin(T)),C=f(A,E)*.93,I=new M(g+A.x*y*C,Math.max(3.2,v+A.y*y*.85*C),p+A.z*y*C),P=(.2+.62*se(-.7,.75,A.y))*se(-6,38,I.y)*(.25+.75*se(.86,1.16,m(I,E)));return[I,A,P]};for(let S=0;S<x;S++)for(let _=0;_<b;_++)s.patch([R(S,_+1),R(S,_),R(S+1,_+1),R(S+1,_)],Mn.solid,.4)}),s}var zr=n=>2380+(n>900?.05*(n-900):n>-1900?-170*((n-900)/2800)**2:-170+.12*(n+1900)),Mc=265,f_=[[-5e3,-900,1.5,"oak"],[-6900,1e3,1.35,"willow"],[-6500,2500,1.5,"oak"],[-9300,1900,1.4,"willow"],[-10400,-500,1.6,"pine"],[-10900,-900,1.75,"pine"],[-12500,1500,1.7,"oak"],[-2500,4700,1.6,"oak"],[500,5300,1.7,"pine"],[900,5e3,1.5,"pine"],[3e3,5200,1.7,"willow"],[5600,900,1.6,"oak"]],Rp=[-3800,-7600,-11600].map(n=>[n,zr(n)+Mc+75]),p_=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.idx=[],this.m=new Ge,this.v=[0,1,2,3].map(()=>new M),this.a=new M,this.b=new M}at(n,e,t=0){return this.m.makeRotationY(t).setPosition(n,0,e),this}quad(n,e,t=.2,i=null){let r=this.pos.length/3,s=n.length;for(let a=0;a<s;a++)this.v[a].set(n[a][0],n[a][1],n[a][2]).applyMatrix4(this.m);this.a.subVectors(this.v[1],this.v[0]),this.b.subVectors(this.v[s-1],this.v[0]),this.a.cross(this.b).normalize().multiplyScalar(127);for(let a=0;a<s;a++){this.pos.push(this.v[a].x,this.v[a].y,this.v[a].z),this.nor.push(this.a.x,this.a.y,this.a.z,0);for(let o of e)this.col.push(255*Math.sqrt(o*(i?i[a]:1)));this.col.push(255*t)}this.idx.push(r,r+1,r+2),s===4&&this.idx.push(r,r+2,r+3)}box(n,e,t,i,r,s,a,o=.2){this.quad([[n,t,s],[e,t,s],[e,i,s],[n,i,s]],a,o),this.quad([[e,t,r],[n,t,r],[n,i,r],[e,i,r]],a,o),this.quad([[e,t,s],[e,t,r],[e,i,r],[e,i,s]],a,o),this.quad([[n,t,r],[n,t,s],[n,i,s],[n,i,r]],a,o),this.quad([[n,i,s],[e,i,s],[e,i,r],[n,i,r]],a,o),t>40&&this.quad([[n,t,r],[e,t,r],[e,t,s],[n,t,s]],a,o,[.4,.4,.4,.4])}bar(n,e,t,i,r,s,a=!1){let o=new M(e[0]-n[0],e[1]-n[1],e[2]-n[2]).normalize(),l=new M(Math.abs(o.y)>.8?1:0,Math.abs(o.y)>.8?0:1,0).cross(o).normalize(),c=o.clone().cross(l),h=(u,d,f)=>{let m=f/r*Math.PI*2;return[0,1,2].map(g=>u[g]+(l.getComponent(g)*Math.cos(m)+c.getComponent(g)*Math.sin(m))*d)};for(let u=0;u<r;u++)this.quad([h(n,t,u),h(n,t,u+1),h(e,i,u+1),h(e,i,u)],s,.2),a&&(this.quad([e,h(e,i,u),h(e,i,u+1)],s,.2),this.quad([n,h(n,t,u+1),h(n,t,u)],s,.2))}mesh(n){let e=new dt;return e.setIndex(this.idx),e.setAttribute("position",new rt(new Float32Array(this.pos),3)),e.setAttribute("normal",new rt(new Int8Array(this.nor),4,!0)),e.setAttribute("aCol",new rt(new Uint8Array(this.col),4,!0)),new ne(e,n)}};function m_(){let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=yt(19);for(let r=0;r<4;r++){let s=r*64;if(e.save(),e.beginPath(),e.rect(s,0,64,128),e.clip(),r===3){e.fillStyle="#fff",e.fillRect(s,0,64,128),e.restore();continue}let a=e.createRadialGradient(s+22+r*12,74,4,s+32,70,86);if(a.addColorStop(0,r===2?"#cfc3b4":"#fff4e0"),a.addColorStop(.45,"#a8937c"),a.addColorStop(1,"#4a3c30"),e.fillStyle=a,e.fillRect(s,0,64,128),r===2){e.fillStyle="rgba(40,30,22,0.45)";for(let o=0;o<128;o+=7)e.fillRect(s,o,64,3)}else{let o=r?17:0;for(let l=0;l<64;l+=4)Math.abs(l-30)<o||(e.fillStyle=`rgba(${r?"70,40,30":"120,96,72"},${(r?.5:.18)+t()*.3})`,e.fillRect(s+l,0,2+t()*3,128));r&&(e.fillStyle="#fffaf0",e.beginPath(),e.moveTo(s+26,62),e.lineTo(s+36,62),e.lineTo(s+41,80),e.lineTo(s+21,80),e.fill(),e.fillStyle="rgba(20,12,8,0.75)",e.fillRect(s+14,104,36,24))}e.fillStyle="rgba(10,8,8,0.92)",e.fillRect(s,61,64,5),e.fillRect(s+30,0,3,128),e.fillRect(s,0,64,3),e.fillRect(s,125,64,3),e.fillRect(s,0,3,128),e.fillRect(s+61,0,3,128),e.restore()}let i=new gn(n);return i.colorSpace=Ot,i.anisotropy=4,i}function Ur(n,e,{x:t,z:i,ry:r,w:s=1300,d:a=880,h:o=290,rise:l=190,wall:c,trim:h=[.34,.33,.31],roof:u=[.07,.067,.07],windows:d=[],door:f=60,porch:m=null,carport:g=0,chimney:v=null}){let p=s/2,y=a/2,E=l/y,x=42,b=o-x*E+10,R=o+l+10,S=p+34,_=y+x,w=(C,I,P,D)=>C==="f"?[I,P,y+D]:C==="r"?[p+D,P,-I]:[-p-D,P,I],T=(C,I,P,D,U,O)=>[w(C,I-D/2,P-U/2,O),w(C,I+D/2,P-U/2,O),w(C,I+D/2,P+U/2,O),w(C,I-D/2,P+U/2,O)];n.at(t,i,r),n.box(-p-2,p+2,0,42,-y-2,y+2,[.12,.115,.11],.3);let A=[1,1,.45,.45];n.quad([[-p,42,y],[p,42,y],[p,o,y],[-p,o,y]],c,.7,A),n.quad([[p,42,-y],[-p,42,-y],[-p,o,-y],[p,o,-y]],c,.7,A),n.quad([[p,42,y],[p,42,-y],[p,o,-y],[p,o,y]],c,.7),n.quad([[-p,42,-y],[-p,42,y],[-p,o,y],[-p,o,-y]],c,.7),n.quad([[p,o,y],[p,o,-y],[p,o+l,0]],c,.7,[.8,.8,.5]),n.quad([[-p,o,-y],[-p,o,y],[-p,o+l,0]],c,.7,[.8,.8,.5]);for(let C of[1,-1]){let I=(P,D,U)=>[P*C,D,U*C];n.quad([I(-S,b,_),I(S,b,_),I(S,R,0),I(-S,R,0)],u,.35),n.quad([I(S,b-13,_),I(-S,b-13,_),I(-S,R-13,0),I(S,R-13,0)],h,.1,[.4,.4,.4,.4]),n.quad([I(-S,b-14,_),I(S,b-14,_),I(S,b,_),I(-S,b,_)],h,.1),n.quad([I(S,b-14,_),I(S,R-16,0),I(S,R,0),I(S,b,_)],h,.1),n.quad([I(-S,b,_),I(-S,R,0),I(-S,R-16,0),I(-S,b-14,_)],h,.1),n.quad(T(C>0?"r":"l",0,o+l*.42,62,46,3),h,.1),n.quad(T(C>0?"r":"l",0,o+l*.42,46,32,5),[.02,.02,.02],.1);for(let P of[-y+6,y-6])n.quad(T(C>0?"r":"l",P,(o+42)/2,12,o-42,2),h,.1);n.quad(T("f",C*(p-6),(o+42)/2,12,o-42,2),h,.1,A)}for(let[C,I,P,D,U,O]of d){let z=200;n.quad(T(C,I,z,P+20,D+20,2),h,.1),n.quad(T(C,I,z-D/2-13,P+32,7,6),h,.1),U<0?(n.quad(T(C,I,z,P,D,3),[.016,.02,.03],0),n.quad(T(C,I,z,P,5,4),h,.1)):e.pane(n,T(C,I,z,P,D,4),U,O)}if(n.quad(T("f",f,148,118,226,2),h,.1),n.quad(T("f",f,144,92,208,4),[.09,.03,.022],.1),n.box(f-90,f+90,0,24,y,y+130,[.16,.155,.145],.3),m){let[C,I]=m,P=f-C/2,D=f+C/2,U=y+I,O=o-34;n.box(P,D,0,36,y,U,[.16,.155,.145],.3);for(let ee of[P+12,D-12])n.box(ee-8,ee+8,36,O,U-22,U-6,h,.1);n.box(P-14,D+14,O,O+20,U-26,U,h,.1);let z=O+20,W=C*.24,J=-y*.2;n.quad([[P-14,z,U],[D+14,z,U],[f,z+W,U]],c,.7,[.8,.8,.6]);for(let ee of[1,-1]){let fe=[[f+ee*(C/2+34),z-10,U+22],[f+ee*(C/2+34),z-10,J],[f,z+W+8,J],[f,z+W+8,U+22]];n.quad(ee>0?fe:fe.reverse(),u,.35);let ve=[[f+ee*(C/2+34),z-24,U+23],[f,z+W-8,U+23],[f,z+W+8,U+23],[f+ee*(C/2+34),z-10,U+23]];n.quad(ee>0?ve.reverse():ve,h,.1)}}if(v){let[C,I]=v;n.box(C-34,C+34,0,R+55,I-26,I+26,[.13,.062,.045],.45),n.box(C-40,C+40,R+45,R+60,I-32,I+32,[.2,.19,.18],.2)}if(g){let C=p+g;n.box(p,C+20,244,262,-y+150,y+20,h,.1),n.box(p,C,0,5,-y+150,y+60,[.17,.165,.155],.35);for(let I of[-y+170,y-220,y])n.box(C-4,C+4,5,244,I-4,I+4,h,.1)}}function Ap(n,e,t,i){let r=c=>c.map(([h,u,d])=>[h+e,u,d+t]),s=[.012,.015,.02],a=[.012,.012,.012],o=[.3,.3,.31],l=(c,h,u,d=.05,f=null)=>{let m=r(h.map(([g,v,p=0])=>[c*(96-p),g,v]));n.quad(c>0?m:m.reverse(),u,d,f)};n.box(e-96,e+96,42,104,t-268,t-110,i,.05),n.box(e-96,e+96,42,112,t-110,t+62,i,.05),n.box(e-96,e+96,42,124,t+62,t+268,i,.05),n.quad(r([[-86,125,254],[86,125,254],[86,125,76],[-86,125,76]]),a,0);for(let c of[1,-1])l(c,[[112,62],[112,-110],[182,-52,16],[182,50,16]],i),l(c,[[118,50,0],[118,-92,0],[174,-48,13],[174,42,13]].map(([h,u,d])=>[h,u,d-1.5]),s,0);n.quad(r([[-96,112,62],[96,112,62],[80,182,50],[-80,182,50]]),i,.05),n.quad(r([[-80,122,62],[80,122,62],[70,174,53],[-70,174,53]]),s,0),n.quad(r([[96,112,-110],[-96,112,-110],[-80,182,-52],[80,182,-52]]),s,0),n.quad(r([[-80,182,50],[80,182,50],[80,182,-52],[-80,182,-52]]),i,.05);for(let c of[-178,172])for(let h of[-1,1])n.bar([e+h*98,37,t+c],[e+h*74,37,t+c],37,37,10,a,!0),n.bar([e+h*99,37,t+c],[e+h*97,37,t+c],19,19,8,o,!0);n.box(e-97,e+97,44,62,t+268,t+282,o,.05);for(let c of[-1,1])n.quad(r([[c*86-8,78,269],[c*86+8,78,269],[c*86+8,114,269],[c*86-8,114,269]]),[.16,.008,.006],0);n.quad(r([[-24,84,269],[24,84,269],[24,100,269],[-24,100,269]]),[.2,.2,.2],0)}function g_(n){let e=new p_,t=new wt,i=yt(83),r=[],s=[],a={value:0},o={pos:[],uv:[],col:[],pane(p,y,E,x){let b=new M,R=[x,x*1.15,x*1.35];for(let S of[0,1,2,0,2,3])b.set(y[S][0],y[S][1],y[S][2]).applyMatrix4(p.m),this.pos.push(b.x,b.y,b.z),this.uv.push((E+(S===1||S===2?.985:.015))/4,S>1?1:0),this.col.push(...R)}},l=p=>new M(...p).applyMatrix4(e.m),c=(p,y,E,x,b=0)=>{let[R,S,_]=p,w=l(p);o.pane(e,[[R-y,S-y,_],[R+y,S-y,_],[R+y,S+y,_],[R-y,S+y,_]],3,2.6*x),r.push([w,E,x]),s.push([w,105*x,0,[1,1,1].map(T=>T*.5*x)]),b&&s.push([new M(w.x,6,w.z),b,1,[.05*x,.052*x,.036*x]])};Ur(e,o,{x:-3600,z:-1200,ry:.3,wall:[.075,.095,.075],carport:350,chimney:[-420,-120],porch:[330,170],door:-40,trim:[.17,.17,.16],windows:[["f",-430,120,120,-1,0],["f",250,170,120,-1,0],["f",500,90,110,-1,0],["r",150,90,110,-1,0],["r",-230,90,110,0,.7]]}),Ap(e,830,60,[.05,.012,.012]),c([830,236,-60],9,520,.6,300),e.bar([1040,0,470],[1040,330,470],5,5,6,[.1,.1,.1]),e.box(975,1095,290,370,492,496,[.2,.2,.2],.1);for(let p=0;p<8;p++){let y=p/8*6.2832,E=(p+1)/8*6.2832;e.bar([1035+Math.cos(y)*23,305,520+Math.sin(y)*23],[1035+Math.cos(E)*23,305,520+Math.sin(E)*23],1.4,1.4,3,[.3,.07,.02])}e.box(690,750,8,100,350,415,[.02,.045,.03],.1),e.box(686,754,100,110,344,421,[.016,.035,.024],.1),Ur(e,o,{x:-5400,z:560,ry:.14,w:1080,d:940,rise:260,wall:[.2,.18,.15],porch:[520,230],door:90,chimney:[-300,90],windows:[["f",-330,150,130,1,.8],["r",230,95,130,0,.75],["r",-210,95,130,-1,0],["r",20,60,90,2,.4]]}),c([190,226,482],7,430,.8,260),Ur(e,o,{x:-8400,z:280,ry:.12,w:1150,d:800,rise:170,wall:[.11,.115,.14],door:0,porch:[300,150],windows:[["f",-340,130,120,0,.7],["f",320,130,120,-1,0],["r",100,95,120,1,.8]]}),Ur(e,o,{x:-12800,z:-200,ry:.12,w:1200,d:800,rise:200,wall:[.2,.19,.17],windows:[["f",300,130,120,0,.8],["r",0,95,120,0,.7]]}),Ur(e,o,{x:3500,z:-1500,ry:-.2,wall:[.13,.065,.05],chimney:[380,-100],porch:[300,150],door:40,windows:[["f",-380,160,120,0,.8],["f",360,110,120,1,.7],["l",60,95,120,0,.6]]}),Ur(e,o,{x:4300,z:1150,ry:-.05,wall:[.19,.18,.16],porch:[360,170],windows:[["f",-380,150,120,1,.8],["f",380,110,120,-1,0],["l",80,95,120,0,.6]]}),Ur(e,o,{x:-1e3,z:4350,ry:3.2,wall:[.13,.12,.1],porch:[460,220],door:120,chimney:[360,60],rise:230,windows:[["f",-340,170,125,1,.9],["f",440,95,120,0,.6]]}),c([215,226,452],7,430,.8,260),Ur(e,o,{x:1700,z:4500,ry:3.12,wall:[.08,.1,.12],carport:330,porch:[280,140],windows:[["f",-380,140,120,0,.7],["f",330,160,120,-1,0]]}),Ap(e,815,40,[.12,.12,.125]),e.at(0,0);{let p=[[600,1350],[-2900,-2450],[-4700,-4300],[2300,2750]],y=[.05,.05,.053],E=[.1,.097,.092],x=[[-1,.5],[-.95,.5],[-.93,9],[-.87,8.5],[-.85,1.2],[-.77,1.5],[0,5],[.77,1.5],[.85,1.2],[.87,8.5],[.93,9],[.95,.5],[1,.5]],b=w=>{let T=p.some(([I,P])=>w>I-1&&w<P+1),A=Mc/.85,C=zr(w);return x.map(([I,P])=>[w,P>6&&I<0&&T?2.4:P,C+I*A])},R=[],S=-15e3;for(;S<9e3;)R.push(S),S+=S<-6e3||S>3500?900:300;for(let[w,T]of p)R.push(w-60,w,T,T+60);R.sort((w,T)=>w-T);for(let w=0;w<R.length-1;w++){let T=b(R[w]),A=b(R[w+1]);if(!(R[w+1]-R[w]<5))for(let C=1;C<x.length-2;C++){let I=C>4&&C<7;e.quad([T[C+1],A[C+1],A[C],T[C]],I?y:E,I?.34:.28)}}let _=zr(975)-Mc;e.quad([[640,2.2,_+2],[1310,2.2,_+2],[1262,2,_-120],[688,2,_-120]],[.19,.185,.175],.35);for(let[w,T]of[[-420,130],[-3300,160],[1900,110]])e.quad([[w,5.4,zr(w)+200],[w+T,5.4,zr(w)+200],[w+T,5.4,zr(w)-60],[w,5.4,zr(w)-60]],[.028,.028,.03],.2);for(let[w,T,A]of[[-2670,-900,-2670],[-4780,700,-4500]]){let C=zr(A)-Mc-20;e.quad([[A-130,1.6,C],[A+130,1.6,C],[w+130,1.6,T],[w-130,1.6,T]],[.085,.08,.066],.4)}}{let[p,y]=Do.mailbox,E=[.11,.08,.055],x=[.05,.052,.056];e.at(p,y),e.box(-5,5,0,128,-30,-20,E,.3),e.box(-4,4,92,100,-44,30,E,.3),e.box(-11,11,101,114,-24,28,x,.08);for(let b=0;b<6;b++){let R=b/6*Math.PI,S=(b+1)/6*Math.PI,_=[Math.cos(R)*11,114+Math.sin(R)*10],w=[Math.cos(S)*11,114+Math.sin(S)*10];e.quad([[_[0],_[1],28],[_[0],_[1],-24],[w[0],w[1],-24],[w[0],w[1],28]],x,.08),e.quad([[0,114,28],[_[0],_[1],28],[w[0],w[1],28]],x,.08),e.quad([[0,114,-24],[w[0],w[1],-24],[_[0],_[1],-24]],x,.08)}e.box(11,12,110,113,-14,4,[.2,.02,.016],.05),e.box(11,12,108,116,2,9,[.2,.02,.016],.05)}let h=[],u=(p,y,E)=>{for(let x=0;x<14;x++)for(let b of[x/14,(x+1)/14])h.push(nn(p[0],y[0],b),nn(p[1],y[1],b)-E*4*b*(1-b),nn(p[2],y[2],b))},d=[.1,.078,.058];e.at(0,0),Rp.forEach(([p,y],E)=>{e.bar([p,0,y],[p,930,y],17,10,8,d),e.box(p-5,p+5,868,880,y-110,y+110,d,.3);for(let x of[-96,40,96])e.bar([p,880,y+x],[p,896,y+x],4,3,5,[.22,.2,.18]);if(E===0){e.bar([p+34,742,y+6],[p+34,828,y+6],23,23,10,[.2,.2,.2],!0);let x=[p,742,y];for(let b=1;b<=5;b++){let R=[p,742+66*Math.sin(b/5*1.5),y-200*(b/5)];e.bar(x,R,3,3,5,[.2,.2,.2]),x=R}e.box(p-13,p+13,800,815,y-262,y-194,[.24,.24,.24],.05),s.push([new M(p+14,794,y-230),210,2,[1.5,1.5,1.45]],[new M(p,7,y-230),900,3,[.075,.08,.075]]),u([p,850,y],[p+520,0,y+60],0)}else{let[x,b]=Rp[E-1];for(let R of[-96,40,96])u([x,898,b+R],[p,898,y+R],75);if(u([x,660,b-14],[p,660,y-14],95),u([x,640,b-14],[p,640,y-14],100),E===1&&!n.low)for(let R of[.05,.056,.071,.105,.112,.118,.124,.152,.19,.196,.24]){let S=[nn(x,p,R),661-380*R*(1-R),nn(b,y,R)-14],_=i()<.5?1:-1;e.bar([S[0],S[1]+3,S[2]-_*7],[S[0],S[1]+16,S[2]+_*3],2.5,5.5,5,[.012,.012,.014],!0),e.bar([S[0],S[1]+16,S[2]+_*3],[S[0],S[1]+21,S[2]+_*8],4.4,1,5,[.012,.012,.014])}}});{let p=null,y=n.low?620:1e3,E={at:0,half:1,top:1};for(let x=0;x<=y;x++){let b=nn(Math.PI+.06,-.06,x/y),R=33e3+2500*Math.sin(b*3.1),S=b*R;if(Math.abs(S-E.at)>E.half){let A=190+i()*260;E={at:S-A*.85,half:A,top:.72+i()*.34}}let _=Math.abs(S-E.at)/E.half,w=(760+260*on(b*7,.5,.5,3,9))*Math.max(.68,E.top*(1-.4*_*_*_))*(.95+i()*.1),T=[Math.cos(b)*R,w,Math.sin(b)*R];p&&e.quad([[T[0],-40,T[2]],[p[0],-40,p[2]],p,T],[.03,.042,.026],.3,[.5,.5,1,1]),p=T}}let f=new Ei({color:new he(1,.6,.32).multiplyScalar(1.4),map:m_(),vertexColors:!0,side:Rt}),m=new dt;m.setAttribute("position",new Ie(o.pos,3)),m.setAttribute("uv",new Ie(o.uv,2)),m.setAttribute("color",new Ie(o.col,3));let g=new ia,v=r.length;if(g.onBeforeCompile=p=>{p.uniforms.lampAt={value:r.map(([y,E])=>new St(y.x,y.y,y.z,E))},p.uniforms.lampK={value:r.map(y=>y[2])},p.uniforms.lampCol={value:f.color},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCol; varying vec4 vCol; varying vec3 vNbW; varying vec3 vNbN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCol = aCol; vNbW = position; vNbN = normal;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vCol; varying vec3 vNbW; varying vec3 vNbN;
uniform vec4 lampAt[${v}]; uniform float lampK[${v}]; uniform vec3 lampCol;
float nbH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float nbN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(nbH(i), nbH(i + vec2(1, 0)), f.x), mix(nbH(i + vec2(0, 1)), nbH(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <color_fragment>",`diffuseColor.rgb = vCol.rgb * vCol.rgb;
        { // stains and wear, broad and fine; above 0.5 the wall is lapped boards, a shadow under each
          float lap = step(0.5, vCol.a), gr = vCol.a - 0.5 * lap;
          vec2 q = vNbW.xz + vNbW.y * vec2(0.7, 0.4);
          float fine = 1. - smoothstep(0.3, 1.2, fwidth(q.x) * 0.09 + fwidth(q.y) * 0.09);
          diffuseColor.rgb *= 1. + gr * ((nbN(q * 0.011) - 0.5) * 1.2 + (nbN(q * 0.09) - 0.5) * 1.1 * fine);
          float by = vNbW.y / 17., bw = fwidth(by);
          diffuseColor.rgb *= 1. - lap * 0.4 * (1. - smoothstep(0.08, 0.2 + bw, fract(by))) * (1. - smoothstep(0.25, 0.7, bw));
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        for (int i = 0; i < ${v}; i++) {
          vec3 L = lampAt[i].xyz - vNbW;
          float d = length(L), near = max(0., 1. - d / lampAt[i].w);
          totalEmissiveRadiance += diffuseColor.rgb * lampCol * lampK[i] * near * near * (0.25 + 0.75 * max(dot(L / max(d, 1.), vNbN), 0.)) * 3. / (1. + d * d / 16000.);
        }`).replace("#include <lights_fragment_begin>",Gd)},g.customProgramCacheKey=()=>"street",t.add(e.mesh(g),new ne(m,f),v_(s,f.color,a)),!n.low){let p=new Fl(new dt,new as({color:789518}));p.geometry.setAttribute("position",new Ie(h,3)),t.add(p)}return{group:t,glass:f,strike:a}}function v_(n,e,t){let i=[],r=[],s=[],a=[];n.forEach(([c,h,u,d],f)=>{for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.push(c.x,c.y,c.z),r.push(m,g,h,u),s.push(...d);a.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)});let o=new dt;o.setIndex(a),o.setAttribute("position",new Ie(i,3)),o.setAttribute("corner",new Ie(r,4)),o.setAttribute("hue",new Ie(s,3));let l=new ne(o,new Tt({uniforms:{lampCol:{value:e},strike:t,lawnWind:Go},transparent:!0,depthWrite:!1,side:Rt,blending:Hi,vertexShader:`
        attribute vec4 corner; attribute vec3 hue;
        uniform vec3 lampCol; uniform float strike, lawnWind;
        varying vec2 vQ; varying vec3 vC; varying float vPool;
        void main() {
          float street = step(1.5, corner.w), pool = mod(corner.w, 2.);
          vec4 mv = viewMatrix * vec4(position + pool * vec3(corner.x, 0., -corner.y) * corner.z, 1.);
          mv.xy += (1. - pool) * corner.xy * corner.z;
          float warm = smoothstep(0.35, 1., strike);
          float hunt = 1. - 0.5 * (1. - warm) * step(0.55, fract(sin(floor(lawnWind * 5.) * 12.9898) * 43758.5453));
          vec3 lamp = mix(vec3(0.5, 0.34, 0.72), vec3(1.4, 0.86, 0.45), warm) * smoothstep(0., 0.6, strike) * hunt;
          vC = hue * mix(lampCol, lamp, street) * exp(-length(mv.xyz) * 5e-5);
          vQ = corner.xy; vPool = pool;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec2 vQ; varying vec3 vC; varying float vPool;
        void main() {
          float r = length(vQ), edge = 1. - smoothstep(0.4, 1., r);
          float halo = exp(-r * r * 90.) + 0.16 * exp(-r * r * 9.) + 0.035 * edge;
          gl_FragColor = vec4(vC * mix(halo, exp(-r * r * 4.5), vPool) * edge, 1.);
        }`}));return l.renderOrder=2,l}function x_(n){let e=[],t=[],i=[];n.forEach(([a,o,l,c,h],u)=>{for(let[d,f]of[[-1,-1],[-1,1],[1,1],[1,-1]])e.push(a+d*l,c,o+f*l),t.push(d,f,h);i.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)});let r=new dt;r.setIndex(i),r.setAttribute("position",new Ie(e,3)),r.setAttribute("dark",new Ie(t,3));let s=new ne(r,new Tt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`attribute vec3 dark; varying vec3 vD; varying float vFar;
        void main() { vD = dark; vec4 mv = modelViewMatrix * vec4(position, 1.); vFar = exp(-length(mv.xyz) * 7e-5); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vD; varying float vFar;
        void main() { float r = length(vD.xy), e = max(0., 1. - r); gl_FragColor = vec4(0., 0., 0., e * e * (3. - 2. * e) * vD.z * vFar); }`}));return s.renderOrder=1,s}function En(n,e,t,i=.6,r=2){i=Math.min(i,n/2.4,e/2.4,t/2.4);let s=n/2-i,a=e/2-i,o=Math.min(i*.9,s*.9,a*.9),l=new An;l.moveTo(-s+o,-a),l.lineTo(s-o,-a),l.absarc(s-o,-a+o,o,-Math.PI/2,0),l.lineTo(s,a-o),l.absarc(s-o,a-o,o,0,Math.PI/2),l.lineTo(-s+o,a),l.absarc(-s+o,a-o,o,Math.PI/2,Math.PI),l.lineTo(-s,-a+o),l.absarc(-s+o,-a+o,o,Math.PI,Math.PI*1.5);let c=new _i(l,{depth:Math.max(.01,t-2*i),bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:r,curveSegments:r+1});return c.translate(0,0,-Math.max(.01,t-2*i)/2),c}function pd(n,e=0){n=n.index?n.toNonIndexed():n,n.computeBoundingBox();let t=n.boundingBox,i=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],r=i.indexOf(Math.max(...i)),s=n.attributes.position,a=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){let l=[s.getX(o),s.getY(o),s.getZ(o)];a[o*3]=l[r]+e*37.1,a[o*3+1]=l[(r+1)%3]+e*11.3,a[o*3+2]=l[(r+2)%3]+e*5.7}return n.setAttribute("aGrain",new rt(a,3)),n.deleteAttribute("uv"),n}function y_(n,{tone:e=.32,key:t=""}={}){let i=n.onBeforeCompile;n.onBeforeCompile=(s,a)=>{i?.call(n,s,a),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aGrain;
varying vec3 vGrain;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain = aGrain;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGrain;
float wgH(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float wgN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(wgH(i), wgH(i + vec3(1, 0, 0)), f.x), mix(wgH(i + vec3(0, 1, 0)), wgH(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(wgH(i + vec3(0, 0, 1)), wgH(i + vec3(1, 0, 1)), f.x), mix(wgH(i + vec3(0, 1, 1)), wgH(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float wgG = 0.5;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 q = vGrain;
  float warp = wgN(q * vec3(0.04, 0.5, 0.5)) * 3.;
  float ring = fract((q.y + q.z * 0.6) * 0.9 + warp);
  float fib = wgN(q * vec3(0.08, 6., 6.));
  wgG = smoothstep(0.0, 0.35, ring) * (1. - smoothstep(0.55, 1.0, ring));
  diffuseColor.rgb *= 1. - ${e.toFixed(2)} * (0.55 * (1. - wgG) + 0.45 * fib);
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (1. - wgG) * 0.12, 0.05, 1.);`)};let r=n.customProgramCacheKey?.()||"";return n.customProgramCacheKey=()=>`${r}|wg${e}${t}`,n}function E_(){let n=[],e=0,t=new M(0,1,0),i=(d,f,m)=>{let g=new M().subVectors(m,f);d=pd(d,++e),d.applyQuaternion(new _t().setFromUnitVectors(t,g.normalize())),d.translate((f.x+m.x)/2,(f.y+m.y)/2,(f.z+m.z)/2),n.push(d)},r=(d,f,m)=>new M(d,f,m),s=(d,f,m,g,v=.6)=>i(En(m,d.distanceTo(f),g,v,1),d,f),a=(d,f,m)=>i(new Pt(m,m,d.distanceTo(f),10,1),d,f),o=(d,f,m)=>{let g=d.distanceTo(f),v=[[0,1.05],[.05,1.2],[.09,1],[.28,.92],[.31,1.25],[.335,.95],[.5,1.08],[.7,.95],[.84,.9],[.87,1.22],[.9,.95],[.985,.95],[1,.6]].map(([y,E])=>new re(m*E,(y-.5)*g)),p=new wi(v,12);i(p,d,f)},l=d=>-17-(d-44)*13/66,c=d=>-2.2*(1-(d/23)**2),h=d=>.0075*d*d;for(let d of[-23,23]){let f=new An,m=-46,g=42;f.moveTo(m,h(m)+1.5);for(let p=0;p<=24;p++){let y=m+(g-m)*p/24;f.lineTo(y,h(y))}for(let p=24;p>=0;p--){let y=m+(g-m)*p/24,E=1-Math.abs(y)/46;f.lineTo(y,h(y)+3.4+1.8*E)}let v=new _i(f,{depth:2.6,bevelEnabled:!0,bevelThickness:.4,bevelSize:.4,bevelSegments:2,curveSegments:2});v.translate(0,0,-1.3),v=pd(v,++e),v.rotateY(-Math.PI/2),v.translate(d,0,0),n.push(v)}for(let d of[-21,21])o(r(d,6.2,17),r(d,63,17),1.75),s(r(d,6.2,-17),r(d,44,-17),3.6,3.6,.7),s(r(d,43.5,-17),r(d*1.04,111,-30),3.4,3.4,.8),s(r(d,42,-18.5),r(d,42,18.5),2.4,6,.6),a(r(d,21,17),r(d,21,-17),1.05),s(r(d*1.08,64.5,l(64)-1),r(d*1.2,64.5,25),7.5,2.2,.9);s(r(-21,42,18),r(21,42,18),6,2.4,.6),s(r(-21,42,-17),r(21,42,-17),6,2.4,.6),a(r(-21,24,17),r(21,24,17),1.05),a(r(-21,24,-17),r(21,24,-17),1.05);for(let d=0;d<7;d++){let f=16.5-d*5.3,m=46.2-(16.5-f)*.06;s(r(-22.8,m,f),r(22.8,m,f),1.8,4.6,d===0?.85:.55)}s(r(-21,55,l(55)-.3),r(21,55,l(55)-.3),5,2,.6);for(let d of[-14,-7,0,7,14])s(r(d,56,l(56)+c(d)),r(d,101,l(101)+c(d)),4.4,1.4,.5);{let d=new An;d.moveTo(-23,0);for(let g=0;g<=16;g++){let v=-23+46*g/16;d.lineTo(v,7.5+3.2*(1-(v/23)**2))}d.lineTo(23,0),d.closePath();let f=new _i(d,{depth:1.6,bevelEnabled:!0,bevelThickness:.5,bevelSize:.5,bevelSegments:2,curveSegments:2});f.translate(0,0,-.8),f=pd(f,++e);let m=f.attributes.position;for(let g=0;g<m.count;g++)m.setZ(g,m.getZ(g)+c(m.getX(g)));f.rotateX(-Math.atan2(13,66)),f.translate(0,100,l(100)),n.push(f)}let u=vn(n.map(d=>{for(let f of Object.keys(d.attributes))["position","normal","aGrain"].includes(f)||d.deleteAttribute(f);return d.index?d.toNonIndexed():d}));return u.computeVertexNormals(),u}var Cp=null;function w_(n,e,t,i,r,s){Cp||=E_();let a=new ne(Cp,s);a.castShadow=a.receiveShadow=!0,a.position.set(e,r,t),a.rotation.y=i,n.add(a)}function __(n,e){let t=y_(new Cn({color:6834735,roughness:.42,clearcoat:.35,clearcoatRoughness:.4}),{tone:.5,key:"rocker"});for(let[i,r,s]of Do.rockers)w_(n,i,r,Math.PI+s,e,t)}var Ea=class{constructor({count:n=400,box:e=[10,4,10],center:t=[0,1.5,0],color:i=16770764,size:r=.035,opacity:s=.55,seed:a=1,drift:o=.08,firefly:l=!1}={}){let c=yt(a),h=new Float32Array(n*3),u=new Float32Array(n);for(let m=0;m<n;m++)h[m*3]=t[0]+(c()-.5)*e[0],h[m*3+1]=t[1]+(c()-.5)*e[1],h[m*3+2]=t[2]+(c()-.5)*e[2],u[m]=c()*100;let d=new dt;d.setAttribute("position",new rt(h,3)),d.setAttribute("phase",new rt(u,1)),this.uniforms={time:{value:0},map:{value:HE()},color:{value:new he(i)},size:{value:r},opacity:{value:s},drift:{value:o},box:{value:new M(...e)},center:{value:new M(...t)},pixelRatio:{value:1},awake:{value:1}};let f=new Tt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Hi,vertexShader:`
        uniform float time, size, drift, pixelRatio, awake; uniform vec3 box, center; attribute float phase; varying float vA;
        void main(){
          vec3 p = position;
          p.x += sin(time*0.13 + phase) * drift * 3.;
          p.z += cos(time*0.11 + phase*1.3) * drift * 3.;
          #ifdef FIREFLY
          // the common eastern firefly cruises low and dark, and every six seconds or so lights up
          // for most of a second while it dips and climbs, drawing a J in the air; then it sinks back
          float per = 5.2 + fract(phase * 7.31) * 2.6;
          float cyc = time / per + phase * 0.37;
          float k = fract(cyc) * per / 0.75, fl = min(k, 1.);
          float rest = 1. - smoothstep(1., per / 0.75, k);
          float head = phase * 2.4 + floor(cyc) * 1.9, swoop = 9. + 7. * fract(phase * 3.17);
          p.y += sin(time*0.17 + phase*2.) * drift * 2. + swoop * (fl * fl * 1.25 - 0.25 * sin(fl * 3.14159)) * rest;
          p.xz += vec2(cos(head), sin(head)) * swoop * 0.8 * smoothstep(0., 1., fl) * rest;
          #else
          p.y = center.y + mod(position.y - center.y + time * drift * 0.4 + box.y*0.5, box.y) - box.y*0.5;
          #endif
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          float ps = size * 600. * pixelRatio / max(-mv.z, 0.01);
          #ifdef FIREFLY
          // dark between flashes; the first ones are out before sunset, the rest wake as it gets darker
          vA = smoothstep(0., 0.14, fl) * (1. - smoothstep(0.6, 1., k)) * step(fract(phase * 0.613), awake);
          float lo = 1.7 * pixelRatio;
          vA *= clamp(ps / lo, 0.45, 1.);
          gl_PointSize = clamp(ps, lo, 64. * pixelRatio);
          #else
          gl_PointSize = min(ps, 64. * pixelRatio);
          vA = 0.4 + 0.6 * abs(sin(time*0.7 + phase*3.));
          #endif
          // a mote drifting right past the lens would be a huge soft blob: fade it out instead
          vA *= 1. - smoothstep(22. * pixelRatio, 56. * pixelRatio, ps);
        }`,fragmentShader:`
        uniform sampler2D map; uniform vec3 color; uniform float opacity; varying float vA;
        void main(){ vec4 t = texture2D(map, gl_PointCoord);
          #ifdef FIREFLY
          t.rgb *= 1. + 1.6 * t.a;
          #endif
          gl_FragColor = vec4(color * t.rgb, t.a * opacity * vA); }`});this.points=new ro(d,f),this.points.frustumCulled=!1,this.clock=null,l&&this.asFireflies()}asFireflies(){return this.points.material.defines.FIREFLY="",this.points.material.needsUpdate=!0,this.clock=0,this}update(n,e=1){this.uniforms.time.value=this.clock??n,this.uniforms.pixelRatio.value=e}};function M_(n,e){let t=n.length*e,i=new Float32Array(t*3),r=new Float32Array(t*3),s=new Float32Array(t),a=yt(57);n.forEach(([h,u],d)=>{for(let f=0;f<e;f++){let m=d*e+f;i.set(h,m*3),r.set(u,m*3),s[m]=a()*40}});let o=new dt;o.setAttribute("position",new rt(i,3)),o.setAttribute("wall",new rt(r,3)),o.setAttribute("phase",new rt(s,1));let l={time:{value:0},lights:{value:0},viewH:ba.viewH},c=new ro(o,new Tt({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`
        uniform float time, lights, viewH; attribute vec3 wall; attribute float phase; varying float vFlap; varying float vL; varying float vA;
        void main(){
          float t = time * (0.75 + 0.45 * fract(phase * 3.7)) + phase * 10.;
          float th = t * 2.3 + 1.3 * sin(t * 0.83 + phase) + 0.6 * sin(t * 2.9);
          float R = 12. + 7. * sin(t * 0.61 + phase * 2.) + 3. * sin(t * 3.3);
          vec3 off = vec3(wall.z, 0., -wall.x) * cos(th) * R + wall * (3. + abs(sin(th)) * R * 0.8);
          off.y = 5. * sin(t * 1.7 + phase * 5.) + 2. * sin(t * 4.1) - 3.;
          vec4 mv = modelViewMatrix * vec4(position + off, 1.);
          gl_Position = projectionMatrix * mv;
          float px = 3.2 * projectionMatrix[1][1] * viewH * 0.5 / max(-mv.z, 1.), lo = viewH / 500.;
          gl_PointSize = max(px, lo);
          vA = min(1., px / lo) * step(0.01, lights);
          vFlap = abs(sin(time * 34. + phase * 20.));
          vL = lights * (0.2 + 1.5 / (1. + dot(off, off) / 140.));
        }`,fragmentShader:`
        varying float vFlap; varying float vL; varying float vA;
        void main(){
          vec2 q = gl_PointCoord * 2. - 1.;
          q.x /= 0.3 + 0.7 * vFlap;
          float a = (1. - smoothstep(0.55, 1., length(q))) * vA;
          if (a < 0.02) discard;
          // pale wings, but darker than the lit siding behind them: they read as flickering specks
          gl_FragColor = vec4(vec3(0.5, 0.39, 0.27) * vL * (0.25 + 0.65 * vFlap), a);
        }`}));return c.frustumCulled=!1,{points:c,uniforms:l}}function b_(n){let e=n.engine.quality,t=new Ea({count:e.low?36:e.mobile?56:84,box:[1500,110,1e3],center:[-120,72,-1280],color:14086778,size:2.2,opacity:.8,drift:1.2,seed:12,firefly:!0}),i=[t,...n.fireflies.map(d=>d.asFireflies())],r=n.house.lights,s=M_([[[r.front.x,r.front.y-1,F.z1+16],[0,0,1]],[[r.back.x,r.back.y-1,F.z0-16],[0,0,-1]]],e.low?3:e.mobile?4:6),a=n.house.tv,o=yt(73),l=[.3,.34,.42],c=[.3,.34,.42],h=0,u=0;return n.scene.add(t.points,s.points),{update(d,f,m,g){if(g){if(u=d,u>h){let y=.22+o()*.85;c[0]=y*(.7+.3*o()),c[1]=y*(.8+.2*o()),c[2]=y*(.9+.3*o()),h=u+.35+o()*o()*3.6}let p=Math.min(1,f*14);for(let y=0;y<3;y++)l[y]+=(c[y]-l[y])*p}let v=1.25*(1+.05*Math.sin(u*5.3));a.value.set(l[0]*v,l[1]*v,l[2]*v);for(let p of i)p.clock=u;t.uniforms.awake.value=se(.24,.62,m.tod),t.points.visible=m.tod>.24,t.update(u,n.engine.pixelRatio),s.points.visible=m.lights>.01,s.uniforms.time.value=u,s.uniforms.lights.value=m.lights,Go.value=u}}}function T_(n,{seed:e=2,sag:t=.25}={}){let i=new wt,r=yt(e),s=n.map(([a,o])=>({pts:Ic(new M(...a),new M(...o),t*.25*(.6+r()*.6),24),r:.0012,v:.8+r()*.2}));return s.length&&i.add(Bd(s,{opacity:.85,glint:1.2})),i}function S_({wall:n,logEndZ:e,slabY:t,x1:i,zFront:r,seed:s=31}){let a=new wt,o=yt(s),l=()=>[n-.05,t+.5+Math.pow(o(),1.4)*38,e+o()*(r-e)*.8],c=()=>[n-3-o()*(n-i),t+1+Math.pow(o(),1.2)*46,e+.15],h=()=>[n-.5-Math.pow(o(),1.5)*(n-i)*.9,t+.04,e+1+Math.pow(o(),1.3)*(r-e)],u=[l,c,h],d=[];for(let f=0;f<160;f++){let m=Math.floor(o()*3),g=Math.floor(o()*3);g===m&&(g=(m+1+Math.floor(o()*2))%3);let v=new M(...u[m]()),p=new M(...u[g]());v.distanceTo(p)>28||d.push({pts:Ic(v,p,.03+o()*.07),r:7e-4+o()*6e-4,v:.6+o()*.4})}for(let f=0;f<8;f++){let m=new M(...c()),g=new M(...h());m.distanceTo(g)>30||d.push({pts:Ic(m,g,.01),r:.0016,v:1})}return[{p:[n-7,t+6,e+4],s:[16,12],r:[-1.1,.35,.1]},{p:[n-2.5,t+9,e+7],s:[12,16],r:[0,Math.PI/2+.15,.1]},{p:[n-11,t+14,e+1.5],s:[18,14],r:[-.25,.1,.3]},{p:[n-5,t+2.2,e+11],s:[14,10],r:[-1.45,.4,0]}].forEach((f,m)=>{d.push(...dm(f,s+m,.9)),a.add(fm(f,.45))}),a.add(Bd(d,{opacity:1,glint:1})),a}function kr({sets:n,count:e=60,maxLen:t=40,sheets:i=[],seed:r=7,opacity:s=.45,sag:a=[.03,.07]}){let o=new wt,l=yt(r),c=[],h=0,u=0,d=Math.round(e*1.8);for(;u<d&&h++<d*20;){let f=Math.floor(l()*n.length),m=Math.floor(l()*n.length);m===f&&(m=(f+1)%n.length);let g=new M(...n[f](l)),v=new M(...n[m](l)),p=g.distanceTo(v);if(p>t||p<2)continue;let y=l()<.12;c.push({pts:Ic(g,v,(a[0]+l()*a[1])*(y?.4:1)),r:y?.0018:6e-4+l()*7e-4,v:y?1:.55+l()*.45}),u++}return i.forEach((f,m)=>{c.push(...dm(f,r*31+m,.6)),o.add(fm(f,.3+s*.2))}),c.length&&o.add(Bd(c,{opacity:1,glint:1})),o}function dm(n,e,t=1){let i=new _t().setFromEuler(new Bt(...n.r)),r=new M(n.s[0]/2,0,0).applyQuaternion(i),s=new M(0,n.s[1]/2,0).applyQuaternion(i),a=Math.round(Math.min(320,Math.max(40,n.s[0]*n.s[1]*.9))*t);return Dw(new M(...n.p),r,s,{count:a,seed:e,r:8e-4})}function fm(n,e){let t=new _t().setFromEuler(new Bt(...n.r));return kw(new M(...n.p),new M(n.s[0]/2,0,0).applyQuaternion(t),new M(0,n.s[1]/2,0).applyQuaternion(t),{opacity:e})}var R_={cellar:{ceph:[.2,.12,.22],abd:[.17,.15,.48],legLen:[4.3,3.2,2.6,3.4],legR:.05,knee:.75,body:9205344,bodyDark:4864814,leg:7232586,band:4864814,bands:!1,kneeDark:3023384,kneePale:14076854},funnel:{ceph:[.32,.2,.4],abd:[.34,.27,.5],legLen:[2.6,2.3,2.2,2.8],legR:.085,knee:.55,body:8018494,bodyDark:4008476,leg:9070150,band:3811354,bands:!0}};function fi(n,e){let t=n.attributes.position,i=new Float32Array(t.count*3),r=new he;for(let s=0;s<t.count;s++)e(r,t.getX(s),t.getY(s),t.getZ(s),s),i.set([r.r,r.g,r.b],s*3);return n.setAttribute("color",new rt(i,3)),n.deleteAttribute("uv"),n}function Pp(n="cellar",{seed:e=5,scale:t=1,rig:i=!1}={}){let r=R_[n],s=yt(e),a=[],o=[],l=[],c=E=>o.push({g:E,fn:()=>[0,0,1,0]}),h=E=>new he(E),u=new Kt(1,14,10);u.scale(...r.ceph),u.translate(0,r.ceph[1]*.6,r.ceph[2]*.55),a.push(fi(u,(E,x,b)=>E.copy(h(r.body)).lerp(h(r.bodyDark),Math.max(0,Math.min(1,.6-b*2+(Math.abs(x)<.04?.5:0)))))),c(u);let d=new Kt(1,16,12);d.scale(...r.abd),d.translate(0,r.abd[1]*.85,-r.abd[2]*.95),a.push(fi(d,(E,x,b,R)=>{let S=Math.abs(Math.sin((R+Math.abs(x)*1.6)*14))>.7&&b>r.abd[1]*.9?1:0;E.copy(h(r.body)).lerp(h(r.bodyDark),.25+S*.5+(s()-.5)*.15)})),c(d);let f=[32,68,112,150].map(E=>E*Math.PI/180);for(let E of[-1,1])for(let x=0;x<4;x++){let b=f[x]+(s()-.5)*.12,R=r.legLen[x]*(.95+s()*.1),S=new M(E*Math.sin(b),0,Math.cos(b)),_=new M(E*r.ceph[0]*.8*Math.sin(b),r.ceph[1]*.5,r.ceph[2]*.55+r.ceph[2]*.7*Math.cos(b)),w=R*.3,T=R*.32,A=R*.3,C=R*.08,I=_.clone().addScaledVector(S,w*.55).add(new M(0,w*r.knee,0)),P=I.clone().addScaledVector(S,T*.85).add(new M(0,-T*.35,0)),D=P.clone().addScaledVector(S,A*.9);D.y=.02;let U=D.clone().addScaledVector(S,C);U.y=0;let O=new xn([_,I,P,D,U],!1,"catmullrom",.2),z=20,W=Ut.detail()<1?4:6,J=new Mi(O,z,r.legR*(x===0||x===3?1:.92),W,!1),ee=J.attributes.position,fe=W+1;for(let ue=0;ue<=z;ue++){let be=ue/z,Fe=O.getPoint(be),Pe=1-be*.55;for(let it=0;it<fe;it++){let ce=ue*fe+it,ye=new M().fromBufferAttribute(ee,ce).sub(Fe).multiplyScalar(Pe).add(Fe);ee.setXYZ(ce,ye.x,ye.y,ye.z)}}fi(J,(ue,be,Fe,Pe,it)=>{let ce=Math.floor(it/fe)/z,ye=r.bands&&(Math.abs(ce-.3)<.05||Math.abs(ce-.62)<.05||Math.abs(ce-.88)<.04);if(ue.copy(h(ye?r.band:r.leg)).lerp(h(r.bodyDark),ce>.93?.6:0),r.kneePale){let N=Math.min(Math.abs(ce-.25),Math.abs(ce-.5));N<.034&&ue.lerp(h(N<.014?r.kneeDark:r.kneePale),N<.014?.85:.55)}}),a.push(J);let ve=0,K=1/0,le=new M;for(let ue=0;ue<=100;ue++){O.getPointAt(ue/100,le);let be=le.distanceToSquared(I);be<K&&(K=be,ve=ue/100)}let Re=l.length;l.push({hip:_.clone(),knee:I.clone(),dir:S.clone(),front:x===0,len:R*t}),o.push({g:J,fn:ue=>{let be=Math.floor(ue/fe)/z,Fe=Math.min(1,Math.max(0,(be-(ve-.06))/.12)),Pe=Fe*Fe*(3-2*Fe);return[1+2*Re,2+2*Re,1-Pe,Pe]}})}for(let E of[-1,1]){let x=new Wl(r.legR*.9,r.ceph[2]*.5,3,5);x.rotateX(Math.PI/2-.4),x.translate(E*r.ceph[0]*.35,r.ceph[1]*.4,r.ceph[2]*1.3),a.push(fi(x,b=>b.copy(h(r.bodyDark)))),c(x)}if(i)for(let{g:E,fn:x}of o){let b=E.attributes.position.count,R=new Uint16Array(b*4),S=new Float32Array(b*4);for(let _=0;_<b;_++){let[w,T,A,C]=x(_);R[_*4]=w,R[_*4+1]=T,S[_*4]=A,S[_*4+1]=C}E.setAttribute("skinIndex",new Js(R,4)),E.setAttribute("skinWeight",new Ie(S,4))}let m=vn(a);m.computeVertexNormals(),m.scale(t,t,t);let g=new Ee({vertexColors:!0,roughness:.55,metalness:0});if(n==="cellar"&&Fo(g,{tint:16770756,amount:.8}),!i)return new ne(m,g);let v=new Cr,p=[v];for(let E of l){let x=new Cr,b=new Cr;x.position.copy(E.hip).multiplyScalar(t),b.position.copy(E.knee).sub(E.hip).multiplyScalar(t),v.add(x),x.add(b),p.push(x,b),E.lift=new M().crossVectors(E.dir,new M(0,1,0)).normalize()}let y=new no(m,g);return y.add(v),y.bind(new io(p)),y.userData.dynamic=!0,y.userData.legs=l,y.userData.reach=r.abd[2]*t,y}var Vi=new M(0,1,0),Ip=new _t,Hp=new _t,pc=Math.PI/180;function A_(n,e){let t=n.userData.legs;if(!t)return;let i=n.userData.idle;if(!i){let d=yt(911+t.length);i=n.userData.idle={rnd:d,last:e,at:n.getWorldPosition(new M),whirl:0,spin:0,calm:0,next:e+1.5+d()*3,body:0,bodyFrom:0,bodyTo:0,bodyT0:0,bodyDur:0,leg:t.map(()=>({swing:0,from:0,to:0,lift:0,amp:0,t0:-1,dur:0}))}}let r=i.rnd,s=Math.min(.05,Math.max(0,e-i.last));e-i.last>1&&(i.next=Math.max(i.next,e+.8+r()*2.5)),i.last=e,i.whirl<.02&&e>i.calm&&Ut.near(i.at)<7&&(i.whirl=1,i.calm=e+7),i.whirl=Math.max(0,i.whirl-s/2.8),i.spin+=s*(8+26*i.whirl);let a=n.userData.reach*.42*i.whirl*i.whirl*(3-2*i.whirl),o=Math.cos(i.spin)*a,l=Math.sin(i.spin)*a,c=(d,f)=>{let m=i.leg[d],g=t[d].front;m.from=m.swing,m.to=Math.max(-4.5,Math.min(4.5,m.swing+(r()-.5)*(g?7:5))),m.amp=(g?7:4.5)+r()*(g?5:3),m.t0=f,m.dur=(g?.55:.45)+r()*.45};if(e>=i.next){let d=r(),f=t.length,m=r()<.5?0:f/2,g=()=>(r()<.45?m:m+1+Math.floor(r()*3))%f;if(d<.55)c(g(),e);else if(d<.8){let v=g();c(v,e),c((v+f/2)%f,e+.15+r()*.3)}else{i.bodyFrom=i.body,i.bodyTo=Math.max(-1.4,Math.min(1.4,i.body+(r()-.5)*1.6)),i.bodyT0=e,i.bodyDur=.7+r()*.4;let v=2+Math.floor(r()*2);for(let p=0;p<v;p++)c(Math.floor(r()*f),e+.1+p*(.2+r()*.2))}i.next=e+2.5+r()*4.5}let h=d=>d*d*(3-2*d);if(i.bodyDur>0){let d=Math.min(1,Math.max(0,(e-i.bodyT0)/i.bodyDur));i.body=i.bodyFrom+(i.bodyTo-i.bodyFrom)*h(d),d>=1&&(i.bodyDur=0)}let u=n.skeleton.bones;u[0].quaternion.setFromAxisAngle(Vi,i.body*pc),u[0].position.set(o,Math.sin(i.spin*2)*a*.2,l);for(let d=0;d<t.length;d++){let f=i.leg[d];if(f.t0>=0&&e>=f.t0){let m=Math.min(1,(e-f.t0)/f.dur);f.lift=Math.sin(Math.PI*m)*f.amp,f.swing=f.from+(f.to-f.from)*h(Math.min(1,m*1.15)),m>=1&&(f.t0=-1,f.lift=0,f.swing=f.to)}Ip.setFromAxisAngle(Vi,f.swing*pc+(o*t[d].lift.x+l*t[d].lift.z)/(t[d].len*.85)),Hp.setFromAxisAngle(t[d].lift,f.lift*pc),u[1+2*d].quaternion.multiplyQuaternions(Ip,Hp),u[2+2*d].quaternion.setFromAxisAngle(t[d].lift,-.55*f.lift*pc)}}function Lp(n,e,t,i){let r=new M(...t).normalize(),s=new M(...i);s.addScaledVector(r,-s.dot(r)).normalize();let a=new M().crossVectors(r,s);return n.matrixAutoUpdate=!1,n.matrix.makeBasis(a,r,s).setPosition(new M(...e).addScaledVector(r,.15)),n.matrixWorldNeedsUpdate=!0,n}function ms(n,e,t,i,r,s,a=.9){let o=e-n,l=i-t,c=Math.min(a,o/4,l/4,(r+2)/3),h=new An;h.moveTo(n+c,t+c),h.lineTo(e-c,t+c),h.lineTo(e-c,i-c),h.lineTo(n+c,i-c),h.closePath();let u=new _i(h,{depth:r+2-2*c,bevelEnabled:c>.01,bevelThickness:c,bevelSize:c,bevelSegments:2,curveSegments:1});u.rotateX(Math.PI/2),u.translate(0,r-c,0),u.computeVertexNormals();let d=u.attributes.position,f=u.attributes.normal,m=new Float32Array(d.count*2);for(let v=0;v<d.count;v++){let p=d.getX(v),y=d.getY(v),E=d.getZ(v),x=Math.abs(f.getX(v)),b=Math.abs(f.getY(v)),R=Math.abs(f.getZ(v));b>=x&&b>=R?(m[v*2]=(p-n)/o,m[v*2+1]=(i-E)/l):x>=R?(m[v*2]=(f.getX(v)>0?E-t:i-E)/o,m[v*2+1]=(y+2)/l):(m[v*2]=(f.getZ(v)>0?p-n:e-p)/o,m[v*2+1]=(y+2)/l)}u.setAttribute("uv",new rt(m,2)),u.setAttribute("uv1",new rt(m,2));let g=new ne(u,s);return g.receiveShadow=!0,g}var ei=[mr[0][0]-2.5,0,mr[0][2]-7],wn={R:10.5,H:4.6,spread:1.38,hole:1.45,rim:2.5,top:0};function bo(n){return wn.R*(1+.1*Math.sin(3*n+1.3)+.06*Math.sin(5*n+.4)+.035*Math.sin(9*n+2.1))}function dr(n,e,t=!1){let i=n-ei[0],r=e-ei[2],s=Math.hypot(i,r),a=bo(Math.atan2(r,i)),o=s/a;if(o>wn.spread)return t?.02:null;let l=wn.H*Math.pow(Math.max(0,1-o*o),1.2),c=.7*se(wn.spread,.9,o),h=se(wn.spread,1.05,o),u=h*Math.min(1,l/1.6+.35),d=l+c+(on(n*.26,3.1,e*.26,3,5)-.5)*1.7*u+(on(n*1.05,7.7,e*1.05,2,9)-.5)*.75*u+(on(n*3.2,1.3,e*3.2,1,13)-.5)*.22*h;d+=1.15*Math.exp(-(((s-wn.rim)/.8)**2))*(.75+.5*on(n*.8,5.5,e*.8,2,17));let f=se(wn.hole*1.45,wn.hole*1.02,s),m=se(wn.hole*1.04,wn.hole*.72,s);return d-=.35*f,d=d+(.45-d)*Math.pow(m,.8),d-.04}wn.top=dr(ei[0]+wn.rim,ei[2]);function bc(n,e,t=1.8){for(let i=0;i<mr.length-1;i++){let[r,,s]=mr[i],[a,,o]=mr[i+1],l=a-r,c=o-s,h=Math.max(0,Math.min(1,((n-r)*l+(e-s)*c)/(l*l+c*c)));if(Math.hypot(n-r-l*h,e-s-c*h)<t)return!0}return Math.hypot(n-ei[0],e-ei[2])<12}function pa({cx:n,cz:e,w:t,d:i,count:r,seed:s=3,height:a=[4,10],avoid:o=null,segs:l=4,wide:c=1}){let h=yt(s),u=new Yt(1,1,1,l);u.translate(0,.5,0);let d=u.attributes.position;for(let _=0;_<d.count;_++){let w=d.getY(_);d.setX(_,d.getX(_)*Math.min(1,.55+w*1.8)*Math.min(1,(1-w)*2.2+.07)),d.setZ(_,w*w*.3)}u.computeVertexNormals();let f=new Ee({color:16777215,roughness:.56,side:Rt}),m={time:{value:0}};f.onBeforeCompile=_=>{_.uniforms.time=m.time,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform float time;
varying float vGH, vBX, vBH, vCut, vFar;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        // a blade is folded along its midrib, not flat: turn the normal out toward each edge
        objectNormal = normalize(objectNormal + vec3((uv.x - 0.5) * 1.5, 0., 0.));`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vGH = position.y; vBX = uv.x - 0.5;
        vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.);
        // steady sway, plus gusts: soft fronts that roll across the lawn from the field
        float gust = pow(max(sin(ip.z * 0.0042 - ip.x * 0.0013 + time * 0.85), 0.), 5.) * (0.6 + 0.4 * sin(time * 0.31 + ip.x * 0.003));
        float w = sin(time*1.1 + ip.x*0.021 + ip.z*0.017) * 0.5 + sin(time*2.3 + ip.x*0.06) * 0.2 + gust * 1.4;
        transformed.z += w * position.y * position.y * 0.5;
        transformed.x += w * position.y * 0.12;
        // no two blades stand alike: each bows over by its own amount, the tall ones most
        vBH = fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453);
        float bow = (0.06 + 0.5 * vBH * vBH) * position.y * position.y;
        transformed.z += bow * length(instanceMatrix[1].xyz);
        transformed.y -= bow * 0.3;
        // two in five were cut by the mower and end square, the rest taper to a point
        vCut = step(0.6, fract(vBH * 13.7));
        transformed.x *= 1. + 6. * vCut * step(0.99, position.y);
        // seen from across the yard they sink into the lawn they grow out of
        vFar = smoothstep(400., 1150., distance(ip.xyz, cameraPosition));
        transformed *= 1. - vFar;`);let w=f.userData.baked?"bakeGlowVis":"1.";_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying float vGH, vBX, vBH, vCut, vFar;`).replace("#include <color_fragment>",`#include <color_fragment>
        // dark down among the stems, lighter and a little dry toward the tip; a midrib and fine veins
        diffuseColor.rgb *= mix(mix(0.2, 1., smoothstep(0., 0.75, vGH)), 0.8, vFar);
        diffuseColor.rgb *= (0.8 + 0.2 * smoothstep(0.03, 0.2, abs(vBX))) * (1. + 0.05 * sin(vBX * 44.));
        diffuseColor.rgb *= mix(vec3(1.), vec3(1.22, 1.1, 0.72), smoothstep(0.72, 1., vGH) * 0.4);
        // the end the mower tore dries to tan
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.19, 0.145, 0.085), smoothstep(0.88, 0.97, vGH + 0.03 * sin(vBX * 31. + vBH * 40.)) * (0.35 + 0.5 * vCut));
        // the odd blade gone to straw, and a paler underside
        diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)) * vec3(2.1, 1.7, 0.85), smoothstep(0.9, 0.97, fract(vBH * 7.31)) * 0.75);
        diffuseColor.rgb *= gl_FrontFacing ? 1. : 0.86;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        {
          float back = pow(max(dot(-geometryViewDir, directionalLights[0].direction), 0.), 4.);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.25, 0.55) * directionalLights[0].color * back * smoothstep(0.15, 0.9, vGH) * 0.75 * ${w};
        }
        #endif`)},f.customProgramCacheKey=()=>"grass5";let g=new Vt(u,f,r),v=new Ge,p=new _t,y=new Bt,E=new M,x=new M,b=new he,R=[];for(let _=0;_<r/40;_++)R.push([n+(h()-.5)*t,e+(h()-.5)*i]);let S=0;for(let _=0;_<r;_++){let w=null;if(h()<.7){let O=R[Math.floor(h()*R.length)],z=h()*6.283,W=Math.pow(h(),.7)*3.6;x.set(O[0]+Math.cos(z)*W,0,O[1]+Math.sin(z)*W),w=1.571-z}else x.set(n+(h()-.5)*t,0,e+(h()-.5)*i);if(Math.abs(x.x-n)>t/2||Math.abs(x.z-e)>i/2||o&&o(x.x,x.z))continue;let T=Math.min(1-Math.abs(x.x-n)/(t/2),1-Math.abs(x.z-e)/(i/2));if(T<.4&&h()>Math.pow(T/.4,1.5))continue;let A=(h()-.5)*.35,C=h();y.set(A,w===null?C*Math.PI*2:w+(C-.5)*1.8,(h()-.5)*.35),p.setFromEuler(y);let I=on(x.x/140,.5,x.z/140,3,21),P=(a[0]+h()*(a[1]-a[0]))*(.55+.45*Math.min(1,T/.4))*(1+I*.25);E.set((.21+h()*.21)*c,P,1),g.setMatrixAt(S,v.compose(x,p,E));let D=h()<.08+Math.max(0,-I)*.2?1:0,U=Math.max(0,on(x.x/60+9,1.5,x.z/60,2,5))*.6;b.setRGB(.062+h()*.036+D*.075+U*.035,.092+h()*.05+D*.04+I*.02+U*.02,.029+h()*.018+D*.012-U*.008),g.setColorAt(S,b),S++}return g.count=S,g.receiveShadow=!0,g.computeBoundingSphere(),{mesh:g,uniforms:m}}function C_({cellR:n=.3,radius:e=5.3,seed:t=7}={}){let i=yt(t),r=new wt,s=Ut.detail(),a=PE(),o=new M,l=new M,c=new _t,h=Math.sqrt(3)*n,u=Math.ceil(e/h)+1,d=new Map,f=P=>new Ee({map:a.map,normalMap:s>0?a.normalMap:null,vertexColors:!0,roughness:.95,...P}),m=(P,D=6)=>{let U=new dt,O=D+1,z=[],W=[],J=[],ee=[];return P.forEach(([fe,ve,K],le)=>{for(let Re=0;Re<O;Re++){let ue=Re/D*Math.PI*2,be=nn(.95,Math.cos(Math.PI/6)/Math.cos((ue+1e-6)%(Math.PI/3)-Math.PI/6),Math.min(1,(fe/n)**2));if(z.push(Math.sin(ue)*fe*be,ve,Math.cos(ue)*fe*be),W.push(Re/D,ve*1.4+fe),J.push(K,K,K),le&&Re<D){let Fe=le*O+Re,Pe=Fe-O;ee.push(Pe,Fe,Pe+1,Pe+1,Fe,Fe+1)}}}),U.setAttribute("position",new Ie(z,3)),U.setAttribute("uv",new Ie(W,2)),U.setAttribute("color",new Ie(J,3)),U.setIndex(ee),qr(U)};for(let P=-u;P<=u;P++)for(let D=-u;D<=u;D++){let U=h*(P+D/2),O=n*1.5*D,z=Math.hypot(U*.9,O*1.1);z<=e*(.9+i()*.12)&&d.set(P+","+D,{row:P,k:D,x:U,z:O,d:z,depth:1.1+(1-z/e)+i()*.15})}let g=[...d.values()],v=g.filter(({row:P,k:D})=>[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]].some(([U,O])=>!d.has(P+U+","+(D+O)))),p=[],y=[];for(let P of g){let D=P.d/e+.16*on(P.x*.5,3.1,P.z*.5,2,13);D>.14&&D<.4&&i()<.55?p.push(P):D<.66&&i()<.55&&y.push(P)}let E=new Ge,x=new he,b=new he(11840154),R=new he(9072466),S=(P,D,U,O,z)=>{let W=new Vt(P,D,U.length);return U.forEach((J,ee)=>{O(J),W.setMatrixAt(ee,E.compose(o,c,l)),W.setColorAt(ee,z(J))}),W.receiveShadow=!0,r.add(W),W},_=P=>x.copy(b).lerp(R,se(-.35,.45,on(P.x*.45,7.7,P.z*.45,2,29))).multiplyScalar(.8+.3*Ud(P.row,P.k,3)),w=P=>(o.set(P.x,0,P.z),l.set(1,P.depth,1)),T=f();S(m([[n,-.74,.3],[n,-.985,.7],...s>0?[[n*.94,-1.012,1.05]]:[],[n*.86,-.995,.95],[n*.83,-.86,.4],[n*.8,-.05,.02]]),T,g,w,_),S(m([[n*.97,0,.55],[n*1.005,-.5,.8],[n*1.005,-.985,.9]]),T,v,w,_).castShadow=!0,S(m([[n*.96,.02,.5],[n*.8,-.07,.85],[n*.45,-.13,1],[.001,-.15,1]],s>0?12:6),f({map:null,normalMap:null}),p,P=>(o.set(P.x,-P.depth,P.z),l.set(1,.8+.5*i(),1)),()=>x.set(7432282).multiplyScalar(.72+.4*i()));let A=new Kt(n*.7,s>0?14:9,s>0?10:7);fi(A,(P,D,U)=>{let O=-U/(n*.7);P.setRGB(.36,.3,.2).multiplyScalar((.1+.9*se(0,.85,O))*(.86+.14*Math.cos(O*34))),O>.96&&P.setRGB(.2,.115,.05)}),S(A,new Ee({vertexColors:!0,roughness:.42}),y,P=>(o.set(P.x,-P.depth+.42+i()*.3,P.z),l.set(1,.8,1),c.setFromEuler(new Bt((i()-.5)*1.5,0,(i()-.5)*1.5))),()=>x.setScalar(.8+.2*i()));let C=new wi([[.1,1.9],[.13,1.1],[.22,.72],[.8,.5],[e*.55,.3],[e*.9,.08],[e*.93,-.12],[0,-.03]].map(([P,D])=>new re(P,D)).reverse(),s>0?36:22);C.scale(1/.92,1,1/1.12),fi(C,(P,D,U)=>P.copy(b).lerp(R,.45).multiplyScalar(U<.02?.12:.8));let I=new ne(C,new Ee({vertexColors:!0,roughness:.95,side:Rt}));return I.castShadow=!0,r.add(I),r}function P_(n,e){let[t,i,r,s]=Uo[5];return n.onBeforeCompile=a=>{a.uniforms.clumpTex=zd(e).clumpTex,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDriveW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDriveW = position.xz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vDriveW; uniform sampler2D clumpTex;`).replace("#include <map_fragment>",`#include <map_fragment>
        { vec4 k = texture2D(clumpTex, vDriveW / 440.);
          float wheel = abs(abs(abs(vDriveW.x - ${((t+i)/2).toFixed(1)}) - 132.) - 72.) + (k.g - 0.5) * 22.;
          float packed = 1. - smoothstep(10., 34., wheel);
          diffuseColor.rgb *= mix(0.72 + 0.62 * k.r, 0.66 + 0.1 * k.g, packed);
          float side = min(min(vDriveW.x - ${t.toFixed(1)}, ${i.toFixed(1)} - vDriveW.x), min(vDriveW.y - ${r.toFixed(1)}, ${s.toFixed(1)} - vDriveW.y));
          float over = 1. - smoothstep(0., 0.34, side / 62. + (k.r - 0.42) * 0.9);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.062, 0.050, 0.034), vec3(0.050, 0.062, 0.022), smoothstep(0.45, 0.6, k.g)) * (0.5 + k.r), over * 0.85); }`)},n.customProgramCacheKey=()=>"drive",n}function Dp(n,e,{blades:t=6,wide:i=.2,carpet:r=0,from:s=45}={}){let a=yt(83),o=[],l=[],c=[];for(let E=0;E<t;E++){let x=E/t*6.283+a()*.9,b=.05+a()*.3,R=.12+a()*.5,S=.55+a()*.45,_=x+1.57+(a()-.5)*1.6,w=a(),T=o.length/3;for(let[A,C]of[[0,.8],[.5,1],[1,.12]]){let I=b+R*A*A;for(let P of A<1?[-1,1]:[1])o.push(Math.cos(x)*I,S*A*(1-.12*A),Math.sin(x)*I),l.push(Math.cos(_)*C*i*P,Math.sin(_)*C*i*P,A,w)}c.push(T,T+1,T+2,T+1,T+3,T+2,T+2,T+3,T+4)}let h=new Ql,u=e.length,d=new Float32Array(u*4),f=new Float32Array(u);e.forEach((E,x)=>{for(let b=0;b<4;b++)d[x*4+b]=E[b];f[x]=E[4]}),h.setAttribute("position",new Ie(o,3)),h.setAttribute("normal",new Ie(new Float32Array(o.length),3)),h.setAttribute("blade",new Ie(l,4)),h.setAttribute("root",new Ui(d,4)),h.setAttribute("tone",new Ui(f,1)),h.setIndex(c);let m=new Ee({roughness:1,envMapIntensity:.35,side:Rt}),g={value:0},v={value:new re};m.onBeforeCompile=E=>{Object.assign(E.uniforms,zd(n),{time:g,tuftAt:v,viewH:ba.viewH}),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 blade, root; attribute float tone;
        uniform float time, viewH; uniform vec2 tuftAt;
        varying vec4 vTuft; varying float vTuftAlong;
        ${im}`).replace("#include <beginnormal_vertex>",`
        vec2 tw = root.xy; float th = root.w * smoothstep(${s.toFixed(1)}, ${(s*1.8).toFixed(1)}, cameraPosition.y);
        ${r?`tw = tuftAt + mod(root.xy - tuftAt + ${(r/2).toFixed(1)}, ${r.toFixed(1)}) - ${(r/2).toFixed(1)};
        { vec2 e = abs(tw - tuftAt) / ${(r/2).toFixed(1)}; th *= 1. - smoothstep(0.6, 1., max(e.x, e.y)); }`:""}
        vec4 yd = yardAt(tw), cl = texture2D(clumpTex, tw / 440.);
        float state = yd.a * 2. - 1.;
        ${r?"th *= smoothstep(0.02, 0.06, yd.r) * (1. - 0.8 * clamp(state, 0., 1.)) * (0.62 + 0.75 * cl.r);":""}
        vec2 lean = yd.gb * 2. - 1.;
        float bt = blade.z, cy = cos(root.z), sy = sin(root.z);
        vec2 off = vec2(cy * position.x - sy * position.z, sy * position.x + cy * position.z);
        vec2 across = vec2(cy * blade.x - sy * blade.y, sy * blade.x + cy * blade.y);
        float sway = sin(time * 1.1 + tw.x * 0.021 + tw.y * 0.017) * 0.05 + turfGust(tw) * 0.22;
        off += (lean * 0.4 + vec2(0.25, 1.) * sway) * bt * bt;
        vec3 tuft = vec3(tw.x + off.x * th, position.y * th, tw.y + off.y * th);
        // never thinner than most of a pixel, so far blades stay grass instead of sparkle
        float far = distance(tuft, cameraPosition), wd = length(across);
        across *= max(1., 0.7 * far / (viewH * projectionMatrix[1][1] * wd)) * min(1., th);
        tuft.xz += across;
        vec3 objectNormal = normalize(vec3(off.x * 0.45, 1., off.y * 0.45));
        { float k = fract(blade.w * 7.3 + tone * 3.7);
          float worn = max(smoothstep(0.86, 0.9, k) * 0.9, clamp(state, 0., 1.) * 0.55);
          vec3 c = turfTint(worn, clamp(-state, 0., 1.), cl.r * 0.7 + cl.g * 0.5 - 0.1 + (k - 0.4) * 0.3);
          vTuftAlong = turfSheen(lean, tw);
          float lit = mix(0.6, 2.15, bt * bt) * (0.7 + 0.55 * tone);
          vTuft = vec4(c * mix(lit, 1.2, smoothstep(900., 3000., far) * 0.75) * (1. + 0.22 * vTuftAlong), bt); }`).replace("#include <begin_vertex>","vec3 transformed = tuft;"),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vTuft; varying float vTuftAlong;`).replace("#include <color_fragment>",`diffuseColor.rgb = vTuft.rgb;
        turfAlong = vTuftAlong;
        turfOpen = 0.2 + 0.9 * vTuft.a;`).replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;"),rm(E,m)},m.customProgramCacheKey=()=>`tufts${r}|${s}`;let p=new ne(h,m),y=new M;return p.count=u,p.frustumCulled=!1,p.receiveShadow=!0,p.onBeforeRender=(E,x,b)=>{if(h.instanceCount=b.position.y>s?p.count:0,!r)return;y.setFromMatrixColumn(b.matrixWorld,2);let R=(b.position.y*1.5+r*.36)/(Math.hypot(y.x,y.z)||1);v.value.set(b.position.x-y.x*R,b.position.z-y.z*R)},{mesh:p,uniforms:{time:g}}}function I_(n){let e=yt(91),t=[],i=(r,s,a)=>{Fd(r,s)<.2||bc(r,s,7)||t.push([r,s,e()*6.283,(4.5+e()*e()*6.5)*(.7+.3*a),e()])};for(let[r,s,a,o]of Uo){let l=s-r,c=o-a,h=2*(l+c);for(let u=e()*n;u<h;u+=n*(.45+e()*1.1)){let d=Math.pow(e(),1.7),f=.6+(1-d)*13;e()<.12||(u<l?i(r+u,a-f,d):u<l+c?i(s+f,a+u-l,d):u<2*l+c?i(r+u-l-c,o+f,d):i(r-f,a+u-2*l-c,d))}}for(let[r,s,a]of Sa)if(Math.hypot(r,s)<3e3)for(let o=0,l=260/n;o<l;o++){let c=e()*6.283,h=24*a+1+e()*e()*26;i(r+Math.cos(c)*h,s+Math.sin(c)*h,1)}return t}function H_(n){let e=yt(97),t=new Yt(1,1,2,4),i=t.attributes.position,r=t.attributes.uv,s=new Float32Array(n*2),a=new Ee({map:Od(),alphaTest:.5,side:Rt,roughness:.85}),o=new Vt(t,a,n),l=new Ge,c=new _t,h=new Bt,u=new M,d=new M,f=new he,m=Sa.filter(([g,v])=>Math.hypot(g,v)<2900);for(let g=0;g<i.count;g++)i.setZ(g,.5*i.getX(g)**2+.35*i.getY(g)**2),r.setXY(g,r.getX(g)/2,r.getY(g)/2);t.rotateX(-Math.PI/2),t.computeVertexNormals();for(let g=0,v=0;g<n&&v<n*20;v++){let p,y,E=e();if(E<.45){let R=m[Math.floor(e()*m.length)],S=e()*6.283,_=40+Math.sqrt(e())*330;p=R[0]+Math.cos(S)*_,y=R[1]+Math.sin(S)*_}else if(p=-1500+e()*3e3,y=-300+e()*2300,E<.8&&Math.abs(Fd(p,y)-9)>14)continue;let x=3;for(let[R,S,_,w,T]of Uo)p>R&&p<S&&y>_&&y<w&&(x=T?T+.5:-1);if(x<0)continue;let b=6.5+e()*5;h.set((e()-.5)*.7,e()*6.283,(e()-.5)*.7,"YXZ"),o.setMatrixAt(g,l.compose(u.set(p,x,y),c.setFromEuler(h),d.set(b,b*(e()<.3?-.8:1),b))),o.setColorAt(g,f.setRGB(1,.92,.84).multiplyScalar(.75+e()*.6)),s[g*2]=e()<.5?0:.5,s[g*2+1]=e()<.5?0:.5,g++}return t.setAttribute("leafCell",new Ui(s,2)),a.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 leafCell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv += leafCell;`)},a.customProgramCacheKey=()=>"fallen",o.receiveShadow=!0,o}function L_(n){let e,t=new wt;t.name="grounds";let i=n.texSize,r=yt(21),s=-1962,a=6e4-s,o=16e4,l=sw(n),c=n.low?1.5:1,h=new ne(new Yt(o,a,64,24),l);h.rotation.x=-Math.PI/2,h.position.z=s+a/2,h.receiveShadow=!0,t.add(h);let u=Rd(i,7,[.52,.5,.47]),d=pr("concrete"),f=(X,B)=>d?aw(new Ee({...ui(d,{w:X,h:B}),color:15526112}),{period:3,amount:.12}):new Ee({...di(u,X/70,B/70),roughness:.94,normalScale:new re(.6,.6)}),m=Gt.slab,g=(X,B)=>d?Mo(sm(Qp(new Ee({...ui({...d,size:[90,90]},{w:X,h:B}),color:15526112,normalScale:new re(.9,.9)}),u.normalMap,{scale:5.5,strength:.3}),{mean:[.1469,.1271,.0992]}),{broom:X>B?"z":"x",pores:!0}):new Ee({...di(u,X/36,B/36),roughness:.94,normalScale:new re(.8,.8)});t.add(ms(m.x0,m.x1,m.z0,m.z1,m.top,g(m.x1-m.x0,m.z1-m.z0))),t.add(ms(It.x0,It.x1,It.z0,It.z1,It.top,g(It.x1-It.x0,It.z1-It.z0))),t.add(ms(sn.x-60,sn.x+60,F.z1+150,F.z1+900,3,f(120,750)));{let X=Cd();X.repeat.set(550/180,2e3/180),t.add(ms(700,1250,F.z1-300,F.z1+1700,1.2,P_(new Ee({map:X,roughness:.95,color:14209736}),n)))}let v=new Ee({color:1907481,roughness:1});for(let X=It.x0+150;X<It.x1;X+=150){let B=new ne(new vt(.5,.2,It.z1-It.z0),v);B.position.set(X,It.top+.01,(It.z0+It.z1)/2),t.add(B)}for(let X=F.z1+300;X<F.z1+900;X+=150){let B=new ne(new vt(118,.2,1.1),v);B.position.set(sn.x,3.01,X),t.add(B)}let p=DE(512,41),y=pr("mulch"),E=(X,B)=>y?new Ee({...ui(y,{w:X,h:B})}):new Ee({...di(p,X/60,B/60),roughness:.95}),x=[[F.x0,sn.x-110,F.z1,F.z1+110],[sn.x+110,F.x1,F.z1,F.z1+110],[F.x0+80,It.x0-10,F.z0-100,F.z0]];for(let[X,B,Q,ie]of x){let Me=new ne(new vt(B-X,3,ie-Q),E(B-X,ie-Q));Me.position.set((X+B)/2,1.5,(Q+ie)/2),Me.receiveShadow=!0,t.add(Me);let ae=new ne(new vt(B-X,6,3),new Ee({color:2828326,roughness:.8}));ae.position.set((X+B)/2,3,ie>0?ie:Q),t.add(ae)}let b=a_(n.low?512:1024),R=[[-520,F.z1+55],[-310,F.z1+55],[-60,F.z1+60],[330,F.z1+58],[520,F.z1+55],[-420,F.z0-50],[-260,F.z0-52]],S=[],_=new Ge,w=new _t;for(let[X,B]of R)for(let Q=0;Q<3;Q++){let ie=34+r()*16;S.push([X+(r()-.5)*40,ie*.7,B+(r()-.5)*20,ie]),r()}{let X=d_(S,b,n),[B,,Q]=At.bucket;for(let[Me,ae,Te,ze]of[[62,30,9,.6],[75,41,8,2.4],[70,27,7,4.4]])X.card(new M(B+Me,2.75,Q+ae),new M(Math.cos(Te),0,Math.sin(Te)),new M(-Math.sin(Te),.02,Math.cos(Te)),Te*.7,Te,new M(0,1,0),Mn.fallen,.25,ze*.1,.8);let ie=X.mesh(um(b,n,!1));ie.receiveShadow=!0,t.add(ie)}let T=At.fenceZ,A=AE(512,15,[.3,.22,.16]),C=pr("fence"),I=C?new Ee({...ui(C,{w:14,h:182})}):new Ee({...di(A,1,2),roughness:.9}),P=new Ge,D=new Ei({color:new he(1,.66,.36).multiplyScalar(6),fog:!1}),U=new Kt(3.2,10,8),O=new as({color:328965}),z=[[-900,T+30],[-250,T+60],[450,T+30]],W=[];for(let[X,B]of z){let Q=new ne(new vt(10,300,10),I);Q.position.set(X,150,B),Q.castShadow=!0,t.add(Q)}for(let X=0;X<z.length-1;X++){let B=new M(z[X][0],290,z[X][1]),Q=new M(z[X+1][0],290,z[X+1][1]),ie=[];for(let Me=0;Me<=22;Me++){let ae=Me/22,Te=B.clone().lerp(Q,ae);Te.y-=Math.sin(ae*Math.PI)*45,ie.push(Te),Me%2===0&&Me>0&&Me<22&&W.push(Te.clone().setY(Te.y-6))}t.add(new ta(new dt().setFromPoints(ie),O))}let J=new Vt(U,D,W.length);W.forEach((X,B)=>{P.makeTranslation(X.x,X.y,X.z),J.setMatrixAt(B,P)}),t.add(J);let ee=pr("bark"),fe=ee?new Ee({...ui(ee,{w:45,h:66}),color:8747628}):new Ee({...di(LE(512,37),2,4),roughness:1});for(let X=0;X<Sa.length*1218;X++)r();let ve=g_(n);t.add(u_(n,b),ve.group),n.low||t.add(x_([...S.map(([X,,B,Q])=>[X,B,Q*1.75,3.25,.42]),...Sa.map(([X,B,Q])=>[X,B,120*Q,.8,.6]),...Do.myrtles.map(([X,B,Q])=>[X,B,90*Q,.8,.5]),[...Do.mailbox,34,.8,.5]])),__(t,It.top);let K=new Pt(1,1,1,22,1),le=(()=>{let X=document.createElement("canvas");X.width=X.height=256;let B=X.getContext("2d"),Q=yt(51),ie=B.createRadialGradient(256/2+6,256/2-4,4,256/2,256/2,256/2);ie.addColorStop(0,"#96724a"),ie.addColorStop(.55,"#a88258"),ie.addColorStop(.86,"#8f6b44"),ie.addColorStop(.92,"#4a3320"),ie.addColorStop(1,"#2a1c10"),B.fillStyle=ie,B.fillRect(0,0,256,256);for(let ae=0;ae<26;ae++){let Te=6+ae*4.3+Q()*2;B.strokeStyle=`rgba(60,38,20,${.18+Q()*.25})`,B.lineWidth=.8+Q()*1.4,B.beginPath(),B.ellipse(256/2+6-ae*.25,256/2-4+ae*.15,Te,Te*(.96+Q()*.06),Q(),0,Math.PI*2),B.stroke()}for(let ae=0;ae<7;ae++){let Te=Q()*Math.PI*2,ze=30+Q()*70;B.strokeStyle="rgba(25,15,8,0.8)",B.lineWidth=1+Q()*2,B.beginPath(),B.moveTo(256/2+Math.cos(Te)*(256/2-14),256/2+Math.sin(Te)*(256/2-14)),B.lineTo(256/2+Math.cos(Te)*(256/2-14-ze),256/2+Math.sin(Te)*(256/2-14-ze)),B.stroke()}B.fillStyle="rgba(120,115,105,0.18)",B.fillRect(0,0,256,256);let Me=new gn(X);return Me.colorSpace=Ot,Me.anisotropy=4,Me})(),Re=new Ee({map:le,roughness:.95}),ue=new Vt(K,fe,26),be=0,Fe=F.x0-4,Pe=F.z0+4;for(let X=0;X<4;X++)for(let B=0;B<7-X&&!(be>=26);B++){let Q=6+r()*2.5,ie=Fe-9-B*15-X*7.5+(r()-.5)*2,Me=Gt.slab.top+Q+X*13;_.compose(new M(ie,Me,Pe+33),w.setFromEuler(new Bt(Math.PI/2+(r()-.5)*.08,0,(r()-.5)*.1)),new M(Q,64+r()*6,Q)),ue.setMatrixAt(be,_);let ae=new he().setHSL(.07+(r()-.5)*.03,.06+r()*.14,.45+r()*.2);ue.setColorAt(be++,ae.multiplyScalar(1.7))}ue.count=be,ue.castShadow=!0,ue.receiveShadow=!0,t.add(ue);let it=new Vt(new Ir(1,28),Re,be),ce=new _t().setFromEuler(new Bt(-Math.PI/2,0,0));for(let X=0;X<be;X++){ue.getMatrixAt(X,_);let B=new M,Q=new _t,ie=new M;_.decompose(B,Q,ie);let Me=new M(0,1,0).applyQuaternion(Q),ae=new _t().setFromAxisAngle(new M(0,0,1),r()*Math.PI*2);it.setMatrixAt(X,new Ge().compose(B.addScaledVector(Me,ie.y/2+.15),Q.clone().multiply(ce).multiply(ae),new M(ie.x*1.002,ie.x*1.002,1))),it.setColorAt(X,new he().setHSL(.08+(r()-.5)*.03,.08+r()*.16,.6+r()*.3).multiplyScalar(1.3))}t.add(it);let ye=Gt.anchor,N=[];for(let X=0;X<16;X++){let B=[F.x0-3-r()*22,Gt.slab.top+3+r()*30,Pe+66+r()*3],Q=[F.x0-2-r()*14,Gt.slab.top+.05,Pe+70+r()*12];N.push([B,Q])}for(let X=0;X<10;X++)N.push([[F.x0-2.3,Gt.slab.top+2+r()*24,Pe+70+r()*14],[F.x0-6-r()*10,Gt.slab.top+.05,Pe+66+r()*18]]);t.add(T_(N.slice(0,8),{seed:3,sag:.05})),t.add(S_({wall:F.x0-2.2,logEndZ:Pe+65.2,slabY:Gt.slab.top,x1:F.x0-34,zFront:Pe+92}));{let X=F.x0-2.35,B=F.z0;t.add(kr({seed:12,count:45,maxLen:30,sets:[ie=>[X,58+ie()*34,B+6+ie()*60],ie=>[X-6-ie()*40,56+ie()*6,B+8+ie()*58]],sheets:[{p:[X-9,66,B+30],s:[26,18],r:[-.9,1.2,.2]},{p:[X-4,72,B+52],s:[18,16],r:[0,Math.PI/2,.15]},{p:[X-22,30,Pe+65.6],s:[14,11],r:[0,0,.3]},{p:[X-47,18,Pe+65.6],s:[16,12],r:[.05,0,-.4]},{p:[X-36,44,Pe+65.6],s:[12,10],r:[0,.05,.9]},{p:[X-63,31,Pe+65.6],s:[13,10],r:[0,0,.1]}]}));let Q=ie=>F.ridge-Math.abs(ie)*F.pitch;t.add(kr({seed:19,count:60,maxLen:45,opacity:.32,sets:[ie=>{let Me=B-1+ie()*55;return[X,262+ie()*(Q(Me)-266),Me]},ie=>{let Me=B-1+ie()*55;return[X-2-ie()*30,Q(Me)-.4,Me]},ie=>[X-2-ie()*30,F.soffit-.3,B-2-ie()*46]],sheets:[{p:[X-10,300,B+14],s:[44,34],r:[.3,Math.PI/2+.7,.4]},{p:[X-15,287,B-10],s:[40,28],r:[-1.2,.5,.2]},{p:[X-6,314,B+36],s:[34,26],r:[.2,Math.PI/2+.4,-.3]}]}))}{let X=F.x0-2.3,B=Q=>{let ie=Q();return[-607-ie*30,21+ie*37+Q()*2,-362+Q()*30]};t.add(kr({seed:71,count:70,maxLen:26,opacity:.5,sag:[.04,.12],sets:[Q=>[X,22+Q()*46,-362+Q()*30],B,Q=>[X-1-Q()*6,62+Q()*8,-360+Q()*28]],sheets:[{p:[-610,33,-350],s:[12,22],r:[-Math.PI/2+.1,0,.75]},{p:[-613,43,-340],s:[10,12],r:[-Math.PI/2+.2,0,.6]}]})),e=Lp(Pp("cellar",{seed:7,scale:2.6,rig:!0}),[-611,40.5,-338],[-.4,.45,.8],[.15,-1,.1]),t.add(e)}{let X=F.x0+6,B=F.z0-2.2,Q=F.z0-F.overhang-7.5,ie=F.soffit,Me=F.x0+2.5,ae=F.z0-9.5,Te=(te,Le)=>Ce=>te+Math.pow(Ce(),1.1)*(Le-te),ze=(te,Le,Ce,Xe,xt=[])=>kr({seed:te,count:Math.round(Xe*1.6),maxLen:16,opacity:.6,sag:[.06,.16],sets:[ft=>[Me+.05,Te(Le,Ce)(ft),ae+ft()*(B-ae)],ft=>[Me+1+Math.pow(ft(),1.6)*11,Te(Le,Ce)(ft),B-.05],ft=>[Me-ft()*2,Te(Le,Ce)(ft),ae-.05]],sheets:xt}),lt=(te,Le,Ce=8)=>({p:[Me+3,te,(B+ae)/2],s:[Ce,Le],r:[0,2.36,-.1]}),V=new wt;V.add(ze(41,62,100,50,[lt(76,16),lt(92,9,6)])),V.add(ze(43,118,140,22,[lt(128,8,6)])),V.add(ze(44,160,184,26,[lt(170,12)])),V.add(ze(47,206,224,20,[lt(214,9)])),V.add(ze(51,236,262,26,[lt(248,12)]));let He=te=>[Me+1+te()*14,262+te()*20,B-1-te()*14];V.add(kr({seed:48,count:46,maxLen:30,opacity:.45,sets:[He,te=>[X-4+te()*28,ie-.2,B-1-te()*40],te=>[X+te()*30,252+te()*30,B-.05],te=>[Me+.05,250+te()*32,ae+te()*(B-ae)]],sheets:[{p:[X+4,268,-414],s:[15,11],r:[.15,-2.41,.12]},{p:[X+9,274,-424],s:[12,9],r:[-1.1,-2.6,.1]}]})),V.add(kr({seed:49,count:9,maxLen:70,opacity:.55,sets:[He,te=>[X-40+te()*80,ie-.2,B-2-te()*44],te=>[X-30+te()*60,225+te()*50,B-.05]]}));let oe=-(F.x1+36);V.add(kr({seed:50,count:40,maxLen:34,opacity:.42,sets:[te=>[oe+te()*26,289.5,Q+(te()-.5)*8],te=>[F.x0-2.3-te()*30,ie-.2,B-2-te()*40],te=>[F.x0-2.3,250+te()*30,F.z0+te()*28],te=>[F.x0+te()*12,250+te()*30,B-.05]],sheets:[{p:[F.x0-8,274,B-9],s:[22,16],r:[.4,-2.36,.2]}]})),t.add(V);{let te=F.x0-9,Le=F.x0-2.2,Ce=F.z0+2,Xe=(xe,_e)=>Ne=>xe+Math.pow(Ne(),1.15)*(_e-xe),xt=(xe,_e,Ne,Ke,Ue=[])=>kr({seed:xe,count:Ke,maxLen:18,opacity:.55,sag:[.05,.14],sets:[Ae=>[te+Ae()*(Le-te),Xe(_e,Ne)(Ae),Ce+.05],Ae=>[Le-.05,Xe(_e,Ne)(Ae),Ce+.3+Math.pow(Ae(),1.5)*12],Ae=>[te-.05,Xe(_e,Ne)(Ae),Ce-Ae()*3]],sheets:Ue}),ft=(xe,_e,Ne=10)=>({p:[(te+Le)/2-.4,xe,Ce+3.6],s:[Ne,_e],r:[.05,-.79,.06]}),$=new wt;$.add(xt(61,62,100,70,[ft(72,18),ft(90,12,8)])),$.add(xt(62,100,135,40,[ft(118,10,8)])),$.add(xt(63,134,172,64,[ft(152,24),ft(140,10,7)])),$.add(xt(64,172,215,30,[ft(196,9,7)])),$.add(xt(65,215,262,36,[ft(244,14,9)])),t.add($)}t.add(Lp(Pp("funnel",{seed:9,scale:1.9}),[X+5,268.5,-414.3],[-.64,-.12,-.76],[.3,1,-.2]))}{let X=new ls(1,1),B=X.attributes.position;for(let ae=0;ae<B.count;ae++){let Te=new M().fromBufferAttribute(B,ae);Te.multiplyScalar(.78+.45*on(Te.x*1.7+3,Te.y*1.7,Te.z*1.7,2,31)),B.setXYZ(ae,Te.x,Te.y,Te.z)}X=ep(X.deleteAttribute("normal").deleteAttribute("uv")),X.computeVertexNormals();let Q=new Vt(X,new Ee({color:16777215,roughness:.86}),300),ie=new he;for(let ae=0;ae<300;ae++){let Te=.06+Math.pow(r(),3.2)*.42,ze=r();_.compose(new M(ye[0]+(r()-.5)*70,Gt.slab.top+Te*.3,ye[2]+(r()-.5)*90),w.setFromEuler(new Bt(r()*6,r()*6,r()*6)),new M(Te*(.8+r()*.5),Te*(.45+r()*.3),Te*(.8+r()*.5))),Q.setMatrixAt(ae,_),ie.setRGB(.34,.32,.3).lerp(new he(.42,.33,.24),ze<.35?.8:0).lerp(new he(.16,.15,.15),ze>.8?.7:0).multiplyScalar(.8+r()*.45),Q.setColorAt(ae,ie.convertSRGBToLinear())}Q.castShadow=!0,Q.receiveShadow=!0,t.add(Q);let Me=new Vt(new Yl(1,0),new Ee({color:16777215,roughness:.9}),700);for(let ae=0;ae<700;ae++){let Te=.018+r()*.035,ze=r()*6.28,lt=Math.pow(r(),.7)*48;_.compose(new M(ye[0]+Math.cos(ze)*lt*.8,Gt.slab.top+Te*.25,ye[2]+Math.sin(ze)*lt),w.setFromEuler(new Bt(r()*6,r()*6,r()*6)),new M(Te,Te*.6,Te)),Me.setMatrixAt(ae,_),Me.setColorAt(ae,ie.setScalar(.25+r()*.35).convertSRGBToLinear())}Me.receiveShadow=!0,t.add(Me)}{let X=Od(),B=new Ee({map:X,alphaTest:.5,side:Rt,roughness:.82,color:16777215}),Q=[{cell:0,len:15,wid:15,cup:.035,curl:.3},{cell:1,len:12,wid:12,cup:.06,curl:.25},{cell:2,len:14,wid:14,cup:.025,curl:.3},{cell:3,len:12,wid:12,cup:.25,curl:.12}],ie=[9,7,5,6],Me=new he;Q.forEach((ae,Te)=>{for(let ze=0;ze<2;ze++){let lt=new Yt(1,1,10,14),V=lt.attributes.position,He=lt.attributes.uv,oe=ae.cup*(ze?1.6:.8),te=ae.curl*(ze?1.3:.6);for(let Xe=0;Xe<V.count;Xe++){let xt=V.getX(Xe),ft=V.getY(Xe),$=oe*(2*xt)**2*ae.wid+te*Math.max(0,Math.abs(ft)-.25)**2*ae.len+.08*Math.sin(xt*9+ft*7)*(ze+.5);V.setXYZ(Xe,xt*ae.wid,ft*ae.len,$)}for(let Xe=0;Xe<He.count;Xe++){let xt=V.getX(Xe)/ae.wid+.5,ft=V.getY(Xe)/ae.len+.5;He.setXY(Xe,(ae.cell%2+xt)/2,(1-Math.floor(ae.cell/2))/2+ft/2)}lt.rotateX(-Math.PI/2),lt.computeVertexNormals();let Le=Math.ceil(ie[Te]/2),Ce=new Vt(lt,B,Le);for(let Xe=0;Xe<Le;Xe++){let xt=r()*6.28,ft=12+Math.pow(r(),.8)*46,$=.75+r()*.5;_.compose(new M(ye[0]-10+Math.cos(xt)*ft,Gt.slab.top+.06,ye[2]+Math.sin(xt)*ft*1.2),w.setFromEuler(new Bt((r()-.5)*.12,r()*6.28,(r()-.5)*.12,"YXZ")),new M($,$*(r()<.2?-1:1),$)),Ce.setMatrixAt(Xe,_);let xe=r(),_e=Math.hypot(ye[0]-10+Math.cos(xt)*ft-ye[0],(ye[2]+Math.sin(xt)*ft*1.2-ye[2])*.8)<46?.62:1;Ce.setColorAt(Xe,Me.setRGB(.6,.58,.56).lerp(new he(.42,.4,.38),xe).multiplyScalar((.8+r()*.3)*_e))}Ce.castShadow=!0,Ce.receiveShadow=!0,t.add(Ce)}})}let[Se,,me]=At.bucket,Oe=(()=>{let X=document.createElement("canvas");X.width=512,X.height=256;let B=X.getContext("2d"),Q=yt(88);B.fillStyle="#fff",B.fillRect(0,0,512,256);let ie=B.createLinearGradient(0,256,0,256*.55);ie.addColorStop(0,"rgba(78,64,44,0.75)"),ie.addColorStop(.18,"rgba(96,92,60,0.42)"),ie.addColorStop(.55,"rgba(120,118,90,0.12)"),ie.addColorStop(1,"rgba(120,118,90,0)"),B.fillStyle=ie,B.fillRect(0,0,512,256);for(let ae=0;ae<900;ae++){let Te=Q()*512,ze=256-Math.pow(Q(),2.2)*256*.4,lt=.4+Q()*1.6;B.fillStyle=`rgba(70,56,38,${.15+Q()*.4})`,B.beginPath(),B.arc(Te,ze,lt,0,Math.PI*2),B.fill()}for(let ae=0;ae<70;ae++){let Te=Q()*512,ze=20+Q()*150,lt=.6+Q()*2.5,V=B.createLinearGradient(0,4,0,4+ze);V.addColorStop(0,`rgba(105,96,80,${.08+Q()*.14})`),V.addColorStop(1,"rgba(105,96,80,0)"),B.fillStyle=V,B.fillRect(Te,4,lt,ze)}for(let ae=0;ae<40;ae++){let Te=Q()*512,ze=256*(.15+Q()*.6);B.strokeStyle=`rgba(255,255,255,${.12+Q()*.2})`,B.lineWidth=.6+Q(),B.beginPath(),B.moveTo(Te,ze),B.lineTo(Te+6+Q()*26,ze+(Q()-.5)*4),B.stroke()}B.fillStyle="rgba(60,50,38,0.35)",B.fillRect(0,0,512,3);let Me=new gn(X);return Me.colorSpace=Ot,Me.wrapS=Li,Me.anisotropy=4,Me})(),ke=new Cn({color:12367528,map:Oe,roughness:.66,clearcoat:.12,side:Rt}),ot=new Cn({color:11117461,roughness:.6,clearcoat:.15}),Ve=new ne(new Pt(At.bucketR,At.bucketR-2.5,At.bucketH,96,1,!0),ke);Ve.position.set(Se,At.bucketH/2,me),Ve.castShadow=!0,Ve.receiveShadow=!0,t.add(Ve);let k=X=>At.bucketR-2.5+2.5*(X/At.bucketH);for(let[X,B,Q]of[[At.bucketH-.5,.6,.6],[At.bucketH-3.4,.32,1.05],[At.bucketH-4.8,.32,1.05]]){let ie=new ne(new ho(k(X)+B*Q,B,8,96),ot);ie.rotation.x=Math.PI/2,ie.position.set(Se,X,me),t.add(ie)}let L=new Ee({color:7039074,roughness:.45,metalness:.8});for(let X of[-1,1]){let B=new ne(new vt(1.2,3.2,2.4),ot);B.position.set(Se+X*(k(At.bucketH-3)+.6),At.bucketH-3,me),t.add(B)}let j=new ne(new ho(k(At.bucketH-3)+1.3,.18,6,48,Math.PI),L);j.position.set(Se,At.bucketH-3,me),j.rotation.set(Math.PI/2+1.25,0,0),t.add(j);{let X=new wi([[0,.4],[14.6,.4],[15.4,1],[17.5,4.3],[18.1,4.6],[18.3,5.1],[17.9,5.5],[17.2,5.4],[16.7,4.8],[15.9,3.1],[15.1,1.6],[0,1.4]].map(ae=>new re(...ae)),n.low?28:48),B=X.attributes.position,Q=[];for(let ae=0;ae<B.count;ae++){let Te=Math.hypot(B.getX(ae),B.getZ(ae)),ze=B.getY(ae),lt=Te>15&&ze>2.9&&ze<5&&Te<17?1:0,V=.8+.35*on(B.getX(ae)*.2,ze*.4,B.getZ(ae)*.2,2,3);Q.push(nn(.15,.3,lt)*V,nn(.07,.24,lt)*V,nn(.045,.19,lt)*V)}X.setAttribute("color",new Ie(Q,3));let ie=new ne(X,new Ee({vertexColors:!0,roughness:.92})),Me=new ne(new Ir(15.9,32),new $l({color:2759186,specular:1973270,shininess:70}));ie.position.set(Se+70,0,me+36),ie.castShadow=!n.low,ie.receiveShadow=!0,Me.rotation.x=-Math.PI/2,Me.position.set(Se+70,2.7,me+36),t.add(ie,Me)}let pe=At.grass,ge=pa({wide:c,cx:pe.cx,cz:pe.cz,w:pe.w,d:pe.d,count:Math.floor(62e3*n.density),height:[4,11],avoid:(X,B)=>Math.hypot(X-Se,B-me)<At.bucketR+1||Math.hypot(X-Se-70,B-me-36)<18||Math.hypot(X-Gn.pos[0]+2,B-Gn.pos[2]-3)<10.5||Math.hypot(X+213,B+944.5)<5||bc(X,B)});t.add(ge.mesh);{let X=yt(61),B=n.low?34:52,Q=n.low?72:120,ie=[],Me=[],ae=[],Te=new he;for(let Ae=0;Ae<=B;Ae++)for(let Ze=0;Ze<Q;Ze++){let et=Ze/Q*Math.PI*2,st=Math.pow(Ae/B,1.7)*wn.spread*bo(et),tt=ei[0]+Math.cos(et)*st,ut=ei[2]+Math.sin(et)*st,Ye=dr(tt,ut,!0);ie.push(tt,Ye,ut);let Et=st/bo(et),bt=on(tt*.9,Ye*.9,ut*.9,2,23),Ct=se(4.6,1.6,st)*.75+.35*(on(tt*.35,1.7,ut*.35,2,41)>.56?1:0)*se(1,.5,Et),ct=se(.75,1.3,Et);Te.setRGB(.38,.275,.19).lerp(new he(.2,.135,.09),Math.min(1,Ct)),Te.lerp(new he(.25,.19,.13),ct*.6),Te.multiplyScalar(.82+bt*.36);let H=se(wn.hole*1.12,wn.hole*.8,st),G=se(wn.top-1.5,1.5,Ye);Te.multiplyScalar((1-.7*H)*(1-.92*H*G)),Te.convertSRGBToLinear(),Me.push(Te.r,Te.g,Te.b)}for(let Ae=0;Ae<B;Ae++)for(let Ze=0;Ze<Q;Ze++){let et=Ae*Q+Ze,st=Ae*Q+(Ze+1)%Q,tt=et+Q,ut=st+Q;ae.push(et,st,tt,st,ut,tt)}let ze=new dt;ze.setAttribute("position",new Ie(ie,3)),ze.setAttribute("color",new Ie(Me,3)),ze.setIndex(ae),ze.computeVertexNormals();let lt=Aa(new Ee({vertexColors:!0,roughness:1}),{scale:3.4,bump:.13,tone:.6,key:"mound2"}),V=new ne(ze,lt);V.receiveShadow=V.castShadow=!0,t.add(V);{let Ae=yt(61),Ze=n.low?420:n.mobile?700:1100,et=new ls(1,n.low||n.mobile?0:1),st=et.attributes.position;for(let Ct=0;Ct<st.count;Ct++){let ct=new M().fromBufferAttribute(st,Ct);ct.multiplyScalar(1+(on(ct.x*2,ct.y*2,ct.z*2,2,5)-.5)*.5),st.setXYZ(Ct,ct.x,ct.y,ct.z)}et.computeVertexNormals();let tt=new Vt(et,new Ee({color:16777215,roughness:1}),Ze),ut=new Ge,Ye=new _t,Et=new Bt,bt=new he;for(let Ct=0;Ct<Ze;Ct++){let ct=Ae()*Math.PI*2,H=Ae(),G=H<.45?wn.hole*1.05+Math.pow(Ae(),1.6)*3.4:H<.9?Ae()*bo(ct)*1.05:bo(ct)*(1+Ae()*.45),Y=ei[0]+Math.cos(ct)*G,Z=ei[2]+Math.sin(ct)*G,q=dr(Y,Z,!0)??.1,we=(H<.45?.08:.06)+Ae()*Ae()*(H<.45?.2:.14),De=H<.45?1:Ae()<.3?.6:0;Et.set(Ae()*6,Ae()*6,Ae()*6),ut.compose(new M(Y,Math.max(.1,q)+we*.3,Z),Ye.setFromEuler(Et),new M(we,we*(.65+Ae()*.3),we)),tt.setMatrixAt(Ct,ut),bt.setRGB(.38,.275,.19).lerp(new he(.19,.13,.085),De).multiplyScalar(.75+Ae()*.45),tt.setColorAt(Ct,bt.convertSRGBToLinear())}tt.castShadow=!n.low,tt.receiveShadow=!0,t.add(tt)}let He=[new M(ei[0],.12,ei[2]),...mr.map(([Ae,,Ze])=>new M(Ae,.12,Ze))],oe=new xn(He),te=80,Le=1.9,Ce=[],Xe=[],xt=[];for(let Ae=0;Ae<=te;Ae++){let Ze=Ae/te,et=oe.getPointAt(Ze),st=oe.getTangentAt(Ze),tt=new M(-st.z,0,st.x).normalize(),ut=Le*(.8+.4*Math.sin(Ze*17.3)*Math.sin(Ze*5.1));for(let Ye of[-1,1])Ce.push(et.x+tt.x*ut*Ye,et.y,et.z+tt.z*ut*Ye),Xe.push((Ye+1)/2,Ze*26);if(Ae<te){let Ye=Ae*2;xt.push(Ye,Ye+1,Ye+2,Ye+1,Ye+3,Ye+2)}}let ft=new dt;ft.setAttribute("position",new Ie(Ce,3)),ft.setAttribute("uv",new Ie(Xe,2)),ft.setIndex(xt),ft.computeVertexNormals();let $=256,xe=Hn(Hn(Hn(new Float32Array($*$),$,64,71,.38),$,31,72,.34),$,11,75,.28),_e=Hn(Hn(new Float32Array($*$),$,9,73,.6),$,26,74,.4),Ne=new Uint8Array($*$*4);for(let Ae=0;Ae<$;Ae++)for(let Ze=0;Ze<$;Ze++){let et=Ae*$+Ze,st=1-Math.abs(Ze/($-1)*2-1),tt=.5+.62*xe[et]+(X()-.5)*.16;Ne[et*4]=255*bn(.45*tt),Ne[et*4+1]=255*bn(.35*tt),Ne[et*4+2]=255*bn(.252*tt),Ne[et*4+3]=225*se(.24,.72,st+(_e[et]-.5)*.8+(xe[et]-.5)*.45)*se(0,.2,st)}let Ke=Ro(Ne,$,!0),Ue=new ne(ft,new Ee({map:Ke,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));Ue.receiveShadow=!0,Ue.renderOrder=1,t.add(Ue)}let de=pa({wide:c,cx:150,cz:-720,w:700,d:120,count:Math.floor(26e3*n.density),height:[3,8],seed:9,avoid:bc});t.add(de.mesh);let je=pa({wide:c,cx:Gt.slab.x0-60,cz:-100,w:120,d:700,count:Math.floor(14e3*n.density),height:[3,8],seed:13});t.add(je.mesh);let Be=[pa({wide:c,cx:Gn.pos[0]+16,cz:Gn.pos[2]-22,w:100,d:100,count:Math.floor(9500*n.density),height:[4,11],seed:31,segs:3,avoid:(X,B)=>Math.hypot(X-Gn.pos[0]+2,B-Gn.pos[2]-3)<10.5}),pa({wide:c,cx:80,cz:-735,w:130,d:210,count:Math.floor(26e3*n.density),height:[3,9],seed:37,segs:3,avoid:(X,B)=>bc(X,B,3.1)}),pa({wide:c,cx:Se,cz:me,w:170,d:170,count:Math.floor(15e3*n.density),height:[4,11],seed:43,segs:3,avoid:(X,B)=>Math.hypot(X-Se,B-me)<At.bucketR+1||Math.hypot(X-Se-70,B-me-36)<18})],qe=[Dp(n,I_(n.low?7:n.mobile?4.6:3.4),n.low?{blades:5,wide:.3}:{})];if(!n.low){let X=yt(101),B=n.tier==="high"&&!n.mobile,Q=B?1500:1200;qe.push(Dp(n,Array.from({length:B?2e4:8e3},()=>[X()*Q,X()*Q,X()*6.283,4+X()*2.6+(X()<.03?4:0),X()]),{blades:B?6:5,wide:B?.2:.26,carpet:Q,from:110}))}t.add(H_(n.low?48:130));for(let X of[...Be,...qe])t.add(X.mesh);return{group:t,grass:[ge,de,je,...Be,...qe],bulbs:W,bulbMat:D,nbWin:ve.glass,streetLamp:ve.strike,cellar:e}}var Hc=At.bucketR-2.5,D_=At.bucketR,Nn=At.bucketH-6,fs=n=>Hc+(D_-Hc)*(n/At.bucketH);function U_(){let n=[],e=new Kt(.075,10,8);e.scale(1,.9,.85),e.translate(0,-.7,0),n.push(e);let t=new Kt(.12,12,10);t.scale(1,.85,.9),t.translate(0,-.56,0),n.push(t);for(let a=0;a<8;a++){let o=.075-a*.004,l=new Kt(o,8,6);l.scale(1,1.25,1),l.translate(0,-.43+a*.052,0),n.push(l)}let i=new Pt(.018,.028,.14,6);i.translate(.02,-.03,0),i.rotateZ(-.35),n.push(i);let r=new ki(.02,.09,5);r.rotateZ(2.4),r.translate(-.05,-.04,0),n.push(r);let s=vn(n.map(a=>a.index?a.toNonIndexed():a));return s.computeVertexNormals(),s}function k_(n,e){let t=new wt,[i,,r]=At.bucket,s=yt(23),a=new ne(new Ir(Hc+.1,40),new Ee({color:4866352,roughness:.95}));a.rotation.x=-Math.PI/2,a.position.set(i,.6,r),t.add(a);let o=Nn+.35-.6,l=new ne(new Pt(fs(Nn+.35)-.05,Hc-.05,o,96,1,!0),new Ee({color:8156254,roughness:.8,side:un}));l.position.set(i,.6+o/2,r),t.add(l);let c=new ne(new Pt(fs(Nn+.4)-.06,fs(Nn+.05)-.06,.35,96,1,!0),new Ee({color:3879718,roughness:.6,side:un}));c.position.set(i,Nn+.22,r),t.add(c);let h=new Kt(1,8,6),u=new Cn({color:328965,roughness:.35,clearcoat:.7,clearcoatRoughness:.2}),d=240,f=new Vt(h,u,d),m=new Ge,g=new _t,v=new Bt,p=new M,y=new M;for(let ee=0;ee<d;ee++){let fe=(s()-.5)*(s()<.75?1.6:4.5),ve=Nn+.2+Math.pow(s(),1.6)*2.3,K=fs(ve)*Math.cos(Math.PI/96)-.012;y.set(i-Math.sin(fe)*K,ve,r+Math.cos(fe)*K),v.set(0,Math.PI-fe,0,"YXZ"),g.setFromEuler(v);let le=new _t().setFromAxisAngle(new M(0,0,1),(s()-.5)*1.6);g.multiply(le);let Re=.042+s()*.014;p.set(Re,.02,.016),f.setMatrixAt(ee,m.compose(y,g,p))}t.add(f);let E=new Ee({color:2827806,roughness:.45,metalness:0}),x=n.low?8:13,b=new Vt(U_(),E,x);b.frustumCulled=!1;let R=[];for(let ee=0;ee<x;ee++){let fe=(s()-.5)*2.6,ve=3+s()*9;R.push({x:i+Math.sin(fe)*ve,z:r-Math.cos(fe)*ve,yaw:s()*6.28,lean:.35+s()*.5,size:.8+s()*.35,seed:s()*100,period:5+s()*6})}t.add(b);let S=e.map(()=>new M),_={time:{value:0},bulbsV:{value:S}},w=new Cn({color:3813922,roughness:.03,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5,transparent:!0,opacity:.5}),T=e.length;w.onBeforeCompile=ee=>{ee.uniforms.time=_.time,ee.uniforms.bulbsV=_.bulbsV,ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
uniform float time; uniform vec3 bulbsV[${T}];
float bwH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          vec3 pv = -vViewPosition;
          vec3 wp = (inverse(viewMatrix) * vec4(pv, 1.)).xyz;
          vec2 q = wp.xz;
          vec3 rip = vec3(sin(q.x * 1.7 + time * 1.3) + 0.7 * sin(q.y * 2.3 - time * 1.1) + 0.3 * sin((q.x + q.y) * 4.1 + time * 2.7), 0.,
                          cos(q.y * 1.9 + time * 1.2) + 0.6 * cos(q.x * 2.9 - time * 0.9)) * 0.014;
          // still water in a bucket: slow rings spreading from where the larvae hang at the surface,
          // and the meniscus, the film climbing the plastic all round the edge
          vec2 bc = q - vec2(${i.toFixed(1)}, ${r.toFixed(1)});
          float br = length(bc), bR = ${(fs(Nn)-.05).toFixed(3)};
          for (int i = 0; i < 3; i++) {
            vec2 d = bc - (i == 0 ? vec2(-3., -6.) : i == 1 ? vec2(5., -9.) : vec2(-7., -2.5));
            float dl = length(d) + 0.05;
            rip.xz += d / dl * cos(dl * 2.1 - time * 1.5 + float(i) * 2.1) * exp(-dl * 0.16) * 0.02;
          }
          rip.xz -= bc / max(br, 0.01) * smoothstep(bR - 0.55, bR, br) * 0.8;
          vec3 nn = normalize(normal + (viewMatrix * vec4(rip, 0.)).xyz);
          vec3 R = reflect(normalize(pv), nn);
          float gl = 0.;
          for (int i = 0; i < ${T}; i++) gl += smoothstep(0.99978, 0.99997, dot(R, normalize(bulbsV[i] - pv)));
          totalEmissiveRadiance += vec3(1., 0.62, 0.32) * gl * 5.;
          // the water mirrors the pale wall above it: follow the reflected ray to the bucket wall, and
          // if it meets plastic before it clears the rim, that is what shows (the sky otherwise)
          vec3 Rw = normalize((inverse(viewMatrix) * vec4(R, 0.)).xyz);
          float qa = max(dot(Rw.xz, Rw.xz), 1e-5), qb = dot(bc, Rw.xz);
          float hit = (-qb + sqrt(max(qb * qb - qa * (br * br - bR * bR), 0.))) / qa * Rw.y;
          float fres = 0.03 + 0.97 * pow(1. - clamp(dot(normalize(-pv), nn), 0., 1.), 5.);
          vec3 sky = vec3(0.5);
          #if NUM_HEMI_LIGHTS > 0
          sky = hemisphereLights[0].skyColor;
          #endif
          float wallUp = step(0., hit) * (1. - smoothstep(${(At.bucketH-Nn-1).toFixed(1)}, ${(At.bucketH-Nn+.6).toFixed(1)}, hit));
          totalEmissiveRadiance += vec3(0.62, 0.57, 0.48) * sky * 0.55 * fres * wallUp * (0.75 + 0.25 * smoothstep(0., 1.5, hit));
          // a dusty film with specks of pollen and grit riding on it, as on any water left standing
          vec2 fc = floor(q * 7.);
          float speck = step(0.93, bwH(fc)) * (1. - smoothstep(0.1, 0.3, length(fract(q * 7.) - 0.5 - (vec2(bwH(fc + 3.), bwH(fc + 7.)) - 0.5) * 0.5)));
          totalEmissiveRadiance += vec3(0.5, 0.46, 0.36) * sky * 0.05 * speck;
          diffuseColor.a = min(1., diffuseColor.a + 0.4 * fres + 0.25 * smoothstep(bR - 0.4, bR, br));
        }`)},w.customProgramCacheKey=()=>"bucket-water";let A=new ne(new Ir(fs(Nn)-.05,64),w);A.rotation.x=-Math.PI/2,A.position.set(i,Nn,r),A.renderOrder=3,t.add(A);{let ee=new Yt(5.2,5.2),fe=ee.attributes.uv;for(let K=0;K<fe.count;K++)fe.setXY(K,.5+fe.getX(K)/2,.5+fe.getY(K)/2);ee.rotateX(-Math.PI/2);let ve=new ne(ee,new Ee({map:Od(),alphaTest:.5,roughness:.5,color:9273426}));ve.position.set(i+8.6,Nn+.04,r+2.5),ve.rotation.y=2.2,ve.renderOrder=4,t.add(ve)}let C=new Ge,I=new _t,P=new _t,D=new M,U=new M,O=new M(0,1,0),z=new M(0,0,1),W=new M(1,0,0);function J(ee,fe){Ri||(_.time.value=ee);for(let ve=0;ve<T;ve++)S[ve].copy(e[ve]).applyMatrix4(fe.matrixWorldInverse);for(let ve=0;ve<x;ve++){let K=R[ve],le=(ee+K.seed)%K.period/K.period,Re=le<.08?Math.sin(le/.08*Math.PI/2):le<.45?1-(le-.08)/.37:0,ue=Re*(1.5+K.seed%1.5),be=le<.12?Math.sin(ee*28+K.seed)*.9*(1-le/.12):Math.sin(ee*1.3+K.seed)*.06;U.set(K.x+Math.sin(ee*.21+K.seed)*.25,Nn-.01-ue,K.z+Math.cos(ee*.17+K.seed)*.25),I.setFromAxisAngle(O,K.yaw+ee*.03),P.setFromAxisAngle(z,K.lean*(1-Re*.6)+be),I.multiply(P),P.setFromAxisAngle(W,be*.4),I.multiply(P),D.setScalar(K.size),b.setMatrixAt(ve,C.compose(U,I,D))}b.instanceMatrix.needsUpdate=!0}return J(0,new hn),{group:t,update:J,water:A,eggs:f,larvae:b}}function F_(){let[n,,e]=At.bucket,t=-.12,i=Nn+2.1,r=fs(i),s=new M(Math.sin(t),0,-Math.cos(t)),a=new M(n-Math.sin(t)*r,i,e+Math.cos(t)*r);return{wall:a,n:s,pos:a.clone().addScaledVector(s,.2)}}var pm=`
float rlH(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rlN(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rlH(i + vec3(0, 0, 0)), rlH(i + vec3(1, 0, 0)), f.x), mix(rlH(i + vec3(0, 1, 0)), rlH(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(rlH(i + vec3(0, 0, 1)), rlH(i + vec3(1, 0, 1)), f.x), mix(rlH(i + vec3(0, 1, 1)), rlH(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
vec3 rlPerturb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd) {
  vec3 dx = dFdx(surf_pos), dy = dFdy(surf_pos);
  if (dot(dx, dx) < 1e-20 || dot(dy, dy) < 1e-20) return surf_norm;   // degenerate pixel: no relief
  vec3 sx = normalize(dx), sy = normalize(dy);
  vec3 r1 = cross(sy, surf_norm), r2 = cross(surf_norm, sx);
  float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  vec3 n = abs(det) * surf_norm - g;
  return dot(n, n) > 1e-20 ? normalize(n) : surf_norm;
}
`;function Wd(n,{mode:e="grain",scale:t=40,strength:i=.6,dir:r=[0,0,-1]}={}){let s=n.onBeforeCompile,a=n.customProgramCacheKey?.()??"",o=new M(...r).normalize();return n.onBeforeCompile=(l,c)=>{s?.call(n,l,c),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRelP;
varying vec2 vRelUV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRelP = position; vRelUV = uv;`);let h;e==="hair"?h=`vec3 q = vec3(vRelUV.x * ${t.toFixed(2)}, vRelUV.y * 46.0, 0.0);
           float h = rlN(vec3(q.x * 0.35, q.y, 1.3)) * 0.7 + rlN(vec3(q.x * 0.9, q.y * 2.1, 7.1)) * 0.3;
           vec3 fq = q * vec3(0.9, 2.1, 1.0);`:e==="fur"?h=`vec3 d = vec3(${o.x.toFixed(3)}, ${o.y.toFixed(3)}, ${o.z.toFixed(3)});
           vec3 p = vRelP * ${t.toFixed(2)};
           vec3 q = p - d * dot(p, d) * 0.82;
           float h = rlN(q) * 0.65 + rlN(q * 2.3 + 4.1) * 0.35;
           vec3 fq = q * 2.3;`:h=`vec3 q = vRelP * ${t.toFixed(2)};
           float h = 1.0 - abs(rlN(q) * 2.0 - 1.0);
           h = h * 0.6 + rlN(q * 2.7 + 9.3) * 0.4;
           vec3 fq = q * 2.7;`,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRelP;
varying vec2 vRelUV;
${pm}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          ${h}
          // fade out where the detail would be finer than a pixel (no shimmer at a distance)
          float fw = length(fwidth(fq));
          float k = ${i.toFixed(3)} * (1.0 - smoothstep(0.35, 0.9, fw));
          if (k > 0.001) normal = rlPerturb(-vViewPosition, normal, vec2(dFdx(h), dFdy(h)) * k, faceDirection);
        }`)},n.customProgramCacheKey=()=>`${a}|relief:${e}:${t}:${i}:${r}`,n.needsUpdate=!0,n}var rn=new M,jn=new M,ma=new M,md=new M,z_=new M,N_=new M,Ni=new he;function gd(n,e,t,i){let r=n.length,s=n[e],a=n[Math.min(r-1,e+1)],o=e>0?n[e-1]:z_.copy(s).multiplyScalar(2).sub(a),l=e+2<r?n[e+2]:N_.copy(a).multiplyScalar(2).sub(s),c=Math.sqrt(Math.max(1e-8,o.distanceTo(s))),h=Math.sqrt(Math.max(1e-8,s.distanceTo(a))),u=Math.sqrt(Math.max(1e-8,a.distanceTo(l)));for(let d=0;d<3;d++){let f=o.getComponent(d),m=s.getComponent(d),g=a.getComponent(d),v=l.getComponent(d),p=(m-f)/c-(g-f)/(c+h)+(g-m)/h,y=(g-m)/h-(v-m)/(h+u)+(v-g)/u;p*=h,y*=h,i.setComponent(d,m+p*t+(-3*m+3*g-2*p-y)*t*t+(2*m-2*g+p+y)*t*t*t)}return i}var qd=class{constructor(n,e,{radial:t=10,uvScale:i=1,spanUV:r=!1}={}){this.radial=t,this.uvScale=i,this.spanUV=r,this.layout=n.map(h=>({spans:h.spans,rings:h.spans.reduce((u,d)=>u+d,0)+1}));let s=0,a=0;for(let h of this.layout)h.v0=s,s+=h.rings*(t+1)+1,a+=(h.rings-1)*t*2+t;let o=new dt;this.pos=new Float32Array(s*3),this.nrm=new Float32Array(s*3),this.uv=new Float32Array(s*2),this.col=new Float32Array(s*3).fill(1),o.setAttribute("position",new rt(this.pos,3).setUsage(sr)),o.setAttribute("normal",new rt(this.nrm,3).setUsage(sr)),o.setAttribute("uv",new rt(this.uv,2).setUsage(sr)),o.setAttribute("color",new rt(this.col,3).setUsage(sr));let l=new(s>65535?Uint32Array:Uint16Array)(a*3),c=0;for(let h of this.layout){let u=t+1;for(let m=0;m<h.rings-1;m++)for(let g=0;g<t;g++){let v=h.v0+m*u+g,p=v+1,y=v+u,E=y+1;l[c++]=v,l[c++]=p,l[c++]=y,l[c++]=p,l[c++]=E,l[c++]=y}let d=h.v0+h.rings*u,f=h.v0+(h.rings-1)*u;for(let m=0;m<t;m++)l[c++]=f+m,l[c++]=f+m+1,l[c++]=d}o.setIndex(new rt(l,1)),o.boundingSphere=new Fn(new M,1e5),this.geometry=o,this.mesh=new ne(o,e),this.mesh.frustumCulled=!1,this._li=0,this._c=new M,this._d=new M,this._tmp=new M,this._bone=new M}begin(){this._li=0}_point(n,e,t,i,r){return gd(n,e,t,i),r>0?i.lerp(this._bone.lerpVectors(n[e],n[e+1],t),r):i}limb(n,e,{swell:t=.1,pinch:i=.12,colors:r=null,colorFn:s=null,tipLen:a=0,radiusFn:o=null,size:l=1,crisp:c=0,uvFrom:h=0}={}){let u=this.layout[this._li++],d=this.radial+1,f=u.v0,m=0,g=this._c,v=this._tmp,p=n.length-1;gd(n,0,0,g),gd(n,0,.02,rn).sub(g).normalize(),jn.copy(tn.DEFAULT_UP).addScaledVector(rn,-tn.DEFAULT_UP.dot(rn)),jn.lengthSq()<1e-6&&jn.set(1,0,0).addScaledVector(rn,-rn.x),jn.normalize(),v.copy(g);let y=o?o(0,0)*l:e[0];for(let b=0;b<p;b++){let R=u.spans[b];for(let S=b===0?0:1;S<=R;S++){let _=S/R;this._point(n,b,_,g,c);let w=Math.min(1,_+.02),T=Math.max(0,_-.02);this._point(n,b,w,md,c),this._point(n,b,T,ma,c),rn.subVectors(md,ma),rn.lengthSq()<1e-12&&rn.subVectors(g,v),rn.normalize(),c>0&&S===R&&b+1<p&&rn.add(md.subVectors(n[b+2],n[b+1]).normalize()).normalize(),jn.addScaledVector(rn,-jn.dot(rn)),jn.lengthSq()<1e-8&&jn.set(0,1,0).addScaledVector(rn,-rn.y),jn.normalize(),ma.crossVectors(rn,jn);let A=g.distanceTo(v);m+=A,v.copy(g);let C=o?o(b,_)*l:e[b]+(e[b+1]-e[b])*_,I=o?1:1+t*Math.sin(Math.PI*_),P=(b>0&&_<.5?Math.exp(-((_/.07)**2)):0)+(b+1<p&&_>.5?Math.exp(-(((1-_)/.07)**2)):0),D=C*I*(1-i*P),U=A>1e-6?Math.max(-2,Math.min(2,-(D-y)/A)):0;y=D,s?s(b,_,Ni):r?Ni.copy(r[b]).lerp(r[b+1],_):Ni.setRGB(1,1,1);let O=1-.35*P;for(let z=0;z<=this.radial;z++){let W=z/this.radial*Math.PI*2,J=Math.cos(W),ee=Math.sin(W),fe=jn.x*J+ma.x*ee,ve=jn.y*J+ma.y*ee,K=jn.z*J+ma.z*ee,le=(f+z)*3;this.pos[le]=g.x+fe*D,this.pos[le+1]=g.y+ve*D,this.pos[le+2]=g.z+K*D;let Re=fe+rn.x*U,ue=ve+rn.y*U,be=K+rn.z*U,Fe=Math.hypot(Re,ue,be)||1;this.nrm[le]=Re/Fe,this.nrm[le+1]=ue/Fe,this.nrm[le+2]=be/Fe,this.col[le]=Ni.r*O,this.col[le+1]=Ni.g*O,this.col[le+2]=Ni.b*O;let Pe=(f+z)*2;this.uv[Pe]=this.spanUV?h+b+_:m*this.uvScale,this.uv[Pe+1]=z/this.radial}f+=d}}let E=f*3,x=this._d.copy(g).addScaledVector(rn,a||y*1.5);this.pos[E]=x.x,this.pos[E+1]=x.y,this.pos[E+2]=x.z,this.nrm[E]=rn.x,this.nrm[E+1]=rn.y,this.nrm[E+2]=rn.z,this.col[E]=Ni.r*.6,this.col[E+1]=Ni.g*.6,this.col[E+2]=Ni.b*.6,this.uv[f*2]=this.spanUV?h+p:(m+y)*this.uvScale,this.uv[f*2+1]=0}end(){let n=this.geometry.attributes;n.position.needsUpdate=n.normal.needsUpdate=n.uv.needsUpdate=n.color.needsUpdate=!0}},ga=new M,Eo=new M;function B_(n,e,t=10,i=6,r=0){let s=new Pt(e,n,1,t,Math.max(i,r?10:i),!0);s.translate(0,.5,0);let a=s.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=1+Math.sin(c*Math.PI)*.12;a.setX(l,a.getX(l)*h+Math.sin(c*Math.PI)*r),a.setZ(l,a.getZ(l)*h)}s.computeVertexNormals();let o=new Float32Array(a.count*3);for(let l=0;l<a.count;l++){let c=a.getY(l),h=1-.45*Math.max(0,(c-.82)/.18)-.15*Math.max(0,(.08-c)/.08);o[l*3]=o[l*3+1]=o[l*3+2]=Math.pow(h,2.2)}return s.setAttribute("color",new rt(o,3)),s}function Lc(n,e,t,i,r,s){ga.subVectors(t,e);let a=ga.length(),o=(i+r)*.999,l=Math.abs(i-r)*1.001+1e-4;a=Math.min(o,Math.max(l,a)),ga.normalize();let c=(i*i-r*r+a*a)/(2*a),h=Math.sqrt(Math.max(0,i*i-c*c));return Eo.copy(s).addScaledVector(ga,-s.dot(ga)),Eo.lengthSq()<1e-8&&Eo.set(0,1,0),Eo.normalize(),n.copy(e).addScaledVector(ga,c).addScaledVector(Eo,h)}function qr(n){n.computeVertexNormals();let e=n.attributes.position,t=n.attributes.normal,i=new Map,r=s=>Math.round(s*1e4)+32768;for(let s=0;s<e.count;s++){let a=(r(e.getX(s))*65536+r(e.getY(s)))*65536+r(e.getZ(s)),o=i.get(a);o?o.push(s):i.set(a,[s])}for(let s of i.values()){if(s.length<2)continue;let a=0,o=0,l=0;for(let h of s)a+=t.getX(h),o+=t.getY(h),l+=t.getZ(h);let c=Math.hypot(a,o,l)||1;for(let h of s)t.setXYZ(h,a/c,o/c,l/c)}return n}function Wn({rx:n,ry:e,rz:t,w:i=48,h:r=32,noiseAmp:s=.04,noiseFreq:a=2.2,seed:o=1,deform:l}){let c=new Kt(1,i,r),h=c.attributes.position,u=new M;for(let d=0;d<h.count;d++){u.fromBufferAttribute(h,d);let f=1+on(u.x*a+o,u.y*a,u.z*a,3,o)*s;u.set(u.x*n*f,u.y*e*f,u.z*t*f),l&&l(u),h.setXYZ(d,u.x,u.y,u.z)}return Ca(qr(c),[0,1,0])}function Qn({color:n=7031347,roughness:e=.45,clearcoat:t=.35,hair:i=0,sheenColor:r=13081202,vertexColors:s=!1,relief:a=null,clearcoatRoughness:o=.35,rim:l=1}={}){let c=new Cn({color:n,roughness:e,metalness:0,clearcoat:t,clearcoatRoughness:o,sheen:i,sheenRoughness:.45,sheenColor:new he(r),vertexColors:s});return gm(c,l),a&&Wd(c,a),c}function Aa(n,{scale:e=60,bump:t=.004,tone:i=.3,pit:r="1.",key:s=""}={}){let a=n.onBeforeCompile,o=n.customProgramCacheKey?.()||"";return n.onBeforeCompile=(l,c)=>{a?.call(n,l,c),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCuP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCuP = position;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCuP;
float cuH3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float cuN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(cuH3(i), cuH3(i + vec3(1, 0, 0)), f.x), mix(cuH3(i + vec3(0, 1, 0)), cuH3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(cuH3(i + vec3(0, 0, 1)), cuH3(i + vec3(1, 0, 1)), f.x), mix(cuH3(i + vec3(0, 1, 1)), cuH3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float cuHt = 0.5, cuPit = 0., cuFd = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 q = vCuP * ${e.toFixed(1)};
  cuFd = 1. - smoothstep(0.35, 1.1, length(fwidth(q)));
  if (cuFd > 0.001) {
    cuHt = cuN(q * vec3(1., 1., 0.45)) * 0.5 + cuN(q * 2.7 + 3.1) * 0.32 + cuN(q * 6.9 + 9.7) * 0.18;
    cuPit = smoothstep(0.66, 0.82, cuN(q * 4.3 + 17.)) * ${r};
    diffuseColor.rgb *= mix(1., (1. - ${i.toFixed(2)} * 0.5 + ${i.toFixed(2)} * cuHt) * (1. - 0.28 * cuPit), cuFd);
  } }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + ((cuHt - 0.5) * 0.3 + cuPit * 0.2) * cuFd, 0.12, 1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (cuFd > 0.001) {
  float hh = (cuHt - cuPit * 0.7) * ${t.toFixed(5)} * cuFd;
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(hh) * r1 + dFdy(hh) * r2);
  normal = normalize(abs(det) * normal - g);
}`)},n.customProgramCacheKey=()=>`${o}|cu${e}${t}${i}${r}${s}`,n}function Up(n,{scale:e=30,dir:t=[0,0,-1],relief:i=.8}={}){let r=n.onBeforeCompile,s=n.customProgramCacheKey?.()||"",a=new M(...t).normalize();return n.onBeforeCompile=(o,l)=>{r?.call(n,o,l),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPile = position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPile;
${pm}
float pileH = 0.5, pileK = 0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 d = vec3(${a.x.toFixed(3)}, ${a.y.toFixed(3)}, ${a.z.toFixed(3)}), p = vPile * ${e.toFixed(1)};
  vec3 q = p - d * dot(p, d) * 0.84;
  float fw = length(fwidth(q));
  pileK = 1. - smoothstep(0.4, 1.1, fw);
  pileH = mix(0.5, rlN(q) * 0.6 + mix(0.5, rlN(q * 2.6 + 4.1), 1. - smoothstep(0.15, 0.4, fw)) * 0.4, pileK);
  float edge = 1. - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.);
  diffuseColor.rgb *= (0.5 + pileH) * (1. + 1.1 * edge * edge);
}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (pileK > 0.001) normal = rlPerturb(-vViewPosition, normal, vec2(dFdx(pileH), dFdy(pileH)) * pileK * ${i.toFixed(2)}, faceDirection);`)},n.customProgramCacheKey=()=>`${s}|pile${e}${t}${i}`,n}function mm(n=328965){return gm(new Cn({color:n,roughness:.08,clearcoat:1,clearcoatRoughness:.03,metalness:.1}))}var Co={color:{value:new he(.75,.03,.05)},strength:{value:1},power:{value:3}};function gm(n,e=1){return n.onBeforeCompile=t=>{t.uniforms.rimColor=Co.color,t.uniforms.rimStrength=Co.strength,t.uniforms.rimPower=Co.power,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimColor; uniform float rimStrength; uniform float rimPower;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), rimPower); totalEmissiveRadiance += rimColor * fr * rimStrength * ${e.toFixed(2)}; }`)},n.customProgramCacheKey=()=>"rim"+e,n}var Ut={tap:new re,tapAt:-1e9,taps:0,down:null,ray:new aa,plane:new $n(new M(0,1,0),0),hit:new M,detail(){let n=pt?.quality;return!n||n.low?0:n.tier==="high"?2:1},motion(){return!Ri},tapFresh(){return performance.now()-this.tapAt<450},look(){if(!Lt||Ri)return null;if(Lt._pointerActive&&Lt._pnd)this.ray.setFromCamera(Lt._pnd,Lt.camera);else if(this.tapFresh())this.ray.setFromCamera(this.tap,Lt.camera);else return null;return this.ray.ray},onGround(n){let e=this.look();return e?(this.plane.constant=-n,e.intersectPlane(this.plane,this.hit)):null},near(n){let e=this.look();return e?e.distanceToPoint(n):1/0}};addEventListener("pointerdown",n=>{Ut.down=n.pointerType!=="mouse"&&n.target?.id==="scene"?[n.clientX,n.clientY,performance.now()]:null},{passive:!0});addEventListener("pointerup",n=>{let e=Ut.down;Ut.down=null,!(!e||Math.hypot(n.clientX-e[0],n.clientY-e[1])>10||performance.now()-e[2]>350)&&(Ut.tap.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Ut.tapAt=performance.now(),Ut.taps++)},{passive:!0});function Fo(n,{tint:e=16754784,amount:t=.6}={}){if(Ut.detail()<1)return n;let i=n.onBeforeCompile,r=n.customProgramCacheKey?.()||"",s=new he(e).multiplyScalar(t);return n.onBeforeCompile=(a,o)=>{i?.call(n,a,o),a.fragmentShader=a.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
{ vec3 thruTint = vec3(${s.r.toFixed(4)}, ${s.g.toFixed(4)}, ${s.b.toFixed(4)}) * BRDF_Lambert(material.diffuseColor);
  #if NUM_SPOT_LIGHTS > 0
  { IncidentLight thruL; getSpotLightInfo(spotLights[0], geometryPosition, thruL);
    float thruK = saturate(dot(-geometryNormal, thruL.direction)) * 0.55 + pow(saturate(dot(geometryViewDir, -thruL.direction)), 4.) * 0.9;
    reflectedLight.directDiffuse += thruL.color * thruK * thruTint; }
  #endif
  #if NUM_HEMI_LIGHTS > 0
  reflectedLight.indirectDiffuse += getHemisphereLightIrradiance(hemisphereLights[0], -geometryNormal) * thruTint * 0.5;
  #endif
}`)},n.customProgramCacheKey=()=>`${r}|thru${e}:${t}`,n.needsUpdate=!0,n}function Xd(n=.45,e=0){let t=new Yt(1,1);t.rotateX(-Math.PI/2);let i=new Tt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{k:{value:n}},vertexShader:`varying vec2 vS;
void main() {
  vS = uv * 2. - 1.;
  vec4 p = vec4(position, 1.);
  #ifdef USE_INSTANCING
  p = instanceMatrix * p;
  #endif
  gl_Position = projectionMatrix * modelViewMatrix * p;
}`,fragmentShader:`uniform float k; varying vec2 vS;
void main() { float a = 1. - smoothstep(0., 1., length(vS)); gl_FragColor = vec4(0., 0., 0., a * a * k); }`}),r=e?new Vt(t,i,e):new ne(t,i);return e&&r.instanceMatrix.setUsage(sr),r.frustumCulled=!1,r.renderOrder=1,r.userData.noBake=!0,r}function Yd(n,e){if(n-=Math.floor(n),n<.5)e[0]=1-4*n,e[1]=0;else{let t=(n-.5)*2;e[0]=-1+2*t*t*(3-2*t),e[1]=Math.sin(Math.PI*t)}return e}var $d=[0,0];function Vn(n,e){let t=n.attributes.position,i=new Float32Array(t.count*3),r=new M,s=new he;for(let a=0;a<t.count;a++)r.fromBufferAttribute(t,a),e(r,s),s.convertSRGBToLinear(),i[a*3]=s.r,i[a*3+1]=s.g,i[a*3+2]=s.b;return n.setAttribute("color",new rt(i,3)),n}function Tc(n,e,t,i=24,r=6){let s=new xn(n),a=new Mi(s,i,1,r,!1),o=a.attributes.position,l=new M,c=new M;for(let h=0;h<o.count;h++){let u=Math.floor(h/(r+1))/i;s.getPointAt(u,c),l.fromBufferAttribute(o,h).sub(c);let d=e+(t-e)*u;l.normalize().multiplyScalar(d),o.setXYZ(h,c.x+l.x,c.y+l.y,c.z+l.z)}return a.computeVertexNormals(),Ca(a,[0,1,0]),a}var O_=class{constructor(n,e,{length:t=.12,thickness:i=.006,seed:r=1,tilt:s=[.35,.8],material:a}){let o=new Pt(0,i,1,3,1,!0);o.translate(0,.5,0),this.mesh=new Vt(o,a,n*e),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(sr),this.perSeg=e;let l=Dd(r*9301);this.hairs=[];for(let c=0;c<n;c++)for(let h=0;h<e;h++){let u=.06+l()*.9,d=l()*Math.PI*2,f=s[0]+l()*(s[1]-s[0]),m=new M(Math.cos(d)*Math.sin(f),Math.cos(f),Math.sin(d)*Math.sin(f));this.hairs.push({t:u,th:d,q:new _t().setFromUnitVectors(new M(0,1,0),m),len:t*(.5+l()*.8)})}this._seg=0,this._m=new Ge,this._q=new _t,this._p=new M,this._s=new M,this._d=new M,this._b=new M,this._c=new _t}begin(){this._seg=0}segment(n,e,t,i,r=1){let s=this._d.subVectors(e,n),a=s.length()||1e-4;s.multiplyScalar(1/a);let o=this._q.setFromUnitVectors(Vi,s),l=this._seg*this.perSeg,c=this._c;for(let h=0;h<this.perSeg;h++){let u=this.hairs[l+h],d=(t+(i-t)*u.t)*r*.95;this._b.set(Math.cos(u.th)*d,u.t*a,Math.sin(u.th)*d).applyQuaternion(o).add(n),c.copy(o).multiply(u.q),this._s.set(r,u.len*r,r),this.mesh.setMatrixAt(l+h,this._m.compose(this._b,c,this._s))}this._seg++}end(){this.mesh.instanceMatrix.needsUpdate=!0}};function V_(n,e,{length:t=.08,thickness:i=.008,colors:r=[3811870,3811870],seed:s=3,combDir:a=new M(0,0,-1),comb:o=.6}={}){let l=n.attributes.position,c=n.attributes.normal,h=new Pt(0,i,1,3,1,!0);h.translate(0,.5,0);let u=new Ee({roughness:.7}),[d,f]=r.map(A=>new he(A)),m=new Vt(h,u,e),g=Dd(s*7919),v=new Ge,p=new _t,y=new M,E=new M,x=new M,b=n.index,R=b?b.count/3:l.count/3,S=A=>b?b.getX(A):A,_=new M,w=new M,T=new M;for(let A=0;A<e;A++){let C=Math.floor(g()*R)*3,I=S(C),P=S(C+1),D=S(C+2),U=g(),O=g();U+O>1&&(U=1-U,O=1-O),y.fromBufferAttribute(l,I).multiplyScalar(1-U-O).addScaledVector(_.fromBufferAttribute(l,P),U).addScaledVector(w.fromBufferAttribute(l,D),O),E.fromBufferAttribute(c,I).multiplyScalar(1-U-O).addScaledVector(T.fromBufferAttribute(c,P),U).addScaledVector(_.fromBufferAttribute(c,D),O).normalize();let z=E.clone().multiplyScalar(1-o).addScaledVector(a,o).add(new M(g()-.5,g()-.5,g()-.5).multiplyScalar(.3)).normalize();p.setFromUnitVectors(Vi,z),x.set(1,t*(.5+g()),1),m.setMatrixAt(A,v.compose(y,p,x)),m.setColorAt(A,Ni.copy(d).lerp(f,g()**2))}return m}function Ca(n,e=[0,0,1]){let t=n.attributes.normal;for(let i=0;i<t.count;i++){let r=t.getX(i),s=t.getY(i),a=t.getZ(i);Math.hypot(r,s,a)>1e-6||t.setXYZ(i,e[0],e[1],e[2])}return t.needsUpdate=!0,n}function kp(n,e){let t=new An;t.moveTo(0,0),t.bezierCurveTo(n*.25,e*.55,n*.7,e*.6,n,e*.12),t.bezierCurveTo(n*1.02,-e*.12,n*.75,-e*.42,n*.45,-e*.38),t.bezierCurveTo(n*.2,-e*.32,n*.05,-e*.12,0,0);let i=new na(t,24),r=i.attributes.position,s=i.attributes.uv;for(let a=0;a<r.count;a++)s.setXY(a,r.getX(a)/n,.5+r.getY(a)/e);for(let a=0;a<r.count;a++)r.setZ(a,Math.sin(r.getX(a)/n*Math.PI)*e*.04);return i.computeVertexNormals(),Ca(i),i}function G_(){let n=Ai("waspWing",()=>{let t=document.createElement("canvas");t.width=512,t.height=256;let i=t.getContext("2d"),r=h=>h*512,s=h=>(.5-h)*256,a=i.createLinearGradient(0,0,512,0);a.addColorStop(0,"rgba(150,96,56,0.5)"),a.addColorStop(.55,"rgba(112,70,50,0.58)"),a.addColorStop(1,"rgba(62,44,58,0.72)"),i.fillStyle=a,i.fillRect(0,0,512,256),i.strokeStyle="rgba(44,22,12,0.95)",i.lineCap=i.lineJoin="round";let o=(h,u)=>{i.lineWidth=h,i.beginPath(),i.moveTo(r(u[0][0]),s(u[0][1]));for(let d=1;d<u.length;d++)i.lineTo(r(u[d][0]),s(u[d][1]));i.stroke()},l=[];for(let h=0;h<=20;h++){let u=h/20,d=1-u;l.push([3*d*u*u*.7+u*u*u+3*d*d*u*.25,(3*d*d*u*.55+3*d*u*u*.6+u*u*u*.12)*.93])}o(6,l.slice(0,15)),o(3.2,[[0,.02],[.2,.24],[.42,.36],[.62,.37],[.78,.28],[.93,.12]]),o(2.6,[[0,0],[.22,.05],[.45,.02],[.66,-.08],[.84,-.17]]),o(2.2,[[0,-.02],[.2,-.13],[.42,-.2],[.6,-.24]]);for(let h of[[[.3,.3],[.31,.04]],[[.47,.365],[.49,.01]],[[.62,.37],[.66,-.08]],[[.78,.28],[.8,-.15]],[[.36,.03],[.34,-.18]],[[.56,-.03],[.53,-.225]]])o(1.7,h);i.fillStyle="rgba(34,16,8,0.96)",i.beginPath(),i.ellipse(r(.61),s(.395),26,6,.04,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(30,16,10,0.22)",o(1.2,[[.05,-.05],[.5,-.11],[.95,-.04]]);let c=new gn(t);return c.colorSpace=Ot,c.anisotropy=Xr,c}),e={map:n,transparent:!0,side:Rt,depthWrite:!1,roughness:.2,metalness:.1,opacity:.86};return Ut.detail()<1?new Ee(e):new Cn({...e,iridescence:.85,iridescenceIOR:1.33,iridescenceThicknessRange:[180,420]})}var vd=null;function W_(){if(vd)return vd;let n=Ut.detail(),e=(x,b,R)=>[x,b,R][n],t=new he(.36,.17,.09),i=new he(.13,.05,.03),r=new he(.86,.66,.24),s=x=>Qn({color:16777215,vertexColors:!0,roughness:.5,clearcoat:.32,clearcoatRoughness:.28,hair:.35,sheenColor:14195296,...x}),a=Wn({rx:.28,ry:.3,rz:.19,w:e(22,32,40),h:e(16,22,28),noiseAmp:.008,seed:3,deform:x=>{x.y<0&&(x.x*=1+x.y/.3*.38),x.z>0&&(x.z*=.82)}});Vn(a,(x,b)=>{b.copy(t),x.y>.12&&b.lerp(i,.45),x.z>.06&&x.y<-.04&&b.lerp(r,.7*se(-.04,-.12,x.y)),x.z>.1&&Math.abs(x.y)<.05&&b.lerp(i,.25)});let o=[-1,1].map(x=>{let b=Wn({rx:.065,ry:.045,rz:.11,w:e(8,12,14),h:e(6,8,10),noiseAmp:0});return b.applyMatrix4(new Ge().compose(new M(.065*x,-.27,.08),new _t().setFromEuler(new Bt(.2,.55*x,0)),new M(1,1,1))),Vn(b,(R,S)=>S.copy(r).lerp(i,se(.1,.2,R.z)))}),l=[-1,1].map(x=>Wn({rx:.085,ry:.22,rz:.12,w:e(16,22,28),h:e(12,16,20),noiseAmp:0,deform:R=>{R.x-=.05*(1-(R.y/.22)**2)}}).applyMatrix4(new Ge().compose(new M(.205*x,.03,0),new _t().setFromEuler(new Bt(0,.25*x,-.12*x)),new M(x,1,1))));for(let[x,b]of[[0,.05],[.06,-.02],[-.06,-.02]])l.push(new Kt(.024,e(6,8,10),e(4,6,8)).translate(x,.285,b));let c=[-1,1].map(x=>Vn(Tc([new M(0,0,0),new M(.04*x,.2,.08),new M(.12*x,.31,.36),new M(.28*x,.29,.72),new M(.41*x,.12,.97)],.024,.02,e(16,28,40),e(4,6,7)),(b,R)=>R.setRGB(.22,.09,.04).lerp(new he(.85,.45,.12),se(.55,.92,b.z)))),h=Wn({rx:.31,ry:.31,rz:.47,w:e(28,40,48),h:e(20,26,32),noiseAmp:.012,seed:5,deform:x=>{if(x.y>0&&(x.y*=.92-.1*se(.1,-.4,x.z)),x.z>.36){let R=1-(x.z-.36)*.9;x.x*=R,x.y*=R}let b=1-.42*se(-.16,-.46,x.z);x.x*=b,x.y=x.y*b-.05*(1-b),x.y-=.025*Math.exp(-(((x.z+.14)/.025)**2))*se(.05,.2,x.y)}});Vn(h,(x,b)=>{b.copy(t),x.z>.3&&b.lerp(i,.35*se(.3,.42,x.z)),x.y>.1&&Math.abs(x.x)<.035&&x.z>-.12&&b.lerp(i,.5),Math.abs(x.z+.14)<.025&&x.y>.05&&b.lerp(i,.7),x.y>.08&&x.z<-.17&&x.z>-.3&&b.lerp(r,.18),x.z<-.3&&b.lerp(i,.3)}),h.translate(0,.04,.5);let u=Wn({rx:.038,ry:.042,rz:.17,w:e(10,12,16),h:e(6,8,10),noiseAmp:0});Vn(u,(x,b)=>b.copy(t).lerp(i,.45)),u.translate(0,-.025,0);let d=[new re(.001,.012)],f=1.76,m=e(34,54,72),g=.3;for(let x=0;x<=m;x++){let b=x/m,R=b<g?.036+.324*Math.sin(b/g*Math.PI/2)**2.5:.36*Math.pow(Math.cos((b-g)/(1-g)*Math.PI/2),.75),S=b<g?-1:(b-g)/.137;b>=g&&S<5&&(R*=1+.045*(S%1-.5)),b>g-.05&&b<g+.02&&(R*=1+.03*Math.sin((b-g+.05)/.07*Math.PI)),d.push(new re(Math.max(.004,R),-b*f))}let v=new wi(d.reverse(),e(18,28,40));v.rotateX(Math.PI/2),v.translate(0,0,.88),v.scale(1,.9,1),Ca(qr(v),[0,0,-1]),Vn(v,(x,b)=>{let R=(.88-x.z)/f,S=(R-g)/.137;b.copy(t).lerp(i,.15+.62*se(g,g+.1,R)),R>g-.06&&R<g&&b.lerp(r,se(g-.06,g-.045,R)*(1-se(g-.015,g,R))*.8),R>g&&S<5&&b.lerp(i,.55*se(.86,.98,S%1)),x.y<-.05&&b.multiplyScalar(.85)});let p=new ki(.014,.12,6);p.rotateX(-Math.PI/2),p.translate(0,0,-.9),Vn(p,(x,b)=>b.copy(i));let y=G_(),E=y.clone();return E.opacity=.24,vd={detail:n,head:vn([a,...o]),eyes:vn(l),antennae:c,thorax:vn([h,u]),gaster:vn([v,p]),wings:[[kp(1.75,.42),.62,0],[kp(1.15,.3),.38,.35]],skin:s({relief:{mode:"grain",scale:55,strength:.45}}),gasterSkin:s({hair:.4,relief:{mode:"fur",scale:60,strength:.35,dir:[0,0,-1]}}),eye:Wd(mm(2035464),{mode:"grain",scale:260,strength:.35}),antenna:s({clearcoat:.2,clearcoatRoughness:.35,hair:.3,relief:{mode:"grain",scale:140,strength:.25}}),leg:Fo(s({roughness:.45,clearcoat:.3,clearcoatRoughness:.35,hair:.25,sheenColor:14725232,relief:{mode:"hair",scale:40,strength:.3}}),{tint:16751178,amount:.5}),wing:y,ghost:E}}var vm=class{constructor({scale:n=1,shadows:e=!0}={}){this.group=new wt,this.body=new wt,this.group.add(this.body),this.group.scale.setScalar(n),this.scale=n,this.vel=new M,this.acc=new M,this.target=new M,this.home=new M,this.face=null,this.wander=1.6,this.yaw=0,this.pitch=0,this.roll=0,this._build(e)}_build(n){let e=new he(.36,.17,.09),t=W_(),i=this.head=new ne(t.head,t.skin);i.position.set(0,.06,1.07),i.rotation.x=.35,i.add(new ne(t.eyes,t.eye)),this.antennae=t.antennae.map((c,h)=>{let u=new ne(c,t.antenna);return u.position.set(h?.065:-.065,.11,.16),i.add(u),u}),this.gaster=new ne(t.gaster,t.gasterSkin),this.gaster.position.set(0,-.04,-.98),this.gaster.rotation.x=.16,this.body.add(i,new ne(t.thorax,t.skin),this.gaster),this.wings=[];for(let c of[-1,1])for(let[h,u,d]of t.wings){let f=new wt;f.position.set(.24*c,.24,u);let m=[t.wing,t.ghost,t.ghost].slice(0,t.detail<1?2:3).map(v=>new ne(h,v));for(let v of m)v.scale.x=c,v.rotation.x=Math.PI/2,v.renderOrder=2;let g=m.map(v=>{let p=new wt;return p.add(v),f.add(p),p});this.body.add(f),this.wings.push({sx:c,holders:g,phase:d})}this.legTubes=new qd(Array(6).fill({spans:t.detail<1?[1,3,4,2,2]:[2,4,5,3,3]}),t.leg,{radial:[5,7,8][t.detail]}),this.legTubes.mesh.castShadow=n,this.body.add(this.legTubes.mesh);let r=e.clone().multiplyScalar(.85),s=new he(.66,.38,.13),a=new he(.74,.52,.2);this.legColors=[r,r,r,s,a,new he(.35,.2,.08)],this.legPts=Array.from({length:6},()=>Array.from({length:6},()=>new M)),this.legs=[];let o=[{z:.75,out:.55,down:.55,back:-.1,len:[.42,.42,.35],walk:[.95,.7]},{z:.5,out:.7,down:.75,back:.35,len:[.5,.5,.42],walk:[.5,.95]},{z:.28,out:.6,down:1.05,back:.9,len:[.62,.66,.55],walk:[-.35,1.05]}],l=0;for(let c of[-1,1])o.forEach((h,u)=>this.legs.push({sx:c,d:h,i:l++,group:(u+(c>0?1:0))%2,hip:new M(.18*c,-.18,h.z)}));this.blend=0,this.body.traverse(c=>{c.isMesh&&!c.material.transparent&&(c.castShadow=n)})}addTo(n){n.add(this.group)}setHome(n){this.home.copy(n),this.group.position.copy(n),this.target.copy(n)}update(n,e,t=null,i=1,r=null,s=0){n=Math.min(n,1/20),this.blend=r?s:0;let a=this.scale,o=this.local||(this.local=new M),l=this.localVel||(this.localVel=new M),c=this.prevHome||(this.prevHome=this.home.clone()),h=this.homeVel||(this.homeVel=new M),u=this.homeAcc||(this.homeAcc=new M),d=this._tmp();if(n>0){d.subVectors(this.home,c).divideScalar(n),d.length()>400*a&&d.setScalar(0);let P=1-Math.exp(-8*n);u.lerp(d.clone().sub(h).divideScalar(Math.max(n,.001)),P),h.lerp(d,P)}c.copy(this.home);let f=this.wander*a;if(this.target.set(kt(e*.13,1)*f*1.4+Math.sin(e*.21)*f*.6,kt(e*.17,2)*f*.45-.4*a,kt(e*.11,3)*f+Math.cos(e*.17)*f*.5),t){d.subVectors(this.group.position,t);let P=d.length(),D=se(4*a,1*a,P);D>0&&this.target.addScaledVector(d.normalize(),D*2*a)}this.acc.subVectors(this.target,o).multiplyScalar(2.2).addScaledVector(l,-2.6),this.acc.x+=kt(e*2.3,7)*1.2*a,this.acc.y+=kt(e*2.9,8)*.9*a,this.acc.z+=kt(e*2.1,9)*1.2*a,l.addScaledVector(this.acc,n*i),o.addScaledVector(l,n*i),o.clampLength(0,f*3),this.group.position.copy(this.home).add(o),this.vel.copy(l).add(h),this.acc.add(u.clone().clampLength(0,60*a));let m=Math.hypot(this.vel.x,this.vel.z),g=Math.atan2(this.vel.x,this.vel.z),v=t?Math.atan2(t.x-this.group.position.x,t.z-this.group.position.z):this.face?Math.atan2(this.face.x-this.group.position.x,this.face.z-this.group.position.z):Math.atan2(this.home.x-this.group.position.x,this.home.z-this.group.position.z),p=se(.3*a,1.8*a,m),y=v+Math.atan2(Math.sin(g-v),Math.cos(g-v))*p-this.yaw;y=Math.atan2(Math.sin(y),Math.cos(y)),this.yaw+=y*(1-Math.exp(-2.5*n));let E=this.acc.x*Math.sin(this.yaw)+this.acc.z*Math.cos(this.yaw),x=this.acc.x*Math.cos(this.yaw)-this.acc.z*Math.sin(this.yaw);this.pitch=_n(this.pitch,bn(E*.08/a,-.5,.5)+.12,4,n),this.roll=_n(this.roll,bn(-x*.1/a,-.6,.6),4,n),this.group.rotation.set(0,0,0),this.group.rotateY(this.yaw),this.group.rotateX(this.pitch),this.group.rotateZ(this.roll);let b=this.blend;b>0&&(this.group.position.lerp(r.pos,b),this.group.quaternion.slerp(r.quat,b),b>.98&&(o.set(0,0,0),l.set(0,0,0)));let R=b*(r&&r.pause?1:0),S=b*(r&&r.fan||0),_=b-S,w=Ut.motion()?1+.03*Math.sin(e*(5.5+5*S))*(.4+.6*b):1;this.gaster.scale.z=w,this.gaster.position.z=-.98+.88*(1-w),this.gaster.rotation.x=.16*(1-b)+.05*b+Math.sin(e*3.1)*.05+kt(e*.8,4)*.06-.1*S,this.head.rotation.y=kt(e*.6,5)*.25,this.head.rotation.x=.35+R*(.35+.2*Math.max(0,Math.sin(e*2.3))),this.antennae.forEach((P,D)=>{P.rotation.x=kt(e*1.7,10+D)*.25*(1-b)+b*(.45+.25*Math.max(0,Math.sin(e*7+D*1.7))),P.rotation.y=kt(e*1.3,20+D)*.2});let T=26*i+.4;for(let P of this.wings)P.holders.forEach((D,U)=>{let O=e*T*Math.PI*2+P.phase-U*.55,z=Math.sin(O),W=Math.cos(O)*.4+.12;D.rotation.set(0,0,0),D.rotateY(P.sx*((.45+z*.8)*(1-b)+(.85+z*.38)*S+1.64*_)),D.rotateZ(P.sx*(W*(1-b+.5*S)-.06*_)),D.scale.set(1,1,1-.45*_),D.visible=U===0||_<.5});let A=this._kv||(this._kv=[new M,new M,new M,new M,new M,new M]),C=r&&r.speed||0,I=Math.min(1,C/.3);this._gait=(this._gait||0)+C*n*i/(.64*a),this.legTubes.begin();for(let P of this.legs){let D=P.d,U=P.sx,O=kt(e*1.1+D.z*3,30+D.z*10)*.12,z=A[0].set(U*(.18+D.out*.55),-.18-D.down*.25,D.z+D.back*.1+.15),W=A[1].set(U*(.2+D.out*.75),-.25-D.down*.65+O,D.z-D.back*.45),J=Math.max(0,D.back-.35)*(1+.5*p),ee=A[2].set(U*(.2+D.out*.7),-.35-D.down*.95+O-.45*J,D.z-D.back*.95-.1-.5*J);if(b>0){let ve=Yd(this._gait+P.group*.5,$d),K=ve[0]*.16*I,le=ve[1]*.1*I,[Re,ue]=D.walk,be=A[3].set(U*(.3+ue*.32),.02+le*.5,D.z+Re*.4),Fe=A[5].set(U*(.32+ue*.55),-.58+le,D.z+Re+K),Pe=A[4].copy(be).lerp(Fe,.6);Pe.x+=U*.08,Pe.y-=.05,z.lerp(be,b),W.lerp(Pe,b),ee.lerp(Fe,b)}let fe=this.legPts[P.i];fe[0].copy(P.hip),fe[1].copy(P.hip).lerp(z,.22).y-=.02,fe[2].copy(z),fe[3].copy(W),fe[4].copy(W).lerp(ee,.55),fe[4].y-=.035*(1-b),fe[5].copy(ee),this.legTubes.limb(fe,[.046,.04,.033,.025,.016,.01],{swell:.14,pinch:.18,colors:this.legColors,tipLen:.025})}this.legTubes.end()}_tmp(){return this.__t||(this.__t=new M)}get position(){return this.group.position}},xm=5.3,q_=(n,e)=>-(1.1+Math.max(0,1-Math.hypot(n*.9,e*1.1)/xm)*1+.08),xd=class{constructor(n,e,t){this.seed=n,this.r=yt(n),this.x=e,this.z=t,this.h=this.r()*6.28,this.walking=!1,this.t=.5+this.r(),this.speed=0,this.fan=0,this.fanning=!1}place(n,e){this.x=n,this.z=e,this.walking=!1,this.fanning=!1,this.t=.8}update(n,e,t,i=[]){this.t-=n;for(let s of i){if(s===this)continue;let a=this.x-s.x,o=this.z-s.z;if(Math.hypot(a,o)<2.6){let l=Math.atan2(a,o)-this.h;l=Math.atan2(Math.sin(l),Math.cos(l)),this.h+=l*Math.min(1,n*4),this.walking||(this.walking=!0,this.t=.8+this.r())}}this.t<=0&&(this.walking=!this.walking,this.t=this.walking?.8+this.r()*1.8:.7+this.r()*1.6,this.walking&&(this.h+=(this.r()-.5)*2.2),this.fanning=!this.walking&&Ut.motion()&&this.r()<.3,this.fanning&&(this.t=2.4+this.r()*1.6)),this.fan=_n(this.fan,this.fanning&&!this.walking&&this.t>.35?1:0,6,n);let r=this.walking?.9:0;if(this.speed+=(r-this.speed)*Math.min(1,n*6),this.h+=kt(e*.7,t)*n*1.5,Math.hypot(this.x,this.z)>xm*.72){let s=Math.atan2(-this.x,-this.z)-this.h;s=Math.atan2(Math.sin(s),Math.cos(s)),this.h+=s*Math.min(1,n*3)}this.x+=Math.sin(this.h)*this.speed*n,this.z+=Math.cos(this.h)*this.speed*n}},X_=class{constructor(n,e,{mobile:t=!1,scale:i=.72}={}){this.nest=e,e.updateMatrixWorld(!0),this.nq=new _t,e.getWorldQuaternion(this.nq);let r=s=>{let a=new vm({scale:i,shadows:!1});return a.addTo(n),a.wander=s.wander??.5,a.face=e.position.clone(),{w:a,...s}};this.members=[r({kind:"walk",walker:new xd(11,-2.6,1.4)}),r({kind:"land",walker:new xd(23,3,.8),period:13,off:2.5,R:9,dir:-1,y:-6})],t||this.members.push(r({kind:"walk",walker:new xd(37,1.2,-2.8)}),r({kind:"orbit",R:12,dir:1,y:-10,off:0})),this.walkers=this.members.filter(s=>s.walker).map(s=>s.walker),this.center=e.position.clone().add(new M(0,-8,-5)),this._p=new M,this._q=new _t,this._m=new Ge,this._X=new M,this._Y=new M(0,-1,0),this._Z=new M,this._home=new M;for(let s of this.members)if(s.kind==="orbit"||s.kind==="land")this.orbitPoint(s,0,this._home),s.w.setHome(this._home);else{let a=this.walkPose(s.walker);s.w.setHome(a.pos)}}setVisible(n){for(let e of this.members)e.w.group.visible!==n&&(e.w.group.visible=n)}orbitPoint(n,e,t){let i=n.R+(n.off||0)*3.1,r=e*.85*n.dir+(n.off||0)+.45*Math.sin(e*.47+i)+.2*Math.sin(e*1.13+i*2.3),s=n.R*(1+.24*Math.sin(e*.61+i*1.7)+.09*Math.sin(e*2.3+i)),a=n.y+8+Math.sin(e*1.3+n.R)*2.2+1.4*Math.sin(e*.37+i)+.5*Math.sin(e*3.1+i*.7);return t.set(this.center.x+Math.cos(r)*s,this.center.y+a,this.center.z+Math.sin(r)*s*.75)}walkPose(n){let e=this._p.set(n.x,q_(n.x,n.z)-.42,n.z);return this.nest.localToWorld(e),this._Z.set(Math.sin(n.h),0,Math.cos(n.h)),this._X.crossVectors(this._Y,this._Z),this._m.makeBasis(this._X,this._Y,this._Z),this._q.setFromRotationMatrix(this._m).premultiply(this.nq),{pos:e,quat:this._q,speed:n.speed,pause:!n.walking,fan:n.fan}}update(n,e,t=1){for(let i of this.members)if(i.kind==="walk"){i.walker.update(n*t,e,i.walker.seed,this.walkers);let r=this.walkPose(i.walker);i.w.home.copy(r.pos),i.w.update(n,e,null,t,r,1)}else if(i.kind==="orbit")this.orbitPoint(i,e,i.w.home),i.w.update(n,e+i.R,null,t);else{let r=(e+i.off)%i.period,s=se(6,6.9,r)*(1-se(11,11.7,r));(r<6||r>11.7)&&i.walker.place(3+Math.sin(i.off)*.6,.8),s>.99&&i.walker.update(n*t,e,i.walker.seed,this.walkers);let a=this.walkPose(i.walker);this.orbitPoint(i,e,this._home),i.w.home.copy(this._home).lerp(a.pos,se(5,6.6,r)*(1-se(11,12.4,r))),i.w.update(n,e+7,null,t,s>0?a:null,s)}}};function yd(n){n.updateMatrixWorld(!0);let e=new Ge().copy(n.matrixWorld).invert(),t=new Map,i=[];n.traverse(s=>{if(!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh)return;let a=s.material;if(!a||Array.isArray(a)||a.isShaderMaterial||a.transparent||a.onBeforeCompile?.toString().includes("time")||s.userData.dynamic)return;let o=`${a.uuid}|${s.castShadow}|${s.receiveShadow}|${s.renderOrder}`;t.has(o)||t.set(o,{material:a,cast:s.castShadow,receive:s.receiveShadow,order:s.renderOrder,items:[]}),t.get(o).items.push(s)});let r=new Ge;for(let s of t.values()){if(s.items.length<2)continue;let a=[];for(let c of s.items){let h=c.geometry.clone();h=h.index?h.toNonIndexed():h;for(let u of Object.keys(h.attributes))["position","normal","uv"].includes(u)||h.deleteAttribute(u);h.attributes.normal||h.computeVertexNormals(),h.attributes.uv||h.setAttribute("uv",new Ie(new Float32Array(h.attributes.position.count*2),2)),h.morphAttributes={},r.multiplyMatrices(e,c.matrixWorld),h.applyMatrix4(r),a.push(h),i.push(c)}let o=vn(a,!1);if(!o)continue;o.computeBoundingSphere();let l=new ne(o,s.material);l.castShadow=s.cast,l.receiveShadow=s.receive,l.renderOrder=s.order,l.name=`merged:${s.material.type}`,n.add(l)}for(let s of i)s.parent?.remove(s)}var Fp=[1,-1],Y_=[[36,2.75,1],[74,2.95,1.1],[112,2.45,.86],[150,2.85,1.05]],Fr={femur:1.02,tibia:1.1,meta:.92,tarsus:.36},$_=(n,e)=>n===0?.042-.008*e:n===1?.031+.015*se(0,.3,e)-.014*se(.5,1,e):n===2?e<.2?.03+.005*Math.sin(Math.PI*e/.2):.025+.005*se(.2,.36,e)-.009*se(.5,1,e):n===3?.0185-.005*e:.0125-.006*e,Z_=class{constructor({scale:n=1,shadows:e=!0,seed:t=4}={}){this.rnd=yt(t),this.group=new wt,this.body=new wt,this.group.add(this.body),this.group.scale.setScalar(n),this.scale=n,this.bodyH=.62,this.heading=0,this.speed=0,this.state="pause",this.stateT=1.2,this.target=new re(0,0),this.alert=0,this.bounds=2.4,this.center=new re(0,0),this.flinch=0,this.dash=0,this.groom=0,this.groomW=0,this.groomLeg=0,this._near=!1,this._taps=Ut.taps,this._build(e)}_build(n){let e=Ut.detail(),t=Wn({rx:.5,ry:.23,rz:.62,w:[44,64,84][e],h:[28,40,52][e],noiseAmp:.012,seed:2,deform:C=>{let I=C.y>0,P=Math.hypot(C.x,C.z+.12),D=Math.atan2(Math.abs(C.x),C.z+.12),U=0;for(let O of[.62,1.22,1.78,2.35])U+=Math.exp(-(((D-O)/.13)**2));if(C.x*=1-.31*se(.04,.56,C.z),!I)return void(C.y*=.5);C.y*=1-.35*se(.25,.62,C.z)+.16*se(.1,.4,C.z)*(1-se(.4,.6,C.z)),C.y-=.05*Math.exp(-((C.x/.028)**2)-((C.z+.13)/.12)**4),C.y-=.015*U*se(.07,.17,P)*se(.46,.3,P)}});{let C=t.attributes.position,I=t.attributes.uv;for(let P=0;P<C.count;P++)I.setXY(P,C.getX(P)/1+.5,C.getZ(P)/1.24+.5)}let i=K_(),r=Qn({color:13615278,roughness:.62,clearcoat:.12,clearcoatRoughness:.55,hair:.3,sheenColor:10521200,rim:.4});Up(r,{scale:34,dir:[0,.1,-1],relief:.35}),r.map=i.map,r.bumpMap=i.bump,r.bumpScale=1.4;let s=new ne(t,r);s.position.set(0,0,.32),this.body.add(s);let a=Wn({rx:.3,ry:.06,rz:.4,w:24,h:12,noiseAmp:0}),o=new ne(a,Qn({color:6965806,roughness:.55,clearcoat:.15,relief:{mode:"grain",scale:60,strength:.3}}));o.position.set(0,-.11,.3),this.body.add(o);let l=Wn({rx:.41,ry:.345,rz:.76,w:[40,56,72][e],h:[28,40,56][e],noiseAmp:.03,seed:9,deform:C=>{let I=C.z/.76;if(C.x*=1-.16*se(-.1,1,I)-.12*se(-.55,-1,I),C.y*=(C.y<0?.85:.96)-.1*se(.2,1,I)-.14*se(-.5,-1,I),C.y>0)for(let P of[.3,.02,-.24])C.y-=.02*Math.exp(-(((Math.abs(C.x)-.115)/.03)**2)-((C.z-P)/.035)**2)}});Vn(l,(C,I)=>{let P=C.z/.76,D=C.y>0?1:0,U=.06*se(-.12,.35,P)*se(1,.6,P)+.012,O=D*se(-.16,.02,P)*se(1.35,.75,Math.abs(C.x)/U),z=D*se(-.2,.1,P)*Math.exp(-(((Math.abs(C.x)-U*1.7)/.05)**2)),W=D*se(.05,-.15,P)*Math.exp(-(((Math.abs(C.x)-.1-.05*Math.sin(P*26))/.045)**2))*Math.max(0,Math.sin(P*26)),J=on(C.x*7,C.y*7,C.z*7,3,7);I.setRGB(.37,.3,.235).multiplyScalar((.74+.26*se(-.3,.3,C.y))*(1+.2*J)*(1+.16*z+.18*W)*(1-.3*O))});let c=Up(Qn({color:16777215,vertexColors:!0,roughness:.92,clearcoat:0,hair:.35,sheenColor:11049606,rim:.3}),{scale:30,dir:[0,-.15,-1],relief:.9}),h=new ne(l,c);h.position.set(0,.1,-.76),h.rotation.x=-.12,this.body.add(h),this.abdomen=h,h.add(V_(l,[1600,5200,1e4][e],{length:[.055,.045,.04][e],thickness:[.0034,.0022,.0016][e],colors:[4996399,11048058],comb:.8,combDir:new M(0,-.1,-1).normalize()}));let u=new ne(new Pt(.08,.1,.3,10),r);u.rotation.x=Math.PI/2,u.position.set(0,.03,-.28),this.body.add(u);let d=Qn({color:3877407,roughness:.5});for(let C of[-.05,.05]){let I=new ne(new Kt(.045,10,8),d);I.position.set(C,.05,-1.46),this.body.add(I)}let f=mm(854022),m=Qn({color:2759184,roughness:.45,clearcoat:.3});s.updateMatrixWorld(!0);let g=new aa,v=(C,I)=>{g.set(new M(C,2,I),new M(0,-1,0));let P=g.intersectObject(s,!1)[0];return P?{p:P.point,n:P.face.normal.clone().transformDirection(s.matrixWorld)}:null},p=.028,y=new Kt(p,14,10),E=new Kt(p*1.7,14,8,0,Math.PI*2,0,Math.PI/2),x=[[.032,.87],[-.032,.87],[.098,.8],[.13,.735],[-.098,.8],[-.13,.735]];for(let[C,I]of x){let P=v(C,I);if(!P)continue;let D=Math.sign(C),U=new ne(E,m);U.position.copy(P.p).addScaledVector(P.n,-p*.75),U.quaternion.setFromUnitVectors(new M(0,1,0),P.n),this.body.add(U);let O=new ne(y,f);O.position.copy(P.p).addScaledVector(P.n,p*.05).add(new M(D*.005,0,.006)),this.body.add(O)}let b=Qn({color:5518624,roughness:.5,clearcoat:.25});for(let C of[-.06,.06]){let I=new ne(Wn({rx:.055,ry:.12,rz:.055,w:16,h:12,noiseAmp:0}),b);I.position.set(C,-.09,.93),I.rotation.x=.35,this.body.add(I)}let R=Fo(Qn({color:16777215,vertexColors:!0,roughness:.66,clearcoat:.12,clearcoatRoughness:.45,hair:.55,sheenColor:11901560,relief:{mode:"hair",scale:60,strength:.5},rim:.6}),{tint:16756848,amount:.5}),S={spans:e<1?[2,6,8,4,3]:[3,8,11,6,4]},_={spans:[4,4,4]};this.limbs=new qd([...Array(8).fill(S),_,_],R,{radial:[8,10,12][e]}),this.limbs.mesh.castShadow=n;let w=new he(7231297),T=new he(8020554),A=new he(3483163);this.legColor=(C,I,P)=>{let D=C===1?se(.88,1,I):C===2?Math.max(se(.05,0,I),Math.exp(-(((I-.2)/.035)**2)),se(.93,1,I)):C===3?se(.92,1,I):0;P.copy(T).lerp(w,Math.min(1,C*.5)).lerp(A,.62*D+(C===4?.45+.4*I:C===3?.2:C===2?.06:C?0:.12))},this.palpColors=[T,w,w,w.clone().lerp(A,.35)],this.legs=[];for(let C of Fp)for(let I=0;I<4;I++){let[P,D,U]=Y_[I],O=ar.degToRad(P),z=new M(Math.sin(O)*.42*C,-.02,.32+Math.cos(O)*.5),W=new M(Math.sin(O)*D*U*C,0,.32+Math.cos(O)*D*U);this.legs.push({side:C,index:I,ls:U,hipLocal:z,restLocal:W,group:I%2===0==(C===1)?0:1,foot:new M,from:new M,to:new M,stepping:!1,t:0,dur:.16+this.rnd()*.05,hipW:new M,coxa:new M,knee:new M,heel:new M,mid:new M,tip:new M,pts:null,phaseOff:this.rnd()*10})}for(let C of this.legs)C.pts=[C.hipW,C.coxa,C.knee,C.mid,C.heel,C.tip];this.palps=Fp.map(C=>({side:C,base:new M(.12*C,-.05,.9),b:new M,k:new M,m:new M,t:new M})),this.setae=new O_(38,[26,48,64][e],{length:.06,thickness:.0028,seed:11,tilt:[.18,.45],material:Fo(new Ee({color:10849648,roughness:.6}),{tint:16767392,amount:1.4})}),this.setae.mesh.castShadow=!1,this.shade=Xd(.4),this.limbRoot=new wt,this.limbRoot.add(this.shade),this.limbRoot.add(this.setae.mesh),this.limbRoot.add(this.limbs.mesh),this.body.traverse(C=>{C.isMesh&&(C.castShadow=n)})}_pause(n){this.state="pause",this.stateT=n,Ut.motion()&&this.rnd()<.4&&(this.groom=2.2+this.rnd()*1.2,this.groomLeg=this.rnd()<.5?0:4,this.stateT=Math.max(n,this.groom+.5))}addTo(n){n.add(this.group),n.add(this.limbRoot),this.parent=n,this.group.updateMatrixWorld(!0),this._plantAll()}_restWorld(n,e,t=0){return e.copy(n.restLocal),e.z+=t,this.group.localToWorld(e).applyMatrix4(this._parentInv())}_parentInv(){return this._pinv||(this._pinv=new Ge,this.parent.updateWorldMatrix(!0,!1),this._pinv.copy(this.parent.matrixWorld).invert()),this._pinv}_plantAll(){for(let n of this.legs)this._restWorld(n,n.foot),n.foot.y=0}setPosition(n,e,t){this.group.position.set(n,0,e),this.heading=t,this.group.rotation.y=t,this.group.updateMatrixWorld(!0),this.parent&&this._plantAll()}update(n,e,t=null,i=1){n=Math.min(n,1/20);let r=this.group,s=(this._pos2||(this._pos2=new re)).set(r.position.x,r.position.z);this.stateT-=n;let a=this.heading,o=0,l=t&&Math.hypot(t.x-s.x,t.z-s.y)<3.2*this.scale,c=Ut.motion();if(c&&l&&!this._near&&(this.flinch=1),this._near=l,Ut.taps!==this._taps){this._taps=Ut.taps;let w=c&&Ut.tapFresh()?Ut.onGround(this.parent.position.y):null;if(w&&Math.hypot(w.x-s.x,w.z-s.y)<4.5*this.scale){let T=Math.atan2(s.x-w.x,s.y-w.z),A=s.x+Math.sin(T)*2.4*this.scale-this.center.x,C=s.y+Math.cos(T)*2.4*this.scale-this.center.y,I=Math.min(1,this.bounds*this.scale/(Math.hypot(A,C)||1));this.target.set(this.center.x+A*I,this.center.y+C*I),this.state="walk",this.stateT=1.2,this.flinch=1,this.dash=.85,this.groom=0}}this.flinch=_n(this.flinch,0,3.5,n),this.dash=Math.max(0,this.dash-n),this.groom=l||this.flinch>.5?0:Math.max(0,this.groom-n),this.groomW=_n(this.groomW,this.groom>.3?1:0,6,n);let h=this.dash>0?2.3:1;if(l)a=Math.atan2(t.x-s.x,t.z-s.y),this.alert=_n(this.alert,1,4,n),o=0;else{if(this.alert=_n(this.alert,0,2.5,n),this.stateT<=0)if(this.state==="pause"){this.state="walk",this.stateT=1.6+this.rnd()*2.4;let w=this.rnd()*Math.PI*2,T=this.rnd()*this.bounds*this.scale;this.target.set(this.center.x+Math.cos(w)*T,this.center.y+Math.sin(w)*T)}else this._pause(.9+this.rnd()*2.2);if(this.state==="walk"){let w=this.target.x-s.x,T=this.target.y-s.y;Math.hypot(w,T)<.3*this.scale&&(this._pause(.8+this.rnd()*1.5),this.dash=0),a=Math.atan2(w,T),o=.75*this.scale*(.8+.4*kt(e*.7,2))*(this.flinch>.6?0:h)}}o*=i;let u=a-this.heading;u=Math.atan2(Math.sin(u),Math.cos(u));let d=2.2*i*(h>1?3:1);this.heading+=bn(u,-d*n,d*n),this.speed=_n(this.speed,Math.abs(u)>.9?o*.3:o,6,n),r.position.x+=Math.sin(this.heading)*this.speed*n,r.position.z+=Math.cos(this.heading)*this.speed*n,r.rotation.y=this.heading;let f=Math.sin(e*1.3)*.012,m=c?1-Math.min(1,this.speed/(.2*this.scale)):0;this.body.position.set(kt(e*.33,21)*.05*m,this.bodyH+f+this.alert*.12-this.flinch*.11,kt(e*.27,23)*.04*m-this.flinch*.1),this.body.rotation.x=-this.alert*.22+kt(e*.5,9)*.02,this.body.rotation.z=kt(e*.8,5)*.02,this.abdomen.rotation.x=-.12+Math.sin(e*1.3)*.015,this.abdomen.scale.setScalar(c?1+.007*Math.sin(e*6.3):1),r.updateMatrixWorld(!0);let g=this._parentInv(),v=this.speed*.42/this.scale,p=[0,0];for(let w of this.legs)w.stepping&&p[w.group]++;let y=this._tmp||(this._tmp=new M);for(let w of this.legs){this._restWorld(w,y,v),y.y=0;let T=y.distanceTo(w.foot),A=(this.speed>.01?.55:.32)*this.scale,C=Math.abs(u)>.2&&l;if(!w.stepping&&(T>A||C&&T>.18*this.scale)&&p[1-w.group]===0&&(w.stepping=!0,w.t=0,w.from.copy(w.foot),w.to.copy(y),p[w.group]++),w.stepping){w.t+=n*h/(w.dur*(this.speed>.01?1:1.4));let I=Math.min(1,w.t),P=I*I*(3-2*I);w.foot.lerpVectors(w.from,w.to,P),w.foot.y=Math.sin(I*Math.PI)*.32*this.scale,I>=1&&(w.stepping=!1,w.foot.y=0)}}this.setae.begin(),this.limbs.begin();let E=this._sc||(this._sc={up:new M(0,1,0),out:new M,pole:new M,foot:new M,base:new M,tip:new M,knee:new M,mid:new M}),x=E.up,b=E.out,R=E.pole,S=E.foot,_=this.scale;for(let w of this.legs){if(w.hipW.copy(w.hipLocal),this.body.localToWorld(w.hipW).applyMatrix4(g),S.copy(w.foot),this.groomW>.01&&w===this.legs[this.groomLeg]&&(y.set(.1*w.side,-.22+.06*Math.sin(e*6.5),1.7+.12*Math.sin(e*3.2)),this.body.localToWorld(y).applyMatrix4(g),S.lerp(y,this.groomW)),w.index===0&&this.alert>.01){let I=this.alert*(.9+.15*Math.sin(e*6+w.side));S.y+=I*_,y.copy(w.hipW).sub(S).setY(0).multiplyScalar(.25*this.alert),S.add(y)}b.copy(S).sub(w.hipW).setY(0).normalize(),w.heel.copy(S).addScaledVector(x,Fr.tarsus*.55*_*w.ls).addScaledVector(b,Fr.tarsus*.8*_*w.ls),R.copy(x).multiplyScalar(1).addScaledVector(b,.55);let T=Fr.femur*_*w.ls,A=(Fr.tibia+Fr.meta)*_*w.ls*.97;Lc(w.knee,w.hipW,w.heel,T,A,R);let C=Fr.tibia/(Fr.tibia+Fr.meta);w.mid.lerpVectors(w.knee,w.heel,C).addScaledVector(x,.16*_*w.ls).addScaledVector(b,.06*_*w.ls),w.coxa.copy(w.hipW).addScaledVector(b,.16*_).addScaledVector(x,.06*_),w.tip.copy(S),this.limbs.limb(w.pts,null,{radiusFn:$_,size:_,crisp:.62,pinch:.16,colorFn:this.legColor,tipLen:.012*_}),this.setae.segment(w.coxa,w.knee,.044,.034,_),this.setae.segment(w.knee,w.mid,.032,.023,_),this.setae.segment(w.mid,w.heel,.019,.014,_),this.setae.segment(w.heel,S,.012,.007,_)}for(let w of this.palps){let T=E.base.copy(w.base);this.body.localToWorld(T).applyMatrix4(g);let A=Math.max(0,Math.sin(e*(this.speed>.01?9:3.2)+w.side*1.7)),C=E.tip.set(.22*w.side,.03+A*.12,1.45);this.group.localToWorld(C).applyMatrix4(g);let I=E.knee;Lc(I,T,C,.42*_,.4*_,x);let P=E.mid.copy(I).lerp(C,.55);P.y+=.04*_,w.b.copy(T),w.k.copy(I),w.m.copy(P),w.t.copy(C),this.limbs.limb([w.b,w.k,w.m,w.t],[.034*_,.028*_,.021*_,.014*_],{swell:.08,pinch:.14,colors:this.palpColors,tipLen:.02*_}),this.setae.segment(T,I,.034,.026,_),this.setae.segment(I,P,.024,.018,_),this.setae.segment(P,C,.018,.008,_)}this.setae.end(),this.limbs.end(),this.shade.position.set(r.position.x-Math.sin(this.heading)*.25*_,.012,r.position.z-Math.cos(this.heading)*.25*_),this.shade.rotation.y=this.heading,this.shade.scale.set(1.7*_,1,2.9*_)}get position(){return this.group.position}},mc=null;function K_(){if(mc)return mc;let n=512,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=yt(77),r=u=>(u*.5+.5)*n,s=u=>(1-(u*.5+.5))*n,a=t.createRadialGradient(n/2,n/2,n*.05,n/2,n/2,n*.5);a.addColorStop(0,"#9a7f60"),a.addColorStop(.5,"#86694a"),a.addColorStop(.76,"#664a33"),a.addColorStop(1,"#3d291b"),t.fillStyle=a,t.fillRect(0,0,n,n);{let u=document.createElement("canvas");u.width=u.height=n;let d=u.getContext("2d");d.lineCap="round";for(let f of[.7,1.35,1.95,2.55])for(let m of[-1,1]){let g=r(0),v=s(-.12),p=n*.3,y=d.createLinearGradient(g,v,g+m*Math.sin(f)*p,v-Math.cos(f)*p);y.addColorStop(0,"rgba(70,42,20,0.0)"),y.addColorStop(.25,"rgba(58,34,17,0.55)"),y.addColorStop(1,"rgba(70,42,20,0)"),d.strokeStyle=y,d.lineWidth=10,d.beginPath(),d.moveTo(g,v),d.lineTo(g+m*Math.sin(f)*p,v-Math.cos(f)*p),d.stroke()}t.filter="blur(5px)",t.drawImage(u,0,0),t.filter="none"}{let u=document.createElement("canvas");u.width=u.height=n;let d=u.getContext("2d");d.fillStyle="#24140a",d.beginPath(),d.moveTo(r(0),s(.9)),d.bezierCurveTo(r(.3),s(.9),r(.36),s(.62),r(.2),s(.44)),d.bezierCurveTo(r(.08),s(.32),r(.05),s(.12),r(.04),s(-.32)),d.lineTo(r(-.04),s(-.32)),d.bezierCurveTo(r(-.05),s(.12),r(-.08),s(.32),r(-.2),s(.44)),d.bezierCurveTo(r(-.36),s(.62),r(-.3),s(.9),r(0),s(.9)),d.fill();for(let f=0;f<160;f++)d.fillStyle=`rgba(120,80,45,${.15+i()*.2})`,d.beginPath(),d.arc(r((i()-.5)*.5),s(.45+i()*.4),1+i()*2.5,0,Math.PI*2),d.fill();t.filter="blur(0.5px)",t.drawImage(u,0,0),t.filter="none"}t.fillStyle="#21130a",t.beginPath(),t.ellipse(r(0),s(-.2),n*.012,n*.07,0,0,Math.PI*2),t.fill();for(let u=0;u<2600;u++){let d=i()*n,f=i()*n,m=3+i()*5;t.strokeStyle=i()<.5?"rgba(60,38,18,0.35)":"rgba(205,165,115,0.22)",t.lineWidth=.8,t.beginPath(),t.moveTo(d,f),t.lineTo(d+(i()-.5)*2,f-m),t.stroke()}let o=new gn(e);o.colorSpace=Ot,o.anisotropy=8;let l=document.createElement("canvas");l.width=l.height=n;let c=l.getContext("2d");c.drawImage(e,0,0),c.globalCompositeOperation="saturation",c.fillStyle="#808080",c.fillRect(0,0,n,n);let h=new gn(l);return h.colorSpace=ri,mc={map:o,bump:h},mc}function J_(n){let e=n.onBeforeCompile,t=n.customProgramCacheKey?.()||"";return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ float hind = step(7.5, vRelUV.x), at = vRelUV.x - 8. * hind, foot = (at - 2.) * 0.5, soft = fwidth(at) * 0.5 + 0.004;
  float wide = mix(0.075, 0.12, hind), white = 1. - smoothstep(0.07 - soft, 0.07 + soft, abs(at - 1.02));
  for (int i = 0; i < 4; i++) {
    float from = float(i) * 0.26;
    white = max(white, smoothstep(from - soft, from + soft, foot) * (1. - smoothstep(from + wide - soft, from + wide + soft, foot)));
  }
  white = max(white, hind * smoothstep(0.9 - soft, 0.9 + soft, foot));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.74, 0.7), white); }`)},n.customProgramCacheKey=()=>`${t}|tiger`,n}var va=new he(.035,.035,.04),gc=new he(.9,.9,.87),xa=n=>{n=n.index?n.toNonIndexed():n;for(let e of Object.keys(n.attributes))["position","normal","uv","color"].includes(e)||n.deleteAttribute(e);if(n.attributes.uv||n.setAttribute("uv",new Ie(new Float32Array(n.attributes.position.count*2),2)),!n.attributes.color){let e=new Float32Array(n.attributes.position.count*3).fill(1);n.setAttribute("color",new rt(e,3))}return n},wo=(n,e,t=[0,0,0])=>n.applyMatrix4(new Ge().compose(new M(...e),new _t().setFromEuler(new Bt(...t)),new M(1,1,1))),vc=null;function j_(){if(vc)return vc;let n=Ut.detail(),e=(S,_,w)=>[S,_,w][n],t=Qn({color:16777215,vertexColors:!0,roughness:.5,clearcoat:.25,clearcoatRoughness:.4,hair:.5,sheenColor:10132128,relief:{mode:"grain",scale:160,strength:.4}}),i=Wn({rx:.11,ry:.11,rz:.1,w:e(16,20,24),h:e(12,14,16),noiseAmp:0});Vn(i,(S,_)=>_.copy(va).lerp(gc,(1-se(.018,.028,Math.abs(S.x)))*se(0,.04,S.y)));let r=Wn({rx:.11,ry:.14,rz:.19,w:e(28,36,44),h:e(20,26,30),noiseAmp:.015,seed:4});Vn(r,(S,_)=>_.copy(va).lerp(gc,Math.min(1,(S.y>.03?1-se(.013,.023,Math.abs(S.x)):0)*se(-.18,-.08,S.z)+(S.y<0&&S.y>-.09?.85*se(.62,.72,Math.sin(S.z*38+1.2)):0))));let s=vn([xa(r),xa(wo(i,[0,-.06,.23]))]),a=[new re(.001,.5)],o=[1];for(let S=0;S<7;S++)for(let[_,w]of[[.01,1],[.2,1],[.23,0],[.6,0],[.98,0]]){let T=(S+_)/7,A=.03+.036*Math.sin(Math.PI*Math.min(1,.18+T*.72))**.8;a.push(new re(A*(.95+.07*Math.sin(Math.PI*_)),.49-.96*T)),o.push(w)}a.push(new re(.001,-.5)),o.push(0),o.reverse();let l=new wi(a.reverse(),e(10,14,20));l.rotateX(Math.PI/2),l.scale(1,1.12,1),Ca(qr(l),[0,0,1]);{let S=0;Vn(l,(_,w)=>{let T=S++%a.length;w.copy(va).lerp(gc,o[T]?1:T%5===4?.85*se(.035,.055,Math.abs(_.x)):0)})}let c=new Cn({color:723208,roughness:.35,clearcoat:.5,clearcoatRoughness:.25});Wd(c,{mode:"grain",scale:900,strength:.45});let h=vn([-1,1].map(S=>xa(wo(Wn({rx:.07,ry:.1,rz:.08,w:e(12,16,20),h:e(8,12,14),noiseAmp:0}),[.05*S,-.06,.26])))),u=Tc([new M(0,0,0),new M(0,-.06,.18),new M(0,-.14,.42),new M(0,-.2,.56)],.012,.006,e(8,14,20),e(4,5,6)),d=[xa(wo(u,[0,-.12,.3]))];for(let S of[-1,1]){let _=Tc([new M(0,0,0),new M(0,-.02,.06),new M(0,-.05,.12)],.013,.009,e(6,8,10),e(4,5,6));Vn(_,(T,A)=>A.copy(va).lerp(gc,T.z>.08?1:0)),d.push(xa(wo(_,[.02*S,-.12,.3],[0,.15*S,0])));let w=Tc([new M(0,0,0),new M(0,.06,.12),new M(0,.08,.26),new M(0,.05,.38)],.008,.003,e(8,12,18),e(3,4,5));d.push(xa(wo(w,[.03*S,-.02,.31],[0,.35*S,0])))}for(let S of d)(!S.attributes.color||S.attributes.color.array.every(_=>_===1))&&Vn(S,(_,w)=>w.copy(va));let f=vn(d),m=Qn({color:16777215,vertexColors:!0,roughness:.45,clearcoat:.2,hair:.4,sheenColor:7368824}),g=J_(Qn({color:va,vertexColors:!0,roughness:.48,clearcoat:.2,hair:.4,sheenColor:9079442,relief:{mode:"hair",scale:45,strength:.3}})),v=new An;v.moveTo(0,0),v.bezierCurveTo(.25,.06,.6,.09,.82,.03),v.bezierCurveTo(.86,-.02,.6,-.08,.3,-.06),v.bezierCurveTo(.12,-.05,.03,-.02,0,0);let p=new na(v,16),y=p.attributes.position,E=p.attributes.uv;for(let S=0;S<y.count;S++)E.setXY(S,y.getX(S)/.85,.5+y.getY(S)/.18);p.computeVertexNormals(),Ca(p);let x=IE({tint:"rgba(225,228,240,0.42)",vein:"rgba(40,40,46,0.9)",seed:41,cells:3}),b=new Ee({map:x,transparent:!0,side:Rt,depthWrite:!1,roughness:.2,opacity:.8}),R=b.clone();return R.opacity=.28,Aa(t,{scale:40,bump:.0014,tone:.24,key:"mq"}),Aa(g,{scale:70,bump:8e-4,tone:.2,key:"mql"}),vc={body:t,bodyGeo:s,abGeo:l,eyeGeo:h,eyeMat:c,mouthGeo:f,dark:m,legMat:g,wingGeo:p,wingMat:b,ghostMat:R},vc}var zp=class{constructor({scale:n=1,shadows:e=!1,seed:t=1}={}){let i=j_();this.seed=t,this.group=new wt,this.body=new wt,this.group.add(this.body),this.group.scale.setScalar(n),this.scale=n;let r=(a,o,l,c)=>{let h=new ne(a,o);return l&&h.position.set(...l),c&&h.rotation.set(...c),this.body.add(h),h};r(i.bodyGeo,i.body),r(i.eyeGeo,i.eyeMat),r(i.mouthGeo,i.dark),this.abdomen=r(i.abGeo,i.body,[0,-.1,-.6],[.32,0,0]),this.wings=[];for(let a of[-1,1]){let o=new wt;o.position.set(.1*a,.12,.08),this.body.add(o);let l=[i.wingMat,i.ghostMat,i.ghostMat].map(c=>{let h=new wt,u=new ne(i.wingGeo,c);return u.scale.x=a,u.rotation.x=Math.PI/2,u.renderOrder=2,h.add(u),o.add(h),h});this.wings.push({sx:a,holders:l})}this.legs=[],this.legTubes=new qd(Array(6).fill({spans:Ut.detail()<1?[2,3,3,3]:[4,5,4,4]}),i.legMat,{radial:Ut.detail()<1?4:6,spanUV:!0}),this.legTubes.mesh.castShadow=e,this.body.add(this.legTubes.mesh);let s=[{z:.12,len:[.45,.5,.65],f:.4},{z:.02,len:[.5,.55,.7],f:.05},{z:-.08,len:[.55,.62,.85],f:-.4}];for(let a of[-1,1])for(let o of s)this.legs.push({sx:a,d:o,hip:new M(.06*a,-.12,o.z),pts:[0,1,2,3,4].map(()=>new M)});this.yaw=0,this.vel=new M,this.prev=new M}addTo(n){n.add(this.group)}update(n,e,t=1,i=0,r=null){let s=this.group;if(this.vel.subVectors(s.position,this.prev).divideScalar(Math.max(n,.001)),this.prev.copy(s.position),Math.hypot(this.vel.x,this.vel.z)>.05*this.scale){let h=Math.atan2(this.vel.x,this.vel.z)-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*(1-Math.exp(-2*n))}s.rotation.set(0,0,0),s.rotateY(this.yaw),s.rotateX(-.25+kt(e*.9,this.seed)*.12),s.rotateZ(kt(e*1.3,this.seed+5)*.15),i>0&&r&&s.quaternion.slerp(r,i);let a=Ut.motion()?i:0;this.abdomen.rotation.x=.32+Math.sin(e*2.2+this.seed)*.04+Math.sin(e*7.5)*.02*a;let o=31*t+.3,l=1-i;for(let h of this.wings)h.holders.forEach((u,d)=>{let f=e*o*Math.PI*2-d*.7+this.seed;u.rotation.set(0,0,0),u.rotateY(h.sx*((.35+Math.sin(f)*.9)*l+1.5*i)),u.rotateZ(h.sx*((.2+Math.cos(f)*.5)*l+.06*i)),u.visible=d===0||i<.5});let c=this._kv||(this._kv=[new M,new M,new M,new M]);this.legTubes.begin();for(let h of this.legs){let{sx:u,d}=h,f=kt(e*1.4+d.z*5,this.seed+20+d.z*7)*.08,m=c[0].set(u*(.22+Math.abs(d.f)*.1),-.12-.35,d.z+d.f*.35),g=c[1].set(u*.3,-.55-.25+f,d.z+d.f*.6-.25),v=c[2].set(u*.28,-.65-.6+f*2,d.z+d.f*.5-.75);if(d.f<0&&(v.y=-.2+f,v.z=d.z-1.25,g.y=-.5,g.z=d.z-.55),i>0){let y=d.f<0,E=c[3],x=y?Math.sin(e*.9+u*1.1)*a:0;m.lerp(y?E.set(u*.3,.12,d.z-.3):E.set(u*.3,-.05,d.z+d.f*.45),i),g.lerp(y?E.set(u*(.42+.03*x),.28+.04*x,d.z-.75):E.set(u*.52,-.3,d.z+d.f*.9),i),v.lerp(y?E.set(u*(.36+.1*x),.42+.12*x,d.z-1.2):E.set(u*.62,-.42,d.z+d.f*1.35+.05),i)}let p=h.pts;p[0].copy(h.hip),p[1].copy(m),p[2].copy(g),p[3].copy(g).lerp(v,.45),p[3].y+=.03*(1-i),p[4].copy(v),this.legTubes.limb(p,[.017,.013,.009,.006,.0035],{swell:.06,pinch:.12,uvFrom:d.f<0?8:0,tipLen:.01})}this.legTubes.end()}},Gi={body:8210990,bodyDark:3743759,scutum:3479820,scutumLight:6961695,spot:15984328,eye:14204306,belly:9069642,coxa:5583391,leg:5582876,legDark:3086606,legJoint:12819058,mouth:3480335,claw:1707784},ym=.38,Q_=.31,Sc=-.085,eM=.064,Np=.055,ya=.94,Dc=[];for(let n of[-1,1])[{hip:[.07,.126],foot:[.2,.32],length:.315},{hip:[.096,.086],foot:[.318,.168],length:.29},{hip:[.11,.04],foot:[.334,-.042],length:.295},{hip:[.112,-.006],foot:[.276,-.236],length:.34}].forEach(({hip:e,foot:t,length:i},r)=>Dc.push({hip:new M(n*e[0],-.024,e[1]),foot:new M(n*t[0],Sc,t[1]),lengths:[.34,.205,.225,.23].map(s=>s*i),radii:[.0175,.0155,.0135,.0105],side:n,index:r,bone:1+(n<0?0:16)+r*4}));function Ta(n,e){let t=n.attributes.position,i=new Float32Array(t.count);for(let r=0;r<t.count;r++)i[r]=typeof e=="function"?e(t.getX(r),t.getY(r),t.getZ(r)):e;return n.setAttribute("aGloss",new rt(i,1)),n}function tM(n){let e=n.onBeforeCompile,t=n.customProgramCacheKey?.()||"",i=Ut.detail()>0;return n.onBeforeCompile=(r,s)=>{e?.call(n,r,s),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aGloss;
varying float vGloss;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGloss = aGloss;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vGloss;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.62, min(vGloss, 1.));`),i&&(r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float pearl = clamp(vGloss - 1., 0., 1.);
  if (pearl > 0.01) {
    float facing = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (0.9 + 0.13 * cos(6.2832 * (facing * 1.4 + vec3(0., 0.14, 0.36)))), pearl);
  } }`))},n.customProgramCacheKey=()=>t+"|gloss"+i,n}function gs(n,e){let t=n.attributes.position.count,i=new Float32Array(t*4);for(let r=0;r<t;r++)i[r*4]=1;return n.setAttribute("skinIndex",new rt(new Uint16Array(t*4).fill(e),4)),n.setAttribute("skinWeight",new rt(i,4)),n}function Ed(n,e,t,i=.55,r=16,s=12){let a=new Kt(1,r,s),o=a.attributes.position,l=c=>Math.sign(c)*Math.abs(c)**i;for(let c=0;c<o.count;c++)o.setXYZ(c,l(o.getX(c))*n,l(o.getY(c))*e,l(o.getZ(c))*t);return a.deleteAttribute("uv"),qr(a)}function nM(n,e,t,i,r){let s=[6,8,11][r],a=[7,8,11][r],o=[new re(1e-4,-e*.4),new re(e*.5,-e*.25)],l=new he(Gi.legDark),c=new he(Gi.leg),h=new he(Gi.legJoint);for(let d=0;d<=s;d++){let f=d/s,m=e+(t-e)*f,g=.6+.4*se(0,.2,f),v=i?1+.1*Math.exp(-(((f-.52)/.12)**2))-.45*se(.58,1,f):1+.1*Math.sin(Math.PI*Math.min(1,f*1.15))+.07*se(.82,.94,f)-.12*se(.95,1,f);o.push(new re(m*g*v,f*n))}o.push(new re(1e-4,n+t*(i?.2:.35)));let u=new wi(o,a);return u.deleteAttribute("uv"),u.scale(.84,1,1.08),qr(u),fi(u,(d,f,m,g)=>{let v=m/n;d.copy(c).lerp(l,.55*se(.45,0,v)+.3*Math.max(0,kd(f*160,m*90,g*160,5))),i?d.lerp(l,.6*se(.7,1,v)):d.lerp(h,.7*se(.86,.95,v))}),Ta(u,(d,f)=>f>n*.86&&!i?.35:.75)}function iM({lengths:n,radii:e,bone:t,index:i,side:r},s){let a=[],o=yt(31+i*7+r),l=s>0&&new ki(9e-4,.017,3,1,!0),c=new Ge,h=new M,u=new _t;l&&l.deleteAttribute("uv")&&l.translate(0,.0085,0),n.forEach((m,g)=>{let v=g===3,p=v?e[3]*.8:e[g+1]*1.02;if(a.push(gs(nM(m,e[g],p,v,s),t+g)),!!l)for(let y=0,E=s>1?16:7;y<E;y++){let x=l.clone(),b=.12+.8*o(),R=o()*Math.PI*2,S=(e[g]+(p-e[g])*b)*.95;h.set(Math.cos(R)*.8,.75,Math.sin(R)*.8).normalize(),c.compose(new M(Math.cos(R)*S*.84,b*m,Math.sin(R)*S),u.setFromUnitVectors(Vi,h),new M(1,.6+.7*o(),1)),x.applyMatrix4(c),a.push(gs(Ta(fi(x,_=>_.set(13214330)),0),t+g))}});let d=n[3];for(let m of[-1,1]){let g=new ki(.0022,.016,5);g.deleteAttribute("uv"),g.translate(0,.008,0),g.rotateX(.75),g.rotateZ(-m*.35),g.translate(m*.0025,d-.001,0),a.push(gs(Ta(fi(g,v=>v.set(Gi.claw)),1),t+3))}let f=new Kt(.0042,8,6);return f.deleteAttribute("uv"),f.translate(0,d+.002,.002),a.push(gs(Ta(fi(f,m=>m.set(Gi.legJoint)),.6),t+3)),a}function rM(n){let e=ym/2,t=Q_/2,i=ya/5.5,r=[],s=[4,6,8][n],a=[36,52,72][n],o=[20,30,40][n],l=o+[4,6,8][n];for(let E=0;E<11*s;E++)r.push(Math.PI-ya+E/s*i);for(let E=0;E<a;E++)r.push(Math.PI+ya+E/a*2*(Math.PI-ya));let c=r.length,h=2+(l-1)*c,u=new Float32Array(h*3),d=new Float32Array(h*3),f=new Float32Array(h),m=[],g=new he,v=Object.fromEntries(Object.entries(Gi).map(([E,x])=>[E,new he(x)])),p=(E,x,b)=>{let R=Math.sin(x),S=Math.cos(x),_=x<Math.PI/2+1e-4,w=Math.PI-Math.abs(Math.atan2(Math.sin(b),Math.cos(b))),T=w/i+.5,A=Math.min(T-Math.floor(T),1-(T-Math.floor(T))),C=se(ya,ya-.1,w),I=Math.exp(-((A/.13)**2))*C,P=Math.sin(b),D=Math.cos(b),U=Math.exp(-((Math.atan2(P,D)/.3)**2)),O=(1-.09*U)*(1-.05*I*se(.8,1,R)),z=P*R,W=D*R,J=t*P*(.97-.2*D-.05*D*D)*O*R,ee=e*D*O*R,fe=_?.031*Math.max(0,S)**.72*(1-.14*W):-.021*Math.max(0,-S)**.8,ve=_?se(-.025,.025,W-(.03+.8*Math.abs(z)**1.9)):0,K=se(1,.9,R),le=Math.exp(-(((z/.15)**2+((W-.13)/.095)**2)**2)),Re=Math.exp(-(((Math.abs(z)-.6)/.05)**2+((W-.42)/.05)**2)),ue=Math.exp(-(((Math.abs(z)-(.2+.18*(.8-W)))/.045)**2))*se(.9,.65,W)*se(.15,.4,W),be=0,Fe=0;if(_){be+=ve*K*(.0052-.0022*ue+.0028*Re+.0012*le);let Pe=1-ve,it=Math.exp(-((z/.045)**2))*se(-.2,-.35,W)*se(-.88,-.72,W)+Math.exp(-(((Math.abs(z)-(.3+.14*(-W-.35)))/.045)**2))*se(-.15,-.32,W)*se(-.86,-.7,W),ce=Math.exp(-(((R-.87)/.028)**2))*se(.45,.1,D),ye=I*se(.86,.92,R);Fe=Pe*Math.min(1,it+ce+ye),be-=Pe*K*.0034*Math.min(1,it),be-=Pe*(.0034*ce+.0036*ye),be+=Pe*K*(on(J*60,3.1,ee*95,3,41)*.0016+6e-4*Math.sin(ee*330+9*Math.abs(J)+4*on(J*30,1.7,ee*30,2,61))*se(.1,.5,R))}if(u.set([J,fe+be,ee],E*3),_){let Pe=se(-.1,.5,on(J*38,5.3,ee*38,3,53));g.copy(v.body).lerp(v.bodyDark,.1+.3*Pe).lerp(v.bodyDark,.8*Fe).lerp(v.eye,.22*C*se(.88,.96,R)*(1-I));let it=v.scutum.clone().lerp(v.scutumLight,.6*se(0,.5,on(J*46,1.3,ee*46,3,47))+.25*se(.75,.95,R));it.lerp(v.bodyDark,.6*ue).lerp(v.eye,se(.35,.8,Re)).lerp(v.spot,se(.35,.65,le)),g.lerp(it,ve),f[E]=.12*(1-ve)+ve*(1+se(.4,.7,le))}else g.copy(v.belly).lerp(v.body,.5*se(.7,1,R)).lerp(v.scutum,se(.6,.95,R)*se(.55,.85,D)),f[E]=.1;d.set([g.r,g.g,g.b],E*3)};p(0,0,0);for(let E=1;E<l;E++){let x=E<=o?E/o*(Math.PI/2):Math.PI/2+(E-o)/(l-o)*(Math.PI/2);for(let b=0;b<c;b++)p(1+(E-1)*c+b,x,r[b])}p(h-1,Math.PI,0);for(let E=0;E<c;E++){let x=(E+1)%c,b=1+(l-2)*c;m.push(0,1+E,1+x,b+E,h-1,b+x);for(let R=0;R<l-2;R++){let S=1+R*c,_=S+c;m.push(S+E,_+E,S+x,S+x,_+E,_+x)}}let y=new dt;return y.setAttribute("position",new rt(u,3)),y.setAttribute("color",new rt(d,3)),y.setAttribute("aGloss",new rt(f,1)),y.setIndex(m),y.computeVertexNormals(),y}var Rc=33;function sM(n){let e=[gs(rM(n),0)],t=(l,c,h,u)=>e.push(gs(Ta(fi(l,d=>d.set(c)),h),u)),i=[.6,.8,1][n],r=l=>Math.round(l*i);for(let{hip:l,side:c}of Dc){let h=Ed(.026,.009,.021,.65,r(12),r(8));h.rotateY(c*.5),h.translate(l.x*.9,l.y,l.z),t(h,Gi.coxa,.6,0)}let s=Ed(.03,.0125,.021,.5,r(16),r(12));s.translate(0,.002,.004),t(s,Gi.mouth,.9,Rc);for(let l of[-1,1]){let c=.082,h=[],u=r(16);for(let f=0;f<=u;f++){let m=f/u,g=(.0072+.0052*se(0,.65,m))*Math.sqrt(Math.max(0,1-Math.max(0,(m-.06)/.94)**8))*(1-.14*Math.exp(-(((m-.17)/.04)**2))-.14*Math.exp(-(((m-.66)/.04)**2)));h.push(new re(f===0?1e-4:Math.max(g,1e-4),m*c))}let d=new wi(h,r(12));d.deleteAttribute("uv"),d.scale(1,1,.8),d.rotateX(Math.PI/2),d.rotateY(l*.05),d.translate(l*.0155,.003,.017),qr(d),fi(d,(f,m,g,v)=>{let p=(v-.017)/c,y=Math.exp(-(((p-.17)/.04)**2))+Math.exp(-(((p-.66)/.04)**2));f.set(Gi.scutumLight).lerp(new he(Gi.legJoint),Math.min(1,.55*y+.3*se(.85,1,p)))}),e.push(gs(Ta(d,.6),Rc))}let a=Ed(.0085,.0036,.036,.7,r(12),r(8)),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getZ(l);o.setX(l,o.getX(l)*(1-.45*se(-.036,.036,c))),o.getY(l)<0&&o.setY(l,o.getY(l)-.0012*Math.max(0,Math.sin(c*900)))}qr(a),a.translate(0,-.003,.048),t(a,9067580,.5,Rc);for(let l of Dc)e.push(...iM(l,n));return vn(e)}var aM=class{constructor({center:n,radius:e=3.5,speed:t=.45,scale:i=1.35}={}){this.center=new M(...n),this.radius=e,this.speed=t,this.scale=i,this.group=new wt;let r=tM(Aa(new Cn({vertexColors:!0,roughness:.52,clearcoat:.22,clearcoatRoughness:.34,sheen:.12,sheenRoughness:.6,sheenColor:new he(13403235)}),{scale:66,bump:7e-4,tone:.3,pit:Ut.detail()>0?"min(vGloss * vGloss, 1.)":"0.",key:"tick"}));this.bones=Array.from({length:34},()=>new Cr),this.mesh=new no(sM(Ut.detail()),r),this.mesh.bindMode=qu,this.mesh.bind(new io(this.bones,this.bones.map(()=>new Ge)),new Ge),this.mesh.boundingSphere=new Fn(new M,.6),this.mesh.castShadow=!0,this.root=new wt,this.root.scale.setScalar(i),this.root.position.y=-Sc*i,this.root.add(this.mesh),this.group.add(this.root),this.legs=Dc.map(s=>({...s,phase:s.index%2===0==s.side<0?0:.5,planted:Array.from({length:5},()=>new M),joints:Array.from({length:5},()=>new M)})),this.shade=Xd(.62),this.shade.scale.set(.58*i,1,.66*i),this.shade.position.y=.004,this.group.add(this.shade),this.travel=0,this.clock=0,this.last=null,this.walk=1,this.quest=0,this.host=0,this.spot=new M,this.up=new M,this.out=new M,this.across=new M,this.along=new M,this.over=new M,this.turn=new _t,this.pitch=new _t}update(n){let e=this.last===null?0:Math.min(.05,Math.max(0,n-this.last)),t=Ut.motion();if(this.walk=1,t&&(this.last===null||n-this.last>1)&&(this.travel=1.85*this.radius,this.clock=3.6),this.last=n,t){this.clock=(this.clock+e)%9.5,this.host=_n(this.host,Ut.near(this.root.getWorldPosition(this.spot))<2.2*this.scale?1:0,3,e);let r=se(5.4,6,this.clock)*(1-se(8.9,9.5,this.clock));this.quest=Math.max(r,this.host),this.walk=(1-r)*(1-se(.1,.6,this.host))}else this.quest=0;this.travel+=this.speed*this.walk*e;let i=this.travel/this.radius;this.group.position.set(this.center.x+Math.cos(i)*this.radius,this.center.y,this.center.z+Math.sin(i)*this.radius),this.group.rotation.y=-i,this.pose(n,i)}pose(n,e){let{up:t,turn:i,pitch:r,out:s,over:a}=this,o=this.quest,l=Math.cos(e),c=Math.sin(e),h=this.travel/(4*Np*this.scale),u=this.radius/this.scale,d=Math.sin(n*.9)*.02*o;t.set(l*xc[0]+c*xc[1],1,l*xc[1]-c*xc[0]).normalize(),i.setFromUnitVectors(Vi,t).multiply(r.setFromAxisAngle(this.across.set(1,0,0),-.05-.2*o+Math.sin(n*1.3)*.012*o)),i.multiply(r.setFromAxisAngle(Vi,d));let f=this.bones[0].matrixWorld;this.spot.set(0,Sc+eM+.016*o+Math.sin(h*Math.PI*4)*.0014*this.walk,0),f.compose(this.spot,i,lM),this.bones[Rc].matrixWorld.makeRotationX(.1-.16*o).setPosition(0,.002,ym*.455).premultiply(f);for(let m of this.legs){let[g,v,p,y,E]=m.planted,[x,b,R,S]=m.lengths,_=Yd(h+m.phase,$d),w=_[0]*Np/u,T=m.foot.x+u;g.copy(m.hip).applyMatrix4(f),E.set(T*Math.cos(w)-m.foot.z*Math.sin(w)-u,Sc+.006+_[1]*.045*this.walk,T*Math.sin(w)+m.foot.z*Math.cos(w)),s.set(E.x-g.x,0,E.z-g.z).normalize(),y.copy(E).addScaledVector(s,-.62*S),y.y+=.78*S,Lc(v,g,y,x,(b+R)*.97,a.copy(s).multiplyScalar(.25).add(Vi)),Lc(p,v,y,b,R,a);let A=m.index?0:se(m.side<0?0:.12,m.side<0?.88:1,o);if(this.across.crossVectors(Vi,s),A>0){let C=1+.9*this.host,I=Math.sin(n*1.25*C+m.side*.9),P=m.side*(.66-.1*this.host+.17*I),D=.98+.13*Math.sin(n*.83*C+m.side*2),U=this.along.copy(g);for(let O=0;O<4;O++){let z=D-oM[O]-(O===3?.18*I*m.side:0),W=Math.cos(z)*m.lengths[O],J=P*(1-.12*O);U.x+=Math.sin(J)*W,U.y+=Math.sin(z)*m.lengths[O],U.z+=Math.cos(J)*W,m.planted[O+1].lerp(U,A)}this.across.lerp(a.set(Math.cos(P),0,-Math.sin(P)),A)}m.joints[0].copy(g);for(let C=0;C<4;C++){let I=m.joints[C],P=this.along.subVectors(m.planted[C+1],I).normalize(),D=a.copy(this.across).addScaledVector(P,-this.across.dot(P)).normalize();m.joints[C+1].copy(I).addScaledVector(P,m.lengths[C]),this.bones[m.bone+C].matrixWorld.makeBasis(D,P,t.crossVectors(D,P)).setPosition(I)}}}},xc=[-.13,.165],oM=[0,.28,.6,.9],lM=new M(1,1,1);function cM(n=1){let e=[],t=l=>Math.max(5,Math.round(l*n)),i=new he(.36,.155,.075),r=new he(.12,.062,.045),s=(l,c)=>{for(let h of Object.keys(l.attributes))["position","normal","uv"].includes(h)||l.deleteAttribute(h);Vn(l,c),e.push(l)},a=(l,c,h,u,d,f,m,g,v,p)=>s(Wn({rx:l,ry:c,rz:h,w:u,h:d,noiseAmp:0,deform:p}).translate(f,m,g),v);a(.066,.044,.07,t(18),t(12),0,.004,.194,(l,c)=>c.copy(i).lerp(r,.35*se(.22,.26,l.z)),l=>{l.x*=1.08-.34*se(-.03,.07,l.z),l.z<-.03&&(l.z+=.016*Math.exp(-((l.x/.02)**2)))});for(let l of[-1,1]){a(.011,.014,.016,t(7),t(6),.06*l,.014,.196,(h,u)=>u.setRGB(.04,.03,.03));let c=Wn({rx:.02,ry:.008,rz:.03,w:t(7),h:t(5),noiseAmp:0,deform:h=>{h.x*=1-.6*se(0,.03,h.z)}});c.rotateY(-.65*l),c.translate(.022*l,-.012,.266),s(c,(h,u)=>u.setRGB(.2,.085,.04))}a(.035,.036,.086,t(16),t(12),0,.012,.046,(l,c)=>c.copy(i).multiplyScalar(l.y<0?.75:1),l=>{let c=Math.exp(-(((l.z+.012)/.014)**2));l.x*=(1+.2*se(.01,.05,l.z))*(1-.2*c),l.y>0&&(l.y*=1+.42*Math.exp(-(((l.z-.034)/.03)**2))-.45*c-.1*se(-.02,-.08,l.z))});let o=new Pt(.0085,.0085,.07,5,1,!0);return o.rotateX(Math.PI/2),o.translate(0,.003,-.056),s(o,(l,c)=>c.copy(i).multiplyScalar(.7)),a(.021,.032,.0125,t(10),t(8),0,.02,-.054,(l,c)=>c.copy(i),l=>{l.y>0&&(l.z*=1-.4*(l.y/.032))}),a(.071,.06,.098,t(20),t(14),0,.018,-.174,(l,c)=>{let h=(.1-(l.z+.174))/.05%1;c.copy(r).lerp(i,.3*se(.75,.9,h)+.25*se(-.12,-.08,l.z)).multiplyScalar(h>.92?.5:1)},l=>{let c=(.1-l.z)/.05,h=(1-.28*se(-.02,-.1,l.z))*(c>.4&&c<3.6?1+.035*(c%1-.5):1);l.x*=h,l.y*=h}),vn(e,!1)}var hM=class{constructor({count:n=60,trail:e,seed:t=3,shadows:i=!0,scale:r=1,scouts:s=6,scoutArea:a=null,detail:o=1,nest:l=null}={}){this.rnd=yt(t),this.trail=e,this.scale=r;let c=Qn({color:13157568,vertexColors:!0,roughness:.46,clearcoat:.32,clearcoatRoughness:.24,hair:.3,sheenColor:9071184,relief:{mode:"grain",scale:420,strength:.5}}),h=Fo(Qn({color:4465423,roughness:.42,clearcoat:.25,hair:.3,sheenColor:9071184}),{tint:16742970,amount:.35});this.bodies=new Vt(cM(o),c,n),this.legs=new Vt(B_(.009,.0065,5,1),h,n*24);for(let p of[this.bodies,this.legs])p.instanceMatrix.setUsage(sr),p.frustumCulled=!1,p.castShadow=i;this.shades=Xd(.36,n),this.group=new wt,this.group.add(this.bodies,this.legs,this.shades),this.ants=[];let u=e.curve.getLength();this.trailLen=u;let d=l?Math.min(1,l.length/u):0,f=l?l.count:0;for(let p=0;p<n;p++){let y=p<s&&a;if(this.ants.push({s:this.rnd(),dir:this.rnd()<.62?1:-1,speed:(.9+this.rnd()*.6)*r,lane:(this.rnd()-.5)*.9*r,phase:this.rnd()*10,pause:0,seed:this.rnd()*100,scout:y,pos:new M,heading:this.rnd()*Math.PI*2,dist:0,fwd:new M(0,0,1),up:new M(0,1,0),meet:0,cool:this.rnd()*5,mate:-1,turn:0,crumb:-1}),!y&&p<s+f&&d>0&&(this.ants[p].range=d*(.45+this.rnd()*.55),this.ants[p].s=this.rnd()*this.ants[p].range),y){let E=this.ants[p];E.pos.set(a.x+(this.rnd()-.5)*a.w,a.y||0,a.z+(this.rnd()-.5)*a.d),E.area=a}}let m=this.ants.filter(p=>!p.scout&&!p.range&&p.dir<0&&this.rnd()<.28).slice(0,48),g=new ls(.032,0),v=g.attributes.position;for(let p=0;p<v.count;p++){let y=.75+.5*Ud(Math.round(v.getX(p)*1e3),Math.round(v.getY(p)*1e3),Math.round(v.getZ(p)*1e3));v.setXYZ(p,v.getX(p)*y,v.getY(p)*y*.8,v.getZ(p)*y)}g.computeVertexNormals(),this.crumbs=new Vt(g,new Ee({color:14206876,roughness:.9,flatShading:!0}),Math.max(1,m.length)),this.crumbs.count=m.length,this.crumbs.instanceMatrix.setUsage(sr),this.crumbs.frustumCulled=!1,this.group.add(this.crumbs),m.forEach((p,y)=>p.crumb=y),this.slots=[new Int16Array(512),new Int16Array(512)],this._m=new Ge,this._mb=new Ge,this._q=new _t,this._p=new M,this._t=new M,this._n=new M,this._side=new M,this._basis=new Ge,this._k=new M,this._f=new M,this._a=new M,this._d=new M,this._s3=new M}update(n,e,t=null,i=1){n=Math.min(n,1/20)*i;let{curve:r,normalAt:s}=this.trail,a=this.scale,o=0,l=Ut.motion(),c=this.slots;c[0].fill(-1),c[1].fill(-1);for(let h=0;h<this.ants.length;h++){let u=this.ants[h];u.pause>0?u.pause-=n:this.rnd()<n*.08&&(u.pause=.3+this.rnd()*.9),u.meet>0&&(u.meet-=n),u.cool-=n,u.turn=_n(u.turn,u.meet>.12?1:0,9,n),t&&u.pos.distanceToSquared(t)<(3*a)**2&&(u.meet=0);let d=u.pause>0||u.meet>0?0:u.speed*(.85+.3*kt(e*.6+u.seed,3));if(t&&u.pos.distanceToSquared(t)<(3*a)**2&&(d*=1.8,u.pause=0),u.dist+=d*n,u.scout){u.heading+=kt(e*.8+u.seed,7)*n*2.4;let v=u.area,p=v.x-u.pos.x,y=v.z-u.pos.z;if(Math.abs(p)>v.w*.5||Math.abs(y)>v.d*.5){let E=Math.atan2(p,y)-u.heading;E=Math.atan2(Math.sin(E),Math.cos(E)),u.heading+=E*n*2}u.fwd.set(Math.sin(u.heading),0,Math.cos(u.heading)),u.pos.addScaledVector(u.fwd,d*n),u.up.set(0,1,0)}else{u.s+=u.dir*d*n/this.trailLen,u.range&&(u.s>u.range&&(u.s=u.range,u.dir=-1,u.pause=.2+this.rnd()*.6),u.s<0&&(u.s=0,u.dir=1,u.pause=.5+this.rnd()*1.5)),u.s>1&&(u.s-=1),u.s<0&&(u.s+=1),r.getPointAt(u.s,this._p),r.getTangentAt(u.s,this._t).multiplyScalar(u.dir),s(this._p,this._n),this._side.crossVectors(this._t,this._n).normalize();let v=u.lane+kt(e*.5+u.seed,11)*.35*a+(u.dir<0?.25*a:-.25*a);if(u.pos.copy(this._p).addScaledVector(this._side,v),this.trail.surface&&this.trail.surface(u.pos,this._n),u.fwd.copy(this._t).addScaledVector(this._n,-this._t.dot(this._n)).normalize(),u.fwd.addScaledVector(this._side,kt(e*1.5+u.seed,13)*.25).normalize(),u.up.copy(this._n),l){let p=Math.min(511,u.s*512|0),y=u.dir>0?0:1;if(u.meet<=0&&u.cool<=0)for(let E=-1;E<=1;E++){let x=c[1-y][p+E+512&511],b=x<0?null:this.ants[x];if(b&&b.meet<=0&&b.cool<=0&&b.pos.distanceToSquared(u.pos)<(1.5*a)**2){u.meet=b.meet=.5+this.rnd()*.7,u.cool=b.cool=u.meet+4+this.rnd()*7,u.mate=x,b.mate=h;break}}c[y][p]=h,u.turn>.01&&u.mate>=0&&(this._k.subVectors(this.ants[u.mate].pos,u.pos),this._k.addScaledVector(u.up,-this._k.dot(u.up)),this._k.lengthSq()>1e-6&&this._k.normalize().dot(u.fwd)>-.2&&u.fwd.lerp(this._k,.85*u.turn).normalize())}}this._side.crossVectors(u.up,u.fwd).normalize();let f=this._n.crossVectors(u.fwd,this._side).normalize();this._basis.makeBasis(this._side,f,u.fwd);let m=u.dist/(.28*a),g=Math.abs(Math.sin(m*Math.PI*2))*.004*a;this._p.copy(u.pos).addScaledVector(f,.012*a),this.shades.setMatrixAt(h,this._m.copy(this._basis).setPosition(this._p).scale(this._t.set(.38*a,1,.66*a))),this._p.copy(u.pos).addScaledVector(f,.085*a+g),this._basis.setPosition(this._p),this._mb.copy(this._basis).scale(this._t.set(a,a,a)),this.bodies.setMatrixAt(h,this._mb),u.crumb>=0&&this.crumbs.setMatrixAt(u.crumb,this._m.copy(this._mb).setPosition(this._k.set(0,-.004,.292).applyMatrix4(this._mb)));for(let v=0;v<6;v++){let p=v<3?1:-1,y=v%3,E=(y+(p>0?0:1))%2,x=Yd(m+E*.5,$d),b=x[0]*.07,R=x[1]*.03,S=[.075,.05,.025][y],_=[.13,0,-.15][y],w=this._t.set(.03*p,-.012,S),T=this._k.set(.12*p,.055+R,S+_*.45+b*.5),A=this._a.set(.19*p,-.07+R*.8,S+_*.85+b*.9),C=this._f.set(.235*p,-.085+R*.5,S+_*1.15+b+(y===2?-.03:y===0?.02:0));w.applyMatrix4(this._mb),T.applyMatrix4(this._mb),A.applyMatrix4(this._mb),C.applyMatrix4(this._mb),this._setSeg(o++,w,T,1.05),this._setSeg(o++,T,A,.85),this._setSeg(o++,A,C,.6)}for(let v of[-1,1]){let p=kt(e*3+u.seed+v,17)*.05,y=u.turn*Math.sin(e*26+v*1.3+u.seed)*.028,E=this._t.set(.018*v,.024,.236),x=this._k.set(.108*v,.07,.226),b=this._a.set(.122*v*(1-.3*u.turn)+p*.5,.07,.305+p*.5+.02*u.turn),R=this._f.set(.115*v*(1-.55*u.turn)+p+y,.035+.02*u.turn+y*.5,.37+p+.05*u.turn);E.applyMatrix4(this._mb),x.applyMatrix4(this._mb),b.applyMatrix4(this._mb),R.applyMatrix4(this._mb),this._setSeg(o++,E,x,.72),this._setSeg(o++,x,b,.62),this._setSeg(o++,b,R,.82)}}this.bodies.instanceMatrix.needsUpdate=!0,this.legs.instanceMatrix.needsUpdate=!0,this.shades.instanceMatrix.needsUpdate=!0,this.crumbs.instanceMatrix.needsUpdate=!0}_setSeg(n,e,t,i=1){let r=this._d.subVectors(t,e),s=r.length()||1e-4;r.multiplyScalar(1/s),this._q.setFromUnitVectors(Vi,r);let a=this.scale*i,o=.004*this.scale;this.legs.setMatrixAt(n,this._m.compose(this._s3.copy(e).addScaledVector(r,-o),this._q,this._d.set(a,s+o*2,a)))}},Po={recluse:[.08,.112],cellar:[.112,.14],funnel:[.192],wasps:[.262,.315],mosquito:[.537],tick:[.458],larvae:[.537],ants:[.612,.632,.672,.684]},uM={recluse:1.6,cellar:4,funnel:3,wasps:1,mosquito:.6,tick:.6,larvae:1.8,ants:.5},zi=16,dM=class{constructor(n){this.engine=n,this.busy=!1,this.count=0,this.shares=new Float32Array(zi),this.pixels=new Uint8Array(zi*4),this.spots=Array.from({length:zi},()=>new St),this.target=new en(zi,1,{depthBuffer:!1}),this.quad=new oi(new Tt({uniforms:{tDepth:{value:null},spots:{value:this.spots},near:{value:1},far:{value:2},aspect:{value:1}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform sampler2D tDepth; uniform vec4 spots[${zi}]; uniform float near, far, aspect;
          float clear(vec2 uv, float dist) {
            float d = texture2D(tDepth, uv).x;
            return step(dist, near * far / max(far - d * (far - near), 1e-6));
          }
          void main() {
            vec4 s = spots[int(gl_FragCoord.x)];
            vec2 r = vec2(s.w / aspect, s.w);
            float seen = clear(s.xy, s.z) * 2. + clear(s.xy + r * vec2(1., 0.), s.z) + clear(s.xy - r * vec2(1., 0.), s.z)
              + clear(s.xy + r * vec2(0., 1.), s.z) + clear(s.xy - r * vec2(0., 1.), s.z);
            gl_FragColor = vec4(seen / 6., 0., 0., 1.);
          }`,depthTest:!1,depthWrite:!1}))}begin(){this.count=0}add(n,e,t,i){return this.count>=zi-1?-1:(this.spots[this.count].set(n,e,t,i),this.count++)}ask(n){let e=this.engine,t=e.renderer,i=this.quad.material.uniforms,r=s=>{let a=s&&this.pixels[(zi-1)*4]>0;for(let o=0;o<this.count;o++)this.shares[o]=a?this.pixels[o*4]/255:1;this.busy=!1,n()};this.busy=!0,this.spots[zi-1].set(.5,.5,e.camera.near*1.2,.25),i.tDepth.value=e.mainTarget.depthTexture,i.near.value=e.camera.near,i.far.value=e.camera.far,i.aspect.value=e.width/e.height,t.setRenderTarget(this.target),this.quad.render(t),e.raf||t.readRenderTargetPixels(this.target,0,0,zi,1,this.pixels),t.setRenderTarget(null),e.raf?t.readRenderTargetPixelsAsync(this.target,0,0,zi,1,this.pixels).then(()=>r(!0),()=>r(!1)):r(!0)}},fM=6,wd=.2,pM=.7,mM=.55,gM=()=>({at:-1,spot:new M,from:new M,glide:1,shown:!1,live:!1,hidden:0,out:0,rest:0,picks:Array.from({length:fM},()=>({i:-1,score:0,slot:-1,seen:0})),fresh:!1});function Bp(n,e,t,i){let r=[],s=[],a=new M,o=new M,l=new M;for(let h=0;h<=t;h++){let u=h/t;n.getPointAt(u,a),n.getTangentAt(u,o),l.set(-o.z,0,o.x).normalize();let d=e*(.4+i()*.9)*Math.sin(Math.min(1,u*8,(1-u)*8)*Math.PI/2+.2),f=(i()-.5)*e*.8;if(r.push(a.x+l.x*(d/2+f),It.top+.01,a.z+l.z*(d/2+f),a.x-l.x*(d/2-f),It.top+.01,a.z-l.z*(d/2-f)),h<t){let m=h*2;s.push(m,m+1,m+2,m+1,m+3,m+2)}}let c=new dt;return c.setAttribute("position",new Ie(r,3)),c.setIndex(s),c.computeVertexNormals(),c}var vM=()=>new Promise(n=>requestAnimationFrame(()=>n()));function xM(n,e){if(e>=.72)return n;let t=Math.min(1.4,.72/e);return 2*Math.atan(Math.tan(n*Math.PI/360)*t)*180/Math.PI}function _d(n,e){if(n===1||e>=.72)return 1;let t=Math.min(1,(.72-e)/.26);return 1+(n-1)*t}function yM(n){let e=n.geometry,t=Object.values(e.attributes),i=(e.index?e.index.count:e.attributes.position.count)/3;if(!n.isInstancedMesh||!n.frustumCulled||n.children.length||n.userData.dynamic||t.some(l=>l.isInstancedBufferAttribute))return[n];let r=n.instanceMatrix.array,s=[],a=l=>{let c=[1/0,1/0,1/0],h=[-1/0,-1/0,-1/0];for(let v of l)for(let p=0;p<3;p++){let y=r[v*16+12+p];y<c[p]&&(c[p]=y),y>h[p]&&(h[p]=y)}let u=h.map((v,p)=>v-c[p]),d=Math.max(...u),f=u.indexOf(d),m=l.length*i;if(m<=2500||d<=120||m<=12e3&&d<=800){s.push(l);return}let g=c[f]+d/2;a(l.filter(v=>r[v*16+12+f]<=g)),a(l.filter(v=>r[v*16+12+f]>g))};if(a(Array.from({length:n.count},(l,c)=>c)),s.length<2)return[n];let o=s.map(l=>{let c=new Vt(e,n.material,l.length),h=(u,d,f)=>l.forEach((m,g)=>d.set(u.subarray(m*f,m*f+f),g*f));h(r,c.instanceMatrix.array,16),n.instanceColor&&(c.instanceColor=new Ui(new Float32Array(l.length*3),3),h(n.instanceColor.array,c.instanceColor.array,3));for(let u of["name","visible","castShadow","receiveShadow","renderOrder","customDepthMaterial"])c[u]=n[u];return c.position.copy(n.position),c.quaternion.copy(n.quaternion),c.scale.copy(n.scale),Object.assign(c.userData,n.userData),c});return n.parent.add(...o),n.removeFromParent(),o}var EM=class{constructor(n,e){this.key=e,this.lamp=new hn,this.items=[],this.out=[],this.frustum=new Di,this.lit=new Di,this.matrix=new Ge,this.box=new Jn;let{x0:t,x1:i,z0:r,z1:s,wallTop:a,ridge:o}=F,l=(c,h,u,d,f,m,g)=>({nx:f,nz:m,x:c,z:h,corners:[[c,0,h],[u,0,d],[u,g,d],[c,g,h]].map(v=>new M(...v))});this.walls=[l(t,s,i,s,0,1,a),l(i,r,t,r,0,-1,a),l(t,r,t,s,-1,0,a),l(i,s,i,r,1,0,a),l(t,0,i,0,0,1,o-4),l(t,0,i,0,0,-1,o-4)],this.planes=this.walls.map(()=>[0,1,2,3,4].map(()=>new $n)),this.facing=[];for(let c of n)c.updateMatrixWorld(!0),c.traverse(h=>this.add(h))}add(n){let e=n.geometry,t=s=>s.isMesh&&!s.isSkinnedMesh&&s.frustumCulled&&!s.userData.dynamic&&!s.geometry.isInstancedBufferGeometry&&!Object.values(s.geometry.attributes).some(a=>a.isInstancedBufferAttribute);if(!t(n)||!n.children.every(s=>t(s)&&!s.children.length))return;let i=e.attributes.aRad;if(n.material.isShaderMaterial&&!i)return;let r=new Jn;for(let s of[n,...n.children]){let a=s.isInstancedMesh?s:s.geometry;a.boundingBox||a.computeBoundingBox(),r.union(this.box.copy(a.boundingBox).applyMatrix4(s.matrixWorld))}r.expandByScalar(n.isInstancedMesh?8:1),this.items.push({mesh:n,box:r,at:n.matrixWorld.clone(),center:r.getCenter(new M),size:r.min.distanceTo(r.max),thread:i?i.array.reduce((s,a)=>Math.max(s,a),0):0,piece:n.isInstancedMesh?this.pieceSize(n):0})}pieceSize(n){let e=n.instanceMatrix.array,t=0;for(let i=0;i<n.count*16;i+=16)for(let r=0;r<12;r+=4)t=Math.max(t,e[i+r]**2+e[i+r+1]**2+e[i+r+2]**2);return n.geometry.boundingSphere||n.geometry.computeBoundingSphere(),2*n.geometry.boundingSphere.radius*Math.sqrt(t)}behindHouse(n){for(let e of this.facing){let t=!0;for(let i=0;t&&i<5;i++){let{normal:r,constant:s}=e[i];t=r.x*(r.x>0?n.min.x:n.max.x)+r.y*(r.y>0?n.min.y:n.max.y)+r.z*(r.z>0?n.min.z:n.max.z)+s>0}if(t)return!0}return!1}hide(n,e){n.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.matrix.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let t=n.position,i=n.projectionMatrix.elements[5]*e*.5;this.facing.length=0,this.walls.forEach((o,l)=>{if((t.x-o.x)*o.nx+(t.z-o.z)*o.nz<4)return;let c=this.planes[l],h=o.corners;for(let u=0;u<4;u++)c[u].setFromCoplanarPoints(t,h[u],h[(u+1)%4]),c[u].distanceToPoint(h[(u+2)%4])<0&&c[u].negate();c[4].normal.set(-o.nx,0,-o.nz),c[4].constant=o.x*o.nx+o.z*o.nz-40,this.facing.push(c)});let{key:r,lamp:s,lit:a}=this;s.fov=r.angle*360/Math.PI,s.near=r.shadow.camera.near,s.far=r.shadow.camera.far,s.updateProjectionMatrix(),s.position.copy(r.position),s.lookAt(r.target.position),s.updateMatrixWorld(),a.setFromProjectionMatrix(this.matrix.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse));for(let o of this.items){let l=o.mesh;if(!l.visible||o.moved||l.castShadow&&a.intersectsBox(o.box))continue;if(!l.matrixWorld.equals(o.at)){o.moved=!0;continue}let c=Math.max(1,t.distanceTo(o.center)-o.size/2);(o.size*i/c<.5||o.piece&&o.piece*i/c<.1||o.thread&&o.thread*i/c<4e-4||!this.frustum.intersectsBox(o.box)||this.behindHouse(o.box))&&(l.visible=!1,this.out.push(l))}}restore(){for(let n of this.out)n.visible=!0;this.out.length=0}},wM=class{constructor(n){this.engine=n,this.scene=n.scene,this.camera=n.camera,this.path=new ww(Yi,xw),this.sample={pos:[0,0,0],look:[0,0,0],fov:32,r:1,params:{}},this.pointer=new re,this.shift={x:0,y:0},this.hoverGroup=null,this.ray=new aa,this._v=new M,this._v2=new M,this._v3=new M,this._look=new M,this.inspect={id:null,amt:0,sx:0,sy:0,p:new M},this._mk=new Ge,this.marks=Object.fromEntries(Object.keys(Po).map(e=>[e,gM()])),this.sight=new dM(n),this._r=new M,this._u=new M,this._f=new M,this._plane=new $n(new M(0,1,0),0),this._att=new M}async build(n=()=>{}){let e=this.engine.quality,t=this.scene,i=this.engine.renderer,r=7,s=0,a=async _=>{n(++s/r,_),await vM()};t.background=new he(329226),t.fog=new Dl(Rw(),75e-6),this.sky=Tw(),t.add(this.sky),this.sky.renderOrder=50,this.skyEnv=new Sw(i,this.sky.material.uniforms,e.tier==="high"?128:64),t.environment=this.skyEnv.update(0,{force:!0}),t.environmentIntensity=.6,this.light=yp(0),await a("Sky"),this.house=Qw(e),t.add(this.house.group),yd(this.house.group),await a("House"),this.grounds=L_(e),t.add(this.grounds.group),yd(this.grounds.group),this.delta=s_(e),t.add(this.delta.group),yd(this.delta.group);{let _=F,w={center:[0,0],half:[_.x1+5,_.z1+5],radius:4};this.contacts=new wt,t.add(this.contacts),this.contacts.add(ha({...w,falloff:38,strength:.5,y:.2}),ha({...w,falloff:26,strength:.42,y:It.top+.05,area:[It.x0,It.x1,It.z0,_.z0]}),ha({...w,falloff:20,strength:.45,y:Gt.slab.top+.05,area:[Gt.slab.x0,_.x0,Gt.slab.z0,Gt.slab.z1]}),ha({center:[sn.x,_.z1+77],half:[90,77],radius:3,falloff:16,strength:.45}),ha({center:[_.x1+90,-220],half:[45,45],radius:3,falloff:14,strength:.5}),ha({center:[At.bucket[0],At.bucket[2]],half:[At.bucketR-2.5,At.bucketR-2.5],radius:At.bucketR-2.5,falloff:7,strength:.55})),this.contacts.children[5].userData.keep=!0}this.bucket=k_(e,this.grounds.bulbs),t.add(this.bucket.group),this.landing=F_(),this.landQuat=new _t().setFromRotationMatrix(new Ge().makeBasis(new M().crossVectors(this.landing.n,new M(0,1,0)),this.landing.n,new M(0,1,0))),await a("Grounds"),this.hemi=new Kl(11055826,4864556,1.7),t.add(this.hemi),this.glow=new jl(16752752,1.3),this.glow.position.copy(this.light.sunDir).multiplyScalar(5e3),t.add(this.glow);let o=this.house.lights;this.practicals=[];let l=(_,w,T)=>{let A=new mo(16756848,w,T,2);return A.position.copy(_),t.add(A),this.practicals.push({l:A,base:w}),A};l(o.front,9e4,1100),l(o.back,9e4,1100),l(new M(-310,140,F.z1+60),35e3,600),l(new M(-330,140,F.z0-60),35e3,600),l(new M(-560,250,At.fenceZ+80),12e4,1400),l(new M(100,250,At.fenceZ+80),12e4,1400),this.key=new Jl(16773344,4,0,.45,.7,0),this.key.castShadow=e.shadows,this.key.shadow.mapSize.setScalar(e.shadowSize),this.key.shadow.radius=3,t.add(this.key,this.key.target),this.nest=C_(),this.nest.position.set(Pn.pos[0],Pn.pos[1]-1.7,Pn.pos[2]),this.nest.rotation.set(.45,.5,-.06),t.add(this.nest),this.nestFill=new mo(16757370,5e3,320,2),this.nestFill.position.set(Pn.pos[0]+120,Pn.pos[1]-95,Pn.pos[2]-60),t.add(this.nestFill),await a("Nest"),this.spiderRoot=new wt,this.spiderRoot.position.set(0,Gt.slab.top,0),t.add(this.spiderRoot),this.spider=new Z_({scale:.8,shadows:e.shadows,seed:4}),this.spider.addTo(this.spiderRoot);let c=Gt.anchor;this.spider.center.set(c[0],c[2]),this.spider.bounds=4.5,this.spider.setPosition(c[0]-2,c[2]+1.5,2.3),this.wasp=new vm({scale:.72,shadows:e.shadows}),this.wasp.addTo(t),this.wasp.wander=.7,this.wasp.face=new M(...Pn.pos),this.waspHome=new M,this.waspAnchor(.2,this.waspHome),this.wasp.setHome(this.waspHome),this.colony3=new X_(t,this.nest,{mobile:e.light||e.low,scale:.72}),this.hero=new zp({scale:.72,seed:1,shadows:e.shadows}),this.hero.addTo(t),this.tick=new aM({center:[Gn.pos[0],0,Gn.pos[2]],radius:.6,speed:.2,scale:1.35}),this.tick.update(0),t.add(this.tick.group),this.swarm=[];let h=yt(17),[u,,d]=At.bucket,f=e.low?5:e.mobile?7:9;for(let _=0;_<f;_++){let w=new zp({scale:.55,seed:10+_});w.addTo(t);let T=_<6,A=T?new M(u+(h()-.5)*50,At.bucketH+10+h()*30,d+(h()-.5)*50):new M(-260+h()*220,30+h()*50,-1150-h()*250);this.swarm.push({mq:w,base:A,seed:_*3.7+1,amp:T?14:40})}await a("Insects"),this.engine.onDegrade(_=>{if(!(_<3)){for(let w of this.grounds.grass)w.mesh.count=Math.floor(w.mesh.count*.5);for(let w of this.swarm.splice(3))w.mq.group.visible=!1}});let m=F.z0,g=It.z0,v=[[108,4,-630],[112,4,-560],[121,4,-538],[133,4,-496],[146,4,-470],[157,4,-446],[166,4,-424],[171,4,-408]],p=(()=>{let[_,,w]=ei,[T,,A]=mr[0],[C,,I]=mr[1],P=Math.hypot(T-_,A-w),D=(z,W)=>[z,Math.max(.15,dr(z,W,!0)),W],U=[];for(let z of[.2,.75,1.15,1.6,2.2,3,4.2,5.6,7.2,9,11,13])U.push(D(_+(T-_)*z/P,w+(A-w)*z/P));P>15.5&&U.push(D(T,A));let O=Math.hypot(C-T,I-A);for(let z of[3,5.5])U.push(D(T+(C-T)*z/O,A+(I-A)*z/O));return U})(),y=[...p,...mr.slice(1),[104.6,1,g-.08],[104.8,3,g-.05],[105.2,4,g+.8],...v,[172,4.2,m-.6],[172.5,6,m-.06],[173.2,16,m-.06],[172.2,28,m-.06],[173,40,m-.06],[173.4,F.floor+.8,m-.06]].map(_=>new M(..._)),E=new xn(y,!1,"centripetal"),x=(_,w)=>{let T=ar.clamp((_.z-(m-1.5))/1.5,0,1)*ar.clamp((_.y-4)/.8+.3,0,1),A=ar.clamp(1-Math.abs(_.z-g)/.8,0,1)*ar.clamp((_.y-.25)/.5,0,1)*ar.clamp((4.1-_.y)/.4,0,1),C=Math.max(T,A);return w.set(0,1-C,-C).normalize()};this.colony=new hM({scale:1.6,count:Math.floor(280*Math.max(.55,e.density)),trail:{curve:E,normalAt:x,surface:(_,w)=>{let T=dr(_.x,_.z);if(T===null)return!1;let A=.12,C=dr(_.x+A,_.z,!0),I=dr(_.x-A,_.z,!0),P=dr(_.x,_.z+A,!0),D=dr(_.x,_.z-A,!0);return _.y=Math.max(.1,T),w.set(-(C-I)/(2*A),1,-(P-D)/(2*A)).normalize(),!0}},shadows:e.shadows&&!e.low,detail:e.low?.6:e.mobile?.5:1,scouts:10,nest:{length:26,count:e.low?14:30},scoutArea:{x:120,z:-520,w:50,d:60,y:It.top}}),t.add(this.colony.group),this._antShadows=this.colony.bodies.castShadow;let b=v.map(_=>new M(..._).setY(It.top+.01)),R=new xn(b,!1,"centripetal"),S=new Ee({color:723208,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.cracks=new wt,t.add(this.cracks),this.cracks.add(new ne(Bp(R,.22,400,h),S));for(let _=0;_<7;_++){let w=R.getPointAt(.08+h()*.84),T=new xn([w,w.clone().add(new M((h()-.5)*6,0,(h()-.5)*6)),w.clone().add(new M((h()-.5)*16,0,(h()-.5)*16))]);this.cracks.add(new ne(Bp(T,.08,60,h),S))}await a("Ants"),this.motes=[new Ea({count:Math.floor(160*e.density),box:[60,30,60],center:[c[0]-10,18,c[2]],color:15260876,size:.05,opacity:.35,drift:.4}),new Ea({count:Math.floor(160*e.density),box:[120,60,120],center:[Pn.pos[0],Pn.pos[1]-40,Pn.pos[2]-40],color:16763296,size:.12,opacity:.35,drift:.8}),new Ea({count:Math.floor(260*e.density),box:[400,120,400],center:[-150,60,-1e3],color:16767146,size:.35,opacity:.3,drift:1.5}),new Ea({count:28,box:[220,110,420],center:[-860,75,-230],color:14086778,size:1.5,opacity:.75,drift:.7,seed:5}),new Ea({count:Math.floor(90*Math.max(.6,e.density)),box:[3400,140,1700],center:[100,80,1350],color:14086778,size:3.2,opacity:.75,drift:1.6,seed:8})];for(let _ of this.motes)t.add(_.points);if(await this.bake,ow()){this.bakeStrength={world:{value:1},bugs:{value:.7}};let _=new Set(this.grounds.grass.map(w=>w.mesh));this.bakedMaterials=ap([this.house.group,this.grounds.group,this.nest,this.bucket.group,this.cracks],this.bakeStrength.world,{vertex:w=>_.has(w)})+ap([this.tick.group,this.spider.group,this.spider.limbRoot,this.wasp.group,...this.colony3.members.map(w=>w.w.group),this.hero.group,...this.swarm.map(w=>w.mq.group),this.colony.group],this.bakeStrength.bugs,{vertex:()=>!0});for(let w of this.contacts.children)w.userData.keep||(w.visible=!1)}this.windows=[],t.traverse(_=>{for(let w of Array.isArray(_.material)?_.material:_.material?[_.material]:[])w.isShaderMaterial&&w.uniforms?.lit&&w.uniforms?.dusk&&(this.windows.some(T=>T.m===w)||this.windows.push({m:w,lit:w.uniforms.lit.value>.5}))}),this.bulbBase=this.grounds.bulbMat.color.clone(),this.nbBase=this.grounds.nbWin.color.clone(),this.fireflies=[this.motes[3],this.motes[4]],this.air=new Aw(this,e),this.life=b_(this),this.settle(),this.ready=!0,await a("Done")}settle(){let{house:n,grounds:e,delta:t,bucket:i,nest:r,contacts:s,cracks:a,key:o}=this,l=new Set([n,e].flatMap(c=>Object.values(c)));for(let c of[n.group,e.group]){let h=[];c.traverse(u=>{u.isInstancedMesh&&!l.has(u)&&h.push(u)});for(let u of h){let d=yM(u),f=e.grass.findIndex(m=>m.mesh===u);f>=0&&e.grass.splice(f,1,...d.map(m=>({...e.grass[f],mesh:m})))}}this.scene.traverse(c=>{for(let h of[].concat(c.material||[]))h.transparent&&h.side===Rt&&(h.forceSinglePass=!0)}),this.engine.unseen=new EM([n.group,e.group,t.group,i.group,r,s,a],o)}sees(n,e,t,i){let r=this._ball||(this._ball=new Fn),s=this.camera;return r.center.set(n,e,t),r.radius=i,i*s.projectionMatrix.elements[5]*this.engine.height>16*s.position.distanceTo(r.center)&&this._view.intersectsSphere(r)}waspAnchor(n,e){let t=Pn.pos,i=t[1]-4,r=se(.17,.225,n),s=se(.33,.41,n),a=-2.6+2.1*se(.215,.33,n),o=7.5,l=[t[0]-30,t[1]-50,t[2]-140],c=[t[0]+o*Math.cos(a),i-2.5+Math.sin(n*90)*.8,t[2]+o*Math.sin(a)],h=[t[0]+120,t[1]-140,t[2]-420];for(let u=0;u<3;u++)e.setComponent(u,l[u]+(c[u]-l[u])*r+(h[u]-c[u])*s);return e}setShift(n,e){(n!==this.shift.x||e!==this.shift.y)&&(this.shift.x=n,this.shift.y=e,this._shiftDirty=!0)}update(n,e,t,i,r=1){let s=this.engine;this._dt=n;let a=this.camera,o=this.path.sample(t,this.sample),l=o.params;{let D=_d(l.pull??1,s.width/s.height);if(D!==1){for(let z=0;z<3;z++)o.pos[z]=o.look[z]+(o.pos[z]-o.look[z])*D;o.r*=D}let U=l.tilt?(_d(2,s.width/s.height)-1)*l.tilt:0;if(U){let z=o.look[0]-o.pos[0],W=o.look[1]-o.pos[1],J=o.look[2]-o.pos[2],ee=Math.hypot(z,J),fe=Math.atan2(W,ee)+U*Math.PI/180,ve=Math.hypot(z,W,J);o.look[1]=o.pos[1]+Math.sin(fe)*ve;let K=Math.cos(fe)*ve/(ee||1);o.look[0]=o.pos[0]+z*K,o.look[2]=o.pos[2]+J*K}let O=l.pan?(_d(2,s.width/s.height)-1)*l.pan:0;if(O){let z=-O*Math.PI/180,W=o.look[0]-o.pos[0],J=o.look[2]-o.pos[2];o.look[0]=o.pos[0]+W*Math.cos(z)+J*Math.sin(z),o.look[2]=o.pos[2]-W*Math.sin(z)+J*Math.cos(z)}}this.pointer.x=_n(this.pointer.x,i.x*r,3,n),this.pointer.y=_n(this.pointer.y,i.y*r,3,n);let c=Bn(t,.03,.065,.086,.106),h=this._track||(this._track=new M);if(this.spider){let D=Gt.anchor,U=s.width<s.height,O=U?1:.8,z=U?3:1.6,W=(this.spider.position.x-D[0])*O,J=(this.spider.position.z-D[2])*O;h.x=_n(h.x,W,z,n),h.z=_n(h.z,J,z,n)}let u=this._look.fromArray(o.look);u.x+=h.x*c,u.z+=h.z*c;let d=this.inspect;d.amt=_n(d.amt,d.id?1:0,2.2,n),d.amt>.001&&(d.id&&this.bugPosition(d.id,t,d.p),u.lerp(d.p,.55*d.amt)),a.position.fromArray(o.pos),a.position.x+=h.x*c,a.position.z+=h.z*c,a.up.set(0,1,0),a.lookAt(u),a.updateMatrix(),this._r.setFromMatrixColumn(a.matrix,0),this._u.setFromMatrixColumn(a.matrix,1),Ma.aim(a,u,o.r,n,i,r,this._r,this._u,s.quality.mobile,d.amt);let f=Math.min(40,Math.max(.18,o.r*.035)),m=Math.min(.3,this.shift.x*(l.shift??1))*(1-d.amt)+d.sx*d.amt,g=this.shift.y*(1-d.amt)+d.sy*d.amt,v=xM(o.fov,s.width/s.height)*(1-.14*d.amt);if(Math.abs(a.fov-v)>1e-4||Math.abs(a.near-f)>1e-4||this._shiftDirty||Math.abs(m-(this._shx??-1))>1e-4||Math.abs(g-(this._shy??-1))>1e-4){a.fov=v,a.near=f,a.far=16e4;let D=s.width,U=s.height;this._shx=m,this._shy=g,m||g?a.setViewOffset(D,U,-m*D,g*U,D,U):a.clearViewOffset(),a.updateProjectionMatrix(),this._shiftDirty=!1}a.updateMatrixWorld(),(this._view||(this._view=new Di)).setFromProjectionMatrix((this._pv||(this._pv=new Ge)).multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),em.value.set(Math.round(a.position.x/110)*110,Math.round(a.position.z/110)*110);let p=o.r;c>0&&this.spider&&(p+=(a.position.distanceTo(this.spider.group.getWorldPosition(this._v2))-p)*c),d.amt>.001&&(p+=(a.position.distanceTo(d.p)-p)*d.amt),s.dof.focus=Math.max(p*.3,p-Ma.pull*o.r*l.aperture),s.ao.radius=Math.min(60,Math.max(.6,o.r*.06)),this._moving=_n(this._moving??0,this.moving?1:0,this.moving?6:1.6,n),s.dof.range=Math.max(.05,o.r*l.aperture*(1+1.4*this._moving)*Ma.rangeMul),s.dof.maxBlur=s.quality.mobile?4:6.5,this._f.setFromMatrixColumn(a.matrixWorld,2),this._r.setFromMatrixColumn(a.matrixWorld,0);let y=this._v.set(0,0,0).addScaledVector(this._r,-.6).add(this._v2.set(0,l.keyY??.85,0)).addScaledVector(this._f,.45).normalize(),E=o.r*2.4;this.key.position.copy(u).addScaledVector(y,E),this.key.target.position.copy(u),this.key.target.updateMatrixWorld(),ba.keyDir.value.subVectors(this.key.position,u).normalize(),ba.glowDir.value.copy(this.glow.position).sub(this.glow.target.position).normalize(),ba.viewH.value=this.engine.height*this.engine.pixelRatio,this.key.intensity=3.6*l.key;let x=yp(l.tod??1,this.light);this.applyTimeOfDay(x,a);let b=this.bakedMaterials&&hr.bakeOn.value>.5?l.amb??1:1;this.hemi.intensity=x.hemiI*b,this.scene.environmentIntensity=x.envI*b,s.renderer.toneMappingExposure=l.exposure*x.exposure*(1+.5*(b-1))*(window.__tmExposure||s.exposureScale||1);let R=this.key.shadow.camera;R.near=E*.4,R.far=E*3.5,this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=o.r*.004,Co.strength.value=l.rim,Co.power.value=3.2;let S=Math.min(n,1/20)*(r?1:.15),_=e,w=(D,U)=>{D.visible!==U&&(D.visible=U)},T=Bn(t,.9,.93,.2,.24)>0;w(this.spider.group,T),w(this.spider.limbRoot,T),w(this.wasp.group,Bn(t,.14,.16,.42,.44)>0),this.colony3.setVisible(Bn(t,.14,.16,.36,.38)>0);let A=Bn(t,.33,.35,.6,.62)>0;w(this.hero.group,A);for(let D of this.swarm)w(D.mq.group,A);let C=Bn(t,.36,.38,.52,.54)>0;if(w(this.tick.group,C),C&&this.tick.update(_),w(this.colony.group,Bn(t,.55,.57,.76,.78)>0),this.engine.quality.mobile&&this._antShadows){let D=o.r<150&&t>.6&&t<.7;D!==this.colony.bodies.castShadow&&(this.colony.bodies.castShadow=this.colony.legs.castShadow=D)}if(T&&(c>0||this.sees(Gt.anchor[0],Gt.slab.top,Gt.anchor[2],24))){let D=r&&this._pointerActive?this.pointerOn(Gt.slab.top):null;this.spider.update(S,_,D,1)}if(Bn(t,.14,.16,.42,.44)>0){this.waspAnchor(t,this.waspHome),this.wasp.home.copy(this.waspHome),e-(this._waspSeen??-10)>.5&&(this.wasp.prevHome?.copy(this.waspHome),this.wasp.homeVel?.set(0,0,0)),this._waspSeen=e;let D=null;if(r&&this._pointerActive){this.ray.setFromCamera(this._pnd||this.pointer,a);let U=a.position.distanceTo(this.wasp.position);D=this._att.copy(this.ray.ray.direction).multiplyScalar(U).add(this.ray.ray.origin)}this.wasp.update(S,_,D,1),Bn(t,.14,.16,.36,.38)>0&&this.sees(...Pn.pos,60)&&this.colony3.update(S,_,r?1:.15)}if(r&&this.grounds.cellar&&Bn(t,.1,.115,.175,.2)>0&&A_(this.grounds.cellar,_),Bn(t,.33,.35,.6,.62)>0){let D=t;t>.44&&t<.5?(!this.moving&&t>.452&&t<.466?(this._mqIdle=(this._mqIdle||0)+S,this._mqIdle>.7&&(this._mqV=Math.min(.017,(this._mqV||0)+.011*S),this._mqA=Math.min(.497,Math.max(this._mqA||t,t)+this._mqV*S))):this._mqIdle=0,this._mqA>t&&(D=t+(this._mqA-t)*se(.44,.452,t))):(this._mqA=0,this._mqV=0,this._mqIdle=0);let U=_a(D,this._mq||(this._mq=[0,0,0])),O=se(.524,.536,t),z=se(.512,.533,t),W=1-z*.9;this.hero.group.position.set(U[0]+(kt(_*.8,3)*.5+this.pointer.x*.5)*W,U[1]+(kt(_*1.1,4)*.35+Math.sin(_*2.4)*.08+this.pointer.y*.3)*W,U[2]+kt(_*.7,5)*.5*W),O>0&&this.hero.group.position.lerp(this.landing.pos,O),this.hero.update(S,_,1,O,this.landQuat),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),this.bucket.update(_,a);for(let J of this.swarm)J.mq.group.position.set(J.base.x+kt(_*.35+J.seed,40+J.seed)*J.amp,J.base.y+kt(_*.45+J.seed,50+J.seed)*J.amp*.4,J.base.z+kt(_*.3+J.seed,60+J.seed)*J.amp),J.mq.update(S,_+J.seed,1)}if(Bn(t,.55,.57,.76,.78)>0){let D=r&&this._pointerActive?this.pointerOn(It.top):null;this.colony.update(S,_,D,1)}for(let D of this.grounds.grass)D.uniforms.time.value=_;this.sky.material.uniforms.time.value=_,this.air.update(n*r,x);for(let D of this.motes)D.update(_,s.pixelRatio);this.delta.update(t,_),this.life.update(_,n,x,r);let I=l.trace,P={foundation:[0,.45],openings:[.25,.7],eaves:[.45,.85],utility:[.6,1]};for(let[D,U]of Object.entries(this.house.traces)){let[O,z]=P[D],W=se(O,z,I)*1.05,J=this.hoverGroup===D?1:0;for(let ee of U){let fe=ee.material.uniforms;fe.reveal.value=W,fe.time.value=_,fe.hover.value+=(J-fe.hover.value)*Math.min(1,n*6),ee.visible=W>.001}}this.house.band.material.uniforms.reveal.value=se(.1,.6,I),this.house.band.visible=I>.01}applyTimeOfDay(n,e){let t=this.engine,i=this.sky.material.uniforms;i.sunDir.value.copy(n.sunDir),i.tod.value=n.tod,i.stars.value=n.stars;let r=this.skyEnv.last;((this._envAge??1)>.35||Math.abs(n.tod-r)>.25)&&(this.scene.environment=this.skyEnv.update(n.tod,{step:.03})),this._envAge=this.skyEnv.last!==r?0:(this._envAge??1)+(this._dt??.016),this.hemi.color.copy(n.hemiSky),this.hemi.groundColor.copy(n.hemiGround),this.glow.color.copy(n.sunCol),this.glow.intensity=n.sunI,this.glow.position.copy(n.sunDir).multiplyScalar(5e3),this.scene.fog.color.copy(n.fogCol),In.sun.x=n.sunDir.x,In.sun.y=n.sunDir.y,In.sun.z=n.sunDir.z,In.sunCol.x=n.hazeSunCol.r,In.sunCol.y=n.hazeSunCol.g,In.sunCol.z=n.hazeSunCol.b,In.params.x=n.hazeDensity,In.params.y=n.hazeFalloff,In.params.z=n.hazeLobe,In.params.w=1,this.key.color.copy(n.keyCol);let s=n.lights;for(let h of this.practicals)h.l.intensity=h.base*s;for(let h of this.windows){let u=h.m.uniforms;u.lit.value=h.lit?.06+.94*s:.06,u.dusk.value=1+(1-s)*2.2}this.grounds.bulbMat.color.copy(this.bulbBase).multiplyScalar(.06+.94*s).add(this._glass||(this._glass=new he(.28,.27,.25))),this.grounds.nbWin.color.copy(this.nbBase).multiplyScalar(.05+.95*s),this.grounds.streetLamp.value=se(.85,.955,n.tod);for(let h of this.fireflies||[])h.uniforms.opacity.value=.75*Math.max(0,(n.tod-.7)/.3);let a=this._sunW||(this._sunW=new M),o=this._v.setFromMatrixColumn(e.matrixWorld,2).negate(),l=o.dot(n.sunDir);a.copy(n.sunDir).multiplyScalar(2e4).add(e.position).project(e);let c=Math.min(1,Math.max(0,(l-.15)/.45));t.shafts.x=a.x*.5+.5,t.shafts.y=a.y*.5+.5,t.shafts.strength=n.shafts*c*c*(3-2*c),this.brightView=n.shafts*se(.62,.9,l)*se(-.4,-.08,o.y),t.shafts.color.copy(n.sunCol).multiplyScalar(.22),t.grade.warm=n.gradeWarm}setPointer(n,e,t){this._pnd=(this._pnd||new re).set(n,e),this._pointerActive=t}pointerOn(n){return this.ray.setFromCamera(this._pnd||this.pointer,this.camera),this._plane.constant=-n,this.ray.ray.intersectPlane(this._plane,this._att)}bugPosition(n,e,t){switch(n){case"wasps":return t.set(Pn.pos[0],Pn.pos[1]-4,Pn.pos[2]);case"larvae":case"ants":return t.copy(this.marks[n].spot)}return this.animalAt(n,0,t)}animalCount(n){return n==="ants"?this.colony.ants.length:n==="wasps"?this.colony3.members.length+1:n==="larvae"?this.bucket.larvae.count:1}animalAt(n,e,t){switch(n){case"recluse":return this.spider.group.getWorldPosition(t),t.y+=.6,t;case"cellar":return t.set(-611,40.5,-338);case"funnel":return t.set(F.x0+11,268.5,-414.3);case"mosquito":return this.hero.group.getWorldPosition(t);case"tick":return this.tick.root.getWorldPosition(t);case"wasps":return t.copy((this.colony3.members[e]?.w??this.wasp).position);case"larvae":return this.bucket.larvae.getMatrixAt(e,this._mk),t.set(0,-.4,0).applyMatrix4(this._mk);case"ants":{let i=this.colony.ants[e];return t.copy(i.pos).addScaledVector(i.up,.085*this.colony.scale)}}return t}markScore(n,e,t,i,r){let s=this.animalAt(n,e,this._v2),a=0;if(n==="ants"&&s.y>F.floor-3)return 1/0;if(n==="wasps"){let u=this.colony3.members[e]?.kind;if(u&&!this.colony3.members[e].w.group.visible)return 1/0;a=u==="walk"?0:u==="land"?1.5:3}let o=s.distanceTo(this.camera.position),l=t>760?i-56:r.bottom-32,c=u=>{u.project(this.camera);let d=(u.x*.5+.5)*t,f=(-u.y*.5+.5)*i;return u.z>1||d<r.left+32||d>r.right-32||f<r.top+8||f>l?1/0:Math.hypot((d*2-r.left-r.right)/(r.right-r.left),(f*2-r.top-r.bottom)/(r.bottom-r.top))},h=this.engine.dof;if(a+=Math.min(1,Math.max(0,Math.abs(o-h.focus)/h.range-.6)),n==="ants"){let u=this.colony.ants[e];u.range&&(a+=.3);let d=this._v3.copy(u.pos).addScaledVector(u.fwd,u.speed*2);a+=Math.min(1.5,c(d))}return a+c(s)}follow(n,e,t,i,r,s){let a=this.marks[n],o=this._v,l=!1;if(a.at>=0){this.animalAt(n,a.at,o),this._v2.copy(o).project(this.camera);let c=(this._v2.x*.5+.5)*t,h=(-this._v2.y*.5+.5)*i;l=this._v2.z<1&&Yp(c,h,r)&&!(n==="ants"&&o.y>F.floor-3),a.shown&&a.glide===1&&o.distanceToSquared(a.spot)>400&&(o.copy(a.spot),l=!1)}if(a.fresh){a.fresh=!1;let c=!1,h=null;for(let u of a.picks)u.i<0||(u.i===a.at?c=u.seen>.3:u.seen>.6&&(!h||u.score<h.score)&&(h=u));a.hidden=c?0:a.hidden+wd,(a.at<0||!l||a.hidden>pM)&&(h?(a.from.copy(a.spot),a.glide=a.shown&&!Ri?0:1,a.rest=a.shown&&Ri?.6:0,a.at=h.i,a.hidden=0,l=!0,this.animalAt(n,a.at,o)):a.at=-1)}a.out=l?0:a.out+e,a.shown=a.at>=0&&(l||a.glide<1||a.shown&&a.out<wd*1.5),a.rest>0&&(a.rest-=e,a.shown=!1),a.shown&&(a.glide<1?(a.glide=Math.min(1,a.glide+e/mM),a.spot.lerpVectors(a.from,o,se(0,1,a.glide))):a.spot.copy(o),o.copy(a.spot).project(this.camera),s.x=(o.x*.5+.5)*t,s.y=(-o.y*.5+.5)*i),s.moving=a.glide<1,s.on=a.shown}shortlist(n,e,t,i){let r=this.marks[n].picks,s=this.marks[n].at,a=this.animalCount(n);for(let c of r)c.i=-1,c.score=1/0;if(a===1)this._v2.copy(this.animalAt(n,0,this._v2)).project(this.camera),this._v2.z<1&&Yp((this._v2.x*.5+.5)*e,(-this._v2.y*.5+.5)*t,i)&&(r[0].i=0,r[0].score=0);else{s>=0&&(r[0].i=s,r[0].score=-1);for(let c=0;c<a;c++){if(c===s)continue;let h=this.markScore(n,c,e,t,i),u=r.length;for(;u>0&&h<r[u-1].score;)u--;if(u===r.length||h===1/0)continue;let d=r.pop();d.i=c,d.score=h,r.splice(u,0,d)}}let o=uM[n],l=Math.tan(this.camera.fov*Math.PI/360)*2;for(let c of r){if(c.i<0)continue;let h=this.animalAt(n,c.i,this._v2),u=-this._v3.copy(h).applyMatrix4(this.camera.matrixWorldInverse).z;h.project(this.camera),c.slot=this.sight.add(h.x*.5+.5,h.y*.5+.5,u-o,o*.3/(l*u))}}projectBugs(n,e,t,i,r,s,a){let o=!1;!this.marks.recluse.live&&!this.marks.cellar.live&&(this._recluseFar=!this.recluseClear(n,e));for(let l in Po){let c=r[l]||(r[l]={x:0,y:0,on:!1,moving:!1}),h=this.marks[l],u=Po[l].some(d=>Math.abs(t-d)<.004);if(u&&Math.abs(t-.112)<.004&&(u=l==="cellar"===this._recluseFar),c.on=!1,h.live=u&&i,u||(h.at=-1),!h.live){h.shown=h.fresh=!1;continue}o=!0,this.follow(l,a,n,e,s,c)}if(this._looked=(this._looked??0)+a,o&&this._looked>=wd&&!this.sight.busy){this._looked=0,this.sight.begin();for(let l in this.marks)this.marks[l].live&&this.shortlist(l,n,e,s);this.sight.ask(()=>{for(let l in this.marks){let c=this.marks[l];for(let h of c.picks)h.seen=h.i>=0&&h.slot>=0?this.sight.shares[h.slot]:0;c.fresh=c.live}})}return r}recluseClear(n,e){let t=this.animalAt("recluse",0,this._v2).distanceTo(this.camera.position);return n>760&&6*e/(2*Math.tan(this.camera.fov*Math.PI/360)*t)>=24}projectHotspots(n,e,t=[]){let i=this._v,r=this._v2;return this.house.hotspots.forEach((s,a)=>{let o=r.subVectors(this.camera.position,s.pos).dot(s.normal)>0;i.copy(s.pos).project(this.camera);let l=t[a]||(t[a]={});l.id=s.id,l.group=s.group,l.x=Math.min(n-24,Math.max(24,(i.x*.5+.5)*n)),l.y=(-i.y*.5+.5)*e,l.visible=o&&i.z<1&&Math.abs(i.x)<.95&&Math.abs(i.y)<.9}),t}},Em=(n,e)=>{let t=an(e-n);return t>.5?t-1:t},_M=class{constructor(){this.target=0,this.current=0,this.velocity=0,this.tween=null,this.locked=!1,this.mode="smooth",this.onDip=null,this.stops=[],this.at=0,this.moveFor=null,this._gate=!1,this.tVel=0,this._tPrev=0,this.lean=0}stopU(n){let e=this.stops.length;return Math.floor(n/e)+this.stops[(n%e+e)%e]}nearestStop(n){let e=this.stops.length,t=Math.floor(n)*e,i=0,r=1/0;for(let s=t-1;s<=t+e;s++){let a=Math.abs(this.stopU(s)-n);a<r&&(r=a,i=s)}return i}goToStop(n,e){let t=this.stopU(n);if(this.at=n,this.mode==="stations"){this.cutTo(t);return}let i=this.tween;if(i?.map&&e===void 0&&Math.sign(t-i.from)===Math.sign(i.to-i.from)&&Math.abs(t-i.from)>Math.abs(i.to-i.from)){let h=this.moveFor(i.from,t),u=h.map,d=this.target,f=0,m=u.length-1,g=u[m]>u[0];for(;m-f>1;){let b=f+m>>1;u[b]<d===g?f=b:m=b}let v=Math.min(1,Math.max(0,(f+(d-u[f])/(u[m]-u[f]||1))/(u.length-1))),p=v;for(let b=0;b<8;b++){let R=3*p*p-2*p*p*p-v,S=6*p-6*p*p;if(Math.abs(S)<1e-6)break;p=Math.min(1,Math.max(0,p-R/S))}let y=Math.abs(this._tweenSpeed()),E=Math.abs((u[Math.min(u.length-1,f+1)]-u[f])*(u.length-1))||1e-9,x=y>1e-6?6*p*(1-p)*E/y:h.dur;this.tween={from:i.from,to:t,t:p,dur:Math.min(Math.max(h.dur,h.need*.85)*1.6,Math.max(h.need*.85,x)),map:u};return}let r=this.target,s=r!==t?this.moveFor(r,t):null,a=Math.max(.25,e??s?.dur??1.1),o=t-r,l=s?this.tVel*Nr.kickTau*(1-Math.exp(-a/Nr.kickTau)):0,c=Nr.kickMax*Math.abs(o);l=Math.max(-c,Math.min(c,l)),this.tween={from:r,to:t,t:0,dur:a,map:s?.map,carry:l,gain:o?1-l/o:1}}_tweenSpeed(){let n=this.tween,e=n.t,t=n.map,i=(3*e*e-2*e*e*e)*(t.length-1),r=Math.min(t.length-2,Math.floor(i));return(t[r+1]-t[r])*(t.length-1)*(6*e*(1-e))/n.dur}reset(n){this.target=this.current=this._tPrev=n,this.velocity=this.tVel=0,this.tween=null,this.at=this.nearestStop(n)}get phase(){return an(this.current)}step(n){this.locked||this.tween&&Math.sign(this.stopU(this.at)-this.current)===n||this.goToStop(this.at+n)}goToPhase(n){let e=this.nearestStop(this.target+Em(this.target,n)),t=this.nearestStop(this.current);Math.abs(e-t)>2?this.onDip(e):this.goToStop(e,Math.max(2.2,Math.min(7,1.8+Math.abs(this.stopU(e)-this.target)*12)))}cutTo(n){this.tween=null,this.target=this.current=this._tPrev=n,this.velocity=this.tVel=0}touchStart(){this._touching=!0,this._drag={px:0,base:this.at,moving:!!this.tween}}touchMove(n){if(this.locked)return;let e=this._drag;if(e.px+=n,e.moving||this.mode==="stations")return;let t=this.viewH||800,i=Math.sign(e.px)||1,r=Math.min(1,Math.abs(e.px)/(t*1.2)),s=1-(1-r)*(1-r);e.dir!==i&&(e.dir=i,e.mv=this.moveFor(this.stopU(e.base),this.stopU(e.base+i))),this.tween=null;let a=e.mv.map,o=Math.min(.35,.45/Math.max(1,e.mv.dur))*s*(a.length-1),l=Math.min(a.length-2,Math.floor(o));this.target=a[l]+(a[l+1]-a[l])*(o-l)}touchEnd(n){let e=this._drag;if(this._touching=!1,this._drag=null,this.locked)return;let t=this.viewH||800,i=Math.abs(e.px)>t*.08?Math.sign(e.px):Math.abs(n)>220&&(e.px===0||Math.sign(n)===Math.sign(e.px))?Math.sign(n):0;i?this.step(i):e.moving||this.goToStop(e.base,.5)}scrollBy(n,e=performance.now()){if(this.locked)return;let t=e-(this._wLast??-1e9),i=Math.abs(n),r=Math.sign(n);t>180||r&&r!==this._wDir?(this._gate=!1,this._wAcc=0):this._gate&&i>12&&i>(this._wMin??0)*2.5&&e-(this._wFired??0)>280&&(this._gate=!1,this._wAcc=0),this._wLast=e,r&&(this._wDir=r),this._wMin=this._gate?Math.min(this._wMin??i,i):i,this._gate||(this._wAcc=(this._wAcc||0)+n,Math.abs(this._wAcc)>=24&&(this._gate=!0,this._wFired=e,this._wMin=i,this.step(Math.sign(this._wAcc))))}update(n){if(n=Math.min(Math.max(n,0),.1),this.tween){let o=this.tween;o.t=Math.min(1,o.t+n/o.dur);let l=o.t,c=-2*l*l*l+3*l*l,h=o.from+(o.to-o.from)*c;if(o.map){let u=o.map,d=c*(u.length-1),f=Math.min(u.length-2,Math.floor(d));h=u[f]+(u[f+1]-u[f])*(d-f),o.carry&&l<1&&(h=o.from+(h-o.from)*o.gain+o.carry*(1-Math.exp(-l*o.dur/Nr.kickTau))/(1-Math.exp(-o.dur/Nr.kickTau)))}this.target=h,o.t>=1&&(this.tween=null)}if(n>0&&(this.tVel+=((this.target-this._tPrev)/n-this.tVel)*(1-Math.exp(-n/.05))),this._tPrev=this.target,this.mode==="stations")return this.current=this.target,this.velocity=0,this.phase;let e=this.target,t=2/(this._touching?.08:.06),i=this.current-e,r=Math.exp(-t*n),s=this.velocity+t*i,a=e+(i+s*n)*r;if(this.velocity=(this.velocity-t*s*n)*r,i!==0&&Math.sign(a-e)!==Math.sign(i)&&(a=e,this.velocity=0),this.current=a,Math.abs(this.current)>1e3){let o=Math.floor(this.current);if(this._tPrev-=o,this.current-=o,this.target-=o,this.tween){let l=this.tween;l.from-=o,l.to-=o,l.map&&(l.map=l.map.map(c=>c-o))}this.at-=o*this.stops.length}return this.phase}attach(n,{isBlocked:e=()=>!1}={}){let t=c=>{if(e(c)||c.ctrlKey)return;c.preventDefault();let h=c.deltaY;c.deltaMode===1?h*=16:c.deltaMode===2&&(h*=window.innerHeight),Math.abs(c.deltaX)>Math.abs(h)*1.5&&(h=c.deltaX),this.scrollBy(h)};window.addEventListener("wheel",t,{passive:!1});let i=0,r=0,s=0,a=!1,o=0;n.addEventListener("pointerdown",c=>{c.pointerType==="mouse"||e(c)||(a=!0,o=c.clientX,i=c.clientY,r=performance.now(),s=0,this.touchStart())}),window.addEventListener("pointermove",c=>{if(!a||c.pointerType==="mouse")return;let h=performance.now(),u=(i-c.clientY)*1.6,d=Math.max(1,h-r);s=.75*s+.25*(u/d)*1e3,i=c.clientY,r=h,this.lean=Math.max(-1,Math.min(1,(c.clientX-o)/(window.innerWidth*Nr.touchSpan))),this.touchMove(u)},{passive:!0});let l=()=>{a&&(a=!1,this.lean=0,this.touchEnd(performance.now()-r>80?0:s))};window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),window.addEventListener("keydown",c=>{if(e(c)||c.altKey||c.ctrlKey||c.metaKey)return;let h=c.target&&c.target.tagName||"";if(/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(h)&&(c.key===" "||c.key==="Enter"))return;let u=c.key;u==="ArrowDown"||u==="PageDown"||u===" "&&!c.shiftKey?(c.preventDefault(),this.step(1)):u==="ArrowUp"||u==="PageUp"||u===" "&&c.shiftKey?(c.preventDefault(),this.step(-1)):(u==="Home"||u==="End")&&(c.preventDefault(),this.goToPhase(this.stops.at(u==="End"?-1:0)))})}},ys={recluse:["Brown recluse","Loxosceles reclusa","A shy spider with a venomous bite that can need a doctor. It’s common in and around Northeast Arkansas homes.","Woodpiles, stored boxes, closets, garages: the dry, undisturbed gaps behind things nobody moves.","Our general pest service treats the foundation, the edges and the hiding places around the house. If they turn up between visits, we come back at no charge.","General pest (spiders, ants and more)"],cellar:["Cellar spider","Pholcidae · “daddy long-legs”","Harmless to people, but their loose, tangled webs pile up fast. Lots of webbing usually means lots of insects for them to eat.","Where the woodpile meets the siding, the corners of eaves, garages, sheds and crawl spaces.","We sweep webs from the eaves and corners and treat the edges where they build, as part of general pest service.","General pest (spiders, ants and more)"],funnel:["Funnel weaver","Agelenidae · barn funnel weaver","A fast spider that builds a flat sheet of web with a funnel to hide in. Not dangerous, but a sign of a busy perimeter.","Pockets where the trim meets the soffit, window corners, shrubs and stacked wood.","We sweep the eave line and treat the corners where they settle, as part of general pest service.","General pest (spiders, ants and more)"],wasps:["Paper wasps","Polistes","They sting to defend the nest, and a nest started under an eave or by a door keeps growing all summer.","Under eaves and soffits, porch ceilings, gutters, shutters, grill covers and play sets.","Wasps are part of general pest service: we knock down and treat nests on every visit, and come back free if they rebuild.","General pest (spiders, ants and more)"],mosquito:["Asian tiger mosquito","Aedes albopictus","Bites in the daytime and the evening, not just at dusk, and can breed in a bottle cap of water.","Shady shrubs and under decks by day. It breeds in anything that holds water: buckets, tires, clogged gutters, plant saucers.","We don’t offer mosquito treatment. The biggest fix is free: tip out anything holding water at least once a week, and keep gutters flowing.","Not sure"],larvae:["Mosquito larvae","“wrigglers”","One bucket of rainwater can raise a new crop of mosquitoes in about a week of summer heat.","Buckets, tarps, toys, birdbaths, tire swings, plant saucers: any water that sits.","Dump it and scrub the sides. The eggs stick to the wall just above the waterline and can wait out dry spells for months.","Not sure"],tick:["Lone star tick","Amblyomma americanum","Can carry ehrlichiosis, and its bite is linked to alpha-gal syndrome, an allergy to red meat.","Tall grass, brush and leaf litter at the edges of the yard, along tree lines and fences.","Our exterior-only tick and flea yard treatment works the edges, the shade and the tall grass where they wait for a host.","Tick and flea yard treatment"],ants:["Ants","Formicidae","One scout that finds food inside lays a trail, and the trail brings the rest in by the thousands.","Cracks in the patio and foundation, under siding, along the slab edge and in mulch beds.","General pest service treats the foundation line and the ways in, so the trail stops at the wall.","General pest (spiders, ants and more)"]},ci=Object.keys(ys),wm="asp-fieldguide";function MM(){try{return new Set(JSON.parse(localStorage.getItem(wm)||"[]").filter(n=>ys[n]))}catch{return new Set}}function bM(n){try{localStorage.setItem(wm,JSON.stringify([...n]))}catch{}}var Zd="mouse";document.addEventListener("pointerdown",n=>Zd=n.pointerType||"mouse",{capture:!0,passive:!0});function TM({open:n}){let e=nt("#glints"),t=nt("#fieldCount"),i=MM(),r={};for(let c of ci){let h=document.createElement("button");h.type="button",h.className="glint",h.dataset.bug=c,h.tabIndex=-1,h.setAttribute("aria-hidden","true"),h.innerHTML=`<span class="glint-lead" aria-hidden="true"></span><span class="glint-ring" aria-hidden="true"><i></i></span><span class="glint-tag" aria-hidden="true"><span class="glint-q">What’s this?</span><span class="glint-name">${ys[c][0]}</span></span><span class="sr">Identify: ${ys[c][0]}</span>`,h.addEventListener("pointerenter",u=>{u.pointerType==="mouse"&&kc("bug",c,h.querySelector(".glint-tag"),h,o(c))}),h.addEventListener("pointerleave",u=>{u.pointerType==="mouse"&&No(h)}),h.addEventListener("focus",()=>{document.documentElement.classList.contains("kbd")&&kc("bug",c,h.querySelector(".glint-tag"),h,o(c))}),h.addEventListener("blur",()=>No(h)),h.addEventListener("animationend",u=>{u.animationName==="glintPing"&&h.classList.remove("ping")}),h.addEventListener("click",u=>{u.detail>0&&Zd==="mouse"||(Es(),l(c))}),e.appendChild(h),r[c]=h}let s={};for(let c of ci){let h=Vo[Cm(Po[c][Po[c].length-1])],u=h.querySelector(".pips");u||(u=document.createElement("span"),u.className="pips",u.setAttribute("aria-hidden","true"),h.appendChild(u)),s[c]=u.appendChild(document.createElement("i"))}let a=()=>{t.querySelector("b").textContent=String(i.size),t.setAttribute("aria-label",`Pests found: ${i.size} of ${ci.length}. Tap the tag on a creature to identify it.`),t.classList.toggle("done",i.size===ci.length),t.hidden=!1;for(let c of ci)r[c].classList.toggle("found",i.has(c)),s[c].classList.toggle("got",i.has(c))};a();function o(c){let h=!i.has(c);return i.add(c),bM(i),a(),h&&(r[c].classList.add("ping"),t.classList.remove("tick"),t.offsetWidth,t.classList.add("tick"),Am(3200)),h&&i.size===ci.length}function l(c){let h=o(c);n(c,{all:h||i.size===ci.length})}return t.addEventListener("click",()=>n(null,{all:i.size===ci.length,list:!0})),{found:i,update(c,h,u){let d=1-Math.exp(-c*9),f=null;for(let m of ci){let g=r[m],v=h[m],p=!!(v&&v.on);if(p!==g._on&&(g._on=p,g.classList.toggle("on",p),g.tabIndex=p?0:-1,g.setAttribute("aria-hidden",String(!p)),!p&&Wi===g&&Es()),!p){g._seen=!1;continue}let y=!g._seen;y&&(g._seen=!0,g._sure=0,g._side=0),g._x=v.x,g._y=v.y,g._sure=v.moving?0:g._sure+c,g._sure>.3!=!!g._lock&&g.classList.toggle("lock",g._lock=g._sure>.3);let E=g._tagSize||(g._tagSize=[g.querySelector(".glint-tag").offsetWidth||120,32]),x=E[0]/2+8,b=E[1]/2+8,R=(u.left+u.right)/2-g._x;(!g._side||R*g._side<-48)&&(g._side=R>0?1:-1);let S=P=>Math.min(Math.max(g._x+P*(56+E[0]/2),u.left+x),Math.max(u.left+x,u.right-x)),_=S(g._side),w=Math.min(Math.max(g._y-64+((u.top+u.bottom)/2-g._y)*.25,u.top+b),Math.max(u.top+b,u.bottom-b));f&&g._side===f._side&&Math.abs(w-f._ty)<96&&(_=S(g._side=-g._side)),f&&Math.abs(_-f._x)<x+28&&Math.abs(w-f._y)<52&&(w=f._y+52),f=g,y?(g._tx=_,g._ty=w):Wi!==g&&(g._tx+=(_-g._tx)*d,g._ty+=(w-g._ty)*d);let T=g._tx-g._x,A=g._ty-g._y,C=Math.hypot(T,A),I=Math.max(0,C-Math.min(E[0]/2,Math.abs(T)>1?E[0]/2*(C/Math.abs(T)):1e3,Math.abs(A)>1?E[1]/2*(C/Math.abs(A)):1e3)-26);g.style.transform=`translate3d(${g._x.toFixed(1)}px, ${g._y.toFixed(1)}px, 0)`,g.style.setProperty("--tx",`${T.toFixed(1)}px`),g.style.setProperty("--ty",`${A.toFixed(1)}px`),g.style.setProperty("--lead",`${I.toFixed(1)}px`),g.style.setProperty("--ang",`${Math.atan2(A,T).toFixed(4)}rad`)}},refreshSizes(){for(let c of ci)r[c]._tagSize=null}}}var Ft=null,Wi=null,Uc=null,zo=0,Pd="";function SM(n,e,t){let i=Ft,r=i.querySelector(".peek-body");r.textContent="";let s=(a,o,l)=>{let c=document.createElement(a);o&&(c.className=o),c.textContent=l,r.appendChild(c)};if(n==="bug"){let[a,o,l,c,h]=ys[e];i.querySelector(".peek-label").textContent=`Field guide · ${Pa?.found?.size??0} of ${ci.length} found`,i.querySelector(".peek-h").textContent=a,i.querySelector(".peek-sci").textContent=o,i.querySelector(".peek-sci").hidden=!1,s("h3","peek-sub","Why it matters"),s("p",null,l),s("h3","peek-sub","Where it hides"),s("p",null,c),s("h3","peek-sub",e==="mosquito"||e==="larvae"?"What helps":"What we do"),s("p",null,h),t&&(s("p","peek-finale-h","You found them all."),s("p","peek-finale","We find them for a living."))}else{let[a,o,l]=Mm[e];i.querySelector(".peek-label").textContent="Where we treat",i.querySelector(".peek-h").textContent=a,i.querySelector(".peek-sci").hidden=!0,s("h3","peek-sub","Why it matters"),s("p",null,o),l&&(s("h3","peek-sub","What we do"),s("p",null,l))}}function kc(n,e,t,i,r=!1){if(Ft||=nt("#peek"),!Ft)return;clearTimeout(zo);let s=n+":"+e;s!==Pd&&(SM(n,e,r),Pd=s),Wi=i,Uc=t,Ft.hidden=!1,Ft._box=null,_m(!0),document.documentElement.classList.add("peek-open"),requestAnimationFrame(()=>Ft.classList.add("on"))}function Es(){if(clearTimeout(zo),!Ft||Ft.hidden)return;let n=Wi;Ft.classList.remove("on"),document.documentElement.classList.remove("peek-open"),Wi=Uc=null,Pd="",Ft.hidden=!0,n&&n.classList.contains("hs")&&Wr(null)}function No(n){n&&n!==Wi||(clearTimeout(zo),zo=setTimeout(()=>{Ft&&(Ft.matches(":hover")||Ft.contains(document.activeElement))||Wi&&(Wi.matches(":hover")||Wi===document.activeElement)||Es()},160))}function _m(n=!1){if(!Ft||Ft.hidden||!Uc)return;let e=Uc.getBoundingClientRect();if(!e.width&&!e.height)return Es();let t=`${Math.round(e.left)},${Math.round(e.top)}`;if(!n&&t===Ft._at)return;Ft._at=t;let i=window.innerWidth,r=window.innerHeight,s=Ft._box||(Ft._box=[Ft.offsetWidth,Ft.offsetHeight]),a=Nc+16,o=16,l=e.right+o,c="right";l+s[0]>i-16&&(l=e.left-o-s[0],c="left"),l<16&&(l=Math.min(Math.max(16,e.left+e.width/2-s[0]/2),i-16-s[0]),c="below");let h=c==="below"?e.bottom+o:e.top+e.height/2-s[1]/2;c==="below"&&h+s[1]>r-16&&(h=e.top-o-s[1]),h=Math.min(Math.max(a,h),Math.max(a,r-16-s[1])),Ft.dataset.side=c,Ft.style.transform=`translate3d(${Math.round(l)}px, ${Math.round(h)}px, 0)`}function RM(n,e,{all:t=!1,found:i=new Set}={}){let r=n.querySelector(".bug-h"),s=n.querySelector(".bug-sci"),a=n.querySelector(".bug-body"),o=n.querySelector(".bug-req");a.textContent="";let l=(h,u,d)=>{let f=document.createElement(h);return u&&(f.className=u),f.textContent=d,a.appendChild(f),f};if(e){let[h,u,d,f,m,g]=ys[e];r.textContent=h,s.textContent=u,s.hidden=!1,l("h3","panel-sub","Why it matters"),l("p",null,d),l("h3","panel-sub","Where it hides"),l("p",null,f),l("h3","panel-sub",e==="mosquito"||e==="larvae"?"What helps":"What we do"),l("p",null,m),o.dataset.service=g}else r.textContent="Field guide",s.hidden=!0,l("p","panel-lede","Everything living around this house can be identified. Look for the “What’s this?” tag when the camera settles on a shot."),o.dataset.service="Not sure";if(t){let h=l("div","bug-finale",""),u=document.createElement("p");u.className="bug-finale-h",u.textContent="You found them all.";let d=document.createElement("p");d.textContent="We find them for a living.",h.append(u,d)}let c=l("ol","bug-list","");for(let h of ci){let u=document.createElement("li");u.className=i.has(h)?"got":"",u.textContent=i.has(h)?ys[h][0]:"Not found yet",h===e&&u.classList.add("here"),c.appendChild(u)}}var nt=(n,e=document)=>e.querySelector(n),Ia=(n,e=document)=>Array.from(e.querySelectorAll(n)),Mm={foundation:["Foundation line","Where crawling pests make first contact with the home. Cracks, expansion joints and the siding seam become highways in.","We treat the foundation and the ground right next to it, so pests hit a barrier before they reach the walls."],door:["Doors","Gaps under thresholds and around frames let pests walk straight inside.","We treat around door frames and thresholds, where foot traffic and light draw pests in."],window:["Windows","Torn screens, gaps around frames and weep holes are common ways in.","We treat window frames and sills from the outside, sealing off a favorite route indoors."],eaves:["Eaves","Soffit vents and fascia gaps, and a favorite place for paper wasps to start a nest.","We sweep the eaves for nests and treat the soffit line where wasps and spiders settle."],utility:["Utility lines","Where pipes, hose bibs and AC line sets pass through the wall, the gaps around them are often left open.","We treat where lines and pipes enter the house, the gaps most often left open."]},Or=!1,Ac=null,Fc=()=>{},xs=()=>Or;function AM({onMotionChange:n,onDrawer:e}={}){Fc=e||Fc,UM(),DM(),LM(),FM(n)}function _o(){document.documentElement.classList.add("no-webgl");let n=nt("#drawer");n.hidden=!1,n.removeAttribute("role"),n.removeAttribute("aria-modal"),Ia(".beat").forEach(e=>e.removeAttribute("inert")),nt("#loader").classList.add("done")}function bm(){let n=nt("#drawer"),e=nt("#drawerBackdrop");if(!Or){Ac=document.activeElement,n.hidden=!1,e.hidden=!1;for(let t of[nt("#top"),nt("#hud"),nt("#hotspots"),nt("#glints"),nt(".site-header"),nt(".skip")])t?.setAttribute("inert","");requestAnimationFrame(()=>{n.classList.add("on"),e.classList.add("on")}),Or=!0,Fc(!0)}}var Kd=()=>{};function CM(n){Kd=n}function PM(n,{all:e=!1,found:t}={}){bm();let i=nt("#bug");RM(i,n,{all:e,found:t}),i.hidden=!1,nt("#drawerBody").scrollTop=0,nt("#drawer").scrollTop=0,HM(n),requestAnimationFrame(()=>i.focus({preventScroll:!0}))}function IM(n){bm();let e=nt("#spot"),[t,i,r]=Mm[n];nt("#bug").hidden=!0,nt("#drawerTitle").textContent="Where we treat",document.documentElement.classList.add("spot-open"),e.querySelector(".panel-h").textContent=t,e.querySelector(".spot-why").textContent=i,e.querySelector(".spot-how").textContent=r||"",e.hidden=!1,nt("#drawerBody").scrollTop=0,Bo(!1),nt("#drawer").classList.add("bug-mode"),nt("#drawerBackdrop").classList.add("bug-mode"),requestAnimationFrame(()=>e.focus({preventScroll:!0}))}function HM(n){nt("#spot").hidden=!0,nt("#drawerTitle").textContent="Field guide",document.documentElement.classList.remove("spot-open"),Bo(!1);let e=n!=null;nt("#drawer").classList.toggle("bug-mode",e),nt("#drawerBackdrop").classList.toggle("bug-mode",e),e||(nt("#bug").hidden=!0),Kd(e?n:null)}function Io(){if(!Or)return;let n=nt("#drawer"),e=nt("#drawerBackdrop");n.classList.remove("on"),e.classList.remove("on");for(let t of[nt("#top"),nt("#hud"),nt("#hotspots"),nt("#glints"),nt(".site-header"),nt(".skip")])t?.removeAttribute("inert");Kd(null),Gr&&Wr(null),document.documentElement.classList.remove("spot-open"),Or=!1,Fc(!1),setTimeout(()=>{Or||(nt("#spot").hidden=!0,Bo(!1))},450),setTimeout(()=>{Or||(n.hidden=!0,e.hidden=!0)},450);try{history.replaceState(null,"",location.pathname+location.search)}catch{}(Ac&&document.contains(Ac)?Ac:null)?.focus({preventScroll:!0})}var Oi=!1;function Jd(){let n=nt("#drawer");return n&&n.classList.contains("bug-mode")&&window.innerWidth<=760&&window.innerHeight>window.innerWidth*.9}function Bo(n){Oi=!!n;let e=nt("#drawer");if(e){if(Oi){nt("#drawerBody").scrollTop=0;let t=e.querySelector(".panel:not([hidden])"),i=t&&([...t.querySelectorAll(".bug-sci, .panel-h")].filter(r=>!r.hidden).pop()||null);e.style.setProperty("--peek-h",`${i?Math.round(i.getBoundingClientRect().bottom-e.getBoundingClientRect().top+24):160}px`)}e.classList.toggle("short",Oi),nt("#drawerBackdrop")?.classList.toggle("short",Oi),Lt?.inspect&&Jd()&&(Lt.inspect.sy=Oi?.12:.3)}}function LM(){let n=nt("#drawer"),e=0,t=0,i=0,r=null,s=()=>{let o=n.querySelector(".panel:not([hidden]) .panel-h");return o?Math.round(o.getBoundingClientRect().bottom-n.getBoundingClientRect().top+16):160};n.addEventListener("pointerdown",o=>{if(!Jd()||o.pointerType==="mouse"||r!==null||o.target.closest("a, button"))return;let l=n.getBoundingClientRect().top,c=n.querySelector(".panel:not([hidden]) .panel-h");o.clientY-l>(c?c.getBoundingClientRect().bottom-l+8:120)||(r=o.pointerId,e=o.clientY,t=performance.now(),i=0,n.setPointerCapture(r),n.classList.add("dragging"))}),n.addEventListener("pointermove",o=>{if(o.pointerId!==r)return;i=o.clientY-e;let l=Oi?n.offsetHeight-s():0,c=Math.max(0,l+i);l+i<0&&(c=(l+i)*.25),n.style.transform=`translateY(${c.toFixed(1)}px)`});let a=o=>{if(o.pointerId!==r)return;r=null,n.classList.remove("dragging"),n.style.transform="";let l=i/Math.max(1,performance.now()-t),c=i>56||l>.6,h=i<-56||l<-.6;!Oi&&c?Bo(!0):Oi&&c?Io():Oi&&h&&Bo(!1)};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a)}function DM(){Ft=nt("#peek"),Ft&&(Ft.addEventListener("pointerenter",()=>clearTimeout(zo)),Ft.addEventListener("pointerleave",()=>No()),document.addEventListener("keydown",n=>{n.key==="Escape"&&Ft&&!Ft.hidden&&Es()}))}function UM(){nt("#drawerClose").addEventListener("click",Io),nt("#drawerBackdrop").addEventListener("click",Io),document.addEventListener("keydown",n=>{n.key==="Tab"&&document.documentElement.classList.add("kbd")},{capture:!0}),document.addEventListener("pointerdown",()=>document.documentElement.classList.remove("kbd"),{capture:!0,passive:!0}),document.addEventListener("keydown",n=>{if(!Or)return;if(n.key==="Escape"){n.preventDefault(),Io();return}if(n.key!=="Tab")return;let e=Ia('#drawer a[href], #drawer button:not([disabled]), #drawer input, #drawer select, #drawer textarea, #drawer [tabindex="0"]').filter(r=>r.offsetParent!==null&&!r.closest("[hidden]"));if(!e.length)return;let t=e[0],i=e[e.length-1];n.shiftKey&&document.activeElement===t?(n.preventDefault(),i.focus()):!n.shiftKey&&document.activeElement===i&&(n.preventDefault(),t.focus())})}function kM(){let n={request:"/request",contact:"/contact",services:"/services",about:"/about",areas:"/#areas"}[(location.hash||"").slice(1)];n&&location.replace(n)}function Tm(){try{let n=localStorage.getItem("asp-reduce-motion");if(n!==null)return n==="1"}catch{}return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function FM(n){let e=nt("#motionToggle"),t=i=>{e.setAttribute("aria-pressed",String(i)),e.textContent=i?"Motion reduced":"Reduce motion",document.documentElement.classList.toggle("calm",i),n?.(i)};t(Tm()),e.addEventListener("click",()=>{let i=e.getAttribute("aria-pressed")!=="true";try{localStorage.setItem("asp-reduce-motion",i?"1":"0")}catch{}t(i)})}var Id=Math.PI*2,zM=nt("#scene"),yc=nt("#loader"),NM=nt("#loaderBar"),Md=nt("#loaderText"),Sm=nt("#scrollHint"),Oo=Ia(".hs"),Ho=nt("#hud"),Vo=Ia("#hud [data-scene]"),Op=nt("#hudPos"),Vp=nt("#hudArc"),BM=nt("#hudTicks"),Ec=nt("#hudCurrent"),OM=Ia("#hud .pr"),VM=nt("#reelFill"),To=nt("#slate"),GM=nt("#hotspots"),WM=dw(),gr=Ia(".beat").map(n=>{let e=Si.findIndex(t=>t[1]===n.dataset.stop);return{el:n,w:WM[e],o:0,on:!1}}),Ri=Tm(),pt=null,Lt=null,qt=null,Br=null,cr={x:0,y:0},Gr=null,Gp=!1,Pa=null,qM={},bd=!1,So=0;document.documentElement.classList.add("js");AM({onMotionChange:n=>{Ri=n,qt&&(qt.mode=n?"stations":"smooth")},onDrawer:n=>{qt&&(qt.locked=n),n&&Sm.classList.add("gone")}});kM();window.matchMedia("(pointer: coarse)").matches&&(nt("#scrollHintText").textContent="Swipe up or down");function XM(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var Rm=!1,Cc=-1;function jd(n){let e=Cc<0||Math.abs(Em(Cc,n))>.03;Cc=n;for(let t of gr){let[i,r,s,a]=t.w,o=Rm?Bn(n,i,r,s,a):0,l=o>(t.on?.4:.6);t.o=o,l!==t.on&&(t.on=l,t.el.classList.toggle("snap",e),t.el.classList.toggle("on",l),t.el.toggleAttribute("inert",!l),l&&To.classList.remove("on"))}}function YM(){let n=[];for(let t of gr){let i=t.el.querySelector(".h2, .tagline-hero");if(!i)continue;i._text??=i.textContent,i.classList.remove("split"),i.textContent="";let r=i._text.split(" ").map((s,a,o)=>{let l=document.createElement("span");return l.textContent=a<o.length-1?s+" ":s,i.appendChild(l)});n.push([t,i,r])}let e=n.map(([,t,i])=>{let r=[],s=null;for(let a of i)a.offsetTop!==s&&(s=a.offsetTop,r.push("")),r[r.length-1]+=a.textContent;return[r,parseFloat(getComputedStyle(t).lineHeight)||0,t.offsetHeight]});n.forEach(([t,i],r)=>{let[s,a,o]=e[r];i.textContent="",i.style.setProperty("--lh",`${a}px`),i.style.setProperty("--bh",`${o}px`),s.forEach((c,h)=>{let u=document.createElement("span");u.className="ln",u.style.setProperty("--i",h),u.textContent=c,i.appendChild(u)}),i.classList.add("split");let l=0;for(let c of t.el.children)if(!c.classList.contains("sr"))if(c===i)for(let h of i.children)h.style.setProperty("--d",`${l++*70}ms`);else c.style.setProperty("--d",`${l++*70}ms`)})}var Wp=0;function Am(n){Ho.classList.add("open"),clearTimeout(Wp),Wp=setTimeout(()=>Ho.classList.remove("open"),n)}var Lo=-1;function Cm(n){let e=0,t=1/0;return ko.forEach((i,r)=>{let s=an(n-i.start);s<t&&(t=s,e=r)}),e}var ps=[],Pm=[],Im=[],qp=-1,Xp=0;function $M(){let n="http://www.w3.org/2000/svg",e=(t,i,r,s)=>{let a=t*Id,o=document.createElementNS(n,"line");return o.setAttribute("x1",(Math.sin(a)*i).toFixed(2)),o.setAttribute("y1",(-Math.cos(a)*i).toFixed(2)),o.setAttribute("x2",(Math.sin(a)*r).toFixed(2)),o.setAttribute("y2",(-Math.cos(a)*r).toFixed(2)),o.setAttribute("class",s),BM.appendChild(o)};for(let t of qt.stops)e(t,20,24,"tick stop");ps=ko.map(t=>an(Br.toScroll(t.start))),Pm=ps.map((t,i)=>an(ps[(i+1)%ps.length]-t)||1),Im=ps.map(t=>e(t,17,27,"tick"))}function Hm(n,e){let t=an(e);if(t===qp)return;qp=t,Op.setAttribute("cx",(Math.sin(t*Id)*22).toFixed(2)),Op.setAttribute("cy",(-Math.cos(t*Id)*22).toFixed(2));let i=Cm(n),r=an(t-ps[i]);if(Vp.setAttribute("stroke-dasharray",`${r.toFixed(4)} 1`),OM[i].style.transform=`scaleX(${Math.min(1,r/Pm[i]).toFixed(3)})`,VM.style.transform=`scaleX(${an(t-qt.stops[0]).toFixed(4)})`,i!==Lo){let s=Lo<0,a=String(i+1).padStart(2,"0");if(Lo=i,Vp.setAttribute("transform",`rotate(${(ps[i]*360-90).toFixed(2)})`),Vo.forEach((o,l)=>o.setAttribute("aria-current",String(l===i))),Im.forEach((o,l)=>o.classList.toggle("on",l===i)),Ec.textContent=`${a} ${ko[i].label}`,s||Am(2e3),s||Ri||(Ec.classList.remove("roll"),Ec.offsetWidth,Ec.classList.add("roll"),gr.some(o=>o.on)))return;To.firstElementChild.textContent=a,To.lastElementChild.textContent=ko[i].label,To.classList.add("on"),clearTimeout(Xp),Xp=setTimeout(()=>To.classList.remove("on"),2400)}}var ds=[],Qd=[],Hd=[];function ZM(n){let e=!xs()&&Bn(n,.79,.805,.905,.92)>.5;e&&Lt.projectHotspots(pt.width,pt.height,ds);let t=[];for(let o of gr)o.o>.3&&o.rects&&t.push(...o.rects);t.push(...Qd),Hd[Lo]&&t.push(Hd[Lo]);let i=null,r=14,s=Oo.map((o,l)=>e&&ds[l]?.visible?{left:ds[l].x-r,right:ds[l].x+r,top:ds[l].y-r,bottom:ds[l].y+r}:null),a=[];Oo.forEach((o,l)=>{let c=ds[l],h=e&&c&&c.visible;if(h){o._off||KM(o);let u=pt.width,d=(R,S)=>_=>_&&R[0]<_.right+S&&R[2]>_.left-S&&R[1]<_.bottom+S&&R[3]>_.top-S,f=(R,S)=>t.some(d(R,S)),m=R=>R[0]<8||R[2]>u-8||f(R,8)||a.some(d(R,4))||s.some((S,_)=>_!==l&&d(R,2)(S)),g=[c.x-r,c.y-r,c.x+r,c.y+r],v=c.x+o._lw>u-24,p=o._tw/2,y=4,E={right:[c.x-r,c.y-r,c.x+o._lw,c.y+r],left:[c.x-o._lw,c.y-r,c.x+r,c.y+r],above:[c.x-p,c.y-r-y-26,c.x+p,c.y+r],below:[c.x-p,c.y-r,c.x+p,c.y+r+y+26]},x="bare";if(f(g,4))h=!1;else if(o._tw){for(let R of v?["left","right","above","below"]:["right","left","above","below"])if(!m(E[R])){x=R;break}}if(h&&x!==o._place&&(o._place=x,o.classList.toggle("flip",x==="left"),o.classList.toggle("bare",x==="bare"),o.classList.toggle("above",x==="above"),o.classList.toggle("below",x==="below")),h&&x!=="bare"){let R=E[x];a.push({left:R[0],top:R[1],right:R[2],bottom:R[3]})}let b=c.y>pt.height*.52;h&&b!==o._up&&(o._up=b,o.classList.toggle("up",b)),h&&i&&o.dataset.id!==Gr&&g[0]<i.right&&g[2]>i.left&&g[1]<i.bottom&&g[3]>i.top&&(h=!1)}if(h!==o._on&&(o._on=h,o.classList.toggle("on",h),o.tabIndex=h?0:-1,o.setAttribute("aria-hidden",String(!h)),!h&&Gr===o.dataset.id&&!xs()&&Wr(null),!h&&Wi===o&&Es()),h){let u=o._place==="left"?(o._w||(o._w=o.offsetWidth))-o._off:o._off;o.style.transform=`translate3d(${(c.x-u).toFixed(1)}px, ${(c.y-o._off).toFixed(1)}px, 0)`}}),!e&&Gr&&!xs()&&Wr(null)}function KM(n){n._off=n.offsetHeight/2||13;let e=n.querySelector(".hs-label"),t=n.classList.contains("bare");t&&n.classList.remove("bare"),n._tw=e?e.offsetWidth:0,n._lw=14+(n._tw?10+n._tw+8:0),t&&n.classList.add("bare"),n._w=0}function Wr(n){n!==Gr&&(Gr=n,Oo.forEach(e=>e.classList.toggle("active",e.dataset.id===n)),GM.classList.toggle("has-active",!!n),Lt&&(Lt.hoverGroup=n?Lt.house.hotspots.find(e=>e.id===n)?.group:null))}var Ld=!!window.matchMedia?.("(hover: none) and (pointer: coarse)").matches;Ld&&document.documentElement.classList.add("touch");document.addEventListener("pointerdown",n=>{n.pointerType!=="mouse"&&!Ld&&(Ld=!0,document.documentElement.classList.add("touch"),Lt&&Pc()),Gr&&n.pointerType!=="mouse"&&!xs()&&!(n.target.closest&&n.target.closest(".hs"))&&Wr(null)},{capture:!0});Oo.forEach(n=>{let e=n.dataset.id;n.addEventListener("pointerenter",t=>{t.pointerType==="mouse"&&(Wr(e),kc("spot",e,n.querySelector(".hs-dot"),n))}),n.addEventListener("pointerleave",t=>{t.pointerType==="mouse"&&No(n)}),n.addEventListener("focus",()=>{document.documentElement.classList.contains("kbd")&&(Wr(e),kc("spot",e,n.querySelector(".hs-dot"),n))}),n.addEventListener("blur",()=>No(n)),n.addEventListener("click",t=>{t.preventDefault(),!(t.detail>0&&Zd==="mouse")&&(Es(),Wr(e),IM(e))})});var fr=0;function JM(n,e){let t=qt.current;qt.update(n);let i=qt.current;fr=an(Br.toFilm(i)),Ma.live=!!pt.raf,Ma.moving=!!qt.tween||Math.abs(qt.velocity)>Nr.still,Ma.touch=qt.lean,Lt.update(n,e,fr,cr,Ri?0:1),jd(fr),Hm(fr,i),ZM(fr),!Gp&&Math.abs(i-So)>.004&&(Gp=!0,Sm.classList.add("gone")),Lt.moving=Math.abs(i-t)>1e-6;{let r=(Lt.brightView||0)>(bd?.12:.25);r!==bd&&(bd=r,document.documentElement.classList.toggle("bright-bg",r))}if(qi&&!Lt.moving&&ab(),!qi&&!Lt.moving&&rb(),pt.adaptHold=(!!qi||!Bi||Bi.length>0)&&!Lt.moving,wa&&tb(n),Pa){let r=QM(),s=!xs()&&Math.abs(i-t)<1e-6&&!document.body.classList.contains("dip");Pa.update(n,Lt.projectBugs(pt.width,pt.height,fr,s,qM,r,n),r)}_m()}var jM={left:0,top:0,right:0,bottom:0},Nc=80;function QM(){let n=pt.width,e=pt.height,t=Nc,i=jM,r=n<=760&&e>n*.9;i.left=24,i.right=n-24,i.top=t+24,i.bottom=e-(r?24:88);for(let s of gr)if(!(!(s.o>.3)||!s.rects))for(let a of s.rects)r?i.bottom=Math.min(i.bottom,a.top-16):a.left<n/2&&(i.left=Math.max(i.left,a.right+32));for(let s of Qd)s.top<t*.6||(r?i.top=Math.max(i.top,Math.min(s.bottom+16,e*.4)):s.left>n/2&&(i.right=Math.min(i.right,s.left-24)));return i.right-i.left<220&&(i.left=24,i.right=n-24),i.bottom-i.top<120&&(i.top=t+24,i.bottom=e-24),i}function Yp(n,e,t){if(n<24||n>pt.width-24||e<Nc+24||e>pt.height-24||pt.width<=760&&e>t.bottom-16)return!1;for(let i of gr)if(!(!(i.o>.3)||!i.rects)){for(let r of i.rects)if(n>r.left-32&&n<r.right+32&&e>r.top-32&&e<r.bottom+32)return!1}return!0}function eb(n){let e=[],t=r=>{r&&r.width>0&&r.height>0&&e.push({left:r.left,right:r.right,top:r.top,bottom:r.bottom})},i=document.createRange();n.el.classList.add("measure");for(let r of n.el.children){if(getComputedStyle(r).display==="none")continue;if(r.querySelector("a, button, li")){for(let a of r.children)t(a.getBoundingClientRect());continue}i.selectNodeContents(r);let s=[...i.getClientRects()].filter(a=>a.width>1);if(!s.length){t(r.getBoundingClientRect());continue}t({left:Math.min(...s.map(a=>a.left)),right:Math.max(...s.map(a=>a.right)),top:Math.min(...s.map(a=>a.top)),bottom:Math.max(...s.map(a=>a.bottom)),width:1,height:1})}return n.el.classList.remove("measure"),e}function Pc(){qt&&(qt.viewH=window.innerHeight),Nc=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"))||80,Pa?.refreshSizes(),Ft&&(Ft._box=null);let n=window.matchMedia("(max-width: 760px) and (orientation: portrait), (max-width: 760px) and (min-height: 541px)").matches;YM();for(let i of gr){i.rects=eb(i);let r=i.el.getBoundingClientRect().left;i.el.style.setProperty("--text-w",`${Math.ceil(i.rects.reduce((s,a)=>Math.max(s,a.right-r),0))}px`)}for(let i of Oo)i._off=0,i._w=0;let e=i=>{let r=i?.getBoundingClientRect();return r&&r.width&&r.height?r:null},t=Vo.map(i=>e(i.querySelector(".n")));Hd=Vo.map(i=>e(i.querySelector(".l"))),Qd=[e(document.querySelector(".site-header .header-inner")),t[0]?{left:t[0].left,right:e(Ho).right,top:t[0].top,bottom:e(Ho).bottom}:e(Ho)].filter(Boolean),n?Lt.setShift(0,.2):Lt.setShift(window.innerWidth<1150?.21:.15,0)}var $p=!1,qi=null,Zp=0,wa=null,wc=0,Td=0,Sd=0;function tb(n){wc+=n,Td++,n>1/40&&Sd++,wc<.5||(wa.textContent=`${Math.round(Td/wc)} fps · slow ${Sd} · res ${pt.pixelRatio.toFixed(2)} · q${pt.degradeLevel} · prep ${qi?qi.length:0} · ${pt.quality.tier}`,wc=0,Td=0,Sd=0)}function Lm(){let n=[];return pt.scene.traverse(e=>{(e.isMesh||e.isPoints||e.isLine)&&e.material&&n.push(e)}),n}var nb=["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","alphaMap","bumpMap"],Bi=null,Kp=null,vs=null,Jp=0,ib=0;function Dm(n,e){let t=Lt.path.sample(an(e),{pos:[0,0,0],look:[0,0,0],params:{}});n.copy(pt.camera),n.position.fromArray(t.pos),n.up.set(0,1,0),n.lookAt(t.look[0],t.look[1],t.look[2]),n.fov=Math.min(75,t.fov*1.7),n.clearViewOffset(),n.updateProjectionMatrix(),n.updateMatrixWorld()}function Um(n){let e=pt.renderer;Dm(Kp||=pt.camera.clone(),n);let t=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;try{if(!vs){let{texture:i,samples:r}=pt.mainTarget;vs=new en(192,120,{type:i.type,samples:r,depthTexture:new ss(192,120)})}e.setRenderTarget(vs),e.render(pt.scene,Kp)}catch{}e.shadowMap.autoUpdate=t,e.setRenderTarget(null)}function rb(){if(!Bi){Bi=[];for(let r=0;r<Si.length;r++){let s=Si[r][0],a=an(Si[(r+1)%Si.length][0]-s);Bi.push(s,an(s+a/3),an(s+2*a/3))}}let n=performance.now();if(!Bi.length){vs&&(vs.depthTexture.dispose(),vs.dispose(),vs=null);return}if(n-Jp<140||document.body.classList.contains("dip"))return;Jp=n;let e=0,t=9,i=ib++%4===3;for(let r=0;r<Bi.length;r++){let s=an(i?fr-Bi[r]:Bi[r]-fr);s<t&&(t=s,e=r)}Um(Bi.splice(e,1)[0])}function sb(n){let e=pt.renderer,t=pt.camera.clone(),i=new Di,r=new Ge,s=Lm(),a=new Set,o=new Set,l=0;for(let c of n){Dm(t,c),i.setFromProjectionMatrix(r.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(let h of s)(!h.frustumCulled||!h.geometry.attributes.position||i.intersectsObject(h))&&a.add(h)}e.setRenderTarget(pt.mainTarget);for(let c of[!0,!1]){for(let h of s){if(a.has(h)!==c)continue;let u=[].concat(h.material).map(d=>d.uuid).join()+!!h.isInstancedMesh+!!h.instanceColor+!!h.isSkinnedMesh+!!h.isPoints+h.receiveShadow;o.has(u)||(o.add(u),e.compile(h,pt.camera,pt.scene))}c&&(l=e.info.programs.length)}return e.setRenderTarget(null),l}function km(n=1/0){let e=pt.renderer.info.programs,t=0;n=Math.min(n,e.length);for(let i=0;i<n;i++)e[i].isReady()&&t++;return t/n}function ab(){let n=performance.now();if(!(n-Zp<70||document.body.classList.contains("dip"))){Zp=n;for(let e=0;e<3&&qi.length;e++)pt.renderer.initTexture(qi.pop());!qi.length&&km()===1&&(qi=null)}}function ob(){let n=new Set;for(let e of Lm())for(let t of[].concat(e.material))for(let i of nb)t[i]?.isTexture&&t[i].image&&n.add(t[i]);return[...n]}function lb(){let n=yc.querySelector(".logo-loader"),e=document.querySelector(".site-header .brand img"),t=n?.getBoundingClientRect(),i=e?.getBoundingClientRect(),r=()=>{Rm=!0,jd(Cc)};if(Ri||!t?.width||!i?.width){yc.classList.add("done"),r();return}let s=i.left+i.width/2-(t.left+t.width/2),a=i.top+i.height/2-(t.top+t.height/2);document.documentElement.classList.add("handoff"),yc.classList.add("leaving"),n.style.transform=`translate(${s}px, ${a}px) scale(${i.width/t.width})`,setTimeout(r,480),setTimeout(()=>{document.documentElement.classList.remove("handoff"),yc.classList.add("done")},1250)}async function cb(){if(!XM()){_o();return}let n=new URLSearchParams(location.search).get("tier");Md.textContent="Tuning for this device",await new Promise(u=>requestAnimationFrame(u));let e=n?null:VE(),t=jp({tier:["high","mid","low"].includes(n)?n:null,gpu:e,careful:!n&&ad.start()});if(e&&GE.test(e.renderer)){_o();return}try{pt=new qE(zM,{quality:t})}catch(u){console.warn("WebGL unavailable, showing the static page.",u),_o();return}document.documentElement.classList.add("film");let i=(u,d)=>{NM.style.transform=`scaleX(${Math.min(1,u).toFixed(3)})`,document.getElementById("loaderPct").textContent=`${Math.round(Math.min(1,u)*100)}%`,d&&(Md.textContent=d)},r=lw();t.tier!=="low"&&await jE({aniso:Math.min(8,pt.renderer.capabilities.getMaxAnisotropy()),onProgress:u=>i(u*.25,"Materials")}),Lt=new wM(pt),Lt.bake=r;try{await Lt.build((u,d)=>i(.25+u*.5,d==="Done"?"Lighting":d))}catch(u){console.error(u),_o();return}let s=gr.map(u=>[u.w[0],u.w[3],uc.hold]);Br=new _w(Lt.path,{holds:s,floor:uc.floor,blur:uc.blur,regions:uc.regions,plateaus:gr.map(u=>[u.w[1],u.w[2]])}),qt=new _M,qt.stops=Si.map(([u])=>an(Br.toScroll(u))),qt.moveFor=Mw(Lt.path,Br,fw),qt.mode=Ri?"stations":"smooth";let a=(()=>{let u=(new URLSearchParams(location.search).get("at")||"").toLowerCase(),d={spiders:"spider",recluse:"spider",wasps:"nest",wasp:"nest",tick:"ticks",fleas:"ticks",mosquito:"bucket",mosquitoes:"bucket",ant:"anthill",ants:"anthill",house:"home"},f=d[u]||u,m=Si.findIndex(g=>g[1]===f);return m>=0?m:Si.findIndex(g=>g[1]==="landing")})();So=qt.stops[a],qt.reset(So);let o=!1;qt.onDip=u=>{o||(o=!0,document.body.classList.add("dip"),setTimeout(()=>{qt.at=u,qt.cutTo(qt.stopU(u)),requestAnimationFrame(()=>requestAnimationFrame(()=>{document.body.classList.remove("dip"),o=!1}))},420))},qt.attach(document.body,{isBlocked:u=>$p||u.target&&u.target.closest&&u.target.closest(".drawer")?!0:(xs()&&Oi&&Jd()&&u.type!=="keydown"&&Io(),xs())}),$M(),Pc(),window.addEventListener("resize",Pc),(()=>{let u=document.getElementById("scene"),d=0,f=screen.orientation?.type??window.orientation,m=()=>{let g=screen.orientation?.type??window.orientation;g!==f&&(f=g,u.classList.add("cut"),clearTimeout(d),d=setTimeout(()=>u.classList.remove("cut"),380))};window.addEventListener("orientationchange",m),window.addEventListener("resize",m)})(),document.fonts?.ready.then(Pc),window.addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(Gr||(cr.x=u.clientX/window.innerWidth*2-1,cr.y=-(u.clientY/window.innerHeight*2-1),Lt.setPointer(cr.x,cr.y,!0)))},{passive:!0}),document.addEventListener("pointerleave",()=>{cr.x=cr.y=0,Lt.setPointer(0,0,!1)}),Pa=TM({open:(u,d)=>PM(u,{...d,found:Pa.found})}),CM(u=>{let d=Lt.inspect;if(d.id=u,document.documentElement.classList.toggle("bug-open",!!u),!u)return;let f=window.innerWidth,m=f<=760&&window.innerHeight>f*.9;d.sx=m?0:-Math.min(600,f)/2/f,d.sy=m?.3:0}),Vo.forEach((u,d)=>u.addEventListener("click",()=>qt.goToPhase(an(Br.toScroll(ko[d].land))))),i(.78,"Lighting"),await new Promise(u=>requestAnimationFrame(u));let l=an(Br.toFilm(So)),c=()=>new Promise(u=>requestAnimationFrame(u)),h=[0,.016,.032,.046,.06,.073,.112,-.157,-.114].map(u=>an(Si[a][0]+u));Lt.update(1/60,0,l,cr,1);{let u=sb(h),d=performance.now();for(let f=0;f<1&&performance.now()-d<3e4;)f=km(u),i(.78+.14*f,"Lighting"),await new Promise(m=>setTimeout(m,40))}pt.setPixelRatio(pt.lowRatio);for(let u=0;u<2;u++)u?Lt.update(1/60,u/60,l,cr,1):pt.shafts.strength=Math.max(pt.shafts.strength,.5),pt.composer.render(1/60),i(.93,"Getting the first scenes ready"),await c();for(let u=1;u<h.length;u++)Um(h[u]),i(.93+.06*u/h.length),await c();qi=ob(),pt.dof.enabled=!1,pt.composer.render(1/60),pt.dof.enabled=!0,n?pt.setPixelRatio(pt.topRatio):pt.calibrate(),jd(l),Hm(l,So),pt.onLost(()=>{ad.set(ad.care,!0),$p=!0,document.documentElement.classList.remove("film"),_o();let u=document.getElementById("lostNote");u&&(u.hidden=!1)}),new URLSearchParams(location.search).has("stats")&&(wa=document.createElement("div"),wa.setAttribute("aria-hidden","true"),wa.style.cssText="position:fixed;left:8px;bottom:calc(6px + env(safe-area-inset-bottom));z-index:99;font:10px/1 ui-monospace,Menlo,monospace;color:#fff;opacity:.55;pointer-events:none;text-shadow:0 0 3px #000",document.body.appendChild(wa)),pt.onFrame(JM),pt.adaptiveDelay=3,pt.start(),Md.textContent="Ready",requestAnimationFrame(lb),Object.assign(window,{__engine:pt,__world:Lt,__journey:qt,__pacing:Br,__stops:Si,__manual:()=>pt.stop(),__place:(u,d=12,f=1/30)=>{qt.reset(u);for(let m=0;m<d;m++)pt.frame(f);return fr},__ready:!0})}cb();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
