import Matter from 'matter-js';
import { CHARACTERS } from './characters.js';
import {
  engine, MACHINE, CARD_W, CARD_H, W, H,
  SLOT_X, SLOT_Y, SLOT_W, SLOT_H,
} from './physics.js';

const { Composite } = Matter;

// ── Helpers ───────────────────────────────────────────────────────────────────

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y,     x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x,     y + h, r);
  ctx.arcTo(x,     y + h, x,     y,     r);
  ctx.arcTo(x,     y,     x + w, y,     r);
  ctx.closePath();
}

// ── Machine chrome ────────────────────────────────────────────────────────────

function drawMachineBody(ctx) {
  const { outerX: ox, outerY: oy, outerW: ow, outerH: oh,
          glassX: gx, glassY: gy, glassW: gw, glassH: gh } = MACHINE;

  // Drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#a8d8f0';
  roundRect(ctx, ox, oy, ow, oh, 20);
  ctx.fill();
  ctx.restore();

  // Outer machine body
  ctx.fillStyle = '#a8d8f0';
  roundRect(ctx, ox, oy, ow, oh, 20);
  ctx.fill();

  // Highlight rim
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 3;
  roundRect(ctx, ox + 2, oy + 2, ow - 4, oh - 4, 18);
  ctx.stroke();

  // Lower body (darker panel below glass)
  const lbY = gy + gh;
  ctx.fillStyle = '#88c4e0';
  roundRect(ctx, ox + 4, lbY + 2, ow - 8, oh - (lbY - oy) - 6, 12);
  ctx.fill();

  // Glass window frame
  ctx.fillStyle = '#70b8e0';
  roundRect(ctx, gx - 8, gy - 8, gw + 16, gh + 16, 12);
  ctx.fill();

  // Glass interior tint
  ctx.fillStyle = 'rgba(220,245,255,0.18)';
  roundRect(ctx, gx, gy, gw, gh, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 2;
  roundRect(ctx, gx, gy, gw, gh, 6);
  ctx.stroke();

  // Dispense slot (bottom-right of lower panel)
  // Outer bezel
  ctx.fillStyle = '#60a0c8';
  roundRect(ctx, SLOT_X - 4, SLOT_Y - SLOT_H/2 - 6, SLOT_W + 8, SLOT_H + 12, 10);
  ctx.fill();
  // Inner opening (dark recess)
  ctx.fillStyle = 'rgba(15,30,50,0.55)';
  roundRect(ctx, SLOT_X, SLOT_Y - SLOT_H/2, SLOT_W, SLOT_H, 7);
  ctx.fill();
  // Subtle inner highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, SLOT_X + 2, SLOT_Y - SLOT_H/2 + 2, SLOT_W - 4, SLOT_H - 4, 5);
  ctx.stroke();

  // Floor gap slit — small dark opening at bottom-center of glass frame
  // gives a visual hint of where cards exit into the chute
  const gapW = 54, gapX = gx + gw / 2 - gapW / 2;
  ctx.fillStyle = 'rgba(10,25,45,0.45)';
  ctx.fillRect(gapX, gy + gh - 4, gapW, 12);

  // ROTATE button visual — circle arc centered at (bx, by)
  // bx = ox+80 = 120, by = lbY+90 = 580
  const bx = ox + 80, by = lbY + 90;
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(bx, by, 42, 0, Math.PI * 2);
  ctx.stroke();

  // Corner bolts
  ctx.fillStyle = '#70b8e0';
  for (const [boltX, boltY] of [
    [ox + 16, oy + 16], [ox + ow - 16, oy + 16],
    [ox + 16, oy + oh - 16], [ox + ow - 16, oy + oh - 16],
  ]) {
    ctx.beginPath();
    ctx.arc(boltX, boltY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

// ── Physics cards ─────────────────────────────────────────────────────────────

function drawCard(ctx, body, wireframe) {
  const charId = body.label.replace('card_', '');
  const char = CHARACTERS[charId];
  if (!char) return;

  const { position: pos, angle } = body;
  const cw = CARD_W, ch = CARD_H;

  ctx.save();
  ctx.translate(pos.x, pos.y);
  ctx.rotate(angle);

  if (wireframe) {
    ctx.strokeStyle = char.color;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-cw / 2, -ch / 2, cw, ch);
    ctx.restore();
    return;
  }

  // Card face
  ctx.fillStyle = char.color;
  roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 4);
  ctx.fill();

  // White border
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 2;
  roundRect(ctx, -cw / 2 + 2, -ch / 2 + 2, cw - 4, ch - 4, 3);
  ctx.stroke();

  // Character art (upper 68%)
  const artH = (ch - 6) * 0.68;
  char.draw(ctx, -cw / 2 + 3, -ch / 2 + 3, cw - 6, artH);

  // Name bar
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(-cw / 2 + 2, ch / 2 - 16, cw - 4, 14);
  ctx.fillStyle = '#fff';
  ctx.font = `bold 4.5px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(char.name.toUpperCase(), 0, ch / 2 - 6);
  const stars = char.rarity === 'ultra' ? '★★★' : char.rarity === 'rare' ? '★★' : '★';
  ctx.fillStyle = char.accentColor;
  ctx.font = `3.5px monospace`;
  ctx.fillText(stars, 0, ch / 2 - 1.5);

  ctx.textAlign = 'left';
  ctx.restore();
}

// ── Dispensed card on shelf ───────────────────────────────────────────────────

function drawDispensedCard(ctx, dispensed) {
  if (!dispensed) return;
  const { charId, x, y, angle } = dispensed;
  const char = CHARACTERS[charId];
  if (!char) return;

  const cw = CARD_W * 1.4;
  const ch = CARD_H * 1.4;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Glow behind card
  ctx.shadowColor = char.color;
  ctx.shadowBlur = 18;

  ctx.fillStyle = char.color;
  roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 6);
  ctx.fill();

  ctx.shadowBlur = 0;

  // White border
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2.5;
  roundRect(ctx, -cw / 2 + 2.5, -ch / 2 + 2.5, cw - 5, ch - 5, 5);
  ctx.stroke();

  // Character art
  const artH = (ch - 7) * 0.68;
  char.draw(ctx, -cw / 2 + 3.5, -ch / 2 + 3.5, cw - 7, artH);

  // Name bar
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(-cw / 2 + 2.5, ch / 2 - 19, cw - 5, 16.5);
  ctx.fillStyle = '#fff';
  ctx.font = `bold 5.5px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(char.name.toUpperCase(), 0, ch / 2 - 8);
  const stars = char.rarity === 'ultra' ? '★★★' : char.rarity === 'rare' ? '★★' : '★';
  ctx.fillStyle = char.accentColor;
  ctx.font = `4px monospace`;
  ctx.fillText(stars, 0, ch / 2 - 2.5);

  // "Tap" hint pulse
  const pulse = 0.6 + 0.4 * Math.sin(performance.now() / 400);
  ctx.fillStyle = `rgba(255,255,255,${pulse * 0.55})`;
  ctx.font = `bold 4px monospace`;
  ctx.letterSpacing = '1px';
  ctx.fillText('TAP', 0, -ch / 2 - 5);

  ctx.textAlign = 'left';
  ctx.restore();
}

// ── Wireframe overlay ─────────────────────────────────────────────────────────

function drawWireframe(ctx) {
  const bodies = Composite.allBodies(engine.world);
  const colors = { wall: '#00ff88', floor: '#ff4444', ramp: '#4488ff', chute: '#ff8800' };

  for (const body of bodies) {
    if (!body.isStatic) continue;
    const color = colors[body.label] || '#ffffff';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const v = body.vertices;
    ctx.moveTo(v[0].x, v[0].y);
    for (let i = 1; i < v.length; i++) ctx.lineTo(v[i].x, v[i].y);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    const labels = { floor: 'Floor', ramp: 'Ramp', chute: 'Chute' };
    if (labels[body.label]) ctx.fillText(labels[body.label], body.position.x, body.position.y - 8);
    ctx.textAlign = 'left';
  }
}

// ── Main render loop ──────────────────────────────────────────────────────────

export function startRenderLoop(canvas, getState) {
  const ctx = canvas.getContext('2d');

  function frame() {
    const state = getState();
    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = '#f5c89a';
    ctx.fillRect(0, 0, W, H);

    drawMachineBody(ctx);

    // Physics cards (inside glass compartment)
    for (const body of Composite.allBodies(engine.world)) {
      if (body.label?.startsWith('card_')) {
        drawCard(ctx, body, state.wireframe);
      }
    }

    if (state.wireframe) drawWireframe(ctx);

    // Dispensed card drawn LAST (on top of everything)
    drawDispensedCard(ctx, state.dispensedCard);

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
