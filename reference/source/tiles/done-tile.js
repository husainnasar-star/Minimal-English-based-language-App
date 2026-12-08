/**
 * done-tile.js - Lesson Completed Tile
 * Final tile with score summary, confetti, and next lesson navigation
 */

import {
  getTileContainer,
  clearTileContainer,
  createButton,
  awardXP,
  getCurrentUnitId,
  awardPoints,
  addMaxScore
} from './tile-utils.js';
import { STATES } from '../utils/constants.js';

import { uz, en } from '../core/i18n.js';
import { createInstructionBanner } from '../components/instruction-banner.js';
import { checkBadges, showBadgeNotification } from '../core/badge-catalog.js';
import {
  getPracticeDaysThisWeek, getMistakes, resetIntegrationState,
  getCurrentLessonId, getCompletedLessons, getAvailableUnits,
  awardBadge, getStreak, getLevel, isTeacherMode,
  completeLesson, updateStreak
} from '../state/app-state.js';
import { randomPraise } from '../i18n/index.js';
import { playCorrectSound, playWrongSound, playSound } from '../utils/audio.js';
import {
  getSessionScore,
  getMaxScore,
  getTileScores,
  resetSessionScore,
  getBestScore,
  saveScoreToHistory,
} from '../features/scoring.js';
import { fuzzyMatch } from '../utils/fuzzy.js';
import { getUnitLessonIds, getFriendlyLessonName, getUnitDisplayName, setActiveUnit, getActiveCurriculum } from '../core/curriculum-loader.js';
import { transitionToTile, setState, setLastMasterPassed, setCurrentLesson, getCompletedUnits } from '../core/navigation.js';
import { buildLessonSelectorUI } from '../core/ui-builders.js';
import { UI_CONFIG } from '../../ui_config.js';




/**
 * Render Tile 10 - Done (Lesson Completed)
 * @param {Object} lesson - Lesson data
 */
