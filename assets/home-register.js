/* The first screen, printed out of register. "True" is what a wheelwright does to a wheel: take the wobble out of it.
   The sentence, the sketches and the small wheel are three inks (lilac, violet, black) that do not line up.
   Turn the wheel by hand, or press it once, and everything comes into register; the wheel becomes the studio mark. Left alone, it drifts. */
{
const TAU=Math.PI*2,still=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:1000px)'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const hero=document.querySelector('.hero'),cv=hero.querySelector('canvas'),g=cv.getContext('2d'),btn=hero.querySelector('.true-wheel'),lines=[...hero.querySelectorAll('.ln')],row=hero.querySelector('.hero-row'),say=document.getElementById('say');
const css=getComputedStyle(hero),K=css.getPropertyValue('--text-1').trim(),V=css.getPropertyValue('--accent').trim(),L=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),M='#8a5fd0'; /* M: the violet ink as it looks over paper, for large type */
const OFF=[[-1,.55,.10],[.75,-.7,-.13],[.35,.95,.17]]; /* where each ink slips to, and how far its wheel is turned */

/* e: 1 is 4 mm out, 0 is true. now follows it softly. T: how far the wheel has become the mark. */
let e=1,now=1,T=0,rot=0,auto=false,held=0,W=0,H=0,d=1,wheel={x:0,y:0,R:0},scene=[],plates=null,base=null,baseAt=-1,msg='';
const off=()=>now<.0325; /* reads as "It runs true." */

const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
/* the wheel, one sheet per ink */
const sheet=f=>{const S=Math.ceil(wheel.R*2.4),c=canvas(S*d,S*d),h=c.getContext('2d');h.scale(d,d);h.translate(S/2,S/2);f(h,wheel.R);c.S=S;return c};
const ring=(h,R,r,w,c)=>{h.strokeStyle=c;h.lineWidth=R*w;h.beginPath();h.arc(0,0,R*r,0,TAU);h.stroke()},disc=(h,R,r,c)=>{h.fillStyle=c;h.beginPath();h.arc(0,0,R*r,0,TAU);h.fill()};
const spokes=(h,R,w,c,o,r0,r1)=>{h.strokeStyle=c;h.lineWidth=R*w;for(let i=0;i<10;i++){const a=(i+o)/10*TAU,b=a+(i%2?1:-1)*1.1;h.beginPath();h.moveTo(Math.cos(b)*R*r0,Math.sin(b)*R*r0);h.lineTo(Math.cos(a)*R*r1,Math.sin(a)*R*r1);h.stroke()}};
const dots=(h,R)=>{h.fillStyle=L;const s=R*.075;for(let i=-15;i<=15;i++)for(let j=-15;j<=15;j++){const u=(i-j)*.7071*s,v=(i+j)*.7071*s,l=Math.hypot(u,v)/R,t=l>.98?0:.2+.42*(1-l)+.154*(u+v)/R;if(t>.05){h.beginPath();h.arc(u,v,s*.66*Math.sqrt(Math.min(1,t)),0,TAU);h.fill()}}};
const makeWheel=()=>[sheet((h,R)=>{dots(h,R);ring(h,R,.9,.2,L)}),sheet((h,R)=>{ring(h,R,.92,.11,V);spokes(h,R,.045,V,0,.1,.92);disc(h,R,.2,V)}),sheet((h,R)=>{ring(h,R,1,.03,K);ring(h,R,.83,.03,K);spokes(h,R,.03,K,.5,.16,.83);disc(h,R,.07,K)})];

/* a sketch becomes three plates: dark parts keep ink, light parts let the paper through */
const pics={},load=n=>new Promise(r=>{const i=new Image;i.onload=()=>{pics[n]=i;r()};i.onerror=r;i.src=`assets/home/${n}.webp`});
const plate=(i,w,h,k,c,gain)=>{const v=canvas(w*k,h*k),x=v.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,v.width,v.height);const m=x.getImageData(0,0,v.width,v.height),p=m.data,q=[1,3,5].map(n=>parseInt(c.slice(n,n+2),16));
  for(let n=0;n<p.length;n+=4){const l=(p[n]*.3+p[n+1]*.59+p[n+2]*.11)/255;p[n+3]=255*clamp((.95-l)*gain,0,1);p[n]=q[0];p[n+1]=q[1];p[n+2]=q[2]}x.putImageData(m,0,0);return v};
const makeScene=()=>{const sm=narrow.matches,k=Math.min(d,1.5),o=[],bottom=row.getBoundingClientRect().bottom-cv.getBoundingClientRect().top;
  const h=sm?W*.5:Math.min(W*.27,(H-bottom-36)/1.02),b=H+h*.02;
  for(const [n,left,scale] of [['library',sm?-.12:-.012,1],['show',sm?.44:.315,1.03],['yard',.685,.76]]){const i=pics[n];if(!i||sm&&n==='yard')continue;const hh=h*scale,w=hh*i.width/i.height;
    o.push({x:W*left,y:b-hh,w,h:hh,p:[[L,2.6],[V,1.7],[K,1.5]].map(([c,gain])=>plate(i,w,hh,k,c,gain))})}
  return o};

