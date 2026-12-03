// input.js — keyboard (type letters, Enter to play, Backspace to undo, Esc
// to clear, B to break the chain) and mouse (click tiles, click buttons).
// Both feed the same state functions, so every control shown on screen
// really works.

import { backspace, breakChain, clearBuilt, startRound, submitWord, toggleTile, typeLetter } from './state.js';

export function attachInput(root, game, repaint) {
  root.addEventListener('click', (event) => {
    const tileBtn = event.target.closest('[data-tile]');
    if (tileBtn) {
      toggleTile(game, Number(tileBtn.dataset.tile));
      repaint();
      return;
    }
    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.action;
    if (action === 'start' || action === 'restart') startRound(game);
    else if (action === 'submit') submitWord(game);
    else if (action === 'undo') backspace(game);
    else if (action === 'clear') clearBuilt(game);
    else if (action === 'break') breakChain(game);
    repaint();
  });

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === 'Enter') {
      if (game.screen !== 'playing') startRound(game);
      else submitWord(game);
      event.preventDefault();
    } else if (key === 'Backspace') {
      backspace(game);
      event.preventDefault();
    } else if (key === 'Escape') {
      clearBuilt(game);
      event.preventDefault();
    } else if ((key === 'b' || key === 'B') && game.screen === 'playing' && game.built.length === 0) {
      breakChain(game);
    } else if (/^[a-zA-Z]$/.test(key)) {
      typeLetter(game, key);
    } else {
      return;
    }
    repaint();
  });
}
