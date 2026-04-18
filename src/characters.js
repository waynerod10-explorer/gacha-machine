// All characters drawn on a 32x32 logical grid scaled to (w, h)

function s(val, w) { return (val / 32) * w; }
function sy(val, h) { return (val / 32) * h; }

function drawFace(ctx, x, y, w, h, headColor, earColor, eyeColor = '#1a1a2e') {
  const sc = w / 32;
  // blush
  ctx.fillStyle = 'rgba(255,140,140,0.55)';
  ctx.fillRect(x + 7*sc, y + 15*sc, 3*sc, 2*sc);
  ctx.fillRect(x + 22*sc, y + 15*sc, 3*sc, 2*sc);
  // eyes
  ctx.fillStyle = eyeColor;
  ctx.fillRect(x + 11*sc, y + 12*sc, 3*sc, 3*sc);
  ctx.fillRect(x + 18*sc, y + 12*sc, 3*sc, 3*sc);
  // eye shine
  ctx.fillStyle = '#fff';
  ctx.fillRect(x + 13*sc, y + 12*sc, 1*sc, 1*sc);
  ctx.fillRect(x + 20*sc, y + 12*sc, 1*sc, 1*sc);
}

// ── COMMON ────────────────────────────────────────────────────────────────────

function drawNeko(ctx, x, y, w, h) {
  const sc = w / 32;
  // body
  ctx.fillStyle = '#7eb8d4';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // head
  ctx.fillStyle = '#b8d4e8';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2);
  ctx.fill();
  // ears
  ctx.fillStyle = '#7eb8d4';
  ctx.beginPath();
  ctx.moveTo(x + 8*sc, y + 7*sc); ctx.lineTo(x + 12*sc, y + 12*sc); ctx.lineTo(x + 6*sc, y + 12*sc); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 24*sc, y + 7*sc); ctx.lineTo(x + 26*sc, y + 12*sc); ctx.lineTo(x + 20*sc, y + 12*sc); ctx.fill();
  // inner ear
  ctx.fillStyle = '#e8a0b0';
  ctx.beginPath();
  ctx.moveTo(x + 9*sc, y + 8*sc); ctx.lineTo(x + 11*sc, y + 11*sc); ctx.lineTo(x + 8*sc, y + 11*sc); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 23*sc, y + 8*sc); ctx.lineTo(x + 25*sc, y + 11*sc); ctx.lineTo(x + 21*sc, y + 11*sc); ctx.fill();
  drawFace(ctx, x, y, w, h, '#b8d4e8', '#7eb8d4');
  // nose
  ctx.fillStyle = '#e88fa0';
  ctx.fillRect(x + 15*sc, y + 14*sc, 2*sc, 1.5*sc);
  // tail
  ctx.strokeStyle = '#7eb8d4';
  ctx.lineWidth = 3*sc;
  ctx.beginPath();
  ctx.moveTo(x + 20*sc, y + 28*sc);
  ctx.quadraticCurveTo(x + 28*sc, y + 24*sc, x + 26*sc, y + 18*sc);
  ctx.stroke();
}

function drawKitsune(ctx, x, y, w, h) {
  const sc = w / 32;
  // body
  ctx.fillStyle = '#e8a06a';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // head
  ctx.fillStyle = '#f0c090';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2);
  ctx.fill();
  // fox ears (pointed)
  ctx.fillStyle = '#e8a06a';
  ctx.beginPath();
  ctx.moveTo(x + 9*sc, y + 4*sc); ctx.lineTo(x + 14*sc, y + 11*sc); ctx.lineTo(x + 6*sc, y + 11*sc); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 23*sc, y + 4*sc); ctx.lineTo(x + 26*sc, y + 11*sc); ctx.lineTo(x + 18*sc, y + 11*sc); ctx.fill();
  // inner ear
  ctx.fillStyle = '#f5d0b0';
  ctx.beginPath();
  ctx.moveTo(x + 10*sc, y + 6*sc); ctx.lineTo(x + 13*sc, y + 10*sc); ctx.lineTo(x + 8*sc, y + 10*sc); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 22*sc, y + 6*sc); ctx.lineTo(x + 25*sc, y + 10*sc); ctx.lineTo(x + 20*sc, y + 10*sc); ctx.fill();
  drawFace(ctx, x, y, w, h, '#f0c090', '#e8a06a');
  // snout
  ctx.fillStyle = '#f5d0b0';
  ctx.fillRect(x + 13*sc, y + 14*sc, 6*sc, 4*sc);
  ctx.fillStyle = '#c06050';
  ctx.fillRect(x + 15*sc, y + 15*sc, 2*sc, 1.5*sc);
  // tail fluff
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(x + 25*sc, y + 26*sc, 6*sc, 4*sc, -0.4, 0, Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#e8a06a';
  ctx.beginPath();
  ctx.ellipse(x + 24*sc, y + 25*sc, 4*sc, 3*sc, -0.4, 0, Math.PI*2);
  ctx.fill();
}

