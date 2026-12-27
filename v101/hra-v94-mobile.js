
'use strict';
try {
const landscapeView83=()=>document.documentElement.classList.contains('fbbTurn83'),viewW83=()=>landscapeView83()?innerHeight:innerWidth,viewH83=()=>landscapeView83()?innerWidth:innerHeight;
const mobileBoot88=true;
if(typeof CanvasRenderingContext2D!=="undefined"&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(typeof r==="number"?r:0,w/2,h/2);this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);return this;};
var petrovRouteReady97=false,subwayReady98=false,pubReady99=false;let calmUntil96=0,manualUntil96=0,manualOwner96=null;
const T=THREE, scene=new T.Scene(), camera=new T.PerspectiveCamera(54,viewW83()/viewH83(),.1,250);
scene.background=new T.Color(0xd0dfd7);scene.fog=new T.Fog(0xd0dfd7,95,160);
const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:false,powerPreference:"default"});R.setPixelRatio(.75);R.setSize(viewW83(),viewH83());R.shadowMap.enabled=false;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.2;document.body.appendChild(R.domElement);
scene.add(new T.HemisphereLight(0xfff0d7,0x697f6b,2.1));const sun=new T.DirectionalLight(0xffe6bb,2.65);sun.position.set(-31,49,26);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-57,right:57,top:51,bottom:-51,near:1,far:130});sun.shadow.normalBias=.09;scene.add(sun);

// V94 original hand-style lettering, not replicas of individuals' signatures.
const tagWords94=["30´s","Tekiler","Truxe","gee","Xiao","Traum","Ginos","Guzd","SLier","rwek","Acl","Fet","Mord","Drone","Apel 4CE"];
const handGlyph94={
 A:[[[.04,1],[.48,0],[.93,1]],[[.20,.62],[.74,.61]]],
 B:[[[.08,1],[.12,.02],[.64,0],[.83,.20],[.56,.46],[.12,.48],[.75,.48],[.91,.73],[.65,.96],[.08,1]]],
 C:[[[.88,.18],[.60,.01],[.19,.12],[.04,.47],[.16,.83],[.58,.99],[.89,.79]]],
 D:[[[.10,1],[.10,.01],[.62,.08],[.92,.46],[.76,.83],[.10,1]]],
 E:[[[.92,.05],[.13,.02],[.07,1],[.94,.97]],[[.10,.48],[.75,.44]]],
 F:[[[.10,1],[.13,.03],[.96,.04]],[[.10,.48],[.75,.42]]],
 G:[[[.91,.18],[.58,.02],[.18,.15],[.05,.54],[.23,.87],[.73,.98],[.91,.55],[.55,.55]]],
 H:[[[.10,.02],[.06,1]],[[.88,.03],[.80,1]],[[.09,.52],[.85,.45]]],
 I:[[[.45,.02],[.41,.99]],[[.15,.06],[.77,.04]],[[.13,.97],[.75,.96]]],
 J:[[[.81,.02],[.78,.74],[.53,.99],[.15,.85],[.10,.66]]],
 K:[[[.10,.02],[.06,1]],[[.91,.03],[.13,.52],[.93,1]]],
 L:[[[.13,.02],[.06,1],[.94,.95]]],
 M:[[[.04,1],[.15,.01],[.52,.62],[.84,.06],[.93,1]]],
 N:[[[.07,1],[.14,.02],[.80,.92],[.91,.03]]],
 O:[[[.45,.02],[.13,.16],[.06,.53],[.22,.91],[.59,.98],[.91,.72],[.92,.30],[.66,.03],[.45,.02]]],
 P:[[[.09,1],[.13,.03],[.69,.06],[.91,.28],[.66,.53],[.11,.53]]],
 Q:[[[.45,.02],[.13,.16],[.06,.53],[.22,.91],[.63,.98],[.92,.68],[.91,.30],[.66,.03],[.45,.02]],[[.62,.67],[1.04,1.08]]],
 R:[[[.09,1],[.13,.03],[.69,.06],[.91,.28],[.66,.53],[.11,.53]],[[.53,.52],[.97,1]]],
 S:[[[.91,.12],[.61,.01],[.18,.15],[.12,.37],[.79,.59],[.91,.79],[.61,.99],[.12,.89]]],
 T:[[[.03,.06],[.97,.01]],[[.49,.04],[.39,1]]],
 U:[[[.11,.03],[.07,.72],[.28,.97],[.69,.99],[.87,.70],[.92,.02]]],
 V:[[[.06,.02],[.46,1],[.93,.03]]],
 W:[[[.05,.03],[.19,.95],[.49,.50],[.73,1],[.94,.03]]],
 X:[[[.07,.01],[.92,1]],[[.92,.02],[.05,1]]],
 Y:[[[.04,.01],[.49,.55],[.92,.03]],[[.49,.55],[.43,1]]],
 Z:[[[.04,.06],[.91,.02],[.09,.99],[.98,.93]]],
 "3":[[[.1,.07],[.83,.04],[.54,.46],[.87,.60],[.81,.88],[.50,1],[.09,.91]]],
 "0":[[[.49,.02],[.14,.14],[.05,.52],[.21,.91],[.55,.99],[.9,.76],[.93,.32],[.68,.04],[.49,.02]],[[.21,.83],[.76,.20]]],
 "4":[[[.71,1],[.83,.03],[.07,.67],[.97,.64]]],
 "´":[[[.50,.1],[.67,-.1]]]
};
function drawTag94(g,word,x,y,w,h,ink,n=0){
 const chars=[...word],width=chars.length;let gap=w/Math.max(1,width);g.save();g.translate(x,y);g.rotate(((n%5)-2)*.025);g.lineCap='round';g.lineJoin='round';g.strokeStyle=ink;g.globalAlpha=.92;g.lineWidth=Math.max(2,h*(.055+(n%3)*.016));
 for(let k=0;k<chars.length;k++){const a=chars[k],key=a.toUpperCase(),glyph=handGlyph94[key]??handGlyph94[a];if(!glyph)continue;const lower=a!==key,hh=h*(lower?.78:1),offY=h-hh+Math.sin(k*1.6+n)*h*.05;g.beginPath();for(const line of glyph){line.forEach(([px,py],j)=>{const xx=k*gap+px*gap*.86+(1-py)*gap*.17,yy=offY+py*hh;if(j)g.lineTo(xx,yy);else g.moveTo(xx,yy);});}g.stroke();}
 if(n%3!==1){g.beginPath();g.moveTo(-gap*.05,h*1.15);g.quadraticCurveTo(w*.44,h*1.23,w*.95,h*.99);g.stroke();}
 if(n%4===0){g.lineWidth=Math.max(1,h*.025);g.beginPath();g.moveTo(w*.29,h*.87);g.lineTo(w*.28,h*1.27);g.stroke();}
 g.restore();
}
function tagCanvas94(word,ink,n=0){const c=document.createElement('canvas');c.width=512;c.height=192;drawTag94(c.getContext('2d'),word,27,26,451,112,ink,n);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx;}
function tagPanel94(c,bg,arr,n=0){const g=c.getContext('2d'),w=c.width,h=c.height;g.clearRect(0,0,w,h);g.fillStyle=bg;g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.fillStyle=i%2?'#ffffff0d':'#00000012';g.fillRect((i*73)%w,(i*49)%h,3+(i%6),3);}
 const step=w/arr.length,inks=['#dedacd','#c4b8aa','#8caea4','#d4c288','#27282d'];for(const [i,label] of arr.entries()){const ww=step*(arr.length===1?.44:.64),hh=h*(arr.length===1?.39:.27+(i%2)*.08);drawTag94(g,label,(i+.5)*step-ww*.5,h*(.27+(i%3)*.11),ww,hh,(/a[c-f]9|b3|ac9b88/.test(bg)?'#353431':inks[(i+n)%4]),n+i);}
}
function tagPlane94(label,x,y,z,w,h,ink,rot=0,parent=scene,n=0){const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tagCanvas94(label,ink,n),transparent:true,side:T.DoubleSide,roughness:.96,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));plane.name='TAG · '+label;plane.position.set(x,y,z);plane.rotation.y=rot;parent.add(plane);return plane;}

const mats={};function mat(col){return mats[col]??(mats[col]=new T.MeshStandardMaterial({color:col,roughness:.89,side:T.DoubleSide}))}
const solids=[],removedGeom88=new Set();
function mesh(g,col,x,y,z,cast=true){const a=new T.Mesh(g,typeof col==='object'?col:mat(col));a.position.set(x,y,z);a.castShadow=cast;a.receiveShadow=true;scene.add(a);return a}
function box(x,y,z,w,h,d,col,solid=false){let a=mesh(new T.BoxGeometry(w,h,d),col,x,y,z,h>.18);if(solid)solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);return a}
function tube(a,b,r,col,r2=r){let p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p);let o=mesh(new T.CylinderGeometry(r2,r,v.length(),8),col,...p.clone().lerp(q,.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
function face(poly,y,col){let pts=poly.map(p=>new T.Vector2(p[0],-p[1]));let g=new T.ShapeGeometry(new T.Shape(pts));let m=mesh(g,col,0,y,0,false);m.rotation.x=-Math.PI/2;return m}
function strip(a,b,w,y,col){let dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),i=-dz*w/(2*l),j=dx*w/(2*l);return face([[a[0]+i,a[1]+j],[b[0]+i,b[1]+j],[b[0]-i,b[1]-j],[a[0]-i,a[1]-j]],y,col)}
function board(str,x,y,z,w,h,bg,fg,angle=0){let cn=document.createElement('canvas');cn.width=512;cn.height=128;let ctx=cn.getContext('2d');ctx.scale(.5,.5);ctx.fillStyle=bg;ctx.fillRect(0,0,1024,256);ctx.fillStyle=fg;ctx.font='900 114px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,512,130,980);let tx=new T.CanvasTexture(cn);tx.colorSpace=T.SRGBColorSpace;let o=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}),x,y,z,false);o.rotation.y=angle;return o}
let seed=918273;function rand(){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}
box(0,-.52,0,131,1,116,0x9c9b82);
const g=[[-15.3,9],[-14,-9],[-8,-24],[35,-24],[35,9]];
const yardBase44=face(g,.035,0x9a8b70);box(0,.01,17,125,.09,15,0x585a59);strip([-43,17],[-17,-54],13,.085,0x585a59);
strip([-42,17],[-17,-55],.13,.098,0xcacbc2);
face([[-33,8],[-29,-8],[-15,-47],[-12,-43],[-17,-22],[-22,-4],[-27,8]],.09,0x788154);
box(1,.08,10.6,122,.18,2.55,0xb6aea0);box(1,.08,25.4,122,.18,2,0xb0a697);
strip([-29,8],[-10,-48],2.65,.18,0xbeb3a4);
for(let x=-59;x<60;x+=7) if(x<-45||x>-22)box(x,.11,17,3.8,.025,.11,0xf0e9ce);
for(let i=0;i<11;i++)box(-29,.137,11.3+i*1.17,4.2,.03,.68,0xeee9da);
for(let i=0;i<10;i++){let x=-40+i*1.01;strip([x,7.65+i*.23],[x+1.5,4.55+i*.23],.63,.151,0xeee9da)}
strip([-51,12],[-25,-57],9,.079,0x66765a);
for(const off of [-10.5,-9.0,-6.6,-5.1,-2.7,-1.2,1.2,2.7])strip([-51+off,12],[-25+off,-57],.075,.094,0xb2b1a3);
function roof(x,z,w,d,y,r,col){const coords=[[-w/2,y,d/2],[w/2,y,d/2],[w/2,y,-d/2],[-w/2,y,-d/2],[-w/2,y+r,0],[w/2,y+r,0]];let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute([0,1,5,0,5,4,4,5,2,4,2,3,0,4,3,1,2,5].flatMap(i=>coords[i]),3));geom.computeVertexNormals();mesh(geom,col,x,0,z).userData.cover55=true;for(let i=-w/2+.5;i<w/2;i+=.8){tube([x+i,y+.025,z+d/2],[x+i,y+r+.025,z],.018,0x573f39);tube([x+i,y+.025,z-d/2],[x+i,y+r+.025,z],.018,0x573f39)}}
const oldWorkshopStart=scene.children.length, oldWorkshopSolids=solids.length;
box(0,1.55,-12.5,12,3.1,10,0xc9bd55,true);roof(0,-12.5,13,11,3.05,1.55,0x874947);box(0,2.99,-7.43,12.1,.98,.15,0x523b2b);
for(let x=-5.85;x<6;x+=.27)box(x,3,-7.34,.075,1,.045,0x6a4834);
for(const [y,col] of [[.72,0x9eae61],[.83,0x292a27],[.94,0xc95b79],[1.05,0x50aaba]])box(0,y,-7.424,12,.09,.04,col);
board('Fixed Beer Brno',-1.6,1.8,-7.39,7.9,1.02,'#c9bd55','#201e29');board('CYKLODÍLNA',.4,3.56,-7.37,5.5,.63,'#302b26','#f6dd64');
box(5.1,1.35,-7.424,1.12,2.6,.056,0x554435);box(4.5,1.98,-7.386,.18,.17,.065,0xe8c468);
moveSet(oldWorkshopStart,oldWorkshopSolids,0,-2.90);
box(3,3.1,-25,23,6.2,10,0x7e543e,true);roof(3,-25,24,11,6.17,3.4,0x4f4b4d);
for(let i=-7;i<=13;i+=3.8){box(i,3.7,-19.94,1.5,2.85,.13,0xb3835f);box(i,3.7,-19.84,1.18,2.52,.12,0x41494a);for(let j of [-.29,.29])box(i+j,3.7,-19.75,.055,2.55,.09,0x8e7c68);box(i,3.75,-19.75,1.16,.06,.09,0x8e7c68)}
function cycle(x,z,y,col,scale=1){const pt=(a,b)=>[x+a*scale,y+b*scale,z];for(const k of [-.53,.53]){const w=mesh(new T.TorusGeometry(.36*scale,.027*scale,5,22),0x777e76,x+k*scale,y+.37*scale,z);for(let i=0;i<6;i++)tube(pt(k,.37),pt(k+.32*Math.cos(i*1.047),.37+.32*Math.sin(i*1.047)),.007*scale,0xa7a59a)}
for(const [a,b] of [[[-.53,.37],[-.26,.94]],[[-.26,.94],[.33,.89]],[[.33,.89],[.53,.37]],[[.33,.89],[-.04,.38]],[[-.04,.38],[-.53,.37]],[[-.04,.38],[-.26,.94]],[[.33,.89],[.23,1.13]],[[.13,1.13],[.33,1.13]]])tube(pt(...a),pt(...b),.034*scale,col);}
for(let i=0;i<9;i++)cycle(-12.2+i*.97,-1.24,.05,[0xbfc4b7,0x54968b,0xc2b853,0x915959,0x367aa0][i%5],1.03);
for(let i=0;i<19;i++){const x=-5+i*2.15;box(x,1,9,2.15,2,.28,i<5?0x3c5b52:0xb1a389,true);if(i>4){let cols=['#6aaac4','#e3c157','#d47465','#9ab768','#ae8ab5'];board(['FBB','NA','DRÁZE','BRNO','BIKE','FBB','9'][i%7],x,.97,9.151,2.0,1.02,'#342f37',cols[i%5])}}
for(let i=0;i<10;i++){let z=8-i*1.42;if(i===5||i===6||i===7)continue;box(-15.15,.85,z,.18,1.7,1.44,0x395c50,true)}
function tableAt(x,z,rot=0){const u=(a,b)=>[x+a*Math.cos(rot)-b*Math.sin(rot),z+a*Math.sin(rot)+b*Math.cos(rot)];
for(const [a,b,w,h,d,col,y] of [[0,0,2.5,.105,.95,0x916745,.86],[0,.91,2.55,.11,.34,0xb48658,.45],[0,-.91,2.55,.11,.34,0xb48658,.45]]){let [xx,zz]=u(a,b);box(xx,y,zz,w,h,d,col).rotation.y=-rot;}
for(let a of [-.91,.91])for(let b of [-.91,-.28,.28,.91]){let [xx,zz]=u(a,b);box(xx,b*b>.5?.24:.42,zz,.105,b*b>.5?.45:.78,.11,0x503b31)}}
function parasol(x,z,color){tube([x,0,z],[x,2.85,z],.045,0x64625a);const top=mesh(new T.ConeGeometry(2.27,.63,4),color,x,2.75,z);top.rotation.y=Math.PI/4;top.userData.cover55=true;box(x,.10,z,.42,.18,.42,0x74746b)}
for(const a of [[-2,3,0,0xe6ca4e],[6,0,.03,0xd1bb59],[15,5,0,0xd3ca73],[24,4,.13,0xddc43e],[27,-5,.45,0xa7a666],[8,-6,0,0],[16,-6,.16,0]]){if((a[0]!==27||a[1]!==-5)&&![24,6].includes(a[0])&&!(a[0]===16&&a[1]===-6)&&!(a[0]===8&&a[1]===-6))tableAt(...a.slice(0,3));if(a[3]&&![-2,6,15,24].includes(a[0]))parasol(a[0],a[1],a[3]);}

function tree(x,z,h){tube([x,.04,z],[x+.28,h*.85,z],h*.041,0x675342,h*.017);solids.push([x-.38,x+.38,z-.38,z+.38]);for(let i=0;i<11;i++){let a=rand()*6.283,r=rand()*h*.39,k=h*(.58+rand()*.41),clr=[0x627a45,0x6a8044,0x506942,0x8d995c][i%4];let o=mesh(new T.IcosahedronGeometry(1,1),clr,x+Math.cos(a)*r,k,z+Math.sin(a)*r);o.scale.set(h*(.16+rand()*.22),h*.20,h*(.18+rand()*.16));o.rotation.y=a;o.userData.windLeaf94=true;}}
for(let v of [[-9,1,7.8],[5,-1,8.5],[21,0,10.5],[25,-9,10],[31,-13,9.5],[23.6,8.05,9],[12,-12,8],[32,-23,10],[-5,-20,7],[-13,-11,6]]){const before=scene.children.length,ss=solids.length;tree(...v);if((v[0]===23.6&&v[1]===8.05)||(v[0]===12&&v[1]===-12)||(v[0]===25&&v[1]===-9)){for(const o of scene.children.slice(before))o.visible=false;solids.splice(ss);}}
for(let i=0;i<24;i++){let x=rand()*46-11,z=rand()*30-21;if((z>7||z<-12||x>31)&&z<9){let o=mesh(new T.IcosahedronGeometry(.35+rand()*.4,0),0x67734b,x,.35,z);o.scale.set(1.3,1,.85)}}
for(let i=0;i<10;i++){let x=-12+i*4.8;const col=[0x6b8c8d,0xc1bba8,0x534d51,0xbeb970,0x9c5e56][i%5];box(x,.47,13.2,3.45,.68,1.62,col);box(x+.09,.89,13.2,1.95,.38,1.49,col);box(x+.08,.89,14,1.49,.22,.02,0x59666e);for(let a of [-1.12,1.12])for(let d of [-.84,.84]){let o=mesh(new T.CylinderGeometry(.29,.29,.12,12),0x272729,x+a,.29,13.2+d);o.rotation.x=Math.PI/2}}
for(let i=0;i<4;i++){let x=-21+i*17,z=10; tube([x,0,z],[x,6.3,z],.068,0x515957);tube([x,6.3,z],[x,6.45,z+2],.067,0x515957);box(x,6.43,z+2.03,.34,.15,.57,0xa2a28a);}
board('Úzká',-25.9,2.8,9,2.3,.52,'#28495b','#faf0cb');board('Nádražní',-25.9,2.23,9,2.75,.52,'#28495b','#faf0cb');

// V2: details derived from supplementary photographs; geometry is approximate.
const yardTop44=face([[-13.6,7.7],[-13.1,-5.5],[1,-10],[17,-10],[25,-4],[26,6.6]],.052,0xa9a294);
for(let z=-5;z<=7;z+=3.8)strip([-12.9,z],[24.6,z+.23],.038,.059,0x776e62);
for(let i=0;i<30;i++){const x=-12.5+rand()*36,z=-5+rand()*12;strip([x,z],[x+.25+rand()*.9,z+(rand()-.5)*.8],.023,.061,0x837b6d)}
box(-15.15,1.14,1.45,.42,2.29,.35,0xd3b542);box(-15.15,1.14,-3.36,.42,2.29,.35,0xd3b542);
for(const [a,b] of [[1.45,3.8],[-3.36,-5.55]]){for(const y of [.35,1.88])tube([-15.18,y,a],[-15.18,y,b],.041,0xc0a940);for(let i=0;i<8;i++){const z=a+(b-a)*i/7;tube([-15.18,.35,z],[-15.18,1.87,z],.017,0xaaa23e)}}
box(9.4,.74,2.35,2.74,.07,1.53,0x526fa5,true);
for(let x of [8.36,10.43])for(let z of [1.81,2.89])tube([x,.07,z],[x,.71,z],.023,0x656861);
for(let z of [1.59,3.10])tube([9.4,.78,z],[9.4,.98,z],.021,0x25272e);
for(let y of [.81,.875,.94])tube([9.4,y,1.59],[9.4,y,3.10],.012,0x8c9295);
for(let z=1.64;z<3.1;z+=.075)tube([9.4,.79,z],[9.4,.95,z],.006,0x343b49);
strip([8.05,2.35],[10.75,2.35],.018,.779,0xb7c9dc);
function pallets(x,z,rows){for(let i=0;i<rows;i++){const y=.12+i*.16;
 for(let j=0;j<5;j++)box(x-.46+j*.23,y,z,.17,.045,.93,[0x9f8460,0x6d5f4a,0xa58c67][(j+i)%3]);
 for(let j=0;j<3;j++)box(x,y-.07,z-.355+j*.355,1.1,.08,.105,0x69573c);
}}
pallets(6,5.95,3);


for(let x of []){box(x,.62,6.05,.59,.65,.49,0x333139);box(x,.63,5.793,.51,.51,.022,0x171820);box(x,1.13,6.05,.42,.29,.4,0x303137);}

const festoon=new T.MeshStandardMaterial({color:0xffe6a3,emissive:0xffc767,emissiveIntensity:1.55});
for(const [x,z,x2,z2] of [[2,-5.5,24,2.1],[-5,2.45,18,6.9]]){for(let j=0;j<16;j++){let t=j/16,t2=(j+1)/16,f=k=>[x+(x2-x)*k,3.65-.91*4*k*(1-k),z+(z2-z)*k];tube(f(t),f(t2),.013,0x343741);let q=f(t);mesh(new T.SphereGeometry(.068,7,5),festoon,q[0],q[1]-.1,q[2],false);}}
// v42: removed bikes immediately outside the WC.
strip([40,25],[40,-42],6.3,.09,0x70706a);strip([36.3,25],[36.3,-29],1.45,.15,0x9a9481);
const nightBg=new T.Color(0x243249),dayBg=new T.Color(0xd0dfd7);let night=false;
const stageGlow=new T.PointLight(0x7d8dff,0,9,2);stageGlow.position.set(21,2,4.7);scene.add(stageGlow);
document.getElementById('light').onclick=()=>{night=!night;scene.background.copy(night?nightBg:dayBg);scene.fog.color.copy(scene.background);sun.intensity=night?.21:2.65;scene.children.find(o=>o.isHemisphereLight).intensity=night?.65:2.1;stageGlow.intensity=night?38:0;document.getElementById('light').textContent=night?'Denní světlo':'Večerní světlo'};


// Hra V3: samostatná krytá skate minirampa a dobový stříbrný karavan.
const priorRampMeshes=scene.children.length;
const ramp={x:29.9,z:1.75,w:7.6,d:5.35,run:2.05,rise:1.28};
function rampY(u){let run=ramp.run,h=ramp.rise,R=(run*run+h*h)/(2*h),i=Math.max(0,Math.abs(u)-(ramp.w/2-run));return .12+R-Math.sqrt(Math.max(0,R*R-i*i))}
const ride=[];const uv=[];const ix=[];
for(let i=0;i<=64;i++){let x=ramp.w*(i/64-.5),y=rampY(x);for(let z of [-ramp.d/2,ramp.d/2]){ride.push(x,y,z);uv.push(i/64,z<0?0:1)}}
for(let i=0;i<64;i++){const a=i*2,b=a+1,d=a+3,k=a+2;ix.push(a,b,d,a,d,k)}
const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(ride,3));rg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));rg.setIndex(ix);rg.computeVertexNormals();
const wood=document.createElement('canvas');wood.width=1024;wood.height=512;const wc=wood.getContext('2d');
wc.fillStyle='#774531';wc.fillRect(0,0,1024,512);
for(let i=0;i<1100;i++){const x=rand()*1024,y=rand()*512;wc.strokeStyle=i%2?'#b2735244':'#402b294d';wc.lineWidth=.4+rand()*1.8;wc.beginPath();wc.moveTo(x,y);wc.quadraticCurveTo(x+rand()*105,y-12,x+rand()*118,y+rand()*8);wc.stroke()}
wc.strokeStyle='#c2926e';wc.lineWidth=2;for(let x=0;x<1024;x+=170){wc.beginPath();wc.moveTo(x,0);wc.lineTo(x,512);wc.stroke()}for(let y of [170,342]){wc.beginPath();wc.moveTo(0,y);wc.lineTo(1024,y);wc.stroke()}
const wt=new T.CanvasTexture(wood);wt.colorSpace=T.SRGBColorSpace;
mesh(rg,new T.MeshStandardMaterial({map:wt,roughness:.82,side:T.DoubleSide}),ramp.x,0,ramp.z);
for(let i=0;i<40;i++){const x=ramp.w*((i+.5)/40-.5),Y=rampY(x);for(const z of [ramp.z-ramp.d/2+.065,ramp.z+ramp.d/2-.065]) box(ramp.x+x,Y/2,z,ramp.w/40+.035,Y,.12,0x56352a)}
for(let side of [-1,1]){const x=ramp.x+side*ramp.w/2,y=rampY(side*ramp.w/2);box(x+side*.36,y-.09,ramp.z,.72,.18,ramp.d+.08,0x80563c);tube([x,y+.035,ramp.z-ramp.d/2],[x,y+.035,ramp.z+ramp.d/2],.038,0xa4a8a2);
for(let u of [-2.64,-.88,.88,2.64])tube([x+side*.64,.05,ramp.z+u],[x+side*.64,y-.12,ramp.z+u],.052,0x533c2f);}
const tarVerts=[],tarIdx=[];for(let j=0;j<=18;j++){const v=j/18,z=-1.45+v*6.26,y=3.51+.82*Math.sin(v*Math.PI)-.08*Math.sin(v*5*Math.PI);tarVerts.push(25.15,y,z,34.65,y,z);if(j<18){const i=j*2;tarIdx.push(i,i+2,i+3,i,i+3,i+1)}}
const tarp=new T.BufferGeometry();tarp.setAttribute('position',new T.Float32BufferAttribute(tarVerts,3));tarp.setIndex(tarIdx);tarp.computeVertexNormals();
mesh(tarp,new T.MeshStandardMaterial({color:0xe6e1d2,roughness:1,side:T.DoubleSide}),0,0,0);
for(let x of [25.25,34.52])for(let z of [-1.35,1.70,4.65])tube([x,.07,z],[x,z===1.70?4.28:3.58,z],.05,0x685f55);
for(let x of [26.65,29.9,33.15]){tube([x,3.54,-1.38],[x,4.24,1.65],.033,0x867f70);tube([x,4.24,1.65],[x,3.52,4.72],.033,0x867f70);
mesh(new T.BoxGeometry(1.33,.034,.052),new T.MeshStandardMaterial({color:0xfff0cc,emissive:0xffd791,emissiveIntensity:1.3}),x,4.14,1.65)}
const mural=document.createElement('canvas');mural.width=1024;mural.height=256;const mc=mural.getContext('2d');mc.fillStyle='#243040';mc.fillRect(0,0,1024,256);
const graff=['#30a3bd','#f2be3f','#dd7357','#dc5c8b','#92b773','#c7b4e1'];for(let i=0;i<25;i++){let x=i*45+rand()*75-55,y=85+rand()*120;mc.beginPath();mc.ellipse(x,y,30+rand()*60,26+rand()*55,rand()*3,0,Math.PI*2);mc.fillStyle=graff[i%graff.length];mc.fill();mc.lineWidth=7;mc.strokeStyle='#18202a';mc.stroke();}
mc.font='900 italic 143px system-ui';mc.textAlign='center';mc.strokeStyle='#1b1721';mc.lineWidth=12;mc.strokeText('NA DRÁZE',512,174);mc.fillStyle='#ffd746';mc.fillText('NA DRÁZE',512,174);
const gm=new T.CanvasTexture(mural);gm.colorSpace=T.SRGBColorSpace;box(29.95,1.23,5.06,9.25,2.31,.13,0x414044);mesh(new T.PlaneGeometry(9.24,2.27),new T.MeshBasicMaterial({map:gm,side:T.DoubleSide}),29.95,1.23,4.985,false);
solids.push([26.07,33.73,-1.0,4.48]);
const body=new T.Shape();body.moveTo(-2.10,.51);body.quadraticCurveTo(-2.42,.51,-2.46,.86);body.lineTo(-2.46,1.47);body.quadraticCurveTo(-2.40,2.16,-1.69,2.30);body.lineTo(1.47,2.30);body.quadraticCurveTo(2.35,2.22,2.42,1.50);body.lineTo(2.42,.86);body.quadraticCurveTo(2.40,.51,2.05,.51);body.closePath();
const ally=new T.MeshStandardMaterial({color:0xbac2bd,metalness:.50,roughness:.35,side:T.DoubleSide});
const eg=new T.ExtrudeGeometry(body,{depth:1.75,steps:1,bevelEnabled:true,bevelSize:.17,bevelThickness:.17,bevelSegments:4,curveSegments:18});
const camper=mesh(eg,ally,-12.05,0,5.65);camper.rotation.y=Math.PI/2;
for(const z of [4.52,5.71,6.88]){box(-10.114,1.59,z,.055,.65,.76,0x545e5d);box(-10.079,1.60,z,.035,.49,.59,0x293d44);box(-10.052,1.60,z,.019,.48,.025,0xa8ad9f)}
for(const x of [-12.22,-10.16]){let w=mesh(new T.CylinderGeometry(.42,.42,.23,18),0x212425,x,.43,5.9);w.rotation.z=Math.PI/2;let cap=mesh(new T.CylinderGeometry(.205,.205,.251,15),ally,x,.43,5.9);cap.rotation.z=Math.PI/2}
for(const x of [-11.94,-10.36])tube([x,.43,3.48],[-11.15,.42,2.2],.058,0x555957);
box(-11.15,.42,2.10,.16,.13,.31,0xa0a5a1);
solids.push([-12.29,-10.02,3.02,8.22]);


// V4: bar open to the courtyard, yellow WC block, and open ornamental gate.
const barStart=scene.children.length, barSolid=solids.length;
const bx=-.55,bz=-4.85;
box(bx,.11,bz,11.55,.18,5.25,0x776b59);
for(let z=-7.20;z<-2.18;z+=.18)box(bx,.213,z,11.49,.018,.024,0x52463a);
box(bx,2.81,bz,12.35,.17,5.91,0x694a3e).rotation.x=.075;
for(let i=0;i<32;i++)tube([-6.59+i*.39,2.77,-1.92],[-6.59+i*.39,3.21,-7.77],.044,0x745144);
for(const x of [-6.15,5.08]){box(x,1.51,bz,.21,2.6,5.2,0xc3ac49,true)}
for(let x of [-6.03,-2.36,1.98,5.02]){box(x,1.44,-2.23,.17,2.58,.17,0x705038,true);box(x,.35,-2.24,.23,.23,.23,0xa48d55)}
for(let z of [-2.35,-3.18,-4.01,-4.84,-5.7,-6.54,-7.18])box(bx,2.67,z,11.45,.14,.12,0x816040);
box(bx,1.99,-7.28,11.2,2.13,.14,0x3e3028);
box(bx+1.50,.749,-5.27,5.48,1.11,.88,0x372d29,true);box(bx+1.50,1.336,-5.27,5.84,.141,1.13,0xa57546);
for(let x=-1.74;x<3.65;x+=.29)box(x,.73,-4.824,.031,1.04,.025,0x7d5539);
for(let y of [1.01,1.51,2.04,2.52])box(bx,y,-7.017,10.38,.078,.40,0x6b5240);
for(let x of [-5.62,-2.64,.33,3.28,4.59])box(x,1.72,-6.96,.104,1.65,.43,0x6d4e37);
function radioAt(x,y,w,col){box(x,y,-6.93,w,.30,.23,col);box(x,y,-6.802,w*.32,.128,.018,0x253134);for(let dx of [-w*.31,w*.31]){let o=mesh(new T.CylinderGeometry(.104,.104,.028,16),0x242829,x+dx,y-.016,-6.775,false);o.rotation.x=Math.PI/2;let d=mesh(new T.TorusGeometry(.098,.011,4,14),0xa7aeb0,x+dx,y-.016,-6.751,false)}for(let i=0;i<4;i++)box(x+(i-1.5)*.043,y+.112,-6.782,.029,.022,.035,0x383735)}
for(let i=0;i<9;i++)radioAt(-2.10+i*.767,2.255,.61+rand()*.14,[0x9ca5a6,0x6c7071,0xa89b80,0x607079][i%4]);
for(let i=0;i<5;i++)radioAt(-1.04+i*.94,1.71,.72, i%2?0xa9aea8:0x626164);
for(let i=0;i<34;i++){let x=-5.35+i*.286,y=1.145+(i%3)*.008;let o=mesh(new T.CylinderGeometry(.041,.045,.18,9),[0x646b40,0x815e3d,0xc9ac73,0x5c776a,0xc59b53][i%5],x,y,-6.91,false);tube([x,y+.08,-6.91],[x,y+.165,-6.91],.019,0xb7af8c);box(x,y-.015,-6.866,.045,.056,.008,0xd3c0a1);}
for(let i=0;i<15;i++){let x=-4.66+i*.62;const o=mesh(new T.CylinderGeometry(.051,.035,.16,10),0xa0b0ad,x,1.609,-6.9,false);o.material=new T.MeshStandardMaterial({color:0xb8c1ad,roughness:.27,transparent:true,opacity:.46})}
for(let x of [.76,1.13,1.50,1.91]){tube([x,1.39,-5.25],[x,1.68,-5.25],.045,0x7b817d);tube([x,1.67,-5.25],[x,1.67,-4.99],.034,0xbab5a8);tube([x,1.67,-5.02],[x,1.56,-4.90],.035,0xbab5a8);box(x,1.79,-5.14,.056,.17,.066,0x3b342d)}
for(let i=0;i<5;i++)board(['2BN 3570','DR·VN·53','LT 1587','FBB','PRAHA'][i],4.63,.98+i*.29,-6.766,.7,.175,i%2?'#e6c46b':'#dad7bb','#29292b');
board('VÝČEP',-.7,2.48,-2.131,2.6,.41,'#494030','#f3d850');
for(let x of [-3.6,.2,3.64]){let light=new T.PointLight(0xffc56a,8,7.0,2);light.position.set(x,2.31,-4.81);scene.add(light);let glow=new T.MeshStandardMaterial({color:0xffe6a3,emissive:0xffc55e,emissiveIntensity:1.55});mesh(new T.SphereGeometry(.075,10,7),glow,x,2.42,-4.81,false);tube([x,2.51,-4.81],[x,2.71,-4.81],.014,0x4a3e32)}
// Narrow yellow toilet building, set behind the courtyard, with separate upper roof.
moveSet(barStart,barSolid,-2.43,-.29);
const wx=10.4,wz=-11.55;

/* Bez plovoucích ozdob v novém průchodu. */

board('Klub Na Dráze',10.34,2.51,-9.389,3.70,.69,'#d2b844','#342927');

function capMark(){const a=document.createElement('canvas');a.width=a.height=512;const k=a.getContext('2d');const pts=[];for(let i=0;i<64;i++){const t=i/64*Math.PI*2,r=i%2?232:246;pts.push([256+Math.cos(t)*r,256+Math.sin(t)*r])};k.beginPath();pts.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.closePath();k.clip();k.fillStyle='#be3f43';k.fillRect(0,0,512,512);k.fillStyle='#2d658e';k.fillRect(0,301,512,211);k.fillStyle='#f9ead4';k.beginPath();k.moveTo(0,174);k.quadraticCurveTo(264,270,512,131);k.lineTo(512,316);k.quadraticCurveTo(245,413,0,327);k.closePath();k.fill();k.fillStyle='#ab3339';k.font='italic 900 79px Georgia';k.textAlign='center';k.fillText('Pepsi-Cola',256,280,460);
const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;mesh(new T.PlaneGeometry(1.09,1.09),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide}),11.47,1.96,-9.347,false)}
capMark();
// Open entrance leaf: the bike frames and diagonal sunburst are modelled, not a photo.
const gy=0xc4a232;
function gateP(u,v){return [-15.15+.91*u,v,1.45-.43*u]}
for(const [a,b] of [[[0,.16],[3.3,.16]],[[0,2.79],[3.3,1.96]],[[0,.16],[0,2.79]],[[3.3,.16],[3.3,1.96]]])tube(gateP(...a),gateP(...b),.041,gy);
for(let i=0;i<10;i++){let u=.22+i*.291;tube(gateP(u,2.79-.25*u),gateP(1.65+(u-1.65)*.32,.42+Math.sin(i*.27)*.11),.019,gy)}
let gateGroup=new T.Group();scene.add(gateGroup);let lastObject=scene.children.length;cycle(0,0,.0,0xc9c9b0,.88);const fragment=scene.children.slice(lastObject);for(let o of fragment)gateGroup.add(o);gateGroup.position.set(-13.63,.12,.72);gateGroup.rotation.y=.442;
for(const z of [-3.39,1.47])box(-15.27,1.35,z,.51,2.69,.55,0xd1ad47);
const poleboard=board('Klub Na Dráze',-15.56,2.83,-.97,5.46,.51,'#c69440','#372b24',-Math.PI/2);
board('OTEVŘENO',-14.4,1.4,.84,.83,.21,'#c2af8d','#3a2f28',-1.11);
function exteriorMural(){const q=document.createElement('canvas');q.width=512;q.height=512;const c=q.getContext('2d');c.fillStyle='#28413f';c.fillRect(0,0,512,512);for(let i=0;i<17;i++){c.strokeStyle=['#e5af48','#bf5d4b','#71979c','#94b976'][i%4];c.lineWidth=7+rand()*19;c.beginPath();c.arc(rand()*512,rand()*512,36+rand()*145,rand()*3,4+rand()*2);c.stroke()}c.fillStyle='#2c2734';c.beginPath();c.ellipse(255,377,129,111,-.1,0,7);c.fill();c.fillStyle='#e7b369';c.beginPath();c.ellipse(259,205,83,105,-.2,0,7);c.fill();c.fillStyle='#493446';c.fillRect(172,175,177,25);c.fillRect(228,257,62,12);c.strokeStyle='#191f2a';c.lineWidth=10;c.strokeRect(4,4,504,504);
const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;let o=mesh(new T.PlaneGeometry(2.28,1.56),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}),-15.28,.88,3.06,false);o.rotation.y=-Math.PI/2;}
exteriorMural();


// V5: north-east open music pergola and benches seen from the skate corner.
const pgStart=scene.children.length, pgSolid=solids.length;
const px=19.85,pz=-11.2;
box(px,.075,pz,11.38,.13,5.75,0xaaa79a);
for(let z=-13.92;z<=-8.37;z+=.91)strip([14.24,z],[25.45,z+.02],.035,.145,0x77756c);
box(px,1.51,-14.03,11.44,2.95,.16,0x403a32,true);
box(25.54,1.49,-12.07,.15,2.92,4.0,0x4e4130,true);
{const roof55=box(px,3.37,-11.18,12.02,.16,6.20,0x675a4d);roof55.userData.cover55=true;roof55.rotation.x=.057;}
for(let i=0;i<16;i++){const x=14.09+i*.76;tube([x,3.04,-8.04],[x,3.36,-14.22],.053,0x845d43)}
box(px,3.02,-8.13,11.62,.24,.15,0x8c6447);box(px,3.21,-8.035,11.75,.28,.105,0xd4b44f);
for(let i=0;i<20;i++)box(14.20+i*.585,3.22,-7.973,.029,.245,.023,0xb19648);
for(let x of [14.2,17.92,21.69,25.44]){
 box(x,1.58,-8.23,.24,2.96,.21,0x8b6145,true);
 tube([x,2.42,-8.23],[x+.67,2.94,-8.23],.071,0x876145);
 tube([x,2.44,-8.22],[x,2.96,-8.80],.069,0x876145);
}
function wallArt(x,y,z,w,h,ang,hue){const img=document.createElement('canvas');img.width=1024;img.height=384;const ctx=img.getContext('2d');const colors=hue?[ '#8b313c','#c44c51','#e19339','#473440','#d2816a']:[ '#4c7776','#579395','#b8a240','#e8be4c','#a13f62','#bf6d62'];ctx.fillStyle='#322e34';ctx.fillRect(0,0,1024,384);for(let n=0;n<15;n++){const X=n*79-25,Y=140+rand()*105;ctx.beginPath();ctx.roundRect(X,Y-95,89+rand()*140,168+rand()*81,12+rand()*65);ctx.fillStyle=colors[n%colors.length];ctx.fill();ctx.strokeStyle='#28242c';ctx.lineWidth=8;ctx.stroke();ctx.beginPath();ctx.moveTo(X+16,Y+53);ctx.quadraticCurveTo(X+50,Y-79,X+86,Y+22);ctx.strokeStyle='#eed1a442';ctx.lineWidth=5;ctx.stroke();}
for(let i=0;i<4;i++){const X=93+i*222,Y=185+rand()*45;ctx.fillStyle='#ecba72';ctx.beginPath();ctx.ellipse(X,Y,20,30,-.18,0,7);ctx.ellipse(X+42,Y,19,29,.18,0,7);ctx.fill();ctx.fillStyle='#2c2734';ctx.beginPath();ctx.ellipse(X+3,Y,7,10,0,0,7);ctx.ellipse(X+44,Y,7,10,0,0,7);ctx.fill();}
const tex=new T.CanvasTexture(img);tex.colorSpace=T.SRGBColorSpace;let o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:.93,side:T.DoubleSide}),x,y,z,false);o.rotation.y=ang}
wallArt(px,1.64,-13.932,11.20,2.43,0,false);wallArt(25.446,1.64,-11.94,3.80,2.43,-Math.PI/2,true);
const oa=new T.MeshStandardMaterial({color:0xeadaac,emissive:0xffe7a3,emissiveIntensity:1.55});for(let x of [16.4,19.74,23.24])mesh(new T.BoxGeometry(.61,.045,.099),oa,x,2.99,-10.14,false);
const pglow=new T.PointLight(0xffbb75,13,9,2);pglow.position.set(19.9,2.45,-11.7);scene.add(pglow);
function cabinet(x,z){box(x,.65,z,.61,1.015,.47,0x23252a,true);box(x,.63,z+.237,.52,.86,.036,0x34363d);box(x,.63,z+.258,.43,.75,.017,0x252327);box(x,1.22,z,.56,.14,.4,0x2d292a);box(x,1.23,z+.206,.48,.082,.022,0x64645b);for(let i=0;i<6;i++)box(x+(i-2.5)*.069,1.23,z+.227,.027,.028,.012,0xcac0a0)}
const bandStart=scene.children.length, bandWall=solids.length; cabinet(15.1,-11.88);cabinet(23.86,-11.52);
box(20.37,.154,-12.14,3.06,.029,1.94,0x51465f);
const steel=0x9ca5a1;function cyl(x,y,z,top,bottom,h,col){return mesh(new T.CylinderGeometry(top,bottom,h,20),col,x,y,z)}
let bass=cyl(20.50,.607,-11.93,.435,.435,.48,0x33394c);bass.rotation.x=Math.PI/2;let head=cyl(20.50,.607,-11.674,.415,.415,.028,0xdfd5c3);head.rotation.x=Math.PI/2;
for(const [x,y,z,r] of [[19.94,1.001,-11.99,.19],[20.41,1.14,-12.05,.17],[20.84,1.16,-12.10,.195],[21.21,.74,-12.22,.235]]){cyl(x,y,z,r,r,.25,0x433d56);cyl(x,y+.13,z,r*1.013,r*1.013,.032,0xdbcfb9);tube([x,.17,z],[x,y-.12,z],.021,steel);}
for(const [x,z,y,r] of [[19.66,-12.18,1.49,.31],[21.36,-12,1.60,.36],[19.63,-11.54,1.24,.177]]){tube([x,.16,z],[x,y,z],.022,steel);cyl(x,y,z,r,r*.91,.028,0xbda361);for(const d of [0,2.1,4.2])tube([x,.40,z],[x+Math.cos(d)*.31,.154,z+Math.sin(d)*.31],.017,steel)}
function guitarProp(x,z,col){const g=new T.Group();scene.add(g);let start=scene.children.length;for(const [xx,yy,sx,sy] of [[0,.14,.179,.20],[.035,.34,.152,.172]]){let o=mesh(new T.SphereGeometry(1,14,9),col,xx,yy,0);o.scale.set(sx,sy,.06)}
box(.016,.68,.007,.072,.63,.039,0xb19565);box(.028,1.01,.003,.117,.138,.049,0x927c62);for(let i=0;i<4;i++)tube([-.012+i*.017,.12,.063],[.006+i*.016,1.04,.037],.003,steel);for(const o of scene.children.slice(start))g.add(o);g.position.set(x,.17,z);g.rotation.z=-.20;g.rotation.x=-.11}
guitarProp(17.09,-11.8,0x984752);guitarProp(22.5,-12.34,0x547b87);
for(const [x,z] of [[16.1,-9.6],[18.6,-9.45],[22.8,-9.52]]){tube([x,.14,z],[x,1.43,z],.017,0x232730);tube([x,1.43,z],[x+.26,1.48,z-.42],.016,0x2b3135);tube([x+.26,1.48,z-.42],[x+.29,1.50,z-.58],.038,0x292a32);for(const d of [0,2.1,4.2])tube([x,.22,z],[x+Math.cos(d)*.23,.141,z+Math.sin(d)*.23],.015,0x2c3033);}
for(const ob of scene.children.slice(bandStart))ob.visible=false;solids.splice(bandWall);moveSet(pgStart,pgSolid,5.18,-3.04);
face([[4.8,8.67],[18.14,8.67],[18.14,5.67],[4.8,5.67]],.064,0x9b9380);
function skinnyTable(x,z){box(x,.821,z,2.45,.055,.68,0x6a6259,true);for(const dz of [-.67,.67])box(x,.418,z+dz,2.49,.055,.31,0x847669,true);for(let dx of [-1.03,1.03])for(let dz of [-.67,-.27,.27,.67]){tube([x+dx,.059,z+dz],[x+dx,Math.abs(dz)>.4?.41:.8,z+dz],.027,0x3e4543);}}
for(let x of [5.95,9.43,12.91,16.50])skinnyTable(x,7.44);
wallArt(10.98,1.07,8.835,15.2,1.72,Math.PI,false);


// V6: geometry aligned to the three street axes in the provided Street View and 3D views.
const westFacade=-12.58;
box(-10.68,1.53,-9.60,3.72,3.04,9.21,0xc3b94e,true);
{const roof55=box(-9.39,3.13,-9.63,6.65,.18,9.6,0x755046);roof55.userData.cover55=true;roof55.rotation.x=.075;}
box(westFacade,2.77,-9.60,.15,1.18,9.20,0x4b3b31);
for(let z=-14.12;z<-5.03;z+=.18){box(westFacade-.107,2.79,z,.035,1.16,.058,0x634737)}
for(const [y,col] of [[.72,0x8eab57],[.84,0x272d26],[.95,0xc85173],[1.05,0x5ba9b7]])box(westFacade-.09,y,-9.6,.038,.09,9.20,col);
function westPaint(){
 const p=document.createElement('canvas');p.width=1024;p.height=256;const c=p.getContext('2d');c.fillStyle='#c3b94e';c.fillRect(0,0,1024,256);c.fillStyle='#25242a';c.textBaseline='middle';c.font='italic 900 91px Georgia';c.fillText('FixedBeerBrno',22,133,630);
 c.strokeStyle='#28242a';c.lineWidth=12;
 for(const i of [738,925]){c.beginPath();c.arc(i,175,59,0,Math.PI*2);c.stroke();}
 for(const path of [[[738,175],[783,95],[861,109],[925,175]],[[738,175],[841,175],[783,95]],[[841,175],[871,100],[904,102]],[[801,66],[755,77],[846,105],[819,137],[865,161]]]){c.beginPath();path.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
 c.beginPath();c.arc(837,53,24,0,Math.PI*2);c.stroke();
 const tex=new T.CanvasTexture(p);tex.colorSpace=T.SRGBColorSpace;let o=mesh(new T.PlaneGeometry(8.7,1.52),new T.MeshStandardMaterial({map:tex,roughness:.93,side:T.DoubleSide}),westFacade-.098,1.86,-9.61,false);o.rotation.y=-Math.PI/2;
}
westPaint();
board('CYKLODÍLNA',westFacade-.108,3.28,-7.7,4.2,.53,'#544134','#e6ce44',-Math.PI/2);
wallArt(westFacade-.14,1.27,-15.71,2.53,1.80,-Math.PI/2,false);
for(let i=0;i<5;i++){box(-13.1-i*.29,.16+i*.092,-16.10,.31,.14+i*.18,2.19,0x8f8580)}
// The roadside bicycle frames run north of the gate, not across the courtyard.
for(let i=0;i<9;i++){
 const before=scene.children.length;cycle(0,0,.01,[0xbfc4b7,0x559d8e,0xc3b755,0x875257,0x377a90][i%5],.96);
 const part=scene.children.slice(before);const group=new T.Group();scene.add(group);for(const obj of part)group.add(obj);group.rotation.y=-Math.PI/2;group.position.set(-15.27,.05,-4.58-i*1.08)
}
tube([-15.3,.14,-4.05],[-15.3,.14,-14.02],.037,0xb2b5ae);
// Softer paved corner between the two zebra crossings at the west-south tip.
face([[-15.26,9.06],[-15.53,7.99],[-16.12,6.91],[-16.9,5.81],[-18.17,5.05],[-19.8,4.58],[-23.98,5.01],[-26.65,7.1],[-24.82,10.05],[-20.65,11.02],[-16.05,10.56]],.187,0xb6afa3);
for(const [a,b] of [[[-15.3,.1,9.1],[-16.2,.1,7.45]],[[-16.2,.1,7.45],[-17.42,.1,6.31]],[[-17.42,.1,6.31],[-19.15,.1,5.68]]])tube(a,b,.065,0xa9a091);
for(let x=-13.6;x<-4.6;x+=1.36)box(x,1.01,9.061,1.39,1.96,.14,0x304e47,true);
// South street wall artwork uses the wheels and geometric shapes from the street view as motifs.
const wallTex=document.createElement('canvas');wallTex.width=2048;wallTex.height=248;const wc6=wallTex.getContext('2d');wc6.fillStyle='#ac9b88';wc6.fillRect(0,0,2048,248);
const muralCols=['#c5c6b8','#7e9f9b','#9a9d67','#a88c72','#a69b83','#838c90','#b29e88'];
for(let i=0;i<33;i++){const x=i*65-35,y=24+rand()*172;wc6.fillStyle=muralCols[i%7];wc6.strokeStyle='#524945';wc6.lineWidth=5;wc6.beginPath();wc6.moveTo(x,y);wc6.lineTo(x+95,y-74);wc6.lineTo(x+130,y+23);wc6.lineTo(x+67,y+113);wc6.closePath();wc6.fill();wc6.stroke()}
for(const [x,y,r] of [[202,124,95],[764,149,104],[1281,126,91],[1740,143,87]]){for(let i=0;i<10;i++){let a=i*2*Math.PI/10;wc6.beginPath();wc6.moveTo(x,y);wc6.arc(x,y,r,a,a+.47);wc6.closePath();wc6.fillStyle=muralCols[(i+3)%7];wc6.fill();wc6.strokeStyle='#514940';wc6.lineWidth=7;wc6.stroke()}wc6.beginPath();wc6.arc(x,y,16,0,2*Math.PI);wc6.fillStyle='#d5c9b0';wc6.fill();wc6.stroke();}
const wallMap=new T.CanvasTexture(wallTex);wallMap.colorSpace=T.SRGBColorSpace;
mesh(new T.PlaneGeometry(35.58,1.80),new T.MeshStandardMaterial({map:wallMap,roughness:1,side:T.DoubleSide}),17.0,1.02,9.232,false);
// Low silhouette and a loading canopy opposite the yard: outskirts only.
// Replaced by walk-in Chicago 30 (V99).

// Street View has the yellow outer roof; the inner lining stays light as in the skate photos.
const cover=scene.children.find(o=>o.geometry===tarp);
cover.material.side=T.BackSide;cover.material.needsUpdate=true;
mesh(tarp,new T.MeshStandardMaterial({color:0xc9ae49,roughness:.96,side:T.FrontSide}),0,.014,0);


// V7: east retaining wall and raised approach behind it.
const eastX=35.12,eastTop=3.45;
const concrete=document.createElement('canvas');concrete.width=512;concrete.height=512;const ck=concrete.getContext('2d');ck.fillStyle='#898681';ck.fillRect(0,0,512,512);
for(let i=0;i<7400;i++){const a=rand()*.16,k=rand()<.49?31:222;ck.fillStyle='rgba('+k+','+k+','+k+','+a+')';ck.fillRect(rand()*512,rand()*512,1+rand()*5,1+rand()*5)}
for(let i=0;i<20;i++){ck.fillStyle='rgba(62,65,56,.10)';ck.fillRect(rand()*512,0,2+rand()*9,80+rand()*425)}
const ct=new T.CanvasTexture(concrete);ct.colorSpace=T.SRGBColorSpace;ct.wrapS=ct.wrapT=T.RepeatWrapping;ct.repeat.set(1,1.4);
const cm=new T.MeshStandardMaterial({map:ct,roughness:.99,side:T.DoubleSide});
for(let i=1;i<9;i++){let z=7.21-i*3.58;box(eastX,eastTop/2,z,.52,eastTop,3.54,cm,true);box(eastX,eastTop+.07,z,.64,.14,3.55,0x95948a);if(i>0)box(eastX-.267,1.70,z+1.79,.019,3.40,.035,0x63625a);
for(let y of [.68,1.83,2.85])for(let s of [-1,1]){let bolt=mesh(new T.CircleGeometry(.033,9),0x6a6860,eastX-.271,y,z+s*.71,false);bolt.rotation.y=-Math.PI/2;}}
for(let i=0;i<3;i++){let x=27.87+i*2.39;box(x,eastTop/2,-24.76,2.37,eastTop,.49,cm,true);box(x,eastTop+.07,-24.76,2.39,.14,.67,0x96948a)}
box(42.4,1.70,-7.55,13.98,3.40,33.15,0x76736b);box(41.8,3.447,-7.60,12.58,.082,33.05,0x98948b);
for(let z=-23.1;z<8.6;z+=2.2)box(38,3.495,z,4.52,.012,.029,0x77756f);
for(let z=-23.92;z<6.56;z+=2.05)tube([35.33,3.47,z],[35.33,4.44,z],.027,0x475047);
for(let y of [3.84,4.43])tube([35.33,y,-24.31],[35.33,y,6.64],.028,0x465147);
for(let i=0;i<49;i++){let z=-23.7+rand()*14.1;let y=eastTop-rand()*1.75;let vine=mesh(new T.IcosahedronGeometry(.15+rand()*.29,0),[0x4a6041,0x6b7947,0x597449][i%3],eastX-.31-rand()*.08,y,z);vine.scale.set(.53,1.4,1.65);}


// V8: walkable east stairway behind the mini-ramp.
const stairs={x0:22.45,x1:35.76,z:7.60,half:.94,top:3.47,n:22};
function stairFloor(x){return Math.max(0,Math.min(stairs.top,Math.floor((x-stairs.x0)/(stairs.x1-stairs.x0)*stairs.n+1)*stairs.top/stairs.n))}
function onStair(x,z){return x>=stairs.x0&&x<stairs.x1&&Math.abs(z-stairs.z)<stairs.half}
function upperFloor(x,z){return (x>=stairs.x1&&x<47&&z>-23.8&&z<8.55)||railYard88(x,z)}
function railYard88(x,z){return x>=47&&x<67&&z>-24&&z<8.55}
function railBridgeHigh94(x,z){return camera.position.y>4.5&&x>40.25&&x<63.05&&z>=8.55&&z<25.70;}
function floorAt(x,z){if(subwayReady98){const lv=tunnelLevel98(x,z);if(lv!==null)return lv;}if(petrovRouteReady97){const lv=petrovLevel97(x,z);if(lv>=0)return lv;}const ny=northLevel(x,z);if(ny>=0)return ny;if(railYard88(x,z)||railBridgeHigh94(x,z))return 5.28;if(onStair(x,z))return stairFloor(x);if(upperFloor(x,z))return stairs.top+(5.28-stairs.top)*T.MathUtils.clamp((x-stairs.x1)/(47-stairs.x1),0,1);return 0;}
function railTrainBlocks94(x,z){return trains30.some(q=>q.g.visible&&Math.abs(q.g.position.x-x)<1.70&&Math.abs(q.g.position.z-z)<18.1)&&!trains30.some(q=>q.g.visible&&Math.abs(q.g.position.x-camera.position.x)<1.70&&Math.abs(q.g.position.z-camera.position.z)<18.1);}
const stride=(stairs.x1-stairs.x0)/stairs.n;
for(let i=0;i<stairs.n;i++){const x=stairs.x0+(i+.5)*stride,y=(i+1)*stairs.top/stairs.n;box(x,y*.5,stairs.z,stride+.007,y,stairs.half*2,[0x77766b,0x828075,0x8e8a7c,0x7d7a70][i%4]);box(x-stride*.46,y+.008,stairs.z,.031,.023,stairs.half*1.98,0xaaa79a)}
box(35.56,3.407,stairs.z,.60,.126,stairs.half*2,0xa09b8c);
for(let z of [stairs.z-stairs.half,stairs.z+stairs.half]){
 tube([stairs.x0,.92,z],[stairs.x1,stairs.top+.92,z],.039,0xaaa353);
 tube([stairs.x0,.52,z],[stairs.x1,stairs.top+.52,z],.026,0x8d8a4c);
 for(let i=0;i<9;i++){let x=stairs.x0+i*(stairs.x1-stairs.x0)/8,y=stairFloor(x);tube([x,y-.08,z],[x,y+.86,z],.033,0x89854d)}
}
for(const [z,d] of [[5.97,1.14],[8.84,.39]]){box(35.12,1.725,z,.52,3.45,d,cm,true);box(35.12,3.52,z,.64,.14,d,0x95948a)}
for(let i=0;i<39;i++){const a=rand(),x=24.10+a*11.54,z=stairs.z+(.94+rand()*.36)*(i%4===0?-1:1),y=stairFloor(x)-.27+rand()*.52;
 const o=mesh(new T.IcosahedronGeometry(.15+rand()*.33,1),[0x4a6644,0x677a3d,0x789354,0x596c35][i%4],x,y,z);o.scale.set(1.13,.91,1.42);
 if(i%4===0)tube([x,y-.75,z],[x+.25,y+.24,z+rand()*.23],.021,0x52613b);
}


// Upper veranda above the yellow WC building, based on the south-east Street View.
function moveSet(base,n0,dx,dz){for(const o of scene.children.slice(base)){o.position.x+=dx;o.position.z+=dz}for(let i=n0;i<solids.length;i++){solids[i][0]+=dx;solids[i][1]+=dx;solids[i][2]+=dz;solids[i][3]+=dz}}
function upperVeranda(){
 const x=10.4,z=-10.64,y=3.14;
 box(x,y,z,4.76,.18,4.05,0x76513a);
 for(const sx of [-1,1])for(const sz of [-1,1])box(x+sx*2.19,4.12,z+sz*1.77,.16,2.05,.15,0x796044);
 for(let i=0;i<5;i++){const X=x-2.11+i*1.054;box(X,4.12,z+1.80,.081,1.98,.11,0x967649)}
 const clear=new T.MeshStandardMaterial({color:0x788a80,roughness:.27,transparent:true,opacity:.40,side:T.DoubleSide});
 for(let i=0;i<4;i++){const X=x-1.583+i*1.053;const o=mesh(new T.PlaneGeometry(1.0,1.22),clear,X,4.33,z+1.816,false);box(X,3.737,z+1.792,1.0,.049,.058,0x8e7045);
 box(X,3.37,z+1.821,1.01,.50,.058,i%2?0xa98d49:0xbca25a);
 for(let j=0;j<5;j++)box(X-.41+j*.209,3.394,z+1.857,.019,.445,.024,0x94804d);}
 for(const s of [-1,1]){
  let g=new T.PlaneGeometry(s===-1?2.45:3.43,1.20),a=mesh(g,clear,x+s*2.22,4.33,z+(s===-1?-.49:0),false);a.rotation.y=s*Math.PI/2;
 box(x+s*2.21,3.37,z+(s===-1?-.49:0),.072,.47,s===-1?2.45:3.52,0xa48a4d);box(x+s*2.21,3.73,z+(s===-1?-.49:0),.076,.056,s===-1?2.45:3.55,0x8d704a);
 for(let Z of [-1.12,-.05,1.04])box(x+s*2.219,4.11,z+Z,.096,1.28,.071,0x8c704a);}
 const roofG=new T.BufferGeometry(),v=[[-2.68,5.08,-2.27],[2.68,5.08,-2.27],[2.68,5.02,2.25],[-2.68,5.02,2.25],[-1.42,5.82,-.22],[1.42,5.82,-.22]];
 roofG.setAttribute('position',new T.Float32BufferAttribute([0,5,1,0,4,5,1,5,2,2,5,4,2,4,3,3,4,0].flatMap(i=>v[i]),3));roofG.computeVertexNormals();mesh(roofG,0x5b453b,x,0,z).userData.cover55=true;
 for(let s of [-1,1]){tube([x-2.67,5.025,z+s*2.25],[x+2.67,5.025,z+s*2.25],.044,0x826955);
 tube([x+s*2.68,5.055,z-2.25],[x+s*2.68,5.02,z+2.25],.041,0x77614e)}
 for(let i=0;i<13;i++){const dx=-2.43+i*.405;
 if(Math.abs(dx)<1.43)tube([x+dx,5.03,z+2.25],[x+dx,5.84,z-.22],.015,0x6f5848)}
}
upperVeranda();

const look=new T.Vector3(7,0,-1), states={};let orbit=true,yaw=0,pitch=0,radius=57,theta=.19,phi=.84,drag=null,mode='overview',prev=0;const keys=new Set();
function cameraView(){if(orbit){camera.position.set(look.x+radius*Math.sin(theta)*Math.sin(phi),look.y+radius*Math.cos(phi),look.z+radius*Math.cos(theta)*Math.sin(phi));camera.lookAt(look)}else camera.rotation.set(pitch,yaw,0,'YXZ')}
function choose(m){resetDrive46();jumpRequest81=false;jumpAt21=-1;mode=m;orbit=m==='overview';if(orbit){look.set(7,0,-1);radius=61;theta=.06;phi=.74}else if(m==='podchod92'){camera.position.set(-35,1.68,-67.3);yaw=0;pitch=.025;third16=false;}else if(m==='zelnak92'){camera.position.set(-35.5,1.68,-77.1);yaw=0;pitch=.025;third16=false;}else if(m==='petrov92'){camera.position.set(-43.8,1.68,-85.6);yaw=1.98;pitch=.02;third16=false;}else if(m==='panto91'){camera.position.set(26.5,1.68,-40.5);yaw=-Math.PI/2;pitch=.025;third16=false;}else if(m==='graff84'){const p=world84(-2.6,3.0);camera.position.set(p[0],1.68,p[1]);yaw=shopAngle84;pitch=.03;third16=false;}else if(m==='eliska83'){camera.position.set(chatP83[0]+.8,1.68+lowGround77(...chatP83),chatP83[1]+2.25);yaw=0;pitch=.03;third16=false;}else if(m==='bros83'){camera.position.set(bp83[0],1.68+lowGround77(...bp83),bp83[1]+2.3);yaw=0;pitch=.03;third16=false;}else if(m==='hlavak77'){camera.position.set(-14.2,1.68,-61.45);yaw=-1.42;pitch=.03;}else if(m==='petka77'){camera.position.set(6.7,1.68,-38.7);yaw=-1.53;pitch=.06;}else if(m==='spawn73'){camera.position.set(-21.95,1.85,.74);yaw=-1.24;pitch=.03;}else if(m==='entrance'){camera.position.set(-19,1.68,.7);yaw=-1.42;pitch=.03}else if(m==='railStreet30'){camera.position.set(10.5,1.68,16.2);yaw=-1.52;pitch=.083;third16=false;}else if(m==='petrov29'){camera.position.set(-25.5,1.74,7.9);yaw=.72;pitch=.21;third16=false;}else if(m==='bar'){camera.position.set(-2.03,1.68,-2.75);yaw=-.14;pitch=-.035}else if(m==='wc'){camera.position.set(9.4,1.68,-5.24);yaw=-.22;pitch=.12}else if(m==='streetwest'){camera.position.set(-24.6,1.68,-6.8);yaw=-1.60;pitch=.025}else if(m==='streetsouth'){camera.position.set(13.6,1.72,23.2);yaw=.08;pitch=.025}else if(m==='streeteast'){camera.position.set(39.1,5.08,5.4);yaw=1.37;pitch=-.36}else if(m==='pergola'){camera.position.set(24.18,1.68,-10.60);yaw=-.12;pitch=-.04}else if(m==='west'){camera.position.set(23.6,1.68,3.8);yaw=1.62;pitch=.025}else if(m==='stairs'){camera.position.set(21.83,1.68,7.6);yaw=-Math.PI/2;pitch=.025}else if(m==='sw'){camera.position.set(-8.63,1.68,4.63);yaw=-1.87;pitch=.025}else if(m==='workshop'){camera.position.set(-10.49,1.68,-1.86);yaw=-.10;pitch=-.065}else if(m==='streetCrew'){camera.position.set(-20.87,1.78,-8.13);yaw=-.56;pitch=.023}else if(m==='rasta'){camera.position.set(11.02,1.68,-.54);yaw=-.58;pitch=.025}else if(m==='yard18'){camera.position.set(13.71,1.68,4.44);yaw=-.33;pitch=.03}else if(m==='party22'){camera.position.set(16.42,1.68,1.98);yaw=.08;pitch=.12}else if(m==='tafView24'){camera.position.set(20.20,1.68,-7.65);yaw=-.83;pitch=.03}else if(m==='plView25'){camera.position.set(12.88,1.68,-4.88);yaw=-.51;pitch=.03}else if(m==='visual44'){camera.position.set(-2.10,1.68,1.84);yaw=-1.95;pitch=-.19;third16=false;}else if(m==='break45'){camera.position.set(25.48,1.68,-4.75);yaw=.055;pitch=-.12;third16=false;}else if(m==='gag43'){camera.position.set(-1.77,1.68,3.55);yaw=-3.00;pitch=-.22;third16=false;}else if(m==='fight43'){camera.position.set(18.64,1.68,8.28);yaw=-.61;pitch=-.08;third16=false;}else if(m==='kids43'){camera.position.set(-12.18,1.68,3.66);yaw=-.55;pitch=-.14;third16=false;}else if(m==='rose41'){camera.position.set(roses41.r.position.x-.21,1.68,roses41.r.position.z+2.42);yaw=-.085;pitch=-.093;third16=false;}else if(m==='dispatch41'){camera.position.set(dispatcherP85[0],1.68+.24,dispatcherP85[1]+2.0);yaw=0;pitch=.03;third16=false;}else if(m==='crash85'){camera.position.set(-8.3,1.68,13.07);yaw=-.99;pitch=.03;third16=false;}else if(m==='cypher50'){camera.position.set(25.73,1.68,-7.12);yaw=.003;pitch=-.034;third16=false;}else if(m==='franta51'){camera.position.set(52.8,1.68,24.35);yaw=.18;pitch=-.14;third16=false;}else if(m==='zavis51'){camera.position.set(-19.5,1.68,-24.95);yaw=0;pitch=-.10;third16=false;}else if(m==='rubenz70'){camera.position.set(27.6,1.70,-10.65);yaw=0;pitch=.025;third16=false;}else if(m==='crash51'){camera.position.set(-25.4,1.73,-5.4);yaw=1.48;pitch=.025;third16=false;}else if(m==='mayor51'){camera.position.set(31.95,1.68,-4.72);yaw=-Math.PI/2;pitch=-.14;third16=false;}else if(m==='bohus51'){camera.position.set(-10.65,1.68,7.53);yaw=0;pitch=.025;third16=false;}else if(m==='rampStory51'){camera.position.set(19.15,1.68,5.25);yaw=0;pitch=-.14;third16=false;}else if(m==='praha52'){camera.position.set(16.55,1.68,3.10);yaw=0;pitch=-.11;third16=false;}else if(m==='tony56'){camera.position.set(27.30,1.68,-2.14);yaw=3.0;pitch=-.13;third16=false;}else if(m==='wcEntry58'){camera.position.set(10.0,1.68,-7.16);yaw=0;pitch=.025;third16=true;}else if(m==='wcWest65'){camera.position.set(6.96,1.68,-10.65);yaw=-Math.PI/2;pitch=.025;third16=true;}else if(m==='nino39'){camera.position.set(26.14,1.68,-5.62);yaw=-1.24;pitch=-.034;third16=false;}else if(m==='zed38'){camera.position.set(-6.46,1.68,3.98);yaw=-.05;pitch=-.035;third16=false;}else if(m==='optik37'){camera.position.set(-2.84,1.68,8.25);yaw=-.21;pitch=-.19;third16=false;}else if(m==='trio36'){camera.position.set(20.85,1.68,1.77);yaw=-1.52;pitch=.12;third16=false;}else if(m==='martens35'){camera.position.set(6.34,1.68,5.21);yaw=-.148;pitch=-.042;third16=false;}else if(m==='celka34'){camera.position.set(5.70,1.68,6.51);yaw=-.12;pitch=-.074;third16=false;}else if(m==='dan33'){camera.position.set(4.92,1.68,5.98);yaw=-.064;pitch=-.045;third16=false;}else if(m==='scissal31'){camera.position.set(25.71,1.68,-8.60);yaw=.009;pitch=-.229;third16=false;}else if(m==='dj'){camera.position.set(20.3,1.68,-11.17);yaw=-1.38;pitch=.03}else if(m==='southLook'){camera.position.set(10.0,1.68,-8.72);yaw=-2.83;pitch=.02}else if(m==='insideEastLook'){camera.position.set(-10.2,1.68,-.46);yaw=-1.62;pitch=.02}else if(m==='yellow'){camera.position.set(2.94,1.68,-9.03);yaw=-Math.PI/2;pitch=.14}else if(m==='toilets'){camera.position.set(7.21,1.68,-10.65);yaw=-Math.PI/2;pitch=.01}else if(m==='guests'){camera.position.set(23.6,1.68,5.08);yaw=-1.85;pitch=-.045}else if(m==='ramp'){camera.position.set(23.1,1.68,-2.1);yaw=-2.12;pitch=-.05}else{camera.position.set(7.5,1.68,6.6);yaw=-.12;pitch=.04}
 document.querySelector('#hint').textContent=orbit?'Tažením otáčíš · kolečkem přibližuješ':'WASD / šipky · mezerník skok · E akce · levé tlačítko myši · pěst';cameraView()}
for(const m of ['overview','entrance','yard','bar','wc','ramp','pergola','west','streetwest','streetsouth','streeteast','stairs','guests','dj','southLook','insideEastLook','yellow','toilets','sw','workshop','streetCrew','rasta','yard18','party22','tafView24','plView25'])document.getElementById(m).onclick=()=>choose(m);
R.domElement.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];R.domElement.setPointerCapture(e.pointerId)});
R.domElement.addEventListener('pointermove',e=>{if(!drag||(game16&&!orbit))return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY];if(orbit){theta-=dx*.008;phi=Math.max(.15,Math.min(1.47,phi-dy*.008))}else{yaw-=dx*.007;pitch=Math.max(-1.25,Math.min(1.25,pitch-dy*.007))}cameraView()});
for(const e of ['pointerup','pointercancel','lostpointercapture'])R.domElement.addEventListener(e,()=>drag=null);
R.domElement.addEventListener('wheel',e=>{if(orbit){e.preventDefault();radius=Math.max(15,Math.min(94,radius*Math.exp(e.deltaY*.001)));cameraView()}},{passive:false});
const moves=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'];
window.addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(moves.includes(k)){e.preventDefault();keys.add(k)}});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
var shopReady84=false;
var solidGrid77=null,solidCount77=0,npcRefs77=null;
function collidesMap77(x,z){if(shopReady84&&shopCollision84(x,z))return true;
 const tiles=solidGrid77&&solidCount77===solids.length?solidGrid77.get(Math.floor(x/4)+','+Math.floor(z/4))||[]:solids;
 return tiles.some(([a,b,c,d])=>x>a-.24&&x<b+.24&&z>c-.24&&z<d+.24);
}
function indexSolids77(){
 solidCount77=solids.length;solidGrid77=new Map();
 for(const q of solids){const [a,b,c,d]=q;for(let x=Math.floor((a-.24)/4);x<=Math.floor((b+.24)/4);x++)for(let z=Math.floor((c-.24)/4);z<=Math.floor((d+.24)/4);z++){
  const k=x+','+z;if(!solidGrid77.has(k))solidGrid77.set(k,[]);solidGrid77.get(k).push(q);
 }}
}
function wcWall94(x,z){const r=.20;return [[8.27,13.99,-13.68,-13.52],[13.88,14.04,-13.59,-9.51],[8.165,9.215,-9.54,-9.40],[10.88,13.98,-9.54,-9.40],[8.20,8.36,-13.575,-11.485],[8.20,8.36,-9.825,-9.415],[10.7935,10.8665,-13.345,-11.095],[12.45,12.59,-12.185,-11.015]].some(([a,b,c,d])=>x>a-r&&x<b+r&&z>c-r&&z<d+r);}function canWalk(x,z){const currentY=floorAt(camera.position.x,camera.position.z), next=floorAt(x,z);if(Math.min(currentY,next)<2.78&&wcWall94(x,z))return false;if(Math.abs(currentY-next)>.185&&jumpAt21<0)return false;if(pubReady99&&pubArea99(x,z))return !collidesMap77(x,z);if(subwayReady98&&tunnelLevel98(x,z)!==null)return !tunnelBlocked98(x,z);if(petrovRouteReady97&&petrovLevel97(x,z)>=0)return !petrovBlocked97(x,z);if(next>4.9&&railTrainBlocks94(x,z))return false;if(railBridgeHigh94(x,z))return true;if(railYard88(x,z))return railWalk88(x,z);if(insideVeranda(x,z)&&next>2.9)return roomWalk87(x,z);if(onStair(x,z)||upperFloor(x,z)||insideYS(x,z))return true;return ((x>-54&&x<42&&!(x>34.88&&z>-24.72&&z<9.06)&&z>-39&&z<29)||world77.walkable(x,z)||(shopReady84&&shopWalk84(x,z))||(x>34&&x<67.5&&z>9.75&&z<24.85))&&!collidesMap77(x,z)}
function walk(dt){let f=+(keys.has('w')||keys.has('arrowup'))-+(keys.has('s')||keys.has('arrowdown')),s=+(keys.has('d')||keys.has('arrowright'))-+(keys.has('a')||keys.has('arrowleft'));const k=(keys.has("sprint21")?7.2:4.8)*dt/(Math.hypot(f,s)||1),x=camera.position.x+(-f*Math.sin(yaw)+s*Math.cos(yaw))*k,z=camera.position.z+(-f*Math.cos(yaw)-s*Math.sin(yaw))*k;if(canWalk(x,camera.position.z))camera.position.x=x;if(canWalk(camera.position.x,z))camera.position.z=z;camera.position.y=1.68+floorAt(camera.position.x,camera.position.z);}
window.addEventListener('resize',()=>{camera.aspect=viewW83()/viewH83();camera.updateProjectionMatrix();R.setSize(viewW83(),viewH83())});

// V10: the working tap is at the back right of the walk-in bar.
const tapX=-1.52,tapZ=-5.15,pintBase=1.417,pintHeight=.24;
const pintGlass=new T.MeshPhysicalMaterial({color:0xe5e9d8,roughness:.16,metalness:.06,transparent:true,opacity:.27,side:T.DoubleSide});
const mug=mesh(new T.CylinderGeometry(.104,.080,pintHeight,24,1,true),pintGlass,tapX,pintBase+pintHeight/2,tapZ,false);
mesh(new T.TorusGeometry(.102,.009,6,24),pintGlass,tapX,pintBase+pintHeight,tapZ,false).rotation.x=Math.PI/2;
mesh(new T.TorusGeometry(.064,.013,6,16),pintGlass,tapX+.097,pintBase+.128,tapZ,false);
mesh(new T.CylinderGeometry(.081,.081,.017,24),pintGlass,tapX,pintBase+.008,tapZ,false);
const beer=mesh(new T.CylinderGeometry(.094,.074,1,24),0xc98b2f,tapX,pintBase,tapZ,false);beer.visible=false;
const foam=mesh(new T.SphereGeometry(1,17,9),0xf3e7c8,tapX,pintBase,tapZ,false);foam.scale.set(.095,.022,.095);foam.visible=false;
const flow=mesh(new T.CylinderGeometry(.016,.017,1,12),0xdd9c36,tapX,1.66,tapZ,false);flow.visible=false;
tube([tapX,1.41,-5.43],[tapX,1.77,-5.43],.052,0xa9a89a);
tube([tapX,1.77,-5.43],[tapX,1.77,tapZ],.040,0xc0bcb2);
tube([tapX,1.77,tapZ],[tapX,1.71,tapZ],.035,0xa6a196);
const lever=box(tapX,1.914,-5.42,.067,.219,.068,0x514139);
let pourWhen=-1,poured=false;
const promptEl=document.getElementById('pourHint');
function canPour(){return mode!=='overview'&&Math.hypot(camera.position.x-tapX,camera.position.z-tapZ)<2.05&&camera.position.z>tapZ+.45&&camera.position.z<tapZ+2.10}
function startPour(t=performance.now()){if(pourWhen>=0||!canPour())return false;pourWhen=t;poured=false;return true}
let pourSfxAt77=-2000;
function tickPour(t){
 const there=canPour();promptEl.hidden=!there&&pourWhen<0;
 if(pourWhen>=0){const f=Math.max(.015,Math.min(1,(t-pourWhen)/2650)),hh=.205*f;
 if(game16&&audio?.state==='running'&&f<1&&t>pourSfxAt77){pourSfxAt77=t+170;soundBurst45(audio.currentTime+.012,1150+f*360,.125,.095,0);if(f>.36)soundBurst45(audio.currentTime+.052,1780,.078,.034,.01);}
 beer.visible=true;beer.scale.y=hh;beer.position.y=pintBase+.012+hh/2;
 foam.visible=true;foam.scale.y=.012+f*.013;foam.position.y=pintBase+.009+hh;
 const top=1.717,bottom=foam.position.y+.012;flow.visible=f<1;flow.scale.y=Math.max(.015,top-bottom);flow.position.y=(top+bottom)/2;lever.rotation.x=.44;
 if(f>=1){pourWhen=-1;poured=true;lever.rotation.x=0;}}
 promptEl.textContent=pourWhen>=0?'Čepuje se…':poured?'Akce · vypít pivo':'Akce · objednat pivo';
}
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!e.repeat&&startPour())e.preventDefault()});
promptEl.onclick=()=>game16?newBeer32(performance.now()):startPour();
function pinball(x,z){box(x,.82,z,.63,.94,1.21,0x302a2b,true);box(x,1.57,z-.50,.65,.78,.15,0x2d292b);
 box(x,1.28,z,.59,.041,1.13,0x9e7852).rotation.x=.12;board('PINBALL',x,1.62,z-.419,.56,.27,'#56364e','#ffbe56');
 for(let i=0;i<8;i++){let px=x-.20+rand()*.40,pz=z-.37+rand()*.72;box(px,1.33,pz,.085,.033,.08,[0xd2a83c,0x816da0,0x6da6a0][i%3]);}
 for(let f of [-1,1])box(x+f*.21,.24,z+.4,.07,.45,.075,0x6d6053);
}
pinball(-6.48,-4.83);
board('ČEPOVANÉ',1.31,1.92,-7.14,.91,.30,'#302b2d','#e3d6ae');
for(const a of [-4.78,-.44]){tube([a,2.24,-2.53],[a+.57,2.62,-2.53],.079,0x795b43);}


// V11: adult fictional guests, ordinary table talk, Poutník parasols and pallet seating.
const crowd=[], seatGroups=[];
const glassmat=new T.MeshPhysicalMaterial({color:0xe9e5d7,roughness:.22,transparent:true,opacity:.27,side:T.DoubleSide});
function tableBeer(x,z,y){mesh(new T.CylinderGeometry(.062,.052,.154,12,1,true),glassmat,x,y+.078,z,false);mesh(new T.CylinderGeometry(.055,.046,.112,12),0xc6832b,x,y+.060,z,false);mesh(new T.CylinderGeometry(.055,.055,.022,12),0xf1dfb8,x,y+.126,z,false);mesh(new T.TorusGeometry(.04,.008,5,12),glassmat,x+.067,y+.080,z,false);}
function guestShade(x,z,col){
 const c=document.createElement('canvas');c.width=512;c.height=512;const v=c.getContext('2d');v.fillStyle=col;v.fillRect(0,0,512,512);v.strokeStyle='#e3d2a370';v.lineWidth=7;v.strokeRect(17,17,478,478);
 for(let i=0;i<4;i++){v.save();v.translate(256,256);v.rotate(i*Math.PI/2);v.fillStyle='#efe4c5';v.beginPath();v.arc(0,123,52,0,Math.PI*2);v.fill();v.strokeStyle=col;v.lineWidth=3;v.beginPath();v.arc(0,123,42,0,Math.PI*2);v.stroke();v.fillStyle=col;v.font='900 22px Georgia';v.textAlign='center';v.fillText('POUTNÍK',0,128);v.fillStyle='#f0e2c6';v.font='bold 30px Georgia';v.fillText('PIVOVAR POUTNÍK',0,227,280);v.restore()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const g=new T.BufferGeometry(),verts=[-1.91,2.38,-1.91,1.91,2.38,-1.91,1.91,2.38,1.91,-1.91,2.38,1.91,0,3.15,0];g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1,.5,.5],2));g.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]);g.computeVertexNormals();
 mesh(g,new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.94}),x,0,z).userData.cover55=true;tube([x,.07,z],[x,3.15,z],.032,0x535348);
}
function lowPalletSet(x,z){for(let dx of [-.60,.60])pallets(x+dx,z,4);for(let i=0;i<7;i++)box(x,z*0+.775,z-.34+i*.114,2.27,.092,.103,0x8e704f,true);
 for(let d of [-.69,.69]){for(let dx of [-.57,.57])pallets(x+dx,z+d,2);box(x,.432,z+d,2.17,.102,.41,0xa88761,true);}}
const smokeCanvas=document.createElement('canvas');smokeCanvas.width=smokeCanvas.height=64;const sm=smokeCanvas.getContext('2d'),sg=sm.createRadialGradient(32,32,1,32,32,31);sg.addColorStop(0,'rgba(226,228,219,.58)');sg.addColorStop(.38,'rgba(216,220,218,.27)');sg.addColorStop(1,'rgba(205,214,220,0)');sm.fillStyle=sg;sm.fillRect(0,0,64,64);const fogTex=new T.CanvasTexture(smokeCanvas);
const crowdLines=[['Hele, poslední jízda a pak už fakt domů.','To jsi říkal před dvěma pivama.'],['Kdo mi zas posunul židli?','Ta židle je paleta, kámo.'],['Dáš ještě jedno?','Jo, ale teď už fakt jenom posedím.'],['Slyšíš ty bicí?','Jo. Vedle nich už skoro neslyším sám sebe.'],['Kde mám kolo?','Přímo před tebou. Ne, ne to růžový.']];
const tops=[0x495063,0x65594f,0x8d6054,0x9b947e,0x557174,0x42413c,0x6a5563,0x77835b];
const skins=[0xc4916c,0xb47c5f,0xd3a27e,0x86543e,0xbf8467], hairs=[0x3f302b,0x5c4232,0x322c2c,0xa17d53,0x6e5140];
function ovalLocal(g,size,pos,col){let u=new T.Mesh(new T.SphereGeometry(1,11,8),mat(col));u.position.set(...pos);u.scale.set(...size);u.castShadow=u.receiveShadow=true;g.add(u);return u}
function plank(g,dim,pos,col){let u=new T.Mesh(new T.BoxGeometry(...dim),mat(col));u.position.set(...pos);u.castShadow=true;g.add(u);return u}
function limb(g,a,b,width,col){let p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p);let o=new T.Mesh(new T.CapsuleGeometry(width,Math.max(.001,v.length()-width*1.1),4,7),mat(col));o.position.copy(p.lerp(q,.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.castShadow=true;g.add(o);return o}
function seated(x,z,sign,i,smoker,joint=false){smoker=crowd.length%2===0;joint=joint&&smoker;
 let root=new T.Group();scene.add(root);root.position.set(x,0,z);root.rotation.y=sign>0?Math.PI:0;
 const shirt=tops[i%tops.length],skin=skins[i%skins.length],hair=hairs[(i*3)%hairs.length],pants=[0x3c4755,0x62544b,0x404547,0x536064][i%4];
 for(let k of [-1,1]){limb(root,[k*.107,.49,.015],[k*.127,.445,.255],.081,pants);limb(root,[k*.127,.445,.255],[k*.133,.115,.271],.067,pants);ovalLocal(root,[.076,.058,.127],[k*.133,.075,.334],i%3?0x4c4946:0x807b72);}
 const upper=new T.Group();root.add(upper);upper.position.y=.48;
 ovalLocal(upper,[.196+(i%3)*.008,.242,.106],[0,.209,.017],shirt);
 limb(upper,[0,.36,0],[0,.43,.005],.064,skin);
 const head=new T.Group();upper.add(head);head.position.set(0,.514,.025);
 ovalLocal(head,[.109,.133,.107],[0,0,0],skin);
 ovalLocal(head,[.114,.083,.106],[0,.057,-.012],hair);
 if(i%4===0)ovalLocal(head,[.13,.052,.122],[0,.097,-.003],0x383c46);
 if(i%4===1)ovalLocal(head,[.105,.142,.065],[0,-.013,-.070],hair);
 if(i%4===2)ovalLocal(head,[.074,.039,.037],[0,-.069,.082],hair);
 for(let k of [-1,1]){ovalLocal(head,[.023,.024,.013],[k*.042,.014,.091],0xc7ad93);ovalLocal(head,[.009,.011,.008],[k*.043,.014,.105],0x343032);ovalLocal(head,[.018,.032,.019],[k*.106,-.011,-.003],skin)}
 ovalLocal(head,[.022,.028,.021],[0,-.018,.105],skin);
 const jaw=ovalLocal(head,[.028,.009,.012],[0,-.050,.102],0x70483b);
 limb(upper,[-.17,.30,.015],[-.208,.112,.145],.058,shirt);limb(upper,[-.208,.112,.145],[-.136,.122,.287],.036,skin);
 const arm=new T.Group();upper.add(arm);arm.position.set(.17,.30,.019);
 limb(arm,[0,0,0],[.045,-.168,.064],.054,shirt);limb(arm,[.045,-.168,.064],[-.021,-.078,.220],.036,skin);
 ovalLocal(arm,[.039,.028,.040],[-.021,-.078,.228],skin);
 if(smoker){limb(arm,[-.041,-.045,.252],[-.073,-.015,joint?.330:.306],joint?.009:.0065,joint?0xc7b99b:0xe3dcc8);ovalLocal(arm,[.008,.007,.008],[-.073,-.015,.306],0xbe6141)}
 const wisps=[];if(smoker)for(let k=0;k<4;k++){const m=new T.SpriteMaterial({map:fogTex,color:0xdfdfd8,transparent:true,opacity:0,depthWrite:false});const a=new T.Sprite(m);scene.add(a);wisps.push(a)}
 crowd.push({root,upper,head,jaw,arm,wisps,i});
}
const places=[
 {x:25.04,z:5.61,h:.83,pallet:true,smoke:1},
 {x:19.24,z:7.55,h:.83,pallet:true,smoke:0},
 {x:6,z:0,h:.93,old:true,smoke:1,shade:'#5d7852'},
 {x:15,z:5,h:.93,old:true,smoke:0,shade:'#c7a746'},
 {x:-2,z:3,h:.93,old:true,smoke:2,shade:'#647e54'},
 {x:12.91,z:7.44,h:.86,old:true,smoke:0}];
let gi=0;
for(const [j,g] of places.entries()){
 const rm88=g.x===19.24||g.x===6, mark88=scene.children.length, solidMark88=solids.length;
 if(g.pallet)lowPalletSet(g.x,g.z);if(g.shade)guestShade(g.x,g.z,g.shade);
 else if(j===0)guestShade(g.x-.08,g.z-.03,'#a6914d');
 for(let i=0;i<3;i++){let s=i===2?-1:1,dx=i===0?-.63:i===1?.63:-.08,off=g.pallet?.69:.79;
 seated(g.x+dx,g.z+s*off,s,gi++,i===g.smoke);tableBeer(g.x+dx*.79,g.z+s*.21,g.h);}
 if(rm88){for(const o of scene.children.slice(mark88)){o.visible=false;removedGeom88.add(o);}solids.splice(solidMark88);}else seatGroups.push({x:g.x,z:g.z,n:j});
}
const toast=document.getElementById('talking'),voiceButton=document.getElementById('voice');
let voice=false,activeTalk=-1,talkSince=-1,voicesPlayed=-1;
voiceButton.onclick=()=>{voice=!voice;voiceButton.textContent=voice?'Hlasy: zap.':'Hlasy: vyp.';if(!voice&&'speechSynthesis' in window)window.speechSynthesis.cancel()};
function crowdTick(t){
 const tip=new T.Vector3(-.073,-.015,.306);
 for(const a of crowd){let w=t*.002+a.i*1.77;const gesture=Math.sin(w), inhale=a.wisps.length?(Math.sin(t*.00103+a.i*.731)>.52?1:0):0;
 a.head.rotation.y=gesture*.22;a.head.rotation.x=Math.sin(w*.62)*.049;a.upper.rotation.z=Math.sin(w*.55)*.062;a.upper.rotation.x=.021+Math.sin(w*.71)*.051;
 a.arm.rotation.x=-(.13+gesture*.23+inhale*.68);a.arm.rotation.z=.10+gesture*.18;a.jaw.scale.y=.006+.015*Math.max(0,Math.sin(t*.019+a.i)*Math.sin(w));
 if(a.wisps.length){const p=a.arm.localToWorld(tip.clone());for(let k=0;k<a.wisps.length;k++){let s=a.wisps[k],u=((t*.00051+k*.22+a.i*.18)%1);s.position.set(p.x+.26*u+.08*Math.sin(u*6+a.i),p.y+u*.88,p.z+.12*u);s.scale.setScalar(.13+.69*u);s.material.opacity=(1-u)*.53*Math.max(.2,Math.sin(u*Math.PI));}}}
 if(frame55){toast.hidden=true;return;}const near=mode==='overview'?null:seatGroups.map(g=>[Math.hypot(g.x-camera.position.x,g.z-camera.position.z),g]).sort((a,b)=>a[0]-b[0])[0];
 if(!near||near[0]>4.25){toast.hidden=true;activeTalk=-1;return;}
 const g=near[1];if(activeTalk!==g.n){activeTalk=g.n;talkSince=t;voicesPlayed=-1}
 const cycle=(t-talkSince)%17000,li=Math.floor(cycle/4600);toast.hidden=li>1;
 if(li<=1){const line=crowdLines[g.n%crowdLines.length][li];toast.textContent=line;
 if(voice&&voicesPlayed!==li&&'speechSynthesis' in window){voicesPlayed=li;const cv=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('cs'));if(cv){const say=new SpeechSynthesisUtterance(line);say.voice=cv;say.lang='cs-CZ';say.rate=.96;say.pitch=li?1.12:.9;if(!window.speechSynthesis.speaking)window.speechSynthesis.speak(say);}}}
 else voicesPlayed=-1;
}


// V12: a full evening at Na Dráze.
const brass=0xc6a460;
function person(x,z,y,i,kind,heading=0){const r=new T.Group();scene.add(r);r.position.set(x,y,z);r.rotation.y=heading;const top=kind==='mc'?0xb95635:kind==='bar'?0x34323a:tops[i%tops.length], skin=skins[i%skins.length], ho=kind==='bar'?0xd6ac61:kind==='mc'?0x956d4a:hairs[i%5];const b=new T.Group();r.add(b);b.position.y=.79;
 const hh=new T.Group();b.add(hh);hh.position.set(0,.70,.025);ovalLocal(hh,[.125,.149,.112],[0,0,.0],skin);ovalLocal(hh,[.131,.075,.113],[0,.077,-.026],ho);
 if(kind==='mc'||kind==='bar'){for(let d of [-1,1])ovalLocal(hh,[.063,kind==='mc'?.247:.158,.076],[d*.10,-.088,-.032],ho);ovalLocal(hh,[.108,kind==='mc'?.239:.105,.061],[0,-.153,-.066],ho)}
 if(kind==='mc'){ovalLocal(hh,[.094,.139,.053],[0,-.152,.090],0xa47a52);ovalLocal(hh,[.091,.026,.025],[0,-.038,.106],0x745137);for(let j=0;j<7;j++)limb(hh,[(j-3)*.022,-.091,.126],[(j-3)*.016,-.256-(j%2)*.021,.096],.014,[0x9a704a,0xb48b62,0x77583e][j%3]);}
 if(kind==='dj'||kind==='skate'||kind==='dance'||(kind==='queue'&&i%2===0)){ovalLocal(hh,[.142,.055,.124],[0,.105,-.003],kind==='dj'?0x425969:top);plank(hh,[.186,.026,.122],[0,.073,.137],top);}
 if(kind==='sleep'){for(let i=0;i<5;i++)ovalLocal(hh,[.017,.09,.024],[0,.121,-.07+i*.042],0xa24e53)}
 for(let d of [-1,1]){ovalLocal(hh,[.018,.021,.015],[d*.052,.010,.100],0xdccaad);ovalLocal(hh,[.009,.011,.008],[d*.052,.009,.112],0x322c31);}
 const mouth=ovalLocal(hh,[.026,.009,.011],[0,-.052,.114],0x623d33);
 ovalLocal(b,[kind==='bar'?.165:.201,.275,.126],[0,.285,0],top);plank(b,[.25,.25,.056],[0,.009,.04],top);
 const arms=[],legs=[];for(let d of [-1,1]){
 const a=new T.Group();b.add(a);a.position.set(d*.161,.429,0);limb(a,[0,0,0],[d*.046,-.205,.031],.059,top);limb(a,[d*.046,-.205,.031],[d*.006,-.306,.167],.041,skin);ovalLocal(a,[.044,.034,.052],[d*.005,-.303,.177],skin);arms.push(a);
 const l=new T.Group();r.add(l);l.position.set(d*.089,.79,0);limb(l,[0,0,0],[d*.006,-.340,.041],.087,kind==='mc'?0x8c9295:0x44484e);limb(l,[d*.006,-.326,.041],[d*.01,-.694,0],.061,kind==='skate'||kind==='dance'?skin:0x60636b);
 if(kind==='skate'||kind==='dance'){limb(l,[.01,-.718,0],[.01,-.54,.014],.064,0xe5ddd0);for(let h of [-.576,-.603]){let so=new T.Mesh(new T.CylinderGeometry(.065,.065,.016,9),mat(top));so.position.set(.01,h,.014);l.add(so)}}
 ovalLocal(l,[.077,.059,.129],[d*.01,-.729,.065],0x272b31);legs.push(l);}
 return {r,b,hh,mouth,arms,legs,kind,i,y,x,z};}
const stageX=25.9,stageZ=-13.30;
box(stageX,.225,-13.75,6.31,.30,2.50,0x493930,true);box(stageX,.844,stageZ,4.42,.97,1.05,0x28272c,true);box(stageX,1.355,stageZ,4.53,.1,1.10,0x554847);
const wheelsDJ=[];
for(let i=0;i<4;i++){let x=24.38+i*.96;box(x,1.443,stageZ,.73,.079,.60,i%2?0xa9a39d:0x343139);let d=mesh(new T.CylinderGeometry(.245,.245,.023,24),i%3?0x202126:0xb2494f,x,1.499,stageZ,false);let spot=mesh(new T.CircleGeometry(.05,18),0xc7b68b,x+.089,1.516,stageZ+.05,false);spot.rotation.x=-Math.PI/2;wheelsDJ.push([d,spot,x]);tube([x+.286,1.49,stageZ-.20],[x+.16,1.514,stageZ+.017],.012,0xbbafa4);}
for(let x of [24.89,26.83]){box(x,1.46,stageZ-.26,.32,.052,.28,0x423e45);for(let n=0;n<12;n++)box(x+(n%4-1.5)*.064,1.493,stageZ-.32+Math.floor(n/4)*.06,.027,.014,.025,n%3?0xb4a292:0xce7965)}
for(let x of [22.96,29.03]){box(x,1.05,-12.96,.68,1.15,.62,0x262731,true);for(let y of [.91,1.37]){let d=mesh(new T.CylinderGeometry(.222,.222,.065,18),0x11151c,x,y,-12.62,false);d.rotation.x=Math.PI/2}}
const cast12=[person(24.68,-14.12,.34,0,'dj'),person(26.76,-14.13,.34,1,'dj')];
const mc12=person(25.71,-11.27,.06,2,'mc',.03);cast12.push(mc12);
const mike=new T.Group();mc12.arms[0].add(mike);mike.position.set(-.008,-.287,.193);limb(mike,[0,0,0],[0,.171,.0],.026,0x3e3a42);ovalLocal(mike,[.034,.046,.035],[0,.172,.003],0x5d5b62);
for(const [x,z,i] of [[22.86,-9.1,2],[24.35,-8.65,5],[26.67,-8.78,1],[28.33,-9.4,7],[27.49,-7.77,3]])cast12.push(person(x,z,.03,i,'dance',Math.PI+.2));
for(const [x,z,i] of [[-2.95,-3.95,1],[-.65,-3.93,3],[-.42,-2.58,4],[-.34,-1.62,6],[-4.3,1.30,7],[8.65,-3.25,4],[12.35,3.8,5],[16.65,-5.01,2]]){let p=person(x,z,.03,i,'queue',z<0?Math.PI:.5);cast12.push(p);if(z>-4){let a=p.arms[1];ovalLocal(a,[.062,.087,.059],[.01,-.251,.211],0xd69a46);ovalLocal(a,[.060,.018,.056],[.01,-.183,.211],0xf3e7c7);}}
for(const [x,i] of [[-2.2,3],[-.69,1]])cast12.push(person(x,-6.20,.12,i,'bar',.04));
const sleepy=person(3.21,4.62,.19,4,'sleep');sleepy.r.rotation.set(0,.07,Math.PI/2);sleepy.r.position.y=.22;sleepy.arms[1].rotation.z=-.42;
for(const [x,z] of [[-3.54,-5.37],[-.93,-5.36],[.23,-5.45],[6.06,.20],[15.51,5.17],[24.71,5.52],[-2.65,3.15]]){let y=z< -5?1.417:.938;mesh(new T.TorusGeometry(.074,.023,5,14),0x777878,x,y+.014,z,false).rotation.x=-Math.PI/2;box(x,y+.011,z,.095,.023,.09,0x505054);}
for(const x of [-3.65,-.69,0.2])tableBeer(x,-5.23,1.403);
const skaters=[person(29,1.75,0,0,'skate'),person(30,2.91,0,5,'skate')];
const decks=skaters.map((p,i)=>{const a=new T.Group();scene.add(a);plank(a,[.23,.035,.76],[0,.108,0],i?0xbe7960:0x82a1a0);for(let z of [-.24,.24])for(let x of [-.103,.103])ovalLocal(a,[.044,.042,.042],[x,.062,z],0xe8cb8f);return a});
for(const [i,x,z] of [[0,5.08,-2.16],[1,6.11,-2.46],[2,5.73,-3.09],[3,13.55,-4.7],[4,14.22,-6.4],[5,18.05,-3.14],[6,20.5,-2.37],[7,-9.2,1.33],[8,7.40,5.45]]){const start=scene.children.length;cycle(0,0,0,[0xaf595d,0x679293,0x6a6950,0xbfb597][i%4],1);const qq=scene.children.slice(start),g=new T.Group();scene.add(g);for(const o of qq)g.add(o);g.position.set(x,.04,z);g.rotation.y=(i%3-.8)*.21;}
const dogs=[];
for(let i=0;i<4;i++){const r=new T.Group();scene.add(r);const col=[0x77543b,0x393435,0xbf9770,0xa9a294][i],head=new T.Group();r.add(head);head.position.set(0,.286,.24);ovalLocal(r,[.145,.136,.263],[0,.26,0],col);ovalLocal(r,[.106,.12,.166],[0,.233,.087],i===0?0xab9b82:col);ovalLocal(head,[.126,.130,.122],[0,.059,0],col);ovalLocal(head,[.085,.06,.086],[0,.033,.108],i===0?0x49382e:col);ovalLocal(head,[.04,.031,.023],[0,.061,.17],0x29272b);
 for(const d of [-1,1]){ovalLocal(head,[.039,.09,.050],[d*.098,.055,-.02],col);ovalLocal(head,[.024,.022,.011],[d*.055,.091,.100],0x211e21)}
 if(i===0)for(let k=0;k<29;k++){let a=k*.23;let node=ovalLocal(head,[.020,.046,.024],[Math.sin(a)*.116,.065+Math.sin(k*2)*.055,Math.cos(a)*.10],k%3?0x957151:0xac8c69);node.rotation.z=a}
 const collar=new T.Mesh(new T.TorusGeometry(.109,.015,5,14),mat([0xa63d4d,0x6e8aa7,0xbfa45c,0x7d5964][i]));collar.position.set(0,.284,.183);r.add(collar);
 const legs=[];for(let j=0;j<4;j++){let g=new T.Group();r.add(g);g.position.set(j%2?.103:-.103,.206,j<2?.173:-.165);limb(g,[0,0,0],[0,-.150,.021],.035,col);ovalLocal(g,[.043,.031,.055],[0,-.176,.031],col);legs.push(g)}
 const tail=new T.Group();r.add(tail);tail.position.set(0,.274,-.22);limb(tail,[0,0,0],[0,.133,-.15],.030,col);
 const paths=[[[-9,2],[-7,.1],[-2,.1],[.7,1.2],[-3,1.9],[-8,4]],[[5,-2],[7,-2.4],[11,-3],[14,-3],[16,-4.4],[12,-5.05]],[[14,2.9],[17,2],[20,3.6],[19.9,.45],[16,1.7]],[[4,4.65],[1.5,5.2],[-3.4,5.35],[-5.25,3.8],[-.2,3.9]]][i];
 for(const p of paths){}
 dogs.push({r,head,tail,legs,path:new T.CatmullRomCurve3(paths.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal')});}
const foX=-6.66,foZ=-2.69;
box(foX,.86,foZ,1.34,.27,.68,0x5d423a,true);box(foX,1.011,foZ,1.22,.028,.565,0x5d805b);
for(let x of [-.57,.57])for(let z of [-.273,.273])box(foX+x,.446,foZ+z,.09,.856,.088,0x36333a);
for(let i=0;i<8;i++){const x=foX-.57+i*.16;tube([x,1.061,foZ-.445],[x,1.061,foZ+.44],.014,0xa2a0a1);for(let z of [-.16,0,.16])box(x,1.043,foZ+z,.036,.105,.032,i%2?0xbd6b65:0xc2b15c)}
const barrelX=.37,barrelZ=-.95,metal=new T.MeshStandardMaterial({color:0x6a4230,roughness:.72,metalness:.37,side:T.DoubleSide});
mesh(new T.CylinderGeometry(.35,.34,.81,25,1,true),metal,barrelX,.49,barrelZ);
for(let y of [.10,.43,.89])mesh(new T.TorusGeometry(.345,.023,6,25),0x4c3b35,barrelX,y,barrelZ).rotation.x=-Math.PI/2;
mesh(new T.CylinderGeometry(.338,.338,.039,25),0x3a3027,barrelX,.116,barrelZ,false);
solids.push([barrelX-.37,barrelX+.37,barrelZ-.37,barrelZ+.37]);
const flameMat=[0xff9928,0xda5635,0xffd065].map(v=>new T.MeshStandardMaterial({color:v,emissive:v,emissiveIntensity:1.55,roughness:.7,transparent:true,opacity:.88}));
const flames=[];const bSmoke=[];for(let i=0;i<10;i++){let a=i*2.39,x=Math.cos(a)*.19,z=Math.sin(a)*.19;let u=mesh(new T.ConeGeometry(.102,.60,6),flameMat[i%3],barrelX+x,.67,barrelZ+z,false);flames.push(u);let sp=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0x565654,transparent:true,depthWrite:false,opacity:0}));scene.add(sp);bSmoke.push(sp);}
const fire=new T.PointLight(0xff9f40,4,5,2);fire.position.set(barrelX,.97,barrelZ);scene.add(fire);
// Yellow open metal stairs climb to the veranda, separate from the eastern concrete stairway.
const ys={a:3.34,b:8.18,z:-9.03,half:.51,h:3.24,n:20};
function insideYS(x,z){return x>=ys.a&&x<ys.b&&Math.abs(z-ys.z)<=ys.half}
function insideVeranda(x,z){return x>=ys.b&&x<=12.54&&z>=-12.40&&z<=-8.63}
function northLevel(x,z){if(insideYS(x,z))return Math.min(ys.h,(Math.floor((x-ys.a)*ys.n/(ys.b-ys.a))+1)*ys.h/ys.n);return insideVeranda(x,z)&&camera.position.y>3.1?ys.h:-1}
for(let j=0;j<ys.n;j++){let dx=(ys.b-ys.a)/ys.n,x=ys.a+(j+.50)*dx,y=(j+1)*ys.h/ys.n;box(x,y-.025,ys.z,dx*.92,.045,ys.half*2,0xd4b843);for(let k=0;k<4;k++)box(x,y+.005,ys.z-.34+k*.23,dx*.84,.014,.043,0x8d8350)}
for(let z of [ys.z-ys.half,ys.z+ys.half]){tube([ys.a,.1,z],[ys.b,3.19,z],.081,0xc0a43b);tube([ys.a,.89,z],[ys.b,4.13,z],.033,0xdfc346);for(let j=0;j<6;j++){let x=ys.a+(ys.b-ys.a)*j/5,y=j*ys.h/5;tube([x,y,z],[x,y+.86,z],.027,0xe0c643)}}
box(8.35,3.169,-8.94,.52,.139,1.02,0xc5a94b);
// Walk-in toilets under the balcony, entrance on the west wall.
box(11.13,1.49,-13.60,5.72,2.98,.16,0xc5ad42,true);
box(13.96,1.49,-11.55,.16,2.98,4.08,0xbfa341,true);box(12.52,1.03,-11.60,.14,2.06,1.17,0x80796b,true);
box(8.69,1.49,-9.47,1.05,2.98,.14,0xc7ac47,true);box(12.43,1.49,-9.47,3.10,2.98,.14,0xc7ac47,true);box(10.02,2.67,-9.47,1.65,.62,.14,0xc7ac47);
box(8.28,1.49,-12.53,.16,2.98,2.09,0xb6a747,true);
box(8.28,1.36,-9.62,.16,2.70,.41,0xb6a747,true);
box(8.28,2.51,-10.65,.18,.57,1.64,0xcab251);
box(11.13,.015,-11.54,5.74,.08,4.08,0x696b64);
box(10.83,1.19,-12.22,.073,2.37,2.25,0xc0bca7,true);
for(let k=0;k<2;k++){
 const x=k?11.60:9.55,z=-12.94,por=0xe6e1d1;
 box(x,.65,z-.38,.46,.47,.21,por,true);mesh(new T.CylinderGeometry(.233,.175,.28,16),por,x,.389,z+.019,false);mesh(new T.TorusGeometry(.20,.033,6,16),por,x,.549,z+.02,false).rotation.x=Math.PI/2;
 // Hnědá clona odstraněna, aby nebránila výhledu na pisoár.
}
for(let z of [-11.89,-11.18]){box(12.408,.84,z,.228,.46,.28,0xdfdfd5);mesh(new T.SphereGeometry(.149,12,8),0xd7d5ca,12.278,.718,z,false).scale.set(.65,.92,1);}
board('DÁMY',9.52,1.98,-12.16,.60,.21,'#c7c1aa','#352c27');board('PÁNI',11.58,1.98,-12.16,.62,.21,'#c7c1aa','#352c27');
const stall=person(11.68,-12.61,.06,1,'sleep',.42);stall.r.scale.setScalar(.91);stall.arms[0].rotation.x=-.48;
const wcGlow=new T.PointLight(0xf1df95,8,7,2);wcGlow.position.set(10.4,2.6,-11.0);scene.add(wcGlow);
// Original loop: drum machine and bass, with distance-based gain from the pergola.
let audio=null,amp=null,noise=null,nextBeat=0,beatStep=0,music=false,timer=null;
const tracks=document.getElementById('djAudio'), rapText=document.getElementById('rapText');
function tone(f,end,len,t,v,type='sine'){const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(28,end),t+len);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(amp);o.start(t);o.stop(t+len+.01)}
function hit(t,hi,len,v){const s=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();s.buffer=noise;f.type='highpass';f.frequency.value=hi;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f);f.connect(g);g.connect(amp);s.start(t);s.stop(t+len+.01)}
function pump(){if(!music||!audio)return;while(nextBeat<audio.currentTime+.14){const i=beatStep%16,t=nextBeat+(i%2?.028:0);
 if([0,5,8,10,14].includes(i))tone(119,43,.23,t,.77);
 if(i===4||i===12){hit(t,950,.13,.61);tone(166,112,.07,t,.16,'triangle')}
 if(i%2===0||i===15)hit(t,7600,i===15?.12:.051,i%4?.18:.24);
 if([0,3,7,8,13].includes(i)){const n={0:55,3:55,7:65.41,8:49,13:43.65}[i];tone(n,n,.245,t,.33,'triangle')}
 if([2,10].includes(i))for(const n of [220,261.63,329.63])tone(n,n,.31,t,.032,'triangle');
 nextBeat+=60/88/4;beatStep++}}
async function setMusic(on){if(!on){for(const x of [beat56,rapRecord57,mcClip20,streetRap80,rubLoop71,rubScratch71])x?.pause();music=false;stageGain85=0;clearInterval(timer);if(audio&&amp)amp.gain.setTargetAtTime(0,audio.currentTime,.12);tracks.textContent='Zapnout hip hop';return true;}
 music=true;stageGain85=.20;tracks.textContent='Vypnout hip hop';try{startStage85();beatStep=0;nextBeat=audio?audio.currentTime+.065:0;clearInterval(timer);timer=null;return true;}catch{tracks.textContent='Zapnout hip hop';music=false;return false;}}

tracks.onclick=()=>setMusic(!music);
const lyrics=['Naše věc crew, brněnský reprezent!','Naše věc crew, brněnský reprezent!','Naše věc crew. Brno hardcore!'];
let saidRap=-1;
function lifeTick(t){
 const phase=t/1000*88/60;
 for(const a of cast12){const w=phase*Math.PI*2+a.i*.71, strong=a.kind==='dance'||a.kind==='mc',d=a.kind==='dj',bar=a.kind==='bar';
 a.b.position.y=.79+(strong?.065:.013)*Math.sin(w);a.b.rotation.z=(strong?.18:.024)*Math.sin(w*.5);a.hh.rotation.y=.17*Math.sin(w*.39);a.hh.rotation.x=(d?.13:.055)*Math.sin(w);
 a.arms[0].rotation.x=a.kind==='mc'?-1.31+Math.sin(w)*.12:(d||bar?-.77:strong?-.22:-.38)+Math.sin(w)*(strong?.54:.17);
 a.arms[1].rotation.x=(d||bar?-.51:-.36)+Math.sin(w+.9)*(strong?.62:.17);
 a.mouth.scale.y=.006+(a.kind==='mc'?1:.35)*.018*Math.max(0,Math.sin(t*.027+a.i));
 if(a.kind==='dance'){a.r.position.x=a.x+Math.sin(w*.49)*.16;a.r.position.z=a.z+Math.cos(w*.45)*.13;a.legs[0].rotation.x=.20*Math.sin(w);a.legs[1].rotation.x=-a.legs[0].rotation.x;} }
 for(let i=0;i<wheelsDJ.length;i++){let [d,l,x]=wheelsDJ[i],a=phase*1.35+i;d.rotation.y=a;l.position.x=x+.092*Math.cos(a);l.position.z=stageZ+.092*Math.sin(a)}
 for(let i=0;i<skaters.length;i++){let a=skaters[i],m=t*.00114+i*1.87,x=Math.sin(m)*3.52,z=ramp.z+(i?1.12:-.89),y=rampY(x),lean=Math.atan((rampY(x+.035)-rampY(x-.035))/.07);a.r.position.set(ramp.x+x,y+.146,z);a.r.rotation.y=Math.cos(m)>0?Math.PI/2:-Math.PI/2;a.b.position.y=.72+.054*Math.cos(m*2);a.b.rotation.z=-lean*.43;a.arms[0].rotation.z=.64;a.arms[1].rotation.z=-.54;a.legs[0].rotation.x=.15+.22*Math.sin(m*2);a.legs[1].rotation.x=-.10+.16*Math.cos(m*2);decks[i].position.set(ramp.x+x,y,z);decks[i].rotation.set(0,0,lean);decks[i].rotateY(Math.PI/2);}
 for(const [i,a] of dogs.entries()){const u=(t/(6800+1700*i)+i*.231)%1, p=a.path.getPointAt(u),v=a.path.getTangentAt(u);a.r.position.copy(p);a.r.position.y=.024+.027*Math.abs(Math.sin(t*.016+i));a.r.rotation.y=Math.atan2(v.x,v.z);a.tail.rotation.y=.44*Math.sin(t*.014+i);a.head.rotation.z=.078*Math.sin(t*.005+i);a.legs.forEach((g,j)=>g.rotation.x=.52*Math.sin(t*.018+i+((j===0||j===3)?0:Math.PI)));}
 for(const [i,f] of flames.entries()){f.scale.y=.42+.65*Math.max(0,Math.sin(t*.013+i*2.11));f.rotation.z=.10*Math.sin(t*.008+i);const u=(t*.00081+i*.173)%1,s=bSmoke[i];s.position.set(barrelX+.07+i*.012+u*.44,barrelZ,barrelZ);s.position.y=.84+u*1.79;s.position.z=barrelZ+u*.21+.10*Math.sin(u*6+i);s.scale.setScalar(.16+u*.79);s.material.opacity=.19*Math.sin(Math.PI*u);}
 fire.intensity=3.1+1.5*Math.sin(t*.013)+.9*Math.sin(t*.027);
 const D=Math.hypot(camera.position.x-stageX,camera.position.z-stageZ),byBar=Math.hypot(camera.position.x+2.03,camera.position.z+4.4);
 if(music&&audio&&amp)amp.gain.setTargetAtTime(Math.max(.04,(mode==='overview'?.28:byBar<4?.135:.44/(1+(D/8)**2))),audio.currentTime,.13);
 const verse=window.mcClip20&&!window.mcClip20.paused?Math.min(2,Math.floor(3*window.mcClip20.currentTime/(Number.isFinite(window.mcClip20.duration)?window.mcClip20.duration:9))):Math.floor(phase/4)%lyrics.length;rapText.hidden=isChosen40(mc12)||D>9.2||mode==='overview';rapText.textContent="MC Scissal: "+lyrics[verse];
 if(!frame55&&music&&voice&&(!window.mcClip20||window.mcClip20.paused)&&!rapText.hidden&&verse!==saidRap&&'speechSynthesis' in window){saidRap=verse;const cv=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('cs'));if(cv&&!speechSynthesis.speaking){const u=new SpeechSynthesisUtterance(lyrics[verse]);u.voice=cv;u.lang='cs-CZ';u.pitch=.74;u.rate=1.28;u.volume=.72;speechSynthesis.speak(u)}}
}


// V13: dense seating in the south-west, cycling workshop & boards.
const southwest=[
 {x:-7.48,z:6.24,sm:0,shade:'#526b4c'},
 {x:-4.68,z:7.45,sm:2},
 {x:-.98,z:7.12,sm:1,shade:'#a8914f'},
 {x:2.79,z:6.63,sm:0},
 {x:-7.31,z:3.37,sm:3,shade:'#637e57'},
 {x:2.65,z:2.85,sm:1}];
function palletChair(x,z,sign){for(let j of [-.22,.22])box(x+j,.31,z,.088,.47,.42,0x806444);for(let i=0;i<4;i++){box(x,.447,z-.176+i*.118,.57,.047,.095,[0x9d7e5d,0x846b51,0xa88761,0x745a42][i]);box(x,.51+i*.12,z+sign*.214,.58,.087,.048,i%2?0xa98c66:0x806746)}}
for(const [j,g] of southwest.entries()){
 lowPalletSet(g.x,g.z);if(g.shade)guestShade(g.x+.19,g.z,g.shade);
 for(let i=0;i<4;i++){const sign=i<2?1:-1,dx=i%2?.59:-.59, idx=crowd.length;
 const z=g.z+sign*(j%3===0?.81:.70);
 if(j%3===0)palletChair(g.x+dx,z,sign);
 seated(g.x+dx,z,sign,idx,i===g.sm,i===g.sm&&j%2===0);
 tableBeer(g.x+dx*.79,g.z+sign*.19,.834)}
 seatGroups.push({x:g.x,z:g.z,n:places.length+j});
}
const oldCrowdLine=crowdLines.length;
crowdLines.push(['Ten stůl je ještě ze tří palet.','A furt vydržel dýl než moje kolo.'],['Kdo jde za chvíli na rampu?','Já. Jen dopiju a hledám skejt.'],['Hele, támhle opravujou zadní kolo.','Výborně. Tak už mi brzdí aspoň jedno.']);
function parkedBike(x,z,a,c,tip=0){const start=scene.children.length;cycle(0,0,0,c,.98);const objects=scene.children.slice(start),g=new T.Group();scene.add(g);objects.forEach(o=>g.add(o));g.position.set(x,.04,z);g.rotation.set(0,a,tip)}
for(const [x,z,a,c,t] of [[-11.52,-2.61,-.58,0x495d83,-.06],[-11.15,-3.49,-1.28,0x7d8c65,0],[-10.73,-2.89,-1.49,0x9f4d57,.07],[-8.26,1.98,.49,0xc0ad8e,-.08],[-5.37,5.04,-.23,0x637b90,-.05],[.88,5.20,-.26,0x9d5861,.03],[4.19,7.85,.55,0xb7af76,-.08],[18.79,-7.40,-.22,0x4e6d82,-.06],[21.21,6.53,1.20,0xa5605b,.03],[28.16,4.87,.15,0xaea677,.08]])parkedBike(x,z,a,c,t);
function looseDeck(x,z,ang,col){let g=new T.Group();scene.add(g);g.position.set(x,.06,z);g.rotation.y=ang;
 let d=ovalLocal(g,[.119,.022,.394],[0,0,0],col);plank(g,[.207,.034,.53],[0,.008,0],0x383536);
 for(let zz of [-.232,.232])for(let xx of [-.094,.094])ovalLocal(g,[.038,.036,.038],[xx,-.027,zz],0xc6b58c);return g;}
for(const [i,x,z,a] of [[0,27.50,4.72,.42],[1,24.09,2.38,-.88],[2,30.52,4.70,-.31],[3,23.54,-1.40,.71],[4,21.55,5.25,.33],[5,18.06,5.92,-.94],[6,2.61,4.50,.24],[7,-5.7,5.37,-.39],[8,-9.41,6.60,-.27],[9,9.79,4.70,.69]])looseDeck(x,z,a,[0x996c57,0x6a908d,0x9d5960,0x9e8d55][i%4]);
const waitingSkaters=[person(24.37,.11,.015,3,'skate',-1.10),person(25.21,4.93,.012,6,'skate',-1.20),person(29.72,5.25,.012,2,'skate',2.45)];
for(const a of waitingSkaters){a.arms[0].rotation.x=-.48;a.b.rotation.z=.08;cast12.push(a)}
const work={x:-10.90,z:-3.86};
box(work.x,.035,work.z,4.34,.07,2.34,0x8e8477);
box(work.x,2.64,work.z,4.48,.13,2.42,0x625040).rotation.x=.075;
box(work.x,2.46,work.z+1.23,4.42,.24,.14,0xb1a04e);
for(let x of [work.x-2,work.x+2])for(let z of [work.z-.97,work.z+1.03])box(x,1.31,z,.125,2.55,.13,0x7a664a,true);
board('CYKLOSERVIS',work.x,2.48,work.z+1.305,2.53,.22,'#ac994b','#28262a');
box(work.x-.83,.929,work.z-.68,1.58,.11,.58,0x776250,true);
for(let x of [work.x-1.49,work.x-.20])for(let z of [work.z-.88,work.z-.48])tube([x,.07,z],[x,.887,z],.032,0x505045);
for(let j=0;j<5;j++){let x=work.x-1.41+j*.23;tube([x,.999,work.z-.82],[x+.075,.999,work.z-.49],.018,[0xbdb8a2,0xa5aaa0,0x775949][j%3]);}
tube([work.x+.40,.07,work.z-.14],[work.x+.40,1.34,work.z-.14],.053,0x777e70);
for(let d of [-1,1])tube([work.x+.40,.14,work.z-.14],[work.x+.4+d*.31,.071,work.z+.17],.031,0x635f55);
cycle(work.x+.57,work.z-.30,.52,0xab5553,1.04);
const mechanic=person(work.x+.78,work.z+.59,.04,6,'bar',Math.PI+.10);
mechanic.b.rotation.x=.22;mechanic.arms[0].rotation.x=-.66;mechanic.arms[1].rotation.x=-.85;
const spanner=mechanic.arms[0];limb(spanner,[0,-.294,.213],[0,-.243,.290],.016,0xb7b6ac);ovalLocal(spanner,[.019,.011,.026],[0,-.243,.291],0xb8b8b0);
function neighborhoodTick(t){const w=t*.006;mechanic.arms[0].rotation.z=.22*Math.sin(w);mechanic.arms[0].rotation.x=-.7+.13*Math.cos(w);mechanic.hh.rotation.x=.28+.035*Math.sin(w*.57);mechanic.arms[1].rotation.x=-.85+.08*Math.sin(w*.52);}


// Five fictional skinheads standing outside the venue; props are purely decorative.
const pavementCrew=[];
const layoutCrew=[[-18.15,-11.70,-.47],[-17.22,-12.24,-.24],[-19.10,-11.49,.33],[-18.69,-13.10,.48],[-17.39,-13.44,1.02]];
for(let i=0;i<layoutCrew.length;i++){
 const [x,z,r]=layoutCrew[i],p=person(x,z,.177,i,'street',r);
 const jacket=[0x292a30,0x303236,0x2d3034,0x22262b,0x363537][i];
 p.hh.children[1].visible=false;
 ovalLocal(p.hh,[.123,.042,.110],[0,.081,-.016],skins[i%skins.length]);
 ovalLocal(p.b,[.221,.243,.151],[0,.288,.011],jacket);
 plank(p.b,[.012,.379,.014],[0,.272,.159],0x777479);
 plank(p.b,[.097,.029,.019],[-.092,.210,.145],0x47474a).rotation.z=.34;
 plank(p.b,[.097,.029,.019],[.091,.210,.145],0x47474a).rotation.z=-.34;
 for(const d of [-1,1]){plank(p.hh,[.055,.015,.013],[d*.051,.036,.115],0x514539).rotation.z=d*.34;}
 p.mouth.rotation.z=.10;p.b.rotation.x=.021;
 for(let a of p.arms){a.children[0].material=mat(jacket);a.rotation.x=-.06}
 for(const leg of p.legs){
  for(const a of leg.children.slice(0,2))a.material=mat(0x606650);
  for(let n=0;n<11;n++){let px=(rand()-.5)*.10,py=-.82*rand()+.015,pz=.05+rand()*.026;
    if(py<-.675)continue;let o=ovalLocal(leg,[.023+rand()*.025,.041+rand()*.032,.017],[px,py,pz],[0x3c453a,0x767a5a,0x65604f,0x30352e][n%4]);o.rotation.z=rand()*2.2}
  plank(leg,[.166,.152,.27],[0,-.678,.073],0x24262a);plank(leg,[.177,.046,.282],[0,-.756,.079],0x191c21);
  for(let q=0;q<4;q++)plank(leg,[.052,.008,.013],[0,-.623-q*.026,.167],0x747470);
 }
 if(i===0){const hand=p.arms[1];limb(hand,[.02,-.286,.19],[.075,-.785,.25],.032,0x796a50);limb(hand,[.074,-.645,.232],[.086,-.833,.254],.047,0x8c785a);limb(hand,[.019,-.267,.183],[.023,-.366,.197],.035,0x383633);}
 if(i===2){const hand=p.arms[1];for(let q=0;q<7;q++){const link=new T.Mesh(new T.TorusGeometry(.026,.007,5,12),mat(0x8e8982));link.position.set(.039+.013*Math.sin(q*.67),-.337-q*.043,.191);link.rotation.y=q%2?1.48:.20;link.scale.y=1.27;hand.add(link)}}
 pavementCrew.push(p);
}
function crewTick(t){for(const [i,p] of pavementCrew.entries()){const w=t*.0015+i*.82;p.hh.rotation.y=.18*Math.sin(w);p.b.rotation.z=.027*Math.cos(w*.81);p.arms[1].rotation.z=.037*Math.sin(w*.51);p.arms[0].rotation.x=-.06+.05*Math.sin(w);}}


// V15: an intentionally exaggerated courtyard comedy vignette.
const rasta=[];
const rastaRows=[[10.38,-2.31,.64],[11.46,-2.31,-.77],[10.52,-3.44,.44],[11.63,-3.34,-.47]];
const rastaPal=[0x93603d,0x684338,0xa36b4c,0x81503b];
for(const [i,[x,z,yaw]] of rastaRows.entries()){
 const a=person(x,z,.04,i,'street',yaw);const skin=mat(rastaPal[i]);a.hh.children[0].material=skin;a.hh.children[1].visible=false;
 ovalLocal(a.hh,[.131,.085,.118],[0,.079,-.032],0x29272b);
 for(let j=0;j<12;j++){const v=(j-5.5)*.021,side=j%2===0?1:-1;limb(a.hh,[v,.083,-.059],[v*1.12,-.115,-.144],.019,0x2f292c);limb(a.hh,[v*1.12,-.106,-.141],[v*1.34+side*.017,-.266-(j%4)*.03,-.112],.016,j%3?0x2e292c:0x493735);}
 if(i===0||i===2){for(const [y,c,rx,ry] of [[.107,0x45623e,.146,.039],[.137,0xc0a447,.139,.032],[.158,0xa64c48,.130,.042]])ovalLocal(a.hh,[rx,ry,.118],[0,y,-.021],c);}
 else{for(const d of [-1,1])limb(a.hh,[d*.09,.092,.00],[d*.13,-.218,.014],.019,0x322b2f);}
 ovalLocal(a.hh,[.068,.032,.035],[0,-.071,.094],0x3c2d28);
 const fabric=[0x586042,0x795b43,0x695463,0x465b55][i];ovalLocal(a.b,[.203,.258,.139],[0,.28,.009],fabric);
 for(let j=0;j<3;j++)plank(a.b,[.184,.028,.021],[0,.195+j*.05,.139],[0xb8514e,0xc3a052,0x758151][j]);
 for(const ar of a.arms)ar.children[0].material=mat(fabric);
 rasta.push(a);
}
const holder=rasta[0],roll=new T.Group();holder.arms[1].add(roll);roll.position.set(.015,-.293,.236);
limb(roll,[0,0,0],[-.018,.283,.401],.045,0xd7c9a7);
limb(roll,[0,0,0],[-.003,.039,.056],.047,0xb79b71);
ovalLocal(roll,[.043,.038,.047],[-.018,.288,.407],0x5b453f);
const ember=ovalLocal(roll,[.043,.021,.041],[-.019,.305,.425],0xc26538);
const tipPoint=new T.Vector3(-.018,.310,.432);
const cloudsR=[];
for(let j=0;j<13;j++){const m=new T.SpriteMaterial({map:fogTex,color:[0xe8e5db,0xdcd9d1,0xcfcfcb][j%3],transparent:true,opacity:0,depthWrite:false});const a=new T.Sprite(m);scene.add(a);cloudsR.push(a)}
const gagBox=document.getElementById('rastaTalk'),gagReply=document.getElementById('rastaReply');
const rastaLines=[
 'Ty jo, tohle už není joint. To je štafetovej kolík.',
 'Nesviť na to. Ještě sem přijedou hasiči!',
 'Hej, nechceš taky potáhnout?',
 'V klidu, my se smějem už od refrénu.'
];
let enteredR=-1,lastR=-99999,rVoice=-1,replyUntil=0,spokenReply=false;
function rastaRange(){const c=rasta.reduce((p,a)=>[p[0]+a.r.position.x/rasta.length,p[1]+a.r.position.z/rasta.length],[0,0]);return mode!=='overview'&&Math.hypot(camera.position.x-c[0],camera.position.z-c[1])<3.1}
function rastaSpeak(s,rate,pitch){if(!voice||!('speechSynthesis' in window)||speechSynthesis.speaking)return;const cs=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('cs'));if(!cs)return;const u=new SpeechSynthesisUtterance(s);u.voice=cs;u.lang='cs-CZ';u.rate=rate;u.pitch=pitch;u.volume=.97;speechSynthesis.speak(u)}
function thanksR(){if(!rastaRange()||enteredR<0)return false;replyUntil=performance.now()+3600;spokenReply=false;return true}
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!game16&&!e.repeat&&thanksR())e.preventDefault()});gagReply.onclick=thanksR;
function rastaTick(t){
 const here=rastaRange(), laughing=here?Math.sin((t-Math.max(0,enteredR))*.0014)>-.30:true;
 for(const [i,a] of rasta.entries()){const w=t*.010+i*2.7,k=laughing?.84:.25;
 a.b.position.y=.79+.045*Math.abs(Math.sin(w))*k;
 a.b.rotation.x=.12+.22*k*Math.max(0,Math.sin(w*.44+i));a.b.rotation.z=.12*k*Math.sin(w*.53);
 a.hh.rotation.x=-.24*k*Math.sin(w*.77+i);a.hh.rotation.y=.27*Math.sin(w*.23);
 a.arms[0].rotation.set(-.42+.13*Math.cos(w),1.01+.12*Math.sin(w),-.47+.12*Math.cos(w));
 a.arms[1].rotation.set(i===0?-.88+.15*Math.sin(w*.42):-.40+.27*Math.sin(w*.8),i===0?-.31:-.94,.39+.20*Math.sin(w*.37));
 a.mouth.scale.y=.009+(laughing?.024:.009)*Math.max(0,Math.sin(w*2));
 }
 const p=roll.localToWorld(tipPoint.clone());for(const [j,g] of cloudsR.entries()){const u=(t*.00042+j/cloudsR.length)%1;g.position.set(p.x+.20*u+.85*u*u+.14*Math.sin(u*6+j),p.y+u*1.72,p.z-u*.55+.20*Math.cos(u*6+j));g.scale.setScalar(.159+.83*u);g.material.opacity=.35*Math.sin(Math.PI*u)*(1-u*.50);}
 ember.scale.y=.018+.009*Math.sin(t*.012);
 if(!here){if(enteredR>=0)lastR=t;enteredR=-1;rVoice=-1;gagBox.hidden=true;return}
 if(enteredR<0&&t-lastR>6000){enteredR=t;rVoice=-1;}
 if(enteredR<0){gagBox.hidden=true;return}
 const elapsed=t-enteredR,idx=Math.min(3,elapsed<2450?0:elapsed<4800?1:elapsed<8100?2:3),reply=t<replyUntil;
 gagBox.hidden=elapsed>13300&&!reply;gagReply.hidden=idx<2||reply;gagBox.querySelector('span').textContent=reply?'Dík, já se jen rozhlížím.':rastaLines[idx];
 if(game16&&rScene28){gagBox.hidden=true;return;}if(game16&&!reply){gagReply.hidden=true;gagBox.querySelector('span').textContent='Chceš jointa? · Akce';}if(!gagBox.hidden&&!reply&&rVoice!==idx&&eligible55(source55,t)){rVoice=idx;rastaSpeak(idx===3?'Ha, ha, ha! '+rastaLines[idx]:rastaLines[idx],.95,idx%2?1.13:.93)}
 if(reply&&!spokenReply&&(!frame55||eligible55(source55,t))){spokenReply=true;rastaSpeak('Dík, já se jen rozhlížím.',1,.98)}
}


// V16: selectable avatars, street traffic and short character encounters.
const playerChoices=[
 ['Marek','Skejťák',0,'skate'],['Nina','DJka',1,'dj'],['Kuba','Punkáč',2,'sleep'],
 ['Ema','Cyklistka',3,'dance'],['Tereza','S dredy',4,'rasta'],
 ['Viktor','Biker',5,'queue'],['Bára','Kšiltovka a mikina',6,'skate'],
 ['Dany','Hip hop',7,'dj'],['Sára','Barmanka',3,'bar'],['Alex','Na koncert',2,'dance']];
const menu16=document.querySelector('#playerMenu'),cards16=document.querySelector('#playerChoices');
const who16=document.querySelector('#who16'),event16=document.querySelector('#event16');
const cam16=new T.PerspectiveCamera(54,viewW83()/viewH83(),.1,250);
let game16=false, third16=true, player16=null, playerIndex=-1, prevX=0,prevZ=0,lastEvent=-9000,kind16='',lineUntil=0,spoken16='',outReset=true;
function dread16(p,col){for(let j=0;j<12;j++){const v=(j-5.5)*.021;limb(p.hh,[v,.083,-.059],[v*1.12,-.136,-.134],.019,col);limb(p.hh,[v*1.12,-.126,-.132],[v*1.17,-.278-(j%3)*.035,-.102],.018,col);}ovalLocal(p.hh,[.143,.053,.117],[0,.105,-.023],0x758151)}
function createAvatar(i){if(i>=specialStart40)return cloneSpecial40(i);const v=playerChoices[i];const p=person(0,0,0,v[2],v[3]);if(i===4)dread16(p,0x44332b);if([1,3,6,8].includes(i)){for(let j of [-1,1])ovalLocal(p.hh,[.048,.158,.087],[j*.092,-.041,-.044],i===8?0xcaaa69:0x5e493d);}
 if(i===2){p.hh.children[1].visible=false;for(let j=0;j<7;j++)ovalLocal(p.hh,[.007,.055,.018],[0,.156,-.087+j*.03],0x97566a);}
 return p}
function pick16(i,play=true){if(i<0||i>=playerChoices.length||['Návštěvník','Sýra'].includes(playerChoices[i]?.[0]))return false;if(trafficFall92){trafficFall92=null;clearImpact94();trafficHint92.hidden=true;}clearShare73();if(frozen60){frozen60=null;resume60.hidden=true;}if(crewScene63)stopCrew63();if(brawl21)movement21(brawl21.start+5700,false);
 if(player16){player16.r.traverse(o=>{if(o.isMesh){o.geometry?.dispose();}});scene.remove(player16.r);}
 unmask40();player16=createAvatar(i);playerIndex=i;game16=true;applyCast40();third16=true;choose(play?'spawn73':'entrance');prevX=camera.position.x;prevZ=camera.position.z;
 who16.textContent='Hraješ za: '+playerChoices[i][0]+(mobile72()?'':' · F mění kameru');menu16.hidden=true;window.stopMenuMusic94?.();who16.hidden=false;
 lastEvent=-9000;lineUntil=0;kind16='';taken16.clear();who16.dataset.player=String(i);
 stopStall49();stopWC42();stopRasta28();resetBar32();lastR28=-50000;clearBeer27();poured=false;pourWhen=-1;beer.visible=foam.visible=flow.visible=false;syncAvatar16(0);if(play){document.documentElement.classList.add('fbbPlaying89');window.fbbRotateMobile89?.();touchState72();setMusic(true);requestLook27();enabled16=true;}
 return true;}
for(const [i,[name,vibe]] of playerChoices.entries()){let b=document.createElement('button');b.innerHTML='<b>'+name+'</b><br><small>'+vibe+'</small>';b.onclick=()=>pick16(i);cards16.appendChild(b)}
document.querySelector('#pick16').onclick=()=>{menu16.hidden=!menu16.hidden;keys.clear()};
document.querySelector('#preview16').onclick=()=>{game16=false;applyCast40();menu16.hidden=true;who16.hidden=true;choose('overview');if(player16)player16.r.visible=false};
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f'&&game16&&!e.repeat)third16=!third16;if(!menu16.hidden)keys.clear()});
function syncAvatar16(t){if(!player16)return;const p=player16;
 p.r.visible=game16&&mode!=='overview'&&useThird55();
 if(!p.r.visible)return;
 const x=camera.position.x,z=camera.position.z,m=Math.min(1,Math.hypot(x-prevX,z-prevZ)*24),w=t*.0125;
 p.r.position.set(x,camera.position.y-1.68,z);p.r.rotation.y=yaw+Math.PI;p.b.position.y=.79+.027*m*Math.abs(Math.sin(w));p.legs[0].rotation.x=.64*Math.sin(w)*m;p.legs[1].rotation.x=-p.legs[0].rotation.x;p.arms[0].rotation.x=.50*Math.sin(w)*m;p.arms[1].rotation.x=-p.arms[0].rotation.x;
 prevX=x;prevZ=z;
 const dx=Math.sin(yaw),dz=Math.cos(yaw),d=mode==='toilets'?1.67:2.55,alt=camera.position.y+.85+Math.max(0,p.r.scale.y-1)*.92;
 let k=d;while(k>.65&&!canWalk(x+dx*k,z+dz*k))k-=.20;
 cam16.position.set(x+dx*k,alt,z+dz*k);cam16.lookAt(x-dx*1.18,alt-.57+Math.tan(pitch)*(k+1.18),z-dz*1.18);}
function trafficCar(x,z,i,patrol=false){const start=scene.children.length,w=patrol?4.08:3.58,cl=patrol?0xc3c7b9:[0x829fa8,0xb69970,0x8c4d48,0xb6b8b2,0x4e5663][i%5];
 box(0,.52,0,w,.66,1.52,cl);box(-.12,.91,0,w*.51,.43,1.43,0x4c5c64);box(-.13,1.15,0,w*.48,.10,1.34,cl);
 for(const x of [-w*.475,w*.475])for(let z of [-.54,.54])box(x,.62,z,.072,.15,.25,x<0?0xc75a4a:0xdfd9ae);
 for(const a of [-w*.31,w*.31])for(let q of [-1,1]){const e=mesh(new T.CylinderGeometry(.285,.285,.13,15),0x2a2a31,a,.335,q*.781);e.rotation.x=Math.PI/2;const cap=mesh(new T.CylinderGeometry(.145,.145,.145,12),0x848582,a,.335,q*.788);cap.rotation.x=Math.PI/2;}
 let bl=[];if(patrol){for(const z of [-.45,.45]){let m=new T.MeshStandardMaterial({color:0x385d9e,emissive:0x4f92ff,emissiveIntensity:0});let lamp=mesh(new T.BoxGeometry(.37,.154,.35),m,-.30,1.28,z,false);bl.push(lamp);
 box(-.12,.69,z>0?.772:-.772,1.76,.18,.029,0x4a69a1);board('POLICIE',-.10,.78,z>0?.791:-.791,1.45,.19,'#e1e4d7','#263d7f',z>0?0:Math.PI);}
 box(.08,.27,0,w*.8,.065,1.50,0x42618f);}
 const chunks=scene.children.slice(start),g=new T.Group();scene.add(g);chunks.forEach(o=>g.add(o));g.position.set(x,0,z);return {g,bl,i,w};}
function trafficVehicle94(type,x,z,i){const g=new T.Group();scene.add(g);g.name=type;g.position.set(x,0,z);const B=(dim,pos,c)=>plank(g,dim,pos,c),wheels=[],col=type==='Bagr'?0xd5a329:type==='Fekální vůz'?0x9b6b3f:0xc2bdb0;let w=type==='Motorka'?2.15:type==='Cyklista'?1.65:type==='Bagr'?4.9:5.7;let rider=null,hose=null;
const wheel=(x,y,z,r,wide=.16)=>{const a=new T.Mesh(new T.CylinderGeometry(r,r,wide,14),mat(0x252629));a.rotation.x=Math.PI/2;a.position.set(x,y,z);g.add(a);const hub=new T.Mesh(new T.CylinderGeometry(r*.38,r*.38,wide+.012,10),mat(0x8e918c));hub.rotation.x=Math.PI/2;hub.position.copy(a.position);g.add(hub);wheels.push(a);return a;};
if(type==='Motorka'||type==='Cyklista'){const bike=type==='Cyklista',r=bike?.34:.32,d=bike?.56:.69;wheel(-d,r,0,r,bike?.07:.15);wheel(d,r,0,r,bike?.07:.15);const f=bike?0x4c8f76:0x9c3e42;for(const [a,b] of [[[-d,r,0],[-.2,.83,0]],[[-.2,.83,0],[.40,.75,0]],[[.40,.75,0],[d,r,0]],[[d,r,0],[.02,.37,0]],[[.02,.37,0],[-d,r,0]],[[.02,.37,0],[-.2,.83,0]],[[.40,.75,0],[.52,.98,0]]])limb(g,a,b,bike?.035:.055,f);B([.24,.07,.18],[-.25,.83,0],0x29302c);B([.065,.055,.52],[.55,1.02,0],0x3e4140);if(!bike){ovalLocal(g,[.23,.16,.17],[.13,.66,0],0xad4a49);B([.41,.22,.21],[-.14,.42,0],0x5c5c58);B([.07,.15,.20],[.81,.68,0],0xe8dfb2);}
rider=person(0,0,0,i+3,'street',Math.PI/2);g.add(rider.r);rider.r.position.set(-.27,.14,0);rider.r.scale.setScalar(.79);rider.b.rotation.x=.18;rider.arms.forEach(a=>a.rotation.x=-1.05);rider.legs.forEach(l=>l.rotation.x=-.96);ovalLocal(rider.hh,[.143,.095,.123],[0,.055,0],bike?0x48677a:0x333333);}
else if(type==='Bagr'){B([3.18,.44,1.72],[-.25,.38,0],0x514b3c);for(const z of [-.79,.79]){B([3.05,.43,.36],[-.29,.34,z],0x303133);for(let n=0;n<6;n++)wheel(-1.48+n*.48,.30,z,.22,.32);}B([2.62,.50,1.58],[-.44,.80,0],col);B([1.24,1.13,1.28],[-.65,1.54,0],col);B([1.05,.71,.04],[-.65,1.60,.66],0x516167);B([.04,.71,1.03],[-.03,1.60,0],0x516167);limb(g,[.30,.93,0],[1.08,2.24,0],.115,col);limb(g,[1.08,2.24,0],[2.12,1.08,0],.096,col);B([.48,.35,.76],[2.11,.82,0],0x615446);B([.13,.12,.19],[2.35,.76,0],0xe0d5a2);}
else{B([w,.48,1.65],[0,.52,0],0x474947);B([1.59,1.38,1.75],[w*.32,1.25,0],col);B([.09,.61,1.42],[w*.46,1.49,0],0x50626c);for(const z of [-.89,.89])B([.89,.62,.045],[w*.30,1.50,z],0x50626c);B([.10,.17,.30],[w*.49,.67,.55],0xe8dcb3);B([.10,.17,.30],[w*.49,.67,-.55],0xe8dcb3);
for(const xx of [-1.96,-1.20,1.64])for(const zz of [-.87,.87])wheel(xx,.42,zz,.40,.25);
if(type==='Fekální vůz'){const tank=new T.Mesh(new T.CylinderGeometry(.76,.76,3.55,20),new T.MeshStandardMaterial({color:0xb0a38b,metalness:.40,roughness:.43}));tank.rotation.z=Math.PI/2;tank.position.set(-1.07,1.37,0);g.add(tank);for(const zz of [-.78,.78]){const sign=board('VAŠE HOVNA, NAŠE RADOST!',0,0,0,3.47,.45,'#9b7955','#24211b',zz<0?Math.PI:0);g.add(sign);sign.position.set(-1.05,1.44,zz);}hose=new T.Group();g.add(hose);hose.position.set(-2.70,1.82,.18);limb(hose,[0,0,0],[-.32,.42,0],.105,0x423b32);limb(hose,[-.32,.42,0],[-.88,.17,.15],.105,0x423b32);limb(hose,[-.88,.17,.15],[-1.40,-.11,.20],.092,0x423b32);ovalLocal(hose,[.105,.105,.105],[-1.40,-.11,.20],0x292925);w=6.4;}
else{B([3.55,1.67,1.74],[-1.02,1.43,0],0xc6ceca);for(let n=0;n<6;n++)B([.028,1.39,.025],[-2.63+n*.57,1.42,.88],0xa7aea8);}
}
return {g,bl:[],i,w,type,rider,hose,wheels};}
const driving16=[];for(let i=0;i<6;i++){const type=['Auto','Fekální vůz','Náklaďák','Motorka','Cyklista','Bagr'][i];driving16.push(i===0?trafficCar(-48+i*18,16.3+(i%2)*3.62,i):trafficVehicle94(type,-48+i*18,16.3+(i%2)*3.62,i));}
const policeCar16=trafficCar(-20.09,4.27,0,true);policeCar16.g.rotation.y=.27;solids.push([-22.19,-18.05,3.55,5.04]);
const patrol16=[person(-21.34,1.98,.17,0,'street',.95),person(-19.42,2.38,.17,1,'street',.42)];
for(const [i,o] of patrol16.entries()){ovalLocal(o.b,[.206,.241,.15],[0,.312,0],0x293d54);plank(o.b,[.108,.033,.014],[-.086,.366,.141],0xbfc6bf);ovalLocal(o.hh,[.146,.053,.11],[0,.112,-.014],0x263346);plank(o.hh,[.217,.026,.14],[0,.094,.102],0x2c3440);plank(o.hh,[.043,.030,.018],[0,.115,.109],0xc0ad66);o.arms[0].rotation.x=-.24;o.arms[1].rotation.x=-.27;}
const faint16=person(-17.15,2.14,.20,5,'sleep',.23);faint16.r.rotation.set(.02,.18,Math.PI/2);
face([[-17.42,1.78],[-17.68,1.66],[-17.85,1.73],[-17.96,2.08],[-17.66,2.29],[-17.36,2.14]],.178,0x96855c);
const flirt16=person(4.87,1.49,.045,4,'bar',1.8);dread16(flirt16,0x684a39);ovalLocal(flirt16.b,[.183,.223,.126],[0,.246,.015],0x9e5e6f);
const friends16=[person(7.19,1.48,.04,5,'bar',-.67),person(6.99,2.85,.04,3,'dance',.28),person(8.13,2.32,.04,0,'punk',-1)];
dread16(friends16[0],0x4d302a);for(let z of [-.08,-.035,.007,.047,.085])ovalLocal(friends16[2].hh,[.012,.052,.025],[0,.130,z],0x9f4b65);
const lean16=person(4.54,10.03,.16,3,'street',.24);
lean16.hh.children[0].material=mat(0xa47858);lean16.hh.children[1].material=mat(0x28272b);
ovalLocal(lean16.hh,[.064,.021,.022],[0,-.071,.102],0x584139);
lean16.b.rotation.x=-.11;lean16.b.rotation.z=.10;lean16.arms[0].rotation.x=-.23;lean16.legs[0].rotation.x=-.29;
const taken16=new Set();
const scenes16={
 police:['Policista','Slyšeli jsme, že jsou prej uvnitř nějaké drogy. Nevíš o tom něco?'],
 crew:['Chlápek v bomberu','Hele, chceš do držky? Ty jsi z Ukrajiny? Bereš nám práci!'],
 flirt:['Holka z klubu','Co, nerozdáme si to dneska?'],
 wall:['Týpek u zdi','Zdar, kámo, chceš něco? Mám nějaký kouzla.']
};
function at16(x,z){return Math.hypot(camera.position.x-x,camera.position.z-z)}
function say16(k,t){if(timoProtected78(t))return false;if(k==='wall'&&isChosen40(lean16))return false;if(t-lastEvent<2900)return false;const l=scenes16[k];lastEvent=t;kind16=k;lineUntil=t+4900;spoken16='';taken16.add(k);event16.querySelector('b').textContent=l[0];event16.querySelector('span').textContent=l[1];if(k==='wall')wallSpeak47(t);return true;}
function policeTalk16(t=performance.now()){return game16&&mode!=='overview'&&at16(-20.15,2.18)<2.78&&say16('police',t)}
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!e.repeat&&policeTalk16())e.preventDefault()});
let enabled16=false,crowdAmp16=null,crowdLoop16=null,siren16=null,sirenAmp16=null;
function setupSounds16(){
 if(!enabled16||!audio||audio.state!=='running'||crowdLoop16)return;
 crowdLoop16=audio.createBufferSource();const dur=3.25,N=Math.floor(audio.sampleRate*dur),b=audio.createBuffer(1,N,audio.sampleRate),v=b.getChannelData(0);let f=0,g=0;
 for(let i=0;i<N;i++){const t=i/audio.sampleRate,q=Math.random()*2-1;f=.955*f+.045*q;g=.73*g+.27*q;let swell=0;for(let k=0;k<8;k++)swell+=(.38+.5*Math.sin(t*(3.25+k*.87)+k))*(.4+.12*Math.sin(t*(13+k)+k*2.7));v[i]=(f*.67+g*.32)*Math.max(.07,swell/4)*Math.min(1,i/880,(N-i)/880);}
 crowdLoop16.buffer=b;crowdLoop16.loop=true;
 const eq=audio.createBiquadFilter();eq.type='bandpass';eq.frequency.value=640;eq.Q.value=.82;
 crowdAmp16=audio.createGain();crowdAmp16.gain.value=0;crowdLoop16.connect(eq);eq.connect(crowdAmp16);crowdAmp16.connect(audio.destination);crowdLoop16.start();
 siren16=audio.createOscillator();siren16.type='triangle';siren16.frequency.value=590;sirenAmp16=audio.createGain();sirenAmp16.gain.value=0;siren16.connect(sirenAmp16);sirenAmp16.connect(audio.destination);siren16.start();
}
function tricks16(t){for(const [i,a] of skaters.entries()){const m=t*.00114+i*1.87,z=Math.abs(Math.sin(m));const kick=Math.max(0,Math.sin((t+i*888)*.00228)-.895);const hop=Math.sin(Math.min(1,kick/.105)*Math.PI*.73)*.44;if(kick>0){const spin=.34*Math.sin((t+i*122)*.015);a.r.position.y+=hop;a.r.rotation.y+=spin;a.b.position.y-=hop*.27;decks[i].position.y+=hop;decks[i].rotateX(.34*Math.sin((t+i*222)*.017));}if(z>.94){a.r.rotation.y+=.31*Math.sin(m*1.9);decks[i].rotateY(.31*Math.sin(m*1.9));}}} function streetTick16(t){if(!frame55)tricks16(t);
 const phase=t*.001;
 for(const [i,car] of driving16.entries()){const sign=i%2?-1:1,span=136;
 car.g.position.x=((phase*(i%2?7.4:6.4)+i*22.63)%span-span/2)*sign;car.g.rotation.y=i%2?Math.PI:0;}
 for(const [i,b] of policeCar16.bl.entries())b.material.emissiveIntensity=Math.sin(t*.015+i*Math.PI)>.38?3.2:.11;
 patrol16.forEach((p,i)=>{p.hh.rotation.y=.24*Math.sin(t*.0018+i);p.b.rotation.z=.024*Math.sin(t*.002+i);});
 lean16.hh.rotation.y=.20*Math.sin(t*.0021);lean16.b.rotation.z=.025*Math.sin(t*.002);lean16.b.rotation.x=-.19;
 friends16.forEach((p,i)=>{p.hh.rotation.y=.23*Math.sin(t*.0031+i);p.arms[0].rotation.x=-.27-.18*Math.sin(t*.0022+i);});
 if(!game16||mode==='overview'||!menu16.hidden){event16.hidden=true;if(crowdAmp16){crowdAmp16.gain.setTargetAtTime(0,audio.currentTime,.25);sirenAmp16.gain.setTargetAtTime(0,audio.currentTime,.16);}return;}
 setupSounds16();
 if(crowdAmp16){let inside=camera.position.x>-14&&camera.position.x<34&&camera.position.z<9;
 let st=Math.hypot(camera.position.x-.0,(camera.position.z-3.1)*.86);crowdAmp16.gain.setTargetAtTime(0,audio.currentTime,.13);
 let sd=at16(-20.1,4.3),active=phase%19<4.2&&sd<31;siren16.frequency.setTargetAtTime(620+258*(.5+.5*Math.sin(t*.0047)),audio.currentTime,.1);sirenAmp16.gain.setTargetAtTime(active?noiseTargets62(voicePriority59(t),inside,false,false,sd).siren:0,audio.currentTime,.18);}
 if(!frame55&&!crewScene63&&!taken16.has('crew')&&at16(-18.12,-11.80)<3.15)say16('crew',t);
 if(!taken16.has('wall')&&at16(4.54,9.37)<2.76)say16('wall',t);
 if(!taken16.has('flirt')&&at16(4.87,1.49)<4.0){
  let dx=camera.position.x-flirt16.r.position.x,dz=camera.position.z-flirt16.r.position.z,d=Math.hypot(dx,dz);
  if(d>1.38){flirt16.r.position.x+=dx/d*.018;flirt16.r.position.z+=dz/d*.018;flirt16.r.rotation.y=Math.atan2(dx,dz);flirt16.legs[0].rotation.x=.42*Math.sin(t*.010);flirt16.legs[1].rotation.x=-flirt16.legs[0].rotation.x;}
  if(d<2.10){flirt16.legs[0].rotation.x=flirt16.legs[1].rotation.x=0;say16('flirt',t);}
 }
 const p=at16(-20.15,2.18);
 if(t<lineUntil){event16.hidden=false;if(!frame55&&voice&&spoken16!==kind16&&'speechSynthesis' in window&&!speechSynthesis.speaking){spoken16=kind16;rastaSpeak(scenes16[kind16][1],1.0,kind16==='flirt'?1.18:.91)}}
 else if(p<2.65){event16.hidden=false;event16.querySelector('b').textContent='Policie';event16.querySelector('span').textContent='Akce · promluvit s hlídkou';}
 else event16.hidden=true;
}
window.addEventListener('resize',()=>{cam16.aspect=camera.aspect;cam16.updateProjectionMatrix()});


// V17: street pedestrians, time & weather, and courtyard activity.

// V18: three very busy pallet tables south of the courtyard group.
const packedTables18=[[11.64,.77],[15.65,.62],[18.40,2.77]];
const sleepers18=[];
for(const [j,[x,z]] of packedTables18.entries()){
 const rm88=true,mark88=scene.children.length,solidMark88=solids.length;
 lowPalletSet(x,z);guestShade(x+.19,z,j%2?'#b59a4f':'#627954');
 for(let i=0;i<6;i++){
  const sign=i<3?1:-1,dx=(i%3-1)*.70,idx=crowd.length;
  seated(x+dx,z+sign*.69,sign,idx,i===j||i===4,i===4&&j!==1);
  const a=crowd[crowd.length-1];
  if(i%2===1){
   for(let d of [-1,1])ovalLocal(a.head,[.058,.132+(j%2)*.027,.058],[d*.091,-.064,-.036], [0x6a483d,0xc3a36a,0x443737][(i+j)%3]);
   if(i===5)for(let k=0;k<8;k++){const a2=(k-3.5)*.021;limb(a.head,[a2,.068,-.06],[a2*1.14,-.191,-.093],.0145,0x48363a);}
   a.upper.scale.set(.93,1.02,.92);
  }
  tableBeer(x+dx*.79,z+sign*.19,.832);
 }
 if(rm88){for(const o of scene.children.slice(mark88)){o.visible=false;removedGeom88.add(o);}solids.splice(solidMark88);}else seatGroups.push({x,z,n:seatGroups.length});
 if(j===0){
   const b=person(x+.66,z+.015,.975,2,'sleep');b.r.rotation.set(.01,.0,Math.PI/2);b.r.scale.setScalar(.87);b.legs[0].rotation.x=.20;b.legs[1].rotation.x=-.19;b.arms[0].rotation.x=-.79;sleepers18.push(b);b.r.visible=false;removedGeom88.add(b.r);
 }
}
const extraHomes18=[[10.48,2.40],[12.68,1.95],[13.93,-.13],[17.31,.53],[16.70,2.46],[19.63,3.54],[17.95,4.14],[13.72,2.39],[11.52,-.65],[15.89,-.64],[20.12,2.28],[21.60,1.44]];
const standing18=extraHomes18.map(([x,z],i)=>{
 const a=person(x,z,.04,i+2,i%5===0?'dj':i%4===0?'sleep':'street',(i*.93)%6.28);
 if(i%2===0){const hair=[0x3c302e,0x846044,0xbca270,0x604343][i%4];for(let q of [-1,1])ovalLocal(a.hh,[.045,.154,.064],[q*.097,-.076,-.049],hair);a.b.scale.set(.92,1.02,.91);a.r.scale.setScalar(.94);}
 if(i===4||i===8)dread16(a,0x4d3933);
 if(i%3!==1){const hand=a.arms[1];ovalLocal(hand,[.061,.079,.050],[.003,-.233,.214],0xb8833d);ovalLocal(hand,[.060,.018,.052],[.004,-.169,.213],0xefe1c5);}
 return a;});
const dryStanding18=[[14.95,.77],[16.28,.94],[15.67,1.36],[15.88,-1.03],[15.69,.99],[19.08,2.15],[18.53,1.16],[14.60,.91],[11.75,-.53],[15.33,-.74],[18.57,2.16],[19.07,1.83]];
for(const [j,x,z] of [[0,12.88,.18],[1,14.18,1.82],[2,18.05,1.48]]){palletChair(x,z,1);if(j===2){const g=person(x-.19,z-.48,.45,3,'sleep',.11);g.r.rotation.set(.05,.07,Math.PI/2);g.r.scale.setScalar(.76);sleepers18.push(g);}}
const extraYardV18=document.getElementById('yard18');
function busyTick18(t){
 for(const [i,a] of standing18.entries()){
  const w=t*.0025+i*1.2,u=extraHomes18[i],v=dryStanding18[i];
  const into=Math.min(1,crowdRamp17),xx=T.MathUtils.lerp(u[0],v[0],into),zz=T.MathUtils.lerp(u[1],v[1],into);
  const pace=Math.min(1,Math.hypot(xx-a.r.position.x,zz-a.r.position.z)*24);
  a.r.position.x=xx;a.r.position.z=zz;a.legs[0].rotation.x=.61*pace*Math.sin(t*.012+i);a.legs[1].rotation.x=-a.legs[0].rotation.x;
  a.r.rotation.y=(i*.93)%6.28+.12*Math.sin(w*.49);
  a.hh.rotation.y=.27*Math.sin(w*.85);a.hh.rotation.x=.07*Math.cos(w*1.5);
  a.b.rotation.z=.036*Math.sin(w);a.arms[0].rotation.x=-.25+.28*Math.sin(w*1.31);
  a.arms[1].rotation.x=-.54+.35*Math.sin(w*.63);a.mouth.scale.y=.009+.012*Math.max(0,Math.sin(t*.02+i));}
 for(const [i,a] of sleepers18.entries()){a.b.scale.y=1+.022*Math.sin(t*.0032+i);a.arms[1].rotation.x=.12+.05*Math.sin(t*.0028+i);}
}

const wm17=document.getElementById('weather17'),cm17=document.getElementById('clock17'),sky17=document.getElementById('sky17');
let wxMode17='auto',dayMode17='auto',wet17=0,weatherT17=-1,weatherRain17=false,isNight17=false,clockHour17=16;
const daySky17=new T.Color(0xd0dfd7),duskSky17=new T.Color(0xc79282),nightSky17=new T.Color(0x263646),rainSky17=new T.Color(0x89949a),mixSky17=new T.Color();
const hemi17=scene.children.find(o=>o.isHemisphereLight);
const bulbs17=scene.children.filter(o=>o.isMesh&&o.material===festoon);
const extraLights17=[];
for(const [x,z,x2,z2] of [[-11,4.0,7,5.63],[8,5.63,23.2,3.8],[5.3,-4.9,18.9,-8.66],[18.9,-8.66,31.12,2.1]]){
 let p=null;for(let i=0;i<16;i++){const t=i/15,n=[x+(x2-x)*t,3.64-2.95*t*(1-t),z+(z2-z)*t];if(p)tube(p,n,.010,0x353934);p=n;
 if(i%2===0)bulbs17.push(mesh(new T.SphereGeometry(.053,7,6),festoon,n[0],n[1]-.076,n[2],false));}
 const L=new T.PointLight(0xffbf6c,0,9,2);L.position.set((x+x2)/2,2.86,(z+z2)/2);scene.add(L);extraLights17.push(L);}
const rainPositions17=new Float32Array(2*420*3),rainBase17=[];
for(let i=0;i<420;i++)rainBase17.push([rand()*88-42,rand()*13,rand()*69-37]);
const rainGeom17=new T.BufferGeometry();rainGeom17.setAttribute('position',new T.BufferAttribute(rainPositions17,3));
const rainMat17=new T.LineBasicMaterial({color:0xc2e0ed,transparent:true,opacity:.43,depthWrite:false});
const rain17=new T.LineSegments(rainGeom17,rainMat17);rain17.frustumCulled=false;scene.add(rain17);rain17.visible=false;
const wetFloor17=[];
for(const [x,z,w,h] of [[-8.6,4.76,1.43,.57],[-3.4,1.28,1.3,.46],[4.1,4.68,2.02,.52],[11.3,-2.36,1.41,.63],[17.7,1.85,1.69,.55],[27.2,-4.06,2.4,.51],[-20.8,8.85,1.9,.55]]){
 const pudd=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshStandardMaterial({color:0x5d6e70,roughness:.19,metalness:.28,opacity:0,transparent:true,depthWrite:false,side:T.DoubleSide}));
 pudd.rotation.x=-Math.PI/2;pudd.scale.set(w,h,1);pudd.position.set(x,z>8?.195:.072,z);scene.add(pudd);wetFloor17.push(pudd);
}
const seatsHome17=crowd.map(a=>[a.root.position.x,a.root.position.z]);
const coveredGroups17=[[2.83,6.45],[-7.40,6.2],[-7.29,3.40],[15.0,5.0],[25.05,5.60],[6.0,.04],[-1.95,3.0],[-.90,7.11]];

const drySeats17=seatsHome17.map((o,i)=>{
 let g=coveredGroups17.reduce((p,g)=>Math.hypot(g[0]-o[0],g[1]-o[1])<Math.hypot(p[0]-o[0],p[1]-o[1])?g:p);
 let dx=o[0]-g[0],dz=o[1]-g[1],l=Math.hypot(dx,dz);
 if(l>1.82){dx*=1.68/l;dz*=1.41/l;}
 return [g[0]+dx,g[1]+dz];});
guestShade(2.83,6.45,"#a8914f"); const dryTables17=[[20.9,-13.1],[28.42,-15.58]]; for(const [j,g] of dryTables17.entries()){tableAt(g[0],g[1],0);for(let n=0;n<4;n++){drySeats17[j*4+n]=[g[0]+(n%2?.62:-.62),g[1]+(n<2?.83:-.83)];tableBeer(g[0]+(n%2?.50:-.50),g[1]+(n<2?.18:-.18),.921)}} const shelterMugs17=crowd.filter((a,i)=>i%5===1).map(a=>ovalLocal(a.arm,[.053,.068,.052],[0,-.055,.282],0xbb8550)); const castHome17=cast12.map(a=>[a.r.position.x,a.r.position.z]);const rastaHome17=rasta.map(a=>[a.r.position.x,a.r.position.z]);
const rastaDry17=rastaHome17.map(p=>p.slice());
const pedestrians17=[];
const footPath17=new T.CatmullRomCurve3([[37,10.43],[27.4,10.55],[17.4,10.62],[4.6,10.48],[-10.6,10.8],[-15.6,10.42],[-17.18,7.31],[-17.52,4.52],[-17.4,.22],[-17.8,-4.13],[-20.69,-8.84],[-20.30,-12.78],[-17.9,-19.19],[-14.28,-24.11]].map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
for(let i=0;i<12;i++){
 let a=person(0,0,.19,i+2,i%5===0?'bar':'street');
 if(i===2||i===7){a.r.scale.setScalar(i===2?.62:.72);a.r.position.y=.17}
 if([0,5,9].includes(i)){a.hh.children[1].material=mat(0xc4bbae);a.b.rotation.x=.14;ovalLocal(a.hh,[.123,.047,.097],[0,.099,-.033],0xbbb4ad);}
 pedestrians17.push(a);
}
const roadTraffic17=[];
for(let i=0;i<5;i++){
 let a=trafficCar(0,0,i+3,false);
 if(i===1||i===4){a.g.scale.set(i===1?1.26:1.13,1.34,1.08);a.g.children.forEach((v,j)=>{if(j===2)v.material=mat(i===1?0xb7b9b6:0xaa834b)});}
 roadTraffic17.push(a);
}
const social17=[
 {a:person(8.13,3.95,.04,2,'dance',.77),b:person(8.88,4.48,.04,3,'dance',3.76),words:['Nazdar, ty ještě žiješ?','Pojď sem, kámo!']},
 {a:person(18.9,.62,.04,4,'queue',1.33),b:person(19.77,.72,.04,7,'queue',4.41),words:['Komu jsi vypil pivo?','Klid, to nebylo tvoje!']}
];
const marker17=[person(-5.83,6.0,.04,6,'street',.52),person(3.43,6.62,.04,7,'street',-.74),person(18.72,7.96,.04,1,'street',.10)];
for(let i=0;i<3;i++){let p=marker17[i];p.b.rotation.x=i<2?.36:.145;p.arms[1].rotation.x=i<2?-.83:-1.35;
 limb(p.arms[1],[.005,-.303,.18],[.008,-.266,.259],i===2?.027:.008,[0xbb5368,0x5467a9,0xc0ad58][i]);
 if(i===2)plank(p.arms[1],[.023,.014,.025],[.008,-.252,.259],0x23252b);}
function tag17(str,fg,x,y,z,floor){const cv=document.createElement('canvas');cv.width=256;cv.height=102;const q=cv.getContext('2d');q.font='italic 900 78px Georgia';q.textAlign='center';q.textBaseline='middle';q.strokeStyle='#282030';q.lineWidth=7;q.strokeText(str,126,56,231);q.fillStyle=fg;q.fillText(str,126,56,231);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
 const o=mesh(new T.PlaneGeometry(floor?.54:1.34,floor?.18:.52),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,side:T.DoubleSide}),x,y,z,false);o.rotation.x=floor?-Math.PI/2:0;return o}
const tags17=[tag17('FUZ','#d75b6d',-7.03,.824,6.17,true),tag17('ZIG','#647dc4',2.92,.825,6.61,true),tag17('ŠTATL','#d2ad54',18.77,1.43,8.778,false)];
const mist17=[];for(let i=0;i<5;i++){const m=new T.SpriteMaterial({map:fogTex,color:0xd9b363,depthWrite:false,opacity:0,transparent:true});const v=new T.Sprite(m);scene.add(v);mist17.push(v)}
const socialBubble17=document.getElementById('social17');
wm17.onclick=()=>{wxMode17=wxMode17==='auto'?'rain':wxMode17==='rain'?'clear':'auto';wm17.textContent='Počasí: '+({auto:'auto',rain:'déšť',clear:'jasno'}[wxMode17]);};
cm17.onclick=()=>{dayMode17=dayMode17==='auto'?'night':dayMode17==='night'?'day':'auto';cm17.textContent='Čas: '+({auto:'auto',night:'noc',day:'den'}[dayMode17]);};
document.getElementById('light').onclick=()=>cm17.click();
let prevW17=0, crowdRamp17=0,lastD17=0;
function updates17(t){
 const ts=t/1000,delta=Math.min(.09,Math.max(0,(t-prevW17)/1000));prevW17=t;
 clockHour17=dayMode17==='night'?22.4:dayMode17==='day'?15.2:(16+ts*.012)%24;
 const night=clockHour17>20.2||clockHour17<6.15;isNight17=night;
 const dusk=!night&&(clockHour17>18.35||clockHour17<7.48);
 const cycle=ts%420;weatherRain17=wxMode17==='rain'||(wxMode17==='auto'&&cycle>=170&&cycle<260);
 const target=weatherRain17?1:0;wet17+= (target-wet17)*Math.min(1,delta*.28);crowdRamp17+=(target-crowdRamp17)*Math.min(1,delta*.47);
 if(night)mixSky17.copy(nightSky17);else mixSky17.copy(dusk?duskSky17:daySky17);
 mixSky17.lerp(night?new T.Color(0x354351):rainSky17,wet17*.76);scene.background.copy(mixSky17);scene.fog.color.copy(mixSky17);
 sun.position.set(-32+(clockHour17-13)*4.3,18+Math.max(0,Math.sin((clockHour17-6)/12*Math.PI))*35,26);
 sun.intensity=(night?.24:dusk?1.74:2.65)*(1-wet17*.52);
 hemi17.intensity=(night?1.13:2.10)*(1-wet17*.30);
 festoon.emissiveIntensity=night?2.54:dusk?.84:.065;
 stageGlow.intensity=night?37:0;for(const L of extraLights17)L.intensity=night?14:dusk?4:0;
 sky17.textContent=String(Math.floor(clockHour17)).padStart(2,'0')+':'+String(Math.floor((clockHour17%1)*60)).padStart(2,'0')+' · '+(weatherRain17?'prší':wet17>.14?'mokro':dusk?'soumrak':night?'noc':'jasno');
 rain17.visible=weatherRain17||wet17>.12;rainMat17.opacity=.26+.43*wet17;
 if(rain17.visible){for(let i=0;i<rainBase17.length;i++){const [x,y,z]=rainBase17[i],v=(y+39-ts*11.7%13)%13,j=i*6;rainPositions17[j]=x+(13-v)*.105;rainPositions17[j+1]=v;rainPositions17[j+2]=z;rainPositions17[j+3]=x+(13-v)*.105+.071;rainPositions17[j+4]=v-.56;rainPositions17[j+5]=z+.045;}rainGeom17.attributes.position.needsUpdate=true}
 for(const p of wetFloor17){p.visible=false;p.material.opacity=0;}
 for(const [i,a] of crowd.entries()){const u=seatsHome17[i],v=drySeats17[i],p=a.root.position,wasX=p.x,wasZ=p.z;
 p.set(u[0],seatFix57[i].y,u[1]);}
 for(const h of shelterMugs17)h.visible=crowdRamp17>.64; if(crowdRamp17>.65){for(const [j,a] of crowd.entries())if(j%5===1)a.arm.rotation.x=-.95+.49*Math.sin(t*.0028+j);} for(const [i,a] of cast12.entries()){if(a.kind!=='dance'||!castHome17[i])continue;const v=castHome17[i];a.r.position.z-=crowdRamp17*(v[1]+11.37)*.68;}
 for(const [i,a] of rasta.entries()){a.r.position.x=T.MathUtils.lerp(rastaHome17[i][0],rastaDry17[i][0],crowdRamp17);a.r.position.z=T.MathUtils.lerp(rastaHome17[i][1],rastaDry17[i][1],crowdRamp17);}
 for(const [i,a] of pedestrians17.entries()){
 const raw=(ts*(.0168+(i%4)*.0014)+i/pedestrians17.length)%1,back=i%4===0,u=back?1-raw:raw;
 const p=footPath17.getPointAt(u),v=footPath17.getTangentAt(u);let d=(i%3-1)*.52;
 a.r.position.set(p.x-v.z*d,.176,p.z+v.x*d);a.r.rotation.y=Math.atan2(v.x,v.z)+(back?Math.PI:0);
 let w=t*.0101+i*3.47;a.legs[0].rotation.x=.57*Math.sin(w);a.legs[1].rotation.x=-a.legs[0].rotation.x;a.b.position.y=.79+.024*Math.abs(Math.sin(w));a.arms[0].rotation.x=-.37*Math.sin(w);a.arms[1].rotation.x=.37*Math.sin(w);}
 for(const [i,v] of roadTraffic17.entries()){
 const u=(ts*(.091+i*.008)+i*.213)%1,d=i%2;const p=d?1-u:u;
 v.g.position.set(-42+26*p+(d?-2.25:1.56),.087,16-68*p);
 v.g.rotation.y=(d?Math.PI:0)+1.21;}
 let speak=null;
 for(const [i,g] of social17.entries()){
 const w=(ts+i*5.45)%18,greet=w>2&&w<6,second=w>=6&&w<10,stress=i===1;
 for(const [j,a] of [g.a,g.b].entries()){a.b.rotation.z=.08*Math.sin(ts*6+j);a.hh.rotation.y=.27*Math.sin(ts*3+j);a.mouth.scale.y=.008+.019*Math.max(0,Math.sin(t*.019+j));
 a.arms[0].rotation.x=greet?-.91+.16*Math.sin(ts*8+j):second?(stress?-1.06:-.78):-.23;
 a.arms[1].rotation.z=greet?(stress?.20:.72):second?.49:.11;a.b.position.y=.79+.035*Math.abs(Math.sin(ts*8+j))*(greet||second?1:.4);}
 if(stress&&second){g.a.r.position.x=18.9+.19*Math.sin(ts*8.2);g.b.r.position.x=19.77-.18*Math.sin(ts*8.2);}else{g.a.r.position.x=i===0?8.13+.14*Math.max(0,Math.sin(ts*3))*(greet?1:0):18.9;g.b.r.position.x=i===0?8.88-.14*Math.max(0,Math.sin(ts*3))*(greet?1:0):19.77;}
 if(game16&&mode!=='overview'&&Math.hypot(camera.position.x-g.a.r.position.x,camera.position.z-g.a.r.position.z)<4.0&&(greet||second))speak=g.words[second?1:0];}
 socialBubble17.hidden=!speak;if(speak)socialBubble17.textContent=speak;
 for(let i=0;i<3;i++){const m=marker17[i],age=(ts+6*i)%24,paint=age<7&&wet17<.84;
 m.r.visible=paint;m.arms[1].rotation.y=.28*Math.sin(t*.013+i);m.arms[1].rotation.x=(i===2?-1.35:-.83)+.19*Math.sin(t*.009+i);m.hh.rotation.x=.18;
 tags17[i].visible=age>1.47||wet17>.84;}
 for(const [i,p] of mist17.entries()){const u=(ts*.88+i*.23)%1;p.position.set(18.76+.23*u,1.35+.44*u,8.71-.31*u);p.scale.setScalar(.091+.27*u);p.material.opacity=marker17[2].r.visible?.22*Math.sin(Math.PI*u):0;}
}


// V19: restroom aisle, parking for bikes, and background scenes with adult fictional characters.
function wcBike19(x,z,rot,col){const at=scene.children.length;cycle(0,0,0,col,.95);const a=scene.children.slice(at),g=new T.Group();scene.add(g);for(const n of a)g.add(n);g.position.set(x,.04,z);g.rotation.set(0,rot,.065);return g}
const wcBikes19=[];
board('WC · VCHOD',8.177,2.38,-10.65,1.31,.30,'#c7af57','#3e322b',-Math.PI/2);
face([[8.20,-11.01],[10.63,-11.01],[10.63,-10.21],[8.20,-10.21]],.060,0x8e8d81);
face([[10.65,-10.64],[12.35,-10.64],[12.35,-9.54],[10.65,-9.54]],.060,0x8e8d81);
const peeing19=person(11.93,-11.20,.04,4,'street',Math.PI/2);
peeing19.arms[0].rotation.set(-.24,.49,-.13);peeing19.arms[1].rotation.set(-.25,-.44,.15);
const stream19=mesh(new T.CylinderGeometry(.010,.013,1,7),new T.MeshStandardMaterial({color:0xd9c176,roughness:.36,transparent:true,opacity:.65}),11.93,.74,-11.20,false);
const splash19=mesh(new T.SphereGeometry(.034,6,5),0xd3c18c,12.27,.69,-11.20,false);
const pairA19=person(9.21,-12.14,.043,2,'street',-.18);
const pairB19=person(9.29,-11.40,.042,3,'street',Math.PI+.10);
pairA19.hh.children[1].material=mat(0x875b45);for(const d of [-1,1])ovalLocal(pairA19.hh,[.058,.145,.082],[d*.091,-.057,-.04],0x754f3c);
pairA19.b.children[1].material=mat(skins[2]);
for(const d of [-1,1]){ovalLocal(pairA19.b,[.083,.076,.067],[d*.077,.335,.106],skins[2]);const n=ovalLocal(pairA19.b,[.018,.017,.007],[d*.078,.325,.169],0xad705f);n.rotation.x=-.09;}
pairB19.b.children[1].material=mat(skins[3]);
pairA19.arms[0].rotation.x=-.53;pairA19.arms[1].rotation.x=-.55;pairA19.arms[1].rotation.y=-.63;
pairB19.arms[0].rotation.x=-.82;pairB19.arms[1].rotation.x=-.70;pairB19.arms[0].rotation.y=.52;
const alcoveLight19=new T.PointLight(0xffc692,4.7,3.8,2);alcoveLight19.position.set(9.28,2.06,-12.47);scene.add(alcoveLight19);
let vowelPhase19=null,vowelGain19=null,lastVowel19=0,clipUntil19=0;
function wcAudio19(t){
 if(!audio||audio.state!=='running')return;
 if(!vowelGain19){vowelGain19=audio.createGain();vowelGain19.gain.value=0;vowelGain19.connect(audio.destination);}
 const d=Math.hypot(camera.position.x-9.21,camera.position.z+12.14);
 if(d>3.1||camera.position.y>3.2||mode==='overview'||!voice)return;
 if(t-lastVowel19<4800)return;lastVowel19=t;
 const now=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain(),f=audio.createBiquadFilter();osc.type='triangle';osc.frequency.setValueAtTime(158,now);osc.frequency.linearRampToValueAtTime(124,now+.68);f.type='bandpass';f.frequency.value=720;f.Q.value=.8;
 gain.gain.value=0;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.17,now+.14);gain.gain.exponentialRampToValueAtTime(.0001,now+.7);vowelGain19.gain.setTargetAtTime(.36/(1+d*d*.58),now,.10);osc.connect(f);f.connect(gain);gain.connect(vowelGain19);osc.start(now);osc.stop(now+.74);
}
function tickWC19(t){
 const w=t*.0062, s=.5+.5*Math.sin(w),h=.5+.5*Math.sin(t*.026);
 peeing19.b.rotation.z=.028*Math.sin(t*.0041);
 const a=new T.Vector3(12.043,.70+.028*h,-11.19),b=new T.Vector3(12.32,.642,-11.197);
 const d=b.clone().sub(a);stream19.position.copy(a).lerp(b,.5);stream19.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());stream19.scale.set(.86+.34*h,d.length(),.86+.34*h);stream19.visible=t%14300<8900;
 splash19.visible=stream19.visible;splash19.scale.setScalar(.54+.5*h);
 pairA19.b.rotation.x=-.18+.082*Math.sin(w);pairA19.hh.rotation.x=-.13-.19*s;pairA19.mouth.scale.y=.012+.014*s;pairA19.arms[0].rotation.z=.34+.09*Math.sin(w);
 pairB19.b.rotation.x=.88+.093*Math.sin(w*1.63);pairB19.hh.rotation.x=-.11+.17*Math.sin(w*1.64);
 pairB19.r.position.z=-11.48+.027*Math.sin(w*1.63);
 /* Blízká replika místo syntetické zvukové smyčky. */
}


// V20: readable 3D nameplates; the MC uses an original, synthetic local Czech vocal.
const sub20=person(.89,-1.55,.045,2,'dj',.82);sub20.r.scale.setScalar(.91);
sub20.hh.children[3]?.scale.set(1,1,.62);
for(const x of [-.09,.09]){plank(sub20.b,[.064,.33,.018],[x,.26,.125],0xe9c548);plank(sub20.arms[0],[.12,.025,.11],[x*.16,-.05,.04],0xe9c548);}
sub20.arms[0].rotation.x=-.37;sub20.arms[1].rotation.x=-.16;
const tagSet20=[];
function nameplate20(label,target,height,accent='#e5c76d',range=15){
 const q=document.createElement('canvas');q.width=384;q.height=72;const c=q.getContext('2d');c.scale(.5,.5);c.font='800 61px system-ui';const width=Math.min(744,Math.max(260,c.measureText(label).width+86));c.fillStyle='#18221bea';c.beginPath();c.roundRect((768-width)/2,15,width,111,23);c.fill();c.strokeStyle=accent;c.lineWidth=5;c.stroke();c.fillStyle='#f9efd6';c.textAlign='center';c.textBaseline='middle';c.fillText(label,384,74,width-38);
 const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;
 const sprite=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:true,depthWrite:false,transparent:true,toneMapped:false}));scene.add(sprite);if(/^(?:návštěvník|host)$/iu.test(label.trim()))sprite.visible=false;sprite.scale.set(2.4,.45,1);tagSet20.push({label,target,height,range,sprite});return sprite;
}
nameplate20('MC Scissal',()=>mc12.r.position,2.01,'#dfa858',29);
nameplate20('Sabit',()=>sub20.r.position,1.79,'#adbd84',15);
nameplate20('Rastafariáni',()=>new T.Vector3((rasta[0].r.position.x+rasta[3].r.position.x)/2,.01,(rasta[0].r.position.z+rasta[3].r.position.z)/2),2.39,'#bbc173',18);
/* DJové mají samostatné jmenovky. */
nameplate20('Cyklomechanik',()=>mechanic.r.position,1.94,'#beae81',13);
nameplate20('Policie',()=>patrol16[0].r.position,1.94,'#89abd7',12);
nameplate20('Skejťák',()=>skaters[0].r.position,1.83,'#b9a17c',7);
let showTags20=true;
document.getElementById('tags20').onclick=()=>{showTags20=!showTags20;document.getElementById('tags20').textContent=showTags20?'Jmenovky: zap.':'Jmenovky: vyp.'};
const mcClip20=document.getElementById('mcClip20');window.mcClip20=mcClip20;mcClip20.loop=true;mcClip20.volume=0;
function namesTick20(t){
 const w=t*.0022;sub20.hh.rotation.y=.18*Math.sin(w);sub20.b.rotation.z=.034*Math.sin(w*.83);sub20.arms[0].rotation.x=-.36+.14*Math.sin(w);
 const visible96=[];for(const a of tagSet20){const p=a.target();a.sprite.position.set(p.x,p.y+a.height,p.z);a.sprite.visible=false;const dx=p.x-camera.position.x,dz=p.z-camera.position.z,d=Math.hypot(dx,dz);const facing=(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/Math.max(.01,d);if(showTags20&&a.range>0&&mode!=='overview'&&d<Math.min(3.9,a.range)&&Math.abs(p.y-(camera.position.y-1.68))<1.6&&(d<1.5||facing>.28)&&!hiddenStreetTags94.has(a.label))visible96.push({a,d});}visible96.sort((a,b)=>a.d-b.d);if(visible96.length){const {a,d}=visible96[0];a.sprite.scale.set(1.75,.34,1);a.sprite.visible=true;}
 const d=Math.hypot(camera.position.x-stageX,camera.position.z-stageZ);
 const target=music&&mode!=='overview'&&d<27?.66/(1+(d/7.6)**2):0;
 mcClip20.volume=Math.min(1,Math.max(0,mcClip20.volume+(target-mcClip20.volume)*.18));
}


// V21 rendering: procedural sky, materials, shafts at night, water and contact shading.
const uniforms21={hours:{value:16},wet:{value:0},elapsed:{value:0},sunDir:{value:new T.Vector3(-.4,.8,.2)},nightAmt:{value:0},gust:{value:0}};
const skyMat21=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:true,toneMapped:false,uniforms:uniforms21,
vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`precision highp float;varying vec3 dir;uniform float hours,wet,elapsed,nightAmt,gust;uniform vec3 sunDir;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),u.x),u.y);}
float fb(vec2 p){float a=.51,r=0.;for(int i=0;i<5;i++){r+=a*n(p);p=mat2(1.7,-1.2,1.2,1.7)*p;a*=.48;}return r;}
void main(){vec3 v=normalize(dir);float y=max(.001,v.y);float dusk=1.-smoothstep(.0,.30,sunDir.y);float farth=pow(1.-clamp(y,0.,1.),5.);
vec3 daylight=mix(vec3(.32,.54,.73),vec3(.118,.337,.64),pow(y,.38));daylight=mix(daylight,vec3(.94,.82,.62),farth*.55);
daylight=mix(daylight,mix(vec3(.35,.34,.54),vec3(.98,.52,.33),farth),dusk*.59);
vec3 dark=mix(vec3(.062,.111,.193),vec3(.013,.029,.076),y);vec3 c=mix(daylight,dark,nightAmt);
float sd=max(0.,dot(v,sunDir));c+=vec3(1.,.77,.41)*(pow(sd,54.)*.24+pow(sd,12.)*.055+smoothstep(.99917,.99983,sd)*2.1)*(1.-wet*.89)*(1.-nightAmt);
vec3 md=normalize(vec3(.41,.44,-.78));float m=dot(v,md);float edge=smoothstep(.9969,.99765,m),lim=smoothstep(-.047,-.020,dot(v-md,normalize(vec3(-.9,.05,-.2))));
c+=vec3(.74,.84,.96)*(pow(max(m,0.),37.)*.118+edge*lim*1.03)*nightAmt*(1.-wet*.93);
vec2 s=vec2(atan(v.z,v.x),asin(v.y))*255.;vec2 a=floor(s);float st=h(a);vec2 sm=fract(s)-vec2(h(a+4.31),h(a+13.67));float dotstar=(1.-smoothstep(0.,.12,length(sm)));c+=vec3(.78,.86,1.)*dotstar*step(.969,st)*nightAmt*(1.-wet)*smoothstep(.02,.20,y)*(.68+.30*sin(elapsed*.6+st*444.));
vec2 p=v.xz/(y+.175)*2.84+vec2(elapsed*.019*(1.+gust*.45),-elapsed*.008*(1.+gust*.35));
float cloud=fb(p),mask=smoothstep(mix(.51,.25,wet),mix(.68,.47,wet),cloud)*smoothstep(.02,.14,y);
float lighting=fb(p+vec2(.21,-.31));vec3 cl=mix(vec3(.7,.74,.77),vec3(.98,.91,.80),smoothstep(.43,.64,lighting));
cl=mix(cl,vec3(.40,.46,.51),wet*.90);cl=mix(cl,vec3(.05,.075,.123),nightAmt*.86);
c=mix(c,cl,mask*mix(.83,.98,wet));c=mix(c,mix(vec3(.68,.76,.76),vec3(.065,.092,.140),nightAmt),(1.-smoothstep(-.05,.16,v.y))*.65);gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
const vault21=new T.Mesh(new T.SphereGeometry(160,34,21),skyMat21);vault21.renderOrder=-999;vault21.frustumCulled=false;scene.add(vault21);
function takeTexture21(colors,kind){
 const q=document.createElement('canvas');q.width=q.height=384;const ctx=q.getContext('2d');
 const grad=ctx.createLinearGradient(0,0,350,380);grad.addColorStop(0,colors[0]);grad.addColorStop(1,colors[1]);ctx.fillStyle=grad;ctx.fillRect(0,0,384,384);
 for(let i=0;i<5200;i++){const x=rand()*384,y=rand()*384,d=rand(),v=i%4?255:24;ctx.fillStyle='rgba('+v+','+v+','+v+','+(.023+.11*d)+')';ctx.fillRect(x,y,1+rand()*2.9,1+rand()*2.4)}
 if(kind==='wood'){for(let i=0;i<580;i++){const x=rand()*384,y=rand()*384;ctx.strokeStyle=i%3?'#3e2a2330':'#e4bc892f';ctx.lineWidth=.25+rand()*.84;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+32,y-1.6,x+47+rand()*90,y+rand()*3-1.5);ctx.stroke()}}
 if(kind==='brick'){for(let row=0;row<12;row++)for(let col=-1;col<6;col++){const x=col*76+(row%2)*38,y=row*32;ctx.fillStyle=['#7b5548','#956c59','#895f50','#9a705b','#80574a','#a67760'][(row*7+col+21)%6];ctx.fillRect(x+1.6,y+1.6,72.5,29.3);ctx.fillStyle='#efe1c014';ctx.fillRect(x+2,y+2,71.5,1.8);}}
 if(kind==='pavers'){ctx.strokeStyle='#4b4d4988';ctx.lineWidth=2;for(let row=0;row<8;row++){for(let j=-1;j<8;j++){const x=j*66+row%2*33;ctx.fillStyle=['#aca89a','#a5a29a','#aea79a','#96968d'][(j+row+8)%4];ctx.fillRect(x,row*48,65,47);ctx.strokeRect(x,row*48,66,48)}}}
 if(kind==='gravel'){for(let i=0;i<3000;i++){let x=rand()*384,y=rand()*384,r=.45+rand()*2;ctx.fillStyle=['#756a58','#a69c86','#b2a488','#867d6a','#c0b49a','#817b6a'][i%6];ctx.beginPath();ctx.ellipse(x,y,r,.63*r,rand()*3,0,7);ctx.fill()}}
 const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return tx;}
function apply21(ids,texture,h=.019,rep=1){for(const id of ids){const m=mats[id];if(!m)continue;const map=texture.clone();map.repeat.set(rep,rep);map.needsUpdate=true;m.map=map;m.color.set(0xffffff);m.bumpMap=map;m.bumpScale=h;m.needsUpdate=true;}}
const wood21=takeTexture21(['#7d573e','#b68a62'],'wood'),darkwood21=takeTexture21(['#4d3e33','#80634b'],'wood'),
concrete21=takeTexture21(['#98958b','#b2aa95'],'concrete'),asphalt21=takeTexture21(['#535455','#646565'],'concrete'),brick21=takeTexture21(['#605045','#8b7763'],'brick'),pavers21=takeTexture21(['#b2aa9e','#aca69c'],'pavers'),gravel21=takeTexture21(['#8b8068','#b3a68c'],'gravel');
apply21([0x916745,0x8e704f,0xa88761,0xb48658,0x8c6447,0x80563c,0x9d7e5d,0x9f8460],wood21,.021,1.1);
apply21([0x523b2b,0x6a4834,0x574431,0x675342,0x796044,0x745144,0x815b41],darkwood21,.026,1.1);
apply21([0x7e543e],brick21,.033,2.4);apply21([0xa9a294,0x9a8b70,0xaaa79a,0x98948b,0x8e8d81],concrete21,.017,3.8);
apply21([0x585a59,0x70706a],asphalt21,.023,4);apply21([0xb6aea0,0xb0a697,0xbeb3a4],pavers21,.017,9);apply21([0x9b9380],gravel21,.016,2.0);
if(mats[0xa57546]){apply21([0xa57546],wood21,.011,1.5);mats[0xa57546].roughness=.32;}
if(typeof ally==='object'){ally.metalness=.64;ally.roughness=.23;}
for(const m of Object.values(mats)){if(m.roughness>.8&&m.color?.r>.75&&m.color?.g>.7)m.roughness=.79}
sun.shadow.bias=-.00013;sun.shadow.normalBias=.037;sun.shadow.radius=2.1;sun.shadow.mapSize.set(2048,2048);
R.toneMappingExposure=1.14;
const wetKeys21=[0x585a59,0x70706a,0xa9a294,0x9a8b70,0xaaa79a,0xb6aea0,0xb0a697];
const poleLights21=[];
for(const x of [-21,-4,13,30]){
 const l=new T.PointLight(0xffc583,0,14,2);l.position.set(x,5.91,12.05);scene.add(l);poleLights21.push(l);
 for(const u of [-.088,.088])mesh(new T.BoxGeometry(.14,.013,.26),new T.MeshStandardMaterial({color:0xe6d7ab,emissive:0xffcb71,emissiveIntensity:.1,roughness:.5}),x+u,6.37,12.05,false);
}
const halos21=new T.MeshStandardMaterial({color:0xfff0cc,emissive:0xffcf72,emissiveIntensity:0,roughness:.42});
for(const p of [[-13,3.25,.25],[-6.50,2.21,-2.61],[2.30,2.54,-2.83],[14.65,2.88,-4.42],[22.95,3.09,-7.77],[30.21,3.07,4.21]]){
 const [x,y,z]=p;mesh(new T.SphereGeometry(.079,12,8),halos21,x,y,z,false);
 tube([x,y+.065,z],[x,y+.23,z],.011,0x4c4940);
}
function atmosphere21(t){
 const hour=clockHour17,alt=(hour-6)/12*Math.PI,a=(hour-12)*.19;
 const y=Math.sin(alt),x=Math.sin(a)*.95,z=.51*Math.cos(a);
 const b=new T.Vector3(x,y,z).normalize();
 uniforms21.hours.value=hour;uniforms21.wet.value=wet17;uniforms21.elapsed.value=t*.001;uniforms21.nightAmt.value=T.MathUtils.clamp((.16-y)/.38,0,1);uniforms21.sunDir.value.copy(b);
 vault21.position.copy(game16&&useThird55()&&mode!=='overview'?cam16.position:camera.position);
 if(y>.045){sun.position.set(b.x*67,Math.max(4,b.y*68),b.z*67);sun.intensity=(1.32+Math.min(1,y)*1.62)*(1-wet17*.77);sun.color.set(y<.3?0xffba79:0xffe6bd);}else{sun.position.set(19,44,-59);sun.intensity=.27*(1-wet17*.55);sun.color.set(0xa6c8ff);}
 const aNight=uniforms21.nightAmt.value;
 for(const p of poleLights21)p.intensity=18*aNight;
 halos21.emissiveIntensity=2.6*aNight;
 for(const id of wetKeys21){let m=mats[id];if(m){m.roughness=.91-.24*wet17;m.metalness=0;}}
 for(const v of wetFloor17){v.visible=false;v.material.opacity=0;}
}


// V21 gameplay: one interact key, jump, nonlethal comic scuffles, and more local lines.
const interactBox21=document.getElementById('eHint21'),actionBox21=document.getElementById('eMenu21'),talk21=document.getElementById('local21');
let act21=null, localUntil21=0,localSource21='',jumpAt21=-1,jumpLift21=0, brawl21=null,offered21=null,eLast21=-9999,locked21=false,jumpRequest81=false;
const ambientSeen21=new Map();
const interaction21=[
 {name:'Cyklomechanik',actor:mechanic,type:'mechanic'},
 {name:'Sabit',actor:sub20,type:'sabot69'},
 {name:'VÝČEP',type:'tap',x:-1.52,z:-5.15},
 {name:'Policie',type:'police',x:-20.15,z:2.18},
 {name:'Rastafariáni',type:'rasta',actor:rasta[0]},
 {name:'Sprejer',actor:marker17[0],type:'tag'},{name:'Sprejer',actor:marker17[2],type:'tag'},
 {name:'Návštěvnice',actor:flirt16,type:'flirt'},
 {name:'Skejťák',actor:waitingSkaters[0],type:'skater'},
 ...friends16.map(a=>({name:'Host',type:'guest',actor:a})),
 ...standing18.slice(0,9).map((a,i)=>({name:i%2?'Host':'Hostka',type:'guest',actor:a})),
 ...pavementCrew.map(a=>({name:'Skupinka před klubem',type:'crew',actor:a}))
];
function near21(){
 if(mode==='overview'||!menu16.hidden||camera.position.y>3.45)return null;
 if(shopReady84&&machineNear84())return machineAction84;if(canPour())return interaction21[2];
 if(at16(-20.15,2.18)<2.57)return interaction21[3];
 return interactAt62();
}
var timoEnd78=0,timoAudio78=null;
function timoProtected78(t){return timoEnd78>t||!!(timoAudio78&&currentV48?.el===timoAudio78);}
function sayLocal21(who,line,t=performance.now(),seconds=4.8){if(timoProtected78(t))return;if(source55&&!announce55(source55))return;if(source55)lockedSource55=source55;localSource21=who;talk21.querySelector('b').textContent=who;talk21.querySelector('span').textContent=line;localUntil21=t+seconds*1000;calmUntil96=Math.max(calmUntil96,localUntil21+2600);talk21.hidden=false;if(!playCzech46(line)&&voice&&'speechSynthesis' in window&&!speechSynthesis.speaking)rastaSpeak(line,.97,1);}
function hideActions21(){actionBox21.hidden=true;act21=null;}
function showActions21(a){
 act21=a;if(locked21)document.exitPointerLock();actionBox21.hidden=false;actionBox21.querySelector('b').textContent=a.type==='stall49'?'Pankáč: Zůstaneš chvíli?':a.type==='rasta'&&game16?'Rastafariáni: Chceš jointa?':a.name;
 const list=actionBox21.querySelector('div');list.replaceChildren();
 const choices=a.type==='party61'?[[a.idx===0?'partyAsk61':'partyDress61',a.idx===0?'Zeptat se na objetí a pusu':'Zeptat se na svléknutí']]:a.type==='stall49'?[['stallYes49','Dát si (herní scénka)'],['stallNo49','Ne, díky']]:a.type==='rasta'&&game16?[['rYes28','Ano'],['rNo28','Ne']]:[['chat','Promluvit'],['beer','Dát si spolu pivo'],['offer','Nabídnout joint'],['fight','Dát pěstí']];
 if(a.type==='crew'||a.type==='rubenz71')choices.splice(1,2);
 for(const [k,s] of choices){const b=document.createElement('button');b.textContent=s;b.onclick=()=>{runAction21(k);requestLook27();};list.appendChild(b)}
 const x=document.createElement('button');x.textContent='Zpět';x.onclick=()=>{hideActions21();requestLook27();};list.appendChild(x);
}
function cup21(parent,type){const g=new T.Group();parent.add(g);g.position.set(.03,-.266,.230);
 if(type==='offer'){limb(g,[0,0,0],[.021,.061,.061],.008,0xe0d4b8);}
 else {ovalLocal(g,[.053,.066,.053],[0,.028,0],0xbd7e37);ovalLocal(g,[.055,.019,.055],[0,.081,0],0xe8dec4);}
 return g;}
let manualSpeechEpoch94=0;
function interruptManual94(actor,t=performance.now()){manualSpeechEpoch94++;manualUntil96=t+12000;manualOwner96=actor?.r??actor;calmUntil96=0;const prev=currentV48;currentV48=null;timoEnd78=0;try{prev?.webSource?.stop();}catch{}try{prev?.el?.pause();}catch{}for(const q of voicesQ48.splice(0)){try{q.done();}catch{}}if(window.speechSynthesis?.speaking||window.speechSynthesis?.pending)window.speechSynthesis.cancel();synthSpatial94=null;for(const el of document.querySelectorAll('audio'))if(voiceOrig48.has(el)&&!el.paused)try{el.pause();}catch{}activeCast77=null;castClips77.clear();eliskaChatStage=0;localUntil21=0;localSource21='';talk21.hidden=true;lockedSource55=actor??null;chosenVoice55=actor??null;return manualSpeechEpoch94;}
function runAction21(which,t=performance.now()){
 const a=act21;if(!a)return false;hideActions21();
 if(which==='partyAsk61'||which==='partyDress61')return partyAction61(a.idx,t);if(which==='stallYes49')return startStall49(t);if(which==='stallNo49')return true;if(which==='rYes28')return startRasta28(t);if(which==='rNo28'){lastR28=t;return thanksR();}if(which==='chat'){const manualTicket94=interruptManual94(a.actor?.r,t);
  if(a.type==='franta77'){extraSpeak51('franta',t);}else if(a.type==='mechanic'){sayLocal21('Ty','Zdarec, kolik koštuje oprava kola?',t,1.35);setTimeout(()=>{if(manualSpeechEpoch94===manualTicket94)sayLocal21('Cyklomechanik','Na to nemáš, kámo.');},1400);}
  else if(a.type==='tag'){sayLocal21('Sprejer','Sice jsem na piku, ale myslím si, že taguju dobře. A večer jdu na vlak.',t,6);}
  else if(a.type==='skater'){sayLocal21('Skejťák','Uííí! Ještě jednou!',t,3);}
  else if(a.type==='crew'){sayLocal21('Chlápek v bomberu','Jsi nějakej černej. Nejsi Afroameričan? My máme rádi jenom bílý Čechy. Landa je náš bůh.',t,7);}
  else if(a.type==='cast77'){chatCast77(a.actor,t);}else if(a.type==='rubenz71'){rubSpeak71(t);}else if(a.type==='sabot69'){sabotSpeak69(t);}else if(a.type==='tony56'){tonySpeak56(t);}else if(a.type==='luba54'||a.type==='ivan54'){talkRamp54(a.type,t);}else if(a.type==='praha52'){if(!startPraha52(t,true))prWanted52=true;}else if(a.type==='zav51'){playZav51(t);}else if(a.type==='mayor51'){extraSpeak51('mayor',t);}else if(a.type==='bohus51'){extraSpeak51('bohus',t);}else if(a.type==='rampStory51'){rampSpeak51(t);}else if(a.type==='mich50'){rap50(deck50[1],t);}else if(a.type==='maniak50'){rap50(deck50[2],t);}else if(a.type==='wall47'){wallSpeak47(t);}else if(a.type==='rose41'){roseSpeak41(t);}else if(a.type==='dispatch41'){triggerDispatch41(t);}else if(a.type==='nino39'){ninoSpeak39(t);}else if(a.type==='zed38'){sayZed38(t);}else if(a.type==='optik37'){scoped55(optik37.r,()=>optikSpeak37(t,true,true));}else if(a.type==='eliska83'||(a.type==='trio36'&&a.index===2)){chatEliska83(t);}else if(a.type==='trio36'){lineSkate36(a.index,t);}else if(a.type==='martens35'){if(celkaAudio34.paused&&danVoice33.paused)martensSpeak35(t);}else if(a.type==='celka34'){celkaSpeak34(t);}else if(a.type==='dan33'){greetDan33(t);}else if(a.type==='pluto'){plSay25(t);}
  else if(a.type==='tafrob'){sayTaf24(t);}
  else if(a.type==='nervous'){sayLocal21('Návštěvník','Čau, jak se máš? Něco…?',t,4.2);}
  else if(a.type==='flirt'){sayLocal21('Holka z klubu','Co, nerozdáme si to dneska?',t,4);}
  else if(a.type==='rasta'){if(!thanksR())sayLocal21('Rastafariáni','Hej, nechceš taky potáhnout?',t,4);}
  else {const lines=['Vítej v Brně, vole!','Odkud jsi přišel, z Cajzlu?','Jo, my pijem Poutníka.','Old school, píčo.'];sayLocal21(a.name,lines[Math.floor(t/700)%lines.length],t,4);}
  return true;
 }
 if(which==='fight'){
  if(brawl21||!a.actor||!game16||!player16)return false;
  const n=a.actor, pr=player16.r, x=n.r.position.x,z=n.r.position.z,px=pr.position.x,pz=pr.position.z;
  if(Math.hypot(x-px,z-pz)>3.10)return false;
  brawl21={start:t,n,p:player16,x,z,px,pz,yr:n.r.rotation.y,dy:pr.rotation.y,ay:n.arms[1].rotation.x};
  sayCZ77(a.name,'Ty šupáku!',t,1.6,true,.96,.93);return true;
 }
 if(which==='beer'||which==='offer')return startShare73(a,which,t);
 return false;
}
function pressE21(t=performance.now()){
 if(trafficFall92)return true;if(!menu16.hidden)return false;
 if(act21){hideActions21();return true;}
 if(t-eLast21<140)return false;eLast21=t;if(trafficInteract92(t))return true;if(graffitiAct93(t))return true;
 if(sceneParty61||crewDown63(t))return true;const party=nearParty61();if(party){showActions21(party);return true;}if(session49)return true;if(canStall49()){showActions21(wcScenario49);return true;}if(canUrinal42()&&startWC42(t))return true;if(rScene28&&rastaRange())return true;const a=near21();if((!a||a.type==='rasta')&&openRasta28(t))return true;if(!a)return false;if(a.type==='rasta'&&game16)return true;
 if(a.type==='spray84')return sprayBurst84(t);if(a.type==='shopnpc84'){interruptManual94(a.actor?.r,t);return shopSpeak84(a.actor,t);}if(a.type==='tap'&&game16)return newBeer32(t);if(a.type==='tap')return startPour(t);
 if(a.type==='police'){interruptManual94(a.actor?.r,t);policeTalk16(t);sayLocal21('Policista','Vy jdete mezi tu chátru? Slyšeli jsme, že jsou tam nějaký drogy. Radši si dávejte pozor.',t,5.3);return true;}
 showActions21(a);return true;
}
window.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k==='e'&&!e.repeat&&pressE21()){e.preventDefault();e.stopImmediatePropagation();}
 if((e.code==='Space'||e.key===' '||e.key==='Spacebar')&&game16&&!orbit&&menu16.hidden&&actionBox21.hidden&&!e.target?.closest?.('input,textarea,select,[contenteditable=true]')){e.preventDefault();if(!e.repeat&&!brawl21&&!locker49(performance.now())&&!wcDoing42&&!crewDown63(performance.now()))jumpRequest81=true;}
 if(k==='escape'&&act21){hideActions21();e.stopImmediatePropagation();}
 if(k==='shift')keys.add('sprint21');
},true);
window.addEventListener('keyup',e=>{if(e.key==='Shift')keys.delete('sprint21')});
document.getElementById('lock21').onclick=()=>{
 if(document.pointerLockElement){document.exitPointerLock();return;}
 if(!R.domElement.requestPointerLock)return;
 const q=R.domElement.requestPointerLock();if(q?.catch)q.catch(()=>{});
};
document.addEventListener('pointerlockchange',()=>{locked21=document.pointerLockElement===R.domElement;document.getElementById('lock21').textContent=locked21?'Myš zachycena (Esc)':'Rozhlížení myší';});

let skateLoop21=null,skateGain21=null,skateFilter21=null,lastSkate21=-99999;
function skateSound21(t){
 if(!audio||audio.state!=='running'||!music)return;
 if(!skateLoop21){
  skateLoop21=audio.createBufferSource();skateLoop21.buffer=noise;skateLoop21.loop=true;skateLoop21.playbackRate.value=.83;
  skateFilter21=audio.createBiquadFilter();skateFilter21.type='highpass';skateFilter21.frequency.value=1470;
  skateGain21=audio.createGain();skateGain21.gain.value=0;skateLoop21.connect(skateFilter21);skateFilter21.connect(skateGain21);skateGain21.connect(audio.destination);skateLoop21.start();
 }
 const d=Math.hypot(camera.position.x-ramp.x,camera.position.z-ramp.z);
 skateGain21.gain.setTargetAtTime(mode==='overview'?0:.07*noiseTargets62(voicePriority59(t),true).skate/(1+(d/2.5)**2),audio.currentTime,.08);
 if(d<3.8&&!voicePriority59(t)&&lastSkate21+2400<t){lastSkate21=t;hit(audio.currentTime+.01,910,.09,.15);}
}
function movement21(t,pre=false){
 const b=brawl21;
 if(pre){jumpLift21=0;
 if(jumpRequest81){jumpRequest81=false;if(jumpAt21<0){jumpBase77=lowGround77(camera.position.x,camera.position.z);jumpAt21=t;}}
 if(jumpAt21>=0){const u=Math.max(0,(t-jumpAt21)/720);
 if(u>=1){jumpAt21=-1;camera.position.y=1.68+lowGround77(camera.position.x,camera.position.z);}else{jumpLift21=.84*Math.sin(Math.PI*u);const support=lowGround77(camera.position.x,camera.position.z),lift=jumpBase77+jumpLift21;if(u>.5&&support>=lift){jumpAt21=-1;jumpLift21=0;}camera.position.y=1.68+Math.max(support,lift);}}
 return;} if(b)combat47(t,b);
}
function gameplayTick21(t){
 const n=near21();interactBox21.hidden=!n||!actionBox21.hidden||!!brawl21;
 if(n)interactBox21.textContent=n.type==='stall49'?'Akce · promluvit u kabinky':n.type==='tap'?(drink27?'Piješ…':pourWhen>=0?'Čepuje se…':poured?'Akce · vypít pivo':'Akce · objednat pivo'):n.type==='police'?'Akce · promluvit s hlídkou':'Akce · '+n.name;
 if(act21&&act21.actor&&Math.hypot(camera.position.x-act21.actor.r.position.x,camera.position.z-act21.actor.r.position.z)>3.1)hideActions21();
 if(t>localUntil21)talk21.hidden=true;
 if(offered21){const m=offered21;if(t>m.ends){m.cup.removeFromParent();offered21=null;}else m.a.arms[1].rotation.x=-.68+.37*Math.sin(t*.005);}
 skateSound21(t);
 if(!game16||mode==='overview'||!menu16.hidden||t<localUntil21||!actionBox21.hidden)return;
 const watch=[
 ['chant',25.0,-9,4.25,'Parta u DJů','Naše věc crew, brněnský reprezent! Yeah, oh yeah!'],
 ['old',22.67,-7.4,2.39,'Tanečník','Old school, píčo!'],
 ['skate',ramp.x-2.1,ramp.z+1.3,4.62,'Skejťák','Uííí!'],
 ['tag',18.72,7.96,2.42,'Sprejer','Sice jsem na piku, ale myslím si, že taguju dobře. A večer jdu na vlak.'],
 ['welcome',1.8,.12,3.12,'Host','Vítej v Brně, vole!']
 ];
 const q=watch.filter(([id,x,z,r])=>Math.hypot(camera.position.x-x,camera.position.z-z)<Math.min(3.1,r)&&(!ambientSeen21.has(id)||t-ambientSeen21.get(id)>67000)).sort((a,b)=>Math.hypot(camera.position.x-a[1],camera.position.z-a[2])-Math.hypot(camera.position.x-b[1],camera.position.z-b[2]))[0];
 if(q){const a=nearestFromPoint55(q[1],q[2],q[0]);if(!frame55||eligible55(a,t)){ambientSeen21.set(q[0],t);scoped55(a,()=>sayLocal21(q[4],q[5],t,q[0]==='tag'?6:4.2));}}
}

(function cleanUi21(){const foot=document.querySelector('footer'),mapPanel=document.createElement('section'),go=document.createElement('button');mapPanel.hidden=true;mapPanel.id='mapPanel21';mapPanel.setAttribute('aria-label','Místa a nastavení');Object.assign(mapPanel.style,{position:'absolute',bottom:'64px',left:'16px',right:'16px',maxWidth:'720px',zIndex:'6',display:'flex',flexWrap:'wrap',gap:'7px',padding:'11px',background:'#1c231dec',border:'1px solid #827452',borderRadius:'9px'});const keep=new Set(['pick16','djAudio','lock21','hint']);for(const n of [...foot.children])if(!keep.has(n.id))mapPanel.appendChild(n);document.body.appendChild(mapPanel);go.id='mapToggle89';go.textContent='Menu';go.onclick=()=>{mapPanel.hidden=!mapPanel.hidden;go.setAttribute('aria-expanded',String(!mapPanel.hidden));};foot.prepend(go);mapPanel.addEventListener('click',e=>{if(e.target instanceof HTMLButtonElement&&['overview','entrance','yard','bar','wc','ramp','pergola','west','streetwest','streetsouth','streeteast','stairs','guests','dj','southLook','insideEastLook','yellow','toilets','sw','workshop','streetCrew','rasta','yard18'].includes(e.target.id)){mapPanel.hidden=true;go.setAttribute('aria-expanded','false');}});})();

// V22: evening party extras. All characters in the table vignette are fictional adults.
const moreSmoke22=[];
for(const [i,a] of crowd.entries()){
 if(a.wisps.length||i%2===1)continue;
 limb(a.arm,[-.032,-.049,.254],[-.053,-.017,.313],.0066,0xe5dbca);
 ovalLocal(a.arm,[.009,.008,.009],[-.054,-.014,.313],0xbf624c);
 for(let j=0;j<2;j++){const sp=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xdfdbd4,transparent:true,opacity:0,depthWrite:false}));scene.add(sp);moreSmoke22.push({a,sp,j});}
}
const cough22=person(9.55,4.14,.043,5,'street',1.8);
const coughedJoint22=cup21(cough22.arms[1],'offer');coughedJoint22.position.set(.007,-.286,.204);
const spit22=[];
for(let i=0;i<8;i++){const o=mesh(new T.SphereGeometry(.012,6,5),0xd6d8bc,0,0,0,false);o.visible=false;spit22.push(o)}
const spitDecal22=mesh(new T.CircleGeometry(.10,10),new T.MeshStandardMaterial({color:0x858678,transparent:true,opacity:0,depthWrite:false}),9.78,.075,4.09,false);
spitDecal22.rotation.x=-Math.PI/2;spitDecal22.scale.y=.48;
let coughSince22=-50000,coughReset22=true,coughAudioStep22=-1,coughLine22=false;
const party22=[];
const table22={x:16.48,z:-2.42};
const partyNodes22=[];
const actorCount22=scene.children.length;
box(table22.x,.754,table22.z,3.98,.13,1.34,0x927759,true);
for(let x of [-1.47,1.47])for(let z of [-.50,.50])box(table22.x+x,.391,table22.z+z,.115,.68,.108,0x45443d,true);
for(let i=0;i<3;i++){const a=person(table22.x-1.11+i*1.11,table22.z+.10,.827,[3,2,4][i],'street',.025);party22.push(a);}
for(const [i,a] of party22.entries()){
 const s=[skins[3],skins[2],skins[4]][i],h=[0x302a2c,0xa77b55,0x513a32][i];a.hh.children[0].material=mat(s);a.hh.children[1].material=mat(h);
 for(const d of [-1,1])ovalLocal(a.hh,[.045,.170,.066],[d*.091,-.069,-.031],h);
 a.b.scale.set(.93,1.00,.91);a.r.scale.setScalar(i===1?.96:1);
 if(i===0){a.b.children[1].material=mat(0x833e61);a.b.children[2].material=mat(0x442d46);
 for(const k of [-1,1]){ovalLocal(a.b,[.072,.053,.041],[k*.067,.348,.106],0x833e61);plank(a.b,[.023,.21,.019],[k*.092,.405,.092],0x593244)}}
 if(i===1){a.b.children[1].material=mat(s);a.b.children[2].material=mat(0x574462);
 for(const k of [-1,1]){ovalLocal(a.b,[.077,.068,.071],[k*.070,.342,.111],s);ovalLocal(a.b,[.016,.016,.007],[k*.071,.327,.175],0xa16755);}
 for(const q of a.arms)q.children[0].material=mat(s);}
 if(i===2){a.r.rotation.y=Math.PI;a.b.children[1].material=mat(0x4f566b);a.b.children[2].material=mat(s);
 for(const l of a.legs){l.children[0].material=mat(s);l.children[1].material=mat(s);ovalLocal(l,[.107,.10,.079],[0,-.017,-.057],s);ovalLocal(l,[.107,.084,.085],[0,-.31,.012],0x59525d);}
 for(const sgn of [-1,1])limb(a.b,[0,.037,-.151],[sgn*.128,.102,-.065],.015,0x93465d);
 limb(a.b,[0,.043,-.152],[0,-.073,-.147],.020,0x93465d);a.b.rotation.x=.41;}
}
const watchers22=[];
for(const [i,[x,z]] of [[0,[14.99,-.75]],[1,[16.21,-.51]],[2,[17.42,-.50]],[3,[18.48,-.77]]]){
 const a=person(x,z,.043,[6,3,7,5][i],'queue',Math.PI+.087*(i-1));a.hh.rotation.x=-.30;a.arms[1].rotation.x=-.81;
 ovalLocal(a.arms[1],[.049,.069,.049],[.013,-.225,.21],0xc48d48);ovalLocal(a.arms[1],[.048,.019,.047],[.013,-.166,.21],0xf3ddad);
 const drool=limb(a.hh,[.021,-.063,.118],[.029,-.128,.128],.005,0xaac7cb);watchers22.push({a,drool});}
for(const p of scene.children.slice(actorCount22))if(!p.isLight)partyNodes22.push(p);
const adultButton22=document.getElementById('adult22'),gag22=document.getElementById('gag22');
let adult22=true,partyStart22=-1,partyLast22=-9999,partyLine22=-1;
adultButton22.onclick=()=>{adult22=!adult22;adultButton22.textContent=adult22?'Scénka 18+: zap.':'Scénka 18+: vyp.';for(const p of partyNodes22)p.visible=adult22;if(!adult22){gag22.hidden=true;partyStart22=-1;}};
function gagsTick22(t){
 const there=mode!=='overview'&&Math.hypot(camera.position.x-9.55,camera.position.z-4.14)<3.47,age=(t-coughSince22)/1000;
 if(there&&coughReset22&&t-coughSince22>18000){coughSince22=t;coughAudioStep22=-1;coughLine22=false;coughReset22=false;}
 if(!there&&age>5.5)coughReset22=true;
 const now=(t-coughSince22)/1000, lean=now>=.53&&now<3.36?Math.min(1,(now-.53)*3.3,(3.36-now)*4):0;
 cough22.b.rotation.x=.045+lean*(.76+.095*Math.sin(now*19));cough22.b.position.y=.79-lean*.17;cough22.hh.rotation.x=.07+lean*.27;
 for(let i=0;i<2;i++){cough22.arms[i].rotation.x=-.27+lean*(.54+.06*Math.sin(now*17+i));cough22.arms[i].rotation.z=(i?-.14:.14)*lean;cough22.legs[i].rotation.x=.20*lean;}
 if(lean>.58&&audio&&audio.state==='running'&&there){const k=Math.floor((now-.52)/.36);if(k!==coughAudioStep22&&k<6){coughAudioStep22=k;hit(audio.currentTime+.006,730,.16,.28);tone(151,96,.115,audio.currentTime+.006,.12,'triangle');}}
 for(const [i,o] of spit22.entries()){const u=now-2.52-i*.018;o.visible=u>0&&u<.44;if(o.visible){o.position.set(9.60+u*(1.15+.15*i),.76+u*.44-3.8*u*u,4.07-u*(.44+i*.034));}}
 spitDecal22.material.opacity=now>2.91&&now<20?.45*Math.min(1,(20-now)/5):0;
 if(now>3.74&&now<4.1&&there&&!coughLine22&&eligible55(cough22.r,t)){coughLine22=true;sayLocal21('Host po potáhnutí','Ty jo, to byla síla. Dobrý prd.',t,4);}
 for(const {a,sp,j} of moreSmoke22){const d=Math.hypot(camera.position.x-a.root.position.x,camera.position.z-a.root.position.z),u=(t*.00042+j*.41+a.i*.17)%1;sp.visible=d<33||mode==='overview';
 if(sp.visible){const p=a.arm.localToWorld(new T.Vector3(-.054,-.014,.313));sp.position.set(p.x+.44*u+.054*Math.sin(u*6+a.i),p.y+u*1.10,p.z+.22*u);sp.scale.setScalar(.115+.54*u);sp.material.opacity=.50*Math.sin(Math.PI*u)*(1-u*.4);}}
 if(!adult22)return;
 const phase=t*.0067;for(const [i,a] of party22.entries()){
  const w=phase+i*.87;a.r.position.x=table22.x-1.11+i*1.11+.084*Math.sin(w);a.b.position.y=.79+.073*Math.abs(Math.sin(w));
  a.b.rotation.z=.14*Math.sin(w*.75);a.b.rotation.x=i===2?.44+.07*Math.sin(w):.12*Math.sin(w*.72);
  a.hh.rotation.y=.27*Math.sin(w*.7);a.mouth.scale.y=.006+.015*Math.max(0,Math.sin(t*.022+i));
  for(let n=0;n<2;n++){a.legs[n].rotation.x=.16*Math.sin(w+(n?0:Math.PI));a.arms[n].rotation.x=(i===1?-.82:i===2?-.15:-.67)+.25*Math.sin(w+n*.74);a.arms[n].rotation.y=i===1?(n?-1.17:1.13):.19*Math.sin(w);}
 }
 for(const [i,{a,drool}] of watchers22.entries()){a.hh.rotation.x=-.26+.09*Math.sin(t*.005+i);a.b.rotation.x=-.095;a.arms[1].rotation.x=-.76+.09*Math.sin(t*.003+i);drool.scale.y=.90+.18*Math.sin(t*.006+i);}
 const d=Math.hypot(camera.position.x-table22.x,camera.position.z-table22.z);
 if(mode==='overview'||d>6.1||!menu16.hidden){gag22.hidden=true;if(partyStart22>=0)partyLast22=t;partyStart22=-1;partyLine22=-1;return;}
 if(partyStart22<0&&t-partyLast22>10500){partyStart22=t;partyLine22=-1;}
 const elapsed=(t-partyStart22)/1000;
 if(partyStart22<0||elapsed>13.3){gag22.hidden=true;return;}
 const idx=elapsed<3.12?0:elapsed<8.15?1:2, lines22=['Old school, jedem!','Co, chcete je vidět, kurva? Já vám je ukážu. Tady jsou!','Jo, udělej mi to, jsem načatá.'];
 gag22.hidden=false;gag22.querySelector('b').textContent='Tanečnice '+(idx+1);gag22.querySelector('span').textContent=lines22[idx];
 if(frame55){gag22.hidden=true;return;}if(partyLine22!==idx){partyLine22=idx;rastaSpeak(lines22[idx],.96,1.18);}
}


// V23: one nervous, athletic adult character crossing the courtyard.
const walker23=person(4.44,-3.18,.042,3,'street',.3);
walker23.r.scale.set(1.13,1.22,1.12);
walker23.b.scale.set(1.10,1,1.10);
walker23.hh.children[1].scale.set(.129,.043,.115);walker23.hh.children[1].material=mat(0x2d2927);
ovalLocal(walker23.hh,[.066,.022,.023],[0,-.077,.106],0x554036);
for(let s of [-1,1])ovalLocal(walker23.hh,[.021,.029,.012],[s*.066,-.046,.102],0x645046);
ovalLocal(walker23.b,[.23,.256,.146],[0,.292,.014],0x252731);
plank(walker23.b,[.013,.42,.015],[0,.286,.162],0x77777b);
for(let s of [-1,1]){
 let strip=plank(walker23.b,[.014,.116,.018],[s*.102,.222,.145],0x55595e);strip.rotation.z=s*.48;
 let arm=walker23.arms[s===-1?0:1];arm.children[0].material=mat(0x2c2d35);plank(arm,[.016,.138,.016],[s*.047,-.082,.055],0xb0a99b);
}
for(const a of walker23.legs)for(const e of a.children.slice(0,2))e.material=mat(0x4c5f78);
const way23=new T.CatmullRomCurve3([[4.44,-3.18],[6.36,-4.34],[7.94,-5.51],[8.18,-4.64],[7.48,-3.02],[4.94,-2.61],[3.75,-1.85],[2.91,-2.74]].map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal');
const walkTag23=nameplate20('Návštěvník',()=>walker23.r.position,2.13,'#c7ab79',8);
let greeted23=-50000,walkerClock23=0;
interaction21.push({name:'Návštěvník',actor:walker23,type:'nervous'});
function nervousTick23(t){if(isChosen40(walker23))return;
 const pause=t%12900>8700,dt=Math.min(.09,Math.max(0,(t-walkerClock23)/1000));
 walkerClock23=t;const u=(walker23.r.userData.u??.045)+(pause?.0008:.052*dt);walker23.r.userData.u=u%1;
 const P=way23.getPointAt(u%1),D=way23.getTangentAt(u%1),w=t*.0125, j=Math.sin(t*.042);
 walker23.r.position.set(P.x,.043,P.z);walker23.r.rotation.y=Math.atan2(D.x,D.z)+.037*j;
 walker23.b.rotation.z=.034*Math.sin(w*.69)+.018*j;walker23.b.rotation.x=.076+.017*Math.sin(t*.030);
 walker23.hh.rotation.y=.27*Math.sin(w*.29)+.023*j;
 walker23.arms[0].rotation.x=(pause?-.58:-.22)+.12*Math.sin(w)+.046*j;
 walker23.arms[1].rotation.x=(pause?-.66:-.33)-.13*Math.sin(w)-.041*j;
 walker23.arms[1].rotation.z=.22+pause*.24;walker23.arms[0].rotation.z=-.20-pause*.19;
 walker23.legs[0].rotation.x=pause?.021*j:.49*Math.sin(w);walker23.legs[1].rotation.x=-walker23.legs[0].rotation.x;
 const dx=camera.position.x-P.x,dz=camera.position.z-P.z;
 if(game16&&mode!=='overview'&&menu16.hidden&&t>localUntil21&&t-greeted23>26000&&Math.hypot(dx,dz)<2.53){
 greeted23=t;walker23.hh.rotation.y=.11;walker23.r.rotation.y=Math.atan2(dx,dz);sayLocal21('Návštěvník','Čau, jak se máš? Něco…?',t,4.2);}
}


// V24: Tafrob, a stylized adult performer based on the supplied costume reference.
const taf24=person(22.27,-9.54,.044,2,'street',.18);
const tafLine24='Jsem Tafrob, kundo, tvoje noční můra v akci. Plivu ti na ksicht.';
const tafSkin24=0xb88b6d,tafGreen24=0x167351;
taf24.hh.children[0].material=mat(tafSkin24);taf24.hh.children[1].visible=false;


for(let s of [-1,1]){const lens=plank(taf24.hh,[.104,.057,.032],[s*.062,.023,.106],0x141822);lens.rotation.z=s*.029;limb(taf24.hh,[s*.101,.030,.095],[s*.144,.042,-.067],.010,0x15191f);}
plank(taf24.hh,[.037,.010,.030],[0,.030,.121],0x141823);

taf24.b.children[1].material=mat(tafGreen24);
ovalLocal(taf24.b,[.217,.27,.15],[0,.281,.011],tafGreen24);
let n=0;for(const arm of taf24.arms){const sign=n++?-1:1;arm.children[0].material=mat(tafSkin24);
 for(let j=0;j<3;j++)plank(arm,[.110,.022,.113],[sign*.028,-.116-j*.025,.058],[0xe0ded2,0x434a7d,0xe0ded2][j]);
 arm.children[1].material=mat(tafSkin24);
 for(let j=0;j<4;j++)limb(arm,[sign*.042,-.168-j*.026,.126+j*.013],[sign*.012,-.196-j*.022,.154+j*.013],.008,0x534443);
}
for(const a of taf24.legs){a.children[0].material=mat(tafGreen24);a.children[1].material=mat(0x1d624e);}
function number24(back){
 const q=document.createElement('canvas');q.width=512;q.height=384;const c=q.getContext('2d');c.font='900 260px system-ui';c.textAlign='center';c.textBaseline='middle';c.strokeStyle='#354177';c.lineWidth=28;c.strokeText('187',256,190,496);c.strokeStyle='#d3d9d3';c.lineWidth=10;c.strokeText('187',256,190,496);c.fillStyle='#f0eee3';c.fillText('187',256,190,496);
 const tx=new T.CanvasTexture(q);tx.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(.356,.258),new T.MeshStandardMaterial({map:tx,transparent:true,side:T.DoubleSide,roughness:.82}));
 p.position.set(0,.274,back?-.143:.164);p.rotation.y=back?Math.PI:0;taf24.b.add(p);}
number24(false);number24(true);
const purple24=plank(taf24.arms[0],[.213,.085,.081],[.008,-.287,.208],0x654a92);purple24.rotation.z=.20;
for(let i=0;i<8;i++)plank(taf24.arms[0],[.016,.005,.006],[.008+(i-3.5)*.021,-.261,.254],0xa284c7);
nameplate20('Tafrob',()=>taf24.r.position,1.98,'#8dcaba',18);
const tafAudio24=document.getElementById('tafAudio24');let tafLast24=-80000,tafReady24=true;
function sayTaf24(t=performance.now(),play=true){
 if(t-tafLast24<4700)return false;tafLast24=t;tafReady24=false;
 localSource21='Tafrob';talk21.querySelector('b').textContent='Tafrob';talk21.querySelector('span').textContent=tafLine24;localUntil21=t+5200;talk21.hidden=false;
 if(play){tafAudio24.currentTime=0;tafAudio24.volume=.78;tafAudio24.play().catch(()=>{if(voice)rastaSpeak(tafLine24,.94,.61);});}
 return true;
}
interaction21.push({name:'Tafrob',actor:taf24,type:'tafrob'});
function tafTick24(t){if(isChosen40(taf24))return;
 const phase=t*.001*(88/60)*Math.PI*2;
 taf24.b.position.y=.79+.045*Math.abs(Math.sin(phase));taf24.b.rotation.z=.095*Math.sin(phase*.52);
 taf24.hh.rotation.y=.23*Math.sin(phase*.57);taf24.hh.rotation.x=.114*Math.sin(phase);
 taf24.arms[0].rotation.x=-1.05+.19*Math.sin(phase*.53);taf24.arms[1].rotation.x=-.25+.28*Math.sin(phase+.84);
 taf24.legs[0].rotation.x=.095*Math.sin(phase);taf24.legs[1].rotation.x=-taf24.legs[0].rotation.x;
 const dx=camera.position.x-taf24.r.position.x,dz=camera.position.z-taf24.r.position.z,d=Math.hypot(dx,dz);
 if(d>4.25)tafReady24=true;
 if(eligible55(taf24.r,t)&&d<3.12&&mode!=='overview'&&game16&&menu16.hidden&&tafReady24&&t-tafLast24>21000){taf24.r.rotation.y=Math.atan2(dx,dz);sayTaf24(t);}
 if(t-tafLast24<4500)taf24.mouth.scale.y=.01+.018*Math.max(0,Math.sin(t*.031));
}


// V25: MC Pluto's separate local reggae vignette.
const pl25=person(14.20,-7.08,.04,2,'street',.20);
const plSkin25=0x9b6242,plGold25=0xe0a12a;
pl25.hh.children[0].material=mat(plSkin25);pl25.hh.children[1].visible=false;
ovalLocal(pl25.hh,[.130,.051,.121],[0,.102,-.017],0xd18d35);
ovalLocal(pl25.hh,[.132,.014,.123],[0,.123,-.017],0xebae53);
ovalLocal(pl25.hh,[.132,.012,.123],[0,.086,-.013],0xb5752b);
for(let i=0;i<17;i++){const a=i/(17-1)*Math.PI*1.72-Math.PI*.86,x=Math.sin(a)*.105,z=-.061-.079*Math.cos(a);
 const ex=x*1.41+(i%3-1)*.012;
 limb(pl25.hh,[x,.090,z],[ex,-.113,z-.007],.016,i%3?0x352625:0x49332b);
 limb(pl25.hh,[ex,-.09,z-.011],[ex*1.04,-.228-(i%3)*.035,z+.042],.015,i%4?0x352625:0x4c352c);}
ovalLocal(pl25.hh,[.058,.039,.037],[0,-.091,.074],0x352920);
for(const d of [-1,1])ovalLocal(pl25.hh,[.028,.014,.021],[d*.023,-.046,.102],0x3d2923);
pl25.b.children[1].material=mat(plGold25);ovalLocal(pl25.b,[.209,.271,.153],[0,.278,.01],plGold25);
plank(pl25.b,[.056,.059,.012],[.064,.286,.162],0xc6a55d);
for(const arm of pl25.arms){arm.children[0].material=mat(plGold25);arm.children[1].material=mat(plSkin25);}
for(let i=0;i<7;i++)limb(pl25.arms[0],[-.045+i*.006,-.235-i*.009,.140],[-.018+i*.009,-.205-i*.012,.155],.007,0x49382f);
for(const p of pl25.legs)for(const m of p.children.slice(0,2))m.material=mat(0x3c535c);
const plMic=pl25.arms[0];limb(plMic,[.007,-.31,.184],[.002,-.16,.193],.020,0x383137);ovalLocal(plMic,[.029,.035,.030],[.003,-.147,.192],0x565052);
box(13.45,.29,-7.25,.44,.47,.29,0x353338,true);let sp25=mesh(new T.CylinderGeometry(.142,.142,.025,16),0x212324,13.43,.30,-7.086,false);sp25.rotation.x=Math.PI/2;
nameplate20('MC Pluto',()=>pl25.r.position,1.96,'#e1bc6d',18);
const plClip25=document.getElementById('plClip25');
const plWords25='Raga, faga, saga, maga! Raggafunk, mugging!';
let plLast25=-100000,plReady25=true,regBus25=null,regNext25=0,regStep25=0,plActive25=false;
function plSay25(t=performance.now(),play=true){
 if(t-plLast25<3100)return false;plLast25=t;plReady25=false;
 talk21.querySelector('b').textContent='MC Pluto';talk21.querySelector('span').textContent=plWords25;localUntil21=t+3300;talk21.hidden=false;
 if(play){plClip25.currentTime=0;plClip25.volume=.73;plClip25.play().catch(()=>{if(voice)rastaSpeak(plWords25,1.07,1.03);});}
 return true;
}
interaction21.push({name:'MC Pluto',actor:pl25,type:'pluto'});
function regTone25(hz,t,len,v,type,low=1900){const o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();o.type=type;o.frequency.value=hz;f.type='lowpass';f.frequency.value=low;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.016);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(f);f.connect(g);g.connect(regBus25);o.start(t);o.stop(t+len+.02);}
function reggae25(d){
 if(!audio||audio.state!=='running')return;
 if(!regBus25){regBus25=audio.createGain();regBus25.gain.value=0;regBus25.connect(audio.destination);}
 plActive25=music&&mode!=='overview'&&d<7.1;
 regBus25.gain.setTargetAtTime(plActive25?(voicePriority59()?.024:.20)/(1+(d/3.5)**2):0,audio.currentTime,.13);
 if(!plActive25){regNext25=0;return;}
 if(mcClip20.volume>.014)mcClip20.volume=.014;
 if(amp.gain.value>.060)amp.gain.setTargetAtTime(.053,audio.currentTime,.10);
 if(regNext25<audio.currentTime-.035){regNext25=audio.currentTime+.054;regStep25=0;}
 while(regNext25<audio.currentTime+.120){
  const i=regStep25%32,t=regNext25;
  if(i%4===2){const c=i<16?[293.66,349.23,440]:[261.63,329.63,392];for(const k of c)regTone25(k,t,.118,.053,'triangle',1420);}
  if([0,5,8,13,16,21,24,29].includes(i)){const n=i<16?[55,65.41,73.42,49]:[65.41,55,49,55];regTone25(n[Math.floor(i/4)%4],t,.29,.26,'triangle',350);}
  if(i%8===0){regTone25(58,t,.15,.38,'sine',350);}
  if(i%8===4){regTone25(269,t,.064,.13,'square',510);}
  regStep25++;regNext25+=60/80/4;
 }
}
function plTick25(t){if(isChosen40(pl25))return;
 const b=t*.001*(80/60)*Math.PI*2;
 pl25.b.rotation.z=.111*Math.sin(b*.53);pl25.b.position.y=.79+.057*Math.abs(Math.sin(b));pl25.hh.rotation.x=.114*Math.sin(b);pl25.hh.rotation.y=.20*Math.sin(b*.52);
 pl25.arms[0].rotation.x=-1.24+.16*Math.sin(b*.73);pl25.arms[1].rotation.x=-.44+.37*Math.sin(b+.9);pl25.arms[1].rotation.z=.28+.13*Math.cos(b*.62);
 const dx=camera.position.x-pl25.r.position.x,dz=camera.position.z-pl25.r.position.z,d=Math.hypot(dx,dz);reggae25(d);
 if(d>5.5)plReady25=true;
 if(eligible55(pl25.r,t)&&d<3.36&&mode!=='overview'&&game16&&menu16.hidden&&plReady25&&t-plLast25>19000){pl25.r.rotation.y=Math.atan2(dx,dz);plSay25(t);}
 if(t-plLast25<2800)pl25.mouth.scale.y=.009+.022*Math.max(0,Math.sin(t*.032));
}

// V26: revised basketball outfit, tattoos and spatial stage vocal.
taf24.r.scale.set(1.075,1.235,1.06);
const tafTag26=tagSet20.find(x=>x.label==='Tafrob');tafTag26.height=2.34;
const ink26=0x433d40;
function inkPatch26(group,x,y,z,w,h,kind){
 const q=document.createElement('canvas');q.width=128;q.height=192;
 const c=q.getContext('2d');c.translate(64,96);
 c.lineWidth=4;c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(45,40,44,.84)';
 c.beginPath();c.moveTo(0,-71);c.lineTo(24,-40);c.lineTo(7,-14);c.lineTo(28,9);c.lineTo(0,49);c.lineTo(-27,12);c.lineTo(-7,-12);c.lineTo(-24,-40);c.closePath();c.stroke();
 for(let i=0;i<5;i++){const y=(i-2)*22;c.beginPath();c.moveTo(-44,y-12);c.quadraticCurveTo(-31,y+12,0,y);c.quadraticCurveTo(32,y-9,44,y+7);c.stroke();}
 if(kind){c.beginPath();c.arc(0,1,16,0,Math.PI*2);c.stroke();}
 const tex=new T.CanvasTexture(q);tex.colorSpace=T.SRGBColorSpace;
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,roughness:.93}));m.position.set(x,y,z);group.add(m);return m;
}
const scalpInk26=inkPatch26(taf24.hh,.105,.067,.041,.046,.071,1);scalpInk26.rotation.y=1.03;
for(let i=0;i<12;i++){
 const x=(i-5.5)*.010,y=-.095+.022*Math.abs(x)*14;
 const s=ovalLocal(taf24.hh,[.004,.003,.003],[x,y,.089+(.06-Math.abs(x))*.31],0x292527);s.castShadow=false;
}
const tafInk26=[];
for(const [i,a] of taf24.arms.entries()){
 const s=i?1:-1;
 tafInk26.push(inkPatch26(a,s*.018,-.217,.156,.080,.160,i));
 tafInk26.push(inkPatch26(a,s*.008,-.106,.102,.069,.094,1-i));
 const rim=ovalLocal(a,[.056,.016,.047],[s*.008,-.056,.045],0xe9e5d6);rim.castShadow=false;
}
for(const [i,a] of taf24.legs.entries()){
 const s=i?1:-1;a.children[1].material=mat(tafSkin24);
 tafInk26.push(inkPatch26(a,s*.014,-.285,.084,.063,.133,i));
 for(let j=0;j<2;j++)plank(a,[.095,.015,.082],[0,-.116-j*.022,.006],j?0xe9e5d6:0x434a7d);
}
let scisInside26=false;
function scisApproach26(){if(frame55&&(cypher50||chosenVoice55!==mc12.r||currentV48||window.speechSynthesis?.speaking||performance.now()<localUntil21)){mcClip20.volume=0;if(!mcClip20.paused)mcClip20.pause();scisInside26=false;return;}if(isChosen40(mc12))return;
 const d=Math.hypot(camera.position.x-mc12.r.position.x,camera.position.z-mc12.r.position.z);
 if(d>7||mode==='overview'||!music)scisInside26=false;
 if(d<5.4&&music&&mode!=='overview'&&!scisInside26){scisInside26=true;mcClip20.currentTime=0;mcClip20.play().catch(()=>{});}
}

// V27: auto camera capture, arcade-only beer simulation.
let unlockedLook27=false,previousLook27=false,fall27=null,drink27=null,dose27=0,gotRip27=false;
function requestLook27(){
 if(mobile72())return;
 if(!game16||orbit||!menu16.hidden||act21||document.pointerLockElement||!R.domElement.requestPointerLock)return;
 unlockedLook27=false;
 try{const req=R.domElement.requestPointerLock();if(req?.catch)req.catch(()=>{});}catch{}
}
document.addEventListener('pointerlockchange',()=>{
 const is=document.pointerLockElement===R.domElement;
 if(previousLook27&&!is){unlockedLook27=true;keys.clear();}
 previousLook27=is;
});
function turn27(dx,dy){
 if(!game16||orbit||!menu16.hidden||act21||!Number.isFinite(dx)||!Number.isFinite(dy))return false;
 yaw-=Math.max(-180,Math.min(180,dx))*.00265;
 pitch=Math.max(-1.25,Math.min(1.25,pitch-Math.max(-180,Math.min(180,dy))*.00265));
 cameraView();return true;
}
let lastMouse94=null;
document.addEventListener('mousemove',e=>{const prev=lastMouse94;lastMouse94=[e.clientX,e.clientY];if(mobile72())return;if(locked21||!unlockedLook27||e.target===R.domElement){const dx=Number.isFinite(e.movementX)?e.movementX:prev?e.clientX-prev[0]:0,dy=Number.isFinite(e.movementY)?e.movementY:prev?e.clientY-prev[1]:0;turn27(dx,dy);}});
window.addEventListener('blur',()=>{lastMouse94=null;keys.clear();});document.addEventListener('pointerlockerror',()=>{if(game16&&menu16.hidden&&!act21)unlockedLook27=false;});
R.domElement.addEventListener('click',()=>requestLook27());
const oldPick27=document.getElementById('pick16').onclick;
document.getElementById('pick16').onclick=()=>{oldPick27();if(!menu16.hidden&&locked21)document.exitPointerLock();};
const oldPreview27=document.getElementById('preview16').onclick;
document.getElementById('preview16').onclick=()=>{oldPreview27();if(locked21)document.exitPointerLock();};
const oldLock27=document.getElementById('lock21');
oldLock27.onclick=()=>{if(locked21){document.exitPointerLock();return;}requestLook27();};
const beerStatus27=document.createElement('span');
beerStatus27.style.cssText='position:fixed;right:14px;bottom:14px;z-index:5;pointer-events:none;background:#221d15e8;border:1px solid #be955c;border-radius:8px;padding:7px 12px;color:#ffe4a3';
beerStatus27.hidden=true;document.body.append(beerStatus27);
function clearBeer27(){
 if(drink27)drink27.cup.removeFromParent();
 drink27=null;fall27=null;dose27=0;gotRip27=false;beerStatus27.hidden=true;
}
function drinkTap27(t){
 if(drink27||intoxWalk27(t)||pourWhen>=0)return true;
 if(!poured){if(startPour(t))sayLocal21('Výčepní','Jedno od Poutníka? Jasně, už letí.',t,3.4);return true;}
 if(!player16||!game16)return true;
 poured=false;beer.visible=foam.visible=false;
 drink27={start:t,cup:cup21(player16.arms[1],'beer')};
 sayLocal21('Ty','Tak na zdraví!',t,1.7);return true;
}
function intoxWalk27(t){return !!fall27&&t>=fall27.start&&t<fall27.end;}
function beerTick27(t){
 if(!game16||!player16||orbit)return;
 if(drink27){
  const q=(t-drink27.start)/1550;
  if(q>=1){
   drink27.cup.removeFromParent();drink27=null;
   dose27=Math.min(3,dose27+1);gotRip27=false;
   fall27={start:t+Math.max(2100,6300-dose27*1200),end:t+Math.max(2100,6300-dose27*1200)+2500,fade:t+15000};
  }else if(!brawl21)player16.arms[1].rotation.x=-.30-1.6*Math.sin(Math.PI*Math.max(.015,q))**.64;
 }
 if(!fall27||brawl21)return;
 const left=Math.max(0,fall27.fade-t);
 if(!left){clearBeer27();return;}
 beerStatus27.hidden=false;beerStatus27.textContent='Motání '+Math.ceil(left/1000)+' s';
 const a=t-fall27.start;
 const down=a>=0&&t<fall27.end?(a<610?a/610:a<1600?1:Math.max(0,(fall27.end-t)/900)):0;
 const sway=(.027+.018*dose27)*(left/(15000))*Math.sin(t*.0043);
 player16.r.rotation.z=down*1.42+sway*1.8;
 if(down>0)player16.r.position.y=floorAt(camera.position.x,camera.position.z)+.34*down;
 camera.rotation.z=down*.37+sway;
 if(useThird55()){cam16.rotation.z=down*.26+sway;cam16.position.y-=down*.75;}else if(down>0)camera.position.y=1.68+floorAt(camera.position.x,camera.position.z)-down*1.23;
 if(a>=610&&down>.5&&!gotRip27){gotRip27=true;sayLocal21('Ty','Ty jo… to se nějak houpe.',t,2.2);}
 if(a>=2500&&gotRip27){gotRip27=false;camera.position.y=1.68+floorAt(camera.position.x,camera.position.z);player16.r.rotation.z=0;fall27.start=Number.NEGATIVE_INFINITY;fall27.end=Number.NEGATIVE_INFINITY;sayLocal21('Ty','Dobrý, už stojím.',t,1.8);}
}

// V28: optional fictional Rasta scene, self-clearing audiovisual gag.
let rScene28=null,lastR28=-50000;
const rAudio28=document.getElementById('rAudio28'),canvas28=R.domElement;
const fx28=document.createElement('div');fx28.style.cssText='position:fixed;inset:-14%;pointer-events:none;z-index:4;opacity:0;display:grid;place-items:center;overflow:hidden;mix-blend-mode:screen';fx28.hidden=true;
const prism28=document.createElement('div');prism28.style.cssText='width:130vmax;height:130vmax;background:repeating-conic-gradient(from 25deg, transparent 0deg 5deg,#4c38d478 7deg 12deg,#61d45d51 14deg 20deg,transparent 23deg 31deg,#f2647568 34deg 38deg,transparent 41deg 45deg);mask-image:radial-gradient(circle,transparent 9%,#000 46%,transparent 73%)';fx28.append(prism28);document.body.append(fx28);
const rPuffs28=Array.from({length:28},()=>{const p=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xdfdbca,transparent:true,opacity:0,depthWrite:false}));scene.add(p);p.visible=false;return p;});
const rReduced28=window.matchMedia('(prefers-reduced-motion: reduce)');
const rLines28=['Oh yeah! My budeme Bob Marley.','Já jsem se narodil na Jamajce, jsem Jamajčan, a ty budeš taky!','Co kecáš? Vždyť jseš z Blanska, ty vesničane!'];
function canRasta28(t){return game16&&menu16.hidden&&rastaRange()&&!rScene28&&!drink27&&!brawl21&&t-lastR28>14000;}
function openRasta28(t){
 if(!canRasta28(t))return false;
 showActions21(interaction21.find(x=>x.type==='rasta'));return true;
}
function startRasta28(t=performance.now(),play=true){
 if(!canRasta28(t)||!player16)return false;
 const obj=cup21(player16.arms[1],'offer');rScene28={start:t,obj,play,line:-1,origin:null,heading:0};lastR28=t;
 return true;
}
function stopRasta28(){resetJoint67(); if(player16){player16.b.rotation.x=0;player16.mouth.scale.y=.009;}
 if(rScene28){rScene28.obj.removeFromParent();rScene28=null;}
 if(!rAudio28.paused)rAudio28.pause();fx28.hidden=true;fx28.style.opacity='0';canvas28.style.removeProperty('filter');for(const p of rPuffs28)p.visible=false;
}
function sayRasta28(name,line,t){
 localSource21=name;talk21.querySelector('b').textContent=name;talk21.querySelector('span').textContent=line;localUntil21=t+2600;talk21.hidden=false;
}
function updateRasta28(t){
 const s=rScene28;if(!s)return;
 if(!game16||orbit||!player16){stopRasta28();return;}
 const u=(t-s.start)/1000;if(u>=10){stopRasta28();if(localSource21==='Ty'||localSource21==='Rastafariáni')talk21.hidden=true;return;}
 if(u<2.0&&!brawl21)player16.arms[1].rotation.x=-.30-1.42*Math.sin(Math.PI*Math.min(1,u/2));
 else s.obj.visible=false;
 if(u>=1.15&&!s.origin){s.heading=yaw;s.origin=new T.Vector3(camera.position.x-.21*Math.sin(yaw),camera.position.y-.15,camera.position.z-.21*Math.cos(yaw));}
 if(s.origin){
  for(const [i,p] of rPuffs28.entries()){
   const tau=(u-1.15-i*.043)/3.2;p.visible=tau>=0&&tau<=1;
   if(p.visible){const a=i*2.39,d=.2+tau*(1.9+(i%6)*.18),w=(.016+tau*.59)*Math.sin(a);p.position.copy(s.origin);
    p.position.x+=-Math.sin(s.heading)*d+Math.cos(s.heading)*w;p.position.z+=-Math.cos(s.heading)*d-Math.sin(s.heading)*w;
    p.position.y+=tau*(.28+(i%7)*.09)+.055*Math.cos(a);p.scale.setScalar(.23+tau*.88);p.material.opacity=.26*Math.sin(Math.PI*tau)*(1-tau*.42);}
  }
 }
 jointScene67(s,u);
 const v=Math.max(0,Math.min(1,(u-1.7)/1.15,(10-u)/1.3));
 fx28.hidden=v<=0||rReduced28.matches;
 fx28.style.opacity=String(v*.54);prism28.style.transform='rotate('+u*27+'deg) scale('+(1+.09*Math.sin(u*3))+')';
 if(v>0&&!rReduced28.matches)canvas28.style.filter='hue-rotate('+((u-1.7)*70)+'deg) saturate('+(1+v*.78)+')';else canvas28.style.removeProperty('filter');
 const idx=u<.3?-1:u<2.13?0:u<5.4?1:u<8.95?2:3;
 if(idx>=0&&idx!==s.line){s.line=idx;
  sayRasta28(idx===3?'Ty':'Rastafariáni',idx===3?'Pff… hahahaha!':rLines28[idx],t);
  if(idx===3&&s.play){const laugh=document.getElementById('jointLaugh67');if(laugh)scoped55(s.partner67?.r,()=>playLocal43(laugh,.87,true));}
  if(idx===0&&s.play){rAudio28.currentTime=0;rAudio28.volume=.82;rAudio28.play().catch(()=>{rastaSpeak(rLines28.join(' '),.97,.94);});}
 }
}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&rScene28){stopRasta28();talk21.hidden=true;}});

// V29: original geometry based on the reference views; club footprint unchanged.
const city29=new T.Group();scene.add(city29);
const cityRand29=(()=>{let n=43797;return()=>((n=(Math.imul(n,1664525)+1013904223)|0)>>>0)/4294967296;})();
function bx29(g,x,y,z,w,h,d,m,shadow=false){const o=new T.Mesh(new T.BoxGeometry(w,h,d),typeof m==='number'?mat(m):m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;g.add(o);return o;}
function rod29(g,a,b,r,m){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),6),mat(m));o.position.copy(A.addScaledVector(v,.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.add(o);return o;}
function pitchRoof29(g,x,y,z,w,d,h,col){
 const q=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2],[-w/2,h,0],[w/2,h,0]];
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,4,5,0,5,1,3,2,5,3,5,4,0,3,4,1,5,2].flatMap(i=>q[i]),3));geo.computeVertexNormals();
 const a=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.88}));a.receiveShadow=true;a.position.set(x,y,z);g.add(a);return a;
}
bx29(city29,-19,-.64,-13,292,1.08,265,0x89917b);
const path29=(u,off=0)=>[-51+26*u+off,12-69*u];
const uMin29=-.47,uMax29=1.48;
strip(path29(uMin29,-15.0),path29(uMax29,-15.0),5.7,.066,0x9b9690);
strip(path29(uMin29,8.0),path29(uMax29,8.0),6.2,.073,0x626461);
strip(path29(uMin29,-3.9),path29(uMax29,-3.9),16.0,.072,0x6a6b63);
for(const [a,b] of [[-.36,-.12],[.02,.92],[1.09,1.43]]){
 strip(path29(a),path29(b),8.23,.103,0x557043);
 for(const off of [-3.75,-.10,.10,3.75])strip(path29(a,off),path29(b,off),.10,.106,0x748652);
 for(let u=a;u<b;u+=.026)for(const off of [-3.6,-.3,3.4])strip(path29(u,off),path29(Math.min(b,u+.017),off+.21),.34,.107,cityRand29()<.48?0x617947:0x51683e);
}
for(const off of [-2.7,-1.2,1.2,2.7]){
 const end=off<=-9?1.27:uMax29;
 strip(path29(uMin29,off),path29(end,off),.147,.116,0x424746);
 strip(path29(uMin29,off),path29(end,off),.058,.123,0xe0d5c0);
 if(off<=-9){for(let i=0;i<12;i++){const a=i/12,b=(i+1)/12,p=path29(1.27+a*.17,off+3.9*a*a*(3-2*a)),q=path29(1.27+b*.17,off+3.9*b*b*(3-2*b));strip(p,q,.147,.116,0x424746);strip(p,q,.058,.123,0xe0d5c0);}}
}
for(const u of [-.40,-.13,.14,.41,.69,.97,1.24,1.43]){
 const l=path29(u,-12.1),r=path29(u,4.55);
 for(const a of [l,r]){bx29(city29,a[0],.18,a[1],.43,.34,.43,0x918a7f);rod29(city29,[a[0],.2,a[1]],[a[0],5.75,a[1]],.076,0x575e5c);}
 rod29(city29,[l[0],5.56,l[1]],[r[0],5.56,r[1]],.019,0x434945);
}
for(const off of [-9.75,-5.85,-1.95,1.95]){const a=path29(uMin29,off),b=path29(uMax29,off);rod29(city29,[a[0],5.47,a[1]],[b[0],5.47,b[1]],.018,0x434745);}
const tramCream29=0xf5ebda,tramRed29=0xb6282f,tramWindow29=0x304655,tramDark29=0x353942,tramHead29=new T.MeshStandardMaterial({color:0xffe6bd,emissive:0xffc383,emissiveIntensity:1.75}),tramTail29=new T.MeshStandardMaterial({color:0xbd1928,emissive:0xef2c30,emissiveIntensity:.9});
function tram29(off,dir,delay,number,dst){
 const a=new T.Group();scene.add(a);a.name='Brněnská šalina '+number;const glassRide93=new T.MeshStandardMaterial({color:0x53727b,transparent:true,opacity:.42,roughness:.25,depthWrite:false,side:T.DoubleSide});
 for(const z of [-3.75,3.75]){
  bx29(a,0,.58,z,2.37,.20,7.36,tramCream29,true);
  for(const s of [-1,1]){if(z>0){for(const [lo,hi] of [[.07,1.82],[2.94,7.43]])bx29(a,s*1.17,1.23,(lo+hi)/2,.07,.63,hi-lo,tramCream29,true);}else bx29(a,s*1.17,1.23,z,.07,.63,7.36,tramCream29,true);bx29(a,s*1.17,2.61,z,.07,.43,7.36,tramCream29,true);if(z>0){for(const [lo,hi] of [[.05,1.82],[2.94,7.45]])bx29(a,s*1.19,.81,(lo+hi)/2,.065,.84,hi-lo,tramRed29,true);}else bx29(a,s*1.19,.81,z,.065,.84,7.4,tramRed29,true);for(const dz of [-2.7,-1.2,.30,1.85,3.0])bx29(a,s*1.17,1.94,z+dz+.57,.07,.85,.10,tramCream29);for(const dz of [-2.4,-.9,.6,2.1]){bx29(a,s*.81,.82,z+dz,.56,.14,.56,0x7e554b);bx29(a,s*.81,1.12,z+dz-.22,.56,.53,.10,0x7e554b);}}
  bx29(a,0,.77,z,1.85,.06,7.20,0x727069);
  bx29(a,0,2.84,z,2.15,.22,7.35,0xd1d0c8);
  bx29(a,0,.48,z,2.08,.24,7.30,tramDark29);
  for(const s of [-1,1]){
   const roofEdge=bx29(a,s*1.105,2.80,z,.17,.19,7.26,0xd1d0c8,true);roofEdge.rotation.z=s*.48;
   bx29(a,s*1.196,.52,z,.041,.14,7.28,tramDark29);
   if(z>0){for(const [lo,hi] of [[.12,1.82],[2.94,7.35]])bx29(a,s*1.208,1.48,(lo+hi)/2,.023,.075,hi-lo,0xf5ebda);}else bx29(a,s*1.208,1.48,z,.023,.075,7.21,0xf5ebda);
  }
  for(const s of [-1,1]){
   for(const dz of [-2.6,-1.25,.25,1.82,2.90]){if(z>0&&dz===-1.25)continue;
    bx29(a,s*1.193,1.94,z+dz,.032,.88,dz===2.90?.68:1.05,glassRide93);
    bx29(a,s*1.214,2.32,z+dz,.018,.071,dz===2.90?.60:.97,0x637886);
   }
   for(const dz of [-1.97,1.07])bx29(a,s*1.210,1.27,z+dz,.023,1.62,.043,0x61636a);
   for(const dz of [-2.14,2.35]){
    const w=new T.Mesh(new T.CylinderGeometry(.325,.325,.146,12),mat(tramDark29));w.rotation.z=Math.PI/2;w.position.set(s*.76,.345,z+dz);a.add(w);}
  }
 }
 bx29(a,0,1.71,0,2.30,2.40,.17,0x424249);
 for(const x of [-.95,.95])for(let i=0;i<5;i++)bx29(a,x,1.72,(i-2)*.034,.081,2.36,.018,0x181e25);
 const frontGlass94=glassRide93.clone();frontGlass94.color.set(0x5b7982);frontGlass94.opacity=.62;frontGlass94.depthWrite=false;
 for(const z of [-7.47,7.47]){
  bx29(a,0,.99,z,2.02,1.06,.072,tramRed29,true);
  bx29(a,0,1.31,z,2.02,.42,.080,tramCream29,true);
  bx29(a,0,2.73,z,2.02,.43,.075,tramCream29,true);
  for(const sign of [-1,1])bx29(a,sign*1.055,2.02,z,.15,1.00,.080,tramCream29,true);
  bx29(a,0,2.02,z,1.95,1.00,.064,frontGlass94);
  bx29(a,0,1.545,z*1.006,2.01,.047,.028,0x39464b);
  bx29(a,0,2.495,z*1.006,2.01,.042,.028,0x39464b);
  for(const sign of [-1,1])bx29(a,sign*.984,2.02,z*1.006,.032,.95,.028,0x39464b);
  const endSign=Math.sign(z);for(const sx of [-1,1]){
   const cornerX=sx*1.102,cornerZ=endSign*7.315;
   const red=bx29(a,cornerX,.99,cornerZ,.32,1.06,.10,tramRed29,true);red.rotation.y=sx*endSign*.55;
   const cream=bx29(a,cornerX,1.31,cornerZ,.32,.42,.108,tramCream29,true);cream.rotation.y=red.rotation.y;
   const upper=bx29(a,cornerX,2.73,cornerZ,.32,.43,.105,tramCream29,true);upper.rotation.y=red.rotation.y;
   const upright=bx29(a,cornerX,2.02,cornerZ,.115,1.00,.105,tramCream29,true);upright.rotation.y=red.rotation.y;
   const sideCorner=bx29(a,sx*1.142,2.02,endSign*7.16,.045,.88,.36,frontGlass94);sideCorner.rotation.y=sx*endSign*.23;
  }
  bx29(a,0,2.94,endSign*7.31,2.10,.10,.39,0xd1d0c8,true);
  bx29(a,0,2.52,z*1.004,1.35,.30,.042,0x232528);
  const old=board(z>0?number+'  '+dst:number+'  BRNO',0,2.52,z*1.009,1.31,.27,'#272927','#ffb667',z<0?Math.PI:0);a.add(old);
  for(const x of [-.79,.79]){
   bx29(a,x,.91,z*1.006,.30,.17,.047,z>0?tramHead29:tramTail29);
   bx29(a,x,1.27,z*1.002,.24,.055,.032,0xd7b8a0);
  }
  bx29(a,0,.64,z*1.002,2.19,.16,.077,0x8c9391);
 }
 rod29(a,[0,3.03,-1.33],[0,4.50,-.32],.042,0x505150);
 rod29(a,[0,4.50,-.32],[0,5.34,-1.10],.033,0x505150);
 rod29(a,[-.48,5.34,-1.1],[.48,5.34,-1.1],.023,0x505150);
 return {a,off,dir,delay};
}
const trams29=[tram29(-1.95,1,0,'12','TECHN. PARK'),tram29(1.95,-1,.52,'8','LÍŠEŇ')];
for(const q of trams29){const a=q.a;bx29(a,.48,1.76,7.515,.35,.42,.045,0x34485b);ovalLocal(a,[.105,.13,.025],[.48,2.035,7.528],0xc29d80);ovalLocal(a,[.113,.05,.028],[.48,2.13,7.532],0x293647);for(const s of [-1,1])bx29(a,.48+s*.048,2.045,7.557,.022,.021,.008,0x2a3036);q.doors92=[];for(const s of [-1,1]){const d1=bx29(a,s*1.239,1.58,2.10,.035,1.61,.54,0x687d86),d2=bx29(a,s*1.239,1.58,2.66,.035,1.61,.54,0x687d86);q.doors92.push([d1,2.10,-1],[d2,2.66,1]);}q.stop92=false;}
function tramTick29(t){
 for(const q of trams29){
  const u=uMin29+(uMax29-uMin29)*(q.dir>0?1-((t/22100+q.delay)%1):((t/22100+q.delay)%1)),p=path29(u,q.off);
  q.a.position.set(p[0],.123,p[1]);q.a.rotation.y=Math.atan2(-q.dir*26,q.dir*69);
 }
}
function hill29(x,z,rx,rz,elev){
 const geo=new T.SphereGeometry(1,32,14),m=new T.Mesh(geo,mat(0x647846));m.scale.set(rx,elev,rz);m.position.set(x,-2.0,z);m.receiveShadow=true;city29.add(m);return m;
}
const petrovHill29=hill29(-82,-59,37,29,20.5);
for(const [x,y,z,w,d] of []){
 bx29(city29,x,y-1.6,z,w,3.6,d,0xa68d74);
 bx29(city29,x,y+.31,z+d*.50,w+.38,.44,.55,0xb6a28d);
 for(let i=0;i<10;i++){let px=x-w*.46+i*w*.102;bx29(city29,px,y-.89,z+d*.50,.20,2.48,.24,0x8b765f);}
}
const petrov29=new T.Group();petrov29.name='Petrov';petrov29.position.set(-83,18.3,-63);petrov29.rotation.y=-.23;city29.add(petrov29);
const oldStone29=0xb3a38b,lightStone29=0xcabda6,darkStone29=0x5b625e,petrovRoof29=0x5f6552;
bx29(petrov29,0,1.06,0,24.6,2.1,10.7,0xa89984);
bx29(petrov29,-2.3,6.0,0,19.5,10.4,8.8,oldStone29,true);
bx29(petrov29,8.81,5.1,0,5.72,8.8,8.9,lightStone29);
pitchRoof29(petrov29,-2.68,11.0,0,20.0,9.12,5.19,petrovRoof29);
pitchRoof29(petrov29,9.38,9.46,0,6.86,9.1,2.89,petrovRoof29);
const lancet29=new T.Shape();lancet29.moveTo(-.38,0);lancet29.lineTo(.38,0);lancet29.lineTo(.38,2.12);lancet29.quadraticCurveTo(.36,2.56,0,2.87);lancet29.quadraticCurveTo(-.36,2.56,-.38,2.12);lancet29.closePath();
const lancetGeo29=new T.ShapeGeometry(lancet29);
for(const side of [-1,1]){
 for(const x of [-10.3,-7.3,-4.3,-1.3,1.7,7.6,10.2]){
  const mesh=new T.Mesh(lancetGeo29,mat(0x42494b));mesh.position.set(x,5.02,side*4.465);if(side<0)mesh.rotation.y=Math.PI;petrov29.add(mesh);
  bx29(petrov29,x+.97,4.58,side*4.51,.35,8.2,.79,lightStone29);
  bx29(petrov29,x,6.10,side*4.489,.067,2.12,.072,0x9d8e78);
 }
 bx29(petrov29,4.35,8.85,side*4.37,3.36,17.4,3.30,oldStone29,true);
 bx29(petrov29,4.35,15.42,side*4.37,3.73,.34,3.67,lightStone29);
 bx29(petrov29,4.35,17.50,side*4.37,3.91,.37,3.75,lightStone29);
 bx29(petrov29,4.35,15.9,side*6.034,.72,2.26,.093,0x454947);
 for(const dx of [-1.38,1.38])for(const dz of [-1.37,1.37]){
  const pin=new T.Mesh(new T.ConeGeometry(.38,2.38,4),mat(darkStone29));pin.position.set(4.35+dx,18.88,side*4.37+dz);pin.rotation.y=Math.PI/4;petrov29.add(pin);}
 const cone=new T.Mesh(new T.ConeGeometry(2.0,10.55,8),mat(darkStone29));cone.name='Petrovská věž';cone.position.set(4.35,22.94,side*4.37);petrov29.add(cone);
 bx29(petrov29,4.35,28.66,side*4.37,.078,1.33,.078,0x5f5848);
 bx29(petrov29,4.35,28.83,side*4.37,.65,.059,.059,0x5f5848);
}
function town29(x,z,w,d,base,floors,pal,angle=0,flat=false){
 const r=new T.Group();r.position.set(x,base,z);r.rotation.y=angle;city29.add(r);const h=floors*2.7;
 bx29(r,0,h*.5,0,w,h,d,pal,false);
 bx29(r,0,h-.19,0,w+.30,.34,d+.34,0xc0ad95);
 if(!flat)pitchRoof29(r,0,h,0,w+.54,d+.54,1.28+d*.13,0x8d5848);
 const windowMat=new T.MeshStandardMaterial({color:flat?0x526372:0x494e50,roughness:.51});
 const spots=[];for(let j=0;j<floors;j++){
  const y=1.43+j*2.62;for(const s of [-1,1]){
   for(let p=-w/2+1.12;p<w/2-.65;p+=2.16)spots.push([p,y,s*(d/2+.033),flat?1.54:.97,flat?.82:1.31,.083]);
   for(let p=-d/2+1.14;p<d/2-.64;p+=2.35)spots.push([s*(w/2+.041),y,p,.083,1.26,.99]);
  }
 }
 const b=new T.InstancedMesh(new T.BoxGeometry(1,1,1),windowMat,spots.length),o=new T.Object3D();
 spots.forEach(([x,y,z,w,h,d],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();b.setMatrixAt(i,o.matrix);});r.add(b);
}
for(const q of [[-77,-31,20,13,0,4,0xd9cbb1,.18],[-93,-36,13,12,1,3,0xcbbb9e,-.15],[-107,-49,17,13,1,4,0xb69b87,.28],[-99,-65,11,11,16,2,0xc2b59b],[-68,-69,11,11,16,3,0xd4c4ae],[-61,-76,13,13,9,3,0xc9a999],[-34,-70,24,12,0,4,0xcabfa9],[-8,-62,21,15,0,4,0xb4a893],[18,-62,24,13,0,3,0xb1a096,.03],[30,42,21,13,0,3,0xb5ab9e,0,true],[0,44,22,12,0,3,0xbba38c,.03],[-26,42,17,14,0,3,0xcfba9d,-.06],[-55,32,16,11,0,3,0xbaa98c,.13]])town29(...q);
function parkTree29(x,y,z,h){
 rod29(city29,[x,y,z],[x+.22,y+h*.80,z],h*.041,0x675342);
 for(let i=0;i<5;i++){const a=i*2.4,r=h*(.12+cityRand29()*.18);const s=new T.Mesh(new T.IcosahedronGeometry(1,1),mat([0x607a42,0x546a3c,0x71874a][i%3]));
  s.position.set(x+Math.sin(a)*r,y+h*(.62+cityRand29()*.31),z+Math.cos(a)*r);s.scale.set(h*.26,h*.28,h*.25);s.userData.windLeaf94=true;city29.add(s);}
}
for(const q of [[-61,0,-28,6],[-70,3,-40,6.8],[-59,3,-41,6],[-67,9,-49,6.2],[-94,9,-49,6.5],[-100,6,-46,5.5],[-92,14,-56,6],[-74,11,-49,5],[-87,4,-35,6.2],[-34,0,31,8],[-15,0,30,7],[11,0,34,8],[42,0,30,8],[44,0,-26,7],[34,0,-36,7],[4,0,-42,8]])parkTree29(...q);
const visit29=document.createElement('button');visit29.textContent='Šaliny a výhled na Petrov';document.getElementById('mapPanel21').append(visit29);
visit29.onclick=()=>{choose('petrov29');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};
tramTick29(0);

// V30: elevated railway and the Úzká underpass, separate from the street tramway.
const railway30=new T.Group();railway30.name='Železnice nad Úzkou';scene.add(railway30);
const railY30=5.28,xRail30=[50.3,54,57.75,61.5],bridgeWidth30=23.65,bridgeX30=51.7;
const ballast30=0x5d5a55,concrete30=0x777b76,stone30=0x766c62;
for(const [z,len] of [[-32.15,81.4],[56.55,61.1]]){
 bx29(railway30,bridgeX30,2.38,z,bridgeWidth30,4.76,len,0x6d6c60);
 bx29(railway30,bridgeX30,4.91,z,bridgeWidth30+.16,.32,len,0x8c8678);
 for(const x of [39.78,63.58]){
  bx29(railway30,x,2.48,z,.32,4.96,len,stone30);
  for(let k=z-len/2+2;k<z+len/2;k+=3.8)bx29(railway30,x,2.57,k,.56,4.75,.38,0x837867);
 }
}
const bridge30=bx29(railway30,bridgeX30,4.785,17,bridgeWidth30,.83,17.4,concrete30,true);
for(const x of [39.79,63.62]){
 for(const z of [8.14,25.79])bx29(railway30,x,2.49,z,1.30,4.98,1.24,0x554f49,true);
 bx29(railway30,x,5.63,17,.24,.13,17.6,0x686b66);
 for(let z=8.42;z<25.5;z+=.73){
  bx29(railway30,x,5.36,z,.069,.57,.066,0x6c736f);
  rod29(railway30,[x,5.08,z],[x,5.56,z+.67],.019,0x6c736f);
 }
 bx29(railway30,x,4.74,17,.27,.54,17.5,0x555753,true);
}
bx29(railway30,68,.075,17,45,.12,15,0x626460);
for(let x=45;x<87;x+=5.5)bx29(railway30,x,.145,17,2.7,.015,.11,0xe5dac1);
for(const z of [9.47,24.38])bx29(railway30,57,.15,z,34,.21,1.25,0xa9a397);
const bright30=new T.MeshStandardMaterial({color:0xf5dfaa,emissive:0xffe6a8,emissiveIntensity:1.55});
for(const x of [42,49,56,62]){
 bx29(railway30,x,4.27,10.06,1.06,.08,.14,bright30);
 if(x===49||x===56){const lamp=new T.PointLight(0xffdfac,7.5,8,2);lamp.position.set(x,4.06,10.16);railway30.add(lamp);}
}
const zone30=board('ÚZKÁ',39.57,5.20,17,3.8,.47,'#646b60','#e7e4c9',-Math.PI/2);railway30.add(zone30);
const bed30=bx29(railway30,bridgeX30,5.12,8.5,bridgeWidth30-.22,.32,160,ballast30);bed30.name='Štěrk pod kolejemi';
const sleepers30=new T.InstancedMesh(new T.BoxGeometry(2.07,.10,.19),mat(0x756960),xRail30.length*180);
const sleeperPose30=new T.Object3D();let sleeperI30=0;
for(const x of xRail30){
 for(const off of [-.76,.76]){
  bx29(railway30,x+off,5.37,8.5,.117,.161,160,0x373d40);
  bx29(railway30,x+off,5.457,8.5,.068,.025,160,0xb6b8b2);
 }
 for(let i=0;i<180;i++){sleeperPose30.position.set(x,5.282,-70.75+i*.884);sleeperPose30.updateMatrix();sleepers30.setMatrixAt(sleeperI30++,sleeperPose30.matrix);}
}
railway30.add(sleepers30);
for(const x of [46.4]){
 bx29(railway30,x,5.43,-23,1.88,.45,62,0xa9a69a);
 bx29(railway30,x,8.31,-34.2,1.8,.11,25,0xd4d3c4);
 for(let z=-46;z<-22;z+=4.3)rod29(railway30,[x,5.64,z],[x,8.3,z],.086,0x7d817c);
}
for(let z=-65;z<=82;z+=17){
 for(const x of [40.78,62.35])rod29(railway30,[x,5.47,z],[x,11.31,z],.093,0x626b68);
 rod29(railway30,[40.78,10.98,z],[62.35,10.98,z],.054,0x646e6a);
 for(const x of xRail30)rod29(railway30,[x,10.98,z],[x,10.26,z],.019,0x636e6b);
}
for(const x of xRail30)rod29(railway30,[x,10.26,-70],[x,10.26,88],.016,0x505751);
function passenger30(x,dir,delay,paint){
 const g=new T.Group();g.name='Osobní vlak';scene.add(g);
 const dark=0x314253,cream=0xe6e7dc;
 for(let i=0;i<3;i++){const z=(i-1)*11.58;
  bx29(g,0,1.88,z,2.82,2.84,11.22,cream,true);bx29(g,0,1.03,z,2.87,.78,11.30,paint,true);
  bx29(g,0,3.35,z,2.65,.23,11.16,0xc3c5bf);bx29(g,0,.62,z,2.42,.35,11.16,0x3c4143);
  for(const s of [-1,1])for(let w=0;w<7;w++){
   const k=z+(w-3)*1.46;
   bx29(g,s*1.418,2.28,k,.035,.92,w===1||w===5?.78:1.15,dark);
   if(w===1||w===5){bx29(g,s*1.446,1.57,k,.021,1.48,.038,0xa09d95);bx29(g,s*1.437,1.56,k+.47,.026,1.52,.045,paint);}
  }
  for(const dz of [-3.88,3.88])for(const sx of [-.77,.77]){
   const w=new T.Mesh(new T.CylinderGeometry(.397,.397,.16,10),mat(0x343b3e));w.position.set(sx,.39,z+dz);w.rotation.z=Math.PI/2;g.add(w);
  }
  if(i<2)bx29(g,0,1.74,z+5.73,2.54,2.45,.38,0x404547);
 }
 for(const s of [-1,1]){
  const z=s*17.27;
  bx29(g,0,1.93,z,2.84,2.41,.63,paint,true);bx29(g,0,2.49,z+s*.348,2.33,1.10,.10,dark);
  bx29(g,0,1.70,z+s*.339,2.53,.125,.095,0xf2eee3);
  for(const k of [-.91,.91])bx29(g,k,1.24,z+s*.355,.28,.16,.09,s>0?tramHead29:tramTail29);
  bx29(g,0,.94,z+s*.40,.55,.44,.28,0x4a4b4c);
 }
 rod29(g,[0,3.42,-.8],[0,4.2,-.25],.044,0x555958);
 rod29(g,[0,4.2,-.25],[0,4.76,-.81],.043,0x555958);
 rod29(g,[-.54,4.76,-.81],[.54,4.76,-.81],.028,0x555958);
 return {g,x,dir,delay};
}
const trains30=[passenger30(57.75,1,.18,0x266ca0)];
function trainTick30(t){
 for(const q of trains30){const v=((t/29000+q.delay)%1+1)%1;
  q.g.position.set(q.x,5.478,-52+120*v);q.g.visible=true;q.g.rotation.y=q.dir>0?0:Math.PI;
 }
}
// Brick hall right of the underpass; white signal building north of it.
const brick30=new T.Group();brick30.name='Cihlová budova u podjezdu';brick30.position.set(44,0,38.9);railway30.add(brick30);
bx29(brick30,0,4.35,1.30,13.2,8.7,22.0,0x855348,true);
bx29(brick30,-.46,4.90,-6.61,14.18,9.8,7.35,0x8e584c,true);
const brickRoof30=new T.Group();brickRoof30.rotation.y=Math.PI/2;brick30.add(brickRoof30);
pitchRoof29(brickRoof30,0,8.6,0,26.4,13.6,2.94,0x534d4b);
pitchRoof29(brick30,-.60,9.74,-6.76,14.6,8.25,2.19,0x5d5450);
for(const y of [.44,3.53,6.32,8.53]){
 bx29(brick30,-6.80,y,1.24,.39,.17,22.4,0xab8067);
 bx29(brick30,-.41,y,-10.34,14.35,.17,.22,0xae836f);
}
const arch30=new T.Shape();arch30.moveTo(-.47,0);arch30.lineTo(.47,0);arch30.lineTo(.47,.86);arch30.quadraticCurveTo(.47,1.42,0,1.42);arch30.quadraticCurveTo(-.47,1.42,-.47,.86);arch30.closePath();
const archGeom30=new T.ShapeGeometry(arch30);
for(const y of [1.32,4.17,6.88]){
 for(const z of [-8.65,-6.23,-3.82,-1.39,1.05,3.48,5.91,8.34,10.77]){
  const px=z<-3.5?-7.63:-6.637;
  const w=new T.Mesh(archGeom30,mat(y<2?0x4c4945:0x55626a));w.rotation.y=-Math.PI/2;w.position.set(px-.03,y,z);brick30.add(w);
  bx29(brick30,px-.075,y-.035,z,.20,.097,1.14,0xaa8065);
  bx29(brick30,px-.071,y+.51,z,.11,.73,.041,0x796c5b);
 }
 for(const x of [-5.62,-3.06,-.50,2.06,4.62]){
  const w=new T.Mesh(archGeom30,mat(0x55626a));w.rotation.y=Math.PI;w.position.set(x,y,-10.31);brick30.add(w);
  bx29(brick30,x,y-.044,-10.37,1.17,.085,.15,0xa67d66);
 }
}
const s30=board('LITHOPLAST',-7.66,6.66,-6.40,4.4,.74,'#414d87','#faf1de',-Math.PI/2);brick30.add(s30);
const sig30=new T.Group();sig30.name='Světlá budova za klubem';sig30.position.set(37.4,.05,-17.2);railway30.add(sig30);
bx29(sig30,0,5.6,0,9.0,11.2,22.3,0xd2d5d1,true);
bx29(sig30,0,11.38,0,9.6,.47,22.8,0xb5b8b2);
bx29(sig30,1.1,12.25,-5.7,4.8,1.6,5.1,0x9b9f9b);
for(const h of [2.78,6.60,9.48]){
 bx29(sig30,-4.524,h,.06,.062,1.40,20.56,0x566776);
 for(let z=-9.93;z<10.15;z+=.68)bx29(sig30,-4.565,h,z,.083,1.43,.05,0xc9cbc5);
 bx29(sig30,0,h,11.19,5.39,1.41,.053,0x5b6872);
}
for(const d of [[74,-44,17,17,0,4,0xb4bab9,0,true],[80,-14,22,17,0,4,0xa0aaa9,.13,true],[84,29,18,14,0,3,0xb4b5a8,0,true],[76,52,16,14,0,2,0xa6a7a5,.1,true]])town29(...d);
// More detail around the Petrov silhouettes: stone bands, bells, buttresses and terraces.
for(const s of [-1,1]){
 const z=s*4.37;
 for(const y of [11.84,13.35,16.9])bx29(petrov29,4.35,y,z,3.57,.14,3.51,0xc5b49b);
 for(const x of [3.56,5.12]){const w=new T.Mesh(lancetGeo29,mat(0x424746));w.position.set(x,12.94,z+s*1.667);w.scale.set(.55,1.05,1);if(s<0)w.rotation.y=Math.PI;petrov29.add(w);}
 for(const x of [-9.7,-6.8,-3.8,-.8,2.15,7.83,10.31]){
  const up=x<3?10.65:9.19,edge=x<3?4.05:4.27;
  rod29(petrov29,[x,5.88,s*5.16],[x,up,s*edge],.23,0xbaaa92);
  bx29(petrov29,x,3.71,s*5.13,.37,6.71,.56,0xb8a991);
 }
}
const ridgeTurret30=new T.Mesh(new T.ConeGeometry(.60,4.94,7),mat(0x616757));ridgeTurret30.position.set(10.04,14.30,0);petrov29.add(ridgeTurret30);
for(const [y,z,w] of [[6.0,-34.9,37],[11.3,-43.1,34],[16.36,-51.8,25]]){
 bx29(city29,-82,y-.57,z,w,1.22,.55,0xa38e79);
 bx29(city29,-82,y+.13,z,w+.21,.16,.69,0xb5a089);
 for(let x=-82-w*.47;x<-82+w*.49;x+=2.6)bx29(city29,x,y-.29,z+.302,.054,.79,.055,0x8c7664);
}
for(const q of [[-82,5.8,-36.7,5.8],[-95,6,-36.9,5.2],[-70,5.8,-37.4,5.9],[-91,11,-45.7,4.1],[-73,11,-46,4.6],[-79,15.1,-53.8,4.6]])parkTree29(...q);
const railPanel30=document.getElementById('mapPanel21');
for(const [label,call] of [['Úzká a železniční podjezd',()=>{choose('railStreet30');if(game16)requestLook27();}],['Klub a okolí z nadhledu',()=>{choose('overview');if(locked21)document.exitPointerLock();look.set(-8,1,-7);radius=104;theta=-.48;phi=.82;cameraView();}]]){
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{call();railPanel30.hidden=true;};railPanel30.append(b);
}
trainTick30(0);

// V31: MC Scissal costume and silhouette tuned from the supplied stage photo.
const scPhoto31={shirt:0xae424e,jeans:0x507987,greys:[0x56574e,0x6a6b60,0x77776b,0x878679,0xa49f8d,0xafab9a]};
for(const piece of mc12.hh.children.slice(1,14))piece.visible=false;
for(const i of [1,2])mc12.b.children[i].material=mat(scPhoto31.shirt);
for(const a of mc12.arms)a.children[0].material=mat(scPhoto31.shirt);
for(const a of mc12.legs){a.children[0].material=mat(scPhoto31.jeans);a.children[1].material=mat(0x456875);}
const longHair31=new T.Group(),longBeard31=new T.Group();
longHair31.name='Dlouhé šedé vlasy';longBeard31.name='Dlouhé šedé vousy';
mc12.hh.add(longHair31,longBeard31);
const crown31=ovalLocal(longHair31,[.126,.082,.106],[0,.080,-.035],0x64645b);crown31.rotation.x=-.19;
ovalLocal(longHair31,[.091,.191,.076],[0,-.165,-.077],0x5e6057);
for(let s of [-1,1]){
 const m=ovalLocal(longHair31,[.058,.214,.065],[s*.105,-.149,-.041],0x6b6b60);m.rotation.z=s*.15;
 ovalLocal(mc12.hh,[.025,.038,.019],[s*.113,-.018,.001],0xae846e);
 const brow=ovalLocal(mc12.hh,[.031,.007,.012],[s*.052,.039,.096],0x686456);brow.rotation.z=s*.13;
}
ovalLocal(mc12.hh,[.027,.049,.028],[.001,-.017,.108],0xb58a73);
const bulk31=ovalLocal(longBeard31,[.092,.208,.072],[-.008,-.24,.104],0x818174);bulk31.rotation.z=-.055;
for(let s of [-1,1]){const m=ovalLocal(longBeard31,[.051,.019,.024],[s*.039,-.049,.130],0x676758);m.rotation.z=s*-.22;}
const braidRand31=(()=>{let v=5179;return()=>((v=(Math.imul(v,1664525)+1013904223)|0)>>>0)/4294967296;})();
function lock31(g,coords,r,col){
 const c=new T.CatmullRomCurve3(coords.map(p=>new T.Vector3(...p))),a=[],ids=[],N=8,K=5;
 for(let j=0;j<=N;j++){
  const t=j/N,p=c.getPoint(t),d=c.getTangent(t).normalize(),u=new T.Vector3(1,.08,0).cross(d).normalize(),v=new T.Vector3().crossVectors(d,u).normalize(),radius=r*Math.max(.17,(1-t*.88))*(.82+.17*Math.sin(Math.PI*t));
  for(let k=0;k<K;k++){
   const h=k*Math.PI*2/K;
   a.push(p.x+radius*(u.x*Math.cos(h)+v.x*Math.sin(h)),p.y+radius*(u.y*Math.cos(h)+v.y*Math.sin(h)),p.z+radius*(u.z*Math.cos(h)+v.z*Math.sin(h)));
   if(j<N){const x=j*K+k,q=j*K+(k+1)%K;ids.push(x,q,q+K,x,q+K,x+K);}
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setIndex(ids);geo.computeVertexNormals();const mesh=new T.Mesh(geo,mat(col));g.add(mesh);
}
for(let i=0;i<34;i++){
 const a=-1.24+(i/33)*2.48,x=Math.sin(a)*.117,y=.136-.041*Math.abs(Math.sin(a));
 lock31(longHair31,[[x,y,.046-.018*Math.abs(x)*6],[x*1.14,.097,-.086],[x*1.19,-.108,-.106],[x*1.35+.013*Math.sin(i),-.32,-.090],[x*.86,-.43-braidRand31()*.10,-.060]],.009+braidRand31()*.006,scPhoto31.greys[i%4]);
}
for(let i=0;i<43;i++){
 const a=(i%21-10)/10,r=braidRand31(),x=a*(.065+r*.021),z=.113+(i%2)*.033;
 lock31(longBeard31,[[x,-.078-(i%4)*.009,z],[x*1.18,-.171,z+.021],[x*.92+.012*Math.sin(i),-.301-r*.029,z+.025],[x*.52-.017,-.424-r*.118,z+.007]],.008+r*.011,scPhoto31.greys[(i+2)%scPhoto31.greys.length]);
}
mike.children[1].material=new T.MeshStandardMaterial({color:0xb8b8b2,roughness:.56,metalness:.43});
const wire31=new T.BufferGeometry();wire31.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(24*3),3));
const micWire31=new T.Line(wire31,new T.LineBasicMaterial({color:0x252326,transparent:true,opacity:.91}));micWire31.frustumCulled=false;scene.add(micWire31);
function mcTick31(t){
 const s=t*.003;
 longHair31.rotation.set(.025*Math.cos(s*.84),.014*Math.sin(s),.038*Math.sin(s*.64));
 longBeard31.rotation.set(.037*Math.sin(s*.64),.015*Math.cos(s*.73),.026*Math.cos(s));
 mike.updateWorldMatrix(true,false);const A=mike.localToWorld(new T.Vector3(0,-.055,0));
 const z=mc12.r.position.z,x=mc12.r.position.x,a=wire31.getAttribute('position');
 for(let i=0;i<24;i++){
  const k=i/23,h=k<.48?k/.48:1,j=k<.48?0:(k-.48)/.52;
  a.setXYZ(i,A.x+(x-.36-A.x)*h+(24.11-x+.36)*j+.077*Math.sin(h*3.1)*Math.sin(s),A.y*(1-h)*(1-h)+.082,A.z+(z+.61-A.z)*h+(-13.1-z-.61)*j);
 }
 a.needsUpdate=true;
}
const mcV31=document.createElement('button');mcV31.textContent='MC Scissal u mikrofonu';document.getElementById('mapPanel21').append(mcV31);
mcV31.onclick=()=>{choose('scissal31');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};
mcTick31(0);

// V32: first-person bar zone, click or E to order and drink, two adult bartenders.
let autoBeer32=false,barHello32=-1,barVoice32=-1,nextVoice32=0;
function inBar32(x=camera.position.x,z=camera.position.z){return x>-6.21&&x<5.12&&z<-2.18&&z>-7.36;}
function firstBar32(){return !orbit&&inBar32();}
function newBeer32(t=performance.now()){
 if(!game16||orbit||!menu16.hidden||act21||!canPour()||!firstBar32()||drink27||brawl21||intoxWalk27(t))return false;
 if(autoBeer32||pourWhen>=0)return true;
 const restarting=poured;
 if(restarting||startPour(t)){
  autoBeer32=true;stopBarSpeech32();
  if(!restarting)speakBeer32('Ty','Čus, jedno pivo, prosím.',t,2.1);
  return true;
 }
 return false;
}
function speakBeer32(who,line,t,seconds){if(timoProtected78(t))return;if(frame55&&!wcVoice67(source55))return;if(source55&&!announce55(source55))return;if(source55)lockedSource55=source55;
 localSource21=who;talk21.querySelector('b').textContent=who;talk21.querySelector('span').textContent=line;localUntil21=t+seconds*1000;calmUntil96=Math.max(calmUntil96,localUntil21+2600);talk21.hidden=false; const clip=line==='Čus, jedno pivo, prosím.'?orderVoice32:line==='Tady máš. Na zdraví!'?serveVoice32:null;if(clip){clip.currentTime=0;clip.volume=.88;clip.play().catch(()=>{});nextVoice32=Math.max(nextVoice32,t+seconds*1000);}
}
const ret32=document.createElement('span');ret32.textContent='⊙';
ret32.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:5;font:25px system-ui;color:#fff4d6;text-shadow:0 1px 3px #000';
ret32.hidden=true;document.body.append(ret32);
const beerRay32=new T.Raycaster(),beerAim32=new T.Vector3(tapX,pintBase+.12,tapZ),beerNdc32=new T.Vector2();
function aimBeer32(nx=0,ny=0){
 camera.updateMatrixWorld(true);beerNdc32.set(nx,ny);beerRay32.setFromCamera(beerNdc32,camera);
 return beerRay32.ray.direction.dot(beerAim32.clone().sub(beerRay32.ray.origin))>0&&beerRay32.ray.distanceSqToPoint(beerAim32)<.28*.28;
}
function clickBeer32(e){
 if(!firstBar32()||e.button!==0)return false;
 const rect=R.domElement.getBoundingClientRect();
 const nx=locked21?0:((e.clientX-rect.x)/rect.width)*2-1,ny=locked21?0:1-((e.clientY-rect.y)/rect.height)*2;
 return aimBeer32(nx,ny)&&newBeer32();
}
R.domElement.addEventListener('click',clickBeer32);
const fpPint32=new T.Group();camera.add(fpPint32);scene.add(camera);fpPint32.visible=false;
const fpGlass32=new T.MeshPhysicalMaterial({color:0xf5ebd7,roughness:.27,transparent:true,opacity:.26,side:T.DoubleSide});
const cupGeo32=new T.CylinderGeometry(.062,.048,.155,18,1,true);
const fpShell32=new T.Mesh(cupGeo32,fpGlass32);fpPint32.add(fpShell32);
const fpLiquid32=new T.Mesh(new T.CylinderGeometry(.054,.044,.123,18),mat(0xc38734));fpLiquid32.position.y=-.018;fpPint32.add(fpLiquid32);
const fpFoam32=ovalLocal(fpPint32,[.054,.012,.054],[0,.044,0],0xf6e8cd);fpFoam32.castShadow=false;
const handle32=new T.Mesh(new T.TorusGeometry(.045,.009,8,18),fpGlass32);handle32.position.x=.072;fpPint32.add(handle32);
const sleeve32=ovalLocal(fpPint32,[.05,.05,.083],[.105,-.052,.066],0x526372);sleeve32.castShadow=false;
const hand32=ovalLocal(fpPint32,[.040,.038,.057],[.079,-.027,.023],0xb58a68);hand32.castShadow=false;
const orderVoice32=new Audio('objednat-pivo-v32.mp3'),serveVoice32=new Audio('predat-pivo-v32.mp3');orderVoice32.preload=serveVoice32.preload='auto';const windowMaya32=document.getElementById('mayaAudio32'),windowSister32=document.getElementById('sisterAudio32');
function stopBarSpeech32(){for(const a of [windowMaya32,windowSister32,orderVoice32,serveVoice32])ignoreVoice48(a);}
const bartenders32=cast12.filter(p=>p.kind==='bar');
const barNames32=['Mája','Májina mladší ségra'];
const barText32=['Čus, jak se máš? Dobrý? Chceš pivo?','Jdeš dneska někam sprejovat? Dáme pak jointa? Jsi slaďoušek.'];
const coats32=[0x4c567c,0x76504d],hairTone32=[0x583426,0x693d2c];
bartenders32.forEach((p,i)=>{
 p.r.scale.set(.97,i===0?.97:.915,.97);
 p.b.children[1].material=mat(coats32[i]);p.b.children[2].material=mat(coats32[i]);
 for(const ar of p.arms)ar.children[0].material=mat(coats32[i]);
 for(const o of p.hh.children.slice(1,5))o.material=mat(hairTone32[i]);
 for(const s of [-1,1]){
  const h=ovalLocal(p.hh,[.045,.173+i*.025,.055],[s*.101,-.129,-.028],hairTone32[i]);h.rotation.z=s*.16;
  for(let k=0;k<4;k++)lock31(p.hh,[[s*(.035+k*.016),.112,-.030],[s*(.076+k*.014),.018,-.073],[s*(.103+k*.010),-.143,-.070],[s*(.076+k*.017),-.26-i*.037,-.044]],.010,[0x704635,0x553229,0x8c5841][(k+i)%3]);
 }
 nameplate20(barNames32[i],()=>p.r.position,i?1.67:1.75,'#e1ba91',5.3);
});
function barSpeak32(i,t,play=true){if(isChosen40(bartenders32[i])){barVoice32=i;nextVoice32=t;return;}
 barVoice32=i;const a=i===0?windowMaya32:windowSister32;
 const len=Number.isFinite(a.duration)?a.duration:(i?4.6:2.8);
 speakBeer32(barNames32[i],barText32[i],t,len+.30);nextVoice32=t+(len+.37)*1000;
 if(play){a.currentTime=0;a.volume=.82;a.play().catch(()=>rastaSpeak(barText32[i],.97,i?1.06:1));}
}
function barTick32(t,play=true){
 const here=firstBar32()&&game16&&menu16.hidden;
 ret32.hidden=!(here&&canPour()&&locked21&&!autoBeer32&&!drink27);
 if(!ret32.hidden)ret32.style.color=aimBeer32()?'#ffe6a4':'#e0e0e0';
 if(!here){if(barHello32>=0)stopBarSpeech32();barHello32=-1;barVoice32=-1;}
 else if(barHello32<0){barHello32=t;barVoice32=-1;}
 if(autoBeer32&&poured&&!drink27){
  autoBeer32=false;
  if(here){drinkTap27(t);speakBeer32(isChosen40(bartenders32[0])?'Výčepní':'Mája','Tady máš. Na zdraví!',t,1.9);}
 }
 if(here&&!autoBeer32&&!drink27&&!brawl21){
  if(!frame55){if(barVoice32<0&&t-barHello32>=370&&t>=nextVoice32)barSpeak32(0,t,play);else if(barVoice32===0&&t>=nextVoice32)barSpeak32(1,t,play);}else if(t-barHello32>=370&&t>=nextVoice32&&eligible55(source55,t)){const i=bartenders32.findIndex(a=>a.r===source55);if(i>=0&&i!==barVoice32)barSpeak32(i,t,play);}
 }
 fpPint32.visible=!!(here&&drink27);
 if(fpPint32.visible){
  const u=Math.min(1,Math.max(0,(t-drink27.start)/1550)),a=Math.sin(Math.PI*u)**.65;
  fpPint32.position.set(.25-.218*a,-.23+.206*a,-.48+.165*a);
  fpPint32.rotation.set(-1.04*a,0,.15+.17*a);
  fpLiquid32.scale.y=Math.max(.08,1-u*.97);fpFoam32.visible=u<.67;
 }
}
function resetBar32(){autoBeer32=false;barHello32=-1;barVoice32=-1;nextVoice32=0;ret32.hidden=true;fpPint32.visible=false;stopBarSpeech32();}

// V33: one named figure in the courtyard group, with two ambient adult guests.
box(-1.30,.16,-6.18,5.1,.29,.88,0x6e594b); bartenders32.forEach((p,i)=>{p.r.position.y=.36;p.r.position.x=i?.37:-2.76;});
const danSkin33=0xbb9079,shirt33=0x465b76,pants33=0x727274;
const dan33=person(5.12,3.54,.034,2,'street',1.22);dan33.r.scale.set(1.09,1.23,1.08);dan33.r.name='Hranatej Dan';
for(const o of dan33.hh.children)o.visible=false;
function facet33(g,x,y,z,w,h,d,r,color){
 const v=[[-w/2+r,-h/2],[w/2-r,-h/2],[w/2,-h/2+r],[w/2,h/2-r],[w/2-r,h/2],[-w/2+r,h/2],[-w/2,h/2-r],[-w/2,-h/2+r]];
 const shape=new T.Shape(v.map(p=>new T.Vector2(...p)));
 const geo=new T.ExtrudeGeometry(shape,{depth:d-.018,bevelEnabled:true,bevelThickness:.009,bevelSize:.009,bevelSegments:1,steps:1});geo.translate(0,0,-(d-.018)*.5);
 const m=new T.Mesh(geo,mat(color));m.position.set(x,y,z);m.castShadow=true;g.add(m);return m;
}
const face33=facet33(dan33.hh,0,-.013,.002,.215,.257,.197,.028,danSkin33);
facet33(dan33.hh,0,-.089,.024,.193,.094,.185,.022,0x92745f);
const quiff33=facet33(dan33.hh,-.014,.102,-.007,.218,.088,.210,.02,0x382d2d);quiff33.rotation.z=.13;
for(let i=0;i<9;i++){
 const x=(i-4)*.021;lock31(dan33.hh,[[x+.022,.140,.041],[x,.149,.003],[x-.025,.129,.072],[x-.026,.103,.101]],.014,[0x382e2e,0x52423f,0x493937][i%3]);
}
for(const s of [-1,1]){
 ovalLocal(dan33.hh,[.017,.030,.018],[s*.111,-.016,0],danSkin33);
 ovalLocal(dan33.hh,[.030,.016,.010],[s*.047,.021,.106],0xd9817e);
 ovalLocal(dan33.hh,[.010,.012,.008],[s*.045,.020,.115],0x8e2d31);
 ovalLocal(dan33.hh,[.005,.008,.005],[s*.044,.021,.121],0x272128);
 const brow=ovalLocal(dan33.hh,[.032,.006,.011],[s*.049,.048,.108],0x55403a);brow.rotation.z=s*.07;
 for(let j=0;j<7;j++){const v=s*(.038+j*.008);ovalLocal(dan33.hh,[.0029,.003,.003],[v,-.077+Math.sin(j*.33)*.018,.121-.003*j],0x614d44).castShadow=false;}
}
ovalLocal(dan33.hh,[.024,.033,.024],[0,-.018,.113],danSkin33);
const laughMouth33=ovalLocal(dan33.hh,[.039,.014,.010],[0,-.064,.119],0x4f302a);
const teeth33=ovalLocal(dan33.hh,[.028,.005,.009],[0,-.055,.126],0xe9dbc8);
dan33.b.children[1].visible=false;dan33.b.children[2].visible=false;
facet33(dan33.b,0,.283,.004,.364,.497,.232,.053,shirt33);
const collar33=facet33(dan33.b,0,.500,.106,.157,.040,.072,.013,0x374963);
for(let s of [-1,1]){
 const c=plank(dan33.b,[.072,.025,.040],[s*.044,.477,.139],0x5c6e86);c.rotation.z=s*.31;
 plank(dan33.b,[.082,.071,.016],[s*.108,.356,.123],0x50647e);
 for(const a of [-.038,-.014,.011,.036])plank(dan33.b,[.002,.066,.005],[s*.108+a,.356,.133],0x596a81);
}
plank(dan33.b,[.023,.383,.020],[0,.27,.12],0x536681);
for(let i=0;i<7;i++)ovalLocal(dan33.b,[.008,.007,.004],[0,.430-i*.056,.135],0xb8bcca).castShadow=false;
for(const a of dan33.arms)a.children[0].material=mat(shirt33);
for(const a of dan33.legs){a.children[0].material=mat(pants33);a.children[1].material=mat(0x65666b);}
const danMug33=cup21(dan33.arms[1],'beer');danMug33.position.set(.03,-.252,.207);
const handle33=new T.Mesh(new T.TorusGeometry(.045,.009,6,14),mat(0xe4ddbc));handle33.position.set(.060,.022,.0);danMug33.add(handle33);
const groupDan33=[[6.76,3.57,5,4.76],[6.06,2.50,7,.13]].map(([x,z,i,a])=>person(x,z,.034,i,'street',a));
const danTag33=nameplate20('Hranatej Dan',()=>dan33.r.position,2.23,'#d59b83',13);
const danVoice33=document.getElementById('danVoice33'),danText33='Hej, já jsem Hranatej Dan. Chceš facky?';
let lastDan33=-80000,enteredDan33=false;
function greetDan33(t=performance.now(),play=true){
 if(t-lastDan33<5000)return false;lastDan33=t;enteredDan33=true;
 speakBeer32('Hranatej Dan',danText33,t,4.7);
 if(play){danVoice33.currentTime=0;danVoice33.volume=.86;danVoice33.play().catch(()=>rastaSpeak('Ha ha ha! '+danText33,1,.92));}
 return true;
}
function danTick33(t,play=true){if(isChosen40(dan33))return;
 if(brawl21&&(brawl21.n===dan33||brawl21.p===dan33))return;
 const dist=Math.hypot(camera.position.x-dan33.r.position.x,camera.position.z-dan33.r.position.z);
 const hot=t-lastDan33<4500,w=t*.0113,d=(tx)=>Math.sin(tx);
 if(dist>4.0)enteredDan33=false;
 if(eligible55(dan33.r,t)&&dist<2.95&&game16&&!orbit&&menu16.hidden&&!enteredDan33&&t-lastDan33>14000&&!act21&&!rScene28&&!drink27){
  greetDan33(t,play);
 }
 const w2=hot?.91:.21,theta=hot?Math.atan2(camera.position.x-dan33.r.position.x,camera.position.z-dan33.r.position.z):1.22;
 const thetaDiff=Math.atan2(Math.sin(theta-dan33.r.rotation.y),Math.cos(theta-dan33.r.rotation.y));dan33.r.rotation.y+=thetaDiff*.12;
 dan33.b.position.y=.79+.045*Math.abs(d(w))*w2;dan33.b.rotation.x=.21*w2*Math.abs(d(w*.64));dan33.b.rotation.z=.07*d(w*.61)*w2;
 dan33.hh.rotation.x=-.18*d(w*.73)*w2;dan33.hh.rotation.y=.07*d(w*.56);
 dan33.arms[0].rotation.x=-.37-.25*d(w*.79)*w2;dan33.arms[1].rotation.x=-.57+.10*d(w*.42)*w2;
 danMug33.rotation.x=.57-.10*d(w*.42)*w2;
 laughMouth33.scale.y=(hot?.017:.009)+.026*w2*Math.abs(d(w*1.78));teeth33.position.y=-.058+.004*d(w*1.78);
 for(const [i,p] of groupDan33.entries()){p.b.rotation.z=.031*d(w*.22+i);p.hh.rotation.y=.18*d(w*.28+i);p.arms[0].rotation.x=-.42+.20*d(w*.35+i);}
}
interaction21.push({name:'Hranatej Dan',actor:dan33,type:'dan33'});
const danSpot33=document.createElement('button');danSpot33.textContent='Hranatej Dan u stolů';document.getElementById('mapPanel21').append(danSpot33);
danSpot33.onclick=()=>{choose('dan33');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V34: Paní Čelka, a fictional stage character in the courtyard group.
const celka34=person(6.46,4.39,.039,4,'street',-2.25);celka34.r.name='Paní Čelka';celka34.r.scale.set(.93,1.038,.94);
const celkaSkin34=0xbc947f,celkaTop34=0xe6e1d8,celkaHair34=[0xa2845a,0xb39b72,0xc0a67e,0xcab691];
celka34.hh.children[0].material=mat(celkaSkin34);celka34.hh.children[1].visible=false;
celka34.b.children[1].material=mat(celkaTop34);celka34.b.children[1].scale.set(.167,.248,.111);
celka34.b.children[2].material=mat(celkaTop34);celka34.b.children[2].scale.x=.90;
for(const a of celka34.arms){a.children[0].material=mat(celkaSkin34);a.children[1].material=mat(celkaSkin34);a.children[2].material=mat(celkaSkin34);}
for(const a of celka34.legs){a.children[0].material=mat(0x65695f);a.children[1].material=mat(celkaSkin34);a.children[2].material=mat(0xddd8d3);}
for(const s of [-1,1]){
 const strap=plank(celka34.b,[.032,.060,.180],[s*.104,.483,.01],celkaTop34);strap.rotation.z=s*.11;
 ovalLocal(celka34.hh,[.019,.030,.017],[s*.118,-.023,-.008],celkaSkin34);
 ovalLocal(celka34.hh,[.008,.011,.008],[s*.121,-.046,.003],0xbfc4c1);
}
ovalLocal(celka34.hh,[.030,.029,.026],[0,-.015,.104],celkaSkin34);
const roots34=new T.Group();celka34.hh.add(roots34);
ovalLocal(roots34,[.126,.074,.110],[0,.087,-.031],celkaHair34[1]);
const tail34=new T.Group();roots34.add(tail34);tail34.position.set(0,.068,-.124);
ovalLocal(tail34,[.040,.033,.036],[0,0,-.014],0x53463f);
for(let i=0;i<15;i++){
 const x=(i-7)*.014;lock31(roots34,[[x,.125-.021*Math.abs(i-7)/7,.066],[x*1.12,.144,.012],[x*.75,.105,-.099],[x*.30,.065,-.142]],.011,celkaHair34[i%4]);
}
for(let i=0;i<12;i++){
 const x=(i-5.5)*.009;lock31(tail34,[[x,0,-.016],[x*1.36,-.056,-.052],[x*1.41,-.162,-.059],[x*.62+.018*Math.sin(i),-.244-(i%4)*.014,-.032]],.0125,celkaHair34[i%4]);
}
function flower34(a){
 const c=document.createElement('canvas');c.width=128;c.height=192;const x=c.getContext('2d');x.translate(64,91);
 x.strokeStyle='#483837';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-4,30,15,51,2,85);x.stroke();
 x.fillStyle='#496251';for(const s of [-1,1]){x.beginPath();x.ellipse(s*14,49+(s===1?10:0),8,24,s*.66,0,Math.PI*2);x.fill();}
 for(let j=0;j<6;j++){const h=j*Math.PI/3;x.beginPath();x.ellipse(Math.sin(h)*22,Math.cos(h)*22-6,13,22,-h,0,Math.PI*2);x.fillStyle=j%2?'#a95d71':'#754e68';x.fill();x.lineWidth=3;x.stroke();}
 x.beginPath();x.arc(0,-6,9,0,Math.PI*2);x.fillStyle='#c19c63';x.fill();x.stroke();
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(.063,.111),new T.MeshStandardMaterial({map:tx,transparent:true,depthWrite:false,roughness:.89,polygonOffset:true,polygonOffsetFactor:-2,side:T.DoubleSide}));
 o.position.set(-.023,-.246,.112);o.rotation.set(-.32,-.37,.11);a.add(o);return o;
}
const celkaTat34=flower34(celka34.arms[0]);
const celkaBeer34=cup21(celka34.arms[1],'beer');celkaBeer34.position.set(.007,-.269,.207);
nameplate20('Paní Čelka',()=>celka34.r.position,1.95,'#d7adcf',12.5);
const celkaAudio34=document.getElementById('celkaVoice34');
const celkaLine34='Hej, Dane, uklidni se. Uklidni se, jo? Já zítra musím… Ježíš, já jsem opilá. Zítra musím jít do školy učit děti!';
let celkaLast34=-80000,followedDan34=-1,celkaNear34=false;
function celkaSpeak34(t=performance.now(),play=true){
 if(t-celkaLast34<4300)return false;celkaLast34=t;celkaNear34=true;followedDan34=lastDan33;
 const len=Number.isFinite(celkaAudio34.duration)?celkaAudio34.duration:7.0;
 speakBeer32('Paní Čelka',celkaLine34,t,len+.42);
 if(play){celkaAudio34.currentTime=0;celkaAudio34.volume=.86;celkaAudio34.play().catch(()=>rastaSpeak(celkaLine34,.96,1.02));}
 return true;
}
function celkaTick34(t,play=true){if(isChosen40(celka34))return;
 if(brawl21&&(brawl21.n===celka34||brawl21.p===celka34))return;
 const dist=Math.hypot(camera.position.x-celka34.r.position.x,camera.position.z-celka34.r.position.z);
 const danDist=isChosen40(dan33)?Infinity:Math.hypot(camera.position.x-dan33.r.position.x,camera.position.z-dan33.r.position.z);
 if(dist>5.1)celkaNear34=false;
 const valid=eligible55(celka34.r,t)&&dist<3.7&&game16&&!orbit&&menu16.hidden&&!act21&&!drink27&&!rScene28&&!brawl21;
 const afterDan=lastDan33!==followedDan34&&t>=lastDan33+4750&&t<lastDan33+13400;
 if(valid&&t-celkaLast34>18000&&(afterDan||(!celkaNear34&&danDist>3.32&&t>=localUntil21)))celkaSpeak34(t,play);
 const w=t*.0101,weight=t-celkaLast34<7500?.89:.36;
 celka34.b.position.y=.79+.045*Math.abs(Math.sin(w))*weight;celka34.b.rotation.x=.10*weight*Math.abs(Math.sin(w*.83));celka34.b.rotation.z=.049*Math.sin(w*.62)*weight;
 celka34.hh.rotation.x=-.16*Math.sin(w*.75)*weight;celka34.hh.rotation.y=.12*Math.sin(w*.54);
 tail34.rotation.z=.11*Math.sin(w*.7)*weight;tail34.rotation.x=.09*Math.cos(w*.69)*weight;
 celka34.arms[0].rotation.x=-.28-.28*Math.sin(w*.49)*weight;celka34.arms[1].rotation.x=-.60+.08*Math.cos(w*.44);
 celkaBeer34.rotation.x=.60-.08*Math.cos(w*.44);
 celka34.mouth.scale.y=.007+Math.max(0,Math.sin(t*.023))*.021*weight;
}
interaction21.push({name:'Paní Čelka',actor:celka34,type:'celka34'});
const spot34=document.createElement('button');spot34.textContent='Paní Čelka a Dan';document.getElementById('mapPanel21').append(spot34);
spot34.onclick=()=>{choose('celka34');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V35: fictional Martens, with a square silhouette and staged group banter.
const martens35=person(6.76,2.52,.040,2,'street',-.12);
martens35.r.name='Martens';martens35.r.scale.set(1.11,1.18,1.10);
groupDan33[1].r.position.set(7.72,.035,3.54);
const skin35=0xc3987e,sw35=0x202327,shorts35=0x4c535d;
martens35.hh.children[0].visible=false;martens35.hh.children[1].visible=false;
facet33(martens35.hh,0,-.013,.003,.214,.253,.199,.034,skin35);
facet33(martens35.hh,0,.098,-.018,.219,.079,.201,.029,0x35312e);
for(let s of [-1,1]){
 ovalLocal(martens35.hh,[.019,.031,.018],[s*.121,-.013,-.012],skin35);
 ovalLocal(martens35.hh,[.036,.051,.030],[s*.048,-.072,.081],0x473a34);
 ovalLocal(martens35.hh,[.031,.010,.017],[s*.031,-.052,.101],0x544238).rotation.z=s*.16;
 const x=s*.059,z=.124;
 const lensMat=new T.MeshPhysicalMaterial({color:0xc2d5d9,transparent:true,opacity:.20,roughness:.16,side:T.DoubleSide});
 bx29(martens35.hh,x,.025,z,.087,.055,.009,lensMat);
 for(const d of [-1,1]){plank(martens35.hh,[.093,.007,.010],[x,.025+d*.030,z],0x696b6d);plank(martens35.hh,[.008,.057,.010],[x+d*.046,.025,z],0x57595b);}
 limb(martens35.hh,[s*.107,.047,.119],[s*.120,.045,-.061],.007,0x616266);
}
plank(martens35.hh,[.030,.008,.012],[0,.049,.127],0x737676);
ovalLocal(martens35.hh,[.027,.041,.027],[0,-.010,.113],skin35);
ovalLocal(martens35.hh,[.066,.046,.039],[0,-.112,.067],0x4a3a35);
ovalLocal(martens35.hh,[.023,.014,.013],[0,-.062,.120],0x442d28);
const smile35=ovalLocal(martens35.hh,[.028,.005,.006],[0,-.055,.128],0xd0beb1);
for(let i=0;i<12;i++){
 const x=(i-5.5)*.016;lock31(martens35.hh,[[x,.113,.069],[x+.009,.148,.037],[x+.013,.133,-.047]],.010,[0x302a29,0x3c3431,0x50443e][i%3]);
}
martens35.b.children[1].material=mat(sw35);martens35.b.children[1].scale.set(.214,.262,.135);
martens35.b.children[2].material=mat(sw35);
for(const [i,a] of martens35.arms.entries()){
 a.children[0].material=mat(sw35);a.children[1].material=mat(skin35);a.children[2].material=mat(skin35);
 const decal=inkPatch26(a,i?.012:-.018,-.226,.114,.061,.118,i);decal.rotation.x=-.40;
}
for(const a of martens35.legs){
 a.children[0].material=mat(shorts35);
 a.children[1].material=mat(skin35);
 limb(a,[0,-.725,.008],[0,-.477,.024],.067,0xf2eee3);
 for(let j=0;j<2;j++){const s=new T.Mesh(new T.CylinderGeometry(.070,.070,.013,12),mat(0xc3bfb4));s.position.set(0,-.497-j*.023,.025);a.add(s);}
}
const logo35=board('BMW',0,.365,.135,.189,.054,'#23262a','#eae8df');martens35.b.add(logo35);
nameplate20('Martens',()=>martens35.r.position,2.14,'#adc7e2',13);
const audio35=document.getElementById('martensVoice35');
const line35='Já dělám workout. Já dělám workout a miluju BMW! Máš taky BMW? Jestli nemáš BMW, tak se s tebou bavit nebudu. Skap!';
let last35=-80000,followed34on35=-1,hasNear35=false;
function martensSpeak35(t=performance.now(),play=true){
 if(t-last35<4700)return false;last35=t;hasNear35=true;followed34on35=celkaLast34;
 const dur=Number.isFinite(audio35.duration)?audio35.duration:8.5;
 speakBeer32('Martens',line35,t,dur+.35);
 if(play){audio35.currentTime=0;audio35.volume=.9;audio35.play().catch(()=>rastaSpeak(line35,1,.91));}
 return true;
}
function martensTick35(t,play=true){if(isChosen40(martens35))return;
 if(brawl21&&(brawl21.n===martens35||brawl21.p===martens35))return;
 const dist=Math.hypot(camera.position.x-martens35.r.position.x,camera.position.z-martens35.r.position.z);
 const DanD=isChosen40(dan33)?Infinity:Math.hypot(camera.position.x-dan33.r.position.x,camera.position.z-dan33.r.position.z);
 const CelD=isChosen40(celka34)?Infinity:Math.hypot(camera.position.x-celka34.r.position.x,camera.position.z-celka34.r.position.z);
 if(dist>5.7)hasNear35=false;
 const afterCel=celkaLast34!==followed34on35&&t>=localUntil21&&t-celkaLast34>=6900&&t-celkaLast34<19000;
 const byHimself=!hasNear35&&DanD>3.32&&CelD>3.72&&t>=localUntil21;
 if(eligible55(martens35.r,t)&&dist<3.92&&game16&&!orbit&&menu16.hidden&&!act21&&!drink27&&!rScene28&&!brawl21&&t-last35>19000&&(afterCel||byHimself))martensSpeak35(t,play);
 const w=t*.0098,hot=t-last35<8000,b=hot?.71:.38;
 martens35.b.position.y=.79+.049*Math.abs(Math.sin(w))*b;martens35.b.rotation.x=.15*b*Math.sin(w*.51);
 martens35.hh.rotation.x=-.17*Math.sin(w*.77)*b;martens35.hh.rotation.y=.18*Math.sin(w*.47);
 smile35.scale.y=.006+.007*b*Math.abs(Math.sin(t*.022));
 martens35.arms[0].rotation.x=-.30-.36*b*Math.sin(w*.57);martens35.arms[1].rotation.x=-.28-.29*b*Math.sin(w*.79);
 if(hot){const theta=Math.atan2(camera.position.x-martens35.r.position.x,camera.position.z-martens35.r.position.z);
 martens35.r.rotation.y+=Math.atan2(Math.sin(theta-martens35.r.rotation.y),Math.cos(theta-martens35.r.rotation.y))*.09;}
}
interaction21.push({name:'Martens',actor:martens35,type:'martens35'});
const spot35=document.createElement('button');spot35.textContent='Martens u stolů';document.getElementById('mapPanel21').append(spot35);
spot35.onclick=()=>{choose('martens35');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V36: three fictional skaters by the mini-ramp, matched to the provided outfit reference.
const trio36Spec=[
 {name:'Šimi',x:25.04,z:2.52,c:0x238657,trim:0x212e42,skin:0xbc8e75,scale:1.04,trick:'kickflip',id:'cimi',line:'Píčo, teď jsem dal kickflip. To jsi neviděl!'},
 {name:'Andre a Brada',x:5.7,z:-7.9,c:0x212931,trim:0x343a43,skin:0xc39c82,scale:1.83,trick:'ollie',id:'brada',line:'My jsme Kubča a Oník a máme rádi sebe i ostatní kluky.'},
 {name:'Esto',x:7.0,z:-17,c:0x2a2a31,trim:0x444651,skin:0xb78b74,scale:1.09,trick:'shuvit',id:'esto',line:''}
];
function deck36(g,paint,scale=1){
 const q=new T.Group();g.add(q);q.scale.setScalar(scale);
 const shape=new T.Shape();shape.moveTo(-.111,-.285);shape.lineTo(-.112,.277);shape.quadraticCurveTo(-.11,.420,0,.427);shape.quadraticCurveTo(.11,.420,.112,.277);shape.lineTo(.111,-.285);shape.quadraticCurveTo(.103,-.418,0,-.423);shape.quadraticCurveTo(-.103,-.418,-.111,-.285);shape.closePath();
 const geom=new T.ExtrudeGeometry(shape,{depth:.021,bevelEnabled:true,bevelSize:.006,bevelThickness:.004,bevelSegments:1,steps:1});
 const deck=new T.Mesh(geom,mat(paint));deck.rotation.x=-Math.PI/2;q.add(deck);deck.castShadow=true;
 const grip=new T.Mesh(new T.ShapeGeometry(shape),mat(0x252328));grip.rotation.x=-Math.PI/2;grip.position.y=.027;q.add(grip);
 for(const z of [-.276,.276]){plank(q,[.235,.035,.032],[0,-.038,z],0x9ca49a);
  for(const s of [-1,1]){const w=new T.Mesh(new T.CylinderGeometry(.040,.040,.034,12),mat(0xd5c8ac));w.rotation.z=Math.PI/2;w.position.set(s*.109,-.051,z);q.add(w);}
 }
 for(let i=0;i<5;i++)plank(q,[.065,.004,.046],[(i%2-.5)*.11,-.006,-.19+i*.09],[0xc75048,0xb7be53,0x645d9d][i%3]);
 return q;
}
function hood36(a,col,dark){
 ovalLocal(a.hh,[.144,.148,.106],[0,.017,-.048],col);
 for(const s of [-1,1]){
  const m=ovalLocal(a.hh,[.039,.111,.066],[s*.108,-.011,.036],col);m.rotation.z=s*.163;
  limb(a.b,[s*.057,.503,.100],[s*.048,.345,.144],.008,dark);
 }
 ovalLocal(a.hh,[.109,.044,.089],[0,.100,.060],col);
}
const trio36=trio36Spec.map((d,i)=>{
 const a=person(d.x,d.z,.04,i+2,'street',i===1?-1.31:-.93);a.r.name=d.name;a.r.scale.set(i===1?1.13:1.02,d.scale,i===1?1.13:1.03);
 a.hh.children[0].material=mat(d.skin);a.hh.children[1].visible=false;
 a.b.children[1].material=mat(d.c);a.b.children[2].material=mat(d.c);
 for(const arm of a.arms){arm.children[0].material=mat(d.c);arm.children[1].material=mat(d.c);arm.children[2].material=mat(d.skin);}
 for(const leg of a.legs){leg.children[0].material=mat(i===1?0x594637:0x303038);leg.children[1].material=leg.children[0].material;}
 if(i===1){const zip=plank(a.b,[.014,.40,.015],[0,.29,.128],0x87908a);zip.name='Brada · zip šusťákovky';}
 else if(i===0){ovalLocal(a.hh,[.118,.062,.105],[.0,.102,-.017],0x5d493f);for(let k=0;k<8;k++){const x=(k-3.5)*.022;lock31(a.hh,[[x,.126,-.035],[x+.014,.132,.025],[x+.029,.080,.098]],.011,[0x5a493e,0x766050,0x4c3a34][k%3]);}
 ovalLocal(a.b,[.171,.230,.041],[0,.291,.097],d.trim);ovalLocal(a.b,[.086,.164,.095],[0,.318,-.106],0x9d8161);
 for(const s of [-1,1])limb(a.b,[s*.109,.499,.049],[s*.097,.210,.149],.016,0x927c61);
 }
 if(i===0){
  const beard=ovalLocal(a.hh,[.077,.059,.030],[0,-.078,.084],i===0?0x654b3f:0x483a35);beard.rotation.x=.15;
  for(let s of [-1,1])ovalLocal(a.hh,[.039,.010,.025],[s*.026,-.045,.106],i===0?0x594237:0x463833);
 }
 const carry=deck36(a.arms[0],[0x5a8666,0x9e6643,0x9e454f][i],i===1?.60:.94);carry.position.set(.007,-.271,.212);carry.rotation.set(i===2?-.72:-1.45,.21,i===2?.71:.37);
 const board=deck36(scene,[0x5a8666,0x9e6643,0x9e454f][i],i===1?1.15:1);board.visible=false;
 const prop=i===0?cup21(a.arms[1],'offer'):i===2?cup21(a.arms[1],'beer'):null;
 if(prop)prop.position.set(.026,-.254,.199);
 nameplate20(d.name,()=>a.r.position,i===1?3.31:1.92, i===1?'#e7d4be':'#bdd7bd',16);
 return {...d,a,board,carry,prop};
});
const eliskaNpc=person(8.6,-17,.04,5,'street',-Math.PI/2);eliskaNpc.r.name='Eliška';eliskaNpc.r.scale.set(.79,.88,.79);
const skinE83=0xc99d86,hairE83=0x5c3329,pinkE83=0xf1649e,whiteE83=0xf5f2ee;
eliskaNpc.hh.children[0].material=mat(skinE83);eliskaNpc.hh.children[1].visible=false;
ovalLocal(eliskaNpc.hh,[.131,.080,.116],[0,.080,-.024],hairE83);
for(const d of [-1,1]){ovalLocal(eliskaNpc.hh,[.037,.123,.062],[d*.106,-.025,-.039],hairE83);ovalLocal(eliskaNpc.hh,[.026,.041,.018],[d*.115,-.016,.005],skinE83);}
ovalLocal(eliskaNpc.hh,[.093,.138,.068],[0,-.073,-.095],hairE83);ovalLocal(eliskaNpc.hh,[.038,.036,.041],[0,.013,-.156],0xe9a4c3);
ovalLocal(eliskaNpc.hh,[.063,.178,.068],[0,-.142,-.185],hairE83).rotation.x=.20;ovalLocal(eliskaNpc.hh,[.039,.111,.051],[0,-.272,-.143],hairE83);
const eb83=eliskaNpc.b;eb83.children[1].material=mat(whiteE83);eb83.children[1].scale.x*=.76;eb83.children[1].scale.z*=.87;eb83.children[2].material=mat(pinkE83);eb83.children[2].scale.x*=.86;eb83.children[2].scale.y*=.65;
ovalLocal(eb83,[.137,.085,.097],[0,.065,.005],pinkE83);
for(const d of [-1,1]){ovalLocal(eb83,[.083,.112,.100],[d*.064,.352,.075],whiteE83);limb(eb83,[d*.091,.421,.095],[d*.097,.512,-.017],.023,whiteE83);}
for(const arm of eliskaNpc.arms){arm.position.x*=.84;for(const m of arm.children){m.material=mat(skinE83);m.scale.x*=.82;m.scale.z*=.82;}}
for(const [i,l] of eliskaNpc.legs.entries()){const d=i?1:-1;l.position.x*=.88;l.children[0].visible=false;l.children[1].material=mat(skinE83);l.children[1].scale.x*=.80;l.children[1].scale.z*=.80;l.children[2].material=mat(whiteE83);limb(l,[0,0,0],[d*.003,-.133,.015],.077,pinkE83);limb(l,[d*.003,-.13,.015],[d*.006,-.34,.04],.059,skinE83);ovalLocal(l,[.078,.014,.132],[d*.01,-.746,.068],0xffffff);}
nameplate20('Eliška',()=>eliskaNpc.r.position,1.67,'#f1aacb',14);
const cimiSmoke36=Array.from({length:5},()=>{const p=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xdfdfd5,transparent:true,opacity:0,depthWrite:false}));scene.add(p);p.visible=false;return p;});
let since36=-80000,spoken36=-1,ready36=true,eliskaChatReady=true,eliskaChatLast=-80000,eliskaChatStage=0;
const audioEls36=trio36.map(x=>document.getElementById(x.id+'Voice36'));if(audioEls36[1])audioEls36[1].src='../v101/hlas-brada-v94.mp3';
function lineSkate36(i,t,play=true){if(i===2||isChosen40(trio36[i]?.a))return false;if(i===1)return brosVoice79(t,play);if(i===0)return simiSay94(t,play,true);
 const d=trio36[i],audio=audioEls36[i];if(!d)return false;
 const dur=Number.isFinite(audio.duration)?audio.duration:3;
 speakBeer32(d.name,d.line,t,dur+.12);
 if(play){audio.currentTime=0;audio.volume=.86;audio.play().catch(()=>rastaSpeak(d.line,1,i===1?.77:1));}
 return true;
}
function trioTick36(t,play=true){
 const distance=Math.hypot(camera.position.x-23.65,camera.position.z-1.54);
 if(distance>6.15)ready36=true;
 if((!frame55||eligible55(source55,t))&&distance<4.65&&ready36&&t-since36>21000&&game16&&!orbit&&menu16.hidden&&!act21&&!drink27&&!rScene28&&!brawl21){since36=t;spoken36=-1;ready36=false;}
 const age=(t-since36)/1000,starts=[.42,3.8,7.2],words=[2.5,5.8,9.3];
 for(const [i,d] of trio36.entries()){
  const a=d.a;if(isChosen40(a)||i===1){d.board.visible=false;d.carry.visible=false;if(d.prop)d.prop.visible=false;continue;}if(brawl21&&(brawl21.n===a||brawl21.p===a))continue;
  if(i===0){simiTick94(t,play);continue;}
  const u=(age-starts[i])/1.78,riding=i===0&&u>=0&&u<=1;
  const flight=riding?T.MathUtils.clamp((u-.22)/.58,0,1):0,air=Math.sin(Math.PI*flight);
  const x=d.x-(riding?Math.sin(u*Math.PI)*.52:0),z=d.z+(riding?Math.sin(u*Math.PI*2)*.75:0);
  const ground=i===2?lowGround77(x,z):.04;a.r.position.set(x,ground+(riding?.132+air*(i===1?.70:.47):0),z);
  d.board.position.set(x,ground+.093+air*(i===1?.70:.47),z);d.board.rotation.set(.22*air*Math.sin(u*10),i===2?flight*Math.PI*2:.15*Math.sin(u*6),i===0?flight*Math.PI*2:0);
  d.board.visible=riding;d.carry.visible=!riding;
  a.r.rotation.y=i===2?Math.PI/2:riding?-.11:-1.06+Math.sin(t*.0016+i)*.15;
  const w=t*.010+i*2;a.b.position.y=.79-(riding?.048*(1-air):0)+.017*Math.abs(Math.sin(w));
  a.b.rotation.z=(riding?.17:.048)*Math.sin(w*.51);
  a.hh.rotation.y=.126*Math.sin(w*.31);a.hh.rotation.x=.06*Math.sin(w*.67);
  a.arms[0].rotation.x=riding?-.64-.18*air:-.26+.18*Math.sin(w*.47);
  a.arms[1].rotation.x=riding?-.58:i===0?-.61+.25*Math.sin(w*.39):i===2?-.63:-.30+.24*Math.cos(w);
  if(d.prop)d.prop.visible=i!==2&&!riding;
  for(const l of a.legs)l.rotation.x=riding?-.145*air:.05*Math.sin(w*.63);
  a.mouth.scale.y=.008+.021*Math.max(0,Math.sin(t*.027+i))*((age>words[i]&&age<words[i]+2.9)?1:.28);
 }
 for(const sp of cimiSmoke36)sp.visible=false;
 }

function chatEliska83(t,play=true){
 const a=eliskaNpc.r,b=trio36[2].a.r,d=Math.min(dist55(a),dist55(b));
 if(d>5.0){eliskaChatReady=true;eliskaChatStage=0;}
 if(!game16||orbit||!menu16.hidden||isChosen40(eliskaNpc)||isChosen40(trio36[2].a)||act21||drink27||rScene28||brawl21)return;
 if(eliskaChatStage===1&&t-eliskaChatLast>3000&&d<3.5&&!busyV70(t)){
  eliskaChatStage=2;scoped55(b,()=>sayCZ77('Esto','Hej Eli, já teď zrovna vymaloval strop.',t,4.0,play,.96,.91));return;
 }
 if(d<2.8&&eliskaChatReady&&t-eliskaChatLast>26000&&!busyV70(t)){
  eliskaChatReady=false;eliskaChatLast=t;eliskaChatStage=1;scoped55(a,()=>sayCZ77('Eliška','Hej Esto, ukážeš mi dnes tu tvoji kouzelnou fintu?',t,4.9,play,1.02,1.08));
 }
}
for(const [i,d] of trio36.entries())interaction21.push({name:d.name,actor:d.a,type:'trio36',index:i});interaction21.push({name:'Eliška',actor:eliskaNpc,type:'eliska83'});
const spot36=document.createElement('button');spot36.textContent='Šimi · skate';document.getElementById('mapPanel21').append(spot36);
spot36.onclick=()=>{choose('trio36');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V37: Optik's fictional tattoo scene in the courtyard.
const inkHome37={x:-2.33,z:5.82},skinO37=0xb88a71,skinClient37=0xbe9275;
const optik37=person(-1.74,6.12,.04,2,'street',-1.82);
optik37.r.name='Optik';optik37.r.scale.set(1.025,1.055,1.035);
optik37.hh.children[0].material=mat(skinO37);optik37.hh.children[1].visible=false;
ovalLocal(optik37.hh,[.133,.064,.121],[0,.105,-.023],0x29272b);
const peak37=plank(optik37.hh,[.178,.016,.155],[.092,.078,-.075],0x27262b);peak37.rotation.y=.72;
ovalLocal(optik37.hh,[.077,.052,.043],[0,-.076,.082],0x554039);
for(const s of [-1,1]){
 const x=s*.059;
 for(const d of [-1,1]){plank(optik37.hh,[.088,.007,.010],[x,.026+d*.027,.117],0x4d4647);plank(optik37.hh,[.007,.056,.010],[x+d*.041,.026,.117],0x454043);}
 limb(optik37.hh,[s*.101,.037,.120],[s*.125,.039,-.055],.007,0x413b3f);
}
plank(optik37.hh,[.026,.007,.014],[0,.036,.122],0x5c5150);
const opShirt37=0x232326;
optik37.b.children[1].material=mat(opShirt37);optik37.b.children[2].material=mat(opShirt37);
for(const [i,a] of optik37.arms.entries()){
 a.children[0].material=mat(opShirt37);
 for(const o of a.children.slice(1,3))o.material=mat(skinO37);
 const tattoo=inkPatch26(a,i?.012:-.018,-.226,.114,.074,.127,i);tattoo.rotation.x=-.40;
}
for(const a of optik37.legs){a.children[0].material=mat(0x909096);a.children[1].material=mat(0x818087);a.children[2].material=mat(0xd0cdc5);}
const tee37=board('MAFAKA',0,.336,.130,.27,.112,'#242426','#e6e2d7');optik37.b.add(tee37);
for(const s of [-1,1])limb(optik37.b,[s*.047,.505,.108],[0,.382,.143],.0035,0xb7b2a1);
nameplate20('Optik',()=>optik37.r.position,1.93,'#e1ac88',13);
const inkClient37=person(inkHome37.x,inkHome37.z,0,4,'street',Math.PI);
inkClient37.r.name='Zákazník u Optika';inkClient37.b.position.set(0,.51,0);inkClient37.b.rotation.x=.12;
inkClient37.b.children[1].visible=false;inkClient37.b.children[2].visible=false;
ovalLocal(inkClient37.b,[.238,.285,.147],[0,.248,0],skinClient37);
for(const s of [-1,1]){
 ovalLocal(inkClient37.b,[.13,.14,.106],[s*.105,.345,.051],skinClient37);
 const l=ovalLocal(inkClient37.b,[.112,.168,.061],[s*.072,.246,-.106],0xb58a70);l.rotation.z=s*.16;
 const a=inkClient37.arms[s===-1?0:1];a.position.x=s*.219;
 for(const m of a.children)m.material=mat(skinClient37);
 a.rotation.set(-.65,0,s*.14);
 for(const x of [s*.106]){
  limb(inkClient37.r,[x,.445,.012],[x*.99,.418,.278],.089,0x44434a);
  limb(inkClient37.r,[x*.99,.418,.278],[x*1.04,.10,.291],.070,0x41434a);
  ovalLocal(inkClient37.r,[.087,.064,.117],[x*.99,.060,.353],0x303138);
 }
}
for(const a of inkClient37.legs)a.visible=false;
const optikShiftScene73=scene.children.length,optikShiftSolids73=solids.length;
box(inkHome37.x-2.60,.394,inkHome37.z-2.10,.55,.09,.55,0x5b4535);
for(const s of [-1,1])for(const z of [-1,1])box(inkHome37.x-2.60+s*.226,.18,inkHome37.z-2.10+z*.226,.058,.36,.058,0x444142);
box(-3.73,.773,3.54,.81,.072,.63,0x745a48,true);
for(const s of [-1,1])for(const z of [-1,1])box(-3.73+s*.34,.383,3.54+z*.25,.052,.75,.054,0x4b4a4b);
box(-3.78,.818,3.53,.39,.029,.28,0x9aa3a3);
for(const [i,x] of [-3.96,-3.84,-3.72].entries())box(x,.845,3.49,.077,.05,.077,[0x342c34,0x5c3c6b,0x52938c][i]);
tube([-3.44,.81,3.78],[-3.44,1.28,3.78],.021,0x535756);
tube([-3.44,1.28,3.78],[-3.72,1.46,3.80],.022,0x505150);
const deskGlow37=new T.MeshStandardMaterial({color:0xf7deab,emissive:0xffe6b9,emissiveIntensity:1.55});
mesh(new T.ConeGeometry(.123,.14,16,1,true),0x554739,-3.76,1.44,3.80,false);
mesh(new T.SphereGeometry(.047,12,8),deskGlow37,-3.76,1.415,3.80,false);
for(const o of scene.children.slice(optikShiftScene73)){o.position.x+=2.60;o.position.z+=2.10;}for(const q of solids.slice(optikShiftSolids73)){q[0]+=2.60;q[1]+=2.60;q[2]+=2.10;q[3]+=2.10;}
const motor37=new T.Group();scene.add(motor37);motor37.name='Herní tetovací strojek';
limb(motor37,[0,0,0],[0,.13,0],.024,0x302a31);
ovalLocal(motor37,[.017,.020,.017],[0,.008,0],0x9da2a0);
plank(motor37,[.066,.054,.041],[.016,.098,0],0x5d565e);
plank(motor37,[.053,.052,.044],[.011,.141,0],0x312a33);
const inkCanvas37=document.createElement('canvas');inkCanvas37.width=256;inkCanvas37.height=256;
const ctxInk37=inkCanvas37.getContext('2d'),inkTex37=new T.CanvasTexture(inkCanvas37);inkTex37.colorSpace=T.SRGBColorSpace;
const inkArt37=new T.Mesh(new T.PlaneGeometry(.272,.270),new T.MeshStandardMaterial({map:inkTex37,transparent:true,roughness:.89,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
inkArt37.position.set(0,.313,-.173);inkArt37.rotation.y=Math.PI;inkClient37.b.add(inkArt37);
const points37=[];
for(const s of [-1,1]){
 for(let i=0;i<38;i++){const t=i/37,a=2*Math.PI*t;points37.push([128+s*(53+54*Math.cos(a)),109+36*Math.sin(a)-18*Math.cos(a),i===0]);}
 for(let i=0;i<34;i++){const t=i/33,a=2*Math.PI*t;points37.push([128+s*(43+41*Math.cos(a)),159+27*Math.sin(a)+8*Math.cos(a),i===0]);}
}
for(let i=0;i<29;i++){const a=i/28*2*Math.PI;points37.push([128+25*Math.cos(a),127+25*Math.sin(a),i===0]);}
for(let i=0;i<17;i++){const a=.15+i/16*(Math.PI-.30);points37.push([128+13*Math.cos(a),129+10*Math.sin(a),i===0]);}
function paintInk37(n){
 const c=ctxInk37;c.clearRect(0,0,256,256);c.strokeStyle='#403048';c.lineWidth=7;c.lineCap='round';c.lineJoin='round';c.beginPath();
 for(let i=0;i<n;i++){const [x,y,jump]=points37[i];if(jump)c.moveTo(x,y);else c.lineTo(x,y);}
 c.stroke();if(n>points37.length-19){c.fillStyle='#403048';for(const x of [119,137]){c.beginPath();c.arc(x,121,3.9,0,Math.PI*2);c.fill();}}
 inkTex37.needsUpdate=true;
}
let work37=-80000,ready37=true,said37=false,inkCount37=-1,osc37=null,gain37=null;
const voice37=document.getElementById('optikVoice37'),line37='Jo, kámo, hustá kérka! Já jsem Optik. Mafaka, tetuj, píčo. Kde mám Karota?';
function optikSpeak37(t=performance.now(),play=true,again=false){
 if(isChosen40(optik37)||!optik37.r.visible||said37&&!again||play&&busyV70(t))return false;if(frame55&&!announce55(optik37.r))return false;said37=true;speakBeer32('Optik',line37,t,6.0);
 if(play){voice37.currentTime=0;voice37.volume=.86;voice37.play().catch(()=>rastaSpeak(line37,.97,.94));}
 return true;
}
function motorSound37(distance,on){
 if(!audio||audio.state!=='running')return;
 if(!osc37){osc37=audio.createOscillator();gain37=audio.createGain();const filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=680;osc37.type='sawtooth';osc37.frequency.value=119;gain37.gain.value=0;osc37.connect(filter).connect(gain37).connect(audio.destination);osc37.start();}
 gain37.gain.setTargetAtTime(on?.041/(1+(distance*.64)**2):0,audio.currentTime,.065);
}
function optikTick37(t,play=true){if(isChosen40(optik37))return;
 const d=Math.hypot(camera.position.x-inkHome37.x,camera.position.z-inkHome37.z);
 if(d>5.7)ready37=true;
 if(eligible55(optik37.r,t)&&d<3.90&&ready37&&t-work37>18500&&game16&&!orbit&&menu16.hidden&&!act21&&!rScene28&&!drink27&&!brawl21){
  work37=t;said37=false;ready37=false;
 }
 const age=(t-work37)/1000,on=age>=0&&age<5.35&&d<10&&!orbit,n=work37<0?0:on?Math.max(1,Math.floor(Math.min(1,age/5.20)*points37.length)):age>=5.35?points37.length:0;
 if(n!==inkCount37){paintInk37(n);inkCount37=n;}
 const ar=optik37.arms[0];ar.rotation.set(on?-1.07:-.28,on?.11:.0,on?.23:.07);
 optik37.b.rotation.x=on?.26:.05;optik37.b.rotation.z=on?.12:.05*Math.sin(t*.0031);
 optik37.hh.rotation.x=on?.23:Math.sin(t*.0036)*.07;
 optik37.mouth.scale.y=.008+(said37&&age<10.5?.020*Math.abs(Math.sin(t*.024)):.004);
 inkClient37.hh.rotation.x=.06*Math.sin(t*.0039);inkClient37.hh.rotation.y=.074*Math.sin(t*.0028);
 if(on){
  const [x,y]=points37[Math.max(0,n-1)];inkArt37.updateWorldMatrix(true,false);
  motor37.position.copy(inkArt37.localToWorld(new T.Vector3((x/256-.5)*.272,(.5-y/256)*.270,.022)));
  motor37.rotation.set(.65,.2,-.33+.045*Math.sin(t*.090));
 }else{ar.updateWorldMatrix(true,false);motor37.position.copy(ar.localToWorld(new T.Vector3(0,-.294,.169)));motor37.rotation.set(.33,.2,-.54);}
 motor37.visible=true;
 motorSound37(d,on&&play);
 if(age>=5.35&&d<2.85&&!play)optikSpeak37(t,false);
}
paintInk37(0);interaction21.push({name:'Optik',actor:optik37,type:'optik37'});
const spot37=document.createElement('button');spot37.textContent='Optik a tetovací stolek';document.getElementById('mapPanel21').append(spot37);
spot37.onclick=()=>{choose('optik37');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V38: Zed, a fictional visitor based on the outfit reference.
const zed38=person(-6.34,1.56,.04,2,'street',.31);zed38.r.name='Zed';zed38.r.scale.set(1.09,1.08,1.08);
const zSkin38=0xc0957e,zWhite38=0xe8e5db,zOff38=0xd6d2c9;
zed38.hh.children[0].material=mat(zSkin38);zed38.hh.children[1].visible=false;
ovalLocal(zed38.hh,[.083,.054,.042],[0,-.076,.084],0x72594d);
for(const s of [-1,1]){
 const cheek=ovalLocal(zed38.hh,[.055,.052,.025],[s*.054,-.057,.075],0x806454);cheek.rotation.z=s*.27;
 ovalLocal(zed38.hh,[.017,.031,.018],[s*.119,-.011,-.014],zSkin38);
 ovalLocal(zed38.hh,[.034,.009,.017],[s*.031,-.047,.113],0x735446);
 for(let i=0;i<8;i++){const x=s*(.036+i*.009),y=-.089+.006*i;ovalLocal(zed38.hh,[.0029,.003,.003],[x,y,.123-i*.004],0x5c4a44).castShadow=false;}
}
ovalLocal(zed38.hh,[.024,.045,.022],[0,-.020,.115],zSkin38);
const glasses38=new T.Group();zed38.hh.add(glasses38);glasses38.position.y=-.002;
const lens38=0x38211e,rim38=0x613a31;
for(const s of [-1,1]){
 const pane=facet33(glasses38,s*.058,.020,.120,.095,.049,.016,.009,lens38);pane.rotation.z=s*.036;
 for(const d of [-1,1])plank(glasses38,[.101,.006,.014],[s*.058,.020+d*.026,.126],rim38).rotation.z=s*.036;
 limb(glasses38,[s*.105,.036,.124],[s*.135,.031,-.059],.008,rim38);
 plank(glasses38,[.012,.045,.014],[s*.106,.019,.125],rim38);
}
plank(glasses38,[.025,.010,.015],[0,.043,.125],rim38);
const scalp38=inkPatch26(zed38.hh,0,.020,-.112,.113,.123,1);scalp38.rotation.y=Math.PI;
for(const s of [-1,1]){
 const side=inkPatch26(zed38.hh,s*.121,.043,-.021,.067,.088,1);side.rotation.y=s*Math.PI/2;
}
zed38.b.children[1].visible=false;zed38.b.children[2].visible=false;
ovalLocal(zed38.b,[.217,.264,.129],[0,.257,-.002],zWhite38);
const chest38=inkPatch26(zed38.b,0,.391,.162,.151,.185,1);chest38.visible=false;
const sleeveTat38=[];
for(const [i,a] of zed38.arms.entries()){
 a.children[0].material=mat(zWhite38);a.children[1].material=mat(zSkin38);a.children[2].material=mat(zSkin38);
 const s=i?1:-1;const t=inkPatch26(a,s*.013,-.225,.129,.072,.149,i);t.rotation.x=-.44;sleeveTat38.push(t);
 const t2=inkPatch26(a,s*.036,-.236,.058,.053,.127,1-i);t2.rotation.y=s*1.10;t2.rotation.x=-.22;sleeveTat38.push(t2);
}
const slides38=[];
for(const [i,a] of zed38.legs.entries()){
 const s=i?1:-1;
 a.children[0].material=mat(0x50534f);a.children[1].material=mat(zSkin38);a.children[2].visible=false;
 ovalLocal(a,[.079,.035,.126],[s*.01,-.738,.073],zSkin38);
 const sole=facet33(a,s*.01,-.763,.071,.153,.022,.236,.009,0x403c3d);
 const strap=plank(a,[.152,.034,.085],[s*.01,-.718,.077],0x69625d);strap.rotation.x=-.14;slides38.push(sole,strap);
}
nameplate20('Zed',()=>zed38.r.position,1.99,'#d7bd9e',13);
const zedAudio38=document.getElementById('zedVoice38'),zedLine38='Zdar, kémo! Co děláš? Půjdeme k Optikovi na kérku? Pojď, vole. Jinak jsem si koupil nový auto!';
let zedLast38=-90000,zedReady38=true;
function sayZed38(t=performance.now(),play=true){
 if(t-zedLast38<4800)return false;zedLast38=t;zedReady38=false;
 const len=Number.isFinite(zedAudio38.duration)?zedAudio38.duration:6.3;
 speakBeer32('Zed',zedLine38,t,len+.35);
 if(play){zedAudio38.currentTime=0;zedAudio38.volume=.88;zedAudio38.play().catch(()=>rastaSpeak(zedLine38,.98,.90));}
 return true;
}
function zedTick38(t,play=true){if(isChosen40(zed38))return;
 if(brawl21&&(brawl21.n===zed38||brawl21.p===zed38))return;
 const dist=Math.hypot(camera.position.x-zed38.r.position.x,camera.position.z-zed38.r.position.z);
 if(dist>4.0)zedReady38=true;
 if(eligible55(zed38.r,t)&&dist<2.78&&zedReady38&&t-zedLast38>16000&&t>=localUntil21&&game16&&!orbit&&menu16.hidden&&!act21&&!drink27&&!rScene28&&!brawl21)sayZed38(t,play);
 const age=(t-zedLast38)/1000,w=t*.0033,is=age>=0&&age<6.4,adj=age>.1&&age<.89?Math.sin((age-.1)/.79*Math.PI):0;
 if(is){const a=Math.atan2(camera.position.x-zed38.r.position.x,camera.position.z-zed38.r.position.z);zed38.r.rotation.y+=Math.atan2(Math.sin(a-zed38.r.rotation.y),Math.cos(a-zed38.r.rotation.y))*.17;}
 zed38.b.rotation.z=.044*Math.sin(w);zed38.hh.rotation.y=.118*Math.sin(w*.75);zed38.hh.rotation.x=.066*Math.cos(w);
 zed38.arms[0].rotation.x=-.26-adj*1.4-(is?.17*Math.sin(w*2.9):0);
 zed38.arms[1].rotation.x=-.31-adj*1.35-(is?.27*Math.cos(w*2.1):0);
 glasses38.position.y=-.002-adj*.014;
 zed38.mouth.scale.y=.008+(is?.018:0)*Math.max(0,Math.sin(t*.028));
}
interaction21.push({name:'Zed',actor:zed38,type:'zed38'});
const spot38=document.createElement('button');spot38.textContent='Zed u Optika';document.getElementById('mapPanel21').append(spot38);
spot38.onclick=()=>{choose('zed38');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V39: El Niño, a stylized guest MC with an original game voice.
const nino39=person(28.57,-6.61,.043,2,'street',-.96);nino39.r.name='El Niño';nino39.r.scale.set(1.23,1.005,1.20);
const tone39=0xb78467,pink39=0xdd518a,navy39=0x232533;
nino39.hh.children[0].material=mat(tone39);nino39.hh.children[1].visible=false;
ovalLocal(nino39.hh,[.123,.046,.109],[0,.099,-.016],0x72594d);
ovalLocal(nino39.hh,[.110,.045,.086],[-.006,.128,-.012],0x342e2d).rotation.z=.145;
for(let i=0;i<14;i++){const x=(i-6.5)*.014;lock31(nino39.hh,[[x+.022,.148,-.045],[x,.152,.017],[x-.018,.121,.070]],.0078,[0x302a2b,0x423633,0x50403a][i%3]);}
for(const s of [-1,1]){
 const q=facet33(nino39.hh,s*.059,.025,.113,.101,.049,.021,.015,0x22232c);q.rotation.z=s*.07;
 plank(nino39.hh,[.035,.006,.018],[s*.060,.036,.129],0x454451).rotation.z=s*.06;
 limb(nino39.hh,[s*.101,.037,.119],[s*.127,.033,-.050],.008,0x232329);
 ovalLocal(nino39.hh,[.015,.026,.016],[s*.116,-.014,-.006],tone39);
 ovalLocal(nino39.hh,[.029,.008,.016],[s*.032,-.049,.111],0x6a483d).rotation.z=s*.17;
}
plank(nino39.hh,[.026,.009,.014],[0,.047,.122],0x232329);
ovalLocal(nino39.hh,[.022,.032,.024],[0,-.013,.111],tone39);
ovalLocal(nino39.hh,[.050,.024,.021],[0,-.090,.090],0x715249);
const backInk39=inkPatch26(nino39.hh,0,.014,-.112,.132,.135,1);backInk39.rotation.y=Math.PI;
const faceInk39=inkPatch26(nino39.hh,-.089,.061,.084,.033,.031,0);faceInk39.rotation.y=-.49;
ovalLocal(nino39.b,[.075,.079,.077],[0,.545,.020],tone39);
const neckInk39=inkPatch26(nino39.b,0,.537,.098,.104,.083,1);
nino39.b.children[1].material=mat(pink39);nino39.b.children[1].scale.set(.200,.281,.146);nino39.b.children[2].material=mat(pink39);
const cat39=document.createElement('canvas');cat39.width=384;cat39.height=384;const cx=cat39.getContext('2d');
for(const s of [-1,1]){
 cx.save();cx.translate(192+s*92,127);cx.scale(s,1);cx.fillStyle='#35323d';cx.beginPath();cx.moveTo(-44,-57);cx.lineTo(-64,-94);cx.lineTo(-17,-72);cx.lineTo(42,-67);cx.lineTo(56,-93);cx.lineTo(70,-38);cx.lineTo(59,25);cx.lineTo(23,51);cx.lineTo(-38,48);cx.lineTo(-72,10);cx.closePath();cx.fill();
 cx.fillStyle='#c89c53';cx.beginPath();cx.ellipse(-31,-22,13,9,.23,0,Math.PI*2);cx.fill();cx.fillStyle='#171822';cx.fillRect(-32,-29,5,14);
 cx.fillStyle='#b84850';cx.beginPath();cx.ellipse(-36,29,25,17,.15,0,Math.PI*2);cx.fill();cx.fillStyle='#e8dfd1';cx.beginPath();cx.moveTo(-57,18);cx.lineTo(-44,16);cx.lineTo(-51,33);cx.closePath();cx.fill();
 for(let i=0;i<3;i++){cx.strokeStyle='#c7b9bf';cx.lineWidth=2.3;cx.beginPath();cx.moveTo(-46,3+i*8);cx.lineTo(-78,-10+i*13);cx.stroke();}cx.restore();
}
cx.textAlign='center';cx.font='700 63px Georgia';cx.fillStyle='#4a2935';cx.fillText('GUCCI',192,249);cx.font='900 65px system-ui';cx.strokeStyle='#424b68';cx.lineWidth=9;cx.strokeText('LOVED',192,331);cx.fillStyle='#b7d287';cx.fillText('LOVED',192,331);
const tex39=new T.CanvasTexture(cat39);tex39.colorSpace=T.SRGBColorSpace;
const shirtArt39=new T.Mesh(new T.PlaneGeometry(.325,.329),new T.MeshStandardMaterial({map:tex39,transparent:true,roughness:.83,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));shirtArt39.position.set(0,.29,.151);nino39.b.add(shirtArt39);
for(const [i,a] of nino39.arms.entries()){
 a.children[0].material=mat(navy39);
 for(const m of a.children.slice(1,3))m.material=mat(tone39);
 const q=inkPatch26(a,i?.012:-.018,-.226,.115,.068,.140,i);q.rotation.x=-.40;
}
const shins39=[];
for(const [i,a] of nino39.legs.entries()){
 const s=i?1:-1;a.children[0].material=mat(0x736c5c);a.children[1].material=mat(tone39);a.children[2].material=mat(0xdfdfda);
 for(let j=0;j<4;j++)ovalLocal(a,[.039,.039,.037],[s*.026,-.058-j*.063,.056],[0x45443a,0x82755b,0x5c5b50][(j+i)%3]);
 const q=inkPatch26(a,s*.013,-.492,.071,.085,.224,i);shins39.push(q);
 const shoe=plank(a,[.137,.029,.217],[0,-.751,.068],0xe8e5db);shoe.rotation.x=-.062;
 for(let j=0;j<3;j++)plank(a,[.059,.009,.010],[0,-.687,.036+j*.023],0x494958);
}
const mic39=new T.Group();nino39.arms[0].add(mic39);mic39.position.set(-.008,-.287,.193);
limb(mic39,[0,0,0],[0,.164,0],.024,0x333139);ovalLocal(mic39,[.032,.042,.034],[0,.164,.003],0xaca9a3);
nameplate20('El Niño',()=>nino39.r.position,1.90,'#e7a5cd',16);
const ninoAudio39=document.getElementById('ninoVoice39');
const bars39='Život je krátký, na krku oprátky. Už dávno neslavím svátky. Co? Samý zvratky!';
let ninoLast39=-80000,ninoNear39=false;
function ninoSpeak39(t=performance.now(),play=true){
 if(t-ninoLast39<4200)return false;ninoLast39=t;ninoNear39=true;
 const dur=Number.isFinite(ninoAudio39.duration)?ninoAudio39.duration:6.1;
 speakBeer32('El Niño',bars39,t,dur+.30);
 if(play){ninoAudio39.currentTime=0;ninoAudio39.volume=.92;ninoAudio39.play().catch(()=>rastaSpeak(bars39,.92,.72));}
 return true;
}
function ninoTick39(t,play=true){if(isChosen40(nino39))return;
 if(brawl21&&(brawl21.n===nino39||brawl21.p===nino39))return;
 const dist=Math.hypot(camera.position.x-nino39.r.position.x,camera.position.z-nino39.r.position.z);
 if(dist>4.5)ninoNear39=false;
 if(eligible55(nino39.r,t)&&dist<3.12&&!ninoNear39&&t-ninoLast39>19000&&t>=localUntil21&&game16&&!orbit&&menu16.hidden&&!act21&&!drink27&&!rScene28&&!brawl21)ninoSpeak39(t,play);
 const a=(t-ninoLast39)/1000,on=a>=0&&a<6.7,w=t*.0092;
 if(on)mcClip20.volume*=.47;
 nino39.b.position.y=.79+.045*Math.abs(Math.sin(w));nino39.b.rotation.z=.078*Math.sin(w*.56);
 nino39.hh.rotation.y=.148*Math.sin(w*.48);nino39.hh.rotation.x=.101*Math.sin(w);
 nino39.arms[0].rotation.x=on?-1.26+.13*Math.cos(w):-.56+.12*Math.sin(w*.82);
 nino39.arms[1].rotation.x=on?-.62+.48*Math.sin(w*.74):-.29+.19*Math.sin(w*.73);
 nino39.mouth.scale.y=.009+(on?.024:.008)*Math.max(0,Math.sin(t*.023));
 if(on){const q=Math.atan2(camera.position.x-nino39.r.position.x,camera.position.z-nino39.r.position.z);
 nino39.r.rotation.y+=Math.atan2(Math.sin(q-nino39.r.rotation.y),Math.cos(q-nino39.r.rotation.y))*.11;}
}
interaction21.push({name:'El Niño',actor:nino39,type:'nino39'});
const spot39=document.createElement('button');spot39.textContent='El Niño u stage';document.getElementById('mapPanel21').append(spot39);
spot39.onclick=()=>{choose('nino39');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V40: named NPCs can be played; exactly one instance of a selected character is enabled.
const special40=[
 ['MC Scissal','Rapper u hlavní stage',mc12,mcClip20],
 ['Sabit','U baru',sub20,null],
 ['Tafrob','U stage',taf24,tafAudio24],
 ['MC Pluto','Reggae na dvoře',pl25,plClip25],
 ['Mája','Výčepní',bartenders32[0],windowMaya32],
 ['Májina mladší ségra','Výčepní',bartenders32[1],windowSister32],
 ['Hranatej Dan','Hlouček u stolů',dan33,danVoice33],
 ['Paní Čelka','Hlouček u stolů',celka34,celkaAudio34],
 ['Martens','Workouter, BMW',martens35,audio35],
 ['Šimi','Skejťák, kickflip',trio36[0].a,audioEls36[0]],
 ['Andre a Brada','Dva třímetroví bráchové',trio36[1].a,audioEls36[1]],
 ['Esto','Skejťák · červená kšiltovka',trio36[2].a,audioEls36[2]],
 ['Eliška','Bílé sportovní tílko · růžové kraťasy',eliskaNpc,null],
 ['Optik','Tatér',optik37,voice37],
 ['Zed','U tetovacího stolku',zed38,zedAudio38],
 ['El Niño','Rapper v růžovém triku',nino39,ninoAudio39],
 ['Návštěvník','Vysoký týpek v černé bundě',walker23,null]
].map(([name,label,actor,audio])=>({name,label,actor,audio}));
let masked40=null;
const specialStart40=playerChoices.length;
const desc40=document.createElement('div');desc40.textContent='Speciální postavy z klubu';
desc40.style.cssText='grid-column:1/-1;color:#e4cba3;font-weight:750;margin:10px 0 2px';cards16.append(desc40);
for(const [i,s] of special40.entries()){
 playerChoices.push([s.name,s.label,i,'street']);
 const b=document.createElement('button');const name=document.createElement('b'),small=document.createElement('small');name.textContent=s.name;small.textContent=s.label;
 b.append(name,document.createElement('br'),small);b.onclick=()=>pick16(specialStart40+i);cards16.append(b);
}
cards16.style.maxHeight='min(56vh,480px)';cards16.style.overflowY='auto';cards16.style.overscrollBehavior='contain';
function selected40(){return game16&&playerIndex>=specialStart40?special40[playerIndex-specialStart40]??null:null;}
function isChosen40(a){return !!a&&selected40()?.actor===a;}
function unmask40(){
 if(masked40){masked40.actor.r.visible=true;masked40=null;}
}
function applyCast40(){if(frozen60&&orbit){unmask40();return;}
 const pick=selected40();
 if(masked40&&masked40!==pick)unmask40();
 if(!pick)return;
 if(masked40!==pick){
  masked40=pick;
  if(pick.audio&&pick.audio!==mcClip20){ignoreVoice48(pick.audio);pick.audio.pause();pick.audio.currentTime=0;}
  if(localSource21===pick.name){talk21.hidden=true;localUntil21=0;}
 }
 pick.actor.r.visible=false;
 for(const tag of tagSet20)if(tag.label===pick.name)tag.sprite.visible=false;
 if(pick.actor===mc12){rapText.hidden=true;mcClip20.volume=0;}
 if(pick.actor===optik37){motor37.visible=false;motorSound37(99,false);}
 const sk=trio36.find(s=>s.a===pick.actor);if(sk){sk.board.visible=false;if(pick.actor===trio36[0].a)for(const p of cimiSmoke36)p.visible=false;}
}
function cloneSpecial40(i){
 const s=special40[i-specialStart40],a=s.actor,root=a.r.clone(true);
 const originals=[],copies=[];
 a.r.traverse(o=>originals.push(o));root.traverse(o=>{copies.push(o);if(o.isMesh&&o.geometry)o.geometry=o.geometry.clone();});
 const counterpart=o=>copies[originals.indexOf(o)];
 const b=counterpart(a.b),hh=counterpart(a.hh),arms=a.arms.map(counterpart),legs=a.legs.map(counterpart);
 root.position.set(0,0,0);root.rotation.set(0,0,0);root.visible=true;root.name='Hráč · '+s.name;
 b.position.set(0,.79,0);b.rotation.set(0,0,0);hh.rotation.set(0,0,0);
 for(const arm of arms)arm.rotation.set(-.21,0,0);
 for(const leg of legs)leg.rotation.set(0,0,0);if(s.name==='DJ Rubenz'){root.children.filter(o=>o.userData.rubSeated71).forEach(o=>o.visible=false);legs.forEach(o=>o.visible=true);}
 if(a===trio36[0].a||a===trio36[1].a||a===trio36[2].a){const sk=trio36.find(x=>x.a===a);counterpart(sk.carry).visible=a!==breda79;if(sk.prop)counterpart(sk.prop).visible=a!==esto66;}
 const idealY=counterpart(a.mouth);
 scene.add(root);
 const q={r:root,b,hh,arms,legs,mouth:idealY,kind:'special',specialName:s.name,i};if(a===breda79){q.pair79={r:counterpart(andre79.r),b:counterpart(andre79.b),hh:counterpart(andre79.hh),arms:andre79.arms.map(counterpart),legs:andre79.legs.map(counterpart)};pairPose79(q,q.pair79,0,0,0);}if(a===esto66){q.skate79=counterpart(skateRider79);q.carry79=counterpart(trio36[2].carry);q.cup79=counterpart(estoCup79);}return q;
}

// V41: fictionalized Konstantin and Brněnský výpravčí; both available as avatars.
const roses41=person(-10.0,2.4,.04,4,'street',1.8);
roses41.r.name='Konstantin';roses41.r.scale.set(.98,1.04,.99);
const skinRose41=0xae7e62,coatRose41=0x508078;
roses41.hh.children[0].material=mat(skinRose41);roses41.hh.children[1].visible=false;
ovalLocal(roses41.hh,[.131,.071,.108],[0,.091,-.019],0x29272b);
ovalLocal(roses41.hh,[.107,.046,.078],[-.016,.134,.006],0x232226).rotation.z=.15;
ovalLocal(roses41.hh,[.024,.034,.026],[0,-.013,.115],skinRose41);
for(const s of [-1,1]){
 ovalLocal(roses41.hh,[.018,.027,.014],[s*.121,-.011,-.006],skinRose41);
 const m=ovalLocal(roses41.hh,[.046,.012,.021],[s*.038,-.045,.108],0x322522);m.rotation.z=s*.22;
}
roses41.b.children[1].material=mat(coatRose41);roses41.b.children[2].material=mat(coatRose41);
for(const a of roses41.arms){a.children[0].material=mat(coatRose41);a.children[1].material=mat(coatRose41);a.children[2].material=mat(skinRose41);}
const flowers41=new T.Group();roses41.arms[1].add(flowers41);flowers41.position.set(.007,-.235,.196);
const wrapping41=new T.Mesh(new T.ConeGeometry(.166,.365,14,1,true),new T.MeshStandardMaterial({color:0xbdb089,roughness:.93,side:T.DoubleSide}));
wrapping41.position.y=.095;wrapping41.rotation.z=Math.PI;flowers41.add(wrapping41);
const roseHeads41=[];
function rose41(g,x,z,h,j){
 rod29(g,[x*.26,-.075,z*.26],[x,h,z],.007,0x59744b);
 for(const s of [-1,1]){const m=ovalLocal(g,[.034,.009,.021],[x*.68+s*.021,h*.59+s*.043,z*.65],s<0?0x4c7243:0x68884a);m.rotation.z=s*.64;m.castShadow=false;}
 const h41=new T.Group();h41.position.set(x,h,z);g.add(h41);
 const rr=[0xb92140,0xc33058,0x9e233d,0xc44865][j%4];
 for(let k=0;k<5;k++){
  const a=k*Math.PI*2/5+j*1.6;
  const m=ovalLocal(h41,[.028,.028,.016],[Math.cos(a)*.017,Math.sin(k*2)*.005,Math.sin(a)*.017],rr);m.rotation.set(.30*Math.cos(a),a,.44*Math.sin(a));m.castShadow=false;
 }
 ovalLocal(h41,[.026,.035,.025],[0,.011,0],j%4===0?0xe24b71:0xb71e45).castShadow=false;
 return h41;
}
for(let j=0;j<20;j++){const a=j*2.39996,r=.036*Math.sqrt(j);roseHeads41.push(rose41(flowers41,r*Math.cos(a),r*Math.sin(a),.265+.098*(1-r/.18)+.035*Math.sin(j*2.2),j));}
const single41=new T.Group();roses41.arms[0].add(single41);single41.position.set(0,-.248,.193);rose41(single41,0,0,.30,4);single41.visible=false;
nameplate20('Konstantin',()=>roses41.r.position,1.91,'#efafbd',15);
const roseAudio41=document.getElementById('roseVoice41');
const routeStops41=[[-10.25,2.25],[-5.25,.25],[-1.25,1.25],[4.25,1.75],[8.75,2.25],[14.25,-3.25],[21.25,-4.25],[23.25,4.25],[17.25,6.75],[9.25,6.75],[1.75,6.15],[-7.75,6.0]];
const minX41=-12.25,minZ41=-8.25,gW41=76,gD41=34;
function walkRose41(x,z){
 return z<8.65&&!solids.some(([a,b,c,d])=>x>a-.25&&x<b+.25&&z>c-.25&&z<d+.25)&&!seatGroups.some(t=>Math.abs(t.x-x)<1.07&&Math.abs(t.z-z)<.92);
}
const nodes41=Array.from({length:gW41*gD41},(_,i)=>{const x=minX41+(i%gW41)*.5,z=minZ41+Math.floor(i/gW41)*.5;return {x,z,ok:walkRose41(x,z)};});
function closeNode41(a){let best=-1,min=Infinity;for(let i=0;i<nodes41.length;i++){const o=nodes41[i],d=(o.x-a[0])**2+(o.z-a[1])**2;if(o.ok&&d<min){best=i;min=d;}}return best;}
function bfs41(f,g){
 if(f<0||g<0)return [];
 const prev=new Int32Array(nodes41.length);prev.fill(-1);prev[f]=f;const queue=[f];
 for(let j=0;j<queue.length;j++){
  const i=queue[j],x=i%gW41,z=Math.floor(i/gW41);if(i===g)break;
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const X=x+a,Z=z+b,k=Z*gW41+X;
   if(X<0||X>=gW41||Z<0||Z>=gD41||prev[k]>=0||!nodes41[k].ok)continue;
   if(a&&b&&(!nodes41[z*gW41+X].ok||!nodes41[Z*gW41+x].ok))continue;
   prev[k]=i;queue.push(k);
  }
 }
 if(prev[g]<0)return [];
 const pts=[];for(let q=g;q!==f;q=prev[q])pts.push(nodes41[q]);pts.push(nodes41[f]);return pts.reverse();
}
const tour41=[];let total41=0;
for(let i=0;i<routeStops41.length;i++){
 const a=closeNode41(routeStops41[i]),b=closeNode41(routeStops41[(i+1)%routeStops41.length]),leg=bfs41(a,b);
 if(!leg.length)continue;
 for(let j=1;j<leg.length;j++){
  const from=leg[j-1],to=leg[j],dur=Math.hypot(to.x-from.x,to.z-from.z)*.85;
  tour41.push({from,to,start:total41,dur,stop:false});total41+=dur;
 }
 const stop=leg.at(-1),dur=i%2===0?1.6:.8;tour41.push({from:stop,to:stop,start:total41,dur,stop:true});total41+=dur;
}
let roseLast41=-80000,roseNearby41=false,roseWalkTime41=0,rosePrev41=0;
function roseSpeak41(t=performance.now(),play=true){
 if(t-roseLast41<3700)return false;roseLast41=t;roseNearby41=true;
 speakBeer32('Konstantin','Chcete květiny? Krásné růže!',t,3.8);
 if(play){roseAudio41.currentTime=0;roseAudio41.volume=.87;roseAudio41.play().catch(()=>rastaSpeak('Chcete květiny? Krásné růže!',.92,1.05));}
 return true;
}
function roseTick41(t,play=true){
 if(isChosen40(roses41)||!tour41.length||brawl21&&(brawl21.n===roses41||brawl21.p===roses41))return;
 const dist=Math.hypot(camera.position.x-roses41.r.position.x,camera.position.z-roses41.r.position.z);
 if(dist>4.5)roseNearby41=false;
 if(eligible55(roses41.r,t)&&dist<2.77&&!roseNearby41&&t-roseLast41>16000&&t>=localUntil21&&game16&&!orbit&&menu16.hidden&&!act21&&!drink27&&!rScene28&&!brawl21)roseSpeak41(t,play);
 const age=(t-roseLast41)/1000,show=age>=0&&age<3.6;
 if(!show)roseWalkTime41=(roseWalkTime41+Math.max(0,Math.min(16,(t-rosePrev41)/1000)))%total41;
 rosePrev41=t;
 const q=tour41.find(e=>roseWalkTime41>=e.start&&roseWalkTime41<e.start+e.dur)||tour41[0],u=(roseWalkTime41-q.start)/q.dur;
 roses41.r.position.set(T.MathUtils.lerp(q.from.x,q.to.x,u),.04,T.MathUtils.lerp(q.from.z,q.to.z,u));
 const dx=show?camera.position.x-roses41.r.position.x:q.to.x-q.from.x,dz=show?camera.position.z-roses41.r.position.z:q.to.z-q.from.z;
 if(dx||dz){const a=Math.atan2(dx,dz);roses41.r.rotation.y+=Math.atan2(Math.sin(a-roses41.r.rotation.y),Math.cos(a-roses41.r.rotation.y))*.18;}
 const moving=!show&&!q.stop,w=t*.0094;
 roses41.b.position.y=.79+(moving?.033:.008)*Math.abs(Math.sin(w));
 roses41.legs[0].rotation.x=moving?.44*Math.sin(w):0;roses41.legs[1].rotation.x=-roses41.legs[0].rotation.x;
 roses41.arms[0].rotation.x=show?-.87:-.30+(moving?.22*Math.sin(w):0);roses41.arms[1].rotation.x=-.96+.06*Math.cos(w);
 flowers41.rotation.x=1.03-.06*Math.cos(w);single41.visible=show;single41.rotation.x=.87;
 roses41.mouth.scale.y=.008+(show?.018:0)*Math.max(0,Math.sin(t*.023));
}
if(tour41.length)roses41.r.position.set(tour41[0].from.x,.04,tour41[0].from.z);
const dispatch41=person(-4.86,10.64,.04,6,'street',.10);dispatch41.r.name='Brněnský výpravčí';dispatch41.r.scale.set(1.06,1.025,1.06);
const railCoat41=0x2d3b49,railRed41=0xb93036;
dispatch41.hh.children[1].visible=false;ovalLocal(dispatch41.hh,[.128,.061,.113],[0,.082,-.022],0x5d5147);
ovalLocal(dispatch41.hh,[.145,.052,.134],[0,.125,-.014],railRed41);
plank(dispatch41.hh,[.176,.016,.105],[0,.099,.113],0x2a292c);
plank(dispatch41.hh,[.028,.021,.014],[0,.132,.115],0xc1aa63);
dispatch41.b.children[1].material=mat(railCoat41);dispatch41.b.children[2].material=mat(railCoat41);
for(const s of [-1,1]){
 const lap=plank(dispatch41.b,[.058,.152,.025],[s*.045,.402,.131],0x435361);lap.rotation.z=s*.26;
 plank(dispatch41.b,[.052,.017,.067],[s*.138,.501,.042],railRed41);
}
for(let i=0;i<5;i++)ovalLocal(dispatch41.b,[.009,.008,.004],[0,.333-i*.051,.133],0xaa975d).castShadow=false;
for(const a of dispatch41.arms){a.children[0].material=mat(railCoat41);a.children[1].material=mat(railCoat41);}
for(const a of dispatch41.legs){a.children[0].material=mat(0x44484e);a.children[1].material=mat(0x3e4348);a.children[2].material=mat(0x272a29);}
const whistle41=new T.Group();dispatch41.arms[0].add(whistle41);whistle41.position.set(0,-.288,.216);
limb(whistle41,[0,0,0],[.014,.055,.006],.011,0xc0c1ba);
plank(whistle41,[.031,.014,.025],[.012,.045,0],0x98a39e);
nameplate20('Brněnský výpravčí',()=>dispatch41.r.position,1.89,'#e1ba86',17);
const trainVoice41=document.getElementById('dispatchVoice41');
let dispatchSince41=-80000,dispatchNear41=false,dispatchLine41=false,whistled41=false;
function triggerDispatch41(t=performance.now()){
 if(t-dispatchSince41<7800)return false;dispatchSince41=t;dispatchNear41=true;dispatchLine41=false;whistled41=false;return true;
}
function dispatchTick41(t,play=true){
 if(isChosen40(dispatch41)||brawl21&&(brawl21.n===dispatch41||brawl21.p===dispatch41))return;
 const dist=Math.hypot(camera.position.x-dispatch41.r.position.x,camera.position.z-dispatch41.r.position.z);
 if(dist>5.85)dispatchNear41=false;
 if(eligible55(dispatch41.r,t)&&dist<4.2&&game16&&!orbit&&menu16.hidden&&!dispatchNear41&&t-dispatchSince41>17000&&t>=localUntil21&&!act21&&!drink27&&!rScene28)triggerDispatch41(t);
 const a=(t-dispatchSince41)/1000;
 const pipe=a>=0&&a<1.53?Math.min(1,a*4.4,(1.53-a)*3):0;
 const signal=a>1.16&&a<5.7?Math.max(0,Math.min(1,(a-1.16)*3,(5.7-a)*2)):0;
 dispatch41.arms[0].rotation.set(-.31-1.22*pipe,-.26*pipe,.46*pipe);
 dispatch41.arms[1].rotation.set(-.22-.49*signal,.07+.22*signal,-2.14*signal+.06*Math.sin(t*.005));
 dispatch41.hh.rotation.y=.27*Math.sin(t*.0016)-.28*signal;dispatch41.hh.rotation.x=.06*Math.cos(t*.0031);
 if(a>.33&&a<1.45&&!whistled41){
  whistled41=true;if(play&&audio&&audio.state==='running'){
   const t1=audio.currentTime+.013;for(let i=0;i<2;i++){tone(i?1940:2260,i?2030:2380,.114,t1+i*.17,.086,'sine');tone(i?2760:2980,i?2870:3090,.095,t1+i*.17,.029,'triangle');}
  }
 }
 if(a>1.48&&a<8.5&&!dispatchLine41&&(!play||!busyV70(t))){
  dispatchLine41=true;const txt='Dnes jede vlak z Brna do Blanska v sedmnáct hodin. A můžete jet!';
  speakBeer32('Brněnský výpravčí',txt,t,5);
  if(play){trainVoice41.currentTime=0;trainVoice41.volume=.98;trainVoice41.play().catch(()=>rastaSpeak(txt,.93,.91));}
 }
}
function addVisitor41(name,label,actor,audio){
 const idx=playerChoices.length;special40.push({name,label,actor,audio});playerChoices.push([name,label,idx,'street']);
 const b=document.createElement('button'),title=document.createElement('b'),small=document.createElement('small');title.textContent=name;small.textContent=label;b.append(title,document.createElement('br'),small);b.onclick=()=>pick16(idx);cards16.append(b);
}
addVisitor41('Konstantin','Prodavač růží',roses41,roseAudio41);
addVisitor41('Brněnský výpravčí','Páté nástupiště',dispatch41,trainVoice41);
interaction21.push({name:'Konstantin',actor:roses41,type:'rose41'},{name:'Brněnský výpravčí',actor:dispatch41,type:'dispatch41'});
for(const [label,key] of [['Konstantin a růže','rose41'],['Brněnský výpravčí','dispatch41']]){
 const b=document.createElement('button');b.textContent=label;document.getElementById('mapPanel21').append(b);
 b.onclick=()=>{choose(key);document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};
}

// V42: first-person WC zone, non-graphic hands-only interaction at the free urinal.
const urinal42={x:12.21,z:-11.89,y:.688};
function firstWC42(x=camera.position.x,z=camera.position.z,y=camera.position.y){
 return !orbit&&y<3.12&&x>=8.19&&x<13.93&&z>-13.51&&z<-9.47;
}
function canUrinal42(){
 return game16&&firstWC42()&&camera.position.x>=11.20&&Math.hypot(camera.position.x-urinal42.x,camera.position.z-urinal42.z)<.94;
}
const hands42=new T.Group();hands42.name='Ruce v první osobě na WC';camera.add(hands42);hands42.visible=false;
const handBits42=[];
for(const s of [-1,1]){
 const g=new T.Group();hands42.add(g);g.position.set(s*.23,-.33,-.43);
 const arm=limb(g,[s*.055,-.112,.158],[0,-.024,.012],.042,0x514b50);arm.castShadow=false;
 const hand=ovalLocal(g,[.043,.028,.064],[0,0,-.026],0xb58a6e);hand.castShadow=false;
 const thumb=ovalLocal(g,[.019,.017,.041],[-s*.032,.002,-.018],0xb58a6e);thumb.castShadow=false;
 handBits42.push({g,arm,hand,thumb,s});
}
const fill42=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xe1c48b,transparent:true,opacity:.55}));fill42.visible=false;fill42.frustumCulled=false;scene.add(fill42);
fill42.geometry.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(13*3),3));
const splash42=new T.Mesh(new T.SphereGeometry(.023,8,7),new T.MeshStandardMaterial({color:0xd9c38b,roughness:.43,transparent:true,opacity:.65}));splash42.visible=false;scene.add(splash42);
const wcHint42=document.createElement('span');wcHint42.id='wcHint42';
wcHint42.style.cssText='position:fixed;left:50%;bottom:21%;transform:translateX(-50%);pointer-events:none;z-index:5;background:#25261fed;border:1px solid #827250;border-radius:8px;padding:8px 13px;color:#f6e8cd';
wcHint42.hidden=true;document.body.append(wcHint42);
let wcDoing42=null,lastWC42=-50000,wcNoise42=null,wcGain42=null,wcAudioContext42=null;
function waterWC42(level){
 if(!audio||audio.state!=='running')return;
 if(wcAudioContext42!==audio){
  const f=audio.createBiquadFilter();f.type='bandpass';f.frequency.value=1520;f.Q.value=.49;
  wcNoise42=audio.createBufferSource();wcNoise42.buffer=noise;wcNoise42.loop=true;wcNoise42.playbackRate.value=.71;
  wcGain42=audio.createGain();wcGain42.gain.value=0;wcNoise42.connect(f).connect(wcGain42).connect(audio.destination);wcNoise42.start();wcAudioContext42=audio;
 }
 wcGain42.gain.setTargetAtTime(level,audio.currentTime,.075);
}
function stopWC42(){
 wcDoing42=null;fill42.visible=false;splash42.visible=false;waterWC42(0);
}
function startWC42(t=performance.now()){
 if(!canUrinal42()||brawl21||drink27||rScene28)return false;
 if(wcDoing42){stopWC42();return true;}
 if(t-lastWC42<800)return true;
 lastWC42=t;wcDoing42={start:t,x:camera.position.x,z:camera.position.z};
 yaw=Math.atan2(camera.position.x-urinal42.x,camera.position.z-urinal42.z);
 pitch=-.39;cameraView();return true;
}
function wcTick42(t,play=true){
 const here=game16&&firstWC42()&&menu16.hidden;
 if(wcDoing42&&(!here||!canUrinal42()||t-wcDoing42.start>=3150||Math.hypot(wcDoing42.x-camera.position.x,wcDoing42.z-camera.position.z)>.22))stopWC42();
 const t0=wcDoing42?.start??-90000,age=(t-t0)/1000,on=!!wcDoing42&&age>.28&&age<2.95;
 wcHint42.hidden=!(here&&canUrinal42());wcHint42.textContent=wcDoing42?'Akce · ukončit':'Akce · použít pisoár';
 hands42.visible=here;fill42.visible=on;splash42.visible=on;
 for(const {g,hand,thumb,s} of handBits42){
  const k=wcDoing42?Math.max(0,Math.min(1,age*3.2,(3.15-age)*4)):0;
  g.position.set(s*(.232-.08*k),-.344+.033*k,-.444-.05*k);
  g.rotation.set(.16*k+.025*Math.sin(t*.004),-s*.19*k,s*(.04+.14*k));
  const color=player16?.arms[0]?.children.find(m=>m.isMesh&&m.material?.color)?.material?.color;
  if(color&&g.children[0].material.color.getHex()!==color.getHex())g.children[0].material=mat(color.getHex());
 }
 if(on){
  const a=fill42.geometry.getAttribute('position'),x=wcDoing42.x-.022,z=wcDoing42.z;
  for(let i=0;i<13;i++){const u=i/12,y=.962+(urinal42.y-.962)*u+.139*Math.sin(Math.PI*u);
   a.setXYZ(i,x+(urinal42.x-x)*u,y,z+(urinal42.z-z)*u+.011*Math.sin(t*.025+i*.9)*Math.sin(Math.PI*u));}
  a.needsUpdate=true;splash42.position.set(urinal42.x,urinal42.y+.018,urinal42.z);splash42.scale.setScalar(.66+.26*Math.sin(t*.037));
 }
 if(play)waterWC42(on?.079:0);
}

// V43: two short adult slapstick scenes and a separate daylight family-yard vignette.
const upchuck43=person(-1.36,5.75,.043,2,'street',.16);
upchuck43.r.name='Opilec u stolu';
const hill43=[[-1.42,5.31,.53,.30],[-1.76,5.70,.29,.19],[-1.24,5.88,.27,.25],[-1.81,5.29,.21,.17],[-1.17,5.38,.26,.23],[-1.58,4.93,.19,.15],[-1.03,4.91,.16,.13],[-2.08,5.51,.18,.13],[-1.70,6.08,.22,.11]];
const matGag43=new T.MeshStandardMaterial({color:0x9b8659,roughness:.36,transparent:true,opacity:.76,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
const blot43=hill43.map(([x,z,a,b],i)=>{
 const mesh43=new T.Mesh(new T.CircleGeometry(1,17),matGag43.clone());mesh43.position.set(x,.081+i*.0006,z);mesh43.rotation.x=-Math.PI/2;mesh43.scale.set(a,b,1);scene.add(mesh43);mesh43.visible=i<4;return {mesh43,a,b};
});
const droplets43=[];
for(let i=0;i<22;i++){
 const m=new T.Mesh(new T.SphereGeometry(.02,7,5),mat([0xa48b62,0x897e53,0xab9b70][i%3]));scene.add(m);m.visible=false;droplets43.push(m);
}
const gagAudio43=document.getElementById('retchVoice43'),fightAudio43=document.getElementById('fightVoice43');
const leadKidAudio43=document.getElementById('kidVoice43'),adultKidAudio43=document.getElementById('adultVoice43');
let gagAt43=-80000,gagNear43=false,gagSound43=false;
function playLocal43(o,gain,play){if(!play)return;o.currentTime=0;o.volume=gain;o.play().catch(()=>{});}
function gagTick43(t,play=true){
 const dist=Math.hypot(camera.position.x+1.36,camera.position.z-5.75);
 if(dist>5.6)gagNear43=false;
 if(dist<3.12&&game16&&!orbit&&menu16.hidden&&t-gagAt43>23000&&!gagNear43&&!act21&&!drink27&&!rScene28&&!brawl21&&t>=localUntil21){
  gagNear43=true;gagAt43=t;gagSound43=false;
 }
 const a=(t-gagAt43)/1000,lean=a>=0&&a<3.30?Math.max(0,Math.min(1,a*3.1,(3.3-a)*3.1)):0;
 upchuck43.r.rotation.y=Math.PI+.10;upchuck43.b.position.y=.79-.32*lean;upchuck43.b.rotation.x=.16+.62*lean+Math.sin(a*20)*lean*.066;upchuck43.hh.rotation.x=.09+.19*lean;
 upchuck43.arms[0].rotation.x=-.26+.40*lean;upchuck43.arms[1].rotation.x=-.29+.44*lean;
 upchuck43.mouth.scale.y=.011+.025*lean*Math.abs(Math.sin(a*21));
 if(a>.24&&a<2.8&&!gagSound43){gagSound43=true;playLocal43(gagAudio43,.70,play);}
 for(const [i,d] of droplets43.entries()){
  const u=a-(.49+Math.floor(i/7)*.53+(i%7)*.025);
  d.visible=u>0&&u<.55;
  if(d.visible){d.position.set(-1.41+u*(Math.sin(i*2.39)*.43),.91+u*(.29+(i%4)*.06)-3.36*u*u,5.43-u*(.62+(i%4)*.12));d.scale.setScalar(.68+(i%4)*.15);}
 }
 for(const [i,b] of blot43.entries()){
  if(a<.50){b.mesh43.visible=i<4;continue;}
  if(a>=.50+i*.175){const q=.78+.22*Math.min(1,(a-.50-i*.175)*1.1);b.mesh43.visible=true;b.mesh43.scale.set(b.a*q,b.b*q,1);}
 }
}
const pairFight43=[person(19.45,6.37,.04,5,'street',Math.PI/2),person(20.64,6.52,.04,0,'street',-Math.PI/2)];
const ring43=new T.Mesh(new T.RingGeometry(.045,.070,11),new T.MeshBasicMaterial({color:0xffe6a1,transparent:true,opacity:.88,side:T.DoubleSide,depthWrite:false}));scene.add(ring43);ring43.visible=false;
let fighterAt43=-80000,fighterVisits43=0,fightNear43=false,fightPlayed43=false,lastImpact43=-1;
function fightTick43(t,play=true){
 const d=Math.hypot(camera.position.x-20.05,camera.position.z-6.46);
 if(d>6.70)fightNear43=false;
 if(d<3.65&&game16&&!orbit&&menu16.hidden&&!fightNear43&&!act21&&!brawl21&&!drink27&&!rScene28&&t>=localUntil21){
  fightNear43=true;fighterVisits43++;
  if(t-fighterAt43>25500&&fighterVisits43%2===1){fighterAt43=t;fightPlayed43=false;lastImpact43=-1;}
 }
 const a=(t-fighterAt43)/1000,live=a>=0&&a<6.2,w=t*.0066;
 const hitNo=Math.floor((a-.72)/.66),u=((a-.72)% .66)/.66,active=a>.72&&a<4.19;
 const burst=active?Math.sin(Math.PI*Math.max(0,Math.min(1,u))):0,side=hitNo%2===0?0:1;
 if(a>.40&&a<5.13&&!fightPlayed43){fightPlayed43=true;playLocal43(fightAudio43,.77,play);}
 for(const [i,f] of pairFight43.entries()){
  const s=i?1:-1,k=active&&i===side?burst:0,back=active&&i!==side?burst:0;
  f.r.position.set((i?20.64:19.45)-s*(.25*k-.15*back),.04,6.43+s*.055);
  f.r.rotation.y=(i?-1:1)*Math.PI/2;f.b.rotation.y=.27*(k-back);
  const c=live&&a>=4.19?Math.sin(Math.PI*Math.min(1,(a-4.19)/2.01)):.0;
  f.r.rotation.z=s*c*.33;
  f.b.position.y=.79-.12*c+.025*Math.abs(Math.sin(w+i));
  f.b.rotation.z=.19*(k-back)+.027*Math.sin(w+i);
  f.arms[0].rotation.set(live?-.99-.70*k:-.28,s*.27,-s*.10);
  f.arms[1].rotation.set(live?-.65-.24*back:-.20,-s*.29,s*.13);
  f.legs[0].rotation.x=active&&hitNo%3===2&&i===side?-.72*k:.09*Math.sin(w+i);
  f.legs[1].rotation.x=active?-.16*k:.05*Math.cos(w);
  f.hh.rotation.x=.14*(back-k);f.mouth.scale.y=.008+(live?.014:0)*Math.abs(Math.sin(t*.031+i));
 }
 ring43.visible=active&&u>.46&&u<.66;
 if(ring43.visible){ring43.position.set(20.06,1.08+Math.sin(hitNo)*.16,6.43);ring43.rotation.y=Math.atan2(camera.position.x-20.06,camera.position.z-6.43);ring43.scale.setScalar(.76+u*1.1);if(hitNo!==lastImpact43){lastImpact43=hitNo;if(play&&audio&&audio.state==='running')hit(audio.currentTime+.012,520,.08,.20);}}
}
const kids43=[person(-11.0,1.30,.04,1,'street',1.8),person(-10.2,1.22,.04,3,'street',1.8),person(-9.8,1.48,.04,6,'street',1.8)];
const chaperone43=person(-12.72,2.50,.04,0,'street',1.11);
for(const [i,c] of kids43.entries()){
 const s=[.73,.69,.76][i];c.r.scale.set(s*.95,s,s*.95);c.hh.scale.set(1.09,1.12,1.08);
 c.b.children[1].material=mat([0x886cae,0x62a698,0xebbb61][i]);c.b.children[2].material=c.b.children[1].material;
 for(const a of c.arms)a.children[0].material=c.b.children[1].material;
}
let kidsAt43=-80000,kidsSpoke43=-1,kidsNear43=false;
const linesKids43=['Ej, strejdo, dáte mi cigaretu? Nebo napít piva, prosím? Já už můžu, mně už je osm let!','Ne, borci. Pivo ani cigarety. Dáme vám radši limonádu.'];
function kidsTick43(t,play=true){
 const d=Math.hypot(camera.position.x+10.98,camera.position.z-1.85);
 if(d>5.7)kidsNear43=false;
 if(eligible55(selectGroup55(kids43),t)&&d<3.65&&game16&&!orbit&&menu16.hidden&&!kidsNear43&&t-kidsAt43>23000&&t>=localUntil21&&!act21&&!drink27&&!brawl21&&!rScene28){
  kidsAt43=t;kidsSpoke43=-1;kidsNear43=true;
 }
 const a=(t-kidsAt43)/1000;
 const len=Number.isFinite(leadKidAudio43.duration)?leadKidAudio43.duration:5.7;
 const waiting=a>=.65&&a<len+3.8;
 for(const [i,c] of kids43.entries()){
  const q=t*.00058+i*.44,w=t*.015+i*.91,s=waiting?.12:1;
  c.r.position.set(waiting?-11.40+i*.59:-10.98+Math.sin(q)*1.58+i*.14,.042,waiting?1.72+(i%2)*.24:1.55+Math.cos(q)*.72);
  c.r.rotation.y=waiting?-1.35:Math.atan2(Math.cos(q)*1.58,-Math.sin(q)*.72);
  c.b.position.y=.79+.079*Math.abs(Math.sin(w))*s;c.b.rotation.z=.11*Math.sin(w*.51)*s;
  c.legs[0].rotation.x=.74*Math.sin(w)*s;c.legs[1].rotation.x=-c.legs[0].rotation.x;
  c.arms[0].rotation.x=-.28-.49*Math.sin(w)*s;c.arms[1].rotation.x=-.34+.49*Math.sin(w)*s;
  c.hh.rotation.y=.14*Math.sin(w*.38);
 }
 const b=kidsSpoke43===1&&waiting;
 chaperone43.arms[1].rotation.x=b?-.61+.25*Math.sin(t*.009):- .23;
 if(a>=.75&&a<2&&kidsSpoke43<0){kidsSpoke43=0;speakBeer32('Dítě',linesKids43[0],t,len+.3);playLocal43(leadKidAudio43,.76,play);}
 if(a>=len+1.02&&a<len+3.3&&kidsSpoke43===0){kidsSpoke43=1;speakBeer32('Dospělý',linesKids43[1],t,4.5);playLocal43(adultKidAudio43,.83,play);}
}
for(const [label,key] of [['Opilec u stolu','gag43'],['Karate u stolů','fight43'],['Děti na dvoře','kids43']]){
 const b=document.createElement('button');b.textContent=label;document.getElementById('mapPanel21').append(b);
 b.onclick=()=>{choose(key);document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};
}

// V44: varied concrete, cracked edges, weathered props and two localized fires.
const r44=(()=>{let i=41285;return()=>((i=(Math.imul(i,1664525)+1013904223)|0)>>>0)/4294967296;})();
function texture44(kind){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d'),im=g.createImageData(512,512);
 const wrap=(v)=>((v%8)+8)%8,coarse=Array.from({length:64},()=>r44());
 const grid=(x,y,n)=>{
  const X=x/512*n,Y=y/512*n,i=Math.floor(X),j=Math.floor(Y),u=X-i,v=Y-j;
  const a=u*u*(3-2*u),b=v*v*(3-2*v),f=(x,z)=>coarse[wrap(x)+8*wrap(z)];
  return (f(i,j)*(1-a)+f(i+1,j)*a)*(1-b)+(f(i,j+1)*(1-a)+f(i+1,j+1)*a)*b;
 };
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
  const i=4*(y*512+x),v=(r44()-.5);
  let z=kind==='concrete'?156+34*(grid(x,y,8)-.5)+15*(grid(y,x,16)-.5)+v*19:kind==='wood'?204+9*Math.sin(y*.16+10*grid(x,y/12,8))+v*21:kind==='cloth'?222+10*Math.sin(x*1.52)*Math.sin(y*1.56)+v*15:kind==='metal'?198+31*(grid(x,y,8)-.5)+v*26:208+20*(grid(x,y,8)-.5)+v*22;
  if(kind==='concrete'&&r44()<.055)z-=24*r44();
  im.data[i]=z+(kind==='concrete'?3:1);im.data[i+1]=z;im.data[i+2]=z-(kind==='concrete'?5:3);im.data[i+3]=255;
 }
 g.putImageData(im,0,0);
 if(kind==='concrete'){
  for(let i=0;i<30;i++){
   const x=r44()*512,y=r44()*512,r=7+r44()*36,p=g.createRadialGradient(x,y,2,x,y,r);p.addColorStop(0,i%2?'rgba(75,67,59,.14)':'rgba(241,229,212,.13)');p.addColorStop(1,'rgba(100,91,78,0)');g.fillStyle=p;g.fillRect(x-r,y-r,2*r,2*r);
  }
  for(let i=0;i<1850;i++){g.fillStyle=i%2?'#4c443c24':'#e9dfd029';g.fillRect(r44()*512,r44()*512,.6+r44()*1.8,.5+r44()*1.3);}
 }
 if(kind==='wood'){
  for(let i=0;i<140;i++){const y=r44()*512,x=r44()*512,l=29+r44()*220;g.strokeStyle=i%3?'#3b2e2129':'#fff4d575';g.lineWidth=.6+r44()*1.7;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.23,y+(r44()-.5)*8,x+l*.61,y+3,x+l,y);g.stroke();}
 }
 if(kind==='metal'){
  for(let i=0;i<90;i++){const x=r44()*512,y=r44()*512,r=2+r44()*21;g.fillStyle=i%3?'#8f5a3b43':'#483b2d53';g.beginPath();g.ellipse(x,y,r,r*.44,r44()*2,0,6.283);g.fill();}
 }
 if(kind==='wall'){
  for(let i=0;i<38;i++){const x=r44()*512,y=r44()*420;g.fillStyle=i%2?'#3b4b3b40':'#f3ecc633';g.fillRect(x,y,1+r44()*2,19+r44()*94);}
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return tex;
}
const floorMap44=texture44('concrete');floorMap44.repeat.set(.31,.31);
const floorBump44=floorMap44.clone();floorBump44.colorSpace=T.NoColorSpace;floorBump44.needsUpdate=true;
const concrete44=new T.MeshStandardMaterial({color:0xb8b6a9,map:floorMap44,bumpMap:floorBump44,bumpScale:.044,roughness:.88,metalness:.015,side:T.DoubleSide});
const floorFace44=[yardBase44,yardTop44];for(const m of floorFace44)m.material=concrete44;
const wood44=texture44('wood'),wall44=texture44('wall'),cloth44=texture44('cloth'),rust44=texture44('metal');
for(const [texture,hexes,k] of [[wood44,[0x916745,0xb48658,0x806444,0x9d7e5d,0x846b51,0xa88761,0x745a42,0xa98c66,0x806746,0x9f8460,0x6d5f4a,0xa58c67,0x69573c,0x865f4a,0x80563c],.11],[wall44,[0xb1a389,0xc5ad42,0xbfa341,0xc7ac47,0xb6a747,0xcab251,0x395c50,0x3c5b52,0xc9bd55,0x7e543e],.07]]){
 for(const h of hexes){const m=mats[h];if(!m||m.map)continue;m.map=texture;m.bumpMap=texture;m.bumpScale=k;m.roughness=.84;m.needsUpdate=true;}
}
for(const a of [...cast12,...special40.map(x=>x.actor)]){
 const m=a?.b?.children?.[1]?.material;if(!m?.isMeshStandardMaterial||m.map||m.transparent)continue;m.map=cloth44;m.bumpMap=cloth44;m.bumpScale=.018;m.needsUpdate=true;
}
const crackGeo44=[],highlightGeo44=[];
function crackSegment44(x,z,xx,zz,w){
 const l=Math.hypot(xx-x,zz-z);if(l<.001)return;
 const nx=(zz-z)/l*w,nz=-(xx-x)/l*w;
 const v=[[x+nx,.077,z+nz],[x-nx,.077,z-nz],[xx+nx*.70,.077,zz+nz*.70],[xx-nx*.70,.077,zz-nz*.70]];
 for(const i of [0,2,1,1,2,3])crackGeo44.push(...v[i]);
 const p=[[x+nx*.70,.0773,z+nz*.70],[x+nx*1.6,.0773,z+nz*1.6],[xx+nx*.43,.0773,zz+nz*.43],[xx+nx*1.02,.0773,zz+nz*1.02]];
 for(const i of [0,2,1,1,2,3])highlightGeo44.push(...p[i]);
}
const targets44=[[-11.6,4.2],[-8.75,2.77],[-7.92,7.36],[-6.47,6.48],[-2.2,1.98],[.38,1.73],[2.25,4.65],[3.75,1.22],[5.3,5.24],[6.36,-1.96],[9.36,3.98],[10.78,1.18],[12.10,7.38],[14.12,-4.32],[15.09,3.77],[16.65,7.22],[19.89,2.58],[21.60,-.18],[24.57,6.78],[27.83,6.7],[29.21,-4.31],[30.45,7.58],[-12.6,1.0],[-8.75,-1.20]];
const grassShoots44=[];
for(const [i,[ox,oz]] of targets44.entries()){
 let x=ox,z=oz,b=r44()*6.28;const points=[];
 for(let j=0;j<7+(i%6);j++){
  const k=.12+r44()*.36;b+=(r44()-.5)*1.25;const xx=x+Math.sin(b)*k,zz=z+Math.cos(b)*k;
  const w=(.005+r44()*.015)*(1-j*.057);crackSegment44(x,z,xx,zz,w);
  if(j%3===1){const side=b+(i%2?1:-1)*1.1;crackSegment44(x,z,x+Math.sin(side)*k*.79,z+Math.cos(side)*k*.79,w*.58);}
  points.push([x,z]);[x,z]=[xx,zz];
 }
 if(i%3!==1)for(let k=0;k<3;k++){
  const q=points[Math.floor(r44()*points.length)];grassShoots44.push([q[0],q[1],6+Math.floor(r44()*9)]);
 }
}
function flat44(data,color,opacity){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(data,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.92,side:T.DoubleSide,transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));scene.add(m);return m;}
const cracks44=flat44(crackGeo44,0x514b44,.90);flat44(highlightGeo44,0xd7d0bc,.32);
const blades44=[],bladeCols44=[];
for(const [x,z,n] of grassShoots44)for(let i=0;i<n;i++){
 const a=r44()*6.283,h=.075+r44()*.19,r=.021+r44()*.12,w=.008+r44()*.014;
 const bx=x+Math.sin(a)*r,bz=z+Math.cos(a)*r,nx=Math.cos(a)*w,nz=-Math.sin(a)*w;
 blades44.push(bx+nx,.069,bz+nz,bx-nx,.069,bz-nz,bx+Math.sin(a)*h*.42,.071+h,bz+Math.cos(a)*h*.42);
 const v=new T.Color([0x576b39,0x71834d,0x43582e,0x728055][i%4]);bladeCols44.push(v.r*.68,v.g*.68,v.b*.68,v.r*.80,v.g*.80,v.b*.80,v.r,v.g,v.b);
}
const bladesGeo44=new T.BufferGeometry();bladesGeo44.setAttribute('position',new T.Float32BufferAttribute(blades44,3));bladesGeo44.setAttribute('color',new T.Float32BufferAttribute(bladeCols44,3));bladesGeo44.computeVertexNormals();
const grass44=new T.Mesh(bladesGeo44,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.95}));grass44.receiveShadow=true;scene.add(grass44);
for(const [x,z,a,b] of [[-11.9,3.7,.58,.34],[-.96,.2,.29,.45],[6.12,3.10,.57,.27],[8.52,-2.14,.42,.26],[13.2,6.7,.56,.31],[21.41,-6.8,.43,.72],[27.4,6.79,.65,.31]]){
 const q=new T.Mesh(new T.PlaneGeometry(a*2,b*2),new T.MeshBasicMaterial({map:fogTex,color:0x5c5547,transparent:true,opacity:.18,depthWrite:false}));q.rotation.x=-Math.PI/2;q.position.set(x,.070,z);scene.add(q);
}
// Replace the old cones and reuse the collision of the first barrel.
for(const o of [...flames,...bSmoke,fire]){o.visible=false;o.removeFromParent();}
const shell44=new T.MeshStandardMaterial({color:0x95584b,map:rust44,bumpMap:rust44,bumpScale:.11,roughness:.72,metalness:.29,side:T.DoubleSide});
metal.map=rust44;metal.bumpMap=rust44;metal.bumpScale=.085;metal.roughness=.74;metal.needsUpdate=true;
function burnBarrel44(x,z,main){
 const g=new T.Group();g.position.set(x,0,z);scene.add(g);g.name=main?'Hořící barel u výčepu':'Hořící barel u plotu';
 if(!main){
  const skin=new T.Mesh(new T.CylinderGeometry(.355,.333,.81,32,1,true),shell44);skin.position.y=.49;skin.castShadow=true;g.add(skin);
  solids.push([x-.36,x+.36,z-.36,z+.36]);
 }
 for(const y of [.107,.42,.89]){
  const m=new T.Mesh(new T.TorusGeometry(.350,.022,7,32),mat(0x58433c));m.rotation.x=-Math.PI/2;m.position.y=y;m.castShadow=true;g.add(m);
 }
 const soot=new T.Mesh(new T.CylinderGeometry(.334,.322,.24,27,1,true),mat(0x35312d));soot.position.y=.752;g.add(soot);
 const coal=new T.Mesh(new T.CylinderGeometry(.311,.296,.073,24),new T.MeshStandardMaterial({color:0x593329,roughness:.93,emissive:0x651e07,emissiveIntensity:.46}));coal.position.y=.725;g.add(coal);
 for(let i=0;i<5;i++){const t=rod29(g,[-.25,.737+(i%2)*.042,-.13+i*.067],[.24,.759+(i%2)*.028,-.08+i*.054],.055,i%2?0x352a24:0x49332b);t.castShadow=true;}
 const shapes=[];
 for(let i=0;i<8;i++){
  const m=new T.Mesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({color:[0xff5d24,0xff8829,0xffb335,0xffd26a][i%4],transparent:true,opacity:.60,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));
  g.add(m);shapes.push(m);
 }
 const smoke=[],motes=[];
 for(let i=0;i<8;i++){const o=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0x64605a,transparent:true,opacity:0,depthWrite:false}));g.add(o);smoke.push(o);}
 for(let i=0;i<10;i++){const o=new T.Mesh(new T.SphereGeometry(.014,6,5),new T.MeshBasicMaterial({color:0xff9f35,transparent:true,opacity:.8,depthWrite:false,toneMapped:false}));g.add(o);motes.push(o);}
 const light=new T.PointLight(0xff9a43,10,7.5,2);light.position.set(0,1.07,0);g.add(light);
 return {g,light,shapes,smoke,motes};
}
const barrels44=[burnBarrel44(barrelX,barrelZ,true),burnBarrel44(10.55,7.95,false)];
function visuals44(t){
 const nt=uniforms21.nightAmt.value;concrete44.roughness=.88-.36*wet17;
 for(const [k,v] of barrels44.entries()){
  const w=t*.006+k*2.7;
  v.light.intensity=(8.5+25*nt)*(1+.14*Math.sin(w*2.31)+.06*Math.sin(w*6.79))*(1-.18*wet17);
  for(const [i,o] of v.shapes.entries()){
   const a=i*2.39,b=.5+.5*Math.sin(w*(1.22+i*.034)+a);
   o.position.set(Math.sin(a)*(.085+.028*Math.sin(w+i)),.845+.235*b+(i%3)*.035,Math.cos(a)*(.084+.025*Math.cos(w+i)));
   o.scale.set(.115+.035*b,.19+.219*b,.116+.025*b);o.rotation.set(.21*Math.cos(w+i),a,.26*Math.sin(w*.51+i));o.material.opacity=.29+.38*b;
  }
  for(const [i,o] of v.smoke.entries()){
   const a=(t*.00034+i*.125+k*.325)%1;o.position.set(.13*Math.sin(i+t*.0015)*a+.44*a*a,.98+a*2.35,.20*a*Math.cos(i+a*2.3));o.scale.setScalar(.23+a*.93);o.material.opacity=.24*Math.sin(Math.PI*a)*(1-.43*a);
  }
  for(const [i,o] of v.motes.entries()){
   const a=(t*.00123+i*.131+k*.373)%1;o.position.set(Math.cos(i*2.39)*(.09+a*.24)+a*.26,.91+a*(.57+(i%3)*.3),Math.sin(i*2.39)*(.09+a*.19));o.material.opacity=.74*(1-a);o.scale.setScalar(.79+.28*Math.sin(w+i));
  }
 }
}
const view44=document.createElement('button');view44.textContent='Dvůr a hořící barely';document.getElementById('mapPanel21').append(view44);
view44.onclick=()=>{choose('visual44');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V45: a local ambience mix, Czech dialogue beds, stage movement and scurrying animals.
const ambientClips45={
 street:document.getElementById('streetVoice45'),crew:document.getElementById('crewVoice45'),
 cheer:document.getElementById('cheerVoice45'),court:document.getElementById('courtVoice45'),bar:document.getElementById('barVoice45')
};
const speech45={
 street:'Nazdar! Kam jdeš? Já jdu ještě na šalinu. Tak se měj!',
 crew:'Hele, co je? Dneska jsme tu celá parta. Co tu obcházíš?',
 cheer:'Hustý, kámo! Jseš hustej, krutopřísnej!',
 court:'Na zdraví! Hej, podej mi tácek. Ještě jedno? Jo! Na zdraví, Brno!',
 bar:'Jo, jedno točený! Díky, posuň se kousek. Na zdraví! Ty jo, to je dobrý!'
};
let sceneAudio45=null,lastAmb45=-90000,lastFoot45=-90000,lastGlass45=-90000,voiceNow45=null,activeZone45='',footCount45=0;
const footPos45=new T.Vector3(),soundLevels45={cars:0,tram:0,crowd:0,music:0,foot:0};
const falloff45=(d,k)=>1/(1+(d/k)**2);
const xy45=(x,z)=>Math.hypot(camera.position.x-x,camera.position.z-z);
function ambientPlay45(k,v,text,t,play=true){
 if(!ambientClips45[k])return false;
 const a=ambientClips45[k];voiceNow45=a;lastAmb45=t;
 if(text)speakBeer32(text,speech45[k],t,k==='cheer'?3.5:4.7);
 if(play){a.currentTime=0;a.volume=Math.min(.99,Math.max(0,v));a.play().catch(()=>{});}
 return true;
}
function layer45(ctx,buf,type,hz,Q){
 const bt=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),p=ctx.createStereoPanner();
 bt.buffer=buf;bt.loop=true;f.type=type;f.frequency.value=hz;f.Q.value=Q;g.gain.value=0;
 bt.connect(f).connect(g).connect(p).connect(ctx.destination);bt.start();return {bt,f,g,p};
}
function engine45(ctx){
 const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),v=b.getChannelData(0);let q=.05;
 for(let i=0;i<v.length;i++){q=.79*q+(.5-Math.random())*.42;v[i]=q*(.82+.18*Math.sin(i/ctx.sampleRate*Math.PI*5))+.18*(Math.random()-.5);}
 return {ctx,car:layer45(ctx,b,'lowpass',431,.47),rail:layer45(ctx,b,'bandpass',820,1.08),rain:layer45(ctx,b,'highpass',2200,.65),wind:layer45(ctx,b,'lowpass',330,.56)};
}
function soundBurst45(t,freq,len,v,pan=0){
 if(!audio||audio.state!=='running')return;
 const bt=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain(),p=audio.createStereoPanner();
 bt.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=.75;p.pan.value=pan;g.gain.setValueAtTime(Math.max(.001,v),t);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 bt.connect(f).connect(g).connect(p).connect(audio.destination);bt.start(t);bt.stop(t+len+.01);
}
function glass45(t,hz,vol){vol*=amb62.value*(voicePriority59()?.23:1);
 if(!audio||audio.state!=='running')return;
 for(let i=0;i<2;i++){
  const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=hz*(i?1.584:1);
  g.gain.setValueAtTime(vol*(i?.54:1),t);g.gain.exponentialRampToValueAtTime(.0001,t+.145);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.16);
 }
}
function fullSound45(t,play=true){
 const here=game16&&!orbit&&menu16.hidden;
 const isClub=camera.position.x>-15&&camera.position.x<35&&camera.position.z<9.0;
 const inBar=firstBar32(),inWC=firstWC42();
 const nearStage=xy45(25.2,-11.2),nearCrew=xy45(-19.1,-10.0);
 const road=here?[...driving16,...roadTraffic17].map(o=>o.g).sort((a,b)=>a.position.distanceToSquared(camera.position)-b.position.distanceToSquared(camera.position))[0]:null;
 const rail=here?[...trams29.map(o=>o.a),...trains30.map(o=>o.g)].sort((a,b)=>a.position.distanceToSquared(camera.position)-b.position.distanceToSquared(camera.position))[0]:null;
 const roadDist=road?road.position.distanceTo(camera.position):200,railDist=rail?rail.position.distanceTo(camera.position):200;
 const pan=(o)=>o?T.MathUtils.clamp(((o.position.x-camera.position.x)*Math.cos(yaw)-(o.position.z-camera.position.z)*Math.sin(yaw))/16,-.95,.95):0;
 soundLevels45.cars=here?.46*falloff45(roadDist,12)*(isClub?.54:1):0;
 soundLevels45.tram=here?.66*falloff45(railDist,13)*(isClub?.65:1):0;
 soundLevels45.crowd=here?(inWC?.10:inBar?.67:isClub?.48:.12):0;
 soundLevels45.music=here&&music?(inWC?.036:Math.min(.54,(isClub?.15:.04)+.39*falloff45(nearStage,10.5))):0;
 if(audio&&audio.state==='running'&&play){
  if(!sceneAudio45||sceneAudio45.ctx!==audio)sceneAudio45=engine45(audio);const t1=audio.currentTime;
  const set=(s,v,p=0)=>{s.g.gain.setTargetAtTime(v,t1,.20);s.p.pan.setTargetAtTime(p,t1,.13);};
  const ambience62=noiseTargets62(voicePriority59(t),isClub,inBar,inWC);set(sceneAudio45.car,soundLevels45.cars*ambience62.car,pan(road));sceneAudio45.car.f.frequency.setTargetAtTime(330+240*falloff45(roadDist,8),t1,.18);
  set(sceneAudio45.rail,soundLevels45.tram*ambience62.tram,pan(rail));sceneAudio45.rail.f.frequency.setTargetAtTime(650+240*falloff45(railDist,8)+125*Math.sin(t*.0022),t1,.15);
  set(sceneAudio45.rain,here&&weatherRain17?ambience62.rain:0);
  set(sceneAudio45.wind,0);
  if(amp)amp.gain.setTargetAtTime(soundLevels45.music,t1,.19);
  if(crowdAmp16)crowdAmp16.gain.setTargetAtTime(0,t1,.075);
  if(inWC||inBar)mcClip20.volume*=inBar?.48:.21;
  if(here&&isClub&&!inWC&&t-lastGlass45>6300){lastGlass45=t;glass45(t1+.01,1900+360*Math.sin(t*.002),inBar?.054:.024);glass45(t1+.13,2310,.028);}
 }
 const moved=Math.hypot(camera.position.x-footPos45.x,camera.position.z-footPos45.z);footPos45.copy(camera.position);
 if(here&&t-lastDrive46>200&&moved>.013&&moved<.56&&jumpAt21<0&&!intoxWalk27(t)&&t-lastFoot45>(keys.has('sprint21')?245:338)){
  lastFoot45=t;footCount45++;
  const wc=firstWC42(),freq=wc?1540:inBar?970:670+(footCount45%3)*137;
  if(play&&audio)soundBurst45(audio.currentTime+.006,freq,.105,(wc?.18:inBar?.14:.18)*(footCount45%2?.94:.77),footCount45%2?.18:-.18);
 }
 const zone=inWC?'wc':inBar?'bar':isClub?'court':nearCrew<5.4?'crew':'street';
 if(voiceNow45&&(!here||zone!==activeZone45||t<localUntil21&&voiceNow45!==ambientClips45.cheer&&voiceNow45!==ambientClips45.crew)){ignoreVoice48(voiceNow45);voiceNow45=null;}
 activeZone45=zone;
 if(!frame55&&here&&zone!=='wc'&&t>=localUntil21&&t-lastAmb45>11400&&(!voiceNow45||voiceNow45.paused||!play)){
  if(zone==='crew')ambientPlay45('crew',.65,'Skupinka před klubem',t,play);
  else if(zone==='bar')ambientPlay45('bar',.30,null,t,play);
  else if(zone==='court')ambientPlay45('court',.27,null,t,play);
  else ambientPlay45('street',.33,null,t,play);
 }
}
const break45=person(25.25,-8.25,.04,4,'dance',.14);break45.r.name='Breakdancer';
break45.r.scale.set(.98,1.04,.98);
const cheer45=[person(23.41,-6.85,.04,3,'dance',.65),person(24.77,-6.18,.04,0,'dance',.18),person(26.77,-6.50,.04,2,'dance',-.45)];
nameplate20('Breakdancer',()=>new T.Vector3(25.25,.02,-8.25),2.02,'#dabbe9',13);
let breakSince45=-95000,breakSeen45=false,breakSaid45=false;
function breakTick45(t,play=true){
 const d=xy45(25.25,-8.25);
 if(d>7.5)breakSeen45=false;
 if(d<5.50&&game16&&!orbit&&menu16.hidden&&!breakSeen45&&t-breakSince45>20500&&!act21&&!rScene28&&!drink27&&!brawl21){
  breakSeen45=true;breakSince45=t;breakSaid45=false;
 }
 const a=(t-breakSince45)/1000,w=t*.001*(88/60)*Math.PI*2;
 const stand=a>=.65&&a<3.07?Math.max(0,Math.min(1,(a-.65)*2.12,(3.07-a)*2.5)):0;
 const mill=a>=3.06&&a<7.15?Math.max(0,Math.min(1,(a-3.06)*3,(7.15-a)*3.2)):0;
 break45.r.position.set(25.25+.13*mill*Math.cos(w),.04+stand*1.63+mill*.40,-8.25+.12*mill*Math.sin(w));
 break45.r.rotation.set(mill*(1.41+.11*Math.sin(w)),.14+mill*(a-3.06)*6.8,stand*Math.PI+.17*mill*Math.sin(w*.75));
 break45.b.position.y=.79+.045*Math.abs(Math.sin(w))*(1-stand)*(1-mill);
 break45.b.rotation.z=.095*Math.sin(w*.55)*(1-stand);
 for(const [i,l] of break45.legs.entries()){
  const s=i?1:-1;l.rotation.set(.16*Math.sin(w+i)+mill*s*.78,0,s*(stand*.28+mill*1.04));
  break45.arms[i].rotation.set(-.52-.75*stand-.42*mill,s*.29,s*(.20+.17*Math.sin(w+i)-stand*.57));
 }
 for(const [i,h] of cheer45.entries()){
  const s=w+i*.95;h.b.position.y=.79+.075*Math.abs(Math.sin(s));h.b.rotation.z=.095*Math.sin(s*.52);
  h.hh.rotation.y=.18*Math.sin(s*.63);h.arms[0].rotation.set(-1.92-.28*Math.sin(s),.09,.20);
  h.arms[1].rotation.set(-1.69-.39*Math.cos(s+.27),-.10,-.27);h.mouth.scale.y=.012+.021*Math.max(0,Math.sin(s*3));
 }
 if(a>3.40&&a<7.35&&d<7.6&&!breakSaid45&&!busyV70(t)){const on=scoped55(null,()=>ambientPlay45('cheer',.94,'Parta u stage',t,play));if(on)breakSaid45=true;}
}
function tinyAnimal45(x,z,rat,i){
 const g=new T.Group();scene.add(g);g.name=rat?'Krysa':'Myš';
 const scale=rat?1.60:.90+(i%3)*.10;g.scale.setScalar(scale);const c=rat?0x635b57:[0x777674,0x908176,0x706a65][i%3];
 ovalLocal(g,[.063,.052,.122],[0,.057,0],c);ovalLocal(g,[.049,.043,.069],[0,.066,.094],c);
 const nose=ovalLocal(g,[.015,.014,.024],[0,.052,.154],0x83515e);nose.castShadow=false;
 for(const s of [-1,1]){
  ovalLocal(g,[.024,.025,.014],[s*.036,.098,.067],c);
  ovalLocal(g,[.016,.016,.010],[s*.039,.099,.075],0xaa777b);
  ovalLocal(g,[.006,.007,.006],[s*.039,.075,.132],0x292527);
  for(let j=0;j<2;j++)limb(g,[s*.016,.054,.143-j*.005],[s*.065,.054+j*.004,.163],.0009,0x969184);
 }
 const legs=[];for(const s of [-1,1])for(const z of [-.072,.061]){
  const a=new T.Group();g.add(a);a.position.set(s*.034,.044,z);ovalLocal(a,[.020,.016,.027],[s*.012,-.030,.015],c);legs.push(a);
 }
 const tail=new T.Group();g.add(tail);tail.position.z=-.109;
 lock31(tail,[[0,.047,-.003],[.024,.027,-.058],[.035,.023,-.117],[rat?.085:.049,.026,rat?-.258:-.187]],.0095,0xa47c7b);
 return {g,x,z,rat,i,legs,tail};
}
const critters45=[tinyAnimal45(-10.2,-.54,false,0),tinyAnimal45(-2.97,6.42,false,1),tinyAnimal45(4.72,-6.02,false,2),tinyAnimal45(12.38,7.23,false,3),tinyAnimal45(23.28,5.7,false,4),tinyAnimal45(8.76,-8.25,true,5)];
function crittersTick45(t){
 for(const a of critters45){
  const cycle=(t/1000+a.i*4.83)%(a.rat?49:29),dur=a.rat?5.3:3.85;
  const q=Math.min(1,Math.max(0,cycle/dur)),d=xy45(a.x,a.z);
  a.g.visible=cycle<dur&&d<29;
  const rev=(Math.floor((t/1000+a.i*4.83)/(a.rat?49:29))%2)?-1:1;
  const z=a.z+Math.sin(q*Math.PI*1.4)*.64,x=a.x+(q-.5)*rev*(a.rat?3.9:2.7);
  a.g.position.set(x,.055+.011*Math.abs(Math.sin(t*.038+a.i)),z);
  a.g.rotation.y=Math.atan2(rev*(a.rat?3.9:2.7),.64*Math.PI*1.4*Math.cos(q*Math.PI*1.4));
  for(const [i,l] of a.legs.entries())l.rotation.x=.80*Math.sin(t*.038+i*1.56+a.i);
  a.tail.rotation.y=.27*Math.sin(t*.021+a.i);
 }
}
const bdSpot45=document.createElement('button');bdSpot45.textContent='Breakdance a lidi u stage';document.getElementById('mapPanel21').append(bdSpot45);
bdSpot45.onclick=()=>{choose('break45');document.getElementById('mapPanel21').hidden=true;if(game16)requestLook27();};

// V46: acceleration, grounded phases, foot contact and naturalistic local Foley.
const moveV46=new T.Vector2(),gait46={phase:0,speed:0,bob:0,steps:0};
let footPhase46=0,lastDrive46=0;let footBuffer46=null;
function resetDrive46(){moveV46.set(0,0);gait46.phase=0;gait46.speed=0;gait46.bob=0;footPhase46=0;}
function lowGround77(x,z){const ground=floorAt(x,z);for(const q of stepProps77){if(Math.abs(x-q.x)<q.rx&&Math.abs(z-q.z)<q.rz)return Math.max(ground,q.top);}return ground;}
function stepAllowed77(x,z,ox,oz,t){
 const to=lowGround77(x,z),from=lowGround77(ox,oz);
 if(to<=from+((onStair(x,z)||insideYS(x,z)||onStair(ox,oz)||insideYS(ox,oz))?.185:.14))return true;
 return jumpAt21>=0&&jumpBase77+.84*Math.sin(Math.PI*T.MathUtils.clamp((t-jumpAt21)/720,0,1))+0.035>=to;
}
let jumpBase77=0;
function drive46(dt,t,play=true){
 if(!Number.isFinite(dt)||dt<=0)return;
 const f=T.MathUtils.clamp(+(keys.has('w')||keys.has('arrowup'))-+(keys.has('s')||keys.has('arrowdown'))+axisY72,-1,1),s=T.MathUtils.clamp(+(keys.has('d')||keys.has('arrowright'))-+(keys.has('a')||keys.has('arrowleft'))+axisX72,-1,1);
 const run=keys.has('sprint21'),max=player16?.pair79?(run?5.8:4.4):(run?7.2:4.8),fac=max/Math.max(1,Math.hypot(f,s)),resp=1-Math.exp(-dt*(f||s?13.5:21));
 const moveYaw=yaw;
 // Left joystick strafes. Right touch area controls look independently.
 const vx=(-f*Math.sin(moveYaw)+s*Math.cos(moveYaw))*fac,vz=(-f*Math.cos(moveYaw)-s*Math.sin(moveYaw))*fac;
 moveV46.x+=(vx-moveV46.x)*resp;moveV46.y+=(vz-moveV46.y)*resp;
 const x0=camera.position.x,z0=camera.position.z;
 const nearBodies=game16?(npcRefs77??=[...new Set([...interaction21.map(v=>v.actor),...cast12,...standing18,wcHug70,club77.peta])]).filter(a=>a?.r?.visible&&namedActor87(a)&&a!==player16&&!isChosen40(a)&&!kids43.includes(a)&&!skaters.some(k=>k===a||k?.a===a)&&Math.abs(a.r.rotation.z)<.65&&Math.hypot(a.r.position.x-x0,a.r.position.z-z0)<1.50&&Math.abs(a.r.position.y-(camera.position.y-1.68))<.95):[];
 const clearBody=(x,z,ox,oz)=>nearBodies.every(a=>{const p=a.r.position;const radius=a===wcHug70?.60:.48;const pts=a===breda79?[[p.x,p.z],pairPoint79(p.x,p.z,a.r.rotation.y)]:[[p.x,p.z]];return pts.every(([bx,bz])=>{const d=(x-bx)**2+(z-bz)**2;return d>=radius*radius||d>(ox-bx)**2+(oz-bz)**2;});});const clearPair=(x,z)=>{if(!player16?.pair79)return true;const r=player16.pairRot79??(yaw+Math.PI);if(!pairRoom79(x,z,r))return false;const [px,pz]=pairPoint79(x,z,r),[ox,oz]=pairPoint79(camera.position.x,camera.position.z,r);return clearBody(px,pz,ox,oz)&&!castBlocks77(px,pz);};
 let remain=dt,hitWall=false,dx=0,dz=0;
 while(remain>0){const u=Math.min(remain,.017);remain-=u;
  const x=camera.position.x,z=camera.position.z,xx=x+moveV46.x*u,zz=z+moveV46.y*u;
  if(canWalk(xx,z)&&stepAllowed77(xx,z,x,z,t)&&clearBody(xx,z,x,z)&&!castBlocks77(xx,z)&&clearPair(xx,z)){camera.position.x=xx;dx+=xx-x;}else{moveV46.x=0;hitWall=true;}
  if(canWalk(camera.position.x,zz)&&stepAllowed77(camera.position.x,zz,camera.position.x,z,t)&&clearBody(camera.position.x,zz,camera.position.x,z)&&!castBlocks77(camera.position.x,zz)&&clearPair(camera.position.x,zz)){camera.position.z=zz;dz+=zz-z;}else{moveV46.y=0;hitWall=true;}
 }
 const dist=Math.hypot(dx,dz),ground=lowGround77(camera.position.x,camera.position.z);
 gait46.speed=dist/dt;gait46.phase+=dist/(run?.92:.73)*Math.PI;
 const mix=Math.min(1,gait46.speed/4.5);
 gait46.bob+=(Math.sin(gait46.phase*2)*.026*mix-gait46.bob)*Math.min(1,dt*11);
 camera.position.y=1.68+ground+(jumpAt21<0?gait46.bob:0);
 if(gait46.speed>.24&&jumpAt21<0&&!intoxWalk27(t)){
  const mark=Math.floor(gait46.phase/Math.PI);
  if(mark>footPhase46){footPhase46=mark;gait46.steps++;if(play&&!player16?.skate79)footSound46(t,run);}
 }
 lastDrive46=t;
}
function makeFoot46(ctx){
 const b=ctx.createBuffer(1,ctx.sampleRate*.22,ctx.sampleRate),v=b.getChannelData(0);
 let thump=0;
 for(let i=0;i<v.length;i++){
  const t=i/ctx.sampleRate;{const a=Math.random()*2-1;thump=.86*thump+.14*a;const env=Math.exp(-21*t),grain=Math.pow(1-t/.22,3);v[i]=(thump*.71+a*.28)*env+(Math.random()>.94?.44:0)*grain;}
 }
 return b;
}
function footSound46(t,run){
 if(!audio||audio.state!=='running')return;
 if(!footBuffer46||footBuffer46.sampleRate!==audio.sampleRate)footBuffer46=makeFoot46(audio);
 const s=audio.createBufferSource(),bp=audio.createBiquadFilter(),g=audio.createGain(),pan=audio.createStereoPanner();
 const wc=firstWC42(),bar=firstBar32(),wet=wet17>.54&&!bar&&!wc;
 const atRamp=Math.hypot(camera.position.x-ramp.x,camera.position.z-ramp.z)<3.15;
 const hz=wc?1510:bar||atRamp?845:wet?1175:975;
 bp.type='bandpass';bp.Q.value=wc?.82:.61;bp.frequency.value=hz+(gait46.steps%4-2)*69;
 s.buffer=footBuffer46;s.playbackRate.value=.93+(gait46.steps%5)*.032;pan.pan.value=gait46.steps%2?.13:-.13;
 const tt=audio.currentTime+.006;
 g.gain.setValueAtTime(run?.45:wc?.36:.32,tt);g.gain.exponentialRampToValueAtTime(.0001,tt+(wc?.15:.12));
 s.connect(bp).connect(g).connect(pan).connect(audio.destination);s.start(tt);s.stop(tt+.19);
 if(wet)soundBurst45(tt+.015,1730,.119,.09,pan.pan.value);
 if(wc||bar)soundBurst45(tt+.048,wc?2150:1230,.090,wc?.039:.027,pan.pan.value*.52);
}
function poseWalk46(a,t,p,speed,player=false){
 if(!a?.legs?.length||speed<.12&&!player)return;
 const m=Math.min(1,speed/4.3),p1=Math.sin(p),p2=Math.cos(p);
 a.b.position.y=.79+.027*m*Math.abs(Math.sin(p*2));
 a.b.rotation.z=.047*m*p2;a.b.rotation.x=player?.076*m:.043*m;
 a.hh.rotation.z=-a.b.rotation.z*.72;
 for(const [i,l] of a.legs.entries()){
  const sign=i?-1:1,up=Math.max(0,sign*p2);
  l.rotation.x=.58*m*p1*sign;l.position.y=.79+.043*m*up;
 }
 if(player&&!brawl21){
  a.arms[0].rotation.x=-.19-.43*m*p1;a.arms[1].rotation.x=-.19+.43*m*p1;
 }
}
const gaitNPC46=[...pedestrians17,walker23,roses41].map(o=>({o,x:o.r.position.x,z:o.r.position.z,phase:0,v:0}));
function motionPose46(t,dt){
 if(game16&&player16&&player16.r.visible&&!brawl21&&!drink27&&!rScene28&&!wcDoing42)poseWalk46(player16,t,gait46.phase,gait46.speed,true);
 for(const a of gaitNPC46){
  const o=a.o,x=o.r.position.x,z=o.r.position.z,d=Math.hypot(x-a.x,z-a.z);a.x=x;a.z=z;
  if(!o.r.visible||d>.74||dt<.003||brawl21?.n===o)continue;
  const v=d/dt;a.v+=(v-a.v)*Math.min(1,dt*9.1);a.phase+=d/.65*Math.PI;
  if(!isChosen40(o)&&a.v>.12)poseWalk46(o,t,a.phase,Math.min(6,a.v));
 }
}
// Soft contact shadows in one instanced pass, in addition to the directional shadow map.
const shadeTargets46=[...new Set([...cast12,...special40.map(x=>x.actor),...pedestrians17,...standing18,...cheer45,...pairFight43,break45,upchuck43,chaperone43,...kids43,...groupDan33,peeing19])];
const shadeGeo46=new T.PlaneGeometry(1,1);
const shadeTex46=document.createElement('canvas');shadeTex46.width=shadeTex46.height=64;const sh46=shadeTex46.getContext('2d');
const gradient46=sh46.createRadialGradient(32,32,1,32,32,30);gradient46.addColorStop(0,'rgba(39,30,26,.42)');gradient46.addColorStop(.33,'rgba(39,30,26,.29)');gradient46.addColorStop(.65,'rgba(39,30,26,.105)');gradient46.addColorStop(1,'rgba(39,30,26,0)');sh46.fillStyle=gradient46;sh46.fillRect(0,0,64,64);
const contact46=new T.InstancedMesh(shadeGeo46,new T.MeshBasicMaterial({map:new T.CanvasTexture(shadeTex46),transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),shadeTargets46.length+1);
contact46.name='Měkké kontaktní stíny';contact46.frustumCulled=false;scene.add(contact46);
const stamp46=new T.Object3D();
function contactShadows46(){
 for(let i=0;i<=shadeTargets46.length;i++){
  const a=i===shadeTargets46.length?player16:shadeTargets46[i],p=a?.r?.position;
  const active=p&&a.r.visible&&Math.hypot(p.x-camera.position.x,p.z-camera.position.z)<31;
  if(active){
   const h=Math.abs(p.y)<.22?.079:Math.max(.079,(a.y??p.y)+.034);
   const area=.83*Math.sqrt(Math.max(.60,a.r.scale.x*a.r.scale.y));
   stamp46.position.set(p.x,h,p.z);stamp46.rotation.set(-Math.PI/2,0,-a.r.rotation.y);stamp46.scale.set(area*(1+.21*wet17),area*.73,1);
  }else{stamp46.position.set(0,-10,0);stamp46.scale.set(0,0,0);}
  stamp46.updateMatrix();contact46.setMatrixAt(i,stamp46.matrix);
 }
 contact46.instanceMatrix.needsUpdate=true;
}
if(!sun.target.parent)scene.add(sun.target);
sun.shadow.normalBias=.046;sun.shadow.bias=-.00022;sun.shadow.radius=2.2;
const wrapStage46=new T.SpotLight(0xffc6a9,0,11,.62,.92,1.9);wrapStage46.position.set(22.84,4.35,-11.99);wrapStage46.target.position.set(24.23,.9,-8.70);scene.add(wrapStage46,wrapStage46.target);
function lighting46(t){
 const nt=uniforms21.nightAmt.value;contact46.material.opacity=.67+.21*(1-wet17)+.10*nt;
 wrapStage46.intensity=2.15+11.5*nt;
 const n=mode==='overview'?0:Math.min(1,Math.hypot(camera.position.x,camera.position.z)/30);
 const x=Math.round(T.MathUtils.clamp(camera.position.x*.80,-100,100)*4)*.25*n,z=Math.round(T.MathUtils.clamp(camera.position.z*.80,-90,60)*4)*.25*n;
 sun.target.position.set(x,0,z);sun.position.x+=x;sun.position.z+=z;
}
const Czech46=new Map([
 ['Vítej v Brně, vole!','host'],['Odkud jsi přišel, z Cajzlu?','cajzl'],['Jo, my pijem Poutníka.','beer'],['Old school, píčo!','old'],['Uííí! Ještě jednou!','skate'],['Na to nemáš, kámo.','mechanic'],['Zdarec, kolik koštuje oprava kola?','player'],['Vy jdete mezi tu chátru? Slyšeli jsme, že jsou tam nějaký drogy. Radši si dávejte pozor.','police']
].map(([line,k])=>[line,new Audio(k==='cajzl'?'../v101/hlas-cajzl-v94.mp3':'hlas-'+k+'-v46.mp3')]));
let activeCzech46=null;
function playCzech46(line){
 const a=Czech46.get(line);if(!a)return false;
 activeCzech46=a;
 a.currentTime=0;a.volume=.82;a.play().catch(()=>rastaSpeak(line,.97,1));return true;
}

// V47: timed, nonlethal game brawl with contact effects and civilian reactions.
const impactBlood47=[];
for(let i=0;i<90;i++){
 const c=new T.Mesh(new T.SphereGeometry(.014,6,5),mat(i%3?0x9a2937:0xbf4051));scene.add(c);c.visible=false;
 impactBlood47.push({o:c,when:-99999,x:0,y:0,z:0,dx:0,dy:0,dz:0});
}
const stains47=[];
for(let i=0;i<9;i++){
 const p=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:fogTex,color:0x7d2733,transparent:true,opacity:.73,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
 p.rotation.x=-Math.PI/2;p.visible=false;scene.add(p);stains47.push(p);
}
const helpers47=Array.from({length:6},(_,i)=>{const a=person(0,0,.043,2+i,'street',0);a.r.visible=false;return a;});
const scream47=document.getElementById('brawlPanic47'),gasp47=document.getElementById('brawlGasp47'),ouch47=document.getElementById('brawlOuch47'),wallAudio47=document.getElementById('wallVoice47');
const wallLine47='Zdar, kámo, chceš něco? Mám nějaký kouzla.';
const fists47=new T.Group();camera.add(fists47);fists47.visible=false;
for(const s of [-1,1]){
 const g=new T.Group();fists47.add(g);g.position.set(s*.23,-.33,-.43);
 limb(g,[s*.059,-.145,.117],[.008,-.021,.001],.046,0x44464c).castShadow=false;
 ovalLocal(g,[.056,.048,.067],[0,0,-.039],0xb58a6e).castShadow=false;
}
const combos47=[{t:.43,a:0},{t:1.04,a:1},{t:1.62,a:0},{t:2.26,a:1},{t:2.74,a:0},{t:3.20,a:1}];
let bSeq47=0,stSeq47=0,activeFight47=null,lastFX47=0;
function wallSpeak47(t=performance.now(),play=true){
 if(isChosen40(lean16))return false;speakBeer32('Týpek u zdi',wallLine47,t,3.8);
 if(play)playLocal43(wallAudio47,.84,true);return true;
}
addVisitor41('Týpek u zdi','Opřený u silnice',lean16,wallAudio47);
interaction21.push({name:'Týpek u zdi',actor:lean16,type:'wall47'});
function impact47(t,x,y,z,theta,power,play=true){impactFlash73(t);
 lastFX47++;
 for(let i=0;i<34;i++){
  const p=impactBlood47[bSeq47++%impactBlood47.length],a=theta+(i-10.5)*.13;
  p.when=t+(i%3)*12;p.x=x;p.y=y-.012*(i%3);p.z=z;p.dx=Math.sin(a)*(.46+(i%4)*.26)*power;p.dz=Math.cos(a)*(.46+(i%4)*.26)*power;
  p.dy=.60+(i%5)*.22;p.o.scale.setScalar(1.0+(i%4)*.35);
 }
 const p=stains47[stSeq47++%stains47.length];p.visible=true;p.position.set(x+Math.sin(theta)*.33,.078+(stSeq47%4)*.0004,z+Math.cos(theta)*.33);p.scale.set(.21+.08*power,.17+.06*power,1);p.material.opacity=.61;p.userData.born47=t;
 if(play&&audio&&audio.state==='running'){
  const t1=audio.currentTime+.006;
  soundBurst45(t1,470,.15,.31*power,Math.sin(theta)*.40);soundBurst45(t1+.01,930,.18,.20*power*(voicePriority59(t)?.35:1),Math.sin(theta)*.40);
  soundBurst45(t1+.016,1510,.056,.17*power,Math.sin(theta)*.40);soundBurst45(t1+.04,740,.18,.28*power,0);soundBurst45(t1+.075,2200,.10,.14*power,0);
  const a=audio.createOscillator(),g=audio.createGain();a.type='triangle';a.frequency.setValueAtTime(116+power*7,t1);a.frequency.exponentialRampToValueAtTime(55,t1+.098);g.gain.setValueAtTime(.17*power,t1);g.gain.exponentialRampToValueAtTime(.0001,t1+.13);a.connect(g).connect(audio.destination);a.start(t1);a.stop(t1+.14);
 }
}
function combatBlood47(t){
 for(const p of impactBlood47){
  const u=(t-p.when)/1000,y=p.y+p.dy*u-5.3*u*u;
  p.o.visible=u>=0&&u<.72&&y>.078;
  if(p.o.visible)p.o.position.set(p.x+p.dx*u,y,p.z+p.dz*u);
 }
 for(const p of stains47)if(p.visible){const age=t-p.userData.born47;if(age>27000)p.visible=false;else p.material.opacity=Math.min(.66, Math.max(0,(27000-age)/6000));}
}
function startFight47(b){
 let x=(b.px+b.x)/2,z=(b.pz+b.z)/2;
 const rows=[],nb=Array.from(new Set([...standing18,...cast12.filter(p=>p.kind!=='bar'&&p.kind!=='mc'&&p.kind!=='dj'),...groupDan33,...cheer45])).filter(q=>q!==b.n&&q!==b.p&&q.r.visible&&Math.hypot(q.r.position.x-x,q.r.position.z-z)<6.4).slice(0,8);
 for(const q of nb)rows.push({q,x:q.r.position.x,y:q.r.position.y,z:q.r.position.z,rot:q.r.rotation.y,src:null});
 let j=0;
 for(const s of crowd.filter(p=>p.root.visible&&Math.hypot(p.root.position.x-x,p.root.position.z-z)<5.2).slice(0,5)){
  const q=helpers47[j++];q.r.visible=true;q.r.position.copy(s.root.position);q.r.rotation.y=s.root.rotation.y;s.root.visible=false;
  rows.push({q,x:q.r.position.x,y:q.r.position.y,z:q.r.position.z,rot:q.r.rotation.y,src:s});
 }
 return {rows,midX:x,midZ:z,hits:new Set(),panic:false,second:false,ouch:false};
}
function flee47(ep,a){
 for(const [i,t] of ep.rows.entries()){
  const w=Math.min(1,Math.max(0,(a-.31-(i%4)*.085)/1.35)),u=1-(1-w)**2;
  const away=Math.atan2(t.x-ep.midX,t.z-ep.midZ);
  let mag=(1.68+(i%4)*.28)*u,angle=away;
  if(!canWalk(t.x+Math.sin(angle)*mag,t.z+Math.cos(angle)*mag)){angle+=i%2?.81:-.81;mag*=.64;}
  let x=t.x+Math.sin(angle)*mag,z=t.z+Math.cos(angle)*mag;
  if(canWalk(x,z)){t.q.r.position.x=x;t.q.r.position.z=z;}
  t.q.r.position.y=t.y;t.q.r.rotation.y=a<2.1?angle:away+Math.PI+.19*Math.sin(i+a);
  const k=w<.99?.71:.10,ph=a*18+i;
  for(const [n,l] of t.q.legs.entries())l.rotation.x=(n?1:-1)*k*Math.sin(ph);
  t.q.arms[0].rotation.x=-.44-k*.40*Math.sin(ph);t.q.arms[1].rotation.x=-.59+k*.40*Math.sin(ph);
  t.q.b.rotation.z=.074*Math.sin(ph*.72);
 }
}
function releaseFight47(b,ep,t){
 const p=b.p,n=b.n;p.r.rotation.z=0;n.r.rotation.z=0;
 p.b.rotation.set(0,0,0);n.b.rotation.set(0,0,0);n.r.position.set(b.x,n.y??.04,b.z);n.r.rotation.y=b.yr;n.arms[1].rotation.x=b.ay;
 p.legs[0].rotation.x=p.legs[1].rotation.x=0;fists47.visible=false;
 for(const v of ep.rows){
  v.q.r.rotation.y=v.rot;v.q.b.rotation.z=0;
  if(v.src){v.q.r.visible=false;v.src.root.visible=true;}
  else v.q.r.position.set(v.x,v.y,v.z);
 }
 if(canWalk(b.px-.32,b.pz+.38)){camera.position.x=b.px-.32;camera.position.z=b.pz+.38;}
 activeFight47=null;brawl21=null;sayLocal21('Oba','Dobrý. Tak to necháme být.',t,3.2);
}
const fightPanicLines94=[['Ach ne, oni se bijí! Skandál!',3.328],['Tady teče krev! Jóóó!',2.663],['Pomoc! To je naprostý šílenec!',3.423]];let fightPanicIndex94=0,lastFightPanic94='';
function combat47(t,b,play=true){
 const a=(t-b.start)*.001;if(a<0)return;
 if(!activeFight47||activeFight47.b!==b)activeFight47={b,ep:startFight47(b)};
 const ep=activeFight47.ep,p=b.p,n=b.n;
 if(a>=5.4){releaseFight47(b,ep,t);return;}
 const thee=Math.atan2(b.x-b.px,b.z-b.pz),dist=Math.max(.60,Math.hypot(b.x-b.px,b.z-b.pz)),ux=Math.sin(thee),uz=Math.cos(thee);
 const actors=[p,n],origins=[[b.px,b.pz],[b.x,b.z]],pose=actors.map(()=>({attack:0,recoil:0}));
 for(const [i,k] of combos47.entries()){
  const q=a-k.t,fire=q>-.21&&q<.25?Math.sin(Math.PI*(q+.21)/.46)**2:0;
  const react=q>=0&&q<.29?Math.sin(Math.PI*q/.29):0;
  pose[k.a].attack+=fire;pose[1-k.a].recoil+=react;
  if(q>=0&&q<.26&&!ep.hits.has(i)){
   ep.hits.add(i);const j=1-k.a,s=j?-1:1,center=origins[j];
   impact47(t,center[0]+s*ux*(dist-.82)*.36,floorAt(center[0],center[1])+(actors[j].r.scale.y??1)*1.55,center[1]+s*uz*(dist-.82)*.36,thee+(j?0:Math.PI),i%2?.86:1.05,play);
  }
 }
 for(const [i,f] of actors.entries()){
  const sign=i?-1:1,o=origins[i],attack=pose[i].attack,recoil=pose[i].recoil;
  const t0=a>=3.51?Math.max(0,Math.sin(Math.PI*Math.min(1,(a-3.51)/1.89))):0;
  const push=Math.min(Math.max(0,(dist-.77)*.46),.98)*(a<3.51?Math.min(1,a*3.1):1-t0)+attack*.21-recoil*.15;
  f.r.position.set(o[0]+sign*ux*push,Math.max(.035,t0*.28),o[1]+sign*uz*push);
  f.r.rotation.set(0,thee+(i?Math.PI:0),sign*t0*1.41);
  f.b.rotation.set(.16*attack-.27*recoil,-sign*(.39*attack+.17*recoil),sign*(.16*attack-.19*recoil));
  f.b.position.y=.79-.07*attack-.09*recoil;
  f.hh.rotation.x=-.07-.31*recoil;f.hh.rotation.y=.27*recoil*sign;
  f.arms[0].rotation.set(-.86+.25*attack,-sign*.18,sign*(.20+.12*recoil));
  f.arms[1].rotation.set(-.76-1.42*attack,sign*(.19+.45*attack),-sign*(.08+.22*recoil));
  f.legs[0].rotation.x=-.20*attack+.24*recoil;f.legs[1].rotation.x=.20*attack-.19*recoil;
 }
 fists47.visible=!third16||firstWC42()||firstBar32();
 if(fists47.visible){fists47.children[1].visible=false;fists47.children[0].position.set(-.23+.19*pose[0].attack,-.33+.21*pose[0].attack,-.42-.56*pose[0].attack);fists47.rotation.z=.11*pose[0].recoil;}
 flee47(ep,a);
 if(a>.44&&!ep.panic){
  ep.panic=true;const [line,len]=fightPanicLines94[fightPanicIndex94++%fightPanicLines94.length];lastFightPanic94=line;sayNew92('Ženský hlas',line,t,len,play,1.08,1.15);
 }
 if(a>1.91&&!ep.second&&ep.rows.length>1){ep.second=true;if(play)playLocal43(gasp47,.58,true);}
 if(a>3.32&&!ep.ouch){ep.ouch=true;if(play)playLocal43(ouch47,.59,true);}
}

// V48: one clear foreground voice, short Hantec exchanges, dog gags and stable seats.
const voicesQ48=[];let currentV48=null;
const voiceOrig48=new WeakMap();let synthSpatial94=null;
function voiceDist94(q){if(q?.name==='Ty')return 0;const p=q?.owner55?.position??q?.spatialPoint94;if(!p)return 0;return Math.hypot(p.x-camera.position.x,p.z-camera.position.z,Math.max(0,Math.abs((p.y+1.35)-camera.position.y)-.8)*.70);}
function voiceGain94(d){return d<=2.4?1:Math.pow(T.MathUtils.clamp(1-(d-2.4)/8.1,0,1),1.60);}
function silenceFarVoice94(q){try{q.webSource?.stop();}catch{}try{q.el?.pause();}catch{}if(q.el===timoAudio78)timoEnd78=0;currentV48=null;lockedSource55=null;localUntil21=0;talk21.hidden=true;}
function ignoreVoice48(el){for(let i=voicesQ48.length-1;i>=0;i--)if(voicesQ48[i].el===el){voicesQ48[i].done();voicesQ48.splice(i,1);}}
function voiceLaunch48(q,now){
 currentV48={...q,started:now,baseGain94:Math.max(.90,q.el.volume),lastGain94:now,spatialGain94:voiceGain94(voiceDist94(q))};lockedSource55=q.owner55??null;
 const el=q.el;el.volume=Math.min(1,currentV48.baseGain94*currentV48.spatialGain94);
 if(q.line){
  talk21.querySelector('b').textContent=q.name;talk21.querySelector('span').textContent=q.line;talk21.hidden=false;localSource21=q.name;
  localUntil21=Math.max(localUntil21,now+(Number.isFinite(el.duration)?el.duration*1000:3300));
 }
 let result;
 try{result=q.call();}catch(e){if(currentV48?.el===el)currentV48=null;q.done();return Promise.reject(e);}
 return Promise.resolve(result).then(v=>{q.done();return v;},async e=>{if(mobile72()&&await voiceFallback85(q)){q.done();return;}q.done();if(currentV48?.el===el)currentV48=null;throw e;});
}
function voiceAsk48(el,call,now=performance.now(),snap=true){
 if(timoProtected78(now)&&el!==timoAudio78)return Promise.resolve();
 const already=currentV48?.el===el||voicesQ48.some(q=>q.el===el);
 if(already)return Promise.resolve();
 const q={el,call,at:now,done:()=>{},line:snap&&!talk21.hidden&&localUntil21>=now?talk21.querySelector('span').textContent:'',
  name:snap?talk21.querySelector('b').textContent:'',owner55:source55,spatialPoint94:new T.Vector3(camera.position.x,camera.position.y-1.35,camera.position.z)};
 if(!once55(q))return Promise.resolve();
 if(q.owner55&&currentV48?.owner55&&currentV48.owner55!==q.owner55&&frame55)return Promise.resolve();
 if(!currentV48&&!(window.speechSynthesis?.speaking)&&!voicesQ48.length)return voiceLaunch48(q,now);
 if(voicesQ48.length>=4){const old=voicesQ48.shift();old.done();}
 return new Promise(resolve=>{q.done=resolve;voicesQ48.push(q);});
}
function installVoice48(el){
 if(!el||el===mcClip20||el.id==='rubenzLoop71'||el.id==='rubenzScratch71'||el.id==='clink73'||el.id==='laughPair73'||voiceOrig48.has(el))return;
 const native=el.play.bind(el);voiceOrig48.set(el,native);
 el.play=()=>voiceAsk48(el,native);
}
for(const a of document.querySelectorAll('audio'))if(a.id!=='boomBap56'&&a.id!=='rapReal57'&&a.id!=='menuElectro94')installVoice48(a);
for(const a of [...Czech46.values(),orderVoice32,serveVoice32])installVoice48(a);
const hantec48Text=[
 'Zdar, borče! Dáš škopek, než ti ujede šalina?',
 'Po hokně rovnou na Dráhu. Kde jinde, že jo?',
 'Dneska je ve štatlu lochec. Sedni si k nám!',
 'Zoncna pálí, škopek studí. Víc nepotřebuju.',
 'Hele, šórej pomalu. Tady ti škopek neuteče.',
 'Máš love na šalinu? Já všechny nechal u výčepu.',
 'Zdar! Seš z Oltecu, nebo tě sem zanesla šalina?'
];
const hVoices48=hantec48Text.map((_,i)=>{const a=new Audio('hantec-'+i+'-v48.mp3');a.preload='auto';installVoice48(a);return a;});
const dogVoice48=document.getElementById('dogVoice48');
if(window.speechSynthesis){
 const s=window.speechSynthesis,native=s.speak.bind(s);
 try{s.speak=(u)=>{if(!currentV48&&!voicesQ48.length){synthSpatial94={name:localSource21,owner55:source55,spatialPoint94:new T.Vector3(camera.position.x,camera.position.y-1.35,camera.position.z)};u.volume=Math.max(.05,Math.min(1,u.volume*voiceGain94(voiceDist94(synthSpatial94))));return native(u);}};}catch{}
}
function voiceTick48(now){
 if(currentV48){
  const q=currentV48,el=q.el;
  const dist=voiceDist94(q),target=voiceGain94(dist),dt=Math.min(.18,Math.max(.01,(now-(q.lastGain94??now-16))/1000));q.lastGain94=now;q.spatialGain94+=(target-q.spatialGain94)*(1-Math.exp(-dt/.10));if(q.webGain94&&audio?.state==='running')q.webGain94.gain.setTargetAtTime(q.baseGain94*q.spatialGain94,audio.currentTime,.065);else el.volume=Math.min(1,Math.max(0,q.baseGain94*q.spatialGain94));if(dist>11.3){silenceFarVoice94(q);}else if(q.web85){if(now-q.started>24000){try{q.webSource?.stop();}catch{}currentV48=null;}}else if((el.ended||el.paused)&&now-q.started>180||now-q.started>17700)currentV48=null;
 }
 if(synthSpatial94&&window.speechSynthesis?.speaking&&voiceDist94(synthSpatial94)>10.5){window.speechSynthesis.cancel();synthSpatial94=null;localUntil21=0;lockedSource55=null;talk21.hidden=true;}else if(synthSpatial94&&!window.speechSynthesis?.speaking)synthSpatial94=null;
 if(!currentV48&&!window.speechSynthesis?.speaking&&!timoProtected78(now)){
  while(voicesQ48.length&&now-voicesQ48[0].at>8100)voicesQ48.shift().done();
  while(voicesQ48.length&&!once55(voicesQ48[0]))voicesQ48.shift().done();if(voicesQ48.length)voiceLaunch48(voicesQ48.shift(),now).catch(()=>{});
 }
 if(currentV48||window.speechSynthesis?.speaking){
  mcClip20.volume=0;
  if(currentV48?.line){
   talk21.querySelector('b').textContent=currentV48.name;
   talk21.querySelector('span').textContent=currentV48.line;
   talk21.hidden=false;
   for(const e of [rapText,event16,toast,gagBox])if(e)e.hidden=true;
  }
 }
}
const hHeard48=new WeakMap();let hLast48=-90000,hChoice48=0;
const hSpeakers48=[...crowd.map(p=>({p:p.root,head:p.head,label:'Host u stolu'})),...standing18.map((p,i)=>({p:p.r,head:p.hh,label:i%2?'Host':'Hostka'})),...pedestrians17.map(p=>({p:p.r,head:p.hh,label:'Kolemjdoucí'})),...cheer45.map(p=>({p:p.r,head:p.hh,label:'Host u stage'}))];
function greetH48(t,play=true){
 if(t<namedReserve78||priorityCandidate78(t))return false;
 if(!game16||orbit||!menu16.hidden||firstWC42()||rScene28||brawl21||drink27||act21||currentV48||voicesQ48.length||t<localUntil21||t-hLast48<18000)return false;
 let best=null,dd=1.85;
 for(const s of hSpeakers48){if(!s.p.visible||t-(hHeard48.get(s.p)??-90000)<40000)continue;
  const d=Math.hypot(s.p.position.x-camera.position.x,s.p.position.z-camera.position.z);
  if(d<dd){best=s;dd=d;}}
 if(!best||!eligible55(best.p,t,2.48))return false;
 const i=hChoice48++%hantec48Text.length,a=hVoices48[i];
 hHeard48.set(best.p,t);hLast48=t;best.head.rotation.y=.35*Math.sign(camera.position.x-best.p.position.x);
 scoped55(best.p,()=>{speakBeer32(best.label,hantec48Text[i],t,(Number.isFinite(a.duration)?a.duration:2.9)+.25);if(play){a.currentTime=0;a.volume=.82;a.play().catch(()=>rastaSpeak(hantec48Text[i],1,1));}});return true;
}
// Detect visible bench tops; where a sitting pose has no support, add a matching low stool.
const benchTops48=[];
scene.updateMatrixWorld(true);
for(const q of scene.children){
 if(!q.isMesh||q.geometry?.type!=='BoxGeometry'||!q.visible)continue;
 const b=new T.Box3().setFromObject(q),w=b.max.x-b.min.x,h=b.max.y-b.min.y,d=b.max.z-b.min.z;
 if(b.max.y<.395||b.max.y>.577||h>.28||w<.23||d<.21||w>4.4||d>1.3)continue;
 benchTops48.push(b);
}
const stools48=[],seatsAligned48=[];
for(const [i,p] of crowd.entries()){
 const x=p.root.position.x,z=p.root.position.z;
 const under=benchTops48.find(b=>x>=b.min.x-.028&&x<=b.max.x+.028&&z>=b.min.z-.025&&z<=b.max.z+.025);
 if(under){p.root.position.y=Math.max(-.063,Math.min(.10,under.max.y-.455));seatsAligned48.push(p.root);continue;}
 const g=new T.Group();p.root.add(g);g.name='Sedák pod hostem';
 plank(g,[.48,.06,.41],[0,.433,.008],i%2?0x92745b:0x6d5947);
 for(const x of [-.178,.178])for(const z of [-.149,.149])plank(g,[.053,.397,.05],[x,.206,z],0x55463c);
 stools48.push(g);seatsAligned48.push(p.root);
}
lean16.r.position.set(4.54,.043,9.37);lean16.r.rotation.y=.11;lean16.b.rotation.x=-.19;
const dogPee48=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xe9c452,transparent:true,opacity:.76}));scene.add(dogPee48);dogPee48.visible=false;dogPee48.frustumCulled=false;
dogPee48.geometry.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(14*3),3));
const dogPuddle48=new T.Mesh(new T.CircleGeometry(1,17),new T.MeshStandardMaterial({color:0xa78b37,transparent:true,opacity:.38,roughness:.36,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));dogPuddle48.rotation.x=-Math.PI/2;dogPuddle48.visible=false;scene.add(dogPuddle48);
let dogGag48=null,lastPet48=-90000,dogSeq48=0,poolAt48=-90000;
function dogNoise48(kind,t,play){
 if(!play||!audio||audio.state!=='running')return;
 const u=audio.currentTime+.012;
 if(kind==='bark'){
  const o=audio.createOscillator(),bp=audio.createBiquadFilter(),v=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(190,u);o.frequency.exponentialRampToValueAtTime(85,u+.19);bp.type='bandpass';bp.frequency.value=680;bp.Q.value=.75;
  v.gain.setValueAtTime(.14,u);v.gain.exponentialRampToValueAtTime(.0001,u+.22);o.connect(bp).connect(v).connect(audio.destination);o.start(u);o.stop(u+.23);soundBurst45(u,702,.155,.13);
 }else soundBurst45(u,342,.18,.20,0);
}
function startDog48(kind,t,d=dogs[dogSeq48%dogs.length]){
 if(dogGag48||!d)return false;
 dogGag48={d,kind,start:t,x:d.r.position.x,z:d.r.position.z,px:camera.position.x,pz:camera.position.z,called:false,fx:false};
 lastPet48=t;dogSeq48++;return true;
}
function dogTick48(t,play=true){
 if(!dogGag48&&game16&&!orbit&&menu16.hidden&&!firstWC42()&&!firstBar32()&&!brawl21&&!drink27&&!rScene28&&t-lastPet48>20400&&t>=localUntil21){
  const nearest=dogs.slice().sort((a,b)=>a.r.position.distanceToSquared(camera.position)-b.r.position.distanceToSquared(camera.position))[0];
  const d=Math.hypot(nearest.r.position.x-camera.position.x,nearest.r.position.z-camera.position.z);
  if(d<2.8)startDog48(['pee','bark','nip','leg'][dogSeq48%4],t,nearest);
 }
 const w=dogGag48;if(!w){dogPee48.visible=false;if(t-poolAt48>23000)dogPuddle48.visible=false;return;}
 const u=(t-w.start)/1000,d=w.d;
 if(u>=4.7||!game16||orbit||firstWC42()||Math.hypot(camera.position.x-w.px,camera.position.z-w.pz)>4.4){d.r.rotation.x=0;d.r.rotation.z=0;dogGag48=null;dogPee48.visible=false;return;}
 const dx=camera.position.x-w.x,dz=camera.position.z-w.z,len=Math.hypot(dx,dz)||1,ux=dx/len,uz=dz/len;
 let x=w.x,z=w.z,y=.031,tilt=0,turn=Math.atan2(dx,dz);
 const act=w.kind==='nip'||w.kind==='leg';
 if(act){
  const inN=Math.max(0,Math.min(1,u/.68)),out=Math.max(0,Math.min(1,(u-2.04)/2.30));
  const dist=Math.max(0,len-.44);
  x=w.x+ux*(dist*inN-(dist+1.6)*out);z=w.z+uz*(dist*inN-(dist+1.6)*out);
  tilt=w.kind==='leg'&&u>.62&&u<1.98?-.90*Math.sin(Math.PI*(u-.62)/1.36):0;
  y+=Math.abs(tilt)*.18;
  turn+=out>0?Math.PI:0;
  if(!w.fx&&u>.56){w.fx=true;dogNoise48(w.kind==='nip'?'growl':'bark',t,play);}
  if(!w.called&&u>.95&&u<3.1){w.called=true;speakBeer32('Ty','Ty hajzle, necháš ho?',t,2.4);if(play)playLocal43(dogVoice48,.86,true);}
 }else if(w.kind==='bark'){
  y+=.07*Math.max(0,Math.sin(u*11))*(u<2.4?1:0);
  if((!w.fx&&u>.27)||(w.fx===1&&u>1.17)){w.fx=(w.fx||0)+1;dogNoise48('bark',t,play);}
 }
 d.r.position.set(x,y,z);d.r.rotation.set(tilt,turn,0);
 d.head.rotation.x=w.kind==='bark'?-.12*Math.abs(Math.sin(u*10)):-.11;d.tail.rotation.y=.61*Math.sin(u*13);
 for(const [i,g] of d.legs.entries())g.rotation.x=act?.64*Math.sin(u*20+i*1.6):w.kind==='pee'&&i===3?.62:0;
 dogPee48.visible=w.kind==='pee'&&u>.62&&u<2.82;
 if(dogPee48.visible){
  const sx=x-ux*.18,sz=z-uz*.18,ex=sx+uz*.49,ez=sz-ux*.49,a=dogPee48.geometry.getAttribute('position');
  for(let i=0;i<14;i++){const f=i/13;a.setXYZ(i,sx+(ex-sx)*f,y+.223+.071*Math.sin(Math.PI*f)-.174*f*f,sz+(ez-sz)*f);}
  a.needsUpdate=true;dogPuddle48.position.set(ex,.078,ez);dogPuddle48.visible=true;
  dogPuddle48.scale.set(.12+.065*u,.12+.038*u,1);poolAt48=t;
 }
}

// V49: a voluntary, off-camera WC gag. No injection animation or procedure.
const stall49=stall;
stall49.r.name='Pankáč u kabinky';
stall49.b.children[1].material=mat(0x302d32);stall49.b.children[2].material=mat(0x302d32);
for(const a of stall49.arms){a.children[0].material=mat(0x302d32);}
stall49.hh.children[1].visible=false;
for(let i=0;i<8;i++){const o=ovalLocal(stall49.hh,[.025,.057,.032],[0,.124,-.082+i*.025],[0x745579,0x765367,0x805974][i%3]);o.rotation.x=-.19+i*.038;}
const patch49=plank(stall49.b,[.098,.070,.019],[-.099,.382,.123],0x835477);patch49.rotation.z=-.12;
const wcScenario49={name:'Pankáč u kabinky',actor:stall49,type:'stall49'};
interaction21.push(wcScenario49);
nameplate20('Pankáč u kabinky',()=>stall49.r.position,1.66,'#c9a6cd',4.2);
const recover49=document.getElementById('recoverVoice49');
const tiltPane49=document.createElement('div');tiltPane49.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(ellipse at 50% 49%,#0000 29%,#34264948 69%,#141527a0 100%)';tiltPane49.hidden=true;document.body.append(tiltPane49);
const spotMess49=new T.Mesh(new T.PlaneGeometry(.76,.49),new T.MeshBasicMaterial({map:fogTex,color:0x958656,transparent:true,opacity:.65,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));spotMess49.rotation.x=-Math.PI/2;spotMess49.visible=false;scene.add(spotMess49);
const splashes49=Array.from({length:12},(_,i)=>{const a=new T.Mesh(new T.SphereGeometry(.021+i%3*.006,7,5),mat(i%2?0xa48b62:0x9b865e));a.visible=false;scene.add(a);return a;});
let session49=null,floorMessAt49=-80000;
function canStall49(){
 if(!game16||!firstWC42()||brawl21||drink27||rScene28||wcDoing42||session49)return false;
 const a=stall49.r.position,d=Math.hypot(camera.position.x-a.x,camera.position.z-a.z);
 return camera.position.x>11.05&&camera.position.z<-11.98&&d<1.17;
}
function startStall49(t=performance.now()){
 if(!canStall49())return false;
 session49={start:t,x:camera.position.x,z:camera.position.z,yaw,face:pitch,spat:false};
 toneStall49(t);
 return true;
}
function toneStall49(t){speakBeer32('Pankáč','Tak si sedni, kámo.',t,1.7);}
function locker49(t){return !!session49&&t-session49.start>=1850&&t-session49.start<14980;}
function stopStall49(){
 session49=null;tiltPane49.hidden=true;tiltPane49.style.opacity='0';R.domElement.style.removeProperty('filter');
 for(const a of splashes49)a.visible=false;
}
function stallTick49(t,play=true){
 if(!session49){if(t-floorMessAt49>18000)spotMess49.visible=false;return;}
 const s=session49,u=Math.max(0,(t-s.start)/1000);
 if(!game16||orbit||!firstWC42()){stopStall49();return;}
 if(u>=15){
  yaw=s.yaw;pitch=s.face;cameraView();camera.position.y=1.68+floorAt(camera.position.x,camera.position.z);
  stopStall49();
  scoped55(stoolHost65.r,()=>{speakBeer32('Ty','Ty vole, to byla síla. Fakt… fakt dobrá střela.',t,4.0);
  if(play)playLocal43(recover49,.88,true);});
  return;
 }
 const curtain=u<1.7?Math.max(0,1-Math.abs(u-.76)/.72):0;
 const down=u>=2.15?Math.max(0,Math.min(1,(u-2.15)*.71,(15-u)*.60)):0;
 const nausea=Math.max(0,Math.min(1,(u-1.11)*.72,(15-u)*.38));
 tiltPane49.hidden=false;tiltPane49.style.background=curtain>.03?'#08080b':'radial-gradient(ellipse at 50% 49%,#0000 29%,#34264948 69%,#141527a0 100%)';
 tiltPane49.style.opacity=String(Math.max(curtain*.99,nausea*.73));
 R.domElement.style.filter='blur('+(nausea*(1.85+1.25*Math.sin(u*3.1)))+'px) saturate('+(1-.32*nausea)+')';
 camera.rotation.z=.40*down+.097*nausea*Math.sin(u*4.2);
 camera.position.y=1.68+floorAt(camera.position.x,camera.position.z)-1.21*down;
 if(u>=1.9&&u<3.2&&!s.spat){
  s.spat=true;floorMessAt49=t;spotMess49.visible=true;
  const x=s.x-.38*Math.sin(s.yaw),z=s.z-.40*Math.cos(s.yaw);spotMess49.position.set(x,.081,z);
  if(play)scoped55(stoolHost65.r,()=>playLocal43(document.getElementById('retchVoice43'),.71,true));
 }
 for(const [i,p] of splashes49.entries()){
  const a=u-2.0-i*.027;
  p.visible=a>=0&&a<.45;
  if(p.visible)p.position.set(s.x+.17*Math.sin(i*2.39)-Math.sin(s.yaw)*a*.52,.69-a*a*3.55,s.z+.10*Math.cos(i*2.39)-Math.cos(s.yaw)*a*.54);
 }
}

// V50: three-person cypher with home-made voices and original guest verses.
const mich50=person(24.07,-11.33,.047,2,'street',.16);
const maniak50=person(27.43,-11.47,.047,3,'street',-.16);
mich50.r.name='Michajlov';maniak50.r.name='Maniak';
mich50.r.scale.set(1.055,1.10,1.04);maniak50.r.scale.set(.98,1.07,1.00);
const michSkin50=0xbb9079,michBlack50=0x23252b,maniakSkin50=0xc39b81,redT50=0xac303b;
mich50.hh.children[0].material=mat(michSkin50);mich50.hh.children[1].visible=false;
ovalLocal(mich50.hh,[.079,.036,.013],[0,-.078,.091],0x987466);
for(const s of [-1,1]){
 const m=ovalLocal(mich50.hh,[.027,.004,.009],[s*.036,-.047,.108],0x9b7668);m.rotation.z=s*.16;
 ovalLocal(mich50.hh,[.017,.030,.018],[s*.121,-.01,-.013],michSkin50);
}
ovalLocal(mich50.hh,[.024,.037,.020],[0,-.019,.110],michSkin50);
mich50.b.children[1].material=mat(michBlack50);mich50.b.children[2].material=mat(michBlack50);
ovalLocal(mich50.b,[.137,.103,.119],[0,.491,-.070],0x32353e);
plank(mich50.b,[.010,.42,.015],[0,.269,.132],0x82858b);
for(const [i,a] of mich50.arms.entries()){
 a.children[0].material=mat(michBlack50);a.children[1].material=mat(michBlack50);a.children[2].material=mat(michSkin50);
 const s=i?1:-1;limb(a,[s*.035,-.028,.051],[s*.053,-.197,.076],.014,0xd4d8d9);
 limb(a,[s*.053,-.197,.076],[s*.035,-.284,.164],.013,0xb7bdca);
 for(let j=0;j<4;j++)plank(a,[.020,.012,.007],[s*.041,-.045-j*.041,.067+j*.007],j%2?0x465b78:0xcad3dd);
}
for(const a of mich50.legs){a.children[0].material=mat(0x383c46);a.children[1].material=mat(0x2d313f);a.children[2].material=mat(0xc9ccd1);}
const michBadge50=plank(mich50.b,[.080,.018,.013],[-.092,.361,.129],0xe8e8e0);
maniak50.hh.children[0].material=mat(maniakSkin50);maniak50.hh.children[1].visible=false;
ovalLocal(maniak50.hh,[.131,.046,.111],[0,.114,-.025],0xc9bd8f);
const blue50=[];
for(let i=0;i<9;i++){
 const a=-.88+i*.219;
 blue50.push([Math.sin(a)*.118,.150-.032*Math.abs(Math.sin(a)),.067-.018*Math.abs(i-4)]);
}
lock31(maniak50.hh,blue50,.013,0x354476);
for(const s of [-1,1]){
 ovalLocal(maniak50.hh,[.018,.032,.019],[s*.119,-.011,-.005],maniakSkin50);
 ovalLocal(maniak50.hh,[.006,.008,.006],[s*.124,-.031,.009],0xc7c8bc);
 const b=ovalLocal(maniak50.hh,[.027,.007,.012],[s*.053,.040,.092],0x8e765d);b.rotation.z=s*.18;
}
ovalLocal(maniak50.hh,[.023,.039,.020],[0,-.014,.109],maniakSkin50);
maniak50.b.children[1].material=mat(redT50);maniak50.b.children[2].material=mat(redT50);
ovalLocal(maniak50.b,[.096,.072,.077],[0,.538,.025],0xb43742);
for(let i=0;i<13;i++){
 const x=(i-6)*.014;
 ovalLocal(maniak50.b,[.007,.006,.006],[x,.433+ x*x*7,.136],0xb3aaaa).castShadow=false;
}
for(const a of maniak50.arms){a.children[0].material=mat(redT50);a.children[1].material=mat(redT50);a.children[2].material=mat(0x262529);}
for(const a of maniak50.legs){a.children[0].material=mat(0x32333c);a.children[1].material=mat(0x272a35);a.children[2].material=mat(0xaea9a8);}
for(const actor of [mich50,maniak50]){
 const mic=new T.Group();actor.arms[0].add(mic);mic.position.set(-.008,-.287,.193);
 limb(mic,[0,0,0],[0,.161,0],.024,0x2b2b30);ovalLocal(mic,[.033,.043,.033],[0,.163,0],0xb1b1b2);
}
nameplate20('Michajlov',()=>mich50.r.position,2.01,'#c7cfe3',17);
nameplate20('Maniak',()=>maniak50.r.position,1.98,'#e7959d',17);
const scCypher50=document.getElementById('cypherSc50'),michVoice50=document.getElementById('michVoice50'),maniakVoice50=document.getElementById('maniakVoice50');
const deck50=[
 {name:'MC Scissal',actor:mc12,clip:scCypher50,line:'Naše věc crew, brněnský reprezent! Naše věc crew, brněnský reprezent! Naše věc crew. Brno hardcore!',dur:6.12},
 {name:'Michajlov',actor:mich50,clip:michVoice50,line:"150 let na scéně piští Zagorová\nA 2 roky už nechlastá Iveta Bartošová\nKde se chlapi poperou ví piču Pepa Vojtek\nMichal David jede nonstop hovna, tak ahojte",dur:15.977021},
 {name:'Maniak',actor:maniak50,clip:maniakVoice50,line:"Hej pussy, tvůj rap zní jako by ses nám udusil,\nnež vlezeš k majku, vyndej si, prosím, kokot z pusy.",dur:9.053979}
];
addVisitor41('Michajlov','Rapper v tmavé bundě',mich50,michVoice50);
addVisitor41('Maniak','Rapper s červeným rolákem',maniak50,maniakVoice50);
interaction21.push({name:'Michajlov',actor:mich50,type:'mich50'},{name:'Maniak',actor:maniak50,type:'maniak50'});
let cypher50=null,lastCypher50=-90000,stageReady50=true,solo50=null;
function rap50(slot,t,play=true){
 if(!slot||isChosen40(slot.actor)||busyV70(t))return false;
 const a=slot.clip,len=Number.isFinite(a?.duration)?a.duration:slot.dur;
 const before=localUntil21;scoped55(null,()=>speakBeer32(slot.name,slot.line,t,len+.32));if(localUntil21===before)return false;solo50={slot,until:t+len*1000+330};
 if(play){if(a){a.currentTime=0;a.volume=.95;scoped55(null,()=>a.play()).catch(()=>rastaSpeak(slot.line,1.08,1));}else rastaSpeak(slot.line,1.08,1);}
 return true;
}
function startCypher50(t=performance.now(),play=true){
 if(cypher50)return false;
 const cast=deck50.filter(d=>!isChosen40(d.actor));if(!cast.length)return false;
 cypher50={cast,i:0,next:t,cur:null};lastCypher50=t;stageReady50=false;
 if(play&&!music)setMusic(true);
 return true;
}
function cypherTick50(t,play=true){
 const d=xy45(25.71,-10.65);
 if(d>8.5)stageReady50=true;
 if(false&&eligible55(selectGroup55(deck50.map(x=>x.actor)),t)&&d<5.55&&game16&&!orbit&&menu16.hidden&&stageReady50&&!cypher50&&t-lastCypher50>35000&&!act21&&!drink27&&!rScene28&&!brawl21&&t>=localUntil21)
  startCypher50(t,play);
 const seq=cypher50;
 if(seq){
  if(!game16||orbit||d>13.0)cypher50=null;
  else {
   mcClip20.volume=0;
   if(t>=seq.next&&(!play||(!currentV48&&!voicesQ48.length))){
    while(seq.i<seq.cast.length&&isChosen40(seq.cast[seq.i].actor))seq.i++;
    if(seq.i>=seq.cast.length){cypher50=null;}
    else{
     const slot=seq.cast[seq.i++];seq.cur=slot;
     rap50(slot,t,play);
     seq.next=t+1000*(Number.isFinite(slot.clip?.duration)?slot.clip.duration:slot.dur)+460;
    }
   }
  }
 }
 const w=t*.001*(88/60)*Math.PI*2;
 for(const [i,p] of [mich50,maniak50].entries()){
  if(isChosen40(p)||brawl21?.n===p)continue;
  const on=solo50?.slot?.actor===p&&t<solo50.until,b=on?1:.37;
  p.b.position.y=.79+.045*Math.abs(Math.sin(w+i))*b;p.b.rotation.z=.111*Math.sin(w*.51+i)*b;
  p.hh.rotation.x=.114*Math.sin(w+i)*b;p.hh.rotation.y=.18*Math.sin(w*.44+i);
  p.arms[0].rotation.x=on?-1.26+.15*Math.sin(w*.64+i):-.36+.11*Math.sin(w*.57+i);
  p.arms[1].rotation.x=-.44-(on?.57:.18)*Math.sin(w*.68+i);
  p.mouth.scale.y=.008+.021*b*Math.max(0,Math.sin(t*.027+i));
 }
 if(solo50&&t<solo50.until){
  mcClip20.volume=0;
  if(solo50.slot.actor===mc12&&!isChosen40(mc12))mc12.arms[0].rotation.x=-1.24+.12*Math.sin(w);
 }
}
const cycSpot50=document.createElement('button');cycSpot50.textContent='Stage · MC Scissal, Michajlov a Maniak';document.getElementById('mapPanel21').append(cycSpot50);
cycSpot50.onclick=()=>{choose('cypher50');document.getElementById('mapPanel21').hidden=true;if(game16){requestLook27();}};


const clip51=id=>document.getElementById(id);
function say51(w,l,t,dur,clip=null,play=true){speakBeer32(w,l,t,dur);if(clip&&play){clip.currentTime=0;clip.volume=.88;clip.play().catch(()=>{});}}
const dubbed77={"More, pusť tam Rytmuse. Rytmus je kápo.": ["fbb-v77-cs-00.mp3", 3.88], "Ne, já poslouchám Refewa, more.": ["fbb-v77-cs-01.mp3", 2.92], "Jo, ten taky zabil.": ["fbb-v77-cs-02.mp3", 1.85], "Smažák v housce, smažák v housce! To dobíjí, to dobíjí, dej si!": ["fbb-v77-cs-03.mp3", 5.49], "Nechceš pikénko?": ["fbb-v77-cs-04.mp3", 1.72], "Hele, krasavče, nechceš si užít? Udělám ti potěšení, jestli máš nějakou nedokouřenou cigaretu nebo pár vajglů, který si můžu vyklepat. Můžeme mít koitus.": ["fbb-v77-cs-05.mp3", 12.59], "Hej, nemáš nějakej drobák?": ["fbb-v77-cs-06.mp3", 2.48], "Jako na jídlo?": ["fbb-v77-cs-07.mp3", 1.4], "Ne, na vodku, píčo. Naval.": ["fbb-v77-cs-08.mp3", 2.96], "Ha ha ha!": ["fbb-v77-cs-09.mp3", 1.27], "Prosím, prosím, nedělejte problémy. Já budu mít průšvih u šéfa. Já si tuhle práci musím udržet. Tak prosím, buďte slušní.": ["fbb-v77-cs-10.mp3", 10.8], "Punťo, trhej! Trhej a přines!": ["fbb-v77-cs-11.mp3", 2.96], "Au, au, jau! Pomoc, policie!": ["fbb-v77-cs-12.mp3", 3.03], "Hej, more, jdi do píči.": ["fbb-v77-cs-13.mp3", 2.3], "Nebo ti prokleju mámu.": ["fbb-v77-cs-14.mp3", 2.06], "Já jsem Matrix Steel, legenda z Hroznové Lhoty. Mám rád rohlík s Nutellou.": ["fbb-v77-cs-15.mp3", 6.27], "Hej, nechceš vodku, kámo? Je sice hnusná, ale já ji piju hodně. Musím. Ona ke mně mluví.": ["fbb-v77-cs-16.mp3", 7.84], "Počkej, už mi zase volá babička. Já už jsem jí říkal, že jsem samozřejmě před domem a čekám na ni. A ona mi volá, kde jsem. Ale ona bohužel bydlí v Českém Krumlově. Jsem ji vyaceroval.": ["fbb-v77-cs-17.mp3", 14.74], "Hej, Pavre, teďka si nenakadíš do ruky a nesmíš to.": ["fbb-v77-cs-18.mp3", 4.16], "Jasný, pohoda. To jsem ještě dneska nedělal zrovna.": ["fbb-v77-cs-19.mp3", 4.48], "Eniky beniky cecíky cé, všechny prsa jsou krásné.": ["fbb-v77-cs-20.mp3", 4.28], "Tak, a teď si vás kúpím všecky!": ["fbb-v77-cs-21.mp3", 2.89], "Tady se bude kůřit jen z komína!": ["fbb-v77-cs-22.mp3", 2.87], "Vidím vojáky z druhé světové války. Moje teplá moč mě zahřeje, abych přežila.": ["fbb-v77-cs-23.mp3", 6.71], "Zdeno! Zdeno!": ["fbb-v77-cs-24.mp3", 1.88], "Sakra, špekáček!": ["fbb-v77-cs-25.mp3", 1.92], "Hele, ta Dráha je super. Hlavně ať sem nechodí cigoši, protože oni berou jenom dávky a kradou peníze nám daňovým poplatníkům. Já sice daně neplatím, ale mohl bych.": ["fbb-v77-cs-26.mp3", 12.28], "Hele, ty fašoune, co tady vůbec chceš? Běž si za svýma vyholenýma klukama a neobtěžuj slušný lidi, ty luzere.": ["fbb-v77-cs-27.mp3", 8.1], "Jo, skap a odpal, píčo.": ["fbb-v77-cs-28.mp3", 2.48], "Já jsem Johnny Knoxville a tohle je Jackass!": ["fbb-v77-cs-29.mp3", 3.8], "Jestli chceš, někoho pro tebe zbiju.": ["fbb-v77-cs-30.mp3", 2.98], "Jé, myš!": ["fbb-v77-cs-31.mp3", 1.35], "Au!": ["fbb-v77-cs-32.mp3", 0.83], "Vítej na Dráze. Ještě mám Dráhu dvě, tam to teď rozjíždím, tak tam to bude taky velký. No začli sem chodit náckové. K nám, chápeš to? K nám skejťákům. Neuvěřitelný. A pankáčům.": ["fbb-v77-cs-33.mp3", 14.85], "Underground forever. Zdar!": ["fbb-v77-cs-34.mp3", 2.87], "My jsme z Prahé! Přijeli jsme k vám na venkov, do tý vaší obydlený zatáčky. Ale je tu hezky, ani nám to zas tolik nevadí.": ["fbb-v77-cs-35.mp3", 9.08], "My jsme z Prahé. Přijeli jsme k vám na venkov, do tý vaší obydlený zatáčky. Ale je tu hezky, ani nám to zas tolik nevadí.": ["fbb-v77-cs-36.mp3", 9.1], "To nevadí, že jste z Prahy. Do držky dostanete i tak.": ["fbb-v77-cs-37.mp3", 4.49], "Tož povídejte, chcete-li vůbec cokoliv vyjevit!": ["fbb-v77-cs-38.mp3", 3.98], "Ty jo, to je škopek. Špica!": ["fbb-v77-cs-39.mp3", 2.73], "Ty šupáku!": ["fbb-v77-cs-40.mp3", 1.29], "Jo, to je žrádlo. Snad mě zase nikdo nevyfotí. Když tak mi aspoň zbude moje HHCčko, můj milášek.": ["fbb-v77-cs-41.mp3", 8.3], "Ty jo, to byla kalba. A to jsem začal v Plzni včera. Kde to jsem?": ["fbb-v77-cs-42.mp3", 5.56], "Jé, krysa!": ["fbb-v77-cs-43.mp3", 1.43]};
Object.assign(dubbed77,{"Hej, Pavre, že si nenakadíš do ruky a nesníš to?":["ondra-gag-v773.mp3",4.54],"Jasný, pohoda. To jsem ještě dneska neměl.":["pawr-gag-v773.mp3",4.142],"Hej, chceš nějaký barvy ve spreji?":["ondra-spreje-v773.mp3",3.146],"Dnes jsem sežral svoje hovno.":["pawr-dnes-v773.mp3",2.793]});
Object.assign(dubbed77,{"My jsme Kubča a Oník a máme rádi sebe i ostatní kluky.":["../v101/hlas-brada-v94.mp3",5.527]});
Object.assign(dubbed77,{"Ty jo, Rytmus dobře dává, more.": ["hlavak-replika-0-v775.mp3", 3.134708], "Hej, more, nemáš cigu?": ["hlavak-replika-1-v775.mp3", 2.658688], "Hele, nepůjčíš mi pět korun? Vrátím ti to, fakt.": ["hlavak-replika-2-v775.mp3", 5.572792]},{"Vlak na páté koleji do Mikulova, rodiště El Niña, už stojí. Odjezd v šestnáct nula jedna z první koleje.": ["hlavak-rozhlas-v775.mp3", 9.765542], "Au! Proč jste mě znetvořili? Vy už jste mě tu znetvořili minule!": ["hlavak-security-au-v775.mp3", 6.397104]});
Object.assign(dubbed77,{"Bacha, kémo, spěchám na šalinu. A pak na škopek na Dráhu!": ["hlavak-chodec-0-v775.mp3", 5.793375], "Su tu na čas. Akorát ta šalina ne.": ["hlavak-chodec-1-v775.mp3", 3.924188], "Kémo, v Brně se neztratíš. Maximálně skončíš v Bystrcu.": ["hlavak-chodec-2-v775.mp3", 6.072021]});
Object.assign(dubbed77,{"Já jsem Johnny Knoxville a tohle je…": ["johnny-uvod-v776.mp3", 3.3785], "Jackass!": ["johnny-jackass-v776.mp3", 1.323542]});
Object.assign(dubbed77,{"A co jsem to sežral?": ["hlavak-co-jsem-sezral-v778.mp3", 2.233292]});
Object.assign(dubbed77,{"Hej Esto, ukážeš mi dnes tu tvoji kouzelnou fintu?":["../v84/eliska-hlaska-v83.mp3",4.797375],"Hej Eli, já teď zrovna vymaloval strop.":["../v84/esto-odpoved-v83.mp3",3.915208]});
Object.assign(dubbed77,{"Zdar! Chceš nějaký spreje kámo? Klidně se rozhlídni a pak mi řekni.":["../v84/david-graff-v84.mp3",6.898],"Čaau! Pojď za náma. Tak jaká? Povídej, přeháněj! Jinak už to máš nachystaný bro.":["../v84/beny-graff-v84.mp3",9.113104]});
Object.assign(dubbed77,{"Já tě tak milovánkuju acerku můj. Mucki muck.":["../v84/nelly-v84.mp3",5.261771]});
Object.assign(dubbed77,{"Panebože, pozor! Áááááá!":["../v85/ridic-pozor-v85.mp3",3.293875],"Auuuuuuuu! Jauvajs!":["../v85/parodie-jauvajs-v85.mp3",2.253604]});
const dubClip77=new Map();dubbed77['Koupil jsem si umělou vagínu, kurva.']=['zavis-player-v77.mp3',3.65];dubbed77['Au, au! Do koulí ne!']=['kick-player-v77.mp3',2.20];
dubbed77[timoTextForDub78()] = ['timo-player-v77.mp3',3.95];
function timoTextForDub78(){return 'Ty jo, hele, to je Timo. Kdo to asi je?';}
function lineLen77(line,expected){
 const q=dubbed77[line];return q?Math.max(expected,q[1]/1.16+.11):expected;
}
function sayCZ77(w,l,t,dur,play=true,rate=1,pitch=1){if(w==='Ty'&&playerIndex>=0){rate=.88+((playerIndex*7)%27)/100;pitch=.78+((playerIndex*11)%45)/100;}
 const before=localUntil21,meta=dubbed77[l],span=lineLen77(l,dur);
 speakBeer32(w,l,t,span);
 if(!play||localUntil21===before)return;
 if(meta){
  let a=dubClip77.get(l);if(!a){a=new Audio(meta[0]);a.preload='none';installVoice48(a);dubClip77.set(l,a);}
  a.currentTime=0;a.volume=.91;a.playbackRate=T.MathUtils.clamp(meta[1]/Math.max(.5,dur),1,1.16);
  a.play().catch(()=>rastaSpeak(l,rate,pitch));
 }else if(!currentV48)rastaSpeak(l,rate,pitch);
}
function sayNew92(w,l,t,dur,play=true,rate=1,pitch=1){if(!talk21.hidden&&t<localUntil21&&talk21.querySelector('span')?.textContent===l)return;const before=localUntil21;sayCZ77(w,l,t,dur,play,rate,pitch);if(!play||localUntil21===before||dubbed77[l]||currentV48)return;try{const synth=window.speechSynthesis;if(!synth||synth.speaking||typeof SpeechSynthesisUtterance==='undefined')return;const u=new SpeechSynthesisUtterance(l);u.lang='cs-CZ';const cs=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith('cs'));if(cs)u.voice=cs;u.rate=rate;u.pitch=pitch;u.volume=.96;synth.speak(u);}catch{}}
function note51(a,label,h=2.15){a.r.name=label;nameplate20(label,()=>a.r.position,h,'#ead594',12);}
function tint51(a,shirt,skin=0xc39c7c,pants=0x323234){a.hh.children[0].material=mat(skin);a.b.children[1].material=mat(shirt);a.b.children[2].material=mat(shirt);for(const q of a.arms){q.children[0].material=mat(shirt);q.children[1].material=mat(skin);q.children[2].material=mat(skin);}for(const q of a.legs){q.children[0].material=mat(pants);q.children[1].material=mat(pants);}}
function addMap51(label,view,trigger){const panel=document.getElementById('mapPanel21'),k=document.createElement('button');k.textContent=label;panel.append(k);k.onclick=()=>{choose(view);panel.hidden=true;if(game16){requestLook27();trigger?.();}};}
const franta51=person(52.4,22.45,.048,2,'street',-.25);
tint51(franta51,0xc79974,0xc79974,0x263038);franta51.r.scale.set(1.29,1.12,1.17);
franta51.hh.children[1].visible=false;
ovalLocal(franta51.hh,[.131,.061,.116],[0,.109,-.013],0x3c2a22);
ovalLocal(franta51.hh,[.104,.026,.033],[0,-.045,.098],0x613f2c);
for(const [i,s] of [-1,1].entries()){
 ovalLocal(franta51.b,[.112,.119,.088],[s*.087,.332,.093],0xc99572);
 ovalLocal(franta51.arms[i],[.069,.095,.074],[s*.031,-.094,.018],0xbd8864);
 plank(franta51.arms[i],[.094,.082,.084],[s*.009,-.269,.151],0x24201f);
 for(let j=0;j<3;j++)ovalLocal(franta51.arms[i],[.010,.010,.008],[(j-1)*.025,-.265,.193],0x9b947e);
 plank(franta51.legs[i],[.035,.52,.025],[s*.075,-.31,.048],0xa48746);
}
plank(franta51.b,[.37,.092,.225],[0,.021,.022],0x4d3023);
plank(franta51.b,[.112,.065,.016],[0,.022,.142],0xad8243);
const bell51=new T.Group();franta51.r.add(bell51);
limb(bell51,[-.54,0,0],[.54,0,0],.022,0x8a8683);
for(const s of [-1,1])for(let j=0;j<3;j++){const h=new T.Mesh(new T.CylinderGeometry(.15-j*.022,.15-j*.022,.067,20),mat(j?0x3c3d3a:0x2a292b));bell51.add(h);h.rotation.z=Math.PI/2;h.position.x=s*(.38+j*.065);h.castShadow=true}
note51(franta51,'Franta Kocourek');addVisitor41('Franta Kocourek','Brněnskej silák',franta51,null);interaction21.push({name:'Franta Kocourek',actor:franta51,type:'franta77'});
addMap51('Franta Kocourek · činky','franta51');
let frantaLast77=-25000;
const zavName51='Záviš, kníže pornofolku',zav51=person(-19.42,-27.1,.055,4,'street',-.43);
note51(zav51,zavName51);tint51(zav51,0x202126,0xbd967b,0x3c4248);zav51.hh.children[1].visible=false;
ovalLocal(zav51.hh,[.13,.061,.119],[0,.104,-.034],0x76716d);
for(const side of [-1,1])for(let j=0;j<7;j++)lock31(zav51.hh,[[side*(.08+j*.008),.084,-.06],[side*(.119+j*.005),-.02,-.052],[side*(.124+j*.006),-.148,-.046],[side*(.146+j*.005),-.205-j*.01,-.05]],.011,[0x777470,0x9a9287,0x544d48][j%3]);
ovalLocal(zav51.hh,[.091,.102,.049],[0,-.119,.081],0x9a9182);
ovalLocal(zav51.hh,[.080,.025,.025],[0,-.04,.104],0xa39b8e);
for(let j=0;j<6;j++)limb(zav51.hh,[(j-2.5)*.026,-.074,.12],[(j-2.5)*.021,-.207+(j%2)*.018,.081],.012,[0x8e867a,0xb0a497,0x5c5145][j%3]);
const guit51=new T.Group();zav51.b.add(guit51);guit51.position.set(-.080,.248,.197);guit51.rotation.z=.31;
const shp51=new T.Shape();shp51.moveTo(-.26,0);shp51.bezierCurveTo(-.26,.28,-.06,.22,-.027,.158);shp51.bezierCurveTo(.019,.087,.07,.155,.14,.145);shp51.bezierCurveTo(.25,.138,.25,-.144,.14,-.145);shp51.bezierCurveTo(.07,-.155,.017,-.089,-.027,-.158);shp51.bezierCurveTo(-.105,-.256,-.26,-.225,-.26,0);
const gtBody51=new T.Mesh(new T.ExtrudeGeometry(shp51,{depth:.062,bevelEnabled:true,bevelThickness:.006,bevelSize:.008,bevelSegments:2,steps:1}),mat(0xbb8143));guit51.add(gtBody51);gtBody51.castShadow=true;
const hole51=new T.Mesh(new T.CircleGeometry(.058,24),mat(0x302018));guit51.add(hole51);hole51.position.set(.051,0,.074);
plank(guit51,[.46,.060,.034],[.404,0,.042],0x50342a);plank(guit51,[.10,.086,.04],[.646,0,.041],0x51382b);
plank(guit51,[.030,.094,.013],[-.12,0,.071],0x513228);
for(let i=0;i<6;i++)limb(guit51,[-.114,(i-2.5)*.009,.081],[.676,(i-2.5)*.007,.071],.0009,0xc9bb9a);
for(let i=0;i<11;i++)plank(guit51,[.0035,.063,.003],[.206+i*.037,0,.064],0xc1aa83);
addVisitor41(zavName51,'Kytarista',zav51,null);
addMap51('Záviš · kytara','zavis51',()=>{askedZav51=true;});
let ctx51=null,spoken51=null,askedZav51=false,zavUntil51=0,zavNext51=0,zavChord51=0;
function pluck51(notes){
 try{ctx51??=new (window.AudioContext||window.webkitAudioContext)();if(ctx51.state!=='running')ctx51.resume().catch(()=>{});const rate=ctx51.sampleRate;
 notes.forEach((f,i)=>{const count=Math.ceil(rate*1.1),n=Math.max(2,Math.round(rate/f)),b=ctx51.createBuffer(1,count,rate),v=b.getChannelData(0);for(let j=0;j<n;j++)v[j]=(Math.random()*2-1)*.15;for(let j=n;j<count;j++)v[j]=.498*(v[j-n]+v[j-n+1]);const src=ctx51.createBufferSource(),g=ctx51.createGain();g.gain.value=(voicePriority59()?(i===0?.039:.022):(i===0?.10:.058))*Math.max(.20,1-Math.hypot(camera.position.x-zav51.r.position.x,camera.position.z-zav51.r.position.z)/10);src.buffer=b;src.connect(g);g.connect(ctx51.destination);src.start(ctx51.currentTime+i*.03);});
 }catch{}
}
const lyric51='Koupil jsem si umělou vagínu, kurva.';
function playZav51(t,play=true){
 if(isChosen40(zav51)||t<zavUntil51)return false;
 const before=localUntil21;sayCZ77(zavName51,lyric51,t,4.2,play,.90,.86);if(localUntil21===before)return false;
 zavUntil51=t+5400;zavNext51=t;zavChord51=0;
 return true;
}
const car51=trafficCar(-77,16.3,1), cyclist51=person(-12,10,.065,3,'street',0),driver51=person(-12,10,.055,1,'street',0);
const roadX51=-30.25,roadZ51=-5.85;
const bike51=new T.Group();scene.add(bike51);
for(const x of [-.54,.54]){
 const w=new T.Mesh(new T.TorusGeometry(.298,.029,9,24),mat(0x212124));bike51.add(w);w.position.set(x,.31,0);
 for(let i=0;i<8;i++){const a=i*.785;limb(bike51,[x,.31,0],[x+Math.cos(a)*.265,.31+Math.sin(a)*.265,0],.004,0x92908a);}
}
for(const [x,y,a,b] of [[-.54,.32,-.23,.77],[-.23,.77,.32,.78],[.32,.78,0,.38],[0,.38,-.54,.32],[0,.38,-.23,.77],[.32,.78,.54,.32]])limb(bike51,[x,y,0],[a,b,0],.024,0x6593a3);
limb(bike51,[.31,.76,0],[.33,.95,0],.017,0x3d3d3d);limb(bike51,[.33,.95,-.16],[.33,.95,.16],.015,0x3d3d3d);
plank(bike51,[.22,.037,.14],[-.25,.80,0],0x272528);
ovalLocal(cyclist51.hh,[.147,.074,.127],[0,.100,-.007],0x88aa50);
tint51(cyclist51,0xcab251,0xb98b6f,0x2d3d46);tint51(driver51,0x3a3835);
const blood51=new T.Group();scene.add(blood51);blood51.position.set(roadX51+1.05,.112,roadZ51-.35);
const drops51=[];
for(let i=0;i<17;i++){const a=i*2.39996,rr=.04+(i/16)*.79;const o=new T.Mesh(new T.CircleGeometry(i<3?.25:.024+(i%4)*.026,13),mat(i%2?0x701720:0x8c1d29));blood51.add(o);o.rotation.x=-Math.PI/2;o.position.set(Math.sin(a)*rr,i*.0002,Math.cos(a)*rr);o.scale.x=1.6;}
for(let i=0;i<9;i++){const k=i*2.39996;const o=ovalLocal(scene,[.022,.022,.024],[0,0,0],0xb1222e);o.visible=false;drops51.push({o,k});}
const stainsBody51=[];for(let i=0;i<6;i++){const o=ovalLocal(cyclist51.b,[.030+(i%3)*.008,.026,.013],[-.11+i*.040,.28+.075*Math.sin(i),.123],0x8c252c);o.visible=false;stainsBody51.push(o);}
car51.g.visible=bike51.visible=cyclist51.r.visible=driver51.r.visible=blood51.visible=false;
let road51=null,roadDone51=false,roadAsk51=false;
function startRoad51(t=performance.now(),again=false){
 if(road51||roadDone51&&!again)return false;
 if(car51.g.position.x!==-77)car51.g.position.set(-77,0,roadZ51);
 road51={t,shouted:false,said:false};roadDone51=true;return true;
}
addMap51('U hlavní brány · cyklista','crash51',()=>roadAsk51=true);
function roadTick51(t,play=true){
 if(!road51&&game16&&!orbit&&menu16.hidden&&!currentV48&&!voicesQ48.length&&t>=localUntil21){
  const px=camera.position.x,pz=camera.position.z;
  if(roadAsk51||(px>-29.9&&px<-23.7&&pz>-9.1&&pz<-3.30&&Math.sin(yaw)>.25)){
   if(startRoad51(t,roadAsk51))roadAsk51=false;
  }
 }
 if(!road51)return;
 const e=(t-road51.t)/1000,hit=e>=1.55,fall=T.MathUtils.clamp((e-1.55)/.54,0,1);
 car51.g.visible=bike51.visible=cyclist51.r.visible=true;
 blood51.visible=hit;blood51.scale.setScalar(Math.max(.12,Math.min(1,(e-1.55)*1.25)));
 stainsBody51.forEach(o=>o.visible=hit);
 const dist=-10.6+Math.min(e,1.92)*5.75;car51.g.position.set(roadX51+dist*roadAxis70.x,.088,roadZ51+dist*roadAxis70.z);car51.g.rotation.y=1.205;roadVisual70(hit,e);
 for(const q of driving16){if(q.g.position.distanceTo(car51.g.position)<4.4)q.g.visible=false;else q.g.visible=true;}
 for(const q of roadTraffic17)q.g.visible=q.g.position.distanceTo(car51.g.position)>5.2;
 const dx=roadX51+(hit?1.25*fall:((e-1.55)*.55)),dz=roadZ51+(hit?-.70*fall:.12*(e-1.55));
 cyclist51.r.position.set(dx,hit?.102+.32*(1-fall)+.24*Math.sin(fall*Math.PI):.37,dz);
 cyclist51.r.rotation.set(.08,1.57,fall*1.54);
 cyclist51.arms[0].rotation.x=-.83;cyclist51.arms[1].rotation.x=-.91;
 cyclist51.legs[0].rotation.x=.47*Math.sin(e*10)*(1-fall);cyclist51.legs[1].rotation.x=-cyclist51.legs[0].rotation.x;
 bike51.position.set(dx+.18+fall*.65,.098,dz+.11);bike51.rotation.set(fall*1.42,fall*.56,fall*.22);
 for(const {o,k} of drops51){o.visible=hit&&e<2.15;if(o.visible){const p=(e-1.55)/.60;o.position.set(dx+Math.cos(k)*p*.63,.11+Math.sin(p*Math.PI)*(.42+.19*Math.sin(k)),dz+Math.sin(k)*p*.67);}}
 if(hit&&!road51.shouted){road51.shouted=true;say51('Cyklista','Au!',t,.92,clip51('bikeVoice51'),play);}
 driver51.r.visible=e>=2.49;
 if(driver51.r.visible){const step=Math.min(1,(e-2.49)*1.6);driver51.r.position.set(car51.g.position.x-.1+step*.42,.056,roadZ51-.69-step*.81);driver51.r.rotation.y=step*1.06;driver51.arms[0].rotation.x=-.22-(e<4.8?.21*Math.sin(e*7):0);}
 if(e>=3.29&&!road51.said&&(!play||!currentV48&&!window.speechSynthesis?.speaking)){road51.said=true;const c=clip51('driverVoice51');say51('Řidič',roadSign70,t,Number.isFinite(c?.duration)?c.duration+.19:2.4,c,play);}
 if(e>=8.2){road51=null;roadAsk51=false;car51.g.visible=bike51.visible=cyclist51.r.visible=driver51.r.visible=blood51.visible=false;stainsBody51.forEach(o=>o.visible=false);[...driving16,...roadTraffic17].forEach(q=>q.g.visible=true);}
}
function cameoTick51(t,play=true){
 if(!isChosen40(franta51)){
 if(game16&&menu16.hidden&&!orbit&&eligible55(franta51.r,t,2.8)&&!busyV70(t)&&t-frantaLast77>20000){frantaLast77=t;extraSpeak51('franta',t,play);}
 const a=.5-.5*Math.cos(t*.0016);franta51.b.position.y=.79+.045*a;franta51.b.rotation.x=.12-.16*a;
 for(const p of franta51.arms)p.rotation.x=-.30-1.84*a;
 franta51.r.updateMatrixWorld(true);
 const hand=franta51.arms[0].localToWorld(new T.Vector3(-.005,-.303,.177));bell51.position.copy(franta51.r.worldToLocal(hand));bell51.visible=true;
 }else bell51.visible=false;
 if(askedZav51&&game16&&!orbit&&menu16.hidden&&!currentV48&&!voicesQ48.length&&t>=localUntil21){askedZav51=false;playZav51(t,play);}
 if(!isChosen40(zav51)){const active=t<zavUntil51;zav51.arms[0].rotation.x=-.66+.20*Math.sin(t*.015)*(active?1:.10);zav51.arms[1].rotation.x=-1.05;zav51.hh.rotation.x=.18+.06*Math.sin(t*.002);
 if(active&&t>=zavNext51){zavNext51=t+565;const chord=[[110,164.81,220,261.63,329.63],[98,146.83,196,246.94,293.66],[82.41,123.47,164.81,196,246.94],[110,164.81,220,261.63,329.63]][Math.floor(zavChord51++/2)%4];if(play)pluck51(chord);}
 }
}
interaction21.push({name:'Poslechnout si Záviše',actor:zav51,type:'zav51'});

const mayorLabel51='Markéta Vaňková · herní parodie';
const mayor51=person(34.41,-4.72,.058,3,'street',-Math.PI/2);
tint51(mayor51,0x3564a6,0xc0977e,0x263344);
mayor51.r.scale.set(.93,1,.95);mayor51.hh.children[1].visible=false;
ovalLocal(mayor51.hh,[.133,.077,.118],[0,.087,-.021],0x815e50);
for(const s of [-1,1])for(let i=0;i<5;i++)lock31(mayor51.hh,[[s*.064,.106,.019],[s*(.12+i*.006),.05,-.012],[s*(.126+i*.007),-.078,-.027],[s*(.146+i*.007),-.15-i*.013,-.055]],.022,[0x8c6558,0x63493f,0xa07a66][i%3]);
plank(mayor51.b,[.105,.18,.065],[0,.31,.095],0xefeee5);
ovalLocal(mayor51.b,[.018,.021,.008],[0,.382,.142],0xcaa565);
const maySeat51=new T.Group();scene.add(maySeat51);maySeat51.position.copy(mayor51.r.position);
plank(maySeat51,[.50,.08,.42],[0,.44,0],0x735237);plank(maySeat51,[.48,.42,.075],[0,.65,-.18],0x684a34);
for(const x of [-.20,.20])for(const z of [-.16,.16])plank(maySeat51,[.045,.44,.048],[x,.22,z],0x573e2e);
for(const p of mayor51.legs)p.visible=false;

const roach51=limb(mayor51.arms[0],[.008,-.303,.177],[.010,-.115,.226],.011,0xe5d5ba);
maySeat51.visible=false;
const kneesMayor77=[];
for(const u of [-1,1]){
 kneesMayor77.push(limb(mayor51.r,[u*.079,.32,-.02],[u*.111,.095,.135],.074,0x263344));
 kneesMayor77.push(limb(mayor51.r,[u*.111,.095,.135],[u*.105,.078,-.229],.055,0x27323e));
 kneesMayor77.push(ovalLocal(mayor51.r,[.064,.052,.11],[u*.105,.060,-.23],0x292a30));
}
const trayMayor77=new T.Group();mayor51.r.add(trayMayor77);trayMayor77.position.set(0,.026,.55);
const trayMetal77=new T.MeshStandardMaterial({color:0xbac7c8,metalness:.71,roughness:.31});
const tray77=new T.Mesh(new T.BoxGeometry(.37,.022,.28),trayMetal77);trayMayor77.add(tray77);
for(let i=0;i<3;i++){for(let j=0;j<12;j++){const q=ovalLocal(trayMayor77,[.010,.007,.010],[-.098+.098*i+.004*Math.sin(j*2.39),.015,-.085+.014*j],0xf3f0e5);q.castShadow=false;}}

const smoke51=Array.from({length:6},()=>{const p=new T.Mesh(new T.SphereGeometry(.025,9,7),new T.MeshBasicMaterial({color:0xd9ddd8,transparent:true,opacity:.18,depthWrite:false}));scene.add(p);p.visible=false;return p;});
note51(mayor51,mayorLabel51,1.75);
const lineMayor51='Jo, to je žrádlo. Snad mě zase nikdo nevyfotí. Když tak mi aspoň zbude moje HHCčko, můj milášek.';
let mayorAt77=-30000,mayorSaid77=false;
const bohus51=person(-10.65,5.87,.045,2,'street',.18);bohus51.r.scale.set(.94,1.24,.92);
tint51(bohus51,0xeeeece,0xbd9073,0xa12f31);bohus51.hh.children[1].visible=false;
ovalLocal(bohus51.hh,[.132,.053,.106],[0,.115,-.02],0x3b3d47);plank(bohus51.hh,[.151,.019,.101],[.008,.090,.105],0x373a42);
for(const s of [-1,1])for(let i=0;i<7;i++)lock31(bohus51.hh,[[s*.072,.093,-.035],[s*.12,-.031,-.055],[s*(.133+i*.003),-.17,-.062],[s*(.136+i*.002),-.240-i*.012,-.070]],.014,[0x302a25,0x231e21,0x47372e][i%3]);
ovalLocal(bohus51.hh,[.094,.019,.022],[0,-.045,.107],0x513a2b);
plank(bohus51.b,[.053,.168,.044],[-.103,.421,.065],0xebe8d3);plank(bohus51.b,[.053,.168,.044],[.103,.421,.065],0xebe8d3);
for(const a of bohus51.arms)a.children[0].material=mat(0xbd9073);
for(const a of bohus51.legs){a.children[1].material=mat(0xbd9073);a.children[2].material=mat(0x653c32);}
note51(bohus51,'Bohuš · filmové cameo',2.24);
const lineBohus51='Tady se bude kůřit jen z komína, kémo. Kaviárový tousty? To je zas kauf. Na fabriku vám kašlu. Já kupuju kolotoč!';
const facts51=person(19.15,3.55,.058,4,'street',.14);facts51.r.visible=false;
const rampBoard51=new T.Group();scene.add(rampBoard51);rampBoard51.position.set(19.15,.048,3.55);
plank(rampBoard51,[.78,.44,.073],[0,.82,0],0x292c33);for(const x of [-.31,.31])plank(rampBoard51,[.045,.79,.05],[x,.41,0],0x745a42);
for(let i=0;i<7;i++){const o=ovalLocal(rampBoard51,[.026,.117,.012],[-.28+i*.091,.83,.048],[0xc8714b,0x4c8797,0xbda552][i%3]);o.rotation.z=(i%2?.1:-.09);}
const rampPrompt51={r:rampBoard51};
nameplate20('Jak vznikla minirampa',()=>rampBoard51.position,1.24,'#e5c76d',10);
const extras51={mayor:{a:mayor51,n:mayorLabel51,l:lineMayor51,clip:'mayorVoice51',dur:11.5},bohus:{a:bohus51,n:'Bohuš · filmové cameo',l:lineBohus51,clip:'bohusVoice51',dur:8.8}};
function extraSpeak51(kind,t,play=true){if(kind==='franta'&&!isChosen40(franta51)){scoped55(franta51.r,()=>sayCZ77('Franta Kocourek','Tož povídejte, chcete-li vůbec cokoliv vyjevit!',t,3.2,play,.91,.85));return true;}const d=extras51[kind];if(!d||isChosen40(d.a))return false;if(kind==='mayor'){if(t-mayorAt77<8000)return false;mayorAt77=t;mayorSaid77=false;return true;}say51(d.n,d.l,t,d.dur,clip51(d.clip),play);return true;}
function rampSpeak51(t){say51('Historie minirampy • Cult of the Road','Luboš „Luba“ Procházka a Ivan „yvans“ Svárovský pomohli vybudovat tuhle minirampu. Na stavbu se skládali i dražbou malovaných skejtových desek.',t,7,null,false);}
interaction21.push({name:'Poslechnout si parodii',actor:mayor51,type:'mayor51'},{name:'Promluvit s Bohušem',actor:bohus51,type:'bohus51'},{name:'Přečíst si příběh minirampy',actor:rampPrompt51,type:'rampStory51'});
addMap51('Markéta Vaňková · parodie','mayor51');
addMap51('Bohuš · filmové cameo','bohus51');
addMap51('Příběh minirampy','rampStory51');
function extrasTick51(t){
 const ud=(t-mayorAt77)/1000,local=dist55(mayor51.r)<3.15;
 if(local&&t-mayorAt77>28000&&eligible55(mayor51.r,t,3.05)&&!busyV70(t)){mayorAt77=t;mayorSaid77=false;}
 const inhale=ud>=0&&ud<1.38?Math.sin(ud/1.38*Math.PI):0;
 mayor51.b.position.y=.35-.08*inhale;mayor51.b.rotation.x=.24+.57*inhale;mayor51.hh.rotation.y=.095*Math.sin(t*.002);
 mayor51.arms[0].rotation.x=-.19-.96*inhale;mayor51.arms[1].rotation.x=-.43;
 if(!mayorSaid77&&ud>1.55&&ud<5&&local&&!busyV70(t)){mayorSaid77=true;if(audio?.state==='running')soundBurst45(audio.currentTime+.012,805,.21,.17,0);scoped55(mayor51.r,()=>sayCZ77(mayorLabel51,lineMayor51,t,7.85,true,.96,1.10));}
 smoke51.forEach(s=>s.visible=false);
 bohus51.b.rotation.z=.023*Math.sin(t*.0019);bohus51.hh.rotation.y=.19*Math.sin(t*.0014);
 if(localSource21===extras51.bohus.n&&t<=localUntil21){bohus51.mouth.scale.y=.015+.025*Math.abs(Math.sin(t*.026));bohus51.arms[0].rotation.x=-.58-.47*Math.sin(t*.008);}
 else{bohus51.mouth.scale.y=.01;bohus51.arms[0].rotation.x=-.23;}
}


const prCast52=[person(16.0,.45,.052,3,'street',.33),person(17.12,.45,.052,2,'street',-.53),person(15.96,-.85,.057,4,'street',.85),person(16.65,1.35,.055,2,'street',1.8),person(17.85,-.45,.053,3,'street',-.85)];
const prTies52=[0x963c49,0x354d73,0x98936b,0x863a43];
for(let i=0;i<4;i++){const a=prCast52[i],tint=[0x303c4d,0x454947,0x333139,0x303943][i];tint51(a,tint,0xb99173,tint);
 plank(a.b,[.147,.227,.031],[0,.334,.125],0xe1dfd5);
 const lap1=plank(a.b,[.048,.221,.030],[-.077,.329,.135],tint);lap1.rotation.z=.31;
 const lap2=plank(a.b,[.048,.221,.030],[.077,.329,.135],tint);lap2.rotation.z=-.31;
 const tie=plank(a.b,[.044,.157,.028],[.004,.306,.154],prTies52[i]);tie.rotation.z=-.031;
 plank(a.b,[.057,.011,.014],[-.107,.354,.139],0xd4cfc5);
 for(const l of a.legs)l.children[2].material=mat(0x291e1a);
}
prCast52[2].r.position.y=.185;prCast52[2].r.rotation.set(0,.35,1.56);
nameplate20('Parta z Prahé',()=>prCast52[0].r.position,1.96,'#e5c76d',10);
const prMess52=[];
for(const [x,z] of [[16.4,.15],[16.65,.65]]){
 const stain=new T.Group();scene.add(stain);stain.position.set(x,.055,z);stain.visible=false;prMess52.push(stain);
 for(let i=0;i<8;i++){const o=new T.Mesh(new T.CircleGeometry(.032+(i%3)*.035,9),mat([0x66552f,0x91804b,0x6a653e][i%3]));stain.add(o);o.rotation.x=-Math.PI/2;o.position.set(Math.sin(i*2.39)*i*.016,i*.0002,Math.cos(i*2.39)*i*.016);o.scale.x=1.5;}
}
const prLines52=[
 ['Pražák v obleku','My jsme z Prahé. Přijeli jsme k vám na venkov, do tý vaší obydlený zatáčky. Ale je tu hezky, ani nám to zas tolik nevadí.',0,8.7],
 ['Brňák od vedle','To nevadí, že jste z Prahy. Do držky dostanete i tak.',4,3.8]
];
let prSeq52=null,prPlayed52=false,prWanted52=false;
function startPraha52(t=performance.now(),again=false){
 if(prSeq52||prPlayed52&&!again)return false;
 prSeq52={at:t,next:t,i:0,speaker:-1};prPlayed52=true;return true;
}
addMap51('Parta z Prahé · u stolů','praha52',()=>prWanted52=true);
interaction21.push({name:'Zeptat se, co se stalo',actor:prCast52[0],type:'praha52'});
function prTick52(t,play=true){
 if(!prSeq52&&game16&&!orbit&&menu16.hidden&&!currentV48&&!voicesQ48.length&&t>=localUntil21){
  if(prWanted52||eligible55(selectGroup55(prCast52),t)&&Math.hypot(camera.position.x-16.65,camera.position.z-.2)<2.57){
   if(startPraha52(t,prWanted52))prWanted52=false;
  }
 }
 if(prSeq52&&t>=prSeq52.next){
  if(prSeq52.i>=prLines52.length)prSeq52=null;
  else{
   const [who,line,i,length]=prLines52[prSeq52.i++];
   scoped55(prCast52[i].r,()=>sayCZ77(who,line,t,length,play,i===0?1.06:.92,i===0?1.17:.90));prSeq52.speaker=i;prSeq52.next=t+(length+.52)*1000;
  }
 }
 const e=prSeq52?(t-prSeq52.at)/1000:0;
 for(const i of [0,1,3,4]){
  const a=prCast52[i],cough=prSeq52&&((i===0&&e>1.0&&e<2.8)||(i===1&&e>2.7&&e<5.4));a.b.rotation.x=cough?.49+.09*Math.sin(e*11):.022*Math.sin(t*.002+i);
  a.b.position.y=cough?.70:.79;a.hh.rotation.y=.17*Math.sin(t*.0015+i*.78);
  const on=prSeq52?.speaker===i&&t<localUntil21;
  a.mouth.scale.y=.009+(on?.020*Math.abs(Math.sin(t*.033)):.0);
  a.arms[0].rotation.x=cough?-.56:on?-.45-.29*Math.sin(t*.007+i):-.16;
 }
 prCast52[2].b.scale.setScalar(1+.012*Math.sin(t*.004));
 if(e>1.25)prMess52[0].visible=true;if(e>3.1)prMess52[1].visible=true;
}


const fpHold53=new T.Group();camera.add(fpHold53);const fpLeft53=new T.Group(),fpRight53=new T.Group();fpHold53.add(fpLeft53,fpRight53);
const tpLeft53=new T.Group(),tpRight53=new T.Group();
function mug53(g,s){
 const v=new T.Mesh(new T.CylinderGeometry(.056*s,.044*s,.129*s,16,1,true),fpGlass32);g.add(v);
 const p=new T.Mesh(new T.CylinderGeometry(.047*s,.038*s,.101*s,16),mat(0xc28838));p.position.y=-.011*s;g.add(p);
 ovalLocal(g,[.047*s,.009*s,.047*s],[0,.044*s,0],0xf1dfb8).castShadow=false;
 const h=new T.Mesh(new T.TorusGeometry(.030*s,.007*s,8,14),fpGlass32);g.add(h);h.position.x=-.063*s;
}
function cig53(g,s){
 limb(g,[0,0,.015*s],[0,.009*s,-.073*s],.007*s,0xeddfc9);
 limb(g,[0,0,.017*s],[0,0,-.002*s],.008*s,0xb59968);
 const ember=new T.Mesh(new T.SphereGeometry(.007*s,8,6),new T.MeshStandardMaterial({color:0xe69753,emissive:0xf16029,emissiveIntensity:1.55}));g.add(ember);ember.position.set(0,.01*s,-.074*s);
 return ember;
}
mug53(fpLeft53,1.15);mug53(tpLeft53,1.43);
const emberFP53=cig53(fpRight53,1.15),emberTP53=cig53(tpRight53,1.36);
const skin53=0xbb8e71;
limb(fpLeft53,[-.09,-.15,.20],[-.046,-.057,.025],.035,0x535156).castShadow=false;
ovalLocal(fpLeft53,[.045,.032,.041],[-.041,-.044,.034],skin53).castShadow=false;
limb(fpRight53,[.073,-.123,.191],[.017,-.015,.031],.031,0x535156).castShadow=false;
ovalLocal(fpRight53,[.036,.025,.042],[.013,-.012,.022],skin53).castShadow=false;
const smokeHold53=Array.from({length:10},()=>{
 const a=new T.Mesh(new T.SphereGeometry(.014,7,5),new T.MeshBasicMaterial({color:0xd9d3ca,transparent:true,opacity:.22,depthWrite:false}));scene.add(a);a.visible=false;return a;
});
let handActor53=null,punchAt53=-9000,punchSource53='none',mugAt90=-9000,cigAt90=-9000;
function candidate53(){
 const eye=new T.Vector3();camera.getWorldDirection(eye);
 const dir=new T.Vector2(eye.x,eye.z).normalize();let pick=null,best=9;
 const list=[...interaction21.filter(q=>q.actor?.legs&&q.type!=='stall49'&&q.type!=='mayor51'),...prCast52.filter((p,i)=>i!==2).map(p=>({actor:p,name:'Návštěvník'}))];
 for(const a of list){
  const n=a.actor;if(n===player16||!n.r.visible||isChosen40(n)||n.r.rotation.z>1)continue;
  const dx=n.r.position.x-camera.position.x,dz=n.r.position.z-camera.position.z,d=Math.hypot(dx,dz),dot=(dx*dir.x+dz*dir.y)/(d||1);
  if(d>.32&&d<2.10&&dot>.76&&d+(1-dot)*1.6<best){best=d+(1-dot)*1.6;pick=a;}
 }
 return pick;
}
function left53(e,t=performance.now()){if(trafficFall92||crewDown63(t))return false;
 if(e.button!==0||!game16||orbit||!menu16.hidden||!actionBox21.hidden||firstWC42()||share73||rScene28||locker49(t)||drink27||!player16)return false;
 if(!e.fbbPunch&&shopReady84&&machineAim84())return sprayBurst84(t);if(!e.fbbPunch&&firstBar32()&&clickBeer32(e)){punchSource53='beer';return true;}
 if(t-punchAt53<330)return false; punchAt53=t;punchSource53='air'; if(!brawl21){const a=candidate53();if(a){const n=a.actor,p=player16,x=n.r.position.x,z=n.r.position.z,px=camera.position.x,pz=camera.position.z;brawl21={start:t,n,p,x,z,px,pz,yr:n.r.rotation.y,dy:yaw+Math.PI,ay:n.arms[1].rotation.x};punchSource53='fight';sayLocal21(a.name,'Co blbneš? No tak pojď!',t,3.8);}}return true;
}
R.domElement.removeEventListener('click',clickBeer32);
R.domElement.addEventListener('click',leftEvent53);
function leftEvent53(e){if(!mobile72())left53(e);}
function holdTick53(t){const a=player16;if(a&&handActor53!==a){handActor53=a;a.arms[0].add(tpLeft53);a.arms[1].add(tpRight53);tpLeft53.position.set(-.008,-.301,.180);tpRight53.position.set(.007,-.311,.190);}const useHands=!!(a&&game16&&!orbit&&menu16.hidden&&!firstWC42()&&!session49&&!drink27&&!rScene28&&!share73&&a?.specialName!=='DJ Rubenz'&&!a?.pair79&&!a?.skate79);const u=T.MathUtils.clamp((t-punchAt53)/325,0,1),punch=u<1?Math.sin(u*Math.PI)**1.3:0;fpHold53.visible=!!(useHands&&!a.r.visible);tpLeft53.visible=!!(useHands&&a.r.visible);tpRight53.visible=false;for(const o of smokeHold53)o.visible=false;if(fpHold53.visible){const walk=gait46.speed>.08?.015*Math.sin(t*.015):.003*Math.sin(t*.003);fpLeft53.position.set(.237,-.226+walk,-.45);fpLeft53.rotation.set(0,0,-.16);fpRight53.position.set(-.212+.072*punch,-.239-walk+.085*punch,-.438-.36*punch);fpRight53.rotation.set(-.2-punch*.69,0,0);fpRight53.visible=!brawl21;for(let i=0;i<3;i++)fpRight53.children[i].visible=false;}if(tpLeft53.visible){if(!brawl21){a.arms[0].rotation.x=-.81+.06*Math.sin(t*.008);if(punch>0)a.arms[1].rotation.x=-.38-1.2*punch;}tpLeft53.quaternion.copy(a.arms[0].quaternion).invert();}}


const luba54=person(18.14,3.54,.059,3,'street',.31),ivan54=person(20.27,3.55,.059,4,'skate',-.25);
tint51(luba54,0x211d1e,0xb38a72,0x323235);tint51(ivan54,0x3d2927,0xb38d71,0x7d7f7a);
for(const o of luba54.hh.children.slice(1,2))o.visible=false;
for(const o of ivan54.hh.children.slice(1,4))o.visible=false;
luba54.r.scale.set(.98,1.08,.98);ivan54.r.scale.set(1.02,1.09,1.01);
ovalLocal(luba54.hh,[.131,.080,.116],[0,.099,-.023],0x292a2b);
ovalLocal(luba54.hh,[.092,.050,.088],[.021,.151,-.025],0x29292c);
ovalLocal(luba54.hh,[.090,.061,.041],[0,-.074,.070],0x3f3028);
ovalLocal(luba54.hh,[.064,.016,.018],[0,-.033,.110],0x484035);
for(const s of [-1,1]){ovalLocal(luba54.hh,[.013,.028,.018],[s*.121,-.015,.009],0xab7f63);ovalLocal(luba54.hh,[.009,.013,.012],[s*.129,-.034,.010],0x252229);}
plank(luba54.b,[.121,.122,.025],[0,.298,.117],0xcdc6b1);ovalLocal(luba54.b,[.042,.044,.008],[.004,.323,.136],0x56514f);
ovalLocal(ivan54.hh,[.131,.068,.117],[0,.104,-.010],0xb58a4d);
plank(ivan54.hh,[.188,.024,.115],[0,.081,.121],0xab8348);
ovalLocal(ivan54.hh,[.027,.023,.012],[0,.129,.100],0x563828);
ovalLocal(ivan54.hh,[.079,.054,.042],[0,-.090,.065],0x735844);
for(let i=0;i<5;i++){plank(ivan54.b,[.335,.013,.013],[0,.080+i*.089,.096],0x705048);for(const x of [-.103,.097])plank(ivan54.b,[.014,.40,.015],[x,.29,.098],0x583735);}
for(const l of ivan54.legs)l.children[1].material=mat(0xb78d6e);
const nrL54='Luboš „Luba“ Procházka',nrI54='Ivan „yvans“ Svárovský';
ivan54.r.visible=false;
note51(luba54,nrL54);
addVisitor41(nrL54,'Cult of the Road · minirampa',luba54,clip51('lubaVoice54'));
ivan54.r.removeFromParent();
function talkRamp54(which,t,play=true){
 if(which==='luba54'){
   if(isChosen40(luba54))return false;
   say51('Luba a yvans · společná vzpomínka','Mít místo, kde bychom se mohli všichni na konci dne scházet, dát si pivko a hlavně zajezdit si na skejtu byl vždycky náš sen.',t,9.8,clip51('lubaVoice54'),play);return true;
 }
 return false;
}
interaction21.push({name:'Luba · příběh rampy',actor:luba54,type:'luba54'});
function hostsTick54(t){for(const [i,p] of [luba54,ivan54].entries()){if(!p.r.visible||isChosen40(p)||brawl21?.n===p)continue;p.hh.rotation.y=.17*Math.sin(t*.0016+i);p.b.rotation.z=.021*Math.sin(t*.0019+i);p.arms[0].rotation.x=-.19+.11*Math.sin(t*.0024+i);p.arms[1].rotation.x=-.30+.09*Math.sin(t*.0011+i);}}


const roofBoxes55=scene.children.filter(o=>o.visible&&(o.userData.cover55||o.geometry===tarp)).map(o=>{o.updateWorldMatrix(true,false);return new T.Box3().setFromObject(o);});
let under55=false,frame55=false,source55=null,chosenVoice55=null,lockedSource55=null;
function insidePanto91(x,z){return x>28.55&&x<34.3&&z>-43.35&&z<-37.65;}
function coverAt55(x,z,eye,margin=0){if(x>-37.6&&x<-32.4&&z>-76&&z<-68&&eye<3.6)return true;if(insidePanto91(x,z)&&eye<3.8)return true;if(shopReady84&&insideShop84(x,z)&&eye<3.2)return true;
 if(inBar32(x,z)&&eye<3.36)return true;
 if(x>=8.19-margin&&x<13.93+margin&&z>-13.51-margin&&z<-9.50+margin&&eye<3.12)return true;
 return roofBoxes55.some(b=>x>=b.min.x-margin&&x<=b.max.x+margin&&z>=b.min.z-margin&&z<=b.max.z+margin&&b.max.y>eye+.14&&b.max.y-eye<6.2);
}
function tickCover55(){
 const {x,z}=camera.position;
 under55=!!(game16&&!orbit&&menu16.hidden&&coverAt55(x,z,floorAt(x,z)+1.68,under55?.12:0));
 return under55;
}
function useThird55(){return !!(third16&&!orbit&&!firstBar32()&&!firstWC42()&&!under55);}
const reg55=[
 taf24,pl25,dan33,celka34,martens35,optik37,zed38,nino39,roses41,dispatch41,...bartenders32,
 ...trio36.map(x=>x.actor??x.a??x).filter(x=>x?.r),...deck50.map(x=>x.actor),...kids43,chaperone43,
 ...prCast52.filter((_,i)=>i!==2),...rasta,...pavementCrew,...cheer45
].map(a=>a.r).filter(Boolean);
const actors55=[...new Set([...reg55,...hSpeakers48.map(x=>x.p)])];
function dist55(p){
 if(p&&!wcVoice67(p))return Infinity; if(p===rampVoice68)return rampEdgeDist68();
 if(!p||p.visible===false)return Infinity;const q=p.position??p;
 if(!q||Math.abs((camera.position.y-1.68)-(q.y??0))>1.55)return Infinity;
 return Math.hypot(camera.position.x-q.x,camera.position.z-q.z);
}
function nearest55(list=actors55,r=3.10){
 let best=null,dd=r;
 for(const p of list){const d=dist55(p);if(d<dd){best=p;dd=d;}}
 return best;
}
function canHear55(p,max=3.60){return !!(p&&dist55(p)<max);}
function eligible55(p,t,max=3.10){
 if(!frame55)return true;
 return canHear55(p,max)&&(!chosenVoice55||p===chosenVoice55)&&!currentV48&&!window.speechSynthesis?.speaking&&t>=localUntil21;
}
function selectGroup55(list){return nearest55(list.map(a=>a.r??a),5.25);}
function scoped55(p,fn){const old=source55;source55=p??null;try{return fn();}finally{source55=old;}}
function announce55(p,max=3.0){if(!frame55)return true;if(!canHear55(p,max))return false;const now=performance.now();if(now<calmUntil96&&p!==lockedSource55&&!(now<manualUntil96&&p===manualOwner96))return false;return (!currentV48&&!window.speechSynthesis?.speaking&&now>=localUntil21)||lockedSource55===p;}
function prepare55(){
 frame55=true;source55=null;crossWC67();chosenVoice55=nearestVoice62();
 if(lockedSource55&&!currentV48&&!window.speechSynthesis?.speaking&&performance.now()>=localUntil21&&!canHear55(lockedSource55,3.8)){
  if(currentV48?.owner55===lockedSource55){currentV48.el.pause();currentV48=null;}
  else if(window.speechSynthesis?.speaking)window.speechSynthesis.cancel();
  lockedSource55=null;localUntil21=0;talk21.hidden=true;
 }
}
function once55(q){
 const p=q?.owner55;if(!wcVoice67(p))return false;return !p||canHear55(p,3.8)&&(!chosenVoice55||p===chosenVoice55||p===lockedSource55);
}
function finish55(){frame55=false;source55=null;}

function nearestFromPoint55(x,z,k){
 const list=k==='tag'?[marker17[2].r]:k==='skate'?[...skaters,...waitingSkaters].map(p=>p.r):k==='chant'||k==='old'?cheer45.map(p=>p.r):actors55;
 return list.reduce((best,p)=>Math.hypot(p.position.x-x,p.position.z-z)<Math.hypot((best?.position.x??9999)-x,(best?.position.z??9999)-z)?p:best,null);
}
const mainCast55=[...new Set([mayor51,franta51,zav51,bohus51,pl25,taf24,dan33,celka34,martens35,optik37,zed38,nino39,mc12,mich50,maniak50,luba54,eliskaNpc,...trio36.map(x=>x.a)])];
const moved55=[];
function separate55(){
 const fixed=mainCast55.map(a=>a.r.position.clone());
 const supporting=[...friends16,...groupDan33,...standing18].filter(a=>a?.r);
 const bad=(x,z,pts,r)=>pts.some(v=>Math.hypot(x-v.x,z-v.z)<r);
 for(const a of supporting){
  const pos=a.r.position,x=pos.x,z=pos.z;
  if(!bad(x,z,fixed,.95))continue;
  const avoid=supporting.filter(b=>b!==a).map(b=>b.r.position);
  let picked=null;
  for(let n=0;n<40&&!picked;n++){
   const r=.84+.19*Math.floor(n/10),u=n*2.399963,xx=x+Math.sin(u)*r,zz=z+Math.cos(u)*r;
   if(Math.abs(floorAt(xx,zz)-floorAt(x,z))<.17&&!bad(xx,zz,fixed,1.05)&&!bad(xx,zz,avoid,.68)&&!solids.some(([l,h,m,n])=>xx>l-.24&&xx<h+.24&&zz>m-.24&&zz<n+.24))picked=[xx,zz];
  }
  if(picked){pos.x=picked[0];pos.z=picked[1];a.x=pos.x;a.z=pos.z;const j=standing18.indexOf(a);if(j>=0){extraHomes18[j]=picked.slice();}moved55.push({a,from:[x,z],to:picked});}
 }
}
separate55();


const tonyName56='Tony Hawk · herní cameo',tony56=person(29.9,1.96,.28,5,'street',0),tonyAudio56=clip51('tonyVoice56'),beat56=clip51('boomBap56');
tint51(tony56,0x263344,0xc19a80,0x3f515d);tony56.r.scale.set(.93,1.135,.94);tony56.hh.children[1].visible=false;
ovalLocal(tony56.hh,[.143,.092,.127],[0,.099,-.021],0x25282b);
for(const s of [-1,1]){ovalLocal(tony56.hh,[.020,.036,.021],[s*.121,-.015,.009],0xc29179);limb(tony56.hh,[s*.113,.047,.034],[s*.082,-.081,.055],.008,0x242529);ovalLocal(tony56.hh,[.043,.044,.022],[s*.040,-.068,.087],0x987765);}
for(let i=0;i<5;i++){ovalLocal(tony56.hh,[.010,.007,.012],[(i-2)*.037,.155,.066],0x161717);}
for(const l of tony56.legs){const pad=ovalLocal(l,[.081,.091,.054],[0,-.33,.070],0x28292b);pad.castShadow=true;}
const skateboard56=new T.Group();scene.add(skateboard56);deck36(skateboard56,0xc37447);
note51(tony56,tonyName56,2.1);actors55.push(tony56.r);
addVisitor41('Tony Hawk','Skejťák · herní cameo',tony56,tonyAudio56);
interaction21.push({name:'Tony Hawk',actor:tony56,type:'tony56'});
addMap51('Tony Hawk · minirampa','tony56');
const tonyLine56='Yeah, I love Dráha! The best place in the world. Brno is the best city!';
let lastTony56=-90000;
function tonySpeak56(t,play=true){
 if(isChosen40(tony56))return false;
 lastTony56=t;rampGreeted68=true;scoped55(rampVoice68,()=>say51(tonyName56,tonyLine56,t,Number.isFinite(tonyAudio56.duration)?tonyAudio56.duration+.15:5.25,tonyAudio56,play));return true;
}
const trickNames56=['air to fakie','kickflip','180','indy grab','360'];
const skLine56=[...skaters.map((a,i)=>({a,b:decks[i],i})),{a:tony56,b:skateboard56,i:2}];
const slab56=new T.Quaternion(),spins56=new T.Quaternion(),axis56=new T.Vector3(0,0,1),yAxis56=new T.Vector3(0,1,0);
function skate56(t,play=true){
 for(const {a,b,i} of skLine56){
  if(i===2&&isChosen40(a)){b.visible=false;continue;} b.visible=true;
  const p=t*.001*(1.16+i*.035)+i*2.08,u=Math.sin(p)*3.58,side=Math.sign(u)||1;
  const lane=ramp.z+[-1.46,1.35,-.06][i],slope=Math.atan((rampY(u+.035)-rampY(u-.035))/.07);
  const moment=(p-(Math.PI/2))/Math.PI,k=Math.round(moment),dt=moment-k,q=T.MathUtils.clamp((dt+.14)/.28,0,1);
  const kind=((k+i*2)%5+5)%5,e=Math.sin(Math.PI*q),lift=(i===2?.75:.43)*e*e;
  const smooth=q*q*(3-2*q),spin=(kind===2?Math.PI:kind===4?2*Math.PI:0)*smooth;
  const shown=lift>.07;
  a.r.position.set(ramp.x+u,rampY(u)+.150+lift,lane);
  b.position.set(ramp.x+u,rampY(u)+lift+(i===2?.111:0),lane);
  const heading=Math.PI/2+(kind===2?-side*spin:spin),flip=kind===1?2*Math.PI*smooth:0;
  b.quaternion.setFromAxisAngle(axis56,slope);b.quaternion.multiply(slab56.setFromAxisAngle(yAxis56,heading));
  if(flip)b.quaternion.multiply(spins56.setFromAxisAngle(axis56,flip));
  a.r.rotation.y=heading; a.b.position.y=.79-.092*Math.abs(Math.sin(p))-.082*e;
  a.b.rotation.z=-slope*.56;a.b.rotation.x=.15+.16*e;
  a.legs[0].rotation.x=-.14-.35*e;a.legs[1].rotation.x=.12+.18*e;
  a.arms[0].rotation.z=.51+.30*e;a.arms[1].rotation.z=-.49-.31*e;
  a.arms[1].rotation.x=kind===3?-.20-1.11*e:-.29-.18*e;
  b.userData.trick56=shown?trickNames56[kind]:'';
 }
 tonyAir68(t);
}
function tickBeat56(){
 if(!music||!beat56)return;
 const d=Math.hypot(camera.position.x-25.75,camera.position.z+12.6);
 const gain=orbit?.08:(firstWC42()?.055:1)*(.78/(1+(d/8)**2));
 const duck=!!(currentV48||cypher50||window.speechSynthesis?.speaking);
 const target=gain*(duck?.37:1);
 beat56.volume+= (target-beat56.volume)*.18;
 if(amp&&audio&&audio.state==='running')amp.gain.setTargetAtTime(0,audio.currentTime,.02);
}
const credits56=document.createElement('details'),caption56=document.createElement('summary');caption56.textContent='Hudba a originální klipy';credits56.append(caption56);
for(const [title,url] of [
 ['Ketsa / Ketsa.uk: Bap Boom (podkres, CC BY 4.0)','https://freemusicarchive.org/music/Ketsa/the-unveiling/bap-boom/'],
 ['Licence CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],
 ['Michajlov: Imigrant (originál mimo hru)','https://open.spotify.com/track/6awyges7QU9sFI1ByfyGJS'],
 ['Maniak: Babushka Traphouse (originál mimo hru)','https://www.youtube.com/watch?v=2RclHTYpnuA']]){
  const a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.style.display='block';a.style.color='#f1d997';credits56.append(a);
}
document.getElementById('mapPanel21').append(credits56);
const [arsen56,choco56]=cast12;
note51(arsen56,'DJ Arsen',2.05);note51(choco56,'DJ Chocolatic',2.05);
tint51(arsen56,0x2d3138,0xbe987d,0x344354);tint51(choco56,0x3e4242,0xbc9478,0x464143);
for(const a of [arsen56,choco56])for(const x of [-1,1]){
 const ear=ovalLocal(a.hh,[.035,.051,.035],[x*.122,.015,-.017],0x272728);ear.castShadow=true;
}

choco56.hh.children[1].visible=false;
for(const o of choco56.hh.children.slice(2,4))if(o.position.y>.055)o.visible=false;
tint51(choco56,0xe5e2dc,0xc0987b,0x44464b);
const chocoFrames56=new T.Group();choco56.hh.add(chocoFrames56);
for(const s of [-1,1]){
 const rim=new T.Mesh(new T.TorusGeometry(.041,.006,8,24),mat(0x30292b));chocoFrames56.add(rim);rim.position.set(s*.052,.010,.114);rim.scale.y=.74;
 limb(chocoFrames56,[s*.088,.013,.112],[s*.121,.010,.003],.007,0x362b2a);
 ovalLocal(choco56.hh,[.045,.040,.030],[s*.039,-.068,.087],0x725440);
 const ink=ovalLocal(choco56.arms[s===-1?0:1],[.039,.078,.011],[0,-.17,.050],0x6a695e);ink.rotation.z=s*.30;
}
limb(chocoFrames56,[-.017,.009,.120],[.018,.009,.120],.006,0x2d292b);
ovalLocal(choco56.hh,[.054,.031,.023],[0,-.063,.101],0x5b453a);
plank(choco56.b,[.126,.096,.018],[0,.271,.128],0x5e6671);
for(const s of [-1,1])ovalLocal(choco56.b,[.04,.049,.026],[s*.079,.423,.116],0x242428);
addVisitor41('DJ Arsen','Questablists · gramofony',arsen56,null);
addVisitor41('DJ Chocolatic','Gramofony · mikulovská scéna',choco56,null);


const seatFix57=[];
function seatTop57(x,z){let y=-Infinity;for(const b of benchTops48)if(x>=b.min.x-.012&&x<=b.max.x+.012&&z>=b.min.z-.015&&z<=b.max.z+.015)y=Math.max(y,b.max.y);return y;}
for(const [i,p] of crowd.entries()){
 const r=p.root,[x,z]=seatsHome17[i],sgn=Math.cos(r.rotation.y)>=0?1:-1;
 let stool=r.children.find(ch=>ch.name==='Sedák pod hostem');
 let top=stool?floorAt(x,z)+.463:Math.min(...[-.098,.098].map(dx=>seatTop57(x+dx,z+.036*sgn)));
 if(!stool&&(!Number.isFinite(top)||top<.395||top>.577)){
  stool=new T.Group();r.add(stool);stool.name='Doplněný dřevěný sedák';
  plank(stool,[.44,.059,.38],[0,.433,.032],i%2?0x8e7155:0x715945);
  for(const a of [-.168,.168])for(const b of [-.125,.159])plank(stool,[.047,.41,.050],[a,.214,b],0x654b3a);
  stools48.push(stool);top=floorAt(x,z)+.4625;
 }
 const foot=stool?floorAt(x,z):top-.456;r.position.set(x,foot,z);
 seatFix57.push({r,x,z,y:foot,top,stool});
}
maySeat51.rotation.y=mayor51.r.rotation.y;
const rapRecord57=clip51('rapReal57');let trackBlend57=0;
function tickMix57(){
 if(!music||!beat56||!rapRecord57)return;
 const d=Math.hypot(camera.position.x-25.75,camera.position.z+12.6);
 const gain=orbit?.08:(firstWC42()?.055:1)*(.78/(1+(d/8)**2));
 const foreground=!!(currentV48||cypher50||window.speechSynthesis?.speaking||performance.now()<localUntil21&&!talk21.hidden||!mcClip20.paused&&mcClip20.volume>.05);
 const toRap=!foreground&&!orbit&&d<19&&!rapRecord57.paused;
 trackBlend57+=(+(toRap)-trackBlend57)*(foreground?.48:.12);
 rapRecord57.volume=foreground?0:gain*Math.max(0,2*trackBlend57-1);
 beat56.volume=gain*(foreground?.32:1)*Math.max(0,1-trackBlend57*2);
 if(amp&&audio&&audio.state==='running')amp.gain.setTargetAtTime(0,audio.currentTime,.02);
}
const creditRap57=document.createElement('a');creditRap57.textContent='HoliznaRAPS: H O L I Z N A (vokální rap, CC BY 4.0)';creditRap57.href='https://freemusicarchive.org/music/holiznaraps/h-o-l-i-z-n-a/h-o-l-i-z-n-a/';creditRap57.target='_blank';creditRap57.rel='noopener noreferrer';creditRap57.style.display='block';creditRap57.style.color='#f1d997';credits56.append(creditRap57);


const wcDoor58={x:10.0,z:-9.47},drunk58=peeing19;
drunk58.r.position.set(13.20,.04,-10.07);drunk58.r.rotation.y=0;
const wcLining58=0xa9a59a;

box(13.31,2.978,-11.55,1.43,.10,4.19,0x625e55).userData.cover55=true;
for(let i=0;i<7;i++)for(let j=0;j<4;j++)box(12.58+j*.34,.068-i*.00005,-9.76-i*.57,.32,.018,.54,[0x77756b,0x696b64,0x7d7a70][(i+j)%3]);
board('WC · PŘÍMÝ VSTUP',10.02,2.63,-9.355,1.51,.22,'#dacb8e','#302823');
box(9.14,1.19,-9.41,.10,2.31,.112,0xa49160);
box(10.85,1.19,-9.41,.10,2.31,.112,0xa49160);
box(10.01,2.32,-9.41,1.81,.12,.17,0xa49160);
for(let i=0;i<4;i++){const z=-7.65-i*.39;const l=box(9.97,.055,z,.058,.006,.30,0xc3ac60);if(i===3){box(9.86,.058,z-.105,.055,.008,.28,0xc6b06b).rotation.y=-.63;box(10.08,.058,z-.105,.055,.008,.28,0xc6b06b).rotation.y=.63;}}
const extensionBulb58=new T.PointLight(0xffebce,6,5.25,2);extensionBulb58.position.set(13.12,2.44,-10.95);scene.add(extensionBulb58);
box(13.08,2.70,-10.93,.78,.073,.105,0xe3dbc1);
const urineMat58=new T.MeshStandardMaterial({color:0xe4b733,roughness:.27,transparent:true,opacity:.76,emissive:0x9a6e10,emissiveIntensity:.31,depthWrite:false});
stream19.material=urineMat58;splash19.material=urineMat58;
const pool58=new T.Mesh(new T.CircleGeometry(.21,22),new T.MeshStandardMaterial({color:0xa27b26,roughness:.24,transparent:true,opacity:.58,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));scene.add(pool58);pool58.rotation.x=-Math.PI/2;pool58.position.set(13.20,.086,-9.69);pool58.scale.x=1.46;
const bile58=Array.from({length:11},(_,i)=>{const a=ovalLocal(scene,[.025,.035,.025],[0,0,0],[0xac9860,0x93904b,0x776b45][i%3]);a.visible=false;return a;});
const pukeSpot58=new T.Group();scene.add(pukeSpot58);pukeSpot58.position.set(13.53,.086,-9.91);
for(let i=0;i<9;i++){const n=new T.Mesh(new T.CircleGeometry(.044+.045*(i%3),10),mat([0x968757,0x8b7a4c,0x877b4b][i%3]));pukeSpot58.add(n);n.rotation.x=-Math.PI/2;n.position.set(.13*Math.sin(i*2.39),i*.0004,.17*Math.cos(i*2.39));n.scale.x=1.65;}
const urineSeg58=Array.from({length:12},()=>{const n=new T.Mesh(new T.CylinderGeometry(.010,.012,1,7),urineMat58);scene.add(n);n.visible=false;return n;});
const wcTmpA58=new T.Vector3(),wcTmpB58=new T.Vector3(),wcTmpDir58=new T.Vector3(),wcAxis58=new T.Vector3(0,1,0);
function aimStream58(o,a,b){
 wcTmpDir58.subVectors(b,a);o.position.copy(a).lerp(b,.5);o.scale.y=wcTmpDir58.length();o.quaternion.setFromUnitVectors(wcAxis58,wcTmpDir58.normalize());
}

function wcLife58(t,play=true){
 const here=firstWC42()&&game16&&menu16.hidden,w=(t%10200)/1000,vomit67=drunkVomit67(t),retch=vomit67!==null;
 const flex=retch?.10+.11*Math.pow(Math.sin((vomit67??0)*13),2):.026*Math.sin(w*2.5);
 drunk58.b.rotation.x=.61+flex;drunk58.hh.rotation.x=.15+.19*flex;drunk58.b.rotation.z=.046*Math.sin(w*2.4);
 drunk58.arms[0].rotation.x=-1.52;drunk58.arms[1].rotation.x=-.38;
 const p0=wcTmpA58.set(13.20,.69+.020*Math.sin(t*.015),-9.945),p1=wcTmpB58.set(13.215,.39,-9.553);
 aimStream58(stream19,p0,p1);stream19.visible=here&&w<9.20;splash19.position.copy(p1);splash19.visible=stream19.visible;
 pool58.visible=here; pukeSpot58.visible=here;
 for(let i=0;i<bile58.length;i++){
  const a=bile58[i],q=(((vomit67??-1)-i*.069)%1.29)/.48;
  a.visible=here&&retch&&q>=0&&q<1;
  if(a.visible)a.position.set(13.23+.40*q+.04*Math.sin(i*2.39)*q,Math.max(.09,1.25+.11*q-1.29*q*q),-9.69-.12*q+.09*Math.sin(i*.9)*q);
 }
 const v=fill42.geometry.getAttribute('position');
 for(let i=0;i<urineSeg58.length;i++){
  const a=urineSeg58[i];a.visible=!!(here&&wcDoing42&&fill42.visible);
  if(a.visible){wcTmpA58.fromBufferAttribute(v,i);wcTmpB58.fromBufferAttribute(v,i+1);aimStream58(a,wcTmpA58,wcTmpB58);}
 }
}
addMap51('WC · přímo ze dvora','wcEntry58');


const speechSongCap59=.043;
let keepFirst59=-Infinity,followMix59=0,coverX59=NaN,coverZ59=NaN;
function sceneNear59(t){
 const x=camera.position.x,z=camera.position.z;
 if(act21?.actor){const p=act21.actor.r.position;if(Math.hypot(p.x-x,p.z-z)<3.05)return true;}
 if(crewScene63||sceneParty61||wcDoing42||session49||rScene28&&rastaRange()||cypher50&&xy45(25.71,-10.65)<5.4||prSeq52&&Math.hypot(x-16.65,z-.2)<4||road51&&Math.hypot(x-roadX51,z-roadZ51)<7)return true;
 if((currentV48?.owner55&&canHear55(currentV48.owner55,3.8))||(!talk21.hidden&&t<localUntil21&&(canHear55(lockedSource55,3.8)||nearest55(actors55,3.15))))return true;
 return false;
}
function cameraHold59(t=performance.now()){
 const {x,z}=camera.position;
 const can=game16&&!orbit&&menu16.hidden;
 if(!can||!Number.isFinite(coverX59)||Math.hypot(x-coverX59,z-coverZ59)>4.4)keepFirst59=-Infinity;
 if(can&&(coverAt55(x,z,floorAt(x,z)+1.68,under55?.56:.19)||sceneNear59(t)))keepFirst59=t+960;
 coverX59=x;coverZ59=z;
 under55=!!(can&&t<keepFirst59);
 return under55;
}
function voicePriority59(t=performance.now()){
 return !!(currentV48||window.speechSynthesis?.speaking||cypher50||(!talk21.hidden&&t<localUntil21));
}
function targets59(d,voice,isWC=false,sky=false){
 const loud=(sky?.085:(isWC?.12:1)*(.40/(1+(d/8.2)**2)))*(mMusic62.value/.73);
 return {music:voice?Math.min(speechSongCap59,loud*.14):loud,voice:.96};
}
function betterMix59(t){stageMix85(t);}



const checkpointKey60='FBB-v62-entry';
let frozen60=null,lost60=false,savedAt60=0,frameCount60=0,lastFrame60=0,slowTime60=0,fastTime60=0,renderLevel60=0,bgTracks60=false;
const resume60=document.createElement('button');resume60.textContent='Zpět do hry na stejné místo';resume60.hidden=true;
const renderNotice60=document.createElement('p');renderNotice60.role='status';renderNotice60.hidden=true;
renderNotice60.textContent='Grafika se na chvíli odpojila. Čekám na obnovení; tvoje místo je uložené.';
Object.assign(renderNotice60.style,{position:'fixed',zIndex:'10',left:'18px',top:'104px',background:'#221f19',padding:'10px',color:'#f5dfb2',borderRadius:'7px'});
document.body.append(renderNotice60);document.querySelector('footer').prepend(resume60);
function snapshot60(){
 const p=camera.position;
 return {i:playerIndex,x:p.x,y:p.y,z:p.z,yaw,pitch,third:third16,mode,wx:wxMode17,day:dayMode17};
}
function valid60(v){
 return !!v&&Number.isInteger(v.i)&&v.i>=0&&v.i<playerChoices.length&&[v.x,v.y,v.z,v.yaw,v.pitch].every(Number.isFinite)&&v.x>=-82&&v.x<=70&&v.y>=.2&&v.y<=8.4&&v.z>=-92&&v.z<=35&&typeof v.mode==='string'&&v.mode.length<25&&v.mode!=='overview';
}
function restore60(v){
 if(!valid60(v))return false;
 choose(v.mode);camera.position.set(v.x,v.y,v.z);yaw=v.yaw;pitch=v.pitch;third16=v.third===true;cameraView();
 if(['auto','rain','clear'].includes(v.wx))wxMode17=v.wx;if(['auto','day','night'].includes(v.day))dayMode17=v.day;
 prevX=v.x;prevZ=v.z;tickCover55();cameraHold59();syncAvatar16(performance.now());return true;
}
function save60(force=false,t=performance.now()){
 if(!game16||!force&&t-savedAt60<1800)return false;const v=frozen60??(orbit?null:snapshot60());if(!valid60(v))return false;
 try{sessionStorage.setItem(checkpointKey60,JSON.stringify(v));savedAt60=t;return true;}catch{return false;}
}
function recover60(){
 try{const v=JSON.parse(sessionStorage.getItem(checkpointKey60)||'null');if(!valid60(v))return false;if(!pick16(v.i,false))return false;return restore60(v);}catch{return false;}
}
function peek60(){
 if(!game16)return false;
 if(frozen60)return return60(false);
 frozen60=snapshot60();if(!valid60(frozen60)){frozen60=null;return false;}
 save60(true);if(act21)hideActions21();if(document.pointerLockElement)document.exitPointerLock();keys.clear();menu16.hidden=true;
 choose('overview');applyCast40();resume60.hidden=false;return true;
}
function return60(lock=true){
 if(!frozen60)return false;const v=frozen60;frozen60=null;menu16.hidden=true;who16.hidden=false;resume60.hidden=true;
 if(!restore60(v))return false;applyCast40();keys.clear();save60(true);if(lock)requestLook27();return true;
}
resume60.onclick=()=>return60();
const originalPreview60=document.querySelector('#preview16').onclick;
document.querySelector('#preview16').onclick=e=>{if(game16){peek60();return;}originalPreview60.call(e.currentTarget,e);};
const originalMap60=document.getElementById('overview').onclick;
document.getElementById('overview').onclick=e=>{if(game16){peek60();return;}originalMap60.call(e.currentTarget,e);};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&frozen60){e.preventDefault();return60(false);}},true);
window.addEventListener('pagehide',()=>save60(true));
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){save60(true);keys.clear();bgTracks60=music;if(bgTracks60){beat56.pause();rapRecord57.pause();}}
 else if(bgTracks60){bgTracks60=false;beat56.play().catch(()=>{});rapRecord57.play().catch(()=>{});}
});
R.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();lost60=true;keys.clear();save60(true);renderNotice60.hidden=false;});
R.domElement.addEventListener('webglcontextrestored',()=>{lost60=false;renderNotice60.hidden=true;R.shadowMap.needsUpdate=true;});
const cap60=.75;
R.setPixelRatio(cap60);R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;
function frame60(t){
 if(document.hidden||lost60){lastFrame60=t;return false;}
 const ms=lastFrame60?Math.min(200,t-lastFrame60):16.7;lastFrame60=t;frameCount60++;
 adaptive72(ms,t);
 save60(false,t);return true;
}


const partyBodies61=party22.map((a,i)=>{
 const skin=[skins[3],skins[2],skins[4]][i],nudes=new T.Group();a.b.add(nudes);const original=a.b.children.slice(5,-1);
 if(i!==1){
  for(const s of [-1,1])ovalLocal(nudes,[.075,.062,.054],[s*.066,.337,.120],skin);
 }
 nudes.visible=false;
 return {a,i,skin,nudes,original,
  x:a.r.position.x,z:a.r.position.z,y:a.r.position.y,h:a.r.rotation.y,
  clothUp:a.b.children[1].material,clothDown:a.b.children[2].material,
  arm:a.arms.map(g=>g.children[0].material),leg:a.legs.map(g=>[g.children[0].material,g.children[1].material]),done:false};
});
const requestParty61=partyBodies61.map(q=>({name:'Tanečnice '+(q.i+1)+' · 18+',actor:q.a,type:'party61',idx:q.i}));
interaction21.push(...requestParty61);
let sceneParty61=null,lastPartyVoice61=-50000;
function styleParty61(q){
 const {a,i,skin}=q,top=i===0||i===1||q.done,bottom=i===0||i===2||q.done;
 a.b.children[1].material=top?mat(skin):q.clothUp;
 a.b.children[2].material=bottom?mat(skin):q.clothDown;
 a.arms.forEach((g,j)=>g.children[0].material=top?mat(skin):q.arm[j]);
 a.legs.forEach((g,j)=>{g.children[0].material=bottom?mat(skin):q.leg[j][0];g.children[1].material=bottom?mat(skin):q.leg[j][1];});
 q.nudes.visible=top&&i!==1;
 if(i===0)q.original.forEach(o=>o.visible=false);
}
function cancelParty61(){
 if(sceneParty61?.q){
  const q=sceneParty61.q;q.a.r.position.set(q.x,q.y,q.z);q.a.r.rotation.y=q.h;sceneParty61=null;
 }
}
function setParty61(v){
 adult22=!!v;adultButton22.textContent=adult22?'Scénka 18+: zap.':'Scénka 18+: vyp.';
 for(const p of partyNodes22.slice(5))p.visible=adult22;
 if(!adult22){gag22.hidden=true;partyStart22=-1;partyLine22=-1;cancelParty61();
  if(act21?.type==='party61')hideActions21();if(localSource21.startsWith('Tanečnice')){localUntil21=0;talk21.hidden=true;}
 }
 return adult22;
}
adultButton22.onclick=()=>setParty61(!adult22);setParty61(false);
function nearParty61(){
 if(!adult22||orbit||!game16||!menu16.hidden)return null;
 let best=null,dd=2.2;
 if(camera.position.z<table22.z+.20)return null;
 for(const q of requestParty61){
  const p=q.actor.r.position,d=Math.hypot(p.x-camera.position.x,p.z-camera.position.z);
  if(d<dd){dd=d;best=q;}
 }
 return best;
}
function partyAction61(idx,t,play=true){
 if(!adult22||sceneParty61||!requestParty61[idx]||nearParty61()?.idx!==idx)return false;
 const q=partyBodies61[idx];if(idx!==0&&q.done)return false;
 sceneParty61={q,t,x:camera.position.x,z:camera.position.z,committed:false};
 const msg=idx===0?'Jo, ráda tě obejmu.':'Jo, dneska mi to nevadí.';
 scoped55(q.a.r,()=>say51('Tanečnice '+(idx+1),msg,t,2.1,null,false));
 return true;
}
function partyTick61(t,play=true){
 if(!adult22)return;
 for(const q of partyBodies61)styleParty61(q);
 const q=sceneParty61?.q;
 if(!q){
  const near=nearParty61();
  if(near?.idx===0&&t-lastPartyVoice61>25000&&!currentV48&&!window.speechSynthesis?.speaking&&t>=localUntil21){
   lastPartyVoice61=t;const line='Jo, jsem nadržená, kurva! Kdo mi to udělá, do píči?';
   scoped55(party22[0].r,()=>say51('Tanečnice 1',line,t,4.6,clip51('partyVoice61'),false));
   if(play&&window.speechSynthesis){const cz=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('cs'));if(cz){const u=new SpeechSynthesisUtterance(line);u.voice=cz;u.lang='cs-CZ';u.volume=.96;u.rate=.95;speechSynthesis.speak(u);}}
  }
  return;
 }
 const age=(t-sceneParty61.t)/1000,a=q.a;
 if(Math.hypot(sceneParty61.x-camera.position.x,sceneParty61.z-camera.position.z)>.52||orbit||!menu16.hidden){cancelParty61();return;}
 if(q.i!==0){
  if(age>.78){q.done=true;styleParty61(q);}
  if(age>1.82){cancelParty61();return;}
  a.arms[0].rotation.x=-.48-Math.sin(Math.min(age/1.82,1)*Math.PI)*.9;
  return;
 }
 const px=sceneParty61.x,pz=sceneParty61.z,pathZ=pz-.44,step=Math.min(1,Math.max(0,age/1.10)),down=Math.min(1,Math.max(0,(age-3.1)/1.02));
 const s=(step*step*(3-2*step))*(1-down);
 a.r.position.set(q.x+(px-q.x)*s,q.y*(1-s)+.045*s,q.z+(pathZ-q.z)*s);
 a.r.rotation.y=Math.atan2(px-a.r.position.x,pz-a.r.position.z);
 a.arms[0].rotation.x=-.21-1.11*s;a.arms[1].rotation.x=-.21-1.11*s;
 a.arms[0].rotation.z=.28-.34*s;a.arms[1].rotation.z=-.28+.34*s;
 a.hh.rotation.z=.14*s;a.b.rotation.x=.18*s;
 if(age>=4.2)cancelParty61();
}


const amb62={value:.58},mMusic62={value:.73};
const mixPane62=document.createElement('div');mixPane62.style.cssText='display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#eee1b7';
function slider62(title,o){const l=document.createElement('label'),q=document.createElement('input');q.type='range';q.min='0';q.max='100';q.value=Math.round(o.value*100);q.setAttribute('aria-label',title);q.oninput=()=>o.value=Number(q.value)/100;l.append(title+' ',q);mixPane62.append(l);}
slider62('Okolní zvuky',amb62);slider62('Hip hop',mMusic62);document.getElementById('mapPanel21').append(mixPane62);
function noiseTargets62(speech,isClub,bar=false,wc=false,sd=99){
 const factor=amb62.value*(speech?.45:1),indoors=bar||wc,wall=indoors?.35:isClub?.67:1;
 return {crowd:0,car:.58*factor*wall,tram:.72*factor*wall,rain:.15*factor*(indoors?.12:1),wind:0,skate:.095*factor,siren:sd<=5.2?.017*factor:0};
}
function interactAt62(list=interaction21){
 const v=new T.Vector3();camera.getWorldDirection(v);const n=Math.hypot(v.x,v.z)||1;
 let best=null,score=Infinity,blind=null,near=1.65;
 for(const a of list){
  if(!a.actor?.r?.visible||a.type==='party61'&&!adult22)continue;
  const p=a.actor.r.position,d=dist55(a.actor.r);
  if(d>.15&&d<near){blind=a;near=d;}
  if(d<.15||d>2.65)continue;
  const dot=(v.x*(p.x-camera.position.x)+v.z*(p.z-camera.position.z))/(d*n);
  if(dot<.24)continue;
  const s=d*(.37+(1-dot)*.89);
  if(s<score){score=s;best=a;}
 }
 return best??blind;
}
const namedVoices62=[
 [sub20,(t,p)=>sabotSpeak69(t,p)],
 [taf24,(t,p)=>sayTaf24(t,p)],[pl25,(t,p)=>plSay25(t,p)],[dan33,(t,p)=>greetDan33(t,p)],[celka34,(t,p)=>celkaSpeak34(t,p)],
 [martens35,(t,p)=>martensSpeak35(t,p)],[zed38,(t,p)=>sayZed38(t,p)],[nino39,(t,p)=>ninoSpeak39(t,p)],
 [roses41,(t,p)=>roseSpeak41(t,p)],[dispatch41,(t,p)=>triggerDispatch41(t,p)],[mayor51,(t,p)=>extraSpeak51('mayor',t,p)],
 [bohus51,(t,p)=>extraSpeak51('bohus',t,p)],[luba54,(t,p)=>talkRamp54('luba54',t,p)]
];
const namedRoots62=namedVoices62.map(q=>q[0].r),said62=new Map();let voiceAnchor62=null;
function nearestVoice62(){
 const n=nearest55(namedRoots62,3.05);
 if(n)return n;
 return nearest55(actors55);
}
function pickVoice62(entries=namedVoices62){
 const root=nearest55(entries.map(([a])=>a.r),3.05);
 return entries.find(([a])=>a.r===root)??null;
}
function voiceTick62(t,play=true){
 if(t<namedReserve78)return;
 if(!game16||orbit||!menu16.hidden||act21||firstWC42()||rScene28||brawl21||drink27||!actionBox21.hidden||voicePriority59(t))return;
 const q=pickVoice62();if(!q){voiceAnchor62=null;return;}
 const [a,fn]=q;
 if(!a.r.visible||isChosen40(a)||t-(said62.get(a.r)??-90000)<18000)return;
 if(voiceAnchor62===a.r)return;voiceAnchor62=a.r;
 const before=localUntil21;scoped55(a.r,()=>fn(t,play));
 if(localUntil21>before)said62.set(a.r,t);else voiceAnchor62=null;
}
const pinned62=[...mainCast55];
const background62=[...standing18,...friends16,...groupDan33,...cast12.filter(a=>a.kind==='dance')];
function checkSpacing62(){
 let best=99;
 for(let i=0;i<pinned62.length;i++)for(let j=i+1;j<pinned62.length;j++){
  const a=pinned62[i].r.position,b=pinned62[j].r.position;best=Math.min(best,Math.hypot(a.x-b.x,a.z-b.z));
 }return best;
}
for(const [a,dx,dz] of [[mich50,-.28,0],[maniak50,.26,-.04],[martens35,.24,-.24],[celka34,.18,.27]]){
 const p=a.r.position;const x=p.x+dx,z=p.z+dz;if(!solids.some(([l,h,w,s])=>x>l-.2&&x<h+.2&&z>w-.2&&z<s+.2)){p.x=x;p.z=z;a.x=x;a.z=z;}
}
for(const a of background62){
 const p=a.r.position,avoid=pinned62.filter(q=>q!==a).map(q=>q.r.position);
 if(!avoid.some(v=>Math.hypot(v.x-p.x,v.z-p.z)<1.32))continue;
 for(let k=0;k<26;k++){
  const u=k*2.399963,dr=k<13?1.18:1.55,x=p.x+Math.cos(u)*dr,z=p.z+Math.sin(u)*dr;
  if(Math.abs(floorAt(x,z)-floorAt(p.x,p.z))>.18||avoid.some(v=>Math.hypot(v.x-x,v.z-z)<1.38)||background62.some(q=>q!==a&&Math.hypot(q.r.position.x-x,q.r.position.z-z)<.7)||solids.some(([l,h,w,s])=>x>l-.23&&x<h+.23&&z>w-.23&&z<s+.23))continue;
  p.x=x;p.z=z;a.x=x;a.z=z;
  const j=standing18.indexOf(a);if(j>=0){extraHomes18[j]=[x,z];if(avoid.some(v=>Math.hypot(v.x-dryStanding18[j][0],v.z-dryStanding18[j][1])<1.38))dryStanding18[j]=[x,z];}
  const i=cast12.indexOf(a);if(i>=0)castHome17[i]=[x,z];break;
 }
}


const crewAnchor63={x:-18.36,z:-11.98},crewWords63=[
 'Tak, nejsi čistá rasa. Si určitě z Ukrajiny a bereš nám práci.',
 'Za co si mám kupovat škopky a drogy, ty hajzle?'
],crewVoice63=[clip51('crewThreat63'),clip51('crewAnswer63')];
let crewScene63=null,crewReady63=true,crewLast63=-90000;
const ease63=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x);};
function crewDistance63(){return Math.hypot(camera.position.x-crewAnchor63.x,camera.position.z-crewAnchor63.z);}
function crewDown63(t=performance.now()){const a=crewScene63?(t-crewScene63.t)/1000:0;return a>=.88&&a<3.42;}
function startCrew63(t=performance.now()){
 if(!game16||orbit||!menu16.hidden||crewScene63||!crewReady63||brawl21||act21||crewDistance63()>2.9||t-crewLast63<9500)return false;
 const {x,z}=camera.position;
 const spots=pavementCrew.map(p=>({p,x:p.r.position.x,y:p.r.position.y,z:p.r.position.z,rot:p.r.rotation.clone(),b:p.b.rotation.clone(),ay:p.arms.map(a=>a.rotation.clone()),ly:p.legs.map(l=>l.rotation.clone())}));
 crewScene63={t,x,z,spots,yaw,pitch,line:0,hit:-1};crewReady63=false;crewLast63=t;
 return true;
}
function stopCrew63(){
 const g=crewScene63;if(!g)return;crewScene63=null;
 for(const {p,x,y,z,rot,b,ay,ly} of g.spots){p.r.position.set(x,y,z);p.r.rotation.copy(rot);p.b.rotation.copy(b);p.arms.forEach((v,i)=>v.rotation.copy(ay[i]));p.legs.forEach((v,i)=>v.rotation.copy(ly[i]));}
 if(!orbit&&Math.hypot(camera.position.x-g.x,camera.position.z-g.z)<3.8){camera.position.y=floorAt(camera.position.x,camera.position.z)+1.68;pitch=g.pitch;cameraView();}
}
function bumpCrew63(t,duration,play){if(play)comicHit78(t,true,1.11);}
function crewEncounter63(t,play=true){
 if(!crewScene63){
  const d=crewDistance63();
  if(d>5.45)crewReady63=true;
  if(d<=2.86&&game16&&!orbit&&menu16.hidden&&(!currentV48||!play)&&!timoProtected78(t)&&!window.speechSynthesis?.speaking)startCrew63(t);
 }
 const g=crewScene63;if(!g)return;
 const e=(t-g.t)/1000;
 if(orbit||!game16||!menu16.hidden||Math.hypot(camera.position.x-g.x,camera.position.z-g.z)>4.4){stopCrew63();return;}
 const down=ease63((e-.87)/.38)*(1-ease63((e-2.95)/.54));
 const retreat=ease63((e-3.85)/1.30);
 const ring=ease63(e/.81)*(1-retreat);
 const axis=Math.atan2(g.x-crewAnchor63.x,g.z-crewAnchor63.z);
 for(const [i,s] of g.spots.entries()){
  const a=axis+(i-2)*.74+Math.PI,r=i===1||i===3?.94:1.14;
  const targetX=g.x+Math.sin(a)*r,targetZ=g.z+Math.cos(a)*r;
  const x=T.MathUtils.lerp(s.x,targetX,ring),z=T.MathUtils.lerp(s.z,targetZ,ring);
  const w=t*.020+i*1.72,phase=e-(1.14+i*.34);
  const strike=phase>0&&phase<.66?Math.sin(phase*Math.PI/.66)**2:0;
  s.p.r.position.set(x,s.y+.017*ring*Math.abs(Math.sin(w)),z);
  s.p.r.rotation.y=retreat>.99?s.rot.y:Math.atan2(g.x-x,g.z-z);
  s.p.b.rotation.x=.28*down+.18*strike;
  s.p.arms[0].rotation.x=-.25-.82*strike+.24*(1-down)*ring*Math.sin(w);
  s.p.arms[1].rotation.x=-.29-.62*strike-.24*(1-down)*ring*Math.sin(w);
  s.p.legs[0].rotation.x=-.72*strike+.43*(1-down)*ring*Math.sin(w);
  s.p.legs[1].rotation.x=-.38*(1-down)*ring*Math.sin(w);
 }
 if(down){camera.position.y=floorAt(camera.position.x,camera.position.z)+1.68-1.11*down;pitch=g.pitch-.34*down+.10*down*Math.sin(t*.023);cameraView();camera.rotation.z=.29*down;}
 const moment=Math.floor((e-1.30)*3.1);
 if(e>=1.30&&e<2.88&&moment!==g.hit){g.hit=moment;bumpCrew63(t,.10,play);}
 if(e>.34&&g.line===0&&(!currentV48||!play)){
  const a=crewVoice63[0],sec=Number.isFinite(a?.duration)?a.duration:4.7;
  g.line=1;g.next=e+sec+.29;
  scoped55(g.spots[2].p.r,()=>say51('Chlápek v bomberu',crewWords63[0],t,sec,a,play));
 }
 if(g.line===1&&!g.ouch78&&e>=g.next&&(!play||!busyV70(t))){
  g.ouch78=true;g.next=e+2.55;sayCZ77('Ty','Au, au! Do koulí ne!',t,2.4,play,1.04,1.06);
 }
 if(g.line===1&&g.ouch78&&e>=g.next&&(!play||!busyV70(t))){
  const a=crewVoice63[1],sec=Number.isFinite(a?.duration)?a.duration:3.3;
  g.line=2;g.done=e+sec+.25;
  scoped55(g.spots[1].p.r,()=>say51('Druhý chlápek',crewWords63[1],t,sec,a,play));
 }
 if(e>18.8||g.line===2&&e>=Math.max(g.done,5.25)&&(!play||!busyV70(t)))stopCrew63();
}


const pairLine65='Jo, nevím, jak se jmenuješ, ale lízej mě.',pairClip65=clip51('pairVoice65');
let lastPair65=-95000,pairReady65=true;
function pairSpeak65(t,play=true){
 if(!game16||orbit||!menu16.hidden||!firstWC42()){pairReady65=true;return false;}
 const d=Math.hypot(camera.position.x-pairA19.r.position.x,camera.position.z-pairA19.r.position.z);
 if(d>3.1){pairReady65=true;return false;}
 if(d>1.82||!pairReady65||t-lastPair65<12000||play&&(currentV48||window.speechSynthesis?.speaking||voicePriority59(t)))return false;
 pairReady65=false;lastPair65=t;
 scoped55(pairA19.r,()=>say51('Žena u kabinky',pairLine65,t,(Number.isFinite(pairClip65?.duration)?pairClip65.duration:3.3)+.21,pairClip65,play));return true;
}
const door65=new T.Group();scene.add(door65);door65.position.set(8.27,.02,-11.27);
plank(door65,[1.02,2.14,.073],[.51,1.08,-.021],0xb8a66a);
for(const y of [.44,1.67])plank(door65,[1.00,.04,.025],[.51,y,.023],0x746442);
plank(door65,[.064,.035,.109],[.883,1.03,.047],0x4d4a3e);
board('WC · OTEVŘENO',8.10,2.43,-10.65,1.46,.24,'#e4d58c','#342d23',-Math.PI/2);
const route65=[[2.91,-8.25],[2.91,-9.83],[6.81,-9.83],[6.81,-10.66],[8.95,-10.66]];
for(let i=1;i<route65.length;i++){
 const [x,z]=route65[i-1],[u,v]=route65[i],dx=u-x,dz=v-z,len=Math.hypot(dx,dz),th=Math.atan2(dx,dz);
 const marks=Math.max(2,Math.floor(len/.42));
 for(let j=1;j<=marks;j++){const f=j/(marks+1);const o=box(x+dx*f,.054,z+dz*f,.05,.008,.23,0xcbbb66);o.rotation.y=th;}
 const k=box(u-dx/len*.09,.057,v-dz/len*.09,.07,.009,.29,0xd7bf66);k.rotation.y=th+.54;
}
addMap51('WC · otevřené západní dveře','wcWest65');
const stoolHost65=stall49,hostSkin65=0xba9077,colPants65=0x323137;
stoolHost65.r.position.set(11.60,.073,-12.91);stoolHost65.r.rotation.y=0;
for(const a of stoolHost65.legs)a.visible=false;
for(const s of [-1,1]){
 limb(stoolHost65.r,[s*.087,.53,.024],[s*.121,.493,.300],.082,colPants65);
 limb(stoolHost65.r,[s*.121,.493,.300],[s*.122,.135,.355],.058,colPants65);
 ovalLocal(stoolHost65.r,[.079,.06,.113],[s*.123,.065,.388],0x322c2c);
}
const hostLines65=['Hej, brácho, dáš si se mnou vpicha? Fakt, fakt je to, fakt je to dobrý matroš, pojď.','Ne. Já radši škopek, chápeš? Ty fetko zasraná.'];
const syringe77=new T.Group();stoolHost65.arms[1].add(syringe77);syringe77.position.set(.03,-.28,.19);syringe77.rotation.set(.35,0,.61);
limb(syringe77,[0,0,0],[0,.106,0],.014,0xd7e3de);limb(syringe77,[0,.106,0],[0,.154,0],.003,0xa7a8a2);
const pinBlood77=Array.from({length:6},()=>{const p=ovalLocal(scene,[.014,.012,.017],[0,0,0],0x8c1b28);p.visible=false;return p;});
let pinAt77=-2000;
const hostClips65=[clip51('stallOffer65'),clip51('stallNo65')];let stallTalk65=null,lastHost65=-97000,rearmHost65=true;
function stallGreet65(t,play=true){
 const p=stoolHost65.r,here=game16&&firstWC42()&&menu16.hidden&&!orbit,q=p.position,d=Math.hypot(camera.position.x-q.x,camera.position.z-q.z);
 stoolHost65.b.position.y=.57;stoolHost65.b.rotation.x=.095+.024*Math.sin(t*.002);
 stoolHost65.arms[0].rotation.x=-.58+.10*Math.sin(t*.004);stoolHost65.arms[1].rotation.x=-.41-.11*Math.sin(t*.003);
 const dAge=(t-pinAt77)/1000;
 for(let i=0;i<pinBlood77.length;i++){const o=pinBlood77[i],u=dAge-i*.018;o.visible=here&&u>=0&&u<.55;if(o.visible){const tip=syringe77.getWorldPosition(new T.Vector3());o.position.set(tip.x+.22*u*Math.cos(i*2.39),tip.y+.63*u-u*u*2.1,tip.z+.37*u*Math.sin(i*2.39));}}
 stoolHost65.hh.rotation.y=.23*Math.sin(t*.002);stoolHost65.hh.rotation.x=.10+.052*Math.sin(t*.0023);
 if(!here||d>2.65){rearmHost65=true;stallTalk65=null;return false;}
 if(stallTalk65&&t>=stallTalk65.next&&(!play||!currentV48&&!window.speechSynthesis?.speaking)){
  if(stallTalk65.pending){const s=stallTalk65.dur;stallTalk65.pending=false;stallTalk65.next=t+(s+.28)*1000;scoped55(p,()=>say51('Pankáč na míse',hostLines65[0],t,s+.18,hostClips65[0],play));return true;}
  const a=hostClips65[1],s=Number.isFinite(a?.duration)?a.duration:3.1;
  scoped55(p,()=>say51('Ty',hostLines65[1],t,s+.14,a,play));stallTalk65=null;return true;
 }
 if(!stallTalk65&&rearmHost65&&d<1.46&&t-lastHost65>=16000&&!session49&&!wcDoing42&&(!play||!voicePriority59(t))){
  rearmHost65=false;lastHost65=t;pinAt77=t;const a=hostClips65[0],s=Number.isFinite(a?.duration)?a.duration:5;
  scoped55(p,()=>sayCZ77('Pankáč na míse','Au!',t,.52,play));
  stallTalk65={next:t+690,pending:true,dur:s};return true;
 }
 return false;
}


const esto66=trio36[2].a;
const estoJacket66=0x304b56,estoPanel66=0x243139,estoPiping66=0xd7d8c3,estoSkin66=trio36Spec[2].skin;
const top66=ovalLocal(esto66.hh,[.123,.042,.110],[0,.112,-.010],0x38312e);top66.name='Esto · krátké vlasy';
for(const side of [-1,1]){
 const fade=ovalLocal(esto66.hh,[.017,.056,.076],[side*.106,.064,-.004],0x564744);fade.rotation.z=side*.16;
 const ear=ovalLocal(esto66.hh,[.019,.032,.021],[side*.122,-.004,-.003],estoSkin66);ear.rotation.x=-.19;
}
for(let j=0;j<20;j++){
 const th=j*2.399963,rr=.025+.065*Math.sqrt(j/20),x=Math.sin(th)*rr,z=Math.cos(th)*rr-.015;
 const y=.126+.026*Math.max(0,1-rr/.09);
 ovalLocal(esto66.hh,[.009,.005+.002*(j%3),.015],[x,y,z],[0x3c3530,0x4a4038,0x312c29][j%3]).rotation.y=.18+th*.07;
}
const chin66=ovalLocal(esto66.hh,[.061,.026,.016],[0,-.091,.090],0x9d7769);chin66.name='Esto · lehké strniště';
for(const side of [-1,1])for(let i=0;i<5;i++){
 const x=side*(.021+i*.011),y=-.087+i*.005;
 ovalLocal(esto66.hh,[.0045,.0031,.004],[x,y,.107-Math.abs(x)*.12],[0x6d544b,0x7d6258,0x8c6b5b][i%3]);
}
esto66.b.children[1].material=mat(0x161719);esto66.b.children[2].material=mat(0x151618);
const capEsto79=ovalLocal(esto66.hh,[.145,.078,.123],[0,.124,-.012],0xb33437);capEsto79.name='Esto · červená truckerka';
ovalLocal(esto66.hh,[.114,.061,.031],[0,.129,.100],0xe5e2d9);
ovalLocal(esto66.hh,[.145,.015,.091],[0,.083,.176],0xb33437).rotation.x=.12;
for(const d of [-1,1]){
 const arm=esto66.arms[d<0?0:1];
 arm.children[0].material=mat(estoSkin66);arm.children[1].material=mat(estoSkin66);
 limb(arm,[0,0,0],[d*.025,-.103,.015],.064,0x171719);
 for(let j=0;j<10;j++){
  const y=-.117-j*.014,z=.057+j*.012,x=d*(.024+.012*Math.sin(j*1.1));
  limb(arm,[x-.021,y,z],[x+.024,y-.024,z+.004],.006,j%3?0x2b3130:0x4b3935);
 }
}
for(let j=0;j<8;j++){
 const z=.106+.019*Math.cos(j*.55),x=(j-3.5)*.021;
 limb(esto66.b,[x,.530+.014*Math.sin(j*.7),z],[x+.009,.482,z+.007],.005,0x38302d);
}
for(const [i,l] of esto66.legs.entries()){
 const s=i?1:-1;l.children[0].material=mat(0x303536);l.children[1].material=mat(0xb78b74);l.children[2].material=mat(0x242727);
 ovalLocal(l,[.088,.044,.077],[s*.007,-.327,.037],0x303536);
 ovalLocal(l,[.060,.095,.075],[s*.011,-.613,.017],0xd4d3bd);
 for(let j=0;j<2;j++)ovalLocal(l,[.061,.008,.075],[s*.011,-.565-j*.031,.016],0x35434c);
 ovalLocal(l,[.080,.014,.135],[s*.012,-.711,.091],0xcac1ab);
 for(let j=0;j<3;j++)plank(l,[.075,.012,.008],[s*.010,-.654,.104+j*.016],0xa2a28f);
}
const chosenMenu66=new Set([
 'MC Scissal','Sabit','Tafrob','MC Pluto','Mája','Májina mladší ségra','Hranatej Dan','Paní Čelka','Martens','Šimi','Andre a Brada','Esto','Eliška','Optik','Zed','El Niño','Konstantin','Brněnský výpravčí','Michajlov','Maniak','Franta Kocourek','Záviš, kníže pornofolku','Tony Hawk','DJ Arsen','DJ Chocolatic'
]);
for(const b of cards16.querySelectorAll('button')){
 const label=b.querySelector('b')?.textContent?.trim();if(!chosenMenu66.has(label))b.remove();
}
desc40.textContent='Tvoje postavy z klubu';


const wcLocal67=new Set([drunk58.r, pairA19.r, pairB19.r, stoolHost65.r]);
function wcVoice67(p){return firstWC42() ? wcLocal67.has(p) : !wcLocal67.has(p);}
let inVoiceWC67=false,drunkRun67=null,drunkReady67=true,drunkLast67=-20000;
function crossWC67(){
 const now=firstWC42();if(now===inVoiceWC67)return;
 inVoiceWC67=now;
 for(let i=voicesQ48.length-1;i>=0;i--)if(!wcVoice67(voicesQ48[i].owner55))voicesQ48.splice(i,1)[0].done();
 if(currentV48||window.speechSynthesis?.speaking||timoProtected78(performance.now())||performance.now()<localUntil21)return;
 if((!lockedSource55||!wcVoice67(lockedSource55))&&!currentV48){
  if(window.speechSynthesis?.speaking)window.speechSynthesis.cancel();
  lockedSource55=null;localUntil21=0;talk21.hidden=true;
 }
}
const drunkLines67=["Blééé! Ty jo, mně je blbě. Jsem to dneska trošku přehnal.","Já jsem slyšel, že Sabot do toho piva přimíchává Okenu. Ale nevěřil jsem tomu.","Uééé… To je blé!"];
const drunkClips67=drunkLines67.map((_,i)=>clip51('drunkVoice67_'+i));
function drunkVomit67(t){const a=drunkRun67;if(!a||a.stage===1)return null;const el=(t-a.spoke)/1000;return el>=.30&&el<1.86?el-.30:null;}
function drunkTick67(t,play=true){
 const p=drunk58.r,d=Math.hypot(camera.position.x-p.position.x,camera.position.z-p.position.z);
 const inside=game16&&menu16.hidden&&firstWC42();
 if(!inside||d>2.66){drunkReady67=true;drunkRun67=null;drunk58.mouth.scale.y=.015;return false;}
 if(!drunkRun67){
  if(!drunkReady67||d>2.08||t-drunkLast67<24000||session49||wcDoing42||(play&&(currentV48||window.speechSynthesis?.speaking||(!talk21.hidden&&t<localUntil21))))return false;
  drunkReady67=false;drunkLast67=t;drunkRun67={stage:-1,next:t,spoke:t};
 }
 const a=drunkRun67;
 if(a.stage>=0)drunk58.mouth.scale.y=.015+Math.max(0,Math.sin((t-a.spoke)*.024))*(a.stage===1?.018:.032);
 if(t<a.next||play&&(currentV48||window.speechSynthesis?.speaking))return false;
 if(a.stage>=2){drunkRun67=null;drunk58.mouth.scale.y=.015;return false;}
 a.stage++;a.spoke=t;const c=drunkClips67[a.stage],fallback=[4.1,5.9,2.4][a.stage],s=Number.isFinite(c?.duration)?Math.max(c.duration,1.9):fallback;
 scoped55(p,()=>say51('Chlápek na WC',drunkLines67[a.stage],t,s+.10,c,play));
 a.next=t+(s+.30)*1000;return true;
}

const redEyes67=new Map();
const jointClouds67=Array.from({length:15},()=>{const p=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xdfdbca,transparent:true,opacity:0,depthWrite:false}));scene.add(p);p.visible=false;return p;});
const jointMuzzle67=new T.Vector3(),jointFp67=new T.Group();camera.add(jointFp67);jointFp67.position.set(.20,-.26,-.49);
plank(jointFp67,[.011,.010,.082],[0,0,0],0xdcc9a5);ovalLocal(jointFp67,[.007,.007,.008],[0,0,-.041],0xbf6940);jointFp67.visible=false;
function reddenJoint67(actor){
 if(!actor?.hh)return;
 if(!redEyes67.has(actor)){
  const group=new T.Group();group.name='Zarudlé oči · 10 sekund';actor.hh.add(group);
  for(const sign of [-1,1]){
   ovalLocal(group,[.020,.020,.013],[sign*.052,.010,.106],0xf08282);
   ovalLocal(group,[.009,.010,.007],[sign*.052,.009,.120],0x3e2427);
  }
  redEyes67.set(actor,group);
 }
 redEyes67.get(actor).visible=true;
}
function resetJoint67(){
 for(const group of redEyes67.values())group.removeFromParent();redEyes67.clear();
 for(const p of jointClouds67)p.visible=false;jointFp67.visible=false;
 camera.rotation.z=0;cam16.rotation.z=0;
 const a=document.getElementById('jointLaugh67');if(a){ignoreVoice48(a);if(!a.paused)a.pause();}
}
function jointScene67(s,u){
 const a=s.partner67??(s.partner67=rasta.filter(k=>k.r.visible).sort((a,b)=>a.r.position.distanceToSquared(camera.position)-b.r.position.distanceToSquared(camera.position))[0]);
 if(!a)return;
 reddenJoint67(a);reddenJoint67(player16);
 jointFp67.visible=u<2.1&&!useThird55();
 jointFp67.position.y=-.31+.176*Math.sin(Math.PI*Math.min(1,u/2.1));
 if(u<2.1){a.arms[1].rotation.x=-.69-.47*Math.sin(Math.PI*u/2.1);a.hh.rotation.x=.10;}
 if(u>2.65){
  const k=.50+.50*Math.sin(u*19);
  a.b.rotation.x=.19+.18*k;a.hh.rotation.x=-.21-.11*k;a.mouth.scale.y=.019+.024*k;
  player16.b.rotation.x=.07+.14*k;player16.mouth.scale.y=.016+.023*k;
 }
 if(u>1.12){
  a.hh.updateWorldMatrix(true,false);jointMuzzle67.set(0,-.055,.128);a.hh.localToWorld(jointMuzzle67);
  for(const [i,p] of jointClouds67.entries()){
   const q=(u-1.12-i*.066)/2.65;p.visible=q>=0&&q<1;if(!p.visible)continue;
   p.position.copy(jointMuzzle67);p.position.x+=q*(.42+.21*Math.sin(i*2.39));p.position.y+=q*(.62+.14*(i%4));p.position.z+=q*.59;
   p.scale.setScalar(.17+q*.69);p.material.opacity=.35*Math.sin(Math.PI*q);
  }
 }
 if(!rReduced28.matches){
  const amt=Math.min(1,u*2,Math.max(0,10-u)*1.5)*.045,tilt=Math.sin(u*3.4)*amt;
  camera.rotation.z+=tilt;cam16.rotation.z+=tilt;
 }
}


const rampVoice68={position:{x:ramp.x,y:.08,z:ramp.z}},rampTip68=new T.Vector3(),rampInv68=new T.Quaternion(),rampAlong68=new T.Quaternion(),rampSide68=new T.Vector3(0,0,1),rampOffset68=new T.Vector3();
let rampGreeted68=false;
function rampEdgeDist68(){
 const p=camera.position;
 if(!game16||orbit||!menu16.hidden||firstWC42()||p.y>4.6||p.y<.55)return Infinity;
 return Math.hypot(Math.max(0,Math.abs(p.x-ramp.x)-3.7),Math.max(0,Math.abs(p.z-ramp.z)-2.4));
}
function tonyApproach68(t,play=true){
 const d=rampEdgeDist68();
 if(d>5.2){rampGreeted68=false;return false;}
 if(d>3.0||rampGreeted68||isChosen40(tony56)||!tony56.r.visible||rScene28||brawl21||drink27||t-lastTony56<15000)return false;
 if(play&&(currentV48||voicesQ48.length||window.speechSynthesis?.speaking||(!talk21.hidden&&t<localUntil21)))return false;
 return tonySpeak56(t,play);
}
function tonyAir68(t){
 if(isChosen40(tony56)||!tony56.r.visible)return;
 const phase=t*.001*1.23+4.16,u=Math.sin(phase)*3.58,side=Math.sign(u)||1;
 const m=(phase-Math.PI/2)/Math.PI,k=Math.round(m),delta=(m-k)*Math.PI;
 const i=((k%5)+5)%5, air=i===0||i===2, width=air?.48:.29;
 const q=T.MathUtils.clamp((delta+width)/(2*width),0,1);
 const arch=Math.sin(Math.PI*q),sm=q*q*(3-2*q);
 const y=rampY(u),slope=Math.atan((rampY(u+.035)-rampY(u-.035))/.07);
 const rider=tony56,b=skateboard56,pitch=air?(i===0?1:-1)*side*2*Math.PI*sm:0,turn=i===3?2*Math.PI*sm:0;
 const rise=(air?1.03:.38)*arch*arch, isAir=rise>.07;
 rampInv68.setFromAxisAngle(rampSide68,pitch-.20*slope*(1-arch));
 rampAlong68.setFromAxisAngle(yAxis56,Math.PI/2+turn);
 rampTip68.set(ramp.x+u,y+.22+rise,ramp.z-.06);
 rider.r.quaternion.copy(rampInv68).multiply(rampAlong68);
 rider.r.position.copy(rampTip68).add(rampOffset68.set(0,-.51,0).applyQuaternion(rampInv68));rider.r.position.y+=.46*arch+.44*(1-arch);
 b.quaternion.copy(rampInv68).multiply(rampAlong68);
 if(i===1)b.quaternion.multiply(spins56.setFromAxisAngle(axis56,sm*2*Math.PI));
 b.position.copy(rampTip68).add(rampOffset68.set(0,-.55,0).applyQuaternion(rampInv68));b.position.y+=.46*arch+.44*(1-arch);
 // Keep feet and board together through the inverted part of the jump.
 if(air){
  const n=.19+.36*arch;
  rider.b.position.y=.79-.115*arch;rider.b.rotation.x=.13+.22*arch;rider.b.rotation.z=0;
  rider.legs[0].rotation.x=-n;rider.legs[1].rotation.x=n*.62;
  rider.arms[0].rotation.z=.62+.42*arch;rider.arms[1].rotation.z=-.63-.43*arch;
  rider.arms[1].rotation.x=-.30-.32*arch;
 }
 const rim68=Math.max(Math.abs(rider.r.position.x-ramp.x),Math.abs(b.position.x-ramp.x));if(rim68>3.595){const slide68=(rim68-3.595)*side;rider.r.position.x-=slide68;b.position.x-=slide68;}
 b.userData.trick56=isAir?['backflip','kickflip','frontflip','360','indy grab'][i]:'';
}

function sabotSpeak69(t,play=true){if(isChosen40(sub20)||!sub20.r.visible||firstWC42())return false;scoped55(sub20.r,()=>sayCZ77('Sabit','Vítej na Dráze. Ještě mám Dráhu dvě, tam to teď rozjíždím, tak tam to bude taky velký. No začli sem chodit náckové. K nám, chápeš to? K nám skejťákům. Neuvěřitelný. A pankáčům.',t,15.2,play,.98,.90));return true;}

const roadAxis70={x:.357,z:-.934},roadSign70='Ty cyklozmrde, ty jsi mi rozbil světlo!';
const headlamp70=car51.g.children.find(o=>o.position.x>1.6&&o.position.z>.5&&Math.abs(o.position.y-.62)<.03);
const lightMat70=headlamp70?.material,deadMat70=mat(0x302b26);
const newStains70=[];
for(let i=0;i<19;i++){const a=i*2.399963,cy=i<9?cyclist51.b:i<14?cyclist51.hh:cyclist51.arms[i%2];
 const p=ovalLocal(cy,[.026+.009*(i%4),.024+.008*(i%5),.014],[.091*Math.cos(a),i<9?.08+i*.043:i<14?-.07+(i-9)*.026:-.20-.025*(i%4),i<9?.128:i<14?.115:.095],[0x761425,0x972730,0x63242b][i%3]);p.visible=false;newStains70.push(p);
}
function roadVisual70(hit,e) {
 if(headlamp70)headlamp70.material=hit?deadMat70:lightMat70;
 for(const p of newStains70)p.visible=hit;

 if(e>=8.2)for(const p of newStains70)p.visible=false;
}
const dogBar70=dogs[0];let dogBarRun70=null,dogBarDone70=false;
function busyV70(t){return !!(timoProtected78(t)||currentV48||voicesQ48.length||window.speechSynthesis?.speaking||(!talk21.hidden&&t<localUntil21));}
function dogBarTick70(t,play=true){
 const p=camera.position,here=game16&&menu16.hidden&&!orbit&&!firstWC42()&&p.x>-6.7&&p.x<2.8&&p.z>=-7.3&&p.z<-1.7;
 if(!here){dogBarRun70=null;return false;}
 if(!dogBarRun70){
  if(dogBarDone70||dogGag48||brawl21||drink27||rScene28)return false;
  const r=dogBar70.r.position,start=canWalk(r.x,r.z)&&Math.hypot(r.x-p.x,r.z-p.z)<5.2?[r.x,r.z]:[-2.25,-1.62];
  dogBarRun70={t,x:start[0],z:start[1],wet:null,said:false,spent:false};dogBarDone70=true;
 }
 const a=dogBarRun70,d=dogBar70,age=(t-a.t)/1000,dx=p.x-a.x,dz=p.z-a.z,len=Math.hypot(dx,dz)||.001;
 if(age>8.5){dogBarRun70=null;dogPee48.visible=false;return false;}
 const dt=Math.max(.014,Math.min(.10,(t-(a.prev??t-16))/1000));a.prev=t;
 if(a.wet===null&&len>.66&&age<4.2){
  const v=Math.atan2(dx,dz);
  for(const off of [0,.45,-.45,.95,-.95,1.53,-1.53]){const x=a.x+Math.sin(v+off)*3.25*dt,z=a.z+Math.cos(v+off)*3.25*dt;if(canWalk(x,z)){a.x=x;a.z=z;break;}}
 } else if(a.wet===null){if(len>1.1){dogBarRun70=null;return false;}a.wet=t;}
 const use=a.wet===null?-1:(t-a.wet)/1000,pee=use>=.17&&use<=1.53&&len<=1.30,run=use<0||use>1.6;
 if(use>1.53){const v=Math.atan2(-dx,-dz),x=a.x+Math.sin(v)*dt*1.72,z=a.z+Math.cos(v)*dt*1.72;if(canWalk(x,z)){a.x=x;a.z=z;}}
 d.r.position.set(a.x,.034+floorAt(a.x,a.z)+(run?.024*Math.abs(Math.sin(t*.028)):0),a.z);d.r.rotation.set(0,Math.atan2(dx,dz)+(use>1.6?Math.PI:0),0);
 for(const [i,l] of d.legs.entries())l.rotation.x=run?.61*Math.sin(t*.026+i*Math.PI):pee&&i===3?.67:0;
 d.tail.rotation.y=.46*Math.sin(t*.015);dogPee48.visible=pee;
 if(pee){a.spent=true;const g=dogPee48.geometry.attributes.position,y=floorAt(a.x,a.z);
  for(let i=0;i<14;i++){const f=i/13;g.setXYZ(i,a.x+(p.x-a.x)*f,y+.22+.13*Math.sin(Math.PI*f)-.15*f,a.z+(p.z-a.z)*f);}
  g.needsUpdate=true;
 }
 if(a.spent&&!a.said&&use>.57&&(!play||!busyV70(t))){a.said=true;say51('Ty','Ty jeden hajzle malej!',t,1.65,clip51('dogBarVoice70'),play);}
 if(use>2.65&&(a.said||!a.spent)){dogPee48.visible=false;dogBarRun70=null;return false;}
 return true;
}
const wcHug70=person(10.03,-10.20,.045,2,'street',0);wcHug70.r.visible=false;
const wcStumble70=Array.from({length:13},(_,i)=>{const a=ovalLocal(scene,[.031,.030,.037],[0,0,0],[0x84834b,0x9b8657,0x67693e][i%3]);a.visible=false;return a;});
const wcSmear70=document.createElement('div');wcSmear70.hidden=true;wcSmear70.setAttribute('aria-hidden','true');wcSmear70.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(ellipse at 47% 85%,#6b623bb3 0%,transparent 12%),radial-gradient(ellipse at 33% 48%,#8d783a99 0%,transparent 4%),radial-gradient(ellipse at 75% 70%,#61592f9e 0%,transparent 7%)';document.body.appendChild(wcSmear70);
const wcHello70='Ty jsi Karel? Já tě znám! Já jsem s tebou chodil do školky, hej!',wcReply70='No tak to si děláš prdel. Rozhodím ti sandál, ty hajzle!';
let wcHugRun70=null,wcHugReady70=true,wcHugLast70=-99999;
function resetWC70(){wcHugRun70=null;wcHug70.r.visible=false;wcSmear70.hidden=true;for(const a of wcStumble70)a.visible=false;}
function wcHugTick70(t,play=true){
 const p=camera.position;
 const front=Math.hypot(p.x-10,p.z+8.78),west=Math.hypot(p.x-7.85,p.z+10.66);
 const inside=firstWC42(),live=game16&&!orbit&&menu16.hidden;
 if(!live||inside||Math.min(front,west)>4.65){if(Math.min(front,west)>4.4)wcHugReady70=true;resetWC70();return false;}
 const d=Math.min(front,west);
 if(!wcHugRun70){
  if(d>3.32||!wcHugReady70||t-wcHugLast70<17000||brawl21||drink27||rScene28)return false;
  wcHugReady70=false;wcHugLast70=t;wcHugRun70={t,west:west<front,said:false,retch:null,replied:false,reach:null};
 }
 const a=wcHugRun70,h=wcHug70,u=(t-a.t)/1000;
 if(u>13){resetWC70();return false;}
 const f=T.MathUtils.smoothstep(u,0,.86),leaving=a.replied?T.MathUtils.smoothstep(t,a.end-3200,a.end-300):0,base=a.west?[8.48-1.69*f-.48*leaving,-10.68+.98*leaving]:[10.05-1.12*leaving,-10.17+2.10*f+.67*leaving];
 const dx=p.x-base[0],dz=p.z-base[1],distance=Math.hypot(dx,dz)||.001;
 const k=a.replied?0:Math.max(0,Math.min(.64,distance-.66))*T.MathUtils.smoothstep(u,.64,1.42);
 const tryX=base[0]+k*dx/distance,tryZ=base[1]+k*dz/distance;
 h.r.visible=true;h.r.position.set(canWalk(tryX,tryZ)?tryX:base[0],.055,canWalk(tryX,tryZ)?tryZ:base[1]);h.r.rotation.y=Math.atan2(dx,dz);
 if(a.replied&&leaving>.02)poseWalk46(h,t,2.1,1.15);
 const hug=u>.77&&!a.replied;
 h.arms[0].rotation.set(hug?-1.42:-.25,.25,-.11);h.arms[1].rotation.set(hug?-1.38:-.25,-.25,.11);
 const near=h.r.position.distanceTo(new T.Vector3(p.x,.055,p.z))<1.6;
 if(!a.said&&u>1.1&&near&&(!play||!busyV70(t))){
  a.said=true;const c=clip51('wcHello70');a.reach=t+((Number.isFinite(c?.duration)?c.duration:3.75)+.19)*1000;
  scoped55(h.r,()=>say51('Chlápek od WC',wcHello70,t,(a.reach-t)/1000,c,play));
 }
 if(a.said&&a.retch===null&&t>=a.reach&&near){
  a.retch=t;
  if(play&&clip51('retchVoice43'))scoped55(h.r,()=>playLocal43(clip51('retchVoice43'),.65,true));
 }
 const v=a.retch===null?-1:(t-a.retch)/1000;
 h.b.rotation.x=v>=0&&v<.92?.32+.20*Math.sin(v*13):.082;
 h.mouth.scale.y=v>=0&&v<.92?.038:.017;
 wcSmear70.hidden=!(v>.25&&v<2.0);wcSmear70.style.opacity=String(Math.max(0,Math.min(1,(2-v)*1.1)));
 for(const [i,bit] of wcStumble70.entries()){
  const f=(v-i*.023)/.63;bit.visible=f>=0&&f<1;
  if(bit.visible)bit.position.set(h.r.position.x+(p.x-h.r.position.x)*f+.11*Math.sin(i*2.39)*f,Math.max(.09,1.39-.96*f*f),h.r.position.z+(p.z-h.r.position.z)*f+.10*Math.cos(i*2.39)*f);
 }
 if(v>1.08&&!a.replied&&(!play||!currentV48&&!window.speechSynthesis?.speaking)){a.replied=true;a.end=t+3850;say51('Ty',wcReply70,t,3.8,clip51('wcReply70'),play);}
 if(a.replied&&t>=a.end){resetWC70();return false;}
 return true;
}

const dj70=person(27.84,-14.16,.34,2,'street',0),djSeat70=new T.Group();
dj70.r.name='DJ Rubenz';scene.add(djSeat70);djSeat70.position.set(dj70.r.position.x,.035,dj70.r.position.z);
plank(djSeat70,[1.38,.10,.55],[0,.458,0],0x725441);
plank(djSeat70,[1.37,.19,.075],[0,.73,-.235],0x6a4e3a);
for(const x of [-.54,.54])for(const z of [-.17,.17])plank(djSeat70,[.095,.405,.095],[x,.211,z],0x4d4640);
dj70.b.position.y=.56;for(const part of dj70.legs)part.visible=false;
for(const a of [-1,1]){limb(dj70.r,[a*.085,.475,.015],[a*.12,.43,.327],.083,0x27373e);limb(dj70.r,[a*.12,.43,.327],[a*.137,.126,.343],.063,0xc2a381);ovalLocal(dj70.r,[.066,.064,.067],[a*.137,.130,.35],0xd7d1c0);ovalLocal(dj70.r,[.074,.057,.108],[a*.138,.067,.418],0xe9e5d7);
 const f=new T.Mesh(new T.TorusGeometry(.04,.005,7,18),mat(0x28272b));dj70.hh.add(f);f.position.set(a*.049,.013,.117);f.scale.y=.74;f.visible=false;
}
limb(dj70.hh,[-.012,.013,.118],[.012,.013,.118],.005,0x28272b);
const djDeck70=new T.Group();scene.add(djDeck70);djDeck70.position.set(dj70.r.position.x+.31,.039,dj70.r.position.z+.49);
for(const x of [-.27,.27])for(const z of [-.20,.20])plank(djDeck70,[.06,.64,.06],[x,.337,z],0x43403d);
plank(djDeck70,[.68,.083,.46],[0,.67,0],0x3e3938);
plank(djDeck70,[.61,.086,.40],[0,.753,0],0x262727);
const vinyl70=new T.Group();djDeck70.add(vinyl70);vinyl70.position.set(-.095,.805,-.007);
const disc70=new T.Mesh(new T.CylinderGeometry(.151,.151,.009,30),mat(0x161717));vinyl70.add(disc70);
const label70=new T.Mesh(new T.CircleGeometry(.051,24),mat(0x8e3542));label70.rotation.x=-Math.PI/2;label70.position.y=.005;vinyl70.add(label70);
plank(vinyl70,[.012,.002,.071],[.008,.007,.079],0xc79c78);
limb(djDeck70,[.226,.819,.105],[.146,.830,-.057],.011,0xa9a198);
for(const child of dj70.r.children)if(child!==dj70.b&&!dj70.legs.includes(child)){child.userData.rubSeated71=true;child.visible=false;}dj70.legs.forEach(l=>l.visible=true);dj70.b.position.y=.79;djSeat70.visible=false;djSeat70.removeFromParent();djDeck70.removeFromParent();djDeck70.clear();note51(dj70,'DJ Rubenz',2.05);
addMap51('DJ Rubenz · DJ pult','rubenz70');
function djMotion70(t){
 const tempo=t*.0046, sip=0;
 dj70.hh.rotation.x=.085*Math.sin(tempo)+.075*sip;dj70.b.rotation.z=.034*Math.sin(tempo);
 dj70.arms[0].rotation.set(-1.22+.16*Math.cos(tempo),.08,-.20);
 dj70.arms[1].rotation.set(-1.22+.16*Math.sin(tempo),-.10,.23);
 vinyl70.rotation.y=t*.003+.24*Math.sin(tempo);
}


const capRub71=new T.Group();capRub71.name='Olivová kšiltovka';dj70.hh.add(capRub71);
ovalLocal(capRub71,[.136,.069,.112],[0,.112,-.023],0x758363);
const billRub71=ovalLocal(capRub71,[.116,.016,.082],[0,.077,.106],0x3e4737);billRub71.rotation.x=.07;
const headsetRub71=new T.Group();headsetRub71.name='Tmavá sluchátka';dj70.hh.add(headsetRub71);
for(const s of [-1,1]){
 ovalLocal(headsetRub71,[.025,.064,.045],[s*.128,.018,-.016],0x29354b);
 ovalLocal(headsetRub71,[.015,.057,.036],[s*.147,.021,-.016],0x4c6084);
}
for(let i=0;i<13;i++){const a=i*Math.PI/12;ovalLocal(headsetRub71,[.009,.013,.012],[Math.cos(a)*.128,.034+Math.sin(a)*.132,-.04],0x2a2a32);}
const beardRub71=new T.Group();beardRub71.name='Krátké tmavé vousy';dj70.hh.add(beardRub71);
ovalLocal(beardRub71,[.077,.051,.030],[0,-.099,.080],0x49332b);
ovalLocal(beardRub71,[.051,.015,.013],[0,-.037,.113],0x49332b);
for(const s of [-1,1])limb(beardRub71,[s*.101,-.035,.059],[s*.065,-.094,.083],.019,0x49332b);
const glassesRub71=new T.Group();glassesRub71.name='Hranaté brýle';dj70.hh.add(glassesRub71);
for(const d of [-1,1]){
 for(const y of [-.011,.033])plank(glassesRub71,[.077,.006,.008],[d*.051,y,.121],0x272529);
 for(const x of [-.036,.036])plank(glassesRub71,[.006,.052,.008],[d*.051+x,.011,.121],0x272529);
 limb(glassesRub71,[d*.089,.013,.120],[d*.121,.018,-.003],.005,0x272529);
}
limb(glassesRub71,[-.014,.016,.121],[.014,.016,.121],.004,0x272529);
tint51(dj70,0xe4ddca,0xc0a081,0x28363b);dj70.hh.children[1].visible=false;
const shirtRub71=new T.Group();shirtRub71.name='Světlé tričko s modrým obloukem';dj70.b.add(shirtRub71);
for(let i=0;i<16;i++){const a=.06+i*.188;
 const n=ovalLocal(shirtRub71,[.024,.012,.008],[Math.cos(a)*.165,.261+Math.sin(a)*.100,.126-.040*Math.pow(Math.cos(a),2)],0x273652);n.rotation.z=.87*Math.cos(a);
}
limb(dj70.b,[.061,.52,.09],[.026,.31,.137],.005,0x2b2a2d);
for(let i=0;i<5;i++){
 const x=28.05+i*.055,z=-14.53+(i%2)*.10;
 const sleeve=box(x,.58+i*.028,z,.040,.328,.315,[0x9b865d,0x574438,0x343646,0x734c40,0xb7b09c][i]);sleeve.rotation.z=i%2?.24:-.18;
}
const rubLoop71=clip51('rubenzLoop71'),rubScratch71=clip51('rubenzScratch71');
let rubCycle71=-1,rubGain71=0,lastRubRetry71=-10000;
function rubMix71(d,speech){return Math.max(0,1-(d/7.6))* (speech?.055:.34);}
function scratchRub71(t,play=true){
 const p=dj70.r.position,d=Math.hypot(camera.position.x-p.x,camera.position.z-p.z),elapsed=rubActive71(t)?t-rubStart71:-1,cycle=elapsed<0?-1:Math.floor(elapsed/3700);
 const phase=elapsed>=0?(elapsed%3700)/1000:2,stroke=phase<.66?(1-phase/.66)*Math.sin(phase*23):0;
 vinyl70.rotation.y=elapsed>=0?elapsed*.0023+stroke*.71:0;
 if(phase<.66){
  dj70.arms[1].rotation.x=-1.38+stroke*.24;
  dj70.arms[1].rotation.z=.28+stroke*.13;
  dj70.hh.rotation.z=.065*stroke;
 }
 const can=elapsed>=0&&music&&game16&&!orbit&&!firstWC42()&&menu16.hidden&&d<7.6;
 const speech=voicePriority59(t),target=can?rubMix71(d,speech)*Math.min(1,Number(mMusic62.value)/.73):0;
 rubGain71+=(target-rubGain71)*.14;musicLevel85(rubLoop71,rubGain71*.28);
 const newCycle=cycle!==rubCycle71;rubCycle71=cycle;
 if(!play)return;
 if(can&&rubLoop71.paused&&t-lastRubRetry71>1800){lastRubRetry71=t;rubLoop71.play().catch(()=>{});}
 else if(!can&&rubGain71<.006&&!rubLoop71.paused)rubLoop71.pause();
 if(newCycle&&can&&!speech&&target>.065){rubScratch71.currentTime=0;musicLevel85(rubScratch71,Math.min(.26,target*.55));rubScratch71.play().catch(()=>{});}
 if(speech||!can)musicLevel85(rubScratch71,target*.18);
}
addEventListener('visibilitychange',()=>{if(document.hidden){rubLoop71.pause();rubScratch71.pause();}});
const noteRub71=document.createElement('div');noteRub71.textContent='DJ Rubenz u DJ pultu: Ketsa – Bap Boom (výřez a scratch z téže nahrávky, CC BY 4.0).';credits56.append(noteRub71);

let rubStart71=Infinity;
function rubActive71(t){return t>=rubStart71&&!isChosen40(dj70)&&dj70.r.visible;}
function rubSpeak71(t,play=true){
 if(!dj70.r.visible||isChosen40(dj70)||firstWC42()||(play&&busyV70(t)))return false;
 const length=lineLen77('Underground forever. Zdar!',2.2);
 scoped55(dj70.r,()=>sayCZ77('DJ Rubenz','Underground forever. Zdar!',t,length+.12,play,1.02,.92));
 rubStart71=t+length*1000+160;rubCycle71=-1;
 return true;
}
namedVoices62.push([dj70,(t,p)=>rubSpeak71(t,p)]);namedRoots62.push(dj70.r);actors55.push(dj70.r);
interaction21.push({name:'DJ Rubenz',actor:dj70,type:'rubenz71'});
chosenMenu66.add('DJ Rubenz');addVisitor41('DJ Rubenz','DJ s gramofonem',dj70,clip51('rubenzVoice71'));


const mq72=matchMedia('(pointer:coarse) and (hover:none)'),ori72=matchMedia('(orientation:landscape)');
const url72=new URL(location.href),mode72=url72.searchParams.get('rezim')??(/\/mobil(?:\.html)?\/?$/.test(url72.pathname)?'mobil':/\/pc(?:\.html)?\/?$/.test(url72.pathname)?'pc':'auto');
const mobile72=()=>true;
let quality72='auto',tier72=0,avg72=18,next72=0,qualitySamples72=0,lastQ72='';
try{const q=localStorage.getItem('fbb-mobile-quality');if(['auto','fast','fine'].includes(q))quality72=q;}catch{}
const qual72=document.createElement('button');qual72.id='quality72';qual72.type='button';qual72.setAttribute('aria-label','Změnit kvalitu grafiky');document.body.append(qual72);
function profile72(q=quality72,k=tier72,m=mobile72()){
 const high=Math.min(devicePixelRatio,1.55,Math.sqrt(1600000/Math.max(1,viewW83()*viewH83())));
 if(q==='fine')return [Math.max(.75,high),false,0];
 if(q==='fast')return [Math.min(high,.65),false,0];
 return [Math.min(high,[.75,1,1.28][k]),false,0];
}
function apply72(){
 const [ratio,shadow,every]=profile72(),key=ratio+'/'+shadow+'/'+every;
 if(key!==lastQ72){lastQ72=key;R.setPixelRatio(ratio);R.shadowMap.enabled=shadow;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=shadow;}
 const qText='Kvalita: '+({auto:'Auto',fast:'Výkon',fine:'Vysoká'})[quality72];if(qual72.textContent!==qText)qual72.textContent=qText;return every;
}
function setQuality72(q){if(!['auto','fast','fine'].includes(q))return false;quality72=q;try{localStorage.setItem('fbb-mobile-quality',q);}catch{}apply72();return true;}
qual72.onclick=()=>setQuality72(({auto:'fast',fast:'fine',fine:'auto'})[quality72]);
function adaptive72(ms,t){
 const isMobile=mobile72(),auto=quality72==='auto';
 if(Number.isFinite(ms)&&ms>=4){qualitySamples72++;avg72+=.075*(Math.min(200,ms)-avg72);}
 if(auto&&isMobile&&ms>=85&&tier72>0){tier72--;next72=t+3500;}
 else if(auto&&qualitySamples72>=90&&t>=next72){next72=t+5000;const slow=isMobile?43:30;if(avg72>slow&&tier72>0)tier72--;else if(avg72<(isMobile?24:19.2)&&tier72<2)tier72++;}
 const every=apply72();if(every&&frameCount60%every===0)R.shadowMap.needsUpdate=true;
}
const m72=document.createElement('section');m72.id='mobile72';m72.setAttribute('aria-label','Dotykové ovládání');m72.hidden=true;
m72.innerHTML='<div id="stick72" role="application" aria-label="Joystick pohyb"><div id="knob72"></div></div><div id="look72" aria-label="Rozhlížení"></div><div id="touchTools85"><button type="button" id="sound85">Zapnout zvuk</button><button type="button" id="full85">Celá obrazovka</button></div><div id="touchActions72"><button type="button" id="use72">Akce / Mluvit</button><button type="button" id="hit72">Úder</button></div>';
document.body.append(m72);
const rotate72=document.createElement('section');rotate72.id='rotate72';rotate72.setAttribute('aria-live','polite');rotate72.innerHTML='<strong>Otoč mobil na šířku</strong><span>Hra pak pokračuje za stejnou postavu.</span>';rotate72.hidden=true;document.body.append(rotate72);
const c72=id=>document.getElementById(id),panel72=c72('mapPanel21');
let walkId72=null,axisX72=0,axisY72=0;
function resetTouch72(){walkId72=null;axisX72=axisY72=0;const knob=c72('knob72');if(knob)knob.style.transform='translate(-50%, -50%)';}
function canTouch72(){return mobile72()&&game16&&!orbit&&menu16.hidden&&actionBox21.hidden&&panel72.hidden;}
function touchState72(){
 const mobile=mobile72(),turn=false,active=canTouch72();
 document.body.classList.toggle('touch72',mobile);document.body.classList.toggle('active72',mobile&&game16&&!orbit&&menu16.hidden);
 rotate72.hidden=!turn;m72.hidden=!active;
 const snd=c72('sound85'),fs=c72('full85');if(snd){snd.textContent=music&&audio?.state==='running'&&(!rapRecord57.paused||!beat56.paused)?'Zvuk: zap.':'Zapnout zvuk';}if(fs)fs.hidden=!!(document.fullscreenElement||document.webkitFullscreenElement)||!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
 if(!active&&walkId72!==null)resetTouch72();if(!active&&lookId83!=null)lookId83=null;
}

const stick85=c72('stick72'),knob85=c72('knob72'),look85=c72('look72');
function stickMove85(e){const r=stick85.getBoundingClientRect(),cx=r.x+r.width*.5,cy=r.y+r.height*.5,dx=e.clientX-cx,dy=e.clientY-cy;let x=landscapeView83()?dy:dx,y=landscapeView83()?-dx:dy;const max=Math.min(r.width,r.height)*.37,L=Math.hypot(x,y),fac=L>max?max/L:1;x*=fac;y*=fac;axisX72=Math.abs(x/max)<.07?0:x/max;axisY72=Math.abs(y/max)<.07?0:-y/max;knob85.style.transform='translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px))';}
stick85.addEventListener('pointerdown',e=>{if(!canTouch72()||walkId72!==null||e.button!==0)return;e.preventDefault();e.stopPropagation();walkId72=e.pointerId;try{stick85.setPointerCapture(e.pointerId);}catch{}stickMove85(e);unlockSound85();});
stick85.addEventListener('pointermove',e=>{if(e.pointerId===walkId72){e.preventDefault();e.stopPropagation();stickMove85(e);}});
for(const type of ['pointerup','pointercancel','lostpointercapture'])stick85.addEventListener(type,e=>{if(e.pointerId===walkId72){e.preventDefault();resetTouch72();}});
function unlockSound85(){if(!music)return;try{audioReady85();if(rapRecord57.paused&&beat56.paused)startStage85();}catch{}}
function enterFullscreen85(){if(!mobile72())return;const el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;if(!req||document.fullscreenElement||document.webkitFullscreenElement)return;try{Promise.resolve(req.call(el,{navigationUI:'hide'})).then(()=>{try{screen.orientation?.lock?.('landscape').catch(()=>{});}catch{}}).catch(()=>{});}catch{}}
c72('sound85').onclick=()=>{setMusic(true);unlockSound85();};
c72('full85').onclick=()=>{unlockSound85();enterFullscreen85();};
c72('use72').onclick=()=>pressE21();
c72('hit72').textContent='Pěst';c72('hit72').onclick=()=>left53({button:0,clientX:innerWidth/2,clientY:innerHeight/2,fbbPunch:true});
for(const q of [mq72,ori72]){const changed=()=>{resetTouch72();if(q===ori72&&mobile72()&&!ori72.matches&&game16&&menu16.hidden&&!actionBox21.hidden)hideActions21();touchState72();apply72();};if(q.addEventListener)q.addEventListener('change',changed);else q.addListener?.(changed);}
window.addEventListener('resize',touchState72);
window.addEventListener('blur',resetTouch72);window.addEventListener('pagehide',resetTouch72);
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetTouch72();});
for(const type of ['gesturestart','gesturechange'])m72.addEventListener(type,e=>e.preventDefault(),{passive:false});
touchState72();apply72();
var lookId83=null,lookX83=0,lookY83=0;
R.domElement.style.touchAction='none';
function beginLook85(e){if(!canTouch72()||lookId83!==null||e.pointerType!=='touch')return;e.preventDefault();e.stopPropagation();lookId83=e.pointerId;lookX83=e.clientX;lookY83=e.clientY;try{e.currentTarget.setPointerCapture(e.pointerId);}catch{}unlockSound85();}
function dragLook85(e){if(lookId83!==e.pointerId||!canTouch72())return;e.preventDefault();e.stopPropagation();const dx=e.clientX-lookX83,dy=e.clientY-lookY83;lookX83=e.clientX;lookY83=e.clientY;turn27(landscapeView83()?dy:dx,landscapeView83()?-dx:dy);}
function endLook85(e){if(e.pointerId===lookId83){e.preventDefault();lookId83=null;}}
for(const el of [look85,R.domElement]){el.addEventListener('pointerdown',beginLook85,{passive:false});el.addEventListener('pointermove',dragLook85,{passive:false});for(const k of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(k,endLook85,{passive:false});}
for(const type of ['touchmove','gesturestart','gesturechange','gestureend'])document.addEventListener(type,e=>{if(mobile72()&&game16&&menu16.hidden&&panel72.hidden&&actionBox21.hidden)e.preventDefault();},{passive:false,capture:true});
function resetLook94(){lookId83=null;resetTouch72();}window.addEventListener('resize',resetLook94);window.addEventListener('blur',resetLook94);window.addEventListener('pagehide',resetLook94);document.addEventListener('visibilitychange',()=>{if(document.hidden)resetLook94();});document.addEventListener('fullscreenchange',resetLook94);for(const type of ['pointerup','pointercancel'])window.addEventListener(type,e=>{if(e.pointerId===lookId83)lookId83=null;if(e.pointerId===walkId72)resetTouch72();},true);



let share73=null,fightFlash73=-10000;
const pose73=camera.rotation.clone(),cupsFirst73=new T.Group();camera.add(cupsFirst73);cupsFirst73.visible=false;
const sipHold73=new T.Group();cupsFirst73.add(sipHold73);
const quickFlash73=document.createElement('div');quickFlash73.hidden=true;quickFlash73.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at center,transparent 28%,#8d3321c9 100%)';document.body.append(quickFlash73);
const smokePair73=Array.from({length:42},(_,i)=>{const a=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xdfdbcb,transparent:true,opacity:0,depthWrite:false}));scene.add(a);a.visible=false;return a;});
const tmp73=new T.Vector3(),tmpN73=new T.Vector3();
const adultShare73=(a,n)=>!!(n&&n.r?.visible&&n.r!==player16?.r&&n!==dj70&&!kids43.includes(n)&&!['crew','rubenz71','rasta','stall49','party61'].includes(a?.type)&&player16?.specialName!=='DJ Rubenz');
function clearShare73(){
 const s=share73;if(!s)return;
 share73=null;
 for(const p of s.props)p.removeFromParent();
 cupsFirst73.visible=false;for(const puff of smokePair73)puff.visible=false;
 if(s.type==='offer')resetJoint67();
 for(const a of [s.p,s.n]){
  a.b.rotation.set(0,0,0);a.mouth.scale.y=.009;
  for(const arm of a.arms)arm.rotation.set(-.21,0,0);
 }
 s.n.r.position.copy(s.home);s.n.r.rotation.copy(s.turn);s.n.b.position.y=s.nBody;
 if(s.fell){s.p.r.rotation.set(0,yaw+Math.PI,0);camera.position.y=1.68+floorAt(camera.position.x,camera.position.z);cameraView();}
}
function startShare73(a,type,t=performance.now(),play=true){
 const p=player16,n=a?.actor;
 if(!p||!game16||orbit||!menu16.hidden||!adultShare73(a,n)||share73||brawl21||drink27||rScene28||session49||firstWC42()||!['offer','beer'].includes(type))return false;
 if(dist55(n.r)>3.10)return false;
 const k=type==='offer'?'offer':'beer',props=[cup21(p.arms[1],k),cup21(n.arms[1],k),cup21(sipHold73,k)];
 props[2].position.set(.015,-.10,.055);
 if(k==='beer'){for(const g of props){const m=new T.Mesh(new T.CylinderGeometry(.062,.060,.16,14,1,true),new T.MeshStandardMaterial({color:0xe4c583,transparent:true,opacity:.32,roughness:.16,side:T.DoubleSide}));m.position.y=.045;g.add(m);}}
 share73={t,type,p,n,props,play,home:n.r.position.clone(),turn:n.r.rotation.clone(),nBody:n.b.position.y,pX:camera.position.x,pZ:camera.position.z,fell:false,fpOwn:false,clink:false,laughed:false,label:a.name};
 scoped55(n.r,()=>say51(a.name,type==='offer'?'Dík, kámo.':'Na zdraví!',t,1.05,null,play));return true;
}
function shareLock73(t){if(share73?.type!=='beer')return false;const u=t-share73.t;return u>=4200&&u<8950;}
function shareInput73(t){
 const s=share73;if(!s)return;
 if(t-s.t>=10000||!game16||orbit||!menu16.hidden||firstWC42()||s.p!==player16||brawl21||rScene28||session49||Math.hypot(s.pX-camera.position.x,s.pZ-camera.position.z)>4.90)clearShare73();
}
function shareTick73(t){
 const s=share73;if(!s)return;
 const u=Math.max(0,(t-s.t)/1000),n=s.n,p=s.p,fp=!useThird55();
 const cp=camera.position,q=n.r.position,dx=cp.x-s.home.x,dz=cp.z-s.home.z,len=Math.hypot(dx,dz)||.01;
 const touch=Math.sin(Math.PI*T.MathUtils.clamp((u-.22)/1.52,0,1));
 const sip=Math.sin(Math.PI*T.MathUtils.clamp((u-1.42)/2.30,0,1));
 const nearN=Math.max(0,Math.min(.62,(len-.96)*.45))*touch;
 if(canWalk(s.home.x+dx/len*nearN,s.home.z+dz/len*nearN)){q.x=s.home.x+dx/len*nearN;q.z=s.home.z+dz/len*nearN;}
 n.r.rotation.y=Math.atan2(dx,dz);p.r.rotation.y=Math.atan2(-dx,-dz);
 cupsFirst73.visible=fp&&u<3.86;s.props[0].visible=!fp&&u<3.86;s.props[1].visible=u<4.2;
 sipHold73.position.set(.23-.18*touch,-.42+.18*touch+.22*sip,-.53-.15*touch+.20*sip);
 sipHold73.rotation.set(-.10-.57*sip,.10,.10);
 p.arms[1].rotation.set(-.53-.64*touch-.96*sip,-.12,.16);
 n.arms[1].rotation.set(-.52-.64*touch-.91*sip,-.10,.15);
 if(s.type==='beer'){
  if(u>=1.02&&!s.clink){s.clink=true;if(s.play)sfx73(clink73,.88);}
  if(u>=2.86&&!s.swallow){s.swallow=true;if(s.play&&audio?.state==='running')soundBurst45(audio.currentTime+.012,475,.14,.12,0);}
  if(u>=3.10&&!s.praised&&!busyV70(t)){s.praised=true;sayCZ77('Ty','Ty jo, to je škopek. Špica!',t,1.85,s.play,.99,.96);}
  const down=T.MathUtils.smoothstep(u,4.2,5.25)*(1-T.MathUtils.smoothstep(u,7.40,8.95));
  const wobble=T.MathUtils.smoothstep(u,2.7,3.8)*(1-T.MathUtils.smoothstep(u,8.9,10));
  n.r.rotation.z=down*1.48+Math.sin(u*7.5)*.17*wobble*(1-down);
  n.r.position.y=Math.max(.045,s.home.y)+.10*down;n.b.rotation.x=.21*wobble;
  p.r.rotation.z=-down*1.47+.15*Math.sin(u*7)*wobble;
  if(down>0){s.fell=true;camera.position.y=1.68+floorAt(cp.x,cp.z)-1.21*down;p.r.position.y=Math.max(.02,floorAt(cp.x,cp.z))+.13*down;cameraView();}
  if(!rReduced28.matches){camera.rotation.z=-down*.41+Math.sin(u*7)*.069*wobble;cam16.rotation.z=camera.rotation.z*.67;}
 }else{
  if(u>.75){reddenJoint67(n);reddenJoint67(p);}
  const laugh=T.MathUtils.smoothstep(u,2.1,2.65)*(1-T.MathUtils.smoothstep(u,8.7,10));
  n.b.rotation.x=.22*laugh*Math.max(0,Math.sin(t*.024));p.b.rotation.x=.19*laugh*Math.max(0,Math.sin(t*.029));
  n.mouth.scale.y=.013+.040*laugh*Math.abs(Math.sin(t*.027));p.mouth.scale.y=.013+.033*laugh*Math.abs(Math.sin(t*.023));
  if(u>=2.08&&!s.coughed){s.coughed=true;if(s.play&&audio?.state==='running'){for(const [d,h,pan] of [[.015,1100,-.16],[.23,1430,.14],[.42,1290,.14]])soundBurst45(audio.currentTime+d,h,.12,.17,pan);}}
  if(u>=2.6&&!s.laughed){s.laughed=true;if(s.play)sfx73(laughPair73,.97);}
  n.hh.updateWorldMatrix(true,false);tmpN73.set(0,-.055,.128);n.hh.localToWorld(tmpN73);
  camera.getWorldDirection(tmp73);
  for(const [i,puff] of smokePair73.entries()){
   const q=(u-1.35-(i%21)*.077-(i>=21?.22:0))/4.3;puff.visible=q>=0&&q<1;if(!puff.visible)continue;
   const w=.41*q*Math.sin(i*2.39);
   if(i<21)puff.position.set(cp.x+tmp73.x*(.47+q*1.28)+w,cp.y-.20+q*.48,cp.z+tmp73.z*(.47+q*1.28)+w*.88);
   else puff.position.set(tmpN73.x+dx/len*q*.82+w,tmpN73.y+q*.60,tmpN73.z+dz/len*q*.82+w*.77);
   puff.scale.setScalar(.23+q*.78);puff.material.opacity=.34*Math.sin(Math.PI*q);
  }
  if(!rReduced28.matches){camera.rotation.z=.044*laugh*Math.sin(u*4);cam16.rotation.z=camera.rotation.z;}
 }
}
const clink73=document.getElementById('clink73'),laughPair73=document.getElementById('laughPair73');
function sfx73(a,gain){if(a){a.currentTime=0;a.volume=gain;a.play().catch(()=>{});}}
function impactFlash73(t){fightFlash73=t;}
function punchFeedback73(t){const age=t-fightFlash73;quickFlash73.hidden=!(age>=0&&age<800&&!rReduced28.matches);if(!quickFlash73.hidden){quickFlash73.style.background='radial-gradient(ellipse at 13% 17%,#a12a39 0 1.8%,transparent 2.3%),radial-gradient(ellipse at 86% 22%,#a12a39 0 2.2%,transparent 2.8%),radial-gradient(ellipse at 20% 79%,#a12a39 0 1.5%,transparent 2.0%),radial-gradient(ellipse at 78% 84%,#a12a39 0 1.4%,transparent 1.9%),radial-gradient(ellipse at 7% 55%,#a12a39 0 1.2%,transparent 1.6%),radial-gradient(ellipse at center,transparent 58%,#8d33218f 100%)';quickFlash73.style.opacity=String(.72*(1-age/800));}}

let faceRenderer73=null,facesJobs73=[];
const artScene73=new T.Scene(),artCam73=new T.PerspectiveCamera(26,144/88,.04,5);
artScene73.background=new T.Color(0x293329);
artScene73.add(new T.HemisphereLight(0xffe6c6,0x59604c,2.1));
const artLamp73=new T.DirectionalLight(0xffdfa1,2.45);artLamp73.position.set(.9,2,2);artScene73.add(artLamp73);
function oneFace73(){
 if(!facesJobs73.length||menu16.hidden){if(faceRenderer73){faceRenderer73.dispose();faceRenderer73.forceContextLoss();faceRenderer73=null;}return;}
 const {actor:a,canvas}=facesJobs73.shift();const ctx=canvas.getContext('2d');
 try{
  faceRenderer73??=new T.WebGLRenderer({antialias:true,alpha:false});faceRenderer73.setSize(144,88,false);
  const aCopy=a.r.clone(true);aCopy.position.set(0,0,0);aCopy.rotation.set(0,.15,0);aCopy.visible=true;
  const h=(a.b.position.y+a.hh.position.y)*(a.r.scale.y||1);
  artScene73.add(aCopy);if(a===breda79){artCam73.position.set(.29,h-.26,2.38);artCam73.lookAt(.29,h-.26,0);}else{artCam73.position.set(.14,h-.06,1.52);artCam73.lookAt(0,h-.065,0);}faceRenderer73.render(artScene73,artCam73);
  ctx.drawImage(faceRenderer73.domElement,0,0,144,88);aCopy.removeFromParent();canvas.dataset.face73='rendered';
 }catch{canvas.dataset.face73='fallback';}
 window.setTimeout(oneFace73,mobile72()?105:65);
}
function faceCards73(){
 if(cards16.dataset.faces73)return;cards16.dataset.faces73='true';
 for(const b of cards16.querySelectorAll('button')){
  const name=b.querySelector('b')?.textContent?.trim(),a=special40.find(q=>q.name===name)?.actor;
  if(!a)continue;const canvas=document.createElement('canvas');canvas.width=144;canvas.height=88;canvas.className='faceCard73';canvas.setAttribute('aria-hidden','true');
  const g=canvas.getContext('2d');const grad=g.createLinearGradient(0,0,144,88);grad.addColorStop(0,'#2b4539');grad.addColorStop(1,'#655538');g.fillStyle=grad;g.fillRect(0,0,144,88);g.fillStyle='#d3b374';g.font='800 24px system-ui';g.textAlign='center';g.fillText(name.split(/\s+/).slice(0,2).map(s=>s[0]).join(''),72,53);b.prepend(canvas);facesJobs73.push({actor:a,canvas});
 }
 if(!mobile72())window.setTimeout(oneFace73,40);else facesJobs73.length=0;
}
for(const b of cards16.querySelectorAll('button')){b.type='button';b.querySelector('br')?.remove();b.querySelector('small')?.remove();}document.getElementById('preview16').hidden=true;

// FBB V77: condensed FBB – Hlavák – Pětka expansion. Insert inside game scope before boot.
const world77=(()=>{
 const g=new T.Group();g.name='Hlavák a Pětka';scene.add(g);
 const xB=0xcebba0,dark=0x435057,trim=0xeddbc0,cap=0x514b49,pave=0xb3aa99,con=0x797872;
 const bx=(...q)=>bx29(g,...q);
 const rail=(a,b,r,c)=>rod29(g,a,b,r,c);
 const floor=(x,z,w,d,c=pave,h=.196)=>bx(x,h-.04,z,w,.08,d,c);
 const signs=(str,x,y,z,w,h,bg,fg,angle=-Math.PI/2)=>{const a=board(str,x,y,z,w,h,bg,fg,angle);g.add(a);return a;};
 const block=(x,z,w,d)=>solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);
 const batch=(color,entries)=>{const a=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat(color),entries.length),o=new T.Object3D();entries.forEach(([x,y,z,w,h,d],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();a.setMatrixAt(i,o.matrix);});a.instanceMatrix.needsUpdate=true;a.receiveShadow=true;g.add(a);return a;};
 // Only these procedural placeholder volumes overlap the new station footprint.
 for(const a of city29.children)if(a.isGroup&&((a.position.x===-34&&a.position.z===-70)||(a.position.x===-8&&a.position.z===-62)||(a.position.x===18&&a.position.z===-62)))a.visible=false;
 face([[-26,-41],[1,-41],[1,-85],[-9.45,-85]],.196,pave);floor(-16,-42,7,28);floor(-27,-58,11,30,0x777a72,.089);
 const edge=[[-19,-29],[-16,-37],[-14,-43],[-13,-49]];
 for(let i=0;i<edge.length-1;i++){const m=strip(edge[i],edge[i+1],3.7,.208,0xcac2ad);m.receiveShadow=true;}
 for(const x of [-18.4,-5.7]){rail([x,.30,-52],[x,.30,-79],.025,0xd1c2a9);}
 // The current real historic station, with recessed central doors and clock.
 const arch=new T.Shape();arch.moveTo(-.70,0);arch.lineTo(.70,0);arch.lineTo(.70,1.12);arch.absarc(0,1.12,.70,0,Math.PI,false);arch.closePath();
 const archG=new T.ShapeGeometry(arch);
 function arched(z,y,wide=1,high=1,x=3.93){const m=new T.Mesh(archG,mat(dark));m.position.set(x,y,z);m.rotation.y=-Math.PI/2;m.scale.set(wide,high,1);g.add(m);}
 function wing(z,w,end){
  const foodWing=z<-70;if(!foodWing)bx(8.7,3.54,z,9.4,7.08,w,xB,true);else{
   bx(8.7,5.09,z,9.4,3.98,w,xB,true);bx(10.76,1.55,z,5.28,3.10,w,xB,true);block(10.76,z,5.28,w);
   for(const [lo,hi] of [[z-w/2,-76],[-70,z+w/2]])if(hi-lo>.02){const zz=(lo+hi)/2;bx(6.06,1.55,zz,4.12,3.1,hi-lo,xB,true);block(6.06,zz,4.12,hi-lo);}
   for(const zz of [-76,-73,-70]){bx(6.06,1.55,zz,4.12,3.1,.16,0x897a68,true);block(6.06,zz,4.12,.16);}}
  bx(8.7,7.15,z,9.8,.29,w+.25,trim);
  bx(8.7,7.58,z,8.9,.72,w+.18,cap);
  for(let k=z-w/2+1.35;k<z+w/2-.8;k+=2.6){
   if(!foodWing||k<-76.7){arched(k,.79);bx(3.84,.77,k,.28,.13,1.74,trim);bx(3.87,2.1,k,.19,.042,1.36,trim);bx(3.92,2.02,k,.148,2.45,.058,trim);}
   arched(k,4.0,.91,.98);bx(3.83,3.94,k,.30,.15,1.73,trim);bx(3.86,5.25,k,.20,.045,1.29,trim);bx(3.90,5.15,k,.14,2.23,.065,trim);
   if(end)bx(3.95,3.70,k-1.11,.20,6.45,.12,0xc7b397);
  }
  if(!foodWing)block(8.7,z,9.4,w);
 }
 wing(-55.3,11.9,true);wing(-75.8,12.25,true);
 bx(11.25,6.65,-65,11.4,6.3,8.4,xB,true);
 floor(11.2,-65,11.4,8.3,0xb7b0a4,.08);
 for(const zz of [-69.1,-60.9]){bx(11.25,1.65,zz,11.4,3.3,.22,xB,true);block(11.25,zz,11.4,.22);}
 bx(16.85,1.65,-65,.24,3.30,8.4,xB,true);block(16.85,-65,.24,8.4);
 for(const z of [-68.0,-62.0]){bx(9.15,.58,z,3.2,1.16,.65,0x827865,true);block(9.15,z,3.2,.65);bx(9.15,1.19,z,3.4,.12,.75,0xa9a294);}
 for(const x of [7.6,11.1,14.5])bx(x,3.24,-65,1.80,.09,.5,new T.MeshStandardMaterial({color:0xffead1,emissive:0xffdda9,emissiveIntensity:1.4}));
 signs('HLAVNÍ HALA',8,2.75,-68.96,2.75,.31,'#315976','#fff8ed',0);
 bx(4.5,6.1,-65,3.4,5.3,8.65,0xe0c5a6,true);
 bx(4.66,9.81,-65,4.4,.30,9,trim);
 bx(5.58,10.43,-65,5,1.12,8.9,cap);
 bx(5.58,11.96,-65,3.6,2.08,4.45,0xb5a6a0,true);
 bx(5.59,13.07,-65,3.95,.32,4.8,cap);
 for(const z of [-68.7,-67.35,-62.65,-61.3]){
  bx(3.44,1.90,z,.42,3.8,.43,trim,true);block(3.4,z,.43,.48);
 }
 for(const z of [-66.7,-65,-63.3]){
  if(z===-65)continue;
  arched(z,.25,1.05,1.54,5.45);
  bx(5.36,1.25,z,.15,2.13,1.2,0x596764);
 }
 signs('BRNO hlavní nádraží',2.76,6.67,-65,7.6,.60,'#17436e','#fff4e3');
 const roofTurret=new T.Mesh(new T.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2),mat(0x606357));
 roofTurret.position.set(5.58,13.21,-65);roofTurret.scale.set(1.93,2.01,2.18);g.add(roofTurret);
 rail([5.58,15.07,-65],[5.58,15.92,-65],.073,0x646758);
 const clock=new T.Mesh(new T.CircleGeometry(.65,32),mat(0xece1cb));
 clock.position.set(3.71,12.09,-65);clock.rotation.y=-Math.PI/2;g.add(clock);
 for(let i=0;i<12;i++){
  const a=i/6*Math.PI, y=12.09+Math.cos(a)*.52,z=-65+Math.sin(a)*.52;
  bx(3.698,y,z,.023,.040,.040,0x413b32);
 }
 rail([3.68,12.09,-65],[3.68,12.40,-64.87],.025,0x433e36);
 rail([3.68,12.09,-65],[3.68,11.99,-65.45],.018,0x433e36);

 bx(2.9,3.35,-65,4.00,.20,8.4,0x424746,true);
 for(const z of [-67.95,-62.05]){rail([1.13,.14,z],[1.13,3.25,z],.085,0x434a46);block(1.13,z,.16,.16);}
 // Story props are on the forecourt, not real claims about local businesses/institutions.
 bx(.64,1.41,-56.95,2.42,2.81,4.2,0x9b9b8a,true);block(.64,-56.95,2.42,4.2);
 signs('POLICIE ČESKÉ REPUBLIKY',-.59,2.51,-56.95,3.67,.43,'#304e68','#ffffff');
 signs('MIMO PROVOZ',-.61,1.82,-56.95,1.45,.32,'#eee9d9','#3d2c25');
 bx(-.612,1.04,-56.95,.067,1.88,1.18,0x454947);bx(-.654,1.02,-56.57,.026,.13,.06,0xaaa79b);
 for(const z of [-58.28,-55.62]){bx(-.617,1.27,z,.115,.96,.91,0x6a6d69);const glass=bx(-.686,1.27,z,.032,.79,.73,0x3d4e5e);glass.name='Okno policejní stanice';bx(-.71,1.27,z,.030,.80,.055,0x9ca7a7);bx(-.71,1.27,z,.030,.055,.73,0x9ca7a7);bx(-.683,.79,z,.17,.075,1.0,0x696b65);}
 for(const z of [-59.067,-54.833]){for(const x of [.12,1.26]){bx(x,1.30,z,.85,.96,.075,0x606760);const g=bx(x,1.30,z+(z<-56.95?-.047:.047),.70,.78,.032,0x40525e);g.name='Okno policejní stanice';bx(x,1.30,z+(z<-56.95?-.066:.066),.055,.79,.035,0x9da6a5);}}
 rail([-.67,.62,-57.55],[-.67,1.56,-56.33],.092,0x8b6c4a);
 rail([-.67,.62,-56.33],[-.67,1.56,-57.55],.092,0x8b6c4a);
 const foodRooms94=[];
 for(const [i,[z,name,bg]] of [[-71.5,'KFC','#a91f25'],[-74.5,'BURGER KING','#723325']].entries()){
  floor(3.45,z,1.12,2.96,0xb7afa2,.196);floor(6.06,z,4.12,2.97,0xa69b8a,.196);const fac=i?0xa57455:0xd9d5c7;
  for(const side of [-1,1]){const zz=z+side*1.092;bx(4.0,1.20,zz,.20,2.40,.815,fac,true);block(4.0,zz,.20,.815);bx(3.877,1.45,zz,.045,1.12,.68,0x53656e);bx(3.85,1.45,zz,.025,1.16,.045,0xd4c4a2);bx(3.85,1.45,zz,.025,.045,.68,0xd4c4a2);}
  bx(4.0,2.75,z,.20,.65,2.96,fac,true);signs(name,3.75,2.68,z,2.74,.50,bg,'#fff2d6');
  bx(7.10,.64,z,.64,1.17,2.45,i?0x8c644b:0xab4039,true);block(7.10,z,.64,2.45);bx(7.1,1.27,z,.80,.13,2.57,0xb6aea7,true);
  bx(7.23,1.37,z-.71,.27,.12,.43,0x282926);bx(7.34,1.52,z-.71,.11,.21,.33,0x313336).rotation.z=.15;
  for(let n=0;n<3;n++)bx(7.02,1.38,z+.50+n*.26,.27,.06,.22,0x5d5647);
  bx(7.99,2.36,z,.09,.65,2.71,0x30332e);signs('MENU • HERNÍ PARODIE',7.927,2.37,z,2.54,.48,'#292824','#f1deae');
  bx(6.1,2.97,z,2.6,.06,.25,new T.MeshStandardMaterial({color:0xf2e5b7,emissive:0xffe6bd,emissiveIntensity:1.55}));
  for(let j=0;j<20;j++){const x=4.25+(j*97%245)/100,zz=z-1.28+(j*59%255)/100,o=new T.Mesh(new T.CircleGeometry(1,8),new T.MeshStandardMaterial({color:[0x786e4c,0x665f50,0x4f4d45,0xaaa18d][j%4],roughness:.48,transparent:true,opacity:.63,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.rotation.x=-Math.PI/2;o.rotation.z=j*2.39;o.position.set(x,.199+(j%3)*.0004,zz);o.scale.set(.045+(j%6)*.035,.035+(j%4)*.03,1);g.add(o);}
  for(const zz of [z-1.40,z+1.40])for(let n=0;n<7;n++){const o=bx(4.45+n*.46,.26+(n%3)*.10,zz,.11,.08,.008,0x695b42);o.rotation.y=.01;}
  foodRooms94.push({z,name,door:4.0,counter:7.10});
 }
 const cafeX=-14.4,cafeZ=-63;
 floor(cafeX,cafeZ,6.45,4.8,0xc5ac87,.218);
 bx(cafeX,2.97,cafeZ,6.44,.34,4.78,0x9d4541,true);
 bx(cafeX,1.38,cafeZ-2.27,6.28,2.75,.22,0xbb7449,true);block(cafeX,cafeZ-2.27,6.28,.22);
 bx(cafeX-3.1,1.38,cafeZ,.23,2.75,4.55,0xd8a56c,true);block(cafeX-3.1,cafeZ,.23,4.55);
 bx(cafeX+3.1,1.38,cafeZ-.49,.23,2.75,3.45,0xd8a56c,true);block(cafeX+3.1,cafeZ-.49,.23,3.45);
 bx(cafeX-1, .52,cafeZ+2.25,4.27,1.05,.34,0xbc8b62,true);block(cafeX-1,cafeZ+2.25,4.27,.34);
 bx(cafeX-1,1.10,cafeZ+2.25,4.4,.10,.72,0xf2bc73,true);
 signs('SMAŽÁK • HAMBURGER',cafeX,2.56,cafeZ+2.39,5.94,.52,'#80282a','#fff3bf',0);
 signs('BISTRO',cafeX+3.24,2.58,cafeZ+1.75,1.09,.38,'#80282a','#fff3bf',Math.PI/2);
 // Reuse two existing branded city trams and extend their movement along the rail geometry.
 const islandPoly=(u0,u1,off,w=2.65)=>{
  const p=strip(path29(u0,off),path29(u1,off),w,.221,0xc1b9a7);p.receiveShadow=true;
  for(const a of [off-w/2+.24,off+w/2-.24])strip(path29(u0,a),path29(u1,a),.20,.228,0xddd08d);
 };
 for(const off of [-7.8,-3.9,0]){
  islandPoly(.87,1.27,off,1.55);
  let p=path29(.94,off);
  bx(p[0],.49,p[1],1.27,.13,.9,0x784c35);block(p[0],p[1],1.27,.9);
  rail([p[0],.21,p[1]],[p[0],2.96,p[1]],.076,0x717b75);
  const a=path29(1.16,off);rail([a[0],.22,a[1]],[a[0],2.97,a[1]],.076,0x717b75);
  const wig=strip(p,a,1.40,3.02,0x526862);wig.userData.cover55=true;
  signs('HLAVNÍ NÁDRAŽÍ',a[0],2.46,a[1],3.20,.42,'#275e85','#fffbec',0);
 }
 // Access right (east) from the footpath: white brick on either side of an obvious gap.
 floor(-8,-33.5,21,4.4,0xc3b9a6,.208);floor(4,-36.2,10,7.8,0xb9b1a3);
 floor(13.2,-40.0,27,6.9,0xaaa18e,.239);
 for(const [x,w] of [[-12.8,7.0],[3.6,13.5]]){
  bx(x,1.07,-36.1,w,2.14,.42,0xddd8cf,true);block(x,-36.1,w,.42);
  bx(x,2.13,-36.1,w+.17,.115,.54,0xc0beba);
  const joints=[];for(let i=0;i<9;i++){
   const Y=.16+i*.215;joints.push([x,Y,-35.882,w,.019,.011]);
   for(let j=x-w/2+.33+(i%2?.28:0);j<x+w/2-.15;j+=.55)joints.push([j,Y+.107,-35.881,.019,.202,.011]);
  }
  batch(0xbab5a8,joints);
 }
 signs('5. NÁSTUPIŠTĚ →',-5.0,1.74,-35.87,2.4,.34,'#315976','#ffffff',0);
 signs('5. NÁSTUPIŠTĚ',17.5,2.03,-42.25,3.4,.52,'#315976','#ffffff',0);
 bx(12,.53,-39.1,3.15,.12,.43,0x724935,true);bx(12,.87,-39.31,3.15,.46,.075,0x774e39,true);
 block(12,-39.1,3.15,.50);
 for(const x of [10.8,13.2])bx(x,.26,-39.1,.07,.45,.37,0x4a5250);
 const baggage=0x97795d;
 bx(20.3,2.72,-43.1,13.0,5.44,2.01,baggage,true);block(20.3,-43.1,13,2.01);
 bx(20.3,5.46,-43.1,13.4,.38,2.27,0x6a5650,true);
 for(const x of [15.1,17.4,19.7,22.0,24.3,26.6])bx(x,3.84,-42.077,.86,1.13,.046,0x494e49);
 floor(12,-48.3,34,8.15,0x5f5a51,.074);
 for(const z of [-46.24,-47.76,-49.59,-51.11]){
  bx(11.9,.091,z,35.9,.06,.10,0x393e3e);bx(11.9,.134,z,35.9,.029,.071,0xaaa9a1);
 }
 const ties=[];for(let x=-5.4;x<29.4;x+=.73)for(const z of [-47,-50.35])ties.push([x,.086,z,.23,.055,2.09]);batch(0x51433b,ties);
floor(35.9,-48.3,13,8.15,0x5f5a51,.074);for(const z of [-46.24,-47.76]){bx(35.9,.091,z,13,.06,.10,0x393e3e);bx(35.9,.134,z,13,.029,.071,0xaaa9a1);}for(let x=30;x<43;x+=.73)bx(x,.086,-47,.23,.055,2.09,0x51433b);const portalX92=35.8;for(const z of [-49.15,-44.85])bx(portalX92,1.93,z,4.4,3.86,.8,0x73695d);bx(portalX92,3.87,-47,4.4,.65,5.1,0x777165);bx(38.1,1.9,-47,.15,3.8,3.6,0x222326);signs('TUNEL · PĚTKA',33.52,4.1,-47,2.4,.32,'#47413a','#e9dfc5');
 bx(11.7,.263,-43.5,29.9,.055,.12,0xdac585);

 // The photo shows one long, dark canopy on a single row of steel columns.
 const canopy=bx(14.55,3.54,-40.45,22.0,.16,4.96,0x44403b,true);canopy.name='Pětka: střecha přístřešku';
 canopy.castShadow=canopy.receiveShadow=true;
 for(const z of [-38.00,-42.91])bx(14.55,3.44,z,22.02,.16,.12,0x4d4640,true);
 for(const x of [4.85,8.55,14.62,19.34,24.0]){
  const z=-41.16,y=.24;
  const post=bx(x,y+1.57,z,.19,3.14,.20,0x4c4844,true);post.name='Pětka: nosný sloup';
  post.castShadow=true;block(x,z,.34,.34);
  bx(x,y+.046,z,.34,.092,.34,0x77736a,true);
  bx(x,3.31,-40.45,.16,.16,4.70,0x544d46,true);
  for(const dz of [-1,1])rail([x,2.77,z],[x,3.33,z+dz*.74],.054,0x514b44);
 }
 for(const z of [-38.7,-39.55,-41.65,-42.36])bx(14.55,3.43,z,21.92,.075,.075,0x504841,true);
 // Put bins and litter beside the post row, not in the pedestrian aisle.
 for(const [x,z] of [[5.38,-41.20],[14.12,-41.20],[23.43,-41.20]]){
  const bin=bx(x,.59,z,.39,.70,.38,0x9b742f,true);bin.name='Pětka: odpadkový koš';block(x,z,.41,.42);
  bx(x,.88,z+.199,.27,.11,.015,0x262524);
  bx(x,.955,z,.42,.045,.41,0x694e30);
  for(let n=0;n<11;n++){
   const chip=bx(x+(n%4-1.5)*.19,.250+(n%3)*.008,z-.40-Math.floor(n/4)*.17,.065+n%3*.033,.016,.075+n%2*.041,[0xbdb6a4,0x7d774e,0x637b65,0xac654d][n%4]);
   chip.rotation.y=(n*.81)%Math.PI;
  }
 }
 // Low-poly ČD-inspired blue/white passenger train on dedicated strip. No imported logos.
 const train=new T.Group();train.name='Pětka: modrobílý osobní vlak';g.add(train);
 for(const off of [-4.6,4.6]){
  bx29(train,0,1.44,off,2.74,2.52,8.9,0xeaebe5);bx29(train,0,.68,off,2.76,.66,9.02,0x1b62a0);
  bx29(train,0,2.71,off,2.62,.28,8.78,0xb4bbb7);
  for(const x of [-1.379,1.379])for(let n=0;n<6;n++)bx29(train,x,1.83,off+(n-2.5)*1.32,.031,.69,1.04,0x304550);
  for(const z of [off-3.24,off+3.24])bx29(train,0,.28,z,2.12,.47,.68,0x313939);
 }
 for(const side of [-1,1]){
  bx29(train,0,1.73,side*9.08,2.64,1.20,.13,0x276ca1);
  bx29(train,0,1.96,side*9.17,2.04,.55,.084,0x334651);
  for(const x of [-.83,.83])bx29(train,x,.77,side*9.15,.29,.12,.062,side===1?tramHead29:tramTail29);
 }
 // A compact collision envelope joins existing ground. The track is scenery, not means of crossing.
 const ranges=[[3.0,17.05,-68.6,-61.4],[2.35,8.15,-76,-70],[-48,1,-57,-38],[-46,3,-86,-53],[-18,28,-43.50,-32],[-22,-10,-40,-27],[1,5.28,-69.1,-60.9],[24,35.8,-44.5,-35.5],[-49,-32,-91,-82]];
 function walkable(x,z){return ranges.some(([l,r,t,b])=>x>l&&x<r&&z>t&&z<b);}
 function sky(t){
  if(!scene.fog)return;
  // Extend the baseline auto weather with low mist and atmospheric gold. Manual modes stay effective.
  const q=(t*.000018+1.87)%1,soft=q<.50?0:Math.sin((q-.50)*Math.PI*2);
  const fog=wxMode17==='auto'?Math.max(0,soft)*.62+wet17*.17:weatherRain17?.29:0;
  scene.fog.near=95-fog*106;scene.fog.far=160-fog*116;
  rain17.position.z=Math.min(0,camera.position.z+32);
  const d=Math.max(0,1-Math.abs(clockHour17-18.55)/1.20)*(1-wet17);
  if(d>.15)sun.color.lerp(lampGold,d*.58);
 }
 const hornVolumes=[0,0,0,0];
 const lampGold=new T.Color(0xff9f58);
 function tick(t){
  const u=((t/38000+.29)%1+1)%1, cx=u<.32?46-(46-15)*u/.32:u<.56?15:15+(46-15)*Math.min(1,(u-.56)/.34);train.position.set(cx,.157,-47);train.rotation.y=Math.PI/2;train.visible=u<.90&&cx<47;
  // Same rolling stock, with a brief dwell at the two new islands.
  trams29.forEach((v,i)=>{
   const k=((t/28200+v.delay)%1+1)%1,stop=v.dir>0?.21:.79, before=stop*.78,after=before+.145;
   const curve=k<before?k*stop/before:k<after?stop:stop+(k-after)*(1-stop)/(1-after);
   const u=uMin29+(uMax29-uMin29)*(v.dir>0?1-curve:curve),p=path29(u,v.off);
   v.a.position.x=p[0];v.a.position.z=p[1];
  });
  // Bell timed by tramBellTick94; no duplicate legacy chime.
 }
 return {g,walkable,tick,sky,ranges,train,foodRooms94};
})();


// V77: pedestrians, NPCs and short serialized scenes for Hlavák and Pětka.
const cast77=[];
const labelCast77=(a,n,h=1.96)=>nameplate20(n,()=>a.r.visible?a.r.position:new T.Vector3(1e5,0,1e5),h,'#ecd18e',11);
const castGroups77={};
let activeCast77=null,castTickLast77=0,kickDog77=-1,tagged77=false;
function newCast77(name,x,z,look,i,shirt,pants,opt={}){
 const a=person(x,z,opt.y??(x>=0&&z>-43.5?.24:.20),i,opt.kind??'street',look);
 tint51(a,shirt,opt.skin??0xc39c7c,pants);
 a.r.name=name;a.r.userData.cast77=true;a.r.userData.block77=opt.block!==false;
 if(opt.label)labelCast77(a,name,opt.height??1.96);
 const q={a,name,home:[x,z,look],block:opt.block!==false};
 castGroups77[name]=q;cast77.push(q);return a;
}
function glassesCast77(a){
 for(const d of [-1,1])plank(a.hh,[.083,.040,.021],[d*.051,.019,.119],0x171818).rotation.z=d*.07;
 plank(a.hh,[.036,.010,.018],[0,.023,.123],0x171818);
}
function beardCast77(a,c=0x342824){
 ovalLocal(a.hh,[.097,.066,.049],[0,-.074,.089],c);
 ovalLocal(a.hh,[.073,.022,.038],[0,-.039,.111],c);
}
function capCast77(a,c=0x202428){ovalLocal(a.hh,[.143,.055,.124],[0,.107,-.003],c);plank(a.hh,[.188,.02,.11],[0,.075,.139],c);}
function drinkProp77(a,which,c=0xe6e7dc){
 const g=new T.Group();a.arms[which].add(g);g.position.set(.007,-.286,.180);g.rotation.x=.15;
 ovalLocal(g,[.041,.080,.041],[0,-.030,0],c);ovalLocal(g,[.018,.034,.018],[0,.067,0],c);
 plank(g,[.037,.018,.036],[0,.096,0],0x282837);plank(g,[.052,.049,.008],[0,-.016,.037],0xe8c39c);
 return g;
}
function shirtMark77(a,label,ink='#23262c'){
 const c=document.createElement('canvas');c.width=128;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle=ink;ctx.font='800 16px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,64,32);
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(.29,.145),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.position.set(0,.27,.129);a.b.add(o);
}
function seatCast77(a,h=.48){a.b.position.y=h;for(const l of a.legs){l.position.y=h;l.position.z=.05;l.rotation.x=-.96;}}
const castGuard77=newCast77('Sekuriťák',-1.6,-59.6,.68,0,0x15191e,0x141619,{label:true});capCast77(castGuard77);shirtMark77(castGuard77,'SECURITY','#fff5e3');
plank(castGuard77.b,[.055,.084,.031],[.105,.398,.14],0x31343b);
plank(castGuard77.b,[.023,.39,.024],[-.217,.058,.02],0x272529).rotation.z=.15;
const rapFans77=[
 newCast77('Borec u ostrůvku',-35.3,-48.9,-1.02,3,0x7d4237,0x292a30),
 newCast77('Fanoušek Refewa',-36.5,-49.1,1.26,4,0x32565e,0x292935),
 newCast77('Kámoš',-36.7,-47.85,2.1,5,0x665282,0x262d30),
];
const cluster80=[
 [-38.2,-48.3],[-37.8,-49.45],[-35.55,-50.5],[-34.15,-50.0],[-33.8,-48.6],[-34.5,-47.5],[-36.4,-46.8]
];
for(const [i,[x,z]] of cluster80.entries()){
 const a=newCast77('Kámoš u repráku '+(i+1),x,z,Math.atan2(-36.1-x,-47.99-z),i+1,[0x141b29,0x293d54,0x394345,0x713431,0x212b36,0x45473c,0x315e56][i],0x293033,{skin:[0x9b684e,0x8e5c46,0xb47c5b,0x78523e,0xad7553,0x956048,0xc08664][i],y:.17});
 a.r.scale.setScalar(.91+i*.031);a.hh.children[1].material=mat(0x291e1a);
 for(const d of [-1,1])for(let j=0;j<3;j++)plank(a.b,[.009,.21,.014],[d*(.126+j*.013),.393,.086],0xddd8c9).rotation.z=d*.12;
 rapFans77.push(a);
}
for(const [i,a] of rapFans77.entries()){capCast77(a,[0x15191e,0x762635,0x354857,0x48433c,0x2d553f][i%5]);a.b.children[1].scale.x*=1.24;a.b.children[1].scale.z*=1.20;for(const l of a.legs){l.children[0].scale.x*=1.29;l.children[0].scale.z*=1.22;l.children[1].scale.x*=1.27;l.children[1].scale.z*=1.22;}for(let n=0;n<11;n++){let th=Math.PI*n/10;ovalLocal(a.b,[.018,.024,.012],[-.105*Math.cos(th),.415-.13*Math.sin(th),.151+.012*Math.sin(th)],i%3?0xd4a347:0xbfc6bf);}plank(a.b,[.062,.064,.023],[0,.265,.172],i%3?0xe0b451:0xe4ddca);}
const stationTalk80=["Ty jo, Rytmus dobře dává, more.","Hej, more, nemáš cigu?","Hele, nepůjčíš mi pět korun? Vrátím ti to, fakt."];
function stationFansTalk80(a,t,p){
 const all=[['Fanda od repráku','More, pusť tam Rytmuse. Rytmus je kápo.',2.8],['Fanoušek Refewa','Ne, já poslouchám Refewa, more.',2.35],['Kámoš','Jo, ten taky zabil.',1.8],['Fanda od repráku',stationTalk80[0],3.1]];
 if(a===rapFans77[0])return sequenceCast77(a,all,t,p);
 const j=rapFans77.indexOf(a);
 return oneCast77(a,t,p,'Kámoš u repráku',stationTalk80[1+j%2],3.2);
}

const otherVendor77=newCast77('Kuchař',-14.32,-61.36,.05,1,0x303236,0x2d2e31,{skin:0xbd8b67});shirtMark77(otherVendor77,'BISTRO','#ffc649');
const vendor77=newCast77('Prodavač',-15.91,-61.36,.02,3,0xa13d28,0x34262a,{skin:0xbb8b70});capCast77(vendor77,0x361c1d);
const railOffer77=newCast77('Týpek u zdi',-15.15,-75.3,.55,2,0x52503e,0x333333);
const wallPerson77=newCast77('Postava u zdi',-3.20,-71.7,-.85,2,0x8c456c,0x62544b);
const wallSkin94=0xc4927b,wallPink94=0xf052a3,wallBlack94=0x202027;wallPerson77.b.children[1].material=mat(wallSkin94);wallPerson77.b.children[1].scale.set(.198,.275,.14);wallPerson77.b.children[2].material=mat(wallPink94);wallPerson77.b.children[2].scale.x*=1.24;
for(const d of [-1,1]){ovalLocal(wallPerson77.b,[.144,.124,.139],[d*.095,.335,.122],wallBlack94);limb(wallPerson77.b,[d*.13,.43,.12],[d*.14,.51,-.029],.018,wallBlack94);ovalLocal(wallPerson77.b,[.16,.145,.16],[d*.075,.06,-.078],wallPink94);for(let n=0;n<3;n++)plank(wallPerson77.b,[.024,.016,.005],[d*.09+n*.012,.30+.025*n,.245],0x65525a);}
for(const [i,l] of wallPerson77.legs.entries()){l.children[0].material=mat(i?wallSkin94:wallBlack94);l.children[1].material=mat(i?wallSkin94:wallBlack94);const foot=l.children[2];foot.material=mat(i?wallSkin94:0x171719);if(i){foot.scale.set(.069,.043,.115);for(let n=0;n<4;n++)ovalLocal(l,[.014,.016,.024],[-.045+n*.028,-.73,.168-n*.005],wallSkin94);}else{plank(l,[.045,.082,.045],[0,-.766,-.004],0x18181c);ovalLocal(l,[.080,.025,.13],[0,-.721,.081],0x18181c);}}
for(const d of [-1,1]){ovalLocal(wallPerson77.hh,[.064,.157,.075],[d*.106,-.070,-.04],0x4a302e);ovalLocal(wallPerson77.hh,[.043,.014,.006],[d*.052,.030,.111],0xa447a5);ovalLocal(wallPerson77.hh,[.031,.020,.008],[d*.081,-.034,.095],0xe9648a);for(let n=0;n<3;n++)limb(wallPerson77.hh,[d*(.033+n*.009),.021,.117],[d*(.041+n*.014),.049,.119],.0035,0x231e21);}
wallPerson77.mouth.material=mat(0xe32655);wallPerson77.mouth.scale.x=.045;

const wheelchair77=newCast77('Chlap na vozíku',-10.12,-57.22,1.0,1,0x665341,0x403939);
seatCast77(wheelchair77);wheelchair77.legs[0].visible=false;
{const g=new T.Group();wheelchair77.r.add(g);
plank(g,[.43,.045,.41],[0,.43,.02],0x292b2e);plank(g,[.43,.40,.041],[0,.56,-.195],0x292b2e);
for(const side of [-1,1]){const wheel=new T.Mesh(new T.TorusGeometry(.24,.027,6,16),mat(0x292b31));wheel.position.set(side*.257,.259,.0);wheel.rotation.y=Math.PI/2;g.add(wheel);}
}
const oneArm77=newCast77('Chlap s šedými vousy',-8.67,-56.95,-.35,2,0x665e4d,0x3e3732,{skin:0xbd795f});
beardCast77(oneArm77,0x938b7f);oneArm77.arms[1].visible=false;drinkProp77(oneArm77,0,0x53674a);
const sleeperCast77=newCast77('Ležící host',-9.17,-58.72,1.1,4,0x5b5750,0x515354,{skin:0xc88165});
sleeperCast77.r.position.y=.18;sleeperCast77.r.rotation.x=-Math.PI*.48;drinkProp77(sleeperCast77,0,0x665331);
for(let i=0;i<14;i++){const o=plank(scene,[.04+(i%3)*.014,.016,.06],[-11.26+(i%6)*.43,.067,-58.1+Math.floor(i/6)*.38],i%3===0?0x546a4e:0x493d32);o.rotation.y=i*1.41;}
const pit77=new T.Group();scene.add(pit77);pit77.position.set(-11.2,.205,-57.4);
ovalLocal(pit77,[.235,.195,.345],[0,.33,0],0x655b55);ovalLocal(pit77,[.185,.173,.185],[0,.435,.291],0x766965);ovalLocal(pit77,[.124,.079,.102],[0,.392,.432],0x39322e);
const pitLeg77=[];for(const s of [-1,1]){ovalLocal(pit77,[.056,.106,.045],[s*.128,.56,.241],0x514b47);ovalLocal(pit77,[.016,.013,.012],[s*.083,.462,.442],0x151519);for(const z of [-.20,.20]){const q=new T.Group();q.position.set(s*.141,.28,z);pit77.add(q);ovalLocal(q,[.052,.126,.055],[0,-.117,0],0x594e47);pitLeg77.push(q);}}
limb(pit77,[0,.365,-.315],[0,.49,-.50],.036,0x584e4a);
const matrix77=newCast77('Matrix Steel',-21.04,-54.12,-1.35,4,0x34758c,0x30363c,{label:true,block:false});glassesCast77(matrix77);
const acer77=newCast77('ACER',9.0,-38.10,-.72,1,0x15171d,0x536f99,{label:true});acer77.r.scale.set(1.13,1.13,1.13);glassesCast77(acer77);drinkProp77(acer77,0);drinkProp77(acer77,1,0xe29d3f);
const nelly85=newCast77('Nelly',8.23,-38.12,.73,4,0x211c23,0xa7836d,{label:true,height:1.55,skin:0xc79578});
nelly85.r.scale.set(.92,.83,.95);
nelly85.hh.children[1].visible=false;nelly85.b.children[2].visible=false;
ovalLocal(nelly85.hh,[.135,.059,.120],[0,.106,-.020],0x604735);
ovalLocal(nelly85.hh,[.139,.173,.103],[0,-.076,-.069],0x513b30);
for(const side of [-1,1]){
 const c=side<0?0x624633:0x73553e;
 for(let j=0;j<4;j++){const x=side*(.071+j*.018);lock31(nelly85.hh,[[x,.12,-.026],[x*1.18,.006,.029],[x*1.23,-.139,.055],[x*1.35,-.273,.086]],.026-(j*.002),j%2?c:0x574033);}
 const e=ovalLocal(nelly85.hh,[.013,.018,.012],[side*.124,-.031,.057],0xc69554);e.castShadow=false;
 nelly85.legs[side<0?0:1].children[1].material=mat(0x28272d);
 ovalLocal(nelly85.legs[side<0?0:1],[.073,.164,.078],[side*.004,-.55,.031],0x24262d);
}
nelly85.mouth.material=mat(0xa34b58);
const floral85=document.createElement('canvas');floral85.width=256;floral85.height=128;
{
 const g=floral85.getContext('2d');g.fillStyle='#252128';g.fillRect(0,0,256,128);
 for(const [x,y,r,c] of [[19,35,13,'#c24c66'],[59,55,26,'#d7bd93'],[108,31,18,'#99445c'],[155,57,25,'#d2ad89'],[211,35,22,'#ac445c'],[240,69,14,'#e1c197']]){
  g.fillStyle=c;g.beginPath();for(let i=0;i<34;i++){const a=i/33*Math.PI*2,n=r*(.84+.13*Math.cos(a*5));g.lineTo(x+n*Math.cos(a),y+n*Math.sin(a));}g.fill();
  g.strokeStyle='#432e37';g.lineWidth=1.6;g.beginPath();for(let i=0;i<38;i++){const a=i*.26,n=r*i/48;g.lineTo(x+n*Math.cos(a),y+n*Math.sin(a));}g.stroke();
 }
 g.fillStyle='#a83942';g.fillRect(0,111,256,11);g.fillStyle='#e2b69a';g.fillRect(0,106,256,4);
}
const print85=new T.CanvasTexture(floral85);print85.colorSpace=T.SRGBColorSpace;
const skirt85=new T.Mesh(new T.CylinderGeometry(.123,.218,.31,18,1,true),new T.MeshStandardMaterial({map:print85,roughness:.83,side:T.DoubleSide}));
skirt85.position.y=-.065;skirt85.castShadow=true;nelly85.b.add(skirt85);
const heartCanvas85=document.createElement('canvas');heartCanvas85.width=heartCanvas85.height=64;
{
 const g=heartCanvas85.getContext('2d');g.beginPath();g.moveTo(32,55);g.bezierCurveTo(23,47,5,34,6,20);g.bezierCurveTo(7,8,22,6,32,18);g.bezierCurveTo(42,6,57,8,58,20);g.bezierCurveTo(59,34,41,47,32,55);g.fillStyle='#ef5179';g.fill();g.strokeStyle='#7e294b';g.lineWidth=3.0;g.stroke();
}
const heartTex85=new T.CanvasTexture(heartCanvas85);heartTex85.colorSpace=T.SRGBColorSpace;
const hearts85=Array.from({length:6},(_,i)=>{const a=new T.Sprite(new T.SpriteMaterial({map:heartTex85,transparent:true,opacity:0,depthWrite:false}));a.name='Nelly · srdíčko '+(i+1);scene.add(a);a.visible=false;return a;});
let heartsAt85=-1e9;
function tickNellyHearts85(t){
 const a=acer77.r.position,b=nelly85.r.position,p=new T.Vector3((a.x+b.x)*.5,Math.min(a.y,b.y),(a.z+b.z)*.5),near=Math.hypot(p.x-camera.position.x,p.z-camera.position.z)<14,both=game16&&!orbit&&menu16.hidden&&acer77.r.visible&&nelly85.r.visible&&!isChosen40(acer77)&&!isChosen40(nelly85),talking=activeCast77?.a===acer77||activeCast77?.a===nelly85;
 if(both){acer77.hh.rotation.y=talking?-.35+.055*Math.sin(t*.004):-.12;nelly85.hh.rotation.y=talking?.32+.055*Math.cos(t*.004):.12;}
 for(const [i,h] of hearts85.entries()){
  const u=((t*.00042+i*.165)%1+1)%1,ang=t*.0015+i*Math.PI/3;h.visible=near&&both;
  if(h.visible){const pulse=.14+.095*Math.sin(Math.PI*u);h.position.set(p.x+Math.cos(ang)*(.60+.25*u),p.y+1.23+.98*u,p.z+Math.sin(ang)*.42);h.scale.set(pulse,pulse,1);h.material.opacity=Math.min(1,u*7,(1-u)*5)*(talking?1:.75);}
 }
}
function nellyTurn85(t){return activeCast77?.a===acer77&&activeCast77.i===2&&t<=activeCast77.next+160;}

const ondra77=newCast77('Ondra Pantograf',33.64,-40.17,-Math.PI/2,2,0xebe9df,0x33333e,{label:true,y:.18});capCast77(ondra77);beardCast77(ondra77);
for(let i=0;i<7;i++)ovalLocal(ondra77.b,[.011,.036,.006],[(i%4-1.5)*.045,.22+Math.floor(i/4)*.078,.127],[0xce467a,0x2bb9ac,0xe5ac4a,0x367dbd][i%4]);
const bachy77=newCast77('Bachy',10.7,-40.0,1.90,6,0x644383,0x67696b,{label:true,height:1.62,skin:0xc39c7c});bachy77.r.scale.set(1.14,.86,1.16);
bachy77.hh.children[1].visible=false;
ovalLocal(bachy77.hh,[.14,.065,.114],[0,.105,-.027],0x211c22);
for(let i=0;i<14;i++){const a=i*2.39996;ovalLocal(bachy77.hh,[.042,.040,.041],[Math.cos(a)*(.091+i%2*.018),.125+Math.sin(i*1.7)*.02,-.029+Math.sin(a)*.078],0x211c22);}
for(const d of [-1,1])ovalLocal(bachy77.hh,[.065,.054,.052],[d*.081,-.039,.078],0xc39c7c);
bachy77.b.children[1].scale.set(.238,.29,.166);
ovalLocal(bachy77.b,[.238,.155,.16],[0,.215,.059],0x644383);
plank(bachy77.b,[.012,.29,.019],[0,.248,.217],0x37283d);
for(const a of bachy77.arms){a.children[0].scale.x*=1.24;a.children[0].scale.z*=1.24;a.children[1].scale.x*=1.19;a.children[1].scale.z*=1.19;}
for(const a of bachy77.legs){a.children[0].scale.x*=1.22;a.children[0].scale.z*=1.22;a.children[1].scale.x*=1.18;a.children[1].scale.z*=1.18;}
bachy77.mouth.scale.x=.057;
const pawr77=newCast77('Pawr',12.15,-40.5,-.05,3,0xb7e836,0x23252b,{label:true,kind:'dance',skin:0xc69379});pawr77.hh.children.slice(2,4).forEach(o=>o.visible=false);pawr77.hh.children[1].material=mat(0x71624e);shirtMark77(pawr77,'82');drinkProp77(pawr77,0);
const morelo77=newCast77('Morelo',17.6,-38.65,-1.55,0,0x2db49b,0x2b2b30,{label:true,kind:'dance'});morelo77.hh.children.slice(2,4).forEach(o=>o.visible=false);glassesCast77(morelo77);beardCast77(morelo77);
plank(morelo77.b,[.018,.47,.021],[0,.29,.135],0x222730).rotation.z=.54;
plank(morelo77.b,[.113,.13,.06],[-.104,.126,.145],0x222730);drinkProp77(morelo77,1);
const seatA77=newCast77('Writer na lavičce',11.0,-39.09,0,1,0x64645b,0x2d303a,{block:false});seatCast77(seatA77,.37);drinkProp77(seatA77,0);
const petkaDog94=dogs[3].r.clone(true);scene.add(petkaDog94);petkaDog94.visible=false;petkaDog94.scale.setScalar(1.0);const petkaDogLegs94=dogs[3].legs.map(l=>petkaDog94.children[dogs[3].r.children.indexOf(l)]);let petkaDogAt94=-1e9,petkaDogSound94=0,petkaDogSpoke94=false,petkaDogRuns94=0;const petkaDogLine94='Necháš toho, ty hajzle!';
function petkaDogTick94(t,play=true){if(!game16||orbit||!menu16.hidden){petkaDog94.visible=false;return;}const p=camera.position,q=seatA77.r.position,d=Math.hypot(p.x-q.x,p.z-q.z);if(d<4.1&&t-petkaDogAt94>27000){petkaDogAt94=t;petkaDogSpoke94=false;petkaDogSound94=0;petkaDogRuns94++;}const u=(t-petkaDogAt94)/1000;petkaDog94.visible=u>=0&&u<6&&d<14;if(!petkaDog94.visible)return;
const f=Math.min(1,u/1.35),ret=u>4.5?Math.min(1,(u-4.5)/1.5):0,att=u>1.35&&u<4.5;petkaDog94.position.set(q.x+.12+1.5*(1-f+ret),.245+(att?.16:0),q.z+.65+1.0*(1-f+ret));petkaDog94.rotation.y=att?Math.PI:-2.1;petkaDog94.rotation.x=att?-.46+.065*Math.sin(t*.028):0;for(const [i,l] of petkaDogLegs94.entries())l.rotation.x=att?(i<2?-.7:.14*Math.sin(t*.025+i)):.70*Math.sin(t*.024+i*1.6);if(att){seatA77.arms[1].rotation.x=-.50+.32*Math.sin(t*.018);seatA77.mouth.scale.y=.019+.012*Math.abs(Math.sin(t*.023));if(!petkaDogSpoke94&&u>1.65&&!busyV70(t)){petkaDogSpoke94=true;sayNew92('Týpek na lavičce',petkaDogLine94,t,2.4,play);}if(t>petkaDogSound94){petkaDogSound94=t+620;if(play&&!voicePriority59(t)){dogNoise48('bark',t,true);trafficTone85(460,.045*amb62.value,.24,0,'triangle',690);}}}else if(u>4.5){seatA77.arms[1].rotation.x=-.20;seatA77.mouth.scale.y=.009;}}
const seatB77=newCast77('Host na lavičce',13.05,-39.09,.10,5,0xa36b51,0x31343b,{block:false});seatCast77(seatB77,.37);drinkProp77(seatB77,1);
const tagger77=newCast77('Writer',16.15,-39.90,.47,6,0x43555a,0x322c34);capCast77(tagger77);const spray77=new T.Group();tagger77.arms[0].add(spray77);spray77.position.set(-.012,-.266,.136);ovalLocal(spray77,[.033,.079,.033],[0,0,0],0xb8b3a5);plank(spray77,[.065,.082,.062],[0,-.013,0],0x725690);ovalLocal(spray77,[.016,.020,.017],[0,.081,0],0x333139);spray77.visible=false;
const tagMark77=(()=>{const c=document.createElement('canvas');c.width=768;c.height=245;const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const [line,y,size,color] of [['Tvoja mama!',122,132,'#d996e0']]){g.font='italic 900 '+size+'px system-ui';g.strokeStyle='#2e2635';g.lineWidth=15;g.strokeText(line,384,y,718);g.fillStyle=color;g.fillText(line,384,y,718);}const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const o=new T.Mesh(new T.PlaneGeometry(3.82,1.22),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:T.DoubleSide}));o.position.set(17.6,1.54,-42.06);o.name='Pětka: graffiti Tvoja mama!';o.visible=false;scene.add(o);return o;})();
const queueBistro77=[];
for(let i=0;i<4;i++){const a=newCast77('U bistra',-15.35+i*.47,-60.1+i*.57,Math.PI,i,[0x67807a,0x8c4f4d,0x64777b,0x82826c][i],0x383c3e);queueBistro77.push(a);}
const commutersCast77=Array.from({length:6},(_,i)=>{
 const a=newCast77('Cestující',-18-i*.41,-58+i*.21,1,i,[0x95816f,0x334a53,0x756653,0x724b43,0x77836b][i%5],0x363b3e,{block:false});return a;
});
const castClips77=new Map();
function speakCast77(a,who,line,t,seconds,play=true,pitch=1){
 if(a&&!announce55(a.r))return false;
 if(a===ondra77||a===bachy77)sayNew92(who,line,t,seconds,play,.97,pitch);else sayCZ77(who,line,t,seconds,play,.97,pitch);
 castClips77.set(a,{until:t+lineLen77(line,seconds)*1000});
 return true;
}
function sequenceCast77(a,lines,t,play=true){
 if(activeCast77||busyV70(t)||!a.r.visible||isChosen40(a))return false;
 const [who,line,seconds,pitch=1]=lines[0];
 if(!speakCast77(a,who,line,t,seconds,play,pitch))return false;
 activeCast77={a,lines,i:1,next:t+lineLen77(line,seconds)*1000+260,play};
 return true;
}
const oneCast77=(a,t,play,who,line,seconds,pitch=1)=>sequenceCast77(a,[[who,line,seconds,pitch]],t,play);
const fnCast77=new Map();
function regCast77(a,fn,{interact=false,playable=false,guide=a.r.name}={}){
 namedVoices62.push([a,fn]);namedRoots62.push(a.r);actors55.push(a.r);fnCast77.set(a,fn);
 if(interact)interaction21.push({name:a.r.name,actor:a,type:'cast77'});
 if(playable){addVisitor41(a.r.name,guide,a,null);const pre=document.querySelector('#prePick76');if(pre&&!Array.from(pre.children).some(b=>b.textContent===a.r.name)){const b=document.createElement('button');b.type='button';b.dataset.avatar76='';b.textContent=a.r.name;pre.append(b);}}
}
function chatCast77(a,t){
 const direct=a===ondra77?ondraAsk77:a===bachy77?petkaGag77:a===pawr77?pawrAsk77:a===castGuard77?guardAsk80:null;
 const fn=direct||fnCast77.get(a);return !!fn&&scoped55(a.r,()=>fn(t,true));
}
for(const [i,a] of rapFans77.entries())if(i===0||i===4||i===7)regCast77(a,(t,p)=>stationFansTalk80(a,t,p),{interact:true});
const tatarkaLine94='Tatarku, pane? Dobrá. Právě jsem ji vyrobil sám ručně!';Object.assign(dubbed77,{[tatarkaLine94]:['../v101/tatarka-v94.mp3',6.328]});
regCast77(vendor77,(t,p)=>sequenceCast77(vendor77,[['Prodavač',tatarkaLine94,6.35],['Kuchař','Smažák v housce, smažák v housce! To dobíjí, to dobíjí, dej si!',4.55,1,null,otherVendor77]],t,p));
regCast77(railOffer77,(t,p)=>oneCast77(railOffer77,t,p,'Týpek u zdi','Nechceš pikénko?',1.65));
regCast77(wallPerson77,(t,p)=>oneCast77(wallPerson77,t,p,'Postava u zdi','Hele, krasavče, nechceš si užít? Udělám ti potěšení, jestli máš nějakou nedokouřenou cigaretu nebo pár vajglů, který si můžu vyklepat. Můžeme mít koitus.',9.8,.52));
regCast77(oneArm77,(t,p)=>sequenceCast77(oneArm77,[['Chlap s šedými vousy','Hej, nemáš nějakej drobák?',2.2],['Ty','Jako na jídlo?',1.5],['Chlap s šedými vousy','Ne, na vodku, píčo. Naval.',2.35],['Chlap s šedými vousy','Ha ha ha!',1.2]],t,p));
interaction21.push({name:'Sekuriťák',actor:castGuard77,type:'cast77'});actors55.push(castGuard77.r);
regCast77(matrix77,(t,p)=>sequenceCast77(matrix77,[['Matrix Steel','Já jsem Matrix Steel, legenda z Hroznové Lhoty. Mám rád rohlík s Nutellou.',5.3],['Matrix Steel','Pom-po-pom-pom.',1.35]],t,p),{playable:true,guide:'Parkour na hlaváku'});
const acerIntro94='Hej, nechceš vodku, kámo? Je sice hnusná, ale já ji piju hodně. Musím. Ona ke mně mluví.';
const acerPhone94='Počkej, už mi zase volá babička. Já už jsem jí říkal, že jsem samozřejmě před domem a čekám na ni. A ona mi volá, kde jsem. Ale ona bohužel bydlí v Českém Krumlově. Jsem ji vyaceroval.';
const nellyLine84='Já tě tak milovánkuju acerku můj. Mucki muck.';
function coupleCast94(t,p,fromNelly=false){const both=acer77.r.visible&&nelly85.r.visible&&!isChosen40(acer77)&&!isChosen40(nelly85);if(!both){if(fromNelly)return oneCast77(nelly85,t,p,'Nelly',nellyLine84,5.27,1.18);return sequenceCast77(acer77,[['ACER',acerIntro94,6.2],['ACER',acerPhone94,10.25,1,()=>phoneCast77(p)]],t,p);}
 const lines=[['ACER',acerIntro94,6.2],['Nelly',nellyLine84,5.27,1.18,()=>{heartsAt85=t;},nelly85],['ACER',acerPhone94,10.25,1,()=>phoneCast77(p),acer77]];
 return scoped55(acer77.r,()=>sequenceCast77(acer77,lines,t,p));}
regCast77(acer77,(t,p)=>coupleCast94(t,p),{interact:true,playable:true,guide:'Na Pětce'});
regCast77(nelly85,(t,p)=>coupleCast94(t,p,true),{interact:true,playable:true,guide:'Vedle Acer'});
const ondraGag77='Hej, Pavre, že si nenakadíš do ruky a nesníš to?';
const pawrGag77='Jasný, pohoda. To jsem ještě dneska neměl.';
const ondraOffer77='Čus! Co to bude? Můžu ti nějak pomoct? Ale rychle, doma mě čeká žena a děti!';
const pawrReply77='Dnes jsem sežral svoje hovno.';
const ondraAsk77=(t,p)=>{if(!insidePanto91(camera.position.x,camera.position.z)||!ondra77.r.visible||isChosen40(ondra77)||activeCast77||busyV70(t))return false;const before=localUntil21;scoped55(null,()=>sayNew92('Ondra Pantograf',ondraOffer77,t,5.9,p));if(localUntil21===before)return false;pantoGreet91=true;lastPanto91=t;castClips77.set(ondra77,{until:t+5900});return true;};
const pawrAsk77=(t,p)=>oneCast77(pawr77,t,p,'Pawr',pawrReply77,2.8);
function petkaGag77(t,p){
 if(!pawr77.r.visible||isChosen40(pawr77))return false;
 return sequenceCast77(bachy77,[['Bachy',ondraGag77,4.2],['Pawr',pawrGag77,4.0,1,null,pawr77],['Bachy','Ha ha ha!',1.3,1.05]],t,p);
}
regCast77(ondra77,(t,p)=>!pantoGreet91&&t-lastPanto91>14000?ondraAsk77(t,p):false,{interact:true,playable:true,guide:'Pantograff'});
regCast77(bachy77,petkaGag77,{interact:true,playable:true,guide:'Na Pětce'});
regCast77(pawr77,(t,p)=>false,{interact:true,playable:true,guide:'Na Pětce'});
regCast77(morelo77,(t,p)=>oneCast77(morelo77,t,p,'Morelo','Eniky beniky cecíky cé, všechny prsa jsou krásné.',3.85,.88),{interact:true,playable:true,guide:'Rapper na Pětce'});

function phoneCast77(play){if(!play||!audio||audio.state!=='running')return;
 for(let i=0;i<3;i++){const t=audio.currentTime+.012+i*.14,o=audio.createOscillator(),v=audio.createGain();o.frequency.value=i%2?804:676;o.type='sine';v.gain.setValueAtTime(.052,t);v.gain.exponentialRampToValueAtTime(.0001,t+.11);o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.12);}}
function setHomeCast77(a,x,z,r){a.x=x;a.z=z;a.r.position.set(x,x>=0&&z>-43.5?.24:.20,z);a.r.rotation.y=r;}
setHomeCast77(esto66,15.2,-37.65,-2.14);trio36[2].x=15.2;trio36[2].z=-37.65;
setHomeCast77(bohus51,-2.65,-76.25,-.90);
bohus51.r.name='Bohuš';
{const t=tagSet20.find(q=>q.label==='Bohuš · filmové cameo');if(t){t.range=0;t.sprite.visible=false;}labelCast77(bohus51,'Bohuš',2.24);
 const fn=(t,p)=>{const a=bohus51,lines=['Tak, a teď si vás kúpím všecky!','Tady se bude kůřit jen z komína!'];return oneCast77(a,t,p,'Bohuš',lines[Math.floor(t/7000)%2],2.65,.88);};
 const i=namedVoices62.findIndex(([a])=>a===bohus51);if(i>=0)namedVoices62[i]=[bohus51,fn];
 fnCast77.set(bohus51,fn);const e=interaction21.find(q=>q.actor===bohus51);if(e)e.type='cast77';
}
function moveCast77(a,x,z,t,v){
 const p=a.r.position,d=Math.hypot(x-p.x,z-p.z);if(d>.008)a.r.rotation.y=Math.atan2(x-p.x,z-p.z);
 p.x=x;p.z=z;poseWalk46(a,t,t*v*.003,v,false);
}
function commuteCast77(t){
 const g=trams29[0]?.a?.position;
 for(let i=0;i<commutersCast77.length;i++){
  const a=commutersCast77[i],side=i%2?1:-1,z0=-58.1+i*.58,x0=-14.4-(i%3)*1.12;
  const r=((t/1000+i*2.35)%27+27)%27,wait=r>=8&&r<12,going=r<8||r>=12&&r<21;
  const q=r<8?r/8:wait?1:r<21?1-(r-12)/9:0;
  let x=x0+q*(-7.9-i*.30),z=z0+q*(2.9+side*.62);
  // A small group approaches the stopped tram, then briefly disappears into it.
  const approach=wait&&g&&Math.hypot(g.x-x,g.z-z)<8.6;
  if(approach){const u=Math.min(1,(r-8)/2.9);x+=u*(g.x-x);z+=u*(g.z-z);a.r.visible=u<.87;}
  else a.r.visible=true;
  if(going||approach)moveCast77(a,x,z,t,1.45);
  else {a.r.position.x=x;a.r.position.z=z;a.r.rotation.y=1.05;for(const l of a.legs)l.rotation.x=0;}
 }
}
function castBlocks77(x,z){
 return cast77.some(({a,block})=>block&&namedActor87(a)&&a.r.visible&&a!==brawl21?.n&&
   Math.abs(a.r.position.y-(camera.position.y-1.68))<.8&&
   Math.hypot(a.r.position.x-x,a.r.position.z-z)<.34&&
   Math.hypot(a.r.position.x-x,a.r.position.z-z)+.0001<Math.hypot(a.r.position.x-camera.position.x,a.r.position.z-camera.position.z));
}
const pitClip77=new Audio('pitbull-gloria-v77.mp3');pitClip77.preload='none';
let pitSource77=null,pitPan77=null,pitLevel77=null;
function playPit77(){
 const d=dist55(pit77);if(d>=13)return;
 if(audio?.state==='running'&&!pitSource77){
  try{pitSource77=audio.createMediaElementSource(pitClip77);pitPan77=audio.createStereoPanner();pitLevel77=audio.createGain();pitSource77.connect(pitPan77).connect(pitLevel77).connect(audio.destination);}catch{}
 }
 const gain=.62*(1-d/13);
 if(pitLevel77){pitLevel77.gain.value=gain;const x=pit77.position.x-camera.position.x,z=pit77.position.z-camera.position.z;pitPan77.pan.value=T.MathUtils.clamp((x*Math.cos(yaw)-z*Math.sin(yaw))/7,-.85,.85);}
 else{pitClip77.volume=gain;}
 pitClip77.currentTime=0;pitClip77.play().catch(()=>{});
}
const matrixBench94={start:[-21.04,-54.12],end:[-21.04,-51.62]},matrixGoals94=[matrixBench94.start,[-15.6,-53.1],[-8.4,-53.5],[-5.0,-59.2],[-7.5,-68.0],[-10.6,-72.0],[-9.2,-64.7],[-16.7,-53.5]];let matrixGrid94=null,matrixRoute94=[],matrixGoal94=0,matrixLast94=0,matrixReplan94=0,matrixJump94=null,matrixRollAt94=-1e9,matrixRollNext94=0,matrixJumps94=0,matrixRolls94=0,matrixStep94=0;
function matrixClear94(x,z){const railx=-51+26*(12-z)/69;return x>-25.8&&x<-.65&&z>-74.0&&z<-50.0&&x>railx+3.8&&world77.walkable(x,z)&&Math.abs(floorAt(x,z))<.30&&![[0,0],[.12,0],[-.12,0],[0,.12],[0,-.12]].some(([dx,dz])=>collidesMap77(x+dx,z+dz));}
function matrixPlan94(p,goal){if(!matrixGrid94){const coords=[],ok=[],w=40,h=39,step=.62;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=-25.5+i*step,z=-73.8+j*step;coords.push([x,z]);ok.push(matrixClear94(x,z));}matrixGrid94={coords,ok,w,h};}
const {coords,ok,w,h}=matrixGrid94;let start=-1,d=Infinity;for(let i=0;i<ok.length;i++)if(ok[i]){const n=Math.hypot(p.x-coords[i][0],p.z-coords[i][1]);if(n<d){start=i;d=n;}}if(start<0)return [];
const back=new Int32Array(ok.length);back.fill(-1);back[start]=start;const q=[start];let best=start,bestD=1e9;for(let r=0;r<q.length;r++){let k=q[r],x=k%w,z=Math.floor(k/w),d=Math.hypot(coords[k][0]-goal[0],coords[k][1]-goal[1]);if(d<bestD){bestD=d;best=k;}for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const X=x+dx,Z=z+dz,i=Z*w+X;if(X<0||X>=w||Z<0||Z>=h||back[i]>=0||!ok[i]||(dx&&dz&&(!ok[z*w+X]||!ok[Z*w+x])))continue;back[i]=k;q.push(i);}}
const o=[];for(let i=best;i!==start;i=back[i])o.push(coords[i]);return o.reverse();}
function matrixParkour94(t,play=true){const a=matrix77,p=a.r.position;if(!a.r.visible||isChosen40(a)||brawl21?.n===a){matrixLast94=t;return;}if(activeCast77?.a===a){a.r.rotation.x=0;matrixLast94=t;return;}const dt=Math.min(.085,Math.max(0,matrixLast94?(t-matrixLast94)/1000:.016));matrixLast94=t;
if(matrixJump94){const u=T.MathUtils.clamp((t-matrixJump94.t)/960,0,1);p.set(T.MathUtils.lerp(matrixJump94.x,matrixBench94.end[0],u),.23+1.40*Math.sin(Math.PI*u),T.MathUtils.lerp(matrixJump94.z,matrixBench94.end[1],u));a.r.rotation.y=0;a.r.rotation.x=2*Math.PI*u;if(u>=1){matrixJump94=null;matrixRoute94=[];matrixGoal94=1;matrixJumps94++;a.r.rotation.x=0;}return;}
if(!matrixClear94(p.x,p.z)){const safe=[matrixBench94.start,[-20.8,-54.5],[-16.5,-53.4],[-8.4,-53.5]].find(q=>matrixClear94(...q));if(safe)p.set(safe[0],.21,safe[1]);else return;}
let goal=matrixGoals94[matrixGoal94];const d=Math.hypot(goal[0]-p.x,goal[1]-p.z);if(d<.58){if(matrixGoal94===0&&matrixClear94(...matrixBench94.end)){matrixJump94={t,x:p.x,z:p.z};if(play&&audio?.state==='running'&&p.distanceTo(camera.position)<9)soundBurst45(audio.currentTime+.006,670,.13,.06*amb62.value);return;}matrixGoal94=(matrixGoal94+1)%matrixGoals94.length;matrixRoute94=[];goal=matrixGoals94[matrixGoal94];}
if(!matrixRoute94.length&&t>=matrixReplan94){matrixRoute94=matrixPlan94(p,goal);matrixReplan94=t+420;if(!matrixRoute94.length){matrixGoal94=(matrixGoal94+1)%matrixGoals94.length;return;}}
while(matrixRoute94.length&&Math.hypot(p.x-matrixRoute94[0][0],p.z-matrixRoute94[0][1])<.14)matrixRoute94.shift();
if(!matrixRoute94.length){const d0=Math.hypot(p.x-goal[0],p.z-goal[1]);if(d0>.58&&d0<1.1&&matrixClear94(...goal))matrixRoute94=[goal];else return;}
const [x,z]=matrixRoute94[0],ang=Math.atan2(x-p.x,z-p.z),step=Math.min(5.5*dt,Math.hypot(x-p.x,z-p.z)),bodies=visitorAnchors92().filter(o=>o!==a.r&&o.visible&&Math.abs(o.position.y-p.y)<1&&Math.hypot(o.position.x-p.x,o.position.z-p.z)<3);bodies.push({position:camera.position});let moved=false;for(const shift of [0,.45,-.45,.85,-.85,1.3,-1.3]){const xx=p.x+Math.sin(ang+shift)*step,zz=p.z+Math.cos(ang+shift)*step;if(!matrixClear94(xx,zz)||bodies.some(o=>Math.hypot(o.position.x-xx,o.position.z-zz)<.72&&Math.hypot(o.position.x-xx,o.position.z-zz)<Math.hypot(o.position.x-p.x,o.position.z-p.z)-.002))continue;p.set(xx,.21,zz);a.r.rotation.y=ang+shift;matrixStep94+=step*5;poseWalk46(a,t,matrixStep94,5.5,true);moved=true;break;}
if(!moved){matrixRoute94=[];matrixReplan94=t+180;return;}
if(t>matrixRollNext94){matrixRollAt94=t;matrixRollNext94=t+5300;matrixRolls94++;}const roll=(t-matrixRollAt94)/680;if(roll>=0&&roll<1){a.r.rotation.x=2*Math.PI*roll;p.y=.21+.38*Math.sin(Math.PI*roll);}else a.r.rotation.x=0;
}
function tickCast77(t,play=true){
 if(!Number.isFinite(t))return;castTickLast77=t;
 const near=Math.min(Math.hypot(camera.position.x+17,camera.position.z+63),Math.hypot(camera.position.x-12,camera.position.z+39));
 if(activeCast77){
  const q=activeCast77;
  if(!game16||orbit||!menu16.hidden||!q.a.r.visible||!canHear55(q.a.r,4.0)){activeCast77=null;}
  else if(t>=q.next&&!busyV70(t)){
   if(q.i>=q.lines.length)activeCast77=null;
   else {const [who,line,seconds,pitch=1,then,actor=q.a]=q.lines[q.i++];then?.(q.play&&play,t);if(actor.r.visible&&!isChosen40(actor))scoped55(actor.r,()=>speakCast77(actor,who,line,t,seconds,q.play&&play,pitch));q.next=t+lineLen77(line,seconds)*1000+250;}
  }
 }
 if(near>57&&mode!=='overview')return;
 stationWalk92(t);
 for(const {a} of cast77){if(!a.r.visible)continue;const q=castClips77.get(a);a.mouth.scale.y=q&&t<q.until?.012+.022*Math.abs(Math.sin(t*.023)):.009;}
 matrixParkour94(t,play);
 guardPatrol80(t,play);
 const pitD=dist55(pit77);
 if(pitD<5.4&&game16&&!orbit&&menu16.hidden&&!activeCast77&&!busyV70(t)&&t-(pit77.userData.ambientAt??-20000)>24500){
  pit77.userData.ambientAt=t;if(play)playPit77();
 }
 const d=(t-kickDog77)/1000;if(kickDog77>0&&d>=0&&d<2.1){
  const u=Math.sin(Math.PI*Math.min(1,d/2.1)),gx=castGuard77.r.position.x,gz=castGuard77.r.position.z;pit77.position.set(-11.2+(gx+11.2)*u,.205+.2*u,-57.4+(gz+57.4)*u);pit77.rotation.y=Math.atan2(gx+11.2,gz+57.4);
  pitLeg77.forEach((g,i)=>g.rotation.x=Math.sin(t*.024+i*Math.PI)*.44);if(play&&pit77.userData.bark!==kickDog77){pit77.userData.bark=kickDog77;playPit77();}
 }else {pit77.position.set(-11.2,.205,-57.4);pitLeg77.forEach(g=>g.rotation.x=0);}
 const age=t/1000%43;
 if(tagger77.r.visible&&age>8&&age<20){
  const u=Math.min(1,(age-8)/4,(20-age)/3);moveCast77(tagger77,16.15+1.1*u,-39.90-1.32*u,t,2.38);
  spray77.visible=u>.86;if(u>.99){tagger77.r.rotation.y=Math.PI;tagger77.arms[0].rotation.x=-1.2+.22*Math.sin(t*.022);tagged77=true;}
 }else if(tagger77.r.visible){tagger77.r.position.set(16.15,.24,-39.90);tagger77.arms[0].rotation.x=-.24;spray77.visible=false;}
 tagMark77.visible=tagged77;
}


// V77: self-contained club scenes. Insert before choose('overview') in runtime.
const club77=(()=>{
 const P=(x,z,i=2,kind='street',h=0)=>person(x,z,floorAt(x,z),i,kind,h);
 const pos=(a)=>a.r.position;
 const aim=(a,p)=>{a.r.rotation.y=Math.atan2(p.x-pos(a).x,p.z-pos(a).z);};
 const staticBlock=(x,z,rx,rz)=>solids.push([x-rx,x+rx,z-rz,z+rz]);
 const feet=(a)=>{for(const l of a.legs){l.position.y=.79;l.rotation.set(0,0,0);}a.b.position.y=.79;a.b.rotation.set(0,0,0);};
 const close=(a,r)=>a?.r?.visible&&dist55(a.r)<r;
 const add=(a,n,h=2.1)=>{note51(a,n,h);if(!actors55.includes(a.r))actors55.push(a.r);return a;};
 function line(a,n,s,t,sec){
  if(!a?.r?.visible||busyV70(t)||!close(a,3.8))return false;
  scoped55(a.r,()=>sayNew92(n,s,t,sec,true,.96,n==='Zdena'?1.13:.98));
  return localUntil21>t;
 }
 // White stencil: show the final phrase exactly, no accompanying text.
 const mark77=document.createElement('canvas');mark77.width=1024;mark77.height=224;
 const ctx=mark77.getContext('2d');ctx.translate(512,112);ctx.rotate(-.015);
 ctx.font='900 83px system-ui';ctx.textBaseline='middle';ctx.textAlign='center';
 ctx.lineWidth=7;ctx.strokeStyle='#36302c';ctx.fillStyle='#f7e8d4';
 for(const [text,y] of [['Máš celý zbytek života',-51],['před sebou.',51]]){ctx.strokeText(text,0,y,992);ctx.fillText(text,0,y,992);}
 const wall77=new T.CanvasTexture(mark77);wall77.colorSpace=T.SRGBColorSpace;
 const letters=mesh(new T.PlaneGeometry(5.78,1.26),new T.MeshStandardMaterial({map:wall77,transparent:true,alphaTest:.16,side:T.DoubleSide,roughness:.92}),29.1,1.15,9.247,false);
 letters.userData.scene77='Timo';
 const timo=P(31.62,9.88,2,'street',Math.PI);timo.r.name='Timo';
 tint51(timo,0x151617,0x242324,0x171719);timo.hh.children[1].visible=false;
 ovalLocal(timo.hh,[.143,.161,.121],[0,.008,-.009],0x171719);
 ovalLocal(timo.hh,[.094,.027,.014],[0,.015,.108],0x8c6d55);
 for(const x of [-.035,.035])ovalLocal(timo.hh,[.014,.011,.016],[x,.015,.122],0x28272a);
 const q=document.createElement('canvas');q.width=q.height=128;const qc=q.getContext('2d');
 qc.font='bold 110px system-ui';qc.textAlign='center';qc.textBaseline='middle';qc.fillStyle='#f7eed6';qc.fillText('?',64,69);
 const qt=new T.CanvasTexture(q);qt.colorSpace=T.SRGBColorSpace;
 const symbol=new T.Mesh(new T.PlaneGeometry(.26,.32),new T.MeshBasicMaterial({map:qt,transparent:true,side:T.DoubleSide,alphaTest:.2}));timo.b.add(symbol);symbol.position.set(0,.29,-.13);symbol.rotation.y=Math.PI;
 const spray=limb(timo.arms[1],[.005,-.30,.174],[.005,-.20,.174],.03,0xa69b85);
 const nozzle=ovalLocal(timo.arms[1],[.02,.016,.02],[.005,-.193,.174],0xd4c444);
 timo.arms[1].rotation.x=-1.24; staticBlock(31.62,9.88,.18,.18);

 const chairs=[];
 for(const [i,x,z,yaw] of [[0,25.79,4.81,-.55],[1,24.84,5.55,-.84],[2,25.88,5.94,-.89]]){
  const g=new T.Group();scene.add(g);g.position.set(x,floorAt(x,z),z);g.rotation.y=yaw;g.name='Černé lehátko';
  for(const s of [-1,1]){
   const u=s*.24;limb(g,[u,.035,-.37],[u,.93,.12],.027,0xc0985d);limb(g,[u,.035,.43],[u,.49,-.51],.027,0xae7e4c);
  }
  for(const [y,z] of [[.93,.12],[.48,-.51],[.31,.26]])limb(g,[-.27,y,z],[.27,y,z],.024,0xc0985d);
  const cloth=new T.BufferGeometry();
  cloth.setAttribute('position',new T.Float32BufferAttribute([-.22,.92,.114,.22,.92,.114,-.22,.42,-.24,.22,.42,-.24,-.22,.48,-.5,.22,.48,-.5],3));
  cloth.setIndex([0,2,1,1,2,3,2,4,3,3,4,5]);cloth.computeVertexNormals();
  const c=new T.Mesh(cloth,new T.MeshStandardMaterial({color:0x151718,side:T.DoubleSide,roughness:1}));g.add(c);c.receiveShadow=true;
  const gpos=g.localToWorld(new T.Vector3(0,0,-.17));
  staticBlock(x,z,.29,.26);chairs.push(g);
  if(i===1){
   const a=P(gpos.x,gpos.z,1,'street',yaw+Math.PI);a.r.name='Hostka na lehátku';
   a.b.position.y=.46;a.b.rotation.x=.37;for(const l of a.legs)l.visible=false;
   for(const s of [-1,1]){limb(a.r,[s*.085,.455,0],[s*.12,.37,.31],.072,0x42353f);limb(a.r,[s*.12,.37,.31],[s*.13,.09,.46],.048,0x5b4b55);ovalLocal(a.r,[.067,.048,.12],[s*.13,.053,.51],0x28252c);}
  }
 }
 // Ramp origin & screen-print roles already exist in V76. Let the existing
 // narrators, labels, recorded voices and hotspot retain ownership.
 const zWall=-18.24;
 box(10.73,1.09,zWall,9.1,2.18,.40,0x89857e,true);
 box(10.73,2.24,zWall-.07,9.36,.16,.66,0x999389);
 const bank=mesh(new T.PlaneGeometry(9.4,5.5),new T.MeshStandardMaterial({color:0x6a5845,roughness:1,side:T.DoubleSide}),10.73,3.38,-20.56,false);
 bank.rotation.x=-1.15;
 for(const [x,z,i] of [[7.35,-20.1,0],[10.78,-21,1],[14.12,-20.65,2]]){
  const y=2.75+i*.19; tube([x,y,z],[x+.09,y+2.55,z-.27],.15,0x574332);
  for(let n=0;n<3;n++)mesh(new T.IcosahedronGeometry(.86+.22*n,1),[0x475a3d,0x546a45,0x627046][n],x+(n-1)*.52,y+2.5+n*.13,z-.13,false).scale.set(1.0,1.23,.83);
 }
 for(let i=0;i<8;i++){
  const x=6.75+i*1.03,z=zWall+.21;const away=.22+((i*3)%7)*.09;
  tube([x-.31,2.36,z-.23],[x,1.36,z+away],.093,0x4f3d2e);
  tube([x,1.39,z+away],[x+.31,.52,z+away+.24],.074,0x58432f);
  tube([x+.31,.54,z+away+.24],[x+.59,.04,z+away+.63],.049,0x60452f);
 }
 const zd=add(P(11.32,-16.2,3,'street',-.30),'Bába pod kořenem',1.20);tint51(zd,0x9c4565,0xba8d73,0x2d303a);
 zd.hh.children[1].visible=false;ovalLocal(zd.hh,[.129,.085,.108],[0,.071,-.016],0x6a5a54);
 for(const x of [-.06,.06])plank(zd.hh,[.075,.046,.023],[x,.012,.116],0x322c31);
 plank(zd.hh,[.038,.009,.018],[0,.016,.128],0x33262b);
 plank(zd.b,[.125,.21,.035],[0,.24,.141],0x9a9f85);
 zd.r.rotation.z=-Math.PI*.48;zd.r.position.y=.19;zd.hh.rotation.x=.11;
 tube([10.5,2.20,-18.34],[11.68,.74,-16.52],.22,0x49382d);
 tube([11.68,.74,-16.52],[12.10,.51,-15.99],.188,0x56402d);
 tube([12.1,.51,-15.99],[12.74,.07,-16.02],.103,0x604634);
 const seeker=add(P(13.46,-15.42,5),'Pán s táckem');tint51(seeker,0x71816c,0xc59b79,0x34363e);
 const tray= new T.Group();seeker.arms[0].add(tray);tray.position.set(0,-.302,.18);
 plank(tray,[.22,.02,.22],[0,.015,0],0xb8ab78);const food=ovalLocal(tray,[.076,.042,.042],[0,.056,0],0x9c5539);
 const dropped=ovalLocal(scene,[.076,.042,.042],[0,0,0],0x9c5539);dropped.visible=false;seeker.arms[0].rotation.x=-1.06;
 staticBlock(11.85,-16.28,.6,.35);staticBlock(13.46,-15.42,.20,.20);

 const johnHome={x:ramp.x+ramp.w/2-.28,z:ramp.z-.50};
 const johnLip={x:johnHome.x,z:ramp.z-ramp.d/2+.18};
 const johnLand={x:johnHome.x-.47,z:ramp.z-ramp.d/2-1.65};
 const john=add(P(johnHome.x,johnHome.z,1),'Johnny Knoxville');
 johnHome.y=rampY(johnHome.x-ramp.x);johnLip.y=johnHome.y;johnLand.y=floorAt(johnLand.x,johnLand.z);pos(john).y=johnHome.y;
 tint51(john,0x181818,0xc49679,0x333139);
 ovalLocal(john.b,[.066,.072,.016],[0,.33,.127],0xc6beb1);
 for(const x of [-.025,.025])ovalLocal(john.b,[.017,.02,.01],[x,.34,.141],0x28282a);
 plank(john.b,[.067,.037,.014],[0,.282,.132],0xc6beb1);
 const skateJ=deck36(john.arms[1],0x674139,.88);skateJ.position.set(0,-.30,.21);skateJ.rotation.set(.28,0,.24);
 const flecks=Array.from({length:16},(_,i)=>{const a=ovalLocal(scene,[.030,.029,.026],[0,0,0],i%2?0xa51b26:0x831e22);a.visible=false;return a;});
 const johnPool=new T.Group();scene.add(johnPool);johnPool.name='Johnny · komiksová skvrna po pádu';
 johnPool.position.set(johnLand.x,johnLand.y+.065,johnLand.z-.60);
 for(let i=0;i<11;i++){const a=i*2.39,r=i===0?0:.18+(i%5)*.09;ovalLocal(johnPool,[i===0?.34:.12+(i%3)*.06,.008,i===0?.43:.11+(i%3)*.037],[Math.cos(a)*r,0,Math.sin(a)*r],i%3===0?0x7d1e26:0x70222a).castShadow=false;}
 const shout81=new Audio('johnny-jackass-v776.mp3');shout81.preload='auto';
 const faceNorth81=Math.PI;
 const johnDist=()=>Math.min(Math.hypot(johnHome.x-camera.position.x,johnHome.z-camera.position.z),Math.hypot(johnLand.x-camera.position.x,johnLand.z-camera.position.z));
 let johnEvents81=0;
 function resetJohn(){john.r.rotation.set(0,faceNorth81,0);pos(john).set(johnHome.x,johnHome.y,johnHome.z);feet(john);john.arms[1].rotation.set(-.26,0,0);john.arms[0].rotation.set(-.21,0,0);john.mouth.scale.y=.009;skateJ.visible=true;johnPool.visible=false;for(const a of flecks)a.visible=false;}
 function johnFx81(which){
   if(audio?.state!=='running')return;
   const at=audio.currentTime+.015,land=which===2;
   soundBurst45(at,land?133:530,land?.21:.12,land?.23:.17,0);
   soundBurst45(at+.016,land?360:1270,.11,land?.12:.087,0);
 }
 function animateJohn81(t,play=true){
   const e=(t-johnAt)/1000;if(e<0)return;
   const flyStart=3.54,flyEnd=4.64,downEnd=7.22;
   john.r.rotation.y=faceNorth81;
   if(e<flyStart){
    const smack=Math.max(0,1-Math.abs(e-.43)*5.5,1-Math.abs(e-1.20)*5.5);
    john.arms[1].rotation.set(-.32-2.27*smack,-.21*smack,.27*smack);
    john.b.rotation.x=.066*Math.sin(e*11);john.mouth.scale.y=.012+.019*Math.abs(Math.sin(e*15));
    const u=T.MathUtils.smoothstep(e,2.52,flyStart);pos(john).z=T.MathUtils.lerp(johnHome.z,johnLip.z,u);
    pos(john).y=johnHome.y+.088*Math.sin(u*Math.PI);
   }else if(e<flyEnd){
    const u=(e-flyStart)/(flyEnd-flyStart);
    pos(john).set(T.MathUtils.lerp(johnLip.x,johnLand.x,u),T.MathUtils.lerp(johnLip.y,johnLand.y+.17,u)+.56*Math.sin(Math.PI*u),T.MathUtils.lerp(johnLip.z,johnLand.z,u));
    john.r.rotation.x=-1.52*u;john.arms[0].rotation.x=-1.6;john.mouth.scale.y=.041;
   }else if(e<downEnd){
    pos(john).set(johnLand.x,johnLand.y+.16,johnLand.z);john.r.rotation.x=-Math.PI*.48;john.mouth.scale.y=.015;johnPool.visible=true;
    johnPool.scale.setScalar(Math.min(1,.50+1.25*(e-flyEnd)));
   }else if(e<8.10){
    const u=T.MathUtils.smoothstep(e,downEnd,8.10);john.r.rotation.x=-Math.PI*.48*(1-u);pos(john).y=johnLand.y+.16*(1-u);
   }else if(e<10.25){
    const u=(e-8.10)/2.15;johnPool.visible=u<.37;
    pos(john).set(T.MathUtils.lerp(johnLand.x,johnHome.x,u),T.MathUtils.lerp(johnLand.y,johnHome.y,u),T.MathUtils.lerp(johnLand.z,johnHome.z,u));
    john.r.rotation.set(0,0,0);poseWalk46(john,t,e*11,2.1,true);
   }else{johnAt=0;resetJohn();return;}
   for(const [i,at] of [.43,1.20,flyEnd].entries())if(e>=at&&!(johnEvents81&(1<<i))){johnEvents81|=1<<i;if(play&&e-at<.22)johnFx81(i);}
   if(e>=flyStart&&!(johnEvents81&8)){
    johnEvents81|=8;
    if(e<flyStart+.4){
     if(!busyV70(t))scoped55(null,()=>sayCZ77('Johnny Knoxville','Jackass!',t,1.08,play));
     else if(play){shout81.currentTime=0;shout81.volume=.68;shout81.play().catch(()=>{});}
    }
   }
   for(const [i,a] of flecks.entries()){
    const origin=i<4?.41:i<8?1.18:flyEnd,age=(e-origin)/.50;
    a.visible=age>=0&&age<1;
    if(a.visible){const hi=i<8?johnHome.y+1.46:johnLand.y+.15;
     a.position.set(pos(john).x+Math.cos(i*2.4)*age*.66,hi+Math.sin(age*Math.PI)*(.31+.09*(i%3)),pos(john).z+Math.sin(i*2.4)*age*.67);}
   }
 }
 function triggerJohn81(t,play=true){
   if(johnAt||!john.r.visible||johnDist()>5.7||t<nextJ)return false;
   resetJohn();johnAt=t;johnEvents81=0;nextJ=t+19900;
   if(!busyV70(t))scoped55(null,()=>sayCZ77('Johnny Knoxville','Já jsem Johnny Knoxville a tohle je…',t,3.10,play));
   return true;
 }
 resetJohn();
 const agit=add(P(10.4,4.53,7),'Nácek dezolát');
 tint51(agit,0x292a2b,0xc69478,0x4a4b39);agit.hh.children[1].visible=false;
 const guest1=add(P(9.08,4.74,2,'skate'),'Skejťák');
 aim(guest1,pos(agit));
 staticBlock(pos(agit).x,pos(agit).z,.16,.16);

 const peta=add(P(-4.4,1.78,6),'Peťa Chert',2.52);tint51(peta,0x222629,0xc2957d,0x292e31);
 peta.r.scale.set(1.12,1.43,1.03);peta.hh.children[1].material=mat(0x443934);
 peta.hh.children[1].scale.set(.127,.058,.103);
 ovalLocal(peta.hh,[.08,.04,.019],[0,-.08,.09],0x795e53);
 for(const a of peta.arms)ovalLocal(a,[.058,.047,.049],[0,-.301,.178],0xc2957d);
 const route=[[-6.1,1.8],[-4.3,1.78],[-2.8,2.56],[-1.85,3.75],[-4.45,3.25]];
 let routeI=0,phaseP=0,pauseP=0,petaNext=0,nextRodent=0,nextZ=0,nextA=0,nextJ=0,sean=null,johnAt=0;
 const rodentSeen=new WeakMap();
 function tick(t,dt){
  if(Math.hypot(pos(timo).x-camera.position.x,pos(timo).z-camera.position.z)<20){
   const u=(t*.001)%6;timo.arms[1].rotation.x=-1.20-.16*Math.sin(u*2.7);timo.arms[1].rotation.z=.13+.33*Math.sin(u*.87);
  }
  agit.hh.rotation.y=.07*Math.sin(t*.016);agit.b.rotation.z=.021*Math.sin(t*.015);agit.mouth.scale.y=.011+.004*Math.sin(t*.064);
  if(!game16||orbit||!menu16.hidden){sean=null;if(johnAt){johnAt=0;resetJohn();}return;}
  if(johnAt)animateJohn81(t);else if(!sean)triggerJohn81(t);
  const pp=pos(peta);
  if(t>pauseP&&brawl21?.n!==peta)runPeta94(peta,pp,t,dt);
  if(sean){
   const {a,steps}=sean;
   if(!close(a,3.75)||t>sean.expire){sean=null;return;}
   if(t>=sean.next&&!busyV70(t)){
    const step=steps[sean.i];
    if(!step){sean=null;return;}
    if(line(step.a,step.n,step.text,t,step.sec)){sean.next=t+(step.sec+.35)*1000;sean.i++;step.cb?.(t);}
   }
   return;
  }
  if(close(zd,2.6)&&t>=nextZ&&!busyV70(t)){
   nextZ=t+39000;dropped.visible=false;food.visible=true;
   sean={a:zd,next:t,expire:t+25000,i:0,steps:[
    {a:zd,n:'Zdena',text:'Vidím vojáky z druhé světové války. Moje teplá moč mě zahřeje, abych přežila.',sec:6.3},
    {a:seeker,n:'Pán s táckem',text:'Zdeno! Zdeno!',sec:2.0,cb:()=>aim(seeker,{x:10.1,z:-15.3})},
    {a:seeker,n:'Pán s táckem',text:'Sakra, špekáček!',sec:2.25,cb:()=>{food.visible=false;dropped.visible=true;dropped.position.set(13.13,.06,-15.42);}}
   ]};return;
  }
  if(close(agit,2.08)&&t>=nextA&&!busyV70(t)){
   nextA=t+55000;aim(agit,camera.position);
   sean={a:agit,next:t,expire:t+28000,i:0,steps:[
    {a:agit,n:'Nácek dezolát',text:'Hele, ta Dráha je super. Hlavně ať sem nechodí cigoši, protože oni berou jenom dávky a kradou peníze nám daňovým poplatníkům. Já sice daně neplatím, ale mohl bych.',sec:12.0},
    {a:guest1,n:'Skejťák',text:'Zařvi so toy! Držku mu rozbij, s takovým náckem nesmíš se srát!',sec:5.0,cb:()=>{fightStart94=localUntil21+350;}}
   ]};return;
  }
  if(close(peta,1.56)&&t>=petaNext&&!busyV70(t)&&brawl21?.n!==peta){
   petaNext=t+23000;pauseP=t+2600;aim(peta,camera.position);feet(peta);
   line(peta,'Peťa Chert','Jestli chceš, někoho pro tebe zbiju.',t,2.5);return;
  }
  if(t>=nextRodent&&!busyV70(t))for(const a of critters45){
    if(!a.g.visible||rodentSeen.get(a.g)>t||Math.hypot(a.g.position.x-camera.position.x,a.g.position.z-camera.position.z)>4)continue;
    const witness=[celka34,...bartenders32].find(b=>close(b,3.7)&&Math.hypot(pos(b).x-a.g.position.x,pos(b).z-a.g.position.z)<2.05);
    if(witness&&line(witness,'Hostka',a.rat?'Jé, krysa!':'Jé, myš!',t,1.35)){nextRodent=t+6500;rodentSeen.set(a.g,t+8000);break;}
  }
 }
 function distancePlayer77(p){return Math.hypot(p.x-camera.position.x,p.z-camera.position.z);}
 return {timo,chairs,zd,seeker,john,johnHome,johnLand,johnPool,animateJohn81,triggerJohn81,johnClock81:()=>johnAt,johnShouted81:()=>!!(johnEvents81&8),agit,guest1,peta,tick};
})();


// Pomalovaný jezdec mezi Dráhou a hlavákem. Jedna krátká průjezdová smyčka mimo chodník.
const rider77=(()=>{
 const group=new T.Group();group.name='Kůň a jezdec z Plzně';scene.add(group);
 const col=0x774229, mane=0x3f3026,skin=0xc58b65;
 ovalLocal(group,[.33,.42,.90],[0,.91,0],col);
 limb(group,[0,.99,.47],[0,1.52,.83],.21,col);
 ovalLocal(group,[.15,.20,.29],[0,1.57,.96],col);
 ovalLocal(group,[.13,.14,.15],[0,1.46,1.15],0x725046);
 for(const side of [-1,1]){
  ovalLocal(group,[.04,.105,.047],[side*.088,1.76,.94],col).rotation.z=side*.19;
  ovalLocal(group,[.021,.020,.023],[side*.135,1.60,1.01],0x302525);
 }
 for(let i=0;i<8;i++)ovalLocal(group,[.085,.15,.082],[0,1.11+i*.079,.44+i*.035],mane);
 const tail=limb(group,[0,1.11,-.74],[0,.65,-1.19],.06,mane);
 const legs=[];for(const x of [-.22,.22])for(const z of [-.55,.55]){
  const l=new T.Group();group.add(l);l.position.set(x,.86,z);
  limb(l,[0,0,0],[0,-.43,.10],.088,col);limb(l,[0,-.42,.10],[0,-.79,0],.06,col);ovalLocal(l,[.078,.063,.105],[0,-.79,.02],0x282021);legs.push(l);
 }
 const body=new T.Group();group.add(body);body.position.y=1.27;
 ovalLocal(body,[.31,.45,.255],[0,.32,0],skin);
 ovalLocal(body,[.34,.265,.27],[0,.19,.075],skin);
 const head=ovalLocal(body,[.151,.16,.135],[0,.80,.045],skin);
 ovalLocal(body,[.149,.058,.129],[0,.916,.023],0x675247);
 for(const side of [-1,1]){
  ovalLocal(body,[.020,.017,.013],[side*.052,.816,.169],0xf1dfd1);
  ovalLocal(body,[.009,.012,.008],[side*.052,.815,.18],0x27221f);
  ovalLocal(body,[.059,.018,.024],[side*.047,.751,.173],0x57392e).rotation.z=-side*.115;
  limb(body,[side*.26,.48,.0],[side*.35,.27,.25],.087,skin);
  limb(body,[side*.35,.27,.25],[side*.22,.30,.43],.065,skin);
  limb(body,[side*.15,.105,0],[side*.31,-.15,.08],.12,skin);
  limb(body,[side*.31,-.15,.08],[side*.29,-.39,.25],.087,skin);
 }
 // Malůvky pokrývají i intimní partie jako výtvarná součást kostýmu.
 const paint=document.createElement('canvas');paint.width=512;paint.height=384;const p=paint.getContext('2d');
 p.fillStyle='#ff789e';p.beginPath();p.ellipse(145,164,92,70,0,0,Math.PI*2);p.fill();
 for(const x of [80,207]){p.beginPath();p.moveTo(x,119);p.lineTo(x-25,46);p.lineTo(x+47,108);p.fill();}
 p.fillStyle='#e65c86';p.beginPath();p.ellipse(145,188,47,24,0,0,Math.PI*2);p.fill();
 p.fillStyle='#552839';for(const x of [120,168]){p.beginPath();p.arc(x,140,8,0,Math.PI*2);p.fill();}
 p.strokeStyle='#5e245d';p.lineWidth=15;p.lineCap='round';p.beginPath();p.moveTo(361,75);p.lineTo(287,236);p.lineTo(447,236);p.closePath();p.stroke();p.beginPath();p.moveTo(366,144);p.lineTo(370,263);p.stroke();
 const tex=new T.CanvasTexture(paint);tex.colorSpace=T.SRGBColorSpace;
 const drawing=new T.Mesh(new T.PlaneGeometry(.58,.46),new T.MeshStandardMaterial({map:tex,transparent:true,side:T.DoubleSide,depthWrite:false,alphaTest:.14}));drawing.position.set(0,.27,.331);body.add(drawing);
 ovalLocal(body,[.28,.071,.21],[0,.052,.11],0x9958a2);
 let hoof=-10000,lastSay=-60000,runSeen=-1,soundSeed=0;
 function step(t,d){
  if(typeof audio==='undefined'||!audio||audio.state!=='running'||d>19)return;
  const g=(1-d/20)*.25;for(const [at,f,vol] of [[.013,620,g],[.081,920,g*.81]])soundBurst45(audio.currentTime+at,f,.075,vol,0);
 }
 function tick(t){
  const cycle=Math.floor((t+12000)/51000),u=((t+12000)%51000)/1000,run=u<16,dz=-8-u*3.4;
  group.visible=run;
  if(!run)return;
  const w=t*.010;group.position.set(-29.1+.44*Math.sin(w*.26),.035+.031*Math.abs(Math.sin(w)),dz);group.rotation.y=Math.PI;
  body.rotation.z=.12*Math.sin(w*.36);head.rotation.z=.07*Math.cos(w*.41);
  for(const [i,l] of legs.entries())l.rotation.x=.52*Math.sin(w+(i===0||i===3?0:Math.PI));
  tail.rotation.z=.3*Math.sin(w*.48);
  const d=dist55(group);
  if(d<18&&t-hoof>385){hoof=t;step(t,d);}
  if(runSeen!==cycle&&d<6.45&&game16&&!orbit&&menu16.hidden&&!busyV70(t)&&t-lastSay>11000){
   runSeen=cycle;lastSay=t;
   if(audio?.state==='running'){for(const [delay,f] of [[0,430],[.12,680],[.25,490],[.41,370]])soundBurst45(audio.currentTime+delay+.018,f,.18,.07,0);}
   scoped55(group,()=>sayCZ77('Jezdec z Plzně','Ty jo, to byla kalba. A to jsem začal v Plzni včera. Kde to jsem?',t,5.25,true,.99,.90));
  }
 }
 return {group,tick};
})();


const opia78=person(25.72,-14.20,.34,4,'street',.015);
opia78.r.name='DJ Opia';
tint51(opia78,0x1d1c1e,0xc0967a,0x353439);
opia78.hh.children[1].visible=false;
ovalLocal(opia78.hh,[.123,.059,.106],[0,.089,-.025],0x665144);
for(let i=0;i<8;i++){
 const x=(i-3.5)*.021,y=.129+.020*Math.sin(i*.68);
 const h=ovalLocal(opia78.hh,[.019,.038,.045],[x,y,-.021+.012*Math.sin(i*1.6)],[0x675147,0x765d4c,0x846b58][i%3]);h.rotation.z=(i-3)*-.095;
}
ovalLocal(opia78.hh,[.078,.031,.023],[0,-.093,.079],0x775c50);
for(const k of [-1,1]) ovalLocal(opia78.hh,[.028,.051,.030],[k*.074,-.068,.068],0x775f50);
const opiaInk78=document.createElement('canvas');opiaInk78.width=128;opiaInk78.height=128;
const opiaCtx78=opiaInk78.getContext('2d');opiaCtx78.strokeStyle='#e7e4dc';opiaCtx78.lineWidth=4;opiaCtx78.lineCap='round';
opiaCtx78.beginPath();opiaCtx78.arc(68,30,17,0,Math.PI*2);opiaCtx78.moveTo(53,26);opiaCtx78.quadraticCurveTo(68,18,81,27);opiaCtx78.moveTo(54,48);opiaCtx78.lineTo(80,48);opiaCtx78.lineTo(90,78);opiaCtx78.lineTo(76,84);opiaCtx78.lineTo(79,106);opiaCtx78.lineTo(65,105);opiaCtx78.lineTo(66,78);opiaCtx78.lineTo(58,78);opiaCtx78.lineTo(51,106);opiaCtx78.lineTo(38,105);opiaCtx78.lineTo(47,76);opiaCtx78.lineTo(40,71);opiaCtx78.closePath();opiaCtx78.stroke();
opiaCtx78.beginPath();opiaCtx78.ellipse(62,115,41,5,.06,0,Math.PI*2);opiaCtx78.stroke();
const opiaTex78=new T.CanvasTexture(opiaInk78);opiaTex78.colorSpace=T.SRGBColorSpace;
const opiaLogo78=new T.Mesh(new T.PlaneGeometry(.225,.247),new T.MeshStandardMaterial({map:opiaTex78,transparent:true,alphaTest:.22,roughness:.88}));
opiaLogo78.position.set(-.008,.302,.129);opia78.b.add(opiaLogo78);
labelCast77(opia78,'DJ Opia · Naše věc',2.10);
addVisitor41('DJ Opia','Naše věc · gramofony',opia78,null);
const opiaCard78=cards16.lastElementChild;opiaCard78.type='button';opiaCard78.querySelector('br')?.remove();opiaCard78.querySelector('small')?.remove();
actors55.push(opia78.r);
let opiaCue78=-20000;
const opiaScratch78=new Audio('rubenz-scratch-v71.mp3');opiaScratch78.preload='none';
function opiaTick78(t){
 if(!opia78.r.visible||isChosen40(opia78))return;
 const f=Math.sin(t*.013),q=Math.sin(t*.007);
 opia78.b.rotation.x=.066+.035*q;opia78.hh.rotation.x=.11+.06*f;
 opia78.arms[0].rotation.set(-1.18+.16*f,.04,-.15);
 opia78.arms[1].rotation.set(-1.32-.17*f,-.10,.14);
 const d=dist55(opia78.r);
 if(game16&&!orbit&&music&&d<3.1&&t-opiaCue78>11600&&!voicePriority59(t)){
  opiaCue78=t;opiaScratch78.currentTime=0;opiaScratch78.volume=.20*(1-d/3.5);opiaScratch78.play().catch(()=>{});
 }
}

const timoLine78='Ty jo, hele, to je Timo. Kdo to asi je?';
let timoSeen78=false,timoSpokeAt78=-30000;
function timoMeet78(t){
 const a=club77.timo,p=camera.position,q=a.r.position;
 if(!game16||orbit||!menu16.hidden||!a.r.visible)return;
 const x=q.x-p.x,z=q.z-p.z,d=Math.hypot(x,z);
 if(d>9.2)timoSeen78=false;
 if(timoSeen78||t-timoSpokeAt78<17000||d<.60||d>4.5||p.z<9.46||busyV70(t))return;
 if((-Math.sin(yaw)*x-Math.cos(yaw)*z)/d<.65)return;
 sayCZ77('Ty',timoLine78,t,3.8,true,.98,.98);
 if(localUntil21<=t||talk21.querySelector('span').textContent!==timoLine78)return;
 timoSeen78=true;timoSpokeAt78=t;timoEnd78=Math.max(localUntil21,t+3600);
 timoAudio78=dubClip77.get(timoLine78)??null;
}

function comicHit78(t,kick=false,strength=1){
 if(!audio||audio.state!=='running')return;
 const at=audio.currentTime+.008,v=T.MathUtils.clamp(strength,.25,1.3);
 tone(kick?124:196,kick?48:78,kick?.15:.10,at,.23*v,'triangle');
 soundBurst45(at+.005,kick?570:1240,kick?.095:.065,.19*v,0);
 soundBurst45(at+.040,kick?2000:2550,kick?.085:.045,.073*v,kick?.13:-.11);
 if(kick)tone(205,83,.065,at+.067,.052*v,'sine');
}
const gauny78=pavementCrew[2];
if(gauny78){
 gauny78.r.name='Zdeněk „Gauny“ Pernica · herní parodie';
 gauny78.hh.children[1].visible=false;
 gauny78.r.scale.x*=1.085;
 ovalLocal(gauny78.hh,[.083,.022,.021],[0,-.099,.080],0x775f55);
 for(const side of [-1,1]){
  const arm=gauny78.arms[side<0?0:1];
  for(let i=0;i<4;i++){const ink=ovalLocal(arm,[.021+.003*i,.034,.010],[side*.014,-.193-.021*i,.112+.015*i],i%2?0x514b46:0x69625b);ink.rotation.z=side*.53;}
 }
 labelCast77(gauny78,'Zdeněk „Gauny“ Pernica · herní parodie',1.97);
}
if(pavementCrew.length)labelCast77(pavementCrew[0],'Slušní lidé · herní parodie',2.52);

let namedReserve78=0,zavisLast78=-30000,zavisSeen78=false;
function priorityCandidate78(t){
 if(!game16||orbit||!menu16.hidden||firstWC42()||act21||brawl21||crewScene63||drink27||rScene28)return null;
 const x=camera.position.x,z=camera.position.z;
 const zd=dist55(zav51.r),dd=dist55(dispatch41.r),tt=dist55(club77.timo.r);
 if(zd>6.2)zavisSeen78=false;
 if(dd>5.85)dispatchNear41=false;
 if(tt>9.2)timoSeen78=false;
 const q=club77.timo.r.position,dx=q.x-x,dz=q.z-z;
 const picks=[];
 if(zav51.r.visible&&!isChosen40(zav51)&&!zavisSeen78&&t-zavisLast78>18500&&zd<3.6&&canHear55(zav51.r,3.8))picks.push([zd,'zavis',zav51.r]);
 if(dispatch41.r.visible&&!isChosen40(dispatch41)&&!dispatchNear41&&t-dispatchSince41>17000&&dd<4.2&&canHear55(dispatch41.r,4.2))picks.push([dd,'dispatch',dispatch41.r]);
 if(club77.timo.r.visible&&!timoSeen78&&t-timoSpokeAt78>17000&&tt>.60&&tt<4.5&&z>=9.46&&(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/tt>.65)picks.push([tt,'timo',club77.timo.r]);
 return picks.sort((a,b)=>a[0]-b[0])[0]??null;
}
function priorityTalk78(t){
 if(busyV70(t)||t<namedReserve78)return;
 const q=priorityCandidate78(t);if(!q)return;
 if(q[1]==='timo'){timoMeet78(t);return;}
 if(q[1]==='dispatch'){if(triggerDispatch41(t))namedReserve78=t+1900;return;}
 if(!scoped55(zav51.r,()=>playZav51(t)))return;
 zavisSeen78=true;zavisLast78=t;
}
const stepProps77=[{x:-23.9,z:-2.50,rx:.24,rz:.24,top:.43},{x:-22.98,z:-2.51,rx:.19,rz:.19,top:.34}];
for(const q of stepProps77){
 const post=mesh(new T.CylinderGeometry(q.rx,q.rx,q.top,10),0xa49981,q.x,q.top/2,q.z);post.name='Nízký patník';post.receiveShadow=true;
 mesh(new T.CylinderGeometry(q.rx*.98,q.rx*.98,.045,10),0x6e6755,q.x,q.top-.065,q.z,false);
}
addMap51('Hlavák · přednádraží','hlavak77');addMap51('Pětka · nástupiště','petka77');
indexSolids77();
choose('overview');look.set(-31,5,-21);radius=137;theta=.32;phi=1.00;cameraView();
// Keep the already rendered frame behind the chooser. No world tick while the chooser covers it.
let menuWasOpen77=!menu16.hidden;
// v77.4: Esto rides his board; the two brothers share one selectable root.
const breda79=trio36[1].a, pairGap79=.58;
const andre79=person(0,0,0,4,'street');
andre79.r.name='Andre';breda79.r.name='Andre a Brada';breda79.r.add(andre79.r);
andre79.r.position.set(pairGap79,0,0);andre79.r.rotation.set(0,0,0);
breda79.r.scale.set(.98,1.82,.98);
const skinAndre79=0xc28b6c,yellow79=0xf6d52c;
tint51(andre79,skinAndre79,skinAndre79,skinAndre79);
andre79.hh.children[1].visible=false;
ovalLocal(andre79.hh,[.111,.026,.097],[0,.126,-.018],0x5b4b42);
for(const d of [-1,1]){
 ovalLocal(andre79.hh,[.019,.034,.023],[d*.122,-.005,0],skinAndre79);
 ovalLocal(breda79.hh,[.019,.034,.023],[d*.122,-.005,0],trio36Spec[1].skin);
 for(let i=0;i<5;i++){
  const arc=j=>[d*(.008+j*.018),-.045-.012*Math.sin(j*.83)+.013*Math.max(0,j-2),.121+Math.sin(j*.64)*.016];
  limb(andre79.hh,arc(i),arc(i+1),.012,0x2d1f1b);
 }
 for(const z of [-1,1]){
  const strap=limb(andre79.b,[d*.147,.489,z*.039],[d*.106,.29,z*.130],.020,yellow79);strap.name='Andre · žluté ramínko';
  limb(andre79.b,[d*.106,.29,z*.130],[d*.038,.03,z*.116],.018,yellow79);
 }
}
for(const l of andre79.legs)l.children[2].material=mat(skinAndre79);
const suit79=ovalLocal(andre79.b,[.151,.115,.126],[0,.027,.014],yellow79);suit79.name='Andre · žluté plavky';
ovalLocal(breda79.hh,[.118,.038,.100],[0,.123,-.019],0x342c28);
capSmile79(breda79);
function capSmile79(a){a.mouth.scale.x=.032;for(const d of [-1,1])limb(a.hh,[d*.018,-.054,.116],[d*.043,-.043,.112],.006,0x653d36);}
const skateRider79=deck36(esto66.r,0x9e454f,1);
skateRider79.name='Esto · skejt pod nohama';skateRider79.position.y=.019;skateRider79.visible=false;
const estoCup79=trio36[2].prop;
estoCup79.visible=false;
const bradaText79="My jsme Kubča a Oník a máme rádi sebe i ostatní kluky.";
function brosVoice79(t,play=true){
 if(!game16||orbit||!menu16.hidden||isChosen40(breda79)||busyV70(t))return false;
 return oneCast77(breda79,t,play,'Brada',bradaText79,5.55,.9);
}
namedVoices62.push([breda79,brosVoice79]);namedRoots62.push(breda79.r);
function pairPose79(a,b,t,phase,speed){
 const k=Math.min(1,speed/3.6),g=Math.sin(phase),u=Math.abs(Math.sin(phase*2));
 for(const [i,n] of [a,b].entries()){
  n.b.position.y=.79+.012*u*k;n.b.rotation.set(0,0,0);
  n.hh.rotation.z=.025*Math.sin(t*.004+i*.6);
  for(const [j,l] of n.legs.entries()){
   l.rotation.set((j?1:-1)*g*.54*k*(i?-1:1),0,0);
   l.position.y=.79+(j?1:-1)*g*.017*k;
  }
  const link=n.arms[i?0:1],free=n.arms[i?1:0];
  link.rotation.set(-.23-.04*g*k,0,i?-.40:.40);
  free.rotation.set(-.21+(i?-1:1)*.52*g*k,0,0);
 }
 b.r.position.set(pairGap79,0,0);
}
function pairPoint79(x,z,rot){
 return [x+Math.cos(rot)*pairGap79*.98,z-Math.sin(rot)*pairGap79*.98];
}
function pairRoom79(x,z,rot){
 const [a,b]=pairPoint79(x,z,rot);
 return !collidesMap77(a,b)&&Math.abs(lowGround77(a,b)-lowGround77(x,z))<.23;
}
function tickPlayerStyle79(t){
 const a=player16;if(!a||!game16||orbit)return;
 if(a.pair79&&a.r.visible&&!brawl21){
  if(pairRoom79(a.r.position.x,a.r.position.z,a.r.rotation.y))a.pairRot79=a.r.rotation.y;
  else if(Number.isFinite(a.pairRot79))a.r.rotation.y=a.pairRot79;
  pairPose79(a,a.pair79,t,gait46.phase,gait46.speed);
 }
 if(!a.skate79)return;
 const free=!brawl21&&!drink27&&!rScene28&&!share73&&!wcDoing42&&!session49;
 const riding=free&&gait46.speed>.42;
 a.skate79.visible=riding;
 if(a.carry79)a.carry79.visible=false;
 if(a.cup79)a.cup79.visible=false;
 if(a.r.visible&&riding){
  a.r.position.y+=.085;
  a.skate79.rotation.set(0,.15,.06*Math.sin(t*.006));
  a.b.position.y=.762;
  a.b.rotation.set(.13,0,.085*Math.sin(t*.006));
  a.legs[0].position.y=a.legs[1].position.y=.79;
  a.legs[0].position.z=.19;a.legs[1].position.z=-.17;
  a.legs[0].rotation.set(-.12,-.61,0);a.legs[1].rotation.set(.15,-.92,0);
  a.arms[0].rotation.set(-.48,0,-.17);a.arms[1].rotation.set(-.31,0,.21);
 }else{
  a.legs[0].position.z=a.legs[1].position.z=0;
  a.arms[0].rotation.z=a.arms[1].rotation.z=0;
  if(free&&a.r.visible)a.arms[0].rotation.x=-.59;
 }
}
function tickBrothers79(t){
 if(isChosen40(breda79)||!breda79.r.visible||brawl21?.n===breda79)return;
 const s=trio36[1],u=t*.00064,h=.63*Math.sin(u),v=Math.cos(u),heading=v>0?Math.PI/2:-Math.PI/2;
 const x=s.x+h,z=s.z;
 if(!collidesMap77(x,z)&&pairRoom79(x,z,heading)){
  breda79.r.position.set(x,lowGround77(x,z),z);breda79.r.rotation.y=heading;
 }
 pairPose79(breda79,andre79,t,t*.006,Math.abs(v)*1.24);
 breda79.mouth.scale.y=.010+.017*(.5+.5*Math.sin(t*.009));
}

// Hlavák: local speaker, compact forecourt furnishing, and a bounded night-light budget.
const stationSpeaker80=new T.Group();stationSpeaker80.name='Hlavák · přenosný reprák';scene.add(stationSpeaker80);
stationSpeaker80.position.set(-36.1,.14,-47.99);
plank(stationSpeaker80,[.47,.37,.22],[0,.225,0],0x26282a);
plank(stationSpeaker80,[.24,.038,.06],[0,.434,0],0x44484c);
for(const x of [-.135,.135]){const cone=new T.Mesh(new T.CircleGeometry(.098,18),mat(0x171719));cone.position.set(x,.225,.114);stationSpeaker80.add(cone);}
const speakerDot80=ovalLocal(stationSpeaker80,[.016,.016,.009],[0,.322,.115],0x7dc780);
const streetRap80=new Audio('hlavak-radio-v775.mp3');streetRap80.preload='none';streetRap80.loop=true;
let radioRetry80=0;
function streetRadio80(t){
 const d=dist55(stationSpeaker80),heard=game16&&music&&!orbit&&menu16.hidden&&d<22;
 if(!heard){if(!streetRap80.paused)streetRap80.pause();return;}
 if(streetRap80.paused&&t>radioRetry80){radioRetry80=t+1600;streetRap80.play().catch(()=>{});}
 const gain=.64/(1+(d/6.4)**2),talk=voicePriority59(t);
 musicLevel85(streetRap80,T.MathUtils.clamp(gain*(talk?.13:1)*(mMusic62.value/.73),0,.64));
 speakerDot80.scale.set(.016*(1+.33*Math.sin(t*.010)),.016,.009);
 // Stage remains audible at all times inside the club.
}
const forecrowd80=[];
const foreRoutes80=[
 [[-18,-53],[-16.4,-57.3],[-15,-60.6],[-15.1,-58.1]],
 [[-15,-66],[-11.3,-67.0],[-6.1,-66.2],[-2.2,-64.7]],
 [[-3.1,-65.6],[-5.8,-69.4],[-8.3,-72.6],[-11.4,-73.8]],
 [[-16.6,-53.3],[-15.1,-54.4],[-12.7,-56.75],[-13.2,-55.15]]
];
for(let i=0;i<8;i++){
 const a=newCast77('Cestující u nádraží '+(i+1),-13,-58,.1,i%8,[0x48555c,0x76504b,0x33404c,0x88745f,0x708476,0x7c7480][i%6],0x36343c,{block:true,y:.20});
 a.r.scale.setScalar(.91+.04*(i%5));forecrowd80.push(a);
 if(i%3===0){plank(a.b,[.25,.36,.15],[0,.26,-.14],0x515164);}if([1,4,8].includes(i)){for(const d of [-1,1])ovalLocal(a.hh,[.045,.123,.066],[d*.091,-.051,-.031],i===8?0xc1ac96:0x634c3c);if(i===4)glassesCast77(a);}if([2,7].includes(i))capCast77(a,i===2?0x52466b:0x3e5b55);if(i===6){beardCast77(a,0x92867a);glassesCast77(a);}
}
function foreWalk80(t){
 forecrowd80.forEach((a,i)=>{
  const path=foreRoutes80[i%4],u=(t*.000063+i*.143)%1*(path.length-1)*2,v=u<path.length-1?u:2*(path.length-1)-u,p=Math.min(path.length-2,Math.floor(v)),f=v-p;
  const [x0,z0]=path[p],[x1,z1]=path[p+1],lane=(Math.floor(i/4)-1)*.39,x=x0+(x1-x0)*f+lane,z=z0+(z1-z0)*f;
  if(!collidesMap77(x,z)&&Math.hypot(x-camera.position.x,z-camera.position.z)>.52){
   a.r.position.set(x,lowGround77(x,z),z);
   a.r.rotation.y=Math.atan2(x1-x0,z1-z0)+(u>=path.length-1?Math.PI:0);
   poseWalk46(a,t,t*.009+i,1.58);
  }
 });
}
const stationProps80=new T.Group();scene.add(stationProps80);stationProps80.name='Hlavák · přednádražní mobiliář';
const prop80=(x,y,z,dx,dy,dz,c)=>bx29(stationProps80,x,y,z,dx,dy,dz,c);
function block80(x,z,w,d){solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);}
for(const [x,z] of [[-11.9,-61.1],[-5.7,-61.6],[-14.8,-68.5],[-5.0,-73.9],[-30.2,-50.5]]){
 const q=prop80(x,.59,z,.39,.69,.36,0x555752);q.name='Hlavák · koš';
 prop80(x,.92,z,.43,.075,.41,0x414442);prop80(x,.82,z+.185,.27,.11,.015,0x211e1d);block80(x,z,.38,.35);
 for(let i=0;i<8;i++){const o=prop80(x+(i%4-1.5)*.24,.242+(i%2)*.012,z+.41+Math.floor(i/4)*.26,.07+(i%3)*.035,.013,.065,[0xbfc4ae,0xad6c5a,0x7d895e,0x72685d][i%4]);o.rotation.y=i*1.17;}
}
// Recognizable forecourt details: signed underpass entrance, ticket kiosk, stops and benches.
for(const [x,z] of [[-12.15,-56.87],[-9.0,-69.75]]){
 prop80(x,.60,z,.15,.82,1.33,0x777e81);prop80(x-1.35,.60,z,.15,.82,1.33,0x777e81);
 prop80(x-.68,.57,z-.65,1.45,.76,.14,0x68665e);prop80(x-.68,.245,z,1.46,.045,1.22,0x3e4448);block80(x-.68,z,1.46,1.28);
 const s=board('PODCHOD',x-.67,1.30,z-.70,1.32,.25,'#254660','#f6f7ea',0);stationProps80.add(s);
}
for(const [x,z] of [[-8.45,-62.25],[-8.45,-71.05]]){
 prop80(x,.46,z,1.90,.12,.43,0x664630);prop80(x,.66,z-.20,1.9,.26,.061,0x765238);
 for(const d of [-.73,.73])prop80(x+d,.32,z,.11,.26,.36,0x343936);block80(x,z,1.92,.45);
}
const ticket80=prop80(-13.1,.92,-66.68,.37,1.40,.33,0xd78f22);ticket80.name='Hlavák · jízdenkový automat';prop80(-13.1,1.18,-66.496,.25,.22,.022,0x395566);block80(-13.1,-66.68,.41,.38);
const info80=board('ODJEZDY    16:01    MIKULOV',.72,2.77,-64.86,3.8,.41,'#272e37','#f5c27b',-Math.PI/2);stationProps80.add(info80);
const extraTrams80=[tram29(-5.85,1,.48,'1','ŘEČKOVICE'),tram29(1.95,-1,.035,'2','MODŘICE')];
trams29.push(...extraTrams80);
const lightCanvas80=document.createElement('canvas');lightCanvas80.width=lightCanvas80.height=96;
{const c=lightCanvas80.getContext('2d'),g=c.createRadialGradient(48,48,1,48,48,47);g.addColorStop(0,'rgba(255,247,233,.91)');g.addColorStop(.31,'rgba(255,243,216,.56)');g.addColorStop(.71,'rgba(255,237,192,.15)');g.addColorStop(1,'rgba(255,231,173,0)');c.fillStyle=g;c.fillRect(0,0,96,96);}
const glowTex80=new T.CanvasTexture(lightCanvas80);glowTex80.colorSpace=T.SRGBColorSpace;
function glow80(c){return new T.MeshBasicMaterial({map:glowTex80,color:c,depthWrite:false,transparent:true,opacity:0,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-5,toneMapped:false});}
const roadGlow80=glow80(0xfaf0d6),tramGlow80=glow80(0xe4efff),stationGlow80=glow80(0xffcc89);
const stationBulb80=new T.MeshStandardMaterial({color:0xe6d7b6,emissive:0xffdead,emissiveIntensity:0});
const headCar80=new T.MeshStandardMaterial({color:0xffe6c6,emissive:0xffddb5,emissiveIntensity:0});
const tailCar80=new T.MeshStandardMaterial({color:0xa52b35,emissive:0xf4373d,emissiveIntensity:0});
const cabin80=new T.MeshStandardMaterial({color:0x56717a,emissive:0xeabf83,emissiveIntensity:0});
const lampPoints80=[],vehicleBeams80=[];
function floorGlow80(x,y,z,w,d,mat,group=scene,rot=-Math.PI/2){
 const q=new T.Mesh(new T.PlaneGeometry(w,d),mat);q.rotation.x=rot;q.position.set(x,y,z);q.renderOrder=3;group.add(q);return q;
}
function stationLamp80(x,z,y,down,ground=null){
 if(!down){bx29(stationProps80,x,y/2,z,.135,y,.135,0x3c4748);bx29(stationProps80,x+.39,y,z,.82,.098,.10,0x3c4748);}
 const q=bx29(stationProps80,x+(down?0:.71),y,z,down?.99:.48,.092,.17,stationBulb80);
 q.name=down?'Hlavák · svítidlo pod stříškou':'Hlavák · lampa';
 const p=q.position.clone();lampPoints80.push(p);
 floorGlow80(p.x,(ground??lowGround77(x,z))+.046,z,down?5.4:7.3,down?4.7:7.1,stationGlow80);
}
for(const x of [5.1,9.5,13.8,18.1,22.3])stationLamp80(x,-39.55,3.34,true,.239);
for(const [x,z] of [[-3.3,-61.2],[-3.3,-68.5],[-17,-61.8],[-18,-71],[-21.5,-50.3],[-29.7,-50.9],[-36.6,-51.8]])stationLamp80(x,z,4.35,false);
for(const [x,z] of [[-30.5,-52.7],[-33.5,-44.3]])stationLamp80(x,z,2.94,true);
const localLights80=Array.from({length:3},()=>{const l=new T.PointLight(0xffce98,0,10,2);scene.add(l);return l;});
for(const {g,w} of [...driving16,...roadTraffic17,policeCar16,car51]){
 const mount=new T.Group();mount.name='Auto · světelný kužel';g.add(mount);
 for(const o of g.children){
  if(o===mount||Math.abs(o.position.y-.62)>.025||Math.abs(o.position.x)<w*.43||Math.abs(o.position.z)<.47)continue;
  if(g===car51.g&&o===headlamp70)continue;
  o.material=o.position.x>0?headCar80:tailCar80;
 }
 for(const z of [-.52,.52])floorGlow80(w*.49+2.6,.078,z,6.6,1.63,roadGlow80,mount);
 vehicleBeams80.push(mount);
}
for(const {a} of trams29){
 const mount=new T.Group();mount.name='Šalina · světelný kužel';a.add(mount);
 for(const o of a.children){if(o.material===mat(tramWindow29)&&Math.abs(o.position.x)>1&&Math.abs(o.position.z)<7.4)o.material=cabin80;}
 floorGlow80(0,.028,10.78,2.8,8.2,tramGlow80,mount);vehicleBeams80.push(mount);
}
function tickLights80(){
 const n=uniforms21.nightAmt.value;stationBulb80.emissiveIntensity=4.8*n;headCar80.emissiveIntensity=.33+2.48*n;tailCar80.emissiveIntensity=.19+1.35*n;cabin80.emissiveIntensity=.38*n;
 tramHead29.emissiveIntensity=1.15+1.35*n;tramTail29.emissiveIntensity=.55+.65*n;
 if(lightMat70){lightMat70.emissive.set(0xffd5aa);lightMat70.color.set(0xffe5c4);lightMat70.emissiveIntensity=.33+2.48*n;}
 roadGlow80.opacity=n*(.30+wet17*.10);tramGlow80.opacity=.31*n;stationGlow80.opacity=n*(.26+wet17*.08);
 for(const m of vehicleBeams80)m.visible=n>.055&&Math.hypot(m.parent.position.x-camera.position.x,m.parent.position.z-camera.position.z)<55;
 const nearby=n>.07?lampPoints80.map(v=>[v,Math.hypot(v.x-camera.position.x,v.z-camera.position.z)]).filter(q=>q[1]<18).sort((a,b)=>a[1]-b[1]):[];
 localLights80.forEach((l,i)=>{const a=nearby[i];l.intensity=a?24*n:0;if(a)l.position.copy(a[0]).y-=.14;});
}
indexSolids77();

const patrolAsk80="Prosím, prosím, nedělejte problémy. Já budu mít průšvih u šéfa. Já si tuhle práci musím udržet. Tak prosím, buďte slušní.",patrolOw80="Au! Proč jste mě znetvořili? Vy už jste mě tu znetvořili minule!",stationPA80="Vlak na páté koleji do Mikulova, rodiště El Niña, už stojí. Odjezd v šestnáct nula jedna z první koleje.";
let guardEpoch80=-1e9,guardPhase80=-1,guardComic80=-1e9,paOnce80=-1e9;
function guardAsk80(t,p){return oneCast77(castGuard77,t,p,'Sekuriťák',patrolAsk80,9.3,.91);}
function guardComicStart80(t,play){
 guardComic80=t;
 if(play&&audio?.state==='running')for(const [i,d] of [0,.28,.52].entries()){
  soundBurst45(audio.currentTime+.012+d,160+i*35,.12,.19,0);
  soundBurst45(audio.currentTime+.016+d,380+i*75,.092,.084,0);
 }
}
function guardPatrol80(t,p){
 const a=castGuard77;
 if(!a.r.visible||orbit||!game16||brawl21?.n===a)return;
 const path=[[-1.60,-59.6],[-10.15,-56.95],[-18.7,-56.4],[-28.2,-52.25],[-34.8,-49.0],[-27.8,-51.8],[-17.9,-57.15],[-1.60,-59.6]];
 const q=t/1000%76;
 const times=[0,5.7,18.3,25.0,33.0,49.5,59.0,76];
 const phase=q>=5.7&&q<18.3?0:q>=33&&q<49.5?1:-1;
 if(guardEpoch80!==Math.floor(t/76000)){guardEpoch80=Math.floor(t/76000);guardPhase80=-1;}
 let x,z;const stop=phase>=0;
 if(stop)[x,z]=phase===0?path[1]:path[4];
 else {
  let i=times.findIndex((v,j)=>j>0&&q<v)-1;i=Math.max(0,i);
  const a=path[i],b=path[i+1],u=(q-times[i])/(times[i+1]-times[i]);
  x=a[0]+(b[0]-a[0])*u;z=a[1]+(b[1]-a[1])*u;
 }
 if(activeCast77?.a!==a&&!collidesMap77(x,z)){
  if(stop){a.r.position.set(x,lowGround77(x,z),z);a.r.rotation.y=phase===0?Math.PI:.72;for(const l of a.legs)l.rotation.x=0;}
  else moveCast77(a,x,z,t,1.56);
 }
 if(phase>=0&&phase!==guardPhase80&&dist55(a.r)<3.75&&!act21&&!busyV70(t)&&!activeCast77){
  const help=['Sekuriťák',patrolAsk80,9.3,.91];
  const seq=phase===1?[help,['Sekuriťák',patrolOw80,5.9,1.09,()=>guardComicStart80(performance.now(),p)]]:guardEpoch80%2===0?[help,['Chlap s šedými vousy','Punťo, trhej! Trhej a přines!',2.5,1,()=>{kickDog77=performance.now();}],['Sekuriťák','Au, au, jau! Pomoc, policie!',3.0,1.18]]:[help];
  if(scoped55(a.r,()=>sequenceCast77(a,seq,t,p)))guardPhase80=phase;
 }
 const age=t-guardComic80,cry=stop?.12:.31;
 a.hh.rotation.x=.15+.05*Math.sin(t*.022);a.b.rotation.x=.06;
 a.arms[0].rotation.x=-.30-cry*Math.max(0,Math.sin(t*.012));
 if(age>=0&&age<720){
  a.b.rotation.z=.24*Math.sin(age*.031);a.r.rotation.z=-.42*Math.sin(Math.PI*age/720);
  const other=rapFans77[2],d=Math.hypot(other.r.position.x-a.r.position.x,other.r.position.z-a.r.position.z);
  if(d<3.7){other.r.rotation.y=Math.atan2(a.r.position.x-other.r.position.x,a.r.position.z-other.r.position.z);other.arms[0].rotation.x=-.80-.7*Math.abs(Math.sin(age*.014));}
 }else{a.r.rotation.z=0;a.b.rotation.z=0;if(!activeCast77)rapFans77[2].arms[0].rotation.x=-.30;}
}
function stationAnnounce80(t,play=true){
 if(!game16||orbit||!menu16.hidden||Math.hypot(camera.position.x+9,camera.position.z+65)>10||t-paOnce80<33000||busyV70(t)||activeCast77||act21)return false;
 paOnce80=t;scoped55(null,()=>sayCZ77('Nádražní rozhlas',stationPA80,t,10.3,play,.98,1));
 if(play&&audio?.state==='running'){for(const [i,h] of [660,836].entries()){const at=audio.currentTime+i*.14,o=audio.createOscillator(),g=audio.createGain();o.frequency.value=h;g.gain.setValueAtTime(.017,at);g.gain.exponentialRampToValueAtTime(.0001,at+.18);o.connect(g).connect(audio.destination);o.start(at);o.stop(at+.185);}}
 return true;
}


let plazaVoiceAt80=-1e9,plazaVoiceCount80=0;
const plazaVoices80=["Bacha, kémo, spěchám na šalinu. A pak na škopek na Dráhu!","Su tu na čas. Akorát ta šalina ne.","Kémo, v Brně se neztratíš. Maximálně skončíš v Bystrcu."];
function plazaTalk80(t,play=true){
 if(!game16||orbit||!menu16.hidden||act21||activeCast77||busyV70(t)||t<namedReserve78||t-plazaVoiceAt80<10500)return false;
 const a=forecrowd80.find((a,i)=>i%3===0&&dist55(a.r)<1.9&&canHear55(a.r,1.9));
 if(!a)return false;
 const index=plazaVoiceCount80%plazaVoices80.length;
 const ok=scoped55(a.r,()=>oneCast77(a,t,play,['Spěchající cestující','Paní u jízdního řádu','Chlap s batohem'][index],plazaVoices80[index],4.6));
 if(ok){plazaVoiceAt80=t;plazaVoiceCount80++;}
 return ok;
}

const gagX82=-11.2,gagZ82=-59.20,gagLine82='A co jsem to sežral?';
const sick82=newCast77('Chlap u odpadků',gagX82,gagZ82,-1.37,6,0x6a5a46,0x5c5142,{skin:0xb88b6d,block:false,y:lowGround77(gagX82,gagZ82)});
beardCast77(sick82,0x5d5a50);capCast77(sick82,0x3f4544);
sick82.legs.forEach(l=>{l.visible=false;});
const bent82=new T.Group();sick82.r.add(bent82);
for(const s of [-1,1]){
 const x=s*.112;
 limb(bent82,[x,.38,-.045],[x,.108,.223],.079,0x796450);
 limb(bent82,[x,.108,.22],[x,.076,-.26],.071,0x655b4c);
 ovalLocal(bent82,[.087,.052,.109],[x,.060,-.33],0x383432);
}
plank(bent82,[.354,.12,.19],[0,.39,-.018],0x6a5a46);
plank(bent82,[.388,.092,.20],[0,.12,-.22],0x53463e);
const spill82=new T.Group();spill82.name='Hlavák · komiksová hnědá kaluž';scene.add(spill82);
const dirt82=new T.MeshStandardMaterial({color:0x68401f,roughness:.43,metalness:.06,side:T.DoubleSide});
const wetDirt82=new T.MeshStandardMaterial({color:0x4f2e17,roughness:.29,metalness:.08,side:T.DoubleSide});
const spillParts82=[];
for(let i=0;i<15;i++){
 const x=gagX82+.39+i*.34,z=gagZ82-.24+Math.sin(i*.65)*.20+i*.032;
 const o=new T.Mesh(new T.CircleGeometry(1,16),i%4===0?wetDirt82:dirt82);o.rotation.set(-Math.PI/2,0,i*.87);o.position.set(x,Math.max(.228,lowGround77(x,z)+.044)+i*.0004,z);
 o.scale.set(.34+.11*Math.sin(i*.91),.22+.12*Math.sin(i*1.89)**2,1);o.userData.shape82=[o.scale.x,o.scale.y];o.visible=false;spill82.add(o);spillParts82.push(o);
}
const spillDrops82=Array.from({length:6},(_,i)=>{const a=ovalLocal(spill82,[.034,.030,.039],[0,0,0],i%2?0x67411e:0x4d301a);a.visible=false;return a;});
let gagAt82=-1e9,nextGag82=0,gagSoundBits82=0,gagSpoke82=false;
function bassGag82(i,d){
 if(audio?.state!=='running')return;
 const t=audio.currentTime+.012,len=[.48,.65,.38][i],v=.35/(1+(d/2.5)**2);
 const o=audio.createOscillator(),vib=audio.createOscillator(),amount=audio.createGain(),lp=audio.createBiquadFilter(),gain=audio.createGain();
 o.type='sawtooth';o.frequency.setValueAtTime(82-i*8,t);o.frequency.exponentialRampToValueAtTime(38,t+len);
 vib.type='sine';vib.frequency.value=27-i*4;amount.gain.value=16;
 vib.connect(amount).connect(o.frequency);lp.type='lowpass';lp.frequency.value=250;
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(Math.max(.001,v),t+.052);gain.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(lp).connect(gain).connect(audio.destination);o.start(t);vib.start(t);o.stop(t+len+.02);vib.stop(t+len+.02);
 soundBurst45(t+.02,154,len*.66,v*.24,0);
}
function tickGag82(t,play=true){
 const p=sick82.r.position,d=Math.hypot(camera.position.x-p.x,camera.position.z-p.z);
 sick82.b.position.y=.38;sick82.b.rotation.x=.45;sick82.hh.rotation.x=-.26;
 sick82.arms[0].rotation.x=-1.05;sick82.arms[1].rotation.x=-.98;
 if(!game16||orbit||!menu16.hidden)return false;
 if(d<5.4&&t>=nextGag82){gagAt82=t;nextGag82=t+49000;gagSoundBits82=0;gagSpoke82=false;}
 const e=(t-gagAt82)*.001;if(e<0||e>22){for(const o of spillParts82)o.visible=false;for(const o of spillDrops82)o.visible=false;return false;}
 const wig=e<4.4?Math.sin(e*23)*.062:0;sick82.b.rotation.x+=wig;sick82.hh.rotation.z=wig;
 sick82.mouth.scale.y=.01+(gagSpoke82&&e<10?.025*Math.abs(Math.sin(t*.028)):0);
 for(const [i,at] of [.55,1.48,2.52].entries())if(e>=at&&!(gagSoundBits82&(1<<i))){gagSoundBits82|=1<<i;if(play&&e-at<.32&&d<13)bassGag82(i,d);}
 for(const [i,o] of spillParts82.entries()){
  const inT=T.MathUtils.smoothstep(e,.64+i*.24,1.36+i*.25),outT=1-T.MathUtils.smoothstep(e,17,22);
  const a=inT*outT;o.visible=a>.02;
  if(o.visible){o.scale.x=o.userData.shape82[0]*a;o.scale.y=o.userData.shape82[1]*a;}
 }
 for(const [i,o] of spillDrops82.entries()){
  const u=(e-.49-i*.15)%1.08;o.visible=e>.55+i*.15&&e<3.65&&u>=0&&u<.79;
  if(o.visible)o.position.set(gagX82+.21+u*1.72,p.y+.048+Math.sin(Math.PI*u/.79)*.35,gagZ82-.15+Math.sin(i)*u*.27);
 }
 if(!gagSpoke82&&e>=3.7&&e<12&&d<6.65&&!busyV70(t)&&!act21){
  const before=localUntil21;scoped55(null,()=>sayCZ77('Chlap u odpadků',gagLine82,t,2.8,play));gagSpoke82=localUntil21>before;
 }
 return true;
}


 // V83: independent conversation locations and a non-colliding apparition.
 const ghost83=person(2,-3,.03,4,'street',0);ghost83.r.name='Pan Chalan';ghost83.r.scale.set(1.02,1.05,1.02);
 ghost83.hh.children[1].visible=false;ovalLocal(ghost83.hh,[.132,.074,.115],[0,.085,-.021],0x333333);
 for(let i=0;i<7;i++)ovalLocal(ghost83.hh,[.025,.032,.052],[(i-3)*.028,.116-.004*i,-.005],0x383838);
 ovalLocal(ghost83.hh,[.090,.078,.050],[0,-.077,.063],0x4a4a4a);for(const d of [-1,1])ovalLocal(ghost83.hh,[.041,.014,.022],[d*.028,-.043,.105],0x454545);
 tint51(ghost83,0xeeeeee,0xcacaca,0x747474);for(const arm of ghost83.arms)arm.children[1].material=mat(0xe4e4e4);
 const ghostMats83=[];ghost83.r.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;const m=o.material.clone();if(m.color){const v=(m.color.r+m.color.g+m.color.b)/3;m.color.setRGB(v,v,v);if(m.emissive)m.emissive.setRGB(.10,.10,.10);}m.transparent=true;m.depthWrite=false;m.opacity=0;ghostMats83.push(m);o.material=m;}});
 ghost83.r.visible=false;const ghostTag83=nameplate20('Pan Chalan',()=>ghost83.r.position,2.0,'#c7c7c7',12);
 let ghostCycle83=-1,ghostPath83=null,ghostEpoch83=null;
 function ghostTick83(t){if(ghostEpoch83===null)ghostEpoch83=t;const tt=t-ghostEpoch83,cycle=Math.floor(tt/27000),age=tt%27000;
  if(cycle!==ghostCycle83){ghostCycle83=cycle;const sp=[[2,-3],[17,-7],[-8,4],[12,-18],[24,4],[-14,-28],[7,-37]],p=sp[cycle%sp.length],q=sp[(cycle+3)%sp.length];ghostPath83=[p,q];}
  const fade=Math.min(1,age/1600,(14500-age)/1800);ghost83.r.visible=fade>0;ghostTag83.visible=ghost83.r.visible&&showTags20&&dist55(ghost83.r)<12;
  if(!ghost83.r.visible)return;const u=age/14500,[p,q]=ghostPath83,x=T.MathUtils.lerp(p[0],q[0],u),z=T.MathUtils.lerp(p[1],q[1],u);ghost83.r.position.set(x,Math.max(0,lowGround77(x,z))+.08+.065*Math.sin(t*.004),z);ghost83.r.rotation.y=Math.atan2(q[0]-p[0],q[1]-p[1]);for(const l of ghost83.legs)l.rotation.x=.12*Math.sin(t*.006+l.position.x*5);for(const m of ghostMats83)m.opacity=.62*Math.max(0,fade);
  ghostTag83.position.set(x,ghost83.r.position.y+2,z);
 }
 function safeSpot83(candidates,valid){return candidates.find(([x,z])=>!collidesMap77(x,z)&&valid(x,z))??candidates[0];}
 const chatP83=safeSpot83([[7,-17],[8,-16],[9,-15],[15,-21]],(x,z)=>!collidesMap77(x+1.6,z)&&!collidesMap77(x+.8,z)&&Math.abs(lowGround77(x,z)-lowGround77(x+1.6,z))<.2);
 trio36[2].x=chatP83[0];trio36[2].z=chatP83[1];trio36[2].a.r.position.set(chatP83[0],lowGround77(...chatP83),chatP83[1]);eliskaNpc.r.position.set(chatP83[0]+1.6,lowGround77(chatP83[0]+1.6,chatP83[1]),chatP83[1]);
 const bp83=safeSpot83([[16.25,-25.25],[15.5,-24.5],[17,-26],[17.75,-25.25]],(x,z)=>[-.65,0,.65].every(v=>[Math.PI/2,-Math.PI/2].every(r=>!collidesMap77(x+v,z)&&pairRoom79(x+v,z,r))));
 trio36[1].x=bp83[0];trio36[1].z=bp83[1];breda79.r.position.set(bp83[0],lowGround77(...bp83),bp83[1]);
 for(const [i,slot] of deck50.entries()){if(i===0)continue;const a=slot.actor;const spot=i===1?[24.07,-11.33]:[27.43,-11.47];a.r.position.set(spot[0],lowGround77(...spot),spot[1]);a.x=spot[0];a.z=spot[1];namedVoices62.push([a,(t,p)=>rap50(slot,t,p)]);namedRoots62.push(a.r);}
 // Keep the new settings local, in the same game and picker.
 addMap51('Esto a Eliška · cesta k Pětce','eliska83');addMap51('Andre a Brada · cesta k Pětce','bros83');


// Graffshop v84: new west-side block and enterable store.
const shopAngle84=Math.atan2(69,26), cs84=Math.cos(shopAngle84), sn84=Math.sin(shopAngle84), shopOrigin84=[-61.8,-5];
const world84=(x,z)=>[shopOrigin84[0]+cs84*x+sn84*z,shopOrigin84[1]-sn84*x+cs84*z];
const local84=(x,z)=>[cs84*(x-shopOrigin84[0])-sn84*(z-shopOrigin84[1]),sn84*(x-shopOrigin84[0])+cs84*(z-shopOrigin84[1])];
const shop84=new T.Group();shop84.name='Kopečná – Graffshop a Kometa';shop84.position.set(shopOrigin84[0],0,shopOrigin84[1]);shop84.rotation.y=shopAngle84;scene.add(shop84);
const shopWalls84=[], rect84=(a,b,c,d)=>shopWalls84.push([a,b,c,d]);
const shopCollision84=(x,z)=>{const [u,v]=local84(x,z);return shopWalls84.some(([a,b,c,d])=>u>a-.24&&u<b+.24&&v>c-.24&&v<d+.24);};
const shopWalk84=(x,z)=>{const [u,v]=local84(x,z);return u>-23&&u<23&&v>-7&&v<34;};
const insideShop84=(x,z)=>{const [u,v]=local84(x,z);return u>-4.7&&u<1.65&&v<-.05&&v>-6.3;};
const box84=(x,y,z,w,h,d,m)=>bx29(shop84,x,y,z,w,h,d,m);
const face84=(x,y,z,w,h,texture,parent=shop84,rotation=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.position.set(x,y,z);o.rotation.y=rotation;parent.add(o);return o;};
function tex84(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx;}
function sign84(x,y,z,w,h,bg,lines){return face84(x,y,z,w,h,tex84(768,Math.round(768*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';for(const [i,[s,color]] of lines.entries()){g.fillStyle=color;g.font='900 '+Math.min(H/(lines.length+0.38),W/(s.length*.62))+'px sans-serif';g.fillText(s,W/2,H*(i+.5)/lines.length,W-28);}}));}
const tile84=tex84(512,512,(g,w,h)=>{g.fillStyle='#bead8e';g.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#a99a80','#c4b598','#b5a58b','#c7b99f'][(i*3+j*5)%4];g.fillRect(i*64+1,j*64+1,62,62);}});tile84.wrapS=tile84.wrapT=T.RepeatWrapping;tile84.repeat.set(3,3);
box84(0,-.045,1.9,46,.09,4.0,0x9b9690);box84(0,.035,3.83,46,.1,.19,0xc3b8a2);
box84(-11.1,4.9,-5.7,12,9.8,11.4,0x657b8a);rect84(-17.1,-5.1,-11.4,0);
box84(17.5,4.8,-5.6,9,9.6,11.2,0xd4d5d0);rect84(13,22,-11.2,0);
box84(3.95,6.52,-5.55,18.1,6.68,11.1,0xe4d8c0);box84(3.95,10.05,-5.55,18.2,.36,11.3,0x867969);pitchRoof29(shop84,3.95,10.22,-5.55,18.5,11.6,2.4,0x9b493c);
for(const [x,w] of [[-4.34,1.52],[5.65,14.7]]){box84(x,1.65,-.13,w,3.3,.28,0xdcae61);}rect84(-5.1,-3.58,-.34,.12);rect84(-1.72,13,-.34,.12);
box84(-4.98,1.5,-3.25,.25,3,6.45,0xd5c39e);rect84(-5.1,-4.75,-6.5,0);
box84(1.86,1.5,-3.25,.24,3,6.5,0xe4d5b6);rect84(1.7,2.03,-6.5,0);
box84(-1.5,1.5,-6.45,7.0,3,.27,0xd8c6a9);rect84(-5.1,13,-11.2,-6.32);box84(7.5,1.5,-3.55,11,3,6.9,0xc7b99b);rect84(2.03,13,-6.5,0);
box84(-1.52,.012,-3.19,6.65,.025,6.45,new T.MeshStandardMaterial({map:tile84,roughness:.92}));
box84(-1.52,3.08,-3.13,6.65,.16,6.45,0xe3dccb);
for(const y of [.42,.86,1.3,1.74,2.18,2.62]){for(const [x,w] of [[-4.34,1.52],[5.65,14.7]])box84(x,y,.021,w,.023,.032,0xad8750);}
for(const y of [3.32,3.51,6.56,6.72,9.44,9.62]) box84(3.95,y,.11,18.15,.12,.33,0xc7b89e);
for(let f=0;f<2;f++)for(let i=0;i<7;i++){const x=-3.6+i*2.52,y=4.95+f*3.1;box84(x,y,.075,1.43,2.02,.16,0xac9f87);box84(x,y,.17,1.16,1.76,.10,0x4c5d61);box84(x,y,.245,.07,1.75,.07,0xe6dcc8);box84(x,y+.22,.25,1.17,.055,.06,0xe6dcc8);box84(x,y-1.08,.24,1.58,.12,.36,0xe1d0b1);box84(x,y-1.34,.13,1.38,.29,.15,0xc7b79e);}
for(const [left,n,c] of [[-17.1,5,0x9cabb2],[13,4,0xb6b8b2]])for(let q=0;q<3;q++)for(let j=0;j<n;j++){const x=left+1.15+j*2.22,y=2.1+q*2.9;box84(x,y,.09,1.15,1.73,.14,c);box84(x,y,.18,.97,1.53,.1,0x445661);box84(x,y,.24,.055,1.53,.07,0xd5d9d4);}
box84(-11.05,1.55,.14,11.8,3.1,.22,0x9a6d48);
for(let i=0;i<8;i++)box84(-16.75+i*1.52,1.56,.27,.034,3.07,.06,0x63442e);
const sticker84=tex84(512,512,(g,w,h)=>{g.fillStyle='#25242a';g.fillRect(0,0,w,h);for(let i=0;i<175;i++){const x=(i*167)%w,y=(i*211)%h,ww=17+i%37,hh=8+i%17;g.save();g.translate(x,y);g.rotate((i%7-3)*.10);g.fillStyle=['#f0e2ce','#c73d4c','#63a6a7','#aaab32','#24242a','#dedede','#5863b2'][i%7];g.fillRect(-ww/2,-hh/2,ww,hh);g.fillStyle=i%3?'#1f1f20':'#eeeeee';g.font='bold 8px sans-serif';g.fillText(['GRAFF','BRNO','STYLE','FBB','TAG'][i%5],-ww/2+2,3);g.restore();}});
for(const x of [-3.56,-1.73]){box84(x,1.42,.09,.16,2.82,.21,0x222326);face84(x,1.42,.205,.15,2.80,sticker84);}
box84(-2.64,2.91,.09,1.99,.23,.3,0x53463c);face84(-2.64,2.91,.25,1.99,.22,sticker84);
sign84(-2.6,3.02,.32,2.48,.46,'#202124',[['GRAFFSHOP','#ef4149'],['BRNO','#ffffff']]);
box84(-3.55,1.40,-.68,.09,2.67,1.17,0x262625);face84(-3.49,1.4,-.68,1.17,2.65,sticker84,shop84,Math.PI/2);
box84(.00,1.56,.08,1.75,2.34,.17,0x222326);face84(.0,1.56,.18,1.70,2.30,sticker84);
sign84(0,2.88,.27,1.77,.6,'#202126',[['GRAFFSHOP','#f25b64'],['BRNO','#ffffff']]);
box84(.10,1.50,.24,.83,1.53,.2,0x2d3539);box84(.10,1.84,.36,.65,.59,.07,0x527a85);box84(.10,.86,.37,.69,.36,.075,0x151519);box84(.10,1.28,.37,.60,.12,.06,0xa4a8a2);box84(.35,1.29,.43,.115,.115,.08,new T.MeshStandardMaterial({color:0x68d47e,emissive:0x177b32,emissiveIntensity:.7}));sign84(.10,2.19,.39,.78,.22,'#202124',[['SPREJE • E','#ffffff']]);
box84(3.5,1.42,.15,1.48,2.70,.15,0x714832);box84(3.5,1.45,.24,.055,2.45,.08,0xb3835f);sign84(8.13,2.92,.25,8.35,.67,'#1765a6',[['MODROBÍLÁ ŠLECHTA','#f8f6ed']]);
for(const x of [6.15,8.25,10.65,12.25]){box84(x,1.42,.16,1.6,2.33,.16,0xe1e0d8);box84(x,1.43,.25,1.42,2.15,.07,0x20354f);for(let j=-2;j<=2;j++)box84(x+j*.26,1.43,.31,.05,2.14,.055,0xeae9e1);for(let j=0;j<4;j++)box84(x,.54+j*.58,.32,1.43,.05,.06,0xeae9e1);}
sign84(6.15,1.43,.39,1.14,1.70,'#1262af',[['1953','#ffffff'],['KOMETA','#ffffff'],['BRNO','#ffffff']]);
const benyDrain84=box84(-3.78,.031,2.25,.55,.055,.55,0x343638);for(let i=0;i<7;i++)box84(-4.01+i*.077,.065,2.25,.032,.018,.50,0x99978c);
const canPalette84=[0xe63c49,0xf2bd43,0x2c74d0,0x73c94f,0xf2f1e7,0x9a4fbb,0x1b2428,0xee8c36,0x46c5be,0xcb518a,0x9ea5a8];
const cans84=[];
function shelf84(x,z,w,d,rot,levels){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;shop84.add(g);bx29(g,0,1.27,-d*.37,w,2.52,.12,0x3c3931);for(let k=0;k<levels;k++){const y=.2+k*.39;bx29(g,0,y,0,w,.06,d,0xaaa79c);for(let j=0;j<Math.floor(w/.123);j++){const xx=-w/2+.065+j*.123;cans84.push([g,xx,y+.16,.047,(j+k*3)%canPalette84.length]);}}for(const x of [-w/2,w/2])bx29(g,x,1.24,0,.06,2.48,d,0x77766f);}
shelf84(-4.42,-3.15,5.75,.49,Math.PI/2,6);rect84(-4.75,-4.07,-6.05,-.27);
shelf84(-1.55,-6.11,5.58,.49,0,6);rect84(-4.48,1.42,-6.32,-5.78);
shelf84(1.47,-2.36,3.6,.43,-Math.PI/2,6);rect84(1.16,1.73,-4.18,-.54);
const canBody84=new T.InstancedMesh(new T.CylinderGeometry(.046,.046,.255,9),new T.MeshStandardMaterial({color:0xffffff,roughness:.64}),cans84.length),canCap84=new T.InstancedMesh(new T.CylinderGeometry(.048,.048,.045,9),new T.MeshStandardMaterial({color:0xffffff,roughness:.55}),cans84.length);shop84.add(canBody84,canCap84);shop84.updateMatrixWorld(true);
const dummy84=new T.Object3D();for(const [i,[g,x,y,z,col]] of cans84.entries()){const v=new T.Vector3(x,y,z).applyMatrix4(g.matrix);dummy84.position.copy(v);dummy84.updateMatrix();canBody84.setMatrixAt(i,dummy84.matrix);canBody84.setColorAt(i,new T.Color(0x47474a));dummy84.position.y+=.148;dummy84.updateMatrix();canCap84.setMatrixAt(i,dummy84.matrix);canCap84.setColorAt(i,new T.Color(canPalette84[col]));}
for(let i=0;i<9;i++){const x=-3.55+(i%3)*.34,z=-5.15-Math.floor(i/3)*.24;const m=new T.Mesh(new T.CylinderGeometry(.16,.135,.32,12),mat(0xe9e9dc));m.position.set(x,.17,z);shop84.add(m);bx29(shop84,x,.32,z,.29,.045,.29,0x426e9b);}
box84(.11,.54,-3.78,1.72,1.08,.69,0x453e35);box84(.11,1.12,-3.78,1.82,.13,.8,0x9d8b72);rect84(-.76,.98,-4.15,-3.4);box84(.62,1.25,-3.93,.36,.18,.31,0x1d2121);box84(.62,1.36,-4.02,.31,.16,.09,0x536f69);
for(const z of [-1.6,-4.8]){box84(-1.5,2.935,z,2.1,.09,.11,new T.MeshStandardMaterial({color:0xfff5df,emissive:0xffedc7,emissiveIntensity:1.15}));const l=new T.PointLight(0xffeed1,3.2,7);l.position.set(-1.5,2.8,z);shop84.add(l);}
function makeShopActor84(name,x,z,shirt,pants){const p=world84(x,z),a=person(p[0],p[1],.035,4,'street',shopAngle84);tint51(a,shirt,0xc99c7a,pants);a.r.name=name;nameplate20(name,()=>a.r.position,name==='David'?1.53:2.08,'#eed8aa',10);actors55.push(a.r);return a;}
const david84=makeShopActor84('David',.05,-4.85,0x3c5740,0x282e2e);
david84.hh.children[1].visible=false;
ovalLocal(david84.hh,[.144,.082,.135],[0,.105,-.023],0x9c7656);
for(let i=0;i<5;i++){const o=ovalLocal(david84.hh,[.056,.035,.075],[-.086+i*.038,.103+(4-i)*.005,.074],i%2?0xb18a66:0xa27d5c);o.rotation.z=-.34+i*.09;o.rotation.y=.27;}
const davidLens100=new T.MeshStandardMaterial({color:0xf2f7fc,transparent:true,opacity:.08,roughness:.08,depthWrite:false,side:T.DoubleSide});
const davidFrame100=new T.MeshStandardMaterial({color:0x9b806b,roughness:.36,metalness:.45});
for(const d of [-1,1]){const frame=new T.Mesh(new T.TorusGeometry(.047,.0048,6,20),davidFrame100);frame.scale.y=.74;frame.position.set(d*.055,.010,.143);david84.hh.add(frame);const lens=new T.Mesh(new T.CircleGeometry(.042,20),davidLens100);lens.scale.y=.73;lens.position.set(d*.055,.010,.140);david84.hh.add(lens);limb(david84.hh,[d*.098,.013,.141],[d*.135,.024,-.027],.0048,0x9b806b);}
limb(david84.hh,[-.010,.012,.144],[.010,.012,.144],.005,0x9b806b);david84.b.position.y=.68;
for(const l of david84.legs)l.visible=false;for(const d of [-1,1]){limb(david84.r,[d*.09,.72,0],[d*.10,.62,.27],.086,0x2b3030);limb(david84.r,[d*.1,.62,.27],[d*.1,.15,.3],.066,0x2b3030);ovalLocal(david84.r,[.081,.047,.123],[d*.1,.07,.36],0x242526);}
box84(.05,.65,-4.87,.65,.12,.62,0x242726);box84(.05,1.05,-5.19,.65,.68,.12,0x242726);box84(.05,.32,-4.87,.09,.63,.09,0x353838);box84(.05,.07,-4.87,.70,.07,.45,0x333635);
const beny84=makeShopActor84('Pavel Beny',-3.88,1.63,0xad2e31,0x696b60);
beny84.r.scale.set(1.21,1.06,1.2);
ovalLocal(beny84.b,[.25,.24,.205],[0,.245,.083],0xad2e31);
const benyHead84=beny84.hh,benySkin84=0xc99c7a,benyHair84=0x817165;
benyHead84.children[0].scale.set(.155,.158,.135);
benyHead84.children[1].visible=false;
function benyCurve84(points,r,color){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const o=new T.Mesh(new T.TubeGeometry(curve,12,r,6,false),mat(color));benyHead84.add(o);return o;}
ovalLocal(benyHead84,[.153,.080,.135],[0,.100,-.033],benyHair84);
ovalLocal(benyHead84,[.145,.147,.079],[0,-.013,-.092],0x78685d);
for(const d of [-1,1]){
 ovalLocal(benyHead84,[.060,.064,.076],[d*.091,-.042,.060],benySkin84);
 ovalLocal(benyHead84,[.028,.046,.023],[d*.152,-.019,-.009],benySkin84);
 ovalLocal(benyHead84,[.031,.109,.063],[d*.128,.011,-.051],0x84736a);
 const j=d<0?2:4;benyHead84.children[j].position.set(d*.061,.012,.123);benyHead84.children[j].scale.set(.022,.023,.014);
 benyHead84.children[j+1].position.set(d*.060,.013,.136);benyHead84.children[j+1].scale.set(.009,.011,.008);
 // Rounded eyebrows: raised centre and softly tapered ends instead of angry inward slants.
 benyCurve84([[d*.024,.048,.128],[d*.047,.064,.131],[d*.075,.065,.123],[d*.099,.053,.108]],.008,0x2d2926);
}
// Smooth swept-back brown hair with individual grey streaks.
for(let j=0;j<9;j++){const x=(j-4)*.027,c=j%3===0?0xb5afa6:j%3===1?0x99897a:0x66574e;benyCurve84([[x,.111,.063],[x*.98,.164,.005],[x*.86,.143,-.090],[x*.55,.061,-.151]],.010,c);}
ovalLocal(benyHead84,[.055,.052,.054],[0,-.005,-.158],0x322d29);
ovalLocal(benyHead84,[.074,.136,.080],[0,-.105,-.197],0x7d6d5f);
ovalLocal(benyHead84,[.054,.155,.069],[.018,-.255,-.188],0x807064).rotation.x=.15;
ovalLocal(benyHead84,[.037,.091,.050],[.025,-.386,-.158],0x736359).rotation.x=.29;
for(let j=0;j<5;j++){const x=(j-2)*.021;benyCurve84([[x,-.018,-.186],[x,-.14,-.257],[x+.013,-.27,-.245],[x+.024,-.421,-.169]],.008,j%2?0xa9a39a:0x63554b);}
ovalLocal(benyHead84,[.115,.071,.061],[0,-.103,.080],0x8b8880);
for(const d of [-1,1])ovalLocal(benyHead84,[.043,.048,.034],[d*.088,-.078,.086],0x938f86);
beny84.mouth.position.set(0,-.063,.149);beny84.mouth.scale.set(.031,.008,.009);beny84.mouth.visible=false;
benyCurve84([[-.044,-.051,.139],[-.025,-.068,.153],[0,-.073,.156],[.025,-.068,.153],[.044,-.051,.139]],.008,0x62453c);
for(const l of beny84.legs){l.position.x*=1.23;l.children[0].scale.set(1.26,1,1.28);l.children[1].scale.set(1.38,1,1.37);l.children[1].material=mat(benySkin84);l.children[2].material=mat(0xb3b4b1);l.children[2].scale.x*=1.11;l.children[2].scale.z*=1.06;}
for(const a of beny84.arms)for(let j=0;j<7;j++)ovalLocal(a,[.005,.014,.005],[(j%3-1)*.025,-.219-j*.011,.081+(j%3)*.018],0x7d604e);

// Pavel Beny: jednobarevné červené tričko, bez potisku.
function smokeActor84(a,joint,count){const cig=new T.Group();a.hh.add(cig);cig.position.set(.03,-.05,.125);const paper=new T.Mesh(new T.CylinderGeometry(.012,.009,joint?.118:.095,7),mat(0xe9e0ca));paper.rotation.x=Math.PI/2;paper.position.z=.044;cig.add(paper);ovalLocal(cig,[.013,.013,.012],[0,0,.101],0xe15d26);const puffs=Array.from({length:count},()=>{const p=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xd9d8d1,transparent:true,opacity:0,depthWrite:false}));scene.add(p);return p;});return {a,cig,puffs,joint};}
const smokes84=[smokeActor84(david84,true,10),smokeActor84(beny84,true,6),smokeActor84(wallPerson77,false,7)];
const wallFlies94=Array.from({length:6},(_,i)=>{const a=new T.Group();scene.add(a);a.visible=false;ovalLocal(a,[.014,.011,.023],[0,0,0],0x22221e);ovalLocal(a,[.025,.004,.012],[.016,.005,0],0x8e968f);ovalLocal(a,[.025,.004,.012],[-.016,.005,0],0x8e968f);return a;});let wallBuzz94=0;
function wallFlyTick94(t,play=true){const a=wallPerson77.r,p=camera.position,d=a.position.distanceTo(p),on=game16&&!orbit&&menu16.hidden&&a.visible&&d<14;for(const [i,o] of wallFlies94.entries()){o.visible=on;if(on){const u=t*.005+i*2.39;o.position.set(a.position.x+Math.cos(u)*(.36+i*.035),a.position.y+1.23+.46*Math.sin(u*1.7),a.position.z+.36*Math.sin(u));o.rotation.y=u;}}if(on&&d<6&&t>wallBuzz94){wallBuzz94=t+420;if(play&&audio?.state==='running'){const v=.013*amb62.value*(voicePriority59(t)?.25:1)/(1+(d/2)**2);trafficTone85(171,v,.38,trafficPan85(a),'sawtooth',198);}}}

const graffSmoke94=[['Sprejer 1',-4.77,2.16,0x414c46,-.35],['Sprejer 2',-3.78,3.18,0x53495c,.40],['Divnej týpek',-2.79,2.26,0x856942,-.15]].map(([name,x,z,c,angle],i)=>{const a=makeShopActor84(name,x,z,c,0x363839);a.r.rotation.y=shopAngle84+angle;for(const j of [2,4])a.hh.children[j].material=mat(0xc43231);for(const j of [3,5])a.hh.children[j].material=mat(0x501b22);smokes84.push(smokeActor84(a,true,8));return {a,idx:i,last:-1e9,coughs:0};});
function spitMark94(x,z,w,h,col=0x9b9c68){const o=new T.Mesh(new T.CircleGeometry(1,9),new T.MeshStandardMaterial({color:col,roughness:.28,transparent:true,opacity:.57,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.rotation.x=-Math.PI/2;o.position.set(x,.072,z);o.scale.set(w,h,1);shop84.add(o);return o;}
const benyStains94=[];for(let i=0;i<24;i++){const a=i*2.399963,r=.34+(i%7)*.105,x=benyDrain84.position.x+Math.cos(a)*r,z=benyDrain84.position.z+Math.sin(a)*r;const o=spitMark94(x,z,.035+(i%5)*.021,.025+(i%3)*.025,i%3===0?0x756e4a:i%3===1?0xa9a67a:0x5c5b50);o.rotation.z=i*.92;benyStains94.push(o);}
graffSmoke94.push({a:beny84,idx:3,last:-1e9,coughs:0});for(const q of graffSmoke94){const a=q.a,drain=shop84.localToWorld(benyDrain84.position.clone());a.r.rotation.y=Math.atan2(drain.x-a.r.position.x,drain.z-a.r.position.z);const beer=new T.Group();a.arms[1].add(beer);beer.position.set(.03,-.28,.17);const pint=new T.Mesh(new T.CylinderGeometry(.065,.056,.17,10),mat(0xb78435));pint.position.y=.075;beer.add(pint);const foam=new T.Mesh(new T.CylinderGeometry(.065,.065,.025,10),mat(0xe4d8bc));foam.position.y=.172;beer.add(foam);q.spitAt=-1e9;q.spits=0;q.drops=Array.from({length:5},(_,i)=>{const o=new T.Mesh(new T.SphereGeometry(.013+(i%2)*.005,5,4),mat(0xb2b489));shop84.add(o);o.visible=false;return o});q.marks=Array.from({length:3},()=>{const o=spitMark94(0,0,.08,.048,0xa6a878);o.visible=false;return o});}
let graffLaugh100=-1e9;function graffCough94(t,play=true){for(const q of graffSmoke94){const {a,idx}=q,near=game16&&!orbit&&menu16.hidden&&a.r.position.distanceTo(camera.position)<9,period=7800+idx*1200,phase=(t+idx*2430)%period,lean=phase<1150?.46*Math.sin(Math.PI*phase/1150)**2:0;a.b.rotation.x=lean;a.hh.rotation.x=.14+lean*.52;a.arms[1].rotation.x=-.57+.15*Math.sin(t*.002+idx);a.mouth.scale.y=.01+lean*.062;if(idx===2&&near&&t-graffLaugh100>22000&&!busyV70(t)&&phase>3200&&phase<4200){graffLaugh100=t;if(play&&audio?.state==='running'){for(let i=0;i<4;i++){trafficTone85(160+i*13,.035*amb62.value,.15,trafficPan85(a.r),'triangle',125,i*.17);soundBurst45(audio.currentTime+.03+i*.17,680,.12,.02*amb62.value,trafficPan85(a.r));}}}
if(near&&phase<1150&&t-q.last>period-1200){q.last=t;q.coughs++;if(play&&audio?.state==='running'){const v=.08*amb62.value*(voicePriority59(t)?.25:1),pan=trafficPan85(a.r);soundBurst45(audio.currentTime+.006,720,.16,v,pan);trafficTone85(145,v*.55,.18,pan,'triangle',92);soundBurst45(audio.currentTime+.29,540,.18,v*.75,pan);trafficTone85(95,v*.38,.24,pan,'triangle',70,.55);soundBurst45(audio.currentTime+.62,390,.20,v*.66,pan);}}
if(near&&phase>=790&&phase<1150&&t-q.last<1400&&t-q.spitAt>period-1400){q.spitAt=t;q.spits++;q.from=shop84.worldToLocal(a.hh.localToWorld(new T.Vector3(0,-.045,.13)));q.to=new T.Vector3(benyDrain84.position.x+(idx-1.5)*.045,.074,benyDrain84.position.z+.02*Math.sin(idx));if(play&&audio?.state==='running')soundBurst45(audio.currentTime+.006,1180,.105,.065*amb62.value*(voicePriority59(t)?.25:1),trafficPan85(a.r));}
for(const [i,o] of q.drops.entries()){const u=(t-q.spitAt-i*30)/390;o.visible=!!q.from&&u>=0&&u<1;if(o.visible){o.position.copy(q.from).lerp(q.to,u);o.position.y+=Math.sin(Math.PI*u)*.08;o.position.x+=(i-2)*.022*u;}}
if(q.to&&t-q.spitAt>=390&&t-q.spitAt<650){const m=q.marks[(q.spits-1)%q.marks.length];m.position.set(q.to.x,.073,q.to.z);m.rotation.z=q.spits*.86;m.visible=true;}
}}
const ash84=Array.from({length:8},(_,i)=>{const a=new T.Mesh(new T.SphereGeometry(.012+i%3*.004,5,4),mat(i%2?0x777777:0x9a9892));shop84.add(a);a.visible=false;return a;});
for(let i=0;i<5;i++){const x=-3.85+i*.31;box84(x,2.13,-5.7,.24,.49,.09,[0x343b38,0x434044,0x555044,0x212226,0x40382e][i]);box84(x,2.38,-5.7,.10,.08,.07,0x6e6a60);}

const davidLine84='Zdar! Chceš nějaký spreje kámo? Klidně se rozhlídni a pak mi řekni.',benyLine84='Čaau! Pojď za náma. Tak jaká? Povídej, přeháněj! Jinak už to máš nachystaný bro.';
function shopSpeak84(a,t,play=true){if(busyV70(t))return false;const line=a===david84?davidLine84:benyLine84;scoped55(null,()=>sayCZ77(a.r.name,line,t,a===david84?6.90:9.12,play));return true;}
for(const a of [david84,beny84])interaction21.push({name:a.r.name,actor:a,type:'shopnpc84'});
const sprayCans84=[],sprayParts84=new Float32Array(126*3),sprayColors84=new Float32Array(126*3),sprayGeo84=new T.BufferGeometry();sprayGeo84.setAttribute('position',new T.BufferAttribute(sprayParts84,3));sprayGeo84.setAttribute('color',new T.BufferAttribute(sprayColors84,3));const sprayCloud84=new T.Points(sprayGeo84,new T.PointsMaterial({size:.095,vertexColors:true,transparent:true,opacity:.67,depthWrite:false}));sprayCloud84.frustumCulled=false;shop84.add(sprayCloud84);sprayCloud84.visible=false;
for(let i=0;i<21;i++){const g=new T.Group();shop84.add(g);g.visible=false;const col=canPalette84[i%canPalette84.length];const can=new T.Mesh(new T.CylinderGeometry(.065,.065,.28,10),mat(0xc7c8c3));g.add(can);const cap=new T.Mesh(new T.CylinderGeometry(.067,.067,.054,10),mat(col));cap.position.y=.16;g.add(cap);sprayCans84.push({g,col,vel:new T.Vector3(),spin:0});for(let j=0;j<6;j++){const c=new T.Color(col);sprayColors84.set([c.r,c.g,c.b],(i*6+j)*3);}}
const machineAction84={type:'spray84',name:'Automat na spreje'};
let sprayAt84=-1e9,shopGreet84=false,benyGreet84=false;
function machineNear84(){const [x,z]=local84(camera.position.x,camera.position.z);return game16&&z>.1&&z<3.0&&Math.hypot(x-.1,z-.32)<2.35;}
function machineAim84(){if(!machineNear84())return false;const p=world84(.1,.32),v=new T.Vector3();camera.getWorldDirection(v);return v.x*(p[0]-camera.position.x)+v.z*(p[1]-camera.position.z)>.35;}
function sprayBurst84(t=performance.now()){if(t-sprayAt84<12000)return true;sprayAt84=t;for(const [i,c] of sprayCans84.entries()){c.g.visible=true;c.g.position.set(.10+(i%3-1)*.12,.78+i*.014,.46);c.g.rotation.set(i*.65,i*.44,0);c.vel.set((Math.random()-.5)*1.9,.65+Math.random()*1.75,1.05+Math.random()*1.9);c.spin=(Math.random()-.5)*15;}sprayCloud84.visible=true;return true;}
function shopTick84(t,dt){if(!shopReady84)return;graffCough94(t);wallFlyTick94(t);
 const inside=insideShop84(camera.position.x,camera.position.z),near=Math.hypot(beny84.r.position.x-camera.position.x,beny84.r.position.z-camera.position.z)<3.05;
 if(!inside)shopGreet84=false;if(!near)benyGreet84=false;
 if(game16&&!orbit&&menu16.hidden&&!act21){if(inside&&!shopGreet84&&shopSpeak84(david84,t))shopGreet84=true;else if(!inside&&near&&!benyGreet84&&shopSpeak84(beny84,t))benyGreet84=true;}
 for(const s of smokes84){const pos=s.cig.getWorldPosition(new T.Vector3());const near=pos.distanceTo(camera.position)<18;for(const [i,p] of s.puffs.entries()){const u=((t+i*510)%4900)/4900;p.visible=near;p.position.set(pos.x+Math.sin(i+u*5)*u*.5,pos.y+u*1.6,pos.z+.1+Math.cos(i+u*4)*u*.44);p.scale.setScalar(.08+u*(s.joint?.9:.48));p.material.opacity=(s.joint?.38:.23)*Math.sin(Math.PI*u);}}
 const phase=(t%9700)/9700,ashPhase=(phase-.64)*4.5;
 const ashPose=ashPhase>=0&&ashPhase<1;
 beny84.arms[1].rotation.x=ashPose?-.12-.13*Math.sin(ashPhase*Math.PI*2):-.86;
 const cig=smokes84[1].cig;
 if(ashPose){beny84.arms[1].add(cig);cig.position.set(.03,-.31,.2);cig.rotation.set(.7,0,0);}else{beny84.hh.add(cig);cig.position.set(.044,-.053,.145);cig.rotation.set(0,0,0);}
 const originAsh84=ashPose?shop84.worldToLocal(cig.localToWorld(new T.Vector3(0,0,.101))):null;for(const [i,a] of ash84.entries()){const u=ashPhase-i*.065;a.visible=!!originAsh84&&u>0&&u<.65;if(a.visible){const k=u/.65,landx=benyDrain84.position.x+(i%3-1)*.06,landz=benyDrain84.position.z+Math.sin(i)*.07;a.position.set(T.MathUtils.lerp(originAsh84.x,landx,k),.085+(originAsh84.y-.085)*(1-k*k),T.MathUtils.lerp(originAsh84.z,landz,k));}}
 const age=t-sprayAt84;if(age>=12000){for(const c of sprayCans84)c.g.visible=false;sprayCloud84.visible=false;return;}
 for(const [i,c] of sprayCans84.entries()){c.vel.y-=9.8*dt;c.g.position.addScaledVector(c.vel,dt);if(c.g.position.y<.10){c.g.position.y=.10;c.vel.y=Math.abs(c.vel.y)*.33;c.vel.x*=.86;c.vel.z*=.86;c.spin*=.94;}c.g.rotation.x+=c.spin*dt;c.g.rotation.z+=c.spin*.61*dt;for(let j=0;j<6;j++){const u=((age+j*133+i*59)%790)/790,p=c.g.position;const k=(i*6+j)*3;if(i%3===0){sprayParts84[k]=p.x+Math.cos(i+u*2)*u*.95; sprayParts84[k+1]=p.y+.13+u*.44; sprayParts84[k+2]=p.z+Math.sin(i+u*2)*u*.95;}else sprayParts84[k+1]=-20;}}
 sprayGeo84.attributes.position.needsUpdate=true;
}
function imageGraff84(name,kind,onload){const im=new Image();im.onload=()=>{const colors=kind==='smile'?[[27,137,231],[225,67,142],[91,191,73],[244,188,51]]:[null];for(const color of colors){const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');const w=im.naturalWidth,h=im.naturalHeight;if(kind==='smile')g.drawImage(im,w*.10,h*.24,w*.79,h*.74,0,0,512,512);else g.drawImage(im,w*.02,h*.08,w*.94,h*.87,0,0,512,512);const a=g.getImageData(0,0,512,512),d=a.data;for(let i=0;i<d.length;i+=4){const r=d[i],gr=d[i+1],b=d[i+2],x=(i/4%512)/512,y=Math.floor(i/4/512)/512;if(kind==='smile'){const blue=b>r+22&&b>gr*.9&&b>55;const black=Math.max(r,gr,b)<85&&((x-.51)/.49)**2+((y-.53)/.54)**2<1;if(blue){const k=.53+.48*Math.max(r,gr,b)/255;d[i]=color[0]*k;d[i+1]=color[1]*k;d[i+2]=color[2]*k;}else if(!black)d[i+3]=0;}else{const max=Math.max(r,gr,b),min=Math.min(r,gr,b);if(max-min>55||y<.025||y>.98)d[i+3]=0;else{const s=(r+gr+b)/3;d[i]=d[i+1]=d[i+2]=s;}}}g.putImageData(a,0,0);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;onload(tx);}};im.src='../v84/'+name+'.webp';}
let smileIdx84=0;imageGraff84('smile84','smile',tx=>face84(-10.9+1.48*smileIdx84++,1.28,.31,1.38,1.75,tx));
for(const [i,n] of ['gee','30´s'].entries())for(const s of [-1,1])tagPlane94(n,s*1.235,.98,-3.75,2.45,.62,'#ddd7c8',s*Math.PI/2,trams29[i].a,i+2);
shopReady84=true;addMap51('Graffshop · Kopečná','graff84');

// V91: compact Pantograff Art Store at Dornych, a separate shop in a rail viaduct by Pětka.
const panto91=new T.Group();panto91.name='Pantograff · Dornych';scene.add(panto91);
const pB91=(x,y,z,w,h,d,m,solid=false)=>{const a=bx29(panto91,x,y,z,w,h,d,m,true);if(solid)solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);return a;};
const brick91=0x9a6346, dark91=0x282728, trim91=0x6a7165;
pB91(30.2,.085,-40.5,10.6,.17,9.3,0xb7af9c);pB91(31.5,.15,-40.5,6.1,.10,5.94,0x89745d);
pB91(34.15,1.85,-40.5,.31,3.7,6.1,brick91,true);
for(const z of [-43.45,-37.55])pB91(31.45,1.85,z,5.76,3.7,.32,brick91,true);
for(const [z,d] of [[-42.61,1.68],[-38.39,1.68]]){pB91(28.60,1.85,z,.30,3.70,d,brick91,true);pB91(28.41,.24,z,.095,.48,d,trim91);}
pB91(28.6,3.32,-40.5,.30,.76,2.52,brick91);
for(const z of [-41.56,-39.44])pB91(28.40,1.14,z,.22,2.28,.19,dark91);
for(let i=0;i<14;i++){const a=i*Math.PI/14,b=(i+1)*Math.PI/14;const z1=-40.5+1.12*Math.cos(a),z2=-40.5+1.12*Math.cos(b),y1=2.28+.58*Math.sin(a),y2=2.28+.58*Math.sin(b);rod29(panto91,[28.39,y1,z1],[28.39,y2,z2],.14,dark91);}
board('PANTOGRAFF.',28.37,2.93,-40.5,2.72,.42,'#202021','#ffffff',-Math.PI/2);
for(const z of [-42.30,-38.70])board('ART STORE · BRNO',28.39,1.51,z,1.10,.78,'#f1ede0','#252525',-Math.PI/2);
 // Brick joints on the street-facing side; little black frame and two white information boards.
for(const [z,d] of [[-42.61,1.68],[-38.39,1.68]])for(let i=0;i<14;i++){const y=.52+i*.21;pB91(28.435,y,z,.014,.017,d,0x5d493c);for(let j=z-d/2+.24+(i%2)*.12;j<z+d/2-.05;j+=.36)pB91(28.427,y+.108,j,.016,.196,.016,0x5d493c);}
pB91(31.5,3.46,-40.5,5.79,.15,5.92,0x46423c);for(let z=-43.0;z<-37.8;z+=.7)pB91(31.5,3.27,z,5.62,.17,.19,0x29282a);
for(const z of [-42.65,-38.35])pB91(31.47,3.14,z,4.36,.055,.12,new T.MeshStandardMaterial({color:0xf9eed1,emissive:0xffe6a2,emissiveIntensity:1.6}));
 // Overhead rail bed on a short compressed viaduct.
pB91(31.5,3.92,-40.5,6.86,.68,22.0,0x79756a);
for(const z of [-50.6,-30.4])pB91(31.5,1.86,z,6.86,3.72,1.0,brick91,true);
for(const x of [30.74,32.26])pB91(x,4.39,-40.5,.11,.11,22.2,0xa7aaa2);
const sleepersP91=new T.InstancedMesh(new T.BoxGeometry(2.15,.095,.22),mat(0x5d544d),38),pDummy91=new T.Object3D();
for(let i=0;i<38;i++){pDummy91.position.set(31.5,4.28,-51.3+i*.58);pDummy91.updateMatrix();sleepersP91.setMatrixAt(i,pDummy91.matrix);}panto91.add(sleepersP91);
const overhead91=new T.Group();overhead91.name='Vlak nad Pantograffem';scene.add(overhead91);for(const off of [-3.45,3.45]){bx29(overhead91,0,1.35,off,2.15,2.10,6.72,0xd7d9d3);bx29(overhead91,0,.68,off,2.20,.46,6.78,0x3e6081);bx29(overhead91,0,2.48,off,2.05,.22,6.72,0x646a67);for(const x of [-1.08,1.08])for(let n=0;n<5;n++)bx29(overhead91,x,1.62,off+(n-2)*1.12,.025,.59,.78,0x344c56);}
 // Densely packed rows of paint, markers, sketchbooks and a wooden counter. Instancing preserves mobile performance.
let cansP91=[];const palP91=[0xcb3331,0xe89d24,0xf5c842,0x769a4b,0x29a8ad,0x2d61aa,0x9a569b,0x292b2e,0xece7e1];
for(const z of [-43.00,-38.00]){pB91(31.42,1.35,z,4.65,2.55,.18,0x484742);solids.push([29.02,33.78,z-.26,z+.26]);for(let row=0;row<6;row++){const y=.28+row*.36;pB91(31.42,y,z+(z<-40?.12:-.12),4.63,.045,.45,0xa8a397);for(let j=0;j<21;j++)cansP91.push([29.29+j*.209,y+.16,z+(z<-40?.22:-.22),(j+row*2)%palP91.length]);}}
const canP91=new T.InstancedMesh(new T.CylinderGeometry(.066,.066,.235,8),new T.MeshStandardMaterial({color:0xffffff,roughness:.7}),cansP91.length),capP91=new T.InstancedMesh(new T.CylinderGeometry(.068,.068,.050,8),new T.MeshStandardMaterial({color:0xffffff,roughness:.68}),cansP91.length);
for(const [i,[x,y,z,k]] of cansP91.entries()){pDummy91.position.set(x,y,z);pDummy91.updateMatrix();canP91.setMatrixAt(i,pDummy91.matrix);canP91.setColorAt(i,new T.Color(0x6e6e72));pDummy91.position.y+=.14;pDummy91.updateMatrix();capP91.setMatrixAt(i,pDummy91.matrix);capP91.setColorAt(i,new T.Color(palP91[k]));}panto91.add(canP91,capP91);
pB91(32.80,.64,-40.2,.75,1.12,2.35,0xc0ad89,true);pB91(32.80,1.23,-40.2,.93,.12,2.48,0xb39265);
for(let i=0;i<6;i++)pB91(32.38,1.31,-40.85+.24*i,.18,.10,.17,palP91[i]);
board('BARVY · FIXY · SKICÁKY',34.0,2.52,-40.5,2.9,.45,'#222225','#eeeadd',-Math.PI/2);
const pantoSeller91=ondra77;
let pantoGreet91=false,lastPanto91=-1e9;
function pantoTick91(t,play=true){const phase=(t/23000+.17)%1;overhead91.position.set(31.5,4.40,-58+phase*35);overhead91.visible=phase>.05&&phase<.94;
 const p=camera.position,here=insidePanto91(p.x,p.z);if(!here)pantoGreet91=false;if(here&&game16&&!orbit&&menu16.hidden&&!pantoGreet91&&t-lastPanto91>14000&&!busyV70(t)){if(pantoSeller91.r.visible&&!isChosen40(pantoSeller91))scoped55(pantoSeller91.r,()=>ondraAsk77(t,play));}}
addMap51('Pantograff · Dornych pod viaduktem','panto91');


// V92 compact fictional Brno vignettes. No real-person likenesses.
const world92=new T.Group();world92.name='Podchod, Zelňák a Petrov';scene.add(world92);
const wb92=(x,y,z,w,h,d,m,solid=false)=>{const a=bx29(world92,x,y,z,w,h,d,m,false);if(solid)solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);return a;};
wb92(-35.0,.045,-71.8,7.2,.09,9.7,0xb6b0a5); // open pedestrian route
wb92(-36.0,.035,-80.6,15.4,.07,10.05,0xb5ab96);wb92(-43,.033,-86.1,10.7,.07,10.0,0xa9a292);
function stall92(x,z,col,label){wb92(x,.55,z,2.4,1.05,1.45,0x72583d,true);wb92(x,1.14,z,2.65,.18,1.70,0xb99863);for(const dx of [-1.17,1.17])for(const dz of [-.64,.64])wb92(x+dx,2.02,z+dz,.09,2.03,.095,0x4c4943);wb92(x,2.84,z,2.81,.16,1.95,col);board(label,x,2.50,z+.93,2.52,.35,'#f1e2bd','#352d25');for(let i=0;i<10;i++)ovalLocal(world92,[.095,.095,.095],[x-.96+(i%5)*.43,1.29,z-.32+Math.floor(i/5)*.42],i%3===0?0xc04535:i%3===1?0x8eaa3e:0xe9a544);}
stall92(-40.8,-79.2,0xa54635,'JABLKA • HRUŠKY');stall92(-40.8,-82.55,0x5b7d5f,'ZELENINA');stall92(-32.2,-82.15,0x38647c,'ZELENINA • BRAMBORY');
const bowl92=new T.Mesh(new T.CylinderGeometry(.87,.75,.32,16),mat(0x858074));bowl92.position.set(-36.9,.18,-81.4);world92.add(bowl92);solids.push([-37.7,-36.1,-82.2,-80.6]);const water92=new T.Mesh(new T.CircleGeometry(.65,20),new T.MeshStandardMaterial({color:0x688f99,roughness:.22}));water92.rotation.x=-Math.PI/2;water92.position.set(-36.9,.35,-81.4);world92.add(water92);
wb92(-43.8,.35,-90.0,10.0,.7,.25,0x8a867c,true);for(const x of [-48.3,-39.2])wb92(x,.44,-87.6,.19,.88,4.7,0x67675f,true);for(const z of [-88.1])for(const x of [-46.1,-41.6]){wb92(x,.44,z,2.0,.14,.53,0x786044,true);wb92(x,.88,z-.22,2.0,.17,.13,0x786044);}board('PETROV • VYHLÍDKA',-43.9,1.48,-89.71,3.15,.42,'#424b45','#f5e1b4');
const locals92=[];function adult92(name,x,z,yaw,shirt,lines){const a=person(x,z,.1,locals92.length+1,'street',yaw);a.r.name=name;tint51(a,shirt,0xc49b7b,0x33343b);note51(a,name,1.93);actors55.push(a.r);interaction21.push({actor:a,name,type:'street'});locals92.push({a,name,lines,last:-99999,n:0});return a;}
const rev92=adult92('Revizor bez lístku',-36.85,-70.3,1.45,0x1e4c67,['Šalinkartu, kemo! Já ji teda taky nemám.','Bez lístku? Tak jsme tu dva, do prdele.']);
const busk92=adult92('Pouliční maestro',-33.14,-72.15,-1.5,0xa25642,['Čtyři tóny hraju už třetí den. To je underground!','Ne, kemo, drobáky ne. Dones mi záchod.']);plank(busk92.b,[.28,.34,.10],[0,.25,.13],0x72512f);
const escal92=adult92('Čekatel u eskalátoru',-33.25,-75.1,-1.5,0x717152,['Kurva, čekám tu od úterý a furt to nejede!','Já tu umřu na stáří, než mě to vyveze.']);
const tur92=adult92('Ztracený výletník',-36.65,-67.2,.7,0x425a75,['Prosím, kde je brněnský metro?','Ty vole, já už jsem pod zemí, tak kde to sakra je?']);
const apple92=adult92('Jablíčkovej Venca',-42.3,-79.3,1.4,0x5e7441,['Jabka lokální, kemo! Půlku sem sežral.','To je bio. Aspoň myslím. Už mě z toho sere břicho.']);
const veg92=adult92('Prodavačka s koštětem',-42.3,-82.55,1.45,0x985e57,['Ty hajzle okřídlený, vrať mi rohlík!','Zelenina? To je lokální, ne předražený, kemo!']);
const odd92=adult92('Bramborář',-30.8,-82.1,-1.4,0x554575,['Brambory, kemo! Dneska levný, zejtra za zlatý prase!','Dám ti kilo cibule zdarma. Budeš brečet ještě na Petrově.']);
const viewTur92=adult92('Lovec brněnského moře',-46.0,-85.15,.4,0x3e7691,['Tam je určitě moře! Nebo Špilas. Je mi to už fuk.','Vyhlížím šalinu do Splitu. Prej má hodinu zpoždění.']);
const foto92=adult92('Fotograf do země',-41.10,-85.3,-.25,0x442d37,['Všichni sýr! Sakra, zase mám fotku bot.','To je umění, kemo. Dělej, že se ti to líbí.']);plank(foto92.arms[1],[.12,.11,.14],[.015,-.26,.14],0x202327);
const bird92=new T.Group();world92.add(bird92);ovalLocal(bird92,[.15,.12,.23],[0,0,0],0x82858a);ovalLocal(bird92,[.10,.10,.10],[0,.09,.16],0x727c83);ovalLocal(bird92,[.033,.027,.077],[0,.045,.24],0xb58a52);const roll92=ovalLocal(bird92,[.055,.045,.12],[0,-.015,.29],0xd4a263);const wing92=[-1,1].map(s=>ovalLocal(bird92,[.22,.034,.105],[s*.18,.015,-.01],0x676e77));
// Funny spilled bin and an NPC trying to work out whether it's chocolate.
const spill92=new T.Object3D(),bin92=new T.Object3D();
const binGuy92=adult92('Expert na hnědou hmotu',-34.10,-73.9,-1.6,0x77734e,['Kemo, to je čokoláda, nebo průser?','Já bych to nezkoušel. Minule jsem byl tři dny na hajzlu.']);
let lastSpoken92=-99999;function worldTick92(t){let p=camera.position;if(!game16||orbit||!menu16.hidden)return;let near=Math.hypot(p.x+38,p.z+79);if(near>27){bird92.visible=false;return;}const u=t/1000;bird92.visible=near<25;bird92.position.set(-40.5+2.5*Math.cos(u*1.72),1.44+.42*Math.sin(u*2.7),-81.0+1.35*Math.sin(u*1.72));bird92.rotation.y=-u*1.72;for(const [i,w] of wing92.entries())w.rotation.z=(i?1:-1)*.70*Math.sin(u*13);veg92.arms[0].rotation.x=-.8+.45*Math.sin(u*4);apple92.arms[1].rotation.x=-.3-.42*Math.max(0,Math.sin(u*1.5));foto92.arms[1].rotation.x=-.55-.65*Math.max(0,Math.sin(u*1.2));rev92.b.rotation.y=.08*Math.sin(u*2.5);if(t-lastSpoken92<9500||busyV70(t)||act21)return;const a=locals92.map(q=>({q,d:Math.hypot(q.a.r.position.x-p.x,q.a.r.position.z-p.z)})).filter(({q,d})=>q.a.r.visible&&d<2.2&&t-q.last>35000).sort((a,b)=>a.d-b.d)[0]?.q;if(a){a.last=t;lastSpoken92=t;const line=a.lines[a.n++%a.lines.length];sayNew92(a.name,line,t,Math.min(5,Math.max(2.4,line.length*.065)),true,1.0,1.0);}}
addMap51('Zelňák · tržiště','zelnak92');addMap51('Petrov · vyhlídka','petrov92');

// Club audio, spatial traffic, and smooth speech ducking.
const musicNodes85=new Map();let musicRetry85=0,stageGain85=0,stageMixAt85=0,stageTrack85='rap',zoneBlend89=1;
function musicLevel85(el,value,attack=.12){if(!el)return;const v=T.MathUtils.clamp(value,0,1);let n=musicNodes85.get(el);if(n===undefined&&audio&&audio.state==='running'&&typeof audio.createMediaElementSource==='function'){try{const source=audio.createMediaElementSource(el),gain=audio.createGain();gain.gain.value=v;source.connect(gain);gain.connect(audio.destination);el.volume=1;el.muted=false;n={gain,source};musicNodes85.set(el,n);}catch{musicNodes85.set(el,null);n=null;}}if(n){n.gain.gain.setTargetAtTime(v,audio.currentTime,attack);}else try{el.volume=v;el.muted=false;}catch{}}
function audioReady85(){if(!audio){const A=window.AudioContext||window.webkitAudioContext;if(A){audio=window.fbbAudio85??new A();amp=audio.createGain();amp.gain.value=0;amp.connect(audio.destination);noise=audio.createBuffer(1,Math.floor(audio.sampleRate*.24),audio.sampleRate);let v=noise.getChannelData(0);for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;}}if(audio&&audio.state!=='running')audio.resume().catch(()=>{});}
function startStage85(){try{audioReady85();startTechno87();}catch{}const el=rapRecord57,alt=beat56;musicLevel85(el,.27,.05);musicLevel85(alt,0,.05);
if(el){el.loop=true;el.play().then(()=>{stageTrack85='rap';}).catch(()=>{stageTrack85='beat';if(alt)alt.play().catch(()=>{});});}
if(alt){alt.loop=true;alt.play().catch(()=>{});}}
function clubAudioZone85(x,z){return x>-20&&x<36&&z>-26&&z<9.5;}
function targetMusic85(d,foreground,wc=false,overview=false,zone=true){const base=overview?.035:zone?(.19+.31/(1+(d/14)**2)):.145;const strength=base*(wc?.52:1)*mMusic62.value/.73;return T.MathUtils.clamp(strength*(foreground?.17:1),0,.68);}
function stageMix85(t){if(!music||!game16||!menu16.hidden){musicLevel85(rapRecord57,0);musicLevel85(beat56,0);return;}
const p=camera.position,d=Math.hypot(p.x-25.75,p.z+12.6),foreground=voicePriority59(t)||(!mcClip20.paused&&dist55(mc12.r)<5.4),zone=clubAudioZone85(p.x,p.z);
if(t>musicRetry85&&((zone&&rapRecord57.paused&&beat56.paused)||(!zone&&beat56.paused))){musicRetry85=t+2200;startStage85();}
const localRadio=!streetRap80.paused&&dist55(stationSpeaker80)<10;const target=targetMusic85(d,foreground,firstWC42(),orbit,zone)*(inRoom87()?.09:1)*(localRadio&&!zone?.33:1);
const elapsed=Math.max(.016,Math.min(.5,(t-stageMixAt85)/1000));stageMixAt85=t;stageGain85+=(target-stageGain85)*(1-Math.exp(-elapsed/(foreground?.14:.58)));const rap=stageTrack85==='rap'&&!rapRecord57.paused;
zoneBlend89+=(Number(zone)-zoneBlend89)*(1-Math.exp(-elapsed/.40));const insideRap=rap?zoneBlend89:0;const haveBeat=!beat56.paused;const rapMix=haveBeat?insideRap:rap?1:0;musicLevel85(rapRecord57,rapMix*stageGain85,foreground?.075:.28);musicLevel85(beat56,haveBeat?(1-rapMix)*stageGain85:0,foreground?.075:.28);
if(currentV48?.el&&currentV48.el.volume<.94)currentV48.el.volume=.94;
if(!mcClip20.paused)musicLevel85(mcClip20,.48);
if(amp&&audio&&audio.state==='running')amp.gain.setTargetAtTime(0,audio.currentTime,.04);
}
let trafficGraph85=null,nextTraffic85=0,nextHorn85=0,nextBell85=0,nextClack85=0;
function trafficPan85(o){const p=o.position,d=Math.hypot(p.x-camera.position.x,p.z-camera.position.z);return T.MathUtils.clamp(((p.x-camera.position.x)*Math.cos(yaw)-(p.z-camera.position.z)*Math.sin(yaw))/Math.max(3,d),-.9,.9);}
function trafficTone85(hz,vol,len,pan=0,wave='sine',endHz=hz,delay=0){if(!audio||audio.state!=='running'||vol<.001)return;const at=audio.currentTime+.006+delay,o=audio.createOscillator(),g=audio.createGain(),p=audio.createStereoPanner?.();o.type=wave;o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(Math.max(20,endHz),at+len*.85);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(Math.max(.001,vol),at+.024);g.gain.exponentialRampToValueAtTime(.0001,at+len);if(p){p.pan.value=pan;o.connect(g).connect(p).connect(audio.destination);}else o.connect(g).connect(audio.destination);o.start(at);o.stop(at+len+.02);}
function trafficSound85(t){if(!audio||audio.state!=='running'||t<nextTraffic85)return;nextTraffic85=t+160;
const here=game16&&!orbit&&menu16.hidden,p=camera.position,near=ls=>ls.reduce((best,o)=>!best||Math.hypot(o.position.x-p.x,o.position.z-p.z)<Math.hypot(best.position.x-p.x,best.position.z-p.z)?o:best,null);
const car=near([...driving16,...roadTraffic17].map(o=>o.g)),tram=near(trams29.map(o=>o.a));
const dist=o=>o?Math.hypot(o.position.x-p.x,o.position.z-p.z):999,dc=dist(car),dr=dist(tram),talk=voicePriority59(t),duck=talk?.45:1,amb=amb62.value,indoors=firstBar32()||firstWC42(),muffle=indoors?.40:1;
if(!trafficGraph85){const loop=(type,hz)=>{const o=audio.createOscillator(),g=audio.createGain(),p=audio.createStereoPanner?.();o.type=type;o.frequency.value=hz;g.gain.value=0;if(p)o.connect(g).connect(p).connect(audio.destination);else o.connect(g).connect(audio.destination);o.start();return {o,g,p};};trafficGraph85={car:loop('triangle',83),tram:loop('sine',135)};}
for(const [k,obj,d,base] of [['car',car,dc,78],['tram',tram,dr,135]]){const q=trafficGraph85[k],gain=here?amb*duck*muffle*(k==='car'?.048:.038)/(1+(d/9)**2):0;q.g.gain.setTargetAtTime(gain,audio.currentTime,.21);q.o.frequency.setTargetAtTime(base+12*Math.sin(t*.003)+(d<7?28:0),audio.currentTime,.18);if(q.p&&obj)q.p.pan.setTargetAtTime(trafficPan85(obj),audio.currentTime,.18);}
if(!here)return;
if(car&&dc<17&&t>nextHorn85){nextHorn85=t+13000+Math.random()*12000;const v=.13*amb*duck*muffle*(1-dc/21),pan=trafficPan85(car);trafficTone85(415,v,.31,pan,'triangle',407);trafficTone85(520,v*.58,.30,pan,'triangle',510);}

if(tram&&dr<13&&t>nextClack85){nextClack85=t+420;const v=.14*amb*duck*muffle*(1-dr/15);soundBurst45(audio.currentTime+.006,520,.11,v,trafficPan85(tram));}
}

// Dispatcher relocation and a non-graphic, fictional slapstick cutaway.
const dispatcherP85=safeSpot83([[4.05,-39.55],[4.2,-40.0],[3.6,-39.5]],(x,z)=>!collidesMap77(x,z));
dispatch41.r.position.set(dispatcherP85[0],.24,dispatcherP85[1]);dispatch41.r.rotation.y=.35;dispatch41.x=dispatcherP85[0];dispatch41.z=dispatcherP85[1];
const paddle85=new T.Group();dispatch41.arms[1].add(paddle85);paddle85.position.set(.01,-.30,.16);
limb(paddle85,[0,0,0],[0,.24,.02],.017,0x2d3536);
for(const [r,depth,z,color] of [[.11,.032,.019,0xedece2],[.076,.007,.039,0x319c55],[.076,.007,-.001,0x319c55]]){const disc=new T.Mesh(new T.CylinderGeometry(r,r,depth,24),mat(color));disc.rotation.x=Math.PI/2;disc.position.set(0,.255,z);paddle85.add(disc);}
function dispatcherWave85(t){if(!dispatch41.r.visible||isChosen40(dispatch41)||brawl21?.n===dispatch41)return;const phase=(t%8500)/8500;const wave=phase<.53?Math.sin(Math.PI*phase/.53):0;dispatch41.arms[1].rotation.z=-.42-1.10*wave+.19*Math.sin(t*.009)*wave;dispatch41.arms[1].rotation.x=-.26-.53*wave;}
const crashHome85=[-4.86,10.64],wallZ85=9.36;
// A short wall section beside the existing south facade, leaving the rest of the sidewalk open.
const crashWall85=box(crashHome85[0],1.02,wallZ85,2.52,2.04,.24,0x9b9589,true);crashWall85.name='Nízká zeď u Úzké – kreslená scénka';
box(crashHome85[0],2.08,wallZ85,2.60,.10,.32,0xc2b8a5,true);indexSolids77();
const politician85=person(crashHome85[0],crashHome85[1],.035,3,'street',.14);
politician85.r.name='Tomio Okamura · herní parodie';politician85.r.scale.set(1.05,1.05,1.05);
tint51(politician85,0x28354d,0xc2a283,0x333d4b);politician85.hh.children[1].visible=false;
ovalLocal(politician85.hh,[.133,.075,.113],[0,.085,-.024],0x27282b);
for(let j=0;j<5;j++)ovalLocal(politician85.hh,[.016,.031,.051],[(j-2)*.036,.135,-.024],0x333538);
plank(politician85.b,[.097,.242,.043],[0,.324,.126],0xf3eee3);
for(const d of [-1,1]){plank(politician85.b,[.048,.165,.025],[d*.056,.383,.151],0x324059).rotation.z=d*.26;ovalLocal(politician85.hh,[.033,.008,.013],[d*.055,.043,.104],0x343032);}
plank(politician85.b,[.031,.179,.025],[0,.325,.159],0xb73e43);ovalLocal(politician85.b,[.023,.022,.016],[0,.418,.177],0xa12d36);
const politicianTag85=nameplate20('Tomio Okamura (herní parodie)',()=>politician85.r.position,2.04,'#edcf92',13);
const crashCar85=trafficCar(-17,16.3,2);crashCar85.g.name='Auto – kreslená bouračka';crashCar85.g.visible=false;
const crashPath85=new T.CatmullRomCurve3([[-17,16.3],[-12.5,16.3],[-8.3,15.2],[-5.45,13.2],[-4.86,12.38],[-4.86,11.38]].map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
const slimeCols85=[0x92c847,0x69bb72,0xaacb53,0x4fa98b,0xc3d56b];const slime85=[],splat85=[];
for(let i=0;i<24;i++){const m=new T.Mesh(new T.SphereGeometry(.08+i%4*.012,9,7),new T.MeshStandardMaterial({color:slimeCols85[i%slimeCols85.length],roughness:.36,transparent:true}));scene.add(m);m.visible=false;slime85.push({m,vx:Math.cos(i*2.39)*(1.2+(i%5)*.51),vy:1.0+(i%7)*.34,vz:.65+(i%6)*.42});}
for(let i=0;i<12;i++){const m=new T.Mesh(new T.SphereGeometry(1,10,7),new T.MeshStandardMaterial({color:slimeCols85[i%5],roughness:.48,transparent:true}));m.scale.set(.18+(i%4)*.06,.12+(i%3)*.07,.024);m.position.set(crashHome85[0]+Math.sin(i*2.4)*.70,1.06+Math.cos(i*2.4)*.53,wallZ85+.138);m.visible=false;scene.add(m);splat85.push(m);}
let crashState85=null,crashArmed85=true,crashLast85=-Infinity;
const driverText85='Panebože, pozor! Áááááá!',crashText85='Auuuuuuuu! Jauvajs!';
function crashStart85(t,play=true){if(crashState85)return false;crashState85={start:t,hit:false,cry:false,splat:false};crashArmed85=false;crashLast85=t;crashCar85.g.visible=true;politician85.r.visible=true;politician85.r.scale.set(1.05,1.05,1.05);politician85.r.rotation.set(0,.14,0);politician85.r.position.set(...[crashHome85[0],.035,crashHome85[1]]);scoped55(null,()=>sayCZ77('Řidič',driverText85,t,3.3,play));if(play){trafficTone85(740,.19,1.03,-.35,'sawtooth',1250,1.85);trafficTone85(1570,.06,.85,-.35,'triangle',930,1.95);soundBurst45(audio?.currentTime+.01,2000,.21,.23,-.25);}return true;}
function crashTick85(t,dt,play=true){const d=Math.hypot(camera.position.x-crashHome85[0],camera.position.z-crashHome85[1]);if(d>11&&!crashState85)crashArmed85=true;
if(!crashState85){if(game16&&!orbit&&menu16.hidden&&crashArmed85&&d<7.6&&t-crashLast85>18000&&!busyV70(t)&&!act21&&!drink27&&!brawl21)crashStart85(t,play);return;}
const q=crashState85,e=(t-q.start)/1000,hitAt=3.35,splatAt=3.74;
if(e<hitAt){const u=T.MathUtils.clamp(e/hitAt,0,1)*.84;const pt=crashPath85.getPoint(u),dir=crashPath85.getTangent(u);crashCar85.g.position.copy(pt);crashCar85.g.rotation.y=Math.atan2(-dir.z,dir.x);politician85.arms[0].rotation.x=-.20-.38*Math.max(0,e-2.1);politician85.arms[1].rotation.x=-.16-.62*Math.max(0,e-2.1);}
else{const u=.84+.16*T.MathUtils.clamp((e-hitAt)/.39,0,1),pt=crashPath85.getPoint(u),dir=crashPath85.getTangent(u);crashCar85.g.position.copy(pt);crashCar85.g.rotation.y=Math.atan2(-dir.z,dir.x);
if(!q.hit){q.hit=true;if(play&&audio&&audio.state==='running'){soundBurst45(audio.currentTime+.006,260,.18,.55);soundBurst45(audio.currentTime+.008,1400,.14,.12);trafficTone85(130,.15,.28,0,'triangle',68);}}
if(e<splatAt){const v=T.MathUtils.clamp((e-hitAt)/(splatAt-hitAt),0,1);politician85.r.position.set(crashHome85[0],.035+Math.sin(v*Math.PI)*.52,T.MathUtils.lerp(crashHome85[1],wallZ85+.20,v));politician85.r.rotation.x=-v*.94;politician85.r.scale.set(1.05+v*.45,1.05-v*.52,1.05-v*.62);}
else{if(!q.splat){q.splat=true;politician85.r.visible=false;politicianTag85.visible=false;if(play&&audio&&audio.state==='running'){trafficTone85(225,.19,.26,0,'sine',85);soundBurst45(audio.currentTime+.004,420,.16,.17);}}
const age=e-splatAt;for(const [i,c] of slime85.entries()){c.m.visible=age<6.4;c.m.position.set(crashHome85[0]+c.vx*Math.min(age,1.25),Math.max(.09,1.04+c.vy*age-4.6*age*age),wallZ85+.18+c.vz*Math.min(age,1.6));c.m.scale.set(1+Math.min(1,age)*.30,age>1.3?.48:1,1.0);c.m.material.opacity=T.MathUtils.clamp((6.4-age)/1.3,0,1);}
for(const m of splat85){m.visible=age<6.4;m.material.opacity=T.MathUtils.clamp((6.4-age)/1.3,0,1);}
politicianTag85.visible=false;}
if(!q.cry&&e>3.64&&(!busyV70(t)||!play)){q.cry=true;scoped55(null,()=>sayCZ77('Tomio Okamura (herní parodie)',crashText85,t,2.26,play));}}
if(e>10.2){crashCar85.g.visible=false;for(const a of slime85)a.m.visible=false;for(const a of splat85)a.visible=false;politician85.r.visible=true;politician85.r.position.set(crashHome85[0],.035,crashHome85[1]);politician85.r.scale.set(1.05,1.05,1.05);politician85.r.rotation.set(0,.14,0);politician85.arms[0].rotation.set(-.21,0,0);politician85.arms[1].rotation.set(-.21,0,0);crashState85=null;}}
addMap51('Úzká · kreslená bouračka','crash85');


const voiceBuffers85=new Map();
async function voiceFallback85(q){const el=q.el,active=currentV48;if(!audio||audio.state!=='running'||active?.el!==el||!el.src)return false;active.web85='loading';try{let promise=voiceBuffers85.get(el.src);if(!promise){promise=fetch(el.src).then(r=>{if(!r.ok)throw Error('voice missing');return r.arrayBuffer();}).then(b=>audio.decodeAudioData(b));voiceBuffers85.set(el.src,promise);if(voiceBuffers85.size>32)voiceBuffers85.delete(voiceBuffers85.keys().next().value);}const buffer=await promise;if(currentV48!==active)return false;const source=audio.createBufferSource(),gain=audio.createGain();source.buffer=buffer;source.playbackRate.value=el.playbackRate||1;gain.gain.value=Math.min(.95,active.baseGain94*active.spatialGain94);source.connect(gain).connect(audio.destination);active.webGain94=gain;active.web85='playing';active.webSource=source;active.started=performance.now();source.onended=()=>{if(currentV48===active)currentV48=null;};localUntil21=Math.max(localUntil21,performance.now()+buffer.duration*1000/source.playbackRate.value);source.start();return true;}catch{active.web85=null;voiceBuffers85.delete(el.src);return false;}}

Object.assign(dubbed77,{"Búúú! Jsem lúzr! Všichni mě bijou! Jsem slabá kundička!":["../v88/kouba-narek-v86.mp3",6.936604],"Ha ha ha! Jen křič! Takhle se ke zvířatům ani k holkám nechová!":["../v88/kouba-muz1-v86.mp3",6.934417],"Ha ha ha! Seš jenom pussy!":["../v88/kouba-muz2-v86.mp3",3.348042]});

// V86: fictional sidewalk scene; stylized effects, no real person's likeness.
const koubaHome86=[-9.35,-25.15],kouba86=new T.Group();scene.add(kouba86);
kouba86.name='Kouba (fiktivní postava)';kouba86.position.set(koubaHome86[0],.177,koubaHome86[1]);kouba86.rotation.y=-Math.PI/2;
const kBody86=new T.Group();kouba86.add(kBody86);
const kSkin86=0xcda58a,kTop86=0x5d6371,kShort86=0x474b53,kHair86=0x916137,kBlood86=0x9a3037;
ovalLocal(kBody86,[.133,.15,.13],[0,.186,-.017],kShort86);
const kSpine86=new T.Group();kSpine86.position.set(0,.27,-.015);kSpine86.rotation.x=.25;kBody86.add(kSpine86);
ovalLocal(kSpine86,[.143,.238,.101],[0,.208,0],kTop86);
ovalLocal(kSpine86,[.083,.062,.07],[0,.431,.01],kSkin86);
const kHead86=new T.Group();kHead86.position.set(0,.553,.027);kHead86.rotation.x=.12;kSpine86.add(kHead86);
ovalLocal(kHead86,[.111,.149,.106],[0,0,0],kSkin86);
ovalLocal(kHead86,[.119,.084,.108],[0,.084,-.019],kHair86);
for(let i=0;i<8;i++){const lock=ovalLocal(kHead86,[.028+.004*(i%2),.093+.011*i,.026],[.075-i*.020,.096-i*.010,.085+.002*i],i%3===0?0xa57448:kHair86);lock.rotation.z=.70;}
ovalLocal(kHead86,[.035,.13,.057],[.094,-.008,-.025],0x865933).rotation.z=.15;
ovalLocal(kHead86,[.033,.035,.012],[-.050,-.007,.093],0x695067);
for(const side of [-1,1]){
 const eye=ovalLocal(kHead86,[.023,.014,.014],[side*.048,.015,.099],0xf1dfce);eye.rotation.z=side*.16;
 ovalLocal(kHead86,[.009,.008,.008],[side*.048,.012,.111],0x382d30);
 plank(kHead86,[.047,.008,.009],[side*.052,.049,.105],0x714e31).rotation.z=side*.38;
 ovalLocal(kHead86,[.018,.027,.014],[side*.105,-.002,0],kSkin86);
}
ovalLocal(kHead86,[.019,.025,.025],[0,-.013,.105],kSkin86);
const kMouth86=ovalLocal(kHead86,[.033,.024,.009],[0,-.060,.100],0x593039);
for(const side of [-1,1]){
 const x=side*.089,kn=[side*.116,.61,.255],foot=[side*.148,.095,.412];
 limb(kBody86,[x,.235,.025],kn,.078,kShort86);
 limb(kBody86,kn,[side*.126,.41,.315],.059,kSkin86);
 limb(kBody86,[side*.126,.41,.315],foot,.048,kSkin86);
 ovalLocal(kBody86,[.063,.052,.109],[side*.148,.065,.464],0xd4d0c9);
 limb(kSpine86,[side*.134,.345,.015],[side*.19,.199,.103],.044,kTop86);
 limb(kBody86,[side*.185,.48,.156],[side*.116,.57,.292],.032,kSkin86);
 ovalLocal(kBody86,[.045,.032,.045],[side*.112,.579,.303],kSkin86);
}
// Single winding dark line tattoo on exposed calf.
for(let i=0;i<6;i++)limb(kBody86,[.163+.005*Math.sin(i),.40-i*.046,.337+i*.017],[.163+.005*Math.sin(i+1),.354-i*.046,.354+i*.017],.0055,0x211f20);
for(let i=0;i<9;i++){
 const a=(i*.008-.036),o=ovalLocal(kSpine86,[.018+(i%3)*.008,.013+(i%2)*.012,.006],[a+(i%2)*.035,.09+(i%4)*.054,.102],kBlood86);
 o.rotation.z=i*.78;
}
const kStains86=new T.Group();kouba86.add(kStains86);
for(let i=0;i<13;i++){
 const a=i*2.39996,r=.26+(i%5)*.11;
 const o=ovalLocal(kStains86,[.035+i%4*.015,.003,.045+(i%3)*.018],[Math.cos(a)*r,.004,Math.sin(a)*r+.09],i%3?0x913d3b:0x742f32);
 o.rotation.y=a;
}
const kMen86=[person(koubaHome86[0]-.60,koubaHome86[1]-.80,.177,4,'street',.68),person(koubaHome86[0]-.60,koubaHome86[1]+.82,.177,6,'street',2.45)];
tint51(kMen86[0],0x242f3a,0xcaa88b,0x373b40);tint51(kMen86[1],0x68735c,0xbd9a7f,0x393e42);
kMen86[0].r.name='Fiktivní muž 1';kMen86[1].r.name='Fiktivní muž 2';
for(const m of kMen86){m.mouth.scale.y=.022;m.arms[0].rotation.x=-.76;m.arms[1].rotation.x=-.67;}
const kTag86=nameplate20('Kouba · fiktivní postava',()=>kouba86.position,1.28,'#ebd4aa',12);
const kTears86=[],kSpray86=[],kTMat86=new T.MeshBasicMaterial({color:0x9ecfff,transparent:true,opacity:.83}),kYMat86=new T.MeshBasicMaterial({color:0xe6c343,transparent:true,opacity:.66});
const kDropGeo86=new T.SphereGeometry(1,6,5);
for(let i=0;i<20;i++){const q=new T.Mesh(kDropGeo86,kTMat86);scene.add(q);q.visible=false;kTears86.push(q);}
for(let i=0;i<36;i++){const q=new T.Mesh(kDropGeo86,kYMat86);scene.add(q);q.visible=false;kSpray86.push(q);}
const kPt86=new T.Vector3(),kDest86=new T.Vector3();
const kLines86=['Búúú! Jsem lúzr! Všichni mě bijou! Jsem slabá kundička!','Ha ha ha! Jen křič! Takhle se ke zvířatům ani k holkám nechová!','Ha ha ha! Seš jenom pussy!'];
let kRun86=null,kLast86=-99999,kArmed86=true;
function koubaTick86(t,play=true){
 const d=Math.hypot(camera.position.x-koubaHome86[0],camera.position.z-koubaHome86[1]),near=d<17;
 // Update poses only when the scene can be seen; no new heavy geometry per frame.
 if(near){
  kBody86.rotation.z=.036*Math.sin(t*.042);kSpine86.rotation.x=.25+.053*Math.sin(t*.031);kHead86.rotation.z=.035*Math.sin(t*.039);kMouth86.scale.y=.012+.019*Math.abs(Math.sin(t*.021));
  for(let i=0;i<2;i++){const m=kMen86[i];m.b.rotation.z=.032*Math.sin(t*.013+i);m.hh.rotation.x=.14+.075*Math.sin(t*.014+i);m.mouth.scale.y=.012+.016*Math.abs(Math.sin(t*.016+i));}
  kHead86.updateWorldMatrix(true,false);kHead86.getWorldPosition(kDest86);
  for(let i=0;i<kTears86.length;i++){const q=kTears86[i],u=((t*.0018+i/10)%1),side=i%2?1:-1;kPt86.set(side*.048,.008,.115);kHead86.localToWorld(kPt86);q.position.copy(kPt86).add(new T.Vector3(side*u*.29,-u*u*.44,u*.23));q.scale.set(.008+.004*u,.018+.017*u,.008+.004*u);q.visible=true;}
  for(let i=0;i<kSpray86.length;i++){const q=kSpray86[i],m=kMen86[i%2],u=(t*.0016+(i>>1)/18)%1;kPt86.set(0,.79,.16);m.r.localToWorld(kPt86);q.position.copy(kPt86).lerp(kDest86,u);q.position.y+=.10*Math.sin(Math.PI*u)-.18*u*u;q.position.x+=Math.sin(i*9.17+t*.005)*.045*u;q.position.z+=Math.cos(i*3.47+t*.004)*.063*u;q.scale.set(.012,.012,.024);q.visible=true;}
 }else{for(const q of [...kTears86,...kSpray86])q.visible=false;}
 if(d>10){kArmed86=true;kRun86=null;return;}
 if(!game16||orbit||!menu16.hidden||act21||brawl21||crashState85)return;
 if(!kRun86&&kArmed86&&d<4.2&&t-kLast86>22000&&!busyV70(t)){kRun86={step:0,next:t};kArmed86=false;kLast86=t;}
 if(kRun86&&t>=kRun86.next&&!busyV70(t)){
  const i=kRun86.step,l=kLines86[i],duration=lineLen77(l,[6.8,5.2,2.7][i]);
  scoped55(null,()=>sayCZ77(i===0?'Kouba':('Muž '+i),l,t,duration,play,i===0?1.05:1,i===0?1.15:.89));
  kRun86.next=t+duration*1000+220;kRun86.step++;
  if(kRun86.step===3)kRun86=null;
 }
}


// V87: Upstairs game room, local sports and environmental audio.
const roomFloor87=3.24,roomCX87=10.36,roomCZ87=-10.64;
function inRoom87(x=camera.position.x,z=camera.position.z,y=camera.position.y){return !orbit&&y>4.0&&insideVeranda(x,z);}
function roomWalk87(x,z){
 if(x<8.18||x>12.54||z<-12.40||z>-8.63)return false;
 // Keep the doorway and a generous walking aisle, with collision only on furniture.
 if(x>9.30&&x<11.38&&z>-11.22&&z<-10.16)return false;
 if(x>11.30&&z<-11.71)return false;
 return true;
}
const room87=new T.Group();scene.add(room87);room87.name='Horní klubovna';
function roomBox87(dim,pos,col){return plank(room87,dim,pos,col);}
const rY87=roomFloor87;
roomBox87([1.92,.17,.91],[10.35,rY87+.86,-10.67],0x754c2e);
roomBox87([1.70,.052,.73],[10.35,rY87+.91,-10.67],0x47774d);
for(const x of [9.58,11.12])for(const z of [-11.00,-10.34])roomBox87([.10,.77,.10],[x,rY87+.38,z],0x28292b);
for(const z of [-11.115,-10.225])roomBox87([1.92,.225,.075],[10.35,rY87+.99,z],0x935e36);
for(const x of [9.415,11.285]){
 for(const z of [-10.985,-10.355])roomBox87([.075,.23,.26],[x,rY87+.99,z],0x805034);
 roomBox87([.075,.06,.25],[x,rY87+1.12,-10.67],0x392c22);
 roomBox87([.044,.045,.30],[x,rY87+.94,-10.67],0xddd4c6);
}
roomBox87([.018,.006,.69],[10.35,rY87+.946,-10.67],0xe8ecce);
const centerCircle87=new T.Mesh(new T.RingGeometry(.105,.114,24),new T.MeshBasicMaterial({color:0xe8ecce,side:T.DoubleSide}));room87.add(centerCircle87);centerCircle87.rotation.x=-Math.PI/2;centerCircle87.position.set(10.35,rY87+.942,-10.67);
const rods87=[];
for(let i=0;i<8;i++){
 const rod=new T.Group();room87.add(rod);rod.position.set(9.54+i*.231,rY87+1.08,-10.67);
 limb(rod,[0,0,-.54],[0,0,.54],.017,0xaaaeb5);
 const team=i%4<2?0xa82c37:0x264f9d,count=[1,2,3,3,3,3,2,1][i];
 for(let k=0;k<count;k++){const z=(k-(count-1)/2)*.21;
  plank(rod,[.049,.10,.045],[0,-.028,z],team);
  ovalLocal(rod,[.029,.032,.028],[0,.057,z],team);
  plank(rod,[.056,.032,.045],[0,-.092,z],0x202126);}
 const side=i%4<2?1:-1;limb(rod,[0,0,side*.48],[0,0,side*.60],.029,0x25272a);
 rods87.push(rod);
}
const foosBall87=ovalLocal(room87,[.025,.025,.025],[10.34,rY87+.963,-10.67],0xffe6c6);
const foosPlayers87=[];
for(const [i,x,z,yaw] of [[0,9.89,-9.91,Math.PI],[1,10.81,-9.91,Math.PI],[2,9.89,-11.43,0],[3,10.81,-11.43,0]]){
 const a=person(x,z,rY87,i+1,'street',yaw);a.r.name='Fotbálek · hráč '+(i+1);a.r.scale.setScalar(.91);foosPlayers87.push(a);
 a.arms[0].rotation.x=-1.24;a.arms[1].rotation.x=-1.28;
}
roomBox87([1.04,.36,.60],[11.89,rY87+.19,-12.04],0x6a3548);
roomBox87([1.04,.32,.11],[11.89,rY87+.46,-12.30],0x7f4153);
const roomGuest87=person(11.76,-12.01,rY87+.49,2,'street',Math.PI/2);
roomGuest87.r.name='Hostka v klubovně';roomGuest87.r.rotation.z=-Math.PI/2;roomGuest87.r.scale.setScalar(.68);
tint51(roomGuest87,0x6f3a70,0xd0a489,0x43485e);
roomGuest87.hh.children[1].visible=false;ovalLocal(roomGuest87.hh,[.133,.075,.112],[0,.083,-.021],0x744832);
for(const side of [-1,1])ovalLocal(roomGuest87.hh,[.044,.15,.058],[side*.093,-.064,-.048],0x744832);
for(let i=0;i<2;i++){
 roomBox87([.32,.56,.22],[8.49+i*3.70,rY87+1.53,-12.10],0x24272b);
 for(const y of [rY87+1.42,rY87+1.64])ovalLocal(room87,[.11,.11,.025],[8.49+i*3.70,y,-11.978],0x11151c);
}
const colorLight87=new T.PointLight(0xbc73ff,6,6,2);colorLight87.position.set(10.31,rY87+1.65,-10.77);room87.add(colorLight87);
const colorLightB87=new T.PointLight(0x66cbff,4.0,5,2);colorLightB87.position.set(11.65,rY87+1.55,-9.3);room87.add(colorLightB87);
const neon87=roomBox87([1.54,.035,.045],[10.36,rY87+1.72,-12.27],0x9438da);neon87.material=new T.MeshStandardMaterial({color:0x9438da,emissive:0xa042ff,emissiveIntensity:2.1});neon87.castShadow=false;
board('FOTBÁLEK',10.34,rY87+1.59,-12.29,1.53,.26,'#24202c','#f0cdff');
const roomHaze87=Array.from({length:11},(_,i)=>{const a=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xb6b0c9,transparent:true,opacity:.10,depthWrite:false}));room87.add(a);a.scale.setScalar(.8);return a;});
const techno87=new Audio('../v88/club-techno-v87.mp3');techno87.preload='auto';techno87.loop=true;techno87.volume=0;
let technoGain87=0,technoAt87=0,technoRetry87=0,roomRun87=null,roomArmed87=true,roomLast87=-99999,roomFall87=-1,roomHit87=0,guestSaid87=false;
function startTechno87(){try{techno87.muted=false;musicLevel85(techno87,0,.03);if(techno87.paused)techno87.play().catch(()=>{});}catch{}}
function technoMix87(t){
 const here=game16&&!orbit&&menu16.hidden&&music,inside=inRoom87(),stair=insideYS(camera.position.x,camera.position.z),d=Math.hypot(camera.position.x-roomCX87,camera.position.z-roomCZ87);
 if(here&&techno87.paused&&t>technoRetry87&&(inside||stair)){technoRetry87=t+2000;startTechno87();}
 const target=here?(inside?.38:stair?.075:.022/(1+(d/3.6)**2))*(mMusic62.value/.73)*(voicePriority59(t)?.37:1):0;
 const dt=Math.max(.016,Math.min(.5,(t-technoAt87)/1000));technoAt87=t;
 technoGain87+=(target-technoGain87)*(1-Math.exp(-dt/(voicePriority59(t)?.17:.50)));
 musicLevel85(techno87,T.MathUtils.clamp(technoGain87,0,.56),.10);
}
const ping87=[];
for(const [i,x,z,ry] of [[0,7.56,2.35,Math.PI/2],[1,11.21,2.35,-Math.PI/2]]){
 const a=person(x,z,.035,3+i,'street',ry);a.r.name='';tint51(a,i?0x9b4838:0x396b80,0xc6a080,0x383c46);
 const pad=new T.Group();a.arms[1].add(pad);pad.position.set(0,-.30,.19);
 limb(pad,[0,0,0],[0,.10,.025],.018,0xa37343);
 ovalLocal(pad,[.090,.110,.015],[0,.155,.026],i?0xbe3e31:0x333333);
 ping87.push(a);
}
const pingBall87=ovalLocal(scene,[.027,.027,.027],[9.4,.95,2.35],0xfff3cf);
let pingHit87=-1,pingTime87=0;
function pingTick87(t,play=true){
 const d=Math.hypot(camera.position.x-9.4,camera.position.z-2.35);
 if(d>33&&!orbit)return;
 const phase=t/1000/1.26,h=Math.floor(phase),u=phase-h,side=h%2?1:-1;
 const x=9.4+side*(1.45-2.9*u),z=2.35+.30*Math.sin(phase*Math.PI*.57),y=.82+.48*Math.abs(Math.sin(u*Math.PI*2))+.12*Math.sin(Math.PI*u);
 pingBall87.position.set(x,y,z);
 for(const [i,a] of ping87.entries()){const u1=(phase+i*.5)%1,hit=Math.max(0,1-Math.abs(u1-.15)*5);
  a.r.position.z=2.35+.20*Math.sin(phase*1.9+i);a.b.rotation.x=.13+.08*Math.sin(phase*2+i);
  a.arms[0].rotation.x=-.48;a.arms[1].rotation.x=-.76-.95*hit;a.arms[1].rotation.z=(i?-.34:.34)*hit;a.hh.rotation.y=.13*Math.sin(phase*2+i);
 }
 const half=Math.floor(phase*2);
 if(half!==pingHit87){pingHit87=half;if(play&&d<13&&!orbit&&audio?.state==='running'&&!inRoom87()){
  const v=.12*amb62.value*(voicePriority59(t)?.37:1)/(1+(d/4.5)**2);
  soundBurst45(audio.currentTime+.008,1800,.035,v,side*.14);trafficTone85(920,v*.32,.045,side*.12,'sine',740);
 }}
}
function roomTick87(t,play=true){
 const inside=inRoom87(),near=Math.hypot(camera.position.x-roomCX87,camera.position.z-roomCZ87)<13;
 technoMix87(t);
 if(!near&&!orbit)return;
 const phase=t*.0023;
 for(const [i,a] of roomHaze87.entries()){const u=(t*.00009+i/11)%1;a.position.set(8.7+(i%4)*1.1+.19*Math.sin(phase*.4+i),rY87+.88+u*.88,-11.99+(i%3)*1.06);a.scale.setScalar(.65+u*.89);a.material.opacity=.13*Math.sin(Math.PI*u);}
 colorLight87.intensity=5.4+.8*Math.sin(t*.0028);colorLightB87.intensity=3.8+.6*Math.sin(t*.0016);
 const ballPhase=t*.0021;
 foosBall87.position.set(10.35+.65*Math.sin(ballPhase),rY87+.96,-10.67+.26*Math.sin(ballPhase*1.77));
 for(const [i,rod] of rods87.entries()){rod.position.z=-10.67+.075*Math.sin(phase*1.27+i*.81);rod.rotation.z=.87*Math.sin(phase*2.7+i*1.04);}
 for(const [i,a] of foosPlayers87.entries()){
  if(i===3&&roomFall87>0){const u=T.MathUtils.clamp((t-roomFall87)/700,0,1);a.r.rotation.z=-u*Math.PI/2;a.r.position.y=rY87+.08*u;a.r.position.x=10.81+u*.35;a.b.rotation.x=.04*Math.sin(t*.003)*u;if(u>=1){a.arms[0].rotation.x=-.10;a.arms[1].rotation.x=-.07;}continue;}
  a.b.rotation.x=.14+.06*Math.sin(phase+i);a.hh.rotation.y=.1*Math.sin(phase*1.5+i);a.arms[0].rotation.x=-1.16+.16*Math.sin(phase*2+i);a.arms[1].rotation.x=-1.20+.22*Math.sin(phase*2.5+i);a.mouth.scale.y=.009;
 }
 if(!inside){roomArmed87=true;roomRun87=null;guestSaid87=false;if(roomFall87>0){roomFall87=-1;const a=foosPlayers87[3];a.r.position.set(10.81,rY87,-11.43);a.r.rotation.z=0;}return;}
 rain17.visible=false;
 if(play&&audio?.state==='running'&&t>roomHit87){roomHit87=t+240+Math.random()*390;const v=.10*amb62.value*(voicePriority59(t)?.35:1);soundBurst45(audio.currentTime+.006,950+Math.random()*850,.045,v,.08);if(Math.random()<.30)soundBurst45(audio.currentTime+.045,520,.06,v*.72,-.12);}
 if(!roomRun87&&roomArmed87&&!busyV70(t)&&!kissRun87){roomArmed87=false;roomLast87=t;roomRun87={i:0,next:t};}
 if(roomRun87&&t>=roomRun87.next&&!busyV70(t)&&!kissRun87){
  const i=roomRun87.i,ls=['Jak to hraješ, ty kondo?','Víš hovno, jak se to hraje, ty píčo.','Nehádejte se, mrtky!'];
  if(i<3){const dur=lineLen77(ls[i],2.7);scoped55(null,()=>sayCZ77('Hráč '+(i+1),ls[i],t,dur,play));roomRun87.i++;roomRun87.next=t+dur*1000+330;foosPlayers87[i].mouth.scale.y=.031;}
  else{roomFall87=t;roomRun87=null;if(play&&audio?.state==='running'){trafficTone85(112,.20,.43,0,'sawtooth',48);soundBurst45(audio.currentTime+.03,180,.33,.15);soundBurst45(audio.currentTime+.66,160,.12,.19,.16);} }
 }
 if(!guestSaid87&&!roomRun87&&!busyV70(t)&&!kissRun87&&Math.hypot(camera.position.x-11.76,camera.position.z+12.01)<1.55){guestSaid87=true;scoped55(null,()=>sayCZ77('Hostka','Pojď sem, dám ti pusu!',t,2.8,play));}
}
// Only labelled characters block the player's movement. Anonymous spectators are traversable.
function namedActor87(a){
 if(!a?.r?.visible)return false;
 const n=a.r.name?.trim();
 const generic=/^(?:Fiktivní muž|Fotbálek|Hostka|Návštěvník|Host(?:$|\s)|Druhý host|Chodec|Cestující|U bistra)/i;if(n&&!generic.test(n))return true;
 return tagSet20.some(tag=>{try{return tag.target()===a.r.position&&!generic.test(tag.label);}catch{return false;}});
}
const hidden87=new Set(removedGeom88),hSight87=[dan33.r.position,celka34.r.position,martens35.r.position];
function sightBlocked87(r){const p=r.position;if(p.y>1.3)return false;return hSight87.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<1.45)||(Math.abs(p.x-9.4)<2.13&&Math.abs(p.z-2.35)<.91);}
const generic87=[...groupDan33,...standing18,...cast12.filter(a=>!namedActor87(a)),...friends16,...marker17,...social17.flatMap(q=>[q.a,q.b])];
for(const a of generic87)if(a?.r&&!namedActor87(a)&&(groupDan33.includes(a)||sightBlocked87(a.r))){a.r.visible=false;hidden87.add(a.r);}
for(const a of crowd)if(sightBlocked87(a.root)){a.root.visible=false;hidden87.add(a.root);for(const s of a.wisps)s.visible=false;}
for(const {a,sp} of moreSmoke22)if(hidden87.has(a.root))sp.visible=false;
function keepSight87(){for(const r of hidden87)r.visible=false;for(const a of crowd)if(hidden87.has(a.root))for(const w of a.wisps)w.visible=false;for(const {a,sp} of moreSmoke22)if(hidden87.has(a.root))sp.visible=false;}
let kissRun87=null,kissLast87=-9999;
const seatKiss87=crowd.map(a=>({r:a.root,b:a.upper,hh:a.head,arms:[a.arm],mouth:a.jaw}));
function kissCandidates87(){
 return [...new Set([...interaction21.filter(q=>q.type!=='party61').map(q=>q.actor),...cast77.map(q=>q.a),...cast12,...standing18,...friends16,...pavementCrew,...rasta,...v87OtherAdults(),...seatKiss87,...foosPlayers87,roomGuest87,...ping87])].filter(a=>a?.r?.visible&&a?.arms?.length&&a!==player16&&!isChosen40(a)&&!kids43.includes(a)&&!hidden87.has(a.r)&&Math.abs(a.r.rotation.z)<.75&&a.r!==club77.timo?.r);
}
function v87OtherAdults(){return [...pedestrians17.filter((_,i)=>i!==2&&i!==7),...groupDan33,...rasta,...kMen86,...marker17,...social17.flatMap(q=>[q.a,q.b]),...watchers22.map(q=>q.a),politician85,dan33,celka34,martens35,david84,beny84,nelly85,eliskaNpc];}
function pickKiss87(){
 const p=camera.position,dir=new T.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));let best=null,score=99;
 for(const a of kissCandidates87()){const q=a.r.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);if(d<.20||d>1.82||Math.abs(q.y-(p.y-1.68))>.9)continue;const dot=(dx*dir.x+dz*dir.z)/d;if(dot<.20)continue;const rank=d*(1.12-.45*dot);if(rank<score){score=rank;best=a;}}
 return best;
}
const heartCanvas87=document.createElement('canvas');heartCanvas87.width=heartCanvas87.height=64;const hctx87=heartCanvas87.getContext('2d');hctx87.fillStyle='#ff719a';hctx87.font='58px Arial';hctx87.textAlign='center';hctx87.textBaseline='middle';hctx87.fillText('♥',32,33);
const heartTex87=new T.CanvasTexture(heartCanvas87);
const kissHearts87=Array.from({length:5},()=>{const a=new T.Sprite(new T.SpriteMaterial({map:heartTex87,transparent:true,depthWrite:false}));a.visible=false;scene.add(a);return a;});
function endKiss87(){if(kissRun87){const a=kissRun87.a;if(a?.r)a.r.rotation.y=kissRun87.yaw;}kissRun87=null;for(const q of kissHearts87)q.visible=false;}
function startKiss87(t=performance.now(),a=pickKiss87()){
 if(!game16||orbit||!menu16.hidden||act21||brawl21||!a||kissRun87||t-kissLast87<1700)return false;
 kissLast87=t;kissRun87={a,t,x:camera.position.x,z:camera.position.z,yaw:a.r.rotation.y,step:0,next:t+75,heart:false};return true;
}
function kissTick87(t,play=true){
 const r=kissRun87;if(!r)return;
 const a=r.a,p=camera.position,q=a.r.position,d=Math.hypot(p.x-q.x,p.z-q.z);
 if(!game16||orbit||!menu16.hidden||!a.r.visible||d>2.05||Math.hypot(p.x-r.x,p.z-r.z)>.72||t-r.t>15000){endKiss87();return;}
 if(t>=r.next&&!busyV70(t)){
  if(r.step===0){const l='Dej mi hubana, bejby.',dur=lineLen77(l,2.1);scoped55(null,()=>sayCZ77('Ty',l,t,dur,play));r.step=1;r.next=t+dur*1000+220;}
  else if(r.step===1){const l='Jóóó, krásně líbáš!',dur=lineLen77(l,2.2);scoped55(null,()=>sayCZ77(a.r.name||'Host',l,t,dur,play));r.step=2;r.hugAt=t;r.next=t+Math.max(3400,dur*1000+320);}
  else{endKiss87();return;}
 }
 if(r.step===2){a.r.rotation.y=Math.atan2(p.x-q.x,p.z-q.z);for(const arm of a.arms){arm.rotation.x=-1.13;arm.rotation.z*=.75;}if(player16?.arms){player16.r.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);for(const arm of player16.arms){arm.rotation.x=-1.10;arm.rotation.z*=.75;}}
  for(const [i,h] of kissHearts87.entries()){const u=((t-r.hugAt)*.0008+i*.19)%1;h.visible=true;h.position.set((p.x+q.x)/2+.24*Math.sin(i*2.4+u*2),Math.min(p.y,q.y+1.7)+u*.48,(p.z+q.z)/2+.18*Math.cos(i*2));h.scale.setScalar(.13+.09*u);h.material.opacity=Math.sin(Math.PI*u)*.82;}
 }
}
// V90: cartoon handheld item actions, single pooled effect per interaction.
let propRun90=null,lastProp90=-9000,propV90=null;
const propBits90=Array.from({length:14},(_,i)=>{const a=new T.Mesh(new T.TetrahedronGeometry(.025,0),new T.MeshStandardMaterial({color:i%3===0?0xc0ad66:0xbad4dd,transparent:true,opacity:.8,roughness:.24}));scene.add(a);a.visible=false;return a;});
const propSmoke90=Array.from({length:7},(_,i)=>{const a=new T.Mesh(new T.SphereGeometry(.035,6,5),new T.MeshBasicMaterial({color:i<3?0xff9342:0x9a9b96,transparent:true,opacity:.4,depthWrite:false}));scene.add(a);a.visible=false;return a;});
function pickProp90(){const p=camera.position,dx=-Math.sin(yaw),dz=-Math.cos(yaw);let best=null,rank=99;for(const a of kissCandidates87()){const q=a.r.position,x=q.x-p.x,z=q.z-p.z,d=Math.hypot(x,z),dot=(dx*x+dz*z)/(d||1);
 if(d<.30||d>1.92||dot<.56||Math.abs(q.y-(p.y-1.68))>.72)continue;
 let blocked=false;for(let u=.25;u<d-.25;u+=.25){const k=u/d;if(collidesMap77(p.x+x*k,p.z+z*k)&&!railYard88(p.x+x*k,p.z+z*k)&&!insideVeranda(p.x+x*k,p.z+z*k)){blocked=true;break;}}if(blocked)continue;
 const n=d+(1-dot)*.8;if(n<rank){rank=n;best=a;}}return best;}
function startProp90(kind,t=performance.now()){if(!game16||orbit||!menu16.hidden||act21||brawl21||!player16||share73||rScene28||drink27||crewDown63(t)||firstWC42()||t-lastProp90<480)return false;
 if(player16.specialName==='DJ Rubenz'||player16.pair79)return false;
 lastProp90=t;const a=pickProp90();if(kind==='mug'){mugAt90=t;punchAt53=t;punchSource53='mug';}else cigAt90=t;
 propRun90={kind,a,t,hit:false,said:false};return true;}
function clearProp90(){for(const q of [...propBits90,...propSmoke90])q.visible=false;propV90=null;}
function propTick90(t,play=true){if(!game16||orbit||!menu16.hidden){propRun90=null;clearProp90();return;}
 const r=propRun90;if(r&&!r.hit&&t-r.t>=150){r.hit=true;const a=r.a,p=camera.position;if(a?.r?.visible&&Math.hypot(a.r.position.x-p.x,a.r.position.z-p.z)<2.05&&Math.abs(a.r.position.y-(p.y-1.68))<.8){const q=a.r.position,at=new T.Vector3(q.x,q.y+1.22,q.z),dir=Math.atan2(q.x-p.x,q.z-p.z);
 propV90={kind:r.kind,t,x:at.x,y:at.y,z:at.z,a};
 if(r.kind==='mug'){impact47(t,at.x,at.y,at.z,dir,.64,false);if(play&&audio?.state==='running'){try{const now=audio.currentTime+.008;for(let i=0;i<5;i++){soundBurst45(now+i*.018,1600+i*810,.07,.07,0);glass45(now+i*.016,830+i*430,.10);}}catch{}}}
 else if(play&&audio?.state==='running'){try{const now=audio.currentTime+.008;soundBurst45(now,3400,.14,.12,0);trafficTone85(1800,.035,.16,0,'triangle',800);}catch{}}
 if(play&&!busyV70(t)){scoped55(null,()=>speakBeer32(a.r.name||'Host','Au!',t,1.3));try{playLocal43(ouch47,.87,true);}catch{}r.said=true;}
 }}
 if(r&&t-r.t>1000)propRun90=null;
 if(!propV90)return;const v=propV90,age=(t-v.t)/1000;if(age>2.0){clearProp90();return;}
 if(v.a.r.visible){if(v.a.hh)v.a.hh.rotation.x=.18*Math.sin(Math.min(1,age)*Math.PI*2);if(v.a.mouth)v.a.mouth.scale.y=.022+.017*Math.abs(Math.sin(age*12));}
 for(const [i,q] of propBits90.entries()){q.visible=v.kind==='mug'&&age<.60;if(q.visible){const ang=i*2.39;q.position.set(v.x+Math.cos(ang)*age*(.6+i%3*.28),v.y+(.5+i%4*.18)*age-2.6*age*age,v.z+Math.sin(ang)*age*.88);q.rotation.set(age*9+i,age*7,age*5);q.material.opacity=Math.max(0,.82-age);}}
 for(const [i,q] of propSmoke90.entries()){const u=age-i*.075;q.visible=v.kind==='cig'&&u>0&&u<1.6;if(q.visible){q.position.set(v.x+.13*Math.cos(i+u*4),v.y+.16+u*.44,v.z+.13*Math.sin(i+u*5));q.scale.setScalar(.7+u*2);q.material.opacity=(i<3?.65:.27)*Math.max(0,1-u/1.6);if(i<3&&u>.40)q.visible=false;}}
}
R.domElement.addEventListener('contextmenu',e=>{if(game16&&!orbit){e.preventDefault();e.stopPropagation();}});


// Discrete near-field effects with gain and voice ducking. Continuous traffic and rain use the existing spatial graph.
let foleyAt87=0,nextRain87=0,nextFire87=0,nextSkate87=0;
function foley87(t){
 if(t<foleyAt87)return;foleyAt87=t+115;
 if(!game16||orbit||!menu16.hidden||audio?.state!=='running')return;
 const p=camera.position,inside=inRoom87()||firstWC42()||firstBar32(),duck=voicePriority59(t)?.38:1,v=amb62.value*duck,at=audio.currentTime+.008;
 if(weatherRain17&&!inside&&t>=nextRain87){nextRain87=t+90+Math.random()*200;soundBurst45(at,2600+Math.random()*1700,.048,.045*v,(Math.random()-.5)*1.3);}
 const fireD=Math.min(...barrels44.map(o=>Math.hypot(o.g.position.x-p.x,o.g.position.z-p.z)));
 if(!inside&&fireD<5.4&&t>=nextFire87){nextFire87=t+220+Math.random()*450;soundBurst45(at,1550+Math.random()*1550,.045,.075*v/(1+(fireD/2.5)**2),.12);}
 const skD=Math.min(...skaters.map(o=>Math.hypot(o.r.position.x-p.x,o.r.position.z-p.z)));
 if(!inside&&skD<7.5&&t>=nextSkate87){nextSkate87=t+360+Math.random()*450;soundBurst45(at,620,.17,.095*v/(1+(skD/3)**2),.11);if(Math.random()<.22)soundBurst45(at+.08,430,.055,.10*v/(1+skD),.2);}
}

Object.assign(dubbed77,{"Jak to hraješ, ty kondo?":["../v88/fotbalek-1-v87.mp3",2.266583],"Víš hovno, jak se to hraje, ty píčo.":["../v88/fotbalek-2-v87.mp3",3.59575],"Nehádejte se, mrtky!":["../v88/fotbalek-3-v87.mp3",2.293333],"Pojď sem, dám ti pusu!":["../v88/klubovna-flirt-v87.mp3",2.513646],"Dej mi hubana, bejby.":["../v88/hubana-v87.mp3",2.078188],"Jóóó, krásně líbáš!":["../v88/krasne-libas-v87.mp3",2.608396]});

R.domElement.addEventListener('pointerdown',()=>{if(inRoom87()&&music)startTechno87();},{passive:true});


// V88: fictional disused railway siding above the concrete stairs.
function clearRailTown89(){const N=-24,S=8.55;for(const m of [...railway30.children]){if(!m.isMesh||m.isInstancedMesh||m===bridge30||m.geometry?.type!=='BoxGeometry'||Math.abs(m.rotation.x)+Math.abs(m.rotation.y)+Math.abs(m.rotation.z)>.01||m.position.y<.5)continue;const {width:w,height:h,depth:d}=m.geometry.parameters;const x=m.position.x,z=m.position.z,a=z-d/2,b=z+d/2;if(x+w/2<=35.75||x-w/2>=67||b<=N||a>=S)continue;m.visible=false;for(const [lo,hi] of [[a,Math.min(b,N)],[Math.max(a,S),b]])if(hi-lo>.02)bx29(railway30,x,m.position.y,(lo+hi)/2,w,h,hi-lo,m.material,m.castShadow);}
const M=new T.Matrix4(),v=new T.Vector3(),q=new T.Quaternion(),sc=new T.Vector3();for(let i=0;i<sleepers30.count;i++){sleepers30.getMatrixAt(i,M);M.decompose(v,q,sc);if(v.z>=N&&v.z<S){M.compose(v,q,new T.Vector3(0,0,0));sleepers30.setMatrixAt(i,M);}}sleepers30.instanceMatrix.needsUpdate=true;}
clearRailTown89();
const railZone88=new T.Group();railZone88.name='Odstavné koleje';scene.add(railZone88);
const railY88=5.28, railBoxes88=[];
const apV94=[35.76,3.49,-23.8,47,5.30,-23.8,47,5.30,8.55,35.76,3.49,8.55,35.76,3.40,-23.8,47,3.40,-23.8,47,3.40,8.55,35.76,3.40,8.55];const apG94=new T.BufferGeometry();apG94.setAttribute('position',new T.Float32BufferAttribute(apV94,3));apG94.setIndex([0,2,1,0,3,2,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7]);apG94.computeVertexNormals();const ap94=new T.Mesh(apG94,mat(0x98948b));ap94.receiveShadow=true;railZone88.add(ap94);
function rb88(x,y,z,w,h,d,c,solid=false){const m=plank(railZone88,[w,h,d],[x,railY88+y,z],c);if(solid)railBoxes88.push([x-w/2,x+w/2,z-d/2,z+d/2]);return m;}
function railWalk88(x,z){if(!railYard88(x,z))return false;if(x<47.5&&!(z>6.58&&z<8.48))return false;return x<66.6&&z>-23.6&&z<8.55&&!railBoxes88.some(([a,b,c,d])=>x>a-.24&&x<b+.24&&z>c-.24&&z<d+.24);}
rb88(57,-2.64,-7.725,20,5.28,32.55,0x676056);
rb88(57,-.035,-7.725,20,.075,32.55,0x8c785a);
rb88(47.00,.025,7.60,.75,.05,1.8,0x92836d);
for(const [z,len] of [[-8.725,30.55],[8.46,.17]]){
 rb88(47,.65,z,.10,1.30,len,0x646e60,true);
 for(let zz=z-len/2;zz<z+len/2;zz+=1.15)rb88(47,.72,zz,.07,1.44,.07,0x5c6557);
}
for(const x of [46.96,47.25])for(const z of [6.61,8.48])rb88(x,.87,z,.105,1.74,.105,0x5a6559,true);
const gate88=new T.Group();railZone88.add(gate88);gate88.position.set(47.18,railY88,6.65);gate88.rotation.y=-Math.PI*.48;
for(const z of [0,1.64])plank(gate88,[.07,1.48,.06],[0,.76,z],0x526653);
for(const y of [.12,.78,1.47])plank(gate88,[.06,.06,1.65],[0,y,.82],0x526653);
for(let z=.12;z<1.6;z+=.15)plank(gate88,[.025,1.37,.024],[0,.78,z],0x687d66);
board('ODSTAVNÉ KOLEJE',47.04,railY88+1.93,7.56,1.75,.31,'#454e45','#f5e5ad',Math.PI/2);
for(const z of [-23.88]){for(const x of [48,65.8])rb88(x,.55,z,1.5,1.1,.13,0x5f655c,true);}
rb88(66.87,.55,-7.725,.1,1.1,32.55,0x666a60,true);
const railTex88=document.createElement('canvas');railTex88.width=512;railTex88.height=512;
const rc88=railTex88.getContext('2d');rc88.fillStyle='#827360';rc88.fillRect(0,0,512,512);let rseed88=8191;const rr88=()=>((rseed88=Math.imul(rseed88,1664525)+1013904223)|0)>>>0;
for(let i=0;i<1900;i++){const x=rr88()%512,z=rr88()%512;rc88.fillStyle=['#a39783','#766c61','#605b53','#9c907a'][i%4];rc88.fillRect(x,z,2+rr88()%6,2+rr88()%5);}
const rt88=new T.CanvasTexture(railTex88);rt88.wrapS=rt88.wrapT=T.RepeatWrapping;rt88.repeat.set(3,4);rt88.colorSpace=T.SRGBColorSpace;
const dirt88=rb88(57,.005,-7.725,19.96,.028,32.5,0x8d7b62);dirt88.material=new T.MeshStandardMaterial({map:rt88,roughness:1});
for(const x of [50.3,54,57.75,61.5]){rb88(x,.025,-7.725,2.4,.035,32.55,0x716b60);for(let z=-23.75;z<8.55;z+=.884)rb88(x,.054,z,2.07,.10,.19,0x574b3f);for(const dx of [-.76,.76]){rb88(x+dx,.09,-7.725,.117,.161,32.55,0x373d40);rb88(x+dx,.177,-7.725,.068,.025,32.55,0xb6b8b2);}}
const trainGroups88=[];
function wagon88(x,z,len,col,label,burned=false){
 const g=new T.Group();railZone88.add(g);g.position.set(x,railY88,z);
 const B=(dim,pos,c)=>plank(g,dim,pos,c);
 B([2.20,.34,len],[0,.52,0],0x343737);B([2.35,2.25,len-.15],[0,1.86,0],burned?0x36302c:col);
 B([2.42,.25,len-.06],[0,3.08,0],burned?0x242323:0x575955);
 for(const side of [-1,1]){for(let q=-len/2+.52;q<len/2-.4;q+=1.35){B([.026,.62,.86],[side*1.18,2.38,q],burned?0x171719:0x263e48);B([.034,.055,.86],[side*1.19,2.71,q],burned?0x524a43:0xb0b1aa);if(burned){B([.032,.18,.20],[side*1.20,2.18,q-.30],0x56605b);B([.032,.09,.16],[side*1.21,2.50,q+.33],0x77827d);}}
 B([.047,.18,len-.35],[side*1.18,1.13,0],0xaca89a);
 tagPlane94(label,side*1.20,1.58,0,Math.min(3.9,len*.65),.74,side>0?'#d8d6cc':'#b0c9ca',side*Math.PI/2,g,Math.round(len));}

 for(const a of [-1,1])for(const dz of [-len*.32,len*.32]){const wheel=new T.Mesh(new T.CylinderGeometry(.36,.36,.19,12),mat(0x282b2d));wheel.rotation.z=Math.PI/2;wheel.position.set(a*.76,.39,dz);g.add(wheel);}
 for(const dz of [-len/2,len/2])B([.35,.20,.36],[0,.57,dz],0x35312b);
 railBoxes88.push([x-1.24,x+1.24,z-len/2,z+len/2]);trainGroups88.push(g);
}
wagon88(54,-7.2,12.2,0x476d6d,'Traum');wagon88(61.5,-8.6,10.5,0x823c39,'Drone');wagon88(61.5,1.1,7.4,0x51677f,'Ginos');wagon88(50.3,-10.0,6.8,0x6f5650,'Xiao',true);wagon88(50.3,-2.8,6.8,0x50665c,'30´s');wagon88(54,2.4,5.4,0x574b42,'Tekiler',true);
for(let i=0;i<14;i++){const x=48.2+(rr88()%120)/10,z=-13.6+(rr88()%210)/10;if(!railWalk88(x,z))continue;const b=ovalLocal(railZone88,[.20+(rr88()%30)/100,.16+(rr88()%25)/100,.25],[x,railY88+.16,z],0x686b4a);}
rb88(65.10,.025,-2.6,2.55,.055,20.8,0x595b56);for(let z=-12;z<3.5;z+=2.8)rb88(65.1,.059,z,.07,.009,.78,0xd0c8ab);for(let i=0;i<6;i++)ovalLocal(railZone88,[.52,.62,.47],[63.25+(i%2)*.23,railY88+.48,5.1+Math.floor(i/2)*.65],0x506447);for(let i=0;i<42;i++){let x=48+(rr88()%178)/10,z=-13.6+(rr88()%205)/10;if(!railWalk88(x,z))continue;const m=rb88(x,.065,z,i%3===0?.12:.20,.04,.16,[0x9c9b82,0x473d31,0xc0ad81,0x536b50][i%4]);m.rotation.y=(rr88()%628)/100;}
const police88=new T.Group();railZone88.add(police88);police88.position.set(65.05,railY88,5.9);police88.name='Odstavené auto městské policie – fikce';
function pb88(dim,pos,col){return plank(police88,dim,pos,col);}
pb88([2.08,.61,4.0],[0,.70,0],0xe8e8d9);pb88([2.04,.135,2.1],[0,1.77,-.14],0xe2e1d5);pb88([.94,.13,.32],[0,1.90,-.12],0x35496b);
const policeGlass94=new T.MeshStandardMaterial({color:0x9db9c4,transparent:true,opacity:.115,roughness:.22,depthWrite:false,side:T.DoubleSide});
function policePane94(w,h,x,y,z,rot){const g=new T.Mesh(new T.PlaneGeometry(w,h),policeGlass94);g.position.set(x,y,z);g.rotation.y=rot;police88.add(g);return g;}
for(const side of [-1,1]){pb88([.035,.13,3.8],[side*1.051,.72,0],0x33578c);policePane94(2.12,.70,side*.995,1.35,-.14,side*Math.PI/2);for(const z of [-1.25,1.25]){const w=new T.Mesh(new T.CylinderGeometry(.36,.36,.19,14),mat(0x27282b));w.rotation.z=Math.PI/2;w.position.set(side*1.01,.36,z);police88.add(w);}for(const z of [-1.15,0,.88])pb88([.064,.72,.07],[side*.98,1.35,z],0xe5e5dd);
const l1=board('MĚSTSKÁ POLICIE',0,0,0,2.65,.27,'#e5e6da','#345b8b',side*Math.PI/2);police88.add(l1);l1.position.set(side*1.079,.855,-.15);const l2=board('POMÁHAT A CHRÁNIT',0,0,0,2.48,.18,'#e5e6da','#345b8b',side*Math.PI/2);police88.add(l2);l2.position.set(side*1.08,.56,-.15);}
policePane94(1.97,.70,0,1.35,.93,0);policePane94(1.97,.70,0,1.35,-1.18,Math.PI);
for(const x of [-.72,.72]){pb88([.48,.18,.09],[x,.76,1.99],0xb8b8b2);pb88([.48,.18,.09],[x,.76,-1.99],0x743b3e);}
const sleeping94=[];for(const [i,x] of [-.45,.45].entries()){const a=person(0,0,0,i+2,'street',0);police88.add(a.r);a.r.position.set(x,.53,.20);a.r.scale.setScalar(.71);tint51(a,0x243849,0xc5a084,0x283544);a.legs[0].rotation.x=a.legs[1].rotation.x=-1.23;a.arms[0].rotation.x=-.54;a.arms[1].rotation.x=-.47;a.hh.rotation.z=i===0?-.44:.44;a.hh.rotation.x=.16;ovalLocal(a.hh,[.143,.053,.128],[0,.104,0],0x293d53);plank(a.hh,[.18,.025,.11],[0,.078,.115],0x25394f);plank(a.b,[.105,.075,.025],[.09,.34,.136],0xd0bf83);const lids=[];for(const q of [-1,1])lids.push(plank(a.hh,[.045,.012,.025],[q*.052,.010,.123],0x795b46));sleeping94.push({a,lids});}
railBoxes88.push([63.95,66.15,3.85,7.95]);
const rat88=tinyAnimal45(56.5,3.7,true,88),cat88=new T.Group();scene.add(cat88);cat88.name='Kočka';
ovalLocal(cat88,[.13,.13,.30],[0,.29,0],0x8a694b);ovalLocal(cat88,[.15,.14,.15],[0,.37,.31],0x906b47);
for(const x of [-.11,.11]){const ear=new T.Mesh(new T.ConeGeometry(.076,.15,4),mat(0x906b47));ear.position.set(x,.51,.31);cat88.add(ear);ovalLocal(cat88,[.021,.025,.02],[x*.65,.39,.441],0xccbf65);}
const catLegs88=[];for(const x of [-.09,.09])for(const z of [-.20,.19]){const l=new T.Group();l.position.set(x,.24,z);cat88.add(l);limb(l,[0,0,0],[0,-.20,0],.035,0x815e43);catLegs88.push(l);}
limb(cat88,[0,.33,-.25],[0,.64,-.50],.04,0x8a694b);
const sprayRail89=person(56.10,-4.0,railY88,5,'street',-Math.PI/2);sprayRail89.r.name='Sprejer';tint51(sprayRail89,0x354050,0xc5a080,0x3c3936);
const invisibleRailTag89=new T.Vector3(10000,0,10000);nameplate20('Sprejer',()=>sprayRail89.r.visible?sprayRail89.r.position:invisibleRailTag89,1.85,'#d7c78b',8);
plank(sprayRail89.arms[1],[.075,.14,.075],[.015,-.275,.18],0x8e5362);let fleeRail89=-1,lastRail89=-1e9,shoutRail89=false;
const extraRats89=[tinyAnimal45(48.6,4.1,true,91),tinyAnimal45(58.8,-11.2,true,92)];
function railPeople89(t,play){const p=sprayRail89.r.position,d=Math.hypot(camera.position.x-p.x,camera.position.z-p.z),high=camera.position.y>railY88+.9;
if(fleeRail89<0){sprayRail89.r.visible=true;sprayRail89.arms[1].rotation.x=-1.05+.2*Math.sin(t*.012);if(play&&game16&&!orbit&&high&&d<4.2&&t-lastRail89>12000&&!busyV70(t)){fleeRail89=t;lastRail89=t;shoutRail89=false;sayNew92('Sprejer','A KURVA!',t,1.5,true,1.08,1.05);}}
else {const u=(t-fleeRail89)/1000;let x,z;if(u<3){x=56.1;z=-4+u*3.86;sprayRail89.r.rotation.y=0;}else{x=56.1-Math.min(9.4,(u-3)*4.0);z=7.58;sprayRail89.r.rotation.y=-Math.PI/2;}p.set(x,railY88,z);if(!shoutRail89&&u>1.8&&u<4&&play&&!busyV70(t)&&high){shoutRail89=true;sayNew92('Sprejer','Ááá!',t,1.1,true,1.12,1.1);}for(let i=0;i<2;i++){sprayRail89.legs[i].rotation.x=.92*Math.sin(t*.027+i*Math.PI);sprayRail89.arms[i].rotation.x=-.76*Math.sin(t*.027+i*Math.PI);}sprayRail89.r.visible=u<5.4;if(u>18&&Math.hypot(camera.position.x-56.1,camera.position.z+4)>9){p.set(56.1,railY88,-4);sprayRail89.r.rotation.y=-Math.PI/2;fleeRail89=-1;}}
for(const [i,r] of extraRats89.entries()){const u=(t/1000+i*7)%21;r.g.visible=high&&u<7;const q=Math.min(1,u/7);r.g.position.set(r.x+1.3*q,railY88+.035,r.z+Math.sin(q*Math.PI)*.82);r.g.rotation.y=Math.PI/2;for(let j=0;j<r.legs.length;j++)r.legs[j].rotation.x=.8*Math.sin(t*.035+j*1.6);}}
let policeWakeAt94=-1,policeLast94=-1e9,policeTalkAt94=-1;
const policeLine94='A kurva, já mu ho nekouřil! Dobře, kouřil a usnuli jsme. Neříkejte to prosím, pane!';
function policeWake94(t,play,pd){const near=game16&&!orbit&&camera.position.y>railY88+1&&pd<3.6;
if(policeWakeAt94<0&&near&&t-policeLast94>14000){policeWakeAt94=t;policeLast94=t;policeTalkAt94=-1;}
if(policeWakeAt94>=0&&near&&policeTalkAt94<0&&!busyV70(t)){policeTalkAt94=t;sayNew92('Městský policista (fikce)',policeLine94,t,7.5,play,1.05,.95);}
if(policeWakeAt94>=0&&t-policeWakeAt94>8500&&!near)policeWakeAt94=-1;
const awake=policeWakeAt94>=0;for(const [i,p] of sleeping94.entries()){const a=p.a,w=awake?Math.min(1,(t-policeWakeAt94)/240):0;a.hh.rotation.z=(i===0?-.44:.44)*(1-w);a.hh.rotation.x=.16*(1-w)-.14*w;a.hh.rotation.y=awake?Math.atan2(camera.position.x-65.05,camera.position.z-5.9)*.38:0;a.b.rotation.x=awake?-.045*Math.sin(t*.012+i):.08+.012*Math.sin(t*.004+i);a.mouth.scale.y=awake&&i===0&&policeTalkAt94>=0&&t-policeTalkAt94<7500?.015+.013*Math.abs(Math.sin(t*.026)):.009;for(const m of p.lids)m.visible=!awake;}}
let railSoundAt94=0,railHornAt94=0,railSoundCount94=0,railHornCount94=0;
function railSound94(t,play=true){if(!game16||orbit||!menu16.hidden||t<railSoundAt94)return;railSoundAt94=t+210;const q=trains30.find(v=>v.g.visible);if(!q)return;const p=camera.position,n={position:new T.Vector3(q.g.position.x,q.g.position.y,q.g.position.z+T.MathUtils.clamp(p.z-q.g.position.z,-16,16))},d=n.position.distanceTo(p);if(d>45)return;const pan=trafficPan85(n),v=amb62.value*(voicePriority59(t)?.30:1)/(1+(d/10)**2);railSoundCount94++;if(play&&audio?.state==='running'){trafficTone85(75+.9*Math.sin(t*.012),v*.075,.35,pan,'triangle',64);soundBurst45(audio.currentTime+.012,370,.16,v*.095,pan);if(Math.floor(t/210)%2===0)soundBurst45(audio.currentTime+.09,740,.05,v*.035,pan);}if(d<20&&t>railHornAt94){railHornAt94=t+18000;railHornCount94++;if(play&&audio?.state==='running'){trafficTone85(326,v*.15,1.3,pan,'triangle',303);trafficTone85(405,v*.095,1.2,pan,'sine',386,.03);}}}
const camp94=new T.Group();camp94.name='Přístřešek u odstavných kolejí';railZone88.add(camp94);camp94.position.set(64.25,railY88,-18.45);
function cp94(dim,pos,c){return plank(camp94,dim,pos,c);}
cp94([3.65,.14,3.55],[0,2.14,-.12],0x595852).rotation.x=.075;for(const x of [-1.57,1.57]){for(const z of [-1.57,1.47])cp94([.10,2.15,.12],[x,1.07,z],0x786146);for(let z=-1.42;z<1.38;z+=.37)cp94([.075,1.37,.34],[x,.69,z],z<0?0x83745a:0x65594b);}
for(let i=0;i<9;i++)cp94([.34,1.82,.08],[-1.42+i*.355,.91,-1.62],i%3?0x827456:0x555851);for(let i=0;i<8;i++){const m=cp94([.42,.045,3.65],[-1.54+i*.43,2.22,-.12],i%2?0x827e72:0x5b625b);m.rotation.x=.075;}
cp94([.93,.11,1.24],[-.65,.10,.08],0x82766c).rotation.y=.12;cp94([.97,.11,1.24],[.61,.12,-.06],0x645d54).rotation.y=-.12;
railBoxes88.push([62.63,62.74,-20.10,-16.96],[65.77,65.88,-20.1,-16.96],[62.65,65.87,-20.11,-19.98]);
function bottle94(root,x,y,z,rot=0){const g=new T.Group();root.add(g);g.position.set(x,y,z);g.rotation.z=rot;const a=new T.Mesh(new T.CylinderGeometry(.047,.047,.18,9),mat(0x858f6e));a.position.y=.09;g.add(a);const b=new T.Mesh(new T.CylinderGeometry(.023,.026,.07,9),mat(0x6e805f));b.position.y=.204;g.add(b);plank(g,[.047,.015,.047],[0,.247,0],0x9f4e3f);plank(g,[.075,.064,.008],[0,.105,.047],0xc7c0a9);return g;}
for(let i=0;i<21;i++){const x=-1.25+(i*79%251)/100,z=.72+(i*43%98)/100;const m=cp94([.13,.027,.20],[x,.03,z],[0x9b8f79,0x64554e,0x9c9b8f][i%3]);m.rotation.y=i*2.39;}for(let i=0;i<7;i++)bottle94(camp94,-1.28+i*.38,.055,1.05+(i%2)*.24,i%3?Math.PI/2:0);
const campMen94=[];for(const [i,x] of [-.67,.66].entries()){const a=person(0,0,0,i+3,'street',0);camp94.add(a.r);a.r.position.set(x,-.35,-.24);a.r.rotation.y=i===0?.34:-.31;tint51(a,i?0x65584d:0x52604c,0xb38b6c,i?0x494941:0x625e52);a.hh.children[1].visible=false;ovalLocal(a.hh,[.133,.075,.113],[0,.07,-.023],0x51483e);for(let n=0;n<11;n++){const q=(n-5)*.02;ovalLocal(a.hh,[.018,.035+.012*(n%3),.015],[q,-.094,.088],0x463d34);}for(const l of a.legs){l.rotation.x=-1.04;const boot=l.children[l.children.length-1];if(boot?.isMesh){boot.material=mat(0xb38b6c);boot.scale.set(.068,.045,.112);for(let toe=0;toe<4;toe++)ovalLocal(l,[.013,.018,.024],[-.046+toe*.027,-.735,.164-toe*.005],0xb38b6c);}for(let n=0;n<4;n++)plank(l,[.035,.035,.01],[(n%2-.5)*.075,-.25-n*.05,.104],n%2?0x383731:0x987554);}for(let n=0;n<4;n++)plank(a.b,[.06,.04,.008],[(n%2-.5)*.19,.18+.07*n,.127],n%2?0x554c40:0x99816e);cp94([.54,.22,.46],[x,.21,-.26],0x675d53);a.b.rotation.x=.12;bottle94(a.arms[1],.008,-.25,.17,-.28);campMen94.push(a);}
const guardDog94=dogs[1].r.clone(true);guardDog94.name='Hlídací pes u přístřešku';railZone88.add(guardDog94);guardDog94.scale.setScalar(1.33);const guardHome94=[63.55,-15.65];guardDog94.position.set(guardHome94[0],railY88+.035,guardHome94[1]);const guardLegs94=dogs[1].legs.map(l=>guardDog94.children[dogs[1].r.children.indexOf(l)]);let dogAtRail94=-1,dogLastRail94=-1e9,dogBarkRail94=0,dogBiteRail94=false,dogBarks94=0,dogBites94=0;
function campTick94(t,play=true){for(const [i,a] of campMen94.entries()){a.hh.rotation.x=.08+.07*Math.sin(t*.002+i);a.arms[1].rotation.x=-.30-.83*Math.max(0,Math.sin(t*.0016+i*2.1));a.b.rotation.z=.025*Math.sin(t*.002+i);}const p=camera.position,d=Math.hypot(p.x-guardHome94[0],p.z-guardHome94[1]),near=game16&&!orbit&&p.y>railY88+1&&p.x>62.8&&p.x<66.4&&p.z<-14.7&&p.z>-22.6;
if(near&&d<5&&t>dogBarkRail94){dogBarkRail94=t+950;dogBarks94++;if(!voicePriority59(t))dogNoise48('bark',t,play);guardDog94.children[0].rotation.x=-.14;}
if(dogAtRail94<0&&near&&d<2.6&&t-dogLastRail94>14000){dogAtRail94=t;dogLastRail94=t;dogBiteRail94=false;}
const u=(t-dogAtRail94)/1000,dx=p.x-guardHome94[0],dz=p.z-guardHome94[1],len=Math.hypot(dx,dz)||1;
if(dogAtRail94>=0&&near&&u<2.25){const f=Math.min(1,u/.62)*(1-Math.max(0,Math.min(1,(u-1.0)/1.25))),reach=Math.max(0,Math.min(2.05,len-.38))*f;const gx=guardHome94[0]+dx/len*reach,gz=guardHome94[1]+dz/len*reach;if(railWalk88(gx,gz))guardDog94.position.set(gx,railY88+.035+.14*Math.max(0,Math.sin(Math.PI*f)),gz);guardDog94.rotation.y=Math.atan2(dx,dz);for(const [i,l] of guardLegs94.entries())l.rotation.x=.55*Math.sin(t*.028+i*1.6);
if(!dogBiteRail94&&u>.55&&u<1.1&&len<2.6&&Math.hypot(p.x-guardDog94.position.x,p.z-guardDog94.position.z)<1.15){dogBiteRail94=true;dogBites94++;dogNoise48('growl',t,play);impactFlash73(t);if(!busyV70(t))sayNew92('Ty','Au! Kousl mě do nohy!',t,2.0,play,1.05,1);}}
else{guardDog94.position.set(guardHome94[0],railY88+.035,guardHome94[1]);guardDog94.children[0].rotation.x=0;for(const l of guardLegs94)l.rotation.x=0;guardDog94.rotation.y=near?Math.atan2(dx,dz):0;if(dogAtRail94>=0&&u>=2.25)dogAtRail94=-1;}}
let snoreAt88=0;
function railTick88(t,play=true){railPeople89(t,play);railSound94(t,play);campTick94(t,play);
 const d=Math.hypot(camera.position.x-58,camera.position.z-3.5),near=d<27||orbit;
 const u=(t/1000)%29,show=near&&u<7.6,travel=T.MathUtils.clamp(u/5.5,0,1);
 rat88.g.visible=show&&u<5.55;cat88.visible=show;
 rat88.g.position.set(56.5+3.45*travel,railY88+.05,3.7-.58*Math.sin(Math.PI*travel));rat88.g.rotation.y=Math.PI/2;
 cat88.position.set(55.45+4.5*T.MathUtils.clamp((u-.35)/5.2,0,1),railY88+.04,3.7-.58*Math.sin(Math.PI*travel));cat88.rotation.y=Math.PI/2;
 if(u>=5.55&&show){cat88.position.y+=.16*Math.sin(Math.PI*Math.min(1,(u-5.55)/.43));cat88.rotation.y=Math.PI/2+(u-5.55)*.32;}
 for(const [i,l] of catLegs88.entries())l.rotation.x=u<5.55?.65*Math.sin(t*.025+i*Math.PI*.5):0;
 for(const [i,l] of rat88.legs.entries())l.rotation.x=.8*Math.sin(t*.036+i*1.6);
 const pd=Math.hypot(camera.position.x-65.05,camera.position.z-5.9);policeWake94(t,play,pd);
 if(play&&game16&&!orbit&&pd<7&&policeWakeAt94<0&&camera.position.y>railY88+1&&t>snoreAt88&&audio?.state==='running'){snoreAt88=t+3700;const v=.055*amb62.value*(voicePriority59(t)?.35:1)/(1+(pd/3)**2);trafficTone85(86,v,.65,.1,'triangle',54);soundBurst45(audio.currentTime+.12,220,.49,v,.1);}
}

let ride92=null,trafficFall92=null,lastTrafficHit92=-1e9,trafficPrev92=0;
const trafficHint92=document.createElement('div');trafficHint92.style.cssText='position:fixed;left:50%;bottom:22%;transform:translateX(-50%);z-index:5;pointer-events:none;background:#242a24cf;color:#fff4d0;padding:6px 12px;border-radius:8px;font:700 13px system-ui';trafficHint92.hidden=true;document.body.append(trafficHint92);
function routeTram92(t,q){const k=((t/36500+q.delay)%1+1)%1,forward=q.dir<0,start=forward?-.67:1.75,a=forward?.57:1.04,b=forward?1.04:.57,end=forward?1.75:-.67,L=(x,y,n)=>x+(y-x)*T.MathUtils.clamp(n,0,1);const u=k<.32?L(start,a,k/.32):k<.44?a:k<.70?L(a,b,(k-.44)/.26):k<.82?b:L(b,end,(k-.82)/.18);q.stop92=k>=.32&&k<.44||k>=.70&&k<.82;q.a.visible=k>.025&&k<.975;const p=path29(u,q.off);q.a.position.set(p[0],.123,p[1]);q.a.rotation.y=Math.atan2(-q.dir*26,q.dir*69);for(const [d,z,s] of q.doors92||[])d.position.z=z+s*(q.stop92?.50:0);}
function nearestDoor92(q){const cp=camera.position;let best=null;for(const sign of [-1,1]){const p=q.a.localToWorld(new T.Vector3(sign*1.48,.10,2.38));const d=Math.hypot(p.x-cp.x,p.z-cp.z);if(!best||d<best.d)best={sign,p,d};}return best;}
function exitRide92(t){const r=ride92;if(!r)return false;const q=r.q,old=r.exit;let dest=null;for(const side of [r.side,-r.side]){for(const ner of [2.8,3.8,4.4]){const p=q.a.localToWorld(new T.Vector3(side*ner,0,2.38));if(canWalk(p.x,p.z)){dest=p;break;}}if(dest)break;}dest=dest||old;ride92=null;camera.position.set(dest.x,floorAt(dest.x,dest.z)+1.68,dest.z);third16=r.third;cameraView();resetDrive46();lastTrafficHit92=t;return true;}
function trafficInteract92(t){if(!game16||orbit||!menu16.hidden||trafficFall92||act21||brawl21)return false;if(ride92){if(ride92.q.stop92){exitRide92(t);return true;}return true;}for(const q of trams29){if(!q.stop92||!q.a.visible)continue;const d=nearestDoor92(q);if(d.d>2.65||camera.position.y>3)continue;ride92={q,side:d.sign,exit:camera.position.clone(),third:third16,entered:t,departed:false};third16=false;yaw=q.a.rotation.y+Math.PI;pitch=0;resetDrive46();keys.clear();q.a.updateMatrixWorld(true);camera.position.copy(q.a.localToWorld(new T.Vector3(0,2.22,3.10)));cameraView();interruptManual94(null,t);sayNew92('Ty',['To je ale smrad.','To nepoužíváte nikdo deodorant?','Tady je ale dneska zaprdeno!'][Math.floor(t/700)%3],t,3.0);return true;}return false;}
function trafficLock92(){return !!(ride92||trafficFall92);}
const crossPeople94=Array.from({length:3},(_,i)=>{const a=person(-29+(i-1)*.52,10.7,.12,i+1,'street',0);a.r.visible=false;return a;});
function crossPeopleTick94(t){for(const [i,a] of crossPeople94.entries()){let phase=(t/1000+i*1.1)%29,go=phase>=3&&phase<=14,dir=Math.floor((t/1000+i*1.1)/29)%2?1:-1;const u=T.MathUtils.clamp((phase-3)/11,0,1);a.r.visible=go&&game16&&!orbit;a.r.position.set(-29+(i-1)*.52,.13,dir>0?10.7+14.2*u:24.9-14.2*u);a.r.rotation.y=dir>0?0:Math.PI;if(go)poseWalk46(a,t,t*.008+i,1.35,true);}}
function trafficCars92(t){crossPeopleTick94(t);const dt=trafficPrev92?Math.min(.10,Math.max(0,(t-trafficPrev92)/1000)):0;trafficPrev92=t;const crowds=[...pedestrians17,...forecrowd80,...cast77.map(o=>o.a),...crossPeople94];const cars=[...driving16,...roadTraffic17];for(const [i,c] of cars.entries()){const main=true,j=i,dir=j%2?-1:1,span=126,speed=i<driving16.length?6.6:5.9;if(c.progress92===undefined)c.progress92=(j*.211+.13)%1;const place=u=>[-63+126*(dir>0?u:1-u),16.3+(j%2)*3.62];const p=place(c.progress92),ahead=place(Math.min(1,c.progress92+.020)),dx=ahead[0]-p[0],dz=ahead[1]-p[1],dn=Math.hypot(dx,dz)||1,vx=dx/dn,vz=dz/dn;const yieldPed=crowds.some(a=>{const r=(a.r||a.a?.r);if(!r?.visible)return false;const dX=r.position.x-p[0],dZ=r.position.z-p[1];return Math.abs(dX*vz-dZ*vx)<1.02&&dX*vx+dZ*vz>1.3&&dX*vx+dZ*vz<4.4&&r.position.y<.6;});const following=cars.some((other,k)=>other!==c&&(k%2===j%2)&&other.progress92!==undefined&&((other.progress92-c.progress92+1)%1)*span<Math.max(5.2,(c.w+other.w)*.5+1.6));const pl=camera.position,pdx=pl.x-p[0],pdz=pl.z-p[1],front=pdx*vx+pdz*vz,playerInLane=game16&&!orbit&&pl.y<3&&pl.y>1&&Math.abs(pdx*vz-pdz*vx)<1.02&&front>c.w*.5+.15&&front<c.w*.5+4.8,playerYield=playerInLane&&(j+Math.floor(t/16000))%3!==0;if(playerYield&&t>(c.honkAt94??-1e9)+2600){c.honkAt94=t;if(audio?.state==='running')trafficTone85(c.type==='Motorka'?620:405,.095*amb62.value*(voicePriority59(t)?.25:1),.43,trafficPan85(c.g),'triangle',365);}c.moving92=!yieldPed&&!playerYield&&!following&&!pigYield45(main,p[0],p[1],dir)&&!signalHold99(main,p,dir,t);c.progress92=(c.progress92+dt*speed/span*(c.moving92?1:0))%1;const pos=place(c.progress92);c.g.position.set(pos[0],.10,pos[1]);c.g.rotation.y=Math.atan2(-vz,vx);c.g.visible=c.progress92>.035&&c.progress92<.965;if(c.hose){c.hose.rotation.z=.12+.21*Math.sin(t*.006);c.hose.rotation.y=.18*Math.sin(t*.004);}if(c.rider&&c.type==='Cyklista'){for(const [k,l] of c.rider.legs.entries())l.rotation.x=-.95+(c.moving92?.40*Math.sin(t*.013+k*Math.PI):0);}}}

// Cartoon K.O. & immediate nearby safe sidewalk respawn.
const impactGeo94=new T.SphereGeometry(1,6,4),impactMat94=new T.MeshBasicMaterial({color:0xb11e2c});
const impactDots94=Array.from({length:12},(_,i)=>{const a=new T.Mesh(impactGeo94,impactMat94);a.visible=false;a.scale.setScalar(.038+(i%3)*.016);scene.add(a);return a;});
function clearImpact94(){for(const a of impactDots94)a.visible=false;}
let lastSafeTraffic94=null,nextSafeTraffic94=0;
function trafficSafe94(x,z){if(!canWalk(x,z)||Math.abs(floorAt(x,z))>.25||collidesMap77(x,z))return false;
 if(x>-79&&x<87&&z>11.8&&z<24.8)return false;const u=(12-z)/69,off=x-(-51+26*u);if(u>-.55&&u<1.53&&off>-18.2&&off<13.0)return false;
 for(const a of [...trams29.map(q=>q.a),...driving16.map(c=>c.g),...roadTraffic17.map(c=>c.g)])if(a.visible&&Math.hypot(x-a.position.x,z-a.position.z)<3.7)return false;
 return !(typeof visitorAnchors92==='function'&&visitorAnchors92().some(a=>Math.hypot(x-a.position.x,z-a.position.z)<.75));}
function sidewalk94(p){for(let d=2;d<=19;d+=.65){for(let i=0;i<36;i++){const a=i*Math.PI/18;const x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(trafficSafe94(x,z))return {x,z};}}if(lastSafeTraffic94&&trafficSafe94(lastSafeTraffic94.x,lastSafeTraffic94.z))return lastSafeTraffic94;for(const [x,z] of [[-21.95,.74],[-19,.7],[-14.2,-61.45],[6.7,-38.7]])if(trafficSafe94(x,z))return{x,z};return null;}
function trafficHit92(t,obj,tram,w){if(!obj.visible||camera.position.y>3||camera.position.y<1.1||trafficFall92||ride92)return false;const p=camera.position,dx=p.x-obj.position.x,dz=p.z-obj.position.z,theta=obj.rotation.y,cs=Math.cos(theta),sn=Math.sin(theta),lx=cs*dx-sn*dz,lz=sn*dx+cs*dz;if(tram?Math.abs(lx)>1.30||Math.abs(lz)>7.55:Math.abs(lx)>w*.5+.20||Math.abs(lz)>.95)return false;const dest=sidewalk94(p);if(!dest)return false;const len=Math.hypot(dest.x-p.x,dest.z-p.z)||1,ux=(dest.x-p.x)/len,uz=(dest.z-p.z)/len;let fx=p.x+ux*1.25,fz=p.z+uz*1.25;if(!canWalk(fx,fz)){fx=p.x;fz=p.z;}trafficFall92={t,sx:p.x,sz:p.z,fx,fz,x:dest.x,z:dest.z,third:third16,yaw0:yaw,pitch0:pitch};lastTrafficHit92=t;impactFlash73(t);resetDrive46();jumpAt21=-1;jumpRequest81=false;third16=true;keys.clear();if(audio?.state==='running')try{trafficTone85(tram?780:430,.14,.24,0,'triangle',250);soundBurst45(audio.currentTime+.012,600,.18,.18,0);trafficTone85(630,.055,.38,0,'triangle',270,.13);}catch{}if(!busyV70(t))sayNew92('Ty','Au! Tak to je v hajzlu!',t,1.9,true,1.09,1.15);return true;}

function trafficTick92(t){if(!game16||orbit||!menu16.hidden){ride92=null;if(trafficFall92){third16=trafficFall92.third;if(player16?.r)player16.r.rotation.z=0;}trafficFall92=null;clearImpact94();trafficHint92.hidden=true;return;}if(ride92){const r=ride92,q=r.q;if(!q.stop92)r.departed=true;if(r.departed&&q.stop92&&t-r.entered>1200)r.arrived=true;if(!q.a.visible&&r.departed){exitRide92(t);return;}q.a.updateMatrixWorld(true);const p=q.a.localToWorld(new T.Vector3(0,2.22,3.10));camera.position.copy(p);third16=false;if(player16?.r)player16.r.visible=false;cameraView();trafficHint92.textContent=q.stop92?'Akce · vystoupit':'Jedeš šalinou';trafficHint92.hidden=false;return;}if(trafficFall92){const r=trafficFall92,u=(t-r.t)/1000,move=T.MathUtils.clamp(u/.32,0,1);if(u>=(r.origin==='mugger'?1.65:2.35)){const safe=r.origin==='mugger'?{x:r.x,z:r.z}:trafficSafe94(r.x,r.z)?{x:r.x,z:r.z}:sidewalk94(camera.position);const d=safe||{x:r.x,z:r.z};trafficFall92=null;camera.position.set(d.x,floorAt(d.x,d.z)+1.68,d.z);third16=r.third;yaw=r.yaw0;pitch=r.pitch0;if(player16?.r)player16.r.rotation.z=0;cameraView();resetDrive46();syncAvatar16(t);lastTrafficHit92=t;clearImpact94();trafficHint92.hidden=true;return;}
 camera.position.set(r.sx+(r.fx-r.sx)*move,floorAt(r.fx,r.fz)+1.68,r.sz+(r.fz-r.sz)*move);third16=true;cameraView();syncAvatar16(t);if(player16?.r){player16.r.rotation.z=Math.min(1,u/.30)*1.48;player16.r.position.y=floorAt(r.fx,r.fz)+.21*Math.sin(Math.PI*move)+.13*Math.min(1,u/.30);}if(cam16){cam16.position.y=floorAt(r.fx,r.fz)+2.35;cam16.lookAt(camera.position.x,floorAt(r.fx,r.fz)+.40,camera.position.z);}for(const [i,a] of impactDots94.entries()){a.visible=u<1.6;const ang=i*2.399963,dt=Math.min(.99,Math.max(0,u));a.position.set(r.sx+Math.cos(ang)*dt*(.8+(i%4)*.33),Math.max(floorAt(r.sx,r.sz)+.07,floorAt(r.sx,r.sz)+.85+(1.6+i%3*.25)*dt-4.9*dt*dt),r.sz+Math.sin(ang)*dt*(.8+(i%4)*.33));}
 trafficHint92.hidden=false;trafficHint92.textContent=u<1.5?'K.O.!':'Vracíš se na chodník…';return;}
 if(t>=nextSafeTraffic94){nextSafeTraffic94=t+700;if(trafficSafe94(camera.position.x,camera.position.z))lastSafeTraffic94={x:camera.position.x,z:camera.position.z};}
 const near=trams29.some(q=>q.stop92&&q.a.visible&&nearestDoor92(q).d<2.65&&camera.position.y<3);trafficHint92.hidden=!near;trafficHint92.textContent='Akce · nastoupit do šaliny';if(t-lastTrafficHit92<6500||act21||brawl21||drink27||rScene28)return;for(const q of trams29)if(!q.stop92&&trafficHit92(t,q.a,true,15))return;for(const c of [...driving16,...roadTraffic17])if(c.moving92&&trafficHit92(t,c.g,false,c.w))return;}

// V92 spacing: preserve scripted named casts, separate ordinary visitors and route station pedestrians.
const stationPaths92=[
 [[-15,-53],[-10,-53],[-6,-58],[-2.2,-61],[-7,-61.8],[-11,-57.7]],
 [[-3.1,-65.6],[-5.8,-69.4],[-8.3,-72.6],[-11.4,-73.8],[-10.4,-69],[-6.3,-66.2]],
 [[-16.5,-53],[-14,-48],[-13,-42],[-8.0,-39.2],[-5.5,-37],[-8.2,-40.6],[-14.5,-44.3]],
 [[-21,-54.4],[-19.1,-58],[-18.2,-61.2],[-18.1,-63.7],[-19.6,-59.2],[-22.0,-54.5]]
];
let stationTickAt92=-1;
function danceZone92(x,z){return x>21&&x<31&&z>-14&&z<-6;}
function visitorAnchors92(){return [...new Set([...namedRoots62,...pinned62.map(a=>a.r),...cast77.filter(q=>!/^Cestující|^U bistra/.test(q.name)&&q.a.r.visible).map(q=>q.a.r),...locals92.map(q=>q.a.r),pantoSeller91.r])].filter(o=>o?.visible);}
function safeVisitor92(x,z,y,anchors,min=1.05){return !collidesMap77(x,z)&&Math.abs(floorAt(x,z)-y)<.28&&!anchors.some(o=>o.visible&&Math.abs(o.position.y-y)<.9&&Math.hypot(o.position.x-x,o.position.z-z)<min);}
function separateClub92(){const fixed=visitorAnchors92();for(const homes of [extraHomes18,dryStanding18]){const taken=[];homes.forEach((v,i)=>{const a=standing18[i],y=0;if(!a||danceZone92(v[0],v[1])){taken.push(v);return;}let best=null;for(let j=0;j<90;j++){const rad=j===0?0:.45+Math.floor((j-1)/14)*.37,ang=j*2.399963,x=v[0]+Math.cos(ang)*rad,z=v[1]+Math.sin(ang)*rad;if(x<-13.8||x>29.5||z<-14.5||z>7.5||!safeVisitor92(x,z,y,fixed,1.22)||taken.some(([xx,zz])=>Math.hypot(xx-x,zz-z)<.88))continue;best=[x,z];break;}if(best){homes[i]=best;taken.push(best);if(homes===extraHomes18)a.r.position.set(best[0],a.r.position.y,best[1]);}else{a.r.visible=false;hidden87.add(a.r);}});}
const seats=[];for(const a of crowd){const p=a.root.position;if(!a.root.visible||danceZone92(p.x,p.z))continue;if(fixed.some(o=>Math.abs(o.position.y-p.y)<.8&&Math.hypot(o.position.x-p.x,o.position.z-p.z)<.80)||seats.some(o=>Math.hypot(o.x-p.x,o.z-p.z)<.52)){a.root.visible=false;hidden87.add(a.root);}else seats.push(p.clone());}}
function stationWalk92(t){const dt=stationTickAt92<0?.016:T.MathUtils.clamp((t-stationTickAt92)/1000,0,.085);stationTickAt92=t;
 const crowd92=[...commutersCast77,...forecrowd80],fixed=visitorAnchors92().filter(o=>!crowd92.some(a=>a.r===o));for(const [i,a] of crowd92.entries()){if(hidden87.has(a.r))continue;const path=stationPaths92[i%stationPaths92.length],p=a.r.position;let st=a.route92;if(!st){let j=Math.floor(i/4)%path.length;for(let k=0;k<path.length;k++){const [x,z]=path[j];if(world77.walkable(x,z)&&!collidesMap77(x,z)){p.set(x,.18,z);break;}j=(j+1)%path.length;}st=a.route92={j:(j+1)%path.length,stuck:0};}
 const [x,z]=path[st.j],dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<.40){st.j=(st.j+1)%path.length;st.stuck=0;continue;}const ang=Math.atan2(dx,dz),step=Math.min(d,(1.15+(i%4)*.11)*dt);let moved=false;for(const offset of [0,.45,-.45,.95,-.95,1.5,-1.5]){const A=ang+offset,nx=p.x+Math.sin(A)*step,nz=p.z+Math.cos(A)*step;if(!world77.walkable(nx,nz)||collidesMap77(nx,nz)||fixed.some(o=>Math.hypot(nx-o.position.x,nz-o.position.z)<1.02)||crowd92.some(b=>b!==a&&b.r.visible&&Math.hypot(nx-b.r.position.x,nz-b.r.position.z)<.69)||Math.hypot(nx-camera.position.x,nz-camera.position.z)<.60)continue;p.x=nx;p.z=nz;p.y=.18;a.r.rotation.y=A;poseWalk46(a,t,t*.009+i,1.35);moved=true;break;}
 if(moved){st.stuck=0;a.r.visible=true;}else{st.stuck+=dt;for(const l of a.legs)l.rotation.x=0;if(st.stuck>2.6){st.j=(st.j+1)%path.length;st.stuck=0;}}}}

// V93 small finishing scenes, all spatially local and reversible.
const extras93=new T.Group();extras93.name='Drobné brněnské gagy';scene.add(extras93);
const legalCanvas93=document.createElement('canvas');legalCanvas93.width=512;legalCanvas93.height=240;const legalCtx93=legalCanvas93.getContext('2d');legalCtx93.fillStyle='#b8aa96';legalCtx93.fillRect(0,0,512,240);
for(let i=0;i<8;i++){legalCtx93.strokeStyle='#9b8e7c';legalCtx93.beginPath();legalCtx93.moveTo(0,i*30);legalCtx93.lineTo(512,i*30);legalCtx93.stroke();}
const graffitiPieces94=[['XIAO','#e85b33','#f7be35','#6b1f56'],['TRUXE','#38bfe1','#9bec77','#20487d'],['GEE','#cf72e5','#f95aa3','#372258']];
for(const [i,[word,c1,c2,shadow]] of graffitiPieces94.entries()){const g=legalCtx93,x=85+i*170,y=143;g.save();g.translate(x,y);g.rotate((i-1)*.063);
 for(let n=0;n<19;n++){let px=Math.sin(n*2.39)*74,py=Math.cos(n*1.7)*64;g.globalAlpha=.34;g.fillStyle=n%2?c2:c1;g.beginPath();g.ellipse(px,py,4+n%6,2+n%4,n,0,Math.PI*2);g.fill();}g.globalAlpha=1;
 g.font='italic 1000 68px system-ui';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=15;g.strokeStyle=shadow;g.strokeText(word,6,8,146);g.strokeStyle='#191920';g.lineWidth=12;g.strokeText(word,0,0,146);g.strokeStyle='#f8e6c6';g.lineWidth=4;g.strokeText(word,0,0,146);
 const grad=g.createLinearGradient(0,-39,0,34);grad.addColorStop(0,c2);grad.addColorStop(.45,c1);grad.addColorStop(1,shadow);g.fillStyle=grad;g.fillText(word,0,0,146);
 for(let n=0;n<4;n++){g.strokeStyle=c1;g.lineWidth=3+n%2;g.beginPath();g.moveTo(-54+n*33,27);g.lineTo(-54+n*33,36+n*4);g.stroke();}g.strokeStyle='#fff4d9';g.lineWidth=2;g.beginPath();g.moveTo(-55,-27);g.lineTo(-30,-32);g.stroke();g.restore();}
{const c=legalCanvas93.getContext('2d'),w=legalCanvas93.width,h=legalCanvas93.height;c.fillStyle='#77726e';c.fillRect(0,0,w,h);for(let i=0;i<7;i++){const x=w*(.12+i*.126),y=h*(.52+.08*Math.sin(i*1.35));c.save();c.translate(x,y);c.rotate(-.16+.1*Math.sin(i));c.lineJoin='round';c.lineWidth=h*.09;c.strokeStyle='#211c30';c.fillStyle=['#7b52d6','#61d1b6','#f3be56','#d56c9c','#6547c5','#57b5ce','#ef8e4d'][i];c.beginPath();c.moveTo(-w*.069,h*.20);c.lineTo(-w*.038,-h*.23);c.lineTo(w*.013,-h*.28);c.lineTo(w*.060,-h*.10);c.lineTo(w*.033,h*.21);c.lineTo(-w*.012,h*.13);c.closePath();c.stroke();c.fill();c.strokeStyle='#f8e8ad';c.lineWidth=h*.018;c.stroke();c.restore();}}const legalTex93=new T.CanvasTexture(legalCanvas93);legalTex93.colorSpace=T.SRGBColorSpace;
const legalWall93=bx29(extras93,31.8,1.15,-35.80,3.8,2.25,.17,0x7d7770,true);const art93=new T.Mesh(new T.PlaneGeometry(3.55,1.85),new T.MeshBasicMaterial({map:legalTex93,side:T.DoubleSide}));art93.position.set(31.8,1.23,-35.895);art93.rotation.y=Math.PI;extras93.add(art93);const artNorth94=art93.clone();artNorth94.position.z=-35.704;artNorth94.rotation.y=0;extras93.add(artNorth94);solids.push([29.9,33.7,-35.89,-35.71]);
const legalHint93=document.createElement('div');legalHint93.hidden=true;legalHint93.style.cssText='position:fixed;left:50%;bottom:22%;transform:translateX(-50%);z-index:5;pointer-events:none;background:#242a24cf;color:#fff4d0;padding:6px 12px;border-radius:8px;font:700 13px system-ui';legalHint93.textContent='Akce · malovat na zeď';document.body.append(legalHint93);
let paintCount93=0,paintAt93=-9999;
function legalNear93(){return game16&&!orbit&&menu16.hidden&&!act21&&camera.position.x>29.6&&camera.position.x<34.0&&((camera.position.z<-35.99&&camera.position.z>-37.35&&Math.cos(yaw)<-.60)||(camera.position.z>-35.51&&camera.position.z<-33.55&&Math.cos(yaw)>.60));}
function graffitiAct93(t){if(!legalNear93()||t-paintAt93<220)return false;paintAt93=t;let k=paintCount93++;const c=legalCtx93,col=['#e85637','#327ab2','#28252b','#d9cd3f','#49a382','#a95599'][k%6],x=35+(k*83)%425,y=70+(k*37)%120;
c.lineCap='round';c.lineJoin='round';c.strokeStyle='#261f36';c.lineWidth=15;c.beginPath();c.moveTo(x-25,y+25);c.quadraticCurveTo(x-14,y-28,x,y);c.lineTo(x+31,y-18);c.lineTo(x+45,y+25);c.stroke();c.strokeStyle=col;c.lineWidth=9;c.stroke();legalTex93.needsUpdate=true;if(audio?.state==='running')try{soundBurst45(audio.currentTime+.006,2250,.22,.07,0);}catch{}return true;}
function pantoActor93(name,x,z,shirt,yaw){const a=person(x,z,.12,3,'street',yaw);a.r.name=name;tint51(a,shirt,0xc59d81,0x3e3b39);note51(a,name,1.96);actors55.push(a.r);interaction21.push({actor:a,type:'street',name});return a;}
const fastFoodLines94=['Ne, neviděli jste to, co si myslíte, že jste viděli.','A kurva, zase nám zdrhá jídlo. Chyťte ho!'];Object.assign(dubbed77,{[fastFoodLines94[0]]:['../v101/svabi-ne-v94.mp3',4.877],[fastFoodLines94[1]]:['../v101/svabi-jidlo-v94.mp3',4.459]});
const fastFood94=world77.foodRooms94.map((room,i)=>{const a=pantoActor93('Obsluha '+room.name+' · parodie',7.72,room.z,-Math.PI/2,i?0x9b694c:0xa34139);a.r.rotation.y=-Math.PI/2;ovalLocal(a.hh,[.14,.055,.12],[0,.105,0],i?0xb18a43:0xbb3539);plank(a.hh,[.17,.028,.12],[0,.077,.13],i?0xb18a43:0xbb3539);const bugs=Array.from({length:10},(_,k)=>{const g=new T.Group();scene.add(g);g.visible=false;const c=k%3?0x624125:0x362c1e;ovalLocal(g,[.043,.022,.078],[0,.027,0],c);ovalLocal(g,[.030,.018,.036],[0,.028,.076],0x40301d);const legs=[];for(const side of [-1,1]){for(let j=0;j<3;j++){const h=new T.Group();h.position.set(side*.025,.026,(j-1)*.040);g.add(h);limb(h,[0,0,0],[side*.054,-.02,(j-1)*.017],.004,0x35302a);legs.push(h);}limb(g,[side*.012,.039,.096],[side*.044,.045,.15],.003,0x3c2d20);}return {g,legs,k}});return {room,a,bugs,at:-1e9,last:-1e9,inside:false,spoke:false,soundAt:0,runs:0};});
function fastFoodTick94(t,play=true){for(const q of fastFood94){const {room,a}=q,p=camera.position,inside=game16&&!orbit&&menu16.hidden&&p.x>4.12&&p.x<6.70&&Math.abs(p.z-room.z)<1.33;
if(inside&&!q.inside&&t-q.last>18000){q.at=t;q.last=t;q.spoke=false;q.runs++;}q.inside=inside;
if(q.at<0||t-q.at>5500){for(const o of q.bugs)o.g.visible=false;continue;}const age=(t-q.at)/1000;
for(const {g,legs,k} of q.bugs){const u=Math.max(0,age-k*.072),f=T.MathUtils.clamp(u/1.65,0,1),v=T.MathUtils.clamp((u-1.65)/2.0,0,1),b=(k%5-2)*.21;let x,z;if(k%3===0){x=6.75-(1.4+(k%2)*.6)*Math.min(1,u/2.5);z=room.z+Math.sin(k*2.39)*1.13*Math.min(1,u/2); }else{x=T.MathUtils.lerp(6.7+(k%3)*.06,4.14,f)-2.15*v;z=room.z+b*f+Math.sin(k*2.4)*1.9*v;}g.visible=u>0&&u<4.2;g.position.set(x,.225,z);g.rotation.y=k%3===0?Math.atan2(-1,Math.sin(k*2.39)):-Math.PI/2+.24*Math.sin(u*9+k);for(const [j,l] of legs.entries())l.rotation.y=.45*Math.sin(t*.028+j*1.6);}
if(inside&&age>.23&&!q.spoke&&!busyV70(t)){q.spoke=true;const j=(q.runs+(room.name==='KFC'?0:1))%2;sayNew92(a.r.name,fastFoodLines94[j],t,j?4.5:4.9,play);}
if(t>q.soundAt&&age<4.1){q.soundAt=t+115;const d=Math.hypot(p.x-5.0,p.z-room.z);if(play&&d<7&&audio?.state==='running'){const v=.055*amb62.value*(voicePriority59(t)?.28:1)/(1+(d/2.8)**2),pan=trafficPan85(a.r);soundBurst45(audio.currentTime+.006,2600,.032,v,pan);soundBurst45(audio.currentTime+.035,920,.055,v*.58,pan);}}
}}
const cartMan93=pantoActor93('Plechař s vozíkem',26.55,-36.9,0x857348,.25),writerA93=pantoActor93('Sprejer u zdi 1',30.4,-34.68,0x3d4c55,Math.PI),writerB93=pantoActor93('Kritik tagu',33.95,-34.92,0x5d433f,-Math.PI/2),writerC94=pantoActor93('Sprejer u zdi 2',32.25,-34.68,0x574259,Math.PI);
const wallWriters94=[writerA93,writerC94].map((a,i)=>{const c=i?0x574259:0x3d4c55;a.b.children[1].scale.x*=1.17;a.b.children[1].scale.z*=1.12;ovalLocal(a.b,[.17,.145,.12],[0,.46,-.08],c);ovalLocal(a.hh,[.144,.047,.127],[0,.102,-.007],i?0x272b30:0x55624a);plank(a.hh,[.18,.026,.13],[0,.077,.136],i?0x272b30:0x55624a);for(const l of a.legs){l.children[0].scale.x*=1.24;l.children[0].scale.z*=1.24;l.children[1].scale.x*=1.28;l.children[1].scale.z*=1.28;}
const can=new T.Group();a.arms[1].add(can);can.position.set(.03,-.31,.198);const m=new T.Mesh(new T.CylinderGeometry(.048,.048,.21,9),mat(0xd4d3c7));can.add(m);plank(can,[.067,.05,.067],[0,.117,0],i?0xb92ab8:0x4289db);can.rotation.x=.45;const dots=Array.from({length:6},()=>{const v=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:i?0xd488e8:0x58c4e6,transparent:true,opacity:.0,depthWrite:false}));scene.add(v);v.visible=false;return v});return {a,can,dots};});
const criticLine94='Urazit ruce! Je to hnus!';Object.assign(dubbed77,{[criticLine94]:['../v101/kritik-graffiti-v94.mp3',3.333]});
const cart93=new T.Group();extras93.add(cart93);cart93.position.set(27.5,.1,-36.9);plank(cart93,[.64,.09,.92],[0,.32,0],0x616b68);for(const x of [-.25,.25])for(const z of [-.33,.33]){const wheel=new T.Mesh(new T.CylinderGeometry(.13,.13,.06,8),mat(0x28282a));wheel.rotation.z=Math.PI/2;wheel.position.set(x,.17,z);cart93.add(wheel);}
for(const x of [-.23,.23])limb(cart93,[x,.36,.33],[x,.97,.45],.027,0x717672);limb(cart93,[-.23,.97,.45],[.23,.97,.45],.026,0x717672);
const cartCans93=Array.from({length:7},(_,i)=>{const a=new T.Mesh(new T.CylinderGeometry(.07,.07,.29,8),mat([0xc74842,0x669b44,0xd6ac39,0x3b76ae][i%4]));extras93.add(a);return a;});
let cartSpoke93=-1e9,writerSpoke93=-1e9,writerStep93=0;
function pantoFun93(t){legalHint93.hidden=!legalNear93();if(!game16||orbit||!menu16.hidden)return;let p=camera.position;if(Math.hypot(p.x-30,p.z+38)>24)return;const phase=(t/1000)%23,u=Math.max(0,Math.min(1,(phase-5)/2.5));for(const [i,c] of cartCans93.entries()){const ang=i*2.39;c.position.set(27.50+(i%3-1)*.15+u*Math.cos(ang)*.75,.57+Math.max(0,Math.sin(u*Math.PI)*.65)-u*.38,-36.90+(i%2-.5)*.24+u*Math.sin(ang)*1.02);c.rotation.z=u*(1.9+i*.35);}cartMan93.arms[0].rotation.x=-.8+.28*Math.sin(t*.014);if(phase>5&&phase<8&&Math.hypot(p.x-cartMan93.r.position.x,p.z-cartMan93.r.position.z)<3.7&&t-cartSpoke93>19000&&!busyV70(t)){cartSpoke93=t;sayNew92('Plechař s vozíkem','A kurva! To byla celá paleta, vole!',t,2.7);}
for(const [i,{a,can,dots}] of wallWriters94.entries()){const u=(t/1000+i*.73)%4,active=u<2.8;a.arms[1].rotation.set(active?-1.07-.43*Math.sin(u*2.3):-.45,0,active?.26*Math.sin(u*2.7):.10);a.hh.rotation.y=.18*Math.sin(t*.002+i);a.b.rotation.x=active?.08:0;const k=can.getWorldPosition(new T.Vector3());for(const [j,o] of dots.entries()){const q=((u*3+j*.17)%1);o.visible=active&&Math.hypot(p.x-a.r.position.x,p.z-a.r.position.z)<13;o.position.set(k.x+.06*Math.sin(j+u),k.y+.10*Math.sin(q*Math.PI),T.MathUtils.lerp(k.z,-35.700,q));o.scale.setScalar(.05+.16*q);o.material.opacity=.26*(1-q);}if(active&&u<.12&&audio?.state==='running'&&Math.hypot(p.x-a.r.position.x,p.z-a.r.position.z)<6&&t-(a.lastSpray94??-1e9)>3000){a.lastSpray94=t;soundBurst45(audio.currentTime+.006,2300,.42,.045*amb62.value*(voicePriority59(t)?.25:1),trafficPan85(a.r));}}
if(Math.hypot(p.x-31.6,p.z+34.68)<4.2&&t-writerSpoke93>14000&&!busyV70(t)){writerSpoke93=t;writerStep93++;sayNew92('Kritik graffiti',criticLine94,t,3.35,true,1.08,1.1);}writerB93.arms[1].rotation.x=t-writerSpoke93<3500?-.95+.23*Math.sin(t*.017):-.22;writerB93.hh.rotation.y=.15*Math.sin(t*.004);}
const foodGuy93=adult92('Chlap se svačinou',-39.4,-77.7,.3,0x495c43,['Kemo, šel jsem jen na svačinu.','Za ten sendvič jsem dal celej denní rozpočet.']);const sandwich93=ovalLocal(foodGuy93.arms[1],[.095,.055,.13],[0,-.24,.19],0xd4a15f);
const snackDog93=dogs[2].r.clone(true);snackDog93.name='Zloděj svačin';scene.add(snackDog93);const bunDog93=ovalLocal(snackDog93,[.10,.038,.07],[0,.32,.45],0xd2a05f);
const umbrella93=new T.Group();extras93.add(umbrella93);const umb93=new T.Mesh(new T.ConeGeometry(.56,.24,7),mat(0xc24640));umb93.position.y=.12;umbrella93.add(umb93);limb(umbrella93,[0,-.65,0],[0,.14,0],.025,0x565452);
let dogGag93=-99999,rainGag93=-99999,buskerAt93=-99999;
function littleWorldFun93(t){const p=camera.position;const d=Math.hypot(p.x+38,p.z+79);snackDog93.visible=game16&&!orbit&&d<27;if(snackDog93.visible){const phase=(t/1000)%26,u=Math.min(1,Math.max(0,(phase-4)/4));snackDog93.position.set(-38.8+u*4.3,.10+.035*Math.sin(t*.021),-77.7);snackDog93.rotation.y=Math.PI/2;bunDog93.visible=phase>=4;sandwich93.visible=phase<4;if(phase>=4&&phase<7&&d<6.0&&t-dogGag93>23000&&!busyV70(t)){dogGag93=t;sayNew92('Chlap se svačinou','Můj sendvič! Ty chlupatej hajzle, vrať mi ho!',t,3.3);}}
const wet=weatherRain17&&game16&&!orbit&&Math.hypot(p.x+35,p.z+67)<18;umbrella93.visible=wet;if(wet){const phase=(t/1000)%18,u=Math.min(1,Math.max(0,(phase-6)/2.5));umbrella93.position.set(-36.65+u*2.8,1.88+Math.sin(u*Math.PI)*1.16-u*.9,-67.2-u*1.1);umbrella93.rotation.z=-u*1.8;if(phase>6&&phase<8&&Math.hypot(p.x+36.65,p.z+67.2)<3.7&&t-rainGag93>16000&&!busyV70(t)){rainGag93=t;sayNew92('Ztracený výletník','Kurva, deštník! To je větší vítr než na mým hajzlu!',t,3.6);}}
if(game16&&!orbit&&audio?.state==='running'&&Math.hypot(p.x+33.14,p.z+72.15)<6&&!busyV70(t)&&t-buskerAt93>4300){buskerAt93=t;for(const [i,h] of [247,277,233,196].entries())try{trafficTone85(h,.025,.18,0,'triangle',h,i*.21);}catch{}}
}
for(const q of trams29){const a=new T.Group();q.a.add(a);a.position.set(.66,1.72,7.53);plank(a,[.075,.30,.055],[0,.10,.018],0x314453);ovalLocal(a,[.04,.05,.024],[0,.30,.02],0xc29d80);q.wave93=a;q.wasStop93=false;}
let missedAt93=-99999;
function tramFun93(t){for(const q of trams29){if(q.wasStop93&&!q.stop92){q.waveAt93=t;if(game16&&!orbit&&!ride92&&q.a.visible&&nearestDoor92(q).d<4.2&&t-missedAt93>9000&&!busyV70(t)){missedAt93=t;sayNew92('Řidič šaliny','Čau kemo! Další jede, když se neposere!',t,2.8);}}q.wasStop93=q.stop92;if(q.wave93){const u=t-(q.waveAt93??-99999);q.wave93.rotation.z=u<1800?.65*Math.sin(u*.019):-.15;}}}

separateClub92();
indexSolids77();
const lightsMobile89=[];scene.traverse(o=>{if(o.isPointLight||o.isSpotLight)lightsMobile89.push(o);});
const lightPos89=new T.Vector3();let lightAt89=-Infinity;
function mobileLights89(t){if(t-lightAt89<500)return;lightAt89=t;const ranked=lightsMobile89.map(l=>{l.getWorldPosition(lightPos89);return [l,lightPos89.distanceToSquared(camera.position)];}).sort((a,b)=>a[1]-b[1]);for(let i=0;i<ranked.length;i++){const l=ranked[i][0];if(i<4)l.layers.enable(0);else l.layers.disable(0);}}
document.body.dataset.ready='true';

// V94 — experimental hand-painted Brno pocket world. All assets procedural and original.
const retro94=new T.Group();retro94.name='RETRO BRNO / zkušební grafika';scene.add(retro94);
let retroSeed94=94311;const rnd94=()=>((retroSeed94=(Math.imul(retroSeed94,1664525)+1013904223)|0)>>>0)/4294967296;
const texture94={};function makeTex94(kind,scale=1){const key=kind+'_'+scale;if(texture94[key])return texture94[key];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#ded9cc';g.fillRect(0,0,64,64);
if(kind==='brick'){g.fillStyle='#a9a197';g.fillRect(0,0,64,64);for(let y=0;y<8;y++)for(let x=-1;x<5;x++){let v=188+Math.floor(rnd94()*45);g.fillStyle='rgb('+v+','+(v-7)+','+(v-14)+')';g.fillRect(x*16+(y%2)*8+1,y*8+1,15,7);g.fillStyle='#e7e0d1';g.fillRect(x*16+(y%2)*8+1,y*8+1,14,1);}}
else if(kind==='paving'){g.fillStyle='#b4aea2';g.fillRect(0,0,64,64);for(let y=0;y<8;y++)for(let x=-1;x<8;x++){const v=193+Math.floor(rnd94()*43);g.fillStyle='rgb('+v+','+(v-3)+','+(v-7)+')';g.fillRect(x*10+(y%2)*5+1,y*8+1,9,7);}}
else if(kind==='wood'){for(let x=0;x<8;x++){let v=180+Math.floor(rnd94()*53);g.fillStyle='rgb('+v+','+(v-9)+','+(v-20)+')';g.fillRect(x*8,0,7,64);g.fillStyle='#969084';g.fillRect(x*8+7,0,1,64);for(let j=0;j<4;j++)g.fillRect(x*8+2,Math.floor(rnd94()*60),1,4+Math.floor(rnd94()*8));}}
else {for(let j=0;j<300;j++){const v=(kind==='asphalt'?155:192)+Math.floor(rnd94()*40);g.fillStyle='rgba('+v+','+v+','+v+',.32)';g.fillRect(Math.floor(rnd94()*64),Math.floor(rnd94()*64),1+Math.floor(rnd94()*3),1+Math.floor(rnd94()*3));}if(kind==='plaster'){g.fillStyle='#bcb6a8';for(let i=0;i<5;i++){const x=Math.floor(rnd94()*64),y=Math.floor(rnd94()*64);g.fillRect(x,y,3,1);g.fillRect(x+2,y,1,4);}}}
const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(scale,scale);tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter;texture94[key]=tex;return tex;}
const retroMats94=new Map();let retroCount94=0;
function retroMaterial94(m,kind,sz){const key=m.uuid+'|'+kind+'|'+sz;let n=retroMats94.get(key);if(!n){n=m.clone();n.map=makeTex94(kind,sz);n.roughness=.95;retroMats94.set(key,n);}return n;}
function paintSurfaces94(o){if(!o.isMesh||!o.visible||o.isInstancedMesh||o.material?.map||!o.material?.isMeshStandardMaterial||o.material.transparent||o.material.emissiveIntensity>1.1||!o.geometry?.attributes?.uv)return;const m=o.material;const p=o.geometry.parameters;
 if(o.geometry.type==='ShapeGeometry'&&Math.abs(o.rotation.x+Math.PI/2)<.05&&o.parent===scene&&m.color.getHex()!==0xeee9ca){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;if(b.max.x-b.min.x<4||b.max.y-b.min.y<3)return;const h=m.color.getHSL({});if(h.s<.13||h.h>.07&&h.h<.17){o.material=retroMaterial94(m,h.s<.13?'asphalt':'paving',.38);retroCount94++;}return;}
 if(o.geometry.type!=='BoxGeometry'||!p)return;const {width:w,height:h,depth:d}=p;const col=m.color.getHSL({});const max=Math.max(w,d,h);let kind=null;
 if(h<.26&&w>2.8&&d>2.8)kind=col.s<.15?'asphalt':'paving';
 else if(h>=1.35&&Math.max(w,d)>2.35&&Math.min(w,d)>.10&&col.l>.19&&col.l<.83)kind=col.h>.008&&col.h<.063&&col.s>.36?'brick':'plaster';
 else if(h<.20&&Math.max(w,d)>1.3&&Math.min(w,d)>.25&&col.h>.045&&col.h<.13&&col.s>.25)kind='wood';
 if(kind){const rep=max>25?12:max>10?6:max>4?3:1;o.material=retroMaterial94(m,kind,rep);retroCount94++;}
}
for(const o of [...scene.children])if(o.isMesh)paintSurfaces94(o);
for(const g of [world92,panto91,city29,world84,railway30,world77.g])if(g?.traverse)g.traverse(paintSurfaces94);
// Facade cards on the perimeter, made as one original painted texture per style, no new walkable geography.
const facade94=[];for(let i=0;i<5;i++){let c=document.createElement('canvas');c.width=128;c.height=128;let g=c.getContext('2d');const colors=['#c9b494','#a5b1aa','#cea58e','#c5c4af','#c5aa79'];g.fillStyle=colors[i];g.fillRect(0,0,128,128);for(let j=0;j<110;j++){g.fillStyle=rnd94()<.5?'#00000012':'#ffffff1d';g.fillRect(rnd94()*128,rnd94()*128,2,2);}for(let y of [12,45,78]){g.fillStyle='#877d6a';g.fillRect(0,y+23,128,3);for(let x of [11,44,77,110]){g.fillStyle='#e4d8bb';g.fillRect(x-3,y-3,20,23);g.fillStyle='#39434c';g.fillRect(x,y,14,17);g.fillStyle=(i+y+x)%3?'#71848a':'#d7ad62';g.fillRect(x+2,y+2,4,13);g.fillStyle='#b6aa90';g.fillRect(x+7,y,1,17);g.fillRect(x,y+8,14,1);}}g.fillStyle='#5b554c';g.fillRect(0,104,128,24);g.fillStyle='#807365';g.fillRect(0,104,128,3);for(let x=9;x<128;x+=32){g.fillStyle='#302f2b';g.fillRect(x,109,20,19);}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapLinearFilter;facade94.push(new T.MeshStandardMaterial({map:t,roughness:.92,side:T.DoubleSide}));}
function backdrop94(x,z,w,h,d,i,rot=0){const b=bx29(retro94,x,h/2,z,w,h,d,0x94897b);b.rotation.y=rot;const face=new T.Mesh(new T.PlaneGeometry(w,h),facade94[i%5]);face.position.set(x+Math.sin(rot)*(d/2+.02),h/2,z+Math.cos(rot)*(d/2+.02));face.rotation.y=rot;retro94.add(face);const roof=bx29(retro94,x,h+.13,z,w+.28,.26,d+.3,0x514d47);roof.rotation.y=rot;return b;}
for(let i=0;i<5;i++)backdrop94(-51+i*8.6,-95,8.35,7.2+i%3*1.1,4.6,i);
for(let i=0;i<3;i++)backdrop94(-52.5,-76.8+i*7.7,7.4,6.1+i%2*1.5,4.3,i+2,Math.PI/2);
for(let i=0;i<3;i++)backdrop94(-24.4,-83.9+i*6.4,6.15,7.5+i%2,3.8,i+1,-Math.PI/2);
// Small absurd sights, with room around existing NPCs; never create a second game map.
function freeSpot94(x,z,min=1.6){const fixed=visitorAnchors92();for(let i=0;i<70;i++){const r=i===0?0:.45+Math.floor(i/10)*.46,ang=i*2.399963,xx=x+Math.sin(ang)*r,zz=z+Math.cos(ang)*r;if(!collidesMap77(xx,zz)&&world77.walkable(xx,zz)&&!fixed.some(o=>Math.abs(o.position.y-floorAt(xx,zz))<1&&Math.hypot(o.position.x-xx,o.position.z-zz)<min))return [xx,zz];}return null;}
const clockSpot94=[[-5,-79],[-8.5,-77.4],[-3.4,-77.8],[-9,-75.1],[-5.8,-73.9],[-6.2,-50.1]].find(([x,z])=>world77.walkable(x,z)&&safeVisitor92(x,z,0,visitorAnchors92(),2)&&[-1,0,1].every(i=>[-1,0,1].every(j=>!collidesMap77(x+i*1.05,z+j*1.05)))&&!stationPaths92.some(path=>path.some(([px,pz])=>Math.hypot(x-px,z-pz)<2)))||freeSpot94(-5,-79,1.8);
let clock94=null,marble94=null,clockActor94=null,clockLady94=null;
const clockLines94=['Je jedenáct? Já už tu kempuju tři hodiny, do prdele.','Dvanáct mega a nevím, kolik je hodin. To je štatl!','Kuličku nechytil nikdo. Spadla mi do škopku!'];
const clockLadyLines94=['Ach, tak velkýho doma nemám! Vešel by se?'];
if(clockSpot94){const [x,z]=clockSpot94,y=.19+floorAt(x,z);clock94=new T.Group();clock94.name='Brněnský orloj · černý falus';clock94.position.set(x,y,z);retro94.add(clock94);
const base=new T.Mesh(new T.CylinderGeometry(.96,.96,.15,18),mat(0x9b9790));base.position.y=.075;clock94.add(base);
const darkClock94=new T.MeshStandardMaterial({color:0x25282b,roughness:.27,metalness:.18});
const profile=[[0,0],[.73,0],[.75,.13],[.75,.8],[.74,1.8],[.70,2.7],[.64,3.55],[.55,4.27],[.43,4.86],[.27,5.25],[.12,5.48],[0,5.53]].map(([r,h])=>new T.Vector2(r,h+.15));const shell=new T.Mesh(new T.LatheGeometry(profile,24),darkClock94);shell.castShadow=true;shell.receiveShadow=true;clock94.add(shell);
for(const [r,h] of [[.752,1.2],[.743,1.95],[.708,2.86],[.645,3.75],[.546,4.5],[.37,5.10]]){const ring=new T.Mesh(new T.TorusGeometry(r,.012,4,24),mat(0x131516));ring.rotation.x=Math.PI/2;ring.position.y=h;clock94.add(ring);}
for(let i=0;i<4;i++){const hole=new T.Mesh(new T.PlaneGeometry(.17,.13),new T.MeshBasicMaterial({color:0x151619,side:T.DoubleSide}));const a=i*Math.PI/2;hole.position.set(Math.sin(a)*.753,1.35,Math.cos(a)*.753);hole.rotation.y=a;clock94.add(hole);}marble94=ovalLocal(clock94,[.09,.09,.09],[0,1.35,.86],0x7db9d4);marble94.visible=false;
board('BRNĚNSKÝ ORLOJ (ČERNÝ FALUS)',x,2.45+y,z+.94,2.75,.38,'#25272a','#ffe2a1');solids.push([x-.95,x+.95,z-.95,z+.95]);indexSolids77();
let spot=freeSpot94(x+2.2,z+.2,1.4);if(spot)clockActor94=adult92('Lovec kuliček',...spot,-.6,0x714b42,clockLines94);spot=freeSpot94(x-2.2,z+.5,1.4);if(spot){clockLady94=adult92('Obdivovatelka orloje',...spot,.6,0xb85b7e,clockLadyLines94);clockLady94.r.rotation.y=Math.atan2(x-spot[0],z-spot[1]);ovalLocal(clockLady94.hh,[.14,.074,.13],[0,.09,-.025],0x836044);for(const d of [-1,1])ovalLocal(clockLady94.hh,[.050,.12,.060],[d*.117,-.026,-.035],0x836044);}
}
const streetGags94=[];for(const [a,lines] of [[clockActor94,clockLines94],[clockLady94,clockLadyLines94]])if(a)streetGags94.push({a,name:a.r.name,lines,last:-99999,n:0});
for(const [name,x,z,col,lines] of [
 ['Inspektor brněnského metra',-30,-47,0x285e65,['Metro? Jasně. Tady je vchod. Otevření: až někdy po smrti.','Kemo, náhradní doprava je pěšky. Už asi padesát let.']],
 ['Fanoušek šaliny',-15,-51,0x314d83,['Jednička přijede dřív, než mi vyklíčí fousy. Snad.','Bacha kemo, v šalině sedím už od Bystrce. A furt nevím, kde su!']],
 ['Správce výluky',-37.3,-77.3,0xb98538,['Tady opravujeme opravu. Za dva týdny opravíme opravu opravy.','Kam jdeš? Všude objížďka, vole. Aj na hajzl.']]
]){const pt=freeSpot94(x,z);if(!pt)continue;const a=adult92(name,...pt,0,col,lines);streetGags94.push({a,name,lines,last:-99999,n:0});}
if(streetGags94[0]){const p=streetGags94[0].a.r.position;plank(streetGags94[0].a.arms[1],[.22,.28,.045],[0,-.22,.13],0xecdcb2);board('METRO B / TERMÍN: NIKDY',p.x+.75,2.35,p.z-.6,1.95,.36,'#273b41','#f3d366');}
if(streetGags94[2]){const p=streetGags94[2].a.r.position;plank(streetGags94[2].a.hh,[.30,.07,.29],[0,.135,0],0xe8a535);}
const sticker94=[];const stickerColors94=[0xeac849,0xd46644,0x74a9b5,0xa0ad6c,0xa480ab,0xe4c7a2];
for(const [i,[name,x,z]] of [['FBB',-12,6],['ŠALINA',-22,-52],['ŠKOPEK',-34.6,-70.8],['PĚTKA',21,-34],['KULIČKA',-5.0,-79],['ŠTATL',-44.2,-86.2]].entries()){
let pt=freeSpot94(x,z,.80);if(!pt&&!collidesMap77(x,z)&&x>-54&&x<42&&z>-39&&z<29)pt=[x,z];if(!pt)continue;const [px,pz]=pt,y=floorAt(px,pz)+.78;const g=new T.Group();g.position.set(px,y,pz);retro94.add(g);let matS=new T.MeshStandardMaterial({color:stickerColors94[i],emissive:stickerColors94[i],emissiveIntensity:.3,metalness:.1,roughness:.68});const badge=new T.Mesh(new T.CylinderGeometry(.21,.21,.07,6),matS);badge.rotation.x=Math.PI/2;g.add(badge);let lab=board(name,0,0,0,.49,.21,'#24262a','#fff2c2');scene.remove(lab);g.add(lab);lab.position.z=.044;sticker94.push({name,g,y,taken:false});}
const hud94=document.createElement('div');hud94.id='retro94';hud94.hidden=true;hud94.textContent='ŠTATL · 0/'+sticker94.length;document.body.appendChild(hud94);Object.assign(hud94.style,{position:'fixed',top:'max(8px,env(safe-area-inset-top))',right:'max(10px,env(safe-area-inset-right))',zIndex:'6',background:'#242621da',color:'#ffe397',border:'1px solid #b69e68',padding:'5px 8px',borderRadius:'3px',font:'800 11px system-ui',pointerEvents:'none'});
let collected94=0,nextGag94=-99999,toastEnd94=0;function retroTick94(t,play=true){hud94.hidden=!game16||orbit||!menu16.hidden;if(hud94.hidden)return;const p=camera.position;
 for(const a of sticker94){if(a.taken)continue;const d=Math.hypot(p.x-a.g.position.x,p.z-a.g.position.z);a.g.visible=d<25;if(d<25){a.g.position.y=a.y+.10*Math.sin(t*.003);a.g.rotation.y=t*.0015;}if(d<.88&&Math.abs(p.y-a.y)<1.9){a.taken=true;a.g.visible=false;collected94++;toastEnd94=t+1850;hud94.textContent='+'+a.name+' · '+collected94+'/'+sticker94.length;}}
 if(t>toastEnd94)hud94.textContent=collected94===sticker94.length?'ŠTATL KOMPLETNÍ!':'ŠTATL · '+collected94+'/'+sticker94.length;
 if(clock94&&marble94&&Math.hypot(p.x-clock94.position.x,p.z-clock94.position.z)<23){const u=(t/1000)%23;marble94.visible=u>9&&u<13;marble94.position.set(0,1.35-Math.min(1.17,Math.max(0,u-9)*.65),.86+Math.max(0,u-10.5)*.30);}
 if(t-nextGag94<4800||busyV70(t)||act21)return;const near=streetGags94.map(q=>({q,d:Math.hypot(p.x-q.a.r.position.x,p.z-q.a.r.position.z)})).filter(({q,d})=>q.a.r.visible&&d<2.9&&t-q.last>15000).sort((a,b)=>a.d-b.d)[0]?.q;if(near){nextGag94=t;near.last=t;const line=near.lines[near.n++%near.lines.length];sayNew92(near.name,line,t,Math.min(5.5,Math.max(2.4,line.length*.07)),play);}}
const retroStatus94=()=>({textures:Object.keys(texture94).length,textured:retroCount94,facades:facade94.length,stickers:sticker94.length,collected:collected94,clock:!!clock94,gags:streetGags94.map(q=>({name:q.name,x:q.a.r.position.x,z:q.a.r.position.z}))});

indexSolids77();
function bachyTick94(t){if(!bachy77.r.visible||isChosen40(bachy77)||brawl21?.n===bachy77)return;const q=activeCast77?.a===bachy77&&activeCast77;const laughing=!!q&&q.i!==2;bachy77.b.rotation.x=.055+(laughing?.13*Math.abs(Math.sin(t*.015)):0);bachy77.b.position.y=.79+(laughing?.038*Math.abs(Math.sin(t*.021)):0);bachy77.hh.rotation.x=laughing?-.14*Math.sin(t*.016):.02;for(const [i,a] of bachy77.arms.entries()){a.rotation.set(-.42+(laughing?.12*Math.sin(t*.015+i):0),0,i?-.48:.48);}bachy77.mouth.scale.x=.057;bachy77.mouth.scale.y=laughing?.021+.013*Math.abs(Math.sin(t*.028)):.013;}

// V94 visual comedy: covered stage lane, birds and a staged fictional slapstick fight.
const bushLane94=[[18.7,-22.3],[19.4,-22.3],[18,-21.6],[20.1,-22.3]].find(([x,z])=>!collidesMap77(x,z)&&!collidesMap77(x,z+1.1)&&!collidesMap77(x-.6,z))||[18.7,-22.3];
const [sx94,sz94]=bushLane94;
const bush94=new T.Group();scene.add(bush94);bush94.position.set(sx94-.36,floorAt(sx94,sz94),sz94-.54);
for(let i=0;i<5;i++){const o=new T.Mesh(new T.IcosahedronGeometry(.39+(i%2)*.12,0),mat([0x4a6644,0x697b43,0x5a7341][i%3]));o.position.set((i%3-1)*.36,.40+(i%2)*.23,(i%2-.5)*.49);o.scale.set(1.13,1.10,.85);bush94.add(o);}
const sausageGuy94=person(sx94,sz94,floorAt(sx94,sz94),6,'street',1.0);sausageGuy94.r.name='Pán s klobásou';tint51(sausageGuy94,0x6a4833,0xc0a482,0xc0a482);sausageGuy94.b.children[1].material=mat(0xc0a482);sausageGuy94.b.children[2].material=mat(0x383439);
const coatFlaps94=[];for(const sign of [-1,1]){const pivot=new T.Group();pivot.position.set(sign*.17,.40,-.05);sausageGuy94.b.add(pivot);coatFlaps94.push(pivot);plank(pivot,[.20,.69,.085],[-sign*.08,-.33,.07],0x725039);plank(pivot,[.075,.54,.04],[-sign*.16,-.25,.126],0xa27b58);plank(pivot,[.22,.44,.12],[-sign*.04,-.66,-.02],0x684938);}
plank(sausageGuy94.b,[.36,.63,.1],[0,.05,-.13],0x6b4933);plank(sausageGuy94.b,[.29,.21,.17],[0,.006,.02],0x343038);sausageGuy94.r.visible=false;
const sausage94=new T.Group();sausageGuy94.arms[1].add(sausage94);sausage94.position.set(.03,-.31,.16);limb(sausage94,[-.48,0,0],[.48,0,0],.083,0x9b4726);ovalLocal(sausage94,[.080,.085,.083],[-.48,0,0],0xa44f30);ovalLocal(sausage94,[.080,.085,.083],[.48,0,0],0xa44f30);
for(let i=0;i<5;i++){const mark=plank(sausage94,[.027,.13,.09],[-.32+i*.16,.01,.05],0x693b29);mark.rotation.z=.34;}for(const side of [-1,1]){ovalLocal(sausage94,[.047,.048,.045],[side*.54,0,0],0x8c341d);plank(sausage94,[.06,.025,.023],[side*.575,.02,0],0xe9c69e);}sausage94.visible=false;
let sausageAt94=0,sausageNext94=-99999,sausageReveal94=0,sausagePunch94=0;
const sausageAsk94='Chcete vidět moji klobásu?',sausageAnswer94='ESO PESO, píčo!';
Object.assign(dubbed77,{'Ach ne, oni se bijí! Skandál!':['../v101/rvacka-skandal-v94.mp3',3.328],'Tady teče krev! Jóóó!':['../v101/rvacka-krev-v94.mp3',2.663],'Pomoc! To je naprostý šílenec!':['../v101/rvacka-pomoc-v94.mp3',3.423]});
Object.assign(dubbed77,{[petkaDogLine94]:['../v101/pes-petka-v94.mp3',2.381]});
Object.assign(dubbed77,{[sausageAsk94]:['../v101/klobasa-otazka-v94.mp3',2.729],[sausageAnswer94]:['../v101/klobasa-punch-v94.mp3',2.033]});
const ladyPos94=[[-8.3,-67.35],[-8.8,-66.8],[-18.9,-68.5],[-10.1,-68.3],[-38.8,-81.4]].find(([x,z])=>world77.walkable(x,z)&&safeVisitor92(x,z,0,visitorAnchors92(),1.35))||[-38.8,-81.4];
const lady94=person(ladyPos94[0],ladyPos94[1],floorAt(...ladyPos94),5,'street',.45);tint51(lady94,0x985e75,0xc6a28e,0x494654);note51(lady94,'Krmička holubů',1.95);actors55.push(lady94.r);interaction21.push({actor:lady94,name:'Krmička holubů',type:'street'});ovalLocal(lady94.hh,[.14,.04,.14],[0,.10,.018],0x624752);plank(lady94.b,[.15,.20,.14],[.18,.19,.12],0xc09c61);
const flocks94=[{center:ladyPos94,n:6},{center:[-38.5,-79.2],n:5},{center:[-11.35,5.9],n:4}].map(({center,n})=>({center,birds:Array.from({length:n},(_,i)=>{const g=new T.Group();scene.add(g);const c=[0x868993,0x646b78,0xb0aeb0][i%3];ovalLocal(g,[.10,.096,.16],[0,.09,0],c);ovalLocal(g,[.055,.058,.06],[0,.16,.11],0x505c66);plank(g,[.039,.028,.065],[0,.145,.176],0x96796b);ovalLocal(g,[.062,.019,.082],[0,.065,-.14],0x4d5663);const wings=[-1,1].map(s=>{const w=new T.Group();w.position.set(s*.05,.10,.01);g.add(w);ovalLocal(w,[.122,.023,.12],[s*.085,0,-.015],c);return w;});g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});return {g,wings,i};}),takeoff:-99999,coo:-99999}));
let ladySpoke94=-99999;
const plankSkate94=new T.Group();club77.guest1.arms[1].add(plankSkate94);plankSkate94.position.set(.03,-.31,.19);plank(plankSkate94,[.75,.045,.22],[0,0,0],0x8a6544);plank(plankSkate94,[.69,.018,.20],[0,.028,0],0x27272c);for(const x of [-.22,.22])for(const z of [-.105,.105])ovalLocal(plankSkate94,[.053,.052,.04],[x,-.058,z],0xdea95c);
let fightStart94=0,fightFx94=false,fightDone94=0;
function avoidBistroBird94(x,z){const l=-18.05,r=-10.65,a=-65.83,b=-60.15;if(x<=l||x>=r||z<=a||z>=b)return [x,z];const distances=[x-l,r-x,z-a,b-z],k=distances.indexOf(Math.min(...distances));return k===0?[l-.07,z]:k===1?[r+.07,z]:k===2?[x,a-.07]:[x,b+.07];}
function gagsTick94(t,play=true){
 const playing=game16&&!orbit&&menu16.hidden,p=camera.position;
 const d=Math.hypot(p.x-sx94,p.z-sz94),a=sausageGuy94,hide=()=>{a.r.visible=false;sausageAt94=0;sausageReveal94=0;sausagePunch94=0;sausage94.visible=false;};
 if(!playing||d>10){hide();}else{
  if(!sausageAt94&&d<3.8&&t>sausageNext94&&!busyV70(t)&&!brawl21){sausageAt94=t;sausageNext94=t+38000;sayNew92('Pán s klobásou',sausageAsk94,t,2.8,play);}
  if(sausageAt94){const u=(t-sausageAt94)/1000;if(u>2.9&&!sausageReveal94&&!busyV70(t)){sausageReveal94=t;}if(sausageReveal94&&!sausagePunch94&&t-sausageReveal94>300&&!busyV70(t)){sausagePunch94=t;sayNew92('Pán s klobásou',sausageAnswer94,t,2.1,play);}
   const leave=sausagePunch94>0?Math.max(0,(t-sausagePunch94-2400)/700):0,k=Math.min(1,u/.62)*(1-Math.min(1,leave));
   if(u>12||leave>=1){hide();}else{a.r.visible=true;let x=sx94-.36+.32*k,z=sz94-.62+1.35*k;if(collidesMap77(x,z)){x=sx94;z=sz94;}a.r.position.set(x,floorAt(x,z),z);a.r.rotation.y=Math.atan2(p.x-x,p.z-z);const open=sausageReveal94?T.MathUtils.clamp((t-sausageReveal94)/280,0,1):0;for(const [i,pivot] of coatFlaps94.entries())pivot.rotation.y=(i?-1:1)*open*.86;sausage94.visible=open>.55;a.arms[1].rotation.set(-.35-.84*open-.08*Math.sin(u*6),0,.22+.38*open);a.arms[0].rotation.set(-.21,0,-.17-.48*open);a.mouth.scale.y=.012+.015*Math.abs(Math.sin(u*7));}}
 }
 const dl=Math.hypot(p.x-ladyPos94[0],p.z-ladyPos94[1]);
 if(playing&&dl<16){lady94.arms[1].rotation.x=-.8-.45*Math.sin(t*.004);if(dl<3.1&&t-ladySpoke94>26000&&!busyV70(t)){ladySpoke94=t;sayNew92('Krmička holubů','Vy jste moji nejlepší kamarádi. Nejradši vás mám na másle a s omáčkou!',t,5.1,play);}}
 for(const f of flocks94){const d=Math.hypot(p.x-f.center[0],p.z-f.center[1]);const active=playing&&d<20;for(const b of f.birds)b.g.visible=active;if(!active)continue;if(d<2.8&&t>f.takeoff+13000)f.takeoff=t;const age=(t-f.takeoff)/1000,fly=f.takeoff>0&&age<8;
  for(const {g,wings,i} of f.birds){const phase=i*2.3999,rad=.58+i*.21,u=t*.00051+phase,k=fly?Math.sin(age/8*Math.PI):0,x=f.center[0]+Math.cos(u)*rad+k*Math.sin(phase+age*.73)*1.6,z=f.center[1]+Math.sin(u)*rad+k*Math.cos(phase+age*.73)*1.6;const [bx,bz]=avoidBistroBird94(x,z);g.position.set(bx,floorAt(bx,bz)+.02+k*(1.9+(i%3)*.43),bz);g.rotation.y=Math.PI/2-u;g.rotation.x=fly?-.10:.1*Math.sin(t*.009+i);for(const [j,w] of wings.entries())w.rotation.z=(j?1:-1)*(fly?.25+1.00*Math.sin(t*.019+i):.09);}
  if(play&&audio?.state==='running'&&d<12&&t-f.coo>3900&&!busyV70(t)){f.coo=t;const v=.026*(1-d/12)*amb62.value;trafficTone85(238,v,.22,0,'sine',180);trafficTone85(260,v*.8,.30,0,'sine',166,.30);}}
 if(fightStart94){const bad=club77.agit,sk=club77.guest1,age=(t-fightStart94)/1000,d=Math.hypot(p.x-bad.r.position.x,p.z-bad.r.position.z);if(!playing||d>9||age>5.2){fightStart94=0;fightFx94=false;bad.r.rotation.x=0;bad.r.position.y=floorAt(bad.r.position.x,bad.r.position.z);sk.arms[1].rotation.set(0,0,0);}else if(age>=0){sk.r.rotation.y=Math.atan2(bad.r.position.x-sk.r.position.x,bad.r.position.z-sk.r.position.z);const strike=Math.max(0,Math.sin(Math.min(1,age/.56)*Math.PI));sk.arms[1].rotation.x=-.75-1.6*strike;sk.arms[1].rotation.z=.22+strike*.5;if(age>.25&&!fightFx94){fightFx94=true;const q=bad.r.position;impact47(t,q.x,q.y+1.34,q.z,sk.r.rotation.y,.55,play);}if(age>.30){const fall=age<.85?Math.min(1,(age-.30)/.55):age<3.7?1:Math.max(0,1-(age-3.7)/1.20);bad.r.rotation.x=-1.52*fall;bad.r.position.y=floorAt(bad.r.position.x,bad.r.position.z)+.13*fall;}if(age>.60&&age<2.7&&!busyV70(t)&&fightDone94!==fightStart94){fightDone94=fightStart94;sayNew92('Nácek dezolát','Au!',t,1.1,play);}}}
}
const gagStatus94=()=>({lane:bushLane94,sausage:sausageGuy94.r.visible,birds:flocks94.map(f=>f.birds.filter(b=>b.g.visible).length),fight:fightStart94,hit:fightFx94});


// V94 passengers exchange actual places at the two tram stops.
const paxGeo94=new T.BoxGeometry(1,1,1),paxHeadGeo94=new T.SphereGeometry(1,8,6);
const paxColors94=[[0xe2ae87,0x843d4b,0x31343b,0x65402d],[0x9b6348,0x396372,0x495056,0x211d1a],[0xc38d66,0xb6ac45,0x40506e,0x4c382c],[0xefbd9c,0x677685,0x51483e,0x9a7849],[0x6d4939,0x4a6950,0x272d32,0x201c1a],[0xd3a886,0x605084,0x37434d,0x6b513d],[0xbb8b6a,0xc1643e,0x454954,0x3e2d27],[0xe7b89c,0x42637e,0x6a594c,0x724b38]];
function paxPart94(g,geo,col,x,y,z,w,h,d){const o=new T.Mesh(geo,mat(col));o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function makePax94(parent,i,seated=false,scale=1){const g=new T.Group();g.name='Cestující šaliny';parent.add(g);const [skin,shirt,pants,hair]=paxColors94[i%paxColors94.length],wide=.30+(i%3)*.035;
 const leg=[];for(const sign of [-1,1]){const p=new T.Group();g.add(p);p.position.set(sign*.087,seated?.19:.67,0);if(seated){paxPart94(p,paxGeo94,pants,0,-.015,.15,.13,.14,.35);paxPart94(p,paxGeo94,pants,0,-.10,.27,.12,.32,.13);paxPart94(p,paxGeo94,0x35312d,0,-.18,.32,.135,.09,.22);}else{paxPart94(p,paxGeo94,pants,0,-.31,0,.135,.62,.15);paxPart94(p,paxGeo94,0x3f3b35,0,-.615,.035,.15,.11,.21);}leg.push(p);}
 const bodyY=seated?.45:.96;const torso=paxPart94(g,paxGeo94,shirt,0,bodyY,0,wide,.50,.23);for(const sign of [-1,1])paxPart94(g,paxGeo94,shirt,sign*(wide*.5+.055),bodyY-.025,.01,.095,.42,.12);
 const hy=seated?.91:1.425;paxPart94(g,paxHeadGeo94,skin,0,hy,0,.122,.147,.117);paxPart94(g,paxHeadGeo94,hair,0,hy+.072,-.018,.126,.082,.118);g.scale.set(scale*(1+(i%3)*.04),scale,scale);return {g,leg,seated};}
const tramPax94=trams29.map((q,j)=>{const a=q.a,people=[];for(const [i,x,z,size] of [[0,-.80,-6.15,1],[1,.80,-4.65,.97],[2,-.80,5.85,.88],[3,-.80,4.35,.67]]){const p=makePax94(a,i+j,true,size);p.g.position.set(x,size<.8?.99:.79,z);p.g.rotation.y=0;people.push(p);}
 const pairs=[0,1].map(n=>[0,1].map(k=>makePax94(scene,4+n*2+k+j,false,[.93,1.04,.89,1.01][n*2+k])));for(const p of pairs.flat())p.g.visible=false;
 const rot=Math.atan2(-q.dir*26,q.dir*69),cos=Math.cos(rot),sin=Math.sin(rot);const island=[];for(const u of [.57,1.04]){const [cx,cz]=path29(u,q.off),x=cx-2.67*cos+2.38*sin,z=cz+2.67*sin+2.38*cos;const pl=bx29(scene,x,.135,z,.92,.19,7.8,0xa99f8c);pl.rotation.y=rot;island.push(pl);}
 return {q,people,pairs,cos,sin,rot,island,mode:'ride',inside:0,waiting:0};});
function paxPoseMove94(p,r,x,y,z,at,ang,walk){const co=r.cos,si=r.sin;p.g.position.set(at[0]+x*co+z*si,.123+y,at[1]-x*si+z*co);p.g.rotation.y=r.rot+ang;for(let i=0;i<2;i++)p.leg[i].rotation.x=walk?.5*Math.sin(at[2]*.013+i*Math.PI):0;}
function tramPassengers94(t){const clamp=T.MathUtils.clamp;for(const r of tramPax94){const {q,pairs,people}=r,k=((t/36500+q.delay)%1+1)%1,near=Math.hypot(camera.position.x-q.a.position.x,camera.position.z-q.a.position.z)<42||ride92?.q===q;const on=q.a.visible&&near;for(const p of people)p.g.visible=on;r.inside=on?people.length:0;r.waiting=0;const stop1=k>=.32&&k<.44,stop2=k>=.70&&k<.82;const outgoing=stop1?0:stop2?1:k<.32||k>=.82?0:1;const stop=stop1||stop2,progress=stop?(k-(stop1?.32:.70))/.12:0;const actual=[q.a.position.x,q.a.position.z,t];r.mode=stop?'exchange':'ride';
 for(let n=0;n<2;n++)for(let i=0;i<2;i++){const p=pairs[n][i],entering=n!==outgoing,slotZ=i?3.62:1.58,doorZ=2.38+(i?-.18:.18),slotX=i?.36:-.32;p.g.visible=on&&(stop||n===outgoing);
 if(!stop&&entering&&near&&(k>.26&&k<.32||k>.64&&k<.70)){const u=k<.32?(q.dir<0?.57:1.04):(q.dir<0?1.04:.57),st=path29(u,q.off);p.g.visible=true;paxPoseMove94(p,r,-2.67,.13,1.1-i*.52,[st[0],st[1],t],Math.PI/2,false);r.waiting++;continue;}
 if(!stop&&entering&&near&&(k>=.44&&k<.485||k>=.82&&k<.865)){const firstStop=k<.485,u=firstStop?(q.dir<0?.57:1.04):(q.dir<0?1.04:.57),st=path29(u,q.off),v=(k-(firstStop?.44:.82))/.045;p.g.visible=true;paxPoseMove94(p,r,-2.67,.13,4.2+i*.55+v*1.25,[st[0],st[1],t],0,true);r.waiting++;continue;}
 if(!p.g.visible)continue;if(!stop){paxPoseMove94(p,r,slotX,.79,slotZ,actual,0,false);r.inside++;continue;}
 const phase=progress-i*.075;let x,y,z,ang,walking=false;
 if(!entering){const a=clamp(phase/.37,0,1);if(a<.3){const v=a/.3;x=slotX+(-.42-slotX)*v;z=slotZ+(doorZ-slotZ)*v;y=.79;}else if(a<.76){const v=(a-.3)/.46;x=-.42-2.24*v;z=doorZ;y=.79-.66*clamp((v-.30)/.45,0,1);}else{const v=(a-.76)/.24;x=-2.66;z=doorZ+(4.2+i*.55-doorZ)*v;y=.13;}ang=a<.76?-Math.PI/2:0;walking=a>0&&a<1;if(a>=.76)r.waiting++;else r.inside++;
 }else{const a=clamp((phase-.44)/.43,0,1);if(a<.22){x=-2.67;y=.13;z=(1.1-i*.52)+(doorZ-(1.1-i*.52))*a/.22;}else if(a<.72){const v=(a-.22)/.50;x=-2.67+2.26*v;z=doorZ;y=.13+.66*clamp((v-.22)/.52,0,1);}else{const v=(a-.72)/.28;x=-.41+(slotX+.41)*v;z=doorZ+(slotZ-doorZ)*v;y=.79;}ang=a<.22?0:a<.72?Math.PI/2:(i?0:Math.PI);walking=a>0&&a<1;if(a<.72)r.waiting++;else r.inside++;}
 paxPoseMove94(p,r,x,y,z,actual,ang,walking);}
 }}
function passengerStatus94(){return tramPax94.map(r=>({stop:r.q.stop92,mode:r.mode,aboard:r.inside,atStop:r.waiting,visible:r.pairs.flat().filter(p=>p.g.visible).length,fixed:r.people.length}));}


/* V94: Peta navgrid, Shimi in-place kickflip + pivko, beer queue */
const petaGoal94=[[-10.6,6.15],[1.25,6.4],[14.3,6.25],[31.7,4.6],[31.0,-7.8],[19.4,-15.8],[10.3,-17.5],[-3.0,-12.1],[-9.7,-3.3]];
let petaGrid94=null,petaPath94=[],petaGoalIndex94=0,petaReplan94=0,petaPhase94=0,petaStuck94=0,petaFailures94=0;
function petaClear94(x,z){
 const left=z<-9?-14+(-z-9)*.40:-14.2;
 if(z<-22.4||z>7.95||x<left+.8||x>33.8||Math.abs(floorAt(x,z))>.18||wcWall94(x,z))return false;
 return ![[0,0],[.12,0],[-.12,0],[0,.12],[0,-.12]].some(([dx,dz])=>collidesMap77(x+dx,z+dz));
}
function petaObstacles94(a,p){
 return [...new Set([...interaction21.map(q=>q.actor?.r),...cast12.filter(q=>q.kind==='queue'||namedActor87(q)).map(q=>q.r),...rasta.map(q=>q.r),...crowd.map(q=>q.root)])].filter(r=>r?.visible&&r!==a.r&&Math.abs(r.position.y-p.y)<.8&&Math.hypot(r.position.x-p.x,r.position.z-p.z)<7).map(r=>[r.position.x,r.position.z]);
}
function petaPlan94(a,p,t){
 if(!petaGrid94){
  const step=.58,gx=-13.6,gz=-21.8,w=82,h=51,ok=new Uint8Array(w*h),coords=[];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=gx+i*step,z=gz+j*step,k=j*w+i;coords[k]=[x,z];ok[k]=petaClear94(x,z)?1:0;}
  petaGrid94={w,h,ok,coords};
 }
 const {w,h,ok,coords}=petaGrid94, blockers=petaObstacles94(a,p), [tx,tz]=petaGoal94[petaGoalIndex94];
 const localOk=ok.slice();for(let i=0;i<localOk.length;i++)if(localOk[i]&&blockers.some(([x,z])=>Math.hypot(coords[i][0]-x,coords[i][1]-z)<.80))localOk[i]=0;
 let start=-1,dmin=Infinity;
 for(let i=0;i<ok.length;i++)if(ok[i]){
  const d=Math.hypot(p.x-coords[i][0],p.z-coords[i][1]);
  if(d<dmin&&d<1.6&&petaClear94((p.x+coords[i][0])*.5,(p.z+coords[i][1])*.5)&&!blockers.some(([bx,bz])=>Math.hypot(coords[i][0]-bx,coords[i][1]-bz)<.61&&Math.hypot(coords[i][0]-bx,coords[i][1]-bz)<Math.hypot(p.x-bx,p.z-bz))){start=i;dmin=d;}
 }
 if(start<0)return [];
 localOk[start]=1;const back=new Int32Array(ok.length);back.fill(-1);back[start]=start;
 const q=[start];let best=start,bestD=Infinity;
 for(let at=0;at<q.length;at++){const n=q[at],x=n%w,z=Math.floor(n/w),p0=coords[n],d=Math.hypot(tx-p0[0],tz-p0[1]);if(d<bestD){best=n;bestD=d;}
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
   const X=x+dx,Z=z+dz,k=Z*w+X;if(X<0||X>=w||Z<0||Z>=h||back[k]>=0||!localOk[k])continue;
   if(dx&&dz&&(!localOk[z*w+X]||!localOk[Z*w+x]))continue;
   back[k]=n;q.push(k);
  }
 }
 if(best===start)return [];
 const out=[];for(let i=best;i!==start;i=back[i])out.push(coords[i]);out.push(coords[start]);return out.reverse();
}
function runPeta94(a,p,t,dt){
 if(!a.r.visible)return;
 if(!petaPath94.length&&t>=petaReplan94){
  petaPath94=petaPlan94(a,p,t);petaReplan94=t+420;
  if(!petaPath94.length){petaGoalIndex94=(petaGoalIndex94+1)%petaGoal94.length;return;}
 }
 let goal=petaPath94[0];while(goal&&Math.hypot(goal[0]-p.x,goal[1]-p.z)<.10){petaPath94.shift();goal=petaPath94[0];if(!goal){petaGoalIndex94=(petaGoalIndex94+1)%petaGoal94.length;petaFailures94=0;return;}}
 if(!goal)return;
 const [x,z]=goal,d=Math.hypot(x-p.x,z-p.z),speed=4.8,step=Math.min(d,speed*Math.max(.001,Math.min(dt??.016,.045))),nx=p.x+(x-p.x)*step/d,nz=p.z+(z-p.z)*step/d;
 const bp=petaObstacles94(a,p),pl=camera.position;if(Math.abs(pl.y-1.68-p.y)<1.0)bp.push([pl.x,pl.z]);
 if(!petaClear94(nx,nz)||bp.some(([bx,bz])=>Math.hypot(nx-bx,nz-bz)<.63&&Math.hypot(nx-bx,nz-bz)<Math.hypot(p.x-bx,p.z-bz)-.001)){
  if(!petaStuck94)petaStuck94=t;
  if(t-petaStuck94>550){petaPath94=[];petaReplan94=t+100;petaStuck94=0;if(++petaFailures94>=2){petaGoalIndex94=(petaGoalIndex94+1)%petaGoal94.length;petaFailures94=0;}}
  for(const l of a.legs){l.position.y=.79;l.rotation.x=0;}return;
 }
 petaStuck94=0;for(const a0 of standing18){const r=a0.r;if(!r.visible||namedActor87(a0)||danceZone92(r.position.x,r.position.z))continue;const v=r.position,d0=Math.hypot(v.x-nx,v.z-nz);if(d0<.66){const an=Math.atan2(v.x-nx,v.z-nz),i=standing18.indexOf(a0);for(const off of [0,.9,-.9,1.8,-1.8]){const xx=nx+Math.sin(an+off)*.82,zz=nz+Math.cos(an+off)*.82;if(petaClear94(xx,zz)&&!bp.some(([bx,bz])=>Math.hypot(xx-bx,zz-bz)<.62)){v.x=xx;v.z=zz;extraHomes18[i]=[xx,zz];dryStanding18[i]=[xx,zz];break;}}}}p.set(nx,floorAt(nx,nz),nz);a.r.rotation.y=Math.atan2(x-nx,z-nz);petaPhase94+=step/.67*Math.PI;poseWalk46(a,t,petaPhase94,speed,true);
}
const simi94=trio36[0];simi94.prop.visible=false;
simi94.prop=cup21(simi94.a.arms[1],'beer');simi94.prop.name='Šimi · pivko';simi94.prop.position.set(.026,-.254,.199);
const simiLine94='Nemůžu jenom sportovat, musím to vyvažovat pivkama!';
let simiLast94=-99999,simiCycleSpoken94=-1;
function simiSay94(t,play=true,manual=false){
 const a=simi94.a;
 if(isChosen40(a)||!a.r.visible||!game16||orbit||!menu16.hidden||busyV70(t)||(!manual&&dist55(a.r)>3.4)||t-simiLast94<3900)return false;
 const before=localUntil21;scoped55(a.r,()=>sayNew92('Šimi',simiLine94,t,3.75,play,1.0,1.0));
 if(localUntil21===before)return false;simiLast94=t;return true;
}
function simiTick94(t,play=true){
 const d=simi94,a=d.a,period=7400,cycle=Math.floor(t/period),ph=(t%period)/1000,ground=lowGround77(d.x,d.z),q=T.MathUtils.clamp((ph-.30)/.92,0,1),flight=Math.sin(q*Math.PI),air=.59*flight,flip=q*q*(3-2*q)*2*Math.PI;
 const sip=T.MathUtils.clamp((ph-1.45)/1.35,0,1),lift=Math.sin(sip*Math.PI)**.72;
 const yaw0=-.93;
 a.r.position.set(d.x,ground+.12+air,d.z);a.r.rotation.y=yaw0;
 a.b.position.y=.79-.12*Math.max(0,1-Math.abs(ph-.25)/.25)-.05*flight;
 a.b.rotation.set(.04+.14*flight,0,.03*Math.sin(t*.004));
 a.hh.rotation.set(-.30*lift,.08*Math.sin(t*.002),0);
 a.arms[0].rotation.set(-.24-.55*flight,0,.27*flight);a.arms[1].rotation.set(-.35-1.6*lift,0,-.18*flight);
 a.legs[0].rotation.x=-.14*flight;a.legs[1].rotation.x=.20*flight;
 d.carry.visible=false;d.board.visible=true;d.prop.visible=true;d.board.position.set(d.x,ground+.10+air,d.z);d.board.rotation.set(0,yaw0,0);d.board.rotateZ(flip);
 for(const sp of cimiSmoke36)sp.visible=false;
 a.mouth.scale.y=.009+(t-simiLast94<3700?.02*Math.max(0,Math.sin(t*.026)):0);
 if(ph>2.65&&simiCycleSpoken94!==cycle&&simiSay94(t,play))simiCycleSpoken94=cycle;
}
let beerQueueLast94=-99999,beerQueueActor94=null;
function cast94Tick(t,play=true){
 if(!game16||orbit||!menu16.hidden||act21||drink27||brawl21||rScene28||busyV70(t)||t-beerQueueLast94<18000)return;
 const line=cast12.filter(a=>a.kind==='queue'&&a.r.visible&&a.r.position.x>-4&&a.r.position.x<1.2&&a.r.position.z<-1.2&&a.r.position.z>-5.2).sort((a,b)=>dist55(a.r)-dist55(b.r));
 const a=line[0];if(!a||dist55(a.r)>2.7)return;
 const before=localUntil21;scoped55(a.r,()=>sayNew92('Host ve frontě','Já ty holky prostě miluju!',t,2.4,play,.99,.96));
 if(localUntil21>before){beerQueueLast94=t;beerQueueActor94=a;}
}

indexSolids77();

// V94 visual polish — preserve the existing weather cycle, one sun and adaptive mobile quality.
let polishAt94=-1e9;
function polishLight94(t){
 const wet=T.MathUtils.clamp(wet17,0,1),night=uniforms21.nightAmt.value,dawn=Math.max(0,1-Math.min(Math.abs(clockHour17-18.2),Math.abs(clockHour17-6.2))/2.3)*(1-wet);
 const haze=Math.max(wet*.8,Math.max(0,Math.sin(t*.000035+1.5))*.20);
 scene.fog.near=Math.min(scene.fog.near,88-62*haze);scene.fog.far=Math.min(scene.fog.far,160-82*haze);if(scene.fog.far<scene.fog.near+20)scene.fog.far=scene.fog.near+20;
 sun.color.lerp(new T.Color(0xffc48d),dawn*.30);sun.intensity*=1+.13*(1-night)*(1-wet);hemi17.intensity*=.90+.06*wet;
 R.toneMappingExposure=1.14+.23*night;
 contact46.material.opacity=Math.min(.99,.78+.17*(1-wet));
 if(t-polishAt94<220)return;polishAt94=t;
 concrete44.roughness=.94-.14*wet;concrete44.metalness=0;concrete44.bumpScale=.046+.012*wet;
 for(const [key,m] of retroMats94){if(key.includes('|paving|')||key.includes('|asphalt|')){m.roughness=.92-.24*wet;m.metalness=0;}}
 sun.shadow.radius=2.15;sun.shadow.normalBias=.048;
}
const polishStatus94=()=>({fog:[scene.fog.near,scene.fog.far],wet:wet17,roughness:concrete44.roughness,exposure:R.toneMappingExposure,shadow:R.shadowMap.enabled});


function unclutter94(){
 const pinned=visitorAnchors92().concat(rasta.map(a=>a.r),prCast52.map(a=>a.r));const kept=[];
 for(const a of generic87){const r=a?.r,p=r?.position;if(!r?.visible||!p||namedActor87(a)||a.kind==='queue'||a.kind==='bar'||a.kind==='dj'||a.kind==='dance'||a.kind==='skate'||p.y>1.0||p.x<-14||p.x>32||p.z<-20||p.z>8||danceZone92(p.x,p.z))continue;
 const corridor=(p.x<-6&&p.z>-1.8&&p.z<4.2)||(p.x>-6&&p.x<8&&p.z>.2&&p.z<3.6)||(p.x>8&&p.x<21&&p.z>1.6&&p.z<3.3);
 if((corridor&&kept.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<1.9))||pinned.some(q=>q!==r&&q.visible&&Math.abs(q.position.y-p.y)<.8&&Math.hypot(q.position.x-p.x,q.position.z-p.z)<1.05)){r.visible=false;hidden87.add(r);}else kept.push(p.clone());
 }
}
unclutter94();

// V94 - Hlavák: planted pots, ashtrays and two-wheel coffee cart.
const stationFinish94=new T.Group();stationFinish94.name='Hlavák · dlažba, zeleň a káva';scene.add(stationFinish94);
const distanceSegment94=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],u=T.MathUtils.clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(x-a[0]-u*dx,z-a[1]-u*dz);};
const stationClear94=(x,z,rx=.4,rz=.4)=>world77.walkable(x,z)&&safeVisitor92(x,z,0,visitorAnchors92(),Math.max(rx,rz)+.65)&&!stationPaths92.some(path=>path.some((a,i)=>distanceSegment94(x,z,a,path[(i+1)%path.length])<Math.max(rx,rz)+.85))&&[-1,0,1].every(i=>[-1,0,1].every(j=>!collidesMap77(x+i*rx,z+j*rz)));
const addStationSolid94=(x,z,rx,rz)=>solids.push([x-rx,x+rx,z-rz,z+rz]);
let stationPots94=0,stationAsh94=0;
for(const [x,z] of [[-.35,-63.7],[-.35,-69.0],[-.75,-77.4],[-3.0,-48.9],[-8.75,-78.0],[-.20,-52.7]]){if(!stationClear94(x,z,.44,.44))continue;const y=.20;const pot=new T.Mesh(new T.CylinderGeometry(.40,.32,.50,10),mat(0x9e7660));pot.position.set(x,y+.25,z);stationFinish94.add(pot);const dirt=new T.Mesh(new T.CylinderGeometry(.355,.355,.035,10),mat(0x685544));dirt.position.set(x,y+.504,z);stationFinish94.add(dirt);for(let i=0;i<5;i++){const o=new T.Mesh(new T.IcosahedronGeometry(.27+(i%2)*.08,0),mat([0x496b43,0x718251,0x526d3e][i%3]));o.position.set(x+Math.cos(i*2.39)*.20,y+.70+(i%3)*.10,z+Math.sin(i*2.39)*.20);stationFinish94.add(o);}addStationSolid94(x,z,.42,.42);stationPots94++;}
for(const [x,z] of [[-1.10,-66.8],[-1.40,-72.6],[-8.8,-53.6],[-.80,-61.1],[-2.15,-46.8]]){if(!stationClear94(x,z,.16,.16))continue;const rod=new T.Mesh(new T.CylinderGeometry(.10,.12,.58,8),mat(0x555958));rod.position.set(x,.49,z);stationFinish94.add(rod);const tray=new T.Mesh(new T.CylinderGeometry(.24,.20,.10,10),mat(0x777e7a));tray.position.set(x,.83,z);stationFinish94.add(tray);bx29(stationFinish94,x,.89,z,.31,.025,.18,0x353c3a);addStationSolid94(x,z,.18,.18);stationAsh94++;}
const coffeePoint94=[[-1.9,-68.2],[-1.7,-74.7],[-3.1,-77.0],[-5.0,-75.5],[-8.8,-49.9],[-1.6,-53.0],[-5.0,-46.4]].find(([x,z])=>stationClear94(x,z,.92,.70)&&stationClear94(x-.94,z,.30,.30));
let coffeeVendor94=null,coffeeLast94=-99999;
if(coffeePoint94){const [x,z]=coffeePoint94;const cart=new T.Group();stationFinish94.add(cart);cart.position.set(x,.20,z);const frame=0x524335;bx29(cart,0,.57,0,1.48,.65,.81,0x624f42);bx29(cart,0,.93,0,1.64,.11,.99,0xc3a77c);for(const d of [-1,1]){const tire=new T.Mesh(new T.TorusGeometry(.36,.055,6,16),mat(0x373837));tire.rotation.y=Math.PI/2;tire.position.set(d*.78,.35,0);cart.add(tire);for(let i=0;i<5;i++)rod29(cart,[d*.78,.35,0],[d*.78,.35+Math.cos(i*1.257)*.32,Math.sin(i*1.257)*.32],.013,0x9b9d92);rod29(cart,[d*.59,.93,-.33],[d*.59,2.12,-.33],.025,frame);}for(let i=0;i<6;i++)bx29(cart,0,2.13,-.41+i*.164,1.67,.065,.17,i%2?0x4e7567:0xe9dcc3);bx29(cart,.14,1.15,.10,.55,.39,.45,0x727d7b);bx29(cart,.14,1.30,.35,.47,.16,.035,0x353b3b);bx29(cart,.12,1.03,.39,.32,.045,.15,0x9da2a0);for(let i=0;i<3;i++){const cup=new T.Mesh(new T.CylinderGeometry(.07,.05,.13,8),mat(0xf4eee2));cup.position.set(-.48+i*.16,1.055,-.26);cart.add(cup);}const sign=board('KÁVA · S SEBOU',x-.76,1.59,z,.85,.25,'#4e7567','#fff6db',-Math.PI/2);stationFinish94.add(sign);rod29(cart,[-.59,.49,-.40],[-.97,.50,-.85],.025,frame);rod29(cart,[.59,.49,-.40],[.97,.50,-.85],.025,frame);addStationSolid94(x,z,.90,.57);
 coffeeVendor94=person(x-.99,z-.37,.20,4,'street',-Math.PI/2);coffeeVendor94.r.name='Slečna s kávou';tint51(coffeeVendor94,0x567b68,0xd4ac92,0x454954);ovalLocal(coffeeVendor94.hh,[.13,.069,.13],[0,.09,-.03],0x725244);for(const side of [-1,1])ovalLocal(coffeeVendor94.hh,[.053,.14,.054],[side*.113,-.025,-.03],0x725244);plank(coffeeVendor94.b,[.25,.25,.033],[0,.18,.115],0xeee0bf);note51(coffeeVendor94,'Slečna s kávou',1.96);actors55.push(coffeeVendor94.r);interaction21.push({actor:coffeeVendor94,name:'Slečna s kávou',type:'street'});}
const coffeeLine94='Kávááá! Kávááá, čůráci!';Object.assign(dubbed77,{[coffeeLine94]:['../v101/hlas-kava-v94.mp3',3.587]});
function coffeeTick94(t,play=true){if(!coffeeVendor94||!game16||orbit||!menu16.hidden)return;const a=coffeeVendor94,p=camera.position,q=a.r.position,d=Math.hypot(p.x-q.x,p.z-q.z);if(d>15)return;a.r.rotation.y=Math.atan2(p.x-q.x,p.z-q.z);a.arms[1].rotation.x=-.58-.22*Math.sin(t*.004);if(d<4.2&&t-coffeeLast94>25000&&!busyV70(t)){coffeeLast94=t;sayNew92('Slečna s kávou',coffeeLine94,t,3.6,play,1.03,1.17);}}
const stationFinishStatus94=()=>({pots:stationPots94,ashtrays:stationAsh94,coffee:coffeePoint94??null,vendor:coffeeVendor94?.r.visible??false});


// Distant visual scenery only: ground continuation and original low-poly panorama.
const panorama94=new T.Group();panorama94.name='Brno · panoramatická kulisa mimo mapu';scene.add(panorama94);
const farGround94=new T.Mesh(new T.PlaneGeometry(320,320),new T.MeshStandardMaterial({color:0x858979,roughness:1,map:makeTex94('paving',12),side:T.DoubleSide}));farGround94.rotation.x=-Math.PI/2;farGround94.position.set(0,-.085,-28);farGround94.receiveShadow=false;panorama94.add(farGround94);
function skylineMap94(side){const c=document.createElement('canvas');c.width=1024;c.height=192;const g=c.getContext('2d');g.clearRect(0,0,1024,192);
 // Distant green ridges, then lower compact blocks; no sky painted onto the texture.
 g.fillStyle='#84928b';g.beginPath();g.moveTo(0,192);for(let x=0;x<=1024;x+=16){const h=95+20*Math.sin(x*.009+side*2)+11*Math.cos(x*.023+side);g.lineTo(x,h);}g.lineTo(1024,192);g.closePath();g.fill();
 g.fillStyle='#748774';g.beginPath();g.moveTo(0,192);for(let x=0;x<=1024;x+=11){g.lineTo(x,122+18*Math.sin(x*.014+side)+13*rnd94());}g.lineTo(1024,192);g.closePath();g.fill();
 const colors=['#a69b83','#9caaa6','#b0a393','#959d96','#afaa99','#938c80'];let x=0;
 while(x<1024){const w=24+Math.floor(rnd94()*54),h=22+Math.floor(rnd94()*65),y=192-h;g.fillStyle=colors[Math.floor(rnd94()*colors.length)];g.fillRect(x,y,w-2,h);g.fillStyle='#777b74';if(rnd94()>.34){g.beginPath();g.moveTo(x-1,y);g.lineTo(x+w*.48,y-9-rnd94()*15);g.lineTo(x+w-1,y);g.fill();}else g.fillRect(x-1,y-3,w,3);for(let yy=y+9;yy<185;yy+=14)for(let xx=x+5;xx<x+w-7;xx+=12){g.fillStyle=rnd94()>.81?'#d4c398':'#6d7776';g.fillRect(xx,yy,5,7);}x+=w;}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;return t;}
for(const [i,x,z,w,rot] of [[0,0,-117,198,0],[1,94,-29,184,-Math.PI/2],[2,0,47,194,Math.PI],[3,-103,-29,185,Math.PI/2]]){const m=new T.Mesh(new T.PlaneGeometry(w,23),new T.MeshStandardMaterial({map:skylineMap94(i),roughness:.98,metalness:0,transparent:true,alphaTest:.04,depthWrite:false,side:T.DoubleSide,fog:true}));m.position.set(x,11.4,z);m.rotation.y=rot;panorama94.add(m);}

indexSolids77();
tagPlane94('Drone',28.42,3.49,-42.21,1.25,.48,'#d7cabe',-Math.PI/2,scene,8);tagPlane94('Apel 4CE',28.42,3.49,-38.80,1.28,.48,'#dad0ba',-Math.PI/2,scene,9);
// Extra small tags, on actual surfaces, with a deterministic shuffled distribution.
const localSpaced94=[];for(const {a,name} of locals92){const p=a.r.position;if(!p||p.z>-47||!a.r.visible)continue;const anchors=visitorAnchors92().filter(o=>o!==a.r&&o.visible);const dist=(x,z)=>anchors.reduce((d,o)=>Math.min(d,Math.hypot(x-o.position.x,z-o.position.z)),Infinity);if(dist(p.x,p.z)>=1.65)continue;let best=null;for(let i=0;i<48;i++){const r=.65+.22*Math.floor(i/10),u=i*2.399963,x=p.x+Math.cos(u)*r,z=p.z+Math.sin(u)*r;if(!world77.walkable(x,z)||Math.abs(floorAt(x,z)-floorAt(p.x,p.z))>.2||collidesMap77(x,z)||dist(x,z)<1.70)continue;best=[x,z];break;}if(best){localSpaced94.push({name,from:[p.x,p.z],to:best});p.x=best[0];p.z=best[1];a.x=p.x;a.z=p.z;}}
const brosAnchor94=visitorAnchors92().filter(o=>o!==breda79.r&&o!==andre79.r);
const brosSpot94=[[16.25,-25.25],[15.5,-24.5],[17,-26],[17.75,-25.25]].find(([x,z])=>[-.65,0,.65].every(v=>[-1,0,1].every(d=>!collidesMap77(x+v,z+d*.58)&&Math.abs(lowGround77(x+v,z+d*.58))<.2))&&!collidesMap77(x,z+2.3))||[16.25,-25.25];
if(brosSpot94){bp83[0]=brosSpot94[0];bp83[1]=brosSpot94[1];trio36[1].x=bp83[0];trio36[1].z=bp83[1];breda79.r.position.set(bp83[0],lowGround77(...bp83),bp83[1]);breda79.r.rotation.y=Math.PI/2;}
const cityTags94=[];const tagSpots94=[
[-15.23,1.05,-35.868,0,world77.g],[-11.15,.88,-35.868,0,world77.g],[-2.15,.73,-35.868,0,world77.g],[2.30,1.28,-35.868,0,world77.g],[7.55,.91,-35.868,0,world77.g],
[14.45,.92,-42.055,0,world77.g],[21.03,1.33,-42.055,0,world77.g],[24.8,.82,-42.055,0,world77.g],
[-37.462,1.62,-70.13,Math.PI/2,world92],[-37.462,1.36,-73.20,Math.PI/2,world92],[-32.538,1.73,-71.24,-Math.PI/2,world92],[-32.538,1.20,-69.15,-Math.PI/2,world92],
[-46.25,.39,-89.865,0,world92],[-40.95,.36,-89.865,0,world92],
[-17.122,1.12,-2.14,-Math.PI/2,shop84],[-17.122,1.54,-5.43,-Math.PI/2,shop84],[22.022,1.13,-2.95,Math.PI/2,shop84],
[31.3,1.04,-30.925,Math.PI,panto91],[32.6,1.65,-50.075,0,panto91]];
let tagSeed94=27012026;function tagRnd94(){return((tagSeed94=Math.imul(tagSeed94,1664525)+1013904223)|0)>>>0;}const tagDeck94=tagWords94.slice();for(let i=tagDeck94.length-1;i>0;i--){const j=tagRnd94()%(i+1);[tagDeck94[i],tagDeck94[j]]=[tagDeck94[j],tagDeck94[i]];}for(const [i,[x,y,z,rot,group]] of tagSpots94.entries()){const w=.72+(tagRnd94()%38)/100,h=.24+(tagRnd94()%13)/100;const ink=group===world77.g||group===world92?'#38353b':i%2?'#ded2ba':'#38343a';cityTags94.push(tagPlane94(tagDeck94[i%tagDeck94.length],x,y,z,w,h,ink,rot,group,i+12));}
const tagStatus94=()=>({city:cityTags94.length,cityNames:cityTags94.map(t=>t.name.slice(6)),tramTags:trams29.map(q=>q.a.children.filter(a=>a.name?.startsWith('TAG · ')).length),names:tagWords94.slice(),meshes:(()=>{let n=0;scene.traverse(o=>{if(o.name?.startsWith('TAG · '))n++;});return n;})()});

// V94 - urban wildlife, local Foley and brief non-graphic bird/rat interactions.
const wildRats94=[tinyAnimal45(0,0,true,180),tinyAnimal45(0,0,true,181)];for(const r of wildRats94){r.g.visible=false;r.g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});}
function wildBird94(raptor=false){const g=new T.Group();scene.add(g);g.visible=false;g.name=raptor?'Dravec':'Pták na obloze';const c=raptor?0x514b41:0x545e68;ovalLocal(g,[.11,.12,.23],[0,0,0],c);ovalLocal(g,[.075,.079,.095],[0,.05,.22],c);const beak=new T.Mesh(new T.ConeGeometry(.045,.15,5),mat(0xb7aa72));beak.rotation.x=Math.PI/2;beak.position.set(0,.01,.30);g.add(beak);const wings=[-1,1].map(s=>{const w=new T.Group();w.position.x=s*.08;g.add(w);const a=ovalLocal(w,[raptor?.35:.26,.027,.12],[s*.23,0,-.02],c);a.rotation.y=s*.15;return w;});if(raptor){ovalLocal(g,[.047,.07,.07],[-.06,-.12,.03],0x938063);ovalLocal(g,[.047,.07,.07],[.06,-.12,.03],0x938063);}g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});return {g,wings};}
const skyBirds94=Array.from({length:4},()=>wildBird94(false));const swoop94=wildBird94(true);
const flies94=new T.InstancedMesh(new T.IcosahedronGeometry(.026,0),new T.MeshBasicMaterial({color:0x28251e}),10);flies94.frustumCulled=false;flies94.visible=false;scene.add(flies94);const flyDummy94=new T.Object3D();
const crumb94=new T.Mesh(new T.BoxGeometry(.11,.035,.075),mat(0xc59b60));crumb94.visible=false;scene.add(crumb94);
const wildSites94=[[-11.9,-61.1],[-5.7,-61.6],[-14.8,-68.5],[-5,-73.9],[-30.2,-50.5],[5.38,-41.2],[14.12,-41.2],[23.43,-41.2],[-33.87,-74.79],[-11.2,6.2],[10.8,-7.2],[58.2,5.6]];
const groundWild94=(x,z)=>railYard88(x,z)?railY88:Math.max(floorAt(x,z),world77.walkable(x,z)&&z<-40?.21:0);
const openWild94=(x,z)=>railYard88(x,z)?railWalk88(x,z):((x>-14.5&&x<34.5&&z>-17&&z<8.5)||world77.walkable(x,z))&&!collidesMap77(x,z)&&!wcWall94(x,z);
const wildSpots94=wildSites94.map(([x,z])=>{for(let i=0;i<16;i++){const a=i*Math.PI/8,ux=Math.cos(a),uz=Math.sin(a),cx=x+ux*.85,cz=z+uz*.85,vx=-uz,vz=ux;let points=[];for(let j=0;j<=12;j++){const k=(j/12-.5)*3.1;points.push([cx+k*vx,cz+k*vz]);}if(points.every(([xx,zz])=>openWild94(xx,zz))){return {x,z,cx,cz,vx,vz};}}return null;}).filter(Boolean);
const wildState94={site:null,start:-99999,kind:0,run:0,sounds:0,flyAt:-99999,buzzAt:-99999,birdAt:-99999,active:false,picked:false};
function birdPose94(b,t,amp=1){for(const [i,w] of b.wings.entries())w.rotation.z=(i?-1:1)*(.18+.88*Math.sin(t*.012+i*.1))*amp;}
function wildFx94(t,d,kind){if(!audio||audio.state!=='running'||d>15)return;const v=.056*Math.max(0,1-d/16)*amb62.value*(voicePriority59(t)?.25:1);if(v<.002)return;if(kind==='squeak'){trafficTone85(1400,v,.075,0,'sine',2350);trafficTone85(1850,v*.65,.10,0,'sine',1040,.11);}else if(kind==='scurry'){soundBurst45(audio.currentTime+.006,1400,.07,v*.44);soundBurst45(audio.currentTime+.10,860,.09,v*.45);}else if(kind==='buzz'){trafficTone85(163,v*.44,.34,0,'triangle',205);trafficTone85(181,v*.31,.31,0,'sine',155,.09);}else{trafficTone85(1800,v*.8,.16,0,'sine',1340);trafficTone85(1260,v*.62,.23,0,'sine',770,.19);soundBurst45(audio.currentTime+.04,470,.13,v*.38);}}
function wildlifeTick94(t,play=true){const st=wildState94,p=camera.position,playing=game16&&!orbit&&menu16.hidden;
 for(const a of wildRats94){a.g.visible=false;a.g.rotation.x=0;}swoop94.g.visible=false;crumb94.visible=false;flies94.visible=false;for(const b of skyBirds94)b.g.visible=false;if(!playing){st.active=false;st.site=null;return;}
 const skyCenter=p.z<-33?[-19,-68]:[12,-4];if(p.x>46)skyCenter[0]=58;for(const [i,b] of skyBirds94.entries()){const phase=t*.000065+i*.12;b.g.visible=true;b.g.position.set(skyCenter[0]+Math.cos(phase)*22+i*.90,12.9+i*.62+1.6*Math.sin(phase*1.6),skyCenter[1]+Math.sin(phase)*22-i*.85);b.g.rotation.y=Math.atan2(-Math.sin(phase),Math.cos(phase));birdPose94(b,t+i*29,.65);}
 let near=null,dist=1000;for(const q of wildSpots94){const d=Math.hypot(p.x-q.cx,p.z-q.cz);if(d<dist&&Math.abs((p.y-1.68)-groundWild94(q.cx,q.cz))<1.6){near=q;dist=d;}}if(!near||dist>19){st.active=false;st.site=null;return;}
 if(st.site!==near){st.site=near;st.start=t;st.kind=st.run++%3;st.sounds=0;st.picked=false;}const elapsed=(t-st.start)/1000;if(elapsed>19){st.start=t;st.kind=st.run++%3;st.sounds=0;st.picked=false;}const u=(t-st.start)/1000;st.active=u<11;const {x,z,cx,cz,vx,vz}=near,y=groundWild94(cx,cz)+.025;
 flies94.visible=dist<9;if(flies94.visible&&t-st.flyAt>80){st.flyAt=t;for(let i=0;i<10;i++){const a=t*.004+i*2.39;flyDummy94.position.set(x+Math.sin(a*1.1)*(.25+.035*i),groundWild94(x,z)+.82+.17*Math.sin(a*1.6),z+Math.cos(a)*(.22+.03*i));flyDummy94.updateMatrix();flies94.setMatrixAt(i,flyDummy94.matrix);}flies94.instanceMatrix.needsUpdate=true;}if(play&&dist<7&&t-st.buzzAt>2600){st.buzzAt=t;wildFx94(t,dist,'buzz');}
 if(!st.active)return;const r=wildRats94[0],r2=wildRats94[1],place=(r,k,off=0,h=0)=>{const xx=cx+vx*k-vz*off,zz=cz+vz*k+vx*off;r.g.visible=openWild94(xx,zz);r.g.position.set(xx,groundWild94(xx,zz)+.035+h,zz);r.g.rotation.y=Math.atan2(vx,vz);for(const [i,l] of r.legs.entries())l.rotation.x=.72*Math.sin(t*.038+i*1.56);r.tail.rotation.y=.27*Math.sin(t*.022);};
 if(st.kind===0){const k=u<2?-1.48+u*.74:u<4?0:Math.min(1.47,(u-4)*.60);if(u<6.45)place(r,k);crumb94.visible=u<2||(u>2&&u<6.45);crumb94.position.set(cx+vx*(u<2?0:k+.13),y+.025,cz+vz*(u<2?0:k+.13));if(play&&u>1.8&&u<2.1&&!(st.sounds&1)){st.sounds|=1;wildFx94(t,dist,'scurry');}}
 else if(st.kind===1){const k=u<2?1.45*(1-u/2):u<4.2?.18*Math.sin(t*.032):Math.min(1.46,(u-4.2)*.7);if(u<6.4){place(r,-k,.06*Math.sin(t*.02));place(r2,k,-.06*Math.sin(t*.02));r2.g.rotation.y+=Math.PI;if(u>2&&u<4.2){r.g.rotation.y+=.5*Math.sin(t*.03);r2.g.rotation.y-=.5*Math.sin(t*.03);r.g.position.y+=.08*Math.abs(Math.sin(t*.026));r2.g.position.y+=.08*Math.abs(Math.cos(t*.026));}}
  crumb94.visible=u<4.2;crumb94.position.set(cx,y+.025,cz);if(play&&u>2&&u<4.2&&t-st.birdAt>500){st.birdAt=t;wildFx94(t,dist,'squeak');}}
 else{const k=-1.42+Math.min(1,u/3.15)*1.42;if(u<3.15)place(r,k);const bird=swoop94;if(u<8){bird.g.visible=true;let h,along;if(u<=3.15){const v=u/3.15;h=7.6*(1-v)*(1-v)+.32;along=-4.5*(1-v);}else{const v=(u-3.15)/4.85;h=.32+7.8*v;along=v*5.5;}const [bx,bz]=avoidBistroBird94(cx+vx*along,cz+vz*along);bird.g.position.set(bx,y+h,bz);bird.g.rotation.y=Math.atan2(vx,vz);bird.g.rotation.x=u<3.15?.32:-.24;birdPose94(bird,t,1);if(u>=3.15){st.picked=true;r.g.visible=true;r.g.position.set(bird.g.position.x,bird.g.position.y-.32,bird.g.position.z-.08);r.g.rotation.x=.16;if(play&&!(st.sounds&2)){st.sounds|=2;wildFx94(t,dist,'squeak');wildFx94(t,dist,'bird');}}else if(play&&u>1&&!(st.sounds&1)){st.sounds|=1;wildFx94(t,dist,'bird');}}}
}


const quips94=[
 {a:arsen56,n:'DJ Arsen',l:['Kemo, tady se mixuje vinyl, ne šalina s trolejbusem!','Kurňa, někdo mi do beatu cinká škopkem. A ještě to má rytmus!']},
 {a:choco56,n:'DJ Chocolatic',l:['Ty vole, basy duní tak, že na hlaváku poskakujou jízdní řády.','Kemo, deska se točí. Zato ta šalina už deset minut stojí.']},
 {a:opia78,n:'DJ Opia · Naše věc',l:['Tož volume doprava. Ať nás slyší aj v Žabinách, do prdele!','Kemo, tady se přeskakuje mezi deskama, ne mezi výlukama.']},
 {a:mc12,n:'MC Scissal',l:['Ty vole, mikrofon drží izolepa a moravská víra. Tak jedem!','Kemo, ten mikrofon je těžkej. Ale čekat na škopek je těžší.']},
 {a:mich50,n:'Michajlov',l:['Kemo, zvukovka dobrá. Akorát se na hlaváku právě odhlásilo nádraží.','Do prdele, ten reprák má víc basů než celá šalina plechů!']},
 {a:maniak50,n:'Maniak',l:['Kemo, tady máme beat i beatbox. Na hajzlu akorát ten box.','Tož dej tomu volume. Ať se za Petrovem přestanou nudit holubi!']},
 {a:break45,n:'Breakdancer',l:['Ty vole, já už mám na zádech víc metrů než šalina z Bystrce!','Kemo, takhle se dělá vývrtka bez otvíráku. Au, prdel!']},
 {a:ghost83,n:'Pan Chalan',l:['Kemo, ani jako duch se přes tu výluku nedostanu.','Ty vole, tady je strašidelnej i jízdní řád!']},
 {a:mechanic,n:'Cyklomechanik',l:['Tož brzdy fungujou. Hlavně na nich nevoz svoje životní rozhodnutí, vole.','Kemo, to kolo má víc vůle než brněnská křižovatka.']},
 {a:skaters[0],n:'Skejťák',l:['Do prdele, zase jsem objevil tvrdou stranu fyziky.','Kemo, prkno dobrý. Ta dlažba se mnou má akorát osobní problém.']},
 {a:eliskaNpc,n:'Eliška',when:()=>isChosen40(trio36[2].a),l:['Kemo, dneska je tu víc prken než podlahy. Tož opatrně!']},
 {a:trio36[2].a,n:'Esto',when:()=>isChosen40(eliskaNpc),l:['Kemo, dej bacha na prkno. Na hlaváku se dá spadnout aj bez něho!']}
];
const quipSeen94=new Map(),quipAt94=new Map(),quipNext94=new Map();let quipGlobal94=-99999;
function quipReady94(q){return q?.a?.r?.visible&&!isChosen40(q.a)&&(!q.when||q.when())&&canHear55(q.a.r,3.0);}
function quipSay94(q,t,play=true,manual=false){
 if(!game16||orbit||!menu16.hidden||drink27||brawl21||rScene28||crewScene63||activeCast77||prSeq52||cypher50||(solo50&&t<solo50.until)||busyV70(t)||!quipReady94(q))return false;
 if(t-(quipAt94.get(q.a.r)??-99999)<(manual?4000:26000))return false;
 const a=q.a,idx=quipNext94.get(a.r)??0,line=q.l[idx%q.l.length],before=localUntil21;
 scoped55(a.r,()=>sayNew92(q.n,line,t,Math.max(3,Math.min(5,line.length*.061)),play,1.02,1.0));
 if(localUntil21===before)return false;
 quipAt94.set(a.r,t);quipNext94.set(a.r,idx+1);quipSeen94.set(a.r,true);quipGlobal94=t;return true;
}
function quipTick94(t,play=true){
 if(!game16||orbit||!menu16.hidden)return;
 for(const q of quips94)if(!q.a.r.visible||isChosen40(q.a)||dist55(q.a.r)>4.8)quipSeen94.delete(q.a.r);
 if(act21||!actionBox21.hidden||busyV70(t)||firstWC42()||priorityCandidate78(t)||t<namedReserve78||t-quipGlobal94<14000)return;
 const q=quips94.filter(q=>quipReady94(q)&&!quipSeen94.has(q.a.r)&&t-(quipAt94.get(q.a.r)??-99999)>26000).sort((a,b)=>dist55(a.a.r)-dist55(b.a.r))[0];if(!q)return;
 quipSay94(q,t,play);
}
for(const q of quips94.slice(0,4))if(!interaction21.some(v=>v.actor===q.a)){interaction21.push({name:q.n,actor:q.a,type:'cast77'});fnCast77.set(q.a,(t,play)=>quipSay94(q,t,play,true));}
const existingQuipLabels94=new Set(['Sabit','Rastafariáni','Policie','Tafrob','MC Pluto','Mája','Májina mladší ségra','Hranatej Dan','Paní Čelka','Martens','Šimi','Andre a Brada','Esto','Eliška','Optik','Zed','El Niño','Konstantin','Brněnský výpravčí','Pankáč u kabinky','Franta Kocourek','Záviš, kníže pornofolku','Markéta Vaňková · herní parodie','Bohuš','Bohuš · filmové cameo','Parta z Prahé','Luboš „Luba“ Procházka','Tony Hawk · herní cameo','DJ Rubenz','Sekuriťák','Matrix Steel','ACER','Nelly','Ondra Pantograf','Bachy','Pawr','Morelo','Bába pod kořenem','Pán s táckem','Johnny Knoxville','Nácek dezolát','Peťa Chert','Zdeněk „Gauny“ Pernica · herní parodie','Slušní lidé · herní parodie','David','Pavel Beny','Prodavač Pantograff','Tomio Okamura (herní parodie)','Kouba · fiktivní postava','Sprejer','Plechař s vozíkem','Kritik tagu','Sprejer u zdi 1','Sprejer u zdi 2','Obsluha KFC · parodie','Obsluha BURGER KING · parodie','Krmička holubů','Slečna s kávou','Modrobílá šlechta · fanoušci','Pinballový šampion','Petr Švancara · herní cameo','Pán krmící holuby']);
function quipCoverage94(){const more=new Set([...existingQuipLabels94,...locals92.map(q=>q.name),...cast77.filter(q=>fnCast77.has(q.a)).map(q=>q.name)]);return tagSet20.filter(q=>q.range>0&&!/^(?:Host|Návštěvník|Jak vznikla minirampa)$/i.test(q.label)).map(q=>({name:q.label,kind:quips94.some(v=>v.n===q.label)?'new':more.has(q.label)?'existing':'audit'}));}


const pinBallActor94=person(-6.48,-4.04,.05,2,'street',Math.PI);pinBallActor94.r.name='Pinballový šampion';tint51(pinBallActor94,0xc79777,0xc79777,0xe56caa);for(const l of pinBallActor94.legs){l.children[0].material=mat(0xe56caa);l.children[1].material=mat(0xc79777);}note51(pinBallActor94,'Pinballový šampion',2.05);actors55.push(pinBallActor94.r);interaction21.push({actor:pinBallActor94,name:pinBallActor94.r.name,type:'street'});
const pinBall94=mesh(new T.SphereGeometry(.041,8,7),new T.MeshStandardMaterial({color:0xd9e1df,roughness:.24,metalness:.65}),-6.48,1.36,-4.83,false);
let pinSpeak94=-99999,pinFX94=-99999,coffeeFX94=-99999;
function extraFoley94(t,play=true){if(!game16||orbit||!menu16.hidden)return;let p=camera.position;const d=Math.hypot(p.x+6.48,p.z+4.83),a=pinBallActor94;
 if(d<18){const u=t*.005;a.arms[0].rotation.set(-1.04+.18*Math.sin(t*.022),0,.09);a.arms[1].rotation.set(-1.09+.18*Math.cos(t*.029),0,-.09);a.b.rotation.x=.15+.035*Math.sin(u);pinBall94.position.set(-6.48+.21*Math.sin(u*1.6),1.34+.035*Math.sin(u),-4.83+.41*Math.sin(u));if(d<4.2&&t-pinSpeak94>22000&&!busyV70(t)){pinSpeak94=t;sayNew92('Pinballový šampion','No tak pojď, kuličko, dělej do píči!',t,3.3,play);}
 if(play&&d<9&&audio?.state==='running'&&t-pinFX94>280){pinFX94=t+Math.random()*240;const v=.045*(1-d/10)*amb62.value*(voicePriority59(t)?.25:1);soundBurst45(audio.currentTime+.006,1800,.035,v);trafficTone85(780+Math.random()*550,v*.8,.08,0,'triangle',510);}}
 if(play&&coffeeVendor94&&audio?.state==='running'&&t-coffeeFX94>8200){const c=coffeeVendor94.r.position,dd=Math.hypot(c.x-p.x,c.z-p.z);if(dd<6){coffeeFX94=t;const v=.025*(1-dd/7)*amb62.value*(voicePriority59(t)?.25:1);soundBurst45(audio.currentTime+.006,3700,.40,v);trafficTone85(135,v*.7,.40,0,'triangle',105);}}
}


const tramBellState94=trams29.map(q=>({q,next:0,last:-Infinity,wasNear:false,count:0,gain:0}));let tramBellShared94=-Infinity;
function tramBellTick94(t,play=true,rng=Math.random){
 if(play&&(!game16||orbit||!menu16.hidden||!audio||audio.state!=='running'))return;
 for(const b of tramBellState94){const {q}=b,p=q.a.position,dist=Math.max(0,Math.hypot(p.x-camera.position.x,p.z-camera.position.z)-3.5),near=q.a.visible&&!q.stop92&&dist<34;
  if(!near){b.wasNear=false;continue;}
  if(!b.wasNear){b.wasNear=true;b.next=Math.max(b.last+3600,t+180+rng()*550);}
  if(t<b.next||t-tramBellShared94<850)continue;
  const duck=(voicePriority59(t)||busyV70(t))?.24:1,muffle=(firstBar32()||firstWC42())?.42:1;
  const v=.23*amb62.value*duck*muffle/(1+(dist/17)**2),pan=trafficPan85(q.a);
  b.last=t;b.next=t+3300+rng()*4100;b.count++;b.gain=v;tramBellShared94=t;
  if(play&&v>=.001)for(const off of [0,.145+rng()*.045]){trafficTone85(915,v,.34,pan,'sine',895,off);trafficTone85(1740,v*.37,.20,pan,'sine',1685,off);trafficTone85(2590,v*.13,.11,pan,'sine',2510,off);}
 }
}
function tramBellStatus94(){return tramBellState94.map(b=>({stop:b.q.stop92,visible:b.q.a.visible,near:b.wasNear,last:b.last,next:b.next,count:b.count,gain:b.gain}));}


const haloHead94=new T.SpriteMaterial({map:glowTex80,color:0xffe6be,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
const haloTail94=new T.SpriteMaterial({map:glowTex80,color:0xff3232,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
const cabinStrip94=new T.MeshBasicMaterial({color:0xffe2b1,toneMapped:false}),cabinGeo94=new T.BoxGeometry(.115,.029,5.75);
const nightTraffic94=[];
function trafficHalo94(g,x,y,z,head,scale){const a=new T.Sprite(head?haloHead94:haloTail94);a.position.set(x,y,z);a.scale.set(scale,scale,1);a.visible=false;g.add(a);return a;}
for(const c of [...driving16,...roadTraffic17,crashCar85]){const g=c.g,w=c.w,halos=[];for(const z of [-.54,.54]){halos.push(trafficHalo94(g,w*.515,.62,z,true,.83));halos.push(trafficHalo94(g,-w*.515,.62,z,false,.64));}if(c===crashCar85){const m=new T.Group();g.add(m);for(const z of [-.52,.52])floorGlow80(w*.49+2.6,.078,z,6.6,1.63,roadGlow80,m);vehicleBeams80.push(m);for(const o of g.children)if(o.isMesh&&Math.abs(o.position.y-.62)<.025&&Math.abs(o.position.x)>w*.43&&Math.abs(o.position.z)>.47)o.material=o.position.x>0?headCar80:tailCar80;}
 nightTraffic94.push({g,halos,strips:[],glass:[]});}
for(const q of trams29){const g=q.a,halos=[],glass=[...new Set(g.children.filter(o=>o.isMesh&&o.material?.isMeshStandardMaterial&&o.material.transparent&&o.material.color?.getHex()===0x53727b).map(o=>o.material))],strips=[];for(const x of [-.79,.79]){halos.push(trafficHalo94(g,x,.91,7.56,true,1.04));halos.push(trafficHalo94(g,x,.91,-7.56,false,.82));}for(const z of [-3.75,3.75]){const a=new T.Mesh(cabinGeo94,cabinStrip94);a.position.set(0,2.69,z);a.visible=false;g.add(a);strips.push(a);}nightTraffic94.push({g,halos,strips,glass});}
function trafficLights94(){const n=uniforms21.nightAmt.value;haloHead94.opacity=n*.73;haloTail94.opacity=n*.60;headCar80.emissiveIntensity=.33+3.1*n;tailCar80.emissiveIntensity=.19+1.9*n;tramHead29.emissiveIntensity=1.15+2.7*n;tramTail29.emissiveIntensity=.55+1.4*n;roadGlow80.opacity=n*(.43+.13*wet17);tramGlow80.opacity=n*(.44+.10*wet17);for(const v of nightTraffic94){const show=n>.06&&v.g.visible&&Math.hypot(v.g.position.x-camera.position.x,v.g.position.z-camera.position.z)<60;for(const a of v.halos)a.visible=show;for(const a of v.strips)a.visible=show;for(const m of v.glass){m.emissive.set(0xe4c489);m.emissiveIntensity=.30*n;m.opacity=.42-.06*n;}}}
function trafficLightsStatus94(){return {night:uniforms21.nightAmt.value,heads:haloHead94.opacity,tails:haloTail94.opacity,beams:roadGlow80.opacity,cabins:nightTraffic94.flatMap(v=>v.strips).filter(a=>a.visible).length,visibleHalos:nightTraffic94.flatMap(v=>v.halos).filter(a=>a.visible).length};}

const kometaChant94='Brno píčo, Brno píčo, Brno píííčo!';
const kometaFlagTex94=tex84(512,256,(c,w,h)=>{c.fillStyle='#175caa';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=64){c.fillStyle='#f6f7ec';c.fillRect(0,y,w,28);}c.fillStyle='#175caa';c.fillRect(0,91,w,72);c.fillStyle='#fff';c.font='900 47px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('KOMETA BRNO',w/2,126,485);});
const kometaFlagMat94=new T.MeshBasicMaterial({map:kometaFlagTex94,side:T.DoubleSide});
const kometaScarfTex94=tex84(512,96,(c,w,h)=>{c.fillStyle='#1763ad';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){c.fillStyle='#f8f6e8';c.fillRect(x,0,20,h);}c.fillStyle='#145598';c.fillRect(65,13,w-130,h-26);c.font='900 38px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText('KOMETA BRNO',w/2,h/2);});
const kometaScarfMat94=new T.MeshBasicMaterial({map:kometaScarfTex94,side:T.DoubleSide});
const kometaFans94=[];for(const [i,[lx,lz]] of [[5.7,1.05],[7.25,1.10],[8.65,1.38],[10.05,1.08],[11.52,1.65],[12.35,.86]].entries()){
 const [x,z]=world84(lx,lz);if(collidesMap77(x,z)||!shopWalk84(x,z)||visitorAnchors92().some(o=>Math.hypot(o.position.x-x,o.position.z-z)<.8)||kometaFans94.some(o=>Math.hypot(o.a.r.position.x-x,o.a.r.position.z-z)<.85))continue;
 const blue=i%3!==1,shirt=blue?0x195ba9:0xe9e9e9,skin=[0xd4ac8b,0xb98562,0xc09879][i%3];const a=person(x,z,floorAt(x,z),i+3,'street',shopAngle84+(i%2?.13:-.10));tint51(a,shirt,skin,0x293442);a.r.name='Fanoušek Komety '+(i+1);a.r.scale.set(.98+(i%3)*.035,.91+(i%4)*.06,.96+(i%2)*.07);
 if(i===1||i===4){for(const side of [-1,1])ovalLocal(a.hh,[.05,.125,.057],[side*.106,-.05,-.03],0x76513c);}else if(i===2)beardCast77(a,0x6a4836);else if(i===0||i===5)capCast77(a,0x185aa1);
 for(const row of [.155,.198])plank(a.b,[.30,.035,.15],[0,row,.072],blue?0xf5f4e9:0x1b5daa);for(const arm of a.arms)plank(arm,[.096,.05,.079],[0,-.099,.02],blue?0xf5f4e9:0x1b5daa);shirtMark77(a,'KOMETA',blue?'#ffffff':'#165caa');
 const raised=new T.Mesh(new T.PlaneGeometry(.61,.105),kometaScarfMat94);a.r.add(raised);raised.position.set(0,1.80,.15);raised.visible=false;
 const neck=new T.Mesh(new T.PlaneGeometry(.27,.105),kometaScarfMat94);a.b.add(neck);neck.position.set(0,.48,.12);neck.rotation.z=-.12;
 let flag=null;if(i===0||i===3){flag=new T.Group();a.r.add(flag);flag.position.set(i===0?-.26:.28,.30,.15);rod29(flag,[0,0,0],[0,2.24,0],.022,0x6d7069);const cloth=new T.Mesh(new T.PlaneGeometry(.94,.49,5,1),kometaFlagMat94);cloth.position.set(.475,1.95,0);flag.add(cloth);flag.userData.cloth=cloth;}
 if(i===0)note51(a,'Modrobílá šlechta · fanoušci',2.30);actors55.push(a.r);interaction21.push({actor:a,name:a.r.name,type:'street'});kometaFans94.push({a,raised,neck,flag,i});
}
let kometaAt94=-99999,kometaNext94=-99999;
const kometaCenter94=world84(8.7,1.5);
function kometaTick94(t,withAudio=true){if(!kometaFans94.length)return;const d=Math.hypot(camera.position.x-kometaCenter94[0],camera.position.z-kometaCenter94[1]),play=game16&&!orbit&&menu16.hidden;if(d>24&&!orbit)return;
 if(play&&d<7.3&&t>=kometaNext94&&!busyV70(t)&&!act21){kometaAt94=t;kometaNext94=t+31000;scoped55(null,()=>sayNew92('Fanoušci Komety Brno',kometaChant94,t,4.0,withAudio,.98,.89));if(withAudio&&audio?.state==='running'){for(let i=0;i<3;i++){soundBurst45(audio.currentTime+.07+i*.95,510,.31,.035*amb62.value,0);soundBurst45(audio.currentTime+.09+i*.95,870,.24,.024*amb62.value,.15);}}}
 const u=(t-kometaAt94)/1000,chant=play&&u>=0&&u<4.8;for(const {a,raised,neck,flag,i} of kometaFans94){if(!a.r.visible)continue;const wave=Math.sin(t*.010+i*.55);a.b.rotation.z=chant?.047*wave:.012*Math.sin(t*.002+i);a.r.position.y=floorAt(a.r.position.x,a.r.position.z)+(chant?.05*Math.abs(wave):0);raised.visible=chant&&i%3!==0;neck.visible=!raised.visible;if(raised.visible){raised.position.y=1.77+.035*wave;raised.rotation.z=.08*wave;}a.arms[0].rotation.set(chant?-2.54:-.22,0,chant?-.24:-.03);a.arms[1].rotation.set(chant?-2.48:-.19,0,chant?.24:.03);a.mouth.scale.y=chant?.013+.017*Math.abs(Math.sin(t*.021+i)):.009;if(flag){flag.rotation.z=(chant?.16:.035)*Math.sin(t*.004+i);const cloth=flag.userData.cloth,attr=cloth.geometry.attributes.position;for(let n=0;n<attr.count;n++)attr.setZ(n,.055*Math.sin(attr.getX(n)*7-t*.008+i));attr.needsUpdate=true;}}
}


const parnas94=new T.Group();parnas94.name='Zelný trh · Parnas';world92.add(parnas94);parnas94.position.set(-36.9,0,-81.4);bowl92.visible=false;water92.visible=false;
const stone94=0xb9ac91,darkStone94=0x8e816b;const basinMat94=new T.MeshStandardMaterial({color:0xb1a78f,roughness:.92});
const baseP94=new T.Mesh(new T.CylinderGeometry(.87,.75,.22,6),basinMat94);baseP94.position.y=.12;parnas94.add(baseP94);const rimP94=new T.Mesh(new T.TorusGeometry(.77,.082,5,12),basinMat94);rimP94.rotation.x=-Math.PI/2;rimP94.position.y=.32;parnas94.add(rimP94);
const poolP94=new T.Mesh(new T.CircleGeometry(.72,24),new T.MeshStandardMaterial({color:0x668d91,roughness:.22,metalness:.09}));poolP94.rotation.x=-Math.PI/2;poolP94.position.y=.265;parnas94.add(poolP94);
const rock94=(x,y,z,rx,ry,rz,i)=>{const a=new T.Mesh(new T.IcosahedronGeometry(1,0),mat([0xb4a58c,0xc0b197,0xaa9e84,0x9f9077][i%4]));a.position.set(x,y,z);a.scale.set(rx,ry,rz);a.rotation.set(i*.13,i*.39,i*.21);a.castShadow=true;a.receiveShadow=true;parnas94.add(a);return a;};
for(const side of [-1,1]){rock94(side*.39,.51,-.06,.21,.32,.35,side+3);rock94(side*.31,.91,-.08,.24,.39,.27,side+7);rock94(side*.26,1.28,-.09,.22,.33,.23,side+11);}rock94(0,1.48,-.10,.36,.25,.29,5);rock94(0,1.67,-.10,.30,.22,.24,7);rock94(.07,1.84,-.09,.23,.18,.18,2);rock94(0,.63,-.31,.30,.43,.12,3);
const caveBack94=new T.Mesh(new T.PlaneGeometry(.31,.67),new T.MeshBasicMaterial({color:0x60564b,side:T.DoubleSide}));caveBack94.position.set(0,.82,-.215);parnas94.add(caveBack94);
function statueP94(x,y,z,s,seat=false){const g=new T.Group();parnas94.add(g);g.position.set(x,y,z);g.scale.setScalar(s);const k=0xc9baa1;ovalLocal(g,[.10,.13,.09],[0,.49,0],k);ovalLocal(g,[.16,.22,.10],[0,.23,0],k);limb(g,[-.10,.35,0],[-.20,.10,.06],.049,k);limb(g,[.10,.35,0],[.17,.15,.13],.045,k);if(seat){limb(g,[-.06,.12,0],[-.15,-.03,.15],.067,k);limb(g,[.06,.12,0],[.16,-.03,.12],.067,k);}else{limb(g,[-.065,.13,0],[-.065,-.20,0],.065,k);limb(g,[.065,.13,0],[.065,-.20,0],.065,k);ovalLocal(g,[.16,.24,.11],[0,.03,.015],0xbcae94);}return g;}
const topP94=statueP94(.03,2.01,-.05,.74);topP94.rotation.y=.23;const lion94=rock94(.14,1.92,.17,.13,.07,.17,0);statueP94(-.39,.61,.20,.53,true).rotation.y=-.7;statueP94(.39,.61,.20,.53,true).rotation.y=.7;statueP94(0,.42,.18,.44,true);
const spoutsP94=[];for(const [x,z] of [[-.36,.19],[.36,.19],[0,-.37]]){const g=new T.Group();parnas94.add(g);g.position.set(x,.67,z);const jet=new T.Mesh(new T.CylinderGeometry(.013,.025,.40,5),new T.MeshBasicMaterial({color:0xa8d4d7,transparent:true,opacity:.58}));jet.position.y=-.20;g.add(jet);spoutsP94.push(g);}
const parnasDrops94=new T.InstancedMesh(new T.SphereGeometry(.028,5,4),new T.MeshBasicMaterial({color:0xc2e8e8,transparent:true,opacity:.82}),12);parnas94.add(parnasDrops94);parnasDrops94.frustumCulled=false;const parnasDummy94=new T.Object3D();let lastParnas94=-99999;
function parnasTick94(t,play=true){const d=Math.hypot(camera.position.x+36.9,camera.position.z+81.4),active=game16&&!orbit&&menu16.hidden&&d<18;parnasDrops94.visible=active;if(!active)return;for(let i=0;i<12;i++){const a=spoutsP94[i%3].position,u=((t*.0015+i*.239)%1+1)%1;parnasDummy94.position.set(a.x+.012*Math.sin(u*6+i),.67-u*.385,a.z+.018*Math.sin(i));parnasDummy94.scale.setScalar(.68+.32*u);parnasDummy94.updateMatrix();parnasDrops94.setMatrixAt(i,parnasDummy94.matrix);}parnasDrops94.instanceMatrix.needsUpdate=true;if(play&&audio?.state==='running'&&d<9&&t-lastParnas94>540){lastParnas94=t;const v=.023*(1-d/10)*amb62.value*(voicePriority59(t)?.25:1);soundBurst45(audio.currentTime+.006,2300,.40,v,.04);}}


const svanci94=person(-9.0,-54.2,.195,2,'street',0);svanci94.r.name='Petr Švancara · herní cameo';
tint51(svanci94,0xc52932,0xc9a07c,0xc52932);
svanci94.hh.children[1].scale.set(.129,.042,.110);svanci94.hh.children[1].position.set(0,.110,-.02);svanci94.hh.children[1].material=mat(0x93724f);
svanci94.r.scale.set(1.0,1.08,1.0);for(const l of svanci94.legs){l.children[0].material=mat(0xc52932);l.children[1].material=mat(0xc9a07c);l.children[2].material=mat(0x242829);limb(l,[0,-.45,.027],[0,-.685,.006],.065,0xc52932);}
limb(svanci94.arms[0],[0,-.087,.01],[-.018,-.133,.018],.065,0x2d65a6);
shirtMark77(svanci94,'9','#fff2da');
const svNum94=document.createElement('canvas');svNum94.width=svNum94.height=128;
{const g=svNum94.getContext('2d');g.font='900 100px system-ui';g.fillStyle='#fff1db';g.textAlign='center';g.textBaseline='middle';g.fillText('9',64,66);}
const svTex94=new T.CanvasTexture(svNum94);svTex94.colorSpace=T.SRGBColorSpace;
const svBack94=new T.Mesh(new T.PlaneGeometry(.21,.25),new T.MeshBasicMaterial({map:svTex94,transparent:true,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));svBack94.position.set(0,.276,-.131);svBack94.rotation.y=Math.PI;svanci94.b.add(svBack94);
labelCast77(svanci94,svanci94.r.name,2.1);actors55.push(svanci94.r);
let svBallGeo94=new T.IcosahedronGeometry(.135,1);if(svBallGeo94.index)svBallGeo94=svBallGeo94.toNonIndexed();
{const pos=svBallGeo94.attributes.position,arr=new Float32Array(pos.count*3),light=new T.Color(0xece7d7),dark=new T.Color(0x24292d);for(let i=0;i<pos.count;i+=3){const col=(Math.floor(i/3)%7===0||Math.floor(i/3)%13===2)?dark:light;for(let j=0;j<3;j++){arr[(i+j)*3]=col.r;arr[(i+j)*3+1]=col.g;arr[(i+j)*3+2]=col.b;}}svBallGeo94.setAttribute('color',new T.BufferAttribute(arr,3));}
const svBall94=new T.Mesh(svBallGeo94,new T.MeshStandardMaterial({vertexColors:true,roughness:.89}));svBall94.name='Fotbalový míč · Švanci';scene.add(svBall94);svBall94.castShadow=true;svBall94.position.set(-8.6,.33,-54.2);
let svPath94=null,svTo94=1,svStep94=0,svKickCycle94=-1,svTalk94=-99999,svRecover94=0,svLastT94=0,svBlock94=0;
const svGround94=(x,z)=>Math.max(.195,lowGround77(x,z));
function svClear94(x,z){return x>-17.7&&x<-2.5&&z<-52&&z>-74&&world77.walkable(x,z)&&Math.abs(lowGround77(x,z))<.32&&[[0,0],[.15,0],[-.15,0],[0,.15],[0,-.15]].every(([dx,dz])=>!collidesMap77(x+dx,z+dz));}
function svFind94(){
 const obstacles=[...forecrowd80,...commutersCast77,...cast77.map(q=>q.a)].filter(a=>a.r?.visible&&a!==svanci94&&a.r.position.y<1.3).map(a=>a.r.position);obstacles.push(camera.position);
 const clear=(x,z)=>svClear94(x,z)&&!obstacles.some(p=>Math.hypot(p.x-x,p.z-z)<1.02);
 const lines=[[[-10.8,-54.2],[-4.7,-54.2]],[[-7.6,-53.2],[-7.6,-59.2]],[[-10.0,-64.7],[-4.4,-64.7]],[[-7.1,-66.5],[-3.4,-69.4]],[[-11.3,-70.2],[-6.0,-69.2]]];
 for(const line of lines){const [a,b]=line;let ok=true;for(let i=0;i<=24;i++){const u=i/24,x=T.MathUtils.lerp(a[0],b[0],u),z=T.MathUtils.lerp(a[1],b[1],u);if(!clear(x,z)){ok=false;break;}}if(ok)return line;}
 for(let z=-53;z>=-73;z-=1.5)for(let x=-15.5;x<-4.5;x+=1.5){let ok=true;for(let i=0;i<=12;i++)if(!clear(x+i*.30,z)){ok=false;break;}if(ok)return [[x,z],[x+3.6,z]];}return null;
}
function svKickSound94(d){if(!audio||audio.state!=='running'||d>10)return;const now=audio.currentTime+.008,v=(1-d/10)*.18*(voicePriority59()?.3:1);soundBurst45(now,340,.095,Math.max(.01,v));soundBurst45(now+.025,1150,.045,Math.max(.01,v*.4));}
function svTick94(t,play=true){
 if(!game16||orbit||!menu16.hidden){svLastT94=t;return;}
 const p=camera.position;if(Math.hypot(p.x+9,p.z+61)>38){svLastT94=t;return;}
 if(!svPath94){svPath94=svFind94();if(!svPath94){svanci94.r.visible=svBall94.visible=false;return;}svanci94.r.visible=svBall94.visible=true;svanci94.r.position.set(svPath94[0][0],svGround94(...svPath94[0]),svPath94[0][1]);}
 const pos=svanci94.r.position,dt=Math.min(.09,Math.max(.001,svLastT94?(t-svLastT94)/1000:.016));svLastT94=t;
 let [tx,tz]=svPath94[svTo94],d=Math.hypot(tx-pos.x,tz-pos.z);
 if(d<.20){svTo94=1-svTo94;[tx,tz]=svPath94[svTo94];d=Math.hypot(tx-pos.x,tz-pos.z);}
 const vx=(tx-pos.x)/(d||1),vz=(tz-pos.z)/(d||1),step=Math.min(d,3.8*dt),nx=pos.x+vx*step,nz=pos.z+vz*step;
 const near=[...forecrowd80,...commutersCast77,...cast77.map(q=>q.a)].filter(a=>a.r?.visible&&a!==svanci94&&Math.abs(a.r.position.y-pos.y)<1&&Math.hypot(a.r.position.x-pos.x,a.r.position.z-pos.z)<4).map(a=>a.r.position);near.push(p);
 const blocked=near.some(q=>Math.hypot(nx-q.x,nz-q.z)<.90&&Math.hypot(nx-q.x,nz-q.z)<Math.hypot(pos.x-q.x,pos.z-q.z)-.002);
 if(!blocked&&svClear94(nx,nz)&&t>=svRecover94){svBlock94=0;pos.set(nx,svGround94(nx,nz),nz);svanci94.r.rotation.y=Math.atan2(vx,vz);svStep94+=step/.60*Math.PI;poseWalk46(svanci94,t,svStep94,3.8,true);}
 else{let moved=false;const theta=Math.atan2(vx,vz);if(t>=svRecover94)for(const off of [.65,-.65,1.05,-1.05,1.55,-1.55]){const xx=pos.x+Math.sin(theta+off)*step,zz=pos.z+Math.cos(theta+off)*step;if(svClear94(xx,zz)&&!near.some(q=>Math.hypot(xx-q.x,zz-q.z)<.87&&Math.hypot(xx-q.x,zz-q.z)<Math.hypot(pos.x-q.x,pos.z-q.z)-.001)){pos.set(xx,svGround94(xx,zz),zz);svanci94.r.rotation.y=theta+off;svStep94+=step/.60*Math.PI;poseWalk46(svanci94,t,svStep94,3.8,true);moved=true;break;}}if(!moved){poseWalk46(svanci94,t,svStep94,0,true);if(!svBlock94)svBlock94=t;if(t-svBlock94>1100){svTo94=1-svTo94;svRecover94=t+250;svBlock94=0;}}else svBlock94=0;}
 const cycle=Math.floor(t/1500),phase=(t%1500)/1500,kick=cycle%3===2,roll=(kick?1.35:.54)*Math.sin(Math.PI*phase)**2;
 if(kick&&phase<.23&&!blocked)svanci94.legs[1].rotation.x=-.94*Math.sin(Math.PI*phase/.23);
 let ahead=Math.min(d+.06,.35+roll);let bx=pos.x+vx*ahead,bz=pos.z+vz*ahead;
 while(ahead>.10&&(!svClear94(bx,bz)||near.some(q=>Math.hypot(bx-q.x,bz-q.z)<.45))){ahead-=.10;bx=pos.x+vx*ahead;bz=pos.z+vz*ahead;}
 svBall94.position.set(bx,svGround94(bx,bz)+.145+(kick?.13*Math.sin(Math.PI*phase):0),bz);svBall94.rotation.x=svStep94*2.9+roll*4;svBall94.rotation.z=svStep94*.24;
 if(cycle!==svKickCycle94&&phase<.22&&!blocked){svKickCycle94=cycle;if(play)svKickSound94(dist55(svanci94.r));if(kick&&dist55(svanci94.r)<4.0&&t-svTalk94>13000&&!busyV70(t)&&!act21&&!activeCast77&&!crewScene63){const prev=localUntil21;scoped55(svanci94.r,()=>sayNew92('Petr Švancara · herní cameo','Zbrojovkááá! Dej nám švanci!',t,2.55,play,1.04,1.04));if(prev!==localUntil21)svTalk94=t;}}
}
function svState94(){return {path:svPath94,pos:svanci94.r.position.toArray(),ball:svBall94.position.toArray(),kickCycle:svKickCycle94,visible:svanci94.r.visible};}


const facadeMat94=new T.MeshStandardMaterial({color:0xbdb6a7,map:makeTex94('brick',4),roughness:.92});
for(const [x,w,label,bg] of [[-14.4,3.8,'POTRAVINY','#45654e'],[-9.6,3.8,'KNIHY · ANTIKVARIÁT','#805c49'],[15.3,3.6,'PARTNERS','#365b82'],[19.3,3.2,'KANCELÁŘE','#47585c']]){
 box84(x,1.56,.31,w,2.77,.07,facadeMat94);box84(x,1.32,.37,w-.32,2.00,.065,0x354751);box84(x-w*.27,1.37,.415,.90,2.07,.06,0x6c5a48);box84(x-w*.27,1.63,.456,.68,1.28,.028,0x546a70);box84(x-w*.27+.30,1.02,.480,.038,.16,.05,0xc0ad83);for(let i=0;i<2;i++)box84(x+.18+i*.57,1.34,.455,.035,1.97,.055,0xc7c9bd);sign84(x,2.78,.41,w-.16,.48,bg,[[label,'#f8f6df']]);
 for(let k=0;k<4;k++)box84(x+.15+(k%2)*.48,.57+Math.floor(k/2)*.30,.43,.31,.16,.025,[0xbab5a5,0xb6a268,0x879e99,0xc4b49a][k]);
}
const petrovBenches94=[];for(const [x,z,rot] of [[-47.4,-83.9,Math.PI/2],[-44.0,-89.0,0],[-46.9,-86.1,Math.PI/2],[-40.0,-83.0,-Math.PI/2]]){if(petrovBenches94.length===2)break;const rx=rot?.30:.86,rz=rot?.86:.30;if(!world77.walkable(x,z)||!safeVisitor92(x,z,0,visitorAnchors92(),.85)||[-1,0,1].some(i=>[-1,0,1].some(j=>collidesMap77(x+i*rx,z+j*rz))))continue;const g=new T.Group();world92.add(g);g.position.set(x,.04,z);g.rotation.y=rot;for(let i=0;i<4;i++){plank(g,[1.68,.065,.09],[0,.44,-.16+i*.106],0x896e53);plank(g,[1.68,.085,.055],[0,.59+i*.088,-.21],0x967858);}for(const s of [-1,1]){plank(g,[.08,.40,.43],[s*.69,.21,0],0x57534a);plank(g,[.06,.53,.06],[s*.69,.61,-.22],0x57534a);}solids.push([x-rx,x+rx,z-rz,z+rz]);petrovBenches94.push({g,x,z,rot});}
let pensioner94=null;const feedBirds94=[];
if(petrovBenches94.length){const b=petrovBenches94[0];pensioner94=person(b.x,b.z,.04,3,'street',b.rot);pensioner94.r.name='Pán krmící holuby';tint51(pensioner94,0x71664f,0xc6a28d,0x555552);pensioner94.hh.children[1].material=mat(0xbab8ae);beardCast77(pensioner94,0xb1aba0);capCast77(pensioner94,0x6e6c63);seatCast77(pensioner94,.48);note51(pensioner94,'Pán krmící holuby',1.64);plank(pensioner94.b,[.16,.19,.12],[-.13,.09,.15],0xc6ac71);actors55.push(pensioner94.r);
 for(let i=0;i<4;i++){const g=new T.Group();scene.add(g);ovalLocal(g,[.09,.075,.15],[0,.076,0],0x777e85);ovalLocal(g,[.049,.052,.061],[0,.145,.12],0x505a65);plank(g,[.035,.023,.056],[0,.126,.17],0x96816c);for(const d of [-1,1])ovalLocal(g,[.05,.03,.13],[d*.068,.089,-.018],0x59646e);g.traverse(o=>{if(o.isMesh)o.castShadow=false;});feedBirds94.push(g);}
}
const muggerSite94=[[-39.7,-84.05],[-38.3,-84.85],[-47.2,-85.35],[-39.7,-86.25],[-45.9,-83.95]].find(([x,z])=>world77.walkable(x,z)&&safeVisitor92(x,z,0,visitorAnchors92(),.90)&&!collidesMap77(x-.65,z));
let mugger94=null,muggerAt94=0,muggerNext94=-99999,muggerHit94=false,muggerImpactAt94=0,petrovFeedAt94=-99999;
if(muggerSite94){const [x,z]=muggerSite94;const bush=new T.Group();world92.add(bush);bush.position.set(x-.52,.03,z-.30);for(let i=0;i<4;i++){const a=new T.Mesh(new T.IcosahedronGeometry(.32+(i%2)*.12,0),mat([0x60734c,0x4b6542,0x748350][i%3]));a.position.set((i%3-1)*.25,.25+i%2*.22,(i%2-.5)*.24);bush.add(a);}
 mugger94=person(x,z,0,3,'street',.2);mugger94.r.name='Loupežník · herní gag';tint51(mugger94,0x655149,0xc39c7c,0x36393b);capCast77(mugger94,0x4e4b45);mugger94.r.visible=false;const k=new T.Group();mugger94.arms[1].add(k);k.position.set(.03,-.31,.16);plank(k,[.05,.10,.045],[0,0,0],0x563e31);const prop=new T.Mesh(new T.ConeGeometry(.035,.18,4),mat(0xa6a6a4));prop.position.y=.12;prop.scale.z=.35;k.add(prop);}
function petrovStreetTick94(t,withAudio=true){const play=game16&&!orbit&&menu16.hidden,p=camera.position;
 if(pensioner94){const q=pensioner94.r.position,d=Math.hypot(p.x-q.x,p.z-q.z);for(const [i,g] of feedBirds94.entries()){g.visible=play&&d<14;if(!g.visible)continue;const a=t*.0015+i*1.57,xx=q.x+.84*Math.sin(pensioner94.r.rotation.y)+.42*Math.cos(a),zz=q.z+.84*Math.cos(pensioner94.r.rotation.y)+.42*Math.sin(a);g.position.set(xx,.03+.026*Math.abs(Math.sin(t*.012+i)),zz);g.rotation.y=Math.PI/2-a;g.rotation.x=.12*Math.sin(t*.016+i);}if(play&&d<12){pensioner94.arms[1].rotation.x=-.7+.42*Math.sin(t*.003);if(d<3.0&&t-petrovFeedAt94>33000&&!busyV70(t)){petrovFeedAt94=t;sayNew92('Pán krmící holuby','Na, kemo, rohlík! Víc nemám, důchod došel už v pondělí.',t,4.0,withAudio);}}}
 if(!mugger94)return;const [x,z]=muggerSite94,d=Math.hypot(p.x-x,p.z-z),a=mugger94;if(!play||d>10){a.r.visible=false;muggerAt94=0;muggerHit94=false;return;}
 if(!muggerAt94&&d<3.1&&t>=muggerNext94&&!busyV70(t)&&!act21&&!brawl21&&!ride92&&!trafficFall92){muggerAt94=t;muggerNext94=t+58000;muggerHit94=false;scoped55(null,()=>sayNew92('Loupežník','Hej more! Dej mi peněženku a hodinky, nebo tě pobodám!',t,4.4,withAudio));muggerImpactAt94=Math.max(t+4400,localUntil21)+350;}
 if(!muggerAt94)return;const age=(t-muggerAt94)/1000,k=age<.55?age/.55:Math.max(0,Math.min(1,(muggerImpactAt94+1700-t)/600));a.r.visible=k>0;if(!a.r.visible){muggerAt94=0;return;}const px=x-.55+.55*k,pz=z-.20+.20*k;a.r.position.set(collidesMap77(px,pz)?x:px,floorAt(px,pz),collidesMap77(px,pz)?z:pz);a.r.rotation.y=Math.atan2(p.x-a.r.position.x,p.z-a.r.position.z);a.arms[1].rotation.x=-.95-.20*Math.sin(t*.013);a.mouth.scale.y=.012+.014*Math.abs(Math.sin(t*.019));
 if(!muggerHit94&&t>=muggerImpactAt94){muggerHit94=true;if(d<2.45&&canWalk(p.x,p.z)&&!ride92&&!trafficFall92&&!act21&&!brawl21&&!drink27&&!rScene28){const x0=p.x,z0=p.z;impact47(t,x0,p.y-.26,z0,a.r.rotation.y,.55,withAudio);trafficFall92={t,sx:x0,sz:z0,fx:x0,fz:z0,x:x0,z:z0,third:third16,yaw0:yaw,pitch0:pitch,origin:'mugger'};lastTrafficHit92=t;resetDrive46();a.arms[1].rotation.x=-2.35;}}
}


function makePetStroller94(i){
 const skin=i?0xc99c89:0xb98d72,shirt=i?0x87568d:0x567b68,pants=i?0x37434c:0x5b4741;
 const a=person(i?-6.5:-10.3,i?11.58:9.68,.185,i+3,'street',Math.PI/2);a.r.name=i?'Paní s koalou':'Paní s pejskem';
 tint51(a,shirt,skin,pants);a.r.scale.set(.91,.97,.92);a.hh.children[1].visible=false;
 const hc=i?0x50342b:0x93714c;ovalLocal(a.hh,[.136,.080,.119],[0,.081,-.025],hc);ovalLocal(a.hh,[.108,.158,.073],[0,-.071,-.091],hc);
 for(const d of [-1,1])ovalLocal(a.hh,[.035,.112,.049],[d*.106,-.050,-.058],hc);
 const g=new T.Group();scene.add(g);g.name=i?'Kočárek s koalou':'Kočárek se psem';g.position.set(a.r.position.x+.69,.185,a.r.position.z);g.rotation.y=Math.PI/2;
 const col=i?0x54776f:0x9a563f,edge=0x333b40,metal=0xa7aeb0;
 plank(g,[.47,.07,.63],[0,.35,0],edge);plank(g,[.46,.13,.61],[0,.44,0],col);
 for(const d of [-1,1]){plank(g,[.055,.24,.63],[d*.233,.51,0],col);limb(g,[d*.19,.16,.29],[d*.23,.43,-.14],.022,metal);limb(g,[d*.19,.16,-.29],[d*.23,.43,.13],.022,metal);limb(g,[d*.22,.43,-.20],[d*.24,.89,-.42],.025,edge);ovalLocal(g,[.045,.24,.22],[d*.21,.65,-.19],col);}
 plank(g,[.48,.055,.061],[0,.89,-.42],0x272d32);plank(g,[.46,.19,.06],[0,.51,.30],col);plank(g,[.46,.12,.06],[0,.48,-.305],col);ovalLocal(g,[.24,.14,.235],[0,.73,-.215],col);plank(g,[.42,.03,.20],[0,.54,.10],0xe9d9b8);
 const wheels=[];for(const d of [-1,1])for(const z of [-.24,.26]){const wheel=new T.Group();g.add(wheel);wheel.position.set(d*.267,.135,z);const tyre=new T.Mesh(new T.CylinderGeometry(.13,.13,.058,10),mat(0x25292e));tyre.rotation.z=Math.PI/2;wheel.add(tyre);const hub=new T.Mesh(new T.CylinderGeometry(.066,.066,.062,10),mat(0xc0c0b9));hub.rotation.z=Math.PI/2;wheel.add(hub);wheels.push(wheel);}
 const animal=new T.Group();g.add(animal);animal.position.set(0,.64,.08);let head,ears=[],mouth;
 if(i){ovalLocal(animal,[.116,.132,.107],[0,.004,0],0x8c9193);head=ovalLocal(animal,[.140,.116,.112],[0,.133,.039],0x9ca3a2);for(const d of [-1,1]){ears.push(ovalLocal(animal,[.074,.074,.047],[d*.132,.181,.009],0x9ca3a2));ovalLocal(animal,[.050,.050,.022],[d*.132,.180,.041],0xced3cf);ovalLocal(animal,[.015,.016,.010],[d*.057,.15,.130],0x20252a);ovalLocal(animal,[.043,.056,.046],[d*.074,.029,.087],0x888e91);}ovalLocal(animal,[.039,.061,.035],[0,.125,.146],0x23282d);mouth=ovalLocal(animal,[.023,.008,.013],[0,.080,.143],0x50464c);}
 else{ovalLocal(animal,[.107,.11,.142],[0,.006,-.025],0xbf8552);head=ovalLocal(animal,[.113,.105,.104],[0,.123,.065],0xc48b58);for(const d of [-1,1]){const ear=ovalLocal(animal,[.045,.091,.041],[d*.102,.110,.038],0x79502f);ear.rotation.z=d*.22;ears.push(ear);ovalLocal(animal,[.014,.016,.010],[d*.045,.139,.154],0x211c19);ovalLocal(animal,[.043,.039,.043],[d*.058,.005,.087],0xcfa77a);}ovalLocal(animal,[.058,.050,.065],[0,.095,.154],0xe1b68a);ovalLocal(animal,[.030,.025,.024],[0,.118,.206],0x211e21);mouth=ovalLocal(animal,[.027,.007,.012],[0,.067,.201],0x604235);}
 return {a,g,wheels,animal,head,ears,mouth,dir:1,step:0,last:-99999,talkAt:-99999,x:a.r.position.x,z:a.r.position.z};
}
const petStrollers94=[makePetStroller94(0),makePetStroller94(1)];let petTime94=0;
function strollerClear94(x,z){return x>=-11.4&&x<=21.7&&z>=9.65&&z<=11.65&&!collidesMap77(x,z);}
function strollerSound94(i,t,d){if(!audio||audio.state!=='running'||d>8)return;const duck=busyV70(t)?.16:1,v=Math.max(.006,(1-d/8)*.13*duck),now=audio.currentTime+.008;if(i===0){soundBurst45(now,560,.115,v);soundBurst45(now+.14,740,.095,v*.8);}else{soundBurst45(now,190,.18,v*.7);soundBurst45(now+.24,260,.14,v*.5);}}
function petStrollTick94(t,play=true){if(!game16||orbit||!menu16.hidden){petTime94=t;return;}const p=camera.position;if(Math.hypot(p.x-3,p.z-10.6)>42){petTime94=t;return;}
 const dt=Math.max(.001,Math.min(.085,petTime94?(t-petTime94)/1000:.016));petTime94=t;
 for(const [i,s] of petStrollers94.entries()){const a=s.a,pp=a.r.position;let x=pp.x,z=s.z;if((x>20.7&&s.dir>0)||(x<-10.6&&s.dir<0))s.dir*=-1;let speed=1.38,step=s.dir*speed*dt,front=x+step+s.dir*.73;
 const near=pedestrians17.filter(a=>a.r.visible&&Math.abs(a.r.position.z-z)<.88&&Math.abs(a.r.position.x-x)<3).map(a=>a.r.position);near.push(p);
 const blocked=!strollerClear94(x+step,z)||!strollerClear94(front,z)||near.some(o=>Math.abs(o.z-z)<.64&&Math.abs(o.x-front)<.70&&Math.abs(o.x-front)<=Math.abs(o.x-(x+s.dir*.73))+.002);if(blocked&&t-(s.reverseAt??-99999)>850){s.dir*=-1;s.reverseAt=t;}
 if(!blocked){x+=step;s.step+=Math.abs(step);pp.set(x,.185,z);poseWalk46(a,t,s.step/.67*Math.PI,speed);}else{poseWalk46(a,t,s.step/.67*Math.PI,0,true);}
 a.r.rotation.y=s.dir*Math.PI/2;for(const [j,arm] of a.arms.entries())arm.rotation.set(-.56,0,(j?1:-1)*.025);
 s.g.position.set(x+s.dir*.69,.185,z);s.g.rotation.y=a.r.rotation.y;for(const wh of s.wheels)wh.rotation.x=s.dir*s.step/.13;
 s.animal.position.y=.64+.018*Math.sin(s.step*9+i);s.animal.rotation.z=.035*Math.sin(s.step*5+i);s.head.rotation.z=.05*Math.sin(t*.004+i);s.mouth.scale.y=.007+(t-s.talkAt<400?.017*Math.abs(Math.sin(t*.026)):0);const d=Math.hypot(p.x-x,p.z-z);if(play&&d<7&&t-s.last>11000+i*4000){s.last=t;s.talkAt=t;strollerSound94(i,t,d);}
 }}
function petStrollStatus94(){return petStrollers94.map(s=>({name:s.a.r.name,actor:s.a.r.position.toArray(),stroller:s.g.position.toArray(),dir:s.dir,step:s.step}));}


const brnoDrakSite94=[[-33.8,-85.35],[-35.2,-85.55],[-33.5,-87.1],[-38.9,-82.75],[-39.6,-86.6]].find(([x,z])=>world77.walkable(x,z)&&safeVisitor92(x,z,0,visitorAnchors92(),.90)&&[-.45,0,.45].every(i=>[-.45,0,.45].every(j=>!collidesMap77(x+i,z+j))));
const brnoDrak94=new T.Group();scene.add(brnoDrak94);brnoDrak94.name='Brněnský drak';brnoDrak94.visible=false;
const gCroc94=0x5b7046;ovalLocal(brnoDrak94,[.27,.23,.69],[0,.30,-.10],gCroc94);ovalLocal(brnoDrak94,[.21,.16,.41],[0,.31,.52],0x75814d);ovalLocal(brnoDrak94,[.20,.12,.32],[0,.34,.82],0x6a7645);for(const s of [-1,1]){ovalLocal(brnoDrak94,[.062,.056,.068],[s*.14,.458,.68],0x66784a);ovalLocal(brnoDrak94,[.036,.025,.025],[s*.15,.476,.72],0xc6b763);ovalLocal(brnoDrak94,[.009,.025,.012],[s*.15,.478,.741],0x292c21);}
const crocJaw94=new T.Group();brnoDrak94.add(crocJaw94);crocJaw94.position.set(0,.27,.54);ovalLocal(crocJaw94,[.18,.065,.37],[0,0,.23],0x6f744e);for(const s of [-1,1])for(let i=0;i<4;i++){const tooth=new T.Mesh(new T.ConeGeometry(.019,.065,4),mat(0xdcd6af));tooth.position.set(s*.135,.069,.10+i*.10);crocJaw94.add(tooth);}
const crocTail94=new T.Group();brnoDrak94.add(crocTail94);crocTail94.position.set(0,.28,-.64);limb(crocTail94,[0,0,0],[.11,-.10,-.62],.14,gCroc94);limb(crocTail94,[.11,-.10,-.62],[.25,-.16,-1.02],.065,0x596a43);
const crocFeet94=[];for(const s of [-1,1])for(const z of [-.40,.41]){const a=new T.Group();brnoDrak94.add(a);a.position.set(s*.20,.22,z);limb(a,[0,0,0],[s*.22,-.11,.12],.072,gCroc94);ovalLocal(a,[.11,.053,.16],[s*.24,-.15,.16],0x646e48);crocFeet94.push(a);}for(let i=0;i<7;i++){const scute=new T.Mesh(new T.ConeGeometry(.065,.13,4),mat(0x465b3c));scute.position.set(0,.51,-.55+i*.15);brnoDrak94.add(scute);}brnoDrak94.traverse(o=>{if(o.isMesh){o.castShadow=false;}});
if(brnoDrakSite94){const [x,z]=brnoDrakSite94;const plaque=board('BRNĚNSKÝ DRAK',x,1.96,z-.55,1.70,.29,'#776c54','#f4e3ba');world92.add(plaque);}
let brnoDrakAt94=0,brnoDrakNext94=-99999,brnoDrakBit94=false,brnoDrakOrigin94=null,brnoDrakGoal94=null;
function brnoDrakTick94(t,play=true){if(!brnoDrakSite94)return;const p=camera.position,[x,z]=brnoDrakSite94,d=Math.hypot(p.x-x,p.z-z),playing=game16&&!orbit&&menu16.hidden;
 if(!playing||d>10){brnoDrak94.visible=false;brnoDrakAt94=0;return;}
 if(!brnoDrakAt94&&d<3.65&&t>=brnoDrakNext94&&!act21&&!brawl21&&!ride92&&!trafficFall92){let dx=p.x-x,dz=p.z-z,n=Math.hypot(dx,dz)||1;const len=Math.max(0,Math.min(1.7,n-.70));const fx=x+dx/n*len,fz=z+dz/n*len;if(!collidesMap77(fx,fz)){brnoDrakOrigin94=[x,z];brnoDrakGoal94=[fx,fz];brnoDrakAt94=t;brnoDrakNext94=t+47000;brnoDrakBit94=false;if(play&&audio?.state==='running'){const v=.12*amb62.value*(voicePriority59(t)?.24:1);soundBurst45(audio.currentTime+.006,2300,.17,v);soundBurst45(audio.currentTime+.15,1800,.13,v*.6);}}}
 if(!brnoDrakAt94)return;const u=(t-brnoDrakAt94)/1000;if(u>2.65){brnoDrak94.visible=false;brnoDrakAt94=0;return;}const k=u<.85?T.MathUtils.smoothstep(u,0,.85):u<1.50?1:1-T.MathUtils.smoothstep(u,1.50,2.65);const a=brnoDrakOrigin94,b=brnoDrakGoal94,xx=T.MathUtils.lerp(a[0],b[0],k),zz=T.MathUtils.lerp(a[1],b[1],k);if(collidesMap77(xx,zz)){brnoDrak94.visible=false;brnoDrakAt94=0;return;}brnoDrak94.visible=true;brnoDrak94.position.set(xx,floorAt(xx,zz)+.04,zz);brnoDrak94.rotation.y=Math.atan2(p.x-xx,p.z-zz)+(u>1.5?Math.PI:0);crocTail94.rotation.y=.35*Math.sin(t*.012);crocJaw94.rotation.x=-.04-(u>.30&&u<1.02?.43:.02);for(const [i,l] of crocFeet94.entries())l.rotation.y=.34*Math.sin(t*.019+i*Math.PI*.5);
 if(!brnoDrakBit94&&u>=.89){brnoDrakBit94=true;crocJaw94.rotation.x=0;const hitDist=Math.hypot(p.x-xx,p.z-zz);if(hitDist<1.56&&!trafficFall92&&!ride92&&!brawl21){impact47(t,p.x,p.y-.72,p.z,brnoDrak94.rotation.y,.43,play);if(!busyV70(t))scoped55(null,()=>sayNew92('Ty','Huš, ty hajzle!',t,1.5,play,1.02,1));if(play&&audio?.state==='running')soundBurst45(audio.currentTime+.02,850,.12,.065*amb62.value*(voicePriority59(t)?.25:1));}}
}


const pigRoad45=new T.Group();pigRoad45.name='Zatoulané prase';scene.add(pigRoad45);pigRoad45.visible=false;
ovalLocal(pigRoad45,[.39,.31,.63],[0,.49,0],0xdda29b);ovalLocal(pigRoad45,[.29,.25,.31],[0,.50,.53],0xe5aca4);ovalLocal(pigRoad45,[.17,.115,.11],[0,.44,.77],0xc87976);for(const s of [-1,1]){ovalLocal(pigRoad45,[.043,.056,.031],[s*.066,.445,.857],0x754c50);ovalLocal(pigRoad45,[.04,.04,.031],[s*.18,.59,.63],0x383435);const e=ovalLocal(pigRoad45,[.085,.15,.043],[s*.19,.73,.47],0xe0a9a0);e.rotation.z=-s*.32;}
const pigLeg45=[];for(const x of [-.21,.21])for(const z of [-.34,.34]){const g=new T.Group();g.position.set(x,.35,z);pigRoad45.add(g);bx29(g,0,-.12,0,.115,.28,.13,0xc98d88);bx29(g,0,-.25,.025,.13,.09,.16,0x765957);pigLeg45.push(g);}const pigTail45=rod29(pigRoad45,[0,.57,-.57],[0,.69,-.74],.035,0xd18d89);pigTail45.castShadow=false;
let pigRun45=null,pigNext45=0,pigCrossX45=null;
function pigYield45(main,x,z,dir){return !!(main&&pigRun45&&pigRoad45.visible&&pigRoad45.position.z>9.0&&pigRoad45.position.z<25.0&&dir*(pigRoad45.position.x-x)>-.12&&dir*(pigRoad45.position.x-x)<7.8);}
function pigRoadTick45(t,play=true){if(play&&(!game16||orbit||!menu16.hidden)){pigRun45=null;pigRoad45.visible=false;return;}
 if(pigCrossX45===null){pigCrossX45=[18,27,7,-10,-28,34].find(x=>Array.from({length:35},(_,i)=>10.2+i*.45).every(z=>!collidesMap77(x,z)&&Math.abs(floorAt(x,z))<.25))??false;}
 if(pigCrossX45===false)return;const x=pigCrossX45,p=camera.position,d=Math.hypot(p.x-x,p.z-17);
 if(!pigRun45){if(t<pigNext45||d>23||driving16.some(c=>c.g.visible&&Math.abs(c.g.position.x-x)<4.4))return;pigRun45={t,dir:Math.random()<.5?1:-1,grunt:-99999,horn:false,said:false};pigRoad45.visible=true;}
 const r=pigRun45,u=(t-r.t)/1000;if(u>8.3||d>45){pigRun45=null;pigRoad45.visible=false;pigNext45=t+27000+Math.random()*37000;return;}
 const z=r.dir>0?10.2+15.25*Math.min(1,u/8):25.45-15.25*Math.min(1,u/8);pigRoad45.position.set(x,.035+Math.abs(Math.sin(t*.022))*.035,z);pigRoad45.rotation.y=r.dir>0?0:Math.PI;for(const [i,l] of pigLeg45.entries())l.rotation.x=(i===0||i===3?1:-1)*Math.sin(t*.022)*.44;
 const dd=Math.hypot(p.x-x,p.z-z),duck=(busyV70(t)||voicePriority59(t))?.28:1,vol=amb62.value*duck/(1+(dd/9)**2);if(t-r.grunt>950+350*Math.sin(u)){r.grunt=t;if(play&&dd<23&&audio?.state==='running'){trafficTone85(142,.07*vol,.21,trafficPan85(pigRoad45),'sawtooth',83);trafficTone85(112,.05*vol,.18,trafficPan85(pigRoad45),'triangle',76,.14);}}
 const waiting=driving16.find(c=>c.g.visible&&!c.moving92&&Math.abs(c.g.position.x-x)<8.7);if(waiting&&!r.horn){r.horn=true;if(play&&dd<23&&audio?.state==='running'){const pan=trafficPan85(waiting.g);trafficTone85(435,.12*vol,.22,pan,'triangle',420);trafficTone85(535,.09*vol,.25,pan,'triangle',516,.22);}}
 if(waiting&&!r.said&&dd<19&&!busyV70(t)){r.said=true;if(play)sayNew92('Řidič auta','Ty vole, tohle není prasečák! Uhni, čuníku!',t,3.2,true,.99,1);}
}
function pigRoadStatus45(){return {running:!!pigRun45,visible:pigRoad45.visible,x:pigCrossX45,z:pigRoad45.position.z,next:pigNext45,said:pigRun45?.said};}


function radioDance94(t){if(!game16||orbit||!menu16.hidden||Math.hypot(camera.position.x+36,camera.position.z+48)>22)return;for(const [i,a] of rapFans77.entries()){if(!a.r.visible||isChosen40(a)||brawl21?.n===a)continue;const phase=t*.009+i*1.17;kRadio94(a,phase,i);}}
function kRadio94(a,w,i){a.b.position.y=.79+.027*Math.abs(Math.sin(w));a.b.rotation.z=.065*Math.sin(w*.5);a.hh.rotation.x=.15*Math.sin(w);a.hh.rotation.y=.12*Math.sin(w*.75);a.arms[0].rotation.x=-.26-.32*Math.sin(w*.74+i);a.arms[1].rotation.x=-.36-.29*Math.cos(w*.62);if(activeCast77?.a!==a)a.mouth.scale.y=.007+(i%3!==0?.023*Math.max(0,Math.sin(w*2.7)):0);}

indexSolids77();
const petrovCross94=new T.Group();petrovCross94.name='Památný kříž pod Petrovem';scene.add(petrovCross94);petrovCross94.position.set(-56.25,6.20,-40.12);petrovCross94.rotation.y=.35;const bronzeCross94=new T.MeshStandardMaterial({color:0x736047,metalness:.65,roughness:.36});
plank(petrovCross94,[1.55,.37,1.45],[0,.18,0],0x989590);plank(petrovCross94,[.44,11.5,.32],[0,6.02,0],0x736047).material=bronzeCross94;for(const d of [-1,1]){const beam=plank(petrovCross94,[2.62,.37,.31],[d*1.30,8.35,0],0x736047);beam.material=bronzeCross94;beam.rotation.z=d*.075;}for(const [x,y] of [[-2.55,8.35],[2.55,8.35],[0,11.63],[0,8.35],[0,2.1]])ovalLocal(petrovCross94,[.17,.17,.13],[x,y,.18],0x902d2e).material=new T.MeshStandardMaterial({color:0x902d2e,metalness:.13,roughness:.19});
const priest94=person(-54.92,-38.1,6.32,2,'street',1.08);priest94.r.name='Kněz · fiktivní scénka';priest94.r.scale.setScalar(1.13);tint51(priest94,0x1e1e25,0xc0a482,0x202026);const robe94=new T.Mesh(new T.CylinderGeometry(.13,.25,.89,12),mat(0x222228));robe94.position.set(0,-.10,.01);priest94.b.add(robe94);plank(priest94.b,[.11,.048,.03],[0,.495,.102],0xe8e5d7);
const priestHandCross94=new T.Group();priest94.arms[0].add(priestHandCross94);priestHandCross94.position.set(-.008,-.30,.20);plank(priestHandCross94,[.045,.52,.025],[0,.20,0],0x9b6b32);plank(priestHandCross94,[.28,.045,.025],[0,.32,0],0x9b6b32);
const priestLine94='POSLOUCHEJ JEŽÍŠE! VŠICHNI STE HŘÍŠNÍCI A BRZO ZKAPETE!';Object.assign(dubbed77,{[priestLine94]:['../v101/hlas-knez-v94.mp3',5.365]});let priestLast94=-1e9,priestShouts94=0;
let priestFireAt96=-1,priestFireEnd96=0,priestCrackle96=0,priestBurned100=false;
const priestSource96={position:new T.Vector3(priest94.r.position.x,0,priest94.r.position.z),visible:true};
const priestFlame96=new T.Group();scene.add(priestFlame96);priestFlame96.position.copy(priest94.r.position);
const flame96=Array.from({length:10},(_,i)=>{const a=new T.Mesh(new T.ConeGeometry(.15,.55,6),new T.MeshBasicMaterial({color:i%2?0xff963a:0xffe055,transparent:true,opacity:.78,depthWrite:false}));priestFlame96.add(a);return a;});priestFlame96.visible=false;
function priestTick94(t,play=true){const d=Math.hypot(camera.position.x-priest94.r.position.x,camera.position.z-priest94.r.position.z),below=camera.position.y<priest94.r.position.y+.25,near=d<4.8&&(below||Math.abs(camera.position.y-(priest94.r.position.y+1.68))<1.6),u=(t%4100)/4100;if(priestFireAt96>=0){const age=t-priestFireAt96;priestFlame96.visible=age>=0&&age<3100;for(const [i,a] of flame96.entries()){const w=i*2.39+t*.005;a.position.set(.22*Math.cos(w),.2+(i%5)*.24+.12*Math.sin(w),.22*Math.sin(w));a.scale.set(.7+.24*Math.sin(w),1+.45*Math.sin(w*2),.7);}if(age<3100){priest94.r.rotation.z=age>1450?Math.min(1.4,(age-1450)/900*1.4):.10*Math.sin(age*.018);if(play&&near&&audio?.state==='running'&&t>priestCrackle96){priestCrackle96=t+120;try{soundBurst45(audio.currentTime+.003,480+Math.random()*1000,.13,.06*amb62.value);}catch{}}}else{priest94.r.visible=false;priestFlame96.visible=false;if(t>priestFireEnd96&&d>8){priestFireAt96=-1;priest94.r.rotation.z=0;priest94.r.visible=true;}}return;}
priest94.arms[0].rotation.x=-1.05-.30*Math.sin(t*.004);priest94.arms[1].rotation.x=-.82-.75*Math.sin(u*Math.PI);priest94.arms[1].rotation.z=.15+.85*Math.sin(u*Math.PI*2);priest94.mouth.scale.y=t-priestLast94<5600?.01+.028*Math.abs(Math.sin(t*.027)):.009;
if(priestLast94>0&&!priestBurned100&&t-priestLast94>=5700){priestBurned100=true;priestFireAt96=t;priestFireEnd96=t+45000;if(play&&near&&!busyV70(t))scoped55(priestSource96,()=>sayNew92('Kněz (fikce)','Ááá! To pálí!',t,1.8,true,1.08,1.15));return;}
if(game16&&!orbit&&menu16.hidden&&near&&t-priestLast94>60000&&!busyV70(t)){priestLast94=t;priestBurned100=false;priestShouts94++;priestSource96.position.y=camera.position.y-1.68;scoped55(priestSource96,()=>sayNew92('Kněz (fikce)',priestLine94,t,5.5,play,1.04,1));}}
const hillPark94=new T.Group();hillPark94.name='Park pod Petrovem · dolní plocha';scene.add(hillPark94);
const hillParkCenter94=[[-42.2,-62.2],[-42.2,-66.8],[-40.3,-62.2],[-42.8,-56.8]].find(([x,z])=>[-2.2,0,2.2].every(dx=>[-2.2,0,2.2].every(dz=>world77.walkable(x+dx,z+dz)&&!collidesMap77(x+dx,z+dz)&&Math.abs(floorAt(x+dx,z+dz))<.2)))||[-42.2,-62.2];
const [hpX94,hpZ94]=hillParkCenter94,hpY94=.225;
const hpMat94=new T.MeshStandardMaterial({map:makeTex94('paving',13),color:0xbab4a1,roughness:.96});
for(const [x,z,w,d] of [[hpX94,hpZ94,6.7,1.30],[hpX94,hpZ94,1.32,6.6]]){const m=bx29(hillPark94,x,hpY94-.036,z,w,.071,d,hpMat94);m.receiveShadow=true;}
const hillBenches94=[],hillPeople94=[];for(const [i,x] of [hpX94-2.0,hpX94+2.0].entries()){const z=hpZ94+1.65;const g=new T.Group();hillPark94.add(g);g.position.set(x,hpY94,z);for(const y of [.44,.73])plank(g,[1.55,.09,.43],[0,y,y>.5?-.25:0],0x94744d);for(const xx of [-.61,.61]){plank(g,[.095,.44,.42],[xx,.22,0],0x383c37);plank(g,[.08,.40,.08],[xx,.64,-.25],0x383c37);}solids.push([x-.79,x+.79,z-.29,z+.29]);hillBenches94.push(g);
const a=person(x,z,hpY94,i+4,'street',0);tint51(a,i?0x79767b:0x626e64,0xc0a78b,0x535553);a.hh.children[1].material=mat(0xb3b4ac);seatCast77(a,.44);ovalLocal(a.arms[1],[.064,.070,.045],[.01,-.30,.16],0xb8a181);hillPeople94.push(a);}
const hillBins94=[];for(const [i,x] of [hpX94-2.85,hpX94+2.85].entries()){const g=new T.Group();hillPark94.add(g);g.position.set(x,hpY94,hpZ94+.72);const c=new T.Mesh(new T.CylinderGeometry(.24,.22,.62,9),mat(0x474e47));c.position.y=.31;g.add(c);let top=new T.Mesh(new T.CylinderGeometry(.27,.27,.045,10),mat(0x30362e));top.position.y=.65;g.add(top);hillBins94.push({g,top});solids.push([x-.26,x+.26,hpZ94+.46,hpZ94+.98]);}
for(let i=0;i<24;i++)ovalLocal(hillPark94,[.020+(i%3)*.008,.009,.014],[hpX94+(i*79%280)/100-1.4,hpY94+.01,hpZ94+(i*37%150)/100-.68],0xd4ba7f);
function copyPigeon94(src,i){const g=src.g.clone(true);scene.add(g);g.visible=false;return {g,i,wings:src.wings.map(w=>g.children[src.g.children.indexOf(w)])};}
const hillFlock94={center:[hpX94,hpZ94+.10],birds:Array.from({length:6},(_,i)=>copyPigeon94(flocks94[0].birds[i%flocks94[0].birds.length],i)),takeoff:-99999,coo:-99999};flocks94.push(hillFlock94);
const binCat94=cat88.clone(true);scene.add(binCat94);binCat94.scale.setScalar(.87);binCat94.visible=false;let catParkAt94=-1e9,catRuns94=0;
const headBird94=copyPigeon94(flocks94[0].birds[0],0);let headBirdAt94=-1e9,headBirdRuns94=0;
const breadScatter94=Array.from({length:6},(_,i)=>{const a=ovalLocal(scene,[.07,.043,.15],[-40,-10,-78],0xd8a25d);a.rotation.y=i*1.14;a.visible=false;return a;});const breadBirds94=Array.from({length:4},(_,i)=>copyPigeon94(flocks94[0].birds[i],i));let breadAt94=-1e9,breadRuns94=0;
function hillParkTick94(t,play=true){if(!game16||orbit||!menu16.hidden)return;let p=camera.position,d=Math.hypot(p.x-hpX94,p.z-hpZ94);
for(const [i,a] of hillPeople94.entries()){a.arms[1].rotation.x=-.72-.65*Math.max(0,Math.sin(t*.002+i*1.5));a.hh.rotation.y=.18*Math.sin(t*.0016+i);}
const bin=hillBins94[0],bp=bin.g.position,bd=Math.hypot(p.x-bp.x,p.z-bp.z);if(bd<1.6&&t-catParkAt94>26000){catParkAt94=t;catRuns94++;if(play&&audio?.state==='running'){soundBurst45(audio.currentTime+.006,670,.18,.10*amb62.value);trafficTone85(540,.035*amb62.value,.36,0,'triangle',910);}}const u=(t-catParkAt94)/1000;bin.top.position.y=.65+(u>0&&u<1.4?.52*Math.sin(Math.PI*u/1.4):0);bin.top.rotation.z=u>0&&u<1.4?.9*Math.sin(Math.PI*u/1.4):0;binCat94.visible=u>=0&&u<3.0;if(binCat94.visible){binCat94.position.set(bp.x+1.75*u/3,hpY94+.03+Math.max(0,Math.sin(Math.PI*Math.min(1,u/.68)))*.85,bp.z-.50*u);binCat94.rotation.y=Math.PI/2;}
if(d<1.9&&t-headBirdAt94>27000){headBirdAt94=t;headBirdRuns94++;if(play&&audio?.state==='running')soundBurst45(audio.currentTime+.006,1700,.12,.065*amb62.value);}
const h=(t-headBirdAt94)/1000;headBird94.g.visible=h>=0&&h<2.1;if(headBird94.g.visible){const a=player16?.r?.position??p,zoff=h<.8?0:(h-.8)*1.1;headBird94.g.position.set(a.x+.07,h<.8?a.y+1.75:a.y+1.75+(h-.8)*1.35,a.z+zoff);for(const [i,w] of headBird94.wings.entries())w.rotation.z=h<.8?0:(i?1:-1)*.92*Math.sin(t*.020);}
const sd=Math.hypot(p.x+40.8,p.z+79.2);if(sd<2.8&&t-breadAt94>30000){breadAt94=t;breadRuns94++;if(play&&audio?.state==='running')soundBurst45(audio.currentTime+.006,330,.18,.09*amb62.value);}const b=(t-breadAt94)/1000;for(const [i,o] of breadScatter94.entries()){o.visible=b>=0&&b<12;if(o.visible){const u=Math.min(1,b/.75);o.position.set(-40.8+.55+u*Math.cos(i*2.39)*.9,.13+(1-u)*.90,-78.2+u*Math.sin(i*2.39)*.65);}}for(const [i,r] of breadBirds94.entries()){r.g.visible=b>.45&&b<12;if(r.g.visible){const u=Math.min(1,(b-.45)/1.4);r.g.position.set(-40.2+Math.cos(i*2.39)*(.65+.9*(1-u)),.22+(1-u)*1.25,-78.25+Math.sin(i*2.39)*(.65+.9*(1-u)));r.g.rotation.y=i*2.39+Math.PI;for(const [j,w] of r.wings.entries())w.rotation.z=u>=1?0:(j?1:-1)*.8*Math.sin(t*.021);}}}
indexSolids77();
const preacherLine94='Znáš cestu ke spáse, píčo? Zachraň se a dej nám majetek, ty nulo!';Object.assign(dubbed77,{[preacherLine94]:['../v101/hlas-kazatele-v94.mp3',6.874]});
const preachers94=Array.from({length:2},(_,i)=>{const a=person(-41,-70,0,i+4,'street',0);a.r.name='Fiktivní kazatel';tint51(a,0x26262b,0xc0a086,0x26262a);a.hh.children[1].visible=false;ovalLocal(a.hh,[.143,.096,.117],[0,.077,-.03],0x3e3029);for(const d of [-1,1]){ovalLocal(a.hh,[.062,.224,.081],[d*.091,-.122,-.04],0x3b302a);for(let n=0;n<3;n++)limb(a.hh,[d*(.077+n*.020),.01,-.025],[d*(.10+n*.01),-.34,-.03],.013,0x594236);}plank(a.b,[.14,.20,.027],[0,.393,.135],0xe8e5da);plank(a.b,[.045,.23,.034],[0,.326,.153],0x19191b);plank(a.arms[1],[.22,.28,.065],[0,-.27,.20],0x4c4230);plank(a.arms[1],[.18,.24,.009],[0,-.27,.238],0xe3dbc1);a.r.visible=false;return a;});
let preacherRoute94=null,preacherPhase94=0,preacherLast94=0,preacherAt94=-1e9,preacherSaid94=false,preacherRuns94=0,preacherEnded94=-1e9;
function preacherClear94(x,z){return world77.walkable(x,z)&&Math.abs(floorAt(x,z))<.26&&!collidesMap77(x,z);}
function preacherRouteFind94(){const anchors=visitorAnchors92().filter(o=>!preachers94.some(a=>a.r===o));const lines=[[[-39.5,-57.5],[-39.5,-64.5]],[[-39,-67.5],[-34,-67.5]],[[-32,-60],[-32,-67]],[[-43.8,-73.5],[-38,-73.5]],[[-34,-58],[-34,-64]]];for(let z=-56;z>-76;z-=2)for(let x=-44;x<-31;x+=2)lines.push([[x,z],[x,z-5.0]]);for(const line of lines){const [a,b]=line,n=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=-(b[1]-a[1])/n,dz=(b[0]-a[0])/n;let ok=true;for(let i=0;i<18;i++)for(const d of [-.53,.53]){const x=T.MathUtils.lerp(a[0],b[0],i/17)+dx*d,z=T.MathUtils.lerp(a[1],b[1],i/17)+dz*d;if(!preacherClear94(x,z)||anchors.some(o=>Math.hypot(x-o.position.x,z-o.position.z)<1.1))ok=false;}if(ok)return line;}return null;}
function preacherTick94(t,play=true){if(!game16||orbit||!menu16.hidden){preacherLast94=t;return;}if(!preacherRoute94){preacherRoute94=preacherRouteFind94();if(!preacherRoute94)return;for(const [i,a] of preachers94.entries()){a.r.visible=true;a.r.position.set(preacherRoute94[0][0]+(i-.5)*.8,.18,preacherRoute94[0][1]);}}const dt=Math.min(.09,Math.max(0,preacherLast94?(t-preacherLast94)/1000:.016));preacherLast94=t;const [a,b]=preacherRoute94,len=Math.hypot(b[0]-a[0],b[1]-a[1]),px=camera.position.x,pz=camera.position.z,near=preachers94.some(o=>Math.hypot(px-o.r.position.x,pz-o.r.position.z)<3.8);
if(near&&t-preacherEnded94>26000&&preacherAt94<0){preacherAt94=t;preacherSaid94=false;preacherRuns94++;}
if(preacherAt94>=0&&(t-preacherAt94>10500||!near)){preacherAt94=-1;preacherEnded94=t;}
const active=preacherAt94>=0;if(!active)preacherPhase94=(preacherPhase94+dt*1.35/len)%2;const u=preacherPhase94<=1?preacherPhase94:2-preacherPhase94,x=T.MathUtils.lerp(a[0],b[0],u),z=T.MathUtils.lerp(a[1],b[1],u),nx=-(b[1]-a[1])/len,nz=(b[0]-a[0])/len;
for(const [i,c] of preachers94.entries()){const p=c.r.position,side=i?1:-1;let tx=x+nx*side*.53,tz=z+nz*side*.53;if(active){const ang=Math.atan2(p.x-px,p.z-pz)+(i?.43:-.43);tx=px+Math.sin(ang)*1.0;tz=pz+Math.cos(ang)*1.0;}const ang=Math.atan2(tx-p.x,tz-p.z),d=Math.hypot(tx-p.x,tz-p.z),step=Math.min(d,dt*(active?2.45:1.55));let moved=false;for(const off of [0,.45,-.45,.85,-.85]){const xx=p.x+Math.sin(ang+off)*step,zz=p.z+Math.cos(ang+off)*step;if(!preacherClear94(xx,zz)||Math.hypot(xx-px,zz-pz)<.66||preachers94.some(o=>o!==c&&Math.hypot(xx-o.r.position.x,zz-o.r.position.z)<.62&&Math.hypot(xx-o.r.position.x,zz-o.r.position.z)<Math.hypot(p.x-o.r.position.x,p.z-o.r.position.z)))continue;p.set(xx,.18,zz);c.r.rotation.y=ang;poseWalk46(c,t,t*.008+i,active?2.45:1.55,true);moved=true;break;}if(!moved||active)c.r.rotation.y=Math.atan2(px-p.x,pz-p.z);c.arms[1].rotation.x=-.72;}
if(active&&!preacherSaid94&&preachers94.some(o=>Math.hypot(px-o.r.position.x,pz-o.r.position.z)<1.4)&&!busyV70(t)){preacherSaid94=true;sayNew92('Kazatel spásy (fikce)',preacherLine94,t,6.9,play);}
}
const weatherPuddles94=[];for(const [i,[x,z,w,h,y]] of [[-8.6,4.76,1.43,.57,.074],[-3.4,1.28,1.3,.46,.075],[17.7,1.85,1.69,.55,.073],[-20.8,8.85,1.9,.55,.203],[-9,-67.8,1.25,.55,.217],[-6.3,-54.4,1.32,.56,.206],[-23.2,-59.2,1.7,.56,.218],[-42.2,-60.6,1.3,.47,.228],[-35.2,-80.2,1.2,.54,.225],[14.5,16.3,1.6,.64,.14],[26.0,19.92,1.8,.60,.14],[57.2,2.1,1.0,.60,5.32]].entries()){if(collidesMap77(x,z)&&x<46)continue;const shape=new T.Shape();for(let j=0;j<28;j++){const u=j/28*Math.PI*2,r=1+.09*Math.sin(j*1.7+i)+.09*Math.cos(j*.8);const xx=Math.cos(u)*w*r,zz=Math.sin(u)*h*r;if(j===0)shape.moveTo(xx,zz);else shape.lineTo(xx,zz);}shape.closePath();const m=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color:0x71858c,roughness:.08,metalness:.50,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.visible=false;scene.add(m);const glint=new T.Mesh(new T.PlaneGeometry(w*.94,h*.065),new T.MeshBasicMaterial({color:0xc2d6e0,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));m.add(glint);glint.position.set(-w*.1,h*.20,.007);glint.rotation.z=.11+i*.09;weatherPuddles94.push({m,glint});}
for(const p of wetFloor17){p.material.roughness=.08;p.material.metalness=.45;}
const wetMeshes94=new Map();let weatherPickAt94=-1e9,wetActors94=[];const drips94=new T.InstancedMesh(new T.CylinderGeometry(.008,.003,.072,4),new T.MeshBasicMaterial({color:0xb8dae8,transparent:true,opacity:.46,depthWrite:false}),36);drips94.frustumCulled=false;drips94.visible=false;scene.add(drips94);const weatherDummy94=new T.Object3D();
const windTrees94=[];scene.traverse(o=>{if(o.userData?.windLeaf94)windTrees94.push({o,x:o.position.x,z:o.position.z,rx:o.rotation.x,rz:o.rotation.z});});
const newspaperCanvas94=document.createElement('canvas');newspaperCanvas94.width=256;newspaperCanvas94.height=180;const nc94=newspaperCanvas94.getContext('2d');nc94.fillStyle='#ded9cc';nc94.fillRect(0,0,256,180);nc94.fillStyle='#37352f';nc94.font='900 30px Georgia';nc94.fillText('ŠTATL DENÍK',10,37);for(let y=53;y<170;y+=10){for(const x of [10,92,174]){nc94.fillRect(x,y,66-((x+y)%11),2);nc94.fillRect(x,y+3,63-((x*y)%17),2);}}const npTex94=new T.CanvasTexture(newspaperCanvas94);npTex94.colorSpace=T.SRGBColorSpace;
const windDebris94=Array.from({length:10},(_,i)=>{const news=i===0,leaf=i>4,m=new T.Mesh(new T.PlaneGeometry(news?.42:leaf?.11:.19,news?.31:leaf?.065:.14),new T.MeshBasicMaterial({color:leaf?0xa78a42:0xe9e3ce,map:news?npTex94:null,side:T.DoubleSide,transparent:true,opacity:.96}));scene.add(m);m.visible=false;return m;});
const windDust94=Array.from({length:6},()=>{const v=new T.Sprite(new T.SpriteMaterial({map:fogTex,color:0xb2a28a,transparent:true,opacity:0,depthWrite:false}));scene.add(v);v.visible=false;return v;});
const flyingHat94=new T.Group();scene.add(flyingHat94);flyingHat94.visible=false;const cap94=new T.Group(),hat94=new T.Group(),wig94=new T.Group();flyingHat94.add(cap94,hat94,wig94);ovalLocal(cap94,[.15,.058,.13],[0,.055,0],0x38444c);plank(cap94,[.19,.024,.15],[0,.029,.135],0x38444c);ovalLocal(hat94,[.20,.025,.18],[0,.025,0],0x574638);ovalLocal(hat94,[.11,.10,.10],[0,.10,0],0x574638);ovalLocal(wig94,[.15,.12,.13],[0,0,0],0xb58a52);for(const d of [-1,1])ovalLocal(wig94,[.07,.23,.08],[d*.10,-.1,-.01],0x8e6134);
let windCycle94=-1,hatOrigin94=null,hatKind94=0,hatHair94=null,windStart94=0,windOrigin94=null,weatherWind94=0;
function weatherCover94(p){return coverAt55(p.x,p.z,p.y+1.55)||world77.foodRooms94.some(r=>p.x>3.9&&p.x<8.15&&Math.abs(p.z-r.z)<1.50);}
function weatherFx94(t){const wet=T.MathUtils.clamp(wet17,0,1),p=camera.position,isMobile=mobile72(),budget=isMobile?(tier72===0?4:6):12,phase=(t/1000)%32,gust=phase>=4&&phase<10.5?Math.sin((phase-4)/6.5*Math.PI):0;weatherWind94=gust;
 for(const {m,glint} of weatherPuddles94){const near=Math.hypot(m.position.x-p.x,m.position.z-p.z)<(isMobile?19:31);m.visible=near&&wet>.07;m.material.roughness=.43;m.material.metalness=.08;m.material.opacity=wet*.38;glint.material.opacity=0;}
 if(t-weatherPickAt94>380){weatherPickAt94=t;const roots=[...new Set([player16?.r,...actors55,...cast77.map(o=>o.a.r),...hillPeople94.map(a=>a.r),...preachers94.map(a=>a.r)])].filter(r=>r?.visible&&r.position&&Math.hypot(r.position.x-p.x,r.position.z-p.z)<20&&!weatherCover94(r.position));roots.sort((a,b)=>a.position.distanceToSquared(p)-b.position.distanceToSquared(p));wetActors94=roots.slice(0,budget);const wanted=new Set(wetActors94.map(r=>r.children[0]?.children[1]).filter(m=>m?.isMesh&&m.material?.isMeshStandardMaterial));for(const [m,q] of wetMeshes94){if(!wanted.has(m)||wet<.06){m.material=q.old;q.mat.dispose();wetMeshes94.delete(m);}}if(wet>.06)for(const m of wanted)if(!wetMeshes94.has(m)){const old=m.material,cl=old.clone();m.material=cl;wetMeshes94.set(m,{old,mat:cl});}for(const [m,q] of wetMeshes94){q.mat.color.copy(q.old.color).multiplyScalar(1-.17*wet);q.mat.roughness=T.MathUtils.lerp(q.old.roughness,.24,wet);q.mat.metalness=T.MathUtils.lerp(q.old.metalness,.10,wet);}}
 drips94.visible=wet>.14&&weatherRain17&&game16&&!orbit;for(let i=0;i<36;i++){const a=wetActors94[Math.floor(i/3)],k=i%3,show=drips94.visible&&!!a&&a.visible&&i<budget*3;if(show){const q=(t*.0018+i*.39)%1,ang=i*2.39;weatherDummy94.position.set(a.position.x+Math.cos(ang)*.14,a.position.y+1.57*(a.scale.y||1)-q*1.3,a.position.z+Math.sin(ang)*.12);weatherDummy94.rotation.set(.15*gust,0,0);weatherDummy94.scale.set(1,1,1);}else{weatherDummy94.scale.set(0,0,0);}weatherDummy94.updateMatrix();drips94.setMatrixAt(i,weatherDummy94.matrix);}drips94.instanceMatrix.needsUpdate=true;
 for(const {o,x,z,rx,rz} of windTrees94){const d=Math.hypot(x-p.x,z-p.z);if(d>(isMobile?28:62))continue;const sway=(.012+.045*gust)*Math.sin(t*.002+x*.21);o.rotation.x=rx+sway;o.rotation.z=rz+sway*.9;o.position.x=x+(.03+.115*gust)*Math.sin(t*.0017+z*.2);}
 const cycle=Math.floor(t/32000);if(gust>.12&&cycle!==windCycle94){windCycle94=cycle;windStart94=t;const spots=[[-29,16.6],[16,18.1],[-13.0,-54.3],[-32,-69],[-42,-62.6]];windOrigin94=spots.sort((a,b)=>Math.hypot(a[0]-p.x,a[1]-p.z)-Math.hypot(b[0]-p.x,b[1]-p.z))[0];const gs=[...pedestrians17,...forecrowd80,...standing18].filter(a=>a.r?.visible&&a.hh&&a.r.position.distanceTo(p)<8&&!namedActor87(a));gs.sort((a,b)=>a.r.position.distanceToSquared(p)-b.r.position.distanceToSquared(p));if(hatHair94){hatHair94.visible=true;hatHair94=null;}hatOrigin94=null;if(gs.length&&cycle%2===0){const a=gs[0];hatOrigin94=a.hh.getWorldPosition(new T.Vector3());hatKind94=Math.floor(cycle/2)%3;if(hatKind94===2&&a.hh.children[1]?.visible){hatHair94=a.hh.children[1];hatHair94.visible=false;}}if(game16&&audio?.state==='running'&&windOrigin94&&Math.hypot(windOrigin94[0]-p.x,windOrigin94[1]-p.z)<14)soundBurst45(audio.currentTime+.006,350,.65,.023*amb62.value*(voicePriority59(t)?.25:1));}
 const age=(t-windStart94)/1000,active=gust>.02&&!!windOrigin94&&age<6.7&&game16&&!orbit;for(const [i,m] of windDebris94.entries()){const u=age*.64+i*.37,x=windOrigin94?windOrigin94[0]-2+i*.35+u:0,z=windOrigin94?windOrigin94[1]+Math.sin(i*2.39+u)*.8:0;m.visible=active&&i<(isMobile?5:10)&&!collidesMap77(x,z)&&Math.hypot(x-p.x,z-p.z)<24;if(m.visible){m.position.set(x,.22+.38*Math.abs(Math.sin(u*2+i))*gust,z);m.rotation.set(1.0+u*2,i*.9+u,u*.7);}}
 for(const [i,o] of windDust94.entries()){o.visible=active&&wet<.25&&i<(isMobile?3:6)&&Math.hypot(windOrigin94[0]-p.x,windOrigin94[1]-p.z)<25;if(o.visible){o.position.set(windOrigin94[0]+age*.8+i*.48,.30+gust*.24,windOrigin94[1]+Math.sin(i+age)*.57);o.scale.setScalar(.9+gust*.55);o.material.opacity=.09*gust*(1-wet);}}
 flyingHat94.visible=active&&!!hatOrigin94&&age<3.3;cap94.visible=hatKind94===0;hat94.visible=hatKind94===1;wig94.visible=hatKind94===2;if(flyingHat94.visible){flyingHat94.position.set(hatOrigin94.x+age*.95,hatOrigin94.y+.45*Math.sin(age*Math.PI/3.3),hatOrigin94.z+.42*age);flyingHat94.rotation.set(age*1.7,age*.71,age*.90);}else if(hatHair94){hatHair94.visible=true;hatHair94=null;}
}
const hiddenStreetTags94=new Set([...locals92.map(q=>q.name),'Obdivovatelka orloje','Pozorovatelka orloje','Lovec kuliček','Správce výluky','Inspektor brněnského metra','Fanoušek šaliny','Cestující','U bistra','Host','Hostka','Návštěvník','Druhý host','Chodec','Obsluha KFC · parodie','Obsluha BURGER KING · parodie']);for(const q of tagSet20){if(hiddenStreetTags94.has(q.label)){q.range=0;q.sprite.visible=false;}}

/* Graphics test 95 — physically based surfaces. Geometry, controls and scripts unchanged. */
const gfx95={loaded:0,expected:0,materials:0,errors:[],profile:mobile72()?'mobile':'pc'};
const texcache95=new Map(),assets95=new Map(),load95=new T.TextureLoader();
const gfxBase95=new URL('./pbr95/',location.href).href;
function textureFor95(kind,channel,repeat){
 const a=assets95.get(kind+'-'+channel); if(!a)return null;
 const x=repeat?.x??1,y=repeat?.y??1,key=kind+'-'+channel+'-'+x+'-'+y;
 if(texcache95.has(key))return texcache95.get(key);
 const tex=a.clone();tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(x,y);
 tex.userData.pbrKind100=kind;tex.anisotropy=Math.min(gfx95.profile==='mobile'?4:12,R.capabilities.getMaxAnisotropy());
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.colorSpace=channel==='Diffuse'?T.SRGBColorSpace:T.NoColorSpace;tex.needsUpdate=true;texcache95.set(key,tex);return tex;
}
function applyPbr95(){
 const targets=new Map();
 function add(m,kind,neutral=.68){if(!m||!m.isMeshStandardMaterial||targets.has(m))return;targets.set(m,{kind,neutral,repeat:m.map?.repeat?.clone()??new T.Vector2(1,1)});}
 for(const [key,m] of retroMats94){const kind=key.split('|')[1];add(m,kind,kind==='plaster'?.27:kind==='wood'?.65:.82);}
 add(concrete44,'dirt',.74);add(stoneStep97,'paving',.65);add(stoneWall97,'plaster',.30);add(terrBrick101,'brick',.28);add(subWall98,'plaster',.55);add(subFloor98,'paving',.70);add(pubWall99,'plaster',.40);add(pubWood99,'wood',.66);
 const groups=[['asphalt',[0x585a59,0x70706a]],['paving',[0xb6aea0,0xb0a697,0xbeb3a4]],['brick',[0x7e543e]],['concrete',[0xa9a294,0x9a8b70,0xaaa79a,0x98948b,0x8e8d81]],['wood',[0x916745,0x8e704f,0xa88761,0xb48658,0x8c6447,0x80563c,0x9d7e5d,0x9f8460,0x523b2b,0x6a4834,0x574431,0x675342,0x796044,0x745144,0x815b41]]];
 for(const [kind,ids] of groups)for(const id of ids)if(mats[id]?.map)add(mats[id],kind,.74);
 for(const [m,a] of targets){const col=textureFor95(a.kind,'Diffuse',a.repeat);if(!col)continue;
 m.map=col;m.color.lerp(new T.Color(0xffffff),a.neutral);m.bumpMap=null;
 const nm=textureFor95(a.kind,'nor_gl',a.repeat);if(nm){m.normalMap=nm;const amp=a.kind==='brick'||a.kind==='paving'?.62:a.kind==='wood'?.48:.35;m.normalScale.set(amp,amp);}
 m.roughness=a.kind==='asphalt'?.91:a.kind==='wood'?.78:.87;m.needsUpdate=true;gfx95.materials++;
 }
 stabilizeGround100();R.shadowMap.needsUpdate=true;
}
window.fbbGraphics95=gfx95;
function loadPbr95(){
 const kinds=['asphalt','paving','brick','plaster','wood','concrete','dirt'];
 const low=gfx95.profile==='mobile',size=low?'512':'1024';
 const jobs=[];for(const kind of kinds)for(const channel of low?['Diffuse']:['Diffuse','nor_gl']){
 gfx95.expected++;jobs.push(new Promise(resolve=>{load95.load(gfxBase95+kind+'-'+channel+'-'+size+'.webp',tex=>{assets95.set(kind+'-'+channel,tex);gfx95.loaded++;resolve();},undefined,()=>{gfx95.errors.push(kind+'-'+channel);resolve();});}));}
 Promise.all(jobs).then(applyPbr95).catch(e=>gfx95.errors.push(String(e)));
}
if(window.requestIdleCallback)requestIdleCallback(loadPbr95,{timeout:1500});else setTimeout(loadPbr95,200);


/* Calm city layout 96 */
const tunnelRemoved96=[rev92,busk92,escal92,tur92,binGuy92];
for(const a of tunnelRemoved96){a.r.visible=false;hidden87.add(a.r);}
for(let i=locals92.length-1;i>=0;i--)if(tunnelRemoved96.includes(locals92[i].a))locals92.splice(i,1);
for(let i=interaction21.length-1;i>=0;i--)if(tunnelRemoved96.includes(interaction21[i].actor))interaction21.splice(i,1);
const calmStation96=[...commutersCast77,...forecrowd80];
for(let i=0;i<calmStation96.length;i++)if(i%3===2){calmStation96[i].r.visible=false;hidden87.add(calmStation96[i].r);}
const calmStanding96=standing18.filter(a=>a?.r&&!namedActor87(a)&&!danceZone92(a.r.position.x,a.r.position.z));
for(let i=0;i<calmStanding96.length;i++)if(i%3===1){calmStanding96[i].r.visible=false;hidden87.add(calmStanding96[i].r);}
const calmSeats96=crowd.filter(a=>a.root.visible&&!danceZone92(a.root.position.x,a.root.position.z));
for(let i=0;i<calmSeats96.length;i++)if(i%4===2){calmSeats96[i].root.visible=false;hidden87.add(calmSeats96[i].root);}
indexSolids77();
const calmStyle96=document.createElement('style');calmStyle96.textContent='body.fbbCalm96 header,body.fbbCalm96 #who16,body.fbbCalm96 #retro94,body.fbbCalm96 #hint{display:none!important} body.fbbCalm96 footer{background:transparent!important;box-shadow:none!important;border:none!important}';document.head.append(calmStyle96);
let calmStart96=0;
function calmLabels96(){if(lockedSource55&&voiceDist94({owner55:lockedSource55})>9.5)talk21.hidden=true;
 const v=tagSet20.filter(a=>a.sprite.visible);v.sort((a,b)=>a.sprite.position.distanceToSquared(camera.position)-b.sprite.position.distanceToSquared(camera.position));
 for(let i=1;i<v.length;i++)v[i].sprite.visible=false;
 if(!talk21.hidden){for(const e of [rapText,event16,toast,gagBox])if(e)e.hidden=true;}
 if(!trafficHint92.hidden&&actionBox21.hidden)interactBox21.hidden=true;
}
function calmUi96(t){if(game16&&menu16.hidden&&!orbit){if(!calmStart96)calmStart96=t;document.body.classList.toggle('fbbCalm96',t-calmStart96>8000);}else{calmStart96=0;document.body.classList.remove('fbbCalm96');}}
window.fbbAudit96={tunnelRemoved:()=>tunnelRemoved96.every(a=>!a.r.visible),walk:(x,z)=>({solid:collidesMap77(x,z),walkable:world77.walkable(x,z),height:floorAt(x,z)}),crowds:()=>({station:calmStation96.filter(a=>a.r.visible).length,stationAll:calmStation96.length,standing:calmStanding96.filter(a=>a.r.visible).length,standingAll:calmStanding96.length,seats:calmSeats96.filter(a=>a.root.visible).length,seatsAll:calmSeats96.length}),labels:()=>tagSet20.filter(a=>a.sprite.visible).length,priest:()=>({shouts:priestShouts94,visible:priest94.r.visible,fire:priestFlame96.visible}),priestTick94,tramAudit:()=>{const out=[];for(const q of trams29){for(let u=-.67;u<=1.75;u+=.025){const [x,z]=path29(u,q.off);if(collidesMap77(x,z))out.push({off:q.off,u:+u.toFixed(3),x:+x.toFixed(2),z:+z.toFixed(2)});}}return out;},map:()=>({solids:solids.length,tagCount:tagSet20.length}),rideTest:()=>{const t=performance.now(),q=trams29[0];routeTram92((.36-q.delay)*36500,q);q.a.updateMatrixWorld(true);const d=q.a.localToWorld(new T.Vector3(2.5,0,2.38));camera.position.set(d.x,1.68,d.z);const entered=trafficInteract92(t);trafficTick92(t+100);const first=!third16&&!!ride92,inside=ride92?.q===q;const exit=trafficInteract92(t+120);return {entered,first,inside,exit,off:!ride92};}};


/* Blender-built shared historical facade geometry and image-based lighting (PC). */
const cityVisual96={facades:0,triangles:0,environment:0,errors:[]};
window.fbbAudit96.city=()=>({...cityVisual96});
const facadeMat96={
 plaster:new T.MeshStandardMaterial({color:0xbba88c,roughness:.88}),
 stone:new T.MeshStandardMaterial({color:0xd9d3c3,roughness:.84}),
 darkstone:new T.MeshStandardMaterial({color:0x79736a,roughness:.93}),
 roof:new T.MeshStandardMaterial({color:0x873f32,roughness:.82}),
 glass:new T.MeshStandardMaterial({color:0x375661,roughness:.19,metalness:.18,emissive:0xffbb78,emissiveIntensity:0}),
 frame:new T.MeshStandardMaterial({color:0x383029,roughness:.6}),
 wood:new T.MeshStandardMaterial({color:0x76513a,roughness:.79})
};
const facadeSlots96=[
 [-60,-98,0,0],[-50,-98,1,0],[-48,-111,2,0],[-29,-113,0,0],[-20,-113,1,0],
 [4,-98,2,0],[14,-98,0,0],[24,-98,1,0],
 [-107,-84,2,Math.PI/2],[-108,-72,0,Math.PI/2],[-108,-56,1,Math.PI/2],
 [-35,36,1,Math.PI],[-25,36,0,Math.PI],[-15,36,2,Math.PI],[5,51,1,Math.PI],[15,51,0,Math.PI],[25,36,2,Math.PI]
];
const backdropTrees96=[];
for(const [x,z] of [[-60,-91],[-24,-93],[11,-93],[-61,-48],[-35,33],[20,33]]){const g=new T.Group();g.position.set(x,0,z);panorama94.add(g);let trunk=new T.Mesh(new T.CylinderGeometry(.13,.21,2.1,7),facadeMat96.wood);trunk.position.y=1.05;g.add(trunk);const leaves=new T.Mesh(new T.IcosahedronGeometry(1.35,1),new T.MeshStandardMaterial({color:0x557247,roughness:.98}));leaves.position.y=2.7;g.add(leaves);backdropTrees96.push({g,leaves});}
const roadExtension96=new T.Group();roadExtension96.name='Track continues beyond playable map';scene.add(roadExtension96);
// The rail endpoints are aligned with the actual tram route; no walkable areas are added.
for(const [a,b] of [[-.78,uMin29],[uMax29,1.86]]){
 const ground=strip(path29(a,-3.9),path29(b,-3.9),16.0,.072,0x6a6b63);ground.material=retroMaterial94(mat(0x6a6b63),'asphalt',6);
 for(const d of [-10.5,-9.0,-6.6,-5.1,-2.7,-1.2,1.2,2.7]){if(a>=1.48&&d<=-9)continue;strip(path29(a,d),path29(b,d),.147,.116,0x424746);strip(path29(a,d),path29(b,d),.058,.123,0xe0d5c0);}
 for(let u=a;u<b;u+=.16){const p=path29(u,0);const pole=bx29(roadExtension96,p[0]+4.4,2.7,p[1],.13,5.4,.13,0x61625b);}
 for(const d of [-9.75,-5.85,-1.95,1.95]){const p=path29(a,d),q=path29(b,d);rod29(roadExtension96,[p[0],5.47,p[1]],[q[0],5.47,q[1]],.018,0x434745);}
}
const ibl96={day:null,night:null,targets:new Set(),last:-1};
function createEnv96(buffer){
 const a=new Float32Array(buffer);if(a.length!==256*128*4)throw Error('HDRI size mismatch');
 for(let i=0;i<a.length;i+=4){for(let j=0;j<3;j++)a[i+j]=Math.min(18,Math.max(0,a[i+j]));a[i+3]=1;}
 const tx=new T.DataTexture(a,256,128,T.RGBAFormat,T.FloatType);tx.colorSpace=T.LinearSRGBColorSpace;tx.mapping=T.EquirectangularReflectionMapping;tx.magFilter=T.LinearFilter;tx.minFilter=T.LinearFilter;tx.needsUpdate=true;
 const gen=new T.PMREMGenerator(R);const result=gen.fromEquirectangular(tx);tx.dispose();gen.dispose();return result;
}
async function loadCity96(){
 const dir=new URL('./brno96/',location.href).href;
 try{const response=await fetch(dir+'brno-facades.json');if(!response.ok)throw Error('facades '+response.status);const models=await response.json();const dummy=new T.Object3D();
 for(let i=0;i<models.length;i++){const slots=facadeSlots96.filter(q=>q[2]===i);for(const [k,vertices] of Object.entries(models[i])){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.computeVertexNormals();geo.computeBoundingSphere();const m=new T.InstancedMesh(geo,facadeMat96[k],slots.length);for(const [j,[x,z,id,rot]] of slots.entries()){dummy.position.set(x,0,z);dummy.rotation.set(0,rot,0);dummy.scale.set(1,1,1);dummy.updateMatrix();m.setMatrixAt(j,dummy.matrix);if(k==='plaster'){const c=new T.Color([0xd4c19b,0xc0ad9d,0xc2c4b0,0xd5b9ab][j%4]);m.setColorAt(j,c);}}m.instanceMatrix.needsUpdate=true;m.castShadow=false;m.receiveShadow=true;panorama94.add(m);cityVisual96.triangles+=vertices.length/9*slots.length;}cityVisual96.facades+=slots.length;}
 }catch(e){cityVisual96.errors.push(String(e));}
 if(mobile72())return;
 try{const blobs=await Promise.all(['day','night'].map(async n=>{const r=await fetch(dir+n+'.f32');if(!r.ok)throw Error('HDRI '+r.status);return r.arrayBuffer();}));ibl96.day=createEnv96(blobs[0]);ibl96.night=createEnv96(blobs[1]);for(const [,m] of retroMats94)ibl96.targets.add(m);ibl96.targets.add(concrete44);ibl96.targets.add(facadeMat96.glass);ibl96.targets.add(tramHead29);for(const m of Object.values(mats))if(m.metalness>.20)ibl96.targets.add(m);cityVisual96.environment=2; }catch(e){cityVisual96.errors.push(String(e));}
}
function cityLight96(t){
 if(t-ibl96.last<180)return;ibl96.last=t;
 const night=uniforms21.nightAmt.value,wet=T.MathUtils.clamp(wet17,0,1),dusk=1-Math.abs(2*night-1);
 facadeMat96.glass.emissiveIntensity=night*.64;facadeMat96.roof.roughness=.86-.32*wet;facadeMat96.stone.roughness=.88-.12*wet;
 for(const {leaves} of backdropTrees96){leaves.rotation.z=.055*Math.sin(t*.0017+leaves.parent.position.x)*(.35+weatherWind94);leaves.rotation.x=.025*Math.sin(t*.0012);}
 if(ibl96.day){const env=night>.5?ibl96.night.texture:ibl96.day.texture;for(const m of ibl96.targets){if(m.envMap!==env){m.envMap=env;m.needsUpdate=true;}m.envMapIntensity=(night>.5?.34:.53)*(1-.24*dusk)+.22*wet;}}
}
if(window.requestIdleCallback)requestIdleCallback(loadCity96,{timeout:2000});else setTimeout(loadCity96,200);


/* Walkable Denisovy sady / Petrov, Old Town Hall, LETMO. Compact game-scale reconstructions. */
const petrovWalk97=new T.Group();petrovWalk97.name='Denisovy sady a cesta na Petrov';scene.add(petrovWalk97);
const stairRuns97=[
 {x:-52.8,z0:-30.8,z1:-44,y0:0,y1:6.2,w:2.35},
 {x:-55.35,z0:-44.0,z1:-55.1,y0:6.2,y1:11.2,w:2.35},
 {x:-62.7,z0:-48.2,z1:-59.2,y0:11.2,y1:16.2,w:2.45},
 {x:-64.25,z0:-59.5,z1:-64.8,y0:16.2,y1:18.3,w:2.35}
];
const terrace97=[
 [-106,-54,-53.5,-36.5,6.2],[-105,-57,-60,-44,11.2],[-103.5,-64.5,-66,-52,16.2],
 [-99,-66,-72,-54,18.3]
];
const landing97=[[-55.5,-51.5,-45.3,-42.7,6.2],[-58.6,-53.8,-56.3,-53.8,11.2],[-66.7,-61.1,-60.5,-57.9,16.2],[-68,-63.05,-66.05,-63.45,18.3]];
const lowerPark97=[-53.9,-46.1,-38.8,-29.3,0];
const hallLane97=[-39.2,-30.8,-109.0,-84.2,0];
const levelRect97=(r,x,z)=>x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3];
function petrovLevel97(x,z){
 // Exact elevation of each continuous stair run. Treads are built at matching increments.
 for(const a of stairRuns97){if(Math.abs(x-a.x)<=a.w/2+.065&&z<=a.z0+.055&&z>=a.z1-.055){const u=T.MathUtils.clamp((a.z0-z)/(a.z0-a.z1),0,1);return T.MathUtils.lerp(a.y0,a.y1,u);}}
 for(const a of landing97)if(levelRect97(a,x,z))return a[4];
 for(let i=terrace97.length-1;i>=0;i--)if(levelRect97(terrace97[i],x,z))return terrace97[i][4];
 if(levelRect97(lowerPark97,x,z)||levelRect97(hallLane97,x,z))return 0;
 return -1;
}
const localBlock97=[];
function petrovBlocked97(x,z){
 const y=petrovLevel97(x,z);if(y<0)return false;
 if(y>=17.9){const dx=x-petrov29.position.x,dz=z-petrov29.position.z,c=Math.cos(petrov29.rotation.y),s=Math.sin(petrov29.rotation.y),lx=c*dx-s*dz,lz=s*dx+c*dz;if(Math.abs(lx)<12.65&&Math.abs(lz)<6.65)return true;}
 if(localBlock97.some(q=>Math.abs(q[4]-y)<.7&&x>q[0]-.21&&x<q[1]+.21&&z>q[2]-.21&&z<q[3]+.21))return true;
 return y<.6&&collidesMap77(x,z);
}
const stoneStep97=new T.MeshStandardMaterial({color:0xb6b0a0,roughness:.92,map:makeTex94('paving',3)});
const stoneWall97=new T.MeshStandardMaterial({color:0x9d8e76,roughness:.92,map:makeTex94('plaster',4)});
const grassPark97=new T.MeshStandardMaterial({color:0x738a55,roughness:1});
for(const o of city29.children)if(o.isGroup&&Math.abs(o.position.x+68)<.01&&Math.abs(o.position.z+69)<.01)o.visible=false;
petrovHill29.visible=false;for(const o of city29.children)if(o.isGroup&&((o.position.x===-99&&o.position.z===-65)||(o.position.x===-61&&o.position.z===-76)||(o.position.x===-107&&o.position.z===-49)))o.visible=false;
const terrBrick101=new T.MeshStandardMaterial({color:0x9d6754,roughness:.96,map:makeTex94('brick',3)});
const terrCuts101=[...terrace97,...landing97,...stairRuns97.map(a=>[a.x-a.w/2-.06,a.x+a.w/2+.06,a.z1,a.z0,-2])];
const terrXS101=[...new Set(terrCuts101.flatMap(r=>r.slice(0,2)))].sort((a,b)=>a-b),terrZS101=[...new Set(terrCuts101.flatMap(r=>r.slice(2,4)))].sort((a,b)=>a-b);
const terraceCells101=[];
for(let iz=1;iz<terrZS101.length;iz++){const z0=terrZS101[iz-1],z1=terrZS101[iz],z=(z0+z1)/2;let run=null;
 for(let ix=1;ix<terrXS101.length;ix++){const x0=terrXS101[ix-1],x1=terrXS101[ix],x=(x0+x1)/2;const cut=stairRuns97.some(a=>Math.abs(x-a.x)<a.w/2+.06&&z>a.z1&&z<a.z0);const land=landing97.find(r=>levelRect97(r,x,z));const y=cut?-1:land?land[4]:Math.max(-1,...terrace97.filter(r=>levelRect97(r,x,z)).map(r=>r[4]));const paved=!!land||y>=18.3;
 if(run&&run.y===y&&run.paved===paved)run.x1=x1;else{if(run&&run.y>0)terraceCells101.push(run);run={x0,x1,z0,z1,y,paved};} }if(run&&run.y>0)terraceCells101.push(run);}
for(const r of terraceCells101){const {x0,x1,z0,z1,y,paved}=r;bx29(petrovWalk97,(x0+x1)/2,(y-.18)/2-.02,(z0+z1)/2,x1-x0,y-.18,z1-z0,terrBrick101);bx29(petrovWalk97,(x0+x1)/2,y-.09,(z0+z1)/2,x1-x0,.18,z1-z0,paved?stoneStep97:grassPark97);}
// Parapets at the outer edge, leaving both stairs and level transitions clear.
const parapets101=[];for(const r of terrace97){const [x0,x1,z0,z1,y]=r;for(const [a,b] of [[[x0,z0],[x1,z0]],[[x0,z1],[x1,z1]],[[x0,z0],[x0,z1]],[[x1,z0],[x1,z1]]]){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.5);for(let i=0;i<n;i++){const u=(i+.5)/n,x=T.MathUtils.lerp(a[0],b[0],u),z=T.MathUtils.lerp(a[1],b[1],u),dx=b[0]-a[0],dz=b[1]-a[1],horiz=Math.abs(dx)>0;const side=horiz?(z===z0?-1:1):(x===x0?-1:1);const xx=x+(horiz?0:side*.30),zz=z+(horiz?side*.30:0);if(petrovLevel97(x,z)!==y||petrovLevel97(xx,zz)>=y-.3||stairRuns97.some(q=>Math.abs(x-q.x)<q.w/2+1.6&&z>=q.z1-1.6&&z<=q.z0+1.6)||landing97.some(q=>x>q[0]-.65&&x<q[1]+.65&&z>q[2]-.65&&z<q[3]+.65))continue;const w=horiz?Math.abs(dx)/n:.25,d=horiz?.25:Math.abs(dz)/n;bx29(petrovWalk97,x,y+.48,z,w,.96,d,terrBrick101);bx29(petrovWalk97,x,y+.99,z,w+.02,.08,d+.035,stoneWall97);localBlock97.push([x-w/2,x+w/2,z-d/2,z+d/2,y]);parapets101.push([x,y,z]);}}}
const steps97=[];for(const a of stairRuns97){
 const count=Math.ceil((a.y1-a.y0)/.145),dz=(a.z0-a.z1)/count;
 for(let i=0;i<count;i++){const y=a.y0+(i+1)*(a.y1-a.y0)/count;steps97.push([a.x,y-.09,a.z0-(i+.5)*dz,a.w,.18,dz+.015]);}
 for(const side of [-1,1]){const x=a.x+side*(a.w/2+.10);rod29(petrovWalk97,[x,a.y0+.80,a.z0],[x,a.y1+.80,a.z1],.035,0x535852);for(let z=a.z0;z>a.z1;z-=1.5){const y=T.MathUtils.lerp(a.y0,a.y1,(a.z0-z)/(a.z0-a.z1));rod29(petrovWalk97,[x,y,z],[x,y+.79,z],.035,0x535852);}}
}
const stepBatch97=new T.InstancedMesh(new T.BoxGeometry(1,1,1),stoneStep97,steps97.length),d97=new T.Object3D();steps97.forEach(([x,y,z,w,h,d],i)=>{d97.position.set(x,y,z);d97.scale.set(w,h,d);d97.updateMatrix();stepBatch97.setMatrixAt(i,d97.matrix);});stepBatch97.receiveShadow=true;stepBatch97.castShadow=true;petrovWalk97.add(stepBatch97);
function bench97(g,x,y,z,rot=0){
 const b=new T.Group();b.position.set(x,y,z);b.rotation.y=rot;g.add(b);for(let i=0;i<4;i++){plank(b,[1.70,.05,.1],[0,.46,-.17+i*.11],0x94714f);plank(b,[1.70,.08,.05],[0,.59+i*.085,-.23],0x94714f);}
 for(const d of [-1,1]){plank(b,[.08,.44,.47],[d*.70,.22,0],0x434944);plank(b,[.08,.47,.08],[d*.70,.64,-.22],0x434944);}
 const rx=rot?.31:.88,rz=rot?.88:.31;localBlock97.push([x-rx,x+rx,z-rz,z+rz,y]);return b;
}
const park97=new T.Group();park97.name='Klidný park pod terasou';scene.add(park97);
bx29(park97,-50,.025,-34.05,7.8,.05,9.5,grassPark97);
bx29(park97,-49.9,.062,-34.0,1.8,.07,9.4,stoneStep97);bx29(park97,-50.0,.068,-35.1,7.8,.08,1.8,stoneStep97);
for(const [x,z,r] of [[-47.4,-37.4,Math.PI/2],[-47.4,-31.2,Math.PI/2],[-51.05,-37.6,Math.PI/2],[-51.05,-31.3,Math.PI/2]])bench97(park97,x,.055,z,r);
for(const [x,z] of [[-47,-38.35],[-47,-29.75],[-51.45,-38.35]]){const bin=new T.Mesh(new T.CylinderGeometry(.19,.16,.60,10),mat(0x5b6255));bin.position.set(x,.31,z);park97.add(bin);localBlock97.push([x-.20,x+.20,z-.20,z+.20,0]);}
for(const [x,z] of [[-47.8,-34.35],[-50.9,-33.1],[-51.4,-29.8]]){const t=new T.Group();t.position.set(x,.06,z);park97.add(t);const trunk=new T.Mesh(new T.CylinderGeometry(.085,.15,2.1,8),mat(0x6a4e39));trunk.position.y=1.04;t.add(trunk);const top=new T.Mesh(new T.IcosahedronGeometry(.95,1),mat(0x67854c));top.position.y=2.35;t.add(top);localBlock97.push([x-.17,x+.17,z-.17,z+.17,0]);backdropTrees96.push({g:t,leaves:top});}
for(const [x,z,y] of [[-58.4,-39.8,6.2],[-62.5,-43.1,6.2],[-70.1,-46.2,11.2],[-68.2,-54,16.2],[-70.2,-70.2,18.3]])bench97(petrovWalk97,x,y,z,0);
for(const [x,z,y] of [[-56.5,-40.2,6.2],[-59.4,-39.7,6.2],[-68,-52.3,11.2],[-67,-61.2,16.2]]){bx29(petrovWalk97,x,y+.055,z,1.35,.11,.44,stoneWall97);for(let i=0;i<3;i++)ovalLocal(petrovWalk97,[.37,.38,.32],[x-.4+i*.40,y+.38,z],0x597847);}
const pathTop97=petrovWalk97;
// Detailed Gothic masonry, pointed tracery, ribs and cornices on the existing recognizable cathedral.
const gothic97=new T.Group();petrov29.add(gothic97);
const limestone97=new T.MeshStandardMaterial({color:0xc2b7a3,roughness:.93});
const patina97=new T.MeshStandardMaterial({color:0x606d62,roughness:.73,metalness:.1});
const darkWindow97=new T.MeshStandardMaterial({color:0x344246,roughness:.23,metalness:.12,emissive:0xd9a96f,emissiveIntensity:0});
function gothicWindow97(x,y,z,side,w=.9,h=3.0){
 const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(w/2,h*.65);shape.quadraticCurveTo(w*.50,h*.85,0,h);shape.quadraticCurveTo(-w*.50,h*.85,-w/2,h*.65);shape.closePath();
 const win=new T.Mesh(new T.ShapeGeometry(shape),darkWindow97);win.position.set(x,y,z);if(side<0)win.rotation.y=Math.PI;gothic97.add(win);
 rod29(gothic97,[x,y+.07,z+.036*side],[x,y+h*.70,z+.036*side],.047,0xbbaf97);
 rod29(gothic97,[x-w/2,y,z+.04*side],[x-w/2,y+h*.65,z+.04*side],.055,0xcac0ad);
 rod29(gothic97,[x+w/2,y,z+.04*side],[x+w/2,y+h*.65,z+.04*side],.055,0xcac0ad);
 const pts=[[-w/2,h*.65],[-w*.35,h*.85],[0,h],[w*.35,h*.85],[w/2,h*.65]];
 for(let i=1;i<pts.length;i++)rod29(gothic97,[x+pts[i-1][0],y+pts[i-1][1],z+.04*side],[x+pts[i][0],y+pts[i][1],z+.04*side],.056,0xcac0ad);
}
for(const side of [-1,1]){
 for(const x of [-10.3,-7.3,-4.3,-1.3,1.7,7.6,10.2]){gothicWindow97(x,4.76,side*4.55,side,.88,3.2);bx29(gothic97,x,4.53,side*4.59,1.35,.17,.24,limestone97);const d=x+.97;for(const [y,h,w] of [[1.45,2.1,.83],[3.1,1.25,.68],[5.3,3.2,.49]])bx29(gothic97,d,y,side*4.83,w,h,1.03,limestone97);const pin=new T.Mesh(new T.ConeGeometry(.38,1.32,4),limestone97);pin.position.set(d,8.3,side*4.83);gothic97.add(pin);}
 for(const x of [3.52,5.15])gothicWindow97(x,13.2,side*6.10,side,.64,2.75);
 for(const x of [2.77,5.94])bx29(gothic97,x,9.8,side*6.13,.14,15.2,.17,limestone97);
 for(let i=0;i<11;i++){const y=18.05+i*.88,r=1.88*(1-i/12);for(const d of [-1,1]){const a=new T.Mesh(new T.SphereGeometry(.055,5,4),patina97);a.position.set(4.35+d*r,y,side*4.37);gothic97.add(a);}}
 for(let x=-11.6;x<7.5;x+=1.38){rod29(gothic97,[x,11.01,side*4.55],[x,16.06,0],.035,0x525d55);}
}
const petrovDoor97=new T.Mesh(new T.BoxGeometry(.105,3.25,1.75),mat(0x40372c));petrovDoor97.position.set(11.78,1.72,0);gothic97.add(petrovDoor97);
// Old Town Hall passage, historical symbols; no additional shouting NPCs.
const oldHall97=new T.Group();oldHall97.name='Stará radnice – drak a kolo';scene.add(oldHall97);
const hX=-25.7,hZ=-90.4;const hallDX101=-9.3,hallDZ101=-12.6;
bx29(oldHall97,hX,.035,hZ,6.8,.07,9.2,stoneStep97);
for(const x of [hX-3.05,hX+3.05]){bx29(oldHall97,x,2.18,hZ,.40,4.36,8.6,0xc2b39b,true);localBlock97.push([x-.20,x+.20,hZ-4.3,hZ+4.3,0]);}
bx29(oldHall97,hX,5.56,hZ,6.5,2.4,8.6,0xc4b49d,true);
for(const z of [-86.1,-94.5]){for(const x of [hX-2.85,hX+2.85])bx29(oldHall97,x,1.83,z,.66,3.66,.48,limestone97,true);
 const pts=[];for(let i=0;i<=12;i++){const a=i*Math.PI/12;pts.push([hX+2.48*Math.cos(a),2.05+2.10*Math.sin(a),z]);}
 for(let i=1;i<pts.length;i++)rod29(oldHall97,pts[i-1],pts[i],.17,0xc8beac);
 for(const x of [hX-2.32,hX-1.16,hX,hX+1.16,hX+2.32]){const pin=new T.Mesh(new T.ConeGeometry(.16,1.2,6),limestone97);pin.position.set(x+(x===hX?.19:0),4.6,z+.20);if(x===hX)pin.rotation.z=-.22;oldHall97.add(pin);}
}
bx29(oldHall97,hX,9.8,-92.1,3.1,10.3,3.2,0xd7c5ad,true);bx29(oldHall97,hX,14.9,-92.1,3.35,.4,3.5,limestone97);
const townSpire97=new T.Mesh(new T.ConeGeometry(1.95,5.1,8),patina97);townSpire97.position.set(hX,17.55,-92.1);oldHall97.add(townSpire97);
const towerClock97=new T.Mesh(new T.CircleGeometry(.65,24),mat(0xe4ddc4));towerClock97.position.set(hX,12.8,-90.46);oldHall97.add(towerClock97);
oldHall97.add(board('STARÁ RADNICE',hX,4.90,-85.78,3.2,.37,'#53483c','#efe7ce'));
const dragon97=new T.Group();oldHall97.add(dragon97);dragon97.position.set(hX,3.12,-89.3);
ovalLocal(dragon97,[.35,.28,.96],[0,0,0],0x59604a);ovalLocal(dragon97,[.29,.21,.53],[0,.01,1.01],0x4e5844);ovalLocal(dragon97,[.25,.10,.46],[0,-.085,1.39],0x9a906b);
for(let i=0;i<8;i++){const a=new T.Mesh(new T.ConeGeometry(.13,.25,5),mat(0x73785c));a.position.set(0,.27,-.7+i*.23);dragon97.add(a);}
for(let i=0;i<8;i++){let a=ovalLocal(dragon97,[.23*(1-i/10),.17*(1-i/10),.22],[.06*Math.sin(i*.65),-.035,-.93-i*.31],0x536148);}
for(const d of [-1,1])for(const z of [-.54,.48]){limb(dragon97,[d*.21,.02,z],[d*.58,-.16,z+.13],.075,0x505b47);ovalLocal(dragon97,[.17,.085,.14],[d*.62,-.18,z+.19],0x7d7756);}
for(const d of [-1,1])ovalLocal(dragon97,[.036,.036,.043],[d*.20,.17,1.05],0x2a2923);
for(const z of [-.52,.62])rod29(oldHall97,[hX,3.40,-89.3+z],[hX,4.37,-89.3+z],.024,0x50534d);
const wheel97=new T.Group();oldHall97.add(wheel97);wheel97.position.set(hX-2.79,1.9,-91.8);wheel97.rotation.y=Math.PI/2;
const ring97=new T.Mesh(new T.TorusGeometry(.78,.075,8,24),mat(0x795b3c));wheel97.add(ring97);for(let i=0;i<12;i++){const a=i*Math.PI/6;rod29(wheel97,[0,0,0],[.75*Math.cos(a),.75*Math.sin(a),0],.042,0x896640);}ovalLocal(wheel97,[.13,.13,.10],[0,0,0],0x57432c);
oldHall97.position.set(hallDX101,0,hallDZ101);for(const q of localBlock97){if(q[4]===0&&q[2]===hZ-4.3){q[0]+=hallDX101;q[1]+=hallDX101;q[2]+=hallDZ101;q[3]+=hallDZ101;}}bx29(oldHall97,-35-hallDX101,.024,-92-hallDZ101,6.8,.048,16,stoneStep97);
// A compact modern LETMO facade, white irregular recessed "eyes" from the actual building's design.
const letmo97=new T.Group();letmo97.name='LETMO (herní studiový model)';scene.add(letmo97);letmo97.position.set(-1.0,0,-91.5);letmo97.rotation.y=Math.PI;
const letmoWhite97=new T.MeshStandardMaterial({color:0xe9e9e2,roughness:.6});
const letmoGlass97=new T.MeshStandardMaterial({color:0x38545f,roughness:.18,metalness:.18,emissive:0xffe6c6,emissiveIntensity:0});
bx29(letmo97,0,6.8,0,8.4,13.6,12.5,letmoWhite97,true);
bx29(letmo97,4.25,1.4,0,.12,2.8,12.3,letmoGlass97);
for(let i=0;i<5;i++){
 const y=3.35+i*2.02;for(let j=0;j<3;j++){const z=-3.52+j*3.48+(i%2?.28:-.24),w=1.30+(i+j)%3*.23,h=.68+(i*3+j)%4*.125;
 const shape=new T.Shape();shape.moveTo(-w,0);shape.quadraticCurveTo(-w*.55,h,w*.08,h*.80);shape.quadraticCurveTo(w*.72,h*.45,w,0);shape.quadraticCurveTo(w*.64,-h*.60,-w*.06,-h*.84);shape.quadraticCurveTo(-w*.75,-h*.60,-w,0);const ey=new T.Mesh(new T.ShapeGeometry(shape),letmoGlass97);ey.rotation.y=Math.PI/2;ey.position.set(4.231,y,z);letmo97.add(ey);
 }}
for(let i=0;i<6;i++)bx29(letmo97,4.27,2.40+i*2.02,0,.14,.09,12.3,0xd3d4cf);
letmo97.add(board('OMEGA',4.30,2.82,0,5.2,.72,'#285761','#ffffff',Math.PI/2));
solids.push([-5.2,3.2,-97.75,-85.25]);
ibl96.targets.add(letmoGlass97);ibl96.targets.add(darkWindow97);
function heritageLight97(){const n=uniforms21.nightAmt.value;darkWindow97.emissiveIntensity=.20*n;letmoGlass97.emissiveIntensity=.56*n;}
petrovRouteReady97=true;indexSolids77();
window.fbbAudit96.heritage=()=>({stairs:stairRuns97.map(a=>[a.x,a.z0,a.y0,a.z1,a.y1]),landings:landing97,park:park97.children.length,hall:oldHall97.children.length,letmo:letmo97.children.length,gothic:gothic97.children.length});
window.fbbAudit96.level97=(x,z)=>({height:petrovLevel97(x,z),blocked:petrovBlocked97(x,z)});


/* Station hall and two-way compact underground connector. */
const underpass98=new T.Group();underpass98.name='Myší díra – podzemní pasáž';scene.add(underpass98);
const tunnelRects98=[[109,138,-47.0,-43.0],[120,128,-49,-41],[122,126,-61,-43]];
const tunnelY98=-5.4;
function tunnelLevel98(x,z){return tunnelRects98.some(r=>levelRect97(r,x,z))?tunnelY98:null;}
const subObstacles98=[];
function tunnelBlocked98(x,z){return subObstacles98.some(q=>x>q[0]-.21&&x<q[1]+.21&&z>q[2]-.21&&z<q[3]+.21);}
const subWall98=new T.MeshStandardMaterial({color:0xb5b0a1,map:makeTex94('plaster',4),roughness:.92});
const subFloor98=new T.MeshStandardMaterial({color:0xb7b2a1,map:makeTex94('paving',4),roughness:.89});
const neon98=new T.MeshStandardMaterial({color:0xf9eed6,emissive:0xffe6bf,emissiveIntensity:1.55,roughness:.7});
for(const r of tunnelRects98){const [x0,x1,z0,z1]=r;bx29(underpass98,(x0+x1)/2,tunnelY98-.07,(z0+z1)/2,x1-x0,.14,z1-z0,subFloor98);bx29(underpass98,(x0+x1)/2,tunnelY98+3.45,(z0+z1)/2,x1-x0,.20,z1-z0,subWall98);}
function wall98(x,z,w,d){bx29(underpass98,x,tunnelY98+1.65,z,w,3.3,d,subWall98,true);subObstacles98.push([x-w/2,x+w/2,z-d/2,z+d/2]);}
for(const z of [-47.15,-42.85]){wall98(114.5,z,11,.24);wall98(133,z,10,.24);}
wall98(108.9,-45,.24,4.1);wall98(138.1,-45,.24,4.1);
wall98(124,-40.85,8.0,.24);wall98(119.85,-48,.24,2.1);wall98(119.85,-42,.24,2.1);wall98(128.15,-48,.24,2.1);wall98(128.15,-42,.24,2.1);
wall98(120.9,-49.15,2.0,.24);wall98(127.1,-49.15,2.0,.24);wall98(121.85,-55,.24,12);wall98(126.15,-55,.24,12);wall98(124,-61.15,4.1,.24);
for(const [x,z,r] of [[112,-45,0],[117,-45,0],[124,-45,0],[131,-45,0],[136,-45,0],[124,-53,Math.PI/2],[124,-58,Math.PI/2]]){const lamp=bx29(underpass98,x,tunnelY98+3.30,z,1.3,.07,.29,neon98);lamp.rotation.y=r;}
const tunnelLights98=[];for(const [x,z] of [[115,-45],[124,-45],[133,-45],[124,-56]]){const l=new T.PointLight(0xffe2b9,9,10,2);l.position.set(x,tunnelY98+2.71,z);underpass98.add(l);tunnelLights98.push(l);}
for(const [x,z,w,ang,label] of [[109.10,-45,3.15,Math.PI/2,'↑ HLAVNÍ HALA'],[137.90,-45,3.10,-Math.PI/2,'↑ 5. NÁSTUPIŠTĚ / PANTOGRAFF'],[124,-60.95,3.10,0,'↑ MYŠÍ DÍRA / NÁDRAŽNÍ']])board(label,x,tunnelY98+2.76,z,w,.36,'#28516c','#fff4dc',ang);
for(const x of [112,116,132,136]){rod29(underpass98,[x,tunnelY98+2.9,-46.95],[x+2.5,tunnelY98+2.9,-46.95],.055,0x737773);}
const clothes98=new T.Group();clothes98.position.set(121.15,tunnelY98,-41.90);underpass98.add(clothes98);
plank(clothes98,[2.1,.85,.58],[0,.43,0],0x72583d);plank(clothes98,[2.25,.12,.65],[0,.91,0],0xc3aa7f);
rod29(clothes98,[-.95,0,-.55],[-.95,2.12,-.55],.045,0x565c59);rod29(clothes98,[.95,0,-.55],[.95,2.12,-.55],.045,0x565c59);rod29(clothes98,[-.95,2.12,-.55],[.95,2.12,-.55],.045,0x565c59);
for(let i=0;i<7;i++){const x=-.82+i*.27;plank(clothes98,[.24,.57,.055],[x,1.68,-.55],[0x963735,0x426479,0x414446,0xc0ad76,0x4e7959,0x6a496d,0xc1bcb4][i]);}
board('SECOND HAND',121.15,tunnelY98+2.65,-41.32,2.55,.40,'#6d4b37','#fff0d0',Math.PI);
subObstacles98.push([120.0,122.25,-42.26,-41.50]);
const subs98=[
 {a:person(121.55,-41.38,tunnelY98,3,'street',Math.PI),name:'Stánkař',line:'Mám nové rifle, kemo. Flek je v ceně!',last:-1e9},
 {a:person(127.0,-46.37,tunnelY98,5,'street',-Math.PI/2),name:'Pouliční muzikant',line:'Za dvacku zahraju, za padesát přestanu!',last:-1e9},
 {a:person(115.0,-46.25,tunnelY98,1,'street',0),name:'Pán v podchodu',line:'Kemo, drobáky? Aspoň na škopek.',last:-1e9},
 {a:person(125.1,-54.4,tunnelY98,4,'street',Math.PI),name:'Podezřelý týpek',line:'Ty vole, čí je tahle peněženka? Já nic!',last:-1e9}
];
for(const [i,q] of subs98.entries()){q.a.r.name=q.name;tint51(q.a,[0x27745b,0x975e43,0x6a6b60,0x434a60][i],0xc2aa93,0x4a4b4b);}
plank(subs98[1].a.b,[.25,.43,.09],[0,.24,.14],0x8e623d);const hat98=new T.Mesh(new T.CylinderGeometry(.19,.13,.10,12),mat(0x413b32));hat98.position.set(126.3,tunnelY98+.06,-46.18);underpass98.add(hat98);
for(let i=0;i<5;i++)ovalLocal(underpass98,[.038,.009,.038],[126.3+(i%3-.8)*.055,tunnelY98+.12,-46.18+(i-2)*.034],0xc5ac5c);
const gate98=[];
function safeSurfaceGate98(candidates){return candidates.find(([x,z])=>!collidesMap77(x,z)&&!visitorAnchors92().some(o=>Math.abs(o.position.y)<1&&Math.hypot(x-o.position.x,z-o.position.z)<1.50))||candidates[0];}
const pantoGate98=safeSurfaceGate98([[23.9,-36.0],[22.5,-35.7],[26.9,-36.3],[24.6,-34.9]]);
const bistroGate98=safeSurfaceGate98([[-10.9,-66.8],[-11.3,-65.7],[-9.8,-66],[-10.5,-64.7]]);
function entrance98(x,z,rot,label){const g=new T.Group();scene.add(g);g.position.set(x,0,z);g.rotation.y=rot;for(const s of [-1,1]){plank(g,[.15,.85,1.55],[s*.86,.42,0],0x9b998d);rod29(g,[s*.86,.85,-.68],[s*.86,1.10,.66],.032,0x5e625c);}
 for(let i=0;i<5;i++)plank(g,[1.52,.04,.22],[0,.035,.68-i*.22],0x8f8d84);
 const post=board(label,0,1.33,-.80,1.92,.34,'#315976','#fff8dc',0);g.add(post);post.position.set(0,1.33,-.80);return g;}
entrance98(15.1,-65,Math.PI/2,'PODCHOD');entrance98(...pantoGate98,0,'PODCHOD');entrance98(...bistroGate98,0,'MYŠÍ DÍRA');
const exits98=[
 {id:'hall',surface:[15.1,-65],sub:[110.0,-45],safeSub:[112.85,-45],safeSurface:[12.65,-65],yawSub:-Math.PI/2,yawSurface:Math.PI/2},
 {id:'panto',surface:pantoGate98,sub:[137.0,-45],safeSub:[134.25,-45],safeSurface:[pantoGate98[0],pantoGate98[1]+2.0],yawSub:Math.PI/2,yawSurface:Math.PI},
 {id:'bistro',surface:bistroGate98,sub:[124,-60],safeSub:[124,-57.25],safeSurface:[bistroGate98[0],bistroGate98[1]+2.0],yawSub:Math.PI,yawSurface:Math.PI}
];
let gateUntil98=0,tunnelSpeech98=-1e9,buskerAt98=-1e9,portalCount98=0;
const fade98=document.createElement('div');Object.assign(fade98.style,{position:'fixed',inset:'0',pointerEvents:'none',background:'#141414',opacity:0,zIndex:12,transition:'opacity 160ms ease'});document.body.appendChild(fade98);
function portal98(e,toSub,t,visible=true){const dst=toSub?e.safeSub:e.safeSurface;gateUntil98=t+1800;portalCount98++;interruptManual94(null,t);resetDrive46();keys.clear();jumpAt21=-1;jumpRequest81=false;camera.position.set(dst[0],floorAt(dst[0],dst[1])+1.68,dst[1]);yaw=toSub?e.yawSub:e.yawSurface;pitch=0;cameraView();syncAvatar16(t);if(visible){fade98.style.opacity='.76';setTimeout(()=>{fade98.style.opacity='0'},180);}return true;}
function undergroundTick98(t,play=true){
 if(!game16||orbit||!menu16.hidden||trafficLock92())return;const p=camera.position,inside=tunnelLevel98(p.x,p.z)!==null;
 for(const l of tunnelLights98)l.visible=inside&&(!mobile72()||tier72>0);
 if(!inside){underpass98.visible=false;}else underpass98.visible=true;
 for(const q of subs98)q.a.r.visible=inside;
 if(t>gateUntil98&&!act21){for(const e of exits98){const g=inside?e.sub:e.surface;if(Math.hypot(p.x-g[0],p.z-g[1])<.88){portal98(e,!inside,t,play);return;}}}
 if(!inside)return;
 if(t-tunnelSpeech98>11000&&!busyV70(t)){const q=subs98.filter(a=>t-a.last>45000&&Math.hypot(a.a.r.position.x-p.x,a.a.r.position.z-p.z)<1.75).sort((a,b)=>a.a.r.position.distanceToSquared(p)-b.a.r.position.distanceToSquared(p))[0];if(q){q.last=t;tunnelSpeech98=t;scoped55(q.a.r,()=>sayNew92(q.name,q.line,t,3.6,play,.98,.98));}}
 const b=subs98[1].a;const db=Math.hypot(p.x-b.r.position.x,p.z-b.r.position.z);if(db<6&&play&&audio?.state==='running'&&!busyV70(t)&&t-buskerAt98>6200){buskerAt98=t;b.arms[0].rotation.x=-.8;for(const [i,f] of [233,311,277,349,261].entries())try{trafficTone85(f,.018*amb62.value/(1+(db/3)**2),.12,trafficPan85(b.r),'triangle',f,i*.18);}catch{}}
 b.arms[1].rotation.x=-.75+.22*Math.sin(t*.012);
}
subwayReady98=true;indexSolids77();
window.fbbAudit96.subway=()=>({exits:exits98.map(e=>({id:e.id,surface:e.surface,sub:e.sub,safeSub:e.safeSub,safeSurface:e.safeSurface})),npc:subs98.length,portals:portalCount98,inside:tunnelLevel98(camera.position.x,camera.position.z)!==null});
window.fbbAudit96.portalTest98=()=>{let t=performance.now()+2000;const checks=[];for(const e of exits98){portal98(e,true,t,false);let inside=tunnelLevel98(camera.position.x,camera.position.z)!==null,subWalk=canWalk(camera.position.x,camera.position.z);portal98(e,false,t+2000,false);let outside=tunnelLevel98(camera.position.x,camera.position.z)===null,surfaceWalk=canWalk(camera.position.x,camera.position.z);checks.push({id:e.id,inside,subWalk,outside,surfaceWalk});t+=4000;}return checks;};


/* CHICAGO 30 – low historic roadside pavilion, rebuilt from reference photos. */
const chicago99=new T.Group();chicago99.name='CHICAGO 30 – historická vzpomínka';scene.add(chicago99);
const pub99={x:4,z:31.9,w:15,d:6.0,front:28.9,back:34.9};
function pubArea99(x,z){return x>-4.3&&x<12.3&&z>27.0&&z<35.5;}
const pubWall99=new T.MeshStandardMaterial({color:0xc9c6ae,roughness:.92,map:makeTex94('plaster',2)});
const pubWood99=new T.MeshStandardMaterial({color:0x9a7951,roughness:.88,map:makeTex94('wood',2)});
const pubGlass99=new T.MeshStandardMaterial({color:0x8e866e,transparent:true,opacity:.32,roughness:.18,metalness:.15,depthWrite:false,side:T.DoubleSide});
const curtain99=new T.MeshStandardMaterial({color:0xe9d5a5,roughness:.97,side:T.DoubleSide});
function pubBox99(x,y,z,w,h,d,m,solid=false){let a=bx29(chicago99,x,y,z,w,h,d,m,true);if(solid)solids.push([x-w/2,x+w/2,z-d/2,z+d/2]);return a;}
pubBox99(4,.025,31.9,15.2,.09,6.2,0xa9a294);
pubBox99(-3.48,1.35,31.9,.18,2.7,6.0,pubWall99,true);pubBox99(11.48,1.35,31.9,.18,2.7,6.0,pubWall99,true);pubBox99(4,1.35,34.9,15,.20+2.5,.20,pubWall99,true);
pubBox99(4,2.77,31.9,15.34,.18,6.32,0x645e52);
for(let x=-3.48;x<11.5;x+=.29)pubBox99(x,2.89,31.9,.065,.09,6.28,0x8d938d);
pubBox99(-1.22,1.35,28.90,4.52,2.7,.18,pubWall99,true);
for(const [i,x] of [1.50,2.40,5.25,6.16,7.07,7.98,8.89,9.80,10.72].entries()){
 pubBox99(x,.44,28.90,.89,.88,.15,pubWood99,true);pubBox99(x,1.78,28.90,.88,1.8,.055,pubGlass99);
 pubBox99(x-.449,1.40,28.84,.045,2.73,.075,0xb7b6ac);pubBox99(x,1.0,28.83,.91,.055,.10,0xb7b6ac);
 for(const d of [-1,1]){const v=[x+d*.43,2.65,29.03,x+d*.08,2.65,29.03,x+d*.19,1.53,29.04,x+d*.43,1.25,29.03];const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();chicago99.add(new T.Mesh(g,curtain99));}
}
pubBox99(3.0,1.35,28.90,.20,2.7,.17,0xb2b0a7,true);pubBox99(4.78,1.35,28.90,.20,2.7,.17,0xb2b0a7,true);pubBox99(3.89,2.62,28.90,1.75,.16,.17,0xb2b0a7);
board('CHICAGO 30',8.9,3.10,28.71,4.75,.61,'#48624c','#f5e4ce',Math.PI);
board('PIVO • CHICAGO',6.5,1.87,28.83,.83,.66,'#b27436','#f1e2bc',Math.PI);
board('REBEL',9.8,1.91,28.83,.82,.59,'#5d4031','#e9d7b4',Math.PI);
for(let i=0;i<13;i++){const x=-2.9+(i%4)*.69,y=.75+Math.floor(i/4)*.45;board(['KONCERT','BRNO','PIVO','ŽIVÁ HUDBA'][i%4],x,y,28.78,.57,.38,['#b86c40','#516a78','#b8994b','#876c82'][i%4],'#f4e5cf',Math.PI);}
pubBox99(1.0,.62,33.92,4.3,1.15,.62,pubWood99,true);pubBox99(1.0,1.23,33.92,4.45,.12,.76,0xb3a47d);
for(let i=0;i<9;i++)pubBox99(-.91+i*.45,1.65,34.72,.14,.42,.13,i%3?0x605e3b:0x746347);
for(const [x,z] of [[-.8,30.7],[8.8,30.8],[8.8,33.15]]){
 pubBox99(x,.68,z,1.55,.09,1.05,0x7b653f,true);for(const d of [-1,1]){pubBox99(x+d*.64,.30,z,.08,.60,.08,0x66513b);bench97(chicago99,x,.02,z+d*.85,d>0?Math.PI:0);}
 for(let k=0;k<2;k++){const a=new T.Mesh(new T.CylinderGeometry(.062,.052,.15,9),new T.MeshStandardMaterial({color:0xa76929,roughness:.24,metalness:.03}));a.position.set(x-.26+k*.5,.805,z+.07);chicago99.add(a);}
}
for(const [x,z] of [[-.8,30.7],[8.8,30.8],[8.8,33.15]]){const lamp=bx29(chicago99,x,2.61,z,.51,.055,.22,neon98);}
const pubLights99=[];for(const x of [0,8.8]){const l=new T.PointLight(0xffcf82,6.5,9,2);l.position.set(x,2.35,32);chicago99.add(l);pubLights99.push(l);}
const pubHost99=person(1.0,34.34,.04,4,'bar',Math.PI);pubHost99.r.name='Výčepní Chicago';tint51(pubHost99,0x57524a,0xc0a284,0x484742);const pubGuests99=[];
for(const [i,[x,z,r]] of [[-1.0,31.56,Math.PI],[8.6,31.65,Math.PI],[8.7,29.96,0]].entries()){const a=person(x,z,.04,i+2,'street',r);seatCast77(a,.47);pubGuests99.push(a);}
let pubSpoke99=-1e9;
function chicagoTick99(t){const p=camera.position,inPub=pubArea99(p.x,p.z)&&p.z>29.0&&p.z<34.9;for(const [i,l] of pubLights99.entries())l.visible=Math.hypot(p.x-4,p.z-31.9)<16&&(!mobile72()||i===0);for(const a of pubGuests99){a.hh.rotation.y=.13*Math.sin(t*.0015+a.r.position.x);a.arms[1].rotation.x=-.30+.24*Math.sin(t*.0013);}
 if(game16&&!orbit&&menu16.hidden&&inPub&&Math.hypot(p.x-pubHost99.r.position.x,p.z-pubHost99.r.position.z)<2.6&&t-pubSpoke99>45000&&!busyV70(t)){pubSpoke99=t;scoped55(pubHost99.r,()=>sayNew92('Výčepní Chicago','Nazdar, kemo! Vítej ve starým Chicagu.',t,3.3,true,.98,.98));}
}
// Historical roadside industrial backdrop, leaving pavement and entrance unobstructed.
const amerika99=new T.Group();amerika99.name='Malá Amerika – průmyslová kulisa';scene.add(amerika99);
const brick99=retroMaterial94(mat(0x9c5e40),'brick',5);
bx29(amerika99,4,4.05,41.4,19.5,8.1,7.1,brick99);
for(let x=-4;x<13;x+=2.25){for(const y of [2.35,5.55]){const shape=new T.Shape();shape.moveTo(-.62,0);shape.lineTo(.62,0);shape.lineTo(.62,.85);shape.absarc(0,.85,.62,0,Math.PI,false);shape.closePath();const m=new T.Mesh(new T.ShapeGeometry(shape),darkWindow97);m.position.set(x,y-1.10,37.83);m.rotation.y=Math.PI;amerika99.add(m);}bx29(amerika99,x+.9,4.0,37.72,.25,7.75,.25,0xc2a68a);}
bx29(amerika99,4,8.22,41.4,19.8,.28,7.4,0xb59a7a);pitchRoof29(amerika99,4,8.3,41.4,19.8,7.4,2.05,0x635c50);
for(const q of localBlock97)if(q[0]>-4&&q[1]<12&&q[2]>29&&q[3]<35)solids.push(q.slice(0,4));
pubReady99=true;indexSolids77();
// Environmental finishes: local reflections, cracks, drains, simple webs and street furniture.
for(const [i,[x,z,w,h,y]] of [[-49.35,-34.2,.67,.31,.12],[3.3,27.2,.70,.28,.11],[-34.8,-73,.64,.26,.12],[-4.4,2.7,.65,.29,.11]].entries()){
 if(collidesMap77(x,z))continue;const q=new T.Shape();for(let j=0;j<20;j++){const u=j/20*Math.PI*2,k=1+.13*Math.sin(j*1.73+i);const a=Math.cos(u)*w*k,b=Math.sin(u)*h*k;if(j)q.lineTo(a,b);else q.moveTo(a,b);}q.closePath();
 const m=new T.Mesh(new T.ShapeGeometry(q),new T.MeshStandardMaterial({color:0x71858c,roughness:.08,metalness:.44,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.visible=false;scene.add(m);const glint=new T.Mesh(new T.PlaneGeometry(w,.025),new T.MeshBasicMaterial({color:0xc2d6e0,transparent:true,opacity:0,depthWrite:false}));m.add(glint);weatherPuddles94.push({m,glint});ibl96.targets.add(m.material);
}
const cracks99=[];for(const [x,z,y] of [[-20.4,9.5,.208],[-35.5,-77.3,.092],[-11.3,-63.9,.204],[3.5,27.4,.105],[-48.9,-34.5,.11]]){for(let i=0;i<7;i++){const a=i*.23;cracks99.push(x+a,y,z+.09*Math.sin(i*1.4),x+a+.24,y,z+.09*Math.sin((i+1)*1.4));if(i%2===0)cracks99.push(x+a,y,z,x+a+.09,y,z+.18);}}
const crackGeo99=new T.BufferGeometry();crackGeo99.setAttribute('position',new T.Float32BufferAttribute(cracks99,3));scene.add(new T.LineSegments(crackGeo99,new T.LineBasicMaterial({color:0x4c4940,transparent:true,opacity:.44})));
for(const [x,z,y] of [[-22.0,16.3,.118],[8.3,19.5,.118],[-35.1,-74.7,.11],[3.6,27.4,.115]]){const m=new T.Mesh(new T.CylinderGeometry(.31,.31,.016,24),new T.MeshStandardMaterial({color:0x505656,metalness:.3,roughness:.68}));m.position.set(x,y,z);scene.add(m);for(let i=0;i<5;i++){const q=new T.Mesh(new T.BoxGeometry(.37,.005,.012),mat(0x29302d));q.position.set(x,y+.011,z-.15+i*.073);scene.add(q);}}
for(const [x,z] of [[-46.5,-38.5],[-46.5,-29.6],[-4.0,27.3],[11.8,27.3]]){const a=new T.Mesh(new T.CylinderGeometry(.09,.13,.61,9),mat(0x666762));a.position.set(x,.31,z);scene.add(a);ovalLocal(scene,[.11,.07,.11],[x,.63,z],0x98998d);}
function cobweb99(x,y,z){const v=[];for(let i=0;i<=6;i++){const a=i*Math.PI/12;v.push(x,y,z,x+Math.cos(a)*.52,y-Math.sin(a)*.52,z);}for(let n=1;n<4;n++){const r=n*.15;for(let i=0;i<6;i++){let a=i*Math.PI/12,b=a+Math.PI/12;v.push(x+Math.cos(a)*r,y-Math.sin(a)*r,z,x+Math.cos(b)*r,y-Math.sin(b)*r,z);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));scene.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0xbdb9ad,transparent:true,opacity:.30})));}
cobweb99(-3.31,2.64,34.72);cobweb99(-28.5,4.16,-91.5);cobweb99(121.99,tunnelY98+3.26,-49.0);
const signal99=new T.Group();signal99.position.set(-29.9,.14,10.8);scene.add(signal99);plank(signal99,[.075,2.65,.075],[0,1.325,0],0x656964);plank(signal99,[.26,.78,.26],[0,2.45,.10],0x303636);
const sigColors99=[0xcc2732,0xd7ac39,0x39c56c];const sigLights99=sigColors99.map((c,i)=>{const m=new T.Mesh(new T.SphereGeometry(.084,9,6),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0,roughness:.34}));m.position.set(0,2.70-i*.24,.25);signal99.add(m);return m;});
board('PŘECHOD',-30.5,2.1,10.75,.7,.42,'#305a85','#ffffff',0);
function signalHold99(main,p,dir,t){const phase=(t/1000)%29;if(!main||phase<3||phase>15)return false;const front=dir*(-29-p[0]);return front>1.8&&front<5.4;}
const leafGeo99=new T.PlaneGeometry(.12,.068),leafMat99=new T.MeshStandardMaterial({color:0xb08744,side:T.DoubleSide,roughness:1});const leaves99=new T.InstancedMesh(leafGeo99,leafMat99,16);leaves99.frustumCulled=false;scene.add(leaves99);leaves99.visible=false;const leafD99=new T.Object3D();
const rolling99=new T.Mesh(new T.CylinderGeometry(.07,.052,.16,9),mat(0xb28972));rolling99.visible=false;scene.add(rolling99);
let windyAt99=-1e9,lastHair99=0,lastAir99=-1e9;
function environmental99(t){
 const phase=(t/1000)%29,red=phase>=3&&phase<=15,yellow=phase>1.8&&phase<3||phase>15&&phase<16.2;for(let i=0;i<3;i++)sigLights99[i].material.emissiveIntensity=(i===0?red:i===1?yellow:!red&&!yellow)?1.8:.06;
 const wind=weatherWind94,p=camera.position,near=backdropTrees96.find(q=>q.g.position.distanceTo(p)<18);leaves99.visible=game16&&!orbit&&!!near&&wind>.10;
 if(leaves99.visible){const n=mobile72()?6:16;for(let i=0;i<16;i++){const a=(t*.00042+i*.108)%1,w=i*2.39;leafD99.position.set(near.g.position.x+Math.cos(w)*1.25+a*3.0*wind,near.g.position.y+2.55-a*2.4,near.g.position.z+Math.sin(w)*1.10+.26*Math.sin(t*.003+w));leafD99.rotation.set(t*.003+i,t*.002+i,w);leafD99.scale.setScalar(i<n?1:0);leafD99.updateMatrix();leaves99.setMatrixAt(i,leafD99.matrix);}leaves99.instanceMatrix.needsUpdate=true;}
 if(game16&&!orbit&&wind>.3&&p.z>8&&p.z<28){rolling99.visible=true;const u=(t/1000)%12;rolling99.position.set(-18+u*2.5,.18,23.5+.45*Math.sin(u*.8));rolling99.rotation.set(Math.PI/2,0,-u*5);}else rolling99.visible=false;
 if(t-lastHair99>65){lastHair99=t;longHair31.rotation.z=.045*wind*Math.sin(t*.006);longHair31.rotation.x=.06*wind*Math.cos(t*.005);}
 if(game16&&!orbit&&wind>.2&&audio?.state==='running'&&!busyV70(t)&&t-lastAir99>1000){lastAir99=t;try{soundBurst45(audio.currentTime+.01,180+wind*120,.45,.013*wind*amb62.value);}catch{}}
}
window.fbbAudit96.chicago=()=>({area:pubArea99(3.9,31.5),entrance:!collidesMap77(3.9,28.9),fixtures:chicago99.children.length});


const pubRegulars99=[];
for(const [i,[x,z,r]] of [[-2.0,27.8,.40],[-.20,27.6,-.18],[9.7,27.75,Math.PI*.78]].entries()){
 const a=person(x,z,.04,i+4,'street',r);a.r.name='Štamgast Chicago';tint51(a,[0x777368,0x405a62,0x766050][i],0xb8a084,0x4e4e47);a.hh.children[1].material=mat(i%2?0xa9a9a0:0xc2c0b4);beardCast77(a,0xa9a99d);if(i===2)capCast77(a,0x6a655b);a.r.scale.setScalar(.91+i*.024);
 const cane=new T.Group();a.r.add(cane);rod29(cane,[-.31,.04,.12],[-.30,.88,.12],.028,0x6f553c);rod29(cane,[-.30,.88,.12],[-.17,.88,.12],.028,0x6f553c);
 const beer=new T.Group();a.arms[1].add(beer);beer.position.set(.03,-.28,.17);const mug=new T.Mesh(new T.CylinderGeometry(.076,.070,.18,12),new T.MeshStandardMaterial({color:0xb47732,roughness:.27,metalness:.02}));mug.position.y=.065;beer.add(mug);const foam=new T.Mesh(new T.CylinderGeometry(.076,.076,.027,12),mat(0xe4d8b7));foam.position.y=.167;beer.add(foam);const ring=new T.Mesh(new T.TorusGeometry(.065,.012,6,12),mat(0xa6a196));ring.position.set(.092,.066,0);beer.add(ring);
 smokes84.push(smokeActor84(a,false,5));pubRegulars99.push({a,i,last:-1e9,line:['Tož, kemo, staré Chicago ještě stojí!','Dneska si dám jedno. Jedno od každýho druhu.','Na Dráze je rámus, tady je pohoda.'][i]});
}
let regularSpoke99=-1e9;
function regularTick99(t){const p=camera.position;if(!game16||orbit||!menu16.hidden||Math.hypot(p.x-4,p.z-28)>12)return;for(const {a,i} of pubRegulars99){a.hh.rotation.y=.10*Math.sin(t*.0018+i);a.arms[1].rotation.x=-.30-.26*Math.max(0,Math.sin(t*.0011+i));}if(t-regularSpoke99<15000||busyV70(t))return;const q=pubRegulars99.filter(q=>t-q.last>50000&&Math.hypot(q.a.r.position.x-p.x,q.a.r.position.z-p.z)<1.9).sort((a,b)=>a.a.r.position.distanceToSquared(p)-b.a.r.position.distanceToSquared(p))[0];if(q){q.last=t;regularSpoke99=t;scoped55(q.a.r,()=>sayNew92('Štamgast',q.line,t,3.8,true,.90,.86+q.i*.09));}}
window.fbbAudit96.regulars=()=>({count:pubRegulars99.length,smokers:smokes84.filter(s=>pubRegulars99.some(p=>p.a===s.a)).length});


/* Stable world-space texture coordinates for broad floor surfaces. */
const groundStable100={meshes:0,materials:0,wetLayersRemoved:0};
const stableGroundMats100=new Map(),stableGroundPairs100=[];
function stabilizeGround100(){
 scene.updateMatrixWorld(true);const selected=[];
 scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.visible||Array.isArray(o.material)||!o.material?.map?.userData?.pbrKind100||!o.geometry?.attributes?.uv)return;
 const kind=o.material.map.userData.pbrKind100;if(!['paving','asphalt','dirt','concrete'].includes(kind))return;
 const geo=o.geometry;if(!['BoxGeometry','ShapeGeometry','PlaneGeometry'].includes(geo.type))return;
 geo.computeBoundingBox();const b=geo.boundingBox.clone().applyMatrix4(o.matrixWorld),s=b.getSize(new T.Vector3());
 if(s.y>.36||s.x*s.z<2.8||b.max.y>19.0)return;
 selected.push({o,kind,area:s.x*s.z,b});
 });
 selected.sort((a,b)=>b.area-a.area||a.o.id-b.o.id);
 for(const [index,{o,kind,area}] of selected.entries()){
 const old=o.material,clone=o.geometry.clone(),position=clone.attributes.position,uv=clone.attributes.uv,normals=clone.attributes.normal,normalMatrix=new T.Matrix3().getNormalMatrix(o.matrixWorld);
 const scale=kind==='paving'?2.4:kind==='asphalt'?4.2:kind==='dirt'?3.8:3.0;
 const v=new T.Vector3(),n=new T.Vector3();
 for(let i=0;i<position.count;i++){if(normals){n.fromBufferAttribute(normals,i).applyMatrix3(normalMatrix).normalize();if(Math.abs(n.y)<.72)continue;}v.fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld);uv.setXY(i,v.x/scale,-v.z/scale);}
 uv.needsUpdate=true;o.geometry=clone;
 const rank=T.MathUtils.clamp(6-Math.round(Math.log2(area)),-5,6),key=old.uuid+'|'+kind+'|'+rank;let m=stableGroundMats100.get(key);
 if(!m){m=old.clone();m.map=textureFor95(kind,'Diffuse',new T.Vector2(1,1));m.normalMap=textureFor95(kind,'nor_gl',new T.Vector2(1,1));m.normalScale.set(.24,.24);m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-4-rank;m.roughness=.91;m.metalness=0;stableGroundMats100.set(key,m);stableGroundPairs100.push({m,old,kind});}
 o.material=m;
 // Very small deterministic layer separation prevents coplanar surface shimmer; no change to physical floor heights.
 o.position.y+=.00018*(1+index%19)+.00035*(rank+5);
 groundStable100.meshes++;
 }
 groundStable100.materials=stableGroundMats100.size;
 for(const p of wetFloor17){p.visible=false;p.material.opacity=0;groundStable100.wetLayersRemoved++;}
}
let groundWetAt100=-1e9;function stableGroundWet100(){const now=performance.now();if(now-groundWetAt100<160)return;groundWetAt100=now;const wet=T.MathUtils.clamp(wet17,0,1);for(const q of stableGroundPairs100){q.m.roughness=q.kind==='dirt'?.92-.13*wet:.92-.24*wet;q.m.metalness=0;if(q.old.envMap&&q.m.envMap!==q.old.envMap){q.m.envMap=q.old.envMap;q.m.needsUpdate=true;}q.m.envMapIntensity=.22+.12*wet;}}
window.fbbAudit96.stableGround100=()=>({...groundStable100,wetVisible:wetFloor17.filter(p=>p.visible).length,puddleCount:weatherPuddles94.length});
window.fbbAudit96.station100=()=>({tramCount:trams29.length,offs:trams29.map(q=>q.off),letmo:letmo97.position.toArray(),letmoHeight:13.6,tracks:4,priest:priestShouts94,graff:graffSmoke94.map(q=>({pos:shop84.worldToLocal(q.a.r.position.clone()).toArray(),spits:q.spits,coughs:q.coughs})),drain:benyDrain84.position.toArray(),davidSeat:david84.b.position.y,davidLensOpacity:davidLens100.opacity});


const hillOdd101=[[-59.9,-51.4,11.2],[-68.4,-61.1,18.3]].map(([x,z,y],i)=>{const a=person(x,z,y,i+2,'street',0);tint51(a,i?0x4a505b:0x6a4e42,0xc39c7c,0x353534);capCast77(a,0x393e42);a.r.name='Podivín na terasách';a.r.visible=false;const k=new T.Group();a.arms[1].add(k);k.position.set(.03,-.31,.14);plank(k,[.05,.10,.045],[0,0,0],0x563e31);const prop=new T.Mesh(new T.ConeGeometry(.035,.18,4),mat(0xa6a6a4));prop.position.y=.12;prop.scale.z=.35;k.add(prop);return {a,x,z,y,last:-1e9,at:0,hit:false};});
function hillOddTick101(t,play=true){if(!game16||orbit||!menu16.hidden||ride92)return;const p=camera.position;for(const q of hillOdd101){const d=Math.hypot(p.x-q.x,p.z-q.z),level=Math.abs(floorAt(p.x,p.z)-q.y)<.8;if(!q.at&&level&&d<3.0&&t-q.last>65000&&!busyV70(t)&&!trafficFall92){q.at=t;q.last=t;q.hit=false;q.a.r.visible=true;scoped55(q.a.r,()=>sayNew92('Podivín','Mám nůž, ty mrtko! Dej sem love, nebo aspoň slipy. Já nemám! Dělej, píčo!',t,5.0,play));}if(!q.at)continue;const age=(t-q.at)/1000;if(age>7||!level||d>8){q.at=0;q.a.r.visible=false;q.a.r.position.set(q.x,q.y,q.z);continue;}const a=q.a,dx=p.x-q.x,dz=p.z-q.z,v=Math.hypot(dx,dz)||1,k=age<.8?age/.8:age>5.3?Math.max(0,1-(age-5.3)/1.7):1;const len=Math.min(1.05,Math.max(0,v-.85));a.r.position.set(q.x+dx/v*len*k,q.y,q.z+dz/v*len*k);a.r.rotation.y=Math.atan2(dx,dz)+(age>5.4?Math.PI:0);a.arms[1].rotation.x=-.8-.5*Math.sin(age*7);if(age>=5&&!q.hit){q.hit=true;if(d<2.5&&!trafficFall92&&!brawl21){impact47(t,p.x,p.y-.25,p.z,a.r.rotation.y,.75,play);trafficFall92={t,sx:p.x,sz:p.z,fx:p.x,fz:p.z,x:p.x,z:p.z,third:third16,yaw0:yaw,pitch0:pitch,origin:'mugger'};lastTrafficHit92=t;resetDrive46();}}}}
// Clear visual tram corridor from generic standalone placeholder buildings only.
const cleared101=[];scene.updateMatrixWorld(true);const tramInside101=b=>{for(let u=-.40;u<1.6;u+=.045)for(const off of [-9.75,-5.85,-1.95,1.95]){const [x,z]=path29(u,off);if(x>b.min.x-1.0&&x<b.max.x+1.0&&z>b.min.z-1.0&&z<b.max.z+1.0)return true;}return false;};
for(const o of [...city29.children,...scene.children]){if(!o.visible||o===city29||o===oldHall97||o===letmo97||o===world77.g||o===petrovWalk97||o===shop84||o===panorama94||o===world92||o===petrov29||o===petrovHill29)continue;if(!o.isMesh&&!o.isGroup)continue;const b=new T.Box3().setFromObject(o),v=b.getSize(new T.Vector3());if(!Number.isFinite(v.x)||b.min.y>1.0||v.y<4.2||v.x<3.2||v.z<3.2||v.x>32||v.z>27||!tramInside101(b))continue;if(o.isGroup&&o.parent===scene&&o.name)continue;o.visible=false;cleared101.push({name:o.name||o.type,pos:o.position.toArray(),bounds:[b.min.x,b.max.x,b.min.z,b.max.z]});for(let i=solids.length-1;i>=0;i--){const a=solids[i];if(Math.abs(a[0]-b.min.x)<.45&&Math.abs(a[1]-b.max.x)<.45&&Math.abs(a[2]-b.min.z)<.45&&Math.abs(a[3]-b.max.z)<.45)solids.splice(i,1);}}
indexSolids77();
const lampSpots101=[[-40,-18],[-28,-47],[-23,-62],[-13,-73],[-35,-88],[-51,-34]];const lamps101=lampSpots101.map(([x,z])=>{const l=new T.PointLight(0xffddb5,0,14,1.7);l.position.set(x,5.4,z);scene.add(l);return l;});
function light101(){const night=uniforms21.nightAmt.value;for(const l of lamps101)l.intensity=night*(camera.position.distanceTo(l.position)<27?18:0);}
window.fbbAudit96.layout101=()=>({cleared:cleared101,hall:oldHall97.position.toArray(),omega:letmo97.position.toArray(),terraceCells:terraceCells101.length,parapets:parapets101.length,odd:hillOdd101.map(q=>[q.x,q.z,q.y]),cars:[...driving16,...roadTraffic17].map(c=>c.g.position.toArray()),ride:ride92?{local:ride92.q.a.worldToLocal(camera.position.clone()).toArray(),departed:ride92.departed,arrived:ride92.arrived,fall:!!trafficFall92}:null});

window.fbbAudit96.rideJourney101=()=>{const q=trams29[0],base=36500*10-q.delay*36500,t=base+.36*36500;routeTram92(t,q);q.a.updateMatrixWorld(true);const door=q.a.localToWorld(new T.Vector3(2.4,0,2.38));camera.position.set(door.x,1.68,door.z);const entered=trafficInteract92(t);trafficTick92(t+100);const start=q.a.worldToLocal(camera.position.clone()).toArray();const startPos=q.a.position.clone();routeTram92(base+.56*36500,q);trafficTick92(base+.56*36500);const mid=q.a.worldToLocal(camera.position.clone()).toArray(),moving=!!ride92&&ride92.departed&&!trafficFall92;routeTram92(base+.76*36500,q);trafficTick92(base+.76*36500);const arrived=!!ride92&&ride92.arrived,delta=q.a.position.distanceTo(startPos),end=q.a.worldToLocal(camera.position.clone()).toArray();const out=trafficInteract92(base+.76*36500+200),safe=canWalk(camera.position.x,camera.position.z),pos=camera.position.toArray();return {entered,start,mid,end,moving,arrived,delta,out,safe,pos,ride:!!ride92};};
window.fbbTest={weatherFx94,weatherStatus94:()=>({puddles:weatherPuddles94.filter(q=>q.m.visible).length,drips:drips94.visible,wetActors:wetActors94.length,wetMats:wetMeshes94.size,wind:weatherWind94,trees:windTrees94.length,debris:windDebris94.filter(m=>m.visible).length,dust:windDust94.filter(m=>m.visible).length,hat:flyingHat94.visible}),avoidBistroBird94,vendor77,otherVendor77,ladyPos94,voiceGain94,voiceDist94,voiceTick48,spatialVoiceStatus94:()=>currentV48?{distance:voiceDist94(currentV48),gain:currentV48.spatialGain94,volume:currentV48.el.volume,owner:currentV48.owner55?.name??currentV48.name}:null,interruptManual94,manualVoiceStatus94:()=>({epoch:manualSpeechEpoch94,owner:currentV48?.owner55?.name??null,clip:currentV48?.el?.src??null,queue:voicesQ48.length,talk:talk21.hidden?null:talk21.querySelector('span')?.textContent,cast:activeCast77?.a?.r?.name??null}),preachers94,preacherTick94,preacherLine94,preacherStatus94:()=>({route:preacherRoute94,runs:preacherRuns94,said:preacherSaid94,active:preacherAt94>=0}),petrovCross94,priest94,priestLine94,priestTick94,priestStatus94:()=>priestShouts94,petkaDog94,petkaDogTick94,petkaDogLine94,petkaDogStatus94:()=>({runs:petkaDogRuns94,visible:petkaDog94.visible,said:petkaDogSpoke94}),crossPeople94,crossPeopleTick94,trafficMix94:()=>driving16.map(c=>({type:c.type||'Auto',w:c.w,moving:c.moving92,pos:c.g.position.toArray(),hose:!!c.hose,honk:c.honkAt94??null})),hillPark94,hillParkCenter94,hillBenches94,hillPeople94,hillBins94,hillFlock94,hillParkTick94,hillParkStatus94:()=>({cat:catRuns94,head:headBirdRuns94,bread:breadRuns94,benches:hillBenches94.length,people:hillPeople94.length,bins:hillBins94.length}),matrix77,matrixParkour94,matrixClear94,matrixStatus94:()=>({pos:matrix77.r.position.toArray(),goal:matrixGoal94,path:matrixRoute94.length,jumps:matrixJumps94,rolls:matrixRolls94,jumping:!!matrixJump94}),tatarkaLine94,rapFans77,hiddenStreetTags94,localSpaced94,wallPerson77,wallFlies94,wallFlyTick94,coffeeLine94,wildlifeTick94,wildState94,skyBirds94,swoop94,wildRats94,flies94,wildSpots94,quipCoverage94,quipTick94,quips94,quipSay94,pinBallActor94,pinBall94,extraFoley94,tramBellTick94,tramBellStatus94,trafficLights94,trafficLightsStatus94,sidewalk94,trafficSafe94,impactDots94,kometaFans94,kometaTick94,kometaChant94,parnas94,parnasTick94,parnasDrops94,svanci94,svBall94,svTick94,svFind94,svClear94,svState94,petrovStreetTick94,petrovBenches94,pensioner94,mugger94,muggerSite94,petStrollers94,petStrollTick94,petStrollStatus94,brnoDrakTick94,brnoDrak94,brnoDrakSite94,pigRoadTick45,pigRoadStatus45,pigRoad45,pigYield45,radioDance94,tagStatus94,clock94,clockLady94,clockActor94,clockSpot94,coffeeTick94,coffeeVendor94,stationFinish94,coffeePoint94,stationFinishStatus94,panorama94,polishLight94,polishStatus94,bachy77,bachyTick94,tramPassengers94,passengerStatus94,tramPax94,gagStatus94,gagsTick94,sausage94,sausageAsk94,sausageAnswer94,sausageStatus94:()=>({run:sausageAt94,reveal:sausageReveal94,punch:sausagePunch94,position:bushLane94,prop:sausage94.visible}),flocks94,lady94,sausageGuy94,petaGoal94,petaClear94,petaPlan94,petaNav94:()=>({goal:petaGoalIndex94,route:petaPath94.slice()}),runPeta94,simi94,simiTick94,simiSay94,cast94Tick,beerQueueActor94:()=>beerQueueActor94,wcWall94,retroStatus94,retroTick94,sticker94,retro94,legalNear93,graffitiAct93,paintCount93:()=>paintCount93,extras93,pantoFun93,littleWorldFun93,tramFun93,stationWalk92,stationPaths92,separateClub92,trafficTick92,routeTram92,trafficInteract92,trafficCars92,trafficHit92,trafficStatus92:()=>({ride:!!ride92,fall:!!trafficFall92}),world92,worldTick92,locals92,panto91,pantoSeller91,pantoTick91,insidePanto91,overhead91,startProp90,pickProp90,propTick90,propStatus90:()=>({run:propRun90,effect:propV90,mugAt90,cigAt90}),railBoxes88,sprayRail89,extraRats89,railPeople89,railY88,clearRailTown89,testPose88:(x,z,a)=>{yaw=a;camera.position.set(x,1.68+floorAt(x,z),z);resetDrive46();},drive46,stepAllowed77,removedGeom88,room87,foosPlayers87,ping87,pingBall87,foosBall87,roomTick87,pingTick87,roomWalk87,inRoom87,namedActor87,hidden87,startKiss87,kissTick87,kissStatus87:()=>kissRun87?.step,railYard88,railWalk88,railTick88,railBridgeHigh94,railTrainBlocks94,railSound94,railSoundStatus94:()=>({rolling:railSoundCount94,horns:railHornCount94}),railY88,trainGroups88,trains30,trainTick30,camp94,campMen94,guardDog94,campTick94,campStatus94:()=>({barks:dogBarks94,bites:dogBites94,active:dogAtRail94>=0}),sleeping94,police88,policeWake94,policeLine94,policeWakeStatus94:()=>({awake:policeWakeAt94>=0,at:policeWakeAt94,talk:policeTalkAt94,eyes:sleeping94.map(p=>p.lids.every(m=>!m.visible))}),railStatus88:()=>({rat:rat88.g.visible,cat:cat88.visible,police:police88.visible,trainCount:trainGroups88.length}),railZone88,kouba86,kMen86,kTears86,kSpray86,koubaTick86,koubaStatus86:()=>({run:kRun86,armed:kArmed86,tears:kTears86.filter(o=>o.visible).length,spray:kSpray86.filter(o=>o.visible).length}),mobileProbe85:()=>({axisX:axisX72,axisY:axisY72,yaw,pitch,quality:profile72(),tier:tier72,fullscreen:!!document.fullscreenElement,look:lookId83}),targetMusic85,clubAudioZone85,stageMix85,trafficSound85,crashStart85,crashTick85,crashStatus85:()=>({state:crashState85,car:crashCar85.g.visible,actor:politician85.r.visible,slime:slime85.filter(c=>c.m.visible).length}),soundStatus85:()=>({music,context:audio?.state,rapPaused:rapRecord57.paused,beatPaused:beat56.paused,gain:stageGain85,rapGain:musicNodes85.get(rapRecord57)?.gain?.gain.value,beatGain:musicNodes85.get(beat56)?.gain?.gain.value}),dispatcherP85,paddle85,politician85,rap50,shop84,world84,local84,insideShop84,shopCollision84,shopTick84,sprayBurst84,sprayCans84,sprayCloud84,david84,beny84,benyDrain84,ash84,graffSmoke94,graffCough94,benyStains94,graffitiPieces94,wallWriters94,criticLine94,fastFood94,fastFoodLines94,fastFoodTick94,fastFoodStatus94:()=>fastFood94.map(q=>({name:q.room.name,runs:q.runs,bugs:q.bugs.filter(b=>b.g.visible).length,inside:q.inside,spoke:q.spoke})),pantoFun93,legalWall93,art93,artNorth94,acer77,nelly85,nellyLine84,hearts85,tickNellyHearts85,coupleCast94,coupleStatus94:()=>({distance:acer77.r.position.distanceTo(nelly85.r.position),hearts:hearts85.filter(h=>h.visible).length,dialog:activeCast77?.a===acer77?activeCast77.lines.map(l=>l[0]):null}),playerState84:()=>({name:playerChoices[playerIndex]?.[0],player:player16?.r.name,eliVisible:eliskaNpc.r.visible}),ghost83,ghostTick83,eliskaNpc,chatEliska83,chatP83,bp83,probeQuality82:(ms,t)=>adaptive72(ms,t),qualityTier82:()=>tier72,sick82,spill82,tickGag82,gagGrew82:()=>spillParts82.filter(o=>o.visible).length,jumpState81:()=>({queued:jumpRequest81,at:jumpAt21,lift:jumpLift21}),plazaTalk80,streetRadio80,streetRap80,stationSpeaker80,rapFans77,localLights80,lampPoints80,headCar80,vehicleBeams80,tickLights80,stationAnnounce80,guardPatrol80,castGuard77,forecrowd80,setNight80:()=>{dayMode17='night';updates17(1800);atmosphere21(1800);tickLights80();},breda79,andre79,brosSpot94,bradaText79,pairPoint79,pairRoom79,pairPose79,tickPlayerStyle79,brosVoice79,choose,walk,canWalk,solids77:solids,timoMeet78,timoProtected78,priorityCandidate78,priorityTalk78,sayLocal21,collidesMap77,lowGround77,rider77,world77,club77,cast77,ondra77,pawr77,tagMark77,petkaGag77,chatCast77,tickCast77,camera,keys,scene,startPour,tickPour,canPour,crowd,crowdTick,lifeTick,dogs,skaters,cast12,setMusic,mechanic,waitingSkaters,neighborhoodTick,pavementCrew,crewTick,rasta,rastaTick,thanksR,cloudsR,pick16,cam16,streetTick16,syncAvatar16,policeTalk16,driving16,playerChoices,patrol16,updates17,pedestrians17,roadTraffic17,marker17,standing18,sleepers18,packedTables18,busyTick18,tickWC19,wcBikes19,pairA19,pairB19,peeing19,stream19,sub20,tagSet20,namesTick20,mcClip20,pressE21,runAction21,showActions21,near21,interaction21,movement21,atmosphere21,uniforms21,gagsTick22,party22,watchers22,cough22,moreSmoke22,nervousTick23,walker23,taf24,tafTick24,sayTaf24,tafAudio24,pl25,plTick25,plSay25,plClip25,tafInk26,scalpInk26,scisApproach26,turn27,beerTick27,intoxWalk27,openRasta28,startRasta28,updateRasta28,rPuffs28,fx28,rAudio28,trams29,tramTick29,petrov29,city29,trains30,trainTick30,bridge30,railway30,longHair31,longBeard31,scPhoto31,mc12,mcTick31,mike,dan33,danTick33,danVoice33,danMug33,groupDan33,celka34,celkaTick34,celkaSpeak34,celkaTat34,celkaBeer34,celkaAudio34,martens35,martensTick35,audio35,trio36,trioTick36,cimiSmoke36,optik37,optikTick37,inkClient37,inkArt37,voice37,zedTick38,zed38,zedAudio38,scalp38,chest38,slides38,sleeveTat38,nino39,ninoTick39,ninoAudio39,shins39,faceInk39,neckInk39,backInk39,shirtArt39,special40,specialStart40,roses41,roseTick41,roseSpeak41,roseHeads41,tour41,walkRose41,dispatch41,dispatchTick41,trainVoice41,whistle41,firstWC42,canUrinal42,wcTick42,hands42,fill42,gagTick43,fightTick43,kidsTick43,kids43,blot43,droplets43,ring43,pairFight43,leadKidAudio43,visuals44,barrels44,cracks44,grass44,concrete44,fullSound45,breakTick45,break45,cheer45,critters45,crittersTick45,soundLevels45,drive46,gait46,moveV46,contact46,contactShadows46,lighting46,Czech46,wallSpeak47,wallAudio47,combatBlood47,fightPanicLines94,fightPanicStatus94:()=>({count:fightPanicIndex94,line:lastFightPanic94}),fightFX47:()=>({lastFX47,activeFight47}),stains47,impactBlood47,voiceAsk48,voicesQ48,voiceTick48,voiceCurrent48:()=>currentV48,greetH48,hantec48Text,stools48,seatsAligned48,lean16,startDog48,dogTick48,dogPee48,stallTick49,startStall49,canStall49,locker49,spotMess49,splashes49,stallState49:()=>session49,deck50,cypherTick50,startCypher50,cypherState50:()=>cypher50,franta51,bell51,zav51,guit51,playZav51,cameoTick51,startRoad51,roadTick51,blood51,cyclist51,driver51,roadState51:()=>road51,mayor51,bohus51,extrasTick51,extraSpeak51,rampSpeak51,prCast52,prMess52,prTick52,startPraha52,prState52:()=>prSeq52,fpHold53,fpLeft53,fpRight53,tpLeft53,tpRight53,holdTick53,left53,candidate53,punchState53:()=>({punchAt53,punchSource53}),seatFix57,rapRecord57,tickMix57,cameraHold59,targets59,voicePriority59,betterMix59,peek60,return60,snapshot60,restore60,save60,recover60,peekState60:()=>!!frozen60,setParty61,nearParty61,partyBodies61,partyAction61,partyTick61,noiseTargets62,interactAt62,pickVoice62,voiceTick62,checkSpacing62,inkHome37,zed38,startShare73,shareTick73,shareInput73,shareLock73,shareState73:()=>share73,smokePair73,mobile72,profile72,setQuality72,touchState72,input72:()=>({walk:walkId72,look:null,x:axisX72,y:axisY72}),resetE72:()=>{eLast21=-9999;},rubSpeak71,rubActive71,rubStartTime71:()=>rubStart71,scratchRub71,rubMix71,rubLoop71,rubScratch71,dj70,djMotion70,vinyl70,djSeat70,roadLocation70:[roadX51,roadZ51],headlamp70,dogBarTick70,dogBarRunState70:()=>dogBarRun70,wcHugTick70,wcHugState70:()=>wcHugRun70,wcHug70,wcStumble70,sabotSpeak69,tonyApproach68,tonyAudio56,redEyes67,jointClouds67,drunkTick67,drunkClips67,drunkRunState67:()=>drunkRun67,wcVoice67,dist55,crossWC67,scoped55,bile58,esto66,chosenMenu66,pairSpeak65,stallGreet65,stoolHost65,door65,route65,insideYS,startCrew63,crewEncounter63,crewDown63,crewState63:()=>crewScene63,wcDoor58,wcLife58,drunk58,urineSeg58,bile58,floorAt,canStall49,tony56,tonySpeak56,skate56,skLine56,tickBeat56,beat56,setWx56:(k)=>wxMode17=k,coverAt55,tickCover55,useThird55,nearest55,eligible55,prepare55,finish55,once55,scoped55,luba54,ivan54,talkRamp54,hostsTick54,wcState42:()=>wcDoing42,applyCast40,selected40,getAvatar40:()=>player16,inkState37:()=>({inkCount37,said37,work37}),rastaActive28:()=>!!rScene28,firstBar32,barTick32,aimBeer32,newBeer32,clickBeer32,bartenders32,barText32,barNames32,fpPint32,barState32:()=>({autoBeer32,barVoice32}),beerState27:()=>({dose27,drink27,fall27}),startJump21:(t)=>jumpAt21=t,brawlState21:()=>brawl21,wetState:()=>({weatherRain17,isNight17,wet17,crowdRamp17}),readPlayer:()=>({playerIndex,game16,third16:useThird55(),kind16}),pint:()=>({poured,flow:flow.visible,fill:beer.scale.y})};
R.setAnimationLoop(t=>{try{if(!menu16.hidden){if(!techno87.paused)techno87.pause();if(!streetRap80.paused)streetRap80.pause();musicLevel85(rapRecord57,0);musicLevel85(beat56,0);prev=t;if(!menuWasOpen77){menuWasOpen77=true;touchState72();}return;}menuWasOpen77=false;if(!frame60(t)){prev=t;return;}touchState72();shareInput73(t);const dt=Math.max(.001,Math.min(.045,(t-prev)/1000));if(!orbit&&menu16.hidden&&!brawl21&&!crewDown63(t)&&!intoxWalk27(t)&&!shareLock73(t)&&!locker49(t)&&!trafficLock92())drive46(dt,t);else if(gait46.speed||moveV46.lengthSq())resetDrive46();prev=t;prepare55();priorityTalk78(t);tickPour(t);crowdTick(t);lifeTick(t);neighborhoodTick(t);crewTick(t);scoped55(selectGroup55(rasta),()=>rastaTick(t));streetTick16(t);petStrollTick94(t);updates17(t);busyTick18(t);tickWC19(t);namesTick20(t);movement21(t,true);cameraHold59(t);prepare55();syncAvatar16(t);movement21(t,false);camera.rotation.z=0;scoped55(selectGroup55(bartenders32),()=>barTick32(t));beerTick27(t);gameplayTick21(t);updateRasta28(t);scoped55(cough22.r,()=>gagsTick22(t));nervousTick23(t);scoped55(taf24.r,()=>tafTick24(t));scoped55(pl25.r,()=>plTick25(t));scisApproach26();tramTick29(t);world77.tick(t);for(const q of trams29)routeTram92(t,q);pigRoadTick45(t);trafficCars92(t);trainTick30(t);mcTick31(t);scoped55(dan33.r,()=>danTick33(t));scoped55(celka34.r,()=>celkaTick34(t));scoped55(martens35.r,()=>martensTick35(t));scoped55(trio36[0].a.r,()=>trioTick36(t));chatEliska83(t);scoped55(optik37.r,()=>optikTick37(t));scoped55(zed38.r,()=>zedTick38(t));scoped55(nino39.r,()=>ninoTick39(t));scoped55(roses41.r,()=>roseTick41(t));scoped55(dispatch41.r,()=>dispatchTick41(t));dispatcherWave85(t);wcTick42(t);drunkTick67(t);wcLife58(t);if(!drunkRun67){pairSpeak65(t);stallGreet65(t);}gagTick43(t);fightTick43(t);scoped55(selectGroup55([...kids43,chaperone43]),()=>kidsTick43(t));applyCast40();atmosphere21(t);world77.sky(t);visuals44(t);fullSound45(t);trafficSound85(t);scoped55(selectGroup55(cheer45),()=>breakTick45(t));crittersTick45(t);club77.tick(t,dt);cast94Tick(t);timoMeet78(t);motionPose46(t,dt);crewEncounter63(t);contactShadows46();lighting46(t);polishLight94(t);weatherFx94(t);combatBlood47(t);roadTick51(t);djMotion70(t);scratchRub71(t);opiaTick78(t);wcHugTick70(t);if(!dogBarTick70(t))dogTick48(t);tonyApproach68(t);tickCast77(t,true);petkaDogTick94(t);svTick94(t);radioDance94(t);rider77.tick(t);voiceTick62(t);quipTick94(t);greetH48(t);stallTick49(t);scoped55(selectGroup55(deck50.map(x=>x.actor)),()=>cypherTick50(t));extrasTick51(t);cameoTick51(t);scoped55(selectGroup55(prCast52),()=>prTick52(t));holdTick53(t);hostsTick54(t);partyTick61(t);skate56(t);voiceTick48(performance.now());betterMix59(t);streetRadio80(t);stationAnnounce80(t);plazaTalk80(t);tickGag82(t);tickLights80();shareTick73(t);punchFeedback73(t);const prevCover59=under55;cameraHold59(t);if(prevCover59!==under55)syncAvatar16(t);tickBrothers79(t);ghostTick83(t);shopTick84(t,dt);pantoTick91(t);bachyTick94(t);pantoFun93(t);fastFoodTick94(t);worldTick92(t);littleWorldFun93(t);crashTick85(t,dt);koubaTick86(t);tickNellyHearts85(t);tickPlayerStyle79(t);finish55();roomTick87(t);pingTick87(t);kissTick87(t);propTick90(t);foley87(t);railTick88(t);keepSight87();calmUi96(t);cityLight96(t);heritageLight97();undergroundTick98(t);chicagoTick99(t);regularTick99(t);environmental99(t);stableGroundWet100();uniforms21.gust.value=weatherWind94;trafficTick92(t);tramFun93(t);retroTick94(t);tramPassengers94(t);tramBellTick94(t);trafficLights94();gagsTick94(t);hillParkTick94(t);priestTick94(t);preacherTick94(t);coffeeTick94(t);wildlifeTick94(t);extraFoley94(t);kometaTick94(t);parnasTick94(t);petrovStreetTick94(t);hillOddTick101(t);light101();brnoDrakTick94(t);mobileLights89(t);calmLabels96();R.render(scene,game16&&useThird55()&&mode!=='overview'?cam16:camera)}catch(e){console.error(e);menu16.hidden=false;who16.hidden=true;window.failChooser76?.(e.message||String(e));}});
function startMobile89(i){try{if(navigator.userActivation?.isActive!==false)enterFullscreen85();return pick16(i);}catch(e){menu16.hidden=false;who16.hidden=true;window.failChooser76?.(e.message||String(e));return false;}}
for(const b of cards16.querySelectorAll('button')){const name=b.querySelector('b')?.textContent?.trim();b.onclick=()=>startMobile89(playerChoices.findIndex(a=>a[0]===name));}
desc40.remove();for(const b of cards16.querySelectorAll('button')){const name=b.querySelector('b')?.textContent?.trim()||b.textContent.trim();b.dataset.pickName94=name;b.type='button';b.setAttribute('aria-label','Hrát za '+name);}window.refreshChooser94?.();
window.activateChooser76((name)=>{const index=playerChoices.findIndex(p=>p[0]===name);return index>=0&&startMobile89(index);},()=>{const showFocus=document.querySelector('#prePick76 button:focus')?.textContent;document.getElementById('prePick76').hidden=true;cards16.hidden=false;window.refreshChooser94?.();/* Mobile uses immediate text choices: no second WebGL context. */if(!menu16.hidden&&showFocus)[...cards16.querySelectorAll('button')].find(b=>b.textContent===showFocus)?.focus();});
}catch(e){document.body.dataset.ready='false';window.failChooser76?.(e.message||String(e));const err=document.getElementById('err');err.style.display='block';err.textContent='3D se nepodařilo spustit: '+e.message;console.error(e)}