export function renderDoneTile(lesson) {
  const tileContainer = getTileContainer();
  const CURRENT_UNIT_ID = getCurrentUnitId();

  // Get global state references
  const currentLessonId = getCurrentLessonId();
  const completedLessons = getCompletedLessons();
  const completedUnits = getCompletedUnits();
  const sessionScore = getSessionScore();
  const sessionMaxScore = getMaxScore();
  const tileScores = getTileScores();
  const availableUnits = getAvailableUnits();

  clearTileContainer();

  // Instruction banner
  const banner = createInstructionBanner('done');
  if (banner) tileContainer.appendChild(banner);

  // Mark current lesson as completed for sequential unlocking
  if (currentLessonId) {
    completeLesson(currentLessonId); // updates state + persists to storage
  }

  // ✅ Award XP based on score performance
  const pctForXP = sessionMaxScore > 0 ? Math.round((sessionScore / sessionMaxScore) * 100) : 0;
  let xpReward = 25; // Base XP for completing any lesson
  if (pctForXP >= 90) xpReward = 100;
  else if (pctForXP >= 75) xpReward = 75;
  else if (pctForXP >= 60) xpReward = 50;
  awardXP(xpReward, `Lesson complete (${pctForXP}%)`);

  // ✅ Update daily streak
  updateStreak();

  // ✅ Check for new badges
  try {
    const badgeState = {
      completedLessons: completedLessons,
      completedUnits: completedUnits,
      lastScorePct: pctForXP,
      streak: getStreak(),
      level: getLevel(),
      // window.AppState?.progress?.vocabCompletion: no canonical getter exists — intentional legacy access
      vocabCompletion: window.AppState?.progress?.vocabCompletion || {},
    };
    // window.AppState?.session?.badges: no getBadges() export exists — intentional legacy access
    const alreadyEarned = window.AppState?.session?.badges || [];
    const newBadges = checkBadges(badgeState, alreadyEarned);
    for (const badge of newBadges) {
      awardBadge(badge.id);
      showBadgeNotification(badge);
    }
  } catch (e) {
    console.warn('Badge check error:', e);
  }

  // Conditional celebration based on performance
  const percentage = sessionMaxScore > 0 ? Math.round((sessionScore / sessionMaxScore) * 100) : 0;
  let confettiCount, soundId, ratingKey, ratingColor;

  if (percentage >= 90) {
    confettiCount = 50;
    soundId = 'complete';
    ratingKey = 'done.ratingExcellent';
    ratingColor = 'dt-rating-excellent';
  } else if (percentage >= 75) {
    confettiCount = 30;
    soundId = 'complete';
    ratingKey = 'done.ratingGreat';
    ratingColor = 'dt-rating-great';
  } else if (percentage >= 60) {
    confettiCount = 15;
    soundId = 'complete';
    ratingKey = 'done.ratingOkay';
    ratingColor = 'dt-rating-okay';
  } else {
    confettiCount = 0;
    soundId = null;
    ratingKey = 'done.ratingRetry';
    ratingColor = 'dt-rating-retry';
  }

  // Trigger confetti (scaled to performance)
  if (confettiCount > 0) {
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
      confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }
  }

  if (soundId) playSound(soundId);

  const title = document.createElement("div");
  title.className = "tile-title";
  title.textContent = uz('done.title');
  title.classList.add('tl-uz');
  title.dataset.translation = en('done.title');

  // Save score to history
  saveScoreToHistory();

  // Score Summary Section
  const scoreSection = document.createElement("div");
  scoreSection.className = "dt-score-section";

  const scoreTitle = document.createElement("h3");
  scoreTitle.className = "dt-score-title tl-uz";
  scoreTitle.textContent = uz('done.scoreTitle');
  scoreTitle.dataset.translation = en('done.scoreTitle');

  const scoreDisplay = document.createElement("div");
  scoreDisplay.className = "dt-score-display tl-uz";
  scoreDisplay.classList.add(ratingColor);
  // Phase 5.5: Variable praise — rotate randomly from tier pool
  const praiseTier = percentage >= 90 ? 'excellent' : percentage >= 75 ? 'great' : percentage >= 60 ? 'good' : 'retry';
  const praiseMsg = randomPraise(praiseTier);
  scoreDisplay.textContent = sessionScore + " / " + sessionMaxScore + " (" + percentage + "%) " + praiseMsg;
  scoreDisplay.dataset.translation = sessionScore + " / " + sessionMaxScore + " (" + percentage + "%) " + praiseMsg;

  // Breakdown by tile
  const breakdown = document.createElement("div");
  breakdown.className = "dt-breakdown";
  breakdown.innerHTML = "<strong class='tl-uz' data-translation='" + en('done.tileBreakdown') + "'>" + uz('done.tileBreakdown') + ":</strong><br/>";

  const tileNames = UI_CONFIG.TILE_NAMES || {};

  Object.keys(tileScores).forEach(tileName => {
    const points = tileScores[tileName];
    const displayName = tileNames[tileName] || tileName;
    breakdown.innerHTML += "• " + displayName + ": " + points + " " + uz('done.points') + "<br/>";
  });

  scoreSection.appendChild(scoreTitle);
  scoreSection.appendChild(scoreDisplay);
  scoreSection.appendChild(breakdown);

  // ── Tile Progress Overview ──
  const progressOverview = document.createElement("div");
  progressOverview.className = "dt-progress-overview";

  const progressTitle = document.createElement("div");
  progressTitle.className = "dt-progress-title tl-uz";
  progressTitle.textContent = uz('done.tileBreakdown');
  progressTitle.dataset.translation = en('done.tileBreakdown');
  progressOverview.appendChild(progressTitle);

  const tileIcons = { intro: '🏠', vocab: '📚', dialogue: '💬', done: '🎉' };
  const tileKeys = ['intro', 'vocab', 'dialogue'];

  tileKeys.forEach(key => {
    const row = document.createElement("div");
    row.className = "dt-progress-row";

    const icon = tileIcons[key] || '▪';
    const stateKey = 'tiles.' + key;
    const tileName = uz(stateKey);
    const pts = tileScores[key] || 0;
    const hasPts = pts > 0;

    row.innerHTML = `
      <span class="dt-breakdown-icon">${icon}</span>
      <span class="dt-breakdown-name ${hasPts ? '' : 'dt-breakdown-dimmed'}">${tileName}</span>
      <span class="dt-breakdown-pts ${hasPts ? 'dt-breakdown-scored' : 'dt-breakdown-dimmed'}">${hasPts ? pts + ' ' + uz('done.points') : '—'}</span>
    `;
    progressOverview.appendChild(row);
  });

  scoreSection.appendChild(progressOverview);

  // Best score comparison
  const bestScore = getBestScore(currentLessonId);
  if (bestScore && bestScore.percentage !== percentage) {


    const comparison = document.createElement("div");
    comparison.className = "dt-comparison";

    if (percentage > bestScore.percentage) {
      comparison.textContent = uz('done.newBest', { pct: bestScore.percentage });
      comparison.classList.add('tl-uz', 'dt-comparison-better');
      comparison.dataset.translation = en('done.newBest', { pct: bestScore.percentage });
    } else {
      comparison.textContent = uz('done.yourBest', { pct: bestScore.percentage, date: new Date(bestScore.date).toLocaleDateString() });
      comparison.classList.add('tl-uz', 'dt-comparison-same');
      comparison.dataset.translation = en('done.yourBest', { pct: bestScore.percentage, date: new Date(bestScore.date).toLocaleDateString() });
    }

    scoreSection.appendChild(comparison);
  }

  const msg = document.createElement("div");
  msg.className = "tile-section";
  msg.textContent = uz('done.completionMessage');
  msg.classList.add('tl-uz');
  msg.dataset.translation = en('done.completionMessage');

  // Phase 5.2: Practice day counter (no anxiety — just a friendly count)
  const practiceDays = getPracticeDaysThisWeek();
  const practiceSection = document.createElement("div");
  practiceSection.className = "dt-practice-section tile-section";

  // Calendar dots: 7 dots, filled for each practice day
  const dotsHtml = Array.from({ length: 7 }, (_, i) => {
    const filled = i < practiceDays;
    return `<span class="dt-practice-dot ${filled ? 'dt-practice-dot-filled' : 'dt-practice-dot-empty'}"></span>`;
  }).join('');

  practiceSection.innerHTML = `
    <span class="dt-practice-icon">📅</span>
    <div class="dt-practice-text-col">
      <span class="tl-uz dt-practice-label" data-translation="${en('done.practiceDays', { count: practiceDays })}">
        ${uz('done.practiceDays', { count: practiceDays })}
      </span>
      <div class="dt-practice-dots-container">${dotsHtml}</div>
    </div>
  `;

  // Phase 5.3: Three milestone celebrations (inline on Done tile)
  let milestoneEl = null;

  // Milestone 1: 🌱 First Lesson — completedLessons.size was 0 before this lesson
  const isFirstEverLesson = completedLessons.size === 1 && currentLessonId && completedLessons.has(currentLessonId);

  // Milestone 2: 📚 Unit Complete — all lessons in current unit done
  const unitLessons = getUnitLessonIds(CURRENT_UNIT_ID);
  const isUnitComplete = unitLessons.length > 0 && unitLessons.every(id => completedLessons.has(id));

  // Milestone 3: 🏆 Level Complete — all available units done
  const isLevelComplete = isUnitComplete && availableUnits.length > 0 && availableUnits.every(uid => {
    const uLessons = getUnitLessonIds(uid);
    return uLessons.length > 0 && uLessons.every(id => completedLessons.has(id));
  });

  if (isFirstEverLesson || isUnitComplete || isLevelComplete) {
    milestoneEl = document.createElement("div");
    milestoneEl.className = "tile-section milestone-celebration dt-milestone-box";

    if (isLevelComplete) {
      milestoneEl.classList.add('dt-milestone-level');
      milestoneEl.innerHTML = `
        <div class="dt-milestone-icon">🏆</div>
        <div class="tl-uz dt-milestone-level-text" data-translation="${en('done.milestoneLevelComplete')}">
          ${uz('done.milestoneLevelComplete')}
        </div>
      `;
    } else if (isUnitComplete) {
      milestoneEl.classList.add('dt-milestone-unit');
      const unitName = getUnitDisplayName(CURRENT_UNIT_ID);
      milestoneEl.innerHTML = `
        <div class="dt-milestone-icon">📚</div>
        <div class="tl-uz dt-milestone-unit-text" data-translation="${en('done.milestoneUnitComplete', { unit: unitName })}">
          ${uz('done.milestoneUnitComplete', { unit: unitName })}
        </div>
      `;
    } else {
      milestoneEl.classList.add('dt-milestone-lesson');
      milestoneEl.innerHTML = `
        <div class="dt-milestone-icon">🌱</div>
        <div class="tl-uz dt-milestone-lesson-text" data-translation="${en('done.milestoneFirstLesson')}">
          ${uz('done.milestoneFirstLesson')}
        </div>
      `;
    }
  }

  tileContainer.appendChild(title);
  tileContainer.appendChild(scoreSection);
  if (milestoneEl) tileContainer.appendChild(milestoneEl);
  tileContainer.appendChild(practiceSection);
  tileContainer.appendChild(msg);

  // ══════════════════════════════════════════════════════════════
  // Phase 2.4: MISTAKE LOG — spaced-repetition-lite error review
  // ══════════════════════════════════════════════════════════════
  const sessionMistakes = getMistakes();
  const mistakeSection = document.createElement('div');
  mistakeSection.className = "dt-mistake-section tile-section";

  const mistakeHeader = document.createElement('div');
  mistakeHeader.className = "dt-section-header";
  mistakeHeader.classList.add('dt-mistake-header-color');
  mistakeHeader.textContent = '📊 ' + uz('done.whatYouLearned');
  mistakeSection.appendChild(mistakeHeader);

  // Get lesson vocab for the "learned" list
  const unitIdForVocab = getCurrentUnitId();
  const vocabKeyForLog = `vocab_cards_${unitIdForVocab?.toLowerCase()}_4act`;
  const vocabDataForLog = window[vocabKeyForLog];
  const allCards = vocabDataForLog?.cards || [];

  // Build set of mistaken vocab IDs
  const mistakenIds = new Set(sessionMistakes.map(m => m.vocabId).filter(Boolean));

  if (allCards.length > 0) {
    const listEl = document.createElement('div');
    listEl.className = 'dt-mistake-list';

    // Show each vocab item: ✅ if no mistake, ⚠️ if mistake occurred
    allCards.slice(0, 12).forEach(card => {
      const hasMistake = mistakenIds.has(card.id) || mistakenIds.has(card.en);
      const row = document.createElement('div');
      row.className = "dt-mistake-row";
      row.classList.add(hasMistake ? 'dt-mistake-bg-error' : 'dt-mistake-bg-success');

      const icon = hasMistake ? '⚠️' : '✅';
      const mistakeCount = sessionMistakes.filter(m => m.vocabId === card.id || m.vocabId === card.en).length;
      const mistakeSuffix = hasMistake ? ` — ${mistakeCount > 1 ? uz('done.mistakeCountPlural', { count: mistakeCount }) : uz('done.mistakeCountSingular', { count: mistakeCount })}` : '';

      row.innerHTML = `
        <span>${icon}</span>
        <span class="dt-mistake-en-word">"${card.en || ''}"</span>
        <span class="dt-mistake-uz-word">${card.uz || ''}${mistakeSuffix}</span>
      `;

      // Retry button for mistake items
      if (hasMistake) {
        const retryBtn = document.createElement('button');
        retryBtn.textContent = '🔄';
        retryBtn.title = uz('done.retryWordTitle');
        retryBtn.className = "dt-retry-btn-small";
        retryBtn.onclick = () => {
          // Quick inline retry: show the correct answer and a mini-quiz
          const retryOverlay = document.createElement('div');
          retryOverlay.className = 'dt-retry-overlay';
          const mistakes = sessionMistakes.filter(m => m.vocabId === card.id || m.vocabId === card.en);
          const lastMistake = mistakes[mistakes.length - 1];
          retryOverlay.innerHTML = `
            <div class="dt-retry-labels">
              <strong>${uz('done.yourAnswer')}</strong> ${lastMistake?.userAnswer || '—'}<br/>
              <strong>${uz('done.correctLabel')}</strong> ${lastMistake?.correctAnswer || card.uz || '—'}
            </div>
          `;
          // Mini re-test: type the correct answer
          const input = document.createElement('input');
          input.type = 'text';
          input.placeholder = uz('done.typeCorrectAnswer');
          input.className = 'dt-retry-input';
          const checkBtn = document.createElement('button');
          checkBtn.textContent = uz('done.checkBtn');
          checkBtn.className = 'dt-retry-check';
          checkBtn.onclick = () => {
            const expected = (lastMistake?.correctAnswer || card.uz || '').trim().toLowerCase();
            const given = input.value.trim().toLowerCase();
            if (given === expected || fuzzyMatch(given, expected)) {
              retryOverlay.innerHTML = `<div class="dt-retry-success-msg">✅ ${uz('done.retryCorrect')}</div>`;
              row.className = row.className.replace('dt-mistake-bg-error', 'dt-mistake-bg-success');
              row.querySelector('span').textContent = '✅';
            } else {
              retryOverlay.innerHTML = `<div class="dt-retry-error-msg">❌ ${uz('done.retryIncorrect')} <strong>${lastMistake?.correctAnswer || card.uz}</strong></div>`;
            }
          };
          retryOverlay.appendChild(input);
          retryOverlay.appendChild(checkBtn);
          row.appendChild(retryOverlay);
          retryBtn.disabled = true;
          retryBtn.classList.add('dt-btn-disabled');
        };
        row.appendChild(retryBtn);
      }
      listEl.appendChild(row);
    });
    mistakeSection.appendChild(listEl);
  } else if (sessionMistakes.length > 0) {
    // No vocab cards but have mistake records — show raw mistakes
    sessionMistakes.forEach(m => {
      const row = document.createElement('div');
      row.className = 'dt-raw-mistake-row';
      row.textContent = `⚠️ ${m.question || m.vocabId || uz('done.unknownItem')}: ${uz('done.yourAnswer')} "${m.userAnswer}" → ${uz('done.correctLabel')} "${m.correctAnswer}"`;
      mistakeSection.appendChild(row);
    });
  } else {
    const noMistakes = document.createElement('div');
    noMistakes.className = 'dt-no-mistakes-msg';
    noMistakes.textContent = '🌟 ' + uz('mistake.noMistakes');
    noMistakes.classList.add('tl-uz');
    noMistakes.dataset.translation = '🌟 ' + en('mistake.noMistakes');
    mistakeSection.appendChild(noMistakes);
  }

  tileContainer.appendChild(mistakeSection);

  // ══════════════════════════════════════════════════════════════
  // Phase 2.4: QUICK REVIEW — single production task, GATED
  // Student must prove retention before Next Lesson unlocks
  // ══════════════════════════════════════════════════════════════
  let reviewCompleted = false;
  const reviewSection = document.createElement('div');
  reviewSection.className = "dt-review-section tile-section";

  const reviewHeader = document.createElement('div');
  reviewHeader.className = "dt-section-header";
  reviewHeader.classList.add('dt-review-header-color');
  reviewHeader.textContent = '🧠 ' + uz('done.quickReview');
  reviewSection.appendChild(reviewHeader);

  // Pick a production target from lesson turns or vocab cards
  const reviewItem = _pickReviewItem(lesson, allCards, sessionMistakes);

  if (reviewItem) {
    addMaxScore(10); // Register max possible for this review

    const promptEl = document.createElement('div');
    promptEl.className = 'dt-review-prompt';
    promptEl.innerHTML = `<strong>${reviewItem.prompt}</strong>`;
    reviewSection.appendChild(promptEl);

    // Two tabs: Type or Arrange
    const tabBar = document.createElement('div');
    tabBar.className = 'dt-tab-bar';
    const tabType = document.createElement('button');
    tabType.textContent = '✏️ ' + uz('dialogue.tabType');
    tabType.classList.add('tl-uz', 'dt-tab-btn', 'dt-tab-active');
    tabType.dataset.translation = '✏️ ' + en('dialogue.tabType');
    const tabArrange = document.createElement('button');
    tabArrange.textContent = '🧩 ' + uz('dialogue.tabArrange');
    tabArrange.classList.add('tl-uz', 'dt-tab-btn');
    tabArrange.dataset.translation = '🧩 ' + en('dialogue.tabArrange');
    tabBar.appendChild(tabType);
    tabBar.appendChild(tabArrange);
    reviewSection.appendChild(tabBar);

    // Type panel
    const typePanel = document.createElement('div');
    typePanel.id = 'review-type-panel';
    const typeInput = document.createElement('input');
    typeInput.type = 'text';
    typeInput.placeholder = uz('done.reviewTypePlaceholder');
    typeInput.className = 'dt-type-input';
    typeInput.autocomplete = 'off';
    typePanel.appendChild(typeInput);

    const typeCheckBtn = document.createElement('button');
    typeCheckBtn.textContent = uz('done.checkBtn');
    typeCheckBtn.className = 'dt-type-check-btn';
    typePanel.appendChild(typeCheckBtn);
    reviewSection.appendChild(typePanel);

    // Arrange panel (hidden by default)
    const arrangePanel = document.createElement('div');
    arrangePanel.id = 'review-arrange-panel';
    arrangePanel.classList.add('db-hidden');

    const words = reviewItem.answer.split(/\s+/).filter(Boolean);
    const shuffledWords = [...words].sort(() => Math.random() - 0.5);
    // Ensure shuffled order differs from correct order
    if (shuffledWords.join(' ') === words.join(' ') && words.length > 1) {
      const tmp = shuffledWords[0];
      shuffledWords[0] = shuffledWords[shuffledWords.length - 1];
      shuffledWords[shuffledWords.length - 1] = tmp;
    }

    const chipBank = document.createElement('div');
    chipBank.className = 'dt-chip-bank';

    const answerZone = document.createElement('div');
    answerZone.className = 'dt-answer-zone';
    answerZone.dataset.placeholder = uz('done.arrangePlaceholder');

    shuffledWords.forEach(w => {
      const chip = document.createElement('span');
      chip.textContent = w;
      chip.className = 'review-chip dt-draggable-chip dt-chip-unselected';
      chip.onclick = () => {
        if (chip.parentElement === chipBank) {
          answerZone.appendChild(chip);
          chip.classList.replace('dt-chip-unselected', 'dt-chip-selected');
        } else {
          chipBank.appendChild(chip);
          chip.classList.replace('dt-chip-selected', 'dt-chip-unselected');
        }
      };
      chipBank.appendChild(chip);
    });

    arrangePanel.appendChild(answerZone);
    arrangePanel.appendChild(chipBank);

    const arrangeCheckBtn = document.createElement('button');
    arrangeCheckBtn.textContent = uz('done.checkBtn');
    arrangeCheckBtn.className = 'dt-type-check-btn';
    arrangePanel.appendChild(arrangeCheckBtn);
    reviewSection.appendChild(arrangePanel);

    // Feedback area
    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'dt-review-feedback';
    feedbackEl.classList.add('db-hidden');
    reviewSection.appendChild(feedbackEl);

    // Tab switching
    tabType.onclick = () => {
      tabType.classList.add('dt-tab-active');
      tabArrange.classList.remove('dt-tab-active');
      typePanel.classList.remove('db-hidden');
      arrangePanel.classList.add('db-hidden');
    };
    tabArrange.onclick = () => {
      tabArrange.classList.add('dt-tab-active');
      tabType.classList.remove('dt-tab-active');
      arrangePanel.classList.remove('db-hidden');
      typePanel.classList.add('db-hidden');
    };

    // Mark review as passed + unlock Next Lesson
    function completeReview(pts) {
      if (reviewCompleted) return;
      reviewCompleted = true;
      awardPoints(pts, 'Quick Review correct', 'done');
      feedbackEl.classList.remove('db-hidden');
      feedbackEl.className = 'dt-review-feedback dt-review-feedback-correct';
      feedbackEl.textContent = '✅ ' + uz('done.reviewPassed');
      reviewHeader.textContent = '🧠 ✅ ' + uz('done.quickReviewDone');
      // Unlock Next Lesson button
      const nextBtn = tileContainer.querySelector('.next-lesson-btn');
      if (nextBtn) {
        nextBtn.classList.remove('dt-btn-disabled');
        if (nextBtn instanceof HTMLButtonElement) nextBtn.disabled = false;
      }
      const nextUnitBtn = tileContainer.querySelector('.next-unit-btn');
      if (nextUnitBtn) {
        nextUnitBtn.classList.remove('dt-btn-disabled');
        if (nextUnitBtn instanceof HTMLButtonElement) nextUnitBtn.disabled = false;
      }
    }

    function showWrongFeedback() {
      feedbackEl.classList.remove('db-hidden');
      feedbackEl.className = 'dt-review-feedback dt-review-feedback-wrong';
      feedbackEl.textContent = '❌ ' + uz('done.reviewTryAgain');
      setTimeout(() => { feedbackEl.classList.add('db-hidden'); }, 2500);
    }

    // Type check handler
    let typeAttempts = 0;
    typeCheckBtn.onclick = () => {
      const given = typeInput.value.trim();
      if (!given) return;
      typeAttempts++;
      if (fuzzyMatch(given, reviewItem.answer)) {
        completeReview(10);
        typeInput.disabled = true;
        typeCheckBtn.disabled = true;
        typeInput.classList.add('dt-input-correct');
      } else if (typeAttempts >= 3) {
        // After 3 failed attempts, show answer and let them through
        feedbackEl.classList.remove('db-hidden');
        feedbackEl.className = 'dt-review-feedback dt-review-feedback-hint';
        feedbackEl.textContent = '💡 ' + uz('done.reviewShowAnswer') + reviewItem.answer;
        completeReview(3); // partial credit
      } else {
        showWrongFeedback();
      }
    };
    // Enter key support
    typeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') typeCheckBtn.click();
    });

    // Arrange check handler
    let arrangeAttempts = 0;
    arrangeCheckBtn.onclick = () => {
      const chips = answerZone.querySelectorAll('.review-chip');
      if (chips.length === 0) return;
      const assembled = Array.from(chips).map(c => c.textContent).join(' ');
      arrangeAttempts++;
      if (fuzzyMatch(assembled, reviewItem.answer)) {
        completeReview(10);
        arrangeCheckBtn.disabled = true;
        chips.forEach(c => { c.classList.add('dt-btn-disabled', 'dt-chip-correct'); });
      } else if (arrangeAttempts >= 3) {
        feedbackEl.classList.remove('db-hidden');
        feedbackEl.className = 'dt-review-feedback dt-review-feedback-hint';
        feedbackEl.textContent = '💡 ' + uz('done.reviewShowAnswer') + reviewItem.answer;
        completeReview(3);
      } else {
        showWrongFeedback();
        // Return chips to bank
        chips.forEach(c => {
          chipBank.appendChild(c);
          c.className = 'review-chip dt-draggable-chip dt-chip-unselected';
        });
      }
    };
  } else {
    // No review item available, auto-complete
    reviewCompleted = true;
    const noReview = document.createElement('div');
    noReview.className = 'dt-no-review-msg';
    noReview.textContent = '✅ ' + uz('done.reviewAutoPass');
    reviewSection.appendChild(noReview);
  }

  tileContainer.appendChild(reviewSection);

  // Phase 5.6: Occasional Bonus Question (~33% chance, only if score >= 40%)
  if (percentage >= 40 && Math.random() < 0.33) {
    const bonusEl = renderBonusChallenge(lesson, tileContainer);
    if (bonusEl) tileContainer.appendChild(bonusEl);
  }

  // ══════════════════════════════════════════════════════════════
  // Phase 6.4: MINIMUM 60% PASS THRESHOLD + FORCED REMEDIATION
  // Below 60% → student cannot advance. Must retry mistakes or restart.
  // Teacher mode (DEV_BYPASS_GATES) bypasses this check entirely.
  // ══════════════════════════════════════════════════════════════
  const PASS_THRESHOLD = 60;
  const isTeacher = isTeacherMode();
  const passedThreshold = isTeacher || percentage >= PASS_THRESHOLD;

  if (!passedThreshold) {
    // ── Remediation Flow ──
    const remSection = document.createElement('div');
    remSection.className = "dt-remediation-section tile-section";

    const remIcon = document.createElement('div');
    remIcon.className = 'dt-rem-icon';
    remIcon.textContent = '📝';
    remSection.appendChild(remIcon);

    const remTitle = document.createElement('div');
    remTitle.className = "dt-section-header";
    remTitle.classList.add('dt-rem-title-color');
    remTitle.textContent = uz('done.needsMorePractice', { pct: percentage });
    remSection.appendChild(remTitle);

    const remDesc = document.createElement('div');
    remDesc.className = 'dt-rem-desc';
    remDesc.textContent = uz('done.remediationDesc', { threshold: PASS_THRESHOLD });
    remSection.appendChild(remDesc);

    // Progress towards 60% bar
    const barOuter = document.createElement('div');
    barOuter.className = 'dt-rem-bar-outer';
    const barFill = document.createElement('div');
    barFill.className = `dt-rem-bar-fill ${percentage >= PASS_THRESHOLD ? 'dt-rem-bar-pass' : 'dt-rem-bar-fail'}`;
    barFill.style.width = `${Math.min(percentage, 100)}%`;
    barOuter.appendChild(barFill);
    const barLabel = document.createElement('div');
    barLabel.className = 'dt-rem-bar-label';
    barLabel.textContent = `${PASS_THRESHOLD}%`;
    barOuter.appendChild(barLabel);
    // Mark 60% line
    const thresholdLine = document.createElement('div');
    thresholdLine.className = 'dt-rem-threshold-line';
    thresholdLine.style.left = `${PASS_THRESHOLD}%`;
    barOuter.appendChild(thresholdLine);
    remSection.appendChild(barOuter);

    // Retry Mistakes button (if there are mistakes to retry)
    if (sessionMistakes.length > 0) {
      const retryBtn = document.createElement('button');
      retryBtn.className = "dt-restart-btn dt-retry-mistakes-btn";
      retryBtn.textContent = '🔄 ' + uz('done.retryMistakes', { count: sessionMistakes.length });
      retryBtn.onclick = () => {
        _renderRetryFlow(remSection, sessionMistakes, tileContainer, PASS_THRESHOLD, sessionScore, sessionMaxScore, lesson, reviewCompleted);
      };
      remSection.appendChild(retryBtn);
    }

    // Restart Lesson button
    const restartBtn = document.createElement('button');
    restartBtn.className = "dt-restart-btn";
    restartBtn.textContent = '🔁 ' + uz('done.restartLesson');
    restartBtn.onclick = () => {
      setLastMasterPassed(false);
      resetIntegrationState();
      resetSessionScore();
      transitionToTile(STATES.INTRO);
    };
    remSection.appendChild(restartBtn);

    tileContainer.appendChild(remSection);

    // NO navigation buttons when below threshold — skip to restart button at bottom
    // The restart button below is still shown as a fallback
  } else {
    // ── Navigation Buttons (only when passed) ──
    _renderNavigationButtons(tileContainer, lesson, CURRENT_UNIT_ID, reviewCompleted, completedLessons, completedUnits, availableUnits, currentLessonId);
  }

  // ── Lesson Restart Button (always available) ──
  const btnRestart = createButton(uz('done.restartLesson'), () => {
    setLastMasterPassed(false);
    resetIntegrationState();
    resetSessionScore();
    transitionToTile(STATES.INTRO);
  });
  btnRestart.classList.add('tl-uz', 'dt-restart-secondary');
  btnRestart.dataset.translation = en('done.restartLesson');
  tileContainer.appendChild(btnRestart);
}

