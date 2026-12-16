import { state, addLog, roomType, roomTypeOf, isNight, helpers, condLabel } from './state.js';
import {
  HOURS_PER_SECOND, DECREES, CONDITIONS, RECIPES, GEAR, ZONES, ENCOUNTERS, INTERNAL_EVENTS, SKILLS, RESOURCES,
  ARRIVAL_EVENTS, ARRIVAL_POOLS, ARC_EVENTS, SUPERFICIE_EVENTS, LEGADO_EVENTS, CONFLICTO_EVENTS, DIPLO_EVENTS, PANDEMIC_EVENTS,
} from './data.js';

Object.assign(state, helpers);

const EAT_RATE = 3.7 / 24;
const FOOD_POOL = ['comida'];

export function edibleTotal() {
  return FOOD_POOL.reduce((a, r) => a + (state.resources[r] || 0), 0);
}

function consumeFood(amount) {
  for (const r of FOOD_POOL) {
    if (amount <= 0) break;
    const have = state.resources[r] || 0;
    const take = Math.min(have, amount);
    state.resources[r] = have - take;
    amount -= take;
  }
}
const DRINK_RATE = 4.2 / 24;
const HUNGER_RATE = 100 / 40;
const THIRST_RATE = 100 / 30;
const FATIGUE_AWAKE = 100 / 32;
const FATIGUE_SLEEP = -100 / 8;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export function activeDecrees() {
  return DECREES.filter(d => state.decrees[d.id]);
}

function decreeValue(key, fallback) {
  let v = fallback;
  for (const d of activeDecrees()) {
    if (typeof d[key] === 'number') v *= d[key];
  }
  return v;
}

function conditionEff(s) {
  let eff = 1;
  for (const c of s.conditions) {
    const def = CONDITIONS[c.id];
    if (def) eff *= def.eff;
  }
  return Math.max(0.2, eff);
}

function workerFactor(s, roomId) {
  let f = 1;
  const skill = SKILLS[s.skill];
  const baseId = String(roomId).replace(/_\d+$/, '');
  if (skill && skill.rooms.includes(baseId)) f *= 1.5;
  const hijos = state.children || [];
  if ((s.embarazo && s.embarazo.fatherId === s.id) || hijos.some(c => c.fatherId === s.id && c.stage === 'bebe')) f *= 1.25;
  if (hijos.some(c => c.motherId === s.id && c.stage === 'nino')) f *= 0.5;
  f *= conditionEff(s);
  if (s.fatiga > 80 || s.hambre > 70) f *= 0.5;
  if (s.sed > 80) f *= 0.75;
  if (s.moral < 25) f *= 0.7;
  return f;
}

export function roomWorkers(roomId) {
  return state.survivors.filter(s => !s.dead && !s.exp && s.task.roomId === roomId && s.task.type === 'trabajar');
}

function prodMultiplier() {
  let m = decreeValue('prodMul', 1);
  if (state.prodPenaltyHours > 0) m *= 0.6;
  return m;
}

export function energyBalance() {
  const gen = state.rooms.generador;
  const genDef = gen ? roomType('generador') : null;
  let supply = 0;
  let fuelUse = 0;
  if (gen && genDef && !gen.broken) {
    const lvl = gen.level - 1;
    supply = genDef.produces.energia[lvl];
    fuelUse = genDef.consumes.combustible[lvl];
    if (state.resources.combustible < fuelUse) {
      supply *= state.resources.combustible > 0 ? 0.4 : 0;
    }
  }
  let demand = 0;
  for (const room of Object.values(state.rooms)) {
    const def = roomTypeOf(room);
    if (def && def.energiaUse) demand += def.energiaUse * room.level;
  }
  demand *= decreeValue('energiaMul', 1);
  return { supply, demand, fuelUse };
}

function tickEnergy(dtH) {
  const { supply, demand, fuelUse } = energyBalance();
  const gen = state.rooms.generador;
  const colchon = Math.max(24, demand);
  let eff = 1;
  if (state.resources.energia >= colchon * 2) eff = 0.2;
  else if (state.resources.energia >= colchon) eff = 0.5;
  if (gen && !gen.broken && fuelUse > 0) {
    const used = Math.min(state.resources.combustible, fuelUse * eff * (dtH / 24));
    state.resources.combustible -= used;
    state.resources.energia = clamp(state.resources.energia + (supply * eff * dtH) / 24, 0, 200);
  }
  const drain = (demand * dtH) / 24;
  if (state.resources.energia >= drain) {
    state.resources.energia -= drain;
    return 1;
  }
  state.resources.energia = 0;
  return 0.4;
}

function roomOutput(room, poweredFactor, dtH) {
  const def = roomTypeOf(room);
  if (!def || !def.produces || room.broken) return {};
  const out = {};
  const lvl = room.level - 1;
  for (const [res, rates] of Object.entries(def.produces)) {
    if (res === 'energia') continue;
    let amount = rates[lvl];
    {
      const factors = roomWorkers(room.id).map(w => workerFactor(w, room.id));
      const workerPower = factors.reduce((a, b) => a + b, 0);
      if (workerPower <= 0) {
        out[res] = 0;
        continue;
      }
      amount *= Math.min(3, 0.5 + 0.6 * workerPower);
      if (def.powered) amount *= poweredFactor;
      if (room.dirty) amount *= 0.5;
      amount *= prodMultiplier();
    }
    out[res] = (amount * dtH) / 24;
  }
  if (def.consumes && room.id !== 'generador') {
    const prodKey = Object.keys(def.produces)[0];
    const prodRate = def.produces[prodKey][lvl];
    let factor = 1;
    const spent = {};
    for (const [res, rates] of Object.entries(def.consumes)) {
      const need = (rates[lvl] / prodRate) * (out[prodKey] || 0);
      const use = Math.min(state.resources[res] || 0, need);
      spent[res] = use;
      if (need > 0) factor = Math.min(factor, use / need);
    }
    for (const [res, use] of Object.entries(spent)) state.resources[res] -= use;
    for (const k of Object.keys(out)) out[k] *= factor;
  }
  if (def.animals) {
    room.animals = room.animals || { pollos: 0, vacas: 0, cerdos: 0 };
    if (!Object.values(room.animals).some(n => n > 0)) return {};
    for (const [k, need] of Object.entries(def.animalNeeds || {})) {
      if (!((room.animals[need] || 0) > 0)) out[k] = 0;
    }
    return out;
  }
  if (def.stockRes && !(room.stock > 0)) return {};
  if (def.stockRes) {
    for (const k of Object.keys(out)) out[k] *= 1.5;
  }
  return out;
}

function tickRooms(dtH, poweredFactor) {
  for (const room of Object.values(state.rooms)) {
    const def = roomTypeOf(room);
    if (!def) continue;
    if (room.stock > 0) room.stock = Math.max(0, room.stock - dtH / 24);
    const out = roomOutput(room, poweredFactor, dtH);
    for (const [res, amount] of Object.entries(out)) {
      state.resources[res] = (state.resources[res] || 0) + amount;
    }
    if (def.uses) {
      for (const [res, rate] of Object.entries(def.uses)) {
        state.resources[res] = Math.max(0, (state.resources[res] || 0) - rate * room.level * (dtH / 24));
      }
    }
    if (room.crop > 0 && def.cropYield) {
      const workerPower = roomWorkers(room.id).map(w => workerFactor(w, room.id)).reduce((a, b) => a + b, 0);
      room.crop -= dtH * Math.min(3, Math.max(0.4, workerPower));
      if (room.crop <= 0) {
        room.crop = 0;
        const cosecha = def.cropYield[room.level - 1];
        state.resources.comida += cosecha;
        addLog(`Cosecha en el invernadero: +${cosecha} comida.`);
      }
    }
  }
}

function moralBonus() {
  let bonus = 0;
  for (const room of Object.values(state.rooms)) {
    const def = roomTypeOf(room);
    if (def && def.moralBonus) bonus += def.moralBonus[room.level - 1];
  }
  return bonus;
}

function despensaCap() {
  let cap = 80;
  for (const room of Object.values(state.rooms)) {
    const def = roomTypeOf(room);
    if (def && def.id === 'almacen' && !room.broken) cap += def.storage[room.level - 1] || 0;
  }
  return cap;
}

