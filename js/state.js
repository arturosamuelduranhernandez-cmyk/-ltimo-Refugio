import { ROOM_TYPES, BACKGROUNDS, NAMES, COLORS, NEWCOMER_STORIES } from './data.js';

export const HOURS_PER_SECOND = 24 / 120;
export const INITIAL_ROOMS = ['puerta', 'generador', 'potabilizadora', 'invernadero', 'viviendas'];

export const state = {
  logVersion: 0,
};

export function addLog(msg) {
  state.log.unshift({ day: state.day, time: state.time, msg });
  state.logVersion += 1;
  if (state.log.length > 60) state.log.pop();
}

export function roomType(id) {
  return ROOM_TYPES.find(r => r.id === id);
}

export function isNight(hour) {
  return hour >= 22 || hour < 6;
}

let nextId = 0;

export function makeSurvivor(background) {
  const bg = background || BACKGROUNDS[Math.floor(Math.random() * BACKGROUNDS.length)];
  const used = state.survivors.map(s => s.name);
  const pool = NAMES.filter(n => !used.includes(n));
  const name = pool.length ? pool[Math.floor(Math.random() * pool.length)] : `Morador ${nextId + 1}`;
  nextId += 1;
  return {
    id: nextId,
    name,
    role: bg.title,
    skill: bg.skill,
    color: COLORS[nextId % COLORS.length],
    salud: 100,
    hambre: 20,
    sed: 20,
    fatiga: 30,
    moral: 65,
    task: { type: 'descansar', roomId: 'viviendas' },
    defaultJob: null,
    conditions: [],
    training: null,
    exp: null,
    dead: false,
  };
}

export const helpers = {
  moralAll(delta) {
    state.survivors.forEach(s => {
      if (!s.dead) s.moral = Math.min(100, Math.max(0, s.moral + delta));
    });
  },
  factionShift(id, delta) {
    state.factions[id] = Math.min(100, Math.max(0, (state.factions[id] || 50) + delta));
  },
  avgFaction() {
    const vals = Object.values(state.factions);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  },
  avgMoral() {
    const alive = state.survivors.filter(s => !s.dead);
    if (!alive.length) return 0;
    return alive.reduce((a, s) => a + s.moral, 0) / alive.length;
  },
  randomHealthySurvivor() {
    const alive = state.survivors.filter(s => !s.dead && !s.exp);
    if (!alive.length) return null;
    return alive[Math.floor(Math.random() * alive.length)];
  },
  addCondition(survivor, condId) {
    if (!survivor || survivor.dead) return;
    if (survivor.conditions.some(c => c.id === condId)) return;
    survivor.conditions.push({ id: condId, hours: 0 });
    addLog(`${survivor.name} ha desarrollado: ${condLabel(condId)}.`);
  },
  addNewcomer() {
    const s = makeSurvivor();
    state.survivors.push(s);
    const story = NEWCOMER_STORIES[Math.floor(Math.random() * NEWCOMER_STORIES.length)];
    addLog(`${s.name} (${s.role}) se une al refugio. ${story}.`);
    return s;
  },
  doorDefense() {
    const r = state.rooms.puerta;
    const soldiers = state.survivors.filter(s => !s.dead && !s.exp && s.skill === 'soldado').length;
    return r ? roomType('puerta').defense[r.level - 1] + soldiers : 1;
  },
};

export function restoreNextId() {
  nextId = state.survivors.reduce((max, s) => Math.max(max, s.id), 0);
}

export function condLabel(condId) {
  const labels = {
    herida_leve: 'herida leve', herida_grave: 'herida grave', infeccion: 'infección',
    resfriado: 'resfriado', intoxicacion: 'intoxicación', fractura: 'fractura', agotamiento: 'agotamiento',
  };
  return labels[condId] || condId;
}

export function reset() {
  state.time = 7;
  state.day = 1;
  state.speed = 1;
  state.paused = false;
  state.resources = {
    comida: 12, agua: 12, energia: 12, combustible: 12,
    madera: 14, chatarra: 8, tela: 4, calendula: 2, sauco: 2, miel: 2,
    semillas: 3, vendaje: 2, jarabe: 2, jarabe_mejorado: 0,
  };
  state.rooms = {};
  nextId = 0;
  for (const id of INITIAL_ROOMS) {
    state.rooms[id] = { id, level: 1, broken: false, dirty: false };
  }
  state.survivors = [];
  const starters = [BACKGROUNDS[0], BACKGROUNDS[1], BACKGROUNDS[3], BACKGROUNDS[2]];
  for (const bg of starters) state.survivors.push(makeSurvivor(bg));
  state.survivors[0].defaultJob = 'invernadero';
  state.survivors[1].defaultJob = 'generador';
  state.survivors[2].defaultJob = 'potabilizadora';
  state.survivors[3].defaultJob = 'viviendas';
  for (const s of state.survivors) {
    const def = roomType(s.defaultJob);
    if (def && def.job) s.task = { type: def.job, roomId: s.defaultJob };
  }
  state.factions = { supervivencialistas: 50, renacentistas: 45, custodios: 55, 'escépticos': 40, devotos: 35 };
  state.decrees = {};
  state.selected = null;
  state.selectedRoom = null;
  state.log = [];
  state.modal = null;
  state.prodPenaltyHours = 0;
  state.nextEventIn = 14 + Math.random() * 8;
  state.nextRadioRoll = 12;
  state.gameOver = false;
  state.stats = { daysSurvived: 1, survivorsLost: 0, expeditionsDone: 0 };
  state.armory = { arma: [0, 0, 0], armadura: [0, 0, 0] };
  state.lastEncounters = {};
  addLog('Día 1. El anterior Administrador ha desaparecido. Ahora el refugio es cosa tuya.');
}
