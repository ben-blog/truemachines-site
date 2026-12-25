/* The wheel. "True" is what a wheelwright does to a wheel: take the wobble out of it.
   Turn a spoke (button, click or tap) to pull the rim back to its circle. When it runs true it becomes the studio mark; left alone, it drifts. */
{
const $=s=>document.getElementById(s), still=matchMedia('(prefers-reduced-motion: reduce)');
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), TAU=Math.PI*2;
const cv=$('wheel'), g=cv.getContext('2d'), N=32;
const goal=Array.from({length:N},(_,i)=>{const a=i/N*TAU;return .62*Math.sin(2*a+.4)+.5*Math.sin(3*a+1.7)+.18*Math.sin(5*a)});
{const m=Math.max(...goal.map(Math.abs));goal.forEach((v,i)=>goal[i]=v/m)}
const now=goal.slice();
const css=getComputedStyle(cv.closest('.paper')),ink=css.getPropertyValue('--text-1').trim(),violet=css.getPropertyValue('--accent').trim();
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(','),INK=rgb(ink),VIO=rgb(violet);
let start=1; /* how far out of true the wheel begins; set from the newest date in sitemap.xml */
let W,H,cx,cy,R,rot=0,T=0,held=0,over=false,trace=[],seen=true,last=0,msg='';
const at=a=>{const x=((a/TAU*N)%N+N)%N,i=Math.floor(x),f=x-i,q=k=>now[(i+k+N)%N],a0=q(-1),b0=q(0),c0=q(1),d0=q(2);return b0+.5*f*(c0-a0+f*(2*a0-5*b0+4*c0-d0+f*(3*(b0-c0)+d0-a0)))};
const worst=()=>now.reduce((b,v,i)=>Math.abs(v)>Math.abs(now[b])?i:b,0);
function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
  const small=innerWidth<=820;R=small?Math.min(W*.36,210):Math.min(H*.37,W*.235);cx=small?W*.56:W*.74;cy=small?H*.59:H*.53;
  trace=Array.from({length:Math.ceil((cx-R)/1.5)+2},(_,i)=>at(Math.PI-rot+i*.0055));draw()}
function draw(){
  const A=R*.115*(1-T*.9);g.clearRect(0,0,W,H);g.lineJoin='round';
  const rim=(o)=>{g.beginPath();for(let k=0;k<=240;k++){const a=k/240*TAU,r=R+o+at(a-rot)*A;g[k?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.closePath()};
  rim(0);g.moveTo(cx+R,cy);g.arc(cx,cy,R,0,TAU);g.fillStyle=`rgba(${VIO},.5)`;g.fill('evenodd');
  g.lineWidth=1;g.strokeStyle=`rgba(${VIO},.55)`;g.beginPath();g.arc(cx,cy,R,0,TAU);g.stroke();
  const w=worst(),fade=1-T;
  for(let i=0;i<N;i++){const a=i/N*TAU+rot,h=a+(i%2?1:-1)*1.25,r=R-9+now[i]*A,hot=i===w&&T<.3;
    g.beginPath();g.moveTo(cx+Math.cos(h)*R*.085,cy+Math.sin(h)*R*.085);g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);
    g.lineWidth=hot?3:1.1;g.strokeStyle=hot?`rgba(${VIO},${fade})`:`rgba(${INK},${.62*fade})`;g.stroke();
    g.beginPath();g.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,hot?6:2.4,0,TAU);g.fillStyle=hot?`rgba(${VIO},${fade})`:`rgba(${INK},${fade})`;g.fill()}
  g.strokeStyle=`rgba(${INK},${fade})`;g.lineWidth=2;for(const q of [.085,.045]){g.beginPath();g.arc(cx,cy,R*q,0,TAU);g.stroke()}
  g.strokeStyle=ink;g.lineWidth=lerp(2.2,7,T);rim(0);g.stroke();
  if(fade>.02){g.globalAlpha=fade;g.lineWidth=1.2;rim(-9);g.stroke();g.globalAlpha=1}
  /* trace leaves the rim at nine o'clock */
  const x0=cx-R-trace[0]*A;g.beginPath();g.moveTo(x0,cy);
  trace.forEach((v,i)=>{const x=cx-R-i*1.5,k=Math.min(1,i/70);if(x<x0)g.lineTo(x,cy-v*R*.115*k*k*(3-2*k))});
  g.lineWidth=lerp(2,7,T);g.stroke();
  if(T>.01){g.beginPath();g.moveTo(cx-R,cy);g.lineTo(cx-R+(R*2.42)*T,cy);g.lineWidth=7*T;g.stroke()}
}
let touched=false;
function turn(i){touched=true;for(let j=0;j<N;j++){let k=Math.abs(i-j);k=Math.min(k,N-k);goal[j]*=1-.93*Math.exp(-(k*k)/(2*3.1*3.1))}if(still.matches){goal.forEach((v,j)=>now[j]=v);settle();T=goal.every(v=>Math.abs(v)<.13)?1:0;size()}}
function settle(){const m=Math.max(...now.map(Math.abs));
  const s=m<.13?'It runs true. Leave it and it will drift.':`Runs out by ${(m*4).toFixed(1)} mm`;if(s!==msg)$('say').textContent=msg=s;return m}
function tick(ts){const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;
  if(seen&&!still.matches){
    rot+=dt*(over?.07:.33);for(let i=0;i<N;i++)now[i]+=(goal[i]-now[i])*Math.min(1,dt*5);
    const m=settle();
    if(m<.13){held+=dt;if(held>7)for(let i=0;i<N;i++)goal[i]=0.2*Math.sin(i/N*TAU*2+ts/9000)+.12*Math.sin(i/N*TAU*3+1)}
    else{if(held>7&&m<.9)for(let i=0;i<N;i++)goal[i]*=1+dt*.035;if(m>.5)held=0}
    T+=((m<.13?1:0)-T)*Math.min(1,dt*2.2);
    trace.unshift(at(Math.PI-rot));trace.pop();draw()}
  requestAnimationFrame(tick)}
cv.addEventListener('pointermove',e=>{over=Math.hypot(e.offsetX-cx,e.offsetY-cy)<R*1.25});
cv.addEventListener('pointerleave',()=>over=false);
cv.addEventListener('pointerdown',e=>{const x=e.offsetX-cx,y=e.offsetY-cy;if(Math.hypot(x,y)>R*1.25)return;turn(((Math.round((Math.atan2(y,x)-rot)/TAU*N))%N+N)%N)});
$('fix').addEventListener('click',()=>turn(worst()));
const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe(cv);
const ro=new ResizeObserver(size);ro.observe(cv);requestAnimationFrame(tick);


/* The longer since the studio last touched the site, the further the wheel has drifted. */
fetch('sitemap.xml').then(r=>r.ok?r.text():Promise.reject()).then(x=>{
  const d=[...x.matchAll(/<lastmod>(\d{4}-\d{2}-\d{2})/g)].map(m=>m[1]).sort().pop();if(!d)return;
  const [y,m,k]=d.split('-').map(Number),day=new Date(y,m-1,k),days=Math.max(0,(Date.now()-day)/864e5);
  $('tended').textContent='Last tended '+day.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+'.';
  start=clamp(.45+days/40,.45,1);if(!touched){for(let i=0;i<N;i++)goal[i]*=start;if(still.matches){goal.forEach((v,j)=>now[j]=v);settle();size()}}
}).catch(()=>{});
}
