/* Turning the Work screens sideways: swipe, arrow keys, mouse wheel, the bar below, or the address (#instruments-intro). */
(()=>{
const $=s=>document.querySelector(s),box=$('#turn'),leaves=[...box.children],top=$('.site-top'),ticks=$('#ticks'),nx=$('#nx'),still=matchMedia('(prefers-reduced-motion: reduce)'),sheet=$('[data-sheet]');
const home={'turingpost-korea':'letters',yomisuji:'letters','parrots-to-murmuration':'paper',kinxdred:'worlds-intro',stewart:'instruments-intro',refinery:'instruments-intro',tessera:'instruments-intro',assay:'instruments-intro',nemawashi:'instruments-intro','future-insight':'signals-intro','future-insight-index':'signals-intro','home-2035-report':'signals-intro'};
const locked=()=>sheet.classList.contains('open'),width=()=>box.clientWidth,find=h=>{const id=h.replace('#','');return leaves.findIndex(l=>l.id===(home[id]||id))};
let at=0;
const go=(i,jump)=>{i=Math.max(0,Math.min(leaves.length-1,i));box.scrollTo({left:i*width(),behavior:jump||still.matches?'auto':'smooth'})};
ticks.innerHTML=leaves.map((l,i)=>`<button type="button" aria-label="${l.dataset.name}" title="${l.dataset.name}"><i></i></button>`).join('');
[...ticks.children].forEach((b,i)=>b.onclick=()=>go(i));
const mark=()=>{const l=leaves[at],n=leaves[at+1];[...ticks.children].forEach((b,i)=>b.toggleAttribute('aria-current',i===at));
  const split=l.dataset.tone==='split'&&innerWidth>820;top.style.setProperty('--top',l.dataset.tone==='split'&&!split?'#f8f6f1':l.dataset.top);top.classList.toggle('on-dark',l.dataset.tone==='dark');top.classList.toggle('links-light',split);
  nx.innerHTML=`Next<span class="name">: ${n?n.dataset.name:'About'}</span>`;nx.href=n?'#'+n.id:'about.html';
  if(!locked())try{history.replaceState(null,'',at?'#'+l.id:location.pathname+location.search)}catch{}};
window.TMWork={hash:()=>at?'#'+leaves[at].id:''};
box.addEventListener('scroll',()=>{const i=Math.round(box.scrollLeft/width());if(i!==at){at=i;mark()}},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.dataset.open||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const i=find(a.getAttribute('href'));if(i<0)return;e.preventDefault();go(i)});
$('#start').onclick=()=>go(0);
addEventListener('keydown',e=>{if(locked()||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight'||e.key==='PageDown'&&!room(1)){e.preventDefault();go(at+1)}if(e.key==='ArrowLeft'||e.key==='PageUp'&&!room(-1)){e.preventDefault();go(at-1)}});
/* a wheel turns the screen only once there is nothing left to read below, one screen per push */
const room=d=>{const p=leaves[at].firstElementChild;return d>0?p.scrollTop+p.clientHeight<p.scrollHeight-2:p.scrollTop>1};
let sum=0,last=0,busy=0,read=0;
box.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;const t=performance.now(),d=Math.sign(e.deltaY);if(t-last>180){sum=0;if(t>busy)busy=0;read=0}last=t;
  if(room(d)){read=1;return}e.preventDefault();if(read||busy)return;sum+=e.deltaY*(e.deltaMode?32:1);if(Math.abs(sum)>=70){sum=0;busy=t+700;go(at+d)}},{passive:false});
new ResizeObserver(()=>{box.scrollLeft=at*width();mark()}).observe(box);
addEventListener('popstate',()=>{const i=find(location.hash);go(i<0?0:i,true)});
const i=find(location.hash);if(i>0){at=i;go(i,true)}mark();
})();
