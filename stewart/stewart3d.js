(function(){
const box=document.getElementById('stw3d');
if(!box||!window.THREE)return;
const T=THREE,LB=box.querySelector('.lb'),tip=document.getElementById('sTip'),$=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK=0x141210,RED=0xb23a12,VIO=0x4b3fd6;

const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
box.prepend(renderer.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,0.1,80);
const W3=new T.Group();scene.add(W3);
const lineM=new T.LineBasicMaterial({color:INK,transparent:true,opacity:.75});
const dotG=new T.SphereGeometry(0.03,10,8),dotM=new T.MeshBasicMaterial({color:INK});

const R=3.35,H=0.62,N=720;
const P=t=>{const s=Math.sin(t),c=Math.cos(t),d=1+s*s,z=R*s*c/d;return new T.Vector3(R*c/d,H*s**5-0.24*z,z)};
const pts=[],L=[0];for(let i=0;i<=N;i++)pts.push(P(Math.PI/2+2*Math.PI*i/N));
for(let i=1;i<=N;i++)L.push(L[i-1]+pts[i].distanceTo(pts[i-1]));
const Lt=L[N],L1=L[N/2];
const idx=s=>{let lo=0,hi=N;while(hi-lo>1){const m=(lo+hi)>>1;if(L[m]<=s)lo=m;else hi=m}return Math.min(lo,N-1)};
const wrap=s=>((s%Lt)+Lt)%Lt;
const at=s=>{s=wrap(s);const i=idx(s),f=(s-L[i])/((L[i+1]-L[i])||1);return pts[i].clone().lerp(pts[i+1],f)};
const up=new T.Vector3(0,1,0),hw=0.27;
function rib(s){s=wrap(s);const p=at(s),a=at(s-0.02),b=at(s+0.02),Tg=b.sub(a).normalize(),Nn=new T.Vector3().crossVectors(Tg,up).normalize(),Bn=new T.Vector3().crossVectors(Nn,Tg);
const f=Math.PI*s/Lt,u=Nn.multiplyScalar(Math.cos(f)).add(Bn.multiplyScalar(Math.sin(f)));return[p.clone().addScaledVector(u,-hw),p.clone().addScaledVector(u,hw),p]}
const M=84,RB=[];for(let k=0;k<M;k++)RB.push(rib(Lt*k/M));
const lp=[],dp=[];
for(let k=0;k<M;k++){const [a,b]=RB[k];lp.push(a.x,a.y,a.z,b.x,b.y,b.z);dp.push(a,b);
const n=RB[(k+1)%M],sw=k===M-1;const a2=sw?n[1]:n[0],b2=sw?n[0]:n[1];lp.push(a.x,a.y,a.z,a2.x,a2.y,a2.z,b.x,b.y,b.z,b2.x,b2.y,b2.z)}
const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));W3.add(new T.LineSegments(lg,lineM));
const dots=new T.InstancedMesh(dotG,dotM,dp.length),dm=new T.Object3D();
dp.forEach((v,i)=>{dm.position.copy(v);dm.scale.setScalar(0.75);dm.updateMatrix();dots.setMatrixAt(i,dm.matrix)});W3.add(dots);
function panel(k){const [a,b]=RB[k],n=RB[(k+1)%M],sw=k===M-1,a2=sw?n[1]:n[0],b2=sw?n[0]:n[1];
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a.x,a.y,a.z,b.x,b.y,b.z,b2.x,b2.y,b2.z,a2.x,a2.y,a2.z],3));g.setIndex([0,1,2,0,2,3]);
const m=new T.Mesh(g,new T.MeshBasicMaterial({color:INK,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));W3.add(m);return{m,c:a.clone().add(b).add(a2).add(b2).multiplyScalar(0.25),corners:[a,b,b2,a2]}}

const ico=new T.IcosahedronGeometry(0.5,1),ip=ico.getAttribute('position'),iv=[],ik=new Set();
for(let i=0;i<ip.count;i++){const v=new T.Vector3().fromBufferAttribute(ip,i),k=v.toArray().map(x=>x.toFixed(3)).join();if(!ik.has(k)){ik.add(k);iv.push(v)}}
const coreG=new T.Group();W3.add(coreG);
coreG.add(new T.LineSegments(new T.EdgesGeometry(ico,1),new T.LineBasicMaterial({color:INK})));
const cDots=new T.InstancedMesh(dotG,new T.MeshBasicMaterial({color:0xffffff}),iv.length);
const cRed=new T.Color(RED),cInk=new T.Color(INK);
iv.forEach((v,i)=>{dm.position.copy(v);dm.scale.setScalar(1);dm.updateMatrix();cDots.setMatrixAt(i,dm.matrix);cDots.setColorAt(i,cInk)});coreG.add(cDots);
const ring=new T.Mesh(new T.TorusGeometry(0.62,0.008,8,96),new T.MeshBasicMaterial({color:INK,transparent:true,opacity:0}));scene.add(ring);