// _fuzzyMatch removed — now imported from src/utils/fuzzy.js as fuzzyMatch

/**
 * Phase 2.4: Pick a review item for the Quick Review micro-exercise.
 * Priority: mistake items > grammar focus turns > random lesson turn.
 * Returns { prompt, answer } or null.
 */
function _pickReviewItem(lesson, vocabCards, mistakes) {
  try {
    // Priority 1: Re-test a mistake item
    if (mistakes.length > 0) {
      const m = mistakes[Math.floor(Math.random() * mistakes.length)];
      if (m.correctAnswer && m.question) {
        return {
          prompt: uz('done.reviewPromptMistake') + `<br/><span class="dt-review-prompt-context">${m.question}</span>`,
          answer: m.correctAnswer
        };
      }
    }

    // Priority 2: Pick from lesson dialogue turns (grammar focus)
    const curriculum = getActiveCurriculum();
    const lessonId = getCurrentLessonId();
    const lessonData = curriculum?.lessons?.[lessonId];
    if (lessonData?.dialogue?.turns) {
      const turns = lessonData.dialogue.turns.filter(t => t.text && t.text.length > 3);
      if (turns.length > 0) {
        // Prefer turns with grammar_focus or target words
        const focusTurns = turns.filter(t => (t.grammar_focus && t.grammar_focus.length > 0) || (t.target && t.target.length > 0));
        const pool = focusTurns.length > 0 ? focusTurns : turns;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const textEn = pick.text_en || pick.text;
        return {
          prompt: uz('done.reviewPromptReproduce') + `<br/><span class="dt-review-prompt-highlight">${textEn}</span>`,
          answer: pick.text
        };
      }
    }

    // Priority 3: Pick from vocab cards
    if (vocabCards && vocabCards.length > 0) {
      const card = vocabCards[Math.floor(Math.random() * vocabCards.length)];
      if (card.uz && card.en) {
        return {
          prompt: uz('done.reviewPromptTranslate') + `<br/><span class="dt-review-prompt-highlight">${card.en}</span>`,
          answer: card.uz
        };
      }
    }

    return null;
  } catch (e) {
    console.warn('_pickReviewItem error:', e);
    return null;
  }
}

