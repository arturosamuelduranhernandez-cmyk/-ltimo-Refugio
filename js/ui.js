import { state } from './state.js';
import { statusOf, sendExpedition, assignToRoom } from './sim.js';
import { roomAt, survivorAt, clockText } from './render.js';

const barDefs = [
  { key: 'salud', label: 'Vida', cls: 'vida' },
  { key: 'hambre', label: 'Hambre', cls: 'hambre' },
  { key: 'sed', label: 'Sed', cls: 'sed' },
  { key: 'fatiga', label: 'Fatiga', cls: 'fatiga' },
  { key: 'moral', label: 'Moral', cls: 'moral' },
];

const refs = new Map();
let lastLogVersion = -1;
let lastRoster = '';

export function initUI(canvas) {
  const panel = document.getElementById('panel');
  panel.addEventListener('click', e => {
    const card = e.target.closest('.survivor-card');
    if (!card) return;
    const id = Number(card.dataset.id);
    if (e.target.closest('button.exp-btn')) {
      const s = state.survivors.find(x => x.id === id);
      if (s && !s.exp && !s.dead) sendExpedition(s);
      return;
    }
    state.selected = state.selected === id ? null : id;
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
    if (state.selected == null) return;
    const s = state.survivors.find(x => x.id === state.selected && !x.dead);
    if (!s || s.exp) return;
    const room = roomAt(px, py);
    if (!room) return;
    assignToRoom(s, room.id);
  });

  const btnPause = document.getElementById('btn-pause');
  btnPause.addEventListener('click', () => {
    state.paused = !state.paused;
    btnPause.textContent = state.paused ? '▶' : '⏸';
    btnPause.classList.toggle('active', state.paused);
  });
  document.getElementById('btn-speed1').addEventListener('click', () => setSpeed(1));
  document.getElementById('btn-speed3').addEventListener('click', () => setSpeed(3));
}

function setSpeed(v) {
  state.speed = v;
  document.getElementById('btn-speed1').classList.toggle('active', v === 1);
  document.getElementById('btn-speed3').classList.toggle('active', v === 3);
}

function buildCards() {
  const panel = document.getElementById('panel');
  panel.innerHTML = '';
  refs.clear();
  for (const s of state.survivors) {
    const card = document.createElement('div');
    card.className = 'survivor-card';
    card.dataset.id = String(s.id);

    const title = document.createElement('h3');
    title.textContent = `${s.name}`;
    title.style.color = s.color;
    const role = document.createElement('div');
    role.className = 'role';
    role.textContent = s.role + (s.dead ? ' · ☠️ Fallecido' : '');
    card.append(title, role);

    const bars = {};
    for (const b of barDefs) {
      const row = document.createElement('div');
      row.className = `bar ${b.cls}`;
      const label = document.createElement('label');
      label.textContent = b.label;
      const track = document.createElement('div');
      track.className = 'track';
      const fill = document.createElement('div');
      fill.className = 'fill';
      track.appendChild(fill);
      row.append(label, track);
      card.appendChild(row);
      bars[b.key] = fill;
    }

    const status = document.createElement('div');
    status.className = 'status';
    card.appendChild(status);

    if (!s.dead) {
      const btn = document.createElement('button');
      btn.className = 'exp-btn';
      card.appendChild(btn);
      refs.set(s.id, { card, bars, status, btn });
    } else {
      refs.set(s.id, { card, bars, status, btn: null });
    }
    panel.appendChild(card);
  }
}

function refreshCards() {
  for (const s of state.survivors) {
    const ref = refs.get(s.id);
    if (!ref) continue;
    ref.card.classList.toggle('selected', state.selected === s.id);
    for (const b of barDefs) ref.bars[b.key].style.width = `${Math.round(s[b.key])}%`;
    ref.status.textContent = s.dead ? '' : statusOf(s);
    if (ref.btn) {
      ref.btn.disabled = !!s.exp;
      ref.btn.textContent = s.exp ? `Expedición (${Math.ceil(s.exp.hoursLeft)} h)` : 'Enviar a expedición (6 h)';
    }
  }
}

function refreshLog() {
  if (state.logVersion === lastLogVersion) return;
  lastLogVersion = state.logVersion;
  const list = document.getElementById('log');
  list.innerHTML = '';
  for (const entry of state.log.slice(0, 12)) {
    const li = document.createElement('li');
    const when = document.createElement('span');
    when.className = 'when';
    const h = Math.floor(entry.time);
    const m = Math.floor((entry.time - h) * 60);
    when.textContent = `Día ${entry.day} · ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    li.appendChild(when);
    li.appendChild(document.createTextNode(entry.msg));
    list.appendChild(li);
  }
}

export function refreshUI() {
  const roster = state.survivors.map(s => s.dead ? 'd' : 'a').join('');
  if (roster !== lastRoster) {
    lastRoster = roster;
    buildCards();
  }
  document.getElementById('clock').textContent = clockText();
  document.getElementById('res-comida').textContent = Math.floor(state.resources.comida);
  document.getElementById('res-agua').textContent = Math.floor(state.resources.agua);
  document.getElementById('res-materiales').textContent = Math.floor(state.resources.materiales);
  refreshCards();
  refreshLog();
}