const lab=(html,cls)=>{const e=document.createElement('div');e.className='l '+(cls||'');e.innerHTML=html;LB.appendChild(e);return e};
const coreL=lab('Unified SoT','sot');
const axL=[lab('01 · Building','ax'),lab('02 · Knowledge ops','ax')];
const A1=[['Strategy & planning'],['Initiative approval',1],['Requirements'],['Functional design'],['Business confirmation',1],['Implementation approval',1],['Technical design'],['Development'],['Deployment approval',1],['Deployment and operations']];
const A2=[['Used by field agents'],['Field feedback'],['Source material'],['Curation'],['Business approval',1]];
const named=[];
function set(o){o.e._w=0;o.e.className='l'+(o.g?(o.human?' g':' ai'):'');o.e.style.textAlign='right';o.e.innerHTML=o.name.replace(/^(Business|Implementation) (confirmation|approval)$/,(m,x,y)=>o.belt===1?x+'<br>'+y:m)+(o.g&&!o.human?'<em>AI</em>':'')}
function station([name,g],s,cx,belt,kk){const k=Math.round(s/Lt*M)%M,pn=panel(k),p=pn.c,d=new T.Vector3(p.x-cx,0,p.z).normalize();
const lp=p.clone().addScaledVector(d,belt===1&&kk===8?0.95:0.55+(kk%2)*0.5).add(new T.Vector3(0,0.12,0));
lp.sx=belt===1?Math.max(-1,Math.min(1,d.x*1.6)):0;const o={name,g:!!g,belt,s:Lt*(k+0.5)/M,pn,lp,human:true,pulse:-9,e:lab('')};set(o);named.push(o);return o}
const SA=A1.map((a,k)=>station(a,L1*(0.24+0.53*k/(A1.length-1)),-R*0.58,1,k));
const SB=A2.map((a,k)=>station(a,L1+(Lt-L1)*(0.22+0.56*k/(A2.length-1)),R*0.58,2,k));
const gates=named.filter(o=>o.g);
const fills=named.map(o=>o.pn.m);

const order=iv.map((v,i)=>i).sort((a,b)=>iv[b].dot(new T.Vector3(0.3,1,0.6))-iv[a].dot(new T.Vector3(0.3,1,0.6)));
let decN=0,flights=[];
function setDecs(n){flights.forEach(f=>W3.remove(f.m));flights=[];decN=n;iv.forEach((v,i)=>cDots.setColorAt(i,cInk));for(let j=0;j<n;j++)cDots.setColorAt(order[j],cRed);cDots.instanceColor.needsUpdate=true}
const flyM=new T.MeshBasicMaterial({color:RED});
function decide(o,now){o.pulse=now;const m=new T.Mesh(new T.SphereGeometry(0.05,12,10),flyM);m.position.copy(o.pn.c);W3.add(m);flights.push({m,from:o.pn.c.clone(),to:iv[order[decN]].clone(),t0:now,j:order[decN]});decN++}

const caseM=new T.Mesh(new T.SphereGeometry(0.075,20,14),new T.MeshBasicMaterial({color:VIO}));W3.add(caseM);
const TR=18,trail=new T.InstancedMesh(new T.SphereGeometry(0.03,8,6),new T.MeshBasicMaterial({color:VIO,transparent:true,opacity:.5}),TR);W3.add(trail);

