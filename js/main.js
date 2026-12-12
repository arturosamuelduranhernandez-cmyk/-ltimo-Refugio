import { state, reset } from './state.js';
import { update } from './sim.js';
import { draw } from './render.js';
import { initUI, refreshUI, buildHudResources } from './ui.js';

const canvas = document.getElementById('game');
let last = performance.now();

function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  update(dt);
  draw(canvas);
  refreshUI();
  requestAnimationFrame(loop);
}

buildHudResources();
initUI(canvas);
reset();
requestAnimationFrame(loop);
