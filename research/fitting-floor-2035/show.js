"use strict";

const $ = (id) => document.getElementById(id);
const fresh = () => ({ sold: false, time: 18, licence: true, xr: false, cities: {
  seoul: { loan: null, arrival: false }, tokyo: { loan: null, arrival: false }
}});
let model = fresh();
let playing = false;
let animation = 0;
const stageEls = [...document.querySelectorAll(".stage")];
const range = $("time");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const labels = { occupied: "Original on stage", empty: "Empty-plinth score", hold: "On hold" };

const glasses = "M-50,-7 Q-47,-14 -40,-13 L-12,-10 Q-3,-10 -4,1 L-9,12 Q-13,16 -22,15 L-40,13 Q-48,11 -50,4 Z M50,-7 Q47,-14 40,-13 L12,-10 Q3,-10 4,1 L9,12 Q13,16 22,15 L40,13 Q48,11 50,4 Z M-5,-2 Q0,-7 5,-2 M-49,-7 L-61,-15 M49,-7 L61,-15";
function art(el, city) {
  const ribs = [];
  const tokyo = city === "tokyo";
  for (let i=0; i<14; i++) {
    const start = 35 + i*30;
    const bend = tokyo ? 28 : -16;
    ribs.push('<path d="M' + start + ',0 Q' + (start+bend) + ',50 ' + (357+i*6) + ',132 M' + (480-start) + ',0 Q' + (480-start-bend) + ',50 ' + (123-i*6) + ',132"/>');
  }
  const grid = Array.from({length:16}, (_,i) => '<path d="M'+(i*33-8)+',234 L'+(190+i*7)+',126"/>').join("");
  const scores = Array.from({length:9}, (_,i) => '<ellipse cx="0" cy="0" rx="'+(62+i*8)+'" ry="'+(14+i*5)+'" stroke-dasharray="'+(41+i*6)+' '+(15+i%3*8)+' '+(12+i*3)+' 33" transform="rotate('+(i*12-49)+')"/>').join("");
  const crowd = (x,y,h) => '<g transform="translate('+x+' '+y+') scale('+h+')"><circle cy="-28" r="4"/><path d="M-5 -18 Q0 -26 5 -18 L7 -8 L3 -10 L4 0 M-4 0 L-2 -10 L-7 -8Z"/></g>';
  el.innerHTML = `<svg viewBox="0 0 480 234" aria-hidden="true">
    <defs>
      <linearGradient id="ground-${city}" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#262037"/><stop offset="1" stop-color="#593c44"/></linearGradient>
      <radialGradient id="wash-${city}"><stop stop-color="#f7ba84" stop-opacity=".92"/><stop offset=".38" stop-color="#c47a57" stop-opacity=".50"/><stop offset="1" stop-color="#8b4e4d" stop-opacity="0"/></radialGradient>
      <linearGradient id="beam-${city}" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#e8aa71" stop-opacity=".06"/><stop offset="1" stop-color="#ffc287" stop-opacity=".49"/></linearGradient>
      <pattern id="grain-${city}" patternUnits="userSpaceOnUse" width="11" height="9"><path d="M1 1h2m5 1h1M4 6h2m4 1h1" stroke="#d7a597" stroke-opacity=".14" stroke-width=".5"/></pattern>
    </defs>
    <path d="M0 126h480v108H0Z" fill="url(#ground-${city})"/>
    <path d="M0 0h480v126H0Z" fill="#241b2d"/>
    <g fill="none" stroke="#a38183" stroke-width=".7" opacity=".44">${ribs}<path d="M0 118 Q240 95 480 118 M0 126 Q240 105 480 126 M0 143 Q240 109 480 143"/></g>
    <g fill="none" stroke="#a78990" stroke-width=".62" opacity=".47">${grid}<path d="M0 146H480M0 162H480M0 183H480M0 210H480"/></g>
    <rect width="480" height="234" fill="url(#grain-${city})"/>
    <g stroke="#87707b" fill="none" stroke-width="1"><path d="${tokyo ? 'M121 40Q220 2 379 44L354 62Q224 32 149 65Z M130 44Q229 14 362 47 M145 55Q231 28 353 58' : 'M94 54L181 19L301 16L393 55L355 65L302 39L180 43L131 69Z M105 54L181 27L302 24L380 52 M121 58L185 35L297 32L373 59'}"/><path d="M164 0L171 36M319 0L313 33 M205 0L204 31M275 0L278 30"/></g>
    <g class="cue-light">
      <ellipse class="wash" cx="240" cy="172" rx="183" ry="53" fill="url(#wash-${city})"/>
      <path class="beam" fill="url(#beam-${city})"/>
      <g class="rotor" fill="none" stroke-width="2" stroke="#201824" opacity=".84">${scores}</g>
      <g class="absence" fill="none" stroke="#e0a372" stroke-width="2.1" opacity=".8"><path d="M224 154C193 155 177 165 177 173 S204 189 228 189 M255 154C285 156 303 166 303 173 S275 188 253 190"/><path d="M221 151C183 154 158 165 157 172 M260 151C297 154 322 165 323 172" stroke-width=".9"/></g>
      <g class="cast" stroke="#241628" stroke-width="5.3" stroke-linejoin="round" fill="#2b1c2e"><path d="${glasses}"/></g>
    </g>
    <g fill="#15111b" stroke="#a58079" stroke-width=".82" opacity=".94">
      <path d="M115 51 l13 3 l8 12 l-10 5 l-10 -8Z M351 55 l15 -3 l1 12 l-13 7 l-6 -8Z M228 34 l28 1 l3 12 l-19 5 l-15 -8Z"/>
      ${crowd(66,192,1.05)}${crowd(87,181,.88)}${crowd(101,189,1)}${crowd(123,181,.85)}${crowd(145,183,.75)}
      ${crowd(327,184,.75)}${crowd(353,190,.89)}${crowd(382,180,.91)}${crowd(403,194,1.13)}${crowd(423,185,.93)}
    </g>
    <path d="M208 158L227 166H266L254 157Z" class="top" fill="#a27763" stroke="#d8b0a0" stroke-width=".8"/>
    <path d="M208 158l19 8v26l-19 -8Z M227 166h39v25l-39 1Z" fill="#322430" stroke="#927078" stroke-width=".8"/>
    <path d="M219 187l-2 -24m-4 24l-1 -26m18 27 29 -1m-28 -3 30 -3m-30 -7 28 1" fill="none" stroke="#b3948b" opacity=".4" stroke-width=".5"/>
    <g class="item" transform="translate(238 154) scale(.55)" fill="#3b2637" stroke="#f6cc91" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${glasses}"/></g>
    <g class="trace" transform="translate(240 147)" stroke="#bae8eb" fill="none" stroke-dasharray="3 5"><path d="M-25 -15Q-14 -21 3 -17L24 -15 M-30 7Q-11 15 24 7 M-27 -12v4 M27 -12v4"/><ellipse rx="32" ry="17" opacity=".5"/></g>
    <path d="M24 202l54 0m-54 5h21 M412 202h44m-18 5h18" fill="none" stroke="#a58686" stroke-opacity=".6" stroke-width=".65"/>
  </svg>`;
  return Object.fromEntries(["cue-light","wash","beam","rotor","absence","cast","item","trace","top"].map(k=>[k,el.querySelector("."+k)]));
}
const cache = stageEls.map(el=>({el, city:el.dataset.city, drawing:art(el.querySelector(".art"),el.dataset.city), arrival:el.querySelector("[data-arrival]"), field:el.querySelector("fieldset")}));

