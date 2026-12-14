import { state, reset } from './state.js';
import { update } from './sim.js';
import { draw } from './render.js';
import { initUI, refreshUI, buildHudResources, forceRebuildCards, renderTab } from './ui.js';
import { saveGame, loadGame, hasSave, clearSave } from './storage.js';

const canvas = document.getElementById('game');
const menuPrincipal = document.getElementById('menu-principal');
const menuPausa = document.getElementById('menu-pausa');
const panelOpciones = document.getElementById('panel-opciones');
const menuBotones = document.getElementById('menu-botones');
const menuSalida = document.getElementById('menu-salida');
const btnCargar = document.getElementById('m-cargar');
const btnPause = document.getElementById('btn-pause');
const bannerCrisis = document.getElementById('crisis-banner');

const CLAVE_OPCIONES = 'ultimo-refugio-opciones-v1';
let opciones = { crt: true, consejos: true };
try {
  const guardadas = JSON.parse(localStorage.getItem(CLAVE_OPCIONES) || 'null');
  if (guardadas && typeof guardadas === 'object') opciones = { ...opciones, ...guardadas };
} catch { /* opciones por defecto */ }

let jugando = false;
let last = performance.now();
let lastSavedDay = 1;
let volverDeOpciones = null;

function aplicarOpciones() {
  document.body.classList.toggle('sin-crt', !opciones.crt);
  const hint = document.getElementById('hint');
  if (hint) hint.classList.toggle('hidden', !opciones.consejos);
  document.getElementById('o-crt').textContent = `Efecto de pantalla CRT: ${opciones.crt ? 'SÍ' : 'NO'}`;
  document.getElementById('o-consejos').textContent = `Consejos de ayuda: ${opciones.consejos ? 'SÍ' : 'NO'}`;
  try {
    localStorage.setItem(CLAVE_OPCIONES, JSON.stringify(opciones));
  } catch { /* sin almacenamiento */ }
}

function abrirOpciones(desde) {
  volverDeOpciones = desde;
  if (desde === 'pausa') menuPausa.classList.add('hidden');
  if (desde === 'principal') menuPrincipal.classList.add('hidden');
  panelOpciones.classList.remove('hidden');
}

function cerrarOpciones() {
  panelOpciones.classList.add('hidden');
  if (volverDeOpciones === 'pausa') menuPausa.classList.remove('hidden');
  else menuPrincipal.classList.remove('hidden');
}

function mostrarMenuPrincipal() {
  jugando = false;
  state.paused = true;
  menuPausa.classList.add('hidden');
  panelOpciones.classList.add('hidden');
  menuSalida.classList.add('hidden');
  menuBotones.classList.remove('hidden');
  btnCargar.disabled = !hasSave();
  bannerCrisis.classList.add('hidden');
  menuPrincipal.classList.remove('hidden');
  lastSavedDay = state.day;
}

function mostrarIntro() {
  const intro = document.getElementById('intro');
  const fase1 = document.getElementById('intro-cita');
  const fase2 = document.getElementById('intro-traspaso');
  intro.classList.remove('hidden', 'apagando');
  fase1.classList.remove('hidden');
  fase2.classList.add('hidden');
  if (mostrarIntro.timer) clearTimeout(mostrarIntro.timer);
  mostrarIntro.timer = setTimeout(() => {
    mostrarIntro.timer = null;
    fase1.classList.add('hidden');
    fase2.classList.remove('hidden');
  }, 4500);
}

function cerrarIntro() {
  const intro = document.getElementById('intro');
  if (mostrarIntro.timer) {
    clearTimeout(mostrarIntro.timer);
    mostrarIntro.timer = null;
  }
  intro.classList.add('apagando');
  setTimeout(() => {
    intro.classList.add('hidden');
    intro.classList.remove('apagando');
    state.paused = false;
    last = performance.now();
  }, 1200);
}

function iniciarPartida(nueva) {
  if (nueva) {
    reset();
    forceRebuildCards();
  } else {
    if (!loadGame()) return;
    forceRebuildCards();
  }
  lastSavedDay = state.day;
  jugando = true;
  state.paused = nueva;
  menuPrincipal.classList.add('hidden');
  menuPausa.classList.add('hidden');
  panelOpciones.classList.add('hidden');
  menuSalida.classList.add('hidden');
  menuBotones.classList.remove('hidden');
  renderTab();
  if (nueva) mostrarIntro();
}

function abrirPausa() {
  if (!jugando || state.modal) return;
  state.paused = true;
  panelOpciones.classList.add('hidden');
  menuPausa.classList.remove('hidden');
}

function reanudar() {
  if (!jugando) return;
  menuPausa.classList.add('hidden');
  panelOpciones.classList.add('hidden');
  state.paused = false;
  last = performance.now();
}

function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  if (jugando) {
    update(dt);
    if (!state.gameOver && state.day !== lastSavedDay) {
      lastSavedDay = state.day;
      saveGame();
    }
    draw(canvas);
    refreshUI();
  }
  requestAnimationFrame(loop);
}

document.getElementById('m-crear').addEventListener('click', () => iniciarPartida(true));
btnCargar.addEventListener('click', () => iniciarPartida(false));
document.getElementById('m-opciones').addEventListener('click', () => abrirOpciones('principal'));
document.getElementById('m-salir').addEventListener('click', () => {
  menuBotones.classList.add('hidden');
  menuSalida.classList.remove('hidden');
});
document.getElementById('m-volver').addEventListener('click', () => {
  menuSalida.classList.add('hidden');
  menuBotones.classList.remove('hidden');
});
document.getElementById('p-reanudar').addEventListener('click', reanudar);
document.getElementById('p-opciones').addEventListener('click', () => abrirOpciones('pausa'));
document.getElementById('p-menu').addEventListener('click', () => {
  if (jugando) saveGame();
  mostrarMenuPrincipal();
});
document.getElementById('o-crt').addEventListener('click', () => {
  opciones.crt = !opciones.crt;
  aplicarOpciones();
});
document.getElementById('o-consejos').addEventListener('click', () => {
  opciones.consejos = !opciones.consejos;
  aplicarOpciones();
});
document.getElementById('o-volver').addEventListener('click', cerrarOpciones);
btnPause.addEventListener('click', () => {
  if (jugando && !menuPausa.classList.contains('hidden')) reanudar();
  else abrirPausa();
});
window.addEventListener('ur-pausa', abrirPausa);
window.addEventListener('ur-nueva-partida', () => {
  clearSave();
  reset();
  forceRebuildCards();
  jugando = true;
  state.paused = true;
  lastSavedDay = state.day;
  bannerCrisis.classList.add('hidden');
  menuPausa.classList.add('hidden');
  panelOpciones.classList.add('hidden');
  renderTab();
  mostrarIntro();
});
const introCita = document.getElementById('intro-cita');
if (introCita) introCita.addEventListener('click', () => {
  if (mostrarIntro.timer) {
    clearTimeout(mostrarIntro.timer);
    mostrarIntro.timer = null;
    introCita.classList.add('hidden');
    document.getElementById('intro-traspaso').classList.remove('hidden');
  }
});
const introAsumir = document.getElementById('intro-asumir');
if (introAsumir) introAsumir.addEventListener('click', cerrarIntro);
window.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!panelOpciones.classList.contains('hidden')) { cerrarOpciones(); return; }
  if (!jugando || state.modal) return;
  if (menuPausa.classList.contains('hidden')) abrirPausa();
  else reanudar();
});

buildHudResources();
initUI(canvas);
aplicarOpciones();
reset();
forceRebuildCards();
mostrarMenuPrincipal();
requestAnimationFrame(loop);
