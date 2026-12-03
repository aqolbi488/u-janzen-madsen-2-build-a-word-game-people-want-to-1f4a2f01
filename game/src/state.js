// state.js — the Tailspin rules: title, playing, and the end screen.
//
// The twist: every word after the first must START with the last letter of
// the word before it, so each word you play chooses the letter you must
// start with next. Score is letter values plus a chain bonus that grows
// with each link (+2 per link already in the chain). Reach TARGET_SCORE in
// TOTAL_TURNS turns to win. Stuck? Break the chain: it costs the turn and
// 5 points, and the next word may start with any letter.

import { isWord, scoreWord, wordsStartingWith } from './words.js';
import { dealRack, refillRack, TARGET_SCORE, TOTAL_TURNS } from './rack.js';

export function createGame(next) {
  return {
    screen: 'title',
    rack: null,
    built: [],
    turn: 1,
    score: 0,
    chain: [],
    history: [],
    feedback: '',
    feedbackKind: 'info',
    won: false,
    next,
  };
}

/** The letter the next word must start with, or '' for a free start. */
export function neededLetter(game) {
  if (game.chain.length === 0) return '';
  const last = game.chain[game.chain.length - 1];
  return last.slice(-1);
}

/** Start (or restart) a round: fresh rack, empty chain, turn 1. */
export function startRound(game) {
  game.rack = dealRack(game.next);
  game.built = [];
  game.turn = 1;
  game.score = 0;
  game.chain = [];
  game.history = [];
  game.won = false;
  game.screen = 'playing';
  game.feedback = 'Build any word of 3+ letters, then press Enter. Its last letter starts your next word!';
  game.feedbackKind = 'info';
  return game;
}

/** The word currently built from the picked tiles. */
export function builtWord(game) {
  return game.built.map((id) => game.rack.tiles[id].letter).join('');
}

/** Pick or unpick a tile by id (clicking a picked tile puts it back). */
export function toggleTile(game, tileId) {
  if (game.screen !== 'playing') return;
  const at = game.built.indexOf(tileId);
  if (at >= 0) {
    game.built.splice(at, 1);
    game.rack.tiles[tileId].used = false;
  } else if (!game.rack.tiles[tileId].used) {
    game.built.push(tileId);
    game.rack.tiles[tileId].used = true;
  }
  const word = builtWord(game);
  const need = neededLetter(game);
  if (!word) {
    game.feedback = need ? `Next word must start with ${need}. Pick tiles or type letters.` : 'Pick tiles or type letters.';
  } else if (need && word[0] !== need) {
    game.feedback = `“${word}” must start with ${need} — the last letter of “${game.chain[game.chain.length - 1]}”.`;
    game.feedbackKind = 'bad';
    return;
  } else {
    game.feedback = `“${word}” — Enter to play it, Backspace to undo.`;
  }
  game.feedbackKind = 'info';
}

/** Type a letter: picks the first free tile showing it. */
export function typeLetter(game, letter) {
  if (game.screen !== 'playing') return;
  const tile = game.rack.tiles.find((t) => !t.used && t.letter === letter.toUpperCase());
  if (tile) toggleTile(game, tile.id);
  else {
    game.feedback = `No free “${letter.toUpperCase()}” tile in the rack.`;
    game.feedbackKind = 'bad';
  }
}

/** Undo the last picked tile. */
export function backspace(game) {
  if (game.screen !== 'playing' || game.built.length === 0) return;
  const id = game.built.pop();
  game.rack.tiles[id].used = false;
  const word = builtWord(game);
  game.feedback = word ? `“${word}”` : 'Pick tiles or type letters.';
  game.feedbackKind = 'info';
}

/** Clear the built word back to the rack. */
export function clearBuilt(game) {
  for (const id of game.built) game.rack.tiles[id].used = false;
  game.built = [];
}

function endIfDone(game) {
  if (game.turn < TOTAL_TURNS) return false;
  game.won = game.score >= TARGET_SCORE;
  game.screen = 'end';
  game.feedback = game.won
    ? `Chain complete: ${game.score} points!`
    : `Chain over: ${game.score} of ${TARGET_SCORE} points.`;
  game.feedbackKind = game.won ? 'good' : 'bad';
  return true;
}

/**
 * Submit the built word. It must be a dictionary word, not played before,
 * and (after the first word) start with the previous word's last letter.
 * Points are letter values plus a chain bonus of +2 per existing link.
 */
export function submitWord(game) {
  if (game.screen !== 'playing') return;
  const word = builtWord(game);
  const need = neededLetter(game);
  if (word.length < 3) {
    game.feedback = 'Words need at least 3 letters.';
    game.feedbackKind = 'bad';
    return;
  }
  if (need && word[0] !== need) {
    game.feedback = `“${word}” must start with ${need} — the last letter of “${game.chain[game.chain.length - 1]}”.`;
    game.feedbackKind = 'bad';
    return;
  }
  if (game.chain.includes(word)) {
    game.feedback = `“${word}” was already played this round.`;
    game.feedbackKind = 'bad';
    return;
  }
  if (!isWord(word)) {
    game.feedback = `“${word}” is not in the dictionary — try another arrangement.`;
    game.feedbackKind = 'bad';
    return;
  }
  const base = scoreWord(word);
  const bonus = game.chain.length * 2;
  const points = base + bonus;
  game.score += points;
  game.chain.push(word);
  const nextNeed = word.slice(-1);
  const drawNote = refillRack(game.rack, game.next, nextNeed);
  game.built = [];
  const options = wordsStartingWith(nextNeed).length;
  game.history.push({ word, points, note: `${drawNote} · next starts with ${nextNeed} (${options} words)` });
  if (endIfDone(game)) return;
  game.turn += 1;
  game.feedback = `“${word}” +${points} points${bonus ? ` (incl. +${bonus} chain bonus)` : ''}! Next word must start with ${nextNeed}. Turn ${game.turn} of ${TOTAL_TURNS}.`;
  game.feedbackKind = 'good';
}

/** Break the chain: costs the turn and 5 points; next word starts free. */
export function breakChain(game) {
  if (game.screen !== 'playing') return;
  game.score = Math.max(0, game.score - 5);
  const drawNote = refillRack(game.rack, game.next, '');
  game.built = [];
  // Keep the chain visible on the end screen when this was the last turn.
  if (game.turn < TOTAL_TURNS) game.chain = [];
  game.history.push({ word: '— chain broken —', points: -5, note: `${drawNote} · next word starts free` });
  if (endIfDone(game)) return;
  game.turn += 1;
  game.feedback = `Chain broken (−5 points). Next word may start with any letter. Turn ${game.turn} of ${TOTAL_TURNS}.`;
  game.feedbackKind = 'info';
}
