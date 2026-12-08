/**
 * Quick Recall Tile — "Tez Eslab Ko'r"
 * =====================================
 * Tier 1, Item #5 — §9.7 Blueprint specification.
 *
 * Lesson-start active recall: up to 3 chunks from 2 lessons back.
 * Typed production (not MCQ). NOT gated — always continuable.
 * Awards 3 XP per correct typed answer.
 *
 * Navigation sequence (§9.6):
 *   INTRO → QUICK_RECALL → BRIDGE_CARD → GRAMMAR_TOOL → VOCAB → DIALOGUE → DONE
 *
 * @module src/tiles/quick-recall-tile
 */

import {
  getTileContainer,
  clearTileContainer,
  createTileTitle,
  createButton,
  getStates,
  awardPoints,
  addMaxScore
} from './tile-utils.js';
import { transitionToTile, getCurrentLessonId } from '../core/navigation.js';
import { getActiveCurriculum } from '../core/curriculum-loader.js';
import { uz, en } from '../core/i18n.js';

// ─────────────────────────────────────────────────────────────────────────────
// DATA — Pull recall items from 2 lessons back
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Collect up to 3 gap-fill items from the lesson at currentIdx - 2.
 * Returns [] when fewer than 2 lessons exist before the current one.
 * @returns {{ sentence: string, gap: string, original: string }[]}
 */
