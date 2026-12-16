import { state, addLog, restoreNextId } from './state.js';

const KEY = 'ultimo-refugio-save-v1';

export function saveGame() {
  try {
    const data = {
      version: 1,
      day: state.day,
      time: state.time,
      speed: state.speed,
      resources: state.resources,
      rooms: state.rooms,
      survivors: state.survivors,
      children: state.children || [],
      wasNight: !!state.wasNight,
      pendingChoice: state.pendingChoice || null,
      factions: state.factions,
      decrees: state.decrees,
      prodPenaltyHours: state.prodPenaltyHours,
      nextEventIn: state.nextEventIn,
      nextRadioRoll: state.nextRadioRoll,
      lastEventId: state.lastEventId,
      log: state.log,
      logVersion: state.logVersion,
      stats: state.stats || null,
      armory: state.armory || { arma: [0, 0, 0], armadura: [0, 0, 0] },
      arc: state.arc || { step: 0, flags: {} },
      arcTimer: state.arcTimer ?? null,
      arc2: state.arc2 || { step: 0, flags: {} },
      arc2Timer: state.arc2Timer ?? null,
      legado: state.legado || { step: 0, flags: {} },
      legadoTimer: state.legadoTimer ?? null,
      tension: state.tension ?? 15,
      conflicto: state.conflicto || { step: 0, flags: {} },
      conflictoTimer: state.conflictoTimer ?? null,
      diplo: state.diplo || null,
      diploTimer: state.diploTimer ?? null,
      epidemiaTimer: state.epidemiaTimer ?? null,
      crisisTimer: state.crisisTimer ?? null,
      camino: state.camino || {},
      lastEncounters: state.lastEncounters || {},
      intro: state.intro || null,
      politicasCria: state.politicasCria || null,
    };
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function hasSave() {
  try {
    return !!localStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (data.version !== 1) return false;
    Object.assign(state, {
      time: data.time,
      day: data.day,
      resources: data.resources,
      rooms: data.rooms,
      survivors: data.survivors,
      children: data.children || [],
      wasNight: !!data.wasNight,
      pendingChoice: data.pendingChoice || null,
      factions: data.factions,
      decrees: data.decrees || {},
      prodPenaltyHours: data.prodPenaltyHours || 0,
      nextEventIn: data.nextEventIn || 14,
      nextRadioRoll: data.nextRadioRoll || 12,
      lastEventId: data.lastEventId || null,
      log: data.log || [],
      logVersion: (data.logVersion || 0) + 1,
      stats: data.stats || { daysSurvived: data.day, survivorsLost: 0, expeditionsDone: 0 },
      armory: data.armory || { arma: [0, 0, 0], armadura: [0, 0, 0] },
      arc: data.arc || { step: 0, flags: {} },
      arcTimer: data.arcTimer ?? null,
      arc2: data.arc2 || { step: 0, flags: {} },
      arc2Timer: data.arc2Timer ?? null,
      legado: data.legado || { step: 0, flags: {} },
      legadoTimer: data.legadoTimer ?? null,
      tension: data.tension ?? 15,
      conflicto: data.conflicto || { step: 0, flags: {} },
      conflictoTimer: data.conflictoTimer ?? null,
      diplo: data.diplo || state.diplo || null,
      diploTimer: data.diploTimer ?? null,
      epidemiaTimer: data.epidemiaTimer ?? null,
      crisisTimer: data.crisisTimer ?? null,
      camino: data.camino || state.camino || {},
      lastEncounters: data.lastEncounters || {},
      intro: data.intro || { oficina: true, facciones: true, expedicion: true, llegadas: true },
      politicasCria: data.politicasCria || { granja: 'preguntar', piscifactoria: 'preguntar' },
    });
    state.modal = null;
    state.paused = false;
    state.selected = null;
    state.selectedRoom = null;
    state.gameOver = false;
    state.speed = data.speed || 1;
    for (const room of Object.values(state.rooms)) {
      if (room && typeof room === 'object' && typeof room.id === 'string' && !room.type) {
        room.type = room.id.replace(/_\d+$/, '');
      }
    }
    const granja = state.rooms.granja;
    if (granja && typeof granja === 'object' && !granja.animals) {
      granja.animals = { pollos: Math.min(6, Math.floor(granja.stock || 0)), vacas: 0, cerdos: 0 };
      granja.stock = 0;
    }
    if (state.resources) {
      if (state.resources.leche) {
        state.resources.comida = (state.resources.comida || 0) + state.resources.leche;
        state.resources.leche = 0;
      }
      if (state.resources.carne) {
        state.resources.comida = (state.resources.comida || 0) + state.resources.carne;
        state.resources.carne = 0;
      }
    }
    restoreNextId();
    addLog(`Partida del día ${data.day} cargada.`);
    return true;
  } catch {
    return false;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    return false;
  }
  return true;
}
