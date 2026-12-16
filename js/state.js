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

export function roomTypeOf(room) {
  if (!room || typeof room !== 'object') return null;
  const id = room.type || (typeof room.id === 'string' ? room.id : null);
  return id ? roomType(id.replace(/_\d+$/, '')) : null;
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
    prisoner: null,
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

  caminoShift(clave, delta) {
    if (!state.camino) state.camino = {};
    state.camino[clave] = Math.max(0, (state.camino[clave] || 0) + delta);
  },

  cuarentenar(s) {
    if (!s || s.dead || s.exp || s.prisoner || s.cuarentena) return false;
    s.cuarentena = true;
    s.task = { type: 'descansar', roomId: 'viviendas' };
    addLog(`${s.name} queda en cuarentena sanitaria.`);
    return true;
  },

  sacarCuarentena(s) {
    if (!s || !s.cuarentena) return false;
    s.cuarentena = false;
    s.task = { type: 'descansar', roomId: 'viviendas' };
    addLog(`${s.name} sale de la cuarentena.`);
    return true;
  },

  sickCount() {
    return state.survivors.filter(s => !s.dead && s.conditions.length).length;
  },

  tensionShift(delta) {
    state.tension = Math.min(100, Math.max(0, (state.tension ?? 15) + delta));
  },

  faccionDominante() {
    let id = null, max = -1;
    for (const [k, v] of Object.entries(state.factions || {})) {
      if (v > max) { max = v; id = k; }
    }
    return max >= 55 ? id : null;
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
  prisonerCount() {
    return state.survivors.filter(s => s.prisoner && !s.dead).length;
  },
  prisonCapacity() {
    const room = state.rooms.correccional;
    if (!room) return 0;
    const def = roomType('correccional');
    return def ? def.cells[room.level - 1] : 0;
  },
  imprison(s) {
    if (!s || s.dead || s.exp || s.prisoner) return false;
    if (state.prisonerCount() >= state.prisonCapacity()) {
      addLog('El Correccional no tiene celdas libres.');
      return false;
    }
    s.prisoner = { regime: 'celda', days: 0 };
    s.task = { type: 'preso', roomId: 'correccional' };
    s.moral = Math.max(0, s.moral - 10);
    state.factionShift('custodios', 5);
    state.factionShift('renacentistas', -6);
    state.moralAll(-4);
    state.tensionShift(3);
    addLog(`${s.name} ha sido encerrado en el Correccional.`);
    return true;
  },
  setPrisonRegime(s, regime) {
    if (!s || !s.prisoner) return;
    s.prisoner.regime = regime;
    const labels = {
      celda: 'regresa a su celda',
      trabajos: 'pasa a trabajos forzados',
      aislamiento: 'queda en aislamiento total',
      reeducacion: 'entra en el programa de reeducación',
    };
    addLog(`${s.name} ${labels[regime] || 'cambia de régimen'}.`);
  },
  releasePrisoner(s, how) {
    if (!s || !s.prisoner) return;
    s.prisoner = null;
    s.task = { type: 'descansar', roomId: 'viviendas' };
    if (how === 'reeducado') {
      s.moral = Math.max(s.moral, 45);
      state.factionShift('escépticos', 5);
      state.factionShift('renacentistas', 3);
      addLog(`${s.name} completa la reeducación y sale del Correccional. Parece otra persona.`);
    } else {
      s.moral = Math.min(100, s.moral + 5);
      state.factionShift('escépticos', 3);
      state.factionShift('renacentistas', 2);
      addLog(`${s.name} queda en libertad. Algunos lo miran mal; otros, con alivio.`);
    }
  },
  executePrisoner(s) {
    if (!s || !s.prisoner) return;
    s.prisoner = null;
    s.dead = true;
    s.deathCause = 'ejecucion';
    state.stats.survivorsLost += 1;
    state.factionShift('custodios', 8);
    state.factionShift('renacentistas', -14);
    state.moralAll(-12);
    state.tensionShift(8);
    addLog(`${s.name} ha sido ejecutado en el Correccional. El silencio recorre los pasillos.`);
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
  addNewcomer(bg) {
    const s = makeSurvivor(bg);
    s.task = { type: 'descansar', roomId: 'viviendas' };
    state.survivors.push(s);
    if (Math.random() < 0.08) state.addCondition(s, 'resfriado');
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
    resfriado: 'resfriado', gripe: 'gripe', fiebre: 'fiebre alta',
    quemadura: 'quemadura',
    intoxicacion: 'intoxicación', fractura: 'fractura', agotamiento: 'agotamiento',
  };
  return labels[condId] || condId;
}

export function reset() {
  state.time = 7;
  state.day = 1;
  state.speed = 1;
  state.paused = false;
  state.resources = {
    comida: 12, agua: 12, agua_sucia: 15, energia: 12, combustible: 12,
    madera: 14, chatarra: 8, tela: 4, calendula: 2, sauco: 2, miel: 2,
    semillas: 5, vendaje: 2, jarabe: 2, jarabe_mejorado: 0,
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
  state.children = [];
  state.wasNight = false;
  state.pendingChoice = null;
  state.nextEventIn = 14 + Math.random() * 8;
  state.nextRadioRoll = 12;
  state.nextArrivalIn = 96 + Math.random() * 72;
  state.lastArrivalId = null;
  state.arc = { step: 0, flags: {} };
  state.arcTimer = 72 + Math.random() * 48;
  state.arc2 = { step: 0, flags: {} };
  state.arc2Timer = 240 + Math.random() * 48;
  state.legado = { step: 0, flags: {} };
  state.legadoTimer = 120 + Math.random() * 48;
  state.camino = { supervivencia: 0, renacimiento: 0, autoridad: 0, aislamiento: 0, expansion: 0 };
  state.tension = 15;
  state.conflicto = { step: 0, flags: {} };
  state.conflictoTimer = 48 + Math.random() * 24;
  state.epidemiaTimer = 72 + Math.random() * 48;
  state.crisisTimer = 6;
  const NOMBRES_REFUGIO = ['Faro', 'Nueva Esperanza', 'El B\u00fanquer', 'Los Arcos', 'Colonia 9', 'La Baliza'];
  state.diplo = {
    nombre: NOMBRES_REFUGIO[Math.floor(Math.random() * NOMBRES_REFUGIO.length)],
    conocido: false,
    relacion: 0,
    alianza: false,
    represalia_pendiente: false,
    traidor: false,
    step: 0,
  };
  state.diploTimer = 120 + Math.random() * 48;
  state.gameOver = false;
  state.stats = { daysSurvived: 1, survivorsLost: 0, expeditionsDone: 0 };
  state.armory = { arma: [0, 0, 0], armadura: [0, 0, 0] };
  state.lastEncounters = {};
  state.intro = { oficina: false, facciones: false, expedicion: false, llegadas: false };
  state.politicasCria = { granja: 'preguntar', piscifactoria: 'preguntar' };
  addLog('Día 1. El anterior Administrador ha desaparecido. Ahora el refugio es cosa tuya.');
}