/**
 * Phase 5.6: Render an optional bonus challenge MCQ from lesson vocab.
 * Picks a random vocab card and creates a "What does X mean?" MCQ.
 * @param {Object} lesson - Lesson data
 * @param {HTMLElement} container - Tile container (for awardPoints access)
 * @returns {HTMLElement|null}
 */
function renderBonusChallenge(lesson) {
  try {
    // Get vocab cards from the current unit data
    const unitId = getCurrentUnitId();
    const vocabKey = `vocab_cards_${unitId?.toLowerCase()}_4act`;
    const vocabData = window[vocabKey];
    if (!vocabData?.cards || vocabData.cards.length < 4) return null;

    const cards = vocabData.cards.filter(c => c.en && c.uz);
    if (cards.length < 4) return null;

    // Pick a random target card
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    const target = shuffled[0];
    const distractors = shuffled.slice(1, 4).map(c => c.uz);

    // Build options: correct + 3 distractors, shuffled
    const options = [target.uz, ...distractors].sort(() => Math.random() - 0.5);

    const section = document.createElement('div');
    section.className = "dt-bonus-section tile-section";

    const header = document.createElement('div');
    header.className = "dt-section-header";
    header.classList.add('dt-bonus-header-color');
    header.textContent = '🎁 ' + uz('done.bonusChallenge');
    section.appendChild(header);

    const prompt = document.createElement('div');
    prompt.className = 'dt-bonus-prompt';
    prompt.textContent = uz('done.bonusPrompt').replace('{word}', target.en);
    section.appendChild(prompt);

    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'dt-bonus-options';

    let answered = false;
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'dt-bonus-opt-btn';
      btn.textContent = opt;
      btn.onclick = () => {
        if (answered) return;
        answered = true;
        const isCorrect = opt === target.uz;
        optionsContainer.querySelectorAll('button').forEach(b => {
          b.classList.add('dt-btn-disabled');
          if (b.textContent === target.uz) {
            b.classList.add('ac-input-success');
          }
        });
        if (isCorrect) {
          btn.classList.add('dt-bonus-correct', 'answer-correct');
          playCorrectSound();
          // Award bonus points
          awardPoints(5, 'Bonus Challenge correct', 'bonus');
          header.textContent = '🎁 ' + randomPraise('excellent');
        } else {
          btn.classList.add('dt-bonus-incorrect', 'answer-incorrect');
          playWrongSound();
          header.textContent = '🎁 ' + uz('done.bonusWrong');
        }
      };
      optionsContainer.appendChild(btn);
    });

    section.appendChild(optionsContainer);

    // Skip button
    const skipBtn = document.createElement('button');
    skipBtn.className = 'dt-bonus-skip-btn';
    skipBtn.textContent = uz('done.bonusSkip');
    skipBtn.onclick = () => section.remove();
    section.appendChild(skipBtn);

    return section;
  } catch (e) {
    console.warn('Bonus challenge error:', e);
    return null;
  }
}

