import {
  applyTumbleImpulses,
  ejectOneCard,
  SHELF_REST_X,
  SHELF_REST_Y,
  CX,
  FLOOR_Y,
  RIGHT_X_E,
} from './physics.js';
import { showReveal } from './ui.js';

export const STATE = { IDLE: 'idle', SPINNING: 'spinning', WAITING: 'waiting', REVEALING: 'revealing' };

export const gameState = {
  phase: STATE.IDLE,
  wireframe: false,
  dispensedCard: null,  // { charId, x, y, angle }
};

const DEST_X     = SHELF_REST_X;   // 382
const DEST_Y     = SHELF_REST_Y;   // 620
const DEST_ANGLE = -0.12;

// Chute waypoints (card travels: glass → floor gap → down chute → ramp → slot)
const WP1_X = CX;              // 240  — floor gap center
const WP1_Y = FLOOR_Y + 8;    // 498  — just below glass floor
const WP2_X = RIGHT_X_E - 25; // 390  — ramp exit (right side)
const WP2_Y = FLOOR_Y + 92;   // 582  — bottom of ramp path
// WP3 = DEST (slot rest)

function lerp(a, b, t) { return a + (b - a) * t; }
function angleLerp(a, b, t) {
  let d = b - a;
  while (d >  Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

function tweenToSlot(card, onDone) {
  const t0  = performance.now();
  const dur = 1100;   // total ms for journey through chute

  const sx = card.x, sy = card.y, sa = card.angle;

  function step(now) {
    const p = Math.min((now - t0) / dur, 1);
    let x, y, angle;

    if (p < 0.38) {
      // Phase 1 (0→38%): fall from pickup position toward floor gap center
      const q = ease(p / 0.38);
      x     = lerp(sx, WP1_X, q);
      y     = lerp(sy, WP1_Y, q);
      angle = angleLerp(sa, 0.25, q);
    } else if (p < 0.70) {
      // Phase 2 (38→70%): slide along ramp (down-right)
      const q = ease((p - 0.38) / 0.32);
      x     = lerp(WP1_X, WP2_X, q);
      y     = lerp(WP1_Y, WP2_Y, q);
      angle = angleLerp(0.25, 0.38, q);  // match ramp angle
    } else {
      // Phase 3 (70→100%): slide into slot and settle
      const q = ease((p - 0.70) / 0.30);
      x     = lerp(WP2_X, DEST_X, q);
      y     = lerp(WP2_Y, DEST_Y, q);
      angle = angleLerp(0.38, DEST_ANGLE, q);
    }

    gameState.dispensedCard = { charId: card.charId, x, y, angle };
    if (p < 1) requestAnimationFrame(step);
    else onDone();
  }

  requestAnimationFrame(step);
}

let btnRotate;
const timers = [];
function after(ms, fn) { const id = setTimeout(fn, ms); timers.push(id); }
function clearTimers() { timers.forEach(clearTimeout); timers.length = 0; }

export function initGame(btn) {
  btnRotate = btn;
  btn.addEventListener('click', onRotate);
}

function setPhase(p) {
  gameState.phase = p;
  if (btnRotate) btnRotate.disabled = (p === STATE.SPINNING || p === STATE.REVEALING);
}

function onRotate() {
  if (gameState.phase === STATE.SPINNING || gameState.phase === STATE.REVEALING) return;
  gameState.dispensedCard = null;
  clearTimers();
  setPhase(STATE.SPINNING);

  // Three impulse bursts for drama
  applyTumbleImpulses();
  after(200, applyTumbleImpulses);
  after(500, applyTumbleImpulses);

  // After 1.8s, eject a card and send it through the chute animation
  after(1800, () => {
    const card = ejectOneCard();
    if (!card) { setPhase(STATE.IDLE); return; }
    tweenToSlot(card, () => setPhase(STATE.WAITING));
  });
}

export function handleCanvasClick(lx, ly) {
  if (gameState.phase !== STATE.WAITING || !gameState.dispensedCard) return;
  const { x, y } = gameState.dispensedCard;
  const hw = 36, hh = 50;
  if (lx >= x - hw && lx <= x + hw && ly >= y - hh && ly <= y + hh) {
    setPhase(STATE.REVEALING);
    showReveal(gameState.dispensedCard.charId, () => {
      gameState.dispensedCard = null;
      setPhase(STATE.IDLE);
    });
  }
}
