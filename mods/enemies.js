
 // =============================================================
 // mods/enemies.js · RIVALS & WAVES
 // =============================================================

export const rivals = [
  {
    id: "vanguard",
    look: "vanguard",
    health: 100,
    speed: 1,
    damage: 10,
    size: 1,
    tint: "#795548",
    sightRange: 35,
    attackRange: 18,
  },
  {
    id: "rusher",
    look: "irregular",
    health: 75,
    speed: 1.8,
    damage: 12,
    size: 0.9,
    tint: "#FF4500",
    sightRange: 50,
    attackRange: 12,
  },
  {
    id: "coward",
    look: "irregular",
    health: 65,
    speed: 1.5,
    damage: 5,
    size: 0.85,
    tint: "#FFD700",
    sightRange: 40,
    attackRange: 10,
  },
  {
    id: "breacher",
    look: "breacher",
    health: 250,
    speed: 0.7,
    damage: 22,
    size: 1.2,
    tint: "#474B4E",
    sightRange: 45,
    attackRange: 25,
  },
];

// =============================================================
// THREE WAVES
// =============================================================

export const waves = [
  // WAVE 1 - Warm-up
  { rival: "vanguard", count: 3, delay: 0 },

  // WAVE 2 - Mixed enemies
  { rival: "rusher", count: 3, delay: 5 },
  { rival: "coward", count: 2, delay: 3 },
  { rival: "vanguard", count: 2, delay: 3 },

  // WAVE 3 - Final assault
  { rival: "breacher", count: 2, delay: 5 },
  { rival: "rusher", count: 4, delay: 3 },
  { rival: "vanguard", count: 2, delay: 3 },
];

export const reason =
  "Three progressively harder waves introduce different enemy personalities and create an exciting final battle.";

// =============================================================
// ENEMY AI
// =============================================================

export function think(rival, player, api) {
  const name = rival.name.toLowerCase();

  // RUSHER - Charges directly at the player.
  if (name.includes("rusher")) {
    api.moveToward(rival, player);
    return;
  }

  // COWARD - Runs away when approached.
  if (name.includes("coward")) {
    if (rival.distance < 20) {
      api.moveAway(rival, player);
    } else if (rival.sees) {
      api.moveToward(rival, player);
    }
    return;
  }

  // BREACHER - Slowly advances.
  if (name.includes("breacher")) {
    api.moveToward(rival, player);
    return;
  }

  // VANGUARD - Uses default AI.
}