function drawUsagi(ctx, x, y, w, h) {
  const sc = w / 32;
  // body
  ctx.fillStyle = '#e8d4f0';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // head
  ctx.fillStyle = '#f5eaff';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 14*sc, 9*sc, 8*sc, 0, 0, Math.PI*2);
  ctx.fill();
  // long bunny ears
  ctx.fillStyle = '#e8d4f0';
  ctx.beginPath();
  ctx.ellipse(x + 12*sc, y + 5*sc, 3*sc, 8*sc, -0.1, 0, Math.PI*2); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 20*sc, y + 5*sc, 3*sc, 8*sc, 0.1, 0, Math.PI*2); ctx.fill();
  // inner ear
  ctx.fillStyle = '#f5a0c0';
  ctx.beginPath();
  ctx.ellipse(x + 12*sc, y + 5*sc, 1.5*sc, 6*sc, -0.1, 0, Math.PI*2); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 20*sc, y + 5*sc, 1.5*sc, 6*sc, 0.1, 0, Math.PI*2); ctx.fill();
  drawFace(ctx, x, y, w, h, '#f5eaff', '#e8d4f0', '#5a3080');
  // cute nose
  ctx.fillStyle = '#f5a0c0';
  ctx.beginPath();
  ctx.arc(x + 16*sc, y + 15*sc, 1.5*sc, 0, Math.PI*2); ctx.fill();
}

function drawTanuki(ctx, x, y, w, h) {
  const sc = w / 32;
  // body (round)
  ctx.fillStyle = '#a07040';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 22*sc, 8*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // belly
  ctx.fillStyle = '#d4a870';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 23*sc, 5*sc, 5*sc, 0, 0, Math.PI*2); ctx.fill();
  // head
  ctx.fillStyle = '#c09060';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // round ears
  ctx.fillStyle = '#a07040';
  ctx.beginPath();
  ctx.arc(x + 9*sc, y + 8*sc, 3.5*sc, 0, Math.PI*2); ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 23*sc, y + 8*sc, 3.5*sc, 0, Math.PI*2); ctx.fill();
  // raccoon mask
  ctx.fillStyle = 'rgba(40,20,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x + 12*sc, y + 13*sc, 3.5*sc, 2.5*sc, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 20*sc, y + 13*sc, 3.5*sc, 2.5*sc, 0, 0, Math.PI*2); ctx.fill();
  drawFace(ctx, x, y, w, h, '#c09060', '#a07040');
  // straw hat
  ctx.fillStyle = '#d4b060';
  ctx.fillRect(x + 8*sc, y + 6*sc, 16*sc, 2*sc);
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 5*sc, 7*sc, 3*sc, 0, 0, Math.PI*2); ctx.fill();
}

function drawKappa(ctx, x, y, w, h) {
  const sc = w / 32;
  // body
  ctx.fillStyle = '#4aab6d';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // shell on back (circle hint)
  ctx.fillStyle = '#3a8a55';
  ctx.beginPath();
  ctx.arc(x + 16*sc, y + 22*sc, 5*sc, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#2a6a40';
  ctx.lineWidth = 1*sc;
  ctx.beginPath(); ctx.moveTo(x+16*sc, y+17*sc); ctx.lineTo(x+16*sc, y+27*sc); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+11*sc, y+22*sc); ctx.lineTo(x+21*sc, y+22*sc); ctx.stroke();
  // head
  ctx.fillStyle = '#6acb8d';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // dish on head
  ctx.fillStyle = '#4aab6d';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 7*sc, 7*sc, 3*sc, 0, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#a8e4c0';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 7*sc, 5*sc, 2*sc, 0, 0, Math.PI*2); ctx.fill();
  drawFace(ctx, x, y, w, h, '#6acb8d', '#4aab6d', '#1a3a2e');
  // beak
  ctx.fillStyle = '#f0c000';
  ctx.fillRect(x + 14*sc, y + 15*sc, 4*sc, 2*sc);
}

