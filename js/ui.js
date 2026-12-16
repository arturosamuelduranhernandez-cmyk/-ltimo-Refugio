import { state, roomType, roomTypeOf, condLabel } from './state.js';
import {
  sendExpedition, assignToRoom, buildRoom, upgradeRoom, toggleDecree, craft, craftGear,
  roomWorkers, roomSlots, roomOccupants, housingCapacity, housingUsed,
  treatCondition, chooseEncounterOption, chooseEventOption, closeModal, energyBalance, freeHorses,
  imprisonSurvivor, setRegimeById, releaseSurvivor, executeSurvivor,
  quarantineSurvivor, releaseQuarantine, repairRoom, repairCostOf, plantarSemillas, reponerStock, convertirAComida, edibleTotal,
  sacrificarAnimal,
} from './sim.js';
import { roomAt, survivorAt, clockText } from './render.js';
import { artSrc, perfilSrc, uiIconSrc, condIconSrc } from './art.js';
import { saveGame, loadGame, clearSave } from './storage.js';
import { reset } from './state.js';
import { ROOM_TYPES, FACTIONS, DECREES, CONDITIONS, RECIPES, GEAR, ZONES, RESOURCES, SKILLS } from './data.js';

const barDefs = [
  { key: 'salud', label: 'Vida', cls: 'vida' },
  { key: 'hambre', label: 'Hambre', cls: 'hambre' },
  { key: 'sed', label: 'Sed', cls: 'sed' },
  { key: 'fatiga', label: 'Fatiga', cls: 'fatiga' },
  { key: 'moral', label: 'Moral', cls: 'moral' },
];

const TABS = [
  { id: 'refugio', name: '🏠 Refugio' },
  { id: 'moradores', name: '👥 Moradores' },
  { id: 'gobierno', name: '🏛️ Gobierno' },
  { id: 'taller', name: '🔨 Taller' },
  { id: 'yermo', name: '🧭 Yermo' },
  { id: 'inventario', name: '📦 Inventario' },
  { id: 'diario', name: '📖 Diario' },
];

const HUD_RESOURCES = ['comida', 'agua', 'energia'];

let activeTab = 'refugio';
let lastLogVersion = -1;
let lastRoster = '';
const cardRefs = new Map();

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function iconImg(src, cls = 'icon-img') {
  const img = document.createElement('img');
  img.className = cls;
  img.src = src;
  img.alt = '';
  return img;
}

function iconOrText(resId) {
  const src = uiIconSrc(resId);
  return src ? iconImg(src) : document.createTextNode(iconOf(resId));
}

function costNode(cost) {
  const span = document.createElement('span');
  Object.entries(cost).forEach(([res, amount], i) => {
    if (i) span.appendChild(document.createTextNode(' · '));
    span.appendChild(document.createTextNode(`${amount} `));
    span.appendChild(iconOrText(res));
  });
  return span;
}

function resRateNode(res, rate) {
  const span = document.createElement('span');
  span.appendChild(document.createTextNode(`${rate} `));
  span.appendChild(iconOrText(res));
  return span;
}

function labelWithIcon(iconId, fallbackIcon, name) {
  const span = document.createElement('span');
  const src = uiIconSrc(iconId);
  if (src) span.appendChild(iconImg(src));
  else span.appendChild(document.createTextNode(`${fallbackIcon} `));
  span.appendChild(document.createTextNode(` ${name}`));
  return span;
}

function fmtCost(cost) {
  return Object.entries(cost).map(([res, amount]) => `${amount} ${iconOf(res)}`).join(' · ');
}

function iconOf(resId) {
  const r = RESOURCES.find(x => x.id === resId);
  return r ? r.icon : resId;
}

const REGIME_LABELS = {
  celda: 'Celda com\u00fan',
  trabajos: 'Trabajos forzados',
  aislamiento: 'Aislamiento',
  reeducacion: 'Reeducaci\u00f3n',
};

function regimeLabel(reg) {
  return REGIME_LABELS[reg] || reg;
}

function resLabel(resId) {
  const r = RESOURCES.find(x => x.id === resId);
  return r ? `${r.icon} ${r.name}` : resId;
}

export function statusOfLocal(s) {
  if (s.exp) {
    const zone = ZONES.find(z => z.id === s.exp.zoneId);
    const phases = { ida: 'Viajando a', zona: 'Explorando', vuelta: 'Volviendo de' };
    return `${phases[s.exp.phase]} ${zone.name} (${Math.ceil(s.exp.hoursLeft)} h)${s.exp.horse ? ' 🐎' : ''}${s.exp.weapon ? ' ⚔️' : ''}${s.exp.armor ? ' 🛡️' : ''}`;
  }
  if (s.task.type === 'dormir') return 'Durmiendo 😴';
  if (s.task.type === 'preso') return 'Preso en el Correccional';
  if (s.cuarentena) return 'En cuarentena';
  if (s.task.type === 'descansar') return 'Descansando';
  if (s.task.type === 'estudiar') return `Estudiando (${Math.round(s.training || 0)}%)`;
  const tareaRoom = s.task ? state.rooms[s.task.roomId] : null;
  const def = tareaRoom ? roomTypeOf(tareaRoom) : null;
  return def ? `Trabajando en ${def.name}` : 'Sin tarea';
}