function ajustarDespensa() {
  const cap = despensaCap();
  for (const res of ['comida', 'agua']) {
    if ((state.resources[res] || 0) > cap) {
      const exceso = Math.floor(state.resources[res] - cap);
      state.resources[res] = cap;
      addLog(`La despensa rebosa: ${exceso} de ${resName(res)} se pierden. Construye o mejora el Almacén.`);
    }
  }
}

function tickSurvivorNeeds(s, dtH) {
  const comidaMul = decreeValue('comidaMul', 1);
  if (s.hambre > 20 && edibleTotal() > 0) {
    consumeFood(EAT_RATE * comidaMul * dtH);
    s.hambre = clamp(s.hambre - (200 / 24) * dtH, 0, 100);
  }
  if (s.sed > 20 && state.resources.agua > 0) {
    state.resources.agua = Math.max(0, state.resources.agua - DRINK_RATE * dtH);
    s.sed = clamp(s.sed - (250 / 24) * dtH, 0, 100);
  }
  s.hambre = clamp(s.hambre + HUNGER_RATE * dtH, 0, 100);
  s.sed = clamp(s.sed + THIRST_RATE * dtH, 0, 100);

  if (s.task.type === 'dormir') {
    s.fatiga = clamp(s.fatiga + FATIGUE_SLEEP * dtH, 0, 100);
  } else if (s.task.type === 'descansar' || s.task.type === 'cuidando') {
    s.fatiga = clamp(s.fatiga + FATIGUE_SLEEP * 0.4 * dtH, 0, 100);
  } else if (s.task.type === 'trabajar') {
    s.fatiga = clamp(s.fatiga + FATIGUE_AWAKE * dtH, 0, 100);
    if (s.fatiga >= 99) helpers.addCondition(s, 'agotamiento');
  }

  let moral = 0;
  moral -= decreeValue('moralDrain', 0) * (dtH / 24) * 3;
  moral += (moralBonus() * dtH) / 24;
  if (s.hambre > 70 || s.sed > 70) moral -= 2 * dtH;
  if (s.salud < 40) moral -= 1 * dtH;
  if (state.resources.energia <= 0.5) moral -= 0.5 * dtH;
  s.moral = clamp(s.moral + moral, 0, 100);

  let health = 0;
  if (s.hambre >= 100) health -= (6 / 24) * dtH;
  if (s.sed >= 100) health -= (8 / 24) * dtH;
  const raciones = state.decrees.raciones ? 2 : 0;
  const drains = s.conditions.reduce((a, c) => a + (CONDITIONS[c.id] ? CONDITIONS[c.id].drain : 0), 0);
  health -= ((drains + raciones) / 24) * dtH;
  if (!s.conditions.length && s.hambre < 50 && s.sed < 50 && s.fatiga < 70) health += (3 / 24) * dtH;
  s.salud = clamp(s.salud + health, 0, 100);
}

function tickConditions(s, dtH) {
  const resting = s.task.type === 'dormir' || s.task.type === 'descansar';
  for (const c of [...s.conditions]) {
    const def = CONDITIONS[c.id];
    if (c.id === 'agotamiento') {
      if (resting) c.hours += dtH * 3;
      if (c.hours >= 24) {
        s.conditions = s.conditions.filter(x => x !== c);
        addLog(`${s.name} se ha recuperado del agotamiento.`);
      }
      continue;
    }
    c.hours += dtH;
    if (def && def.worsenAfter > 0 && c.hours >= def.worsenAfter && def.worsensTo) {
      s.conditions = s.conditions.filter(x => x !== c);
      helpers.addCondition(s, def.worsensTo);
      addLog(`La situación de ${s.name} ha empeorado.`);
    }
  }
}

function tickTraining(s, dtH) {
  const uni = state.rooms.universidad;
  if (!uni || uni.broken) return;
  const def = roomType('universidad');
  s.training = (s.training || 0) + dtH * (100 / 60) * def.trainSpeed[uni.level - 1];
  if (s.training >= 100) {
    const owned = [s.skill, ...(s.extraSkills || [])];
    const options = Object.keys(SKILLS).filter(k => !owned.includes(k));
    if (options.length) {
      const skill = options[Math.floor(Math.random() * options.length)];
      s.extraSkills = [...(s.extraSkills || []), skill];
      addLog(`${s.name} ha aprendido ${SKILLS[skill].name} en la Universidad.`);
    }
    s.training = null;
  }
}

function medicMorningCheck() {
  const medic = state.survivors.find(s => !s.dead && !s.exp && s.skill === 'medico' && s.task.roomId === 'viviendas');
  if (!medic) return;
  for (const s of state.survivors) {
    if (s.dead || !s.conditions.length) continue;
    const cond = s.conditions.find(c => CONDITIONS[c.id] && CONDITIONS[c.id].treat);
    if (!cond) continue;
    const meds = [].concat(CONDITIONS[cond.id].treat);
    if (meds.some(m => (state.resources[m] || 0) > 0)) {
      treatCondition(s, cond.id, medic);
      return;
    }
  }
}

export function treatCondition(s, condId, byWhom) {
  const cond = s.conditions.find(c => c.id === condId);
  if (!cond) return;
  const def = CONDITIONS[condId];
  if (!def || !def.treat) return;
  const med = [].concat(def.treat).find(m => (state.resources[m] || 0) > 0);
  if (!med) return;
  state.resources[med] -= 1;
  s.conditions = s.conditions.filter(c => c.id !== condId);
  addLog(`${byWhom ? byWhom.name : 'El botiquín'} ha tratado a ${s.name}: ${def.name}.`);
}

export function craft(recipeId) {
  const recipe = RECIPES.find(r => r.id === recipeId);
  if (!recipe) return;
  if (!state.rooms.taller || state.rooms.taller.broken) {
    addLog('Necesitas un Taller operativo para fabricar.');
    return;
  }
  for (const [res, amount] of Object.entries(recipe.cost)) {
    if ((state.resources[res] || 0) < amount) {
      addLog(`No hay materiales para fabricar ${recipe.name}.`);
      return;
    }
  }
  for (const [res, amount] of Object.entries(recipe.cost)) {
    state.resources[res] -= amount;
  }
  state.resources[recipeId] = (state.resources[recipeId] || 0) + 1;
  addLog(`Fabricado: ${recipe.name}.`);
}

export function repairCostOf(room) {
  if (!room) return null;
  return { chatarra: 2 * room.level, madera: 1 * room.level };
}

export function repairRoom(roomId) {
  const room = state.rooms[roomId];
  if (!room || (!room.broken && !room.dirty)) return;
  const cost = repairCostOf(room);
  for (const [res, amount] of Object.entries(cost)) {
    if ((state.resources[res] || 0) < amount) {
      addLog(`Faltan materiales para reparar ${roomTypeOf(room).name}: ${Object.entries(cost).map(([r, n]) => `${n} ${r}`).join(', ')}.`);
      return;
    }
  }
  for (const [res, amount] of Object.entries(cost)) state.resources[res] -= amount;
  room.broken = false;
  room.dirty = false;
  addLog(`${roomTypeOf(room).name} reparada y de nuevo operativa.`);
}

export function craftGear(gearId) {
  const g = GEAR.find(x => x.id === gearId);
  if (!g) return;
  const room = state.rooms.armas;
  if (!room || room.broken) {
    addLog('Necesitas una Sala de Armas y Armaduras operativa.');
    return;
  }
  if (room.level < g.tier) {
    addLog(`${g.name} requiere la Sala de Armas nivel ${g.tier}.`);
    return;
  }
  for (const [res, amount] of Object.entries(g.cost)) {
    if ((state.resources[res] || 0) < amount) {
      addLog(`No hay materiales para fabricar ${g.name}.`);
      return;
    }
  }
  for (const [res, amount] of Object.entries(g.cost)) {
    state.resources[res] -= amount;
  }
  state.armory[g.kind][g.tier - 1] += 1;
  addLog(`Fabricado: ${g.name}.`);
}

export function roomSlots(room) {
  const def = room ? roomTypeOf(room) : null;
  if (!def || !def.job) return 0;
  if (def.job === 'descansar') return def.capacity ? def.capacity[room.level - 1] : 4;
  return def.slots ? def.slots[room.level - 1] : 2;
}

