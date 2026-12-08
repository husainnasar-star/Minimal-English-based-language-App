// @ts-nocheck
/**
 * Home Dashboard Tile
 * ===================
 * Mobile-first dashboard with learning pathway.
 * Shows: welcome banner, metric cards, unit header, lesson pathway nodes.
 * 
 * @module src/tiles/home-dashboard
 * @version 1.0.0
 */

'use strict';

import { registerTile } from './tile-registry.js';
import { uz } from '../core/i18n.js';
import {
  getAvailableUnits,
  getStreak,
  getXP,
  getLevel,
  getCompletedVocab,
  getCompletedLessons,
  getCurrentUnitId,
  getCurrentLessonId,
  isTeacherMode
} from '../state/app-state.js';
import { getActiveCurriculum } from '../core/curriculum-loader.js';
import { setCurrentLesson, setState, getCompletedUnits } from '../core/navigation.js';

const w = /** @type {any} */ (window);

// i18n helper: uz() returns the key itself when not found (truthy).
// tOrNull returns null when the key is missing, enabling the || 'fallback' pattern.
// Accepts optional params to support future interpolated keys (e.g. "Hello, {name}").
function tOrNull(key, params) {
  const val = uz(key, params);
  return (val && val !== key) ? val : null;
}

// ============================================================================
// SVG RING HELPER
// ============================================================================
function svgRing(percent, color, size = 80) {
  const r = 15.9155;
  const circ = 2 * Math.PI * r;
  const dash = (percent / 100) * circ;
  return `
    <svg class="metric-ring" width="${size}" height="${size}" viewBox="0 0 36 36">
      <path class="metric-ring-bg" d="M18 2.0845 a ${r} ${r} 0 0 1 0 31.831 a ${r} ${r} 0 0 1 0 -31.831"
            fill="none" stroke="#e8e8e8" stroke-width="3"/>
      <path class="metric-ring-fill" d="M18 2.0845 a ${r} ${r} 0 0 1 0 31.831 a ${r} ${r} 0 0 1 0 -31.831"
            fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"
            stroke-dasharray="${dash}, ${circ}" style="transform: rotate(-90deg); transform-origin: center;"/>
    </svg>
  `;
}

// ============================================================================
// DATA ACCESSORS
// ============================================================================
function getLocalStreak() {
  return getStreak();
}

function getLocalXP() {
  return getXP();
}

function getLocalLevel() {
  return getLevel();
}

function getMasteryPercent() {
  const completed = getCompletedVocab();
  const keys = Object.keys(completed);
  if (keys.length === 0) return 0;
  // Estimate: roughly 10 vocab per lesson, 3 lessons per unit, 10 units
  const total = 300;
  return Math.min(100, Math.round((keys.length / total) * 100));
}

function getLocalCompletedLessons() {
  return getCompletedLessons();
}

function getLocalUnitId() {
  return getCurrentUnitId();
}

function getLocalLessonId() {
  return getCurrentLessonId();
}

// (getAvailableUnits now imported natively from app-state.js)

function getLocalCurriculum() {
  return getActiveCurriculum();
}

function getUnitLessons(unitId) {
  const curriculum = getActiveCurriculum();
  if (!curriculum?.lessons) return [];
  return Object.keys(curriculum.lessons)
    .filter(id => id.startsWith(unitId))
    .sort();
}

function isLessonUnlocked(lessonId) {
  if (w.TEACHER_MODE || w.DEV_BYPASS_GATES) return true;
  const completed = getCompletedLessons();
  const curriculum = getActiveCurriculum();
  if (!curriculum?.lessons) return true;
  const ids = Object.keys(curriculum.lessons).sort();
  const idx = ids.indexOf(lessonId);
  if (idx <= 0) return true;
  return completed.has(ids[idx - 1]);
}