export function initUI(canvas) {
  const panel = document.getElementById('panel');
  panel.addEventListener('click', e => {
    const card = e.target.closest('.survivor-card');
    if (!card) return;
    const id = Number(card.dataset.id);
    const s = state.survivors.find(x => x.id === id);
    if (!s) return;
    const treatBtn = e.target.closest('button.treat-btn');
    if (treatBtn) {
      treatCondition(s, treatBtn.dataset.cond);
      return;
    }
    const expBtn = e.target.closest('button.exp-btn');
    if (expBtn) {
      document.querySelector('[data-tab="yermo"]').click();
      state.selected = id;
      return;
    }
    state.selected = state.selected === id ? null : id;
  });

  const tabs = document.getElementById('tabs');
  tabs.addEventListener('click', e => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    activeTab = btn.dataset.tab;
    document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === activeTab));
    renderTab();
    if (state.intro) {
      if (activeTab === 'gobierno') {
        if (!state.intro.oficina) {
          state.intro.oficina = true;
          if (!state.modal) state.modal = { kind: 'intro', stage: 'choice' };
          renderModal();
        } else if (!state.intro.facciones) {
          state.intro.facciones = true;
          mostrarAviso('El equilibrio entre los grupos es frágil. El anterior Administrador dedicaba mucho tiempo a mantenerlo.');
        }
      }
      if (activeTab === 'diario' && !state.intro.llegadas) {
        state.intro.llegadas = true;
        mostrarAviso('De vez en cuando alguien llama a la puerta. Decidir a quién se deja entrar es una de las responsabilidades más pesadas del cargo.');
      }
    }
  });

  const tabBody = document.getElementById('tab-body');
  tabBody.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn || btn.disabled) return;
    const { action, id } = btn.dataset;
    if (action === 'build') buildRoom(id);
    else if (action === 'upgrade') upgradeRoom(id);
    else if (action === 'decree') toggleDecree(id);
    else if (action === 'craft') craft(id);
    else if (action === 'craftgear') craftGear(id);
    else if (action === 'pick') state.selected = Number(id);
    else if (action === 'imprison') imprisonSurvivor(Number(id));
    else if (action === 'regime') setRegimeById(Number(id), btn.dataset.regime);
    else if (action === 'liberar') releaseSurvivor(Number(id));
    else if (action === 'ejecutar') executeSurvivor(Number(id));
    else if (action === 'politica') {
      state.politicasCria = state.politicasCria || { granja: 'preguntar', piscifactoria: 'preguntar' };
      state.politicasCria[id] = btn.dataset.pol;
      addSystemHint(btn.dataset.pol === 'preguntar' ? 'Política: preguntar en cada regreso.' : btn.dataset.pol === 'criar' ? 'Política: criar automáticamente.' : 'Política: directa a la cocina.');
    }
    else if (action === 'cuarentena') quarantineSurvivor(Number(id));
    else if (action === 'sacar-cuarentena') releaseQuarantine(Number(id));
    else if (action === 'repair') repairRoom(id);
    else if (action === 'plantar') plantarSemillas(id);
    else if (action === 'reponer') reponerStock(id);
    else if (action === 'convertir-comida') convertirAComida(id);
    else if (action === 'sacrificar') sacrificarAnimal(id, btn.dataset.tipo);
    else if (action === 'exped') {
      const s = state.survivors.find(x => x.id === state.selected);
      const selEl = tabBody.querySelector(`select[data-focus="${id}"]`);
      const focus = selEl && selEl.value ? selEl.value : null;
      if (s) {
        sendExpedition(s, id, focus);
        if (state.intro && !state.intro.expedicion) {
          state.intro.expedicion = true;
          mostrarAviso('La superficie no es un buen lugar. Pero a veces no queda otra que salir.');
        }
      }
      else addSystemHint('Selecciona primero un explorador.');
    }
    renderTab();
  });

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    const px = (e.clientX - rect.left) * (canvas.width / rect.width);
    const py = (e.clientY - rect.top) * (canvas.height / rect.height);
    const hit = survivorAt(px, py);
    if (hit) {
      state.selected = hit.id;
      return;
    }
    const roomId = roomAt(px, py);
    if (!roomId) return;
    state.selectedRoom = roomId;
    const s = state.survivors.find(x => x.id === state.selected && !x.dead);
    if (s && !s.exp) assignToRoom(s, roomId);
    if (activeTab !== 'refugio') {
      activeTab = 'refugio';
      document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === 'refugio'));
    }
    renderTab();
  });

  const modal = document.getElementById('modal');
  modal.addEventListener('click', e => {
    const btn = e.target.closest('button[data-modal]');
    if (!btn) return;
    const { modal: kind, idx } = btn.dataset;
    if (kind === 'option') {
      const m = state.modal;
      if (!m) return;
      if (m.kind === 'encuentro') chooseEncounterOption(Number(idx));
      else chooseEventOption(Number(idx));
    } else if (kind === 'close') {
      closeModal();
    } else if (kind === 'restart') {
      clearSave();
      reset();
      forceRebuildCards();
      renderTab();
    }
    renderModal();
  });

  const btnPause = document.getElementById('btn-pause');
  btnPause.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('ur-pausa'));
  });
  document.getElementById('btn-speed1').addEventListener('click', () => setSpeed(1));
  document.getElementById('btn-speed3').addEventListener('click', () => setSpeed(3));
  document.getElementById('btn-save').addEventListener('click', () => {
    addSystemHint(saveGame() ? '💾 Partida guardada.' : 'No se pudo guardar en este navegador.');
  });
  document.getElementById('btn-load').addEventListener('click', () => {
    if (loadGame()) {
      forceRebuildCards();
      renderTab();
      addSystemHint('📂 Partida cargada.');
    } else {
      addSystemHint('No hay ninguna partida guardada en este navegador.');
    }
  });
  document.getElementById('btn-restart').addEventListener('click', () => {
    if (!confirm('¿Empezar una partida nueva? Se perderá la partida guardada.')) return;
    window.dispatchEvent(new CustomEvent('ur-nueva-partida'));
  });
}

export function forceRebuildCards() {
  lastRoster = '';
  refreshUI();
}

function setSpeed(v) {
  state.speed = v;
  document.getElementById('btn-speed1').classList.toggle('active', v === 1);
  document.getElementById('btn-speed3').classList.toggle('active', v === 3);
}

function addSystemHint(text) {
  const hint = document.getElementById('hint');
  hint.textContent = text;
  setTimeout(() => { hint.textContent = defaultHint(); }, 4000);
}

function mostrarAviso(texto) {
  const aviso = document.getElementById('aviso');
  if (!aviso) return;
  aviso.textContent = texto;
  aviso.classList.remove('hidden', 'apagando');
  if (mostrarAviso.timer) clearTimeout(mostrarAviso.timer);
  mostrarAviso.timer = setTimeout(() => {
    aviso.classList.add('apagando');
    mostrarAviso.timer = setTimeout(() => {
      aviso.classList.add('hidden');
      aviso.classList.remove('apagando');
      mostrarAviso.timer = null;
    }, 900);
  }, 7000);
}

function defaultHint() {
  return 'Selecciona un superviviente (panel o refugio) y haz clic en una sala para asignarle tarea. La pestaña Yermo envía expediciones.';
}

function perfilFoto(s) {
  const wrap = el('div', 'carnet-foto');
  const initials = el('div', 'carnet-iniciales', s.name.split(/\s+/).map(p => p[0]).slice(0, 2).join(''));
  initials.style.borderColor = s.color;
  const img = document.createElement('img');
  img.className = 'carnet-foto-img';
  img.alt = s.name;
  img.addEventListener('load', () => { initials.style.display = 'none'; img.style.display = 'block'; });
  img.addEventListener('error', () => { img.style.display = 'none'; initials.style.display = 'flex'; });
  img.style.display = 'none';
  img.src = perfilSrc(s);
  wrap.append(img, initials);
  return wrap;
}

function buildCards() {
  const panel = document.getElementById('panel');
  panel.innerHTML = '';
  cardRefs.clear();
  const panelHead = el('div', 'carnet-panel-head', 'REGISTRO DE MORADORES');
  panel.appendChild(panelHead);
  for (const s of state.survivors) {
    const card = el('div', 'survivor-card carnet');
    card.dataset.id = String(s.id);
    if (s.dead) card.classList.add('dead');

    const carnetHead = el('div', 'carnet-head', 'REFUGIO · IDENTIFICACIÓN');
    card.appendChild(carnetHead);

    const carnetMain = el('div', 'carnet-main');
    carnetMain.appendChild(perfilFoto(s));

    const carnetData = el('div', 'carnet-data');
    const title = el('h3', null, s.name);
    title.style.color = s.color;
    const role = el('div', 'role', `${s.role}`);
    const skills = el('div', 'carnet-skills', `${skillNames(s)}`);
    const idLine = el('div', 'carnet-id', `EXPEDIENTE Nº ${String(s.id).padStart(3, '0')}${s.dead ? ' · ☠️ FALLECIDO' : ''}`);
    carnetData.append(title, role, skills, idLine);
    carnetMain.appendChild(carnetData);
    card.appendChild(carnetMain);

    const bars = {};
    for (const b of barDefs) {
      const row = el('div', `bar ${b.cls}`);
      row.append(el('label', null, b.label));
      const track = el('div', 'track');
      const fill = el('div', 'fill');
      track.appendChild(fill);
      row.appendChild(track);
      card.appendChild(row);
      bars[b.key] = fill;
    }

    const condChips = el('div', 'cond-chips');
    card.appendChild(condChips);

    const status = el('div', 'status');
    card.appendChild(status);

    if (!s.dead) {
      const btn = el('button', 'exp-btn');
      card.appendChild(btn);
      cardRefs.set(s.id, { card, bars, condChips, status, btn });
    } else {
      cardRefs.set(s.id, { card, bars, condChips, status, btn: null });
    }
    panel.appendChild(card);
  }
}