export function roomOccupants(roomId) {
  return state.survivors.filter(s => !s.dead && !s.exp && !s.prisoner
    && s.task && s.task.roomId === roomId && s.task.type !== 'dormir' && s.task.type !== 'ninguno').length;
}

export function housingCapacity() {
  let cap = 0;
  for (const room of Object.values(state.rooms)) {
    const def = roomTypeOf(room);
    if (def && def.id === 'viviendas') cap += def.capacity[room.level - 1];
  }
  return cap > 0 ? cap : 4;
}

export function housingUsed() {
  return state.survivors.filter(s => !s.dead).length + (state.children || []).length;
}

export function housingFree() {
  return housingCapacity() - housingUsed();
}

const ES_MUJER = new Set(['Marta', 'Lucía', 'Elena', 'Rosa', 'Carmen', 'Nuria', 'Aurora', 'Vega', 'Alba', 'Inés']);
const NOMBRES_BEBE = ['Luz', 'Mateo', 'Celia', 'Elio', 'Vera', 'Iker', 'Noa', 'Dante', 'Alma', 'Teo', 'Río', 'Lila'];

export function assignToRoom(s, roomId) {
  if (s.dead || s.exp || s.prisoner || s.cuarentena || isNight(state.time)) return;
  const room = state.rooms[roomId];
  const def = roomTypeOf(room);
  if (!def || !room) return;
  if (!def.job) {
    addLog(`${def.name} no admite tareas asignables.`);
    return;
  }
  const limite = roomSlots(room);
  const ocupantes = roomOccupants(roomId) - (s.task && s.task.roomId === roomId ? 1 : 0);
  if (ocupantes >= limite) {
    addLog(`${def.name} esta completa: ${limite} puesto${limite === 1 ? '' : 's'} a nivel ${room.level}. Mejora la sala para mas puestos.`);
    return;
  }
  s.task = { type: def.job, roomId };
  s.defaultJob = roomId;
  if (def.job === 'estudiar') s.training = s.training || 0;
  const labels = { trabajar: 'se pone a trabajar', descansar: 'va a descansar', estudiar: 'empieza a estudiar' };
  addLog(`${s.name} ${labels[def.job]} en ${def.name}.`);
}

export function buildRoom(typeId) {
  const def = roomType(typeId);
  if (!def || !def.buildable) return;
  if (Object.keys(state.rooms).length >= 15) {
    addLog('No queda espacio libre en el refugio para más salas.');
    return;
  }
  for (const [res, amount] of Object.entries(def.buildCost)) {
    if ((state.resources[res] || 0) < amount) {
      addLog(`No hay materiales para construir ${def.name}.`);
      return;
    }
  }
  for (const [res, amount] of Object.entries(def.buildCost)) {
    state.resources[res] -= amount;
  }
  let key = typeId;
  let n = 2;
  while (state.rooms[key]) {
    key = `${typeId}_${n}`;
    n++;
  }
  state.rooms[key] = { id: key, type: typeId, level: 1, broken: false, dirty: false };
  addLog(`Construido: ${def.name} (nivel 1)${key !== typeId ? ', otra más' : ''}.`);
  if (typeId === 'radio') addLog('La Radio zumba en busca de otras frecuencias: mantenla con energía y un operador para abrir un canal diplomático.');
}

export function upgradeRoom(roomId) {
  const room = state.rooms[roomId];
  const def = roomTypeOf(room);
  if (!room || !def || room.level >= 3) return;
  const cost = def.upgradeCost[room.level - 1];
  for (const [res, amount] of Object.entries(cost)) {
    if ((state.resources[res] || 0) < amount) {
      addLog(`No hay materiales para mejorar ${def.name}.`);
      return;
    }
  }
  for (const [res, amount] of Object.entries(cost)) {
    state.resources[res] -= amount;
  }
  room.level += 1;
  addLog(`${def.name} mejorada al nivel ${room.level}.`);
}

export function toggleDecree(decreeId) {
  state.decrees[decreeId] = !state.decrees[decreeId];
  const decree = DECREES.find(d => d.id === decreeId);
  addLog(`Decreto ${state.decrees[decreeId] ? 'activado' : 'revocado'}: ${decree.name}.`);
  if (state.decrees[decreeId] && decreeId === 'emergencia') state.tensionShift(10);
  if (state.decrees[decreeId] && decreeId === 'raciones') state.tensionShift(5);
}

export function freeHorses() {
  const establo = state.rooms.establo;
  if (!establo) return 0;
  const def = roomType('establo');
  const used = state.survivors.filter(s => s.exp && s.exp.horse).length;
  return Math.max(0, def.horses[establo.level - 1] - used);
}

export function sendExpedition(s, zoneId, focus = null) {
  if (s.exp || s.dead || s.prisoner || s.cuarentena) return;
  const zone = ZONES.find(z => z.id === zoneId);
  if (!zone) return;
  if (focus && !(zone.loot && zone.loot[focus])) focus = null;
  if (s.conditions.some(c => c.id === 'fractura')) {
    addLog(`${s.name} no puede explorar con una fractura.`);
    return;
  }
  const horse = freeHorses() > 0;
  const wIdx = [2, 1, 0].find(t => (state.armory.arma[t] || 0) > 0);
  const aIdx = [2, 1, 0].find(t => (state.armory.armadura[t] || 0) > 0);
  if (wIdx !== undefined) state.armory.arma[wIdx] -= 1;
  if (aIdx !== undefined) state.armory.armadura[aIdx] -= 1;
  const travel = zone.dist / (horse ? 2 : 1);
  s.exp = {
    zoneId, phase: 'ida', hoursLeft: travel, pendingEncounters: 0, loot: {}, horse, focus,
    weapon: wIdx !== undefined ? wIdx + 1 : 0,
    armor: aIdx !== undefined ? aIdx + 1 : 0,
    startConds: s.conditions.map(c => c.id),
    pool: rollEncounterPool(zone, s),
  };
  const gearBits = [];
  if (s.exp.weapon) gearBits.push(GEAR.find(g => g.kind === 'arma' && g.tier === s.exp.weapon).name);
  if (s.exp.armor) gearBits.push(GEAR.find(g => g.kind === 'armadura' && g.tier === s.exp.armor).name);
  const tail = gearBits.length ? ` con ${gearBits.join(' y ')}` : '';
  const aim = focus ? `, decidido a buscar ${resName(focus)}` : '';
  addLog(`${s.name} parte hacia ${zone.name}${horse ? ' a caballo' : ' a pie'}${tail}${aim}.`);
}

function resName(id) {
  const r = RESOURCES.find(x => x.id === id);
  return r ? r.name : id;
}

function rollLoot(zone, focus) {
  const loot = {};
  for (const [res, [min, max]] of Object.entries(zone.loot)) {
    let amount = randInt(min, max);
    if (res === focus && amount > 0) amount *= 2;
    if (amount > 0) loot[res] = (loot[res] || 0) + amount;
  }
  return loot;
}

function mergeLoot(a, b) {
  const out = { ...a };
  for (const [res, amount] of Object.entries(b)) {
    out[res] = (out[res] || 0) + amount;
  }
  return out;
}

function tickExpedition(s, dtH) {
  const exp = s.exp;
  const zone = ZONES.find(z => z.id === exp.zoneId);
  exp.hoursLeft -= dtH;
  if (exp.phase === 'ida' && exp.hoursLeft <= 0) {
    exp.phase = 'zona';
    exp.pendingEncounters = randInt(2, 4);
    exp.hoursLeft = 0.5;
    addLog(`${s.name} llega a ${zone.name}.`);
    return;
  }
  if (exp.phase === 'zona' && exp.hoursLeft <= 0) {
    if (exp.pendingEncounters > 0) {
      exp.pendingEncounters -= 1;
      openEncounter(s, zone);
      return;
    }
    exp.loot = mergeLoot(exp.loot, rollLoot(zone, exp.focus));
    exp.phase = 'vuelta';
    exp.hoursLeft = zone.dist / (exp.horse ? 2 : 1);
    addLog(`${s.name} emprende el regreso desde ${zone.name}.`);
    return;
  }
  if (exp.phase === 'vuelta' && exp.hoursLeft <= 0) {
    finishExpedition(s, zone);
  }
}

