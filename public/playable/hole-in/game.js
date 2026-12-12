(()=>{var cl="170";var ep=0,Hh=1,np=2;var Do=1,ip=2,Fn=3,Sn=0,Re=1,pn=2,ai=0,us=1,oo=2,Vh=3,Gh=4,sp=5,Ci=100,rp=101,op=102,ap=103,cp=104,lp=200,hp=201,up=202,fp=203,Ya=204,$a=205,dp=206,pp=207,mp=208,gp=209,xp=210,_p=211,vp=212,yp=213,bp=214,Za=0,Ka=1,Ja=2,ms=3,ja=4,Qa=5,tc=6,ec=7,nf=0,Mp=1,Sp=2,ci=0,wp=1,Ep=2,Tp=3,ll=4,Ap=5,Rp=6,Cp=7,Wh="attached",Ip="detached",sf=300,gs=301,xs=302,nc=303,ic=304,No=306,wn=1e3,Bn=1001,ar=1002,Fe=1003,hl=1004;var as=1005;var Xe=1006,ir=1007;var Mn=1008;var Vn=1009,rf=1010,of=1011,cr=1012,ul=1013,li=1014,Je=1015,vr=1016,fl=1017,dl=1018,_s=1020,af=35902,cf=1021,lf=1022,qe=1023,hf=1024,uf=1025,fs=1026,vs=1027,pl=1028,Uo=1029,ff=1030,ml=1031;var gl=1033,eo=33776,no=33777,io=33778,so=33779,sc=35840,rc=35841,oc=35842,ac=35843,cc=36196,lc=37492,hc=37496,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,_c=37815,vc=37816,yc=37817,bc=37818,Mc=37819,Sc=37820,wc=37821,ro=36492,Ec=36494,Tc=36495,df=36283,Ac=36284,Rc=36285,Cc=36286,Pp=2200,Lp=2201,Dp=2202,ys=2300,bs=2301,fa=2302,cs=2400,ls=2401,ao=2402,xl=2500,Np=2501,pf=0,ko=1,yr=2,Up=3200,kp=3201;var mf=0,Fp=1,ri="",ae="srgb",Be="srgb-linear",Fo="linear",se="srgb";var yn=7680,gf=7681;var xf=517;var co=519,Op=512,Bp=513,zp=514,_f=515,Hp=516,Vp=517,Gp=518,Wp=519,Ic=35044;var Xh="300 es",zn=2e3,lo=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,sr=Math.PI/180,Ms=180/Math.PI;function gn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[r&255]+De[r>>8&255]+De[r>>16&255]+De[r>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function ke(r,t,e){return Math.max(t,Math.min(e,r))}function _l(r,t){return(r%t+t)%t}function Xp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function qp(r,t,e){return r!==t?(e-r)/(t-r):0}function rr(r,t,e){return(1-e)*r+e*t}function Yp(r,t,e,n){return rr(r,t,1-Math.exp(-e*n))}function $p(r,t=1){return t-Math.abs(_l(r,t*2)-t)}function Zp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Kp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Jp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function jp(r,t){return r+Math.random()*(t-r)}function Qp(r){return r*(.5-Math.random())}function tm(r){r!==void 0&&(qh=r);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(r){return r*sr}function nm(r){return r*Ms}function im(r){return(r&r-1)===0&&r!==0}function sm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function rm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function om(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*u,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*p,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*p,a*l);break;case"ZYZ":r.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Oo={DEG2RAD:sr,RAD2DEG:Ms,generateUUID:gn,clamp:ke,euclideanModulo:_l,mapLinear:Xp,inverseLerp:qp,lerp:rr,damp:Yp,pingpong:$p,smoothstep:Zp,smootherstep:Kp,randInt:Jp,randFloat:jp,randFloatSpread:Qp,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:ie,denormalize:mn},Nt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],y=i[4],v=i[7],T=i[2],E=i[5],R=i[8];return s[0]=o*x+a*_+c*T,s[3]=o*g+a*y+c*E,s[6]=o*m+a*v+c*R,s[1]=l*x+h*_+u*T,s[4]=l*g+h*y+u*E,s[7]=l*m+h*v+u*R,s[2]=d*x+f*_+p*T,s[5]=d*g+f*y+p*E,s[8]=d*m+f*v+p*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},da=new Dt;function vf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function lr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function am(){let r=lr("canvas");return r.style.display="block",r}var Yh={};function er(r){r in Yh||(Yh[r]=!0,console.warn(r))}function cm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function lm(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hm(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(r.r=Hn(r.r),r.g=Hn(r.g),r.b=Hn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ri?Fo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Hn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ds(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var $h=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],Kh=[.3127,.329],Jh=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[Be]:{primaries:$h,whitePoint:Kh,transfer:Fo,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:ae},outputColorSpaceConfig:{drawingBufferColorSpace:ae}},[ae]:{primaries:$h,whitePoint:Kh,transfer:se,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:ae}}});var Yi,Pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=lr("canvas")),Yi.width=t.width,Yi.height=t.height;let n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Hn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},um=0,ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(pa(i[o].image)):s.push(pa(i[o]))}else s=pa(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function pa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fm=0,Se=class r extends Gn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Bn,i=Bn,s=Xe,o=Mn,a=qe,c=Vn,l=r.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=gn(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Se.DEFAULT_IMAGE=null;Se.DEFAULT_MAPPING=sf;Se.DEFAULT_ANISOTROPY=1;var jt=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(f+1)/2,T=(m+1)/2,E=(h+d)/4,R=(u+x)/4,C=(p+g)/4;return y>v&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=R/n):v>T?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=R/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Gn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Se(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends Se{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Se{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ce=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,m*_);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}let v=a*_;if(c=c*g+d*v,l=l*g+f*v,h=h*g+p*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),p=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new I,Qh=new Ce,Oe=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Ar.subVectors(this.max,qs),$i.subVectors(t.a,qs),Zi.subVectors(t.b,qs),Ki.subVectors(t.c,qs),Qn.subVectors(Zi,$i),ti.subVectors(Ki,Zi),yi.subVectors($i,Ki);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-yi.z,yi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,yi.z,0,-yi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-yi.y,yi.x,0];return!ga(e,$i,Zi,Ki,Ar)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,$i,Zi,Ki,Ar))?!1:(Rr.crossVectors(Qn,ti),e=[Rr.x,Rr.y,Rr.z],ga(e,$i,Zi,Ki,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pn=[new I,new I,new I,new I,new I,new I,new I,new I],un=new I,Tr=new Oe,$i=new I,Zi=new I,Ki=new I,Qn=new I,ti=new I,yi=new I,qs=new I,Ar=new I,Rr=new I,bi=new I;function ga(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){bi.fromArray(r,s);let a=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),c=t.dot(bi),l=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dm=new Oe,Ys=new I,xa=new I,Ie=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(xa)),this.expandByPoint(Ys.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new I,_a=new I,Cr=new I,ei=new I,va=new I,Ir=new I,ya=new I,Ss=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_a.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(_a);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=ei.dot(this.direction),c=-ei.dot(Cr),l=ei.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(_a).addScaledVector(Cr,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,s){va.subVectors(e,t),Ir.subVectors(n,t),ya.crossVectors(va,Ir);let o=this.direction.dot(ya),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);let c=a*this.direction.dot(Ir.crossVectors(ei,Ir));if(c<0)return null;let l=a*this.direction.dot(va.cross(ei));if(l<0||c+l>o)return null;let h=-a*ei.dot(ya);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class r{constructor(t,e,n,i,s,o,a,c,l,h,u,d,f,p,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,d,f,p,x,g)}set(t,e,n,i,s,o,a,c,l,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,n){let i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),ni.crossVectors(n,Ze),ni.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),ni.crossVectors(n,Ze)),ni.normalize(),Pr.crossVectors(Ze,ni),i[0]=ni.x,i[4]=Pr.x,i[8]=Ze.x,i[1]=ni.y,i[5]=Pr.y,i[9]=Ze.y,i[2]=ni.z,i[6]=Pr.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],T=n[15],E=i[0],R=i[4],C=i[8],S=i[12],b=i[1],P=i[5],F=i[9],k=i[13],V=i[2],Y=i[6],W=i[10],tt=i[14],H=i[3],st=i[7],ut=i[11],bt=i[15];return s[0]=o*E+a*b+c*V+l*H,s[4]=o*R+a*P+c*Y+l*st,s[8]=o*C+a*F+c*W+l*ut,s[12]=o*S+a*k+c*tt+l*bt,s[1]=h*E+u*b+d*V+f*H,s[5]=h*R+u*P+d*Y+f*st,s[9]=h*C+u*F+d*W+f*ut,s[13]=h*S+u*k+d*tt+f*bt,s[2]=p*E+x*b+g*V+m*H,s[6]=p*R+x*P+g*Y+m*st,s[10]=p*C+x*F+g*W+m*ut,s[14]=p*S+x*k+g*tt+m*bt,s[3]=_*E+y*b+v*V+T*H,s[7]=_*R+y*P+v*Y+T*st,s[11]=_*C+y*F+v*W+T*ut,s[15]=_*S+y*k+v*tt+T*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+x*(+e*c*f-e*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+g*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=u*g*l-x*d*l+x*c*f-a*g*f-u*c*m+a*d*m,y=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,v=h*x*l-p*u*l+p*a*f-o*x*f-h*a*m+o*u*m,T=p*u*c-h*x*c-p*a*d+o*x*d+h*a*g-o*u*g,E=e*_+n*y+i*v+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=_*R,t[1]=(x*d*s-u*g*s-x*i*f+n*g*f+u*i*m-n*d*m)*R,t[2]=(a*g*s-x*c*s+x*i*l-n*g*l-a*i*m+n*c*m)*R,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*R,t[4]=y*R,t[5]=(h*g*s-p*d*s+p*i*f-e*g*f-h*i*m+e*d*m)*R,t[6]=(p*c*s-o*g*s-p*i*l+e*g*l+o*i*m-e*c*m)*R,t[7]=(o*d*s-h*c*s+h*i*l-e*d*l-o*i*f+e*c*f)*R,t[8]=v*R,t[9]=(p*u*s-h*x*s-p*n*f+e*x*f+h*n*m-e*u*m)*R,t[10]=(o*x*s-p*a*s+p*n*l-e*x*l-o*n*m+e*a*m)*R,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=T*R,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*g+e*u*g)*R,t[14]=(p*a*i-o*x*i-p*n*c+e*x*c+o*n*g-e*a*g)*R,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,p=s*u,x=o*h,g=o*u,m=a*u,_=c*l,y=c*h,v=c*u,T=n.x,E=n.y,R=n.z;return i[0]=(1-(x+m))*T,i[1]=(f+v)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+m))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(p+y)*R,i[9]=(g-_)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ji.set(i[0],i[1],i[2]).length(),o=Ji.set(i[4],i[5],i[6]).length(),a=Ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);let l=1/s,h=1/o,u=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=zn){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,p;if(a===zn)f=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===lo)f=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=zn){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*l,f=(n+i)*h,p,x;if(a===zn)p=(o+s)*u,x=-2*u;else if(a===lo)p=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new I,fn=new Et,pm=new I(0,0,0),mm=new I(1,1,1),ni=new I,Pr=new I,Ze=new I,tu=new Et,eu=new Ce,sn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,nu=new I,ji=new Ce,Dn=new Et,Lr=new I,$s=new I,xm=new I,_m=new Ce,iu=new I(1,0,0),su=new I(0,1,0),ru=new I(0,0,1),ou={type:"added"},vm={type:"removed"},Qi={type:"childadded",child:null},ba={type:"childremoved",child:null},me=class r extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new sn,n=new Ce,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Et},normalMatrix:{value:new Dt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt($s,Lr,this.up):Dn.lookAt(Lr,$s,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Dn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vm),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};me.DEFAULT_UP=new I(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new I,Nn=new I,Ma=new I,Un=new I,ts=new I,es=new I,au=new I,Sa=new I,wa=new I,Ea=new I,Ta=new jt,Aa=new jt,Ra=new jt,Ii=class r{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){dn.subVectors(i,e),Nn.subVectors(n,e),Ma.subVectors(t,e);let o=dn.dot(dn),a=dn.dot(Nn),c=dn.dot(Ma),l=Nn.dot(Nn),h=Nn.dot(Ma),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ta,s.x),o.addScaledVector(Aa,s.y),o.addScaledVector(Ra,s.z),o}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Nn.subVectors(t,e),dn.cross(Nn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;ts.subVectors(i,n),es.subVectors(s,n),Sa.subVectors(t,n);let c=ts.dot(Sa),l=es.dot(Sa);if(c<=0&&l<=0)return e.copy(n);wa.subVectors(t,i);let h=ts.dot(wa),u=es.dot(wa);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ts,o);Ea.subVectors(t,s);let f=ts.dot(Ea),p=es.dot(Ea);if(p>=0&&f<=p)return e.copy(s);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(es,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return au.subVectors(s,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(au,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(ts,o).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ca(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=_l(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ca(o,s,t+1/3),this.g=Ca(o,s,t),this.b=Ca(o,s,t-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(t,e=ae){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ae){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ae){return Wt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(ke(Ne.r*255,0,255))*65536+Math.round(ke(Ne.g*255,0,255))*256+Math.round(ke(Ne.b*255,0,255))}getHexString(t=ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,i=Ne.g,s=Ne.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=ae){Wt.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,i=Ne.b;return t!==ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Dr);let n=rr(ii.h,Dr.h,e),i=rr(ii.s,Dr.s,e),s=rr(ii.l,Dr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new dt;dt.NAMES=yf;var ym=0,je=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=gn(),this.name="",this.blending=us,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=$a,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=co,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yn,this.stencilZFail=yn,this.stencilZPass=yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==co&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_e=class extends je{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new I,Nr=new Nt,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=Je,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var po=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mo=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Tt=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},bm=0,nn=new Et,Ia=new me,ns=new I,Ke=new Oe,Zs=new Oe,Te=new I,Zt=class r extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vf(t)?mo:po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Dt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ie);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(Ke.min,Zs.min),Ke.expandByPoint(Te),Te.addVectors(Ke.max,Zs.max),Ke.expandByPoint(Te)):(Ke.expandByPoint(Zs.min),Ke.expandByPoint(Zs.max))}Ke.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Te.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Te.fromBufferAttribute(a,l),c&&(ns.fromBufferAttribute(t,l),Te.add(ns)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new I,c[C]=new I;let l=new I,h=new I,u=new I,d=new Nt,f=new Nt,p=new Nt,x=new I,g=new I;function m(C,S,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,S),p.fromBufferAttribute(s,b),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),a[C].add(x),a[S].add(x),a[b].add(x),c[C].add(g),c[S].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){let b=_[C],P=b.start,F=b.count;for(let k=P,V=P+F;k<V;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new I,v=new I,T=new I,E=new I;function R(C){T.fromBufferAttribute(i,C),E.copy(T);let S=a[C];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(E,S);let P=v.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,S=_.length;C<S;++C){let b=_[C],P=b.start,F=b.count;for(let k=P,V=P+F;k<V;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new Et,Mi=new Ss,Ur=new Ie,lu=new I,kr=new I,Fr=new I,Or=new I,Pa=new I,Br=new I,hu=new I,zr=new I,xt=class extends me{constructor(t=new Zt,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Br.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Pa.fromBufferAttribute(u,t),o?Br.addScaledVector(Pa,h):Br.addScaledVector(Pa.sub(e),h))}e.add(Br)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Mi.copy(t.ray).recast(t.near),!(Ur.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Ur,lu)===null||Mi.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(cu.copy(s).invert(),Mi.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,T=y;v<T;v+=3){let E=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);i=Hr(this,m,t,n,l,h,u,E,R,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=Hr(this,o,t,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,T=y;v<T;v+=3){let E=v,R=v+1,C=v+2;i=Hr(this,m,t,n,l,h,u,E,R,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;i=Hr(this,o,t,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Mm(r,t,e,n,i,s,o,a){let c;if(t.side===Re?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Sn,a),c===null)return null;zr.copy(a),zr.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(zr);return l<e.near||l>e.far?null:{distance:l,point:zr.clone(),object:r}}function Hr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,kr),r.getVertexPosition(c,Fr),r.getVertexPosition(l,Or);let h=Mm(r,t,e,n,kr,Fr,Or,hu);if(h){let u=new I;Ii.getBarycoord(hu,kr,Fr,Or,u),i&&(h.uv=Ii.getInterpolatedAttribute(i,a,c,l,u,new Nt)),s&&(h.uv1=Ii.getInterpolatedAttribute(s,a,c,l,u,new Nt)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};Ii.getNormal(kr,Fr,Or,d.normal),h.face=d,h.barycoord=u}return h}var En=class r extends Zt{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function p(x,g,m,_,y,v,T,E,R,C,S){let b=v/R,P=T/C,F=v/2,k=T/2,V=E/2,Y=R+1,W=C+1,tt=0,H=0,st=new I;for(let ut=0;ut<W;ut++){let bt=ut*P-k;for(let Bt=0;Bt<Y;Bt++){let Ut=Bt*b-F;st[x]=Ut*_,st[g]=bt*y,st[m]=V,l.push(st.x,st.y,st.z),st[x]=0,st[g]=0,st[m]=E>0?1:-1,h.push(st.x,st.y,st.z),u.push(Bt/R),u.push(1-ut/C),tt+=1}}for(let ut=0;ut<C;ut++)for(let bt=0;bt<R;bt++){let Bt=d+bt+Y*ut,Ut=d+bt+Y*(ut+1),X=d+(bt+1)+Y*(ut+1),Q=d+(bt+1)+Y*ut;c.push(Bt,Ut,Q),c.push(Ut,X,Q),H+=6}a.addGroup(f,H,S),f+=H,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(r){let t={};for(let e=0;e<r.length;e++){let n=ws(r[e]);for(let i in n)t[i]=n[i]}return t}function Sm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function bf(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var wm={clone:ws,merge:He},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends je{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},go=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new I,uu=new Nt,fu=new Nt,Me=class extends go{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,uu,fu),e.subVectors(fu,uu)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},is=-90,ss=1,Nc=class extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Me(is,ss,t,e);i.layers=this.layers,this.add(i);let s=new Me(is,ss,t,e);s.layers=this.layers,this.add(s);let o=new Me(is,ss,t,e);o.layers=this.layers,this.add(o);let a=new Me(is,ss,t,e);a.layers=this.layers,this.add(a);let c=new Me(is,ss,t,e);c.layers=this.layers,this.add(c);let l=new Me(is,ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xo=class extends Se{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uc=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new En(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:ai});s.uniforms.tEquirect.value=e;let o=new xt(i,s),a=e.minFilter;return e.minFilter===Mn&&(e.minFilter=Xe),new Nc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},La=new I,Am=new I,Rm=new Dt,On=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=La.subVectors(n,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rm.getNormalMatrix(t),i=this.coplanarPoint(La).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Ie,Vr=new I,Es=class{constructor(t=new On,e=new On,n=new On,i=new On,s=new On,o=new On){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-s,d-l,g-f,v-m).normalize(),n[1].setComponents(c+s,d+l,g+f,v+m).normalize(),n[2].setComponents(c+o,d+h,g+p,v+_).normalize(),n[3].setComponents(c-o,d-h,g-p,v-_).normalize(),n[4].setComponents(c-a,d-u,g-x,v-y).normalize(),e===zn)n[5].setComponents(c+a,d+u,g+x,v+y).normalize();else if(e===lo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Vr.x=i.normal.x>0?t.max.x:t.min.x,Vr.y=i.normal.y>0?t.max.y:t.min.y,Vr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mf(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Cm(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Ts=class r extends Zt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*d-o;for(let y=0;y<l;y++){let v=y*u-s;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let y=_+l*m,v=_+l*(m+1),T=_+1+l*(m+1),E=_+1+l*m;f.push(y,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,C0=`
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Im,alphahash_pars_fragment:Pm,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:km,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:Hm,bsdfs:Vm,iridescence_fragment:Gm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:$m,color_fragment:Zm,color_pars_fragment:Km,color_pars_vertex:Jm,color_vertex:jm,common:Qm,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:c0,envmap_common_pars_fragment:l0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:M0,envmap_vertex:f0,fog_vertex:d0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:_0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:y0,lights_pars_begin:b0,lights_toon_fragment:S0,lights_toon_pars_fragment:w0,lights_phong_fragment:E0,lights_phong_pars_fragment:T0,lights_physical_fragment:A0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:I0,lights_fragment_end:P0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:U0,map_fragment:k0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:H0,morphinstance_vertex:V0,morphcolor_vertex:G0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:Y0,normal_fragment_maps:$0,normal_pars_fragment:Z0,normal_pars_vertex:K0,normal_vertex:J0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:eg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:og,dithering_fragment:ag,dithering_pars_fragment:cg,roughnessmap_fragment:lg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:fg,shadowmap_vertex:dg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:xg,skinnormal_vertex:_g,specularmap_fragment:vg,specularmap_pars_fragment:yg,tonemapping_fragment:bg,tonemapping_pars_fragment:Mg,transmission_fragment:Sg,transmission_pars_fragment:wg,uv_pars_fragment:Eg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Ig,backgroundCube_vert:Pg,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:kg,distanceRGBA_vert:Fg,distanceRGBA_frag:Og,equirect_vert:Bg,equirect_frag:zg,linedashed_vert:Hg,linedashed_frag:Vg,meshbasic_vert:Gg,meshbasic_frag:Wg,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:$g,meshnormal_vert:Zg,meshnormal_frag:Kg,meshphong_vert:Jg,meshphong_frag:jg,meshphysical_vert:Qg,meshphysical_frag:tx,meshtoon_vert:ex,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ox,sprite_vert:ax,sprite_frag:cx},rt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},bn={basic:{uniforms:He([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:He([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:He([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:He([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:He([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new dt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:He([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:He([rt.points,rt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:He([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:He([rt.common,rt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:He([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:He([rt.sprite,rt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:He([rt.common,rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:He([rt.lights,rt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};bn.physical={uniforms:He([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Gr={r:0,b:0,g:0},wi=new sn,lx=new Et;function hx(r,t,e,n,i,s,o){let a=new dt(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,v=p(_);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===No)?(h===void 0&&(h=new xt(new En(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:ws(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(wi)),h.material.toneMapped=Wt.getTransfer(v.colorSpace)!==se,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xt(new Ts(2,2),new rn({name:"BackgroundMaterial",uniforms:ws(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Gr,bf(r)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g}}function ux(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(b,P,F,k,V){let Y=!1,W=u(k,F,P);s!==W&&(s=W,l(s.object)),Y=f(b,k,F,V),Y&&p(b,k,F,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(b,P,F,k),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return r.createVertexArray()}function l(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,P,F){let k=F.wireframe===!0,V=n[b.id];V===void 0&&(V={},n[b.id]=V);let Y=V[P.id];Y===void 0&&(Y={},V[P.id]=Y);let W=Y[k];return W===void 0&&(W=d(c()),Y[k]=W),W}function d(b){let P=[],F=[],k=[];for(let V=0;V<e;V++)P[V]=0,F[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,P,F,k){let V=s.attributes,Y=P.attributes,W=0,tt=F.getAttributes();for(let H in tt)if(tt[H].location>=0){let ut=V[H],bt=Y[H];if(bt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor)),ut===void 0||ut.attribute!==bt||bt&&ut.data!==bt.data)return!0;W++}return s.attributesNum!==W||s.index!==k}function p(b,P,F,k){let V={},Y=P.attributes,W=0,tt=F.getAttributes();for(let H in tt)if(tt[H].location>=0){let ut=Y[H];ut===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor));let bt={};bt.attribute=ut,ut&&ut.data&&(bt.data=ut.data),V[H]=bt,W++}s.attributes=V,s.attributesNum=W,s.index=k}function x(){let b=s.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function g(b){m(b,0)}function m(b,P){let F=s.newAttributes,k=s.enabledAttributes,V=s.attributeDivisors;F[b]=1,k[b]===0&&(r.enableVertexAttribArray(b),k[b]=1),V[b]!==P&&(r.vertexAttribDivisor(b,P),V[b]=P)}function _(){let b=s.newAttributes,P=s.enabledAttributes;for(let F=0,k=P.length;F<k;F++)P[F]!==b[F]&&(r.disableVertexAttribArray(F),P[F]=0)}function y(b,P,F,k,V,Y,W){W===!0?r.vertexAttribIPointer(b,P,F,V,Y):r.vertexAttribPointer(b,P,F,k,V,Y)}function v(b,P,F,k){x();let V=k.attributes,Y=F.getAttributes(),W=P.defaultAttributeValues;for(let tt in Y){let H=Y[tt];if(H.location>=0){let st=V[tt];if(st===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){let ut=st.normalized,bt=st.itemSize,Bt=t.get(st);if(Bt===void 0)continue;let Ut=Bt.buffer,X=Bt.type,Q=Bt.bytesPerElement,Mt=X===r.INT||X===r.UNSIGNED_INT||st.gpuType===ul;if(st.isInterleavedBufferAttribute){let at=st.data,It=at.stride,kt=st.offset;if(at.isInstancedInterleavedBuffer){for(let Gt=0;Gt<H.locationSize;Gt++)m(H.location+Gt,at.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Gt=0;Gt<H.locationSize;Gt++)g(H.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,Ut);for(let Gt=0;Gt<H.locationSize;Gt++)y(H.location+Gt,bt/H.locationSize,X,ut,It*Q,(kt+bt/H.locationSize*Gt)*Q,Mt)}else{if(st.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)m(H.location+at,st.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let at=0;at<H.locationSize;at++)g(H.location+at);r.bindBuffer(r.ARRAY_BUFFER,Ut);for(let at=0;at<H.locationSize;at++)y(H.location+at,bt/H.locationSize,X,ut,bt*Q,bt/H.locationSize*at*Q,Mt)}}else if(W!==void 0){let ut=W[tt];if(ut!==void 0)switch(ut.length){case 2:r.vertexAttrib2fv(H.location,ut);break;case 3:r.vertexAttrib3fv(H.location,ut);break;case 4:r.vertexAttrib4fv(H.location,ut);break;default:r.vertexAttrib1fv(H.location,ut)}}}}_()}function T(){C();for(let b in n){let P=n[b];for(let F in P){let k=P[F];for(let V in k)h(k[V].object),delete k[V];delete P[F]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let F in P){let k=P[F];for(let V in k)h(k[V].object),delete k[V];delete P[F]}delete n[b.id]}function R(b){for(let P in n){let F=n[P];if(F[b.id]===void 0)continue;let k=F[b.id];for(let V in k)h(k[V].object),delete k[V];delete F[b.id]}}function C(){S(),o=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function fx(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==qe&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Je&&!C)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function px(r){let t=this,e=null,n=0,i=!1,s=!1,o=new On,a=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):l();else{let _=s?0:n,y=_*4,v=m.clippingState||null;c.value=v,v=h(p,d,y,f);for(let T=0;T!==y;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function mx(r){let t=new WeakMap;function e(o,a){return a===nc?o.mapping=gs:a===ic&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===nc||a===ic)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uc(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var As=class extends go{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,du=[.125,.215,.35,.446,.526,.582],Pi=20,Da=new As,pu=new dt,Na=null,Ua=0,ka=0,Fa=!1,Ri=(1+Math.sqrt(5))/2,rs=1/Ri,mu=[new I(-Ri,rs,0),new I(Ri,rs,0),new I(-rs,0,Ri),new I(rs,0,Ri),new I(0,Ri,-rs),new I(0,Ri,rs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Rs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Na=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,Ua,ka),this._renderer.xr.enabled=Fa,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:vr,format:qe,colorSpace:Be,depthBuffer:!1},i=gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(s)),this._blurMaterial=xx(s,t,e)}return i}_compileMaterial(t){let e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,i){let a=new Me(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(pu),h.toneMapping=ci,h.autoClear=!1;let f=new _e({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),p=new xt(new En,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(pu),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let y=this._cubeSize;Wr(i,_*y,m>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===gs||t.mapping===xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=mu[(i-s-1)%mu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):Pi;g>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pi}`);let m=[],_=0;for(let R=0;R<Pi;++R){let C=R/x,S=Math.exp(-C*C/2);m.push(S),R===0?_+=S:R<g&&(_+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let v=this._sizeLods[i],T=3*v*(i>y-hs?i-y+hs:0),E=4*(this._cubeSize-v);Wr(e,T,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Da)}};function gx(r){let t=[],e=[],n=[],i=r,s=r-hs+1+du.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-hs?c=du[o-r+hs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),y=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,C=E>2?0:-1,S=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(S,x*p*E),y.set(d,g*p*E);let b=[E,E,E,E,E,E];v.set(b,m*p*E)}let T=new Zt;T.setAttribute("position",new re(_,x)),T.setAttribute("uv",new re(y,g)),T.setAttribute("faceIndex",new re(v,m)),t.push(T),i>hs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gu(r,t,e){let n=new xn(r,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function xx(r,t,e){let n=new Float32Array(Pi),i=new I(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function xu(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function _u(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function _x(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===nc||c===ic,h=c===gs||c===xs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Rs(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Rs(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yx(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],r.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let T=_[y+0],E=_[y+1],R=_[y+2];d.push(T,E,E,R,R,T)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let T=y+0,E=y+1,R=y+2;d.push(T,E,E,R,R,T)}}else return;let g=new(vf(d)?mo:po)(d,1);g.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function bx(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,p){p!==0&&(r.drawElementsInstanced(n,f,s,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sx(r,t,e){let n=new WeakMap,i=new jt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*u),R=new uo(E,v,T,u);R.type=Je,R.needsUpdate=!0;let C=y*4;for(let b=0;b<u;b++){let P=g[b],F=m[b],k=_[b],V=v*T*4*b;for(let Y=0;Y<P.count;Y++){let W=Y*C;f===!0&&(i.fromBufferAttribute(P,Y),E[V+W+0]=i.x,E[V+W+1]=i.y,E[V+W+2]=i.z,E[V+W+3]=0),p===!0&&(i.fromBufferAttribute(F,Y),E[V+W+4]=i.x,E[V+W+5]=i.y,E[V+W+6]=i.z,E[V+W+7]=0),x===!0&&(i.fromBufferAttribute(k,Y),E[V+W+8]=i.x,E[V+W+9]=i.y,E[V+W+10]=i.z,E[V+W+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new Nt(v,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function wx(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var _o=class extends Se{constructor(t,e,n,i,s,o,a,c,l,h=fs){if(h!==fs&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=li),n===void 0&&h===vs&&(n=_s),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Fe,this.minFilter=c!==void 0?c:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sf=new Se,vu=new _o(1,1),wf=new uo,Ef=new Dc,Tf=new xo,yu=[],bu=[],Mu=new Float32Array(16),Su=new Float32Array(9),wu=new Float32Array(4);function ks(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=yu[i];if(s===void 0&&(s=new Float32Array(i),yu[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function we(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ee(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Bo(r,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ex(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2fv(this.addr,t),Ee(e,t)}}function Ax(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;r.uniform3fv(this.addr,t),Ee(e,t)}}function Rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4fv(this.addr,t),Ee(e,t)}}function Cx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;wu.set(n),r.uniformMatrix2fv(this.addr,!1,wu),Ee(e,n)}}function Ix(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Su.set(n),r.uniformMatrix3fv(this.addr,!1,Su),Ee(e,n)}}function Px(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Mu.set(n),r.uniformMatrix4fv(this.addr,!1,Mu),Ee(e,n)}}function Lx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2iv(this.addr,t),Ee(e,t)}}function Nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3iv(this.addr,t),Ee(e,t)}}function Ux(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4iv(this.addr,t),Ee(e,t)}}function kx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Fx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2uiv(this.addr,t),Ee(e,t)}}function Ox(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3uiv(this.addr,t),Ee(e,t)}}function Bx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4uiv(this.addr,t),Ee(e,t)}}function zx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(vu.compareFunction=_f,s=vu):s=Sf,e.setTexture2D(t||s,i)}function Hx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ef,i)}function Vx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Tf,i)}function Gx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wf,i)}function Wx(r){switch(r){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return kx;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Xx(r,t){r.uniform1fv(this.addr,t)}function qx(r,t){let e=ks(t,this.size,2);r.uniform2fv(this.addr,e)}function Yx(r,t){let e=ks(t,this.size,3);r.uniform3fv(this.addr,e)}function $x(r,t){let e=ks(t,this.size,4);r.uniform4fv(this.addr,e)}function Zx(r,t){let e=ks(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Kx(r,t){let e=ks(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Jx(r,t){let e=ks(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function jx(r,t){r.uniform1iv(this.addr,t)}function Qx(r,t){r.uniform2iv(this.addr,t)}function t_(r,t){r.uniform3iv(this.addr,t)}function e_(r,t){r.uniform4iv(this.addr,t)}function n_(r,t){r.uniform1uiv(this.addr,t)}function i_(r,t){r.uniform2uiv(this.addr,t)}function s_(r,t){r.uniform3uiv(this.addr,t)}function r_(r,t){r.uniform4uiv(this.addr,t)}function o_(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Sf,s[o])}function a_(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ef,s[o])}function c_(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Tf,s[o])}function l_(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||wf,s[o])}function h_(r){switch(r){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return $x;case 35674:return Zx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}var kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wx(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Oa=/(\w+)(\])?(\[|\.)?/g;function Eu(r,t){r.seq.push(t),r.map[t.id]=t}function u_(r,t,e){let n=r.name,i=n.length;for(Oa.lastIndex=0;;){let s=Oa.exec(n),o=Oa.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Eu(e,l===void 0?new kc(a,r,t):new Fc(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Oc(a),Eu(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);u_(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Tu(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var f_=37297,d_=0;function p_(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Au=new Dt;function m_(r){Wt._getMatrix(Au,Wt.workingColorSpace,r);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(r)){case Fo:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ru(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+p_(r.getShaderSource(t),o)}else return i}function g_(r,t){let e=m_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x_(r,t){let e;switch(t){case wp:e="Linear";break;case Ep:e="Reinhard";break;case Tp:e="Cineon";break;case ll:e="ACESFilmic";break;case Rp:e="AgX";break;case Cp:e="Neutral";break;case Ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xr=new I;function __(){Wt.getLuminanceCoefficients(Xr);let r=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function y_(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b_(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function nr(r){return r!==""}function Cu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(r){return r.replace(M_,w_)}var S_=new Map;function w_(r,t){let e=Ht[t];if(e===void 0){let n=S_.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bc(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(r){return r.replace(E_,T_)}function T_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function A_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Do?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===ip?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function R_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function I_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case nf:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case Sp:t="ENVMAP_BLENDING_ADD";break}return t}function P_(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function L_(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=A_(e),l=R_(e),h=C_(e),u=I_(e),d=P_(e),f=v_(e),p=y_(s),x=i.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(nr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(g=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Ht.tonemapping_pars_fragment:"",e.toneMapping!==ci?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=Bc(o),o=Cu(o,e),o=Iu(o,e),a=Bc(a),a=Cu(a,e),a=Iu(a,e),o=Pu(o),a=Pu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,T=Tu(i,i.VERTEX_SHADER,y),E=Tu(i,i.FRAGMENT_SHADER,v);i.attachShader(x,T),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(P){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(T).trim(),V=i.getShaderInfoLog(E).trim(),Y=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,T,E);else{let tt=Ru(i,T,"vertex"),H=Ru(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+tt+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||V==="")&&(W=!1);W&&(P.diagnostics={runnable:Y,programLog:F,vertexShader:{log:k,prefix:g},fragmentShader:{log:V,prefix:m}})}i.deleteShader(T),i.deleteShader(E),C=new ps(i,x),S=b_(i,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,f_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var D_=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hc(t),e.set(t,n)),n}},Hc=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};function N_(r,t,e,n,i,s,o){let a=new fo,c=new zc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,P,F,k){let V=F.fog,Y=k.geometry,W=S.isMeshStandardMaterial?F.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),H=tt&&tt.mapping===No?tt.image.height:null,st=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bt=ut!==void 0?ut.length:0,Bt=0;Y.morphAttributes.position!==void 0&&(Bt=1),Y.morphAttributes.normal!==void 0&&(Bt=2),Y.morphAttributes.color!==void 0&&(Bt=3);let Ut,X,Q,Mt;if(st){let ne=bn[st];Ut=ne.vertexShader,X=ne.fragmentShader}else Ut=S.vertexShader,X=S.fragmentShader,c.update(S),Q=c.getVertexShaderID(S),Mt=c.getFragmentShaderID(S);let at=r.getRenderTarget(),It=r.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,Gt=k.isBatchedMesh===!0,pe=!!S.map,Kt=!!S.matcap,ve=!!tt,U=!!S.aoMap,tn=!!S.lightMap,qt=!!S.bumpMap,Yt=!!S.normalMap,Rt=!!S.displacementMap,he=!!S.emissiveMap,At=!!S.metalnessMap,A=!!S.roughnessMap,M=S.anisotropy>0,O=S.clearcoat>0,$=S.dispersion>0,K=S.iridescence>0,q=S.sheen>0,St=S.transmission>0,ct=M&&!!S.anisotropyMap,pt=O&&!!S.clearcoatMap,Jt=O&&!!S.clearcoatNormalMap,et=O&&!!S.clearcoatRoughnessMap,mt=K&&!!S.iridescenceMap,Ct=K&&!!S.iridescenceThicknessMap,Pt=q&&!!S.sheenColorMap,gt=q&&!!S.sheenRoughnessMap,$t=!!S.specularMap,zt=!!S.specularColorMap,ce=!!S.specularIntensityMap,L=St&&!!S.transmissionMap,ot=St&&!!S.thicknessMap,G=!!S.gradientMap,Z=!!S.alphaMap,ft=S.alphaTest>0,lt=!!S.alphaHash,Ft=!!S.extensions,xe=ci;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(xe=r.toneMapping);let Le={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:X,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?r.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Be,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:Kt,envMap:ve,envMapMode:ve&&tt.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:tn,bumpMap:qt,normalMap:Yt,displacementMap:d&&Rt,emissiveMap:he,normalMapObjectSpace:Yt&&S.normalMapType===Fp,normalMapTangentSpace:Yt&&S.normalMapType===mf,metalnessMap:At,roughnessMap:A,anisotropy:M,anisotropyMap:ct,clearcoat:O,clearcoatMap:pt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:et,dispersion:$,iridescence:K,iridescenceMap:mt,iridescenceThicknessMap:Ct,sheen:q,sheenColorMap:Pt,sheenRoughnessMap:gt,specularMap:$t,specularColorMap:zt,specularIntensityMap:ce,transmission:St,transmissionMap:L,thicknessMap:ot,gradientMap:G,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:ft,alphaHash:lt,combine:S.combine,mapUv:pe&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:tn&&x(S.lightMap.channel),bumpMapUv:qt&&x(S.bumpMap.channel),normalMapUv:Yt&&x(S.normalMap.channel),displacementMapUv:Rt&&x(S.displacementMap.channel),emissiveMapUv:he&&x(S.emissiveMap.channel),metalnessMapUv:At&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:ct&&x(S.anisotropyMap.channel),clearcoatMapUv:pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(S.sheenRoughnessMap.channel),specularMapUv:$t&&x(S.specularMap.channel),specularColorMapUv:zt&&x(S.specularColorMap.channel),specularIntensityMapUv:ce&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:ot&&x(S.thicknessMap.channel),alphaMapUv:Z&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Yt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(pe||Z),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:xe,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&Wt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===Re,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(_(b,S),y(b,S),b.push(r.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let b=p[S.type],P;if(b){let F=bn[b];P=wm.clone(F.uniforms)}else P=S.uniforms;return P}function T(S,b){let P;for(let F=0,k=h.length;F<k;F++){let V=h[F];if(V.cacheKey===b){P=V,++P.usedTimes;break}}return P===void 0&&(P=new L_(r,b,S,s),h.push(P)),P}function E(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:C}}function U_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function k_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Du(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Nu(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,x,g){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},r[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||k_),n.length>1&&n.sort(d||Du),i.length>1&&i.sort(d||Du)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function F_(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Nu,r.set(n,[o])):i>=s.length?(o=new Nu,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function O_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new dt};break;case"SpotLight":e={position:new I,direction:new I,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function B_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var z_=0;function H_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function V_(r){let t=new O_,e=B_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,s=new Et,o=new Et;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,T=0,E=0,R=0;l.sort(H_);for(let S=0,b=l.length;S<b;S++){let P=l[S],F=P.color,k=P.intensity,V=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],k);R++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,H=e.get(P);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=W,f++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar(k),W.distance=V,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let tt=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,tt.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=tt.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=Y,v++}x++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(F).multiplyScalar(k),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=W,g++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let tt=P.shadow,H=e.get(P);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,H.shadowCameraNear=tt.camera.near,H.shadowCameraFar=tt.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=P.shadow.matrix,y++}n.point[p]=W,p++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(k),W.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[m]=W,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,C.directionalLength=f,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=R,n.version=z_++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let y=l[m];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Uu(r){let t=new V_(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function G_(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Uu(r),t.set(i,[a])):s>=o.length?(a=new Uu(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vc=class extends je{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends je{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`;function q_(r,t,e){let n=new Es,i=new Nt,s=new Nt,o=new jt,a=new Vc({depthPacking:kp}),c=new Gc,l={},h=e.maxTextureSize,u={[Sn]:Re,[Re]:Sn,[pn]:pn},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Zt;p.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let m=this.type;this.render=function(E,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=r.getRenderTarget(),b=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),F=r.state;F.setBlending(ai),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==Fn&&this.type===Fn,V=m===Fn&&this.type!==Fn;for(let Y=0,W=E.length;Y<W;Y++){let tt=E[Y],H=tt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let st=H.getFrameExtents();if(i.multiply(st),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,H.mapSize.y=s.y)),H.map===null||k===!0||V===!0){let bt=this.type!==Fn?{minFilter:Fe,magFilter:Fe}:{};H.map!==null&&H.map.dispose(),H.map=new xn(i.x,i.y,bt),H.map.texture.name=tt.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let ut=H.getViewportCount();for(let bt=0;bt<ut;bt++){let Bt=H.getViewport(bt);o.set(s.x*Bt.x,s.y*Bt.y,s.x*Bt.z,s.y*Bt.w),F.viewport(o),H.updateMatrices(tt,bt),n=H.getFrustum(),v(R,C,H.camera,tt,this.type)}H.isPointLightShadow!==!0&&this.type===Fn&&_(H,C),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(S,b,P)};function _(E,R){let C=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new xn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(R,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(R,null,C,f,x,null)}function y(E,R,C,S){let b=null,P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=b.uuid,k=R.uuid,V=l[F];V===void 0&&(V={},l[F]=V);let Y=V[k];Y===void 0&&(Y=b.clone(),V[k]=Y,R.addEventListener("dispose",T)),b=Y}if(b.visible=R.visible,b.wireframe=R.wireframe,S===Fn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=r.properties.get(b);F.light=C}return b}function v(E,R,C,S,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Fn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let k=t.update(E),V=E.material;if(Array.isArray(V)){let Y=k.groups;for(let W=0,tt=Y.length;W<tt;W++){let H=Y[W],st=V[H.materialIndex];if(st&&st.visible){let ut=y(E,st,S,b);E.onBeforeShadow(r,E,R,C,k,ut,H),r.renderBufferDirect(C,null,k,ut,E,H),E.onAfterShadow(r,E,R,C,k,ut,H)}}}else if(V.visible){let Y=y(E,V,S,b);E.onBeforeShadow(r,E,R,C,k,Y,null),r.renderBufferDirect(C,null,k,Y,E,null),E.onAfterShadow(r,E,R,C,k,Y,null)}}let F=E.children;for(let k=0,V=F.length;k<V;k++)v(F[k],R,C,S,b)}function T(E){E.target.removeEventListener("dispose",T);for(let C in l){let S=l[C],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Y_={[Za]:Ka,[Ja]:tc,[ja]:ec,[ms]:Qa,[Ka]:Za,[tc]:Ja,[ec]:ja,[Qa]:ms};function $_(r,t){function e(){let L=!1,ot=new jt,G=null,Z=new jt(0,0,0,0);return{setMask:function(ft){G!==ft&&!L&&(r.colorMask(ft,ft,ft,ft),G=ft)},setLocked:function(ft){L=ft},setClear:function(ft,lt,Ft,xe,Le){Le===!0&&(ft*=xe,lt*=xe,Ft*=xe),ot.set(ft,lt,Ft,xe),Z.equals(ot)===!1&&(r.clearColor(ft,lt,Ft,xe),Z.copy(ot))},reset:function(){L=!1,G=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,ot=!1,G=null,Z=null,ft=null;return{setReversed:function(lt){if(ot!==lt){let Ft=t.get("EXT_clip_control");ot?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let xe=ft;ft=null,this.setClear(xe)}ot=lt},getReversed:function(){return ot},setTest:function(lt){lt?at(r.DEPTH_TEST):It(r.DEPTH_TEST)},setMask:function(lt){G!==lt&&!L&&(r.depthMask(lt),G=lt)},setFunc:function(lt){if(ot&&(lt=Y_[lt]),Z!==lt){switch(lt){case Za:r.depthFunc(r.NEVER);break;case Ka:r.depthFunc(r.ALWAYS);break;case Ja:r.depthFunc(r.LESS);break;case ms:r.depthFunc(r.LEQUAL);break;case ja:r.depthFunc(r.EQUAL);break;case Qa:r.depthFunc(r.GEQUAL);break;case tc:r.depthFunc(r.GREATER);break;case ec:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ft!==lt&&(ot&&(lt=1-lt),r.clearDepth(lt),ft=lt)},reset:function(){L=!1,G=null,Z=null,ft=null,ot=!1}}}function i(){let L=!1,ot=null,G=null,Z=null,ft=null,lt=null,Ft=null,xe=null,Le=null;return{setTest:function(ne){L||(ne?at(r.STENCIL_TEST):It(r.STENCIL_TEST))},setMask:function(ne){ot!==ne&&!L&&(r.stencilMask(ne),ot=ne)},setFunc:function(ne,ln,Cn){(G!==ne||Z!==ln||ft!==Cn)&&(r.stencilFunc(ne,ln,Cn),G=ne,Z=ln,ft=Cn)},setOp:function(ne,ln,Cn){(lt!==ne||Ft!==ln||xe!==Cn)&&(r.stencilOp(ne,ln,Cn),lt=ne,Ft=ln,xe=Cn)},setLocked:function(ne){L=ne},setClear:function(ne){Le!==ne&&(r.clearStencil(ne),Le=ne)},reset:function(){L=!1,ot=null,G=null,Z=null,ft=null,lt=null,Ft=null,xe=null,Le=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,T=null,E=null,R=new dt(0,0,0),C=0,S=!1,b=null,P=null,F=null,k=null,V=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=tt>=2);let st=null,ut={},bt=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),Ut=new jt().fromArray(bt),X=new jt().fromArray(Bt);function Q(L,ot,G,Z){let ft=new Uint8Array(4),lt=r.createTexture();r.bindTexture(L,lt),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<G;Ft++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(ot+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return lt}let Mt={};Mt[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(r.DEPTH_TEST),o.setFunc(ms),qt(!1),Yt(Hh),at(r.CULL_FACE),U(ai);function at(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function It(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function kt(L,ot){return u[L]!==ot?(r.bindFramebuffer(L,ot),u[L]=ot,L===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ot),L===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ot),!0):!1}function Gt(L,ot){let G=f,Z=!1;if(L){G=d.get(ot),G===void 0&&(G=[],d.set(ot,G));let ft=L.textures;if(G.length!==ft.length||G[0]!==r.COLOR_ATTACHMENT0){for(let lt=0,Ft=ft.length;lt<Ft;lt++)G[lt]=r.COLOR_ATTACHMENT0+lt;G.length=ft.length,Z=!0}}else G[0]!==r.BACK&&(G[0]=r.BACK,Z=!0);Z&&r.drawBuffers(G)}function pe(L){return p!==L?(r.useProgram(L),p=L,!0):!1}let Kt={[Ci]:r.FUNC_ADD,[rp]:r.FUNC_SUBTRACT,[op]:r.FUNC_REVERSE_SUBTRACT};Kt[ap]=r.MIN,Kt[cp]=r.MAX;let ve={[lp]:r.ZERO,[hp]:r.ONE,[up]:r.SRC_COLOR,[Ya]:r.SRC_ALPHA,[xp]:r.SRC_ALPHA_SATURATE,[mp]:r.DST_COLOR,[dp]:r.DST_ALPHA,[fp]:r.ONE_MINUS_SRC_COLOR,[$a]:r.ONE_MINUS_SRC_ALPHA,[gp]:r.ONE_MINUS_DST_COLOR,[pp]:r.ONE_MINUS_DST_ALPHA,[_p]:r.CONSTANT_COLOR,[vp]:r.ONE_MINUS_CONSTANT_COLOR,[yp]:r.CONSTANT_ALPHA,[bp]:r.ONE_MINUS_CONSTANT_ALPHA};function U(L,ot,G,Z,ft,lt,Ft,xe,Le,ne){if(L===ai){x===!0&&(It(r.BLEND),x=!1);return}if(x===!1&&(at(r.BLEND),x=!0),L!==sp){if(L!==g||ne!==S){if((m!==Ci||v!==Ci)&&(r.blendEquation(r.FUNC_ADD),m=Ci,v=Ci),ne)switch(L){case us:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFunc(r.ONE,r.ONE);break;case Vh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case us:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Vh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,y=null,T=null,E=null,R.set(0,0,0),C=0,g=L,S=ne}return}ft=ft||ot,lt=lt||G,Ft=Ft||Z,(ot!==m||ft!==v)&&(r.blendEquationSeparate(Kt[ot],Kt[ft]),m=ot,v=ft),(G!==_||Z!==y||lt!==T||Ft!==E)&&(r.blendFuncSeparate(ve[G],ve[Z],ve[lt],ve[Ft]),_=G,y=Z,T=lt,E=Ft),(xe.equals(R)===!1||Le!==C)&&(r.blendColor(xe.r,xe.g,xe.b,Le),R.copy(xe),C=Le),g=L,S=!1}function tn(L,ot){L.side===pn?It(r.CULL_FACE):at(r.CULL_FACE);let G=L.side===Re;ot&&(G=!G),qt(G),L.blending===us&&L.transparent===!1?U(ai):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let Z=L.stencilWrite;a.setTest(Z),Z&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),he(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(r.SAMPLE_ALPHA_TO_COVERAGE):It(r.SAMPLE_ALPHA_TO_COVERAGE)}function qt(L){b!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),b=L)}function Yt(L){L!==ep?(at(r.CULL_FACE),L!==P&&(L===Hh?r.cullFace(r.BACK):L===np?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):It(r.CULL_FACE),P=L}function Rt(L){L!==F&&(W&&r.lineWidth(L),F=L)}function he(L,ot,G){L?(at(r.POLYGON_OFFSET_FILL),(k!==ot||V!==G)&&(r.polygonOffset(ot,G),k=ot,V=G)):It(r.POLYGON_OFFSET_FILL)}function At(L){L?at(r.SCISSOR_TEST):It(r.SCISSOR_TEST)}function A(L){L===void 0&&(L=r.TEXTURE0+Y-1),st!==L&&(r.activeTexture(L),st=L)}function M(L,ot,G){G===void 0&&(st===null?G=r.TEXTURE0+Y-1:G=st);let Z=ut[G];Z===void 0&&(Z={type:void 0,texture:void 0},ut[G]=Z),(Z.type!==L||Z.texture!==ot)&&(st!==G&&(r.activeTexture(G),st=G),r.bindTexture(L,ot||Mt[L]),Z.type=L,Z.texture=ot)}function O(){let L=ut[st];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{r.compressedTexImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{r.texSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{r.texSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Jt(){try{r.texStorage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(L){Ut.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Ut.copy(L))}function gt(L){X.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function $t(L,ot){let G=l.get(ot);G===void 0&&(G=new WeakMap,l.set(ot,G));let Z=G.get(L);Z===void 0&&(Z=r.getUniformBlockIndex(ot,L.name),G.set(L,Z))}function zt(L,ot){let Z=l.get(ot).get(L);c.get(ot)!==Z&&(r.uniformBlockBinding(ot,Z,L.__bindingPointIndex),c.set(ot,Z))}function ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,ut={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,T=null,E=null,R=new dt(0,0,0),C=0,S=!1,b=null,P=null,F=null,k=null,V=null,Ut.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:at,disable:It,bindFramebuffer:kt,drawBuffers:Gt,useProgram:pe,setBlending:U,setMaterial:tn,setFlipSided:qt,setCullFace:Yt,setLineWidth:Rt,setPolygonOffset:he,setScissorTest:At,activeTexture:A,bindTexture:M,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:K,texImage2D:mt,texImage3D:Ct,updateUBOMapping:$t,uniformBlockBinding:zt,texStorage2D:Jt,texStorage3D:et,texSubImage2D:q,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Pt,viewport:gt,reset:ce}}function ku(r,t,e,n){let i=Z_(n);switch(e){case cf:return r*t;case hf:return r*t;case uf:return r*t*2;case pl:return r*t/i.components*i.byteLength;case Uo:return r*t/i.components*i.byteLength;case ff:return r*t*2/i.components*i.byteLength;case ml:return r*t*2/i.components*i.byteLength;case lf:return r*t*3/i.components*i.byteLength;case qe:return r*t*4/i.components*i.byteLength;case gl:return r*t*4/i.components*i.byteLength;case eo:case no:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case rc:case ac:return Math.max(r,16)*Math.max(t,8)/4;case sc:case oc:return Math.max(r,8)*Math.max(t,8)/2;case cc:case lc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ro:case Ec:case Tc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case df:case Ac:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Rc:case Cc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z_(r){switch(r){case Vn:case rf:return{byteLength:1,components:1};case cr:case of:case vr:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case li:case ul:case Je:return{byteLength:4,components:1};case af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function K_(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return f?new OffscreenCanvas(A,M):lr("canvas")}function x(A,M,O){let $=1,K=At(A);if((K.width>O||K.height>O)&&($=O/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor($*K.width),St=Math.floor($*K.height);u===void 0&&(u=p(q,St));let ct=M?p(q,St):u;return ct.width=q,ct.height=St,ct.getContext("2d").drawImage(A,0,0,q,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+St+")."),ct}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){r.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(A,M,O,$,K=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=M;if(M===r.RED&&(O===r.FLOAT&&(q=r.R32F),O===r.HALF_FLOAT&&(q=r.R16F),O===r.UNSIGNED_BYTE&&(q=r.R8)),M===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.R8UI),O===r.UNSIGNED_SHORT&&(q=r.R16UI),O===r.UNSIGNED_INT&&(q=r.R32UI),O===r.BYTE&&(q=r.R8I),O===r.SHORT&&(q=r.R16I),O===r.INT&&(q=r.R32I)),M===r.RG&&(O===r.FLOAT&&(q=r.RG32F),O===r.HALF_FLOAT&&(q=r.RG16F),O===r.UNSIGNED_BYTE&&(q=r.RG8)),M===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.RG8UI),O===r.UNSIGNED_SHORT&&(q=r.RG16UI),O===r.UNSIGNED_INT&&(q=r.RG32UI),O===r.BYTE&&(q=r.RG8I),O===r.SHORT&&(q=r.RG16I),O===r.INT&&(q=r.RG32I)),M===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.RGB8UI),O===r.UNSIGNED_SHORT&&(q=r.RGB16UI),O===r.UNSIGNED_INT&&(q=r.RGB32UI),O===r.BYTE&&(q=r.RGB8I),O===r.SHORT&&(q=r.RGB16I),O===r.INT&&(q=r.RGB32I)),M===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),O===r.UNSIGNED_INT&&(q=r.RGBA32UI),O===r.BYTE&&(q=r.RGBA8I),O===r.SHORT&&(q=r.RGBA16I),O===r.INT&&(q=r.RGBA32I)),M===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),M===r.RGBA){let St=K?Fo:Wt.getTransfer($);O===r.FLOAT&&(q=r.RGBA32F),O===r.HALF_FLOAT&&(q=r.RGBA16F),O===r.UNSIGNED_BYTE&&(q=St===se?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(A,M){let O;return A?M===null||M===li||M===_s?O=r.DEPTH24_STENCIL8:M===Je?O=r.DEPTH32F_STENCIL8:M===cr&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===li||M===_s?O=r.DEPTH_COMPONENT24:M===Je?O=r.DEPTH_COMPONENT32F:M===cr&&(O=r.DEPTH_COMPONENT16),O}function T(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Fe&&A.minFilter!==Xe?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){let M=A.target;M.removeEventListener("dispose",E),C(M),M.isVideoTexture&&h.delete(M)}function R(A){let M=A.target;M.removeEventListener("dispose",R),b(M)}function C(A){let M=n.get(A);if(M.__webglInit===void 0)return;let O=A.source,$=d.get(O);if($){let K=$[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(A),Object.keys($).length===0&&d.delete(O)}n.remove(A)}function S(A){let M=n.get(A);r.deleteTexture(M.__webglTexture);let O=A.source,$=d.get(O);delete $[M.__cacheKey],o.memory.textures--}function b(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let K=0;K<M.__webglFramebuffer[$].length;K++)r.deleteFramebuffer(M.__webglFramebuffer[$][K]);else r.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)r.deleteFramebuffer(M.__webglFramebuffer[$]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=A.textures;for(let $=0,K=O.length;$<K;$++){let q=n.get(O[$]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[$])}n.remove(A)}let P=0;function F(){P=0}function k(){let A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function V(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Y(A,M){let O=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,A,M);return}}e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+M)}function W(A,M){let O=n.get(A);if(A.version>0&&O.__version!==A.version){X(O,A,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+M)}function tt(A,M){let O=n.get(A);if(A.version>0&&O.__version!==A.version){X(O,A,M);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+M)}function H(A,M){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Q(O,A,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+M)}let st={[wn]:r.REPEAT,[Bn]:r.CLAMP_TO_EDGE,[ar]:r.MIRRORED_REPEAT},ut={[Fe]:r.NEAREST,[hl]:r.NEAREST_MIPMAP_NEAREST,[as]:r.NEAREST_MIPMAP_LINEAR,[Xe]:r.LINEAR,[ir]:r.LINEAR_MIPMAP_NEAREST,[Mn]:r.LINEAR_MIPMAP_LINEAR},bt={[Op]:r.NEVER,[Wp]:r.ALWAYS,[Bp]:r.LESS,[_f]:r.LEQUAL,[zp]:r.EQUAL,[Gp]:r.GEQUAL,[Hp]:r.GREATER,[Vp]:r.NOTEQUAL};function Bt(A,M){if(M.type===Je&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Xe||M.magFilter===ir||M.magFilter===as||M.magFilter===Mn||M.minFilter===Xe||M.minFilter===ir||M.minFilter===as||M.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,st[M.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,st[M.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,st[M.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,ut[M.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,ut[M.minFilter]),M.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Fe||M.minFilter!==as&&M.minFilter!==Mn||M.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ut(A,M){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",E));let $=M.source,K=d.get($);K===void 0&&(K={},d.set($,K));let q=V(M);if(q!==A.__cacheKey){K[q]===void 0&&(K[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[q].usedTimes++;let St=K[A.__cacheKey];St!==void 0&&(K[A.__cacheKey].usedTimes--,St.usedTimes===0&&S(M)),A.__cacheKey=q,A.__webglTexture=K[q].texture}return O}function X(A,M,O){let $=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=r.TEXTURE_3D);let K=Ut(A,M),q=M.source;e.bindTexture($,A.__webglTexture,r.TEXTURE0+O);let St=n.get(q);if(q.version!==St.__version||K===!0){e.activeTexture(r.TEXTURE0+O);let ct=Wt.getPrimaries(Wt.workingColorSpace),pt=M.colorSpace===ri?null:Wt.getPrimaries(M.colorSpace),Jt=M.colorSpace===ri||ct===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let et=x(M.image,!1,i.maxTextureSize);et=he(M,et);let mt=s.convert(M.format,M.colorSpace),Ct=s.convert(M.type),Pt=y(M.internalFormat,mt,Ct,M.colorSpace,M.isVideoTexture);Bt($,M);let gt,$t=M.mipmaps,zt=M.isVideoTexture!==!0,ce=St.__version===void 0||K===!0,L=q.dataReady,ot=T(M,et);if(M.isDepthTexture)Pt=v(M.format===vs,M.type),ce&&(zt?e.texStorage2D(r.TEXTURE_2D,1,Pt,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,Pt,et.width,et.height,0,mt,Ct,null));else if(M.isDataTexture)if($t.length>0){zt&&ce&&e.texStorage2D(r.TEXTURE_2D,ot,Pt,$t[0].width,$t[0].height);for(let G=0,Z=$t.length;G<Z;G++)gt=$t[G],zt?L&&e.texSubImage2D(r.TEXTURE_2D,G,0,0,gt.width,gt.height,mt,Ct,gt.data):e.texImage2D(r.TEXTURE_2D,G,Pt,gt.width,gt.height,0,mt,Ct,gt.data);M.generateMipmaps=!1}else zt?(ce&&e.texStorage2D(r.TEXTURE_2D,ot,Pt,et.width,et.height),L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,mt,Ct,et.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,et.width,et.height,0,mt,Ct,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){zt&&ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Pt,$t[0].width,$t[0].height,et.depth);for(let G=0,Z=$t.length;G<Z;G++)if(gt=$t[G],M.format!==qe)if(mt!==null)if(zt){if(L)if(M.layerUpdates.size>0){let ft=ku(gt.width,gt.height,M.format,M.type);for(let lt of M.layerUpdates){let Ft=gt.data.subarray(lt*ft/gt.data.BYTES_PER_ELEMENT,(lt+1)*ft/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,lt,gt.width,gt.height,1,mt,Ft)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,G,Pt,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?L&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,0,gt.width,gt.height,et.depth,mt,Ct,gt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,G,Pt,gt.width,gt.height,et.depth,0,mt,Ct,gt.data)}else{zt&&ce&&e.texStorage2D(r.TEXTURE_2D,ot,Pt,$t[0].width,$t[0].height);for(let G=0,Z=$t.length;G<Z;G++)gt=$t[G],M.format!==qe?mt!==null?zt?L&&e.compressedTexSubImage2D(r.TEXTURE_2D,G,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(r.TEXTURE_2D,G,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?L&&e.texSubImage2D(r.TEXTURE_2D,G,0,0,gt.width,gt.height,mt,Ct,gt.data):e.texImage2D(r.TEXTURE_2D,G,Pt,gt.width,gt.height,0,mt,Ct,gt.data)}else if(M.isDataArrayTexture)if(zt){if(ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Pt,et.width,et.height,et.depth),L)if(M.layerUpdates.size>0){let G=ku(et.width,et.height,M.format,M.type);for(let Z of M.layerUpdates){let ft=et.data.subarray(Z*G/et.data.BYTES_PER_ELEMENT,(Z+1)*G/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,et.width,et.height,1,mt,Ct,ft)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(M.isData3DTexture)zt?(ce&&e.texStorage3D(r.TEXTURE_3D,ot,Pt,et.width,et.height,et.depth),L&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(M.isFramebufferTexture){if(ce)if(zt)e.texStorage2D(r.TEXTURE_2D,ot,Pt,et.width,et.height);else{let G=et.width,Z=et.height;for(let ft=0;ft<ot;ft++)e.texImage2D(r.TEXTURE_2D,ft,Pt,G,Z,0,mt,Ct,null),G>>=1,Z>>=1}}else if($t.length>0){if(zt&&ce){let G=At($t[0]);e.texStorage2D(r.TEXTURE_2D,ot,Pt,G.width,G.height)}for(let G=0,Z=$t.length;G<Z;G++)gt=$t[G],zt?L&&e.texSubImage2D(r.TEXTURE_2D,G,0,0,mt,Ct,gt):e.texImage2D(r.TEXTURE_2D,G,Pt,mt,Ct,gt);M.generateMipmaps=!1}else if(zt){if(ce){let G=At(et);e.texStorage2D(r.TEXTURE_2D,ot,Pt,G.width,G.height)}L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,mt,Ct,et)}else e.texImage2D(r.TEXTURE_2D,0,Pt,mt,Ct,et);g(M)&&m($),St.__version=q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Q(A,M,O){if(M.image.length!==6)return;let $=Ut(A,M),K=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+O);let q=n.get(K);if(K.version!==q.__version||$===!0){e.activeTexture(r.TEXTURE0+O);let St=Wt.getPrimaries(Wt.workingColorSpace),ct=M.colorSpace===ri?null:Wt.getPrimaries(M.colorSpace),pt=M.colorSpace===ri||St===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!Jt&&!et?mt[Z]=x(M.image[Z],!0,i.maxCubemapSize):mt[Z]=et?M.image[Z].image:M.image[Z],mt[Z]=he(M,mt[Z]);let Ct=mt[0],Pt=s.convert(M.format,M.colorSpace),gt=s.convert(M.type),$t=y(M.internalFormat,Pt,gt,M.colorSpace),zt=M.isVideoTexture!==!0,ce=q.__version===void 0||$===!0,L=K.dataReady,ot=T(M,Ct);Bt(r.TEXTURE_CUBE_MAP,M);let G;if(Jt){zt&&ce&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,$t,Ct.width,Ct.height);for(let Z=0;Z<6;Z++){G=mt[Z].mipmaps;for(let ft=0;ft<G.length;ft++){let lt=G[ft];M.format!==qe?Pt!==null?zt?L&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,lt.width,lt.height,Pt,lt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,$t,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,lt.width,lt.height,Pt,gt,lt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,$t,lt.width,lt.height,0,Pt,gt,lt.data)}}}else{if(G=M.mipmaps,zt&&ce){G.length>0&&ot++;let Z=At(mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,$t,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(et){zt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,Pt,gt,mt[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,$t,mt[Z].width,mt[Z].height,0,Pt,gt,mt[Z].data);for(let ft=0;ft<G.length;ft++){let Ft=G[ft].image[Z].image;zt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,Ft.width,Ft.height,Pt,gt,Ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,$t,Ft.width,Ft.height,0,Pt,gt,Ft.data)}}else{zt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Pt,gt,mt[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,$t,Pt,gt,mt[Z]);for(let ft=0;ft<G.length;ft++){let lt=G[ft];zt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,Pt,gt,lt.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,$t,Pt,gt,lt.image[Z])}}}g(M)&&m(r.TEXTURE_CUBE_MAP),q.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Mt(A,M,O,$,K,q){let St=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),pt=y(O.internalFormat,St,ct,O.colorSpace),Jt=n.get(M),et=n.get(O);if(et.__renderTarget=M,!Jt.__hasExternalTextures){let mt=Math.max(1,M.width>>q),Ct=Math.max(1,M.height>>q);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?e.texImage3D(K,q,pt,mt,Ct,M.depth,0,St,ct,null):e.texImage2D(K,q,pt,mt,Ct,0,St,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),Yt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,K,et.__webglTexture,0,qt(M)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,K,et.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function at(A,M,O){if(r.bindRenderbuffer(r.RENDERBUFFER,A),M.depthBuffer){let $=M.depthTexture,K=$&&$.isDepthTexture?$.type:null,q=v(M.stencilBuffer,K),St=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=qt(M);Yt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,q,M.width,M.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,q,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,q,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,A)}else{let $=M.textures;for(let K=0;K<$.length;K++){let q=$[K],St=s.convert(q.format,q.colorSpace),ct=s.convert(q.type),pt=y(q.internalFormat,St,ct,q.colorSpace),Jt=qt(M);O&&Yt(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt,pt,M.width,M.height):Yt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Jt,pt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,pt,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function It(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);let K=$.__webglTexture,q=qt(M);if(M.depthTexture.format===fs)Yt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else if(M.depthTexture.format===vs)Yt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function kt(A){let M=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=$}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");It(M.__webglFramebuffer,A)}else if(O){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=r.createRenderbuffer(),at(M.__webglDepthbuffer[$],A,!1);else{let K=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,q)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),at(M.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,K)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Gt(A,M,O){let $=n.get(A);M!==void 0&&Mt($.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&kt(A)}function pe(A){let M=A.texture,O=n.get(A),$=n.get(M);A.addEventListener("dispose",R);let K=A.textures,q=A.isWebGLCubeRenderTarget===!0,St=K.length>1;if(St||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=M.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let pt=0;pt<M.mipmaps.length;pt++)O.__webglFramebuffer[ct][pt]=r.createFramebuffer()}else O.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)O.__webglFramebuffer[ct]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(St)for(let ct=0,pt=K.length;ct<pt;ct++){let Jt=n.get(K[ct]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&Yt(A)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<K.length;ct++){let pt=K[ct];O.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);let Jt=s.convert(pt.format,pt.colorSpace),et=s.convert(pt.type),mt=y(pt.internalFormat,Jt,et,pt.colorSpace,A.isXRRenderTarget===!0),Ct=qt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,mt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),at(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Bt(r.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)Mt(O.__webglFramebuffer[ct][pt],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else Mt(O.__webglFramebuffer[ct],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(M)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,pt=K.length;ct<pt;ct++){let Jt=K[ct],et=n.get(Jt);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Bt(r.TEXTURE_2D,Jt),Mt(O.__webglFramebuffer,A,Jt,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),g(Jt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),Bt(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)Mt(O.__webglFramebuffer[pt],A,M,r.COLOR_ATTACHMENT0,ct,pt);else Mt(O.__webglFramebuffer,A,M,r.COLOR_ATTACHMENT0,ct,0);g(M)&&m(ct),e.unbindTexture()}A.depthBuffer&&kt(A)}function Kt(A){let M=A.textures;for(let O=0,$=M.length;O<$;O++){let K=M[O];if(g(K)){let q=_(A),St=n.get(K).__webglTexture;e.bindTexture(q,St),m(q),e.unbindTexture()}}}let ve=[],U=[];function tn(A){if(A.samples>0){if(Yt(A)===!1){let M=A.textures,O=A.width,$=A.height,K=r.COLOR_BUFFER_BIT,q=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(A),ct=M.length>1;if(ct)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let Jt=n.get(M[pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Jt,0)}r.blitFramebuffer(0,0,O,$,0,0,O,$,K,r.NEAREST),c===!0&&(ve.length=0,U.length=0,ve.push(r.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ve.push(q),U.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let Jt=n.get(M[pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,Jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let M=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function qt(A){return Math.min(i.maxSamples,A.samples)}function Yt(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function he(A,M){let O=A.colorSpace,$=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Be&&O!==ri&&(Wt.getTransfer(O)===se?($!==qe||K!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function At(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=tt,this.setTextureCube=H,this.rebindTextures=Gt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Yt}function J_(r,t){function e(n,i=ri){let s,o=Wt.getTransfer(i);if(n===Vn)return r.UNSIGNED_BYTE;if(n===fl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===af)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return r.BYTE;if(n===of)return r.SHORT;if(n===cr)return r.UNSIGNED_SHORT;if(n===ul)return r.INT;if(n===li)return r.UNSIGNED_INT;if(n===Je)return r.FLOAT;if(n===vr)return r.HALF_FLOAT;if(n===cf)return r.ALPHA;if(n===lf)return r.RGB;if(n===qe)return r.RGBA;if(n===hf)return r.LUMINANCE;if(n===uf)return r.LUMINANCE_ALPHA;if(n===fs)return r.DEPTH_COMPONENT;if(n===vs)return r.DEPTH_STENCIL;if(n===pl)return r.RED;if(n===Uo)return r.RED_INTEGER;if(n===ff)return r.RG;if(n===ml)return r.RG_INTEGER;if(n===gl)return r.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===lc||n===hc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cc||n===lc)return o===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===bc||n===Mc||n===Sc||n===wc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===uc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===Ec||n===Tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ro)return o===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===df||n===Ac||n===Rc||n===Cc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ro)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Wc=class extends Me{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},j_={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Se,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:Q_,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Gn{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=new Xc,g=e.getContextAttributes(),m=null,_=null,y=[],v=[],T=new Nt,E=null,R=new Me;R.viewport=new jt;let C=new Me;C.viewport=new jt;let S=[R,C],b=new Wc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=y[X];return Q===void 0&&(Q=new or,y[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=y[X];return Q===void 0&&(Q=new or,y[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=y[X];return Q===void 0&&(Q=new or,y[X]=Q),Q.getHandSpace()};function k(X){let Q=v.indexOf(X.inputSource);if(Q===-1)return;let Mt=y[Q];Mt!==void 0&&(Mt.update(X.inputSource,X.frame,l||o),Mt.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Y);for(let X=0;X<y.length;X++){let Q=v[X];Q!==null&&(v[X]=null,y[X].disconnect(Q))}P=null,F=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,_=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new xn(f.framebufferWidth,f.framebufferHeight,{format:qe,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,Mt=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?vs:fs,Mt=g.stencil?_s:li);let It={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new xn(d.textureWidth,d.textureHeight,{format:qe,type:Vn,depthTexture:new _o(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(X){for(let Q=0;Q<X.removed.length;Q++){let Mt=X.removed[Q],at=v.indexOf(Mt);at>=0&&(v[at]=null,y[at].disconnect(Mt))}for(let Q=0;Q<X.added.length;Q++){let Mt=X.added[Q],at=v.indexOf(Mt);if(at===-1){for(let kt=0;kt<y.length;kt++)if(kt>=v.length){v.push(Mt),at=kt;break}else if(v[kt]===null){v[kt]=Mt,at=kt;break}if(at===-1)break}let It=y[at];It&&It.connect(Mt)}}let W=new I,tt=new I;function H(X,Q,Mt){W.setFromMatrixPosition(Q.matrixWorld),tt.setFromMatrixPosition(Mt.matrixWorld);let at=W.distanceTo(tt),It=Q.projectionMatrix.elements,kt=Mt.projectionMatrix.elements,Gt=It[14]/(It[10]-1),pe=It[14]/(It[10]+1),Kt=(It[9]+1)/It[5],ve=(It[9]-1)/It[5],U=(It[8]-1)/It[0],tn=(kt[8]+1)/kt[0],qt=Gt*U,Yt=Gt*tn,Rt=at/(-U+tn),he=Rt*-U;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(he),X.translateZ(Rt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),It[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let At=Gt+Rt,A=pe+Rt,M=qt-he,O=Yt+(at-he),$=Kt*pe/A*At,K=ve*pe/A*At;X.projectionMatrix.makePerspective(M,O,$,K,At,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function st(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Q=X.near,Mt=X.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),b.near=C.near=R.near=Q,b.far=C.far=R.far=Mt,(P!==b.near||F!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,F=b.far),R.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,b.layers.mask=R.layers.mask|C.layers.mask;let at=X.parent,It=b.cameras;st(b,at);for(let kt=0;kt<It.length;kt++)st(It[kt],at);It.length===2?H(b,R,C):b.projectionMatrix.copy(R.projectionMatrix),ut(X,b,at)};function ut(X,Q,Mt){Mt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(Mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ms*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let bt=null;function Bt(X,Q){if(h=Q.getViewerPose(l||o),p=Q,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let at=!1;Mt.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let kt=0;kt<Mt.length;kt++){let Gt=Mt[kt],pe=null;if(f!==null)pe=f.getViewport(Gt);else{let ve=u.getViewSubImage(d,Gt);pe=ve.viewport,kt===0&&(t.setRenderTargetTextures(_,ve.colorTexture,d.ignoreDepthValues?void 0:ve.depthStencilTexture),t.setRenderTarget(_))}let Kt=S[kt];Kt===void 0&&(Kt=new Me,Kt.layers.enable(kt),Kt.viewport=new jt,S[kt]=Kt),Kt.matrix.fromArray(Gt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Gt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(pe.x,pe.y,pe.width,pe.height),kt===0&&(b.matrix.copy(Kt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),at===!0&&b.cameras.push(Kt)}let It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){let kt=u.getDepthInformation(Mt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,i.renderState)}}for(let Mt=0;Mt<y.length;Mt++){let at=v[Mt],It=y[Mt];at!==null&&It!==void 0&&It.update(at,Q,l||o)}bt&&bt(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let Ut=new Mf;Ut.setAnimationLoop(Bt),this.setAnimationLoop=function(X){bt=X},this.dispose=function(){}}},Ei=new sn,ev=new Et;function nv(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,bf(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Re&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Re&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Ei.copy(v),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),g.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Ei)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Re&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iv(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=i[_.id];v===void 0&&(p(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(_,T);let E=t.render.frame;s[_.id]!==E&&(d(_),s[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let v=r.createBuffer(),T=_.__size,E=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,T,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],v=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let E=0,R=v.length;E<R;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,b=C.length;S<b;S++){let P=C[S];if(f(P,E,S,T)===!0){let F=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],V=0;for(let Y=0;Y<k.length;Y++){let W=k[Y],tt=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,F+V,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,y,v,T){let E=_.value,R=y+"_"+v;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{let C=T[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function p(_){let y=_.uniforms,v=0,T=16;for(let R=0,C=y.length;R<C;R++){let S=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,P=S.length;b<P;b++){let F=S[b],k=Array.isArray(F.value)?F.value:[F.value];for(let V=0,Y=k.length;V<Y;V++){let W=k[V],tt=x(W),H=v%T,st=H%tt.boundary,ut=H+st;v+=st,ut!==0&&T-ut<tt.storage&&(v+=T-ut),F.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=tt.storage}}}let E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:c,update:l,dispose:m}}var vo=class{constructor(t={}){let{canvas:e=am(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ae,this.toneMapping=ci,this.toneMappingExposure=1;let v=this,T=!1,E=0,R=0,C=null,S=-1,b=null,P=new jt,F=new jt,k=null,V=new dt(0),Y=0,W=e.width,tt=e.height,H=1,st=null,ut=null,bt=new jt(0,0,W,tt),Bt=new jt(0,0,W,tt),Ut=!1,X=new Es,Q=!1,Mt=!1,at=new Et,It=new Et,kt=new I,Gt=new jt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function ve(){return C===null?H:1}let U=n;function tn(w,D){return e.getContext(w,D)}try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){let D="webgl2";if(U=tn(D,w),U===null)throw tn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,Yt,Rt,he,At,A,M,O,$,K,q,St,ct,pt,Jt,et,mt,Ct,Pt,gt,$t,zt,ce,L;function ot(){qt=new vx(U),qt.init(),zt=new J_(U,qt),Yt=new dx(U,qt,t,zt),Rt=new $_(U,qt),Yt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),he=new Mx(U),At=new U_,A=new K_(U,qt,Rt,At,Yt,zt,he),M=new mx(v),O=new _x(v),$=new Cm(U),ce=new ux(U,$),K=new yx(U,$,he,ce),q=new wx(U,K,$,he),Pt=new Sx(U,Yt,A),et=new px(At),St=new N_(v,M,O,qt,Yt,ce,et),ct=new nv(v,At),pt=new F_,Jt=new G_(qt),Ct=new hx(v,M,O,Rt,q,f,c),mt=new q_(v,q,Yt),L=new iv(U,he,Yt,Rt),gt=new fx(U,qt,he),$t=new bx(U,qt,he),he.programs=St.programs,v.capabilities=Yt,v.extensions=qt,v.properties=At,v.renderLists=pt,v.shadowMap=mt,v.state=Rt,v.info=he}ot();let G=new qc(v,U);this.xr=G,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(W,tt,!1))},this.getSize=function(w){return w.set(W,tt)},this.setSize=function(w,D,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,tt=D,e.width=Math.floor(w*H),e.height=Math.floor(D*H),B===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(W*H,tt*H).floor()},this.setDrawingBufferSize=function(w,D,B){W=w,tt=D,H=B,e.width=Math.floor(w*B),e.height=Math.floor(D*B),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(bt)},this.setViewport=function(w,D,B,z){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,D,B,z),Rt.viewport(P.copy(bt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Bt)},this.setScissor=function(w,D,B,z){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,D,B,z),Rt.scissor(F.copy(Bt).multiplyScalar(H).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){Rt.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(w=!0,D=!0,B=!0){let z=0;if(w){let N=!1;if(C!==null){let nt=C.texture.format;N=nt===gl||nt===ml||nt===Uo}if(N){let nt=C.texture.type,ht=nt===Vn||nt===li||nt===cr||nt===_s||nt===fl||nt===dl,_t=Ct.getClearColor(),vt=Ct.getClearAlpha(),Lt=_t.r,Ot=_t.g,yt=_t.b;ht?(p[0]=Lt,p[1]=Ot,p[2]=yt,p[3]=vt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Lt,x[1]=Ot,x[2]=yt,x[3]=vt,U.clearBufferiv(U.COLOR,0,x))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT),B&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),pt.dispose(),Jt.dispose(),At.dispose(),M.dispose(),O.dispose(),q.dispose(),ce.dispose(),L.dispose(),St.dispose(),G.dispose(),G.removeEventListener("sessionstart",Dh),G.removeEventListener("sessionend",Nh),vi.stop()};function Z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=he.autoReset,D=mt.enabled,B=mt.autoUpdate,z=mt.needsUpdate,N=mt.type;ot(),he.autoReset=w,mt.enabled=D,mt.autoUpdate=B,mt.needsUpdate=z,mt.type=N}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ft(w){let D=w.target;D.removeEventListener("dispose",Ft),xe(D)}function xe(w){Le(w),At.remove(w)}function Le(w){let D=At.get(w).programs;D!==void 0&&(D.forEach(function(B){St.releaseProgram(B)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,B,z,N,nt){D===null&&(D=pe);let ht=N.isMesh&&N.matrixWorld.determinant()<0,_t=jd(w,D,B,z,N);Rt.setMaterial(z,ht);let vt=B.index,Lt=1;if(z.wireframe===!0){if(vt=K.getWireframeAttribute(B),vt===void 0)return;Lt=2}let Ot=B.drawRange,yt=B.attributes.position,Qt=Ot.start*Lt,le=(Ot.start+Ot.count)*Lt;nt!==null&&(Qt=Math.max(Qt,nt.start*Lt),le=Math.min(le,(nt.start+nt.count)*Lt)),vt!==null?(Qt=Math.max(Qt,0),le=Math.min(le,vt.count)):yt!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,yt.count));let ue=le-Qt;if(ue<0||ue===1/0)return;ce.setup(N,z,_t,B,vt);let Ge,te=gt;if(vt!==null&&(Ge=$.get(vt),te=$t,te.setIndex(Ge)),N.isMesh)z.wireframe===!0?(Rt.setLineWidth(z.wireframeLinewidth*ve()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(N.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),Rt.setLineWidth(wt*ve()),N.isLineSegments?te.setMode(U.LINES):N.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else N.isPoints?te.setMode(U.POINTS):N.isSprite&&te.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)te.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))te.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let wt=N._multiDrawStarts,In=N._multiDrawCounts,ee=N._multiDrawCount,hn=vt?$.get(vt).bytesPerElement:1,qi=At.get(z).currentProgram.getUniforms();for(let $e=0;$e<ee;$e++)qi.setValue(U,"_gl_DrawID",$e),te.render(wt[$e]/hn,In[$e])}else if(N.isInstancedMesh)te.renderInstances(Qt,ue,N.count);else if(B.isInstancedBufferGeometry){let wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,In=Math.min(B.instanceCount,wt);te.renderInstances(Qt,ue,In)}else te.render(Qt,ue)};function ne(w,D,B){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=Re,w.needsUpdate=!0,Er(w,D,B),w.side=Sn,w.needsUpdate=!0,Er(w,D,B),w.side=pn):Er(w,D,B)}this.compile=function(w,D,B=null){B===null&&(B=w),m=Jt.get(B),m.init(D),y.push(m),B.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),w!==B&&w.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let z=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let nt=N.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){let _t=nt[ht];ne(_t,B,N),z.add(_t)}else ne(nt,B,N),z.add(nt)}),y.pop(),m=null,z},this.compileAsync=function(w,D,B=null){let z=this.compile(w,D,B);return new Promise(N=>{function nt(){if(z.forEach(function(ht){At.get(ht).currentProgram.isReady()&&z.delete(ht)}),z.size===0){N(w);return}setTimeout(nt,10)}qt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ln=null;function Cn(w){ln&&ln(w)}function Dh(){vi.stop()}function Nh(){vi.start()}let vi=new Mf;vi.setAnimationLoop(Cn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(w){ln=w,G.setAnimationLoop(w),w===null?vi.stop():vi.start()},G.addEventListener("sessionstart",Dh),G.addEventListener("sessionend",Nh),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,D,C),m=Jt.get(w,y.length),m.init(D),y.push(m),It.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),X.setFromProjectionMatrix(It),Mt=this.localClippingEnabled,Q=et.init(this.clippingPlanes,Mt),g=pt.get(w,_.length),g.init(),_.push(g),G.enabled===!0&&G.isPresenting===!0){let nt=v.xr.getDepthSensingMesh();nt!==null&&ua(nt,D,-1/0,v.sortObjects)}ua(w,D,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(st,ut),Kt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Kt&&Ct.addToRenderList(g,w),this.info.render.frame++,Q===!0&&et.beginShadows();let B=m.state.shadowsArray;mt.render(B,w,D),Q===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,N=g.transmissive;if(m.setupLights(),D.isArrayCamera){let nt=D.cameras;if(N.length>0)for(let ht=0,_t=nt.length;ht<_t;ht++){let vt=nt[ht];kh(z,N,w,vt)}Kt&&Ct.render(w);for(let ht=0,_t=nt.length;ht<_t;ht++){let vt=nt[ht];Uh(g,w,vt,vt.viewport)}}else N.length>0&&kh(z,N,w,D),Kt&&Ct.render(w),Uh(g,w,D);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,D),ce.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],Q===!0&&et.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ua(w,D,B,z){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){z&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);let ht=q.update(w),_t=w.material;_t.visible&&g.push(w,ht,_t,B,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let ht=q.update(w),_t=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Gt.copy(ht.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(_t)){let vt=ht.groups;for(let Lt=0,Ot=vt.length;Lt<Ot;Lt++){let yt=vt[Lt],Qt=_t[yt.materialIndex];Qt&&Qt.visible&&g.push(w,ht,Qt,B,Gt.z,yt)}}else _t.visible&&g.push(w,ht,_t,B,Gt.z,null)}}let nt=w.children;for(let ht=0,_t=nt.length;ht<_t;ht++)ua(nt[ht],D,B,z)}function Uh(w,D,B,z){let N=w.opaque,nt=w.transmissive,ht=w.transparent;m.setupLightsView(B),Q===!0&&et.setGlobalState(v.clippingPlanes,B),z&&Rt.viewport(P.copy(z)),N.length>0&&wr(N,D,B),nt.length>0&&wr(nt,D,B),ht.length>0&&wr(ht,D,B),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function kh(w,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new xn(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?vr:Vn,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let nt=m.state.transmissionRenderTarget[z.id],ht=z.viewport||P;nt.setSize(ht.z,ht.w);let _t=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor(V),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&Ct.render(B);let vt=v.toneMapping;v.toneMapping=ci;let Lt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),Q===!0&&et.setGlobalState(v.clippingPlanes,z),wr(w,B,z),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let yt=0,Qt=D.length;yt<Qt;yt++){let le=D[yt],ue=le.object,Ge=le.geometry,te=le.material,wt=le.group;if(te.side===pn&&ue.layers.test(z.layers)){let In=te.side;te.side=Re,te.needsUpdate=!0,Fh(ue,B,z,Ge,te,wt),te.side=In,te.needsUpdate=!0,Ot=!0}}Ot===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt))}v.setRenderTarget(_t),v.setClearColor(V,Y),Lt!==void 0&&(z.viewport=Lt),v.toneMapping=vt}function wr(w,D,B){let z=D.isScene===!0?D.overrideMaterial:null;for(let N=0,nt=w.length;N<nt;N++){let ht=w[N],_t=ht.object,vt=ht.geometry,Lt=z===null?ht.material:z,Ot=ht.group;_t.layers.test(B.layers)&&Fh(_t,D,B,vt,Lt,Ot)}}function Fh(w,D,B,z,N,nt){w.onBeforeRender(v,D,B,z,N,nt),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,D,B,z,w,nt),N.transparent===!0&&N.side===pn&&N.forceSinglePass===!1?(N.side=Re,N.needsUpdate=!0,v.renderBufferDirect(B,D,z,N,w,nt),N.side=Sn,N.needsUpdate=!0,v.renderBufferDirect(B,D,z,N,w,nt),N.side=pn):v.renderBufferDirect(B,D,z,N,w,nt),w.onAfterRender(v,D,B,z,N,nt)}function Er(w,D,B){D.isScene!==!0&&(D=pe);let z=At.get(w),N=m.state.lights,nt=m.state.shadowsArray,ht=N.state.version,_t=St.getParameters(w,N.state,nt,D,B),vt=St.getProgramCacheKey(_t),Lt=z.programs;z.environment=w.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(w.isMeshStandardMaterial?O:M).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",Ft),Lt=new Map,z.programs=Lt);let Ot=Lt.get(vt);if(Ot!==void 0){if(z.currentProgram===Ot&&z.lightsStateVersion===ht)return Bh(w,_t),Ot}else _t.uniforms=St.getUniforms(w),w.onBeforeCompile(_t,v),Ot=St.acquireProgram(_t,vt),Lt.set(vt,Ot),z.uniforms=_t.uniforms;let yt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(yt.clippingPlanes=et.uniform),Bh(w,_t),z.needsLights=tp(w),z.lightsStateVersion=ht,z.needsLights&&(yt.ambientLightColor.value=N.state.ambient,yt.lightProbe.value=N.state.probe,yt.directionalLights.value=N.state.directional,yt.directionalLightShadows.value=N.state.directionalShadow,yt.spotLights.value=N.state.spot,yt.spotLightShadows.value=N.state.spotShadow,yt.rectAreaLights.value=N.state.rectArea,yt.ltc_1.value=N.state.rectAreaLTC1,yt.ltc_2.value=N.state.rectAreaLTC2,yt.pointLights.value=N.state.point,yt.pointLightShadows.value=N.state.pointShadow,yt.hemisphereLights.value=N.state.hemi,yt.directionalShadowMap.value=N.state.directionalShadowMap,yt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,yt.spotShadowMap.value=N.state.spotShadowMap,yt.spotLightMatrix.value=N.state.spotLightMatrix,yt.spotLightMap.value=N.state.spotLightMap,yt.pointShadowMap.value=N.state.pointShadowMap,yt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ot,z.uniformsList=null,Ot}function Oh(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=ps.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Bh(w,D){let B=At.get(w);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function jd(w,D,B,z,N){D.isScene!==!0&&(D=pe),A.resetTextureUnits();let nt=D.fog,ht=z.isMeshStandardMaterial?D.environment:null,_t=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Be,vt=(z.isMeshStandardMaterial?O:M).get(z.envMap||ht),Lt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ot=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),yt=!!B.morphAttributes.position,Qt=!!B.morphAttributes.normal,le=!!B.morphAttributes.color,ue=ci;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ue=v.toneMapping);let Ge=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=Ge!==void 0?Ge.length:0,wt=At.get(z),In=m.state.lights;if(Q===!0&&(Mt===!0||w!==b)){let en=w===b&&z.id===S;et.setState(z,w,en)}let ee=!1;z.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==In.state.version||wt.outputColorSpace!==_t||N.isBatchedMesh&&wt.batching===!1||!N.isBatchedMesh&&wt.batching===!0||N.isBatchedMesh&&wt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&wt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&wt.instancing===!1||!N.isInstancedMesh&&wt.instancing===!0||N.isSkinnedMesh&&wt.skinning===!1||!N.isSkinnedMesh&&wt.skinning===!0||N.isInstancedMesh&&wt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&wt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&wt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&wt.instancingMorph===!1&&N.morphTexture!==null||wt.envMap!==vt||z.fog===!0&&wt.fog!==nt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==et.numPlanes||wt.numIntersection!==et.numIntersection)||wt.vertexAlphas!==Lt||wt.vertexTangents!==Ot||wt.morphTargets!==yt||wt.morphNormals!==Qt||wt.morphColors!==le||wt.toneMapping!==ue||wt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,wt.__version=z.version);let hn=wt.currentProgram;ee===!0&&(hn=Er(z,D,N));let qi=!1,$e=!1,Ws=!1,fe=hn.getUniforms(),vn=wt.uniforms;if(Rt.useProgram(hn.program)&&(qi=!0,$e=!0,Ws=!0),z.id!==S&&(S=z.id,$e=!0),qi||b!==w){Rt.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),lm(at),hm(at),fe.setValue(U,"projectionMatrix",at)):fe.setValue(U,"projectionMatrix",w.projectionMatrix),fe.setValue(U,"viewMatrix",w.matrixWorldInverse);let Jn=fe.map.cameraPosition;Jn!==void 0&&Jn.setValue(U,kt.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&fe.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&fe.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,$e=!0,Ws=!0)}if(N.isSkinnedMesh){fe.setOptional(U,N,"bindMatrix"),fe.setOptional(U,N,"bindMatrixInverse");let en=N.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),fe.setValue(U,"boneTexture",en.boneTexture,A))}N.isBatchedMesh&&(fe.setOptional(U,N,"batchingTexture"),fe.setValue(U,"batchingTexture",N._matricesTexture,A),fe.setOptional(U,N,"batchingIdTexture"),fe.setValue(U,"batchingIdTexture",N._indirectTexture,A),fe.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&fe.setValue(U,"batchingColorTexture",N._colorsTexture,A));let Xs=B.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Pt.update(N,B,hn),($e||wt.receiveShadow!==N.receiveShadow)&&(wt.receiveShadow=N.receiveShadow,fe.setValue(U,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(vn.envMap.value=vt,vn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(vn.envMapIntensity.value=D.environmentIntensity),$e&&(fe.setValue(U,"toneMappingExposure",v.toneMappingExposure),wt.needsLights&&Qd(vn,Ws),nt&&z.fog===!0&&ct.refreshFogUniforms(vn,nt),ct.refreshMaterialUniforms(vn,z,H,tt,m.state.transmissionRenderTarget[w.id]),ps.upload(U,Oh(wt),vn,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ps.upload(U,Oh(wt),vn,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&fe.setValue(U,"center",N.center),fe.setValue(U,"modelViewMatrix",N.modelViewMatrix),fe.setValue(U,"normalMatrix",N.normalMatrix),fe.setValue(U,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let en=z.uniformsGroups;for(let Jn=0,jn=en.length;Jn<jn;Jn++){let zh=en[Jn];L.update(zh,hn),L.bind(zh,hn)}}return hn}function Qd(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function tp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,D,B){At.get(w.texture).__webglTexture=D,At.get(w.depthTexture).__webglTexture=B;let z=At.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let B=At.get(w);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,B=0){C=w,E=D,R=B;let z=!0,N=null,nt=!1,ht=!1;if(w){let vt=At.get(w);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(vt.__hasExternalTextures)A.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let yt=w.depthTexture;if(vt.__boundDepthTexture!==yt){if(yt!==null&&At.has(yt)&&(w.width!==yt.image.width||w.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);let Ot=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?N=Ot[D][B]:N=Ot[D],nt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?N=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[B]:N=Ot,P.copy(w.viewport),F.copy(w.scissor),k=w.scissorTest}else P.copy(bt).multiplyScalar(H).floor(),F.copy(Bt).multiplyScalar(H).floor(),k=Ut;if(Rt.bindFramebuffer(U.FRAMEBUFFER,N)&&z&&Rt.drawBuffers(w,N),Rt.viewport(P),Rt.scissor(F),Rt.setScissorTest(k),nt){let vt=At.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,B)}else if(ht){let vt=At.get(w.texture),Lt=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.__webglTexture,B||0,Lt)}S=-1},this.readRenderTargetPixels=function(w,D,B,z,N,nt,ht){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){Rt.bindFramebuffer(U.FRAMEBUFFER,_t);try{let vt=w.texture,Lt=vt.format,Ot=vt.type;if(!Yt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-z&&B>=0&&B<=w.height-N&&U.readPixels(D,B,z,N,zt.convert(Lt),zt.convert(Ot),nt)}finally{let vt=C!==null?At.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,D,B,z,N,nt,ht){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){let vt=w.texture,Lt=vt.format,Ot=vt.type;if(!Yt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-z&&B>=0&&B<=w.height-N){Rt.bindFramebuffer(U.FRAMEBUFFER,_t);let yt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.bufferData(U.PIXEL_PACK_BUFFER,nt.byteLength,U.STREAM_READ),U.readPixels(D,B,z,N,zt.convert(Lt),zt.convert(Ot),0);let Qt=C!==null?At.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,Qt);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await cm(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,nt),U.deleteBuffer(yt),U.deleteSync(le),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,B=0){w.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let z=Math.pow(2,-B),N=Math.floor(w.image.width*z),nt=Math.floor(w.image.height*z),ht=D!==null?D.x:0,_t=D!==null?D.y:0;A.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,ht,_t,N,nt),Rt.unbindTexture()},this.copyTextureToTexture=function(w,D,B=null,z=null,N=0){w.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],D=arguments[2],N=arguments[3]||0,B=null);let nt,ht,_t,vt,Lt,Ot,yt,Qt,le,ue=w.isCompressedTexture?w.mipmaps[N]:w.image;B!==null?(nt=B.max.x-B.min.x,ht=B.max.y-B.min.y,_t=B.isBox3?B.max.z-B.min.z:1,vt=B.min.x,Lt=B.min.y,Ot=B.isBox3?B.min.z:0):(nt=ue.width,ht=ue.height,_t=ue.depth||1,vt=0,Lt=0,Ot=0),z!==null?(yt=z.x,Qt=z.y,le=z.z):(yt=0,Qt=0,le=0);let Ge=zt.convert(D.format),te=zt.convert(D.type),wt;D.isData3DTexture?(A.setTexture3D(D,0),wt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),wt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),wt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let In=U.getParameter(U.UNPACK_ROW_LENGTH),ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),hn=U.getParameter(U.UNPACK_SKIP_PIXELS),qi=U.getParameter(U.UNPACK_SKIP_ROWS),$e=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Lt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ot);let Ws=w.isDataArrayTexture||w.isData3DTexture,fe=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let vn=At.get(w),Xs=At.get(D),en=At.get(vn.__renderTarget),Jn=At.get(Xs.__renderTarget);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,en.__webglFramebuffer),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let jn=0;jn<_t;jn++)Ws&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(w).__webglTexture,N,Ot+jn),w.isDepthTexture?(fe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.get(D).__webglTexture,N,le+jn),U.blitFramebuffer(vt,Lt,nt,ht,yt,Qt,nt,ht,U.DEPTH_BUFFER_BIT,U.NEAREST)):fe?U.copyTexSubImage3D(wt,N,yt,Qt,le+jn,vt,Lt,nt,ht):U.copyTexSubImage2D(wt,N,yt,Qt,le+jn,vt,Lt,nt,ht);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fe?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(wt,N,yt,Qt,le,nt,ht,_t,Ge,te,ue.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,N,yt,Qt,le,nt,ht,_t,Ge,ue.data):U.texSubImage3D(wt,N,yt,Qt,le,nt,ht,_t,Ge,te,ue):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,yt,Qt,nt,ht,Ge,te,ue.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,yt,Qt,ue.width,ue.height,Ge,ue.data):U.texSubImage2D(U.TEXTURE_2D,N,yt,Qt,nt,ht,Ge,te,ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,In),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,hn),U.pixelStorei(U.UNPACK_SKIP_ROWS,qi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$e),N===0&&D.generateMipmaps&&U.generateMipmap(wt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(w,D,B=null,z=null,N=0){return w.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,w=arguments[2],D=arguments[3],N=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,B,z,N)},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,Rt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var yo=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new dt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Di=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},hr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ze=new I,ur=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fu=new I,Ou=new jt,Bu=new jt,sv=new I,zu=new Et,qr=new I,Ba=new Ie,Hu=new Et,za=new Ss,bo=class extends xt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oe),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qr),this.boundingBox.expandByPoint(qr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ie),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qr),this.boundingSphere.expandByPoint(qr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),t.ray.intersectsSphere(Ba)!==!1&&(Hu.copy(i).invert(),za.copy(t.ray).applyMatrix4(Hu),!(this.boundingBox!==null&&za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,za)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Ou.fromBufferAttribute(i.attributes.skinIndex,t),Bu.fromBufferAttribute(i.attributes.skinWeight,t),Fu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Bu.getComponent(s);if(o!==0){let a=Ou.getComponent(s);zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(sv.copy(Fu).applyMatrix4(zu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},fr=class extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}},Li=class extends Se{constructor(t=null,e=1,n=1,i,s,o,a,c,l=Fe,h=Fe,u,d){super(null,o,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new Et,rv=new Et,Mo=class r{constructor(t=[],e=[]){this.uuid=gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Et;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:rv;Vu.multiplyMatrices(a,e[s]),Vu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Li(e,t,t,qe,Je);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new fr),this.bones.push(o),this.boneInverses.push(new Et().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Ni=class extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new Et,Gu=new Et,Yr=[],Wu=new Oe,ov=new Et,Ks=new xt,Js=new Ie,Ui=class extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ov)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Wu.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ie),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Js.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,os),Gu.multiplyMatrices(n,os),Ks.matrixWorld=Gu,Ks.raycast(t,Yr);for(let o=0,a=Yr.length;o<a;o++){let c=Yr[o];c.instanceId=s,c.object=this,e.push(c)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(i*this.count),i,this.count,pl,Je));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Ha(r,t){return r-t}function av(r,t){return r.z-t.z}function cv(r,t){return t.z-r.z}var Yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},We=new Et,lv=new dt(1,1,1),Va=new Es,$r=new Oe,Ti=new Ie,js=new I,Xu=new I,hv=new I,Ga=new Yc,Ue=new xt,Zr=[];function uv(r,t,e=0){let n=t.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==t.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)t.setComponent(s+e,o,r.getComponent(s,o))}else t.array.set(r.array,e*n);t.needsUpdate=!0}function Ai(r,t){if(r.constructor!==t.constructor){let e=Math.min(r.length,t.length);for(let n=0;n<e;n++)t[n]=r[n]}else{let e=Math.min(r.length,t.length);t.set(new r.constructor(r.buffer,0,e))}}var So=class extends xt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,i){super(new Zt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Li(e,t,t,qe,Je);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Li(e,t,t,Uo,li);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Li(e,t,t,qe,Je);n.colorSpace=Wt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in t.attributes){let o=t.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),u=new re(h,c,l);e.setAttribute(s,u)}if(t.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new re(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),s=e.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oe);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,We),this.getBoundingBoxAt(s,$r).applyMatrix4(We),t.union($r)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ie);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,We),this.getBoundingSphereAt(s,Ti).applyMatrix4(We),t.union(Ti)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ha),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;We.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(lv.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ha),c=this._availableGeometryIds.shift(),s[c]=i):(c=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(c,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),d=n.getAttribute(h);uv(u,d,c);let f=u.itemSize;for(let p=u.count,x=l;p<x;p++){let g=c+p;for(let m=0;m<f;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let d=0;d<o.count;d++)s.setX(h+d,c+o.getX(d));for(let d=o.count,f=u;d<f;d++)s.setX(h+d,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,f=s.index,p=f.array,x=t-u;for(let g=h;g<h+d;g++)p[g]=p[g]+x;f.array.copyWithin(e,h,h+d),f.addUpdateRange(e,d),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=l,d=s.attributes;for(let f in d){let p=d[f],{array:x,itemSize:g}=p;x.copyWithin(t*g,h*g,(h+u)*g),p.addUpdateRange(t*g,u*g)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let s=new Oe,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(js.fromBufferAttribute(a,h))}i.boundingBox=s}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let s=new Ie;this.getBoundingBoxAt(t,$r),$r.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;o&&(u=o.getX(u)),js.fromBufferAttribute(a,u),c=Math.max(c,s.center.distanceToSquared(js))}s.radius=Math.sqrt(c),i.boundingSphere=s}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture,s=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(s,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,s=this._instanceInfo;return t>=s.length||s[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){let n=this._colorsTexture.image.data,i=this._instanceInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){let n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){let n=this._instanceInfo,i=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=i.length||i[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Ha);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),s=new Int32Array(t);Ai(this._multiDrawCounts,i),Ai(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ai(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ai(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Ai(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Zt,this._initializeGeometry(s));let o=this.geometry;s.index&&Ai(s.index.array,o.index.array);for(let a in s.attributes)Ai(s.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Ue.material=this.material,Ue.geometry.index=o.index,Ue.geometry.attributes=o.attributes,Ue.geometry.boundingBox===null&&(Ue.geometry.boundingBox=new Oe),Ue.geometry.boundingSphere===null&&(Ue.geometry.boundingSphere=new Ie);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=i[l];Ue.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Ue.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Ue.geometry.boundingBox),this.getBoundingSphereAt(l,Ue.geometry.boundingSphere),Ue.raycast(t,Zr);for(let u=0,d=Zr.length;u<d;u++){let f=Zr[u];f.object=this,f.batchId=a,e.push(f)}Zr.length=0}Ue.material=null,Ue.geometry.index=null,Ue.geometry.attributes={},Ue.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data;d&&(We.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Va.setFromProjectionMatrix(We,t.coordinateSystem));let x=0;if(this.sortObjects){We.copy(this.matrixWorld).invert(),js.setFromMatrixPosition(n.matrixWorld).applyMatrix4(We),Xu.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(We);for(let _=0,y=c.length;_<y;_++)if(c[_].visible&&c[_].active){let v=c[_].geometryIndex;this.getMatrixAt(_,We),this.getBoundingSphereAt(v,Ti).applyMatrix4(We);let T=!1;if(d&&(T=!Va.intersectsSphere(Ti)),!T){let E=u[v],R=hv.subVectors(Ti.center,js).dot(Xu);Ga.push(E.start,E.count,R,_)}}let g=Ga.list,m=this.customSort;m===null?g.sort(s.transparent?cv:av):m.call(this,g,n);for(let _=0,y=g.length;_<y;_++){let v=g[_];l[x]=v.start*a,h[x]=v.count,p[x]=v.index,x++}Ga.reset()}else for(let g=0,m=c.length;g<m;g++)if(c[g].visible&&c[g].active){let _=c[g].geometryIndex,y=!1;if(d&&(this.getMatrixAt(g,We),this.getBoundingSphereAt(_,Ti).applyMatrix4(We),y=!Va.intersectsSphere(Ti)),!y){let v=u[_];l[x]=v.start*a,h[x]=v.count,p[x]=g,x++}}f.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,s,o){this.onBeforeRender(t,null,i,s,o)}},ki=class extends je{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wo=new I,Eo=new I,qu=new Et,Qs=new Ss,Kr=new Ie,Wa=new I,Yu=new I,Cs=class extends me{constructor(t=new Zt,e=new ki){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)wo.fromBufferAttribute(e,i-1),Eo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wo.distanceTo(Eo);t.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=s,t.ray.intersectsSphere(Kr)===!1)return;qu.copy(i).invert(),Qs.copy(t.ray).applyMatrix4(qu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),_=h.getX(x+1),y=Jr(this,t,Qs,c,m,_);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Jr(this,t,Qs,c,x,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=Jr(this,t,Qs,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Jr(this,t,Qs,c,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jr(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(wo.fromBufferAttribute(o,i),Eo.fromBufferAttribute(o,s),e.distanceSqToSegment(wo,Eo,Wa,Yu)>n)return;Wa.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Wa);if(!(c<t.near||c>t.far))return{distance:c,point:Yu.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var $u=new I,Zu=new I,Is=class extends Cs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)$u.fromBufferAttribute(e,i),Zu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$u.distanceTo(Zu);t.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},To=class extends Cs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Wn=class extends je{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new Et,$c=new Ss,jr=new Ie,Qr=new I,hi=class extends me{constructor(t=new Zt,e=new Wn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),jr.radius+=s,t.ray.intersectsSphere(jr)===!1)return;Ku.copy(i).invert(),$c.copy(t.ray).applyMatrix4(Ku);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=l.getX(p);Qr.fromBufferAttribute(u,g),Ju(Qr,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Qr.fromBufferAttribute(u,p),Ju(Qr,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ju(r,t,e,n,i,s,o){let a=$c.distanceSqToPoint(r);if(a<e){let c=new I;$c.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ps=class extends Se{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class r extends Zt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new I,h=new Nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dr=class r extends Zt{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(f,2));function _(){let v=new I,T=new I,E=0,R=(e-t)/n;for(let C=0;C<=s;C++){let S=[],b=C/s,P=b*(e-t)+t;for(let F=0;F<=i;F++){let k=F/i,V=k*c+a,Y=Math.sin(V),W=Math.cos(V);T.x=P*Y,T.y=-b*n+g,T.z=P*W,u.push(T.x,T.y,T.z),v.set(Y,R,W).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-b),S.push(p++)}x.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){let b=x[S][C],P=x[S+1][C],F=x[S+1][C+1],k=x[S][C+1];(t>0||S!==0)&&(h.push(b,P,k),E+=3),(e>0||S!==s-1)&&(h.push(P,F,k),E+=3)}l.addGroup(m,E,0),m+=E}function y(v){let T=p,E=new Nt,R=new I,C=0,S=v===!0?t:e,b=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),p++;let P=p;for(let F=0;F<=i;F++){let V=F/i*c+a,Y=Math.cos(V),W=Math.sin(V);R.x=S*W,R.y=g*b,R.z=S*Y,u.push(R.x,R.y,R.z),d.push(0,b,0),E.x=Y*.5+.5,E.y=W*.5*b+.5,f.push(E.x,E.y),p++}for(let F=0;F<i;F++){let k=T+F,V=P+F;v===!0?h.push(V,V+1,k):h.push(V+1,V,k),C+=3}l.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oi=class r extends dr{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zc=class r extends Zt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new I,v=new I,T=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],v),f(e[E+2],T),c(y,v,T,_)}function c(_,y,v,T){let E=T+1,R=[];for(let C=0;C<=E;C++){R[C]=[];let S=_.clone().lerp(v,C/E),b=y.clone().lerp(v,C/E),P=E-C;for(let F=0;F<=P;F++)F===0&&C===E?R[C][F]=S:R[C][F]=S.clone().lerp(b,F/P)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){let b=Math.floor(S/2);S%2===0?(d(R[C][b+1]),d(R[C+1][b]),d(R[C][b])):(d(R[C][b+1]),d(R[C+1][b+1]),d(R[C+1][b]))}}function l(_){let y=new I;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new I;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=g(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(v,1-T)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],T=o[_+4],E=Math.max(y,v,T),R=Math.min(y,v,T);E>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let _=new I,y=new I,v=new I,T=new I,E=new Nt,R=new Nt,C=new Nt;for(let S=0,b=0;S<s.length;S+=9,b+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),E.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),T.copy(_).add(y).add(v).divideScalar(3);let P=g(T);x(E,b+0,_,P),x(R,b+2,y,P),x(C,b+4,v,P)}}function x(_,y,v,T){T<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Ao=class r extends Zc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var pr=class r extends Zt{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,f=new I,p=new Nt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=s+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,y=_,v=_+n+1,T=_+n+2,E=_+1;a.push(y,v,E),a.push(v,T,E)}}this.setIndex(a),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bi=class r extends Zt{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(i+E*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+E*s)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+v,1-y),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],v=h[m][_],T=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&f.push(y,v,E),(m!==n-1||c<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mr=class r extends Zt{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*s,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var de=class extends je{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qe=class extends de{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function to(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function fv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function dv(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ju(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function Af(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var ui=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends ui{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cs,endingEnd:cs}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ls:s=t,a=2*e-n;break;case ao:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ls:o=t,c=2*n-e;break;case ao:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+_*o[l+T]+y*o[c+T]+v*o[u+T];return s}},Ro=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},Jc=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},on=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ys:e=this.InterpolantFactoryMethodDiscrete;break;case bs:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&fv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fa,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=bs;var fi=class extends on{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=ys;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends on{};Co.prototype.ValueTypeName="color";var Xn=class extends on{};Xn.prototype.ValueTypeName="number";var jc=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ce.slerpFlat(s,0,o,l-a,o,l,c);return s}},qn=class extends on{InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};qn.prototype.ValueTypeName="quaternion";qn.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends on{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=ys;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends on{};Yn.prototype.ValueTypeName="vector";var Ls=class{constructor(t="",e=-1,n=[],i=xl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=gn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(mv(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(on.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=dv(c);c=ju(c,1,h),l=ju(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Xn(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,x){if(f.length!==0){let g=[],m=[];Af(f,g,m,p),g.length!==0&&x.push(new u(d,g,m))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){let y=d[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new Xn(".morphTargetInfluence["+x+"]",g,m))}c=f.length*o}else{let f=".bones["+e[u].name+"]";n(Yn,f+".position",d,"pos",i),n(qn,f+".quaternion",d,"rot",i),n(Yn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function pv(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xn;case"vector":case"vector2":case"vector3":case"vector4":return Yn;case"color":return Co;case"quaternion":return qn;case"bool":case"boolean":return fi;case"string":return di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function mv(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=pv(r.type);if(r.times===void 0){let e=[],n=[];Af(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var oi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Qc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},gv=new Qc,$n=class{constructor(t){this.manager=t!==void 0?t:gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var kn={},tl=class extends Error{constructor(t,e){super(t),this.response=e}},gr=class extends $n{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=oi.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(kn[t]!==void 0){kn[t].push({onLoad:e,onProgress:n,onError:i});return}kn[t]=[],kn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=kn[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let E=0,R=h.length;E<R;E++){let C=h[E];C.onProgress&&C.onProgress(T)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new tl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{oi.add(t,l);let h=kn[t];delete kn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=kn[t];if(h===void 0)throw this.manager.itemError(t),l;delete kn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var el=class extends $n{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=oi.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=lr("img");function c(){h(),oi.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var Ds=class extends $n{constructor(t){super(t)}load(t,e,n,i){let s=new Se,o=new el(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Ns=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xr=class extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xa=new Et,Qu=new I,tf=new I,_r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nl=class extends _r{constructor(){super(new Me(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ms*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Io=class extends Ns{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new nl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ef=new Et,tr=new I,qa=new I,il=class extends _r{constructor(){super(new Me(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),qa.copy(n.position),qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(qa),n.updateMatrixWorld(),i.makeTranslation(-tr.x,-tr.y,-tr.z),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef)}},Us=class extends Ns{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new il}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sl=class extends _r{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var pi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Po=class extends $n{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=oi.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),oi.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});oi.add(t,c),s.manager.itemStart(t)}};var rl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,s=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Ce.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){let o=this._workIndex*s;Ce.multiplyQuaternionsFlat(t,o,t,e,t,n),Ce.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},yl="\\[\\]\\.:\\/",xv=new RegExp("["+yl+"]","g"),bl="[^"+yl+"]",_v="[^"+yl.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",bl),yv=/(WCOD+)?/.source.replace("WCOD",_v),bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bl),Mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bl),Sv=new RegExp("^"+vv+yv+bv+Mv+"$"),wv=["material","materials","bones","map"],ol=class{constructor(t,e,n){let i=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(t){let e=Sv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);wv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=ol;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var al=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let s=e.tracks,o=s.length,a=new Array(o),c={endingStart:cs,endingEnd:cs};for(let l=0;l!==o;++l){let h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Lp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let s=this._startTime;if(s!==null){let c=(t-s)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Np:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case xl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,s=this._loopCount,o=n===Dp;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===Pp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=ls,i.endingEnd=ls):(t?i.endingStart=this.zeroSlopeAtStart?ls:cs:i.endingStart=ao,e?i.endingEnd=this.zeroSlopeAtEnd?ls:cs:i.endingEnd=ao)}_scheduleFading(t,e,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=e,a[1]=s+t,c[1]=n,this}},Ev=new Float32Array(1),Lo=class extends Gn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new rl(oe.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,s=this._actionsByClip,o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let s=t._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Ro(new Float32Array(2),new Float32Array(2),1,Ev),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){let i=e||this._root,s=i.uuid,o=typeof t=="string"?Ls.findByName(i,t):t,a=o!==null?o.uuid:t,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=xl),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new al(this,o,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(t,e){let n=e||this._root,i=n.uuid,s=typeof t=="string"?Ls.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);function Ml(r,t){if(t===pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===yr||t===ko){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===yr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var zo=class extends $n{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Cl(e)}),this.register(function(e){return new Il(e)}),this.register(function(e){return new Bl(e)}),this.register(function(e){return new zl(e)}),this.register(function(e){return new Hl(e)}),this.register(function(e){return new Ll(e)}),this.register(function(e){return new Dl(e)}),this.register(function(e){return new Nl(e)}),this.register(function(e){return new Ul(e)}),this.register(function(e){return new Rl(e)}),this.register(function(e){return new kl(e)}),this.register(function(e){return new Pl(e)}),this.register(function(e){return new Ol(e)}),this.register(function(e){return new Fl(e)}),this.register(function(e){return new Tl(e)}),this.register(function(e){return new Vl(e)}),this.register(function(e){return new Gl(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=pi.extractUrlBase(t);o=pi.resolveURL(l,this.path)}else o=pi.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new gr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Lf){try{o[Xt.KHR_BINARY_GLTF]=new Wl(t)}catch(u){i&&i(u);return}s=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Jl(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Xt.KHR_MATERIALS_UNLIT:o[u]=new Al;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xl(s,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[u]=new ql;break;case Xt.KHR_MESH_QUANTIZATION:o[u]=new Yl;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function Tv(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tl=class{constructor(t){this.parser=t,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],l,h=new dt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Be);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new zi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Us(h),l.distance=u;break;case"spot":l=new Io(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Zn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Al=class{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return _e}extendParams(t,e,n){let i=[];t.color=new dt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Be),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,ae))}return Promise.all(i)}},Rl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},Cl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Nt(a,a)}return Promise.all(s)}},Il=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Pl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Ll=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new dt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Be)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ae)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Dl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Nl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new dt().setRGB(a[0],a[1],a[2],Be),Promise.all(s)}},Ul=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},kl=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new dt().setRGB(a[0],a[1],a[2],Be),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ae)),Promise.all(s)}},Fl=class{constructor(t){this.parser=t,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ol=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qe}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Bl=class{constructor(t){this.parser=t,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},zl=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Hl=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Vl=class{constructor(t){this.name=Xt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Gl=class{constructor(t){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==an.TRIANGLES&&l.mode!==an.TRIANGLE_STRIP&&l.mode!==an.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let x=new Et,g=new I,m=new Ce,_=new I(1,1,1),y=new Ui(p.geometry,p.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,m,_));for(let v in c)if(v==="_COLOR_0"){let T=c[v];y.instanceColor=new Ni(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,c[v]);me.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Lf="glTF",br=12,Rf={JSON:1313821514,BIN:5130562},Wl=class{constructor(t){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Lf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-br,s=new DataView(t,br),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Rf.JSON){let l=new Uint8Array(t,br+o,a);this.content=n.decode(l)}else if(c===Rf.BIN){let l=br+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xl=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Zl[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Zl[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=Fs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(f)},a,l,Be,d)})})}},ql=class{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Yl=class{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}},Ho=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*l,x=p-l,g=-2*f+3*d,m=f-d,_=1-g,y=m-d+u;for(let v=0;v!==a;v++){let T=o[x+v+a],E=o[x+v+c]*h,R=o[p+v+a],C=o[p+v]*h;s[v]=_*T+y*E+g*R+m*C}return s}},Av=new Ce,$l=class extends Ho{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return Av.fromArray(s).normalize().toArray(s),s}},an={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cf={9728:Fe,9729:Xe,9984:hl,9985:ir,9986:as,9987:Mn},If={33071:Bn,33648:ar,10497:wn},Sl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rv={CUBICSPLINE:void 0,LINEAR:bs,STEP:ys},wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new de({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sn})),r.DefaultMaterial}function Vi(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Zn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Iv(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Pv(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lv(r){let t,e=r.extensions&&r.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+El(e.attributes):t=r.indices+":"+El(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+El(r.targets[n]);return t}function El(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Kl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Nv=new Et,Jl=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Tv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ds(this.options.manager):this.textureLoader=new Po(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Vi(s,a,i),Zn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(pi.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Sl[i.type],a=Fs[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new re(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Sl[i.type],l=Fs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=e.cache.get(_);y||(x=new l(a,m*f,i.count*f/h),y=new hr(x,f/h),e.cache.add(_,y)),g=new ur(y,c,d%f/h,p)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new re(x,c,p);if(i.sparse!==void 0){let m=Sl.SCALAR,_=Fs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new _(o[1],y,i.sparse.count*m),E=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new re(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,C=T.length;R<C;R++){let S=T[R];if(g.setX(S,E[R*c]),c>=2&&g.setY(S,E[R*c+1]),c>=3&&g.setZ(S,E[R*c+2]),c>=4&&g.setW(S,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Cf[d.magFilter]||Xe,h.minFilter=Cf[d.minFilter]||Mn,h.wrapS=If[d.wrapS]||wn,h.wrapT=If[d.wrapT]||wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fe&&h.minFilter!==Xe,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let p=d;e.isImageBitmapLoader===!0&&(p=function(x){let g=new Se(x);g.needsUpdate=!0,d(g)}),e.load(pi.resolveURL(u,s.path),p,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Zn(u,o),u.userData.mimeType=o.mimeType||Dv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Wn,je.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ki,je.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return de}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},c=s.extensions||{},l=[];if(c[Xt.KHR_MATERIALS_UNLIT]){let u=i[Xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new dt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Be),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,ae)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=pn);let h=s.alphaMode||wl.OPAQUE;if(h===wl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===wl.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==_e&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Nt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==_e&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==_e){let u=s.emissiveFactor;a.emissive=new dt().setRGB(u[0],u[1],u[2],Be)}return s.emissiveTexture!==void 0&&o!==_e&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,ae)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Zn(u,s),e.associations.set(u,{materials:t}),s.extensions&&Vi(i,u,s),u})}createUniqueName(t){let e=oe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Pf(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=Lv(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Pf(new Zt,l,e),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Cv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=o[f],m,_=l[f];if(g.mode===an.TRIANGLES||g.mode===an.TRIANGLE_STRIP||g.mode===an.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new bo(x,_):new xt(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===an.TRIANGLE_STRIP?m.geometry=Ml(m.geometry,ko):g.mode===an.TRIANGLE_FAN&&(m.geometry=Ml(m.geometry,yr));else if(g.mode===an.LINES)m=new Is(x,_);else if(g.mode===an.LINE_STRIP)m=new Cs(x,_);else if(g.mode===an.LINE_LOOP)m=new To(x,_);else if(g.mode===an.POINTS)m=new hi(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Pv(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),Zn(m,s),g.extensions&&Vi(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&Vi(i,u[0],s),u[0];let d=new Ae;s.extensions&&Vi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Me(Oo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new As(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Zn(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Et;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Mo(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let _=0,y=d.length;_<y;_++){let v=d[_],T=f[_],E=p[_],R=x[_],C=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=n._createAnimationTracks(v,T,E,R,C);if(S)for(let b=0;b<S.length;b++)m.push(S[b])}return new Ls(s,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Nv)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new fr:l.length>1?h=new Ae:l.length===1?h=l[0]:h=new me,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Zn(h,s),s.extensions&&Vi(n,h,s),s.matrix!==void 0){let u=new Et;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Ae;n.name&&(s.name=i.createUniqueName(n.name)),Zn(s,n),n.extensions&&Vi(e,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof je||d instanceof Se)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,c=[];mi[s.path]===mi.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(mi[s.path]){case mi.weights:l=Xn;break;case mi.rotation:l=qn;break;case mi.position:case mi.scale:l=Yn;break;default:switch(n.itemSize){case 1:l=Xn;break;case 2:case 3:default:l=Yn;break}break}let h=i.interpolation!==void 0?Rv[i.interpolation]:bs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let p=new l(c[d]+"."+mi[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Kl(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof qn?$l:Ho;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Uv(r,t,e){let n=t.attributes,i=new Oe;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=Kl(Fs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new I,c=new I;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Kl(Fs[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Ie;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Pf(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Zl[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Wt.workingColorSpace!==Be&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),Zn(r,t),Uv(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Iv(r,t.targets,e):r})}var jl=2048,Ql=1024,Ye=512,th={car:[1,0],commercial:[2,0],suburban:[3,0],industrial:[0,1],roads:[1,1],characters:[2,1]},eh={car:"models/car",commercial:"models/commercial",suburban:"models/suburban",industrial:"models/industrial",roads:"models/roads",characters:"models/characters",nature:"models/nature"},Df=[...["sedan","sedan-sports","taxi","police","ambulance","firetruck","garbage-truck","delivery","truck","truck-flat","van","suv","suv-luxury","hatchback-sports","tractor","race"].map(r=>({id:`car/${r}`,kit:"car",file:r,scale:1.7,rotY:Math.PI/2,vehicle:!0})),{id:"car/cone",kit:"car",file:"cone",scale:1.4},{id:"car/box",kit:"car",file:"box",scale:1.2},..."abcdefghijklmn".split("").map(r=>({id:`commercial/${r}`,kit:"commercial",file:`building-${r}`,scale:10})),..."abcde".split("").map(r=>({id:`sky/${r}`,kit:"commercial",file:`building-skyscraper-${r}`,scale:10.5})),{id:"commercial/parasol-a",kit:"commercial",file:"detail-parasol-a",scale:6},{id:"commercial/parasol-b",kit:"commercial",file:"detail-parasol-b",scale:6},..."abcdefghijklmnopqrstu".split("").map(r=>({id:`house/${r}`,kit:"suburban",file:`building-type-${r}`,scale:8})),{id:"suburban/fence",kit:"suburban",file:"fence-1x3",scale:4},{id:"suburban/fence-low",kit:"suburban",file:"fence-low",scale:4},{id:"suburban/planter",kit:"suburban",file:"planter",scale:4},{id:"suburban/tree-large",kit:"suburban",file:"tree-large",scale:7.5},{id:"suburban/tree-small",kit:"suburban",file:"tree-small",scale:7.5},..."abcdefghijklmnopqrst".split("").map(r=>({id:`industrial/${r}`,kit:"industrial",file:`building-${r}`,scale:9})),{id:"industrial/chimney-large",kit:"industrial",file:"chimney-large",scale:9},{id:"industrial/chimney-medium",kit:"industrial",file:"chimney-medium",scale:9},{id:"industrial/tank",kit:"industrial",file:"detail-tank-large",scale:7},{id:"industrial/container-a",kit:"industrial",file:"shipping-container-a",scale:7.3},{id:"industrial/container-b",kit:"industrial",file:"shipping-container-b",scale:7.3},{id:"industrial/container-c",kit:"industrial",file:"shipping-container-c",scale:7.3},{id:"industrial/solar",kit:"industrial",file:"solar-panel-landscape-group",scale:4},{id:"industrial/water-tower",kit:"industrial",file:"water-tower",scale:7},{id:"industrial/windmill",kit:"industrial",file:"windmill",scale:9},{id:"roads/light",kit:"roads",file:"light-curved",scale:8},{id:"roads/light-square",kit:"roads",file:"light-square",scale:8},{id:"roads/traffic-light",kit:"roads",file:"traffic-light",scale:8},{id:"roads/sign-stop",kit:"roads",file:"road-sign-stop",scale:6},{id:"roads/sign-warning",kit:"roads",file:"road-sign-warning",scale:6},{id:"roads/cone",kit:"roads",file:"construction-cone",scale:8},{id:"roads/barrier",kit:"roads",file:"construction-barrier",scale:8},{id:"roads/construction-light",kit:"roads",file:"construction-light",scale:8},{id:"roads/dumpster",kit:"roads",file:"dumpster",scale:8},{id:"roads/pole",kit:"roads",file:"electricity-pole-single",scale:13},...["tree_default","tree_oak","tree_fat","tree_tall","tree_cone","tree_simple","tree_detailed","tree_palm","tree_palmTall","tree_palmBend","tree_pineTallA","tree_pineRoundA","tree_pineDefaultA","plant_bushLarge","plant_bush","plant_bushDetailed","rock_largeA","rock_largeB","rock_smallA","cactus_tall","cactus_short","flower_redA","flower_yellowA","crop_pumpkin","crop_melon","crops_cornStageD","crops_wheatStageB","log_stack","stump_round","mushroom_redGroup"].map(r=>({id:`nature/${r}`,kit:"nature",file:r,scale:3.8}))],Nf=["character-male-a","character-male-b","character-male-c","character-male-d","character-female-a","character-female-b","character-female-c","character-female-d","character-worker"],nh=["character-robot","character-alien"],Vo=class{constructor(){this.models=new Map,this.people=[],this.textures={},this.atlas=null,this.ok=!1}has(t){return this.models.has(t)}get(t){return this.models.get(t)}async load(t,e=()=>{}){let n=new zo,i=document.createElement("canvas");i.width=jl,i.height=Ql;let s=i.getContext("2d");s.fillStyle="#ffffff",s.fillRect(0,0,Ye,Ye),s.filter="saturate(1.18) contrast(1.04) brightness(1.04)";let o=u=>new Promise(d=>{let f=new Image;f.onload=()=>d(f),f.onerror=()=>d(null),f.src=u});await Promise.all(Object.entries(th).map(async([u,[d,f]])=>{let p=await o(`${t}/${eh[u]}/Textures/colormap.png`);p&&(s.drawImage(p,d*Ye,f*Ye,Ye,Ye),cihRepaint(s,u,d*Ye,f*Ye))})),this.atlas=new Ps(i),this.atlas.colorSpace=ae,this.atlas.anisotropy=4;let a=Df.length+Nf.length+nh.length,c=0,l=()=>e(++c/a),h=Df.map(async u=>{try{let d=await n.loadAsync(`${t}/${eh[u.kit]}/${u.file}.glb`),f=this._convert(d.scene,u);f&&this.models.set(u.id,f)}catch{}l()});await Fv(h,8);for(let u of[...Nf,...nh]){try{let d=await n.loadAsync(`${t}/${eh.characters}/${u}.glb`),f=this._bakeCharacter(d,u);f&&(f.space=nh.includes(u),this.people.push(f))}catch{}l()}return cihReplaceVeg(this),this.ok=this.models.size>20,this}_convert(t,e){t.updateMatrixWorld(!0);let n=[];if(t.traverse(p=>{p.isMesh&&n.push(p)}),!n.length)return null;let i=th[e.kit],s=[],o=[],a=[],c=[],l=[],h=0,u=new I,d=new I;for(let p of n){let x=p.geometry,g=Array.isArray(p.material)?p.material:[p.material],m=x.attributes.position,_=x.attributes.normal,y=x.attributes.uv,v=new Dt().getNormalMatrix(p.matrixWorld),T=new Float32Array(m.count*3).fill(1),E=new Uint8Array(m.count),R=x.groups.length?x.groups:[{start:0,count:x.index?x.index.count:m.count,materialIndex:0}];for(let C of R){let S=g[C.materialIndex]||g[0],b=!!(S&&S.map)&&!!i,P=S&&S.color?S.color.clone():new dt(1,1,1);e.kit==="nature"&&S&&(P=Ov(S.name||"",P,e.file));for(let F=C.start;F<C.start+C.count;F++){let k=x.index?x.index.getX(F):F;T[k*3]=P.r,T[k*3+1]=P.g,T[k*3+2]=P.b,E[k]=b?1:0}}for(let C=0;C<m.count;C++){if(u.fromBufferAttribute(m,C).applyMatrix4(p.matrixWorld),s.push(u.x,u.y,u.z),_?(d.fromBufferAttribute(_,C).applyMatrix3(v).normalize(),o.push(d.x,d.y,d.z)):o.push(0,1,0),E[C]&&y){let S=y.getX(C),b=y.getY(C);S=S-Math.floor(S),b=b-Math.floor(b),a.push((i[0]*Ye+2+S*(Ye-4))/jl,1-(i[1]*Ye+2+b*(Ye-4))/Ql)}else a.push(5e-4,.9995);c.push(T[C*3],T[C*3+1],T[C*3+2])}if(x.index)for(let C=0;C<x.index.count;C++)l.push(h+x.index.getX(C));else for(let C=0;C<m.count;C++)l.push(h+C);h+=m.count}let f=new Zt;return f.setAttribute("position",new Tt(s,3)),f.setAttribute("normal",new Tt(o,3)),f.setAttribute("uv",new Tt(a,2)),f.setAttribute("color",new Tt(c,3)),f.setIndex(l),kv(f,e.scale,e.rotY??0,e.vehicle?"vehicle":"atlas",e.id)}_bakeCharacter(t,e){let n=t.scene,i=null;n.traverse(T=>{T.isSkinnedMesh&&!i&&(i=T)});let s=[];if(n.traverse(T=>{T.isMesh&&s.push(T)}),!s.length)return null;let o=new Lo(n),a=T=>t.animations.find(E=>E.name===T),c=(T,E)=>{let R=a(T);R&&(o.stopAllAction(),o.clipAction(R).reset().play(),o.setTime(E)),n.updateMatrixWorld(!0);let C=[],S=[],b=[],P=[],F=[],k=0,V=new I;for(let H of s){H.isSkinnedMesh&&H.skeleton.update();let st=H.geometry,ut=st.attributes.position,bt=st.attributes.uv,Bt=th.characters;for(let Ut=0;Ut<ut.count;Ut++){if(H.isSkinnedMesh?(H.getVertexPosition(Ut,V),V.applyMatrix4(H.matrixWorld)):V.fromBufferAttribute(ut,Ut).applyMatrix4(H.matrixWorld),C.push(V.x,V.y,V.z),bt){let X=bt.getX(Ut),Q=bt.getY(Ut);X-=Math.floor(X),Q-=Math.floor(Q),b.push((Bt[0]*Ye+2+X*(Ye-4))/jl,1-(Bt[1]*Ye+2+Q*(Ye-4))/Ql)}else b.push(5e-4,.9995);P.push(1,1,1)}if(st.index)for(let Ut=0;Ut<st.index.count;Ut++)F.push(k+st.index.getX(Ut));else for(let Ut=0;Ut<ut.count;Ut++)F.push(k+Ut);k+=ut.count}let Y=new Zt;Y.setAttribute("position",new Tt(C,3)),Y.setAttribute("uv",new Tt(b,2)),Y.setAttribute("color",new Tt(P,3)),Y.setIndex(F),Y=Y.toNonIndexed(),Y.computeVertexNormals();let W=Y.attributes.position.count,tt=new Uint32Array(W);for(let H=0;H<W;H++)tt[H]=H;return Y.setIndex(new re(tt,1)),Y},l=a("walk"),h=a("sprint")||a("walk"),u={walk:[],run:[],idle:null,fall:null},d=6,f=6;for(let T=0;T<d;T++)u.walk.push(c("walk",l?T/d*l.duration:0));for(let T=0;T<f;T++)u.run.push(c(h?h.name:"walk",h?T/f*h.duration:0));u.idle=c("idle",0),u.fall=c(a("fall")?"fall":"idle",.2);let p=2.25,x=Math.PI/2,g=[...u.walk,...u.run,u.idle,u.fall],m=new Et().makeRotationY(x).premultiply(new Et().makeScale(p,p,p));for(let T of g)T.applyMatrix4(m);u.idle.computeBoundingBox();let _=u.idle.boundingBox,y=new Et().makeTranslation(-(_.min.x+_.max.x)/2,-_.min.y,-(_.min.z+_.max.z)/2);for(let T of g)T.applyMatrix4(y);u.idle.computeBoundingBox();let v=u.idle.boundingBox;return{id:`person/${e}`,groups:[{batch:"atlas",geo:u.idle,anim:0,pivot:new I}],frames:u,radius:.34,height:v.max.y,minX:v.min.x,maxX:v.max.x,minY:-v.max.z,maxY:-v.min.z,kenney:!0}}async loadTextures(t,e=512,n=256){let i=new Ds,s=async(a,c)=>{var p;if(typeof createImageBitmap!="function")return i.loadAsync(a);let l=await fetch(a);if(!l.ok)throw new Error(a);let h=await createImageBitmap(await l.blob()),u=Math.min(1,c/Math.max(h.width,h.height)),d=await createImageBitmap(h,{resizeWidth:Math.max(1,Math.round(h.width*u)),resizeHeight:Math.max(1,Math.round(h.height*u)),resizeQuality:"high",imageOrientation:"flipY"});(p=h.close)==null||p.call(h);let f=new Se(d);return f.flipY=!1,f.needsUpdate=!0,f},o=["asphalt","sidewalk","grass","sand","snow","dirt","facade1","facade2","facade3","facade4","facade5","facade6","facade7","roof_gravel","roof_tiles","bricks","concrete","corrugated","wood"];await Promise.all(o.map(async a=>{let G=["asphalt","sidewalk","grass","sand","snow","dirt","concrete"].includes(a),c=await s(`${t}/textures/${a}_color.jpg`,G?Math.max(e,1024):e).catch(()=>null),l=await s(`${t}/textures/${a}_normal.jpg`,G?Math.max(n,512):n).catch(()=>null);c&&(c.colorSpace=ae,c.wrapS=c.wrapT=wn,c.anisotropy=G?8:4),l&&(l.wrapS=l.wrapT=wn),this.textures[a]={color:c,normal:l}}))}};function kv(r,t,e,n,i){let s=new Et().makeRotationY(e).premultiply(new Et().makeScale(t,t,t));r.applyMatrix4(s),r.computeBoundingBox();let o=r.boundingBox;r.translate(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2),r.computeBoundingBox();let a=r.boundingBox,c=a.min.x,l=a.max.x,h=-a.max.z,u=-a.min.z;return{id:i,groups:[{batch:n,geo:r,anim:0,pivot:new I}],radius:Math.max(Math.abs(c),Math.abs(l),Math.abs(h),Math.abs(u)),height:a.max.y,minX:c,maxX:l,minY:h,maxY:u,kenney:!0}}async function Fv(r,t){await Promise.all(r)}function Kn(r,t){let e=[];for(let n of r.groups)n.lit&&e.push({batch:"atlas",geo:n.lit,anim:n.anim,pivot:n.pivot}),n.glow&&e.push({batch:"glow",geo:n.glow,anim:n.anim,pivot:n.pivot});return{id:t,groups:e,radius:r.radius,height:r.height,minX:r.minX,maxX:r.maxX,minY:r.minY,maxY:r.maxY}}var Uf=[4165434,5020202,5941308,3112242,6989903];function Ov(r,t,e){let n=r.toLowerCase(),i=()=>Uf[(e.length*7+e.charCodeAt(e.length-1))%Uf.length],s=null;return n.includes("leaf")||n.includes("grass")||n.includes("plant")||n.includes("cactus")?s=e.includes("cactus")?5216837:e.includes("palm")?4102970:i():n.includes("wood")||n.includes("bark")||n.includes("trunk")||n.includes("log")?s=7031347:n.includes("stone")||n.includes("rock")?s=9276037:n.includes("dirt")&&(s=8018490),s!=null?new dt().setHex(s,ae):new dt().setRGB(t.r,t.g,t.b,ae)}var Go=class extends Di{constructor(){super();let t=new En;t.deleteAttribute("uv");let e=new de({side:Re}),n=new de,i=new Us(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new xt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new xt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new xt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new xt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new xt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new xt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new xt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new xt(t,Os(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new xt(t,Os(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new xt(t,Os(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new xt(t,Os(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new xt(t,Os(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new xt(t,Os(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Os(r){let t=new _e;return t.color.setScalar(r),t}
var cihSkins={
crocodile:{rim:5151290,glow:8191818,style:"croc"},fox:{rim:16742938,glow:16756813,style:"fox"},tiger:{rim:16747039,glow:16757575,style:"tiger"},
lion:{rim:15246141,glow:16762967,style:"lion"},cat:{rim:10528952,glow:12962537,style:"cat"},bear:{rim:9263675,glow:16758605,style:"bear"},
bunny:{rim:15921911,glow:16752335,style:"bunny"},pig:{rim:16752315,glow:16744118,style:"pig"},penguin:{rim:2503224,glow:5227511,style:"penguin"},
owl:{rim:9268835,glow:16763432,style:"owl"},octopus:{rim:11554303,glow:13992191,style:"octopus"},dragon:{rim:13840175,glow:16733986,style:"dragon"},
bee:{rim:16761856,glow:16769357,style:"bee"},unicorn:{rim:16315647,glow:14723327,style:"unicorn"}};
function cihCreature(G,st,teeth){
let M=(c,o={})=>new de(Object.assign({color:c,roughness:.5,metalness:0},o)),
S=(r,x,y,z,m,sx=1,sy=1,sz=1)=>{let k=new xt(new Bi(r,18,14),m);k.position.set(x,y,z),k.scale.set(sx,sy,sz),k.castShadow=!0,G.add(k);return k},
C=(r,h,x,y,z,m,rx=0,rz=0,ry=0,seg=14)=>{let k=new xt(new Oi(r,h,seg),m);k.position.set(x,y,z),k.rotation.set(rx,ry,rz),k.castShadow=!0,G.add(k);return k},
B=(w,h,d,x,y,z,m,ry=0)=>{let k=new xt(new En(w,h,d),m);k.position.set(x,y,z),k.rotation.y=ry,G.add(k);return k},
E=(x,y,z,s,sc=16777215,slit=!1)=>{let w=S(s,x,y,z,M(sc,{roughness:.2})),p=new xt(new Bi(s*.56,14,10),M(1315860,{roughness:.1}));p.position.set(0,s*.4,s*.62),slit&&p.scale.set(.32,1.05,1),w.add(p);let h=new xt(new Bi(s*.17,8,6),new _e({color:16777215}));h.position.set(-s*.22,s*.74,s*.6),w.add(h);return w},
ring=(n,rad,y,f)=>{for(let k=0;k<n;k++){let a=k/n*Math.PI*2;f(Math.cos(a)*rad,y,Math.sin(a)*rad,a,k)}},
stripes=(n,c)=>{let m=M(c,{roughness:.6});ring(n,1,.055,(x,y,z,a)=>{B(.075,.06,.2,x,y,z,m,-a)})},
W=M(16777215),K=M(1315860,{roughness:.3}),PK=M(16749500);
switch(st){
case"croc":{let g=M(3832618),d=M(2508570);teeth(20,.24);ring(18,1.12,.04,(x,y,z)=>C(.07,.2,x,y,z,d,0,0,0,6));for(let s of[-1,1]){S(.25,s*.38,.12,-1.08,g,1,.8,1),E(s*.38,.3,-1.02,.14,16769357,!0)}for(let s of[-1,1])S(.06,s*.14,.07,1.13,K);break}
case"fox":{let o=M(16742938),w=M(16775408);for(let s of[-1,1]){C(.3,.75,s*.56,.38,-1.02,o,-.15,-s*.35),C(.17,.48,s*.54,.36,-.95,PK,-.15,-s*.35),S(.2,s*.72,.1,-.82,w,1.2,.8,1),E(s*.27,.26,-.96,.14,16777215)}S(.08,0,.2,-.84,K);let t=S(.3,1.08,.14,.3,o,1,.7,1.8);t.rotation.y=.45;let tp=S(.17,1.27,.16,.76,w,1,.7,1.1);tp.rotation.y=.45;break}
case"tiger":{let o=M(16747039);stripes(14,1315860);teeth(12,.2);for(let s of[-1,1]){S(.22,s*.56,.32,-1.05,o,1,1,.55),S(.12,s*.56,.32,-.98,W,1,1,.4),E(s*.27,.25,-.97,.14,16769357,!0)}S(.2,0,.1,-.85,W,1.3,.8,1),S(.06,0,.2,-.78,PK);break}
case"lion":{ring(22,1.17,.08,(x,y,z,a,k)=>S(.21,x,y,z,M(k&1?11887901:14254635),1,.9,1));let o=M(15246141);for(let s of[-1,1]){S(.13,s*.48,.38,-1.15,o),E(s*.26,.25,-.96,.14)}S(.2,0,.1,-.85,M(16242604),1.3,.8,1),S(.07,0,.2,-.76,M(5122842));break}
case"cat":{let g=M(10528952);for(let s of[-1,1]){C(.26,.6,s*.55,.34,-1.03,g,-.1,-s*.3),C(.15,.38,s*.54,.3,-.96,PK,-.1,-s*.3),E(s*.27,.25,-.96,.15,10288983,!0);for(let k=-1;k<=1;k++){let wk=new xt(new dr(.012,.012,.62,5),W);wk.position.set(s*.62,.16+k*.05,-.84),wk.rotation.z=Math.PI/2+k*.18*s,G.add(wk)}}S(.06,0,.18,-.82,PK);break}
case"bear":{let b=M(9263675),t=M(14200951);for(let s of[-1,1]){S(.24,s*.6,.32,-1.05,b,1,1,.6),S(.13,s*.6,.32,-.98,t,1,1,.4),E(s*.25,.25,-.97,.11),S(.2,s*.52,.06,1.04,b,1,.5,.8)}S(.22,0,.12,-.86,t,1.2,.75,.9),S(.08,0,.22,-.74,K);break}
case"bunny":{let w=M(15921911);for(let s of[-1,1]){let e=S(.17,s*.3,.78,-1.06,w,1,4,.6);e.rotation.z=-s*.16;let i=S(.1,s*.3,.78,-1,PK,1,3.4,.4);i.rotation.z=-s*.16;E(s*.25,.25,-.96,.13)}S(.06,0,.2,-.84,PK);for(let s of[-1,1])B(.09,.15,.04,s*.05,.04,-.9,W);break}
case"pig":{let p=M(16752315),d=M(14700680);for(let s of[-1,1]){C(.22,.42,s*.56,.34,-1,p,.9,-s*.25),E(s*.33,.3,-.97,.11)}let n=new xt(new dr(.21,.23,.14,20),p);n.rotation.x=Math.PI/2-.6,n.position.set(0,.2,-.84),G.add(n);for(let s of[-1,1])S(.045,s*.08,.27,-.78,d);break}
case"penguin":{let o=M(16750592);S(.45,0,.14,-1.04,W,1.35,.8,.4);for(let s of[-1,1]){E(s*.2,.28,-.92,.12),S(.15,s*1.12,.08,-.15,M(2503224),1,.4,3),S(.13,s*.25,.03,1.08,o,1.3,.4,1)}C(.09,.26,0,.18,-.82,o,Math.PI/2);break}
case"owl":{let b=M(9268835),y=M(16756736);for(let s of[-1,1]){S(.26,s*.3,.28,-1.02,y,1,1,.5),E(s*.3,.29,-.94,.16,16777215),C(.08,.32,s*.58,.42,-1.05,b,0,-s*.45)}C(.07,.2,0,.14,-.86,M(16761095),Math.PI/2+.5);ring(16,1.12,.05,(x,y,z,a,k)=>S(.1,x,y,z,M(k&1?7884319:10586988),1,.6,1));break}
case"octopus":{for(let t=0;t<8;t++){let a0=t/8*Math.PI*2+.2,m=M(t&1?10501353:11554303);for(let k=0;k<6;k++){let r=1.05+k*.12,a=a0+k*.12,s=.17-k*.022;S(s,Math.cos(a)*r,.06,Math.sin(a)*r,m)}}for(let s of[-1,1]){S(.27,s*.3,.14,-1.06,M(11554303)),E(s*.3,.3,-1,.17)}break}
case"dragon":{let d=M(9312795);teeth(16,.22);ring(16,1.1,.04,(x,y,z,a)=>{let k=C(.08,.3,x,y,z,d,0,0,0,6);k.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5)});for(let s of[-1,1]){C(.1,.6,s*.42,.4,-1.07,M(16774102),-.55,-s*.25),E(s*.3,.24,-1,.14,16769357,!0)}break}
case"bee":{stripes(10,1315860);let wg=new de({color:15924735,roughness:.1,transparent:!0,opacity:.55,depthWrite:!1});for(let s of[-1,1]){let a=new xt(new dr(.015,.015,.55,5),K);a.position.set(s*.3,.45,-1.05),a.rotation.z=-s*.45,G.add(a),S(.07,s*.42,.7,-1.05,K);let w=S(.4,s*1.18,.28,-.15,wg,1,.12,.6);w.rotation.y=s*.4;E(s*.24,.25,-.96,.14)}break}
case"unicorn":{C(.11,.72,0,.62,-1.05,M(16761095,{metalness:.6,roughness:.25}),.2);let pc=[16748488,11766015,8444159,16774557];for(let k=0;k<9;k++){let a=-Math.PI*.95+k*.07*Math.PI;S(.16,Math.cos(a)*1.13,.1,Math.sin(a)*1.13,M(pc[k%4]))}for(let s of[-1,1]){C(.1,.28,s*.42,.36,-1.03,M(15921911),-.1,-s*.25),E(s*.26,.25,-.96,.13),S(.07,s*.42,.16,-.88,M(16753613),1,.6,.4)}break}
}}
var ih={classic:{rim:3111935,style:"plain"},ruby:{rim:16726862,style:"plain"},lime:{rim:8119098,style:"plain"},candy:{rim:16732027,style:"candy"},frog:{rim:5032266,style:"frog"},shark:{rim:6000568,style:"shark"},panda:{rim:16053492,style:"panda"},fire:{rim:16738816,style:"fire"},galaxy:{rim:6962687,style:"galaxy"},rainbow:{rim:16711680,style:"rainbow"},ice:{rim:9365247,style:"ice"},toxic:{rim:10223406,style:"toxic"},gold:{rim:16761370,style:"gold"},neon:{rim:16727e3,style:"neon"},monster:{rim:10239487,style:"monster"},lava:{rim:16727296,style:"lava"},donut:{rim:15246938,style:"donut"},teeth:{rim:15022389,style:"teeth"},...cihSkins},kf=new _e({colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:co,stencilZPass:gf}),sh=new Fi(1,64).rotateX(-Math.PI/2);function Bv(r){let t=new dr(1,1,1,64,6,!0);t.translate(0,-.5,0);let e=new dt(r).multiplyScalar(.35),n=new dt(131589),i=t.attributes.position,s=[];for(let o=0;o<i.count;o++){let a=Math.min(1,-i.getY(o)*1.4),c=e.clone().lerp(n,Math.pow(a,.6));s.push(c.r,c.g,c.b)}return t.setAttribute("color",new Tt(s,3)),t}var zv=`
varying vec2 vP;
void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,Hv=`
uniform float uTime; uniform vec3 uColor; uniform float uR; uniform float uGlow;
varying vec2 vP;
void main(){
  float d = length(vP);
  if (d < 1.0) discard;
  float a = atan(vP.y, vP.x);
  float fall = 1.0 - smoothstep(1.0, 1.75, d);
  float sw = 0.5 + 0.5 * sin(a * 7.0 - uTime * 4.0 + d * 9.0);
  float shadow = fall * 0.55;
  vec3 col = mix(vec3(0.0), uColor, sw * 0.6 * uGlow);
  float alpha = shadow * (0.55 + 0.45 * sw * uGlow);
  gl_FragColor = vec4(col, alpha * fall);
}`,Bs=class{constructor(t,e,n){this.hole=e;let i=typeof n=="string"?ih[n]??ih.classic:n??ih.classic;this.skin=i,this.group=new Ae,t.add(this.group),this.mask=new xt(sh,kf),this.mask.renderOrder=-100,this.mask.position.y=.002,this.group.add(this.mask),this.wall=new xt(Bv(i.rim),new rn({vertexShader:cihWallV,fragmentShader:cihWallF,side:Re,fog:!1,uniforms:{uTime:{value:0},uColor:{value:cihCol(i.glow??i.rim)},uGlow:{value:["neon","galaxy","toxic","fire","lava"].includes(i.style)?1.15:.9}}})),this.group.add(this.wall),this.bottom=new xt(sh,new _e({color:131589,fog:!1})),this.group.add(this.bottom);let s=new dt(i.rim),o=new mr(1,.075,12,72).rotateX(Math.PI/2);if(i.style==="candy"||i.style==="rainbow"){let u=[],d=o.attributes.position;for(let f=0;f<d.count;f++){let p=Math.atan2(d.getZ(f),d.getX(f)),x;i.style==="candy"?x=new dt(Math.floor((p+Math.PI)/(Math.PI/8))%2?16777215:16723547):x=new dt().setHSL((p+Math.PI)/(Math.PI*2)%1,.9,.55),u.push(x.r,x.g,x.b)}o.setAttribute("color",new Tt(u,3))}let a=i.style==="gold";if(this.rimMat=new de({color:i.style==="candy"||i.style==="rainbow"?16777215:s,vertexColors:i.style==="candy"||i.style==="rainbow",roughness:a?.25:.6,metalness:a?.9:0,envMapIntensity:a?1:.25,emissive:s,emissiveIntensity:["neon","lava","fire","toxic","galaxy"].includes(i.style)?1.3:1.05}),i.style==="donut"&&this.rimMat.color.set(14258250),this.rim=new xt(o,this.rimMat),this.rim.castShadow=!1,this.group.add(this.rim),i.style==="donut"){let u=new xt(new mr(1,.06,8,72).rotateX(Math.PI/2),new de({color:16744118,roughness:.5}));u.position.y=.035,this.rim.add(u)}this.swirl=new xt(new Fi(1.8,64).rotateX(-Math.PI/2),new rn({vertexShader:zv,fragmentShader:Hv,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uColor:{value:s.clone()},uR:{value:1},uGlow:{value:["neon","galaxy","toxic","fire","lava"].includes(i.style)?1:.7}}})),this.swirl.position.y=.04,this.cihGlow=new xt(new pr(1,1.6,96,3).rotateX(-Math.PI/2),new rn({vertexShader:cihGlowV,fragmentShader:cihGlowF,transparent:!0,depthWrite:!1,blending:oo,fog:!1,uniforms:{uTime:{value:0},uColor:{value:cihCol(i.style==="galaxy"?11498751:i.style==="fire"||i.style==="lava"?16748574:i.glow??i.rim)},uGlow:{value:["neon","galaxy","toxic","fire","lava"].includes(i.style)?1.2:.95}}})),this.cihGlow.position.y=.05,this.cihGlow.renderOrder=3,this.group.add(this.cihGlow),this.swirl.renderOrder=2,this.group.add(this.swirl);let c=110,l=new Zt;this.pData=new Float32Array(c*3),this.pSeed=new Float32Array(c);for(let u=0;u<c;u++)this.pSeed[u]=Math.random();l.setAttribute("position",new re(this.pData,3));let h=i.style==="fire"||i.style==="lava"?16752704:i.style==="toxic"?11992906:i.style==="galaxy"?16777215:s.getHex();this.points=new hi(l,new Wn({color:h,map:cihDot(),size:.12,transparent:!0,opacity:1,depthWrite:!1,blending:oo,sizeAttenuation:!0})),this.points.frustumCulled=!1,this.points.visible=!1,this.group.add(this.points),this._decorations(i)}_decorations(t){let e=this.deco=new Ae;this.group.add(e);let n=new de({color:16777215,roughness:.35}),i=(a,c,l=n)=>{let h=new Oi(.09,c,6);for(let u=0;u<a;u++){let d=u*Math.PI*2/a,f=new xt(h,l);f.position.set(Math.cos(d)*.96,.02,Math.sin(d)*.96),f.rotation.z=Math.PI/2,f.rotation.y=-d,f.rotateZ(.25),e.add(f)}},s=(a,c,l,h,u=1315870)=>{let d=new xt(new Bi(h,14,10),n);d.position.set(a,l,c);let f=new xt(new Bi(h*.5,10,8),new de({color:u,roughness:.2}));return f.position.set(0,h*.1,h*.72),d.add(f),e.add(d),d},o=this.rimMat;switch(t.style){case"teeth":case"rainbow":i(18,.24);break;case"shark":{i(22,.2);let a=new xt(new Oi(.3,.8,3),o);a.position.set(0,.35,-1.12),a.scale.set(.35,1,1),e.add(a);break}case"frog":{for(let a of[-.45,.45]){let c=new xt(new Bi(.34,14,10),o);c.position.set(a,.18,-1),e.add(c),s(a,-.92,.32,.24)}break}case"panda":{let a=new de({color:1973794,roughness:.6});for(let c of[-.65,.65]){let l=new xt(new Bi(.3,14,10),a);l.position.set(c,.3,-.95),e.add(l)}for(let c of[-.35,.35])s(c,-.98,.18,.12);break}case"monster":{i(14,.3);let a=new de({color:16772296,roughness:.5});for(let c of[-.55,.55]){let l=new xt(new Oi(.14,.7,8),a);l.position.set(c*1.1,.4,-1.05),l.rotation.z=-c*.6,e.add(l)}for(let c of[-.22,.22])s(c,-1,.22,.17,7995392);break}case"ice":{let a=new de({color:14678783,roughness:.1,metalness:.2,emissive:6737151,emissiveIntensity:.3});for(let c=0;c<12;c++){let l=c*Math.PI/6+.2,h=new xt(new Oi(.1,.4+c%3*.15,5),a);h.position.set(Math.cos(l)*1.1,.15,Math.sin(l)*1.1),h.rotation.x=Math.sin(l)*.4,h.rotation.z=-Math.cos(l)*.4,e.add(h)}break}default:cihCreature(e,t.style,i);break}}update(t,e=!0){let n=this.hole;if(this.group.visible=e&&n.alive,!this.group.visible)return;let i=n.r;this.group.position.set(n.x,0,-n.y),this.mask.scale.setScalar(i);let s=i*1.8+2;this.wall.scale.set(i,s,i),this.bottom.scale.setScalar(i),this.bottom.position.y=-s,this.rim.scale.setScalar(i),this.deco.scale.setScalar(i),this.swirl.scale.setScalar(i),this.swirl.material.uniforms.uTime.value=t,this.wall.material.uniforms&&(this.wall.material.uniforms.uTime.value=t),this.cihGlow&&(this.cihGlow.scale.setScalar(i),this.cihGlow.material.uniforms.uTime.value=t),(this.skin.style==="gold"||this.skin.style==="neon"||this.skin.style==="lava")&&(this.rimMat.emissiveIntensity=(this.skin.style==="gold"?.15:.6)+.3*Math.sin(t*4)),this.rim.visible=!(n.spawnShield>0&&Math.floor(t*10)%2===0);let o=this.pSeed.length;for(let a=0;a<o;a++){let c=(t*.55+this.pSeed[a])%1,l=this.pSeed[a]*40+t*(2.5+this.pSeed[a])+c*3,h=i*(1.55-c*.75);this.pData[a*3]=Math.cos(l)*h,this.pData[a*3+1]=.15+(1-c)*.4*Math.min(2,i)-Math.max(0,c-.7)*i*2,this.pData[a*3+2]=Math.sin(l)*h}this.points.geometry.attributes.position.needsUpdate=!0,this.points.material.size=.16+i*.11}dispose(){var t;(t=this.group.parent)==null||t.remove(this.group),this.group.traverse(e=>{var n,i;e.geometry&&e.geometry!==sh&&e.geometry.dispose(),e.material&&e.material!==kf&&((i=(n=e.material).dispose)==null||i.call(n))})}};var ye={none:0,legL:1,legR:2,armL:3,armR:4,spinZ:5,bob:6,spinY:7};function Vt(r,t){let e=Math.min(255,Math.max(0,(r>>16&255)*t))|0,n=Math.min(255,Math.max(0,(r>>8&255)*t))|0,i=Math.min(255,Math.max(0,(r&255)*t))|0;return e<<16|n<<8|i}var Wo=class{constructor(t,e,n,i,s,o){this.pts=t,this.nx=e,this.ny=n,this.nz=i,this.color=s,this.glow=o}},oh=class{constructor(t,e,n,i,s=0,o=0){this.faces=t,this.cx=e,this.cy=n,this.cz=i,this.anim=s,this.pivotZ=o}},j=class{constructor(){this.parts=[],this.minX=1e9,this.maxX=-1e9,this.minY=1e9,this.maxY=-1e9,this.maxZ=0}_track(t,e,n){t<this.minX&&(this.minX=t),t>this.maxX&&(this.maxX=t),e<this.minY&&(this.minY=e),e>this.maxY&&(this.maxY=e),n>this.maxZ&&(this.maxZ=n)}_face(t,e,n,i,s,o=!1){let a=t.length/3,c=0,l=0,h=0,u=0,d=0,f=0;for(let g=0;g<a;g++){let m=(g+1)%a,_=t[g*3],y=t[g*3+1],v=t[g*3+2],T=t[m*3],E=t[m*3+1],R=t[m*3+2];c+=(y-E)*(v+R),l+=(v-R)*(_+T),h+=(_-T)*(y+E),u+=_,d+=y,f+=v}u/=a,d/=a,f/=a;let p=Math.hypot(c,l,h)||1;c/=p,l/=p,h/=p;let x=t;if(c*(u-n)+l*(d-i)+h*(f-s)<0){c=-c,l=-l,h=-h,x=[];for(let g=a-1;g>=0;g--)x.push(t[g*3],t[g*3+1],t[g*3+2])}for(let g=0;g<a;g++)this._track(x[g*3],x[g*3+1],x[g*3+2]);return new Wo(x,c,l,h,e,o)}_part(t,e,n,i,s,o=0,a=0,c=!1){let l=t.map((u,d)=>this._face(u,e[d],n,i,s,Array.isArray(c)?c[d]:c)),h=new oh(l,n,i,s,o,a);return this.parts.push(h),h}box(t,e,n,i,s,o,a,c={}){let l=(t+i)/2,h=(e+s)/2,u=(n+o)/2;return this._part([[t,e,o,i,e,o,i,s,o,t,s,o],[t,e,n,t,s,n,i,s,n,i,e,n],[t,e,n,i,e,n,i,e,o,t,e,o],[t,s,n,t,s,o,i,s,o,i,s,n],[t,e,n,t,e,o,t,s,o,t,s,n],[i,e,n,i,s,n,i,s,o,i,e,o]],[c.top??a,Vt(a,.6),c.south??a,c.north??a,c.west??a,c.east??a],l,h,u,c.anim??0,c.pivotZ??0,c.glow??!1)}cbox(t,e,n,i,s,o,a,c={}){return this.box(t-i/2,e-s/2,n,t+i/2,e+s/2,n+o,a,c)}prism(t,e,n,i,s,o,a,c,l={}){let h=l.rot??0,u=l.sx??1,d=l.sy??1,f=[],p=[],x=[],g=[];for(let m=0;m<a;m++){let _=h+m*2*Math.PI/a;x.push(t+Math.cos(_)*s*u,e+Math.sin(_)*s*d,n),g.push(t+Math.cos(_)*o*u,e+Math.sin(_)*o*d,i)}for(let m=0;m<a;m++){let _=(m+1)%a;o>1e-6?f.push([x[m*3],x[m*3+1],n,x[_*3],x[_*3+1],n,g[_*3],g[_*3+1],i,g[m*3],g[m*3+1],i]):f.push([x[m*3],x[m*3+1],n,x[_*3],x[_*3+1],n,t,e,i]),p.push(c)}return o>1e-6&&(f.push(g),p.push(l.top??c)),s>1e-6&&(f.push(x),p.push(Vt(c,.6))),this._part(f,p,t,e,(n+i)/2,l.anim??0,l.pivotZ??0,l.glow??!1)}ball(t,e,n,i,s,o,a,c={}){let l=c.seg??7,h=c.rings??4,u=[],d=[],f=(p,x)=>{let g=-Math.PI/2+p*Math.PI/h,m=x*2*Math.PI/l+(p&1?Math.PI/l:0);return[t+Math.cos(g)*Math.cos(m)*i,e+Math.cos(g)*Math.sin(m)*s,n+Math.sin(g)*o]};for(let p=0;p<h;p++)for(let x=0;x<l;x++){let g=f(p,x),m=f(p,x+1),_=f(p+1,x+1),y=f(p+1,x),v=c.topColor!=null&&p>=h/2?c.topColor:a;p===0?(u.push([...g,..._,...y]),d.push(v)):p===h-1?(u.push([...g,...m,...y]),d.push(v)):(u.push([...g,...m,..._]),d.push(v),u.push([...g,..._,...y]),d.push(v))}return this._part(u,d,t,e,n,c.anim??0,c.pivotZ??0,c.glow??!1)}gable(t,e,n,i,s,o,a,c={}){let l=c.overhang??0;t-=l,e-=l,n+=l,i+=l;let h=c.gableColor??a,u=(t+n)/2,d=(e+i)/2;return c.alongX!==!1?this._part([[t,e,s,n,e,s,n,d,o,t,d,o],[t,i,s,t,d,o,n,d,o,n,i,s],[t,e,s,t,d,o,t,i,s],[n,e,s,n,i,s,n,d,o],[t,e,s,t,i,s,n,i,s,n,e,s]],[a,a,h,h,Vt(a,.6)],u,d,(s+o)/2):this._part([[t,e,s,u,e,o,u,i,o,t,i,s],[n,e,s,n,i,s,u,i,o,u,e,o],[t,e,s,n,e,s,u,e,o],[t,i,s,u,i,o,n,i,s],[t,e,s,t,i,s,n,i,s,n,e,s]],[a,a,h,h,Vt(a,.6)],u,d,(s+o)/2)}pyramid(t,e,n,i,s,o,a,c={}){let l=(t+n)/2,h=(e+i)/2,u=c.inset??0;if(u<=0)return this._part([[t,e,s,n,e,s,l,h,o],[n,e,s,n,i,s,l,h,o],[n,i,s,t,i,s,l,h,o],[t,i,s,t,e,s,l,h,o],[t,e,s,t,i,s,n,i,s,n,e,s]],[a,a,a,a,Vt(a,.6)],l,h,(s+o)/2);let d=t+u,f=e+u,p=n-u,x=i-u;return this._part([[t,e,s,n,e,s,p,f,o,d,f,o],[n,e,s,n,i,s,p,x,o,p,f,o],[n,i,s,t,i,s,d,x,o,p,x,o],[t,i,s,t,e,s,d,f,o,d,x,o],[d,f,o,p,f,o,p,x,o,d,x,o],[t,e,s,t,i,s,n,i,s,n,e,s]],[a,a,a,a,a,Vt(a,.6)],l,h,(s+o)/2)}extrude(t,e,n,i,s={}){let o=t.length/2,a=0,c=0;for(let f=0;f<o;f++)a+=t[f*2],c+=t[f*2+1];a/=o,c/=o;let l=[],h=[];for(let f=0;f<o;f++){let p=(f+1)%o;l.push([t[f*2],t[f*2+1],e,t[p*2],t[p*2+1],e,t[p*2],t[p*2+1],n,t[f*2],t[f*2+1],n]),h.push(i)}let u=[],d=[];for(let f=0;f<o;f++)u.push(t[f*2],t[f*2+1],n),d.push(t[f*2],t[f*2+1],e);return l.push(u),h.push(s.top??i),l.push(d),h.push(Vt(i,.6)),this._part(l,h,a,c,(e+n)/2,0,0,s.glow??!1)}decal(t,e,n,i,s,o,a,c=!1){let l={T:0,S:2,N:3,W:4,E:5}[e],h=t.faces[l],u=.025,d;switch(e){case"S":{let f=h.pts[1]-u;d=[n,f,i,s,f,i,s,f,o,n,f,o];break}case"N":{let f=h.pts[1]+u;d=[s,f,i,n,f,i,n,f,o,s,f,o];break}case"W":{let f=h.pts[0]-u;d=[f,s,i,f,n,i,f,n,o,f,s,o];break}case"E":{let f=h.pts[0]+u;d=[f,n,i,f,s,i,f,s,o,f,n,o];break}default:{let f=h.pts[2]+u;d=[n,i,f,s,i,f,s,o,f,n,o,f]}}t.faces.push(new Wo(d,h.nx,h.ny,h.nz,a,c))}windows(t,e,n,i,s,o,a,c,l){let h=e==="S"||e==="N",u=h?n:i,d=h?s:o,f=a+(l.zStart??0),p=(d-u)/l.cols,x=(c-f)/l.rows,g=l.fillU??.62,m=l.fillV??.55,_=l.seed??1;for(let y=0;y<l.rows;y++)for(let v=0;v<l.cols;v++){let T=u+v*p+p*(1-g)/2,E=f+y*x+x*(1-m)/2;_=_*1103515245+12345&2147483647;let R=l.glowRandom&&_%100<55;this.decal(t,e,T,E,T+p*g,E+x*m,R?l.glowColor??l.color:l.color,R)}}rot(t,e){let n=e.rx??0,i=e.ry??0,s=e.rz??0,o=e.ox??0,a=e.oy??0,c=e.oz??0,l=(u,d,f,p)=>{if(p||(u-=o,d-=a,f-=c),n){let x=Math.cos(n),g=Math.sin(n),m=d*x-f*g,_=d*g+f*x;d=m,f=_}if(i){let x=Math.cos(i),g=Math.sin(i),m=u*x+f*g,_=-u*g+f*x;u=m,f=_}if(s){let x=Math.cos(s),g=Math.sin(s),m=u*x-d*g,_=u*g+d*x;u=m,d=_}return p||(u+=o,d+=a,f+=c),[u,d,f]};for(let u of t.faces){for(let f=0;f<u.pts.length/3;f++){let p=l(u.pts[f*3],u.pts[f*3+1],u.pts[f*3+2],!1);u.pts[f*3]=p[0],u.pts[f*3+1]=p[1],u.pts[f*3+2]=p[2],this._track(p[0],p[1],p[2])}let d=l(u.nx,u.ny,u.nz,!0);u.nx=d[0],u.ny=d[1],u.nz=d[2]}let h=l(t.cx,t.cy,t.cz,!1);return t.cx=h[0],t.cy=h[1],t.cz=h[2],t}translate(t,e,n,i){for(let s of t.faces)for(let o=0;o<s.pts.length/3;o++)s.pts[o*3]+=e,s.pts[o*3+1]+=n,s.pts[o*3+2]+=i,this._track(s.pts[o*3],s.pts[o*3+1],s.pts[o*3+2]);return t.cx+=e,t.cy+=n,t.cz+=i,t}build(t={}){let e=new Map;for(let s of this.parts){let o=s.anim===0?"static":`${s.anim}:${s.pivotZ.toFixed(3)}`;e.has(o)||e.set(o,{anim:s.anim,pivotZ:s.pivotZ,parts:[]}),e.get(o).parts.push(s)}let n=[];for(let s of e.values()){let o=0,a=0;for(let h of s.parts)o+=h.cx,a+=h.cy;o/=s.parts.length,a/=s.parts.length;let c=Of(s.parts,!1),l=Of(s.parts,!0);n.push({anim:s.anim,pivot:new I(s.anim===ye.spinY?0:o,s.pivotZ,s.anim===ye.spinY?0:-a),lit:c,glow:l})}let i=t.radius??Math.max(Math.abs(this.minX),Math.abs(this.maxX),Math.abs(this.minY),Math.abs(this.maxY));return{groups:n,radius:i,height:this.maxZ,minX:this.minX,maxX:this.maxX,minY:this.minY,maxY:this.maxY}}},Ff=[5e-4,.9995];function Of(r,t){let e=[],n=[],i=[],s=[],o=[],a=0;for(let l of r)for(let h of l.faces){if(!!h.glow!==t)continue;let u=h.pts.length/3,d=(h.color>>16&255)/255,f=(h.color>>8&255)/255,p=(h.color&255)/255,x=rh(d),g=rh(f),m=rh(p);for(let _=0;_<u;_++){let y=h.pts[_*3],v=h.pts[_*3+1],T=h.pts[_*3+2];e.push(y,T,-v),n.push(h.nx,h.nz,-h.ny);let E=1;!t&&Math.abs(h.nz)<.6&&T<1.8&&T>=0&&(E=.72+.28*(T/1.8)),i.push(x*E,g*E,m*E),s.push(Ff[0],Ff[1])}for(let _=1;_<u-1;_++)o.push(a,a+_,a+_+1);a+=u}if(a===0)return null;let c=new Zt;return c.setAttribute("position",new Tt(e,3)),c.setAttribute("normal",new Tt(n,3)),c.setAttribute("color",new Tt(i,3)),c.setAttribute("uv",new Tt(s,2)),c.setIndex(o),c}function rh(r){return r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)}function Bf(r,t){if(r.atm)return r.atm;if(r.mode==="attract")return{time:t==="neon"?"night":"day",weather:t==="winter"?"snow":"clear"};let e=Vv(r.seed??1),n=r.index??-1,i="day";t==="neon"?i="night":n>=0?i=n===3||n===7?"sunset":n===8&&t!=="candy"?"night":"day":i=["day","day","sunset","night"][e%4];let s="clear";return t==="winter"?s="snow":t==="desert"||t==="mars"?s=(e>>3)%3===0?"haze":"clear":t!=="candy"&&(e>>4)%4===0&&(s="rain"),{time:i,weather:s}}function Vv(r){let t=(r|0)*2654435761;return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,Math.abs(t|0)}function zf(r,t,e){var o,a;let{sun:n,hemi:i,scene:s}=r;e.time==="sunset"?(n.color.set(16754784),n.intensity=t.sun*.9,i.color.set(16763048),i.groundColor.set(5917290),i.intensity=t.hemi*.85,s.fog.color.set(15905932),s.background=new dt(t.water).lerp(new dt(16751210),.35),s.environmentIntensity=(t.envI??.5)*.8,(o=r.waterMat)==null||o.color.lerp(new dt(16751210),.25)):e.time==="night"&&!t.night&&(n.color.set(10466559),n.intensity=t.sun*.32,i.color.set(5925552),i.groundColor.set(1710640),i.intensity=t.hemi*.55,s.fog.color.set(1318974),s.background=new dt(t.water).multiplyScalar(.3),s.environmentIntensity=(t.envI??.5)*.35,(a=r.waterMat)==null||a.color.multiplyScalar(.35)),e.weather==="rain"?(n.intensity*=.6,i.intensity*=.85,s.fog.color.lerp(new dt(9082536),.5)):e.weather==="haze"&&s.fog.color.lerp(new dt(14725248),.5),r.fogScale=e.weather==="haze"?.7:e.weather==="rain"?.85:1}var Xo=class{constructor(t,e,n){this.kind=e,this.scene=t;let i=Math.round((e==="rain"?700:600)*(n==="low"?.45:n==="high"?1.4:1));this.n=i,this.p=new Float32Array(i*3),this.v=new Float32Array(i);for(let s=0;s<i;s++)this.p[s*3]=Math.random(),this.p[s*3+1]=Math.random(),this.p[s*3+2]=Math.random(),this.v[s]=.7+Math.random()*.6;if(e==="rain"){this.pos=new Float32Array(i*6);let s=new Zt;s.setAttribute("position",new re(this.pos,3)),this.obj=new Is(s,new ki({color:13623551,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}))}else{this.pos=new Float32Array(i*3);let s=new Zt;s.setAttribute("position",new re(this.pos,3)),this.obj=new hi(s,new Wn({color:16777215,size:.5,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}))}this.obj.frustumCulled=!1,this.obj.renderOrder=10,t.add(this.obj),this.t=0}update(t,e,n,i){this.t+=t;let s=i*.9,o=i*.85,a=this.kind==="rain",c=(a?1.4:.12)*t,l=Math.max(.6,i*.035);for(let h=0;h<this.n;h++){let u=this.p[h*3+1]-c*this.v[h];u<0&&(u+=1),this.p[h*3+1]=u;let d=e+(this.p[h*3]-.5)*2*s,f=n+(this.p[h*3+2]-.5)*2*s,p=u*o;if(a){let x=h*6;this.pos[x]=d,this.pos[x+1]=p,this.pos[x+2]=f,this.pos[x+3]=d+l*.08,this.pos[x+4]=p+l,this.pos[x+5]=f}else{d+=Math.sin(this.t*.9+h)*i*.01,f+=Math.cos(this.t*.7+h*1.3)*i*.01;let x=h*3;this.pos[x]=d,this.pos[x+1]=p,this.pos[x+2]=f}}a||(this.obj.material.size=Math.max(.25,i*.012)),this.obj.geometry.attributes.position.needsUpdate=!0}dispose(){this.scene.remove(this.obj),this.obj.geometry.dispose(),this.obj.material.dispose()}};var Gv=new I(0,1,0),Vf={value:new jt(0,0,0,0)};function ah(r){return r.onBeforeCompile=t=>{t.uniforms.uCut=Vf,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCihW;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 cihW = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          cihW = batchingMatrix * cihW;
        #endif
        #ifdef USE_INSTANCING
          cihW = instanceMatrix * cihW;
        #endif
        cihW = modelMatrix * cihW;
        vCihW = cihW.xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCihW;
uniform vec4 uCut;`).replace("void main() {",`void main() {
        // screen-door fade for tall geometry inside the camera->hole sight corridor
        if (uCut.w > 0.0 && vCihW.y > 3.0) {
          vec3 seg = uCut.xyz - cameraPosition;
          float t = dot(vCihW - cameraPosition, seg) / dot(seg, seg);
          if (t > 0.02 && t < 0.93) {
            float d = length(vCihW - (cameraPosition + seg * t));
            float fade = smoothstep(uCut.w, uCut.w * 0.55, d);
            if (fade > 0.45) discard;
          }
        }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.rgb *= clamp(1.0 + vCihW.y / 4.5, 0.03, 1.0);`)},r.customProgramCacheKey=()=>"cihdepth",r}
function cihSkyEnv(){let e=new Di,g=new Bi(50,48,24),p=g.attributes.position,c=[],top=new dt(10405358),hor=new dt(16775406),gnd=new dt(13155232),t=new dt;
for(let k=0;k<p.count;k++){let y=p.getY(k)/50;y>0?t.copy(hor).lerp(top,Math.pow(y,.5)):t.copy(hor).lerp(gnd,Math.min(1,-y*5));c.push(t.r,t.g,t.b)}
g.setAttribute("color",new Tt(c,3));e.add(new xt(g,new _e({vertexColors:!0,side:Re,fog:!1})));
let s=new xt(new Bi(3.5,16,8),new _e({color:new dt(16773590).multiplyScalar(40)}));s.position.set(-26,36,22),e.add(s);
for(let k=0;k<7;k++){let a=k/7*Math.PI*2+.4,m=new xt(new Bi(6+k%3*2,12,6),new _e({color:new dt(16777215).multiplyScalar(1.4)}));m.scale.set(1.6,.45,1),m.position.set(Math.cos(a)*44,9+k%2*5,Math.sin(a)*44),m.lookAt(0,m.position.y,0),e.add(m)}
return e}
var cihDotTex=null;function cihDot(){if(cihDotTex)return cihDotTex;let c=document.createElement("canvas");c.width=c.height=64;let x=c.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.35,"rgba(255,255,255,.8)"),g.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=g,x.fillRect(0,0,64,64);return cihDotTex=new Ps(c)}
var cihWallV="varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
cihWallF="uniform float uTime;uniform vec3 uColor;uniform float uGlow;varying vec3 vP;void main(){float dep=clamp(-vP.y,0.0,1.0);float a=atan(vP.z,vP.x);float sp=0.5+0.5*sin(a*5.0+dep*26.0-uTime*4.5);float rg=0.5+0.5*sin(dep*70.0-uTime*7.0);float fade=1.0-smoothstep(0.0,0.75,dep);fade*=fade;vec3 c=uColor*(0.35+1.1*sp*uGlow)*fade+vec3(1.0)*rg*0.18*uGlow*fade*fade+uColor*0.04;gl_FragColor=vec4(c,1.0);}",
cihGlowV="varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
cihGlowF="uniform float uTime;uniform vec3 uColor;uniform float uGlow;varying vec2 vP;void main(){float d=length(vP);float a=atan(vP.y,vP.x);float g=exp(-(d-1.0)*6.0);float s1=0.5+0.5*sin(a*6.0+d*14.0-uTime*5.0);float s2=0.5+0.5*sin(-a*4.0+d*8.0-uTime*3.2);float i=g*(0.55+1.1*s1*s2)*uGlow;float m=smoothstep(0.99,1.03,d)*(1.0-smoothstep(1.45,1.6,d));i*=m;float e=exp(-(d-1.0)*28.0)*m;gl_FragColor=vec4(uColor*i*1.7+vec3(e*0.55),i);}";
function cihRepaint(x,kit,ox,oy){let sw=(X,Y,a,b,c,d)=>{for(let[k,t,u]of[[0,a,b],[32,c,d]]){let g=x.createLinearGradient(0,oy+Y,0,oy+Y+128);g.addColorStop(0,t),g.addColorStop(1,u),x.fillStyle=g,x.fillRect(ox+X+k,oy+Y,32,128)}};
if(kit==="suburban")sw(0,128,"#ef7b4f","#c4502f","#e0653d","#9c3b22");
if(kit==="commercial")sw(0,128,"#f2675a","#c9463d","#e2574b","#a63a31"),sw(64,256,"#a7aab4","#8b8e99","#969aa5","#7a7d88")}
function cihCol(h){return new dt().setHex(h,"srgb-linear")}
// ---- lush stylised vegetation (vertex coloured, smooth shaded, atlas batch compatible)
var cihLeaf=[6143027,5023278,7192378,4103738,8176191,5615666];
function cihVeg(kind,seed,H,R){let r=new An(seed*977+31),P=[],N=[],C=[],U=[],X=[],n=0,c=new dt,v=new I,q=new I;
let leaf=new dt(cihLeaf[r.int(cihLeaf.length)]),tip=new dt(13166698),bark=new dt(8015662);
let push=(x,y,z,nx,ny,nz,col)=>{P.push(x,y,z),N.push(nx,ny,nz),C.push(col.r,col.g,col.b),U.push(5e-4,.9995),X.push(n++)};
let blob=(cx,cy,cz,rad,det,y0,y1)=>{let g=new Ao(1,det),p=g.attributes.position,hs=r.next()*.12-.06,bc=leaf.clone().offsetHSL(hs*.25,0,hs*.4),ph=r.next()*9;
for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k).normalize();let d=1+.13*Math.sin(v.x*4.1+ph)*Math.sin(v.y*3.7+ph*.7)*Math.sin(v.z*4.3+ph*1.3);
let x=cx+v.x*rad*d,y=cy+v.y*rad*d*.9,z=cz+v.z*rad*d,h=Math.min(1,Math.max(0,(y-y0)/Math.max(.01,y1-y0)));
c.copy(bc).multiplyScalar(.42+.75*h+.18*Math.max(0,v.y)),c.lerp(tip,Math.max(0,v.y)*.28*h);v.y<-.3&&c.multiplyScalar(.8);push(x,y,z,v.x,v.y,v.z,c)}};
let cone=(cy,rad,ht,y0,y1)=>{let g=new Oi(rad,ht,11,2),p=g.attributes.position,nm=g.attributes.normal,ii=g.index;for(let k=0;k<ii.count;k++){let j=ii.getX(k);v.fromBufferAttribute(p,j),q.fromBufferAttribute(nm,j);let y=v.y+cy+ht/2,h=Math.min(1,Math.max(0,(y-y0)/Math.max(.01,y1-y0)));let w=.06*Math.sin(Math.atan2(v.z,v.x)*11);c.copy(leaf).multiplyScalar(.45+.7*h),c.lerp(tip,.2*h*Math.max(0,q.y));push(v.x*(1+w),y,v.z*(1+w),q.x,q.y,q.z,c)}};
let trunk=(h,rb,rt)=>{let g=new dr(rt,rb,h,8,1,!0),p=g.attributes.position,nm=g.attributes.normal,ii=g.index;for(let k=0;k<ii.count;k++){let j=ii.getX(k);v.fromBufferAttribute(p,j),q.fromBufferAttribute(nm,j);let y=v.y+h/2;c.copy(bark).multiplyScalar(.55+.45*(y/h));push(v.x,y,v.z,q.x,q.y,q.z,c)}};
if(kind==="bush"){let m=3+r.int(3);for(let k=0;k<m;k++){let a=k/m*Math.PI*2+r.next(),o=k?R*.45:0,rr=R*(k?.5:.62);blob(Math.cos(a)*o,rr*.7,Math.sin(a)*o,rr,1,0,H)}}
else if(kind==="pine"){trunk(H*.25,R*.13,R*.08);let l=4;for(let k=0;k<l;k++){let t=k/l,rad=R*(1-t*.62),ht=H*.36,cy=H*.2+t*H*.52;cone(cy,rad,ht,H*.2,H)}}
else{let tall=kind==="tall",th=H*(tall?.34:.4);trunk(th+H*.08,R*.12,R*.07);let cy=th+(H-th)*.48,cr=Math.min(R*.62,(H-th)*.5);blob(0,cy,0,cr,2,th,H);let m=tall?3:5+r.int(2);
for(let k=0;k<m;k++){let a=k/m*Math.PI*2+r.next()*.6,o=R*(tall?.25:.42),rr=cr*(.55+r.next()*.2),yy=tall?th+(H-th)*(.25+.55*k/m):cy+(r.next()-.35)*cr*.7;blob(Math.cos(a)*o,yy,Math.sin(a)*o,rr,tall?1:2,th,H)}}
let g=new Zt;g.setAttribute("position",new Tt(P,3)),g.setAttribute("normal",new Tt(N,3)),g.setAttribute("uv",new Tt(U,2)),g.setAttribute("color",new Tt(C,3)),g.setIndex(X);return g}
function cihReplaceVeg(L){let map={tree_default:"round",tree_oak:"round",tree_fat:"round",tree_detailed:"round",tree_simple:"round",tree_tall:"tall",tree_pineTallA:"pine",tree_pineRoundA:"pine",tree_pineDefaultA:"pine",tree_cone:"pine",plant_bush:"bush",plant_bushLarge:"bush",plant_bushDetailed:"bush"},i=0;
let one=(id,kind)=>{let m=L.models.get(id);if(!m)return;try{let H=Math.max(.6,m.height),R=Math.max(.4,Math.min(m.radius,kind==="bush"?m.radius:H*.36));if(kind==="round")R=Math.max(R,H*.27);L.models.set(id,kv(cihVeg(kind,++i,H,R),1,0,"atlas",id))}catch(e){console.log("veg",id,e)}};
for(let[k,v]of Object.entries(map))one("nature/"+k,v);one("suburban/tree-large","round"),one("suburban/tree-small","round")}
var Tn=class r{constructor(t,e,n="medium"){this.lib=e,this.quality=n,this.renderer=new vo({canvas:t,antialias:n!=="low",stencil:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r.PR[n]??1.15)),this.renderer.outputColorSpace=ae,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=n!=="low",this.renderer.shadowMap.type=Do,this.scene=new Di,this.camera=new Me(42,1,.5,2e3);let i=new Rs(this.renderer);this.env=i.fromScene(cihSkyEnv(),.02).texture,this.scene.environment=this.env,this.hemi=new xr(14675967,9079434,.75),this.scene.add(this.hemi),this.sun=new zi(16774368,1.35),this.sun.castShadow=n!=="low";let s=n==="high"?2048:1536;this.sun.shadow.mapSize.set(s,s),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.scene.add(this.sun,this.sun.target),this.batches={},this.mats={},this.holeViews=[],this.groundMeshes=[],this.fx=new ch(this.scene),this.shakeT=0,this._m=new Et,this._m2=new Et,this._q=new Ce,this._q2=new Ce,this._v=new I,this._s=new I,this._ax=new I,this._m3=new Et,this._m4=new Et,this.cssW=window.innerWidth,this.cssH=window.innerHeight,this.pickupMeshes=new Map,this.targetRings=[],this._makeMaterials()}resize(t,e){this.cssW=t,this.cssH=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}_makeMaterials(){let t=this.lib,e=(t==null?void 0:t.textures)??{},n=(t==null?void 0:t.atlas)??null,i=o=>ah(new de(o));this.mats.atlas=i({map:n,vertexColors:!0,roughness:.78,metalness:.02}),this.mats.vehicle=i({map:n,vertexColors:!0,roughness:.3,metalness:.35,envMapIntensity:1.2}),this.mats.glow=ah(new _e({vertexColors:!0,toneMapped:!1}));let s=(o,a=.6,c=.05,l=.6)=>{let h=e[o];return i({map:(h==null?void 0:h.color)??null,normalMap:(h==null?void 0:h.normal)??null,vertexColors:!0,roughness:a,metalness:c,color:h!=null&&h.color?16777215:12434877,envMapIntensity:l})};for(let o of["facade1","facade2","facade6","facade7"])this.mats[o]=s(o,.28,.3,1.3);for(let o of["facade3","facade4","facade5","bricks","concrete","corrugated","wood"])this.mats[o]=s(o,.7,.04,.8);this.mats.roof_gravel=s("roof_gravel",.9,0),this.mats.roof_tiles=s("roof_tiles",.8,0)}groundMaterial(t,e){var o,a;let n=e.mats[t]??{color:16711935},i=n.tex?(a=(o=this.lib)==null?void 0:o.textures)==null?void 0:a[n.tex]:null,s;return n.water?s=new de({color:n.color,roughness:.08,metalness:.1,envMapIntensity:1.2}):n.glow?s=new _e({color:n.color,toneMapped:!1}):s=new de({map:(i==null?void 0:i.color)??null,normalMap:this.quality!=="low"?(i==null?void 0:i.normal)??null:null,color:n.color??16777215,roughness:n.shiny?.15:.92,metalness:0,normalScale:new Nt(.6,.6)}),Object.assign(s,{stencilWrite:!0,stencilRef:1,stencilFunc:xf,stencilFail:yn,stencilZFail:yn,stencilZPass:yn}),s}build(t){this.clear(),this._pendingShadows!==void 0&&this._setShadows(this._pendingShadows),this.session=t;let e=t.world,n=t.theme;this.theme=n,this.scene.background=new dt(n.water),this.scene.fog=new yo(n.fog,200,900),this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.ground),this.hemi.intensity=n.hemi,this.sun.intensity=n.sun,this.sun.color.set(n.night?10463487:16774368),this.scene.environmentIntensity=(n.envI??.5)*2.2,this._buildGround(e,n),this.atm=Bf(t.spec,n.id),zf(this,n,this.atm),(this.atm.weather==="rain"||this.atm.weather==="snow")&&(this.precip=new Xo(this.scene,this.atm.weather,this.quality)),this._buildBatches(t);for(let i of t.holes)this.holeViews.push(new Bs(this.scene,i,i.isPlayer||i===t.player?t.o.skin:i.skin));this._pickupDefs(),this._warmShaders(),this.renderer.shadowMap.needsUpdate=!0}_warmShaders(){let t=[...this.pickupProto,this.fx.dust,this.fx.debris],e=this.targetRings[0]??this._ringMesh();this.targetRings.length||(e.visible=!1,this.scene.add(e),this.targetRings.push(e)),t.push(e);let n=t.map(i=>i.visible);for(let i of t)i.visible=!0,i.parent||(i.userData.warm=!0,this.scene.add(i));try{this.renderer.compile(this.scene,this.camera)}catch{}t.forEach((i,s)=>{i.visible=n[s],i.userData.warm&&(this.scene.remove(i),delete i.userData.warm)})}_ringMesh(){let t=new xt(new pr(1,1.18,40).rotateX(-Math.PI/2),new _e({color:16766464,transparent:!0,depthWrite:!1,toneMapped:!1}));return t.renderOrder=3,t}clear(){var t;for(let e of Object.values(this.batches))this.scene.remove(e),e.dispose();this.batches={};for(let e of this.groundMeshes)this.scene.remove(e),e.geometry.dispose(),e.material.dispose();this.groundMeshes=[];for(let e of this.holeViews)e.dispose();this.holeViews=[];for(let e of this.pickupMeshes.values())this.scene.remove(e);this.pickupMeshes.clear();for(let e of this.targetRings)this.scene.remove(e);this.targetRings=[],this.fx.clear(),(t=this.precip)==null||t.dispose(),this.precip=null,this.fogScale=1}_buildGround(t,e){let n=new Map,i=(d,f,p)=>{let x=`${d}|${f}`;return n.has(x)||n.set(x,{key:d,layer:f,pos:[],uv:[],idx:[]}),n.get(x)},s=d=>{var f;return((f=e.mats[d])==null?void 0:f.tile)??4},o=(d,f,p,x,g,m)=>{let _=i(d,f),y=s(d),v=f*.012,T=_.pos.length/3;_.pos.push(p,v,-x,g,v,-x,g,v,-m,p,v,-m),_.uv.push(p/y,x/y,g/y,x/y,g/y,m/y,p/y,m/y),_.idx.push(T,T+1,T+2,T,T+2,T+3)},a=t.size;o(e.base,0,-3,-3,a+3,a+3);for(let d of t.ground)o(d.mat,d.layer,d.x0,d.y0,d.x1,d.y1);for(let d of t.groundCircles){let f=i(d.mat,d.layer),p=s(d.mat),x=d.layer*.012,g=28,m=f.pos.length/3;f.pos.push(d.x,x,-d.y),f.uv.push(d.x/p,d.y/p);for(let _=0;_<=g;_++){let y=_*Math.PI*2/g,v=d.x+Math.cos(y)*d.r,T=d.y+Math.sin(y)*d.r;f.pos.push(v,x,-T),f.uv.push(v/p,T/p)}for(let _=0;_<g;_++)f.idx.push(m,m+_+2,m+_+1)}for(let d of n.values()){let f=new Zt;f.setAttribute("position",new Tt(d.pos,3)),f.setAttribute("uv",new Tt(d.uv,2)),f.setIndex(d.idx),f.computeVertexNormals();let p=f.attributes.normal;for(let g=0;g<p.count;g++)p.setXYZ(g,0,1,0);let x=new xt(f,this.groundMaterial(d.key,e));x.material.polygonOffset=!0,x.material.polygonOffsetFactor=-d.layer,x.material.polygonOffsetUnits=-d.layer*2,x.receiveShadow=!0,x.renderOrder=d.layer,this.scene.add(x),this.groundMeshes.push(x)}let c=new de({color:e.water,roughness:.12,metalness:.15,envMapIntensity:1.3});this.waterMat=c;let l=2500,h=2.5;for(let[d,f,p,x]of[[-l,-l,a+l,-a-h],[-l,h,a+l,l],[-l,-a-h,-h,h],[a+h,-a-h,a+l,h]]){let g=new Ts(p-d,x-f).rotateX(-Math.PI/2),m=new xt(g,c);m.position.set((d+p)/2,-.7,(f+x)/2),m.receiveShadow=!0,this.scene.add(m),this.groundMeshes.push(m)}let u=new de({color:12432806,roughness:.9});for(let[d,f,p,x]of[[a/2,1.25,a+5,2.5],[a/2,-a-1.25,a+5,2.5],[-1.25,-a/2,2.5,a],[a+1.25,-a/2,2.5,a]]){let g=new xt(new En(p,.8,x),u);g.position.set(d,-.41,f),g.receiveShadow=!0,this.scene.add(g),this.groundMeshes.push(g)}}_buildBatches(t){let e=t.world,n=[...e.statics,...e.movers],i={},s=(a,c)=>{let l=i[a]??(i[a]={geos:new Map,inst:0,verts:0,idx:0});return l.geos.has(c)||(l.geos.set(c,-1),l.verts+=c.attributes.position.count,l.idx+=c.index?c.index.count:c.attributes.position.count),l},o=t.spec.mode==="endless"||t.spec.mode==="infinity"?400:0;for(let a of n){for(let c of a.def.groups)s(c.batch,c.geo).inst++;if(a.def.frames){let c=a.def.frames;for(let l of[...c.walk,...c.run,c.idle,c.fall])s("atlas",l)}}i.atlas&&(i.atlas.inst+=o);for(let[a,c]of Object.entries(i)){let l=this.mats[a]??this.mats.atlas,h=new So(c.inst+16,c.verts+64,c.idx+64,l);h.castShadow=a!=="glow",h.receiveShadow=a!=="glow",h.sortObjects=!1;for(let u of c.geos.keys())c.geos.set(u,h.addGeometry(u));this.scene.add(h),this.batches[a]=h}this.reg=i;for(let a of n)this.addThing(a)}addThing(t){let e=[];for(let n of t.def.groups){let i=this.batches[n.batch],s=this.reg[n.batch];if(!i||!s)continue;let o=s.geos.get(n.geo);if(o===void 0||o<0)continue;let a=i.addInstance(o);e.push({bm:i,id:a,g:n})}t.handle=e,t.frameKey=null,t.dirty=!0,this._syncThing(t)}_pickupDefs(){let t=e=>{let n=new j;e===0?(n.prism(0,0,0,.25,.7,.7,16,2733814,{top:16777215,glow:!0}),n.box(-.04,-.04,.25,.04,.45,.3,2503224,{glow:!0}),n.box(-.04,-.04,.25,.32,.04,.3,2503224,{glow:!0})):e===1?n.extrude([-.2,-.7,.35,-.05,.05,-.05,.25,.7,-.3,.05,-.05,.05],0,.3,16771584,{glow:!0}):e===2?(n.box(-.6,-.15,0,-.25,.15,.9,15022389,{glow:!0}),n.box(.25,-.15,0,.6,.15,.9,15022389,{glow:!0}),n.box(-.6,-.15,.9,.6,.15,1.2,15022389,{glow:!0}),n.box(-.6,-.16,0,-.25,.16,.2,15527921,{glow:!0}),n.box(.25,-.16,0,.6,.16,.2,15527921,{glow:!0})):n.prism(0,0,0,.3,.6,.6,16,16761095,{top:16769154,glow:!0});let i=Kn(n.build(),"pickup"),s=new Ae;for(let a of i.groups)s.add(new xt(a.geo,new _e({vertexColors:!0,toneMapped:!1})));let o=new xt(new pr(.9,1.3,32).rotateX(-Math.PI/2),new _e({color:16774557,transparent:!0,opacity:.55,depthWrite:!1}));return o.position.y=-.55,s.add(o),s.scale.setScalar(1.6),s};this.pickupProto=[0,1,2,3].map(t)}_syncThing(t){if(!t.handle)return;let e=t.state!==2,n=this._m;this._q.setFromAxisAngle(Gv,t.yaw);let i=t.tilt+t.wobble;Math.abs(i)>1e-4&&(this._ax.set(t.tiltAx,0,-t.tiltAy).normalize(),this._q2.setFromAxisAngle(this._ax,i),this._q.premultiply(this._q2));let s=t.scale;if(t.state===1&&t.hole){let o=-t.z/(t.height+t.hole.r);o>.5&&(s*=Math.max(.3,1-(o-.5)))}if(n.compose(this._v.set(t.x,t.z,-t.y),this._q,this._s.set(s,s,s)),t.def.frames&&t.handle.length){let o=t.def.frames,a;if(t.state===1)a=o.fall;else if(t.animAmp===0)a=o.idle;else{let c=t.animAmp>=2?o.run:o.walk;a=c[Math.floor((t.animPhase/(Math.PI*2)%1+1)%1*c.length)%c.length]}if(a!==t.frameKey){let c=this.reg.atlas.geos.get(a);c!==void 0&&c>=0&&t.handle[0].bm.setGeometryIdAt(t.handle[0].id,c),t.frameKey=a}}for(let o of t.handle){if(o.bm.setVisibleAt(o.id,e),!e)continue;let a=o.g;if(a.anim===0||a.anim<=4&&!t.animAmp){o.bm.setMatrixAt(o.id,n);continue}let c=a.pivot,l=this._m2,h=0;switch(a.anim){case 1:case 4:h=Math.sin(t.animPhase)*.6*Math.min(1.4,t.animAmp),l.makeRotationZ(h);break;case 2:case 3:h=-Math.sin(t.animPhase)*.6*Math.min(1.4,t.animAmp),l.makeRotationZ(h);break;case 5:l.makeRotationY(t.animPhase*2);break;case 7:l.makeRotationZ(t.animPhase*1.5);break;case 6:l.makeTranslation(0,Math.sin(t.animPhase*2)*.15,0);break;default:l.identity()}let u=this._m3.makeTranslation(c.x,c.y,c.z).multiply(l).multiply(this._m4.makeTranslation(-c.x,-c.y,-c.z));o.bm.setMatrixAt(o.id,u.premultiply(n))}}sync(t,e){var a;let n=t.world,i=t.time;for(let c of n.movers)c.dirty&&(this._syncThing(c),c.dirty=!1);for(let c of n.falling)this._syncThing(c),c.dirty=!1;for(let c of t.disturbed)c.dirty&&(this._syncThing(c),c.dirty=!1);for(let c of n.animated)c.dirty&&(this._syncThing(c),c.dirty=!1);if(this._eatenQueue)for(let c of this._eatenQueue)this._syncThing(c);this._eatenQueue=[];for(let c of this.holeViews)c.update(i);let s=new Set;for(let c of t.pickups){s.add(c.id);let l=this.pickupMeshes.get(c.id);l||(l=this.pickupProto[c.type].clone(),this.pickupMeshes.set(c.id,l),this.scene.add(l)),l.position.set(c.x,1.2+Math.sin(i*3+c.x)*.35,-c.y),l.rotation.y=i*2}for(let[c,l]of this.pickupMeshes)s.has(c)||(this.scene.remove(l),this.pickupMeshes.delete(c));t.spec.mode==="hunt"&&this._targetRings(t,i),this.fx.update(e),this._camera(t,e),(a=this.precip)==null||a.update(e,t.camX,-t.camY,t.camDist);let o=t.player;Vf.value.set(o.x,.5,-o.y,o.alive?o.r*1.5+4:0)}markGone(t){(this._eatenQueue??(this._eatenQueue=[])).push(t)}_targetRings(t,e){let n=0,i=.5+.5*Math.sin(e*6);for(let s of t.targets){if(s.state!==0)continue;let o=t.targetNeed[s.kind]??0;if((t.targetGot[s.kind]??0)>=o||Math.abs(s.x-t.camX)>t.camDist*1.2||Math.abs(s.y-t.camY)>t.camDist*1.6)continue;let a=this.targetRings[n];if(a||(a=this._ringMesh(),this.scene.add(a),this.targetRings.push(a)),a.visible=!0,a.position.set(s.x,.08,-s.y),a.scale.setScalar(s.radius*(1.2+.15*i)),a.material.opacity=.6+.4*i,n++,n>40)break}for(;n<this.targetRings.length;n++)this.targetRings[n].visible=!1}_camera(t,e){let n=t.attract,i=t.camDist*(n?1.18:1),s=Oo.degToRad(54),o=t.camX,a=-t.camY+(n?i*.1:0),c=0,l=0,h=t.shake;if(h>0&&(this.shakeT+=e*40,c=Math.sin(this.shakeT*1.3)*h*i*.012,l=Math.cos(this.shakeT*1.7)*h*i*.012),this.camera.position.set(o+c,Math.sin(s)*i+l,a+Math.cos(s)*i),this.camera.lookAt(o+c,0,a-i*.04),this.camera.near=Math.max(.5,i*.08),this.camera.far=i*5+200,this.camera.updateProjectionMatrix(),this.scene.fog){let f=this.fogScale??1;this.scene.fog.near=i*1.6*f,this.scene.fog.far=i*4.2*f}let u=i*.95;this.sun.position.set(o-.48*i*1.5,.71*i*1.5+20,a+.52*i*1.5),this.sun.target.position.set(o,0,a-i*.2);let d=this.sun.shadow.camera;Math.abs(d.right-u)>u*.08&&(d.left=-u,d.right=u,d.top=u*1.3,d.bottom=-u*1.1,d.near=1,d.far=i*5+120,d.updateProjectionMatrix())}render(){let t=this.renderer.shadowMap;if(t.enabled){t.autoUpdate=!1;let e=this.sun.shadow,n=this.shadowLive===!1?0:1;e.intensity!==n&&(e.intensity===0&&(t.needsUpdate=!0),e.intensity+=(n-e.intensity)*.12,Math.abs(n-e.intensity)<.02&&(e.intensity=n)),e.intensity>0&&(this._shFrame=((this._shFrame??0)+1)%(this.quality==="high"?1:2),this._shFrame===0&&(t.needsUpdate=!0))}this.renderer.render(this.scene,this.camera)}project(t,e,n,i){return this._v.set(t,n,-e).project(this.camera),i.x=(this._v.x*.5+.5)*this.cssW,i.y=(-this._v.y*.5+.5)*this.cssH,i.behind=this._v.z>1,i}};function Hf(r,t){let e=0;for(let n=0;n<r.length;n++)t(r[n])&&(r[e++]=r[n]);r.length=e}var ch=class{constructor(t){this.scene=t;let e=new Ao(1,1);this.dust=new Ui(e,new de({color:14208960,roughness:1,transparent:!0,opacity:.26,depthWrite:!1}),220),this.dust.count=0,this.dust.frustumCulled=!1,t.add(this.dust),this.dustP=[];let n=new En(1,1,1);this.debris=new Ui(n,ah(new de({color:10395294,roughness:.9})),260),this.debris.count=0,this.debris.frustumCulled=!1,this.debris.castShadow=!0,t.add(this.debris),this.debP=[],this._m=new Et,this._q=new Ce,this._e=new sn,this._p=new I,this._s=new I,this._c=new dt}clear(){this.dustP=[],this.debP=[],this.dust.count=0,this.debris.count=0}collapse(t,e,n,i,s){let o=Math.min(12,4+Math.round(n));for(let c=0;c<o&&this.dustP.length<220;c++){let l=Math.random()*Math.PI*2,h=n*(.6+Math.random()*.7);this.dustP.push({x:t+Math.cos(l)*h,y:e+Math.sin(l)*h,z:Math.random()*i*.3,vx:Math.cos(l)*2,vy:Math.sin(l)*2,vz:1+Math.random()*2,s:n*(.13+Math.random()*.13),life:0,max:.9+Math.random()*.5})}let a=Math.min(40,10+Math.round(n*3));for(let c=0;c<a&&this.debP.length<260;c++){let l=Math.random()*Math.PI*2,h=n*Math.random();this.debP.push({x:t+Math.cos(l)*h,y:e+Math.sin(l)*h,z:Math.random()*i,vx:(s.x-t)*.6+Math.cos(l)*3,vy:(s.y-e)*.6+Math.sin(l)*3,vz:Math.random()*4,s:.3+Math.random()*n*.12,rx:Math.random()*6,ry:Math.random()*6,life:0,hole:s,c:Math.random()})}}update(t){let e=0;Hf(this.dustP,n=>(n.life+=t)<n.max);for(let n of this.dustP){n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vx*=.97,n.vy*=.97;let i=n.s*(1+n.life*.9)*(1-Math.pow(n.life/n.max,2));this._m.compose(this._p.set(n.x,n.z,-n.y),this._q.identity(),this._s.set(i,i*.8,i)),this.dust.setMatrixAt(e++,this._m)}(e||this.dust.count)&&(this.dust.instanceMatrix.needsUpdate=!0),this.dust.count=e,this.dust.visible=e>0,e=0,Hf(this.debP,n=>(n.life+=t)<3&&n.z>-40);for(let n of this.debP){let i=n.hole,s=i.x-n.x,o=i.y-n.y,a=Math.hypot(s,o);n.vx+=s*t*2,n.vy+=o*t*2,n.vz-=25*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.z<0&&a>i.r&&(n.z=0,n.vz=Math.abs(n.vz)*.3),n.rx+=t*5,n.ry+=t*4,this._q.setFromEuler(this._e.set(n.rx,n.ry,0)),this._m.compose(this._p.set(n.x,n.z,-n.y),this._q,this._s.set(n.s,n.s*.6,n.s)),this.debris.setMatrixAt(e,this._m),this.debris.setColorAt(e,this._c.setHSL(.08,.1,.45+n.c*.35)),e++}(e||this.debris.count)&&(this.debris.instanceMatrix.needsUpdate=!0,this.debris.instanceColor&&(this.debris.instanceColor.needsUpdate=!0)),this.debris.count=e}};Tn.PR={low:1,medium:1.15,high:2};Tn.prototype.applyQuality=function(r,t=0,e=!1){var o;this.quality=r;let n=Tn.PR[r]??1.15,i=r!=="low";t>=1&&(n=Math.min(n,1.15)),t>=2&&(n=Math.min(n,1)),t>=3&&(n=Math.min(n,.85)),this.shadowLive=t<2,n=Math.min(window.devicePixelRatio||1,n),Math.abs(this.renderer.getPixelRatio()-n)>.001&&(this.renderer.setPixelRatio(n),this.renderer.setSize(this.cssW||window.innerWidth,this.cssH||window.innerHeight,!1));let s=r==="high"?2048:r==="low"?1024:1536;this.sun.shadow.mapSize.x!==s&&(this.sun.shadow.mapSize.set(s,s),(o=this.sun.shadow.map)==null||o.dispose(),this.sun.shadow.map=null),this._pendingShadows=void 0,this.renderer.shadowMap.enabled!==i&&(e?this._pendingShadows=i:this._setShadows(i))};Tn.prototype._setShadows=function(r){var t;this._pendingShadows=void 0,this.renderer.shadowMap.enabled=r,this.sun.castShadow=r,r||((t=this.sun.shadow.map)==null||t.dispose(),this.sun.shadow.map=null),this.scene.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n.needsUpdate=!0})});for(let e of Object.values(this.mats))e.needsUpdate=!0};Tn.prototype.setLowQuality=function(){this.applyQuality("low",3)};Tn.prototype.iconFor=function(r){if(!r)return"";let t=96,e=new xn(t,t),n=new Di;n.add(new xr(16777215,6710886,1.4));let i=new zi(16777215,1.6);i.position.set(-2,4,3),n.add(i);let s=new Ae;for(let f of r.groups)s.add(new xt(f.geo,this.mats[f.batch]??this.mats.atlas));r.frames&&s.add(new xt(r.frames.idle,this.mats.atlas)),s.rotation.y=-.6,n.add(s);let o=Math.max(r.height*.9,r.radius*2)+.1,a=new Me(32,1,.1,1e3);a.position.set(0,r.height*.5+o*1.3,o*2),a.lookAt(0,r.height*.4,0);let c=n.background;this.renderer.setRenderTarget(e),this.renderer.setClearColor(0,0),this.renderer.clear(),this.renderer.render(n,a);let l=new Uint8Array(t*t*4);this.renderer.readRenderTargetPixels(e,0,0,t,t,l),this.renderer.setRenderTarget(null);let h=document.createElement("canvas");h.width=t,h.height=t;let u=h.getContext("2d"),d=u.createImageData(t,t);for(let f=0;f<t;f++)d.data.set(l.subarray((t-1-f)*t*4,(t-f)*t*4),f*t*4);return u.putImageData(d,0,0),e.dispose(),h.toDataURL()};var Gi=class{constructor(t,e,n,i,s,o,a){this.def=t,this.x=e,this.y=n,this.z=0,this.yaw=i,this.scale=s,this.value=o,this.kind=a,this.state=0,this.hole=null,this.vz=0,this.tilt=0,this.tiltAx=1,this.tiltAy=0,this.wobble=0,this.animPhase=0,this.animAmp=0,this.mover=null,this.target=!1,this.cell=-1,this.fallTime=0,this.spin=0,this.handle=null,this.dirty=!0,this.big=!1,this.coins=0}get radius(){return this.def.radius*this.scale}get height(){return this.def.height*this.scale}},_n=class r{constructor(t){this.name=t.name,this.skin=t.skin,this.isPlayer=!!t.isPlayer,this.isBoss=!!t.isBoss,this.x=t.x,this.y=t.y,this.vx=0,this.vy=0,this.xp=0,this.level=1,this.r=1,this.alive=!0,this.respawn=0,this.kills=0,this.eaten=0,this.spawnShield=0,this.levelFlash=0,this.think=0,this.tx=this.x,this.ty=this.y,this.aggression=.5,this.skill=.5,this.speedFactor=1,this.speedBoost=0,this.magnet=0,this.gravity=1,this.eatSpeed=1,this.view=null}get targetR(){return r.radiusForLevel(this.level)}get speed(){return(5.2+this.r*.95)*this.speedFactor*(this.speedBoost>0?1.55:1)}static radiusForLevel(t){let e=t-1;return 1+.6*e+.035*e*e}static xpForLevel(t){return t<=1?0:Math.round(2.5*Math.pow(t-1,2.45))}get levelProgress(){let t=r.xpForLevel(this.level),e=r.xpForLevel(this.level+1);return Math.min(1,Math.max(0,(this.xp-t)/(e-t)))}addXp(t){this.xp+=t;let e=!1;for(;this.xp>=r.xpForLevel(this.level+1)&&this.level<40;)this.level++,e=!0;return e&&(this.levelFlash=1),e}},qo=class{constructor(t,e,n,i){this.n=t,this.pitch=e,this.roadW=n,this.origin=i}line(t){return this.origin+t*this.pitch}get min(){return this.line(0)}get max(){return this.line(this.n-1)}},Yo=class{constructor(t,e,n,i){this.theme=t,this.size=e,this.roads=n,this.seed=i,this.statics=[],this.movers=[],this.falling=[],this.animated=[],this.holes=[],this.cell=12,this.totalValue=0,this.eatenValue=0,this.dirtyCells=new Set,this.ground=[],this.groundCircles=[],this.markings=[]}finalize(){this.cN=Math.ceil(this.size/this.cell)+1,this.cells=Array.from({length:this.cN*this.cN},()=>[]);for(let t of this.statics)this._insert(t);this.totalValue=0;for(let t of this.statics)this.totalValue+=t.value;for(let t of this.movers)this.totalValue+=t.value}_insert(t){let e=zs(Math.floor(t.x/this.cell),0,this.cN-1),n=zs(Math.floor(t.y/this.cell),0,this.cN-1);t.cell=n*this.cN+e,this.cells[t.cell].push(t)}query(t,e,n,i,s,o=!0){let a=this.cell,c=this.cN,l=zs(Math.floor(t/a),0,c-1),h=zs(Math.floor(n/a),0,c-1),u=zs(Math.floor(e/a),0,c-1),d=zs(Math.floor(i/a),0,c-1);for(let f=u;f<=d;f++)for(let p=l;p<=h;p++){let x=this.cells[f*c+p];for(let g=0;g<x.length;g++){let m=x[g];m.state===0&&s(m)}}if(o)for(let f of this.movers)f.state===0&&f.x>=t&&f.x<=n&&f.y>=e&&f.y<=i&&s(f)}removeDead(){for(let t of this.dirtyCells)this.cells[t]=this.cells[t].filter(e=>e.state===0);this.dirtyCells.clear(),this.movers=this.movers.filter(t=>t.state===0)}};function zs(r,t,e){return r<t?t:r>e?e:r}function Pe(r,t,e){return r<t?t:r>e?e:r}var $o=Math.PI*2;function Gf(r){for(;r>Math.PI;)r-=$o;for(;r<-Math.PI;)r+=$o;return r}var Zo=class r{constructor(t,e,n,i,s,o){this.net=t,this.axis=e,this.line=n,this.dir=i,this.speed=s,this.cur=s,this.r=o,this.nextK=-1,this.turnDir=0,this.turnAt=0}laneOf(t,e,n){return t===0?this.net.line(e)-2*n:this.net.line(e)+2*n}plan(t){let e=this.net,n=this.axis===0?t.x:t.y,i=this.dir>0?Math.floor((n-e.origin)/e.pitch)+1:Math.ceil((n-e.origin)/e.pitch)-1;i=Pe(i,0,e.n-1),this.nextK=i;let s=i===0&&this.dir<0||i===e.n-1&&this.dir>0,o=[];s||o.push(0,0),this.line>0&&o.push(-1),this.line<e.n-1&&o.push(1),o.length||o.push(-1),this.turnDir=o[this.r.int(o.length)],this.turnAt=this.turnDir!==0?this.laneOf(1-this.axis,i,this.turnDir):e.line(i)}update(t,e,n){this.nextK<0&&this.plan(t);let i=this.speed;if((n.frameNo+(t.cell&7))%4===0||this._block===void 0){this._block=!1;for(let a of n.movers){if(a===t||!a.mover||!(a.mover instanceof r)||a.state!==0)continue;let c=a.mover;if(c.axis!==this.axis||c.line!==this.line||c.dir!==this.dir)continue;let l=this.axis===0?(a.x-t.x)*this.dir:(a.y-t.y)*this.dir;if(l>0&&l<7.5){this._block=!0;break}}}this._block&&(i=0),this.cur+=(i-this.cur)*Math.min(1,e*3);let s=this.cur*e;this.axis===0?(t.x+=this.dir*s,t.y+=(this.laneOf(0,this.line,this.dir)-t.y)*Math.min(1,e*6),(t.x-this.turnAt)*this.dir>=0&&this.cross(t)):(t.y+=this.dir*s,t.x+=(this.laneOf(1,this.line,this.dir)-t.x)*Math.min(1,e*6),(t.y-this.turnAt)*this.dir>=0&&this.cross(t));let o=this.axis===0?this.dir>0?0:Math.PI:this.dir>0?Math.PI/2:-Math.PI/2;t.yaw+=Gf(o-t.yaw)*Math.min(1,e*7),t.dirty=!0}cross(t){if(this.turnDir!==0){this.axis===0?t.x=this.turnAt:t.y=this.turnAt;let e=this.line;this.axis=1-this.axis,this.line=this.nextK,this.dir=this.turnDir,this.axis===0?t.x=this.net.line(e):t.y=this.net.line(e)}this.axis===0?t.x+=this.dir*.01:t.y+=this.dir*.01,this.plan(t)}},Wi=class{constructor(t,e,n,i,s,o,a){this.x0=t,this.y0=e,this.x1=n,this.y1=i,this.s=s,this.dir=o,this.speed=a,this.panic=0}get per(){return 2*(this.x1-this.x0+(this.y1-this.y0))}at(t){let e=this.x1-this.x0,n=this.y1-this.y0,i=this.per,s=t%i;return s<0&&(s+=i),s<e?[this.x0+s,this.y0]:(s-=e,s<n?[this.x1,this.y0+s]:(s-=n,s<e?[this.x1-s,this.y1]:(s-=e,[this.x0,this.y1-s])))}update(t,e,n){this.panic-=e;for(let l of n.holes){if(!l.alive||l.r<t.radius*1.1)continue;let h=t.x-l.x,u=t.y-l.y,d=l.r+5;if(h*h+u*u<d*d){let f=this.at(this.s+2),p=this.at(this.s-2),x=(f[0]-l.x)**2+(f[1]-l.y)**2,g=(p[0]-l.x)**2+(p[1]-l.y)**2;this.dir=x>g?1:-1,this.panic=1.3;break}}let i=this.panic>0?this.speed*2.7:this.speed,s=this.at(this.s);this.s+=this.dir*i*e;let o=this.at(this.s);t.x=o[0],t.y=o[1];let a=o[0]-s[0],c=o[1]-s[1];a*a+c*c>1e-8&&(t.yaw=Math.atan2(c,a)),t.animPhase+=e*i*5.5,t.animAmp=this.panic>0?2:1,t.dirty=!0}},Ko=class{constructor(t,e,n,i,s,o){this.x0=t,this.y0=e,this.x1=n,this.y1=i,this.speed=s,this.r=o,this.heading=o.next()*$o,this.timer=0,this.panic=0,this.pause=0}update(t,e,n){this.timer-=e,this.panic-=e;for(let a of n.holes){if(!a.alive||a.r<t.radius*1.1)continue;let c=t.x-a.x,l=t.y-a.y,h=a.r+5;if(c*c+l*l<h*h){this.heading=Math.atan2(l,c)+(this.r.next()-.5)*.6,this.panic=1.1,this.pause=0;break}}if(this.timer<=0&&this.panic<=0&&(this.timer=2+this.r.next()*4,this.r.next()<.3?this.pause=1+this.r.next()*2:this.heading=this.r.next()*$o),this.pause>0&&this.panic<=0){this.pause-=e,t.animAmp=0,t.dirty=!0;return}let i=this.panic>0?this.speed*2.5:this.speed,s=t.x+Math.cos(this.heading)*i*e,o=t.y+Math.sin(this.heading)*i*e;(s<this.x0||s>this.x1)&&(this.heading=Math.PI-this.heading,s=Pe(s,this.x0,this.x1)),(o<this.y0||o>this.y1)&&(this.heading=-this.heading,o=Pe(o,this.y0,this.y1)),t.x=s,t.y=o,t.yaw+=Gf(this.heading-t.yaw)*Math.min(1,e*8),t.animPhase+=e*i*5,t.animAmp=this.panic>0?2:1,t.dirty=!0}};var An=class{constructor(t){this.s=t>>>0||1}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}int(t){return Math.floor(this.next()*t)}bool(){return this.next()<.5}pick(t){return t[this.int(t.length)]}},it=(r,t,e,n)=>({model:r,value:t,kind:e,label:n}),Wv=[15845285,14724222,13010498,9262372,16767924,11497041],Xv=[2824976,5912613,921102,13212235,9124378,14540253];function Hs(r,t={}){let e=new j,n=t.scale??1,i=r.pick(Wv),s=r.pick(t.shirts??[15022389,2001125,4431943,16635957,9315498,16740419,2541274,16777215,3754411,15483002]),o=r.pick(t.pants??[2503224,1402304,6111287,3622735,4342338,2635155]),a=r.pick(Xv);t.robe?e.prism(0,0,0,1.25*n,.32*n,.22*n,6,s):(e.box(-.11*n,.03*n,.1*n,.11*n,.19*n,.86*n,o,{anim:ye.legL,pivotZ:.86*n}),e.box(-.11*n,-.19*n,.1*n,.11*n,-.03*n,.86*n,o,{anim:ye.legR,pivotZ:.86*n}),e.box(-.08*n,.03*n,0,.17*n,.19*n,.11*n,2236962,{anim:ye.legL,pivotZ:.86*n}),e.box(-.08*n,-.19*n,0,.17*n,-.03*n,.11*n,2236962,{anim:ye.legR,pivotZ:.86*n})),e.box(-.14*n,-.23*n,.84*n,.14*n,.23*n,1.42*n,s),e.box(-.08*n,.23*n,.84*n,.08*n,.33*n,1.4*n,s,{anim:ye.armL,pivotZ:1.36*n}),e.box(-.08*n,-.33*n,.84*n,.08*n,-.23*n,1.4*n,s,{anim:ye.armR,pivotZ:1.36*n}),e.box(-.06*n,.24*n,.72*n,.06*n,.32*n,.84*n,i,{anim:ye.armL,pivotZ:1.36*n}),e.box(-.06*n,-.32*n,.72*n,.06*n,-.24*n,.84*n,i,{anim:ye.armR,pivotZ:1.36*n});let c=e.box(-.13*n,-.12*n,1.43*n,.13*n,.12*n,1.72*n,i);return e.decal(c,"E",-.07*n,1.56*n,-.035*n,1.61*n,1776411),e.decal(c,"E",.035*n,1.56*n,.07*n,1.61*n,1776411),t.helmet?e.ball(0,0,1.58*n,.22*n,.22*n,.22*n,16119285,{seg:8,rings:4}):t.hat!=null?(e.box(-.17*n,-.16*n,1.7*n,.17*n,.16*n,1.74*n,t.hat),e.box(-.12*n,-.12*n,1.74*n,.12*n,.12*n,1.88*n,t.hat)):(e.box(-.15*n,-.135*n,1.66*n,.11*n,.135*n,1.79*n,a),r.bool()&&e.box(-.15*n,-.135*n,1.45*n,-.1*n,.135*n,1.68*n,a)),it(e.build({radius:.32*n}),2,"person")}function Wf(r,t,e,n,i,s=.26){for(let o of[t,e])for(let a of[-1,1]){let c=a>0?n-s*.5:-n-s*.5;r.prism(o,c+s/2,0,i*2,i,i,10,1973794,{});let l=r.parts[r.parts.length-1];r.rot(l,{rx:Math.PI/2,ox:o,oy:c+s/2,oz:i});for(let h of l.faces)for(let u=0;u<h.pts.length/3;u++)h.pts[u*3+1]=c+s/2+(h.pts[u*3+1]-(c+s/2))*(s/(i*2));r.box(o-i*.45,a>0?c+s:c-.02,i*.55,o+i*.45,a>0?c+s+.02:c,i*1.45,12434877)}}function qv(r,t,e,n,i,s){let o=(s-i)*.35;r.decal(t,"E",e+.15,s-o-.12,e+.45,s-.12,16775106,!0),r.decal(t,"E",n-.45,s-o-.12,n-.15,s-.12,16775106,!0),r.decal(t,"W",e+.15,s-o-.12,e+.4,s-.12,16717636,!0),r.decal(t,"W",n-.4,s-o-.12,n-.15,s-.12,16717636,!0)}function Mr(r,t,e){let n=new j,i=2241610,s=e??r.pick([15022389,2001125,4431943,16777215,2503224,16485376,9315498,9479342,16766464,44225]);t==="taxi"&&(s=16761856),t==="police"&&(s=16119285);let o=4.3,a=.95,c=.95,l=.55,h=-1.1,u=.85;t==="sports"?(o=4.4,a=1,c=.75,l=.42,h=-1,u=.5):t==="van"||t==="icecream"?(o=4.8,a=1,c=2.2,l=0):t==="jeep"||t==="rover"?(o=4,a=1,c=1.15,l=.6,h=-1.4,u=.6):t==="pickup"&&(o=4.9,a=1,c=1.1,l=.65,h=-.2,u=1.2);let d=-o/2,f=o/2,p=n.box(d,-a,.32,f,a,c,s);if(qv(n,p,-a,a,.32,c),t==="van"||t==="icecream")n.decal(p,"E",-a+.12,c-.9,a-.12,c-.15,i),n.decal(p,"S",f-1.2,c-.9,f-.15,c-.2,i),n.decal(p,"N",f-1.2,c-.9,f-.15,c-.2,i),t==="icecream"&&(n.decal(p,"S",d+.4,1,d+2.6,1.9,16774557),n.decal(p,"S",d+.2,.4,f-1.4,.65,16744619),n.decal(p,"N",d+.2,.4,f-1.4,.65,16744619),n.prism(d+1,0,c,c+.5,.28,.02,6,14721120),n.ball(d+1,0,c+.62,.32,.32,.3,16748472,{seg:6,rings:3}));else if(t==="pickup"){let m=n.box(h,-a+.05,c,u,a-.05,c+l,s);n.decal(m,"E",-a+.18,c+.08,a-.18,c+l-.08,i),n.decal(m,"S",h+.15,c+.1,u-.15,c+l-.1,i),n.decal(m,"N",h+.15,c+.1,u-.15,c+l-.1,i),n.box(d,-a,c,d+.12,a,c+.35,Vt(s,.9)),n.box(d,-a,c,h-.05,-a+.12,c+.35,Vt(s,.9)),n.box(d,a-.12,c,h-.05,a,c+.35,Vt(s,.9))}else{let m=h+.25,_=u-.35,y=t==="police"?1713022:s,v=n.box(h,-a+.1,c,u,a-.1,c+l,y,{top:t==="convertible"?6111287:void 0});for(let T of v.faces)for(let E=0;E<T.pts.length/3;E++)T.pts[E*3+2]>c+l-.01&&(T.pts[E*3]>u-.01&&(T.pts[E*3]=_),T.pts[E*3]<h+.01&&(T.pts[E*3]=m));if(t!=="convertible"){n.decal(v,"S",m+.1,c+.08,_-.05,c+l-.08,i),n.decal(v,"N",m+.1,c+.08,_-.05,c+l-.08,i);let T=n.box(_+.02,-a+.22,c+.04,u-.02,a-.22,c+l-.04,i);for(let E of T.faces)for(let R=0;R<E.pts.length/3;R++){let S=(E.pts[R*3+2]-c)/l;E.pts[R*3]=u+(_-u)*S+.02}}}t==="police"?(n.decal(p,"S",d+.3,.45,f-.3,.7,1713022),n.decal(p,"N",d+.3,.45,f-.3,.7,1713022),n.box(-.45,-.55,c+l,.05,0,c+l+.18,16717636,{glow:!0}),n.box(-.45,0,c+l,.05,.55,c+l+.18,2718207,{glow:!0})):t==="taxi"?(n.box(-.35,-.3,c+l,.25,.3,c+l+.25,16776679,{glow:!0}),n.decal(p,"S",d+.4,.5,f-.4,.62,2171169),n.decal(p,"N",d+.4,.5,f-.4,.62,2171169)):t==="sports"?(n.box(d,-a+.1,c+.1,d+.25,a-.1,c+.2,2171169),n.decal(p,"T",u+.1,-.2,f-.2,.2,16777215)):(t==="jeep"||t==="rover")&&(n.box(d-.25,-.35,.5,d,.35,1,4342338),t==="rover"&&(n.prism(d+.6,.6,c+l,c+l+1.1,.04,.04,4,12434877),n.ball(d+.6,.6,c+l+1.15,.12,.12,.12,16732754,{glow:!0})));let x=t==="jeep"||t==="rover"?.46:.36;Wf(n,f-.8,d+.8,a,x);let g={van:7,icecream:7,pickup:6,police:6}[t]??5;return it(n.build({radius:o/2*.95}),g,t==="icecream"?"icecream":t==="police"?"police":"car")}function Xf(r,t){let e=new j,n=t??r.pick([16757504,15022389,2001125,4431943]),i=2241610,s=e.box(-5,-1.25,.4,5,1.25,3.1,n,{top:14737632});return e.decal(s,"S",-4.5,1.6,4,2.6,i),e.decal(s,"N",-4.5,1.6,4,2.6,i),e.decal(s,"E",-1.05,1.3,1.05,2.8,i),e.decal(s,"S",-4.8,.7,4.8,1,16777215),e.decal(s,"N",-4.8,.7,4.8,1,16777215),e.decal(s,"E",-1,.6,-.6,.9,16775106,!0),e.decal(s,"E",.6,.6,1,.9,16775106,!0),e.box(-3.5,-.6,3.1,-1,.6,3.35,10395294),Wf(e,3.3,-3.3,1.25,.5,.3),it(e.build({radius:4.9}),14,"bus")}function qf(r,t={}){let e=new j,n=(t.size??1)*(.85+r.next()*.35),i=t.leaf??r.pick([4431943,6732650,3046706,8172354]);return e.prism(0,0,0,1.7*n,.2*n,.15*n,6,7162945),e.ball(0,0,2.5*n,1.35*n,1.35*n,1.15*n,i,{seg:8,rings:4,topColor:Vt(i,1.12)}),e.ball(.45*n,-.35*n,3.2*n,.85*n,.85*n,.75*n,Vt(i,1.08),{seg:7,rings:4}),e.ball(-.5*n,.35*n,2.9*n,.75*n,.75*n,.65*n,Vt(i,.95),{seg:6,rings:3}),it(e.build({radius:1.2*n}),Math.min(6,Math.max(2,Math.round(3*n))),"tree")}function Vs(r,t={}){let e=new j,n=(t.size??1)*(.85+r.next()*.4),i=3046735;return e.prism(0,0,0,1*n,.22*n,.18*n,6,6111287),e.prism(0,0,.8*n,2.7*n,1.45*n,0,8,i),e.prism(0,0,1.9*n,3.8*n,1.15*n,0,8,Vt(i,1.08)),e.prism(0,0,3*n,4.8*n,.8*n,0,8,Vt(i,1.15)),t.snow&&(e.prism(0,0,2.15*n,2.75*n,.6*n,0,8,16777215),e.prism(0,0,3.3*n,3.85*n,.5*n,0,8,16777215),e.prism(0,0,4.25*n,4.82*n,.32*n,0,8,16777215)),it(e.build({radius:1.25*n}),Math.min(7,Math.max(2,Math.round(4*n))),"tree")}function Jo(r,t={}){let e=new j,n=(t.size??1)*(.9+r.next()*.3),i=(r.next()-.5)*.5;for(let a=0;a<5;a++){let c=a*.9*n,l=(a+1)*.9*n,h=i*a*a*.08*n;e.prism(h,0,c,l+.05,(.2-a*.015)*n,(.18-a*.015)*n,6,a&1?7951688:9268835)}let s=i*16*.08*n,o=4.5*n;for(let a=0;a<7;a++){let c=a*2*Math.PI/7+r.next()*.3,l=e.box(0,-.28*n,-.05*n,2*n,.28*n,.05*n,a&1?4438108:3055178);e.rot(l,{ry:.45,rz:c}),e.translate(l,s,0,o)}return e.ball(s,0,o,.35*n,.35*n,.3*n,7162945,{seg:5,rings:3}),t.lights&&e.ball(s,0,o-.4*n,.3*n,.3*n,.2*n,58879,{seg:5,rings:3,glow:!0}),it(e.build({radius:1*n}),4,"palm")}function Yf(r,t){let e=new j,n=t??r.pick([3706428,5606191,4431943]);return e.ball(0,0,.45,.75,.75,.5,n,{seg:7,rings:3,topColor:Vt(n,1.1)}),e.ball(.35,.2,.55,.45,.45,.4,Vt(n,1.1),{seg:5,rings:3}),it(e.build({radius:.75}),1,"bush")}function $f(r={}){let t=new j,e=r.pole??3622735;return t.prism(0,0,0,.25,.14,.12,6,e),t.prism(0,0,.25,4.4,.07,.06,6,e),t.box(0,-.05,4.3,.9,.05,4.4,e),t.box(.6,-.16,4.12,1.05,.16,4.32,2503224),t.box(.65,-.12,4.08,1,.12,4.12,16774557,{glow:!0}),it(t.build({radius:.3}),1,"lamp")}function Gs(r=9268835){let t=new j;t.box(-.9,-.25,.42,.9,.25,.5,r),t.box(-.9,.18,.5,.9,.26,.95,r);for(let e of[-.75,.75])t.box(e-.05,-.22,0,e+.05,.22,.42,3622735);return it(t.build({radius:.9}),2,"bench")}function lh(){let r=new j;return r.prism(0,0,0,.6,.17,.17,8,15022389),r.ball(0,0,.6,.17,.17,.12,12986408,{seg:6,rings:3}),r.box(-.24,-.06,.35,.24,.06,.45,12986408),it(r.build({radius:.25}),1,"hydrant")}function hh(r=3046706){let t=new j;return t.prism(0,0,0,.9,.3,.33,10,r),t.prism(0,0,.9,1,.35,.3,10,Vt(r,.8)),it(t.build({radius:.35}),1,"trash")}function Zf(){let r=new j;return r.box(-.3,-.3,0,.3,.3,.06,15094016),r.prism(0,0,.06,.32,.24,.17,10,16739584),r.prism(0,0,.32,.5,.17,.11,10,16777215),r.prism(0,0,.5,.75,.11,.03,10,16739584),it(r.build({radius:.3}),1,"cone")}function Kf(){let r=new j;r.box(-.05,-.05,0,.05,.05,.6,2503224);let t=r.box(-.25,-.3,.6,.25,.3,1.2,1402304,{top:870305});return r.decal(t,"S",-.15,1,.15,1.06,862812),it(r.build({radius:.32}),1,"mailbox")}function Jf(){let r=new j;r.box(-1.6,-.6,2.4,1.6,.7,2.55,4545124),r.box(-1.55,.55,0,1.55,.65,2.4,10474992);for(let e of[-1.55,1.55])r.box(e-.06,.5,0,e+.06,.7,2.4,3622735);let t=r.box(1.62,-.5,.3,1.72,.5,2.2,3622735);return r.decal(t,"E",-.42,.4,.42,2.1,16740419,!0),r.box(-1.2,.2,.42,1.2,.5,.5,9268835),it(r.build({radius:1.6}),4,"busstop")}function uh(){let r=new j,t=r.box(-.9,-.5,.4,.9,.5,1.2,16119285);return r.decal(t,"S",-.8,.6,.8,1,15022389),r.prism(-.6,.55,0,.45,.22,.22,6,2171169),r.prism(0,0,1.2,2.3,.04,.04,4,10395294),r.prism(0,0,2,2.6,1.3,.05,10,16761095),r.box(.2,-.1,1.2,.7,.1,1.38,14131548),it(r.build({radius:1.2}),3,"cart")}function fh(r=7259903,t=14142664){let e=new j;return e.prism(0,0,0,.55,2.6,2.6,12,t,{top:Vt(t,1.05)}),e.prism(0,0,.55,.6,2.3,2.3,12,r,{top:r,glow:!0}),e.prism(0,0,.6,1.8,.35,.3,8,t),e.prism(0,0,1.8,2.1,1.1,1.25,12,t,{top:r}),e.prism(0,0,2.1,2.9,.18,.15,6,t),e.ball(0,0,3,.3,.3,.3,r,{seg:6,rings:3,glow:!0}),it(e.build({radius:2.6}),14,"fountain")}function jf(){let r=new j;r.prism(0,0,0,3.2,.08,.08,6,3622735);let t=r.box(-.18,-.16,2.3,.18,.16,3.3,2503224);return r.decal(t,"S",-.09,3,.09,3.18,16717636,!0),r.decal(t,"S",-.09,2.72,.09,2.9,16761856),r.decal(t,"S",-.09,2.44,.09,2.62,58998,!0),it(r.build({radius:.25}),1,"light")}function Qf(){let r=new j,t=r.box(-.5,-.5,0,.5,.5,2.4,13840175);for(let e of["S","E","W"])r.windows(t,e,-.5,-.5,.5,.5,0,2.2,{rows:3,cols:1,color:11789820,zStart:.3,fillU:.7,fillV:.7});return r.box(-.55,-.55,2.4,.55,.55,2.55,12000284),it(r.build({radius:.55}),3,"booth")}function dh(r){let t=new j;t.box(-.7,-.7,0,.7,.7,.55,12364452,{top:7162945});let e=r.pick([15277667,16761095,10233776,16733986]);return t.ball(0,0,.8,.6,.6,.38,4431943,{seg:7,rings:3}),t.ball(.2,-.1,1.05,.22,.22,.15,e,{seg:5,rings:3}),t.ball(-.2,.15,1,.2,.2,.14,e,{seg:5,rings:3}),it(t.build({radius:.7}),2,"planter")}function td(r=11583173){let t=new j;t.box(-1,-1,0,1,1,1.6,Vt(r,.9),{top:r}),t.box(-.3,-.25,1.6,.3,.25,2.8,r),t.box(-.35,-.3,2.8,.35,.3,3.9,r),t.box(-.18,-.2,3.9,.18,.2,4.35,r);let e=t.box(-.1,.3,3,.1,.5,4.4,r);return t.rot(e,{rx:-.5,ox:0,oy:.4,oz:3.8}),t.box(-.15,.3,4.4,.15,.95,4.7,16766287,{glow:!0}),it(t.build({radius:1}),10,"statue")}function ed(r){let t=new j,e=r.pick([35195,6174129,16011550,3754411]),n=t.box(-1.2,-1,0,1.2,1,2.3,e);return t.decal(n,"S",-1,.9,1,1.9,16775393),t.box(-1.5,-1.3,2.3,1.5,1.3,2.55,Vt(e,.8)),it(t.build({radius:1.4}),5,"kiosk")}function nd(r,t=!1){let e=new j;for(let s of[-1.6,1.6])e.prism(s,0,0,3,.12,.12,6,5533306);let n=e.box(-2.6,-.15,3,2.6,.15,5.6,3622735),i=r.pick([16740419,2733814,16763432,11225020,6732650]);return e.decal(n,"S",-2.4,3.2,2.4,5.4,i,t),e.decal(n,"S",-2,3.9,.6,4.5,16777215,t),e.decal(n,"N",-2.4,3.2,2.4,5.4,Vt(i,.8),t),it(e.build({radius:2.6}),8,"billboard")}function id(r,t){let e=new j,n=t??[16732754,16777215,4492031,16771899];return e.ball(0,0,.35,.35,.35,.35,n[r.int(n.length)],{seg:8,rings:4,topColor:n[r.int(n.length)]}),it(e.build({radius:.35}),1,"ball")}function sd(r){let t=new j,e=.45+r.next()*.25,n=t.box(-e,-e,0,e,e,e*2,12687979);for(let i of["S","E","N","W"])t.decal(n,i,-e+.05,e*.9,e-.05,e*1.1,9268810);return it(t.build({radius:e}),1,"crate")}function rd(r){let t=new j,e=r.pick([1402304,12986408,16361509,3046706]);return t.prism(0,0,0,1,.33,.33,10,e),t.prism(0,0,.3,.36,.34,.34,10,Vt(e,.8)),t.prism(0,0,.66,.72,.34,.34,10,Vt(e,.8)),it(t.build({radius:.34}),1,"barrel")}function od(r){let t=new j;t.box(-.8,-.55,.3,.6,.55,1.1,16757504),t.box(-.8,-.5,1.1,-.1,.5,2.1,2171169),t.box(-.7,-.5,2.1,0,.5,2.18,16757504),t.box(.6,-.5,0,.7,.5,2.4,4342338),t.box(.7,-.4,.1,1.6,-.25,.18,6381921),t.box(.7,.25,.1,1.6,.4,.18,6381921);for(let e of[-.5,.35])for(let n of[-.6,.45])t.box(e-.25,n,0,e+.25,n+.15,.5,1973794);return it(t.build({radius:1.4}),6,"forklift")}function ad(){let r=new j;for(let t of[-1.2,1.2])for(let e of[-1.2,1.2])r.prism(t,e,0,5,.12,.1,5,6111287);return r.prism(0,0,5,8,1.8,1.8,12,9268835),r.prism(0,0,8,9.2,1.95,0,12,7162945),it(r.build({radius:1.9}),14,"watertower")}function cd(r,t={}){let e=new j,n=t.wall??r.pick([16774112,16769202,14938877,15857897,16573676,16775620]),i=t.roof??r.pick([12986408,7162945,3622735,1402304,3046706]),s=t.w??8,o=t.d??7,a=3.4+r.next()*.8,c=e.box(-s/2,-o/2,0,s/2,o/2,a,n);return e.decal(c,"S",-.55,0,.55,2.1,7162945),e.decal(c,"S",-s/2+.7,1.2,-1.1,2.4,8508666),e.decal(c,"S",1.1,1.2,s/2-.7,2.4,8508666),e.decal(c,"E",-1,1.2,1,2.4,8508666),e.decal(c,"W",-1,1.2,1,2.4,8508666),e.gable(-s/2,-o/2,s/2,o/2,a,a+2.4,t.snow?16777215:i,{overhang:.35,gableColor:n}),e.box(s*.18,.4,a+.6,s*.18+.6,1,a+2.6,9268835),it(e.build(),22,"house")}function ld(r){let t=new j,e=r.pick([16732754,4244735,16766784,6942894,16744619]);t.prism(0,0,0,2.2,.05,.05,4,15658734);let n=8;for(let i=0;i<n;i++){let s=i*2*Math.PI/n,o=(i+1)*2*Math.PI/n,a=i&1?16777215:e;t.extrude([0,0,Math.cos(s)*1.4,Math.sin(s)*1.4,Math.cos(o)*1.4,Math.sin(o)*1.4],1.9,1.95,a,{top:a})}return t.prism(0,0,1.95,2.45,1.4,.05,8,e),it(t.build({radius:1.4}),2,"umbrella")}function ph(r){let t=new j,e=r.pick([16777215,5227511,16755601]);t.box(-1,-.35,.3,.5,.35,.42,e);let n=t.box(.5,-.35,.3,1.2,.35,.42,e);t.rot(n,{ry:-.7,ox:.5,oz:.36});for(let i of[-.9,.4])t.box(i,-.3,0,i+.08,.3,.3,9268835);return it(t.build({radius:1}),1,"lounger")}function mh(r){let t=new j,e=r.pick([16740419,2733814,16772696,11225020]);return t.ball(0,0,1,.25,.08,1,e,{seg:7,rings:4}),t.box(-.03,-.09,.4,.03,.09,1.7,16777215),it(t.build({radius:.3}),1,"surfboard")}function hd(){let r=new j;for(let e of[-1,1])for(let n of[-1,1])r.box(e-.08,n-.08,0,e+.08,n+.08,2.6,15658734);let t=r.box(-1.3,-1.3,2.6,1.3,1.3,4.6,15022389);return r.decal(t,"S",-1,3.3,1,4.3,8508666),r.pyramid(-1.6,-1.6,1.6,1.6,4.6,5.6,16777215),r.box(-.4,-2.6,0,.4,-1.3,.12,12364452),it(r.build({radius:1.6}),12,"lifeguard")}function ud(){let r=new j,t=15123066;r.box(-1.2,-1.2,0,1.2,1.2,.8,t);for(let e of[-1.1,1.1])for(let n of[-1.1,1.1])r.prism(e,n,0,1.4,.38,.32,8,t),r.prism(e,n,1.4,1.8,.36,0,8,Vt(t,1.05));return r.prism(0,0,.8,2,.55,.45,8,t),r.box(0,-.02,2,.05,.02,2.7,9268835),r.box(.05,-.02,2.35,.5,.02,2.65,16732754),it(r.build({radius:1.45}),6,"sandcastle")}function fd(r){let t=new j,e=r.pick([5227511,16747136,16769154,10868391,13538264]),n=t.box(-1.6,-1.4,0,1.6,1.4,2.6,e);for(let i=0;i<5;i++)t.decal(n,"E",-1.4+i*.6,.1,-1.2+i*.6,2.5,16777215);return t.decal(n,"S",-.5,0,.5,1.9,Vt(e,.7)),t.gable(-1.6,-1.4,1.6,1.4,2.6,3.7,16777215,{alongX:!1,overhang:.25,gableColor:e}),it(t.build(),14,"hut")}function dd(r,t,e,n,i=!1){let s=new j,o=r.pick([16769202,11725810,16301008,16774557,14794471]),a=s.box(-t/2,-e/2,0,t/2,e/2,n,o,{top:14737632}),c=Math.floor(n/3);for(let h=1;h<c;h++){let u=h*3;s.box(-t/2+.3,-e/2-.9,u,t/2-.3,-e/2,u+.25,16777215),s.box(-t/2+.3,-e/2-.95,u+.25,t/2-.3,-e/2-.85,u+1.05,14743546),s.decal(a,"S",-t/2+.6,u+.5,t/2-.6,u+2.4,5099745,i&&r.bool()),s.decal(a,"N",-t/2+.6,u+.5,t/2-.6,u+2.4,5099745)}s.windows(a,"E",-t/2,-e/2,t/2,e/2,0,n,{rows:c-1,cols:Math.floor(e/2.5),color:5099745,zStart:3}),s.windows(a,"W",-t/2,-e/2,t/2,e/2,0,n,{rows:c-1,cols:Math.floor(e/2.5),color:5099745,zStart:3}),s.decal(a,"S",-2,0,2,2.6,8445674),s.box(-t/2-.2,-e/2-.2,n,t/2+.2,e/2+.2,n+.5,16777215);let l=s.box(-t*.3,-e/2-.2,n+.5,t*.3,-e/2+.1,n+2,16740419,{glow:i});return s.decal(l,"S",-t*.25,n+.8,t*.25,n+1.6,16777215,i),it(s.build(),Math.min(150,Math.max(30,Math.round(t*e*n/250))),"hotel")}function pd(){let r=new j;r.prism(0,0,0,2,6.5,6.5,12,10395294);for(let t=0;t<6;t++){let e=2+t*6;r.prism(0,0,e,e+6,4.8-t*.45,4.8-(t+1)*.45,12,t&1?15022389:16119285)}return r.prism(0,0,38,39,3.4,3.4,12,3622735),r.prism(0,0,39,42.5,2,2,12,16774557,{glow:!0}),r.prism(0,0,42.5,45.5,2.6,.2,12,12986408),it(r.build(),360,"landmark","Lighthouse")}function md(r){let t=new j,e=r.bool(),n=e?16448250:9268835,i=t.box(-1,-.45,.7,1,.45,1.5,n);e&&(t.decal(i,"S",-.6,.9,-.1,1.3,2171169),t.decal(i,"N",.2,.85,.7,1.25,2171169),t.decal(i,"T",-.3,-.3,.4,.2,2171169));for(let o of[-.75,.75])for(let a of[-.3,.3])t.box(o-.12,a-.12,0,o+.12,a+.12,.75,n,{anim:a>0?ye.legL:ye.legR,pivotZ:.72});let s=t.box(1,-.3,1.15,1.6,.3,1.75,n);return t.decal(s,"E",-.25,1.15,.25,1.35,16301008),t.decal(s,"E",-.2,1.5,-.08,1.6,1118481),t.decal(s,"E",.08,1.5,.2,1.6,1118481),t.box(1.1,-.45,1.65,1.25,.45,1.75,16775393),it(t.build({radius:1.1}),6,"cow")}function gd(r){let t=new j;t.ball(0,0,.85,.75,.5,.45,16448250,{seg:8,rings:4});for(let e of[-.4,.4])for(let n of[-.22,.22])t.box(e-.07,n-.07,0,e+.07,n+.07,.55,4073251,{anim:n>0?ye.legL:ye.legR,pivotZ:.5});return t.box(.6,-.17,.85,1,.17,1.2,4073251),it(t.build({radius:.8}),3,"sheep")}function xd(r){let t=new j,e=16295362;t.ball(0,0,.6,.7,.42,.4,e,{seg:8,rings:4});for(let i of[-.35,.35])for(let s of[-.2,.2])t.box(i-.07,s-.07,0,i+.07,s+.07,.35,Vt(e,.9),{anim:s>0?ye.legL:ye.legR,pivotZ:.3});let n=t.box(.65,-.15,.5,.82,.15,.72,16027569);return t.decal(n,"E",-.08,.57,-.03,.64,8916559),t.decal(n,"E",.03,.57,.08,.64,8916559),it(t.build({radius:.75}),3,"pig")}function _d(){let r=new j;return r.ball(0,0,.35,.25,.18,.2,16777215,{seg:6,rings:3}),r.ball(.2,0,.55,.12,.11,.12,16777215,{seg:5,rings:3}),r.box(.18,-.02,.66,.26,.02,.74,15022389),r.box(.3,-.03,.52,.38,.03,.56,16752640),r.box(-.03,-.08,0,.03,.08,.18,16752640),it(r.build({radius:.3}),1,"chicken")}function jo(){let r=new j,t=r.prism(0,0,0,1.3,.85,.85,12,15122778,{top:14200389});return it(r.build({radius:.85}),3,"hay")}function vd(r){let t=new j;return r===0?(t.prism(0,0,0,1.5,.06,.04,4,8172354),t.ball(0,0,1.1,.35,.35,.5,9159498,{seg:5,rings:3}),t.ball(.12,0,1.1,.08,.08,.22,16766287,{seg:4,rings:3})):r===1?(t.ball(0,0,.32,.45,.45,.32,16748288,{seg:9,rings:4,topColor:16754470}),t.box(-.04,-.04,.6,.04,.04,.78,5606191)):t.ball(0,0,.28,.38,.38,.28,10275941,{seg:8,rings:3,topColor:12968357}),it(t.build({radius:r===1?.45:.38}),1,"crop")}function gh(){let r=new j,t=12986408,e=r.box(-6,-5,0,6,5,6.5,t);return r.decal(e,"S",-2.2,0,2.2,4.5,9313051),r.decal(e,"S",-2.2,2.15,2.2,2.35,16777215),r.decal(e,"S",-.1,0,.1,4.5,16777215),r.decal(e,"S",-1,5,1,6.2,16777215),r.decal(e,"E",-1.5,2.5,1.5,4,16777215),r.gable(-6,-5,6,5,6.5,10.5,6111287,{alongX:!1,overhang:.5,gableColor:t}),it(r.build(),60,"barn","Barn")}function yd(){let r=new j;r.prism(0,0,0,12,2.6,2.6,14,11583173);for(let t=1;t<6;t++)r.prism(0,0,t*2,t*2+.2,2.65,2.65,14,9479342);return r.ball(0,0,12,2.6,2.6,2,13621468,{seg:14,rings:4}),it(r.build({radius:2.6}),40,"silo")}function bd(r){let t=new j,e=r.pick([3046706,12986408,1402304]);t.box(-.6,-.7,.8,1.9,.7,1.7,e);let n=t.box(-1.4,-.75,.8,-.1,.75,3,e);t.decal(n,"S",-1.25,1.9,-.25,2.8,8508666),t.decal(n,"E",-.6,1.9,.6,2.8,8508666),t.box(-1.5,-.85,3,0,.85,3.15,2171169),t.prism(1.4,.3,1.7,2.6,.08,.08,5,4342338);for(let i of[-1,.75])t.box(-1.5,i,0,-.1,i+.3,1.4,2171169),t.box(1,i+.05,0,1.8,i+.25,.8,2171169);return it(t.build({radius:1.9}),9,"tractor")}function Md(){let r=new j;r.prism(0,0,0,22,4.2,2.4,10,16119285),r.prism(0,0,22,26,2.8,.2,10,6111287);for(let t=0;t<4;t++){let e=r.box(-.6,-2.9,22.5,.6,-2.7,34.5,16769202,{anim:ye.spinY,pivotZ:22.5});r.decal(e,"S",-.5,25,.5,34.2,12364452),r.rot(e,{ry:t*Math.PI/2,oy:-2.8,oz:22.5})}return r.decal((r.parts[0].faces.length>5,r.parts[0]),"S",-1,0,1,3,6111287),it(r.build({radius:4.2}),300,"landmark","Windmill")}function Qo(r){let t=new j,e=Math.floor(r/2);for(let n=0;n<=e;n++){let i=-r/2+n*(r/e);t.box(i-.08,-.08,0,i+.08,.08,1.1,16777215)}return t.box(-r/2,-.04,.45,r/2,.04,.6,16119285),t.box(-r/2,-.04,.85,r/2,.04,1,16119285),it(t.build({radius:r/2}),Math.min(6,Math.max(1,Math.round(r/3))),"fence")}function Sd(){let r=new j;return r.box(-.06,-.06,0,.06,.06,2.2,7162945),r.box(-.06,-.9,1.6,.06,.9,1.72,7162945),r.box(-.22,-.35,1.1,.22,.35,1.9,2001125),r.ball(0,0,2.15,.25,.25,.25,16769202,{seg:6,rings:3}),r.prism(0,0,2.3,2.75,.45,0,8,15122778),it(r.build({radius:.9}),3,"scarecrow")}function ta(r){let t=new j;t.ball(0,0,.55,.6,.6,.55,16777215,{seg:9,rings:4}),t.ball(0,0,1.38,.43,.43,.4,16777215,{seg:9,rings:4}),t.ball(0,0,2,.3,.3,.3,16777215,{seg:8,rings:4});let e=t.prism(.28,0,1.97,2,.06,0,5,16739584);return t.rot(e,{ry:1.57,ox:.28,oz:2}),t.box(.22,-.13,2.08,.3,-.06,2.14,1118481),t.box(.22,.06,2.08,.3,.13,2.14,1118481),t.prism(0,0,2.22,2.27,.32,.32,10,2171169),t.prism(0,0,2.27,2.62,.2,.2,10,2171169),t.prism(0,0,1.7,1.82,.36,.34,10,r.pick([15022389,2001125,4431943])),it(t.build({radius:.6}),3,"snowman")}function xh(r){let t=new j,e=9263675,n=7+r.next()*2,i=6+r.next(),s=t.box(-n/2,-i/2,0,n/2,i/2,3.4,e);for(let o=0;o<6;o++)t.decal(s,"S",-n/2,o*.56+.2,n/2,o*.56+.26,7160873);return t.decal(s,"S",-.5,0,.5,2,5125166),t.decal(s,"S",-n/2+.7,1.2,-1,2.3,16769184,!0),t.decal(s,"S",1,1.2,n/2-.7,2.3,16769184,!0),t.decal(s,"E",-1,1.2,1,2.3,16769184,!0),t.gable(-n/2,-i/2,n/2,i/2,3.4,6,16777215,{overhang:.6,gableColor:e}),t.box(n*.2,.5,4,n*.2+.7,1.2,6.8,7901340),t.box(n*.2-.05,.45,6.8,n*.2+.75,1.25,7,16777215),it(t.build(),24,"cabin")}function wd(r){let t=new j,e=r.pick([15022389,2001125]);return t.box(-.8,-.35,.25,.8,.35,.35,e),t.box(-.8,-.35,0,.9,-.28,.08,10395294),t.box(-.8,.28,0,.9,.35,.08,10395294),t.box(.75,-.35,.08,.85,.35,.45,e),it(t.build({radius:.85}),1,"sled")}function _h(r){let t=new j,e=r.pick([15022389,4431943,2001125,16766464,9315498]),n=.4+r.next()*.3,i=t.box(-n,-n,0,n,n,n*1.6,e),s=e===16766464?15022389:16766464;return t.decal(i,"S",-.08,0,.08,n*1.6,s),t.decal(i,"E",-.08,0,.08,n*1.6,s),t.decal(i,"T",-.08,-n,.08,n,s),t.decal(i,"T",-n,-.08,n,.08,s),t.ball(0,0,n*1.6+.1,.18,.18,.12,s,{seg:5,rings:3}),it(t.build({radius:n}),2,"gift")}function Ed(){let r=new j,t=r.box(-.3,-1,.5,1.6,1,2.6,16748288);r.decal(t,"E",-.8,1.5,.8,2.4,2241610),r.box(-2.6,-1.05,.5,-.3,1.05,1.9,16752640),r.box(1.9,-1.5,.1,2.3,1.5,1.2,12434877),r.box(.2,-.3,2.6,.6,.3,2.8,16739584,{glow:!0});for(let e of[-1.8,1])for(let n of[-1.25,1])r.box(e-.45,n,0,e+.45,n+.25,.9,2171169);return it(r.build({radius:2.3}),9,"plow")}function Td(){let r=new j,t=11789820,e=8508666,n=r.box(-12,-12,0,12,12,10,t,{top:14808574});for(let i of[-11,11])for(let s of[-11,11])r.prism(i,s,0,22,3.5,3,10,e),r.prism(i,s,22,29,3.4,0,10,5227511);return r.prism(0,0,10,36,5.5,4.2,10,t),r.prism(0,0,36,48,5,0,10,2733814),r.decal(n,"S",-3,0,3,7,5227511,!0),it(r.build(),380,"landmark","Ice Castle")}function vh(){let r=new j,t=14131548;r.box(-1,-.4,1.3,1,.4,2.1,t),r.ball(-.2,0,2.15,.55,.38,.45,Vt(t,1.05),{seg:7,rings:3});for(let n of[-.8,.8])for(let i of[-.25,.25])r.box(n-.1,i-.1,0,n+.1,i+.1,1.35,t,{anim:i>0?ye.legL:ye.legR,pivotZ:1.3});r.box(.9,-.15,1.8,1.25,.15,2.9,t);let e=r.box(1,-.2,2.8,1.75,.2,3.15,t);return r.decal(e,"E",-.12,2.95,-.04,3.05,1118481),r.decal(e,"E",.04,2.95,.12,3.05,1118481),r.box(-.5,-.45,2.1,.1,.45,2.25,15022389),it(r.build({radius:1.2}),7,"camel")}function ea(r){let t=new j,e=4431943,n=2.2+r.next()*1.5;return t.prism(0,0,0,n,.32,.3,8,e,{top:Vt(e,1.1)}),t.prism(0,0,n,n+.25,.3,.1,8,Vt(e,1.1)),t.box(0,-.12,n*.45,.75,.12,n*.45+.24,e),t.prism(.75,0,n*.45,n*.8,.14,.13,6,e),t.box(-.6,-.1,n*.6,0,.1,n*.6+.2,e),t.prism(-.6,0,n*.6,n*.85,.12,.11,6,e),it(t.build({radius:.8}),2,"cactus")}function Ad(r){let t=new j,e=r.pick([15022389,16757504,9315498,35195,16011550]);return t.pyramid(-2.2,-2.2,2.2,2.2,0,3.4,e),t.prism(0,0,3.4,4.2,.04,.04,4,6111287),t.box(0,-.02,3.9,.6,.02,4.2,16771899),it(t.build({radius:2.2}),8,"tent")}function Rd(r){let t=new j,e=r.pick([15022389,2001125,16757504,4431943]);t.box(-1.5,-.8,0,1.5,.8,1,9268835);for(let i=0;i<6;i++)t.ball(-1.2+i*.48,-.2,1.12,.18,.18,.14,r.pick([16733986,16771899,9159498,15277667]),{seg:5,rings:3});for(let i of[-1.45,1.45])t.box(i-.05,-.75,1,i+.05,-.65,2.4,6111287);let n=t.box(-1.8,-1.1,2.4,1.8,1,2.55,e);for(let i=0;i<6;i+=2)t.decal(n,"T",-1.8+i*.6,-1.1,-1.2+i*.6,1,16777215);return it(t.build({radius:1.8}),5,"stall")}function yh(r){let t=new j,e=r.pick([12544826,13929045,9260842]);return t.prism(0,0,0,.5,.2,.35,8,e),t.prism(0,0,.5,.85,.35,.18,8,e),t.prism(0,0,.85,1,.18,.22,8,Vt(e,.9)),it(t.build({radius:.36}),1,"pot")}function Cd(r,t=!1){let e=new j,n=r.pick([15255962,14529146,15785140,13935475]),i=7+r.next()*4,s=6+r.next()*3,o=3.6+r.next()*3.4,a=e.box(-i/2,-s/2,0,i/2,s/2,o,n);if(e.decal(a,"S",-.6,0,.6,2.2,7162945),e.windows(a,"S",-i/2,-s/2,i/2,s/2,0,o,{rows:Math.max(1,Math.min(3,Math.floor(o/3))),cols:3,color:4073251,zStart:.8,fillU:.3,fillV:.45}),e.windows(a,"E",-i/2,-s/2,i/2,s/2,0,o,{rows:1,cols:2,color:4073251,zStart:o-2.2,fillU:.3,fillV:.5}),e.box(-i/2,-s/2,o,i/2,s/2,o+.35,Vt(n,.92)),t)e.ball(0,0,o+.3,i*.28,i*.28,i*.28,2533018,{seg:12,rings:4});else if(r.bool()){let c=e.box(-i*.3,-s/2-1.2,2.3,i*.3,-s/2,2.5,r.pick([15022389,2001125,4431943]));e.decal(c,"T",-i*.1,-s/2-1.2,i*.1,-s/2,16777215)}return it(e.build(),Math.min(45,Math.max(18,Math.round(i*s*o/9))),"house")}function Id(){let r=new j,t=14729354;return r.box(-1.6,-1.6,0,1.6,1.6,1,Vt(t,.9)),r.prism(0,0,1,13,1,.7,4,t,{rot:Math.PI/4}),r.prism(0,0,13,14.3,.7,0,4,16766287,{rot:Math.PI/4}),it(r.build({radius:1.6}),26,"obelisk")}function bh(r=26,t=!0){let e=new j,n=14925438,i=r,s=6,o=null;for(let a=0;a<s;a++){let c=i/2*(1-a/s),l=i/2*(1-(a+1)/s),h=e.pyramid(-c,-c,c,c,a*i*.7/s,(a+1)*i*.7/s,a&1?Vt(n,.95):n,{inset:c-l});o||(o=h)}return e.pyramid(-i/2/s,-i/2/s,i/2/s,i/2/s,i*.7,i*.78,16766287),it(e.build({radius:i/2}),t?380:Math.round(i*i*.12),t?"landmark":"pyramid",t?"Great Pyramid":void 0)}function na(r){let t=new j,e=r.pick([16728193,8146431,58879,16766784,6942894]),n=2.5+r.next()*1.4;t.prism(0,0,0,n,.08,.08,6,16777215);let i=t.prism(0,0,n+.42,n+.78,1.1,1.1,14,e,{top:e});t.rot(i,{rx:Math.PI/2,oz:n+.6});for(let s=0;s<6;s++){let o=s*Math.PI/3;t.ball(Math.cos(o)*.55,-.22,n+.6+Math.sin(o)*.55,.2,.06,.2,16777215,{seg:5,rings:2})}return it(t.build({radius:1.1}),3,"lollipop")}function Mh(){let r=new j;for(let t=0;t<8;t++)r.prism(0,0,t*.45,(t+1)*.45,.16,.16,8,t&1?16777215:15022389);for(let t=0;t<5;t++){let e=t*Math.PI/4;r.ball(.5-Math.cos(e)*.5,0,3.6+Math.sin(e)*.5,.17,.17,.17,t&1?16777215:15022389,{seg:6,rings:3})}return it(r.build({radius:.8}),2,"cane")}function Pd(r){let t=new j,e=r.pick([16744619,9268835,16777215,8445674,16773494]),n=12;for(let i=0;i<n;i++){let s=i*2*Math.PI/n,o=(i+1)*2*Math.PI/n,a=.45,c=1.15;t.extrude([Math.cos(s)*a,Math.sin(s)*a,Math.cos(s)*c,Math.sin(s)*c,Math.cos(o)*c,Math.sin(o)*c,Math.cos(o)*a,Math.sin(o)*a],0,.55,14721370,{top:e})}for(let i=0;i<8;i++){let s=r.next()*Math.PI*2,o=.6+r.next()*.4;t.box(Math.cos(s)*o-.08,Math.sin(s)*o-.03,.55,Math.cos(s)*o+.08,Math.sin(s)*o+.03,.6,r.pick([16771899,2733814,6732650,15022389]))}return it(t.build({radius:1.15}),4,"donut")}function Sh(r,t=1){let e=new j,n=r.pick([16761315,16777215,11725810,16774557,13747433]);return e.prism(0,0,0,1*t,.75*t,1*t,12,r.pick([16740419,4367861,6732650,11225020])),e.ball(0,0,1.15*t,1.05*t,1.05*t,.55*t,n,{seg:10,rings:4}),e.ball(0,0,1.6*t,.6*t,.6*t,.4*t,n,{seg:8,rings:3}),e.ball(0,0,2.05*t,.22*t,.22*t,.22*t,13959168,{seg:6,rings:3}),it(e.build({radius:1.05*t}),Math.min(40,Math.max(2,Math.round(4*t*t))),"cupcake")}function wh(r){let t=new j,e=r.pick([16732754,6942894,16766784,4492031,14696699]);return t.prism(0,0,0,.55,.5,.35,10,e,{top:Vt(e,1.1)}),t.ball(0,0,.55,.35,.35,.22,Vt(e,1.1),{seg:10,rings:3}),it(t.build({radius:.5}),1,"gumdrop")}function Ld(r){let t=new j;return t.prism(0,0,0,1.6,.05,.55,10,14131548),t.ball(0,0,1.9,.62,.62,.55,r.pick([16761315,16774557,11725810,9268835]),{seg:9,rings:4}),t.ball(0,0,2.45,.42,.42,.38,r.pick([16761315,16777215,10868391]),{seg:8,rings:3}),it(t.build({radius:.62}),3,"icecream")}function Dd(r){let t=new j,e=12154698,n=7+r.next()*3,i=6.5+r.next()*2,s=t.box(-n/2,-i/2,0,n/2,i/2,3.8,e);t.decal(s,"S",-.6,0,.6,2.2,16744619),t.decal(s,"S",-n/2,3.5,n/2,3.75,16777215),t.decal(s,"E",-i/2,3.5,i/2,3.75,16777215),t.decal(s,"W",-i/2,3.5,i/2,3.75,16777215);for(let a of[-n/2+1,n/2-2.2])t.decal(s,"S",a,1.3,a+1.2,2.5,16774557);let o=r.pick([16728193,8146431,49061,16755520]);t.gable(-n/2,-i/2,n/2,i/2,3.8,6.6,o,{overhang:.5,gableColor:e});for(let a=0;a<5;a++)t.ball(-n/2+.8+a*(n-1.6)/4,0,6.6,.3,.3,.3,r.pick([16777215,16771899,6942894]),{seg:5,rings:3});return it(t.build(),24,"house")}function Nd(r,t=18){let e=new j,n=3+r.int(2),i=0,s=7;for(let o=0;o<n;o++){let a=t/n;e.prism(0,0,i,i+a,s,s,14,r.pick([16761315,16774557,11725810,13747433,16769202]),{top:16777215});for(let c=0;c<12;c++){let l=c*Math.PI/6;e.ball(Math.cos(l)*s,Math.sin(l)*s,i+a,.5,.5,.35,16777215,{seg:5,rings:2})}i+=a,s*=.74}return e.ball(0,0,i+.9,1,1,1,13959168,{seg:8,rings:4}),it(e.build({radius:7}),Math.round(t*5),"cake")}function Ud(){let r=new j;r.prism(0,0,0,12,13,13,16,16761315,{top:16777215}),r.prism(0,0,12,24,9.5,9.5,16,11725810,{top:16777215}),r.prism(0,0,24,34,6,6,16,16774557,{top:16777215});for(let t=0;t<6;t++){let e=t*Math.PI/3;r.prism(Math.cos(e)*12.5,Math.sin(e)*12.5,0,18,1.8,1.6,8,16744619),r.prism(Math.cos(e)*12.5,Math.sin(e)*12.5,18,23,2,0,8,8146431)}return r.prism(0,0,34,46,3.5,0,12,16728193),r.ball(0,0,46.5,1.2,1.2,1.2,13959168,{seg:6,rings:3}),it(r.build(),400,"landmark","Cake Castle")}function Eh(r,t,e,n){let i=new j,s=2762816,o=r.pick([16722902,58879,16771584,7798531,16739584]),a=i.box(-t/2,-e/2,0,t/2,e/2,n,s,{top:1973296}),c=Math.round(n/3.4),l=r.int(9999);for(let h=0;h<c;h++){let u=1+h*(n-2)/c+.6,d=u+(n-2)/c*.5;for(let f of["S","N","E","W"]){l=l*1103515245+12345&2147483647;let p=l%100<45,x=f==="S"||f==="N",g=(x?-t/2:-e/2)+.4,m=(x?t/2:e/2)-.4;i.decal(a,f,g,u,m,d,p?r.pick([16769154,8444159,16744619]):3881574,p)}}for(let h of["S","E","W","N"]){let d=h==="S"||h==="N"?t:e;i.decal(a,h,-d/2+.1,n-.6,d/2-.1,n-.3,o,!0),i.decal(a,h,-d/2+.1,.1,-d/2+.4,n-.3,o,!0)}if(r.bool()){let h=i.box(-t*.35,-e/2-.4,n*.55,t*.35,-e/2-.1,n*.55+3,1118498);i.decal(h,"S",-t*.3,n*.55+.4,t*.3,n*.55+2.6,r.pick([16722902,58879,16771584]),!0)}return i.prism(0,0,n,n+5,.15,.05,5,10395294),i.ball(0,0,n+5.1,.3,.3,.3,o,{seg:5,rings:3,glow:!0}),it(i.build(),Math.min(200,Math.max(30,Math.round(t*e*n/270))),"tower")}function kd(r){let t=new j,e=r.pick([16722902,58879,16771584,7798531]);t.prism(0,0,0,3.2,.08,.08,5,4342338);let n=t.box(-1.2,-.12,3.2,1.2,.12,4.6,1118498);return t.decal(n,"S",-1.1,3.3,1.1,4.5,e,!0),t.decal(n,"N",-1.1,3.3,1.1,4.5,e,!0),it(t.build({radius:1.2}),3,"sign")}function Fd(r){let t=new j,e=r.pick([8146431,16717636,2718207]),n=t.box(-.45,-.4,0,.45,.4,1.9,e);return t.decal(n,"S",-.35,1,.35,1.6,58879,!0),t.decal(n,"S",-.4,1.65,.4,1.85,16771584,!0),t.box(-.45,-.65,.85,.45,-.4,1,Vt(e,.8)),it(t.build({radius:.5}),2,"arcade")}function Od(){let r=new j,t=2236474,e=0,n=26,i=[16722902,58879,16771584,7798531];for(let s=0;s<4;s++){let o=22-s*3,a=r.box(-n/2,-n/2,e,n/2,n/2,e+o,t,{top:1381418});for(let c=0;c<Math.round(o/3.4);c++)for(let l of["S","N","E","W"])r.decal(a,l,-n/2+.5,e+.8+c*3.4,n/2-.5,e+2.2+c*3.4,(c+s)%3===0?8444159:3420762,(c+s)%3===0);for(let c of["S","N","E","W"])r.decal(a,c,-n/2+.2,e+o-.7,n/2-.2,e+o-.25,i[s],!0);e+=o,n*=.74}return r.prism(0,0,e,e+22,2.5,.1,8,16722902,{glow:!0}),it(r.build(),420,"landmark","Neon Spire")}function Th(r,t){let e=new j;e.prism(0,0,0,1.2,t,t,16,15527921),e.ball(0,0,1.2,t*.97,t*.97,t*.75,10479871,{seg:14,rings:5});let n=e.box(-1.2,-t-1.4,0,1.2,-t+.5,2.4,13621468);return e.decal(n,"S",-.7,0,.7,1.9,4545124),t>5&&e.ball(t*.3,0,1.4,1.6,1.6,2.2,6732650,{seg:7,rings:3}),it(e.build(),Math.min(160,Math.max(14,Math.round(t*t*2.2))),"dome")}function Bd(r,t=16){let e=new j,n=r.pick([16777215,15527921]),i=r.pick([15022389,2001125,16740096]),s=t*.09;e.prism(0,0,1.2,t*.75,s,s,12,n),e.prism(0,0,t*.75,t,s,0,12,i),e.prism(0,0,t*.5,t*.53,s*1.02,s*1.02,12,i),e.ball(0,-s,t*.62,s*.35,s*.1,s*.35,5227511,{seg:6,rings:3});for(let o=0;o<4;o++){let a=e.box(-.08,s*.8,0,.08,s*2,t*.25,i);e.rot(a,{rz:o*Math.PI/2})}return e.prism(0,0,.2,1.2,s*.6,s*.8,8,6381921),it(e.build({radius:s*2}),Math.min(160,Math.max(10,Math.round(t*t*.22))),"rocket")}function zd(){let r=new j;r.prism(0,0,0,2.6,.12,.1,6,11583173);let t=r.prism(0,0,-.3,.3,1.6,.4,12,15527921);return r.rot(t,{rx:.9}),r.translate(t,0,0,3),r.box(-.06,-.06,2.6,.06,.06,3.2,16732754,{glow:!0}),it(r.build({radius:1.6}),4,"dish")}function ia(r){let t=new j,e=r.pick([6942894,14696699,4244735,16766784]);for(let n=0;n<3;n++){let i=1.4+r.next()*1.6,s=t.prism((n-1)*.45,(r.next()-.5)*.5,0,i,.32,0,6,e,{glow:!0});t.rot(s,{rx:(r.next()-.5)*.6,ry:(n-1)*.35,ox:(n-1)*.45})}return it(t.build({radius:.8}),2,"crystal")}function Hd(r){let t=new j,e=r.pick([58998,13959417,45311]);for(let n=0;n<3;n++){let i=n*2.1,s=1.5+n*.5;t.prism(Math.cos(i)*.3,Math.sin(i)*.3,0,s,.07,.05,5,4854924),t.ball(Math.cos(i)*.3,Math.sin(i)*.3,s+.2,.3,.3,.3,e,{seg:6,rings:3,glow:!0})}return it(t.build({radius:.6}),2,"plant")}function Ah(){let r=new j;r.prism(0,0,0,1.2,.08,.08,4,10395294);let t=r.box(-1.5,-1,1.15,1.5,1,1.25,1713022);return r.decal(t,"T",-1.4,-.9,1.4,.9,3754411),r.rot(t,{rx:-.45,oz:1.2}),it(r.build({radius:1.5}),3,"solar")}function sa(r,t=10506797){let e=new j,n=.6+r.next()*.9;return e.ball(0,0,n*.55,n,n*.85,n*.7,t,{seg:7,rings:3,topColor:Vt(t,1.1)}),it(e.build({radius:n}),Math.min(4,Math.max(1,Math.round(n*2))),"rock")}function Vd(){let r=new j;for(let t of[-4,4])for(let e of[-4,4])r.box(t-.4,e-.4,0,t+.4,e+.4,46,16740096);for(let t=6;t<46;t+=8)r.box(-4.2,-4.2,t,4.2,4.2,t+.5,15094016);return r.box(-10,-10,0,10,10,1.2,6381921),r.prism(0,-9,1.2,40,3,3,14,16777215),r.prism(0,-9,40,52,3,0,14,15022389),r.prism(0,-9,30,31.5,3.05,3.05,14,2001125),it(r.build(),400,"landmark","Launch Pad")}function Gd(r){return Hs(r,{shirts:[16119285,15527921],pants:[14737632,16119285],helmet:!0})}var Zv={facade1:{tw:28,th:28,floor:3.5},facade2:{tw:35,th:35,floor:3.5},facade3:{tw:18,th:18,floor:3},facade4:{tw:18,th:18,floor:3},facade5:{tw:18,th:18,floor:3},facade6:{tw:96,th:96,floor:3},facade7:{tw:96,th:96,floor:3}};function aa(r){let t=[],e=[],n=[],i=[],s=[],o=0;for(let c of r){for(let l=0;l<4;l++)t.push(...c.p[l]),e.push(...c.n),n.push(...c.uv[l]),i.push(c.c??1,c.c??1,c.c??1);s.push(o,o+1,o+2,o,o+2,o+3),o+=4}let a=new Zt;return a.setAttribute("position",new Tt(t,3)),a.setAttribute("normal",new Tt(e,3)),a.setAttribute("uv",new Tt(n,2)),a.setAttribute("color",new Tt(i,3)),a.setIndex(s),a}function ra(r,t,e,n,i,s,o,a,c=0,l=1){let h=[],u=i/a,d=s/a;return h.push({p:[[r,i,n],[e,i,n],[e,s,n],[r,s,n]],n:[0,0,1],uv:[[c,u],[c+(e-r)/o,u],[c+(e-r)/o,d],[c,d]],c:l}),h.push({p:[[e,i,t],[r,i,t],[r,s,t],[e,s,t]],n:[0,0,-1],uv:[[c,u],[c+(e-r)/o,u],[c+(e-r)/o,d],[c,d]],c:l}),h.push({p:[[e,i,n],[e,i,t],[e,s,t],[e,s,n]],n:[1,0,0],uv:[[c+.37,u],[c+.37+(n-t)/o,u],[c+.37+(n-t)/o,d],[c+.37,d]],c:l}),h.push({p:[[r,i,t],[r,i,n],[r,s,n],[r,s,t]],n:[-1,0,0],uv:[[c+.61,u],[c+.61+(n-t)/o,u],[c+.61+(n-t)/o,d],[c+.61,d]],c:l}),h}function oa(r,t,e,n,i,s=6){return{p:[[r,i,n],[e,i,n],[e,i,t],[r,i,t]],n:[0,1,0],uv:[[r/s,n/s],[e/s,n/s],[e/s,t/s],[r/s,t/s]]}}function Xi(r,t,e,n,i,s={}){let o=Zv[i],a=Math.max(2,Math.round(n/o.floor));n=a*o.floor;let c=-t/2,l=t/2,h=-e/2,u=e/2,d=r.next(),f=.9+r.next()*.2,p=[],x=[],g=n,m=s.setback??(n>40&&r.next()<.5),_=n;if(m){_=Math.round(a*.65)*o.floor,x.push(...ra(c,h,l,u,0,_,o.tw,o.th,d,f));let F=t*.7,k=e*.7;x.push(...ra(-F/2,-k/2,F/2,k/2,_,n,o.tw,o.th,d,f))}else x.push(...ra(c,h,l,u,0,n,o.tw,o.th,d,f));p.push({batch:i,geo:aa(x),anim:0,pivot:new I});let y=[];m?(y.push(oa(c,h,l,u,_)),y.push(oa(-t*.35,-e*.35,t*.35,e*.35,n))):y.push(oa(c,h,l,u,n)),p.push({batch:"roof_gravel",geo:aa(y),anim:0,pivot:new I});let v=new j,T=m?n:_,E=m?t*.7:t,R=m?e*.7:e,C=s.parapet??10395294;v.box(-E/2,-R/2,T,E/2,-R/2+.35,T+.8,C),v.box(-E/2,R/2-.35,T,E/2,R/2,T+.8,C),v.box(-E/2,-R/2,T,-E/2+.35,R/2,T+.8,C),v.box(E/2-.35,-R/2,T,E/2,R/2,T+.8,C),m&&(v.box(-t/2,-e/2,_,t/2,-e/2+.3,_+.7,C),v.box(-t/2,e/2-.3,_,t/2,e/2,_+.7,C));let S=1+r.int(3);for(let F=0;F<S;F++){let k=(r.next()-.5)*E*.5,V=(r.next()-.5)*R*.5;v.cbox(k,V,T,1.6+r.next()*2,1.4+r.next()*1.5,1+r.next()*1.2,11583173,{top:13621468})}n>30&&r.next()<.6&&(v.prism(E*.2,0,T,T+7,.14,.05,6,11583173),v.ball(E*.2,0,T+7.1,.22,.22,.22,16717636,{seg:5,rings:3,glow:!0})),s.water&&r.next()<.6&&(v.prism(-E*.2,R*.15,T,T+1.2,.08,.08,4,6111287),v.prism(-E*.2,R*.15,T+1.2,T+3.4,1.3,1.3,10,9268835),v.prism(-E*.2,R*.15,T+3.4,T+4.2,1.4,0,10,7162945)),v.box(-Math.min(3,t*.25),-e/2-1.6,3.2,Math.min(3,t*.25),-e/2,3.45,3622735);let b=Kn(v.build(),"det");p.push(...b.groups);let P=Math.max(15,Math.min(220,Math.round(t*e*n/120)));return{def:{id:`bld/${i}`,groups:p,radius:Math.max(t,e)/2,height:n+1,minX:-t/2,maxX:t/2,minY:-e/2-1.6,maxY:e/2},value:P,kind:n>34?"tower":i==="facade3"||i==="facade5"?"apartment":"office",big:!0}}function Wd(r,t,e,n){let i=.85+r.next()*.3,s=aa(ra(-t/2,-e/2,t/2,e/2,0,n,2.3,1.15*2,r.next(),i)),o=aa([oa(-t/2,-e/2,t/2,e/2,n,3)]),a=new j;a.box(-t*.2,-e/2-.05,0,t*.2,-e/2,n*.65,5533306),a.box(-t/2,-e/2-.3,0,t/2,e/2+.3,.6,10395294),a.box(-t/2-.1,-e/2-.1,n,t/2+.1,e/2+.1,n+.4,7901340);let c=Kn(a.build(),"wh");return{def:{id:"bld/warehouse",groups:[{batch:"corrugated",geo:s,anim:0,pivot:new I},{batch:"roof_gravel",geo:o,anim:0,pivot:new I},...c.groups],radius:Math.max(t,e)/2,height:n+.4,minX:-t/2,maxX:t/2,minY:-e/2,maxY:e/2},value:Math.max(20,Math.min(160,Math.round(t*e*n/140))),kind:"warehouse",big:!0}}var gi=34,Ve=12,Xd=8,ca=class{constructor(t,e,n,i,s={}){this.theme=t,this.blocks=e,this.seed=n,this.lib=i&&i.ok?i:null,this.r=new An(n*7919+13),this.landmark=s.landmark??!0,this.cache=new Map,this.peopleIdx=0}v(t,e,n=6){let i=this.cache.get(t);if(i||(i=[],this.cache.set(t,i)),i.length<n&&(i.length===0||this.r.next()<.5)){let s=e(),o={def:Kn(s.model,t),value:s.value,kind:s.kind,label:s.label,big:s.value>=14};return i.push(o),o}return i[this.r.int(i.length)]}k(t,e,n,i=!1){if(!this.lib||!this.lib.has(t))return null;let s=`k:${t}`,o=this.cache.get(s);return o||(o={def:this.lib.get(t),value:e,kind:n,big:i},this.cache.set(s,o)),o}kb(t,e){if(!this.lib||!this.lib.has(t))return null;let n=this.lib.get(t),i=(n.maxX-n.minX)*(n.maxY-n.minY)*n.height;return this.k(t,Math.max(15,Math.min(220,Math.round(i/120))),e,!0)}tex(t,e){let n=this.cache.get(t);return n||(n=[],this.cache.set(t,n)),e()}person(){let t=this.lib,e=this.theme.id;if(t&&t.people.length){let i=t.people.filter(a=>e==="mars"==!!a.space),s=i.length?i:t.people;return{def:s[this.peopleIdx++%s.length],value:2,kind:"person"}}let n=this.r;switch(e){case"beach":return this.v("person",()=>Hs(n,{shirts:[16732754,4244735,16771899,6942894,16744619,16777215],pants:[1402304,15277667,35195,16750592]}),10);case"winter":return this.v("person",()=>Hs(n,{shirts:[12986408,1402304,3046706,6953882,15690752],pants:[2503224,3622735],hat:n.pick([15022389,2001125,16777215,16761095])}),10);case"mars":return this.v("person",()=>Gd(n),4);default:return this.v("person",()=>Hs(n),12)}}car(){let t=this.r,e=this.theme.id,n=(s,o=5,a="car")=>{let c=t.pick(s);return this.k(`car/${c}`,o,a)},i=null;switch(e){case"beach":i=t.next()<.25?this.v("icv",()=>Mr(t,"icecream"),2):n(["sedan-sports","suv","hatchback-sports","taxi","van","suv-luxury"]);break;case"farm":i=t.next()<.4?n(["tractor"],9,"tractor"):n(["suv","truck-flat","delivery-flat","van"],6);break;case"winter":i=t.next()<.2?this.v("plow",()=>Ed(t),1):n(["suv","suv-luxury","van","sedan","ambulance"]);break;case"desert":i=n(["suv","truck-flat","delivery-flat","suv-luxury"],6);break;case"candy":i=this.v("ccar",()=>Mr(t,t.bool()?"icecream":"convertible",t.pick([16744619,11766015,8716287,16777101])),6);break;case"neon":i=n(["race","sedan-sports","hatchback-sports","police","taxi"]);break;case"mars":i=this.v("rover",()=>Mr(t,"rover",t.pick([15527921,16763432,11583173])),4);break;default:{let s=t.next();s<.1?i=this.v("bus",()=>Xf(t),3):s<.18?i=n(["truck","garbage-truck","firetruck","delivery"],12,"truck"):s<.3?i=n(["taxi"],5,"taxi"):s<.36?i=n(["police","ambulance"],6,"police"):i=n(["sedan","sedan-sports","suv","van","hatchback-sports","suv-luxury"])}}return i??this.v("pcar",()=>Mr(t,t.pick(["sedan","sedan","van","sports","taxi"])),8)}tree(t="round"){let e=this.r,n={round:["tree_default","tree_oak","tree_fat","tree_detailed","tree_simple"],pine:["tree_pineTallA","tree_pineRoundA","tree_pineDefaultA","tree_cone"],palm:["tree_palm","tree_palmTall","tree_palmBend"]}[t],i=this.k(`nature/${e.pick(n)}`,4,t==="palm"?"palm":"tree");return i||(t==="pine"?this.v("pine",()=>Vs(e),5):t==="palm"?this.v("palm",()=>Jo(e),5):this.v("tree",()=>qf(e),5))}bush(){return this.k(`nature/${this.r.pick(["plant_bushLarge","plant_bush","plant_bushDetailed"])}`,1,"bush")??this.v("bush",()=>Yf(this.r),3)}build(){let t=Xd+Ve/2;this.net=new qo(this.blocks+1,gi+Ve,Ve,t);let e=this.net.max+Ve/2+Xd,n=this.w=new Yo(this.theme,e,this.net,this.seed);this._roads();let i=this.blocks>>1;for(let s=0;s<this.blocks;s++)for(let o=0;o<this.blocks;o++){let a=this.net.line(o)+Ve/2,c=this.net.line(s)+Ve/2,l=a+gi,h=c+gi;this.landmark&&o===i&&s===i?this._landmarkBlock(a,c,l,h):this._block(a,c,l,h,o,s),this._sidewalkProps(a,c,l,h),this._walkers(a,c,l,h)}return this._cars(),n.finalize(),n}rect(t,e,n,i,s,o=4){this.w.ground.push({x0:t,y0:e,x1:n,y1:i,mat:s,layer:o})}circle(t,e,n,i,s=5){this.w.groundCircles.push({x:t,y:e,r:n,mat:i,layer:s})}_roads(){let t=this.net,e=t.min-Ve/2,n=t.max+Ve/2,i=this.theme.dirtRoads;for(let s=0;s<t.n;s++){let o=t.line(s);this.rect(o-Ve/2,e,o+Ve/2,n,"sidewalk",1),this.rect(e,o-Ve/2,n,o+Ve/2,"sidewalk",1),this.rect(o-4,e+2,o+4,n-2,"road",2),this.rect(e+2,o-4,n-2,o+4,"road",2)}for(let s=0;s<t.n;s++){let o=t.line(s);for(let a=0;a<t.n-1;a++){let c=t.line(a)+Ve/2,l=t.line(a+1)-Ve/2;if(i)this.rect(o-2.6,c-3,o-1.5,l+3,"rut",3),this.rect(o+1.5,c-3,o+2.6,l+3,"rut",3),this.rect(c-3,o-2.6,l+3,o-1.5,"rut",3),this.rect(c-3,o+1.5,l+3,o+2.6,"rut",3);else{this.rect(o-4.25,c,o-3.95,l,"curb",3),this.rect(o+3.95,c,o+4.25,l,"curb",3),this.rect(c,o-4.25,l,o-3.95,"curb",3),this.rect(c,o+3.95,l,o+4.25,"curb",3);for(let h=c+3.5;h<l-3.5;h+=5)this.rect(o-.12,h,o+.12,h+2.4,"line",3),this.rect(h,o-.12,h+2.4,o+.12,"line",3);for(let h of[c+.3,l-2.8])for(let u=o-3.6;u<o+3.6;u+=1.15)this.rect(u,h,u+.6,h+2.5,"line",3),this.rect(h,u,h+2.5,u+.6,"line",3)}}}}put(t,e,n,i=0,s=1){if(!t)return null;let o=new Gi(t.def,e,n,i,s,Math.max(1,Math.round(t.value*s*s)),t.kind);return o.big=!!t.big,o.label=t.label,this.w.statics.push(o),t.def.groups.some(a=>a.anim===5||a.anim===6||a.anim===7)&&this.w.animated.push(o),o}mover(t,e,n,i,s=0){let o=new Gi(t.def,e,n,s,1,t.value,t.kind);return o.mover=i,o.big=!!t.big,this.w.movers.push(o),o}yawToRoad(t,e,n,i,s,o){let a=t-n,c=s-t,l=e-i,h=o-e,u=Math.min(a,c,l,h);return u===l?0:u===h?Math.PI:u===a?-Math.PI/2:Math.PI/2}lots(t,e,n,i,s,o=1.5){let a=(t+n)/2,c=(e+i)/2;for(let l of[[t,e,a,c],[a,e,n,c],[t,c,a,i],[a,c,n,i]]){let h=l[2]-l[0]-o*2,u=l[3]-l[1]-o*2,d=s(h,u);if(!d)continue;let f=(l[0]+l[2])/2,p=(l[1]+l[3])/2;this.put(d,f,p,this.yawToRoad(f,p,t,e,n,i))}}scatter(t,e,n,i,s,o,a=2.5){let c=[],l=0;for(;c.length<s&&l<s*12;){l++;let h=o();if(!h)continue;let u=h.def.radius,d=t+u+this.r.next()*Math.max(.1,n-t-2*u),f=e+u+this.r.next()*Math.max(.1,i-e-2*u);c.some(p=>(p[0]-d)**2+(p[1]-f)**2<(p[2]+u+a*.5)**2)||(c.push([d,f,u]),this.put(h,d,f,this.r.next()*Math.PI*2))}}freeWalkers(t,e,n,i,s,o,a=1.2){for(let c=0;c<s;c++){let l=t+this.r.next()*(n-t),h=e+this.r.next()*(i-e);this.mover(o(),l,h,new Ko(t,e,n,i,a*(.8+this.r.next()*.4),new An(this.r.int(1<<30))),this.r.next()*6.28)}}_cars(){let t=Math.round(this.blocks*this.blocks*1+4);for(let e=0;e<t;e++){let n=this.r.int(2),i=this.r.int(this.net.n),s=this.r.bool()?1:-1,o=this.r.int(this.blocks),a=this.net.line(o)+Ve/2+3+this.r.next()*(gi-6),c=new Zo(this.net,n,i,s,5.5+this.r.next()*3,new An(this.r.int(1<<30))),l=n===0?a:c.laneOf(1,i,s),h=n===0?c.laneOf(0,i,s):a;this.mover(this.car(),l,h,c,n===0?s>0?0:Math.PI:s>0?Math.PI/2:-Math.PI/2)}}_walkers(t,e,n,i){let s=this.theme.id==="farm"?2:4+this.r.int(4);for(let o=0;o<s;o++){let a=new Wi(t-.8,e-.8,n+.8,i+.8,this.r.next()*1e3,this.r.bool()?1:-1,1.1+this.r.next()*.5),c=a.at(a.s);this.mover(this.person(),c[0],c[1],a)}}_sidewalkProps(t,e,n,i){let o=new Wi(t-2.6,e-2.6,n+2.6,i+2.6,0,1,0),a=4+this.r.next()*3,c=this.r.int(5);for(;a<o.per-3;){let l=o.at(a);if(![[t-2.6,e-2.6],[n+2.6,e-2.6],[n+2.6,i+2.6],[t-2.6,i+2.6]].some(u=>Math.abs(l[0]-u[0])<3&&Math.abs(l[1]-u[1])<3)){let u=this._streetProp(c++);u&&this.put(u,l[0],l[1],this._edgeYaw(l[0],l[1],t-2.6,e-2.6,n+2.6,i+2.6))}a+=3.6+this.r.next()*3.2}}_edgeYaw(t,e,n,i,s,o){return Math.abs(e-i)<.5?0:Math.abs(e-o)<.5?Math.PI:Math.abs(t-n)<.5?-Math.PI/2:Math.PI/2}_streetProp(t){var i,s;let e=this.r,n=()=>this.k("roads/light",1,"lamp")??this.v("lamp",()=>$f(),1);switch(this.theme.id){case"farm":return(s=(i=[()=>this.k("suburban/fence",2,"fence")??this.v("fence",()=>Qo(6),1),()=>this.v("hay",()=>jo(),1),()=>this.tree("round"),null])[t%4])==null?void 0:s.call(i);case"desert":return[()=>this.tree("palm"),()=>this.v("pot",()=>yh(e),4),()=>this.k(`nature/${e.pick(["cactus_tall","cactus_short"])}`,2,"cactus")??this.v("cactus",()=>ea(e),4),n][t%4]();case"mars":return[n,()=>this.v("crystal",()=>ia(e),4),()=>this.v("rock",()=>sa(e),4),()=>this.k("industrial/solar",3,"solar")??this.v("solar",()=>Ah(),1)][t%4]();case"candy":return[()=>this.v("cane",()=>Mh(),1),()=>this.v("gum",()=>wh(e),5),()=>this.v("lolli",()=>na(e),5),n][t%4]();case"winter":return[n,()=>this.v("spine",()=>Vs(e,{snow:!0,size:.8}),4),()=>this.v("gift",()=>_h(e),5),()=>this.v("bench",()=>Gs(),1),()=>this.v("snowman",()=>ta(e),3)][t%5]();case"beach":return[()=>this.tree("palm"),n,()=>this.v("bench",()=>Gs(5227511),1),()=>this.v("surf",()=>mh(e),4),()=>this.v("trash",()=>hh(38823),1)][t%5]();case"neon":return[n,()=>this.v("palmL",()=>Jo(e,{lights:!0}),3),()=>this.v("nsign",()=>kd(e),4),()=>this.v("arcade",()=>Fd(e),3),()=>this.v("hyd",()=>lh(),1)][t%5]();default:return[n,()=>this.tree("round"),()=>this.v("hyd",()=>lh(),1),()=>this.v("bench",()=>Gs(),1),()=>this.v("trash",()=>hh(),1),()=>this.k("roads/sign-stop",1,"sign")??n(),()=>this.v("mail",()=>Kf(),1),()=>this.k("roads/cone",1,"cone")??this.v("cone",()=>Zf(),1),()=>this.v("busstop",()=>Jf(),1),()=>this.k("roads/traffic-light",1,"light")??this.v("tl",()=>jf(),1),()=>this.k("roads/dumpster",3,"dumpster")??n(),()=>this.bush()][t%12]()}}_landmarkBlock(t,e,n,i){let s=(t+n)/2,o=(e+i)/2;this.rect(t,e,n,i,"plaza",4);let a=this.r,c;switch(this.theme.id){case"beach":c=pd();break;case"farm":c=Md();break;case"winter":c=Td();break;case"desert":c=bh();break;case"candy":c=Ud();break;case"neon":c=Od();break;case"mars":c=Vd();break;default:c=null}if(c)this.put({def:Kn(c.model,"landmark"),value:c.value,kind:"landmark",label:c.label,big:!0},s,o);else{let l=Xi(a,24,24,96,"facade2",{setback:!0});this.put({...l,value:420,kind:"landmark",label:"Sky Tower"},s,o)}for(let l of[[t+2,e+2],[n-2,e+2],[t+2,i-2],[n-2,i-2]])this.put(this.tree(this.theme.id==="beach"||this.theme.id==="desert"?"palm":"round"),l[0],l[1])}_block(t,e,n,i,s,o){switch(this.theme.id){case"beach":return this._beachBlock(t,e,n,i);case"farm":return this._farmBlock(t,e,n,i);case"winter":return this._winterBlock(t,e,n,i);case"desert":return this._desertBlock(t,e,n,i);case"candy":return this._candyBlock(t,e,n,i);case"neon":return this._cityBlock(t,e,n,i,s,o,!0);case"mars":return this._marsBlock(t,e,n,i);default:return this._cityBlock(t,e,n,i,s,o,!1)}}_park(t,e,n,i){let s=this.r;this.rect(t,e,n,i,"grass",4);let o=(t+n)/2,a=(e+i)/2;this.rect(o-1.4,e,o+1.4,i,"path",5),this.rect(t,a-1.4,n,a+1.4,"path",5),this.circle(o,a,5.5,"path",5),this.put(s.next()<.6?this.v("fountain",()=>fh(),1):this.v("statue",()=>td(),1),o,a);for(let c of[[t,e,o-1.6,a-1.6],[o+1.6,e,n,a-1.6],[t,a+1.6,o-1.6,i],[o+1.6,a+1.6,n,i]])this.scatter(c[0]+.5,c[1]+.5,c[2]-.5,c[3]-.5,3,()=>this.theme.night?this.v("palmL",()=>Jo(s,{lights:!0}),3):this.tree("round")),this.scatter(c[0]+.5,c[1]+.5,c[2]-.5,c[3]-.5,2,()=>this.bush()),s.next()<.4&&this.scatter(c[0]+.5,c[1]+.5,c[2]-.5,c[3]-.5,2,()=>this.k(`nature/${s.pick(["flower_redA","flower_yellowA"])}`,1,"flower"));for(let c of[[o-4,a-6.5],[o+4,a+6.5],[o-6.5,a+4]])this.put(this.v("bench",()=>Gs(),1),c[0],c[1]);this.put(this.v("cart",()=>uh(),1),o+6,a-3),this.freeWalkers(t+1,e+1,n-1,i-1,4,()=>this.person())}_cityBlock(t,e,n,i,s,o,a){let c=this.r,l=c.next(),h=!!this.theme.night;if(l<.12)return this._park(t,e,n,i);if(this.rect(t,e,n,i,"plaza",4),l<.2&&!a){this.rect(t+1,e+1,n-1,i-1,"parking",5);for(let f=0;f<3;f++){let p=e+5+f*11;for(let x=t+2.5;x<n-2;x+=3.2)this.rect(x,p-2.6,x+.15,p+2.6,"line",6),c.next()<.65&&this.put(this.car(),x+1.6,p,Math.PI/2+(c.bool()?0:Math.PI))}this.put(this.v("bb",()=>nd(c),3),n-4,i-3,Math.PI);return}if(l<.45){this.lots(t,e,n,i,(f,p)=>a?c.next()<.5?Xi(c,f,p,30+c.next()*40,c.pick(["facade6","facade7","facade2"])):this.v("ntower",()=>Eh(c,f,p,26+c.next()*36),6):c.next()<.45?this.kb(`sky/${c.pick("abcde".split(""))}`,"tower")??Xi(c,f,p,30+c.next()*40,"facade1"):Xi(c,f,p,24+c.next()*44,c.pick(["facade1","facade2","facade4","facade6"]),{water:!0}),1.6);return}if(l<.65){let f=()=>this.kb(`commercial/${c.pick("abcdefgh".split(""))}`,"shop");for(let x=0;x<3;x++){let g=f();g&&this.put(g,t+1+(gi-2)/3*(x+.5),e+6.2,0)}let p=this.kb(`commercial/${c.pick(["i","j","k","l","m","n"])}`,"office");p&&p.def.maxX-p.def.minX<gi-2?this.put(p,(t+n)/2,i-9,Math.PI):this.put(Xi(c,gi-4,13,18+c.next()*14,c.pick(["facade4","facade5"])),(t+n)/2,i-8.5,Math.PI),this.scatter(t+1,e+12,n-1,e+15,3,()=>this.v("planter",()=>dh(c),3)),this.freeWalkers(t+1,e+11,n-1,e+16,3,()=>this.person());return}if(l<.82&&!a){this.rect(t,e,n,i,"grass",4),this.lots(t,e,n,i,()=>this.kb(`house/${c.pick("abcdefghijklmnopqrstu".split(""))}`,"house")??this.v("house",()=>cd(c),5),2.5);for(let f=t+1;f<n-2;f+=5.2){let p=this.k("suburban/fence-low",1,"fence");p&&(this.put(p,f+2.6,e+.6,0),this.put(p,f+2.6,i-.6,0))}this.scatter(t+1,e+1,n-1,i-1,4,()=>this.k(`suburban/tree-${c.bool()?"large":"small"}`,3,"tree")??this.tree()),this.freeWalkers(t+1,e+1,n-1,i-1,2,()=>this.person());return}if(l<.92&&!a){this.rect(t,e,n,i,"concrete",4);let f=this.kb(`industrial/${c.pick("abcdefgklmqrt".split(""))}`,"factory");f?this.put(f,(t+n)/2-4,i-10,Math.PI):this.put(Wd(c,22,14,8),(t+n)/2,i-9,Math.PI);for(let p=0;p<3;p++){let x=this.k(`industrial/container-${c.pick(["a","b","c"])}`,10,"container");x&&this.put(x,t+6+p*3.4,e+7,Math.PI/2)}this.put(this.k("industrial/tank",12,"tank")??this.v("wt",()=>ad(),1),n-6,e+7),this.put(this.k(`industrial/chimney-${c.bool()?"large":"medium"}`,12,"chimney"),n-3,i-4),this.scatter(t+18,e+1,n-10,e+14,5,()=>c.bool()?this.v("crate",()=>sd(c),3):this.v("barrel",()=>rd(c),3)),this.put(this.v("fork",()=>od(c),1),t+16,e+12,.4);return}let u=(t+n)/2,d=(e+i)/2;this.circle(u,d,9,"plaza2",5),this.put(this.v("fountain",()=>fh(),1),u,d);for(let f of[[t+5,e+5],[n-5,e+5]])this.put(this.v("kiosk",()=>ed(c),3),f[0],f[1]);this.put(this.v("cart",()=>uh(),1),u+7,d-9),this.put(this.v("booth",()=>Qf(),1),t+2,d),this.put(a?this.v("ntower",()=>Eh(c,14,10,20),6):Xi(c,16,10,20+c.next()*12,c.pick(["facade3","facade5","facade4"])),u,i-6.5,Math.PI),this.scatter(t+1,e+1,n-1,d-9,3,()=>this.k(`commercial/parasol-${c.bool()?"a":"b"}`,2,"parasol")??this.v("planter",()=>dh(c),3)),this.freeWalkers(t+1,e+1,n-1,d+4,4,()=>this.person())}_beachBlock(t,e,n,i){let s=this.r,o=s.next();if(o<.45){this.rect(t,e,n,i,"sand",4);let a=4,c=(n-t)/a,l=(i-e)/a;for(let h=0;h<a;h++)for(let u=0;u<a;u++){let d=t+c*(u+.5),f=e+l*(h+.5),p=s.next();p<.45?(this.put(this.v("umbrella",()=>ld(s),5),d,f),this.put(this.v("lounger",()=>ph(s),3),d+1.5,f-1.8,Math.PI/2)):p<.55?this.put(this.v("castle",()=>ud(),1),d,f):p<.62?this.put(this.v("lifeguard",()=>hd(),1),d,f):p<.8?(this.put(this.v("ball",()=>id(s),4),d,f),this.put(this.v("surf",()=>mh(s),4),d+2,f+1)):this.put(this.tree("palm"),d,f)}this.freeWalkers(t+1,e+1,n-1,i-1,4,()=>this.person());return}if(o<.75){this.rect(t,e,n,i,"plaza",4),this.rect(t+4,e+18,n-4,i-4,"poolEdge",5),this.rect(t+5,e+19,n-5,i-5,"pool",6),this.put(this.v(`hotel${s.int(3)}`,()=>dd(s,gi-4,11,14+s.next()*16,!1),1),(t+n)/2,e+7.5);for(let a=0;a<4;a++)this.put(this.tree("palm"),t+2+a*10,i-2),this.put(this.v("lounger",()=>ph(s),3),t+2.5+a*9.5,e+16.5);return}this.rect(t,e,n,i,"sand",4),this.lots(t,e,n,i,()=>s.next()<.5?this.v("hut",()=>fd(s),5):this.kb(`house/${s.pick("abcdefghij".split(""))}`,"house"),3),this.scatter(t+1,e+1,n-1,i-1,5,()=>this.tree("palm")),this.freeWalkers(t+1,e+1,n-1,i-1,3,()=>this.person())}_farmBlock(t,e,n,i){let s=this.r,o=s.next();if(o<.35){this.rect(t,e,n,i,"field",4);let a=s.int(3),c=this.k(`nature/${["crops_cornStageD","crop_pumpkin","crops_wheatStageB"][a]}`,1,"crop");for(let l=e+1.5;l<i-1;l+=2.6){this.rect(t+.5,l-.5,n-.5,l+.5,"fieldrow",5);for(let h=t+1.6;h<n-1;h+=a===0?1.7:2.2)this.put(c??this.v(`crop${a}`,()=>vd(a),1),h+(s.next()-.5)*.3,l,s.next()*6)}this.put(this.v("scare",()=>Sd(),1),(t+n)/2,(e+i)/2+1.3);return}if(o<.6){this.rect(t,e,n,i,"grass",4);for(let c=t+3;c<n-2;c+=6)this.put(this.v("fence",()=>Qo(6),1),c,e+.8),this.put(this.v("fence",()=>Qo(6),1),c,i-.8);this.put(this.v("hay",()=>jo(),1),t+5,e+5);let a=s.int(3);this.freeWalkers(t+2,e+2,n-2,i-2,a===0?5:7,()=>a===0?this.v("cow",()=>md(s),3):a===1?this.v("sheep",()=>gd(s),2):this.v("pig",()=>xd(s),2),.8);return}if(o<.82){this.rect(t,e,n,i,"dirt",4),this.put(this.v("barn",()=>gh(),1),(t+n)/2-4,i-9,Math.PI),this.put(this.v("silo",()=>yd(),1),n-5,i-7),this.scatter(t+1,e+1,n-1,e+14,5,()=>this.v("hay",()=>jo(),1)),this.put(this.k("car/tractor",9,"tractor")??this.v("tractor",()=>bd(s),2),t+6,e+16,.3),this.freeWalkers(t+1,e+1,n-1,e+16,8,()=>this.v("chicken",()=>_d(),1),.7);return}this.rect(t,e,n,i,"grass",4),this.put(this.kb(`house/${s.pick("abcdef".split(""))}`,"house")??this.v("barn",()=>gh(),1),t+7,e+7);for(let a=t+16;a<n-2;a+=5)for(let c=e+3;c<i-2;c+=5)this.put(this.tree("round"),a,c,s.next()*6,.85);this.freeWalkers(t+1,e+12,t+14,i-1,2,()=>this.person())}_winterBlock(t,e,n,i){let s=this.r,o=s.next();if(this.rect(t,e,n,i,"snow",4),o<.4){this.lots(t,e,n,i,()=>this.v("cabin",()=>xh(s),5),3),this.scatter(t+1,e+1,n-1,i-1,6,()=>{let a=s.int(4);return a===0?this.v("snowman",()=>ta(s),3):a===1?this.v("sled",()=>wd(s),2):this.v("spine",()=>Vs(s,{snow:!0}),5)});return}if(o<.65){this.scatter(t+1,e+1,n-1,i-1,22,()=>s.next()<.85?this.v("spine2",()=>Vs(s,{snow:!0,size:1.1}),6):this.v("snowman",()=>ta(s),3),1);return}if(o<.82){this.rect(t+3,e+3,n-3,i-3,"rinkEdge",5),this.rect(t+4,e+4,n-4,i-4,"ice",6),this.freeWalkers(t+5,e+5,n-5,i-5,7,()=>this.person(),2);for(let a=0;a<4;a++)this.put(this.v("bench",()=>Gs(),1),t+5+a*8,e+1.2);this.put(this.v("pineBig",()=>Vs(s,{snow:!0,size:2.2}),1),n-2.5,i-2.5);return}this.lots(t,e,n,i,(a,c)=>this.kb(`house/${s.pick("abcdefghijklmnopqrstu".split(""))}`,"house")??this.v("cabin",()=>xh(s),5),2.5),this.scatter(t+1,e+1,n-1,i-1,4,()=>this.v("gift",()=>_h(s),5))}_desertBlock(t,e,n,i){let s=this.r,o=s.next();if(this.rect(t,e,n,i,"sand",4),o<.3){for(let c=0;c<3;c++)for(let l=0;l<4;l++){let h=t+4.5+l*8.3,u=e+6+c*11;this.put(s.next()<.7?this.v("stall",()=>Rd(s),4):this.v("tent",()=>Ad(s),4),h,u)}this.scatter(t+1,e+1,n-1,i-1,6,()=>this.v("pot",()=>yh(s),4)),this.freeWalkers(t+1,e+1,n-1,i-1,5,()=>this.person()),this.freeWalkers(t+1,e+1,n-1,i-1,1,()=>this.v("camel",()=>vh(),1),.7);return}if(o<.6){this.lots(t,e,n,i,()=>this.v("sandh",()=>Cd(s,s.next()<.3),6),2.5),this.scatter(t+1,e+1,n-1,i-1,4,()=>s.bool()?this.tree("palm"):this.k("nature/cactus_tall",2,"cactus")??this.v("cactus",()=>ea(s),4));return}if(o<.8){let c=(t+n)/2,l=(e+i)/2;this.circle(c,l,11,"grass",5),this.circle(c,l,8,"water",6);for(let h=0;h<9;h++){let u=h*2*Math.PI/9;this.put(this.tree("palm"),c+Math.cos(u)*12,l+Math.sin(u)*12,u,1.2)}this.freeWalkers(t+1,e+1,n-1,e+6,2,()=>this.v("camel",()=>vh(),1),.6);return}let a=bh(13+s.next()*4,!1);this.put({def:Kn(a.model,"pyr"),value:a.value,kind:"pyramid",big:!0},(t+n)/2-5,(e+i)/2+5),this.put(this.v("obelisk",()=>Id(),1),n-5,e+5),this.scatter(t+1,e+1,n-1,e+12,5,()=>s.bool()?this.k("nature/rock_largeA",3,"rock")??this.v("rock",()=>sa(s,13215339),4):this.v("cactus",()=>ea(s),4))}_candyBlock(t,e,n,i){let s=this.r,o=s.next();if(o<.4){this.rect(t,e,n,i,"candyGrass",4),this.lots(t,e,n,i,()=>this.v("chouse",()=>Dd(s),6),3),this.scatter(t+1,e+1,n-1,i-1,6,()=>s.bool()?this.v("lolli",()=>na(s),5):this.v("gum",()=>wh(s),5)),this.freeWalkers(t+1,e+1,n-1,i-1,2,()=>this.person());return}if(o<.75){this.rect(t,e,n,i,"candyPink",4),this.scatter(t+1,e+1,n-1,i-1,16,()=>[()=>this.v("donut",()=>Pd(s),5),()=>this.v("cup",()=>Sh(s),5),()=>this.v("cane",()=>Mh(),1),()=>this.v("icone",()=>Ld(s),4),()=>this.v("cupBig",()=>Sh(s,2.4),3)][s.int(5)]()),this.freeWalkers(t+1,e+1,n-1,i-1,4,()=>this.person());return}this.rect(t,e,n,i,"candyBlue",4);let a=(t+n)/2,c=(e+i)/2;this.put(this.v(`cake${s.int(4)}`,()=>Nd(s,12+s.next()*10),1),a,c);for(let l of[[t+3,e+3],[n-3,e+3],[t+3,i-3],[n-3,i-3]])this.put(this.v("lolli",()=>na(s),5),l[0],l[1])}_marsBlock(t,e,n,i){let s=this.r,o=s.next();if(this.rect(t,e,n,i,"marsGround",4),o<.4){let l=(t+n)/2,h=(e+i)/2;this.put(this.v(`dome${s.int(3)}`,()=>Th(s,8+s.next()*3),1),l-4,h+3),this.put(this.v("domeS",()=>Th(s,4),1),n-5,e+6),this.scatter(t+1,e+1,n-1,e+9,4,()=>s.bool()?this.v("solar",()=>Ah(),1):this.v("dish",()=>zd(),1)),this.freeWalkers(t+1,e+1,n-1,e+10,3,()=>this.person());return}if(o<.65){this.lots(t,e,n,i,()=>this.v(`rocket${s.int(4)}`,()=>Bd(s,10+s.next()*12),1),4),this.scatter(t+1,e+1,n-1,i-1,5,()=>this.v("crystal",()=>ia(s),4));return}let a=(t+n)/2,c=(e+i)/2;this.circle(a,c,13,"crater1",5),this.circle(a,c,9,"crater2",6),this.scatter(t+1,e+1,n-1,i-1,14,()=>{let l=s.int(3);return l===0?this.v("rock",()=>sa(s),4):l===1?this.v("crystal",()=>ia(s),4):this.v("plant",()=>Hd(s),3)})}};var Kv={road:{tex:"asphalt",color:10790058,tile:6},rut:{color:9071178},line:{color:15921900,flat:!0},curb:{tex:"concrete",color:13684944,tile:1.2},sidewalk:{tex:"sidewalk",color:16777215,tile:2},plaza:{tex:"sidewalk",color:16774107,tile:3},plaza2:{tex:"concrete",color:15262424,tile:2},grass:{tex:"grass",color:11526761,tile:3},path:{tex:"dirt",color:15784373,tile:2.5},parking:{tex:"asphalt",color:10132130,tile:6},sand:{tex:"sand",color:16777215,tile:4},snow:{tex:"snow",color:16777215,tile:3},dirt:{tex:"dirt",color:14270624,tile:3},concrete:{tex:"concrete",color:13158600,tile:2.2},field:{tex:"dirt",color:11569760,tile:3},fieldrow:{color:7163956},water:{color:2733814,water:!0},pool:{color:5099745,water:!0},poolEdge:{color:16777215},ice:{color:13233403,shiny:!0},rinkEdge:{color:16777215},candyGrass:{color:13170652},candyPink:{color:16770289},candyBlue:{color:14808574},marsGround:{tex:"dirt",color:14715486,tile:4},crater1:{tex:"dirt",color:12084287,tile:4},crater2:{tex:"dirt",color:9719855,tile:4}},xi=(r,t)=>({id:r,...t,mats:{...Kv,...t.mats??{}}}),qd={downtown:xi("downtown",{water:4171742,fog:12575733,base:"grass",sun:1.45,hemi:.8,sky:14675967,ground:9079434,envI:.45}),beach:xi("beach",{water:2083032,fog:13234679,base:"sand",sun:1.45,hemi:.8,sky:15268607,ground:14205066,envI:.5,mats:{sidewalk:{tex:"sidewalk",color:16773078,tile:2},plaza:{tex:"sand",color:16774364,tile:4}}}),farm:xi("farm",{water:4892886,fog:13954256,base:"grass",sun:1.35,hemi:.8,sky:15398655,ground:7311183,envI:.4,dirtRoads:!0,mats:{road:{tex:"dirt",color:13215612,tile:3},sidewalk:{tex:"grass",color:13167272,tile:3},plaza:{tex:"grass",color:13692592,tile:3}}}),winter:xi("winter",{water:7317724,fog:15134970,base:"snow",sun:1.15,hemi:.95,sky:15923455,ground:12110040,envI:.55,mats:{road:{tex:"asphalt",color:11581124,tile:6},sidewalk:{tex:"snow",color:16054527,tile:3},plaza:{tex:"snow",color:16777215,tile:3},grass:{tex:"snow",color:16777215,tile:3}}}),desert:xi("desert",{water:3121096,fog:15983296,base:"sand",sun:1.5,hemi:.75,sky:16774108,ground:13148272,envI:.45,dirtRoads:!0,mats:{road:{tex:"dirt",color:14203016,tile:3},sidewalk:{tex:"sand",color:15784104,tile:4},plaza:{tex:"sand",color:16773328,tile:4}}}),candy:xi("candy",{water:16752589,fog:16769264,base:"candyPink",sun:1.3,hemi:.95,sky:16773370,ground:16756944,envI:.5,mats:{road:{tex:"asphalt",color:10842208,tile:6},sidewalk:{tex:"sidewalk",color:16766698,tile:2},plaza:{tex:"sidewalk",color:16771828,tile:3}}}),neon:xi("neon",{water:1053752,fog:1709632,base:"plaza",sun:.35,hemi:.45,sky:6970623,ground:2103352,envI:.25,night:!0,mats:{road:{tex:"asphalt",color:5592426,tile:6},sidewalk:{tex:"sidewalk",color:9078448,tile:2},plaza:{tex:"sidewalk",color:8025760,tile:3},line:{color:16767050,flat:!0,glow:!0},grass:{tex:"grass",color:4880986,tile:3}}}),mars:xi("mars",{water:2756632,fog:14193002,base:"marsGround",sun:1.3,hemi:.7,sky:16765104,ground:9060384,envI:.35,dirtRoads:!0,mats:{road:{tex:"concrete",color:11037266,tile:3},sidewalk:{tex:"dirt",color:14191202,tile:3},plaza:{tex:"concrete",color:13672592,tile:2}}})};function Yd(r){return qd[r]??qd.downtown}var Jv=["Bubba","Kira","Zed","Nova","Milo","Rex","Luna","Taz","Pixie","Gobbo","Jinx","Moxie","Ziggy","Rocco","Yuki","Dash","Chomp","Vex","Olly","Sumo","Kai","Bolt","Mako","Puck"],jv=[16726862,16761370,8119098,11554303,16742938,1758916,16732088,9268835,45311],Qv=["downtown","beach","farm","winter","desert","candy","neon","mars"],_i=class r{static INFINITY_CAP=12;constructor(t,e={}){this.spec=t,this.o=e,this.attract=!!e.attract,this.autopilot=!!e.autopilot,this.rnd=new An((t.seed??1)*97+5),this.events=[],this.holes=[],this.pickups=[],this.texts=[],this.targets=new Set,this.targetNeed={},this.targetGot={},this.kindDef={},this.time=0,this.countdown=this.attract?0:2.6,this.over=!1,this.paused=!1,this.awaitingRevive=!1,this.revived=!1,this.result=null,this.jx=0,this.jy=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.score=0,this.coins=0,this.bonusCoins=0,this.stats={objects:0,cars:0,buildings:0,people:0,sizeUps:0,holes:0},this.speedTimer=0,this.magnetTimer=0,this.speedUsed=!1,this.magnetUsed=!1,this.shake=0,this._pickupTimer=8,this._cleanup=0,this._lastTick=99,this._refill=5,this.playerEatenValue=0,this.maxLevel=1,this.disturbed=new Set,this.gone=[],this._init()}_init(){var h;let t=this.spec,e=this.o.upgrades??{},n=this.o.boosters??{},i=Yd(Qv[t.world]??"downtown");this.theme=i,this.world=new ca(i,t.blocks??5,t.seed??1,this.o.lib,{landmark:!0}).build(),this.world.holes=this.holes,this.world.frameNo=0,this.timeLeft=(t.time||0)+(e.time??0)*5,this.timed=!["endless","attract","infinity"].includes(t.mode),this.infinite=t.mode==="infinity",this._respawnQ=[],this._growing=[];let s=this._spawnPoint(),o=new _n({name:"You",skin:this.o.skin??"classic",isPlayer:!this.attract,x:s[0],y:s[1]}),a=1+(e.size??0)+(n.size?2:0);o.level=a,o.xp=_n.xpForLevel(a),o.r=o.targetR,o.speedFactor=1+(e.speed??0)*.04,o.gravity=1+(e.gravity??0)*.06,o.eatSpeed=1+(e.eat??0)*.08,this.attract&&(o.skill=.9,o.aggression=.2),this.player=o,this.holes.push(o),this.maxLevel=o.level;let c=[...Jv].sort(()=>this.rnd.next()-.5),l=[...jv].sort(()=>this.rnd.next()-.5);for(let u=0;u<(t.bots??0);u++){let d=this._spawnPoint(o),f=new _n({name:c[u%c.length],skin:{rim:l[u%l.length],style:"plain"},x:d[0],y:d[1]});if(f.skill=Pe((t.botSkill??.5)+(this.rnd.next()-.5)*.2,.2,1),f.aggression=.3+this.rnd.next()*.5*(t.botSkill??.5)+.2,f.speedFactor=.8+.25*f.skill,(t.mode==="devour"||t.mode==="hunt")&&(f.aggression*=.3),["royale","arena","endless","infinity"].includes(t.mode)||this.attract){let p=1+this.rnd.int(2);f.level=p,f.xp=_n.xpForLevel(p)}f.r=f.targetR,this.holes.push(f)}if(t.mode==="boss"){let u=this._spawnPoint(o,90),d=new _n({name:"BOSS",skin:{rim:10239487,style:"monster"},isBoss:!0,x:u[0],y:u[1]});d.level=t.bossLevel,d.xp=_n.xpForLevel(t.bossLevel),d.r=d.targetR,d.skill=.8,d.aggression=1,d.speedFactor=.62,this.boss=d,this.holes.push(d)}t.mode==="hunt"&&this._setupHunt();for(let u of[...this.world.statics,...this.world.movers])this.kindDef[u.kind]||(this.kindDef[u.kind]=u.def);this._personDef=(h=this.world.movers.find(u=>u.kind==="person"))==null?void 0:h.def,this.camX=o.x,this.camY=o.y,this.camDist=r.camDistFor(o.r)}static camDistFor(t){return 8+t*16}_spawnPoint(t,e=50){let n=this.world.roads;for(let i=0;i<80;i++){let s=this.rnd.int(n.n),o=this.rnd.int(n.n-1),a=n.line(o)+n.roadW/2+4+this.rnd.next()*(n.pitch-n.roadW-8),c=this.rnd.bool(),l=c?a:n.line(s),h=c?n.line(s):a;if(!(t&&(l-t.x)**2+(h-t.y)**2<e*e)&&!this.holes.some(u=>(l-u.x)**2+(h-u.y)**2<400))return[l,h]}return[this.world.size/2,this.world.size/2]}_setupHunt(){var c;let t={};for(let l of[...this.world.statics,...this.world.movers])["landmark","person","lamp","crop","fence","line"].includes(l.kind)||(t[c=l.kind]??(t[c]=[])).push(l);let e=Object.keys(t).sort(()=>new An(this.spec.seed).next()-.5),n=new An(this.spec.seed+3);e.sort(()=>n.next()-.5);let i=null,s=null;for(let l of e){let h=t[l],u=h[0].radius;!i&&u<2.6&&u>.6&&h.length>=8&&(i=l),!s&&(this.spec.huntBig?u>5.5:u>=2.6&&u<=5.5)&&h.length>=4&&(s=l)}i??(i=e.find(l=>t[l].length>=6)??e[0]),s??(s=e.find(l=>l!==i&&t[l].length>=3)??e[e.length-1]);let o=Pe(Math.min(t[i].length-2,5+(this.spec.world>>1)),1,12),a=Pe(Math.min(t[s].length-1,this.spec.huntBig?2+(this.spec.world>>2):3),1,6);this.targetNeed={[i]:o,[s]:a},this.targetGot={[i]:0,[s]:0};for(let l of[...t[i],...t[s]])l.target=!0,this.targets.add(l)}emit(t,e={}){this.events.push({type:t,...e})}update(t){if(this.over||this.paused||this.awaitingRevive)return;if(t=Math.min(t,1/20),this.world.frameNo++,this.shake=Math.max(0,this.shake-t*2.5),this.countdown>0){let n=Math.ceil(this.countdown);this.countdown-=t,Math.ceil(this.countdown)!==n&&this.countdown>0&&this.emit("sfx",{name:"tick"}),this.countdown<=0&&this.emit("sfx",{name:"go"}),this._camera(t),this._movers(t);return}this.time+=t,!this.attract&&this.timed&&(this.timeLeft-=t,this.timeLeft<=10&&this.timeLeft>0&&Math.ceil(this.timeLeft)!==Math.ceil(this._lastTick)&&this.emit("sfx",{name:"tick"}),this._lastTick=this.timeLeft),this.speedTimer=Math.max(0,this.speedTimer-t),this.magnetTimer=Math.max(0,this.magnetTimer-t);let e=this.player;if(e.speedBoost=this.speedTimer,e.magnet=this.magnetTimer,this.comboTimer-=t,this.comboTimer<=0&&this.combo>0&&(this.combo=0),e.alive)if(this.attract||this.autopilot)this._bot(e,t);else{let n=Math.hypot(this.jx,this.jy),i=e.speed*Math.min(1,n),s=n>.02?this.jx/n*i:0,o=n>.02?this.jy/n*i:0,a=Math.min(1,t*10);e.vx+=(s-e.vx)*a,e.vy+=(o-e.vy)*a}for(let n of this.holes){if(!n.alive){n.respawn>0&&(n.respawn-=t,n.respawn<=0&&this._respawn(n));continue}!n.isPlayer&&n!==e&&this._bot(n,t),n.x=Pe(n.x+n.vx*t,n.r*.6,this.world.size-n.r*.6),n.y=Pe(n.y+n.vy*t,n.r*.6,this.world.size-n.r*.6),n.r+=(n.targetR-n.r)*Math.min(1,t*3),n.spawnShield=Math.max(0,n.spawnShield-t),n.levelFlash=Math.max(0,n.levelFlash-t*.9)}this._interact(t),this._falling(t),this._holeVsHole(),this._movers(t);for(let n of this.world.animated)n.animPhase+=t,n.dirty=!0;if(this._pickups(t),this._fx(t),this._camera(t),(this.spec.mode==="endless"||this.infinite)&&this._endless(t),this.infinite&&this._infinity(t),this._cleanup-=t,this._cleanup<=0){this._cleanup=.5,this.world.removeDead();for(let n of this.disturbed)(n.state!==0||Math.abs(n.tilt)<.005&&Math.abs(n.wobble)<.005)&&(n.tilt=0,n.wobble=0,n.dirty=!0,this.disturbed.delete(n))}e.level>this.maxLevel&&(this.maxLevel=e.level),this.attract||this._checkEnd()}_camera(t){if(this.fixedCam)return;let e=Math.min(1,t*6);this.camX+=(this.player.x-this.camX)*e,this.camY+=(this.player.y-this.camY)*e,this.camDist+=(r.camDistFor(this.player.r)*(this.camZoom??1)-this.camDist)*Math.min(1,t*2.5)}_movers(t){for(let e of this.world.movers)e.state===0&&e.mover&&e.mover.update(e,t,this.world)}_interact(t){for(let e of this.holes){if(!e.alive)continue;let n=e.gravity??1,i=e.r*n+(e.magnet>0?e.r*1.4:0)+14;this.world.query(e.x-i,e.y-i,e.x+i,e.y+i,s=>{let o=s.x-e.x,a=s.y-e.y,c=Math.hypot(o,a),l=s.radius;if(l<=e.r*.95){if(c<e.r*n-l*.3||e.magnet>0&&c<e.r*2.4&&l<e.r*.6)this._startFall(s,e);else if(c<e.r+l*.55){let u=Pe(1-(c-(e.r-l*.3))/(l*.85+.01),0,1);this._tip(s,e,.15+.45*u,o,a,c)}}else c<e.r+l*.25&&c>.01&&(s.wobble=.05*Math.min(1,e.r/l)*Math.sin(this.time*18+s.x),s.tiltAx=a/c,s.tiltAy=-o/c,s.dirty=!0,this.disturbed.add(s))})}for(let e of this.disturbed)e.state===0&&(e.tilt*=Math.max(0,1-t*3),e.wobble*=Math.max(0,1-t*6),e.dirty=!0)}_tip(t,e,n,i,s,o){o<.01||(t.tilt<n&&(t.tilt+=(n-t.tilt)*.3),t.tiltAx=s/o,t.tiltAy=-i/o,t.dirty=!0,this.disturbed.add(t))}_startFall(t,e){t.ox===void 0&&(t.ox=t.x,t.oy=t.y,t.oyaw=t.yaw),t.state=1,t.hole=e,t.vz=0,t.fallTime=0,t.cell>=0&&this.world.dirtyCells.add(t.cell);let n=t.x-e.x,i=t.y-e.y,s=Math.max(.01,Math.hypot(n,i));t.tiltAx=i/s,t.tiltAy=-n/s,s<.05&&(t.tiltAx=1,t.tiltAy=0),t.spin=(this.rnd.next()-.5)*2,this.world.falling.push(t),t.big&&e===this.player&&!this.attract&&(this.emit("collapse",{x:t.x,y:t.y,r:t.radius,h:t.height}),this.shake=Math.min(1,this.shake+.25+t.radius/25))}_falling(t){let e=this.world.falling;for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.state!==1){e.splice(n,1);continue}let s=i.hole;i.fallTime+=t;let o=s.x-i.x,a=s.y-i.y,c=Math.hypot(o,a),l=c>s.r*.9?7:2.2;if(i.x+=o*Math.min(1,t*l),i.y+=a*Math.min(1,t*l),c<s.r*1.05||i.fallTime>.6){let u=(30+s.r*4)*(s.eatSpeed??1);i.vz-=u*t,i.z+=i.vz*t,i.tilt=Math.min(1.35,i.tilt+t*(2.2+1.5/(i.radius+.5))),i.yaw+=i.spin*t}i.dirty=!0,(i.z<-(i.height+s.r*.9+1)||!s.alive)&&(i.state=2,this.infinite&&!i.mover&&(i.oscale??(i.oscale=i.scale),this._respawnQ.push({t:i,at:this.time+20+this.rnd.next()*20})),this.gone.push(i),e.splice(n,1),s.alive&&this._eaten(i,s))}}_eaten(t,e){var l;let n=t.value,i=e.addXp(e.isBoss?n*.35:n);if(this.infinite&&this._capLevel(e),e.eaten++,e!==this.player||this.attract){t.target&&this.targets.delete(t);return}this.playerEatenValue+=n,this.world.eatenValue+=n,this.combo++,this.comboTimer=1.5,this.combo>this.maxCombo&&(this.maxCombo=this.combo);let s=1+Math.min(this.combo,30)*.05*(this.spec.mode==="timeattack"?2:1),o=Math.round(n*10*s);this.score+=o;let a=1+(((l=this.o.upgrades)==null?void 0:l.coin)??0)*.1;if(n>=10||this.rnd.next()<.05){let h=Math.max(1,Math.round(n/12*a));this.coins+=h}this.stats.objects++,t.kind==="person"&&this.stats.people++,["car","taxi","police","truck","bus","icecream","tractor"].includes(t.kind)&&this.stats.cars++,t.big&&this.stats.buildings++;let c=n>=20;if(this.texts.push({x:e.x+(this.rnd.next()-.5)*e.r,y:e.y,z:e.r*.6,text:`+${o}`,color:c?"#FFE14D":"#FFFFFF",big:c,life:0}),this.emit("eat",{v:n,big:t.big,kind:t.kind,x:t.x,y:t.y,r:t.radius}),this.emit("sfx",{name:n>=40?"big":n>=5?"gulp":"pop"}),n>=5&&this.emit("haptic",{strong:n>=40}),i&&(this.stats.sizeUps++,this.emit("levelUp",{level:e.level}),this.emit("sfx",{name:"levelup"}),this.emit("haptic",{strong:!0})),(this.combo===5||this.combo===10||this.combo===20||this.combo===40)&&this.emit("combo",{n:this.combo}),t.target){let h=t.kind;h in this.targetNeed&&(this.targetGot[h]??0)<this.targetNeed[h]&&(this.targetGot[h]=(this.targetGot[h]??0)+1,this.emit("sfx",{name:"pickup"})),this.targets.delete(t)}}_holeVsHole(){for(let t of this.holes)if(t.alive)for(let e of this.holes){if(t===e||!e.alive||e.spawnShield>0||t.r<=e.r*1.12)continue;let n=t.r-e.r*.35;(t.x-e.x)**2+(t.y-e.y)**2<n*n&&this._holeEats(t,e)}}_holeEats(t,e){if(this.infinite&&e===this.player)return;e.alive=!1,t.kills++;let n=e.xp*.5+15,i=t.addXp(t.isBoss?n*.5:n);if(this.infinite&&this._capLevel(t),t===this.player&&!this.attract&&(this.stats.holes++,this.score+=Math.round(n*20),this.texts.push({x:t.x,y:t.y,z:t.r,text:"GULP!",color:"#FF6E6E",big:!0,life:0}),this.emit("sfx",{name:"eathole"}),this.emit("haptic",{strong:!0}),this.shake=Math.min(1,this.shake+.6),i&&this.emit("levelUp",{level:t.level})),e===this.player){if(this.attract){e.respawn=1;return}if(this.emit("sfx",{name:"lose"}),this.emit("haptic",{strong:!0}),this.spec.mode==="arena"){e.respawn=2;return}this.awaitingRevive=!0,this.emit("playerEaten",{});return}e.isBoss||this.spec.mode!=="royale"&&(e.respawn=3)}_respawn(t){let e=this._spawnPoint(this.player,t===this.player?0:45);t.x=e[0],t.y=e[1],t.vx=t.vy=0,t.level=this.spec.mode==="endless"&&t!==this.player?Math.max(1,Math.floor(this.time/40)+1):1,t.xp=_n.xpForLevel(t.level),t.r=t.targetR,t.alive=!0,t.spawnShield=2.5}revive(){this.awaitingRevive=!1,this.revived=!0;let t=this.player;t.alive=!0;let e=this.holes.find(i=>i!==t&&i.alive)??t,n=this._spawnPoint(e,40);t.x=n[0],t.y=n[1],t.vx=t.vy=0,t.spawnShield=3,this.camX=t.x,this.camY=t.y}giveUp(){if(this.awaitingRevive=!1,this.spec.mode==="battle"){this._respawn(this.player);return}this._finish(!1)}_bot(t,e){t.think-=e,t.think<=0&&(t.think=.3+this.rnd.next()*.25+(1-t.skill)*.3,this._decide(t));let n=t.tx-t.x,i=t.ty-t.y,s=Math.hypot(n,i);s<1&&(t.think=0,n=0,i=0);let o=t.speed*(.82+.18*t.skill),a=s>.01?n/s*o:0,c=s>.01?i/s*o:0,l=Math.min(1,e*(2.5+3*t.skill));t.vx+=(a-t.vx)*l,t.vy+=(c-t.vy)*l}_decide(t){let e=null,n=1e9,i=null,s=1e9,o=this.world.size;for(let d of this.holes){if(d===t||!d.alive)continue;let f=Math.hypot(d.x-t.x,d.y-t.y);d.r>t.r*1.12&&f<d.r+10+t.r*2.5&&f<n&&(e=d,n=f),t.r>d.r*1.18&&d.spawnShield<=0&&f<22+t.r*4&&f<s&&(i=d,s=f)}if(e&&this.rnd.next()<.55+.45*t.skill){let d=t.x-e.x,f=t.y-e.y,p=Math.max(.01,n),x=t.x+d/p*40,g=t.y+f/p*40;(x<10||x>o-10)&&(x=t.x-f/p*40),(g<10||g>o-10)&&(g=t.y+d/p*40),t.tx=Pe(x,5,o-5),t.ty=Pe(g,5,o-5);return}if(i===this.player&&(this.spec.mode==="devour"||this.spec.mode==="hunt")&&s>t.r*1.6&&(i=null),t===this.player&&this.boss&&this.boss.alive&&t.r>this.boss.r*1.15){t.tx=this.boss.x,t.ty=this.boss.y;return}let a=t.isBoss?1:t.aggression;if(i&&this.rnd.next()<a){t.tx=i.x+i.vx*.4,t.ty=i.y+i.vy*.4;return}if(t.isBoss&&this.time>12&&this.player.alive&&this.player.r<t.r*.85){let d=30+t.r*2.5;if((this.player.x-t.x)**2+(this.player.y-t.y)**2<d*d&&this.rnd.next()<.5){t.tx=this.player.x,t.ty=this.player.y;return}}let c=14+t.r*5,l=null,h=0,u=1-t.skill;this.world.query(t.x-c,t.y-c,t.x+c,t.y+c,d=>{if(d.radius>t.r*.95)return;let f=Math.hypot(d.x-t.x,d.y-t.y),p=d.value/(f+6)*(1+this.rnd.next()*u);d.target&&this.spec.mode==="hunt"&&(p*=.6),p>h&&(h=p,l=d)}),l?(t.tx=l.x,t.ty=l.y):(t.tx=Pe(t.x+(this.rnd.next()-.5)*80,10,o-10),t.ty=Pe(t.y+(this.rnd.next()-.5)*80,10,o-10))}_pickups(t){if(!this.attract){if(this._pickupTimer-=t,this._pickupTimer<=0&&this.pickups.filter(e=>!e.taken).length<3){this._pickupTimer=9+this.rnd.next()*6;let e=this.rnd.next()*Math.PI*2,n=16+this.player.r*3+this.rnd.next()*20,i=Pe(this.player.x+Math.cos(e)*n,8,this.world.size-8),s=Pe(this.player.y+Math.sin(e)*n,8,this.world.size-8),o=this.rnd.next(),a=this.timed?o<.4?0:o<.65?1:o<.85?2:3:o<.5?1:o<.8?2:3;this.pickups.push({type:a,x:i,y:s,t:0,taken:!1,id:Math.random()})}for(let e of this.pickups)if(!e.taken){e.t+=t;for(let n of this.holes)if(n.alive&&(e.x-n.x)**2+(e.y-n.y)**2<n.r*n.r){e.taken=!0,n===this.player&&this._applyPickup(e.type);break}}this.pickups=this.pickups.filter(e=>!e.taken&&e.t<30)}}_applyPickup(t){this.emit("sfx",{name:"pickup"});let e=this.player,n={0:["+8s","#4FC3F7"],1:["SPEED!","#FFEA00"],2:["MAGNET!","#FF5252"],3:["+15","#FFC107"]}[t];t===0&&(this.timeLeft+=8),t===1&&(this.speedTimer=Math.max(this.speedTimer,6)),t===2&&(this.magnetTimer=Math.max(this.magnetTimer,6)),t===3&&(this.coins+=15),this.texts.push({x:e.x,y:e.y,z:e.r,text:n[0],color:n[1],big:!0,life:0})}useSpeed(){var t;!((t=this.o.boosters)!=null&&t.speed)||this.speedUsed||(this.speedUsed=!0,this.speedTimer=12,this.emit("sfx",{name:"pickup"}))}useMagnet(){var t;!((t=this.o.boosters)!=null&&t.magnet)||this.magnetUsed||(this.magnetUsed=!0,this.magnetTimer=10,this.emit("sfx",{name:"pickup"}))}_fx(t){for(let e of this.texts)e.life+=t*.9,e.z+=t*(2+this.player.r*.6);this.texts=this.texts.filter(e=>e.life<1)}_endless(t){if(this._refill-=t,this._refill>0)return;this._refill=4;let e=this.world,n=e.roads;if(e.movers.filter(s=>s.kind==="person").length<120&&this._personDef)for(let s=0;s<6;s++){let o=this.rnd.int(n.n-1),a=this.rnd.int(n.n-1),c=n.line(o)+6,l=n.line(a)+6,h=new Wi(c-.8,l-.8,c+34.8,l+34.8,this.rnd.next()*100,1,1.3),u=h.at(h.s),d=new Gi(this._personDef,u[0],u[1],0,1,2,"person");d.mover=h,e.movers.push(d),e.totalValue+=2,this.emit("spawn",{thing:d})}}_capLevel(t){let e=t===this.player?r.INFINITY_CAP:r.INFINITY_CAP-3;t.level>e&&(t.level=e,t.xp=Math.min(t.xp,_n.xpForLevel(e+1)-1))}_infinity(t){for(let n=this._growing.length-1;n>=0;n--){let i=this._growing[n];i.growT+=t*1.6;let s=Math.min(1,i.growT);i.scale=i.oscale*(s<1?Math.max(.02,1+.18*Math.sin(s*Math.PI)-(1-s)*(1-s)):1),i.dirty=!0,this.emit("reshow",{thing:i}),(s>=1||i.state!==0)&&(i.state===0&&(i.scale=i.oscale),this._growing.splice(n,1))}if(!this._respawnQ.length)return;let e=3;for(let n=this._respawnQ.length-1;n>=0&&e>0;n--){let i=this._respawnQ[n],s=i.t;if(this.time<i.at)continue;let o=s.ox??s.x,a=s.oy??s.y,c=s.def.radius*(s.oscale??s.scale);if(this.holes.some(l=>l.alive&&(l.x-o)**2+(l.y-a)**2<(l.r*1.6+c+6)**2)){i.at=this.time+3;continue}s.oscale??(s.oscale=s.scale),Object.assign(s,{x:o,y:a,yaw:s.oyaw??s.yaw,z:0,vz:0,tilt:0,wobble:0,state:0,hole:null,fallTime:0,spin:0,dirty:!0,scale:.02,growT:0}),this.world._insert(s),this._growing.push(s),this._respawnQ.splice(n,1),e--}}finishNow(){this.over||this._finish(!0)}get ranking(){return this.holes.filter(t=>!t.isBoss).sort((t,e)=>e.xp-t.xp)}get playerRank(){return this.ranking.indexOf(this.player)+1}get percent(){return this.world.totalValue<=0?0:this.playerEatenValue/this.world.totalValue}get huntDone(){return Object.entries(this.targetNeed).every(([t,e])=>(this.targetGot[t]??0)>=e)}_checkEnd(){let t=this.spec.mode;if(t==="hunt"){if(this.huntDone)return this._finish(!0);for(let[e,n]of Object.entries(this.targetNeed)){let i=0;for(let s of this.targets)s.kind===e&&s.state===0&&i++;if((this.targetGot[e]??0)+i<n)return this._finish(!1)}}if(t==="boss"&&this.boss&&!this.boss.alive)return this._finish(!0);if(t==="royale"&&this.player.alive&&!this.holes.some(e=>e.alive&&e!==this.player))return this._finish(!0);this.timed&&this.timeLeft<=0&&(t==="devour"?this._finish(this.spec.index<0?!0:this.percent>=this.spec.goal):t==="battle"||t==="arena"?this._finish(this.spec.index<0?!0:this.playerRank===1):t==="royale"?this._finish(this.player.alive&&this.playerRank===1):t==="timeattack"?this._finish(!0):this._finish(!1))}_finish(t){var a;if(this.over)return;this.over=!0;let e=0,n=this.spec.mode;if(t){if(n==="devour"){let c=this.percent,l=this.spec.goal;e=l<=0?c>.6?3:c>.4?2:1:c>=l+.15?3:c>=l+.07?2:1}else if(n==="hunt"||n==="boss"){let c=this.timeLeft/this.spec.time;e=c>.35?3:c>.15?2:1}else if(n==="timeattack"||n==="infinity")e=this.score>6e4?3:this.score>3e4?2:1;else{let c=this.ranking,l=c.length>1?c[1].xp:0;e=1+(this.player.xp>l*1.3?1:0)+(this.player.kills>=2?1:0)}this.revived&&(e=Math.max(1,e-1))}let i=1+(((a=this.o.upgrades)==null?void 0:a.coin)??0)*.1,s=t?40+e*20+(this.spec.world??0)*8:8+Math.round(this.percent*60),o=Math.round((s+this.coins+this.player.kills*10)*i);this.result={win:t,stars:e,coins:o,percent:this.percent,rank:this.playerRank,kills:this.player.kills,eaten:this.player.eaten,size:this.maxLevel,score:this.score,maxCombo:this.maxCombo,stats:this.stats,mode:n,time:Math.round(this.time)},this.emit("sfx",{name:t?"win":"lose"}),this.emit("over",{result:this.result})}};var Rh=["downtown","beach","farm","winter","desert","candy","neon","mars"];var ty=["devour","battle","hunt","devour","boss","royale","hunt","devour","battle","boss"];function Ch(r){let t=Rh.length*10,e=r-1,n=Math.floor(e/t),i=Math.floor(e/10)%Rh.length,s=e%10,o=ty[s],a=(i*10+s)/(t-1)+n*.25,c=Math.min(1,Math.max(.3,.32+a*.62)),l=i===0&&s<4?4:5,h=r*31,u={world:i,index:s,number:r,mode:o,botSkill:c,blocks:l,seed:h};switch(o){case"devour":{let d={downtown:1.4,beach:1.75,farm:1.15,desert:1.35,candy:1.1,neon:.95,mars:.75,winter:.9}[Rh[i]]??1,p=Math.min(.6,Math.max(.15,((l===4?.24:.17)+a*.14+(s>=7?.03:0))*d));return{...u,time:100,goal:p,bots:i>=2?2:0}}case"battle":return{...u,time:110,bots:5+(i>=4?1:0)};case"hunt":return{...u,time:s>=6?110:95,bots:2+(i>=3?1:0),huntBig:s>=6};case"boss":return{...u,time:120,bots:1,blocks:5,bossLevel:(s>=9?8:7)+Math.floor(i/3)+n};case"royale":return{...u,time:120,bots:6,blocks:5};default:return{...u,time:110,bots:5}}}function $d(r,t,e){let n={world:r,index:-1,number:0,blocks:5,seed:e};switch(t){case 1:return{...n,mode:"devour",time:120,goal:0,bots:0,botSkill:.6};case 2:return{...n,mode:"royale",time:150,bots:8,botSkill:.7};case 3:return{...n,mode:"endless",time:0,bots:5,botSkill:.6};case 4:return{...n,mode:"timeattack",time:90,bots:0,botSkill:.6};case 5:return{...n,mode:"infinity",time:0,bots:3,botSkill:.5};default:return{...n,mode:"arena",time:120,bots:7,botSkill:.65}}}var cn={city:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M15 11V5l-3-3-3 3v2H3v14h18V11h-6zm-8 8H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm6 12h-2v-2h2v2zm0-4h-2v-2h2v2z"/></svg>',flag:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z"/></svg>',check:'<svg viewBox="0 0 24 24"><path fill="#7CFF6B" d="M12 2a10 10 0 100 20 10 10 0 000-20zm-2 15l-5-5 1.4-1.4L10 14.2l7.6-7.6L19 8l-9 9z"/></svg>',trophy:'<svg viewBox="0 0 24 24"><path fill="#FFC21A" d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.6 1.9 4.7 4.4 5a5 5 0 003.6 2.9V19H7v2h10v-2h-4v-3.1a5 5 0 003.6-2.9c2.5-.3 4.4-2.4 4.4-5V7c0-1.1-.9-2-2-2zM5 8V7h2v3.8C5.8 10.4 5 9.3 5 8zm14 0c0 1.3-.8 2.4-2 2.8V7h2v1z"/></svg>',people:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M16 11a3 3 0 100-6 3 3 0 000 6zm-8 0a3 3 0 100-6 3 3 0 000 6zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.6 0-1 .1 1.2.8 2 2 2 3.4V19h6v-2.5c0-2.3-4.7-3.5-7-3.5z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',bolt:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>',magnet:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M3 7v6a9 9 0 0018 0V7h-5v6a4 4 0 01-8 0V7H3zm0-5h5v4H3V2zm13 0h5v4h-5V2z"/></svg>',warn:'<svg viewBox="0 0 24 24"><path fill="#FF6E6E" d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',eat:'<svg viewBox="0 0 24 24"><path fill="#7CFF6B" d="M11 9H9V2H7v7H5V2H3v7c0 2.1 1.7 3.8 3.8 4V22h2.5v-9C11.3 12.8 13 11.1 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.8 0-5 2.2-5 4z"/></svg>',coin:'<span class="coin"></span>',hand:'<svg viewBox="0 0 24 24"><path fill="#fff" stroke="#0B1B36" stroke-width="1.2" d="M9 11.2V6.5a1.5 1.5 0 013 0v4.5l.1-1.8a1.5 1.5 0 013 .2v1.6l.1-.9a1.5 1.5 0 013 .3v1.2a1.5 1.5 0 013 .3V17a6 6 0 01-6 6h-1.3a6 6 0 01-4.6-2.1L4.5 15.6a1.5 1.5 0 012.2-2l2.3 2V11.2z"/></svg>'},ey='<svg viewBox="0 0 30 30"><path d="M6 6 L27 16 L6 26 Z" fill="#0B1B36"/><path d="M4 4 L25 14 L4 24 Z" fill="currentColor" stroke="#0B1B36" stroke-width="2.5" stroke-linejoin="round"/></svg>',ny=r=>{let t=Math.max(0,Math.ceil(r));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ih=r=>"#"+(r&16777215).toString(16).padStart(6,"0"),ge=(r,t,e)=>{let n=r._css??(r._css={});n[t]!==e&&(n[t]=e,r.style[t]=e)},Sr=(r,t)=>{r._txt!==t&&(r._txt=t,r.textContent=t)},Zd=(r,t)=>{r._html!==t&&(r._html=t,r.innerHTML=t)},la=class{constructor(t,e,n){this.root=t,this.view=e,this.post=n,t.innerHTML=`
      <div id="top">
        <div id="timer"><canvas width="132" height="132"></canvas><span class="t"></span></div>
        <div id="goal"></div>
        <div id="pause" class="rbtn">${cn.pause}</div>
      </div>
      <div id="coins">${cn.coin}<span class="n">0</span></div>
      <div id="score"><span class="n">0</span></div>
      <div id="combo"></div>
      <div id="count"></div>
      <div id="hint">${cn.hand}</div>
      <div id="layer"></div>
      <div id="joy"><div class="knob"></div></div>
      <div id="boost"></div>`,this.el=i=>t.querySelector("#"+i),this.timerCv=t.querySelector("#timer canvas").getContext("2d"),this.$={timer:this.el("timer"),timerT:t.querySelector("#timer .t"),score:this.el("score"),scoreN:t.querySelector("#score .n"),coinsN:t.querySelector("#coins .n"),combo:this.el("combo"),count:this.el("count")},this.layer=this.el("layer"),this.pool={pop:[],label:[],arrow:[]},this.used={pop:0,label:0,arrow:0},this.el("pause").addEventListener("pointerdown",i=>{i.stopPropagation(),this.post({type:"pauseRequest"})}),this._joy(),this.visible(!1),this._p={x:0,y:0,behind:!1}}visible(t){this.root.style.display=t?"block":"none",this.shown=t}setup(t,e={}){var s,o;this.s=t,this._infDrawn=!1,this._coinsShown=-1,this._scoreShown=-1,this._timerKey="",ge(this.$.timerT,"fontSize",""),this.hintOn=!!e.tutorial,this.el("hint").style.display=this.hintOn?"block":"none";let n=this.el("boost");n.innerHTML="";let i=(a,c,l)=>{let h=document.createElement("div");return h.className="rbtn big "+a,h.innerHTML=c+"<i></i>",h.addEventListener("pointerdown",u=>{u.stopPropagation(),l()}),n.appendChild(h),h};this.bSpeed=(s=t.o.boosters)!=null&&s.speed?i("speed",cn.bolt,()=>t.useSpeed()):null,this.bMagnet=(o=t.o.boosters)!=null&&o.magnet?i("magnet",cn.magnet,()=>t.useMagnet()):null,this._goalKey="",this.visible(!0)}_joy(){let t=this.el("joy"),e=t.querySelector(".knob"),n=null,i=0,s=0,o=62;this.sensitivity=1;let a=this.root.parentElement;a.addEventListener("pointerdown",l=>{!this.s||n!==null||(n=l.pointerId,i=l.clientX,s=l.clientY,t.style.display="block",t.style.left=i-66+"px",t.style.top=s-66+"px",e.style.transform="translate(0px,0px)",this.hintOn&&(this.hintOn=!1,this.el("hint").style.display="none"))}),a.addEventListener("pointermove",l=>{if(l.pointerId!==n||!this.s)return;let h=l.clientX-i,u=l.clientY-s,d=Math.hypot(h,u),f=o/this.sensitivity;d>f&&(i=l.clientX-h/d*f,s=l.clientY-u/d*f,h=l.clientX-i,u=l.clientY-s,t.style.left=i-66+"px",t.style.top=s-66+"px");let p=h/f*o,x=u/f*o;e.style.transform=`translate(${p}px,${x}px)`,this.s.jx=h/f,this.s.jy=-u/f});let c=l=>{l.pointerId===n&&(n=null,t.style.display="none",this.s&&(this.s.jx=0,this.s.jy=0))};a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c)}_get(t,e){let n=this.pool[t],i=n[this.used[t]];return i||(i=document.createElement("div"),i.className=e,this.layer.appendChild(i),n.push(i)),this.used[t]++,ge(i,"display","block"),i}update(){var d;let t=this.s;if(!t||!this.shown)return;for(let f in this.used)this.used[f]=0;let e=(t.spec.time||0)+(((d=t.o.upgrades)==null?void 0:d.time)??0)*5,n=t.timed;if(ge(this.$.timer,"display",n||t.infinite?"block":"none"),!n&&t.infinite&&!this._infDrawn){this._infDrawn=!0;let f=this.timerCv;f.clearRect(0,0,132,132),f.fillStyle="#0B1B36",f.beginPath(),f.arc(66,66,64,0,7),f.fill(),f.fillStyle="#2F7BFF",f.beginPath(),f.arc(66,66,52,0,7),f.fill(),f.strokeStyle="#29D8FF",f.lineWidth=13,f.beginPath(),f.arc(66,66,57,0,7),f.stroke(),Sr(this.$.timerT,"\u221E"),ge(this.$.timerT,"fontSize","34px")}if(n){let f=this.timerCv,p=Math.max(0,Math.min(1,t.timeLeft/e)),x=t.timeLeft<=10,g=Math.round(p*240)+(x?"l":"");g!==this._timerKey&&(this._timerKey=g,f.clearRect(0,0,132,132),f.fillStyle="#0B1B36",f.beginPath(),f.arc(66,66,64,0,7),f.fill(),f.fillStyle="#3D8BFF",f.beginPath(),f.arc(66,66,52,0,7),f.fill(),f.strokeStyle=x?"#FF3B4E":"#FFC21A",f.lineWidth=13,f.lineCap="round",f.beginPath(),f.arc(66,66,57,-Math.PI/2,-Math.PI/2+Math.PI*2*p),f.stroke()),Sr(this.$.timerT,ny(t.timeLeft)),ge(this.$.timer,"transform",x?`scale(${(1+.08*Math.sin(t.time*10)).toFixed(3)})`:"")}let i=!["timeattack","infinity","endless"].includes(t.spec.mode);ge(this.$.score,"display",i?"block":"none"),i&&t.score!==this._scoreShown&&(this._scoreShown=t.score,this.$.scoreN.textContent=t.score.toLocaleString()),t.coins!==this._coinsShown&&(this._coinsShown=t.coins,this.$.coinsN.textContent=t.coins),this._goal();let s=this.$.combo;t.combo>=3?(ge(s,"display","block"),Sr(s,`x${t.combo} COMBO`),ge(s,"transform",`translateX(-50%) scale(${1+Math.min(.4,t.combo*.01)+(t.comboTimer>1.35?.15:0)})`)):ge(s,"display","none");let o=this.$.count;if(t.countdown>0){let f=Math.ceil(t.countdown),p=t.countdown-Math.floor(t.countdown);ge(o,"display","block"),Sr(o,f>2?"":f>=1?String(f):"GO!"),ge(o,"transform",`translate(-50%,-50%) scale(${(.7+.6*p).toFixed(3)})`)}else ge(o,"display","none");let a=(f,p,x,g)=>{f&&(ge(f,"opacity",p&&x<=0?"0.35":"1"),ge(f._i??(f._i=f.querySelector("i")),"background",x>0?`conic-gradient(rgba(255,255,255,.85) ${Math.round(x/g*90)*4}deg, transparent 0)`:"none"))};a(this.bSpeed,t.speedUsed,t.speedTimer,12),a(this.bMagnet,t.magnetUsed,t.magnetTimer,10);let c=this.view,l=this._p,h=c.cssW,u=c.cssH;for(let f of t.holes){if(!f.alive)continue;if(f===t.player){if(c.project(f.x,f.y-f.r*1.25,0,l),l.behind)continue;let x=this._get("label","size");x.className!=="size"&&(x.className="size"),Zd(x,`<div class="bar"><b style="width:${Math.round(f.levelProgress*100)}%"></b></div><span>Size ${f.level}</span>${f.levelFlash>.4?"<em>SIZE UP!</em>":""}`),ge(x,"transform",`translate(${l.x.toFixed(1)}px,${(l.y+6).toFixed(1)}px) translateX(-50%)`);continue}if(c.project(f.x,f.y+f.r*1.15,0,l),!l.behind&&l.x>-40&&l.x<h+40&&l.y>60&&l.y<u+40){let x=this._get("label","name"),g=Ih(typeof f.skin=="object"?f.skin.rim:16777215);x.className!=="name"&&(x.className="name"),Zd(x,`<i style="background:${g}">${f.level}</i><span style="color:${g}">${f.name}</span>`),ge(x,"transform",`translate(${l.x.toFixed(1)}px,${(l.y-34).toFixed(1)}px) translateX(-50%)`)}else this._arrow(f.x,f.y,Ih(f.skin.rim??16777215),f.isBoss?1.6:1)}if(t.spec.mode==="hunt"){let f=null,p=1e18;for(let x of t.targets){if(x.state!==0||(t.targetGot[x.kind]??0)>=(t.targetNeed[x.kind]??0))continue;let g=(x.x-t.player.x)**2+(x.y-t.player.y)**2;g<p&&(p=g,f=x)}f&&this._arrow(f.x,f.y,"#FFD600",1.3)}for(let f of t.texts.length>3?t.texts.slice(-3):t.texts){if(c.project(f.x,f.y,f.z,l),l.behind)continue;let p=this._get("pop","pop");Sr(p,f.text),ge(p,"color",f.color),ge(p,"fontSize",f.big?"30px":"20px"),ge(p,"opacity",Math.max(0,1-f.life).toFixed(2)),ge(p,"transform",`translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px) translate(-50%,-50%)`)}for(let f in this.pool)for(let p=this.used[f];p<this.pool[f].length;p++)ge(this.pool[f][p],"display","none")}_arrow(t,e,n,i){if(this.used.arrow>=4&&i<1.5)return;let s=this.view.project(t,e,0,this._p),o=this.view.cssW,a=this.view.cssH,c=s.x,l=s.y;s.behind&&(c=o-c,l=a*2);let h=30;if(c>h&&c<o-h&&l>150&&l<a-h)return;let u=o/2,d=a/2,f=c-u,p=l-d,x=175,g=a-h-20,m=p<0?(d-x)/-p:(g-d)/Math.max(p,.001),_=Math.min((o/2-h)/Math.abs(f||.001),m),y=this._get("arrow","arrow");y.firstChild||(y.innerHTML=ey),ge(y,"color",n),ge(y,"transform",`translate(${(u+f*_).toFixed(1)}px,${(d+p*_).toFixed(1)}px) rotate(${Math.atan2(p,f).toFixed(3)}rad) scale(${i})`)}_goal(){let t=this.s,e=this.el("goal"),n=t.spec.mode,i="";if(n==="devour"){let s=t.spec.goal,o=t.percent,a=s>0?Math.min(1,o/s):Math.min(1,o);i=`<div class="pill">${cn.city}<div class="bar wide"><b class="${a>=1?"ok":""}" style="width:${Math.round(a*100)}%"></b><span>${Math.round(o*100)}%${s>0?" / "+Math.round(s*100)+"%":""}</span></div>${s>0?a>=1?cn.check:cn.flag:""}</div>`}else if(n==="battle"||n==="arena"||n==="endless"){let s=t.ranking;i=`<div class="pill">${cn.trophy}<span class="big">#${t.playerRank}</span></div><div class="board">${s.slice(0,3).map((o,a)=>`<div><i style="background:${Ih(typeof o.skin=="object"?o.skin.rim:3111935)}"></i><span class="${o===t.player?"me":""}">${a+1}. ${o.name} ${o.level}</span></div>`).join("")}</div>`,n==="endless"&&(i=`<div class="pill"><span class="big">${t.score.toLocaleString()}</span></div>`+i)}else if(n==="timeattack"||n==="infinity")i=`<div class="pill"><span class="big">${t.score.toLocaleString()}</span></div>`;else if(n==="hunt")i=`<div class="pill">${Object.entries(t.targetNeed).map(([s,o])=>{var c;let a=t.targetGot[s]??0;return`<img src="${((c=this.icons)==null?void 0:c[s])??""}"><span class="${a>=o?"okc":""}">${a}/${o}</span>`}).join("")}</div>`;else if(n==="boss"){let s=t.boss,o=s&&t.player.r>s.r*1.12;i=`<div class="pill"><span class="big">${t.player.level}</span>${o?cn.eat:cn.warn}<span class="big boss">${s&&s.alive?s.level:"-"}</span><span class="bl">BOSS</span></div>`}else n==="royale"&&(i=`<div class="pill">${cn.people}<span class="big">${t.holes.filter(s=>s.alive).length}</span></div>`);i!==this._goalKey&&(e.innerHTML=i,this._goalKey=i)}};var Ph=".";function Rn(r){try{window.CIHBridge?window.CIHBridge.postMessage(JSON.stringify(r)):r.type!=="sfx"&&r.type!=="haptic"&&console.log("[bridge]",JSON.stringify(r).slice(0,300))}catch{}}var J={lib:null,view:null,hud:null,session:null,mode:"boot",hidden:!1,last:0,quality:localStorage.getItem("cih_quality")||"auto",autoStep:0,fpsT0:0,fpsN:0,slowWindows:0,fastWindows:0,lastRender:0};window.CIH=J;async function iy(){let r=document.getElementById("c"),t=new Vo;J.lib=t,Rn({type:"loading",p:0});try{await Promise.all([t.load(Ph,s=>Rn({type:"loading",p:Math.round(s*90)})),J.quality==="high"?t.loadTextures(Ph,1024,1024):t.loadTextures(Ph)])}catch(s){Rn({type:"error",msg:String(s)})}let e=J.quality==="auto"?"medium":J.quality;J.view=new Tn(r,t,e),J.quality==="auto"&&J.autoStep>0&&J.view.applyQuality("medium",J.autoStep),J.hud=new la(document.getElementById("hud"),J.view,Rn);let n=()=>{J.view.resize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",n),n(),Lh(0),Rn({type:"ready",models:t.models.size,people:t.people.length}),requestAnimationFrame(Jd);let i=new URLSearchParams(location.search);if(i.get("preview")!=null){Lh(Number(i.get("preview")));let s=J.session;s.player.level=9,s.player.r=s.player.targetR,s.camDist=_i.camDistFor(s.player.r)*.9;for(let o=0;o<90;o++)s.update(1/30);s.fixedCam=!0,s.camX=s.world.size*.5,s.camY=s.world.size*.42,s.camDist=s.world.size*.62,window.PREVIEW_READY=!0}if(i.get("icon")!=null){J.iconMode=!0,ry(Number(i.get("icon")));return}if(i.get("skinshot")){J.iconMode=!0,cihSkinShot(i.get("skinshot"));return}if(i.get("sim")){window.SIM=sy(i.get("sim").split(",").map(Number),Number(i.get("runs")||2));return}if(i.get("level")){let s=Ch(Number(i.get("level")));if(i.get("wx")){let[a,c]=i.get("wx").split(",");s.atm={time:a,weather:c}}ha({spec:s,skin:i.get("skin")||"classic",boosters:{speed:!0,magnet:!0}});let o=Number(i.get("size")||0);if(o){let a=J.session.player;a.level=o,a.xp=0,a.r=a.targetR,J.session.camDist=_i.camDistFor(a.r),J.session.countdown=0}i.get("auto")&&(J.session.autopilot=!0)}i.get("arena")&&ha({spec:$d(Number(i.get("world")||0),Number(i.get("arena")),7),skin:"fire"})}function Lh(r){let t={world:r,index:-1,number:0,mode:"attract",time:0,bots:3,botSkill:.8,blocks:4,seed:7+r},e=new _i(t,{attract:!0,lib:J.lib,skin:"classic"});for(let n of e.holes)n.level=4+Math.floor(Math.random()*3),n.xp=0,n.r=n.targetR;e.player.level=6,e.player.r=e.player.targetR,J.session=e,J.mode="attract",J.view.build(e),J.hud.visible(!1)}function ha(r){let t=r.spec,e=new _i(t,{skin:r.skin||"classic",upgrades:r.upgrades||{},boosters:r.boosters||{},lib:J.lib});if(J.session=e,J.mode="play",J.view.build(e),J.hud.setup(e,{tutorial:!!r.tutorial}),J.hud.sensitivity=r.sensitivity||1,e.camZoom=r.camZoom||J.camZoom||1,t.mode==="hunt"){J.hud.icons={};for(let n of Object.keys(e.targetNeed))J.hud.icons[n]=J.view.iconFor?J.view.iconFor(e.kindDef[n]):""}Rn({type:"started",mode:t.mode})}J.cmd=r=>{typeof r=="string"&&(r=JSON.parse(r));let t=J.session;switch(r.cmd){case"start":ha(r);break;case"attract":Lh(r.world??0);break;case"pause":t&&(t.paused=!0);break;case"resume":t&&(t.paused=!1),J.last=0;break;case"revive":t&&t.revive();break;case"giveUp":t&&t.giveUp();break;case"restart":t&&t.spec&&ha({...r,spec:t.spec,skin:t.o.skin,upgrades:t.o.upgrades,boosters:{}});break;case"hidden":J.hidden=!0;break;case"visible":J.hidden=!1,J.last=0;break;case"speed":t&&t.useSpeed();break;case"magnet":t&&t.useMagnet();break;case"finish":t&&(t.paused=!1,t.finishNow());break;case"settings":r.sensitivity&&(J.hud.sensitivity=r.sensitivity),r.camZoom&&(J.camZoom=r.camZoom,t&&(t.camZoom=r.camZoom)),r.quality&&r.quality!==J.quality&&(localStorage.setItem("cih_quality",r.quality),J.quality=r.quality,J.view.applyQuality(r.quality==="auto"?"medium":r.quality,r.quality==="auto"?J.autoStep:0,J.mode==="play"));break;default:break}};var Kd={};function Jd(r){if(requestAnimationFrame(Jd),J.hidden||!J.view||J.iconMode)return;let t=J.session;if(t&&(t.paused||t.over||t.awaitingRevive)){if(J.frozen)return;J.frozen=!0}else J.frozen=!1;let e=J.last?Math.min(.05,(r-J.last)/1e3):1/60;J.last=r;let n=J.session;if(!n)return;n.update(e);let i=[];for(let s of n.events)switch(s.type){case"collapse":J.view.fx.collapse(s.x,s.y,s.r,s.h,n.player);break;case"over":i.push({type:"over",result:s.result});break;case"playerEaten":i.push({type:"playerEaten"});break;case"spawn":J.view.addThing(s.thing);break;case"reshow":J.view.markGone(s.thing);break;case"sfx":case"haptic":{if(J.mode!=="play")break;let o=s.type==="sfx"?s.name:"haptic",a=s.type==="haptic"?90:s.name==="pop"?70:60;if(r-(Kd[o]??-1e9)<a)break;Kd[o]=r,i.push(s);break}default:break}n.events.length=0,i.length===1?Rn(i[0]):i.length>1&&Rn({type:"batch",e:i});for(let s of n.gone)J.view.markGone(s);if(n.gone.length=0,J.view.sync(n,e),J.view.render(),J.mode==="play"&&J.hud.update(),J.quality==="auto"&&J.mode==="play"&&n.countdown<=0&&!n.paused&&!n.over&&!n.awaitingRevive){J.fpsT0||(J.fpsT0=r,J.fpsN=0),J.fpsN++;let s=r-J.fpsT0;if(s>2500){let o=J.fpsN*1e3/s;J.fpsT0=r,J.fpsN=0,J.slowWindows=o<48?J.slowWindows+1:0,J.fastWindows=o>57?J.fastWindows+1:0;let a=J.autoStep;J.slowWindows>=2&&a<3?a++:J.fastWindows>=3&&a>0&&a--,a!==J.autoStep&&(J.slowWindows=0,J.fastWindows=0,J.autoStep=a,J.view.applyQuality("medium",a,!0),Rn({type:"fps",fps:Math.round(o),step:a}))}}else J.fpsT0=0}document.addEventListener("visibilitychange",()=>{document.hidden&&J.session&&J.mode==="play"&&!J.session.over&&Rn({type:"pauseRequest"})});iy();async function sy(r,t){var n;let e=[];for(let i of r){let s=Ch(i),o=[];for(let a=0;a<t;a++){let c=new _i({...s,seed:s.seed+a*7},{autopilot:!0,lib:J.lib});c.player.skill=.75,c.player.aggression=.6;let l=0;for(;!c.over&&l<(s.time||120)+40;)c.update(1/30),c.awaitingRevive&&c.giveUp(),l+=1/30;o.push({win:!!((n=c.result)!=null&&n.win),pct:Math.round(c.percent*100),size:c.maxLevel,total:Math.round(c.world.totalValue)})}e.push(`L${i} ${s.mode} goal=${Math.round((s.goal||0)*100)} wins=${o.filter(a=>a.win).length}/${t} pct=${o.map(a=>a.pct).join("/")} size=${o.map(a=>a.size).join("/")} total=${o[0].total}`),console.log(e[e.length-1]),await new Promise(a=>setTimeout(a,0))}return e}function cihSkinShot(id){let t=J.view;t.clear();let e=t.scene;e.background=new dt(13620958),e.fog=null;t.renderer.setPixelRatio(2),t.renderer.setSize(innerWidth,innerHeight,!1),t.camera.aspect=innerWidth/innerHeight;let h=t.groundMaterial("plaza",{mats:{plaza:{tex:"sidewalk",color:16118000,tile:1.6}}}),u=new xt(new Ts(16,16).rotateX(-Math.PI/2),h);u.receiveShadow=!0,e.add(u),t.groundMeshes.push(u);let d={x:0,y:0,r:2,alive:!0,spawnShield:0},p=new Bs(e,d,id);p.update(1.3),t.holeViews.push(p);t.camera.position.set(0,7.4,5.6),t.camera.fov=40,t.camera.near=.5,t.camera.far=100,t.camera.lookAt(0,.15,-.5),t.camera.updateProjectionMatrix();let c=t.sun.shadow.camera;c.left=-6,c.right=6,c.top=6,c.bottom=-6,c.near=1,c.far=40,c.updateProjectionMatrix(),t.sun.position.set(-5,11,6),t.sun.target.position.set(0,0,0),t.sun.target.updateMatrixWorld(),t.sun.intensity=1.5,t.renderer.shadowMap.autoUpdate=!0,t.renderer.render(e,t.camera),t.renderer.render(e,t.camera),window.ICON_READY=!0}function ry(r){let t=J.view;t.clear();let e=t.scene,n=[[4033535,1774144],[16752410,16726862],[8119098,1010490],[11554303,2756459]],[i,s]=n[r%4],o=document.createElement("canvas");o.width=4,o.height=256;let a=o.getContext("2d"),c=a.createLinearGradient(0,0,0,256);c.addColorStop(0,"#"+i.toString(16).padStart(6,"0")),c.addColorStop(1,"#"+s.toString(16).padStart(6,"0")),a.fillStyle=c,a.fillRect(0,0,4,256);let l=new Ps(o);l.colorSpace=ae,e.background=l,e.fog=null;let h=t.groundMaterial("plaza",{mats:{plaza:{tex:"sidewalk",color:16777215,tile:2}}}),u=new xt(new Fi(9,64).rotateX(-Math.PI/2),h);u.receiveShadow=!0,e.add(u),t.groundMeshes.push(u);let d={x:0,y:0,r:5.2,alive:!0,spawnShield:0},f=["classic","fire","rainbow","galaxy"],p=new Bs(e,d,f[r%4]);p.update(1.2),t.holeViews.push(p);let x=J.lib.get("sky/d")||J.lib.get("sky/a");if(x){let g=new Ae;for(let _ of x.groups){let y=new xt(_.geo,t.mats[_.batch]??t.mats.atlas);y.castShadow=!0,g.add(y)}let m=.16;g.scale.setScalar(m),g.position.set(.6,-x.height*m*.45,.4),g.rotation.set(-.35,.5,.42),e.add(g)}t.camera.position.set(0,13,9.5),t.camera.lookAt(0,-.2,.3),t.camera.fov=42,t.camera.aspect=1,t.camera.near=.5,t.camera.far=100,t.camera.updateProjectionMatrix(),t.sun.position.set(-6,14,8),t.sun.target.position.set(0,0,0),t.hemi.intensity=1,t.sun.intensity=1.6,t.renderer.render(e,t.camera),window.ICON_READY=!0}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