function skillNames(s) {
  return [s.skill, ...(s.extraSkills || [])].map(k => (SKILLS[k] ? SKILLS[k].name : k)).join(', ');
}

function refreshCards() {
  for (const s of state.survivors) {
    const ref = cardRefs.get(s.id);
    if (!ref) continue;
    ref.card.classList.toggle('selected', state.selected === s.id);
    for (const b of barDefs) ref.bars[b.key].style.width = `${Math.round(s[b.key])}%`;
    ref.condChips.innerHTML = '';
    for (const c of s.conditions) {
      const def = CONDITIONS[c.id];
      const chip = el('span', 'cond-chip');
      const csrc = condIconSrc(c.id);
      if (csrc) chip.appendChild(iconImg(csrc, 'icon-img cond-img'));
      else chip.appendChild(document.createTextNode(`${def ? def.icon : '❓'} `));
      chip.appendChild(document.createTextNode(condLabel(c.id)));
      chip.title = def ? `${def.name}: eficiencia ×${def.eff}` : '';
      ref.condChips.appendChild(chip);
      if (def && def.treat && state.resources[def.treat] > 0 && !s.dead) {
        const btn = el('button', 'treat-btn');
        btn.appendChild(document.createTextNode('Curar ('));
        btn.appendChild(iconOrText(def.treat));
        btn.appendChild(document.createTextNode(')'));
        btn.dataset.cond = c.id;
        ref.condChips.appendChild(btn);
      }
    }
    ref.status.textContent = s.dead ? '' : statusOfLocal(s);
    if (ref.btn) {
      ref.btn.disabled = !!s.exp || s.conditions.some(c => c.id === 'fractura');
      ref.btn.textContent = s.exp ? 'De expedición…' : 'Enviar a explorar (ver Yermo)';
    }
  }
}

export function renderTab() {
  const body = document.getElementById('tab-body');
  body.innerHTML = '';
  if (activeTab === 'refugio') renderRefugio(body);
  else if (activeTab === 'moradores') renderMoradores(body);
  else if (activeTab === 'gobierno') renderGobierno(body);
  else if (activeTab === 'taller') renderTaller(body);
  else if (activeTab === 'yermo') renderYermo(body);
  else if (activeTab === 'inventario') renderInventario(body);
  else if (activeTab === 'diario') renderDiario(body);
}

function renderRefugio(body) {
  const energy = energyBalance();
  const info = el('div', 'tab-note', `⚡ Producción ${Math.round(energy.supply)}/día · Consumo ${Math.round(energy.demand)}/día · Reserva ${Math.floor(state.resources.energia)} · 🐎 Caballos libres: ${freeHorses()}`);
  body.appendChild(info);
  const hab = el('div', 'tab-note', `👥 Habitantes: ${housingUsed()}/${housingCapacity()} literas (moradores y criaturas). Mejorar Viviendas amplía el límite.`);

  for (const room of Object.values(state.rooms)) {
    const def = roomTypeOf(room);
    const count = Object.values(state.rooms).filter(r => roomTypeOf(r).id === def.id).length;
    const box = el('div', 'room-row');
    const head = el('div', 'room-head');
    head.append(el('span', null, `${def.icon} ${def.name}${count > 1 ? ` (sala ${count})` : ''}`), el('span', 'room-level', `Nv ${room.level}`));
    box.appendChild(head);
    const src = artSrc(room.type || room.id, room.level);
    if (src) {
      const img = document.createElement('img');
      img.className = 'room-art';
      img.src = src;
      img.alt = def.name;
      box.appendChild(img);
    }
    const detailEl = el('div', 'room-detail');
    let started = false;
    const sep = () => { if (started) detailEl.appendChild(document.createTextNode(' · ')); started = true; };
    if (def.produces) {
      sep();
      detailEl.appendChild(document.createTextNode('Produce: '));
      Object.entries(def.produces).forEach(([r, rates], i) => {
        if (i) detailEl.appendChild(document.createTextNode(', '));
        detailEl.appendChild(resRateNode(r, `${rates[room.level - 1]}/día`));
      });
    }
    if (def.energiaUse) { sep(); detailEl.appendChild(document.createTextNode(`Consumo: ${def.energiaUse * room.level} ⚡/día`)); }
    if (def.consumes) {
      sep();
      detailEl.appendChild(document.createTextNode('Gasta: '));
      Object.entries(def.consumes).forEach(([r, rates], i) => {
        if (i) detailEl.appendChild(document.createTextNode(', '));
        detailEl.appendChild(resRateNode(r, `${rates[room.level - 1]}/día`));
      });
    }
    if (def.capacity) { sep(); detailEl.appendChild(document.createTextNode(`Literas: ${def.capacity[room.level - 1]}`)); }
    if (def.defense) { sep(); detailEl.appendChild(document.createTextNode(`Defensa: ${def.defense[room.level - 1]}`)); }
    if (def.horses) { sep(); detailEl.appendChild(document.createTextNode(`Caballos: ${def.horses[room.level - 1]}`)); }
    if (def.cells) { sep(); detailEl.appendChild(document.createTextNode(`Celdas: ${def.cells[room.level - 1]}`)); }
    if (def.storage) { sep(); detailEl.appendChild(document.createTextNode(`Despensa: +${def.storage[room.level - 1]} de comida y agua`)); }
    if (def.trainSpeed) { sep(); detailEl.appendChild(document.createTextNode(`Formación ×${def.trainSpeed[room.level - 1]}`)); }
    if (def.job === 'trabajar' || def.job === 'estudiar') { sep(); detailEl.appendChild(document.createTextNode(`Puestos: ${roomOccupants(room.id)}/${roomSlots(room)}`)); }
    if (room.id === 'potabilizadora' && (state.resources.agua_sucia || 0) <= 0) { sep(); detailEl.appendChild(document.createTextNode('SIN AGUA NO POTABLE: no puede producir')); }
    if (def.cropYield) { sep(); detailEl.appendChild(document.createTextNode(room.crop > 0 ? `Creciendo: ${(room.crop / 24).toFixed(1)} días` : 'Sin cultivo')); }
    if (def.animals) {
      const a = room.animals || { pollos: 0, vacas: 0, cerdos: 0 };
      sep();
      if (a.pollos + a.vacas + a.cerdos > 0) detailEl.appendChild(document.createTextNode(`Gallinas ${a.pollos} · Vacas ${a.vacas} · Cerdos ${a.cerdos}`));
      else detailEl.appendChild(document.createTextNode('SIN ANIMALES: NO produce hasta traer huevos o animales del yermo'));
    } else if (def.stockRes) {
      sep();
      if (room.stock > 0) detailEl.appendChild(document.createTextNode(`${def.stockRes === 'huevos' ? 'Pollos' : 'Cría'}: ${Math.floor(room.stock)} (producción ×1.5)`));
      else detailEl.appendChild(document.createTextNode(`SIN CRÍA: NO produce hasta traer ${def.stockRes === 'huevos' ? 'huevos' : 'peces'} del yermo`));
    }
    if (room.broken) { sep(); detailEl.appendChild(document.createTextNode('⚠ AVERIADA')); }
    if (room.dirty) { sep(); detailEl.appendChild(document.createTextNode('⚠ Agua turbia')); }
    box.appendChild(detailEl);
    if (room.broken || room.dirty) {
      const cost = repairCostOf(room);
      const rb = el('button', 'repair-btn');
      rb.appendChild(document.createTextNode('Reparar ('));
      rb.appendChild(costNode(cost));
      rb.appendChild(document.createTextNode(')'));
      rb.dataset.action = 'repair';
      rb.dataset.id = room.id;
      rb.disabled = Object.entries(cost).some(([r, n]) => (state.resources[r] || 0) < n);
      box.appendChild(rb);
    }
    if (def.cropYield) {
      const pb = el('button', null, room.crop > 0 ? 'Cultivo en marcha' : 'Plantar (5 🌱)');
      pb.dataset.action = 'plantar';
      pb.dataset.id = room.id;
      pb.disabled = room.crop > 0 || room.broken || (state.resources.semillas || 0) < 5;
      box.appendChild(pb);
    }
    if (def.animals) {
      const a = room.animals || { pollos: 0, vacas: 0, cerdos: 0 };
      const rb = el('button', null, 'Incubar huevos (3 🥚 → gallina)');
      rb.dataset.action = 'reponer';
      rb.dataset.id = room.id;
      rb.disabled = room.broken || (state.resources.huevos || 0) < 3 || (a.pollos || 0) >= 6;
      if (a.pollos + a.vacas + a.cerdos === 0) rb.classList.add('repair-btn');
      box.appendChild(rb);
      const nombres = { pollos: 'gallina (+2 comida)', vacas: 'vaca (+8 comida)', cerdos: 'cerdo (+5 comida)' };
      for (const tipo of ['pollos', 'vacas', 'cerdos']) {
        if (!((a[tipo] || 0) > 0)) continue;
        const sb = el('button', null, `Sacrificar ${nombres[tipo]}`);
        sb.dataset.action = 'sacrificar';
        sb.dataset.id = room.id;
        sb.dataset.tipo = tipo;
        box.appendChild(sb);
      }
    } else if (def.stockRes) {
      const icono = def.stockRes === 'huevos' ? '🥚' : '🐟';
      const rb = el('button', null, def.stockRes === 'huevos' ? 'Incubar huevos (3 🥚 → pollos)' : 'Soltar peces (3 🐟 → cría)');
      rb.dataset.action = 'reponer';
      rb.dataset.id = room.id;
      rb.disabled = room.broken || (state.resources[def.stockRes] || 0) < 3 || (room.stock || 0) >= 9;
      if (!(room.stock > 0)) rb.classList.add('repair-btn');
      box.appendChild(rb);
      const cb = el('button', null, `Convertir en comida (${icono} ×1)`);
      cb.dataset.action = 'convertir-comida';
      cb.dataset.id = room.id;
      cb.disabled = room.broken || (state.resources[def.stockRes] || 0) < 1;
      box.appendChild(cb);
    }
    if (def.animals || def.stockRes) {
      const clave = def.animals ? 'granja' : 'piscifactoria';
      const politicas = state.politicasCria || { granja: 'preguntar', piscifactoria: 'preguntar' };
      const pl = el('div', 'room-detail', 'Política al traer cría del yermo:');
      box.appendChild(pl);
      const etiquetas = [['preguntar', 'Preguntar siempre'], ['criar', 'Siempre criar'], ['cocina', 'Siempre a la cocina']];
      for (const [pol, texto] of etiquetas) {
        const b = el('button', politicas[clave] === pol ? 'decree-active' : 'pick-btn', texto);
        b.dataset.action = 'politica';
        b.dataset.id = clave;
        b.dataset.pol = pol;
        box.appendChild(b);
      }
    }
    if (room.level < 3) {
      const btn = el('button');
      btn.appendChild(document.createTextNode(`Mejorar a Nv ${room.level + 1} (`));
      btn.appendChild(costNode(def.upgradeCost[room.level - 1]));
      btn.appendChild(document.createTextNode(')'));
      btn.dataset.action = 'upgrade';
      btn.dataset.id = room.id;
      box.appendChild(btn);
    }
    body.appendChild(box);
  }

  const unbuilt = ROOM_TYPES.filter(d => d.buildable);
  const espacioLibre = 15 - Object.keys(state.rooms).length;
  if (unbuilt.length) {
    body.appendChild(el('h3', 'tab-sub', `Construir nuevas salas (espacio libre: ${espacioLibre})`));
    for (const def of unbuilt) {
      const count = Object.values(state.rooms).filter(r => roomTypeOf(r).id === def.id).length;
      const box = el('div', 'room-row');
      box.appendChild(el('div', 'room-head', `${def.icon} ${def.name}${count ? ` — ya tienes ${count}` : ''}`));
      const src = artSrc(def.id, 1);
      if (src) {
        const img = document.createElement('img');
        img.className = 'room-art';
        img.src = src;
        img.alt = def.name;
        box.appendChild(img);
      }
      const bdetail = el('div', 'room-detail');
      bdetail.appendChild(document.createTextNode('Coste: '));
      bdetail.appendChild(costNode(def.buildCost));
      box.appendChild(bdetail);
      const btn = el('button');
      btn.appendChild(document.createTextNode('Construir otra ('));
      btn.appendChild(costNode(def.buildCost));
      btn.appendChild(document.createTextNode(')'));
      btn.dataset.action = 'build';
      btn.dataset.id = def.id;
      btn.disabled = espacioLibre <= 0;
      box.appendChild(btn);
      body.appendChild(box);
    }
  }
}