const ANIMAL_NAMES = { pollos: 'gallinas', vacas: 'vacas', cerdos: 'cerdos' };
const ANIMAL_SINGULAR = { pollos: 'una gallina', vacas: 'una vaca', cerdos: 'un cerdo' };
const RENDIMIENTO = { pollos: 2, vacas: 8, cerdos: 5 };

export function addAnimales(tipo, n) {
  if (!ANIMAL_NAMES[tipo] || !(n > 0)) return;
  const room = state.rooms.granja;
  const def = roomTypeOf(room);
  if (!room || !def || def.id !== 'granja' || room.broken) {
    state.resources.comida += n;
    addLog(`Sin Granja en condiciones para ${ANIMAL_NAMES[tipo]}: ${n} directos a la cocina.`);
    return;
  }
  room.animals = room.animals || { pollos: 0, vacas: 0, cerdos: 0 };
  const caben = Math.max(0, 6 - (room.animals[tipo] || 0));
  const entra = Math.min(caben, n);
  const extra = n - entra;
  room.animals[tipo] = (room.animals[tipo] || 0) + entra;
  if (extra > 0) {
    state.resources.comida += extra;
    addLog(`La Granja acoge ${entra} ${ANIMAL_NAMES[tipo]}: ${extra} no caben y van a la cocina.`);
  } else {
    addLog(`${entra} ${ANIMAL_NAMES[tipo]} se unen a la Granja.`);
  }
}

export function sacrificarAnimal(roomId, tipo) {
  const room = state.rooms[roomId];
  const def = roomTypeOf(room);
  if (!room || !def || !def.animals || !(RENDIMIENTO[tipo] > 0)) return;
  room.animals = room.animals || { pollos: 0, vacas: 0, cerdos: 0 };
  if (!((room.animals[tipo] || 0) > 0)) return;
  room.animals[tipo] -= 1;
  state.resources.comida += RENDIMIENTO[tipo];
  addLog(`Se sacrifica ${ANIMAL_SINGULAR[tipo]} en la Granja: +${RENDIMIENTO[tipo]} comida.`);
}

function finishExpedition(s, zone) {
  const exp = s.exp;
  const parts = [];
  const ganado = { huevos: 0, pescado: 0 };
  for (const [res, amount] of Object.entries(exp.loot)) {
    if (amount > 0) {
      if (ANIMAL_NAMES[res]) {
        addAnimales(res, amount);
        parts.push(`${amount}× ${res}`);
        continue;
      }
      const target = (res === 'carne' || res === 'leche') ? 'comida' : res;
      state.resources[target] = (state.resources[target] || 0) + amount;
      if (res === 'huevos' || res === 'pescado') ganado[res] += amount;
      parts.push(`${amount}× ${res}`);
    }
  }
  if (ganado.huevos > 0 || ganado.pescado > 0) {
    state.pendingChoice = state.pendingChoice || { huevos: 0, pescado: 0 };
    state.pendingChoice.huevos += ganado.huevos;
    state.pendingChoice.pescado += ganado.pescado;
  }
  s.exp = null;
  s.task = { type: 'descansar', roomId: 'viviendas' };
  s.fatiga = clamp(s.fatiga + 40, 0, 100);
  state.stats.expeditionsDone += 1;
  if (parts.length) {
    addLog(`${s.name} vuelve de ${zone.name} con: ${parts.join(', ')}.`);
  } else {
    addLog(`${s.name} vuelve de ${zone.name} con las manos vacías.`);
  }
  if (exp.weapon) state.armory.arma[exp.weapon - 1] += 1;
  if (exp.armor) state.armory.armadura[exp.armor - 1] += 1;
  const risk = zone.danger * 0.25 * (exp.horse ? 0.6 : 1) * (s.skill === 'explorador' ? 0.6 : 1) * (exp.armor ? 1 - 0.15 * exp.armor : 1);
  if (Math.random() < risk) {
    helpers.addCondition(s, 'herida_leve');
    addLog(`${s.name} vuelve con una torcedura de tanto caminar.`);
  }
  const resIcon = id => (RESOURCES.find(r => r.id === id) || {}).icon || id;
  const lootLines = Object.entries(exp.loot)
    .filter(([, amount]) => amount > 0)
    .map(([res, amount]) => `${resIcon(res)} ×${amount}`);
  const startConds = exp.startConds || [];
  const danos = s.conditions.filter(c => !startConds.includes(c.id)).map(c => condLabel(c.id));
  state.modal = {
    kind: 'informe',
    survivorId: s.id,
    zoneName: zone.name,
    lootLines,
    danos,
    stage: 'result',
  };
}

function encounterChanceMod(s, option) {
  let mod = 0;
  const label = option.label.toLowerCase();
  const skills = [s.skill, ...(s.extraSkills || [])];
  if ((label.includes('pelear') || label.includes('enfrentar') || label.includes('asaltar')) && skills.includes('soldado')) mod += 0.15;
  if ((label.includes('pelear') || label.includes('enfrentar') || label.includes('asaltar') || label.includes('emboscada')) && s.exp && s.exp.weapon) mod += 0.12 * s.exp.weapon;
  if ((label.includes('huir') || label.includes('rodear') || label.includes('retroceder')) && s.exp && s.exp.horse) mod += 0.1;
  if (skills.includes('explorador')) mod += 0.05;
  return mod;
}

function rollAmount(v) {
  if (Array.isArray(v)) return randInt(v[0], v[1]);
  return v;
}

function explorerLuck(s) {
  const salud = Math.max(0, Math.min(1, (s.salud == null ? 100 : s.salud) / 100));
  const moral = Math.max(0, Math.min(1, (s.moral == null ? 65 : s.moral) / 100));
  const hambre = 1 - Math.max(0, Math.min(1, (s.hambre || 0) / 100));
  const sed = 1 - Math.max(0, Math.min(1, (s.sed || 0) / 100));
  const fatiga = 1 - Math.max(0, Math.min(1, (s.fatiga || 0) / 100));
  const conds = Math.max(0, 1 - (s.conditions ? s.conditions.length : 0) * 0.25);
  return Math.max(0, Math.min(1, (salud * 1.2 + moral + hambre * 0.6 + sed * 0.6 + fatiga * 0.6 + conds) / 5));
}

function encounterDanger(enc) {
  let d = 0;
  for (const o of enc.options || []) {
    const ok = o.success || o.outcome || {};
    const bad = o.failure || {};
    if (bad.injury) d += 2;
    if (typeof bad.moral === 'number' && bad.moral < 0) d += 1;
    if (ok.injury) d += 2;
    if (typeof ok.moral === 'number' && ok.moral > 0) d -= 0.5;
  }
  return Math.max(0, d);
}

function rollEncounterPool(zone, s) {
  const all = ENCOUNTERS[zone.id] || [];
  const titles = all.map(e => e.title);
  if (all.length <= 5) {
    for (let i = titles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [titles[i], titles[j]] = [titles[j], titles[i]];
    }
    return titles;
  }
  const dangers = all.map(encounterDanger);
  const dMin = Math.min(...dangers);
  const dMax = Math.max(...dangers);
  const luck = explorerLuck(s);
  const avail = all.map((e, i) => ({ title: e.title, d: dMax > dMin ? (dangers[i] - dMin) / (dMax - dMin) : 0.5 }));
  const pool = [];
  while (pool.length < 5 && avail.length) {
    const weights = avail.map(c => (1 - luck) * (0.25 + c.d) + luck * (1.25 - c.d));
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    let pick = avail.length - 1;
    for (let i = 0; i < avail.length; i++) {
      r -= weights[i];
      if (r <= 0) { pick = i; break; }
    }
    pool.push(avail[pick].title);
    avail.splice(pick, 1);
  }
  return pool;
}

