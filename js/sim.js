import { state, addLog, isNight, roomById } from './state.js';

const EAT_FOOD_RATE = 1.5 / 24;
const DRINK_WATER_RATE = 2 / 24;

const HUNGER_RATE = 100 / 48;
const THIRST_RATE = 100 / 36;
const FATIGUE_AWAKE = 100 / 32;
const FATIGUE_SLEEP = -100 / 8;

const PRODUCTION_PER_DAY = { cocina: 4, taller: 3, deposito: 4 };

const EXPEDITION_HOURS = 6;
const LOOT_BASE = 3;
const LOOT_VAR = 4;

const EVENTS = [
  { msg: 'Llueve sobre la ciudad. Recolectáis agua de la lona del techo.', fx: () => { state.resources.agua += 3; } },
  { msg: 'Ruidos metálicos en la superficie. Nadie cierra los ojos.', fx: () => { state.survivors.forEach(s => { s.moral = Math.max(0, s.moral - 8); }); } },
  { msg: 'Una rata ha destrozado un saco de provisiones.', fx: () => { state.resources.comida = Math.max(0, state.resources.comida - 2); } },
  { msg: 'Alguien golpea la escotilla pidiendo ayuda. No abrís.', fx: () => { state.survivors.forEach(s => { s.moral = Math.max(0, s.moral - 5); }); } },
  { msg: 'El viento arrastra un olor extraño. Cerráis las rejillas.', fx: () => {} },
  { msg: 'Entre los escombros de la escalera encontráis algunos materiales útiles.', fx: () => { state.resources.materiales += 2; } },
];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

function productivity(s, roomId) {
  let p = 1;
  if (s.bonus === roomId) p *= 1.5;
  if (s.fatiga > 80 || s.hambre > 70) p *= 0.5;
  if (s.sed > 80) p *= 0.75;
  if (s.moral < 25) p *= 0.75;
  return p;
}

function consume(s, dtH) {
  if (s.hambre > 20 && state.resources.comida > 0) {
    state.resources.comida = Math.max(0, state.resources.comida - EAT_FOOD_RATE * dtH);
    s.hambre = clamp(s.hambre - (200 / 24) * dtH, 0, 100);
  }
  if (s.sed > 20 && state.resources.agua > 0) {
    state.resources.agua = Math.max(0, state.resources.agua - DRINK_WATER_RATE * dtH);
    s.sed = clamp(s.sed - (250 / 24) * dtH, 0, 100);
  }
  s.hambre = clamp(s.hambre + HUNGER_RATE * dtH, 0, 100);
  s.sed = clamp(s.sed + THIRST_RATE * dtH, 0, 100);
  if (s.hambre >= 100) s.salud = clamp(s.salud - (6 / 24) * dtH, 0, 100);
  if (s.sed >= 100) s.salud = clamp(s.salud - (8 / 24) * dtH, 0, 100);
  if (s.hambre < 50 && s.sed < 50 && s.fatiga < 70) s.salud = clamp(s.salud + (2 / 24) * dtH, 0, 100);
}

function applyTask(s, dtH) {
  if (s.task.type === 'dormir') {
    s.fatiga = clamp(s.fatiga + FATIGUE_SLEEP * dtH, 0, 100);
    return;
  }
  if (s.task.type === 'descansar') {
    s.fatiga = clamp(s.fatiga + FATIGUE_SLEEP * 0.4 * dtH, 0, 100);
    s.moral = clamp(s.moral + 3 * dtH, 0, 100);
    return;
  }
  const room = roomById(s.task.roomId);
  if (!room || !room.produces) return;
  const gain = (PRODUCTION_PER_DAY[room.id] / 24) * dtH * productivity(s, room.id);
  state.resources[room.produces] += gain;
}

