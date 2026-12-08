// @ts-nocheck
/**
 * ═══════════════════════════════════════════════════════════════
 * VOCAB CARD RENDERER — ES Module (V3.2)
 * ═══════════════════════════════════════════════════════════════
 * 
 * Proper ES module. Exports VocabCardRenderer and related functions.
 * Inline onclick handlers in dynamic HTML use a thin window.* bridge.
 * 
 * State, adapters, and exercises have been extracted to separate modules:
 *   - vocab-card-state.js  (progress, card lookup, carousel state, bubbles)
 *   - vocab-slide-adapters.js  (adaptMasterDocFormat, adapt4ActFormat)
 *   - vocab-exercises.js  (jumble, trap, scratch exercise renderers)
 * 
 * 6-STAGE FLOW (4+2 Act):
 *   📖 Presentation → 🧠 Concept Check → 🔍 Discovery → 🏋 Drill → ✍ Production → 🎯 Personalization
 * 
 * @module src/features/vocab-card-renderer
 * @version 4.0.0 - Dead code removed, CSS migration, bug fixes
 */

'use strict';

// ═══════════════════════════════════════════════════════════════
// IMPORTS FROM EXTRACTED MODULES
// ═══════════════════════════════════════════════════════════════

import {
  findCard, markCompleted, isCompleted, getCompletedCount, isLessonComplete,
  currentCard, setSlideIndex, setCurrentCard, setExerciseCompleted,
  triggerBubbleUnlock, getUnlockedBubbles, isBubbleUnlocked,
  sessionCompletedCount, sessionReviewQueue, resetSessionCount
} from './vocab-card-state.js';

import { adapt4ActFormat } from './vocab-slide-adapters.js';

import { playStreak3Sound, playStreak6Sound } from '../utils/audio.js';

import { renderPresentationStage, renderDialogueTakeoverView, animatePolarityQuestion } from './vocab-stages/presentation.js';
import { renderExerciseStage } from './vocab-stages/exercise.js';
import { renderDiscoveryStage } from './vocab-stages/discovery.js';
import { renderPracticeStage } from './vocab-stages/drill.js';
import { renderProductionStage } from './vocab-stages/production.js';
import { renderPersonalizationStage } from './vocab-stages/personalization.js';

import { uz } from '../core/i18n.js';
import { getTranslation } from '../utils/language.js';


// ═══════════════════════════════════════════════════════════════
// MODAL BUILDER — Main Rendering Function (Carousel Format)
// ═══════════════════════════════════════════════════════════════