function openEncounter(s, zone) {
  const pool = ENCOUNTERS[zone.id] || [];
  state.lastEncounters = state.lastEncounters || {};
  let enc = null;
  if (s.exp) {
    if (!Array.isArray(s.exp.pool) || !s.exp.pool.length) s.exp.pool = rollEncounterPool(zone, s);
    const title = s.exp.pool.shift();
    enc = pool.find(e => e.title === title) || null;
  }
  if (!enc) {
    let idx;
    if (pool.length > 1) {
      do {
        idx = Math.floor(Math.random() * pool.length);
      } while (idx === state.lastEncounters[zone.id]);
    } else {
      idx = 0;
    }
    enc = pool[idx];
  }
  state.lastEncounters[zone.id] = pool.indexOf(enc);
  state.modal = {
    kind: 'encuentro',
    survivorId: s.id,
    zoneId: zone.id,
    enc,
    stage: 'choice',
    resultText: null,
  };
}

export function chooseEncounterOption(optionIdx) {
  const modal = state.modal;
  if (!modal || modal.kind !== 'encuentro') return;
  const s = state.survivors.find(x => x.id === modal.survivorId);
  const option = modal.enc.options[optionIdx];
  let outcome;
  if (option.kind === 'sure') {
    outcome = option.outcome;
  } else {
    const jitter = Math.random() * 0.16 - 0.08;
    const chance = clamp(option.chance + encounterChanceMod(s, option) + jitter, 0.05, 0.95);
    outcome = Math.random() < chance ? option.success : option.failure;
  }
  if (outcome.moral) {
    state.moralAll(outcome.moral);
  }
  if (outcome.horse && s.exp) {
    s.exp.horse = true;
    addLog(`${s.name} ha domesticado un caballo salvaje.`);
  }
  if (outcome.loot) {
    const rolled = {};
    for (const [res, amount] of Object.entries(outcome.loot)) {
      rolled[res] = rollAmount(amount);
      if (res === s.exp.focus) rolled[res] *= 2;
    }
    s.exp.loot = mergeLoot(s.exp.loot, rolled);
  }
  if (outcome.lootLoss) {
    for (const [res, amount] of Object.entries(outcome.lootLoss)) {
      s.exp.loot[res] = Math.max(0, (s.exp.loot[res] || 0) - amount);
    }
  }
  let finalInjury = outcome.injury || null;
  let resultText = outcome.text;
  if (finalInjury && s.exp && s.exp.armor && ['herida_leve', 'herida_grave', 'fractura'].includes(finalInjury)
      && Math.random() < 0.25 * s.exp.armor) {
    finalInjury = finalInjury === 'herida_leve' ? null : 'herida_leve';
    resultText += ' La armadura absorbió parte del golpe.';
  }
  if (finalInjury) {
    helpers.addCondition(s, finalInjury);
  }
  modal.resultText = resultText;
  modal.stage = 'result';
}

export function chooseEventOption(optionIdx) {
  const modal = state.modal;
  if (!modal || modal.kind !== 'evento') return;
  const option = modal.ev.options[optionIdx];
  modal.resultText = option.fx(state);
  modal.stage = 'result';
}

export function closeModal() {
  const modal = state.modal;
  if (modal && modal.kind === 'encuentro') {
    const s = state.survivors.find(x => x.id === modal.survivorId);
    if (s && s.exp) {
      s.exp.hoursLeft = s.exp.pendingEncounters > 0 ? 1 + Math.random() : 0.1;
    }
  }
  state.modal = null;
  abrirDecisionCria();
}

function criarHuevos(st, n) {
  const granja = state.rooms.granja;
  if (granja && !granja.broken) {
    granja.animals = granja.animals || { pollos: 0, vacas: 0, cerdos: 0 };
    const caben = Math.max(0, 6 - (granja.animals.pollos || 0));
    const nuevas = Math.min(caben, Math.floor(n / 3));
    const sobran = n - nuevas * 3;
    granja.animals.pollos += nuevas;
    st.resources.huevos = Math.max(0, (st.resources.huevos || 0) - n);
    if (sobran > 0) st.resources.comida += sobran;
    return nuevas > 0 ? `${nuevas} gallinas nuevas en la Granja${sobran > 0 ? ` (${sobran} huevos sin sitio van a la cocina)` : ''}` : `El gallinero no admite gallinas nuevas: ${n} huevos van a la cocina`;
  }
  st.resources.comida += n;
  st.resources.huevos = Math.max(0, (st.resources.huevos || 0) - n);
  return `Sin Granja para incubar: ${n} huevos van a la cocina`;
}

function criarPeces(st, n) {
  const pisci = Object.values(state.rooms).find(r => roomTypeOf(r) && roomTypeOf(r).id === 'piscifactoria' && !r.broken);
  if (pisci) {
    const caben = Math.max(0, 9 - (pisci.stock || 0));
    const aCriar = Math.min(caben, n);
    const extra = n - aCriar;
    pisci.stock = (pisci.stock || 0) + aCriar;
    st.resources.pescado = Math.max(0, (st.resources.pescado || 0) - n);
    if (extra > 0) st.resources.comida += extra;
    return `${aCriar} peces a la Piscifactoría para criar${extra > 0 ? ` (${extra} sin sitio van a la cocina)` : ''}`;
  }
  st.resources.comida += n;
  st.resources.pescado = Math.max(0, (st.resources.pescado || 0) - n);
  return `Sin Piscifactoría: ${n} peces van a la cocina`;
}

function aCocina(st, which, n) {
  st.resources.comida += n;
  st.resources[which] = Math.max(0, (st.resources[which] || 0) - n);
  return `${n} ${which === 'huevos' ? 'huevos' : 'peces'} directos a la cocina`;
}

function abrirDecisionCria() {
  const p = state.pendingChoice;
  if (!p || state.modal || state.gameOver) return;
  if ((p.huevos || 0) <= 0 && (p.pescado || 0) <= 0) {
    state.pendingChoice = null;
    return;
  }
  const politicas = state.politicasCria || {};
  const autoMsgs = [];
  if (p.huevos > 0 && politicas.granja && politicas.granja !== 'preguntar') {
    autoMsgs.push(politicas.granja === 'criar' ? criarHuevos(state, p.huevos) : aCocina(state, 'huevos', p.huevos));
    p.huevos = 0;
  }
  if (p.pescado > 0 && politicas.piscifactoria && politicas.piscifactoria !== 'preguntar') {
    autoMsgs.push(politicas.piscifactoria === 'criar' ? criarPeces(state, p.pescado) : aCocina(state, 'pescado', p.pescado));
    p.pescado = 0;
  }
  if ((p.huevos || 0) <= 0 && (p.pescado || 0) <= 0) {
    state.pendingChoice = null;
    for (const m of autoMsgs) addLog(m);
    return;
  }
  const granja = state.rooms.granja;
  const pisci = Object.values(state.rooms).find(r => roomTypeOf(r) && roomTypeOf(r).id === 'piscifactoria' && !r.broken);
  const partes = [];
  if (p.huevos > 0) partes.push(`${p.huevos} huevos`);
  if (p.pescado > 0) partes.push(`${p.pescado} peces`);
  const options = [];
  const incubarFx = (conHuevos, conPeces) => st => {
    const msgs = [];
    if (conHuevos && p.huevos > 0) msgs.push(criarHuevos(st, p.huevos));
    if (conPeces && p.pescado > 0) msgs.push(criarPeces(st, p.pescado));
    state.pendingChoice = null;
    return msgs.join('. ') || 'Nada que decidir.';
  };
  const cocinaFx = (conHuevos, conPeces) => st => {
    let total = 0;
    if (conHuevos && p.huevos > 0) {
      total += p.huevos;
      st.resources.huevos = Math.max(0, (st.resources.huevos || 0) - p.huevos);
    }
    if (conPeces && p.pescado > 0) {
      total += p.pescado;
      st.resources.pescado = Math.max(0, (st.resources.pescado || 0) - p.pescado);
    }
    st.resources.comida += total;
    state.pendingChoice = null;
    return `${total} raciones más en la cocina. Hoy nadie pasará hambre.`;
  };
  if (p.huevos > 0 && p.pescado > 0) {
    options.push(
      { label: 'Incubar los huevos y soltar los peces (criar)', fx: incubarFx(true, true) },
      { label: 'Incubar solo los huevos; los peces a la cocina', fx: incubarFx(true, false) },
      { label: 'Solo soltar los peces; los huevos a la cocina', fx: incubarFx(false, true) },
      { label: 'Todo directito a la cocina', fx: cocinaFx(true, true) },
    );
  } else if (p.huevos > 0) {
    options.push(
      { label: 'Incubar los huevos (habrá pollos)', fx: incubarFx(true, false) },
      { label: 'Directos a la cocina', fx: cocinaFx(true, false) },
    );
  } else {
    options.push(
      { label: 'Soltarlos en la Piscifactoría (habrá cría)', fx: incubarFx(false, true) },
      { label: 'Directos a la cocina', fx: cocinaFx(false, true) },
    );
  }
  state.pendingChoice = null;
  triggerEvent({ id: 'reparto_cria', title: '¿Criar o comer?', icon: '\ud83d\udc23', text: `La expedición trajo ${partes.join(' y ')}. Antes de que lleguen a la cocina, decides: ¿criar o comer?`, options });
}