function drawTengu(ctx, x, y, w, h) {
  const sc = w / 32;
  // body
  ctx.fillStyle = '#c05050';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // robe accent
  ctx.fillStyle = '#902020';
  ctx.beginPath();
  ctx.moveTo(x + 9*sc, y + 18*sc); ctx.lineTo(x + 16*sc, y + 25*sc); ctx.lineTo(x + 23*sc, y + 18*sc); ctx.fill();
  // head
  ctx.fillStyle = '#e07070';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // black hair/hat
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(x + 8*sc, y + 6*sc, 16*sc, 5*sc);
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 8*sc, 8*sc, 4*sc, 0, 0, Math.PI*2); ctx.fill();
  drawFace(ctx, x, y, w, h, '#e07070', '#c05050', '#1a1a2e');
  // long nose (tengu!)
  ctx.fillStyle = '#f08070';
  ctx.beginPath();
  ctx.moveTo(x + 14*sc, y + 14*sc);
  ctx.lineTo(x + 24*sc, y + 16*sc);
  ctx.lineTo(x + 14*sc, y + 17*sc);
  ctx.fill();
  // wings hint
  ctx.fillStyle = '#1a1a2e';
  ctx.beginPath();
  ctx.ellipse(x + 6*sc, y + 20*sc, 4*sc, 6*sc, -0.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 26*sc, y + 20*sc, 4*sc, 6*sc, 0.5, 0, Math.PI*2); ctx.fill();
}

// ── RARE ──────────────────────────────────────────────────────────────────────

function drawKirin(ctx, x, y, w, h) {
  const sc = w / 32;
  // body
  ctx.fillStyle = '#d4af37';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // scales pattern
  ctx.strokeStyle = '#b8960a';
  ctx.lineWidth = 0.8*sc;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      ctx.beginPath();
      ctx.arc(x + (10+col*3.5)*sc, y + (20+row*4)*sc, 2*sc, Math.PI, Math.PI*2);
      ctx.stroke();
    }
  }
  // head
  ctx.fillStyle = '#f0d060';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // horn
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(x + 16*sc, y + 2*sc); ctx.lineTo(x + 13*sc, y + 8*sc); ctx.lineTo(x + 19*sc, y + 8*sc); ctx.fill();
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.moveTo(x + 16*sc, y + 4*sc); ctx.lineTo(x + 14*sc, y + 8*sc); ctx.lineTo(x + 18*sc, y + 8*sc); ctx.fill();
  // mane
  ctx.fillStyle = '#ff9900';
  ctx.beginPath();
  ctx.ellipse(x + 10*sc, y + 10*sc, 3*sc, 5*sc, -0.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 22*sc, y + 10*sc, 3*sc, 5*sc, 0.5, 0, Math.PI*2); ctx.fill();
  drawFace(ctx, x, y, w, h, '#f0d060', '#d4af37', '#5a3800');
}

