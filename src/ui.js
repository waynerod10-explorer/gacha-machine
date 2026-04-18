import { CHARACTERS, RARITY_STARS, RARITY_LABEL } from './characters.js';

const overlay     = document.getElementById('ui-overlay');
const revealCard  = document.getElementById('reveal-card');
const badge       = document.getElementById('reveal-rarity-badge');
const artCanvas   = document.getElementById('reveal-art');
const nameEl      = document.getElementById('reveal-name');
const starsEl     = document.getElementById('reveal-stars');
const bgContainer = document.getElementById('reveal-bg-cards');

const RARITY_BG_COLORS = {
  common: '#a8e6cf',
  rare:   '#ffafd7',
  ultra:  '#c9b1ff',
};

let closeCb = null;

overlay.addEventListener('click', () => {
  if (!overlay.classList.contains('visible')) return;
  hideReveal();
});

export function showReveal(charId, onClose) {
  const char = CHARACTERS[charId];
  if (!char) return;

  closeCb = onClose;

  // Badge
  badge.textContent = RARITY_LABEL[char.rarity];
  badge.style.background = char.color;
  badge.style.boxShadow = `0 0 16px ${char.color}`;

  // Name
  nameEl.textContent = `YOU GOT A ${char.name.toUpperCase()}!`;
  nameEl.style.color = char.rarity === 'ultra' ? '#ffd700' : char.rarity === 'rare' ? '#ffafd7' : '#ffffff';

  // Stars
  starsEl.textContent = RARITY_STARS[char.rarity];
  starsEl.style.color = char.accentColor;

  // Draw character art on reveal canvas
  const ctx = artCanvas.getContext('2d');
  ctx.clearRect(0, 0, artCanvas.width, artCanvas.height);
  // Background tint
  ctx.fillStyle = char.color + '33';
  ctx.fillRect(0, 0, artCanvas.width, artCanvas.height);
  char.draw(ctx, 10, 10, artCanvas.width - 20, artCanvas.height - 20);

  // Scatter background cards
  spawnBgCards(char.color, char.rarity);

  overlay.style.display = 'flex';
  // Force reflow then add visible class for transition
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.classList.add('visible');
    });
  });
}

function hideReveal() {
  overlay.classList.remove('visible');
  setTimeout(() => {
    overlay.style.display = 'none';
    bgContainer.innerHTML = '';
    if (closeCb) { closeCb(); closeCb = null; }
  }, 320);
}

const BG_CARD_COLORS = ['#a8e6cf', '#ffafd7', '#c9b1ff', '#ffd700', '#ff9999', '#99ccff'];

function spawnBgCards(mainColor, rarity) {
  bgContainer.innerHTML = '';
  const count = rarity === 'ultra' ? 14 : rarity === 'rare' ? 10 : 8;

  for (let i = 0; i < count; i++) {
    const div = document.createElement('div');
    div.className = 'bg-card';

    const w = 34 + Math.random() * 24;
    const h = w * 1.38;
    const left = Math.random() * 90;
    const top  = Math.random() * 85;
    const rot  = (Math.random() - 0.5) * 60;
    const color = i === 0 ? mainColor : BG_CARD_COLORS[Math.floor(Math.random() * BG_CARD_COLORS.length)];

    div.style.cssText = `
      width: ${w}px; height: ${h}px;
      left: ${left}%; top: ${top}%;
      background: ${color};
      transform: rotate(${rot}deg);
      opacity: ${0.4 + Math.random() * 0.4};
    `;
    bgContainer.appendChild(div);
  }
}