function triggerEvent(ev) {
  if (typeof ev.apply === 'function') ev.apply(state);
  state.modal = { kind: 'evento', ev, stage: 'choice', resultText: null };
}

function tickArrivals(dtH) {
  if (state.modal) return;
  if (state.nextArrivalIn == null) state.nextArrivalIn = 96 + Math.random() * 72;
  state.nextArrivalIn -= dtH;
  if (state.nextArrivalIn > 0) return;
  const radio = state.rooms.radio && !state.rooms.radio.broken && state.resources.energia > 1;
  state.nextArrivalIn = radio ? 48 + Math.random() * 48 : 96 + Math.random() * 72;
  if (housingFree() <= 0) {
    addLog('Golpean la puerta con insistencia, pero no queda ni una litera libre. Las siluetas se alejan en la niebla.');
    return;
  }
  const roll = Math.random();
  const dangerW = radio ? 0.22 : 0.10;
  let poolIds;
  if (roll < dangerW) poolIds = ARRIVAL_POOLS.peligro;
  else if (roll < dangerW + 0.25) poolIds = ARRIVAL_POOLS.medio;
  else poolIds = ARRIVAL_POOLS.comun;
  const cands = poolIds
    .filter(id => id !== state.lastArrivalId)
    .map(id => ARRIVAL_EVENTS.find(e => e.id === id))
    .filter(ev => ev && ev.condition(state));
  if (!cands.length) return;
  const ev = cands[Math.floor(Math.random() * cands.length)];
  state.lastArrivalId = ev.id;
  triggerEvent(ev);
}

function tickArc(dtH) {
  if (state.modal) return;
  const arc = state.arc;
  if (!arc || arc.step >= 99 || arc.step < 0) return;
  if (state.arcTimer == null) state.arcTimer = 72 + Math.random() * 48;
  state.arcTimer -= dtH;
  if (state.arcTimer > 0) return;
  const ev = ARC_EVENTS.find(e => e.condition(state));
  if (ev) {
    state.arcTimer = 72 + Math.random() * 48;
    triggerEvent(ev);
  } else {
    state.arcTimer = 24 + Math.random() * 12;
  }
}

function tickArc2(dtH) {
  if (state.modal) return;
  const arc = state.arc2;
  if (!arc || arc.step >= 99 || arc.step < 0) return;
  if (state.arc2Timer == null) state.arc2Timer = 240 + Math.random() * 48;
  state.arc2Timer -= dtH;
  if (state.arc2Timer > 0) return;
  const ev = SUPERFICIE_EVENTS.find(e => e.condition(state));
  if (ev) {
    state.arc2Timer = 72 + Math.random() * 48;
    triggerEvent(ev);
  } else {
    state.arc2Timer = 24 + Math.random() * 12;
  }
}

function tickLegado(dtH) {
  if (state.modal) return;
  const arc = state.legado;
  if (!arc || arc.step >= 99 || arc.step < 0) return;
  if (state.legadoTimer == null) state.legadoTimer = 120 + Math.random() * 48;
  state.legadoTimer -= dtH;
  if (state.legadoTimer > 0) return;
  const ev = LEGADO_EVENTS.find(e => e.condition(state));
  if (ev) {
    state.legadoTimer = 72 + Math.random() * 48;
    triggerEvent(ev);
  } else {
    state.legadoTimer = 24 + Math.random() * 12;
  }
}

function tickTension(dtH) {
  if (state.gameOver) return;
  const alive = state.survivors.filter(s => !s.dead);
  const moral = state.avgMoral ? state.avgMoral() : 50;
  let rate = 0;
  if (moral < 25) rate += 0.05;
  else if (moral > 65) rate -= 0.04;
  if (state.resources.comida <= 0 || state.resources.agua <= 0) rate += 0.05;
  const vals = Object.values(state.factions || {});
  if (vals.length && Math.max(...vals) - Math.min(...vals) > 40) rate += 0.02;
  if (rate) state.tensionShift(rate * dtH);
}

function tickConflicto(dtH) {
  if (state.modal) return;
  const arc = state.conflicto;
  if (!arc || arc.step >= 99 || arc.step < 0) return;
  if (state.conflictoTimer == null) state.conflictoTimer = 48 + Math.random() * 24;
  state.conflictoTimer -= dtH;
  if (state.conflictoTimer > 0) return;
  const ev = CONFLICTO_EVENTS.find(e => e.condition(state));
  if (ev) {
    state.conflictoTimer = 48 + Math.random() * 24;
    triggerEvent(ev);
  } else {
    state.conflictoTimer = 12 + Math.random() * 12;
  }
}

function tickDiplomacia(dtH) {
  if (state.modal) return;
  if (!state.diplo) return;
  if (state.diploTimer == null) state.diploTimer = 120 + Math.random() * 48;
  state.diploTimer -= dtH;
  if (state.diploTimer > 0) return;
  const radio = state.rooms.radio;
  if (!radio || radio.broken) {
    state.diploTimer = 96 + Math.random() * 48;
    return;
  }
  const d = state.diplo;
  let ev = null;
  if (d.step === 0) {
    if (state.day >= 10) ev = DIPLO_EVENTS.find(e => e.id === 'diplo_contacto');
  } else if (d.represalia_pendiente) {
    ev = DIPLO_EVENTS.find(e => e.id === 'diplo_represalia');
  } else if (d.conocido && !d.alianza && d.relacion >= 60) {
    ev = DIPLO_EVENTS.find(e => e.id === 'diplo_alianza');
  } else if (d.conocido && d.relacion <= -25) {
    ev = DIPLO_EVENTS.find(e => e.id === 'diplo_hostil');
  } else if (d.conocido && d.relacion >= 15) {
    ev = DIPLO_EVENTS.find(e => e.id === 'diplo_caravana');
  } else if (d.conocido) {
    ev = DIPLO_EVENTS.find(e => e.id === 'diplo_ayuda');
  }
  if (ev) {
    state.diploTimer = d.represalia_pendiente ? 48 + Math.random() * 24 : 96 + Math.random() * 48;
    triggerEvent(ev);
  } else {
    state.diploTimer = 48 + Math.random() * 24;
  }
}

function tickContagio(dtH) {
  if (state.gameOver) return;
  const alive = state.survivors.filter(s => !s.dead);
  const enfermas = ['resfriado', 'gripe', 'fiebre', 'infeccion'];
  const sick = alive.filter(s => s.conditions.some(c => enfermas.includes(c.id)));
  if (!sick.length) return;
  for (const s of sick) {
    if (!s.cuarentena && Math.random() < 0.004 * dtH * (alive.length / 6)) {
      const target = state.randomHealthySurvivor();
      if (target && !target.conditions.length) {
        const grave = s.conditions.some(c => c.id === 'fiebre' || c.id === 'infeccion');
        helpers.addCondition(target, grave ? 'gripe' : 'resfriado');
      }
    }
    if (s.cuarentena) s.moral = clamp((s.moral || 50) - (1 / 24) * dtH, 0, 100);
  }
}

