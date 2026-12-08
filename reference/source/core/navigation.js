/**
 * Navigation Module
 * =================
 * Handles application navigation, state transitions, and tile rendering.
 * State is delegated to AppState (single source of truth).
 * Tile dispatch uses the tile registry (no more window.* dispatch).
 * 
 * @module src/core/navigation
 * @version 3.0.0 (State Unification + Tile Registry)
 */

import { STATES } from '../utils/constants.js';
import { uz, en } from './i18n.js';
import { getCurrentLesson, getUnitDisplayName, getCurrentUnitId, getMissingKeys, mergeMissingKeys } from './curriculum-loader.js';
import { mountTile, unmountActive, hasTile } from '../tiles/tile-registry.js';
import { showActivityContextCard } from '../components/activity-context-card.js';
import { showMissionBriefing } from '../components/mission-briefing.js';
import { initUIRedesign } from '../features/ui-redesign.js';
import {
  AppState,
  setTile as appSetTile,
  setLesson as appSetLesson,
  setUnit as appSetUnit,
  resetIntegrationState as appResetIntegrationState,
  completeLesson as appCompleteLesson,
  completeUnit as appCompleteUnit,
  awardPoints as appAwardPoints,
  addMaxScore as appAddMaxScore,
  resetSessionScore as appResetSessionScore,
  getGate,
  setGate,
  hydrateState,
  persistState,
  getStagesCompleted,
} from '../state/app-state.js';
import {
  awardPoints as scoreAwardPoints,
  addMaxScore as scoreAddMaxScore,
  resetSessionScore as scoreResetSessionScore,
  getSessionScore as scoreGetSessionScore,
  getMaxScore as scoreGetMaxScore,
  getTileScores as scoreGetTileScores,
} from '../features/scoring.js';

// ============================
// CONVENIENCE ACCESSORS (delegate to AppState)
// ============================

function getCurrentLessonIdInternal() { return AppState.navigation.lessonId; }
function getCurrentStateInternal() { return AppState.navigation.tile; }

// DOM refs (set during init — these are NOT state)
let tileContainer = null;
let lessonMetaEl = null;
let stateDebugEl = null;
let lessonSelectorEl = null;

// ============================
// INITIALIZATION
// ============================

export function initNavigation() {
  injectModernWrapper(); // Structural Injection MUST happen before DOM caching

  tileContainer = document.getElementById("tile-container");
  lessonMetaEl = document.getElementById("lesson-meta");
  stateDebugEl = document.getElementById("state-debug");
  lessonSelectorEl = document.getElementById("lesson-selector");

  // Hydrate state from storage (AppState is the single source of truth)
  hydrateState();

  // Wire up modern UI interactions now that wrapper exists
  initUIRedesign();

  console.log("✅ Navigation initialized (v3 — unified render pipeline)");
}

// ═══════════════════════════════════════════════════════════════════════════════
// UI WRAPPER ENGINE
// ═══════════════════════════════════════════════════════════════════════════════
function injectModernWrapper() {
  try {
    const app = document.getElementById('app');
    if (!app || app.querySelector('#redesign-wrapper')) return;

    const existingTopBar = document.querySelector('.top-bar');
    const existingTileContainer = document.getElementById('tile-container');
    const existingSelectors = document.querySelector('.selector-bar');
    const existingTeacherPanel = document.getElementById('teacher-panel') || document.querySelector('.teacher-control-panel');

    const newStructure = document.createElement('div');
    newStructure.id = 'redesign-wrapper';

    newStructure.innerHTML = `
      <aside class="sidebar">
        <button class="sidebar-toggle" type="button" aria-label="Toggle sidebar">☰</button>
        <div class="sidebar-header">
          <div class="app-logo">
            <img src="/mascots/kitobcha.png" class="sidebar-mascot" alt="Kitobcha" />
            <span>${uz('uiRedesign.learnEnglish')}</span>
          </div>
        </div>
        <nav class="sidebar-nav" id="sidebar-nav"></nav>
      </aside>
      
      <div class="workspace">
        <div class="top-bar-container"></div>
        <div class="workspace-inner">
          <div id="workspace-content"></div>
        </div>
      </div>
    `;

    const topBarContainer = newStructure.querySelector('.top-bar-container');
    const workspaceContent = newStructure.querySelector('#workspace-content');

    if (existingTopBar) topBarContainer.appendChild(existingTopBar);
    if (existingTeacherPanel) topBarContainer.insertBefore(existingTeacherPanel, topBarContainer.firstChild);
    if (existingTileContainer) workspaceContent.appendChild(existingTileContainer);
    
    if (existingSelectors instanceof HTMLElement) {
      existingSelectors.classList.add('db-hidden');
      workspaceContent.appendChild(existingSelectors);
    }

    app.innerHTML = '';
    app.appendChild(newStructure);

    const sidebar = newStructure.querySelector('.sidebar');
    const toggleBtn = newStructure.querySelector('.sidebar-toggle');
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => {
        const willCollapse = !sidebar.classList.contains('collapsed');
        sidebar.classList.toggle('collapsed');
        toggleBtn.textContent = willCollapse ? '▶' : '◀';
      });
      toggleBtn.textContent = sidebar.classList.contains('collapsed') ? '▶' : '◀';
    }
  } catch (err) {
    console.error('❌ injectModernWrapper failed:', err);
  }
}


