'use strict';

const root = document.getElementById('street-score');
const byId = id => root.querySelector(`#${id}`);
const listeners = [
  { id: 'a', name: 'Rhythm A · Rim & shaker', track: 'rim', pan: -.18 },
  { id: 'b', name: 'Rhythm B · Vibraphone', track: 'vibes', pan: .18 },
];

function initialSet() {
  return {
    permit: true, projection: false, ended: false, bars: 0, wallBars: 0,
    offered: new Set(), live: new Set(), played: new Set(),
    log: [{ bar: 0, message: 'Steward cleared the wall for this set.' }],
  };
}

let state = initialSet();
const barSeconds = 4 * 60 / 96;
const phraseBars = 16;
const tracks = [{ id: 'backing', track: 'backing', pan: 0 }, ...listeners];
const audioStatus = byId('audio-status');
let context;
let bufferPromise;
let playback;
let audioMode;
let audioVersion = 0;
let liveTimer;
let pendingCue = false;

function record(message) {
  state.log.unshift({ bar: state.bars, message });
  state.log.length = Math.min(state.log.length, 6);
}

function setAudioStatus(message = '', mode) {
  audioMode = mode;
  audioStatus.textContent = message;
  audioStatus.hidden = !message;
  byId('listen-groove').textContent = mode === 'groove' ? 'Stop listening' : 'Listen to the track';
  byId('play-live').textContent = mode === 'live' ? 'Pause set' : 'Play live set';
  byId('preview-replay').textContent = mode === 'replay' ? 'Stop replay' : 'Listen to replay';
}

function finishSound() {
  audioVersion += 1;
  clearTimeout(liveTimer);
  pendingCue = false;
  if (playback) {
    const { sources, gain } = playback;
    const now = context.currentTime;
    gain.gain.cancelAndHoldAtTime(now);
    gain.gain.linearRampToValueAtTime(0, now + .012);
    for (const source of sources) source.stop(now + .013);
    playback = undefined;
  }
  setAudioStatus();
  render();
}

function loadScore() {
  bufferPromise ??= Promise.all(tracks.map(async ({ track }) => {
    const response = await fetch(`assets/street-score/after-hours-${track}.flac`);
    if (!response.ok) throw new Error(`Could not load ${track}`);
    return context.decodeAudioData(await response.arrayBuffer());
  })).catch(error => {
    bufferPromise = undefined;
    throw error;
  });
  return bufferPromise;
}

async function playScore(ids, firstBar, bars, mode) {
  finishSound();
  const version = audioVersion;
  const live = mode === 'live';
  const message = {
    replay: 'Playing the cleared replay',
    groove: 'Playing the full arrangement',
    live: 'Live set playing',
    bar: `Playing bar ${firstBar + 1}`,
  }[mode];
  setAudioStatus('Loading music…', mode);
  render();
  try {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    context ??= new AudioEngine();
    const [, buffers] = await Promise.all([context.resume(), loadScore()]);
    if (version !== audioVersion) return;

    const start = context.currentTime + .048;
    const offset = (firstBar % phraseBars) * barSeconds;
    const duration = bars * barSeconds;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(.9, start + .008);
    if (!live) {
      gain.gain.setValueAtTime(.9, start + duration - .02);
      gain.gain.linearRampToValueAtTime(0, start + duration);
    }
    gain.connect(context.destination);
    const sources = new Set();
    const levels = new Map();
    playback = { sources, gain, levels };
    for (const [index, { id, pan }] of tracks.entries()) {
      if (!live && mode !== 'groove' && id !== 'backing' && !ids.includes(id)) continue;
      const source = context.createBufferSource();
      source.buffer = buffers[index];
      source.loop = true;
      const level = context.createGain();
      const delayBars = id === 'a' ? 2 : 4;
      level.gain.value = Number(id === 'backing' || (mode !== 'groove' && ids.includes(id)));
      if (mode === 'groove' && id !== 'backing') {
        level.gain.setValueAtTime(0, start + delayBars * barSeconds);
        level.gain.linearRampToValueAtTime(1, start + delayBars * barSeconds + .085);
      }
      levels.set(id, level);
      level.connect(gain);
      let panner;
      if (pan && context.createStereoPanner) {
        panner = context.createStereoPanner();
        panner.pan.value = pan;
        source.connect(panner).connect(level);
      } else {
        source.connect(level);
      }
      sources.add(source);
      source.addEventListener('ended', () => {
        source.disconnect();
        panner?.disconnect();
        level.disconnect();
        sources.delete(source);
        if (sources.size) return;
        gain.disconnect();
        if (version !== audioVersion) return;
        playback = undefined;
        setAudioStatus();
      }, { once: true });
      if (live) source.start(start, offset);
      else source.start(start, offset, duration);
    }
    setAudioStatus(message, mode);
    if (live) scheduleDownbeat(start, version);
    render();
  } catch {
    if (version === audioVersion) {
      finishSound();
      setAudioStatus('Music could not start. Try listening again.');
    }
  }
}