function tickEpidemia(dtH) {
  if (state.modal || state.gameOver) return;
  if (state.epidemiaTimer == null) state.epidemiaTimer = 72 + Math.random() * 48;
  state.epidemiaTimer -= dtH;
  if (state.epidemiaTimer > 0) return;
  state.epidemiaTimer = 72 + Math.random() * 48;
  const enfermos = state.survivors.filter(s => !s.dead && s.conditions.length).length;
  if (enfermos >= 3 && state.day >= 15) {
    triggerEvent(PANDEMIC_EVENTS.find(e => e.id === 'pandemia'));
  } else if (state.day >= 8 && enfermos < 3 && Math.random() < 0.3) {
    triggerEvent(PANDEMIC_EVENTS.find(e => e.id === 'brote_gripe'));
  }
}

function tickCrisis(dtH) {
  if (state.modal || state.gameOver) return;
  const sinComida = edibleTotal() < 1;
  const sinAgua = state.resources.agua < 1;
  if (!sinComida && !sinAgua) {
    state.crisisTimer = 6;
    return;
  }
  if (state.crisisTimer == null) state.crisisTimer = 4 + Math.random() * 4;
  state.crisisTimer -= dtH;
  if (state.crisisTimer > 0) return;
  state.crisisTimer = 20 + Math.random() * 8;
  const ev = INTERNAL_EVENTS.find(e => e.id === (sinComida ? 'hambruna' : 'sed_extrema'));
  if (!ev) return;
  state.lastEventId = ev.id;
  addLog(sinComida ? 'CRISIS: los almacenes de comida están vacíos.' : 'CRISIS: no queda agua potable en el refugio.');
  triggerEvent(ev);
}

function tickEvents(dtH) {
  if (state.modal) return;
  state.nextEventIn -= dtH;
  if (state.nextEventIn > 0) return;
  state.nextEventIn = 14 + Math.random() * 10;
  const candidates = INTERNAL_EVENTS.filter(ev => ev.id !== state.lastEventId && ev.condition(state));
  if (!candidates.length) return;
  const ev = candidates[Math.floor(Math.random() * candidates.length)];
  state.lastEventId = ev.id;
  triggerEvent(ev);
}

function tickRadio(dtH) {
  if (state.modal) return;
  state.nextRadioRoll -= dtH;
  if (state.nextRadioRoll > 0) return;
  state.nextRadioRoll = 12;
  const radio = state.rooms.radio;
  if (!radio || radio.broken || state.resources.energia <= 1) return;
  const lvl = radio.level - 1;
  const radioDef = roomType('radio');
  if (Math.random() < 0.3) {
    triggerEvent(INTERNAL_EVENTS.find(e => e.id === 'llegada_radio'));
    return;
  }
  if (Math.random() < radioDef.raidChance[lvl]) {
    triggerEvent(INTERNAL_EVENTS.find(e => e.id === 'asalto_puerta'));
  }
}

function tickFactions(dtH) {
  for (const [id, value] of Object.entries(state.factions)) {
    let delta = (50 - value) * 0.02 * (dtH / 24);
    for (const d of activeDecrees()) {
      if (d.factions && typeof d.factions[id] === 'number') delta += (d.factions[id] * dtH) / 24;
    }
    state.factions[id] = clamp(value + delta, 0, 100);
  }
  if (state.prodPenaltyHours > 0) state.prodPenaltyHours -= dtH;
}

function tickConsequences(dtH) {
  const unhappy = Object.entries(state.factions).filter(([, v]) => v < 20);
  if (!unhappy.length || Math.random() > 0.02 * dtH) return;
  const [factionId] = unhappy[Math.floor(Math.random() * unhappy.length)];
  const roll = Math.random();
  if (roll < 0.4) {
    const targets = Object.values(state.rooms).filter(r => typeof r === 'object' && r.id && !r.broken && r.id !== 'puerta');
    if (targets.length) {
      const room = targets[Math.floor(Math.random() * targets.length)];
      room.broken = true;
      addLog(`Sabotaje: ${roomTypeOf(room).name} ha quedado averiada. Hay huellas cerca de ${factionId}...`);
    }
  } else if (roll < 0.7) {
    const candidates = state.survivors.filter(s => !s.dead && !s.exp);
    if (candidates.length > 2) {
      const s = candidates[Math.floor(Math.random() * candidates.length)];
      state.survivors = state.survivors.filter(x => x !== s);
      addLog(`${s.name} ha desertado del refugio. Se lleva información valiosa.`);
    }
  } else {
    state.prodPenaltyHours = Math.max(state.prodPenaltyHours, 10);
    addLog(`Los seguidores de ${factionId} ralentizan el trabajo. Nadie da la cara.`);
  }
}

function tickPrisoner(s, dtH) {
  const p = s.prisoner;
  p.days += dtH / 24;
  const dRate = dtH / 24;
  if (p.regime === 'trabajos') {
    state.resources.chatarra += 1.5 * dRate;
    state.resources.madera += 1 * dRate;
    s.moral = clamp(s.moral - 3 * dRate, 0, 100);
  } else if (p.regime === 'aislamiento') {
    s.moral = clamp(s.moral - 5 * dRate, 0, 100);
  } else if (p.regime === 'reeducacion') {
    s.moral = clamp(s.moral + 2 * dRate, 0, 60);
    if (p.days >= 3) helpers.releasePrisoner(s, 'reeducado');
  } else {
    s.moral = clamp(s.moral - 1.5 * dRate, 0, 100);
  }
  if (s.moral <= 2 && Math.random() < 0.5 * dRate) {
    s.prisoner = null;
    s.dead = true;
    s.deathCause = 'fuga';
    state.stats.survivorsLost += 1;
    state.factionShift('escépticos', -5);
    state.moralAll(-6);
    addLog(`${s.name} se ha fugado del Correccional durante la noche. Se le da por perdido.`);
  }
}

function intentarConcepcion() {
  if (housingFree() < 1) return;
  if (Math.random() >= 0.05) return;
  const madres = (state.survivors || []).filter(s => !s.dead && !s.exp && !s.prisoner && !s.cuarentena && !s.embarazo
    && !(state.children || []).some(c => c.motherId === s.id) && ES_MUJER.has(s.name));
  if (!madres.length) return;
  const madre = madres[Math.floor(Math.random() * madres.length)];
  const padres = state.survivors.filter(s => !s.dead && s.id !== madre.id && !s.prisoner && !s.cuarentena);
  if (!padres.length) return;
  const padre = padres[Math.floor(Math.random() * padres.length)];
  madre.embarazo = { days: 0, fatherId: padre.id };
  addLog(`${madre.name} y ${padre.name} anuncian entre risas y miedo que van a tener un hij@. Viviendas huele a futuro.`);
}

function nombreDeBebe() {
  const usados = (state.children || []).map(c => c.name);
  const pool = NOMBRES_BEBE.filter(n => !usados.includes(n));
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : `Peque ${state.children.length + 1}`;
}

function darALuz(madre) {
  const fatherId = madre.embarazo.fatherId;
  madre.embarazo = null;
  const nombre = nombreDeBebe();
  state.children.push({ name: nombre, motherId: madre.id, fatherId, stage: 'bebe', days: 0, skill: null });
  addLog(`Nace ${nombre}. ${madre.name} deja el turno para criarlo; el padre redobla la jornada para mantenerlos.`);
}

function restaurarTarea(s) {
  if (!s) return;
  const room = s.defaultJob ? state.rooms[s.defaultJob] : null;
  const def = roomTypeOf(room);
  if (def && def.job) s.task = { type: def.job, roomId: s.defaultJob };
  else s.task = { type: 'descansar', roomId: 'viviendas' };
}

function crecerHijo(c) {
  if (c.stage === 'bebe') {
    c.stage = 'nino';
    c.days = 0;
    const madre = state.survivors.find(s => s.id === c.motherId);
    if (madre && madre.task && madre.task.type === 'cuidando') restaurarTarea(madre);
    addLog(`${c.name} ya corre por todo el refugio. ${madre ? madre.name : 'Su madre'} vuelve al trabajo, a medio turno.`);
  } else if (c.stage === 'nino') {
    c.stage = 'adolescente';
    c.days = 0;
    const uni = state.rooms.universidad;
    if (uni && !uni.broken) {
      const opciones = Object.keys(SKILLS);
      c.skill = opciones[Math.floor(Math.random() * opciones.length)];
      addLog(`${c.name} entra en la escuela técnica de la Universidad para aprender un oficio.`);
    } else {
      addLog(`${c.name} crece sin escuela: aprende lo que puede viendo a los mayores trabajar.`);
    }
  } else if (c.stage === 'adolescente') {
    state.children = state.children.filter(x => x !== c);
    const s = helpers.addNewcomer();
    if (c.skill) {
      s.skill = c.skill;
      s.role = SKILLS[c.skill].name;
    }
    s.defaultJob = null;
    addLog(`${c.name} ya es adulto y toma su puesto entre los moradores. Los años no vuelven, pero siguen.`);
  }
}