/**
 * Phase 6.4: Extracted navigation button rendering
 * Shows Next Lesson / Next Unit buttons, gated behind Quick Review completion.
 */
function _renderNavigationButtons(tileContainer, lesson, CURRENT_UNIT_ID, reviewCompleted, completedLessons, completedUnits, availableUnits, currentLessonId) {
  const lessonIds = getUnitLessonIds(CURRENT_UNIT_ID);
  const idx = lessonIds.indexOf(lesson.lesson_id || currentLessonId);

  if (idx >= 0 && idx < lessonIds.length - 1) {
    const nextId = lessonIds[idx + 1];
    const btnNextLesson = createButton(
      uz('done.nextLessonBtn').replace('{name}', getFriendlyLessonName(nextId)),
      () => {
        if (!reviewCompleted) return;
        setCurrentLesson(nextId);
        setLastMasterPassed(false);
        resetIntegrationState();
        buildLessonSelectorUI();
        transitionToTile(STATES.INTRO);
      }
    );
    btnNextLesson.classList.add('next-lesson-btn');
    if (!reviewCompleted) {
      btnNextLesson.disabled = true;
      btnNextLesson.classList.add('dt-btn-disabled');
      btnNextLesson.title = uz('done.completeReviewFirst');
    }
    tileContainer.appendChild(btnNextLesson);
  } else if (idx === lessonIds.length - 1) {
    const allLessonsComplete = lessonIds.every(id => completedLessons.has(id));
    if (allLessonsComplete) {
      completedUnits.add(CURRENT_UNIT_ID);

      const unitCompleteMsg = document.createElement('div');
      unitCompleteMsg.className = 'tile-section dt-unit-complete-msg';
      unitCompleteMsg.textContent = uz('done.unitCompleteMsg').replace('{unit}', getUnitDisplayName(CURRENT_UNIT_ID));
      tileContainer.appendChild(unitCompleteMsg);

      const currentUnitIdx = availableUnits.indexOf(CURRENT_UNIT_ID);
      if (currentUnitIdx >= 0 && currentUnitIdx < availableUnits.length - 1) {
        const nextUnitId = availableUnits[currentUnitIdx + 1];
        const btnNextUnit = createButton(
          uz('done.nextUnitBtn').replace('{name}', getUnitDisplayName(nextUnitId)),
          async () => {
            if (!reviewCompleted) return;
            await setActiveUnit(nextUnitId);
            buildLessonSelectorUI();
            const curriculum = getActiveCurriculum();
            const firstLessonId = curriculum?.lessons ? Object.keys(curriculum.lessons)[0] : null;
            if (firstLessonId) setCurrentLesson(firstLessonId);
            transitionToTile(STATES.INTRO);
          }
        );
        btnNextUnit.classList.add('next-unit-btn');
        if (!reviewCompleted) {
          btnNextUnit.disabled = true;
          btnNextUnit.classList.add('dt-btn-disabled');
          btnNextUnit.title = uz('done.completeReviewFirst');
        }
        tileContainer.appendChild(btnNextUnit);
      }
    }
  }
}

