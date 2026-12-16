import { state, roomTypeOf } from './state.js';
import { roomWorkers } from './sim.js';
import { artFor } from './art.js';

const W = 960;
const H = 540;
const COLS = 5;
const ROWS = 3;
const GRID = { x: 40, y: 235, w: 880 };
const CELL_W = GRID.w / COLS;
const CELL_H = 98;
const FLOOR = GRID.y + ROWS * CELL_H;

const SKY_STOPS = [
  [0, [11, 16, 38]], [5, [11, 16, 38]], [7, [96, 70, 90]], [10, [91, 127, 166]],
  [16, [91, 127, 166]], [19, [179, 88, 63]], [21.5, [11, 16, 38]], [24, [11, 16, 38]],
];

function lerp(a, b, t) { return a + (b - a) * t; }

function skyColor(hour) {
  for (let i = 0; i < SKY_STOPS.length - 1; i++) {
    const [h1, c1] = SKY_STOPS[i];
    const [h2, c2] = SKY_STOPS[i + 1];
    if (hour >= h1 && hour <= h2) {
      const t = (hour - h1) / (h2 - h1);
      return `rgb(${Math.round(lerp(c1[0], c2[0], t))},${Math.round(lerp(c1[1], c2[1], t))},${Math.round(lerp(c1[2], c2[2], t))})`;
    }
  }
  return 'rgb(11,16,38)';
}

function darkness(hour) {
  if (hour >= 22 || hour < 5) return 1;
  if (hour < 7) return 1 - (hour - 5) / 2;
  if (hour < 21) return 0;
  return (hour - 21) / 1;
}

function slotRect(index) {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  return { x: GRID.x + col * CELL_W, y: GRID.y + row * CELL_H, w: CELL_W, h: CELL_H };
}

export function slotRoomId(index) {
  const rooms = Object.values(state.rooms);
  return index < rooms.length ? rooms[index].id : null;
}

export function roomSlot(roomId) {
  const ids = Object.keys(state.rooms);
  const idx = ids.indexOf(roomId);
  return idx >= 0 ? idx : null;
}

export function roomAt(px, py) {
  if (py < GRID.y || py > FLOOR) return null;
  const col = Math.floor((px - GRID.x) / CELL_W);
  const row = Math.floor((py - GRID.y) / CELL_H);
  if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return null;
  return slotRoomId(col + row * COLS);
}

function survivorPos(s) {
  if (s.dead || s.exp) return null;
  const slot = roomSlot(s.task.roomId);
  if (slot == null) return null;
  const rect = slotRect(slot);
  const mates = state.survivors.filter(o => !o.dead && !o.exp && o.task.roomId === s.task.roomId);
  const k = mates.indexOf(s);
  const cx = rect.x + rect.w / 2 + (k - (mates.length - 1) / 2) * 26;
  return { x: cx, y: rect.y + rect.h - 18 };
}

export function survivorAt(px, py) {
  for (const s of state.survivors) {
    if (s.dead || s.exp) continue;
    const pos = survivorPos(s);
    if (pos && Math.hypot(px - pos.x, py - pos.y) <= 16) return s;
  }
  return null;
}

function drawSurface(ctx) {
  ctx.fillStyle = skyColor(state.time);
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(15,14,12,0.85)';
  for (const [x, y, w, h] of [[90, 90, 60, 130], [230, 120, 50, 100], [640, 70, 70, 150], [810, 130, 55, 90], [450, 110, 40, 110]]) {
    ctx.fillRect(x, y, w, h);
  }
  ctx.fillRect(0, GRID.y - 24, W, 24);
  ctx.fillStyle = 'rgba(216,207,192,0.7)';
  ctx.font = '13px sans-serif';
  ctx.textAlign = 'left';
  const d = darkness(state.time);
  ctx.fillText(d > 0.5 ? '🌙 Superficie: hostil de noche. Que nadie salga sin motivo.' : '☀️ Superficie: el yermo espera al que se atreva.', 44, GRID.y - 8);
}