function drawOni(ctx, x, y, w, h) {
  const sc = w / 32;
  // body
  ctx.fillStyle = '#6a2090';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // tiger stripe on clothes
  ctx.fillStyle = '#4a0070';
  ctx.fillRect(x + 11*sc, y + 20*sc, 3*sc, 10*sc);
  ctx.fillRect(x + 18*sc, y + 20*sc, 3*sc, 10*sc);
  // head (big!)
  ctx.fillStyle = '#d04040';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 12*sc, 11*sc, 10*sc, 0, 0, Math.PI*2); ctx.fill();
  // horns
  ctx.fillStyle = '#f06060';
  ctx.beginPath();
  ctx.moveTo(x + 10*sc, y + 4*sc); ctx.lineTo(x + 8*sc, y + 10*sc); ctx.lineTo(x + 13*sc, y + 10*sc); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 22*sc, y + 4*sc); ctx.lineTo(x + 19*sc, y + 10*sc); ctx.lineTo(x + 24*sc, y + 10*sc); ctx.fill();
  // horn stripes
  ctx.fillStyle = '#fff';
  ctx.fillRect(x + 9.5*sc, y + 6*sc, 2*sc, 1.5*sc);
  ctx.fillRect(x + 20.5*sc, y + 6*sc, 2*sc, 1.5*sc);
  // face - oni is angry
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(x + 11*sc, y + 11*sc, 4*sc, 3*sc);
  ctx.fillRect(x + 17*sc, y + 11*sc, 4*sc, 3*sc);
  ctx.fillStyle = '#fff';
  ctx.fillRect(x + 12*sc, y + 11.5*sc, 2*sc, 1.5*sc);
  ctx.fillRect(x + 18*sc, y + 11.5*sc, 2*sc, 1.5*sc);
  // angry brows
  ctx.strokeStyle = '#1a1a2e';
  ctx.lineWidth = 2*sc;
  ctx.beginPath(); ctx.moveTo(x+10*sc, y+9*sc); ctx.lineTo(x+15*sc, y+10.5*sc); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+22*sc, y+9*sc); ctx.lineTo(x+17*sc, y+10.5*sc); ctx.stroke();
  // fangs
  ctx.fillStyle = '#fff';
  ctx.fillRect(x + 13*sc, y + 16*sc, 2*sc, 3*sc);
  ctx.fillRect(x + 17*sc, y + 16*sc, 2*sc, 3*sc);
}

function drawYukiOnna(ctx, x, y, w, h) {
  const sc = w / 32;
  // body (white kimono)
  ctx.fillStyle = '#ddeeff';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // kimono pattern (blue trim)
  ctx.strokeStyle = '#88aacc';
  ctx.lineWidth = 1*sc;
  ctx.beginPath(); ctx.moveTo(x+16*sc, y+18*sc); ctx.lineTo(x+13*sc, y+30*sc); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+16*sc, y+18*sc); ctx.lineTo(x+19*sc, y+30*sc); ctx.stroke();
  // head
  ctx.fillStyle = '#f0f5ff';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // long black hair
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(x + 7*sc, y + 8*sc, 4*sc, 20*sc);
  ctx.fillRect(x + 21*sc, y + 8*sc, 4*sc, 20*sc);
  ctx.fillRect(x + 9*sc, y + 6*sc, 14*sc, 5*sc);
  drawFace(ctx, x, y, w, h, '#f0f5ff', '#ddeeff', '#334466');
  // snowflake mark on forehead
  ctx.strokeStyle = '#88aacc';
  ctx.lineWidth = 1*sc;
  const cx = x+16*sc, cy = y+8*sc, r = 2.5*sc;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a)*r, cy + Math.sin(a)*r);
    ctx.stroke();
  }
}

function drawBakeneko(ctx, x, y, w, h) {
  const sc = w / 32;
  // body (mystic purple)
  ctx.fillStyle = '#6a0dad';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // two tails
  ctx.strokeStyle = '#9b30d0';
  ctx.lineWidth = 3*sc;
  ctx.beginPath();
  ctx.moveTo(x+16*sc, y+28*sc);
  ctx.quadraticCurveTo(x+26*sc, y+24*sc, x+28*sc, y+18*sc);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x+16*sc, y+28*sc);
  ctx.quadraticCurveTo(x+22*sc, y+20*sc, x+28*sc, y+22*sc);
  ctx.stroke();
  // head
  ctx.fillStyle = '#9b30d0';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // ears
  ctx.fillStyle = '#6a0dad';
  ctx.beginPath();
  ctx.moveTo(x + 9*sc, y + 6*sc); ctx.lineTo(x + 13*sc, y + 11*sc); ctx.lineTo(x + 7*sc, y + 11*sc); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 23*sc, y + 6*sc); ctx.lineTo(x + 25*sc, y + 11*sc); ctx.lineTo(x + 19*sc, y + 11*sc); ctx.fill();
  // glowing eyes (green for supernatural)
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(x + 11*sc, y + 11*sc, 3*sc, 3*sc);
  ctx.fillRect(x + 18*sc, y + 11*sc, 3*sc, 3*sc);
  ctx.fillStyle = '#00ff88';
  ctx.fillRect(x + 12*sc, y + 11.5*sc, 1.5*sc, 1.5*sc);
  ctx.fillRect(x + 19*sc, y + 11.5*sc, 1.5*sc, 1.5*sc);
  // blush
  ctx.fillStyle = 'rgba(200,100,255,0.5)';
  ctx.fillRect(x + 8*sc, y + 14*sc, 3*sc, 2*sc);
  ctx.fillRect(x + 21*sc, y + 14*sc, 3*sc, 2*sc);
}

