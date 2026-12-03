// rack.js — the eight-tile rack and how it refills.
//
// A rack is dealt from a real dictionary word (5-8 letters, shuffled) padded
// to eight tiles from a weighted letter bag, so every rack can always make
// at least one word. After a word is played the used tiles leave and fresh
// tiles are drawn; draws retry until the rack can form a word starting with
// the needed letter (when there is one), so the chain is always playable
// and breaking it is a choice, never a trap.

import { hasPlayableWord, pickWord } from './words.js';

export const RACK_SIZE = 8;
export const TOTAL_TURNS = 10;
export const TARGET_SCORE = 90;

// Weighted bag: each letter repeated by roughly how often English uses it.
const LETTER_BAG =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';

function drawLetter(next) {
  return LETTER_BAG[Math.floor(next() * LETTER_BAG.length)];
}

function shuffled(items, next) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Deal a fresh rack: a shuffled dictionary word padded to eight tiles. */
export function dealRack(next) {
  const word = pickWord(next, '');
  const letters = [...word];
  while (letters.length < RACK_SIZE) letters.push(drawLetter(next));
  return {
    tiles: shuffled(letters, next).map((letter, index) => ({ id: index, letter, used: false })),
  };
}

/**
 * Refill the rack after a word: drop the used tiles and draw replacements,
 * retrying (up to 40 draws) until a word starting with the needed letter
 * fits the rack. Returns a short note describing what was drawn.
 */
export function refillRack(rack, next, neededLetter) {
  const kept = rack.tiles.filter((t) => !t.used).map((t) => t.letter);
  let drawn = [];
  for (let attempt = 0; attempt < 40; attempt += 1) {
    drawn = [];
    while (kept.length + drawn.length < RACK_SIZE) drawn.push(drawLetter(next));
    const all = [...kept, ...drawn];
    if (neededLetter && !all.includes(neededLetter) && drawn.length > 0) {
      drawn[0] = neededLetter;
      all[kept.length] = neededLetter;
    }
    if (hasPlayableWord(all, neededLetter)) break;
    if (attempt === 39 && neededLetter) {
      // Last resort: seed the rack with a whole word starting with the letter.
      const seed = pickWord(next, neededLetter);
      const merged = [...seed];
      for (const l of kept) if (merged.length < RACK_SIZE) merged.push(l);
      while (merged.length < RACK_SIZE) merged.push(drawLetter(next));
      drawn = merged.slice(kept.length);
      rack.tiles = shuffled(merged.slice(0, RACK_SIZE), next).map((letter, index) => ({ id: index, letter, used: false }));
      return drawn.length > 0 ? `Drew ${drawn.join(' ')}` : 'Rack full';
    }
  }
  const all = [...kept, ...drawn];
  rack.tiles = all.map((letter, index) => ({ id: index, letter, used: false }));
  return drawn.length > 0 ? `Drew ${drawn.join(' ')}` : 'Rack full';
}