// ============================
// STATE MANAGEMENT
// ============================

export function setState(newState) {
  appSetTile(newState);

  // Persist
  persistState();

  // Reset score on new lesson
  if (newState === STATES.INTRO) {
    appResetSessionScore();
  }

  render();

  // Update teacher panel if active
  if (AppState.modes.teacher && typeof window.updateTeacherPanelUI === 'function') {
    window.updateTeacherPanelUI();
  }
}

/**
 * Transition to a new tile with Activity Context Card
 * Shows a brief context overlay before the tile renders (student mode only)
 * For DIALOGUE tiles, also shows Mission Briefing gateway
 * @param {string} newState - Target tile state
 * @param {Object} [options] - Optional context for the card
 * @returns {Promise<void>}
 */
export async function transitionToTile(newState, options = {}) {
  // In teacher mode, skip the card and go directly
  // Also skip if transitioning to same state
  const currentState = getCurrentStateInternal();
  if (AppState.modes.teacher || newState === currentState) {
    setState(newState);
    return;
  }

  // Show activity context card, then set state
  try {
    await showActivityContextCard(newState, options);
  } catch (e) {
    console.error("⚠️ Context card failed to show:", e);
    // Proceed to state transition anyway
  }

  // For DIALOGUE transitions, show Mission Briefing gateway
  if (newState === STATES.DIALOGUE) {
    const lesson = getCurrentLesson();
    if (lesson) {
      await showMissionBriefing(lesson);
    }
  }

  setState(newState);
}

export function setCurrentLesson(lessonId) {
  // §2.1b — Gate lesson progression: check prerequisite completion
  // Teacher mode bypasses all gates (Design Principle 8)
  if (!window.DEV_BYPASS_GATES && !window.TEACHER_MODE) {
    const curriculum = typeof window.getActiveCurriculum === 'function' ? window.getActiveCurriculum() : null;
    if (curriculum?.lessons) {
      const ids = Object.keys(curriculum.lessons);
      const idx = ids.indexOf(lessonId);
      if (idx > 0) {
        const prevLessonId = ids[idx - 1];
        if (!AppState.progress.completedLessons.has(prevLessonId)) {
          console.warn(`[GATE] Lesson ${lessonId} blocked — prerequisite ${prevLessonId} not completed`);
          return; // Silently block — UI already shows locked state
        }
      }
    }
  }
  appSetLesson(lessonId);
  persistState();
}

export function getCurrentState() {
  return getCurrentStateInternal();
}

export function getCurrentLessonId() {
  return getCurrentLessonIdInternal();
}

// ============================
// MAIN RENDER DISPATCHER
// ============================

// Coalesce rapid render() calls to avoid 2–3 micro-refreshes when opening a page
let renderScheduled = false;
// Only run slide-in when state/lesson changed (avoids micro-refresh on every paint)
let lastRenderedKey = null;
function flushRender() {
  renderScheduled = false;
  doRender();
}