// ── ULTRA RARE ────────────────────────────────────────────────────────────────

function drawRyuu(ctx, x, y, w, h) {
  const sc = w / 32;
  // body (dragon, gold scales)
  ctx.fillStyle = '#2255aa';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // scale texture on body
  ctx.strokeStyle = '#4477cc';
  ctx.lineWidth = 0.5*sc;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      ctx.beginPath();
      ctx.arc(x + (9+col*3)*sc, y + (19+row*3)*sc, 1.5*sc, Math.PI, 0);
      ctx.stroke();
    }
  }
  // head
  ctx.fillStyle = '#3366cc';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 12*sc, 10*sc, 9*sc, 0, 0, Math.PI*2); ctx.fill();
  // horns (dragon)
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.moveTo(x+10*sc, y+3*sc); ctx.lineTo(x+8*sc,  y+10*sc); ctx.lineTo(x+12*sc, y+9*sc); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x+22*sc, y+3*sc); ctx.lineTo(x+20*sc, y+9*sc); ctx.lineTo(x+24*sc, y+10*sc); ctx.fill();
  // whiskers
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5*sc;
  ctx.beginPath(); ctx.moveTo(x+16*sc, y+17*sc); ctx.lineTo(x+5*sc,  y+14*sc); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+16*sc, y+17*sc); ctx.lineTo(x+5*sc,  y+18*sc); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+16*sc, y+17*sc); ctx.lineTo(x+27*sc, y+14*sc); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+16*sc, y+17*sc); ctx.lineTo(x+27*sc, y+18*sc); ctx.stroke();
  // eyes (gold, slit pupil)
  ctx.fillStyle = '#d4af37';
  ctx.fillRect(x + 10*sc, y + 11*sc, 4*sc, 3*sc);
  ctx.fillRect(x + 18*sc, y + 11*sc, 4*sc, 3*sc);
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(x + 11.5*sc, y + 11*sc, 1*sc, 3*sc);
  ctx.fillRect(x + 19.5*sc, y + 11*sc, 1*sc, 3*sc);
  // gem on forehead
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(x+16*sc, y+8*sc, 2.5*sc, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(x+15.5*sc, y+7.5*sc, 1*sc, 0, Math.PI*2); ctx.fill();
}

function drawAmaterasu(ctx, x, y, w, h) {
  const sc = w / 32;
  // sun halo behind everything
  ctx.fillStyle = 'rgba(255,200,0,0.18)';
  ctx.beginPath();
  ctx.arc(x+16*sc, y+13*sc, 13*sc, 0, Math.PI*2); ctx.fill();
  // sun rays
  ctx.strokeStyle = 'rgba(255,180,0,0.5)';
  ctx.lineWidth = 1.5*sc;
  for (let i = 0; i < 12; i++) {
    const a = (i/12)*Math.PI*2;
    ctx.beginPath();
    ctx.moveTo(x+16*sc + Math.cos(a)*10*sc, y+13*sc + Math.sin(a)*10*sc);
    ctx.lineTo(x+16*sc + Math.cos(a)*14*sc, y+13*sc + Math.sin(a)*14*sc);
    ctx.stroke();
  }
  // body (white shrine maiden)
  ctx.fillStyle = '#fff8ee';
  ctx.fillRect(x + 9*sc, y + 18*sc, 14*sc, 12*sc);
  // red hakama
  ctx.fillStyle = '#e83030';
  ctx.fillRect(x + 9*sc, y + 23*sc, 14*sc, 7*sc);
  // head
  ctx.fillStyle = '#ffe8d0';
  ctx.beginPath();
  ctx.ellipse(x + 16*sc, y + 13*sc, 9*sc, 8*sc, 0, 0, Math.PI*2); ctx.fill();
  // long white hair
  ctx.fillStyle = '#fff8f0';
  ctx.fillRect(x + 7*sc, y + 10*sc, 4*sc, 18*sc);
  ctx.fillRect(x + 21*sc, y + 10*sc, 4*sc, 18*sc);
  ctx.fillRect(x + 10*sc, y + 6*sc, 12*sc, 4*sc);
  // red hair ribbon
  ctx.fillStyle = '#e83030';
  ctx.fillRect(x + 11*sc, y + 8*sc, 10*sc, 2*sc);
  // divine eyes (orange glow)
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(x + 11*sc, y + 12*sc, 3*sc, 3*sc);
  ctx.fillRect(x + 18*sc, y + 12*sc, 3*sc, 3*sc);
  ctx.fillStyle = '#ff8800';
  ctx.fillRect(x + 12*sc, y + 12.5*sc, 1.5*sc, 1.5*sc);
  ctx.fillRect(x + 19*sc, y + 12.5*sc, 1.5*sc, 1.5*sc);
  // blush
  ctx.fillStyle = 'rgba(255,150,100,0.5)';
  ctx.fillRect(x + 8*sc, y + 14*sc, 3*sc, 2*sc);
  ctx.fillRect(x + 21*sc, y + 14*sc, 3*sc, 2*sc);
  // flame mark on forehead
  ctx.fillStyle = '#ff6600';
  ctx.beginPath();
  ctx.moveTo(x+16*sc, y+6*sc);
  ctx.lineTo(x+14*sc, y+9*sc);
  ctx.lineTo(x+16*sc, y+8.5*sc);
  ctx.lineTo(x+18*sc, y+9*sc);
  ctx.fill();
}

