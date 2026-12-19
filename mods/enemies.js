
 // =============================================================
 //  mods/enemies.js · RIVALS & WAVES
 // =============================================================

export const rivals = [
  // 1. VANGUARD - Balanced enemy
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

  // 2. RUSHER - Extremely aggressive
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

  // 3. COWARD - Runs away from the player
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

  // 4. BREACHER - Heavy and powerful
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
// WAVES
// =============================================================

export const waves = [
export const waves = [
  // Wave 1 – Warm-up
  { rival: "vanguard", count: 2, delay: 0 },

  // Wave 2 – First rushers
  { rival: "vanguard", count: 2, delay: 3 },
  { rival: "rusher", count: 2, delay: 3 },

  // Wave 3 – Cowards introduced
  { rival: "coward", count: 2, delay: 5 },
  { rival: "rusher", count: 2, delay: 3 },

  // Wave 4 – Heavy enemies
  { rival: "breacher", count: 2, delay: 5 },
  { rival: "rusher", count: 3, delay: 3 },

  // Wave 5 – Hard battle
  { rival: "breacher", count: 2, delay: 5 },
  { rival: "coward", count: 3, delay: 3 },
  { rival: "rusher", count: 3, delay: 3 },

  // Wave 6 – Final assault
  { rival: "breacher", count: 3, delay: 5 },
  { rival: "rusher", count: 4, delay: 3 },
];

export const reason =
  "Different enemy personalities create varied combat encounters. Waves gradually become harder.";

// =============================================================
// ENEMY AI
// =============================================================

export function think(rival, player, api) {

  // RUSHER: Always aggressively pursues the player.
  if (rival.id === "rusher") {
    api.moveToward(rival, player);
    return;
  }

  // COWARD: Keeps its distance from the player.
  if (rival.id === "coward") {
    const distance = api.distance(rival, player);

    if (distance < 20) {
      api.moveAway(rival, player);
    }

    return;
  }

  // BREACHER: Slowly advances towards the player.
  if (rival.id === "breacher") {
    api.moveToward(rival, player);
    return;
  }

  // VANGUARD: Uses normal patrol → chase → attack AI.
}