const word=(c,t,x,y,ls)=>{if('letterSpacing' in c)return c.fillText(t,x,y);for(let i=0;i<t.length;i++)c.fillText(t[i],x+c.measureText(t.slice(0,i)).width+i*ls,y)};
/* sketches and sentence: redrawn only when the slip changes */
const drawBase=()=>{const c=base.getContext('2d'),s=now*Math.min(20,W*.0135),b=cv.getBoundingClientRect();c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.globalCompositeOperation='multiply';
  for(const q of scene)q.p.forEach((p,i)=>c.drawImage(p,q.x+OFF[i][0]*s*1.15,q.y+OFF[i][1]*s*1.15,q.w,q.h));
  c.textBaseline='alphabetic';
  for(const el of lines){const f=getComputedStyle(el),r=el.getBoundingClientRect(),z=parseFloat(f.fontSize),k=Math.min(1,z/130),ls=parseFloat(f.letterSpacing)||0;c.font=`500 ${z}px ${f.fontFamily}`;if('letterSpacing' in c)c.letterSpacing=f.letterSpacing;
    const m=c.measureText('x'),A=m.fontBoundingBoxAscent,D=m.fontBoundingBoxDescent,y=r.top-b.top+(r.height-A-D)/2+A;
    [L,M,K].forEach((ink,i)=>{c.fillStyle=ink;word(c,el.textContent,r.left-b.left+OFF[i][0]*s*k,y+OFF[i][1]*s*k*.8,ls)})}};
const paint=()=>{if(!base)return;const at=Math.round(now*2000);if(at!==baseAt){drawBase();baseAt=at}
  const {x,y,R}=wheel,s=now*Math.max(R*.2,Math.min(20,W*.0135)*.9);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);g.drawImage(base,0,0);g.setTransform(d,0,0,d,0,0);
  if(T<.99){g.globalCompositeOperation='multiply';g.globalAlpha=1-T;plates.forEach((p,i)=>{g.save();g.translate(x+OFF[i][0]*s,y+OFF[i][1]*s);g.rotate(rot*.6+OFF[i][2]*now);g.drawImage(p,-p.S/2,-p.S/2,p.S,p.S);g.restore()});g.globalCompositeOperation='source-over'}
  if(T>.01){const r=R*.8;g.globalAlpha=T;g.strokeStyle=K;g.lineWidth=R*.13;g.beginPath();g.arc(x,y,r,0,TAU);g.moveTo(x-r*1.42*T,y);g.lineTo(x+r*1.42*T,y);g.stroke()}
  g.globalAlpha=1};
const tell=()=>{const s=off()?'It runs true.':`${(now*4).toFixed(1)} mm out.`;hero.classList.toggle('is-true',now<.5);if(s!==msg)say.textContent=msg=s};
const size=()=>{d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;const b=cv.getBoundingClientRect(),r=btn.getBoundingClientRect();wheel={x:r.left-b.left+r.width/2,y:r.top-b.top+r.height/2,R:r.width/2};
  cv.width=Math.round(W*d);cv.height=Math.round(H*d);base=canvas(cv.width,cv.height);baseAt=-1;plates=makeWheel();scene=makeScene();paint();hero.classList.add('is-printed')};

const jump=()=>{if(still.matches){now=e;T=off()?1:0;paint()}tell()};
const go=()=>{if(e<=0){e=1;if(!still.matches)setTimeout(()=>auto=true,900)}else if(still.matches)e=0;else auto=true;jump()};
/* a turn and a quarter by hand brings everything home; let go early and it keeps turning */
let grip=null,turned=0;const angle=v=>{const r=btn.getBoundingClientRect();return Math.atan2(v.clientY-r.top-r.height/2,v.clientX-r.left-r.width/2)};
btn.addEventListener('pointerdown',v=>{if(v.button)return;grip=angle(v);turned=0;btn.setPointerCapture(v.pointerId)});
btn.addEventListener('pointermove',v=>{if(grip===null)return;const a=angle(v);let t=a-grip;t-=TAU*Math.round(t/TAU);grip=a;turned+=Math.abs(t);if(turned>.12){auto=false;rot+=t/.6;e=clamp(e-Math.abs(t)/(TAU*1.25),0,1);held=0;jump()}});
const release=()=>{if(grip!==null&&turned>.12&&e>0)go();grip=null};
btn.addEventListener('pointerup',release);btn.addEventListener('pointercancel',release);
btn.addEventListener('click',()=>{if(turned<=.12)go();turned=0});

let last=0;const tick=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;requestAnimationFrame(tick);if(still.matches||!base)return;
  const b=cv.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;
  rot+=dt*(auto?1.6:.22);if(auto){e=Math.max(0,e-dt/1.9);if(!e)auto=false}
  now+=(e-now)*Math.min(1,dt*4.5);
  if(off()){held+=dt;if(held>12&&grip===null){e=1;held=0}}else held=0;
  T+=((off()&&held>1.8?1:0)-T)*Math.min(1,dt*2);tell();paint()};
tell();
let wait=0;const fit=()=>{clearTimeout(wait);wait=setTimeout(size,base?120:0)};
Promise.all([document.fonts.load('500 100px Newsreader'),document.fonts.ready,...['library','show','yard'].map(load)]).catch(()=>{}).then(()=>{size();new ResizeObserver(fit).observe(cv);requestAnimationFrame(tick)});

fetch('sitemap.xml').then(r=>r.ok?r.text():Promise.reject()).then(x=>{const s=[...x.matchAll(/<lastmod>(\d{4}-\d{2}-\d{2})/g)].map(m=>m[1]).sort().pop();if(!s)return;const [y,m,k]=s.split('-').map(Number);
  document.getElementById('tended').textContent='Last tended '+new Date(y,m-1,k).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+'.'}).catch(()=>{});
}