function scheduleDownbeat(at, version) {
  liveTimer = setTimeout(() => {
    if (version !== audioVersion) return;
    const cue = pendingCue;
    pendingCue = false;
    nextBar(cue, true);
    scheduleDownbeat(at + barSeconds, version);
  }, Math.max(0, (at - context.currentTime) * 1000));
}

function listen(ids, mode) {
  if (audioMode === mode) {
    finishSound();
    return;
  }
  byId('sound').checked = true;
  void playScore(ids, 0, phraseBars, mode);
}

function offer(id) {
  if (state.ended || state.live.has(id) || state.offered.has(id)) return;
  state.offered.add(id);
  record(`Listener ${id.toUpperCase()} offered a loop for live use.`);
  render();
}

function nextBar(cue, continuous = false) {
  if (state.ended) return;
  const newlyCued = cue ? [...state.offered] : [];
  if (cue) {
    for (const id of newlyCued) state.live.add(id);
    state.offered.clear();
    state.projection = state.permit && state.live.size > 0;
  }
  if (!continuous && state.live.size === 0) return;

  state.bars += 1;
  if (continuous && newlyCued.length) {
    for (const id of newlyCued) {
      const level = playback.levels.get(id);
      level.gain.setTargetAtTime(1, context.currentTime, .009);
    }
  }
  for (const id of state.live) state.played.add(id);
  if (state.projection) state.wallBars += 1;
  if (newlyCued.length) record(`Performer cued ${newlyCued.map(id => id.toUpperCase()).join(' and ')} on the downbeat.`);
  if (state.live.size) record(state.projection ? 'Loop played on the wall and live speaker.' : 'Loop played on the live speaker only.');
  render();
  if (!continuous && byId('sound').checked) void playScore([...state.live], state.bars - 1, 1, 'bar');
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
  const running = audioMode === 'live';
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
  byId('speaker-status').textContent = (running && playback) || isLive ? 'Playing' : 'Off';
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
  byId('play-live').disabled = state.ended;
  byId('cue').textContent = pendingCue ? 'Cue queued' : 'Cue next bar';
  byId('cue').disabled = state.ended || pendingCue || (state.offered.size === 0 && !(isLive && state.permit && !state.projection));
  byId('advance').disabled = running || !isLive;
  byId('end').disabled = state.ended || state.bars === 0;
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
byId('play-live').addEventListener('click', () => {
  if (audioMode === 'live') {
    // A paused set needs a fresh cue before it projects again.
    state.projection = false;
    finishSound();
    return;
  }
  byId('sound').checked = true;
  void playScore([...state.live], state.bars, phraseBars, 'live');
});
byId('cue').addEventListener('click', () => {
  if (audioMode === 'live') {
    pendingCue = true;
    render();
  } else {
    nextBar(true);
  }
});
byId('advance').addEventListener('click', () => nextBar(false));
byId('revoke').addEventListener('click', () => setPermit(false));
byId('restore').addEventListener('click', () => setPermit(true));
byId('end').addEventListener('click', end);
byId('sound').addEventListener('change', () => {
  if (byId('sound').checked) return;
  if (audioMode === 'live') state.projection = false;
  finishSound();
});
byId('listen-groove').addEventListener('click', () => {
  if (audioMode === 'live') state.projection = false;
  listen([], 'groove');
});
byId('preview-replay').addEventListener('click', () => listen(replayIds(), 'replay'));
byId('reset').addEventListener('click', () => {
  finishSound();
  state = initialSet();
  byId('replay-a').checked = true;
  byId('replay-b').checked = false;
  render();
});
render();
byId('street-score-engine').hidden = false;
