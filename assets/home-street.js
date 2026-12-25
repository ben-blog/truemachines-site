/* The street of 2035. town(year) draws every place between how it stands in 2026 and how its Future Insight report leaves it in 2035.
   A new report takes the empty lot: add its drawing to town(), a .hit area and a line in .lots in index.html. */
{
const $=s=>document.getElementById(s), still=matchMedia('(prefers-reduced-motion: reduce)');
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), TAU=Math.PI*2;
const root=getComputedStyle(document.documentElement),v=n=>root.getPropertyValue(n).trim(),INK=v('--text-1'),LILAC=v('--accent'),DEEP=v('--accent-deep');
const L=(d,w=1.5,o=1,x='')=>`<path d="${d}" stroke-width="${w}" opacity="${o}" ${x}/>`;
const man=(x,y,h=26,lean=0,c=INK)=>`<g transform="translate(${x} ${y}) rotate(${lean}) scale(${h/26})" fill="${c}" stroke="none"><circle cy="-23.2" r="3"/><path d="M-3.6-18.6Q0-20.6 3.6-18.6L3.1-9.5 2.6 0H.6L0-8.5-.6 0H-2.6L-3.1-9.5Z"/></g>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-34M0-16L-9-27M0-21L8-31" stroke-width="1.5"/><path d="M-4-30C-20-28-22-46-10-50C-10-64 12-66 13-52C26-48 22-30 6-31" stroke-width="1.5"/></g>`;
const ease=t=>t*t*(3-2*t), G=262;
function town(y){const u=(y-2026)/9,t=ease(u),o=[];
  const p=k=>ease(clamp((u-k)/(1-k),0,1));
  /* ground, school hill between 208 and 392 */
  const hill=x=>{const a=clamp((x-212)/176,0,1);return G-t*(46*Math.exp(-((a-.4)**2)/.022)+22*Math.exp(-((a-.82)**2)/.007))*Math.sin(Math.PI*clamp(a*1.02,0,1))**.25};
  let gd=`M-60 ${G}H212`;for(let x=212;x<=388;x+=4)gd+=`L${x} ${hill(x).toFixed(1)}`;gd+=`H1220`;
  let hatch='';for(let x=-60;x<1220;x+=9){const top=x>=212&&x<=388?hill(x):G;hatch+=`M${x} ${top.toFixed(1)}l-13 ${(G+24-top).toFixed(1)}`}
  o.push(L(hatch,.8,.5),L(gd,3.5));
  /* home */
  {const s=lerp(0,44,t),m=lerp(92,64,t),k=lerp(80,118,t);
   o.push(L(`M12 ${G}V100H152V${G}M12 180H152M6 100H158`,2.5),L(`M${m} 180V${G}`,2),L(`M${k} 100V180`,2));
   o.push(`<g transform="translate(${s} 0)">`,`<path d="M112 116H150V172H112Z" fill="${LILAC}" fill-opacity="${.12+.6*t}" stroke-width="2"/>`,man(131,172,30,0,t>.5?DEEP:INK),`</g>`);
   if(t>.1)o.push(L(`M152 182L${152+s*.95} 176M152 210L${150+s} 177`,1.5,t));
   o.push(L(`M22 172H62V160H22ZM22 160V148`,1.5),L(`M${m+14} ${G}V238H${m+58}V${G}M${m+22} 238V226H${m+36}V238`,1.5),man(30,G,34),man(lerp(48,44,t),G,22),L(`M24 112H56V136H24ZM40 112V136M24 196H50V222H24Z`,1.1,.8));}
  /* school */
  {o.push(L(`M196 ${G}V204H226V${G}M190 204L234 196`,2),L(`M202 214H220V232H202Z`,1.1,.8),tree(381,hill(381),lerp(1.25,1,t)));
   for(const [a,h,d] of [[250,24,-1],[283,26,0],[318,24,1],[346,22,0]]){const sl=Math.atan2(hill(a+4)-hill(a-4),8)*57.3;o.push(man(a,hill(a),h+4,sl*.35))}
   if(t>.05){let d='';for(let x=222;x<=362;x+=4)d+=(d?'L':'M')+x+' '+(hill(x)-3).toFixed(1);o.push(L(d,4,t,`stroke="${LILAC}"`))}
   o.push(L(`M222 ${G}H372`,1.2,.75*t,'stroke-dasharray="4 5"'))}
  /* library */
  {o.push(L(`M410 ${G}V150H576V${G}M402 150L493 122L584 150Z`,2.5));
   for(let r=0;r<3;r++){let d=`M422 ${184+r*26}H470`;for(let b=0;b<9;b++)d+=`M${425+b*5} ${184+r*26}v${-(12+(b*7+r*5)%7)}`;o.push(L(d,1.4))}
   const r=lerp(3,62,t),x=lerp(520,528,t),yy=lerp(232,196,t);
   o.push(L(`M488 238H562M494 238V${G}M556 238V${G}`,2),man(482,G,34),L(`M508 236L520 232L532 236`,1.5));
   o.push(`<circle cx="${x}" cy="${yy-t*62}" r="${r}" fill="${DEEP}" stroke="${LILAC}" stroke-width="2.5"/>`);
   if(t>.25){const q=p(.35),c=x,b=yy-t*62;o.push(`<g opacity="${q}">`,L(`M${c-55} ${b+27}Q${c-24} ${b+12} ${c} ${b+25}T${c+55} ${b+26}`,2,1,`stroke="${LILAC}"`),L(`M${c-46} ${b+38}Q${c-10} ${b+28} ${c+44} ${b+38}`,1.3,.8,`stroke="${LILAC}"`),`<g stroke="${LILAC}">${tree(c-24,b+19,.85)}</g>`,man(c+10,b+22,30),man(c+26,b+22,20),`</g>`);
     o.push(L(`M520 232L${c-10} ${b+r-1}M526 232L${c+8} ${b+r-1}`,1.3,q,`stroke="${LILAC}"`))}}
  /* gathering */
  {const c=710;for(let i=1;i<=6;i++){const q=clamp(u*6.4-i+1,0,1),r=38+i*13;if(q>0)o.push(`<path d="M${c-r*1.02} ${G-26}A${r*1.02} ${r*1.25} 0 0 1 ${c+r*1.02} ${G-26}" stroke="${i%2?'#c2a0ee':INK}" stroke-width="${i%2?2.5:1.2}" ${i%2?'':'stroke-dasharray="2 5"'} pathLength="100" opacity="${q}"/>`)}
   for(let i=0;i<13;i++){const x=c-78+i*13;o.push(man(x+((i*5)%4),G,22+(i*7)%9))}
   o.push(L(`M${c-3} ${G}V${lerp(196,186,t)}H${c+3}V${G}`,2),man(c,lerp(196,186,t),30))}
  /* fitting floor */
  {const f=p(.3);
   o.push(L(`M838 ${G}V112H1000V${G}M830 112H1008M838 126H1000`,2.5));
   for(const x of [866,919,972])o.push(L(`M${x-5} 126V134H${x+5}V126`,1.6),`<path d="M${x-3} 134L${919-34+(x-919)*.2} 218H${919+34+(x-919)*.2}L${x+3} 134Z" fill="${INK}" fill-opacity=".09" stroke="none"/>`);
   o.push(L(`M889 ${G}V218H949V${G}`,2),man(856,G,30),man(870,G,26),man(983,G,30));
   /* the frame on stage is a pair of glasses; its buyer walks out wearing it */
   const lens='M548 262C552 246 566 240 590 240H672C694 240 704 250 702 272C699 306 676 326 638 326C596 326 552 312 548 262ZM892 262C888 246 874 240 850 240H768C746 240 736 250 738 272C741 306 764 326 802 326C844 326 888 312 892 262ZM702 268C710 254 730 254 738 268',
     put=(x,y,k,w,c,o=1,e='')=>`<g transform="translate(${x} ${y}) scale(${k}) translate(-720 -283)" opacity="${o}"><path d="${lens}" stroke="${c}" stroke-width="${w/k}" ${e}/></g>`;
   o.push(put(919,196,.17,1.3,INK,.8*f,'stroke-dasharray="14 18"'));
   if(f>.6)o.push(man(1040,G,46));
   o.push(put(lerp(919,1040,f),lerp(196,221,f)-Math.sin(f*Math.PI)*26,lerp(.17,.045,f),lerp(2.8,1.5,f),f>.8?DEEP:LILAC))}
  /* next lot */
  {const d=L(`M1078 ${G+4}V230M1152 ${G+4}V230`,2.5)+L(`M1078 238H1152`,1.2);o.push(d,L(`M1082 226V138H1148V226Z`,1.3,.2+.65*t,'stroke-dasharray="5 6"'))}
  $('town-art').innerHTML=`<g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 40)">${o.join('')}</g>`;$('yn').textContent=Math.floor(y+.001)}
const yr=$('y');let sweep=0;
const go=()=>{if(sweep||still.matches)return;sweep=1;const t0=performance.now();const f=t=>{if(sweep!==1)return;const q=clamp((t-t0)/4200,0,1);yr.value=2026+9*q;town(+yr.value);if(q<1)requestAnimationFrame(f);else sweep=2};requestAnimationFrame(f)};
yr.addEventListener('pointerdown',()=>sweep=2);yr.addEventListener('keydown',()=>sweep=2);yr.addEventListener('input',()=>town(+yr.value));town(+yr.value);
const so=new IntersectionObserver(e=>e[0].isIntersecting&&go(),{threshold:.6});so.observe($('town'));


/* the drawing itself opens each report, and points to its name below */
document.querySelectorAll('#town .hit').forEach(h=>{const a=document.querySelector(`.lots a[href="${h.dataset.to}"]`);
  h.addEventListener('pointerenter',()=>a.classList.add('on'));h.addEventListener('pointerleave',()=>a.classList.remove('on'));h.addEventListener('click',()=>a.click())});
}