function tickFamilias(dtH) {
  const night = isNight(state.time);
  if (night && !state.wasNight) intentarConcepcion();
  state.wasNight = night;
  for (const s of state.survivors) {
    if (s.embarazo) {
      s.embarazo.days += dtH;
      if (s.embarazo.days >= 96) darALuz(s);
    }
    if (s.task && (s.embarazo || (state.children || []).some(c => c.motherId === s.id && c.stage === 'bebe'))) {
      if (s.task.type !== 'dormir' && s.task.type !== 'cuidando') s.task = { type: 'cuidando', roomId: 'viviendas' };
    }
  }
  for (const c of [...(state.children || [])]) {
    c.days += dtH;
    if (c.stage === 'bebe' && c.days >= 144) crecerHijo(c);
    else if (c.stage === 'nino' && c.days >= 192) crecerHijo(c);
    else if (c.stage === 'adolescente' && c.days >= 240) crecerHijo(c);
  }
  const consumo = (state.children || []).reduce((a, c) => a + (c.stage === 'bebe' ? 0.5 : 1), 0);
  if (consumo > 0 && edibleTotal() > 0) {
    consumeFood(consumo * (dtH / 24));
  }
}

function tickSurvivor(s, dtH) {
  if (s.dead) return;
  if (s.exp) {
    tickExpedition(s, dtH);
    return;
  }
  if (s.prisoner) {
    tickPrisoner(s, dtH);
    tickSurvivorNeeds(s, dtH);
    tickConditions(s, dtH);
    return;
  }
  if (isNight(state.time)) {
    if (s.task.type !== 'dormir') s.task = { type: 'dormir', roomId: 'viviendas' };
  } else if (s.task.type === 'dormir' && state.time >= 6) {
    if (s.defaultJob && state.rooms[s.defaultJob]) {
      const def = roomTypeOf(state.rooms[s.defaultJob]);
      s.task = { type: def.job === 'estudiar' ? 'trabajar' : def.job, roomId: s.defaultJob };
    } else {
      s.task = { type: 'descansar', roomId: 'viviendas' };
    }
  }
  tickSurvivorNeeds(s, dtH);
  tickConditions(s, dtH);
  if (s.task.type === 'estudiar') tickTraining(s, dtH);
  if (s.salud <= 0) {
    s.dead = true;
    let causa = 'desgaste';
    if (s.hambre >= 95) causa = 'inanicion';
    else if (s.sed >= 95) causa = 'deshidratacion';
    else if (s.conditions.some(c => ['infeccion', 'fiebre', 'gripe', 'resfriado', 'intoxicacion'].includes(c.id))) causa = 'enfermedad';
    else if (s.exp) causa = 'yermo';
    s.deathCause = causa;
    s.task = { type: 'ninguno', roomId: null };
    state.stats.survivorsLost += 1;
    addLog(`${s.name} no ha resistido. El refugio guarda silencio.`);
  }
}

export function update(dt) {
  if (state.paused || state.modal || state.gameOver || dt <= 0) return;
  const dtH = dt * HOURS_PER_SECOND * state.speed;
  state.time += dtH;
  if (state.time >= 24) {
    state.time -= 24;
    state.day += 1;
    addLog(`Comienza el día ${state.day}.`);
    medicMorningCheck();
    ajustarDespensa();
  }
  const poweredFactor = tickEnergy(dtH);
  tickRooms(dtH, poweredFactor);
  tickFamilias(dtH);
  state.survivors.forEach(s => tickSurvivor(s, dtH));
  tickFactions(dtH);
  tickConsequences(dtH);
  tickEvents(dtH);
  tickRadio(dtH);
  tickArrivals(dtH);
  tickArc(dtH);
  tickArc2(dtH);
  tickLegado(dtH);
  tickTension(dtH);
  tickConflicto(dtH);
  tickDiplomacia(dtH);
  tickContagio(dtH);
  tickEpidemia(dtH);
  tickCrisis(dtH);
  state.stats.daysSurvived = state.day;
  if (state.survivors.every(s => s.dead)) {
    state.gameOver = true;
    addLog('El último corazón del refugio se ha detenido. Fin de la partida.');
  }
}

export { isNight };

export function imprisonSurvivor(id) {
  const s = state.survivors.find(x => x.id === id);
  if (s) helpers.imprison(s);
}

export function setRegimeById(id, regime) {
  const s = state.survivors.find(x => x.id === id);
  if (s) helpers.setPrisonRegime(s, regime);
}

export function releaseSurvivor(id, how) {
  const s = state.survivors.find(x => x.id === id);
  if (s) helpers.releasePrisoner(s, how);
}

export function executeSurvivor(id) {
  const s = state.survivors.find(x => x.id === id);
  if (s) helpers.executePrisoner(s);
}

export function quarantineSurvivor(id) {
  const s = state.survivors.find(x => x.id === id);
  if (s) helpers.cuarentenar(s);
}

export function releaseQuarantine(id) {
  const s = state.survivors.find(x => x.id === id);
  if (s) helpers.sacarCuarentena(s);
}

export function plantarSemillas(roomId = 'invernadero') {
  const room = state.rooms[roomId];
  const def = room ? roomTypeOf(room) : null;
  if (!room || !def || !def.cropYield) return 'Esa sala no admite cultivos.';
  if (room.broken) return 'El invernadero está averiado: repáralo antes de sembrar.';
  if (room.crop > 0) return 'Ya hay un cultivo creciendo en el invernadero.';
  if ((state.resources.semillas || 0) < 5) return 'No hay semillas suficientes: hacen falta 5.';
  state.resources.semillas -= 5;
  room.crop = def.cropTime || 72;
  addLog('Se siembran las semillas en el invernadero.');
  return 'Semillas en la tierra. El cultivo tardará unos días en estar listo.';
}

export function reponerStock(roomId) {
  const room = state.rooms[roomId];
  const def = roomTypeOf(room);
  if (!room || !def || !def.stockRes || room.broken) return;
  if (def.animals) {
    if ((state.resources.huevos || 0) < 3) {
      addLog('No hay suficientes huevos para incubar en la Granja.');
      return;
    }
    room.animals = room.animals || { pollos: 0, vacas: 0, cerdos: 0 };
    if ((room.animals.pollos || 0) >= 6) {
      addLog('El gallinero est\u00e1 lleno (6 gallinas): los huevos siguen donde est\u00e1n.');
      return;
    }
    state.resources.huevos -= 3;
    room.animals.pollos += 1;
    addLog('Nuevos pollos incub\u00e1ndose en la Granja.');
    return;
  }
  if ((state.resources[def.stockRes] || 0) < 3) {
    addLog(`No hay suficiente ${def.stockRes === 'huevos' ? 'huevo' : 'pescado'} para criar en ${def.name}.`);
    return;
  }
  state.resources[def.stockRes] -= 3;
  room.stock = Math.min(9, (room.stock || 0) + 3);
  addLog(`${def.stockRes === 'huevos' ? 'Nuevos pollos incubándose' : 'Peces soltados para la cría'} en ${def.name}: la producción sube mientras dure.`);
}

export function convertirAComida(roomId) {
  const room = state.rooms[roomId];
  const def = roomTypeOf(room);
  if (!room || !def || (def.stockRes !== 'huevos' && def.stockRes !== 'pescado')) return;
  const n = Math.floor(state.resources[def.stockRes] || 0);
  if (n <= 0) {
    addLog(`No hay ${def.stockRes === 'huevos' ? 'huevos' : 'peces'} que llevar a la cocina.`);
    return;
  }
  state.resources[def.stockRes] = 0;
  state.resources.comida += n;
  addLog(`${n} ${def.stockRes === 'huevos' ? 'huevos' : 'peces'} directos a la cocina: +${n} comida.`);
}
