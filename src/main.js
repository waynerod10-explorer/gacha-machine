import { initPhysics, W, H } from './physics.js';
import { startRenderLoop } from './renderer.js';
import { initGame, gameState, handleCanvasClick } from './game.js';

const wrapper   = document.getElementById('canvas-wrapper');
const canvas    = document.getElementById('gameCanvas');
const btnRotate = document.getElementById('btn-rotate');
const btnHide   = document.getElementById('btn-hide');

canvas.width  = W;
canvas.height = H;

// ── Responsive scaling ────────────────────────────────────────────────────────

function resizeCanvas() {
  const scaleX = window.innerWidth  / W;
  const scaleY = window.innerHeight / H;
  const scale  = Math.min(scaleX, scaleY);   // fill viewport, keep aspect ratio

  const cssW = Math.round(W * scale);
  const cssH = Math.round(H * scale);

  canvas.style.width  = cssW + 'px';
  canvas.style.height = cssH + 'px';
  wrapper.style.width  = cssW + 'px';
  wrapper.style.height = cssH + 'px';

  // ROTATE button: canvas circle drawn at center (120, 580), radius 42 → top-left (78, 538)
  positionBtn(btnRotate, scale, 78, 538, 84, 84);
  // Hide Inside: top-right area of machine
  positionBtn(btnHide,   scale, 290, 104, 120, 30);
}

function positionBtn(btn, scale, lx, ly, bw, bh) {
  btn.style.left   = Math.round(lx * scale) + 'px';
  btn.style.top    = Math.round(ly * scale) + 'px';
  btn.style.width  = Math.round(bw * scale) + 'px';
  btn.style.height = Math.round(bh * scale) + 'px';
  btn.style.fontSize = Math.max(8, Math.round(9 * scale)) + 'px';
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ── Click / touch events ──────────────────────────────────────────────────────

function toLogical(clientX, clientY) {
  const rect  = canvas.getBoundingClientRect();
  const scale = W / rect.width;
  return { lx: (clientX - rect.left) * scale, ly: (clientY - rect.top) * scale };
}

canvas.addEventListener('click', (e) => {
  const { lx, ly } = toLogical(e.clientX, e.clientY);
  handleCanvasClick(lx, ly);
});

canvas.addEventListener('touchend', (e) => {
  e.preventDefault();
  const t = e.changedTouches[0];
  const { lx, ly } = toLogical(t.clientX, t.clientY);
  handleCanvasClick(lx, ly);
}, { passive: false });

// ── Wireframe toggle ──────────────────────────────────────────────────────────

btnHide.addEventListener('click', () => {
  gameState.wireframe = !gameState.wireframe;
  btnHide.textContent = gameState.wireframe ? 'Show Game' : 'Show Inside';
});

// ── Boot ──────────────────────────────────────────────────────────────────────

initPhysics();
initGame(btnRotate);
startRenderLoop(canvas, () => gameState);