function doRender() {
  const currentState = getCurrentStateInternal();
  const currentLessonId = getCurrentLessonIdInternal();
  const lesson = getCurrentLesson(currentLessonId) || {};

  // ╔═══════════════════════════════════════════════════════════════╗
  // ║  DIAGNOSTIC: doRender() dispatch trace (dev-only)            ║
  // ╚═══════════════════════════════════════════════════════════════╝
  if (window.__DEV_AUDIT__) {
    console.group('%c[DIAG] doRender() DISPATCH', 'background:#222;color:#0ff;font-weight:bold;padding:2px 8px;');
    console.log('currentState:', JSON.stringify(currentState));
    console.log('currentLessonId:', currentLessonId);
    console.log('lesson keys:', Object.keys(lesson));
    console.log('lesson.lesson_id:', lesson.lesson_id);
    console.log('lesson.lesson_dialogue?', !!lesson.lesson_dialogue);
    if (lesson.lesson_dialogue) {
      console.log('  dialogues count:', lesson.lesson_dialogue.dialogues?.length);
      console.log('  title_en:', lesson.lesson_dialogue.title_en);
      lesson.lesson_dialogue.dialogues?.forEach((d, i) => {
        console.log(`  dialogue[${i}]: id=${d.id}, turns=${d.turns?.length}, context=${d.context_en}`);
      });
    }
    console.log('lesson.version:', lesson.version);
    console.log('lesson.source_dialogue:', lesson.source_dialogue);
    console.log('lesson.is_integration_lesson:', lesson.is_integration_lesson);
    console.log('STATES.DIALOGUE =', typeof STATES !== 'undefined' ? STATES.DIALOGUE : 'STATES not in scope');
    console.log('hasTile("dialogue"):', typeof hasTile === 'function' ? hasTile('dialogue') : 'hasTile not available');
    console.log('hasTile(currentState):', typeof hasTile === 'function' ? hasTile(currentState) : 'N/A');
    console.groupEnd();
  }

  // Integration lesson check
  if (lesson.is_integration_lesson && lesson.integration_content) {
    renderIntegrationLesson(lesson);
    return;
  }

  // Update lesson meta
  if (lessonMetaEl) {
    const unitName = getUnitDisplayName(getCurrentUnitId());
    const lessonMatch = (lesson.lesson_id || currentLessonId || "").match(/_L(\d+)$/);
    const lessonNumber = lessonMatch ? parseInt(lessonMatch[1]) : "?";
    lessonMetaEl.textContent = uz('nav.breadcrumb', { unit: unitName, lesson: lessonNumber });
  }

  // Only run slide-in when state or lesson actually changed (avoids micro-refresh on every paint)
  const currentKey = `${currentState}-${currentLessonId}`;
  const shouldAnimate = lastRenderedKey !== null && lastRenderedKey !== currentKey;
  lastRenderedKey = currentKey;
  if (tileContainer && shouldAnimate) {
    tileContainer.classList.remove('slide-in');
    void tileContainer.offsetWidth;
    tileContainer.classList.add('slide-in');
  }

  // Set data-unit attribute on container for unit-themed CSS
  if (tileContainer) {
    const unitId = AppState.navigation.unitId || 'U01';
    tileContainer.setAttribute('data-unit', unitId.toLowerCase());
  }

  // Unsubscribe from Sandwich when leaving VOCAB (e.g. "Next: Dialogue practice")
  if (currentState !== STATES.VOCAB && typeof window._sandwichUnsubscribe === 'function') {
    window._sandwichUnsubscribe();
    window._sandwichUnsubscribe = null;
  }

  // ============================
  // TILE DISPATCH (via tile registry — no more window.* dispatch)
  // ============================
  let dispatched = false;

  if (currentState === STATES.VOCAB) {
    if (typeof window._sandwichUnsubscribe === 'function') {
      window._sandwichUnsubscribe();
      window._sandwichUnsubscribe = null;
    }
    // Always use unified vocab tile (dialogue-first + card grid)
    // Sandwich logic merged into renderVocabTile — no more version gate
    dispatched = mountTile('vocab', lesson);
  } else if (hasTile(currentState)) {
    // Generic dispatch: state ID matches a registered tile
    dispatched = mountTile(currentState, lesson);
  }

  if (!dispatched) {
    clearTileContainer();
    if (tileContainer) {
      tileContainer.textContent = en('nav.unknownState').replace('{state}', currentState);
    }
  }

  updateDebug(lesson);
}

/**
 * Public render entry: coalesces rapid calls to avoid micro-refreshes.
 */
export function render() {
  if (renderScheduled) return;
  renderScheduled = true;
  requestAnimationFrame(flushRender);
}

// ============================
// INTEGRATION LESSON
// ============================