function drawShelter(ctx) {
  ctx.fillStyle = '#181511';
  ctx.fillRect(GRID.x - 8, GRID.y - 8, GRID.w + 16, ROWS * CELL_H + 16);
  ctx.strokeStyle = '#3d3529';
  ctx.lineWidth = 4;
  ctx.strokeRect(GRID.x - 8, GRID.y - 8, GRID.w + 16, ROWS * CELL_H + 16);

  const rooms = Object.values(state.rooms);
  for (let i = 0; i < COLS * ROWS; i++) {
    const rect = slotRect(i);
    if (i < rooms.length) {
      const room = rooms[i];
      const def = roomTypeOf(room);
      ctx.fillStyle = room.broken ? '#241413' : '#242019';
      ctx.fillRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
      const art = artFor(room.type || room.id, room.level);
      if (art) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
        ctx.clip();
        const iw = art.naturalWidth;
        const ih = art.naturalHeight;
        const scale = Math.max((rect.w - 4) / iw, (rect.h - 4) / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.drawImage(art, rect.x + 2 + ((rect.w - 4) - dw) / 2, rect.y + 2 + ((rect.h - 4) - dh) / 2, dw, dh);
        ctx.fillStyle = room.broken ? 'rgba(60,15,12,0.55)' : 'rgba(10,8,6,0.38)';
        ctx.fillRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
        ctx.restore();
      }
      ctx.strokeStyle = state.selectedRoom === room.id ? '#c8963e' : '#3d3529';
      ctx.lineWidth = state.selectedRoom === room.id ? 3 : 2;
      ctx.strokeRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
      ctx.textAlign = 'center';
      ctx.font = '20px serif';
      ctx.fillStyle = '#d8cfc0';
      ctx.fillText(def.icon, rect.x + 22, rect.y + 26);
      ctx.font = '11px sans-serif';
      ctx.fillStyle = room.broken ? '#c0554d' : '#b7ab95';
      ctx.fillText(def.name, rect.x + rect.w / 2 + 12, rect.y + 16);
      for (let p = 0; p < room.level; p++) {
        ctx.fillStyle = '#c8963e';
        ctx.fillRect(rect.x + rect.w - 26 + p * 8, rect.y + 10, 6, 6);
      }
      if (room.broken) {
        ctx.font = '13px sans-serif';
        ctx.fillStyle = '#c0554d';
        ctx.fillText('⚠ AVERIADA', rect.x + rect.w / 2, rect.y + 42);
      }
      const workers = roomWorkers(room.id).length;
      if (def.job && workers > 0 && room.id !== 'viviendas') {
        ctx.font = '10px sans-serif';
        ctx.fillStyle = '#8d8371';
        ctx.fillText(`${workers} trabajando`, rect.x + rect.w / 2, rect.y + 42);
      }
      if (def.job === 'estudiar') {
        const student = state.survivors.find(s => !s.dead && !s.exp && s.task.type === 'estudiar');
        if (student) {
          ctx.font = '10px sans-serif';
          ctx.fillStyle = '#8d8371';
          ctx.fillText(`estudiando ${Math.round(student.training || 0)}%`, rect.x + rect.w / 2, rect.y + 42);
        }
      }
    } else {
      ctx.strokeStyle = '#2e2921';
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(rect.x + 8, rect.y + 8, rect.w - 16, rect.h - 16);
      ctx.setLineDash([]);
      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#4a4336';
      ctx.textAlign = 'center';
      ctx.fillText('espacio libre', rect.x + rect.w / 2, rect.y + rect.h / 2);
    }
  }
}

function drawSurvivors(ctx) {
  for (const s of state.survivors) {
    const pos = survivorPos(s);
    if (!pos) continue;
    if (state.selected === s.id) {
      ctx.strokeStyle = '#c8963e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 17, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 11, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.fill();
    ctx.strokeStyle = s.salud < 40 ? '#c0554d' : '#12100d';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#12100d';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(s.name[0], pos.x, pos.y + 4);
    if (s.task.type === 'dormir') {
      ctx.fillStyle = '#cfd6ff';
      ctx.font = '11px sans-serif';
      ctx.fillText('Zz', pos.x + 13, pos.y - 11);
    }
    if (s.conditions.length) {
      ctx.fillStyle = '#c0554d';
      ctx.beginPath();
      ctx.arc(pos.x - 9, pos.y - 9, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawOverlay(ctx) {
  const d = darkness(state.time);
  if (d <= 0) return;
  ctx.fillStyle = `rgba(5,8,20,${0.45 * d})`;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < COLS * ROWS; i++) {
    if (i >= Object.values(state.rooms).length) continue;
    const rect = slotRect(i);
    const grad = ctx.createRadialGradient(rect.x + rect.w / 2, rect.y + rect.h / 2, 5, rect.x + rect.w / 2, rect.y + rect.h / 2, 110);
    grad.addColorStop(0, 'rgba(255,190,90,0.14)');
    grad.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  }
}

export function draw(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  drawSurface(ctx);
  drawShelter(ctx);
  drawSurvivors(ctx);
  drawOverlay(ctx);
}

export function clockText() {
  const h = Math.floor(state.time);
  const m = Math.floor((state.time - h) * 60);
  return `Día ${state.day} · ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
