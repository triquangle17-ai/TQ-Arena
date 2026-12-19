// =============================================================
//  mods/game.js · YOUR ARENA
//
//  This file holds DATA: words and colours. The game reads it
//  every time it starts. Change something, press "Commit changes",
//  wait 1–2 minutes, then reload your game tab.
//
//  Rules for this file:
//   - Words go inside "quotes".
//   - Every line inside { } ends with a comma.
//   - A colour looks like "#ff3366": a # then 6 letters/numbers
//     (0-9 and a-f). Try a colour picker: search "color picker".
//
//  If something is wrong, the game does NOT break. It shows a
//  message telling you the line to look at.
// =============================================================

export const game = {
  // The name of your game. It shows on screen and in your
  // GAME: proof line. 2 to 24 letters.
  name: "Pew pew monkey",

  // The first message players read when the game starts.
  // Up to 80 letters.
  welcome: "Shoot all humans for 1 Zimbabwe dolla dolla or no banana",

  // Main colour: titles, buttons and your blaster's info.
  accent: "#795548",

  // Second colour: warnings and NOT YET messages.
  accent2: "#ff4fd8",

  // Colour for good news, like "Unlocked".
  good: "#7dff8a",
};