// ============================================================================
// UNIT DISPLAY NAMES
// ============================================================================
const UNIT_NAMES = {
  'U01': { name: 'People', icon: 'person', desc: 'Introduce yourself and meet others' },
  'U02': { name: 'Home & Family', icon: 'home', desc: 'Talk about your home and family' },
  'U03': { name: 'Food & Drink', icon: 'restaurant', desc: 'Order food and discuss meals' },
  'U04': { name: 'Talking About the Past', icon: 'history', desc: 'Describe feelings and past events' },
  'U05': { name: 'What You Did', icon: 'task_alt', desc: 'Talk about completed actions' },
  'U06': { name: 'Asking About the Past', icon: 'help_outline', desc: 'Ask and answer about past events' },
  'U07': { name: 'Stories & Experiences', icon: 'auto_stories', desc: 'Share stories and experiences' },
  'U08': { name: 'Describing Places', icon: 'location_on', desc: 'Describe places and locations' },
  'U09': { name: 'Things You Own', icon: 'inventory_2', desc: 'Talk about possessions' },
  'U10': { name: 'Shopping & Amounts', icon: 'shopping_cart', desc: 'Shop and discuss quantities' },
};

function getUnitMeta(unitId) {
  const num = unitId.replace('U', '');
  return UNIT_NAMES[unitId] || { name: `Unit ${num}`, icon: 'book', desc: '' };
}

// ============================================================================
// LESSON DISPLAY NAMES
// ============================================================================
function getLessonLabel(lessonId) {
  const curriculum = getActiveCurriculum();
  if (curriculum?.lessons?.[lessonId]) {
    const l = curriculum.lessons[lessonId];
    return l.title_uz || l.title_en || lessonId;
  }
  const match = lessonId.match(/_L(\d+)$/);
  return match ? `Dars ${parseInt(match[1])}` : lessonId;
}

// ============================================================================
// LESSON NAVIGATION HELPER
// ============================================================================
function startLesson(lessonId) {
  if (!lessonId) return;
  setCurrentLesson(lessonId);
  setState('intro');
}

// ============================================================================
// CAN-DO CHECKLIST
// ============================================================================
const CAN_DO_MAP = [
  { unit: 'U00',   text: "Men sanay olaman va hafta kunlarini ayta olaman" },
  { unit: 'U01',   text: "Men o'zimni tanishtira olaman" },
  { unit: 'U01_PLUS', text: "Men odamlarni tasvirlay olaman" },
  { unit: 'U02',   text: "Men kundalik tartibim haqida gaplasha olaman" },
  { unit: 'U03',   text: "Men yoqtirgan narsalarim haqida ayta olaman" },
  { unit: 'U04',   text: "Men o'tmishdagi his-tuyg'ularim haqida gaplasha olaman" },
  { unit: 'U05',   text: "Men kecha nima qilganimni ayta olaman" },
  { unit: 'U06',   text: "Men o'tmish haqida savol bera olaman" },
  { unit: 'U07',   text: "Men tajribalarim haqida hikoya qila olaman" },
  { unit: 'U08',   text: "Men narsalar qayerda ekanini tasvirlay olaman" },
  { unit: 'U09',   text: "Men o'zimga tegishli narsalar haqida gaplasha olaman" },
  { unit: 'U10',   text: "Men xarid va miqdorlar haqida gaplasha olaman" },
];

function renderCanDoChecklist(completedUnits) {
  const rows = CAN_DO_MAP.map(({ unit, text }) => {
    const done = completedUnits.has(unit);
    return `
      <li class="cdc-item${done ? ' cdc-item--done' : ''}">
        <span class="cdc-icon">${done ? '✅' : '○'}</span>
        <span class="cdc-text">${text}</span>
      </li>`;
  }).join('');

  return `
    <section class="cdc-section">
      <details>
        <summary class="cdc-toggle">Men nimalari qila olaman?</summary>
        <ul class="cdc-list">
          ${rows}
        </ul>
      </details>
    </section>`;
}