function renderMoradores(body) {
  const vivos = state.survivors.filter(s => !s.dead);
  body.appendChild(el('div', 'tab-note', 'Asigna cada morador a una sala: m\u00e1s personas en una sala aceleran su producci\u00f3n. Por la noche (22:00 a 6:00) no se pueden hacer asignaciones.'));

  const asig = vivos.filter(s => !s.prisoner);
  for (const s of asig) {
    const box = el('div', 'room-row');
    const head = el('div', 'room-head');
    head.appendChild(el('span', null, s.name));
    const skill = SKILLS[s.skill];
    head.appendChild(el('span', 'room-level', skill ? skill.name : ''));
    box.appendChild(head);

    const chips = el('div', 'room-detail');
    const tarea = s.task && state.rooms[s.task.roomId] ? roomTypeOf(state.rooms[s.task.roomId]) : null;
    const miBebe = (state.children || []).find(c => c.motherId === s.id && c.stage === 'bebe');
    const miNino = (state.children || []).find(c => c.motherId === s.id && c.stage === 'nino');
    let tareaTxt = 'Sin asignar';
    if (s.exp) tareaTxt = 'En expedición por el yermo';
    else if (s.cuarentena) tareaTxt = 'En cuarentena (Sanidad)';
    else if (s.embarazo) tareaTxt = 'Embarazada: reposo en Viviendas';
    else if (miBebe) tareaTxt = `Cuidando a ${miBebe.name}`;
    else if (miNino) tareaTxt = `Medio turno mientras cría a ${miNino.name}`;
    else if (s.task && tarea) tareaTxt = `${tarea.icon} ${tarea.name}`;
    else if (s.task) tareaTxt = s.task.type;
    chips.appendChild(document.createTextNode(`Cargo: ${s.role} · Tarea actual: ${tareaTxt}`));
    if (s.conditions.length) {
      chips.appendChild(document.createTextNode(' · '));
      s.conditions.forEach((c, i) => {
        if (i) chips.appendChild(document.createTextNode(', '));
        const csrc = condIconSrc(c.id);
        if (csrc) chips.appendChild(iconImg(csrc, 'icon-img cond-img'));
        chips.appendChild(document.createTextNode(condLabel(c.id)));
      });
    }
    box.appendChild(chips);

    if (!s.exp && !s.cuarentena) {
      const sel = document.createElement('select');
      sel.dataset.morador = String(s.id);
      const salas = Object.values(state.rooms).filter(r => {
        const def = roomTypeOf(r);
        return def && def.job;
      });
      const mia = s.task ? s.task.roomId : null;
      for (const r of salas) {
        const def = roomTypeOf(r);
        const opt = document.createElement('option');
        opt.value = r.id;
        const n = roomOccupants(r.id);
        const limite = roomSlots(r);
        const lleno = n >= limite && r.id !== mia;
        opt.textContent = `${def.icon} ${def.name} (${n}/${limite})${lleno ? ' \u2014 completa' : ''}`;
        opt.disabled = lleno;
        if (mia === r.id) opt.selected = true;
        sel.appendChild(opt);
      }
      if (!salas.length) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = 'No hay salas asignables';
        sel.appendChild(opt);
        sel.disabled = true;
      }
      sel.addEventListener('change', () => {
        if (sel.value) {
          const target = state.survivors.find(x => x.id === s.id);
          if (target) assignToRoom(target, sel.value);
          renderTab();
        }
      });
      box.appendChild(sel);
    }
    body.appendChild(box);
  }

  if ((state.children || []).length) {
    body.appendChild(el('h3', 'tab-sub', 'Criaturas del refugio'));
    const ETAPAS = { bebe: 'Bebé (su madre no trabaja)', nino: 'Niño (su madre trabaja a medio tiempo)', adolescente: 'Adolescente (aprendiendo un oficio)' };
    for (const c of state.children) {
      const madre = state.survivors.find(x => x.id === c.motherId);
      const padre = state.survivors.find(x => x.id === c.fatherId);
      const dias = Math.max(1, Math.ceil(((c.stage === 'bebe' ? 144 : c.stage === 'nino' ? 192 : 240) - c.days) / 24)).toFixed(0);
      const row = el('div', 'room-row', `${c.name} — ${ETAPAS[c.stage]} — hija/o de ${madre ? madre.name : '?'} y ${padre ? padre.name : '?'} — ~${dias} días para la siguiente etapa`);
      body.appendChild(row);
    }
  }

  const presos = vivos.filter(s => s.prisoner);
  if (presos.length) {
    body.appendChild(el('h3', 'tab-sub', 'Encerrados en el Correccional'));
    for (const s of presos) {
      body.appendChild(el('div', 'room-row', `${s.name} — ${REGIME_LABELS[s.prisoner.regime] || s.prisoner.regime} (gestionados en Gobierno)`));
    }
  }
}

