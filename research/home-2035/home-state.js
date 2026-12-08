// Room geometry and occupancy states are shared by the plan and Three.js view.
export const people = {
  owner: { name: 'Safa', role: 'Resident', color: '#676aa0' },
  friend: { name: 'Leila', role: 'Friend', color: '#428674' },
  team: { name: 'Ren', role: 'Project teammate', color: '#b87528' },
};

export const rooms = {
  kitchen: { label: 'Shared kitchen', point: [-4.05, -.9], bounds: [-4.05, -2.48, 3.63, 3.04], color: '#e5d6c8' },
  private: { label: 'Safa’s room', point: [-.22, -.95], bounds: [-.24, -2.48, 3.41, 3.04], color: '#d8cdf3' },
  guest: { label: 'Spare room', point: [3.57, -.93], bounds: [3.69, -2.48, 4, 3.04], color: '#e8dfda' },
  lounge: { label: 'Shared living room', point: [-3.82, 1.83], bounds: [-3.91, 1.77, 3.98, 4.48], color: '#e9dcca' },
  entry: { label: 'Entry', point: [-.36, 3.04], bounds: [-.55, 1.77, 2.63, 4.48], color: '#d6c9c4' },
  flex: { label: 'Shared flex room', point: [3.59, 2.73], bounds: [3.52, 1.77, 4.34, 4.48], color: '#e1d6f0' },
};

export const initialState = { friend: 'absent', team: 'absent', person: 'owner', room: 'flex', route: null };

export function roomLabel(room, state) {
  if (room === 'guest' && state.friend === 'active') return 'Leila’s room';
  if (room === 'flex' && state.team === 'active') return 'Project room';
  return rooms[room].label;
}

export function changeMember(person, state) {
  const leaving = state[person] === 'active';
  return {
    ...state,
    person,
    [person]: leaving ? 'departed' : 'active',
    room: person === 'friend' ? 'guest' : 'flex',
    route: person === 'team' ? null : state.route,
  };
}

const allowed = description => ({ value: 'allowed', label: 'Allowed', description });
const limited = description => ({ value: 'restricted', label: 'Limited', description });
const denied = description => ({ value: 'denied', label: 'Blocked', description });
const personal = [
  allowed('Enter your room.'), allowed('Use the room’s lights and furniture.'), allowed('Open your own records.'),
];
const privateRoom = [
  denied('Only the assigned resident can enter.'), denied('The room’s controls are private.'), denied('The room’s records are private.'),
];

export function permissionsFor(state, person, room) {
  if (person !== 'owner' && state[person] !== 'active') {
    return [
      denied(state[person] === 'departed' ? 'The house key has expired.' : 'No key has been issued.'),
      denied('Device controls require an active grant.'),
      denied(person === 'team' && state.team === 'departed'
        ? 'The team keeps its own meeting history outside the house.'
        : 'Household records are available only to authorised members.'),
    ];
  }

  const teammate = person === 'team';
  if (room === 'private') return person === 'owner' ? personal : privateRoom;
  if (room === 'guest') {
    if (state.friend === 'active') return person === 'friend' ? personal : privateRoom;
    return person === 'owner'
      ? [allowed('Enter the spare room.'), allowed('Use the lights and ventilation.'), denied('There are no shared records here.')]
      : privateRoom;
  }
  if (room === 'entry') return [
    teammate ? limited('Entry is granted for the twelve-week stay.') : allowed('Enter while resident.'),
    teammate ? denied('Residents issue other people’s keys.') : limited('Review your own entry settings.'),
    teammate ? denied('Other people’s arrivals are private.') : limited('Review your own entry history.'),
  ];
  if (room === 'flex' && state.team === 'active') return teammate ? [
    limited('Enter during the twelve-week project.'),
    allowed('Use the task lighting and project display.'),
    limited('Open only records shared by your team.'),
  ] : [
    limited('Enter during hours agreed with the team.'),
    limited('Use the shared lights.'),
    denied('The team controls its meeting records.'),
  ];
  if (room === 'flex') return [
    allowed('Use the room under the household’s booking rules.'),
    allowed('Use the room lights and ventilation.'),
    denied('Meeting records from earlier bookings stay with their authors.'),
  ];
  return [
    allowed('Use this shared room.'),
    teammate ? limited('Use shared lighting. Residents control shared appliances.') : allowed('Use shared devices under the house rules.'),
    limited('Open only records the residents chose to share.'),
  ];
}
