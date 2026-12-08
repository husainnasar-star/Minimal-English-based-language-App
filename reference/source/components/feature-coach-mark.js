/**
 * Feature Coach Mark Component
 * =============================
 * Tooltip overlay shown once when a new feature is first unlocked.
 * Stores seen-state in sessionStorage to show only once per session.
 * 
 * Phase 4c.2 — Progressive Feature Disclosure
 * @module src/components/feature-coach-mark
 */

import { t } from '../i18n/index.js';

const SEEN_KEY_PREFIX = 'coachMarkSeen_';

/**
 * Check if a coach mark has already been shown this session
 * @param {string} featureId
 * @returns {boolean}
 */
function hasBeenSeen(featureId) {
  try {
    return sessionStorage.getItem(SEEN_KEY_PREFIX + featureId) === '1';
  } catch { return false; }
}

/**
 * Mark a coach mark as seen
 * @param {string} featureId
 */
function markSeen(featureId) {
  try {
    sessionStorage.setItem(SEEN_KEY_PREFIX + featureId, '1');
  } catch { /* silent */ }
}

/**
 * Coach mark message map.
 * Keys match FEATURE_IDS from app-state.
 */
const COACH_MESSAGES = {
  mirror_mode:       () => t('coach.mirrorMode')       || 'Mirror Mode unlocked! Try answering without the script.',
  vanishing_script:  () => t('coach.vanishingScript')   || 'Vanishing Script unlocked! Words will gradually fade away.',
  grammar_flood:     () => t('coach.grammarFlood')      || 'Grammar Flood unlocked! Practice patterns at speed.',
};

/**
 * Show a coach mark tooltip next to an anchor element.
 * No-op if already seen this session or if featureId is unknown.
 *
 * @param {string} featureId - Feature ID (from FEATURE_IDS)
 * @param {HTMLElement} anchorEl - The element to attach the tooltip near
 * @param {Object} [options]
 * @param {string} [options.position='below'] - 'above' | 'below'
 * @param {number} [options.autoHideMs=6000] - ms before auto-dismiss (0 = manual only)
 * @returns {HTMLElement|null} The coach mark element, or null if not shown
 */
export function showCoachMark(featureId, anchorEl, options = {}) {
  if (!anchorEl || hasBeenSeen(featureId)) return null;
  const msgFn = COACH_MESSAGES[featureId];
  if (!msgFn) return null;

  const { position = 'below', autoHideMs = 6000 } = options;

  // Mark as seen immediately to prevent double-show
  markSeen(featureId);

  // --- Build tooltip ---
  const tooltip = document.createElement('div');
  tooltip.className = 'coach-mark-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  tooltip.innerHTML = `
    <div class="coach-mark-arrow coach-mark-arrow--${position === 'above' ? 'down' : 'up'}"></div>
    <div class="coach-mark-body">
      <span class="coach-mark-icon">✨</span>
      <span class="coach-mark-text">${msgFn()}</span>
    </div>
    <button class="coach-mark-dismiss" aria-label="dismiss">&times;</button>
  `;

  // --- Style ---
  const style = document.createElement('style');
  style.textContent = `
    .coach-mark-tooltip {
      position: absolute;
      z-index: 10000;
      background: #1a1a2e;
      color: #fff;
      border-radius: 12px;
      padding: 10px 14px;
      box-shadow: 0 4px 20px rgba(0,0,0,.35);
      font-size: 14px;
      max-width: 260px;
      animation: coachFadeIn .3s ease-out;
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }
    .coach-mark-body {
      display: flex;
      align-items: center;
      gap: 6px;
      flex: 1;
    }
    .coach-mark-icon { font-size: 18px; }
    .coach-mark-text { line-height: 1.35; }
    .coach-mark-dismiss {
      background: none;
      border: none;
      color: rgba(255,255,255,.6);
      font-size: 18px;
      cursor: pointer;
      padding: 0 2px;
      line-height: 1;
      flex-shrink: 0;
    }
    .coach-mark-dismiss:hover { color: #fff; }
    .coach-mark-arrow {
      position: absolute;
      left: 24px;
      width: 0; height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
    }
    .coach-mark-arrow--up {
      top: -8px;
      border-bottom: 8px solid #1a1a2e;
    }
    .coach-mark-arrow--down {
      bottom: -8px;
      border-top: 8px solid #1a1a2e;
    }
    @keyframes coachFadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  tooltip.prepend(style);

  // --- Position relative to anchor ---
  document.body.appendChild(tooltip);
  const anchorRect = anchorEl.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();

  let top, left;
  if (position === 'above') {
    top = anchorRect.top - tooltipRect.height - 12 + window.scrollY;
  } else {
    top = anchorRect.bottom + 12 + window.scrollY;
  }
  left = anchorRect.left + window.scrollX;
  // Clamp to viewport
  left = Math.max(8, Math.min(left, window.innerWidth - tooltipRect.width - 8));
  top  = Math.max(8, top);

  tooltip.style.top  = top  + 'px';
  tooltip.style.left = left + 'px';

  // --- Dismiss ---
  const dismiss = () => {
    tooltip.classList.add('db-hidden');
    setTimeout(() => tooltip.remove(), 200);
  };
  tooltip.querySelector('.coach-mark-dismiss').addEventListener('click', dismiss);
  if (autoHideMs > 0) {
    setTimeout(dismiss, autoHideMs);
  }

  return tooltip;
}