function branch(city) {
  const s=model.cities[city];
  if (city==="tokyo" && !model.licence) return "hold";
  if ((!model.sold && city==="seoul") || (model.sold && s.loan==="yes" && s.arrival)) return "occupied";
  return "empty";
}
function describe(city, scene) {
  const state=model.cities[city];
  if(scene==="hold") return "Score licence unavailable. Neutral light only.";
  if(!model.sold) return city==="seoul"?"The original casts a real shadow.":"The licensed score circles the empty plinth.";
  if(scene==="occupied") return "The loaned original casts its shadow. The sale still stands.";
  if(state.loan==="yes") return "Loan granted. The plinth stays empty until the frame arrives.";
  if(state.loan==="no") return "Loan declined. The shadows turn around the space left behind.";
  return "No loan granted. The authorised empty-plinth version runs.";
}
function draw(time) {
  const turn=Math.max(0,Math.min(1,(time-24)/13));
  const stageTime= time<8 ? .42+(time/8)*.35 : time<=37 ? .77+(time-8)*.006 : 1-((time-37)/8)*.55;
  for (const {city,drawing:d} of cache) {
    const s=branch(city), occupied=s==="occupied", enabled=s!=="hold";
    const offset=city==="tokyo" ? 17 : 0;
    const spread=occupied ? 36+turn*12 : 89-turn*13;
    d["cue-light"].style.display=enabled ? "" : "none";
    d.wash.setAttribute("opacity",String(stageTime));
    d.rotor.setAttribute("transform","translate(240 173) scale(1 .59) rotate("+((city==="tokyo"?-19:1)+time*1.1+turn*18)+")");
    d.rotor.setAttribute("opacity",String(Math.max(.25,stageTime-.05)));
    const left=240-spread, right=240+spread;
    const wings=occupied ? " M"+(left-8)+" 172 Q240 161 "+(right+12)+" 177 L"+(right+7)+" 186 Q240 173 "+(left-15)+" 179Z" : "";
    d.beam.setAttribute("d","M"+(113+offset)+" 56L"+(135+offset)+" 62 "+(left+3)+" 175 "+(left-54)+" 183Z M"+(370-offset)+" 55L"+(355-offset)+" 63 "+(right-5)+" 173 "+(right+54)+" 183Z"+wings);
    d.beam.setAttribute("opacity",String(stageTime));
    d.absence.style.display=s==="empty"?"":"none";
    d.absence.setAttribute("opacity",String(stageTime));
    d.cast.style.display=occupied?"":"none";
    d.cast.setAttribute("transform","translate("+(194-turn*23)+" "+(173+turn*9)+") rotate("+(-13+time*.52+turn*8)+") scale(1.15 .34)");
    d.item.style.display=(occupied || (s==="hold"&&model.cities[city].arrival&&model.cities[city].loan==="yes"))?"":"none";
    d.trace.style.display=(s==="empty" && model.xr && time>=24 && time<37)?"":"none";
    d.top.setAttribute("fill",s==="empty"?"#4f3842":s==="hold"?"#665967":"#ad816b");
  }
  range.value=String(time);
  $("clock").textContent=Math.round(time)+" / 45 s";
}
function render(announce=false) {
  $("sale").textContent=model.sold?"Sold · the buyer owns the original":"Original for sale";
  $("buy").disabled=model.sold;
  $("buy").textContent=model.sold?"Purchased":"Buy the frame";
  $("instruction").textContent=model.sold?"The original has left Seoul. Choose a loan for each date. Confirm delivery before it can appear on a stage.":"Start with the original on the Seoul plinth. The Tokyo programme is separately licensed in the opening setup.";
  for(const {el,city,arrival,field} of cache){
    const state=model.cities[city], s=branch(city);
    el.dataset.branch=s;
    el.querySelector(".branch").textContent=labels[s];
    el.querySelector(".stage-line").textContent=describe(city,s);
    field.disabled=!model.sold;
    field.querySelectorAll("[data-loan]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.loan===state.loan)));
    arrival.disabled=!model.sold||state.loan!=="yes"||state.arrival;
    arrival.textContent=state.arrival?"Arrival confirmed":"Confirm arrival";
  }
  $("license").checked=model.licence;
  $("xr").checked=model.xr;
  draw(model.time);
  if(announce) $("status").textContent="Seoul. "+describe("seoul",branch("seoul"))+" Tokyo. "+describe("tokyo",branch("tokyo"));
}
function stop() {
  cancelAnimationFrame(animation);
  playing=false;
  $("play").textContent=reduced.matches?"Next cue":"Play cue";
}
function update() { stop(); render(true); }
$("buy").addEventListener("click",()=>{model.sold=true;update(); $("status").textContent="Frame purchased and collected. Set loan permissions for the two show dates."; cache[0].field.querySelector("button").focus();});
$("reset").addEventListener("click",()=>{model=fresh();update();$("buy").focus();});
$("license").addEventListener("change",(e)=>{model.licence=e.target.checked;update();});
$("xr").addEventListener("change",(e)=>{model.xr=e.target.checked;update();});
range.addEventListener("input",()=>{stop();model.time=Number(range.value);draw(model.time);});
for(const {el,city,arrival} of cache){
  for(const button of el.querySelectorAll("[data-loan]")){
    button.addEventListener("click",()=>{
      const s=model.cities[city];
      if (model.sold && s.loan!==button.dataset.loan) { s.loan=button.dataset.loan; s.arrival=false;update(); }
    });
  }
  arrival.addEventListener("click",()=>{
    if(model.sold&&model.cities[city].loan==="yes"){
      model.cities[city].arrival=true;
      update();
      el.querySelector("[data-loan=yes]").focus();
    }
  });
}
$("play").addEventListener("click",()=>{
  if(reduced.matches){
    model.time=[0,8,24,37,45].find(t=>t>model.time)??0;
    draw(model.time);
    $("status").textContent="Cue at "+model.time+" seconds.";
    return;
  }
  if(playing){stop();return;}
  if(model.time>=45 || $("play").dataset.started!=="yes"){model.time=0;draw(0);}
  $("play").dataset.started="yes";
  playing=true;
  $("play").textContent="Pause cue";
  const start=performance.now()-model.time*1000;
  const tick=(now)=>{
    if(!playing)return;
    model.time=Math.min(45,(now-start)/1000);
    draw(model.time);
    if(model.time<45) animation=requestAnimationFrame(tick);
    else stop();
  };
  animation=requestAnimationFrame(tick);
});
reduced.addEventListener("change",stop);
stop();
render();