function renderGobierno(body) {
  const oficina = artSrc('administrador');
  if (oficina) {
    const img = document.createElement('img');
    img.className = 'room-art oficina-art';
    img.alt = 'Oficina del Administrador';
    img.src = oficina;
    body.appendChild(img);
  }
  body.appendChild(el('div', 'tab-note', 'Decretos de la Oficina del Administrador. Cada uno tiene precio social: observa las facciones.'));
  for (const d of DECREES) {
    const box = el('div', 'room-row');
    const active = !!state.decrees[d.id];
    box.appendChild(el('div', 'room-head', `${d.icon} ${d.name}`));
    box.appendChild(el('div', 'room-detail', d.desc));
    const btn = el('button', active ? 'decree-active' : '', active ? 'Revocar decreto' : 'Activar decreto');
    btn.dataset.action = 'decree';
    btn.dataset.id = d.id;
    box.appendChild(btn);
    body.appendChild(box);
  }
  body.appendChild(el('h3', 'tab-sub', '\u26d3\ufe0f Correccional'));
  const corr = state.rooms.correccional;
  if (!corr) {
    body.appendChild(el('div', 'tab-note', 'El Correccional no est\u00e1 construido. Constr\u00fayelo en la pesta\u00f1a Refugio para poder encarcelar y juzgar.'));
  } else {
    const presos = state.survivors.filter(s => s.prisoner && !s.dead);
    const capac = state.prisonCapacity ? state.prisonCapacity() : 0;
    body.appendChild(el('div', 'tab-note', `Celdas ocupadas: ${presos.length} de ${capac} (nivel ${corr.level}).`));
    for (const p of presos) {
      const box = el('div', 'room-row');
      box.appendChild(el('div', 'room-head', `${p.name} \u2014 ${regimeLabel(p.prisoner.regime)} (${Math.floor(p.prisoner.days)} d\u00eda${Math.floor(p.prisoner.days) === 1 ? '' : 's'})`));
      box.appendChild(el('div', 'room-detail', `Moral: ${Math.round(p.moral)}%. Trabajos forzados produce chatarra y madera; aislamiento hunde la moral; la reeducaci\u00f3n lo libera en 3 d\u00edas.`));
      const btns = el('div', 'prison-btns');
      for (const [reg, lbl] of Object.entries(REGIME_LABELS)) {
        if (reg === p.prisoner.regime) continue;
        const b = el('button', 'pick-btn', lbl);
        b.dataset.action = 'regime';
        b.dataset.id = String(p.id);
        b.dataset.regime = reg;
        btns.appendChild(b);
      }
      const bl = el('button', 'pick-btn', 'Liberar');
      bl.dataset.action = 'liberar';
      bl.dataset.id = String(p.id);
      btns.appendChild(bl);
      const be = el('button', 'pick-btn danger-btn', 'Ejecutar');
      be.dataset.action = 'ejecutar';
      be.dataset.id = String(p.id);
      btns.appendChild(be);
      box.appendChild(btns);
      body.appendChild(box);
    }
    const libres = state.survivors.filter(s => !s.dead && !s.exp && !s.prisoner);
    if (presos.length < capac && libres.length) {
      body.appendChild(el('div', 'tab-note', 'Encarcelar a un morador (baja la moral del refugio):'));
      for (const s of libres) {
        const b = el('button', 'pick-btn', `${s.name} \u2014 ${s.role}`);
        b.dataset.action = 'imprison';
        b.dataset.id = String(s.id);
        body.appendChild(b);
      }
    }
  }
  body.appendChild(el('h3', 'tab-sub', 'Sanidad'));
  const enfermos = state.survivors.filter(s => !s.dead && s.conditions.length);
  if (!enfermos.length) {
    body.appendChild(el('div', 'tab-note', 'Nadie esta enfermo. Vigila el aire viciado, el agua y las llegadas del exterior.'));
  } else {
    body.appendChild(el('div', 'tab-note', 'Las enfermedades se contagian entre moradores. Poner a alguien en cuarentena detiene el contagio, pero lo saca de la produccion y le baja la moral.'));
    for (const s of enfermos) {
      const box = el('div', 'room-row');
      const shead = el('div', 'room-head');
      shead.appendChild(document.createTextNode(`${s.name} — `));
      s.conditions.forEach((c, i) => {
        if (i) shead.appendChild(document.createTextNode(', '));
        const csrc = condIconSrc(c.id);
        if (csrc) shead.appendChild(iconImg(csrc, 'icon-img cond-img'));
        shead.appendChild(document.createTextNode(condLabel(c.id)));
      });
      box.appendChild(shead);
      box.appendChild(el('div', 'room-detail', `Salud: ${Math.round(s.salud)}%. ${s.cuarentena ? 'En cuarentena (no contagia, no trabaja).' : 'Sin aislar: puede contagiar.'}`));
      const btns = el('div', 'prison-btns');
      for (const c of s.conditions) {
        const def = CONDITIONS[c.id];
        if (def && def.treat && (state.resources[def.treat] || 0) > 0) {
          const bt = el('button', 'treat-btn');
          bt.appendChild(document.createTextNode(`Curar ${condLabel(c.id)} (`));
          bt.appendChild(iconOrText(CONDITIONS[c.id].treat));
          bt.appendChild(document.createTextNode(')'));
          bt.dataset.cond = c.id;
          btns.appendChild(bt);
        }
      }
      if (s.cuarentena) {
        const bq = el('button', 'pick-btn', 'Sacar de cuarentena');
        bq.dataset.action = 'sacar-cuarentena';
        bq.dataset.id = String(s.id);
        btns.appendChild(bq);
      } else {
        const bq = el('button', 'pick-btn', 'Cuarentena');
        bq.dataset.action = 'cuarentena';
        bq.dataset.id = String(s.id);
        btns.appendChild(bq);
      }
      box.appendChild(btns);
      body.appendChild(box);
    }
  }
  body.appendChild(el('h3', 'tab-sub', 'Diplomacia'));
  const d = state.diplo;
  if (!d || !d.conocido) {
    body.appendChild(el('div', 'tab-note', 'Sin contacto con otros refugios. Construye una Estaci\u00f3n de Radio y mant\u00e9nla emitendo para abrir un canal.'));
  } else {
    const rel = Math.max(-100, Math.min(100, d.relacion));
    const estado = d.alianza ? 'Aliados' : rel >= 60 ? 'Cercanos' : rel >= 25 ? 'Amistoso' : rel >= -20 ? 'Neutral' : rel >= -50 ? 'Tenso' : 'Hostil';
    body.appendChild(el('div', 'tab-note', `${d.nombre} \u2014 ${estado}${d.traidor ? ' (recuerdan una traici\u00f3n)' : ''}${d.represalia_pendiente ? ' \u26a0 amenazan con represalia' : ''}`));
    const rRow = el('div', 'faction-row');
    rRow.append(el('span', 'faction-name', 'Relaci\u00f3n'));
    const rTrack = el('div', 'track');
    const rFill = el('div', 'fill');
    rFill.style.width = `${Math.round(((rel + 100) / 2))}%`;
    rFill.style.background = rel >= 25 ? '#6d8a5b' : rel >= -20 ? '#8a8578' : '#c0554d';
    rTrack.appendChild(rFill);
    rRow.appendChild(rTrack);
    rRow.appendChild(el('span', 'faction-val', `${rel}`));
    body.appendChild(rRow);
  }
  body.appendChild(el('h3', 'tab-sub', 'Tensi\u00f3n interna'));
  const tensionVal = Math.round(state.tension ?? 15);
  const tensionColor = tensionVal >= 70 ? '#c0554d' : tensionVal >= 45 ? '#b8863b' : '#6d8a5b';
  const tRow = el('div', 'faction-row');
  tRow.append(el('span', 'faction-name', 'Tensi\u00f3n'));
  const tTrack = el('div', 'track');
  const tFill = el('div', 'fill');
  tFill.style.width = `${tensionVal}%`;
  tFill.style.background = tensionColor;
  tTrack.appendChild(tFill);
  tRow.appendChild(tTrack);
  tRow.appendChild(el('span', 'faction-val', `${tensionVal}`));
  body.appendChild(tRow);
  if (tensionVal >= 70) {
    body.appendChild(el('div', 'tab-warning', '\u26a0 La tensi\u00f3n est\u00e1 al l\u00edmite: huelgas, sabotajes y golpes de facci\u00f3n amenazan.'));
  } else if (tensionVal >= 45) {
    body.appendChild(el('div', 'tab-note', 'El descontento crece. Vigila las facciones y la moral.'));
  }
  body.appendChild(el('h3', 'tab-sub', 'El Camino del Refugio'));
  body.appendChild(el('div', 'tab-note', 'Cada decisión importante inclina el rumbo del refugio. No hay camino correcto: solo consecuencias.'));
  const CAMINO_LABELS = [
    ['supervivencia', 'Supervivencia pura'],
    ['renacimiento', 'Renacimiento'],
    ['autoridad', 'Autoritarismo'],
    ['aislamiento', 'Aislacionismo'],
    ['expansion', 'Expansión'],
  ];
  const caminoVals = CAMINO_LABELS.map(([k, lbl]) => [lbl, (state.camino && state.camino[k]) || 0]);
  const maxCamino = Math.max(...caminoVals.map(v => v[1]));
  for (const [lbl, val] of caminoVals) {
    const row = el('div', 'faction-row');
    row.append(el('span', 'faction-name', lbl));
    const track = el('div', 'track');
    const fill = el('div', 'fill');
    fill.style.width = `${maxCamino ? Math.round((val / maxCamino) * 100) : 0}%`;
    fill.style.background = '#8a8578';
    track.appendChild(fill);
    row.appendChild(track);
    row.appendChild(el('span', 'faction-val', `${val}`));
    body.appendChild(row);
  }
  const lider = caminoVals.slice().sort((a, b) => b[1] - a[1])[0];
  if (lider && lider[1] > 0) {
    body.appendChild(el('div', 'tab-note', `Rumbo actual: ${lider[0]} (${lider[1]} decisiones).`));
  } else {
    body.appendChild(el('div', 'tab-note', 'De momento el refugio navega sin rumbo claro.'));
  }
  body.appendChild(el('h3', 'tab-sub', 'Facciones internas'));
  for (const f of FACTIONS) {
    const val = Math.round(state.factions[f.id] || 50);
    const row = el('div', 'faction-row');
    row.append(el('span', 'faction-name', `${f.icon} ${f.name}`));
    const track = el('div', 'track');
    const fill = el('div', 'fill');
    fill.style.width = `${val}%`;
    fill.style.background = val < 20 ? '#c0554d' : f.color;
    track.appendChild(fill);
    row.appendChild(track);
    row.appendChild(el('span', 'faction-val', `${val}`));
    body.appendChild(row);
  }
  const worst = FACTIONS.filter(f => (state.factions[f.id] || 50) < 20);
  if (worst.length) {
    body.appendChild(el('div', 'tab-warning', `⚠ ${worst.map(f => f.name).join(', ')} están al límite: huelgas, sabotajes y deserciones amenazan.`));
  }
}

