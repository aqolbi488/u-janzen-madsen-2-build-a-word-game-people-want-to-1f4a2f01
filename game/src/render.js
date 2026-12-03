// render.js — paints the three screens as plain DOM: the how-to-play title,
// the round in play (chain strip, rack, built word, feedback, history), and
// the end screen. Big type and high contrast so every state reads at a
// glance, including in a small screenshot.

import { LETTER_VALUES, dictionarySize, isWord, scoreWord, wordsStartingWith } from './words.js';
import { TARGET_SCORE, TOTAL_TURNS } from './rack.js';
import { builtWord, neededLetter } from './state.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderTitle(root) {
  const panel = el('section', 'panel title-panel');
  panel.append(el('h1', 'game-title', 'TAILSPIN'));
  panel.append(el('p', 'tagline', 'Every word hands you the next letter.'));
  const how = el('div', 'howto');
  how.append(el('h2', '', 'How to play'));
  const list = el('ul', 'rules');
  for (const line of [
    `You get a rack of 8 letter tiles and ${TOTAL_TURNS} turns. Build a word of 3+ letters, then press Enter.`,
    'THE TWIST — every word after the first must START with the last letter of the word before it. Play TRAIN and your next word must start with N. The tail of each word spins into the head of the next!',
    'Score the letter values (J and X are 8, Q and Z are 10; an 8-letter word scores double) plus a chain bonus: +2 points for each link already in your chain.',
    `Reach ${TARGET_SCORE} points in ${TOTAL_TURNS} turns to win. Stuck on a letter? Break the chain (B): it costs the turn and 5 points, and the next word starts free.`,
    'Controls: type letters or click tiles · Enter plays the word · Backspace undoes · Esc clears · B breaks the chain.',
  ]) {
    list.append(el('li', '', line));
  }
  how.append(list);
  how.append(el('p', 'dict-note', `Dictionary: ${dictionarySize()} words. No word twice in one round. Watch out for words ending in rare letters — they choose your next start!`));
  panel.append(how);
  const start = el('button', 'big-button', 'Start the chain →');
  start.dataset.action = 'start';
  panel.append(start);
  panel.append(el('p', 'hint', 'Press Enter or click Start.'));
  root.append(panel);
}