/**
 * Phase 6.4: Retry flow — re-presents only failed exercises as MCQs.
 * Each correct answer adds points. When total pushes above threshold → unlock Next Lesson.
 */
function _renderRetryFlow(remSection, mistakes, tileContainer, threshold, currentScore, maxScore, lesson, reviewCompleted) {
  // Clear the remediation section and show retry exercises
  remSection.innerHTML = '';
  remSection.classList.add('dt-retry-flow-active');

  const retryHeader = document.createElement('div');
  retryHeader.className = 'dt-retry-flow-header';
  retryHeader.textContent = '🔄 ' + uz('done.retryHeader', { count: mistakes.length });
  remSection.appendChild(retryHeader);

  let retryScore = 0;
  let retryIndex = 0;
  const POINTS_PER_RETRY = 5;
  const retryArea = document.createElement('div');
  remSection.appendChild(retryArea);

  // Progress indicator
  const progressEl = document.createElement('div');
  progressEl.className = 'dt-retry-flow-progress';
  remSection.insertBefore(progressEl, retryArea);

  function updateProgress() {
    const totalPct = maxScore > 0 ? Math.round(((currentScore + retryScore) / maxScore) * 100) : 0;
    progressEl.textContent = uz('done.retryProgress', { current: currentScore + retryScore, max: maxScore, pct: totalPct, threshold });
    progressEl.className = `dt-retry-flow-progress ${totalPct >= threshold ? 'dt-retry-progress-pass' : 'dt-retry-progress-fail'}`;
  }

  function showNextRetry() {
    retryArea.innerHTML = '';
    updateProgress();

    const totalPct = maxScore > 0 ? Math.round(((currentScore + retryScore) / maxScore) * 100) : 0;

    if (totalPct >= threshold) {
      // Passed! Award points and unlock navigation
      awardPoints(retryScore, 'Retry mistakes bonus', 'done');
      retryArea.innerHTML = `<div class="dt-retry-passed-msg">
        ✅ ${uz('done.retryPassed', { pct: totalPct })}
      </div>`;
      // Render nav buttons inside remediation section
      const CURRENT_UNIT_ID = getCurrentUnitId();
      const completedLessons = getCompletedLessons();
      const completedUnits = getCompletedUnits();
      const availableUnits = getAvailableUnits();
      const currentLessonId = getCurrentLessonId();
      _renderNavigationButtons(tileContainer, lesson, CURRENT_UNIT_ID, reviewCompleted, completedLessons, completedUnits, availableUnits, currentLessonId);
      return;
    }

    if (retryIndex >= mistakes.length) {
      // Exhausted all mistakes but still below threshold
      retryArea.innerHTML = `<div class="dt-retry-exhausted-msg">
        ${uz('done.retryExhausted', { pct: totalPct })}
      </div>`;
      const restartBtn = document.createElement('button');
      restartBtn.className = 'dt-restart-btn dt-restart-secondary';
      restartBtn.textContent = '🔁 ' + uz('done.restartLesson');
      restartBtn.onclick = () => {
        setLastMasterPassed(false);
        resetIntegrationState();
        resetSessionScore();
        transitionToTile(STATES.INTRO);
      };
      retryArea.appendChild(restartBtn);
      return;
    }

    const mistake = mistakes[retryIndex];
    retryIndex++;

    // Build an MCQ for this mistake
    const card = document.createElement('div');
    card.className = 'dt-retry-flow-card';

    const qNum = document.createElement('div');
    qNum.className = 'dt-retry-flow-qnum';
    qNum.textContent = `${retryIndex} / ${mistakes.length}`;
    card.appendChild(qNum);

    const questionEl = document.createElement('div');
    questionEl.className = 'dt-retry-flow-question';
    questionEl.textContent = mistake.question || uz('done.retryQuestionFallback').replace('{item}', mistake.vocabId || uz('done.thisItem'));
    card.appendChild(questionEl);

    // Options: correct answer + user's wrong answer + one more distractor
    const correct = mistake.correctAnswer || '';
    const wrong = mistake.userAnswer || '';
    const distractors = [wrong];
    // Generate a third option by tweaking the correct answer
    if (correct.length > 2) {
      const words = correct.split(/\s+/);
      if (words.length > 1) {
        distractors.push(words.slice(1).join(' ') + ' ' + words[0]);
      } else {
        distractors.push(correct.slice(1) + correct[0]);
      }
    }
    // Deduplicate and remove correct answer from distractors
    const uniqueDistractors = [...new Set(distractors)].filter(d => d && d !== correct).slice(0, 2);
    const options = [correct, ...uniqueDistractors].filter(Boolean);
    const shuffled = [...options].sort(() => Math.random() - 0.5);

    let answered = false;
    shuffled.forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.className = 'dt-retry-flow-opt';
      btn.onclick = () => {
        if (answered) return;
        answered = true;
        card.querySelectorAll('button').forEach(b => {
          if (b instanceof HTMLButtonElement) b.disabled = true;
          b.classList.add('dt-btn-disabled');
          if (b.textContent === correct) {
            b.classList.add('ac-input-success');
          }
        });
        if (opt === correct) {
          btn.classList.add('dt-retry-flow-opt-correct');
          btn.textContent = '✅ ' + opt;
          retryScore += POINTS_PER_RETRY;
          playCorrectSound();
        } else {
          btn.classList.add('dt-retry-flow-opt-wrong');
          btn.textContent = '❌ ' + opt;
          playWrongSound();
        }
        setTimeout(showNextRetry, 1200);
      };
      card.appendChild(btn);
    });

    retryArea.appendChild(card);
  }

  showNextRetry();
}

// Backward compatibility
window.renderDoneTile = renderDoneTile;