function renderTaller(body) {
  if (!state.rooms.taller) {
    body.appendChild(el('div', 'tab-note', 'Necesitas construir un Taller en la pestaña Refugio para fabricar medicinas.'));
  }
  for (const r of RECIPES) {
    const box = el('div', 'room-row');
    const rhead = el('div', 'room-head');
    rhead.appendChild(labelWithIcon(r.id, r.icon, r.name));
    box.appendChild(rhead);
    const faltan = Object.entries(r.cost)
      .filter(([res, n]) => (state.resources[res] || 0) < n)
      .map(([res, n]) => `${n}× ${resLabel(res)}`);
    if (faltan.length) {
      box.appendChild(el('div', 'room-detail', `Falta: ${faltan.join(', ')}. La caléndula, el saúco y la miel se consiguen en el Bosque; la tela, en la Ciudad.`));
    } else {
      const detalle = el('div', 'room-detail');
      detalle.appendChild(document.createTextNode('Coste: '));
      detalle.appendChild(costNode(r.cost));
      detalle.appendChild(document.createTextNode(` · En almacén: ${state.resources[r.id] || 0}`));
      box.appendChild(detalle);
    }
    const btn = el('button', null, faltan.length ? 'Faltan materiales' : 'Fabricar');
    btn.dataset.action = 'craft';
    btn.dataset.id = r.id;
    btn.disabled = !state.rooms.taller || state.rooms.taller.broken || faltan.length > 0;
    box.appendChild(btn);
    body.appendChild(box);
  }
  body.appendChild(el('h3', 'tab-sub', 'Botiquín y tratamientos'));
  body.appendChild(el('div', 'tab-note', 'Vendaje Medicinal: heridas y fracturas. Jarabe de Saúco: resfriados e intoxicaciones. Jarabe Mejorado: infecciones.'));

  body.appendChild(el('h3', 'tab-sub', '⚔️ Sala de Armas y Armaduras'));
  const arms = state.rooms.armas;
  if (!arms) {
    body.appendChild(el('div', 'tab-note', 'Construye la Sala de Armas y Armaduras en la pestaña Refugio para equipar a tus exploradores.'));
  } else {
    for (const g of GEAR) {
      const box = el('div', 'room-row');
      const ghead = el('div', 'room-head');
      ghead.appendChild(labelWithIcon(g.id, g.icon, `${g.name} (nivel ${g.tier})`));
      box.appendChild(ghead);
      const gdetail = el('div', 'room-detail');
      gdetail.appendChild(document.createTextNode('Coste: '));
      gdetail.appendChild(costNode(g.cost));
      gdetail.appendChild(document.createTextNode(` · En armería: ${state.armory[g.kind][g.tier - 1]}`));
      box.appendChild(gdetail);
      const btn = el('button', null, 'Fabricar');
      btn.dataset.action = 'craftgear';
      btn.dataset.id = g.id;
      btn.disabled = arms.broken || arms.level < g.tier;
      box.appendChild(btn);
      body.appendChild(box);
    }
    body.appendChild(el('div', 'tab-note', 'Cada nivel de la sala desbloquea equipo mejor. El explorador lleva automáticamente lo mejor disponible al partir y lo devuelve al regresar. Si muere en el yermo, se pierde.'));
  }
}

