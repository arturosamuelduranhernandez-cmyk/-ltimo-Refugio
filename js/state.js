export const HOURS_PER_SECOND = 24 / 120;

export const ROOMS = [
  { id: 'dormitorio', name: 'Dormitorio', icon: '🛏️', job: 'descansar' },
  { id: 'cocina', name: 'Cocina', icon: '🍲', job: 'trabajar', produces: 'comida' },
  { id: 'taller', name: 'Taller', icon: '🔧', job: 'trabajar', produces: 'materiales' },
  { id: 'deposito', name: 'Depósito', icon: '💧', job: 'trabajar', produces: 'agua' },
];

const SURVIVOR_DEFS = [
  { name: 'Marta', role: 'Cocinera', color: '#e2725b', bonus: 'cocina', job: 'cocina' },
  { name: 'Andrés', role: 'Mecánico', color: '#5b8def', bonus: 'taller', job: 'taller' },
  { name: 'Lucía', role: 'Exploradora', color: '#58b368', bonus: 'expedicion', job: 'deposito' },
];

export const state = {
  logVersion: 0,
};

export function addLog(msg) {
  state.log.unshift({ day: state.day, time: state.time, msg });
  state.logVersion += 1;
  if (state.log.length > 40) state.log.pop();
}

export function roomById(id) {
  return ROOMS.find(r => r.id === id);
}

export function isNight(hour) {
  return hour >= 22 || hour < 6;
}

export function reset() {
  state.time = 7;
  state.day = 1;
  state.speed = 1;
  state.paused = false;
  state.resources = { comida: 12, agua: 12, materiales: 6 };
  state.survivors = SURVIVOR_DEFS.map((d, i) => ({
    id: i,
    name: d.name,
    role: d.role,
    color: d.color,
    bonus: d.bonus,
    defaultJob: d.job,
    salud: 100,
    hambre: 20,
    sed: 20,
    fatiga: 30,
    moral: 70,
    task: { type: 'descansar', roomId: 'dormitorio' },
    exp: null,
    dead: false,
  }));
  state.selected = null;
  state.log = [];
  state.nextEventIn = 10 + Math.random() * 6;
  addLog('Día 1. El refugio abre sus puertas. Tres almas, cuatro paredes y muy pocas provisiones.');
}
