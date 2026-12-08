'use strict';

const root = document.getElementById('street-score');
const byId = id => root.querySelector(`#${id}`);
const listeners = [
  { id: 'a', name: 'Rhythm A', beat: [0, 2, 5, 6], pitch: 164, lifetime: .13 },
  { id: 'b', name: 'Rhythm B', beat: [1, 3, 4, 7], pitch: 358, lifetime: .075 },
];

function initialSet() {
  return {
    permit: true, projection: false, ended: false, bars: 0, wallBars: 0,
    offered: new Set(), live: new Set(), played: new Set(),
    log: [{ bar: 0, message: 'Steward cleared the wall for this set.' }],
  };
}

let state = initialSet();
let context;
const notes = new Set();
let audioVersion = 0;

function record(message) {
  state.log.unshift({ bar: state.bars, message });
  state.log.length = Math.min(state.log.length, 6);
}

function finishSound() {
  audioVersion += 1;
  for (const tone of notes) tone.stop();
  notes.clear();
}

async function playBar(ids) {
  if (!byId('sound').checked) return;
  finishSound();
  const version = audioVersion;
  context ??= new AudioContext();
  await context.resume();
  if (version !== audioVersion) return;
  const start = context.currentTime + .025;
  for (const listener of listeners.filter(item => ids.includes(item.id))) {
    for (const beat of listener.beat) {
      const position = start + .18 * beat;
      const tone = context.createOscillator();
      const level = context.createGain();
      tone.type = listener.id === 'a' ? 'sine' : 'triangle';
      tone.frequency.setValueAtTime(listener.pitch, position);
      tone.frequency.exponentialRampToValueAtTime(listener.pitch * .66, position + listener.lifetime);
      level.gain.setValueAtTime(.0001, position);
      level.gain.exponentialRampToValueAtTime(.09, position + .012);
      level.gain.exponentialRampToValueAtTime(.0001, position + listener.lifetime);
      tone.connect(level).connect(context.destination);
      tone.start(position);
      tone.stop(position + listener.lifetime + .015);
      notes.add(tone);
      tone.addEventListener('ended', () => { notes.delete(tone); tone.disconnect(); level.disconnect(); });
    }
  }
}

function offer(id) {
  if (state.ended || state.live.has(id) || state.offered.has(id)) return;
  state.offered.add(id);
  record(`Listener ${id.toUpperCase()} offered a loop for live use.`);
  render();
}

function nextBar(cue) {
  if (state.ended) return;
  const newlyCued = cue ? [...state.offered] : [];
  if (cue) {
    for (const id of newlyCued) state.live.add(id);
    state.offered.clear();
    state.projection = state.permit && state.live.size > 0;
  }
  if (state.live.size === 0) return;

  state.bars += 1;
  for (const id of state.live) state.played.add(id);
  if (state.projection) state.wallBars += 1;
  if (newlyCued.length) record(`Performer cued ${newlyCued.map(id => id.toUpperCase()).join(' and ')} on the downbeat.`);
  record(state.projection ? 'Loop played on the wall and live speaker.' : 'Loop played on the live speaker only.');
  render();
  void playBar([...state.live]);
}

function setPermit(permit) {
  if (state.ended || permit === state.permit) return;
  state.permit = permit;
  state.projection = false;
  record(permit ? 'Steward restored wall access. Awaiting the performer’s cue.' : 'Steward revoked wall access. The projector stopped.');
  render();
}

function end() {
  if (state.ended || state.bars === 0) return;
  state.ended = true;
  state.projection = false;
  finishSound();
  record(`Performer closed the set after ${state.wallBars} wall ${state.wallBars === 1 ? 'bar' : 'bars'}.`);
  render();
}

function replayIds() {
  return listeners.filter(item => state.played.has(item.id) && byId(`replay-${item.id}`).checked).map(item => item.id);
}