function renderYermo(body) {
  const sel = state.survivors.find(s => s.id === state.selected && !s.dead);
  if (sel) {
    body.appendChild(el('div', 'tab-note', `Explorador seleccionado: ${sel.name} (${sel.role}).`));
    const w = sel.exp && sel.exp.weapon;
    const a = sel.exp && sel.exp.armor;
    if (w || a) {
      const bits = [];
      if (w) bits.push(GEAR.find(g => g.kind === 'arma' && g.tier === w).name);
      if (a) bits.push(GEAR.find(g => g.kind === 'armadura' && g.tier === a).name);
      body.appendChild(el('div', 'tab-note', `Equipo: ${bits.join(' + ')}.`));
    }
  } else {
    const stock = (state.armory.arma || []).reduce((a, b) => a + b, 0) + (state.armory.armadura || []).reduce((a, b) => a + b, 0);
    if (stock > 0) {
      const wa = (state.armory.arma || []).reduce((a, b) => a + b, 0);
      const aa = (state.armory.armadura || []).reduce((a, b) => a + b, 0);
      body.appendChild(el('div', 'tab-note', `Armería: ${wa} ⚔️ · ${aa} 🛡️ (se equipan al partir).`));
    }
    body.appendChild(el('div', 'tab-note', 'Elige un explorador disponible:'));
    body.appendChild(el('div', 'tab-note', 'Elige un explorador disponible:'));
    for (const s of state.survivors.filter(x => !x.dead && !x.exp && !x.prisoner && !x.cuarentena && !x.conditions.some(c => c.id === 'fractura'))) {
      const pick = el('button', 'pick-btn', `${s.name} — ${s.role}`);
      pick.dataset.action = 'pick';
      pick.dataset.id = String(s.id);
      body.appendChild(pick);
    }
  }
  body.appendChild(el('div', 'tab-note', 'Antes de enviar, elige qué recurso buscar: se obtendrá el doble de ese recurso si aparece.'));
  for (const z of ZONES) {
    const box = el('div', 'room-row');
    box.appendChild(el('div', 'room-head', `${z.icon} ${z.name}`));
    box.appendChild(el('div', 'room-detail', `${z.desc} · Distancia: ${z.dist} h · Peligro: ${'☠️'.repeat(Math.max(1, Math.round(z.danger * 5)))}`));
    const focusSel = document.createElement('select');
    focusSel.className = 'focus-sel';
    focusSel.dataset.focus = z.id;
    const any = el('option', null, 'Buscar: cualquier cosa');
    any.value = '';
    focusSel.appendChild(any);
    for (const res of Object.keys(z.loot || {})) {
      const r = RESOURCES.find(x => x.id === res);
      const o = el('option', null, `Buscar: ${r ? `${r.icon} ${r.name}` : res}`);
      o.value = res;
      focusSel.appendChild(o);
    }
    box.appendChild(focusSel);
    const btn = el('button', null, `Enviar expedición (${z.dist} h)`);
    btn.dataset.action = 'exped';
    btn.dataset.id = z.id;
    btn.disabled = !sel || !!sel.exp || sel.conditions.some(c => c.id === 'fractura');
    box.appendChild(btn);
    body.appendChild(box);
  }
  const out = state.survivors.filter(s => s.exp);
  if (out.length) {
    body.appendChild(el('h3', 'tab-sub', 'Expediciones en curso'));
    for (const s of out) {
      const aim = s.exp.focus ? ` · buscando ${resLabel(s.exp.focus)}` : '';
    body.appendChild(el('div', 'tab-note', `🧭 ${s.name}: ${statusOfLocal(s)}${aim}`));
    }
  }
}

function renderInventario(body) {
  const OCULTOS = new Set(['pollos', 'vacas', 'cerdos', 'carne', 'leche']);
  body.appendChild(el('h3', 'tab-sub', '📦 Recursos'));
  for (const r of RESOURCES) {
    if (OCULTOS.has(r.id)) continue;
    const row = el('div', 'inv-row');
    const label = el('span');
    const src = uiIconSrc(r.id);
    if (src) label.appendChild(iconImg(src));
    label.appendChild(document.createTextNode(` ${r.name}`));
    row.append(label, el('span', 'inv-val', String(Math.floor(state.resources[r.id] || 0))));
    body.appendChild(row);
  }
  body.appendChild(el('h3', 'tab-sub', '⚔️ Armería'));
  for (const kind of ['arma', 'armadura']) {
    for (let tier = 1; tier <= 3; tier++) {
      const g = GEAR.find(x => x.kind === kind && x.tier === tier);
      const row = el('div', 'inv-row');
      const glabel = el('span');
      const gsrc = uiIconSrc(g.id);
      if (gsrc) glabel.appendChild(iconImg(gsrc));
      glabel.appendChild(document.createTextNode(` ${g.name}`));
      row.append(glabel, el('span', 'inv-val', String(state.armory[kind][tier - 1])));
      body.appendChild(row);
    }
  }
  body.appendChild(el('div', 'tab-note', 'El equipo se fabrica en el Taller (Sala de Armas) y se equipa solo al partir de expedición.'));
}

function renderDiario(body) {
  const list = el('ul', 'tab-log');
  for (const entry of state.log.slice(0, 25)) {
    const li = el('li');
    const when = el('span', 'when', `Día ${entry.day} · ${String(Math.floor(entry.time)).padStart(2, '0')}:${String(Math.floor((entry.time % 1) * 60)).padStart(2, '0')}`);
    li.appendChild(when);
    li.appendChild(document.createTextNode(entry.msg));
    list.appendChild(li);
  }
  body.appendChild(list);
}

function refreshLog() {
  if (state.logVersion === lastLogVersion) return;
  lastLogVersion = state.logVersion;
  if (activeTab === 'diario') renderTab();
}

