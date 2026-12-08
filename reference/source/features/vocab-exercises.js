/**
 * Vocab Exercise Renderers
 * ========================
 * Self-contained exercise rendering functions for vocab cards.
 * Each function takes a container, data, and a completion callback.
 * Extracted from vocab-card-renderer.js (Priority 3: Split renderer monolith).
 *
 * @module src/features/vocab-exercises
 * @version 1.0.0
 */

'use strict';

import { uz } from '../core/i18n.js';
import { shuffleArray } from '../utils/array.js';

// ═══════════════════════════════════════════════════════════════
// UTILITY
// ═══════════════════════════════════════════════════════════════

// shuffleArray — imported from ../utils/array.js



/**
 * Build blurred canonical sentence for Scratch mode
 * @param {string} canonical
 * @param {string[]} scratchWords
 * @returns {string}
 */
export function renderScratchSentence(canonical, scratchWords = []) {
  if (!canonical) return '';
  if (!scratchWords.length) return canonical;

  const words = canonical.split(/(\s+)/); // keep whitespace tokens
  const lowerTargets = scratchWords.map(w => w.toLowerCase());

  return words.map(token => {
    const trimmed = token.trim();
    if (!trimmed) return token;
    const hide = lowerTargets.includes(trimmed.toLowerCase());
    return hide ? `<span class="scratch-hide">${trimmed}</span>` : token;
  }).join('');
}

// ═══════════════════════════════════════════════════════════════
// 1. TRAP EXERCISE — Identify and fix error
// ═══════════════════════════════════════════════════════════════

/**
 * @param {HTMLElement} container
 * @param {{ wrong: string, fix: string, message?: string }} trapData
 * @param {(() => void)|null} onComplete
 */
export function renderTrapExercise(container, trapData, onComplete) {
  container.innerHTML = '';

  const title = document.createElement('div');
  title.innerHTML = uz('vocabExercise.trapTitle');
  title.className = 've-title';
  container.appendChild(title);

  const wrongSentence = document.createElement('div');
  wrongSentence.textContent = `❌ "${trapData.wrong}"`;
  wrongSentence.className = 've-trap-wrong';
  container.appendChild(wrongSentence);

  if (trapData.message) {
    const message = document.createElement('div');
    message.innerHTML = `<strong>\u{1F914} ${uz('vcr.hint')}:</strong> ${trapData.message}`;
    message.className = 've-trap-hint';
    container.appendChild(message);
  }

  const revealBtn = document.createElement('button');
  revealBtn.textContent = uz('vocabExercise.showExplanation');
  revealBtn.className = 've-reveal-btn';

  const explanation = document.createElement('div');
  explanation.className = 've-trap-expl';
  explanation.innerHTML = `✓ <strong>${uz('vocabExercise.fixLabel')}</strong> ${trapData.fix}`;

  revealBtn.onclick = () => {
    explanation.classList.remove('db-hidden');
    revealBtn.textContent = uz('vocabExercise.explanationShown');
    revealBtn.disabled = true;
    revealBtn.classList.add('dt-btn-disabled');
    if (onComplete) setTimeout(onComplete, 2000);
  };

  container.appendChild(revealBtn);
  container.appendChild(explanation);
}

// ═══════════════════════════════════════════════════════════════
// 3. SCRATCH EXERCISE — Reveal hidden words by clicking
// ═══════════════════════════════════════════════════════════════

/**
 * @param {HTMLElement} container
 * @param {string[]} scratchWords
 * @param {string} canonicalSentence
 * @param {(() => void)|null} onComplete
 */
export function renderScratchExercise(container, scratchWords, canonicalSentence, onComplete) {
  container.innerHTML = '';

  const title = document.createElement('div');
  title.innerHTML = uz('vocabExercise.scratchTitle');
  title.className = 've-title';
  container.appendChild(title);

  const scratchCard = document.createElement('div');
  scratchCard.className = 've-scratch-card';

  const sentence = document.createElement('div');
  sentence.innerHTML = renderScratchSentence(canonicalSentence, scratchWords);
  sentence.className = 've-scratch-sentence';

  const overlay = document.createElement('div');
  overlay.className = 've-scratch-overlay';

  scratchCard.appendChild(sentence);
  scratchCard.appendChild(overlay);

  scratchCard.onclick = () => {
    scratchCard.querySelectorAll('.scratch-hide').forEach(span => {
      span.classList.add('scratch-revealed');
    });
    scratchCard.classList.add('ve-scratch-card-solved');
    if (onComplete) setTimeout(onComplete, 600);
  };

  container.appendChild(scratchCard);
}