function renderIntegrationLesson(lesson) {
  const content = lesson.integration_content;
  const intState = AppState.navigation.integrationState;

  switch (intState) {
    case null:
    case 'dialogue':
      if (content.dialogue) {
        mountTile('integration_dialogue', content.dialogue, lesson);
      }
      break;
    case 'dialogue_uz':
      if (content.dialogue) {
        mountTile('integration_dialogue_uz', content.dialogue, lesson);
      }
      break;
    case 'done':
      mountTile('done', lesson);
      break;
  }
}

// (Integration state getters/setters removed in Phase 2 module refactor, now natively exported by app-state.js)

// ============================
// TILE CONTAINER HELPERS
// ============================

export function getTileContainer() {
  return tileContainer;
}

export function clearTileContainer() {
  if (!tileContainer) return;

  tileContainer.innerHTML = "";

  // Progress bar
  const progressBar = createProgressBar();
  if (progressBar) tileContainer.appendChild(progressBar);

  // Back button
  const backBtn = createBackButton();
  if (backBtn) tileContainer.appendChild(backBtn);

  // Missing keys warning
  const missingKeys = getMissingKeys();
  if (missingKeys?.length) {
    const warn = document.createElement("div");
    warn.className = "feedback err";
    warn.textContent = en('nav.missingKeys').replace('{keys}', missingKeys.join(" | "));
    tileContainer.appendChild(warn);
  }
}

function createProgressBar() {
  const stateOrder = [
    STATES.INTRO, STATES.QUICK_RECALL, STATES.BRIDGE_CARD, STATES.GRAMMAR_TOOL, STATES.VOCAB, STATES.DIALOGUE, STATES.DONE
  ];

  const currentIndex = stateOrder.indexOf(getCurrentStateInternal());
  if (currentIndex < 0 || getCurrentStateInternal() === STATES.HOME) return null;

  const container = document.createElement("div");
  container.className = "progress-container";

  // Phase 5.1: Unit · Lesson header label
  const unitId = AppState.navigation.unitId || 'U01';
  const lessonId = AppState.navigation.lessonId || 'U01_L01';
  let unitNum = unitId.replace(/\D/g, '').replace(/^0+/, '') || '1';
  if (unitId === 'U01_PLUS' || unitId.toUpperCase() === 'U01_PLUS') unitNum = '1+';
  const lessonNum = (lessonId.match(/_L(\d+)/)?.[1] || '1').replace(/^0+/, '');

  const headerLabel = document.createElement("div");
  headerLabel.className = "progress-header-label";
  headerLabel.textContent = `${uz('nav.unit')} ${unitNum} · ${uz('nav.lesson')} ${lessonNum}`;
  container.appendChild(headerLabel);

  const track = document.createElement("div");
  track.className = "progress-track";

  stateOrder.forEach((state, idx) => {
    const node = document.createElement("div");
    node.className = "progress-node";
    if (idx < currentIndex) node.classList.add("completed");
    if (idx === currentIndex) node.classList.add("active");
    track.appendChild(node);
  });

  const label = document.createElement("div");
  label.className = "nav-sidebar-label";
  label.textContent = uz('nav.stepOf', { current: currentIndex + 1, total: stateOrder.length });

  // Phase 5.1: Stage count indicator (when inside vocab tile)
  if (getCurrentStateInternal() === STATES.VOCAB) {
    const stagesCompleted = getStagesCompleted();
    if (stagesCompleted > 0) {
      const stageInfo = document.createElement("div");
      stageInfo.className = "progress-stage-info";
      stageInfo.textContent = `${uz('nav.stagesCompleted')}: ${stagesCompleted}`;
      container.appendChild(headerLabel);
      container.appendChild(track);
      container.appendChild(label);
      container.appendChild(stageInfo);
      return container;
    }
  }

  container.appendChild(track);
  container.appendChild(label);
  return container;
}

function createBackButton() {
  const stateOrder = [
    STATES.INTRO, STATES.QUICK_RECALL, STATES.BRIDGE_CARD, STATES.GRAMMAR_TOOL, STATES.VOCAB, STATES.DIALOGUE, STATES.DONE
  ];

  const idx = stateOrder.indexOf(getCurrentStateInternal());
  if (idx <= 0 || getCurrentStateInternal() === STATES.DONE) return null;

  // If first exercise step (INTRO), show Home button instead of Back
  if (idx === 0 || getCurrentStateInternal() === STATES.INTRO) {
    const homeBtn = document.createElement('button');
    homeBtn.innerHTML = '<span class="material-symbols-outlined home-btn-icon">home</span> Bosh sahifa';
    homeBtn.className = 'back-btn home-nav-btn';
    homeBtn.onclick = () => setState(STATES.HOME);
    return homeBtn;
  }

  const btn = document.createElement('button');
  btn.textContent = uz('nav.backButton');
  btn.className = 'back-btn';
  btn.className = "nav-sidebar-btn";
  btn.onclick = () => setState(stateOrder[idx - 1]);
  return btn;
}