function renderGameOver(wrap) {
  const box = el('div', 'modal-box gameover');
  box.appendChild(el('div', 'modal-kicker', 'Fin de la partida'));
  box.appendChild(el('h2', null, '☠️ El Último Refugio ha caído'));
  box.appendChild(el('p', 'modal-text', 'El último corazón del refugio se ha detenido. Lo que queda de la humanidad lo recordará… o no.'));
  const CAUSAS_MUERTE = { inanicion: 'hambre', deshidratacion: 'sed', enfermedad: 'enfermedad', yermo: 'el yermo', fuga: 'fuga del Correccional', ejecucion: 'ejecución', desgaste: 'desgaste', desconocida: 'causa desconocida' };
  const causas = {};
  for (const s of state.survivors) if (s.dead) { const c = s.deathCause || 'desconocida'; causas[c] = (causas[c] || 0) + 1; }
  const totalMuertos = state.survivors.filter(s => s.dead).length;
  if (totalMuertos > 0) {
    const linea = Object.entries(causas).map(([c, n]) => `${n} por ${CAUSAS_MUERTE[c] || c}`).join(', ');
    box.appendChild(el('p', 'modal-result', `Se perdieron ${totalMuertos} moradores: ${linea}.`));
  }
  const btn = el('button', 'modal-continue', 'Empezar de nuevo');
  btn.dataset.modal = 'restart';
  box.appendChild(btn);
  wrap.appendChild(box);
}

function renderModal() {
  const wrap = document.getElementById('modal');
  if (state.gameOver) {
    wrap.classList.remove('hidden');
    wrap.innerHTML = '';
    renderGameOver(wrap);
    return;
  }
  const m = state.modal;
  if (!m) {
    wrap.classList.add('hidden');
    wrap.innerHTML = '';
    return;
  }
  wrap.classList.remove('hidden');
  wrap.innerHTML = '';
  const box = el('div', 'modal-box');
  if (m.kind === 'encuentro') {
    const s = state.survivors.find(x => x.id === m.survivorId);
    const zone = ZONES.find(z => z.id === m.zoneId);
    box.appendChild(el('div', 'modal-kicker', `Exploración · ${zone ? zone.name : ''} · ${s ? s.name : ''}`));
    box.appendChild(el('h2', null, m.enc.title));
    box.appendChild(el('p', 'modal-text', m.enc.text));
    if (m.stage === 'choice') {
      const opts = el('div', 'modal-options');
      m.enc.options.forEach((o, i) => {
        const btn = el('button', null, o.label);
        btn.dataset.modal = 'option';
        btn.dataset.idx = String(i);
        opts.appendChild(btn);
      });
      box.appendChild(opts);
    } else {
      box.appendChild(el('p', 'modal-result', m.resultText));
      const btn = el('button', 'modal-continue', 'Continuar');
      btn.dataset.modal = 'close';
      box.appendChild(btn);
    }
  } else if (m.kind === 'informe') {
    const s = state.survivors.find(x => x.id === m.survivorId);
    box.appendChild(el('div', 'modal-kicker', `Informe de expedición · ${m.zoneName}`));
    box.appendChild(el('h2', null, `${s ? s.name : 'El explorador'} ha vuelto al refugio`));
    box.appendChild(el('p', 'modal-text', `Botín obtenido: ${m.lootLines.length ? m.lootLines.join(' · ') : 'las manos vacías.'}`));
    box.appendChild(el('p', m.danos.length ? 'modal-result' : 'modal-text', m.danos.length ? `Daños nuevos: ${m.danos.join(', ')}.` : 'Vuelve sin daños nuevos. Un buen día, para variar.'));
    const btn = el('button', 'modal-continue', 'Continuar');
    btn.dataset.modal = 'close';
    box.appendChild(btn);
  } else if (m.kind === 'intro') {
    box.appendChild(el('div', 'modal-kicker', 'Informe de estado · Confidencial'));
    box.appendChild(el('h2', null, 'Bienvenido, Administrador'));
    box.appendChild(el('p', 'modal-text', 'Los sistemas principales siguen funcionando, aunque varios de ellos requieren mantenimiento.'));
    box.appendChild(el('p', 'modal-text', 'Las reservas de comida y agua son suficientes a corto plazo.'));
    box.appendChild(el('p', 'modal-text', 'Existen tensiones internas entre distintos grupos de moradores. Se recomienda precaución al tomar decisiones que afecten a la población.'));
    box.appendChild(el('p', 'modal-text', 'Hay exploradores esperando órdenes.'));
    box.appendChild(el('p', 'modal-text', 'También hay informes pendientes del anterior mando que no llegaron a revisarse.'));
    box.appendChild(el('p', 'modal-result', 'El refugio está bajo su responsabilidad a partir de este momento.'));
    const btn = el('button', 'modal-continue', 'Comenzar');
    btn.dataset.modal = 'close';
    box.appendChild(btn);
  } else {
    box.appendChild(el('div', 'modal-kicker', m.ev.arc ? `Historia · ${m.ev.arcTitle || 'El Legado del Anterior Administrador'}` : 'Refugio · Decisiones del Administrador'));
    box.appendChild(el('h2', null, `${m.ev.icon} ${m.ev.title}`));
    box.appendChild(el('p', 'modal-text', m.ev.text));
    if (m.stage === 'choice') {
      const opts = el('div', 'modal-options');
      m.ev.options.forEach((o, i) => {
        const btn = el('button', null, o.label);
        btn.dataset.modal = 'option';
        btn.dataset.idx = String(i);
        opts.appendChild(btn);
      });
      box.appendChild(opts);
    } else {
      box.appendChild(el('p', 'modal-result', m.resultText));
      const btn = el('button', 'modal-continue', 'Continuar');
      btn.dataset.modal = 'close';
      box.appendChild(btn);
    }
  }
  wrap.appendChild(box);
}

export function refreshUI() {
  const roster = state.survivors.map(s => s.dead ? 'd' : 'a').join('');
  if (roster !== lastRoster) {
    lastRoster = roster;
    buildCards();
  }
  document.getElementById('clock').textContent = clockText();
  const banner = document.getElementById('crisis-banner');
  if (banner) {
    const sinComida = edibleTotal() <= 0;
    const sinAgua = (state.resources.agua || 0) <= 0;
    const vivo = state.survivors.some(s => !s.dead);
    const crisis = !state.gameOver && vivo && (sinComida || sinAgua);
    banner.classList.toggle('hidden', !crisis);
    if (crisis) banner.textContent = sinComida && sinAgua ? '\u26a0 CRISIS: SIN COMIDA Y SIN AGUA' : sinComida ? '\u26a0 CRISIS: SIN COMIDA' : '\u26a0 CRISIS: SIN AGUA';
  }
  for (const r of RESOURCES) {
    const node = document.getElementById(`res-${r.id}`);
    if (node) node.textContent = Math.floor(state.resources[r.id] || 0);
  }
  const comidaNode = document.getElementById('res-comida');
  if (comidaNode) comidaNode.textContent = Math.floor(edibleTotal());
  refreshCards();
  refreshLog();
  renderModal();
}

export function buildHudResources() {
  const wrap = document.querySelector('.hud-res');
  wrap.innerHTML = '';
  for (const id of HUD_RESOURCES) {
    const r = RESOURCES.find(x => x.id === id);
    const span = el('span');
    const hsrc = uiIconSrc(id);
    if (hsrc) span.appendChild(iconImg(hsrc));
    else span.appendChild(document.createTextNode(`${r.icon} `));
    const b = el('b', null, '0');
    b.id = `res-${r.id}`;
    span.title = r.name;
    span.appendChild(b);
    wrap.appendChild(span);
  }
  const tabs = document.getElementById('tabs');
  tabs.innerHTML = '';
  for (const t of TABS) {
    const btn = el('button', t.id === activeTab ? 'active' : '', t.name);
    btn.dataset.tab = t.id;
    tabs.appendChild(btn);
  }
}

export { statusOfLocal as statusOf };