// ── Character registry ────────────────────────────────────────────────────────

const COMMON_IDS  = ['neko', 'kitsune', 'usagi', 'tanuki', 'kappa', 'tengu'];
const RARE_IDS    = ['kirin', 'oni', 'yuki-onna', 'bakeneko'];
const ULTRA_IDS   = ['ryuu', 'amaterasu'];

export const CHARACTERS = {
  neko:       { name: 'Neko',       rarity: 'common', color: '#a8e6cf', accentColor: '#5c9e7e', draw: drawNeko },
  kitsune:    { name: 'Kitsune',    rarity: 'common', color: '#a8e6cf', accentColor: '#d4845a', draw: drawKitsune },
  usagi:      { name: 'Usagi',      rarity: 'common', color: '#a8e6cf', accentColor: '#c088d0', draw: drawUsagi },
  tanuki:     { name: 'Tanuki',     rarity: 'common', color: '#a8e6cf', accentColor: '#a07040', draw: drawTanuki },
  kappa:      { name: 'Kappa',      rarity: 'common', color: '#a8e6cf', accentColor: '#4aab6d', draw: drawKappa },
  tengu:      { name: 'Tengu',      rarity: 'common', color: '#a8e6cf', accentColor: '#c05050', draw: drawTengu },
  kirin:      { name: 'Kirin',      rarity: 'rare',   color: '#ffafd7', accentColor: '#d4af37', draw: drawKirin },
  oni:        { name: 'Oni',        rarity: 'rare',   color: '#ffafd7', accentColor: '#8b0000', draw: drawOni },
  'yuki-onna':{ name: 'Yuki-Onna', rarity: 'rare',   color: '#ffafd7', accentColor: '#88aacc', draw: drawYukiOnna },
  bakeneko:   { name: 'Bakeneko',   rarity: 'rare',   color: '#ffafd7', accentColor: '#9b30d0', draw: drawBakeneko },
  ryuu:       { name: 'Ryuu',       rarity: 'ultra',  color: '#c9b1ff', accentColor: '#d4af37', draw: drawRyuu },
  amaterasu:  { name: 'Amaterasu',  rarity: 'ultra',  color: '#c9b1ff', accentColor: '#ff6600', draw: drawAmaterasu },
};

export function pickWeightedCharacter() {
  const roll = Math.random();
  let pool;
  if (roll < 0.60)       pool = COMMON_IDS;
  else if (roll < 0.90)  pool = RARE_IDS;
  else                   pool = ULTRA_IDS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export const RARITY_STARS = { common: '★', rare: '★★', ultra: '★★★' };
export const RARITY_LABEL = { common: 'COMMON', rare: 'RARE', ultra: 'ULTRA RARE' };