function render() {
  const isLive = !state.ended && state.live.size > 0;
  const replay = state.ended ? replayIds() : [];
  const frame = state.projection ? 'live' : isLive ? 'speaker' : 'off';
  const caption = {
    off: state.ended ? ['Set ended', 'The projection and speaker are off. Open the replay section to see which contributions were cleared.'] : ['Wall available for a cue', 'The dashed rectangle marks the agreed projection area. Offer a loop to bring the layer into the set.'],
    live: ['The layer is running on the wall', 'The cyan patch is the authorised projection. The same rhythm also plays on the venue speaker.'],
    speaker: ['The set continues on the speaker', 'The wall projection is off. The performer can continue on the permitted local speaker.'],
  }[frame];
  byId('drawing').dataset.frame = frame;
  byId('scene-title').textContent = frame === 'off' && !state.ended && !state.permit ? 'Wall permit withheld' : caption[0];
  byId('scene-description').textContent = frame === 'off' && !state.ended && !state.permit ? 'The performer can cue a contribution on the speaker. Wall projection requires the steward’s permission and a cue.' : caption[1];
  byId('wall-status').textContent = state.projection ? 'On' : 'Off';
  byId('speaker-status').textContent = isLive ? 'Playing' : 'Off';
  byId('wall-bars').textContent = state.wallBars;
  byId('set-status').textContent = state.ended ? 'Closed' : state.bars ? `Bar ${state.bars}` : 'Ready';
  byId('set-status').dataset.on = isLive;
  byId('permit-status').textContent = state.permit ? 'Granted' : 'Revoked';
  byId('permit-status').dataset.on = state.permit;
  byId('permit-detail').textContent = state.permit && isLive && !state.projection ? 'Wall access is granted. The performer must cue it again.' : 'The wall permit controls projection. Replay requires each contributor’s permission.';

  for (const item of listeners) {
    const id = item.id;
    byId(`status-${id}`).textContent = state.played.has(id) ? (state.ended ? 'Played in set' : 'In the live mix') : state.offered.has(id) ? 'Waiting for cue' : 'Ready to offer';
    byId(`offer-${id}`).disabled = state.ended || state.offered.has(id) || state.live.has(id);
    byId(`replay-${id}`).disabled = state.ended;
  }
  byId('cue').disabled = state.ended || (state.offered.size === 0 && !(isLive && state.permit && !state.projection));
  byId('advance').disabled = !isLive;
  byId('end').disabled = state.ended || !isLive;
  byId('revoke').disabled = state.ended || !state.permit;
  byId('restore').disabled = state.ended || state.permit;

  byId('events').replaceChildren(...state.log.map(entry => {
    const item = document.createElement('li');
    const bar = document.createElement('span');
    bar.className = 'event-bar';
    bar.textContent = `Bar ${entry.bar}`;
    item.append(bar, entry.message);
    return item;
  }));
  byId('replay-summary').textContent = state.ended ? (replay.length ? 'Cleared contributions from this set:' : 'No contribution was cleared for replay.') : 'End the set to see which played contributions can be replayed.';
  byId('replay-list').replaceChildren(...listeners.filter(item => replay.includes(item.id)).map(item => {
    const li = document.createElement('li');
    li.textContent = item.name;
    return li;
  }));
  byId('preview-replay').hidden = replay.length === 0;
}

byId('offer-a').addEventListener('click', () => offer('a'));
byId('offer-b').addEventListener('click', () => offer('b'));
for (const item of listeners) {
  const box = byId(`replay-${item.id}`);
  box.addEventListener('change', () => {
    record(`Listener ${item.id.toUpperCase()} ${box.checked ? 'allows' : 'withholds'} replay.`);
    render();
  });
}
byId('cue').addEventListener('click', () => nextBar(true));
byId('advance').addEventListener('click', () => nextBar(false));
byId('revoke').addEventListener('click', () => setPermit(false));
byId('restore').addEventListener('click', () => setPermit(true));
byId('end').addEventListener('click', end);
byId('sound').addEventListener('change', () => { if (!byId('sound').checked) finishSound(); });
byId('preview-replay').addEventListener('click', () => {
  byId('sound').checked = true;
  void playBar(replayIds());
});
byId('reset').addEventListener('click', () => {
  finishSound();
  state = initialSet();
  byId('replay-a').checked = true;
  byId('replay-b').checked = false;
  render();
});
render();
byId('street-score-engine').hidden = false;