// ============================================================================
// RENDER DASHBOARD
// ============================================================================
function renderHomeDashboard() {
  const container = document.getElementById('tile-container');
  if (!container) return;

  const streak = getLocalStreak();
  const xp = getLocalXP();
  const level = getLocalLevel();
  const mastery = getMasteryPercent();
  const sentenceCount = Object.keys(getCompletedVocab()).length;
  const completed = getLocalCompletedLessons();
  const currentUnitId = getLocalUnitId();
  const currentLessonId = getLocalLessonId();
  const unitMeta = getUnitMeta(currentUnitId);
  let unitNum = currentUnitId.replace(/\D/g, '').replace(/^0+/, '') || '1';
  if (currentUnitId === 'U01_PLUS' || currentUnitId.toUpperCase() === 'U01_PLUS') unitNum = '1+';

  // Get lessons for current unit
  const lessons = getUnitLessons(currentUnitId);

  container.className = 'dashboard-container';
  container.innerHTML = `
    <!-- Welcome Banner -->
    <section class="dash-welcome">
      <h1 class="dash-welcome-title">${tOrNull('dashboard.welcome') || 'Xush kelibsiz!'}</h1>
      <p class="dash-welcome-sub">${tOrNull('dashboard.subtitle') || "Bugungi mashg'ingizni davom eting."}</p>
    </section>

    <!-- Metric Cards -->
    <section class="dash-metrics">
      <div class="metric-card">
        <div class="metric-ring-wrap">
          ${svgRing(Math.min(100, streak * 7.14), '#4a40e0')}
          <div class="metric-ring-value metric-amber">${streak}</div>
        </div>
        <div class="metric-label">
          <p class="metric-title">Streak</p>
          <p class="metric-sub metric-amber">+1 bugun</p>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-ring-wrap">
          ${svgRing(Math.min(100, (xp % 1000) / 10), '#4a40e0')}
          <div class="metric-ring-value metric-green">${xp}</div>
        </div>
        <div class="metric-label">
          <p class="metric-title">Jami XP</p>
          <p class="metric-sub metric-green">Daraja ${level}</p>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-ring-wrap">
          ${svgRing(mastery, '#7E57C2')}
          <div class="metric-ring-value metric-violet">${sentenceCount}</div>
        </div>
        <div class="metric-label">
          <p class="metric-title">Gaplar</p>
          <p class="metric-sub metric-violet">${sentenceCount} ta gap</p>
        </div>
      </div>
    </section>

    <!-- Unit Header Card -->
    <section class="dash-unit-header">
      <div class="dash-unit-info">
        <p class="dash-unit-tag">${tOrNull('dashboard.currentUnit') || "HOZIRGI BO'LIM"}</p>
        <h2 class="dash-unit-title">${unitNum}-bo'lim: ${unitMeta.name}</h2>
        <p class="dash-unit-desc">${unitMeta.desc}</p>
      </div>
      <div class="dash-unit-mascot">
        <img src="/mascots/kitobcha.png" alt="Kitobcha" />
      </div>
    </section>

    <!-- Learning Pathway -->
    <section class="dash-pathway">
      <div class="pathway-line"></div>
      ${renderPathwayNodes(lessons, completed, currentLessonId)}

      <!-- Unit Chest -->
      <div class="pathway-node pathway-chest">
        <div class="pathway-chest-box">
          <span class="material-symbols-outlined">inventory_2</span>
        </div>
        <span class="pathway-chest-label">${tOrNull('dashboard.unitChest') || "Bo'lim sovg'asi"}</span>
      </div>
    </section>

    ${renderCanDoChecklist(getCompletedUnits())}
  `;

  // Wire resume button click handlers
  container.querySelectorAll('.pathway-resume-btn[data-lesson-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const lessonId = btn.getAttribute('data-lesson-id');
      startLesson(lessonId);
    });
  });

  // Wire node click handlers
  container.querySelectorAll('.pathway-node-circle[data-lesson-id]').forEach(node => {
    node.addEventListener('click', (e) => {
      const isLocked = node.classList.contains('pathway-node--locked');
      if (isLocked) return;
      const lessonId = node.getAttribute('data-lesson-id');
      startLesson(lessonId);
    });
  });

  // Hide elements on dashboard
  const xpBadge = document.querySelector('.xp-badge');
  if (xpBadge) xpBadge.style.display = 'none';
  // Close (don't just hide) the XP panel so it doesn't re-appear
  const xpPanel = document.querySelector('.xp-panel');
  if (xpPanel) {
    xpPanel.classList.remove('visible');
    xpPanel.style.display = 'none';
  }
  const progressContainer = container.querySelector('.progress-container');
  if (progressContainer) progressContainer.remove();

  // Hide only the breadcrumb content inside top-bar-left (keep the logo visible)
  const breadcrumbs = document.querySelector('.top-bar-left .breadcrumbs');
  if (breadcrumbs) breadcrumbs.style.display = 'none';

  // Status score in topbar right
  const statusScore = document.querySelector('.top-bar-right .status-score');
  if (statusScore) statusScore.style.display = 'none';
}

