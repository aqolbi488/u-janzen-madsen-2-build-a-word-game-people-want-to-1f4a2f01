// main.js — boot: reads ?seed= for a reproducible rack and
// ?shot=start|play|end for the screenshot states, wires input to the state
// machine, and paints. The shot states play real moves through the same
// functions a player uses (a solver picks the best chain word the rack can
// make), so every screenshot is the game itself mid-round, never a mock-up.

import { createRandom } from './random.js';
import { isWord, scoreWord } from './words.js';
import { breakChain, createGame, neededLetter, startRound, submitWord, toggleTile } from './state.js';
import { attachInput } from './input.js';
import { render } from './render.js';

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || '1') || 1;
const shot = params.get('shot') || '';

const root = document.getElementById('app');
const game = createGame(createRandom(seed));

function repaint() {
  render(root, game);
}

/** Play the best-scoring legal word the current rack can make (shot states). */
function playBestWord() {
  const need = neededLetter(game);
  const letters = game.rack.tiles.map((t) => t.letter);
  const candidates = [];
  const used = new Array(letters.length).fill(false);
  const picked = [];
  function walk() {
    if (picked.length >= 3) candidates.push([...picked]);
    if (picked.length === letters.length) return;
    for (let i = 0; i < letters.length; i += 1) {
      if (used[i]) continue;
      used[i] = true;
      picked.push(i);
      walk();
      picked.pop();
      used[i] = false;
    }
  }
  walk();
  let best = null;
  for (const ids of candidates) {
    const word = ids.map((id) => letters[id]).join('');
    if (need && word[0] !== need) continue;
    if (game.chain.includes(word)) continue;
    if (isWord(word)) {
      const pts = scoreWord(word);
      if (!best || pts > best.pts) best = { ids, pts };
    }
  }
  if (!best) return false;
  for (const id of best.ids) toggleTile(game, id);
  submitWord(game);
  return true;
}

if (shot === 'start') {
  game.screen = 'title';
} else if (shot === 'play') {
  startRound(game);
  playBestWord();
  playBestWord();
  // Leave a half-built third word on screen so the shot shows building too:
  // the first three tiles of the best legal word, so it starts correctly.
  const need = neededLetter(game);
  const letters = game.rack.tiles.map((t) => t.letter);
  const candidates = [];
  const used = new Array(letters.length).fill(false);
  const picked = [];
  (function walk() {
    if (picked.length >= 3) candidates.push([...picked]);
    if (picked.length === letters.length) return;
    for (let i = 0; i < letters.length; i += 1) {
      if (used[i]) continue;
      used[i] = true;
      picked.push(i);
      walk();
      picked.pop();
      used[i] = false;
    }
  })();
  let best = null;
  for (const ids of candidates) {
    const word = ids.map((id) => letters[id]).join('');
    if (need && word[0] !== need) continue;
    if (game.chain.includes(word)) continue;
    if (isWord(word)) {
      const pts = scoreWord(word);
      if (!best || pts > best.pts) best = { ids, pts };
    }
  }
  if (best) {
    for (const id of best.ids.slice(0, 3)) toggleTile(game, id);
  }
} else if (shot === 'end') {
  startRound(game);
  for (let i = 0; i < 12 && game.screen === 'playing'; i += 1) {
    if (!playBestWord()) breakChain(game);
  }
}

attachInput(root, game, repaint);
repaint();
if (shot) window.__shotReady = true;
