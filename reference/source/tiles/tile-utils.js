/**
 * Tile Utilities Module
 * =====================
 * Shared utilities for all tile renderers.
 * 
 * @module src/tiles/tile-utils
 * @version 2.0.0 (Phase 2 Refactor)
 */

// JSDoc Type Imports
/** @typedef {import('../types/curriculum').Lesson} Lesson */
/** @typedef {import('../types/curriculum').AudioEntry} AudioEntry */
/** @typedef {import('../types/vocab').VocabItem} VocabItem */
/** @typedef {import('../types/state').TileState} TileState */

import { awardPoints as scoreAwardPoints, addMaxScore as scoreAddMaxScore } from '../features/scoring.js';
import { 
  awardXP as stateAwardXP, 
  updateStreak as stateUpdateStreak,
  getCurrentTile as stateGetCurrentTile,
  getCurrentLessonId as stateGetCurrentLessonId
} from '../state/app-state.js';
import { 
  transitionToTile, 
  setState, 
  clearTileContainer as navClearTileContainer,
  getTileContainer as navGetTileContainer
} from '../core/navigation.js';
import { STATES } from '../utils/constants.js';
import { getCurrentLesson as navGetCurrentLesson, mergeMissingKeys as curriculumMergeMissingKeys } from '../core/curriculum-loader.js';
import { playSound as audioPlaySound } from '../utils/audio.js';

// ============================
// DOM HELPERS
// ============================

/**
 * Get the tile container element
 * @returns {HTMLElement|null} The tile container
 */
export function getTileContainer() {
  return window.tileContainer || document.getElementById('tile-container');
}

/**
 * Clear the tile container
 */
export function clearTileContainer() {
  navClearTileContainer();
}



/**
 * Create a tile title element
 * @param {string} text - Title text
 * @returns {HTMLElement} Title element
 */
export function createTileTitle(text) {
  const title = document.createElement('div');
  title.className = 'tile-title';
  title.textContent = text;
  return title;
}

/**
 * Append multiple children to a container
 * @param {HTMLElement} container - Parent container
 * @param {...HTMLElement} children - Child elements
 */
export function appendChildren(container, ...children) {
  children.forEach(child => {
    if (child) container.appendChild(child);
  });
}

// ============================
// DATA RESOLUTION
// ============================

/**
 * Resolve UI data for a tile state
 * @param {string} state - State constant (e.g., STATES.INTRO)
 * @param {Object} lesson - Lesson object
 * @returns {Object} Resolved data with missingKeys
 */
export function resolveUIData(state, lesson) {
  // Logic consolidated: if we need complex resolution, it should live in curriculum-loader
  return { data: lesson || {}, missingKeys: [] };
}

/**
 * Merge missing keys into tracking array
 * @param {string[]} keys - Array of missing key names
 */
export function mergeMissingKeys(keys) {
  curriculumMergeMissingKeys(keys);
}

// (Local setState/transitionToTile bridges removed, now imported from navigation.js)



/**
 * Get current lesson ID
 * @returns {string|null} Current lesson ID
 */
export function getCurrentLessonId() {
  return stateGetCurrentLessonId();
}

// ============================
// BUTTON CREATION
// ============================

/**
 * Create a navigation button
 * @param {string} text - Button text
 * @param {(event: MouseEvent) => void} onClick - Click handler
 * @returns {HTMLElement} Button element
 */
export function createButton(text, onClick) {
  const btn = document.createElement('button');
  btn.className = 'tile-btn primary';
  btn.textContent = text;
  btn.addEventListener('click', onClick);
  return btn;
}



// ============================
// VOCAB DATA UTILITIES (replaces SmartLoad)
// ============================

/**
 * Get vocab items for a lesson (direct data access, no SmartLoad)
 * @param {Object} lesson - Lesson object
 * @returns {Object} Vocab data with items array
 */
export function getVocabForLesson(lesson) {
  const items = lesson?.items || [];
  return {
    items,
    count: items.length
  };
}

// ============================
// AUDIO UTILITIES
// ============================



// ============================
// SCORING
// ============================

/**
 * Award points to the user
 * @param {number} points - Points to award
 * @param {string} [reason] - Reason for points
 * @param {string} [tile] - Tile name
 */
export function awardPoints(points, reason, tile) {
  scoreAwardPoints(points, reason, tile);
}

/**
 * Award XP for gamification (levels, badges, streaks)
 * @param {number} xp - XP amount
 * @param {string} [reason] - Reason for display
 */
export function awardXP(xp, reason) {
  return stateAwardXP(xp, reason);
}



/**
 * Add to the max score for the session
 * @param {number} points - Points to add to max
 */
export function addMaxScore(points) {
  scoreAddMaxScore(points);
}

// ============================
// CONSTANTS REFERENCE
// ============================

/**
 * Get STATES constants
 * @returns {Object} STATES object
 */
/**
 * Get available states (proxied from constant module)
 */
export function getStates() {
  return STATES;
}

// ============================
// PROGRESS & NAVIGATION
// ============================

// createProgressBar and createBackButton — REMOVED: were null-returning stubs
// Real progress bar and back button are handled by core/navigation.js

/**
 * Get current unit ID (e.g., "U01", "U02")
 * @returns {string} Unit ID
 */
export function getCurrentUnitId() {
  return window.CURRENT_UNIT_ID || 'U01';
}

// ============================
// GRAMMAR UTILITIES
// ============================

// highlightGrammarTokens — REMOVED: canonical impl is in dialogue-practice-tile.js
// addGrammarHover — REMOVED: was dead code (no implementation existed, only window.* wrappers)