function unmountHomeDashboard() {
  // Restore elements when entering an exercise
  const breadcrumbs = document.querySelector('.top-bar-left .breadcrumbs');
  if (breadcrumbs) breadcrumbs.style.display = '';

  const xpBadge = document.querySelector('.xp-badge');
  if (xpBadge) xpBadge.style.display = '';
  const xpPanel = document.querySelector('.xp-panel');
  if (xpPanel) xpPanel.style.display = '';
  // Keep xp-panel closed (don't re-add 'visible') — user must click to open

  const statusScore = document.querySelector('.top-bar-right .status-score');
  if (statusScore) statusScore.style.display = '';
}

// ============================================================================
// RENDER PATHWAY NODES
// ============================================================================
function renderPathwayNodes(lessons, completed, currentLessonId) {
  if (!lessons.length) {
    return '<p class="pathway-empty">Darslar yuklanmoqda...</p>';
  }

  return lessons.map((lessonId, idx) => {
    const isCompleted = completed.has(lessonId);
    const isCurrent = lessonId === currentLessonId;
    const isActive = isCurrent || (!isCompleted && isLessonUnlocked(lessonId) && !lessons.slice(0, idx).some(l => !completed.has(l)));
    const isLocked = !isCompleted && !isActive;
    const lessonNum = idx + 1;
    const label = getLessonLabel(lessonId);

    let stateClass = '';
    let circleContent = '';

    if (isCompleted) {
      stateClass = 'pathway-node--completed';
      circleContent = '<span class="material-symbols-outlined">check</span>';
    } else if (isActive) {
      stateClass = 'pathway-node--active';
      circleContent = '<span class="material-symbols-outlined" style="font-variation-settings:\'FILL\' 1">play_arrow</span>';
    } else {
      stateClass = 'pathway-node--locked';
      circleContent = '<span class="material-symbols-outlined">lock</span>';
    }

    const alignClass = idx % 2 === 0 ? 'pathway-node--left' : 'pathway-node--right';

    return `
      <div class="pathway-node ${stateClass} ${alignClass}">
        <div class="pathway-node-content">
          ${isActive ? '<div class="pathway-pulse"></div>' : ''}
          <div class="pathway-node-circle ${stateClass}" data-lesson-id="${lessonId}">
            ${circleContent}
          </div>
          ${isCompleted ? '<div class="pathway-star"><span class="material-symbols-outlined" style="font-variation-settings:\'FILL\' 1; color: #4a40e0; font-size: 16px;">star</span></div>' : ''}
        </div>
        <div class="pathway-node-label">
          <h3 class="pathway-lesson-title">${lessonNum}-dars</h3>
          <p class="pathway-lesson-sub">${label}</p>
          
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================================
// REGISTER TILE
// ============================================================================
registerTile('home', {
  name: 'Home Dashboard',
  mount: renderHomeDashboard,
  unmount: unmountHomeDashboard
});

export { renderHomeDashboard };
