'use strict';

const dial = document.querySelector('.work-practices');
const stage = document.querySelector('.work-stage');
const tv = document.querySelector('.work-tv');
const knob = tv.querySelector('.work-knob');
const readout = tv.querySelector('.work-channel-readout');
const notch = 55;
const channels = [...dial.querySelectorAll('[data-work-channel]')];
const panels = channels.map(link => document.getElementById(link.dataset.workChannel));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;
let panelMotion;
let tuningTimer;
let gesture;
let suppressTapUntil = 0;
let rotation;
let lastScroll = -Infinity;
let scrollDistance = 0;
let scrolled = false;

function tune(index, move, writeHash, step = index - current) {
  if (index < 0 || index >= panels.length || index === current) return;
  const direction = Math.sign(step);
  current = index;
  stage.dataset.tuned = '';
  readout.value = `CH ${String(index + 1).padStart(2, '0')}`;
  readout.setAttribute('aria-label', `Current channel · ${channels[index].dataset.workChannel.replace('-intro', '')}`);
  knob.style.setProperty('--turn', `${notch * (index - 1)}deg`);
  panelMotion?.cancel();
  clearTimeout(tuningTimer);
  stage.classList.remove('work-tuning');
  for (const [i, panel] of panels.entries()) {
    panel.hidden = i !== current;
    if (i === current) channels[i].setAttribute('aria-current', 'location');
    else channels[i].removeAttribute('aria-current');
  }
  if (writeHash) history.pushState(null, '', channels[current].hash);
  if (move && !reduceMotion.matches) {
    stage.classList.add('work-tuning');
    tuningTimer = setTimeout(() => stage.classList.remove('work-tuning'), 285);
    const distance = Math.min(stage.clientWidth * .22, 190);
    panelMotion = panels[current].animate([
      { transform: `translateX(${direction * distance}px)`, opacity: .15, filter: 'blur(3px)' },
      { transform: `translateX(${direction * 15}px)`, opacity: .98, filter: 'blur(0)', offset: .67 },
      { transform: 'translateX(0)', opacity: 1, filter: 'blur(0)' }
    ], { duration: 280, easing: 'cubic-bezier(.18,.74,.26,1)' });
  }
}

function channelFromLocation() {
  const target = document.getElementById(location.hash.slice(1));
  if (target) {
    const containing = panels.findIndex(panel => panel.contains(target));
    if (containing !== -1) return containing;
    const shelf = target.dataset.shelf;
    const detailChannel = channels.findIndex(link => link.dataset.workChannel === shelf + '-intro');
    if (detailChannel !== -1) return detailChannel;
  }
  return 0;
}

for (const [i,link] of channels.entries()) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    tune(i, true, true);
  });
}

function turn(step) {
  const index = (current + step + channels.length) % channels.length;
  tune(index, true, true, step);
}

function pointerAngle(event, center) {
  return Math.atan2(event.clientY - center.y, event.clientX - center.x) * 180 / Math.PI;
}

knob.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  const box = knob.getBoundingClientRect();
  const center = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  rotation = {
    id: event.pointerId, center, angle: pointerAngle(event, center),
    horizontal: Math.hypot(event.clientX - center.x, event.clientY - center.y) < 14,
    x: event.clientX, delta: 0, moved: false
  };
  knob.setPointerCapture(event.pointerId);
  knob.dataset.turning = '';
});

knob.addEventListener('pointermove', event => {
  if (rotation?.id !== event.pointerId) return;
  const angle = pointerAngle(event, rotation.center);
  const change = rotation.horizontal ? (event.clientX - rotation.x) * 1.65
    : (angle - rotation.angle + 540) % 360 - 180;
  rotation.angle = angle;
  rotation.x = event.clientX;
  rotation.delta += change;
  if (Math.abs(rotation.delta) > 8) rotation.moved = true;
  if (Math.abs(rotation.delta) >= notch) {
    const steps = Math.trunc(rotation.delta / notch);
    rotation.delta -= steps * notch;
    turn(Math.sign(steps));
  }
  knob.style.setProperty('--turn', `${notch * (current - 1) + rotation.delta}deg`);
});

function releaseDial(event) {
  if (rotation?.id !== event.pointerId) return;
  if (rotation.moved) suppressTapUntil = performance.now() + 200;
  rotation = undefined;
  delete knob.dataset.turning;
  knob.style.setProperty('--turn', `${notch * (current - 1)}deg`);
}

knob.addEventListener('pointerup', releaseDial);
knob.addEventListener('lostpointercapture', releaseDial);
knob.addEventListener('click', event => {
  if (event.detail === 0 || performance.now() >= suppressTapUntil) turn(1);
});
knob.addEventListener('wheel', event => {
  if (event.ctrlKey) return;
  event.preventDefault();
  const now = performance.now();
  if (now - lastScroll > 150) {
    scrollDistance = 0;
    scrolled = false;
  }
  lastScroll = now;
  if (scrolled) return;
  const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
  scrollDistance += delta * (event.deltaMode ? 32 : 1);
  if (Math.abs(scrollDistance) >= 26) {
    scrolled = true;
    turn(Math.sign(scrollDistance));
  }
}, { passive: false });
knob.addEventListener('keydown', event => {
  if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
  event.preventDefault();
  turn(['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1);
});

dial.addEventListener('keydown', event => {
  const { key } = event;
  if (key === 'ArrowRight' || key === 'ArrowLeft') turn(key === 'ArrowRight' ? 1 : -1);
  else if (/^[1-3]$/.test(key)) tune(Number(key) - 1, true, true);
  else return;
  event.preventDefault();
  channels[current].focus({ preventScroll: true });
});

stage.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch' && event.isPrimary) {
    gesture = {id:event.pointerId, x:event.clientX, y:event.clientY};
  }
});
stage.addEventListener('pointercancel', () => { gesture = undefined; });
stage.addEventListener('pointerup', event => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  gesture = undefined;
  if (Math.abs(dx) < 58 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
  suppressTapUntil = performance.now() + 400;
  turn(dx < 0 ? 1 : -1);
});
stage.addEventListener('click', event => {
  if (event.detail && performance.now() < suppressTapUntil) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

window.addEventListener('hashchange', () => tune(channelFromLocation(), true, false));
window.addEventListener('popstate', () => tune(channelFromLocation(), true, false));
tune(channelFromLocation(), false, false);
tv.dataset.ready = '';
knob.hidden = false;
readout.hidden = false;
tv.querySelector('#work-tuning-help').hidden = false;
tv.querySelector('.work-vents').hidden = false;