const DEL=['Business confirmation','Implementation approval','Business approval'];
const S=[
{n:'Building',ti:'AI builds, people approve',tx:'From strategy and planning through requirements, functional design, technical design, development, deployment and operations, AI does the work · Red segments are gates that open only when a person decides',run:[SA[0].s-0.4,SA[SA.length-1].s+0.3],belt:1,decs:0},
{n:'Unified SoT',ti:'Deployment updates the baseline',tx:'After deployment, the new version confirmed by the baseline owner becomes the baseline in the central Unified SoT · Contents: strategy and initiatives, requirements and specifications, business rules and policies, decision rationale',decs:4,dur:5.5,pulse:1},
{n:'Knowledge ops',ti:'Field agents follow the same rules',tx:'Field agents use the business baseline as Skills and approved knowledge with its source · Field feedback becomes source material, and knowledge curated by AI enters the Unified SoT only after business approval',run:[SB[0].s-0.4,SB[SB.length-1].s+0.3],belt:2,decs:4},
{n:'Decision records',ti:'Decisions build into a record',tx:'Every gate decision is kept in the Unified SoT · Who decided what and why, including the options dropped, informs the next judgment',decs:5,dur:5.5,gl:1},
{n:'Decide · control',ti:'Trust in AI grows with the record',tx:'AI passes only gates whose delegation criteria (same type, case count, no errors) the decision maker has approved · Delegation can be withdrawn at any time, and AI decisions are kept in the approval records · Initiative approval and Deployment approval always stay with people',decs:5,dur:8,del:1,gl:1}];
const stepsEl=$('sSteps'),cardEl=$('sCard');
S.forEach((st,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.setAttribute('role','tab');
b.innerHTML='<i>'+String(i+1).padStart(2,'0')+'</i>'+st.n+'<u>[ viewing ]</u>';b.addEventListener('click',()=>{hold=performance.now()/1000+25;go(i)});li.appendChild(b);stepsEl.appendChild(li)});
const btns=[...stepsEl.querySelectorAll('button')];
const stat=()=>'Human decisions '+decN+' · delegated to AI '+gates.filter(g=>!g.human).length+'/'+DEL.length;
let cur=-1,t0=0,sp=0,running=false,paused=0,doneAt=0,hold=0,delNext=0,delI=0,pulseAt=-9,statC='',cs=null;
function go(i){const now=performance.now()/1000,st=S[i];cur=i;t0=now;paused=0;doneAt=0;delI=0;delNext=now+1.2;
gates.forEach(g=>{if(!g.human){g.human=true;set(g)}});setDecs(st.decs);
running=!!st.run;if(running)sp=st.run[0];cs=null;if(st.pulse)pulseAt=now+0.3;
cardEl.classList.add('sw');setTimeout(()=>{$('sTi').textContent=st.ti;$('sTx').textContent=st.tx;statC=stat();$('sStat').textContent=statC;cardEl.classList.remove('sw')},calm?0:180);
btns.forEach((b,k)=>b.setAttribute('aria-selected',k===i))}
function tick(dt,now){const st=S[cur];
if(running&&paused<=now){const ns=Math.min(st.run[1],sp+1.05*dt);const g=gates.find(o=>o.human&&o.s>sp&&o.s<=ns);
 if(g){sp=g.s;paused=now+1.0;decide(g,now)}else{sp=ns;if(sp>=st.run[1]){running=false;doneAt=now}}
 cs=named.find(o=>!o.g&&Math.abs(o.s-sp)<0.22)||null}
if(st.del&&delI<DEL.length&&now>=delNext){const g=gates.find(x=>x.name===DEL[delI]);g.human=false;set(g);g.pulse=now;delI++;delNext=now+1.4}
const end=st.run?(running?1e9:doneAt+2.4):t0+st.dur;
if(!calm&&now>=end&&now>=hold)go((cur+1)%S.length)}

const ray=new T.Raycaster(),pt=new T.Vector2();let yaw=0,vel=0,drag=null,hover=null;
box.addEventListener('pointerdown',e=>{drag={x:e.clientX,m:0};box.setPointerCapture(e.pointerId);box.classList.add('drag')});
box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();
if(drag){const dx=(e.clientX-drag.x)/r.width*3;drag.m+=Math.abs(e.clientX-drag.x);vel=dx;yaw=Math.max(-0.9,Math.min(0.9,yaw+dx));drag.x=e.clientX}
pt.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pt,cam);
const hit=ray.intersectObjects(fills)[0],o=hit&&named.find(x=>x.pn.m===hit.object);hover=o||null;
if(o&&!drag){tip.textContent='['+o.name+'] '+(o.belt===1?'Building':'Knowledge ops')+' View →';tip.style.opacity=1;tip.style.transform='translate('+(e.clientX-r.left+14)+'px,'+(e.clientY-r.top+14)+'px)'}else tip.style.opacity=0});
box.addEventListener('pointerleave',()=>{tip.style.opacity=0;hover=null});
box.addEventListener('pointerup',()=>{if(drag&&drag.m<6&&hover){hold=performance.now()/1000+25;go(hover.belt===1?0:2)}drag=null;box.classList.remove('drag')});
box.addEventListener('pointercancel',()=>{drag=null;box.classList.remove('drag')});

let bw=0,bh=0,dist=14;
function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;bw=w;bh=h;renderer.setSize(w,h,false);cam.aspect=w/h;
dist=Math.max(4.95/Math.tan(T.MathUtils.degToRad(15))/(w/h),2.3/Math.tan(T.MathUtils.degToRad(15)));if(w>380)cam.setViewOffset(w,h,-w*.085,0,w,h);cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(box);