function renderVocabModal(vocabId) {
  const result = findCard(vocabId);
  if (!result) {
    console.error('Card not found:', vocabId);
    return;
  }

  // Apply the 4-Act native adapter
  let card = adapt4ActFormat(result.card);
  // Reset carousel state for new card
  setCurrentCard(card);
  setSlideIndex(0);
  setExerciseCompleted(false);

  // Check for slides[] (deep carousel format) or legacy practice object
  const hasSlidesFormat = Array.isArray(card.slides) && card.slides.length > 0;
  const hasLegacyFormat = card.practice && !card.slides;
  if (!hasSlidesFormat && !hasLegacyFormat) {
    console.error('Card format not recognized. Expected slides[], practice, Master Doc, or 4-Act format:', card);
    alert(uz('vcr.cardNotReady'));
    return;
  }

  const completed = isCompleted(vocabId);

  let modal = document.getElementById('vocab-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'vocab-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', uz('vcr.ariaLabel'));
    // Pre-Mortem Risk 1 mitigation: start hidden via class so open/close are class-driven only
    modal.classList.add('db-hidden');
    document.body.appendChild(modal);

    modal.onclick = (e) => {
      if (e.target === modal) closeVocabModal();
    };
  }

  // Keyboard: Escape closes modal, arrow keys navigate stages, Tab trapped
  if (!modal._keyHandler) {
    modal._keyHandler = (e) => {
      if (e.key === 'Escape') closeVocabModal();
      if (e.key === 'ArrowRight') goToNextStage();
      if (e.key === 'ArrowLeft') goToPrevStage();
      // Focus trap: keep Tab within modal
      if (e.key === 'Tab' && !modal.classList.contains('db-hidden')) {
        const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };
    document.addEventListener('keydown', modal._keyHandler);
  }

  // Build modal with staged navigation structure
  renderStagedModalContent(modal, card, vocabId, completed);

  // Save previous focus for restoration on close (a11y)
  modal._previousFocus = document.activeElement;
  modal.classList.remove('db-hidden');
  // Focus the close button for keyboard users
  requestAnimationFrame(() => {
    const closeBtn = modal.querySelector('.vc-close-btn');
    if (closeBtn) closeBtn.focus();
  });
}

// ═══════════════════════════════════════════════════════════════
// STAGED MODAL CONTENT BUILDER (New U02 Format)
// ═══════════════════════════════════════════════════════════════

// Stage management
let currentStage = 0;
const STAGES = ['presentation', 'concept_check', 'discovery', 'drill', 'production', 'personalization'];

// §3.1 — Per-stage completion tracking (gating)
let stageCompleted = [false, false, false, false, false, false];
let _presentationViewedAt = 0;
// _productionAttempts and _drillPointsAwarded are managed inside their respective stage modules

/**
 * §3.1 — Central gating function. ALL stage transitions MUST flow through here.
 * Backward navigation always allowed. Forward only if current stage is completed.
 * @param {number} fromStage - Current stage index
 * @param {number} toStage - Target stage index
 * @returns {boolean} Whether the transition was allowed
 */
function attemptAdvance(fromStage, toStage) {
  // Backward navigation always allowed
  if (toStage <= fromStage) {
    currentStage = toStage;
    renderCurrentStage();
    return true;
  }
  // Check if all stages between from and to are completed
  for (let i = fromStage; i < toStage; i++) {
    if (!stageCompleted[i]) {
      showGateMessage(i);
      return false;
    }
  }
  currentStage = toStage;
  renderCurrentStage();
  return true;
}

/** Mark a stage as completed (called by exercise success handlers) */
function markStageComplete(stageIndex) {
  if (stageIndex >= 0 && stageIndex < stageCompleted.length) {
    stageCompleted[stageIndex] = true;
    // Update the stage dot to show completed state
    const dots = document.querySelectorAll('.stage-dot');
    if (dots[stageIndex]) dots[stageIndex].classList.add('stage-dot--completed');
  }
}

/** Show a gate message when student tries to skip ahead */
function showGateMessage(blockedStage) {
  const container = document.getElementById('stage-content');
  if (!container) return;
  const msgEl = document.createElement('div');
  msgEl.className = 'vcr-gate-msg';
  msgEl.textContent = uz('vcr.completeFirst');
  document.body.appendChild(msgEl);
  setTimeout(() => msgEl.remove(), 2500);
}

function renderStagedModalContent(modal, card, vocabId, isCompleted) {
  currentStage = 0;
  stageCompleted = [false, false, false, false, false, false];
  _presentationViewedAt = 0;

  const cardPos         = _sessionCardIds.indexOf(vocabId) + 1;  // 0 = not in session list
  const lessonDoneCount = _sessionLessonId ? getCompletedCount(_sessionLessonId) : 0;
  const feedbackMsg     = sessionCompletedCount > 0
    ? FEEDBACK_MESSAGES[(sessionCompletedCount - 1) % FEEDBACK_MESSAGES.length]
    : 'Boshlaylik! 🎯';

  modal.innerHTML = `
      <div id="vocab-card-modal">
        <!-- Header -->
        <div class="vc-header">
          <button class="vc-close-btn" onclick="window.closeVocabModal()" aria-label="${uz('vcr.closeAriaLabel')}">×</button>
          <div class="vc-header-row">
            <span class="vc-word">${card.chunk || card.en || card.word || ''}</span>
            ${getTranslation(card) ? `<span class="vc-translation">— ${getTranslation(card)}</span>` : ''}
          </div>
          <div class="vc-tags">
            ${card.pos ? `<span class="vc-tag">${uz('pos.' + card.pos) || card.pos}</span>` : ''}
            ${card.type ? `<span class="vc-tag">${uz('vcr.type_' + card.type) || card.type.replace(/_/g, ' ')}</span>` : ''}
            ${isCompleted ? '<span class="vc-tag ac-state-success">' + uz('vcr.done') + '</span>' : ''}
          </div>
          <div class="vc-progress-header">
            ${cardPos > 0 ? `<span class="vc-progress-counter">Karta ${cardPos} / ${_sessionTotal}</span>` : ''}
            <span class="vc-feedback-msg">${feedbackMsg}</span>
            ${_sessionLessonId ? `<span class="vc-lesson-streak">Bu darsda: ${lessonDoneCount} ✓</span>` : ''}
          </div>
        </div>

        <!-- Stage Progress Bar -->
        <div id="stage-progress">
          ${STAGES.map((stage, i) => {
    const icons = { presentation: '📖', concept_check: '🧠', discovery: '🔍', drill: '🏋', production: '✍', personalization: '🎯' };
    return `
            <div class="stage-dot${i === 0 ? ' stage-dot--active' : ''}" data-stage="${i}">${icons[stage] || ''}</div>
            ${i < STAGES.length - 1 ? '<div class="stage-connector"></div>' : ''}
            `;
  }).join('')}
        </div>
        <!-- Compact counter for ultra-small screens (Phase 4c.3) -->
        <div id="stage-counter" class="vc-stage-counter">1 / ${STAGES.length}</div>

        <!-- Stage Label -->
        <div id="stage-label">${uz('vcr.stagePresentation')}</div>

        <!-- Stage Content Area -->
        <div id="stage-content"></div>

        <!-- Navigation Footer -->
        <div class="vc-nav-footer">
          <button id="btn-back" class="db-hidden" onclick="window.goToPrevStage()">${uz('vcr.backBtn')}</button>
          <button id="btn-next" class="db-hidden" onclick="window.goToNextStage()">${uz('vcr.continueBtn')}</button>
          <button id="btn-complete" class="db-hidden" onclick="window.markVocabComplete('${vocabId}')">${uz('vcr.completeCard')}</button>
        </div>
      </div>
    `;

  // Render first stage
  renderCurrentStage();
}

// §3.1 — Navigate between stages (all transitions go through attemptAdvance)
function goToNextStage() {
  if (currentStage < STAGES.length - 1) {
    attemptAdvance(currentStage, currentStage + 1);
  }
}

function goToPrevStage() {
  if (currentStage > 0) {
    attemptAdvance(currentStage, currentStage - 1);
  }
}

function renderCurrentStage() {
  if (!currentCard) return;

  const container = document.getElementById('stage-content');
  if (!container) return;

  const slides = currentCard.slides || [];
  const stageName = STAGES[currentStage];

  // Find the slide that matches the current stage name.
  // adapt4ActFormat orders slides to match STAGES:
  //   [presentation, concept_check, discovery, drill, production, personalization]
  const slide = slides[currentStage] || {};

  // Update progress dots (§3.1 — show locked/completed/active states)
  document.querySelectorAll('.stage-dot').forEach((dot, i) => {
    dot.classList.remove('stage-dot--active', 'stage-dot--completed', 'stage-dot--locked');
    if (i === currentStage) {
      dot.classList.add('stage-dot--active');
    } else if (stageCompleted[i]) {
      dot.classList.add('stage-dot--completed');
    } else if (i > currentStage) {
      dot.classList.add('stage-dot--locked');
    }
  });

  // §3.1 — Attach click handlers to stage dots for navigation
  document.querySelectorAll('.stage-dot').forEach((dot, i) => {
    dot.onclick = () => attemptAdvance(currentStage, i);
  });

  // Update stage label
  const stageLabel = document.getElementById('stage-label');
  if (stageLabel) {
    const labels = { presentation: uz('vcr.stagePresentation'), concept_check: uz('vcr.stageConceptCheck'), discovery: uz('vcr.stageDiscovery'), drill: uz('vcr.stageDrill'), production: uz('vcr.stageProduction'), personalization: uz('vcr.stagePersonalization') };
    stageLabel.textContent = labels[stageName] || stageName;
  }
  // Phase 4c.3: Update compact counter for small screens
  const stageCounter = document.getElementById('stage-counter');
  if (stageCounter) {
    stageCounter.textContent = `${currentStage + 1} / ${STAGES.length}`;
  }

  // Update navigation buttons (§3.1 — Complete button only on last stage after completion)
  const btnBack = document.getElementById('btn-back');
  const btnNext = document.getElementById('btn-next');
  const btnComplete = document.getElementById('btn-complete');
  const isLast = currentStage >= STAGES.length - 1;

  if (btnBack) btnBack.classList.toggle('db-hidden', !(currentStage > 0));
  if (btnNext) btnNext.classList.toggle('db-hidden', isLast);
  if (btnComplete) btnComplete.classList.toggle('db-hidden', !(isLast && stageCompleted[currentStage]));

  // §3.1 — Presentation stage: start 3s timer for completion
  if (stageName === 'presentation' && !stageCompleted[0]) {
    _presentationViewedAt = Date.now();
    setTimeout(() => {
      if (currentStage === 0 && !stageCompleted[0]) {
        markStageComplete(0);
      }
    }, 3000);
  }

  // Render the stage content
  function renderStageContent() {
    switch (stageName) {
      case 'presentation':
        renderPresentationStage(container, slide, currentCard);
        animatePolarityQuestion();
        break;
      case 'concept_check':
        renderExerciseStage(container, slide, currentCard);
        break;
      case 'discovery':
        renderDiscoveryStage(container, slide, currentCard);
        break;
      case 'drill':
        renderPracticeStage(container, slide, currentCard);
        break;
      case 'production':
        renderProductionStage(container, slide, currentCard);
        break;
      case 'personalization':
        renderPersonalizationStage(container, slide, currentCard);
        break;
    }
  }

  // Error boundary: catch render failures gracefully
  try {
    renderStageContent();
  } catch (err) {
    console.error(`Stage render error (${stageName}):`, err);
    container.innerHTML = `
        <div class="vc-stage-error">
          <div class="vcr-dev-fail-overlay">
            <div class="vcr-dev-fail-icon">⚠️</div>
            <div class="vcr-dev-fail-title">${uz('vcr.stageFailed')}</div>
            <div class="vcr-dev-fail-hint">${uz('vcr.stageFailedHint')}</div>
          </div>
        </div>
      `;
  }
}

// ═══════════════════════════════════════════════════════════════
// STAGES MOVED TO SEPARATE MODULES
// See: src/features/vocab-stages/
// ═══════════════════════════════════════════════════════════════

function replaceModalWithDialogueView() {
  if (!currentCard?.dialogue_ref) return;
  const html = renderDialogueTakeoverView(currentCard);
  if (!html) return;
  const overlay = document.getElementById('vocab-modal');
  if (!overlay) return;

  overlay.innerHTML = '<div class="vcr-takeover-overlay">' + html + '</div>';

  // Scroll the just-unlocked line into view
  requestAnimationFrame(() => {
    const justUnlocked = document.querySelector('.dialogue-takeover-line[data-just-unlocked="true"]');
    if (justUnlocked) justUnlocked.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// MODULE-INTERNAL API FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function closeVocabModal() {
  const modal = document.getElementById('vocab-modal');
  if (modal) {
    modal.classList.add('db-hidden');
    // Restore focus to previously focused element (a11y)
    if (modal._previousFocus && typeof modal._previousFocus.focus === 'function') {
      modal._previousFocus.focus();
      modal._previousFocus = null;
    }
  }
  if (window._sandwichSessionActive && Array.isArray(window._sandwichLineQueue) && window._sandwichLineQueueIndex != null) {
    window._sandwichLineQueueIndex++;
    if (window._sandwichLineQueueIndex < window._sandwichLineQueue.length) {
      renderVocabModal(window._sandwichLineQueue[window._sandwichLineQueueIndex]);
      return;
    }
    window._sandwichLineQueue = null;
    window._sandwichLineQueueIndex = null;
  }
  if (window._sandwichSessionActive) {
    window._sandwichSessionActive = false;
    if (window.currentSandwichLesson && typeof window.renderSandwichDialogueTile === 'function') {
      window.renderSandwichDialogueTile(window.currentSandwichLesson);
    }
  } else if (typeof _onGridRefresh === 'function') {
    _onGridRefresh();
  }
}

function markVocabComplete(vocabId) {
  markCompleted(vocabId);
  
  if (sessionCompletedCount > 0 && sessionCompletedCount % 3 === 0 && sessionReviewQueue.length >= 2) {
    if (window.__DEV_AUDIT__) console.log('🎯 Triggering 3-and-Breathe Micro-Review!');
    // Streak milestone sound — streak6 on every 6th card, streak3 on every other multiple of 3
    if (sessionCompletedCount % 6 === 0) {
      playStreak6Sound();
    } else {
      playStreak3Sound();
    }
    // If dialogue takeover is queued, we preserve it by doing Review first and deferring takeover
    renderMicroReview(vocabId);
    return;
  }

  completeAndCloseCard(vocabId);
}

/** The actual termination logic extracted from markVocabComplete */
function completeAndCloseCard(vocabId) {

  // Trigger dialogue bubble unlock if card has dialogue_ref
  if (currentCard && currentCard.dialogue_ref) {
    triggerBubbleUnlock(
      currentCard.dialogue_ref.dialogue_id,
      currentCard.dialogue_ref.line_index
    );
    if (window.__DEV_AUDIT__) console.log('🔓 Auto-unlocked bubble on card complete:', currentCard.dialogue_ref);
    // If Sandwich line queue has more cards for this line, open next
    if (Array.isArray(window._sandwichLineQueue) && window._sandwichLineQueueIndex != null) {
      window._sandwichLineQueueIndex++;
      if (window._sandwichLineQueueIndex < window._sandwichLineQueue.length) {
        renderVocabModal(window._sandwichLineQueue[window._sandwichLineQueueIndex]);
        return;
      }
      window._sandwichLineQueue = null;
      window._sandwichLineQueueIndex = null;
    }
    // Replace card with dialogue-in-context view (card disappears, dialogue takes over)
    replaceModalWithDialogueView();
    if (window.currentSandwichLesson?.version === '2.5') {
      window.dispatchEvent(new CustomEvent('sandwichLineMastered'));
    }
    return;
  }
  // No dialogue_ref: close modal so user sees updated grid
  closeVocabModal();
}

// ═══════════════════════════════════════════════════════════════
// MICRO-REVIEW (3-AND-BREATHE)
// ═══════════════════════════════════════════════════════════════

function renderMicroReview(currentVocabId) {
  const modal = document.querySelector('.vc-modal-content');
  if (!modal) return;

  // We are reviewing the last 3 items in the queue (or however many we have).
  const queue = [...sessionReviewQueue].reverse();

  modal.innerHTML = `
    <div id="vocab-card-modal" class="vc-micro-review surface-card">
      <div class="vc-header vc-header--review">
        <h2 class="text-primary-color font-body">${uz('vcr.quickReviewTitle') || 'Quick Review (3-and-Breathe)'}</h2>
      </div>
      <div id="stage-content" class="vc-stage-content font-body">
        <p class="text-muted">${uz('vcr.quickReviewDesc') || "You just learned these chunks! Let's lock them in before moving on."}</p>
        <div class="vcr-review-stack">
          ${queue.map(item => `
            <div class="academy-card vcr-review-item">
              <span class="text-on-surface font-body">${item.chunk || item.en || item.headword || ''}</span>
              <span class="text-muted">${item.uz || ''}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="vc-nav-footer">
        <button id="btn-micro-review-complete" class="btn-primary">
          ${uz('vcr.keepGoing') || 'Keep Going'}
        </button>
      </div>
    </div>
  `;

  // Wire button via event listener — no window.* needed
  // resetSessionCount() clears the queue so the next cycle of 3 starts fresh
  const btn = modal.querySelector('#btn-micro-review-complete');
  if (btn) {
    btn.addEventListener('click', () => {
      resetSessionCount();
      completeAndCloseCard(currentVocabId);
    });
  }
}

// getUnlockedBubbles — imported from vocab-card-state.js (line 33)

// ═══════════════════════════════════════════════════════════════
// EXPORTED API
// ═══════════════════════════════════════════════════════════════

/**
 * Start a vocab session for a specific dialogue line (Sandwich 2.5).
 * If optionalCardIds is provided, use it as the queue and open the first (back-to-back in one modal).
 * Otherwise find cards by dialogue_ref and open the first.
 * @param {string} dialogueId - e.g. "U02_L01_D01"
 * @param {number} lineIndex - 0-based line index
 * @param {string[]} [optionalCardIds] - Card ids from text match; when provided, used as queue for back-to-back display
 */
function startSessionForLine(dialogueId, lineIndex, optionalCardIds) {
  if (Array.isArray(optionalCardIds) && optionalCardIds.length > 0) {
    window._sandwichLineQueue = optionalCardIds.slice();
    window._sandwichLineQueueIndex = 0;
    renderVocabModal(optionalCardIds[0]);
    return;
  }
  const lesson = window.currentSandwichLesson;
  if (!lesson?.lesson_id) return;
  const lessonId = lesson.lesson_id;
  const unitPart = lessonId.match(/^(U\d+(?:_\d+)?)/)?.[1];
  const unitKey = unitPart ? `VOCAB_CARDS_${unitPart}` : null;
  const unit = unitKey ? window[unitKey] : null;
  if (!unit?.lessons?.[lessonId]?.items) return;
  const items = unit.lessons[lessonId].items;
  const forLine = items.filter(item => {
    const ref = item.dialogue_ref;
    return ref && ref.dialogue_id === dialogueId && ref.line_index === lineIndex;
  });
  if (forLine.length === 0) return;
  window._sandwichLineQueue = forLine.map(item => item.id);
  window._sandwichLineQueueIndex = 0;
  renderVocabModal(forLine[0].id);
}

// Grid-refresh callback — set by vocab-tile.js via VocabCardRenderer.setOnGridRefresh()
// Replaces the window.refreshVocabGrid bridge.
let _onGridRefresh = null;

// Session context — set by vocab-tile.js via VocabCardRenderer.setSessionContext()
// Enables "Card X of Y", lesson streak, and rotating feedback inside the modal.
let _sessionCardIds  = [];
let _sessionTotal    = 0;
let _sessionLessonId = null;

const FEEDBACK_MESSAGES = [
  "Ajoyib! Davom eting! 🔥",
  "Zo'r ketayapsiz! 💪",
  "Hammasi yaxshi! Oldinga! ⚡",
  "Siz juda yaxshisiz! 🌟",
  "Barakalla! Shunday davom eting! 👏",
  "Qoyil! Yana bir qadam! 🚀",
  "Ustasiz! To'xtatmang! 🎯",
  "Mazzali ketayapti! 😄",
];

export const VocabCardRenderer = {
  open: (id) => renderVocabModal(id),
  close: () => closeVocabModal(),
  startSessionForLine,
  isCompleted: (id) => isCompleted(id),
  hasInteractiveData: (id) => !!findCard(id),

  /**
   * Count completed cards for a given lesson (or all lessons).
   * @param {string} [lessonId] - e.g. "U04_L01". Omit to count all.
   * @returns {number}
   */
  getCompletedCount: (lessonId) => getCompletedCount(lessonId),

  /**
   * Check if every card in a lesson is completed.
   * @param {string} lessonId
   * @returns {boolean}
   */
  isLessonComplete: (lessonId) => isLessonComplete(lessonId),

  setOnGridRefresh: (cb) => { _onGridRefresh = cb; },

  setSessionContext: (ctx) => {
    _sessionCardIds  = Array.isArray(ctx?.cardIds) ? ctx.cardIds : [];
    _sessionTotal    = ctx?.total    ?? 0;
    _sessionLessonId = ctx?.lessonId ?? null;
  },

  refreshVocabGrid: () => {
    if (typeof _onGridRefresh === 'function') {
      _onGridRefresh();
    }
  },

  getUnlockedBubbles,
  isBubbleUnlocked
};

export { renderVocabModal, closeVocabModal, markVocabComplete };

// ═══════════════════════════════════════════════════════════════
// WINDOW BRIDGE — only for onclick="" in dynamic HTML
// ═══════════════════════════════════════════════════════════════
window.closeVocabModal = closeVocabModal;
window.goToNextStage = goToNextStage;
window.goToPrevStage = goToPrevStage;
window.markVocabComplete = markVocabComplete;
window.markStageComplete = markStageComplete;

// flipPracticeCard removed — drill now uses active recall (§5.7)
// window.removeJumbleChunk is set inside renderJumbleExercise (closure-scoped)

// ═══════════════════════════════════════════════════════════════
// AUDIO DIAGNOSTICS — call window.audioHealthCheck() in console
// ═══════════════════════════════════════════════════════════════
window.audioHealthCheck = function () {
  const results = [];
  results.push('=== AUDIO HEALTH CHECK ===');
  results.push(`speechSynthesis: ${window.speechSynthesis ? '✅ Available' : '❌ Missing'} `);
  results.push(`dialogueAudioPlayer: ${window.dialogueAudioPlayer ? '✅ Available' : '❌ Missing'} `);
  results.push(`playExerciseAudio: ${typeof window.playExerciseAudio === 'function' ? '✅ Available' : '❌ Missing'} `);
  results.push(`VocabCardRenderer: ${typeof VocabCardRenderer === 'object' ? '✅ Loaded' : '❌ Missing'} `);
  // results.push(`renderAudioButton: ${ typeof renderAudioButton === 'function' ? '✅ Loaded' : '❌ Missing' } `);

  // Check CSS
  const testEl = document.createElement('div');
  testEl.className = 'vc-audio-player';
  testEl.style.position = 'absolute';
  testEl.style.opacity = '0';
  document.body.appendChild(testEl);
  const computed = getComputedStyle(testEl);
  results.push(`CSS.vc - audio - player display: ${computed.display} `);
  results.push(`CSS.vc - audio - player visibility: ${computed.visibility} `);
  document.body.removeChild(testEl);

  // Check if vocab-card-styles.css loaded
  const stylesheets = Array.from(document.styleSheets);
  const vocabCSS = stylesheets.find(s => s.href && s.href.includes('vocab-card-styles'));
  results.push(`vocab - card - styles.css: ${vocabCSS ? '✅ Loaded (' + vocabCSS.cssRules?.length + ' rules)' : '❌ NOT LOADED'} `);

  // Check audio files
  const testAudio = new Audio('/audio_assets/unit_01/vocab/V_U01_L01_hello.mp3');
  results.push(`Test audio(U01 hello): loading...`);
  testAudio.addEventListener('canplaythrough', () => console.log('  → Test audio: ✅ Can play'));
  testAudio.addEventListener('error', () => console.log('  → Test audio: ❌ File not found'));

  const output = results.join('\n');
  console.log(output);
  return output;
};

// ═══════════════════════════════════════════════════════════════
// MODAL ANIMATION STYLES — now in vocab-card-styles.css
// ═══════════════════════════════════════════════════════════════
