import { changeMember, initialState, people, permissionsFor, roomLabel, rooms } from './home-state.js';

const lab = document.querySelector('#composable-home');
const get = id => document.getElementById(id);
const stage = get('scene-stage');
const selector = get('room-select');
const report = get('access-result');
const actors = [...lab.querySelectorAll('[data-person]')];
const views = [...lab.querySelectorAll('[data-view]')];
const routes = [...lab.querySelectorAll('[data-route]')];
const occupancyButton = get('change-member');
const outcomes = {
  transfer: {
    caption: 'Residents take over. The bay docks downstairs.',
    alt: 'The bay has moved to the lower dock. The former upper position is empty.',
    operator: 'Resident co-op',
    space: 'The bay can move between prepared docks.',
    why: 'The co-op can run the dock offline, issue new keys and appoint another maintainer.',
  },
  park: {
    caption: 'The provider keeps operating the dock. The bay stays upstairs.',
    alt: 'A mechanical pin locks the bay at the upper dock. The lower dock is empty.',
    operator: 'Service provider',
    space: 'The bay stays in place and remains bookable.',
    why: 'Repeated transfers miss the downtime target or obstruct the exit route.',
  },
};

let state = { ...initialState };
let view = 'sketch';
let scene;
let sceneRequest;
const roomPlan = get('floor-plan');

for (const [key, room] of Object.entries(rooms)) {
  const option = new Option(room.label, key);
  selector.add(option);
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.room = key;
  button.addEventListener('click', () => selectRoom(key));
  roomPlan.append(button);
}

function selectRoom(room) {
  state.room = room;
  render();
}

function render() {
  const active = state.person === 'owner' || state[state.person] === 'active';
  occupancyButton.hidden = state.person === 'owner';
  occupancyButton.textContent = active ? 'Check out' : 'Join the household';
  const status = state.person === 'owner' ? 'Resident' : {
    absent: 'Has not joined', departed: 'Checked out', active: state.person === 'team' ? 'Twelve-week stay' : 'Sharing the home',
  }[state[state.person]];
  get('member-status').textContent = `${people[state.person].name} · ${status}`;
  for (const button of actors) button.setAttribute('aria-pressed', String(button.dataset.person === state.person));
  for (const option of selector.options) option.textContent = roomLabel(option.value, state);
  selector.value = state.room;
  for (const button of stage.querySelectorAll('[data-room]')) {
    const key = button.dataset.room;
    button.textContent = roomLabel(key, state);
    button.dataset.access = permissionsFor(state, state.person, key)[0].value;
    button.setAttribute('aria-pressed', String(key === state.room));
  }
  const permissions = permissionsFor(state, state.person, state.room);
  for (const [i, row] of [...get('permission-list').children].entries()) {
    row.querySelector('strong').textContent = permissions[i].label;
    row.querySelector('strong').dataset.access = permissions[i].value;
    row.querySelector('p').textContent = permissions[i].description;
  }
  report.textContent = '';
  scene?.update({
    friendActive: state.friend === 'active', teamActive: state.team === 'active', room: state.room,
    personColor: people[state.person].color,
  });

  const checkedOut = state.team === 'departed';
  get('checkout').hidden = !checkedOut;
  for (const button of routes) button.setAttribute('aria-pressed', String(button.dataset.route === state.route));
  const outcome = outcomes[state.route];
  get('outcome').hidden = !outcome;
  if (outcome) {
    const art = get('outcome-art');
    art.src = `assets/checkout-${state.route}.webp`;
    art.alt = outcome.alt;
    get('outcome-caption').textContent = outcome.caption;
    get('outcome-operator').textContent = outcome.operator;
    get('outcome-space').textContent = outcome.space;
    get('outcome-why').textContent = outcome.why;
  }
}

function fallback() {
  get('view-message').textContent = 'The interactive plan is available on this device.';
  const threeButton = views.find(button => button.dataset.view === '3d');
  const hadFocus = document.activeElement === threeButton;
  threeButton.disabled = true;
  if (view === '3d') setView('plan');
  if (hadFocus) views.find(button => button.dataset.view === 'plan').focus();
}

function setView(next) {
  view = next;
  for (const button of views) button.setAttribute('aria-pressed', String(button.dataset.view === next));
  get('sketch-view').hidden = view !== 'sketch';
  roomPlan.hidden = view !== 'plan';
  get('scene').hidden = view !== '3d';
  get('room-labels').hidden = view !== '3d';
  if (view !== '3d' || sceneRequest) return;
  sceneRequest = import('./scene.js').then(({ createScene }) => {
    if (views.find(button => button.dataset.view === '3d').disabled) return;
    scene = createScene(get('scene'), selectRoom, fallback);
    scene.setView('sketch');
    render();
  }).catch(fallback);
}

for (const button of actors) button.addEventListener('click', () => {
  state.person = button.dataset.person;
  render();
});
for (const button of views) button.addEventListener('click', () => setView(button.dataset.view));
for (const button of routes) button.addEventListener('click', () => {
  state.route = button.dataset.route;
  render();
});
occupancyButton.addEventListener('click', () => {
  state = changeMember(state.person, state);
  const joined = state[state.person] === 'active';
  const action = state.person === 'friend'
    ? (joined ? 'Leila’s room now has a bed and storage. Her access to her room and shared spaces is active.'
      : 'Leila’s key expires and the room becomes a spare room again.')
    : (joined ? 'The work module opens. Ren can enter while the twelve-week grant is active.'
      : 'Ren’s key and room controls expire. The team retains its meeting history. Choose what happens to the dock below.');
  get('house-change').textContent = action;
  render();
});
selector.addEventListener('change', () => selectRoom(selector.value));
get('try-key').addEventListener('click', () => {
  const access = permissionsFor(state, state.person, state.room)[0];
  report.textContent = `${roomLabel(state.room, state)} · ${access.label}. ${access.description}`;
});
get('reset-home').addEventListener('click', () => {
  state = { ...initialState };
  setView('sketch');
  get('house-change').textContent = 'The spare room and flex room are ready for the next booking.';
  render();
});
setView('sketch');
render();

get('lab-controls').hidden = false;