function renderPlaying(root, game) {
  const wrap = el('section', 'panel play-panel');
  const need = neededLetter(game);
  const head = el('header', 'hud');
  head.append(el('span', 'hud-item', `Turn ${game.turn} / ${TOTAL_TURNS}`));
  head.append(el('span', 'hud-item score', `Score ${game.score} / ${TARGET_SCORE}`));
  head.append(el('span', 'hud-item need', need ? `Next word starts with: ${need}` : 'Next word: any letter'));
  wrap.append(head);

  const bar = el('div', 'score-bar');
  const fill = el('div', 'score-fill');
  fill.style.width = `${Math.min(100, (game.score / TARGET_SCORE) * 100)}%`;
  bar.append(fill);
  wrap.append(bar);

  const strip = el('div', 'chain-strip');
  strip.append(el('span', 'chain-label', 'CHAIN:'));
  if (game.chain.length === 0) {
    strip.append(el('span', 'chain-next', 'your first word starts the chain'));
  } else {
    game.chain.forEach((word, index) => {
      if (index > 0) strip.append(el('span', 'chain-arrow', '→'));
      strip.append(el('span', 'chain-word', word));
    });
    strip.append(el('span', 'chain-arrow', '→'));
    const options = wordsStartingWith(need).length;
    strip.append(el('span', 'chain-next', `${need}… (${options} words)`));
  }
  wrap.append(strip);

  const rackRow = el('div', 'rack');
  for (const tile of game.rack.tiles) {
    const btn = el('button', 'tile');
    if (tile.used) btn.classList.add('used');
    if (need && tile.letter === need && !tile.used) btn.classList.add('needed');
    btn.dataset.tile = String(tile.id);
    btn.append(el('span', 'tile-letter', tile.letter));
    btn.append(el('span', 'tile-value', String(LETTER_VALUES[tile.letter] || 0)));
    if (need && tile.letter === need && !tile.used) btn.append(el('span', 'tile-need-mark', 'start!'));
    rackRow.append(btn);
  }
  wrap.append(rackRow);

  const word = builtWord(game);
  const built = el('div', 'built-word');
  if (word) {
    const first = el('span', need && word[0] === need ? 'need-letter' : '', word[0]);
    built.append(first, document.createTextNode(word.slice(1)));
  } else {
    built.textContent = need ? `${need} · · ·` : '· · ·';
  }
  built.setAttribute('aria-label', word ? `Built word ${word}` : 'No word built yet');
  wrap.append(built);

  // Live preview: what the built word would score right now, so the player
  // can weigh a short safe word against hunting for a longer one.
  const preview = el('p', 'feedback feedback-info');
  if (word.length >= 3 && (!need || word[0] === need) && isWord(word) && !game.chain.includes(word)) {
    const total = scoreWord(word) + game.chain.length * 2;
    preview.textContent = `“${word}” is worth ${total} points — press Enter to play it.`;
    preview.className = 'feedback feedback-good';
  } else if (word.length >= 3) {
    preview.textContent = `“${word}” does not score yet — keep arranging.`;
  } else {
    preview.textContent = '';
  }
  wrap.append(preview);

  const feedback = el('p', `feedback feedback-${game.feedbackKind}`, game.feedback);
  feedback.setAttribute('role', 'status');
  wrap.append(feedback);

  const controls = el('div', 'controls');
  for (const [action, label] of [
    ['submit', 'Play word (Enter)'],
    ['undo', 'Undo (⌫)'],
    ['clear', 'Clear (Esc)'],
    ['break', 'Break chain −5 (B)'],
    ['restart', 'Restart'],
  ]) {
    const btn = el('button', 'control-button', label);
    btn.dataset.action = action;
    controls.append(btn);
  }
  wrap.append(controls);

  if (game.history.length > 0) {
    const hist = el('div', 'history');
    hist.append(el('h3', '', 'Played words'));
    const rows = el('ul', 'history-list');
    for (const h of game.history) {
      rows.append(el('li', '', `${h.word}  ${h.points >= 0 ? '+' : ''}${h.points}   ·   ${h.note}`));
    }
    hist.append(rows);
    wrap.append(hist);
  }
  root.append(wrap);
}

function renderEnd(root, game) {
  const panel = el('section', 'panel end-panel');
  panel.append(el('h1', 'game-title small', game.won ? 'CHAIN COMPLETE!' : 'CHAIN OVER'));
  panel.append(el('p', 'final-score', `Final score: ${game.score} / ${TARGET_SCORE}`));
  panel.append(el('p', `feedback feedback-${game.feedbackKind}`, game.feedback));
  const strip = el('div', 'chain-strip');
  strip.append(el('span', 'chain-label', 'YOUR CHAIN:'));
  game.chain.forEach((word, index) => {
    if (index > 0) strip.append(el('span', 'chain-arrow', '→'));
    strip.append(el('span', 'chain-word', word));
  });
  if (game.chain.length === 0) strip.append(el('span', 'chain-next', '(no words played)'));
  panel.append(strip);
  const hist = el('div', 'history');
  hist.append(el('h3', '', 'Your words this round'));
  const rows = el('ul', 'history-list');
  for (const h of game.history) {
    rows.append(el('li', '', `${h.word}  ${h.points >= 0 ? '+' : ''}${h.points}   ·   ${h.note}`));
  }
  hist.append(rows);
  panel.append(hist);
  const best = game.history.reduce((m, h) => Math.max(m, h.points), 0);
  panel.append(el('p', 'best-note', `Best word: ${best} points · Longest chain: ${game.chain.length} words.`));
  const again = el('button', 'big-button', 'Play again →');
  again.dataset.action = 'start';
  panel.append(again);
  panel.append(el('p', 'hint', 'Press Enter to play again.'));
  root.append(panel);
}

/** Paint the current screen into #app. */
export function render(root, game) {
  root.replaceChildren();
  if (game.screen === 'title') renderTitle(root, game);
  else if (game.screen === 'end') renderEnd(root, game);
  else renderPlaying(root, game);
}
