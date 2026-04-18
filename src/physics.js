import Matter from 'matter-js';
import { pickWeightedCharacter } from './characters.js';

const { Engine, Composite, Bodies, Body, Runner } = Matter;

// Logical canvas size
export const W = 480;
export const H = 800;

// Machine geometry
export const MACHINE = {
  outerX: 40, outerY: 90, outerW: 400, outerH: 620,
  glassX: 65, glassY: 110, glassW: 350, glassH: 380,
  bodyX: 65, bodyY: 490, bodyW: 350, bodyH: 220,
};

const WALL_T = 14;

const LEFT_X  = MACHINE.glassX;                          // 65
const RIGHT_X = MACHINE.glassX + MACHINE.glassW;         // 415
const TOP_Y   = MACHINE.glassY;                           // 110

// Exported geometry used by game.js for tween waypoints
export const FLOOR_Y   = MACHINE.glassY + MACHINE.glassH;  // 490
export const CX        = LEFT_X + MACHINE.glassW / 2;       // 240
export const RIGHT_X_E = RIGHT_X;                            // 415

// Output slot
export const SLOT_X  = 370;
export const SLOT_Y  = 610;
export const SLOT_W  = 80;
export const SLOT_H  = 64;

// Where dispensed card rests (visual center)
export const SHELF_REST_X = MACHINE.outerX + MACHINE.outerW - 58;  // 382
export const SHELF_REST_Y = SLOT_Y + 10;                            // 620

// Card size
export const CARD_W = 44;
export const CARD_H = 60;
export const CARD_COUNT = 24;

const CY = TOP_Y + MACHINE.glassH / 2;   // 300 — internal only

export let engine, runner;
export let cardBodies = [];

function staticBox(x, y, w, h, angle = 0, label = 'wall') {
  return Bodies.rectangle(x, y, w, h, {
    isStatic: true,
    angle,
    friction: 0.5,
    restitution: 0.2,
    label,
  });
}

export function initPhysics() {
  engine = Engine.create({ gravity: { x: 0, y: 1.8 } });
  runner = Runner.create({ delta: 1000 / 60 });

  // Glass compartment walls
  const leftWall  = staticBox(LEFT_X,  CY, WALL_T, MACHINE.glassH);
  const rightWall = staticBox(RIGHT_X, CY, WALL_T, MACHINE.glassH);
  const topWall   = staticBox(CX,      TOP_Y,   MACHINE.glassW, WALL_T);
  const floorWall = staticBox(CX,      FLOOR_Y, MACHINE.glassW, WALL_T, 0, 'floor');

  // Lower body walls (chute from glass to slot)
  const chuteLeft  = staticBox(LEFT_X + WALL_T/2, FLOOR_Y + 60, WALL_T, 120, 0, 'chute');
  const chuteFloor = staticBox(CX, FLOOR_Y + 120, MACHINE.glassW, WALL_T, 0, 'chute');

  // Ramp angles a card toward the slot on the right side
  const rampX  = RIGHT_X - 60;
  const rampY  = FLOOR_Y + 80;
  const ramp   = staticBox(rampX, rampY, 130, WALL_T, 0.38, 'ramp');

  Composite.add(engine.world, [
    leftWall, rightWall, topWall, floorWall,
    chuteLeft, chuteFloor, ramp,
  ]);

  // Cards — spawn randomly inside glass compartment
  cardBodies = [];
  for (let i = 0; i < CARD_COUNT; i++) {
    const cx = LEFT_X + WALL_T + 20 + Math.random() * (MACHINE.glassW - WALL_T * 2 - 40);
    const cy = TOP_Y + WALL_T + 20 + Math.random() * (MACHINE.glassH - 80);
    const card = Bodies.rectangle(cx, cy, CARD_W, CARD_H, {
      frictionAir: 0.018,
      restitution: 0.35,
      friction: 0.3,
      density: 0.002,
      label: 'card_' + pickWeightedCharacter(),
    });
    Body.setAngle(card, (Math.random() - 0.5) * Math.PI);
    cardBodies.push(card);
  }

  Composite.add(engine.world, cardBodies);
  Runner.run(runner, engine);
}

// ── Tumble: simulate drum rotation + upward scatter ───────────────────────────

export function applyTumbleImpulses() {
  for (const body of cardBodies) {
    if (!Composite.get(engine.world, body.id, 'body')) continue;

    const dx = body.position.x - CX;
    const dy = body.position.y - CY;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;

    // Tangential (rotational) force
    const tangX = -dy / dist;
    const tangY =  dx / dist;

    Body.applyForce(body, body.position, {
      x: tangX * 0.18 + (Math.random() - 0.5) * 0.06,
      y: tangY * 0.18 + (Math.random() - 0.5) * 0.06 - 0.05,
    });
    Body.setAngularVelocity(body, (Math.random() - 0.5) * 1.2);
  }
}

// ── Eject one card: pick topmost live card, remove from physics ───────────────

export function ejectOneCard() {
  const live = cardBodies.filter(b => Composite.get(engine.world, b.id, 'body'));
  if (!live.length) return null;

  // Pick a random one (not the absolute top, for variety)
  const idx = Math.floor(Math.random() * Math.min(live.length, 6));
  const sorted = [...live].sort((a, b) => a.position.y - b.position.y);
  const target = sorted[idx] || sorted[0];

  Composite.remove(engine.world, target);
  cardBodies.splice(cardBodies.indexOf(target), 1);

  return {
    charId: target.label.replace('card_', ''),
    x: target.position.x,
    y: target.position.y,
    angle: target.angle,
  };
}