function morale(s, dtH) {
  if (s.hambre > 70 || s.sed > 70) s.moral = clamp(s.moral - 2 * dtH, 0, 100);
  if (s.salud < 40) s.moral = clamp(s.moral - 1 * dtH, 0, 100);
  if (s.salud < 50) s.moral = clamp(s.moral - 0.5 * dtH, 0, 100);
}

function statusText(s) {
  if (s.exp) return `De expedición (vuelve en ${Math.ceil(s.exp.hoursLeft)} h)`;
  if (s.task.type === 'dormir') return 'Durmiendo 😴';
  if (s.task.type === 'descansar') return 'Descansando en el dormitorio';
  const room = roomById(s.task.roomId);
  return room ? `Trabajando en ${room.name}` : 'Sin tarea';
}

export function statusOf(s) {
  return statusText(s);
}

export function sendExpedition(s) {
  if (s.exp || s.dead) return;
  const explorer = s.bonus === 'expedicion';
  s.exp = { hoursLeft: EXPEDITION_HOURS, explorer };
  addLog(`${s.name} sale del refugio hacia la ciudad en ruinas.`);
}

function finishExpedition(s) {
  const bonus = s.exp.explorer ? 2 : 0;
  const risk = s.exp.explorer ? 0.15 : 0.3;
  const food = LOOT_BASE + Math.floor(Math.random() * LOOT_VAR) + bonus;
  const water = 2 + Math.floor(Math.random() * LOOT_VAR) + bonus;
  const materials = LOOT_BASE + Math.floor(Math.random() * LOOT_VAR) + bonus;
  state.resources.comida += food;
  state.resources.agua += water;
  state.resources.materiales += materials;
  s.exp = null;
  s.task = { type: 'descansar', roomId: 'dormitorio' };
  s.fatiga = clamp(s.fatiga + 40, 0, 100);
  if (Math.random() < risk) {
    s.salud = clamp(s.salud - (20 + Math.random() * 15), 0, 100);
    s.moral = clamp(s.moral - 15, 0, 100);
    addLog(`${s.name} vuelve con comida, agua y materiales... y una lesión que no mejora el ánimo.`);
  } else {
    addLog(`${s.name} vuelve con 🍖${food} 💧${water} 🔩${materials}. ¡Buen saqueo!`);
  }
}

function tickSurvivor(s, dtH) {
  if (s.dead) return;
  if (s.exp) {
    s.exp.hoursLeft -= dtH;
    if (s.exp.hoursLeft <= 0) finishExpedition(s);
    return;
  }
  if (isNight(state.time)) {
    if (s.task.type !== 'dormir') s.task = { type: 'dormir', roomId: 'dormitorio' };
  } else if (s.task.type === 'dormir' && state.time >= 6) {
    s.task = { type: 'trabajar', roomId: s.defaultJob };
  }
  consume(s, dtH);
  applyTask(s, dtH);
  morale(s, dtH);
  if (s.salud <= 0) {
    s.dead = true;
    addLog(`${s.name} no ha resistido. El refugio guarda silencio.`);
  }
}

function tickEvents(dtH) {
  state.nextEventIn -= dtH;
  if (state.nextEventIn > 0) return;
  state.nextEventIn = 8 + Math.random() * 8;
  const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
  ev.fx();
  addLog(ev.msg);
}

export function update(dt) {
  if (state.paused || dt <= 0) return;
  const dtH = dt * (24 / 120) * state.speed;
  state.time += dtH;
  if (state.time >= 24) {
    state.time -= 24;
    state.day += 1;
    addLog(`Comienza el día ${state.day}.`);
  }
  state.survivors.forEach(s => tickSurvivor(s, dtH));
  tickEvents(dtH);
}

export function assignToRoom(s, roomId) {
  if (s.dead || s.exp || isNight(state.time)) return;
  const room = roomById(roomId);
  if (!room) return;
  s.task = { type: room.job, roomId };
  addLog(`${s.name} ${room.job === 'trabajar' ? 'se pone a trabajar' : 'descansará'} en ${room.name}.`);
}
