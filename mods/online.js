
 // =============================================================
 //  mods/online.js · ONLINE ROOM
 // =============================================================

export const online = {
  nickname: "Monkey",
  color: "#2ee6ff",
  codeLength: 6,
  sendRate: 20,
  tagsToWin: 10,
  maxPlayers: 4,
  reason: "Four consecutive tags reward skilled play with a full heal.",
};

// =============================================================
// MATCH RULE
// Four consecutive tags = restore maximum health.
// =============================================================

let consecutiveTags = 0;

export function onTag(match, api) {
  consecutiveTags++;

  if (consecutiveTags >= 4) {
    api.heal(100);
    api.say(match, "FOUR-TAG STREAK! FULL HEALTH!");
    consecutiveTags = 0;
  }
}