function updateDebug(lesson) {
  if (!stateDebugEl) return;
  stateDebugEl.textContent = `Unit: ${getCurrentUnitId()} | Lesson: ${lesson.lesson_id || getCurrentLessonIdInternal()} | State: ${getCurrentStateInternal()}`;
}

// ============================
// SCORING (delegated to features/scoring.js)
// ============================

export function resetSessionScore() {
  scoreResetSessionScore();
}

export function awardPoints(points, tileName) {
  scoreAwardPoints(points, '', tileName || '');
  persistState(); // keep persist for backward compat with navigation's old behavior
}

export function addMaxScore(points) {
  scoreAddMaxScore(points);
  persistState();
}

export function getSessionScore() {
  return { 
    score: scoreGetSessionScore(), 
    maxScore: scoreGetMaxScore(), 
    tiles: scoreGetTileScores() 
  };
}

// ============================
// COMPLETION TRACKING (delegate to AppState)
// ============================

export function markLessonCompleted(lessonId) {
  appCompleteLesson(lessonId);
}

export function markUnitCompleted(unitId) {
  appCompleteUnit(unitId);
}

export function isLessonCompleted(lessonId) {
  return AppState.progress.completedLessons.has(lessonId);
}

export function isUnitCompleted(unitId) {
  return AppState.progress.completedUnits.has(unitId);
}

export function getCompletedLessons() {
  return AppState.progress.completedLessons;
}

export function getCompletedUnits() {
  return AppState.progress.completedUnits;
}

// ============================
// GATE FLAGS (delegate to AppState)
// ============================

export function setLastMasterPassed(val) { setGate('lastMasterPassed', val); }
export function getLastMasterPassed() { return getGate('lastMasterPassed'); }

// ============================
// AVAILABLE UNITS
// ============================

// (Moved to app-state.js in Phase 2)

// ============================
// WINDOW EXPORTS (backward compat — functions delegate to AppState)
// ============================

if (typeof window !== 'undefined') {
  // Core functions (still needed by tile-utils.js and legacy code)
  window.setState = setState;
  window.transitionToTile = transitionToTile; // NEW: with activity context card
  window.setCurrentLesson = setCurrentLesson;
  window.getCurrentState = getCurrentState;
  window.getCurrentLessonId = getCurrentLessonId;
  window.render = render;
  window.initNavigation = initNavigation;

  // Tile container
  Object.defineProperty(window, 'tileContainer', {
    get() { return tileContainer; },
    configurable: true
  });
  window.getTileContainer = getTileContainer;
  /** @type {any} */ (window).clearTileContainer = clearTileContainer;

  // Scoring
  window.resetSessionScore = resetSessionScore;
  window.awardPoints = awardPoints;
  window.addMaxScore = addMaxScore;
  window.getSessionScore = getSessionScore;

  // Completion
  window.markLessonCompleted = markLessonCompleted;
  window.markUnitCompleted = markUnitCompleted;
  window.isLessonCompleted = isLessonCompleted;
  window.isUnitCompleted = isUnitCompleted;
  Object.defineProperty(window, 'completedLessons', {
    get() { return AppState.progress.completedLessons; },
    configurable: true
  });
  Object.defineProperty(window, 'completedUnits', {
    get() { return AppState.progress.completedUnits; },
    configurable: true
  });

  // Gates (live getters — not stale snapshots)
  Object.defineProperty(window, 'lastMasterPassed', {
    get() { return getGate('lastMasterPassed'); },
    set(v) { setGate('lastMasterPassed', v); },
    configurable: true
  });
  window.setLastMasterPassed = setLastMasterPassed;

  // Integration state and Available Units window bindings have been centralized in app-state.js

  // currentState / currentLessonId as live getters
  Object.defineProperty(window, 'currentState', {
    get() { return getCurrentStateInternal(); },
    set(v) { appSetTile(v); },
    configurable: true
  });
  // currentLessonId already defined by app-state.js — don't redefine
}