function getRecallItems() {
  try {
    const curriculum = getActiveCurriculum();
    if (!curriculum?.lessons) return [];

    const currentLessonId = getCurrentLessonId();
    const lessonIds = Object.keys(curriculum.lessons);
    const currentIdx = lessonIds.indexOf(currentLessonId);

    // Need at least 2 lessons before current
    if (currentIdx < 2) return [];

    const targetLessonId = lessonIds[currentIdx - 2];
    const targetLesson = curriculum.lessons[targetLessonId];
    if (!targetLesson?.lesson_dialogue?.dialogues) return [];

    const items = [];
    const dialogues = targetLesson.lesson_dialogue.dialogues;

    for (const dlg of dialogues) {
      for (const turn of (dlg.turns || [])) {
        const text = turn.text || turn.text_en || '';
        // Only use target words with length > 1 (skip single-letter targets)
        const targets = (turn.target || []).filter(t => t.length > 1);
        if (!text || targets.length === 0) continue;

        // Pick one target word as the gap
        const gapWord = targets[Math.floor(Math.random() * targets.length)];

        // Build the gap sentence using word-boundary regex
        const escaped = gapWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const gapSentence = text.replace(new RegExp('\\b' + escaped + '\\b', 'i'), '______');

        // Only add if the gap was actually created (word existed as a whole word)
        if (gapSentence !== text) {
          items.push({ sentence: gapSentence, gap: gapWord, original: text });
        }

        if (items.length >= 3) break;
      }
      if (items.length >= 3) break;
    }

    return items;
  } catch (e) {
    console.warn('[QuickRecall] Item generation failed:', e);
    return [];
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ROUTING — Derive destination from curriculum data (no window.currentAppData)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Route to the next appropriate tile after Quick Recall completes.
 * Reads lesson flags from the curriculum directly — window.currentAppData
 * is never assigned anywhere in the codebase.
 */
function _routeFromQuickRecall() {
  const STATES = getStates();
  const curriculum = getActiveCurriculum();
  const currentLessonId = getCurrentLessonId();
  const lesson = curriculum?.lessons?.[currentLessonId] || {};

  if (lesson.bridge_card && !lesson.bridge_card.completed) {
    transitionToTile(STATES.BRIDGE_CARD);
  } else if (lesson.grammar_tool) {
    transitionToTile(STATES.GRAMMAR_TOOL);
  } else {
    transitionToTile(STATES.VOCAB);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// RENDER
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Render the Quick Recall tile.
 * If fewer than 2 prior lessons exist, silently routes forward.
 * @param {Object} lesson - Current lesson object (passed by tile registry).
 */
export function renderQuickRecallTile(lesson) {
  const tileContainer = getTileContainer();
  clearTileContainer();

  const recallItems = getRecallItems();

  // No prior-2 lesson data → pass through immediately (first two lessons of curriculum)
  if (recallItems.length === 0) {
    _routeFromQuickRecall();
    return;
  }

  addMaxScore(3 * recallItems.length);

  // ── Header ──
  const header = document.createElement('div');
  header.className = 'qr-header';

  const icon = document.createElement('div');
  icon.className = 'qr-icon';
  icon.textContent = '⚡';
  header.appendChild(icon);

  const title = createTileTitle(uz('tiles.quickRecall') || 'Tez Eslab Ko\'r');
  title.classList.add('tl-uz');
  title.dataset.translation = en('tiles.quickRecall') || 'Quick Recall';
  header.appendChild(title);

  tileContainer.appendChild(header);

  // ── Description ──
  const desc = document.createElement('div');
  desc.className = 'qr-desc';
  desc.textContent = uz('quickRecall.desc') || 'Oldingi darsdagi so\'zlarni eslang.';
  desc.classList.add('tl-uz');
  desc.dataset.translation = en('quickRecall.desc') || 'Recall words from an earlier lesson.';
  tileContainer.appendChild(desc);

  // ── Recall Items ──
  const itemsSection = document.createElement('div');
  itemsSection.className = 'qr-items';

  recallItems.forEach((item, idx) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'qr-item';

    // Gap sentence display
    const sentenceEl = document.createElement('div');
    sentenceEl.className = 'qr-sentence';
    sentenceEl.innerHTML = item.sentence.replace('______', '<span class="qr-gap">______</span>');
    itemEl.appendChild(sentenceEl);

    // Input row: text field + check button
    const inputRow = document.createElement('div');
    inputRow.className = 'qr-input-row';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'qr-input';
    input.placeholder = uz('quickRecall.typeAnswer') || 'Javobni yozing...';
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('spellcheck', 'false');

    const checkBtn = document.createElement('button');
    checkBtn.textContent = uz('quickRecall.check') || 'Tekshir';
    checkBtn.className = 'qr-check-btn';

    // Feedback element (initially empty)
    const feedback = document.createElement('div');
    feedback.className = 'qr-feedback';

    // ── Check logic ──
    function evaluate() {
      if (itemEl.dataset.answered) return;
      itemEl.dataset.answered = 'true';

      input.disabled = true;
      checkBtn.disabled = true;
      checkBtn.classList.add('dt-btn-disabled');

      const userAnswer = input.value.trim().toLowerCase();
      const correct = item.gap.toLowerCase();
      const isCorrect = userAnswer === correct;

      if (isCorrect) {
        input.classList.add('qr-input--correct');
        const gapSpan = sentenceEl.querySelector('.qr-gap');
        if (gapSpan) { gapSpan.textContent = item.gap; gapSpan.className = 'qr-gap it-gap-correct'; }
        feedback.className = 'qr-feedback qr-feedback--correct';
        feedback.textContent = '✓ ' + (uz('quickRecall.correct') || 'To\'g\'ri!');
        awardPoints(3, 'Quick Recall correct', 'quick_recall');
      } else {
        input.classList.add('qr-input--wrong');
        const gapSpan = sentenceEl.querySelector('.qr-gap');
        if (gapSpan) { gapSpan.textContent = item.gap; gapSpan.className = 'qr-gap it-gap-correct'; }
        feedback.className = 'qr-feedback qr-feedback--wrong';
        feedback.textContent = (uz('quickRecall.answer') || 'Javob:') + ' ' + item.gap;
      }
    }

    checkBtn.addEventListener('click', evaluate);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') evaluate(); });

    inputRow.appendChild(input);
    inputRow.appendChild(checkBtn);
    itemEl.appendChild(inputRow);
    itemEl.appendChild(feedback);
    itemsSection.appendChild(itemEl);
  });

  tileContainer.appendChild(itemsSection);

  // ── Continue Button — always enabled, never gated ──
  const continueBtn = createButton(
    '▶ ' + (uz('nav.continue') || 'Davom etish'),
    _routeFromQuickRecall
  );
  continueBtn.className = 'qr-continue-btn tl-uz';
  continueBtn.dataset.translation = '▶ ' + (en('nav.continue') || 'Continue');

  tileContainer.appendChild(continueBtn);
}
