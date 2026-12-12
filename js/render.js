import { state, ROOMS } from './state.js';

const W = 960;
const H = 540;
const AREA = { x: 40, y: 290, w: 880, h: 200 };
const ROOM_W = AREA.w / ROOMS.length;
const FLOOR = AREA.y + AREA.h;

const SKY_STOPS = [
  [0, [11, 16, 38]],
  [5, [11, 16, 38]],
  [7, [96, 70, 90]],
  [10, [91, 127, 166]],
  [16, [91, 127, 166]],
  [19, [179, 88, 63]],
  [21.5, [11, 16, 38]],
  [24, [11, 16, 38]],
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

function roomRect(i) {
  return { x: AREA.x + i * ROOM_W, y: AREA.y, w: ROOM_W, h: AREA.h };
}

export function roomAt(px, py) {
  if (py < AREA.y || py > FLOOR) return null;
  const i = Math.floor((px - AREA.x) / ROOM_W);
  if (i < 0 || i >= ROOMS.length) return null;
  return ROOMS[i];
}

export function survivorAt(px, py) {
  for (const s of state.survivors) {
    if (s.dead || s.exp) continue;
    const pos = survivorPos(s);
    if (pos && Math.hypot(px - pos.x, py - pos.y) <= 20) return s;
  }
  return null;
}

function survivorPos(s) {
  if (s.dead || s.exp) return null;
  const idx = ROOMS.findIndex(r => r.id === s.task.roomId);
  if (idx < 0) return null;
  const rect = roomRect(idx);
  const order = state.survivors.filter(o => !o.dead && !o.exp && o.task.roomId === s.task.roomId);
  const k = order.indexOf(s);
  return { x: rect.x + 60 + k * 60, y: FLOOR - 20 };
}

function drawScene(ctx) {
  ctx.fillStyle = skyColor(state.time);
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(15,14,12,0.85)';
  const ruins = [[120, 120, 70, 170], [260, 160, 55, 130], [620, 100, 80, 190], [790, 170, 60, 120], [460, 190, 45, 100]];
  for (const [x, y, w, h] of ruins) ctx.fillRect(x, y, w, h);
  ctx.fillRect(0, AREA.y - 30, W, 30);

  ctx.fillStyle = '#1d1a16';
  ctx.fillRect(AREA.x, AREA.y, AREA.w, AREA.h);
  ctx.strokeStyle = '#3d3529';
  ctx.lineWidth = 4;
  ctx.strokeRect(AREA.x, AREA.y, AREA.w, AREA.h);
  ctx.beginPath();
  ctx.moveTo(AREA.x, FLOOR);
  ctx.lineTo(AREA.x + AREA.w, FLOOR);
  ctx.stroke();

  ROOMS.forEach((room, i) => {
    const r = roomRect(i);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.font = '26px serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d8cfc0';
    ctx.fillText(room.icon, r.x + r.w / 2, r.y + 60);
    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#b7ab95';
    ctx.fillText(room.name, r.x + r.w / 2, r.y + 84);
  });

  ctx.font = '30px serif';
  const beds = [
    [roomRect(0).x + 50, FLOOR - 34],
    [roomRect(0).x + 130, FLOOR - 34],
    [roomRect(0).x + 210, FLOOR - 34],
  ];
  for (const [x, y] of beds) ctx.fillText('🛏️', x, y);
}

function drawSurvivors(ctx) {
  for (const s of state.survivors) {
    const pos = survivorPos(s);
    if (!pos) continue;
    if (state.selected === s.id) {
      ctx.strokeStyle = '#c8963e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 20, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 14, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.fill();
    ctx.strokeStyle = s.salud < 40 ? '#c0554d' : '#12100d';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#12100d';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(s.name[0], pos.x, pos.y + 5);
    if (s.task.type === 'dormir') {
      ctx.fillStyle = '#cfd6ff';
      ctx.font = '13px sans-serif';
      ctx.fillText('Zz', pos.x + 16, pos.y - 14);
    }
  }
}

function drawOverlay(ctx) {
  const d = darkness(state.time);
  if (d <= 0) return;
  ctx.fillStyle = `rgba(5,8,20,${0.5 * d})`;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < ROOMS.length; i++) {
    const r = roomRect(i);
    const grad = ctx.createRadialGradient(r.x + r.w / 2, r.y + 110, 10, r.x + r.w / 2, r.y + 110, 130);
    grad.addColorStop(0, 'rgba(255,190,90,0.16)');
    grad.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(r.x, r.y, r.w, r.h);
  }
}

export function draw(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  drawScene(ctx);
  drawSurvivors(ctx);
  drawOverlay(ctx);
  const night = darkness(state.time) > 0.5;
  ctx.fillStyle = 'rgba(216,207,192,0.85)';
  ctx.font = '15px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(night ? '🌙 Es de noche: todos descansan' : '☀️ Es de día: asignad tareas y preparaos', 56, 278);
}

export function clockText() {
  const h = Math.floor(state.time);
  const m = Math.floor((state.time - h) * 60);
  return `Día ${state.day} · ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