const v3=new T.Vector3();
let last=performance.now()/1000,vis=false,born=0;
const PL=[];function place(e,p,op){v3.copy(p).applyMatrix4(W3.matrixWorld).project(cam);e.style.opacity=op;PL.push({e,sx:p.sx||0,x:(v3.x+1)/2*bw,y:(1-v3.y)/2*bh,show:+op>0.05})}
function flush(){const L=PL.filter(o=>o.show);L.forEach(o=>{if(!o.e._w||o.e._bw!==bw){o.e._w=o.e.offsetWidth;o.e._h=o.e.offsetHeight;o.e._bw=bw}o.w=o.e._w;o.h=o.e._h;o.x+=o.sx*Math.max(0,o.w/2-12);o.x=Math.max(o.w/2+4,Math.min(bw-o.w/2-4,o.x));o.y=Math.max(o.h/2+2,Math.min(bh-o.h/2-2,o.y))});
for(let it=0;it<6;it++){let moved=false;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i],B=L[j],ox=(A.w+B.w)/2+4-Math.abs(A.x-B.x),oy=(A.h+B.h)/2+3-Math.abs(A.y-B.y);if(ox>0&&oy>0){const d=oy/2+0.5,s=A.y<=B.y?1:-1;A.y-=s*d;B.y+=s*d;moved=true}}if(!moved)break}
PL.forEach(o=>{o.e.style.transform='translate('+o.x.toFixed(1)+'px,'+o.y.toFixed(1)+'px) translate(-50%,-50%)'});PL.length=0}
function frame(tms){requestAnimationFrame(frame);const now=tms/1000,dt=Math.min(now-last,0.05);last=now;
if(!box.offsetParent||!bw){vis=false;return}
if(!vis){vis=true;born=now;go(0)}
tick(dt,now);const st=S[cur];
if(!drag){vel*=0.92;yaw=Math.max(-0.9,Math.min(0.9,yaw+vel))}
const az=0.04+yaw+(calm?0:0.06*Math.sin(now*0.18)),el=0.6;
cam.position.set(Math.sin(az)*Math.cos(el)*dist,Math.sin(el)*dist-0.2,Math.cos(az)*Math.cos(el)*dist);cam.lookAt(0,-0.25,0);
const intro=Math.min(1,(now-born)/1.4),ei=1-Math.pow(1-intro,3);W3.scale.setScalar(0.9+0.1*ei);lineM.opacity=0.75*ei;
coreG.rotation.y+=dt*(calm?0.05:0.22);
named.forEach(o=>{const m=o.pn.m.material,k=now-o.pulse,a=Math.max(0,1-k/0.8);
 if(o.g){if(o.human){m.color.setHex(RED);m.opacity=Math.min(1,0.82+0.18*a)}else{m.color.setHex(INK);m.opacity=Math.max(0.12,0.5*a)}}
 else{const act=o===cs;m.color.setHex(act?VIO:INK);m.opacity=act?0.92:((st.belt===o.belt)?0.1:0.04)}});
caseM.visible=trail.visible=!!st.run;
if(st.run){const lift=new T.Vector3(0,0.09,0);caseM.position.copy(at(sp)).add(lift);
 for(let i=0;i<TR;i++){dm.position.copy(at(Math.max(st.run[0],sp-(i+1)*0.07))).add(lift);dm.scale.setScalar((1-i/TR)*(paused>now?0.35:1));dm.updateMatrix();trail.setMatrixAt(i,dm.matrix)}
 trail.instanceMatrix.needsUpdate=true}
flights=flights.filter(fl=>{const q=Math.min(1,(now-fl.t0)/0.95),e=1-Math.pow(1-q,3);fl.m.position.copy(fl.from).lerp(fl.to.clone().applyEuler(coreG.rotation),e);fl.m.position.y+=0.8*Math.sin(Math.PI*q);
 if(q>=1){W3.remove(fl.m);cDots.setColorAt(fl.j,cRed);cDots.instanceColor.needsUpdate=true}return q<1});
{const k=now-pulseAt,a=Math.max(0,1-k/1.3);ring.material.opacity=k>0?a*0.8:0;ring.scale.setScalar(1+1.3*(1-a));ring.lookAt(cam.position);
 coreG.scale.setScalar(1+(k>0&&k<0.6?0.12*Math.sin(Math.PI*k/0.6):0))}
W3.updateMatrixWorld();
named.forEach(o=>place(o.e,o.lp,(((st.belt===o.belt)||(o.g&&st.gl))?ei:0).toFixed(2)));
named.forEach(o=>{const on=o===cs;if(o.e.classList.contains('on')!==on){o.e.classList.toggle('on',on);o.e._w=0}});
place(coreL,new T.Vector3(0,1.15,0),ei);
place(axL[0],new T.Vector3(-R*0.62,-0.9,1.15),(st.belt===1||st.gl?0:0.9*ei).toFixed(2));
place(axL[1],new T.Vector3(R*0.62,-0.9,1.15),(st.belt===2||st.gl?0:0.9*ei).toFixed(2));
flush();
const sc=stat();if(sc!==statC&&!cardEl.classList.contains('sw')){statC=sc;$('sStat').textContent=sc}
renderer.render(scene,cam)}
requestAnimationFrame(frame);
})();
