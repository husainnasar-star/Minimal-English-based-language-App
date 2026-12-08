/**
 * class-profile.js - Multi-Classroom Teacher Dashboard
 * =====================================================
 * Full-featured class management with support for MULTIPLE classrooms.
 * Teacher Mode only.
 *
 * Architecture:
 *  - "Classes Hub" landing page: view all classes, create/delete/switch
 *  - Each class has its own student roster, analytics, settings
 *  - Auto-migration from legacy single-class storage (classProfile_v1)
 *  - Persistent via localStorage (classProfiles_v2 + activeClassId_v2)
 *
 * @module src/components/class-profile
 * @version 2.0.0
 */

import { AppState, subscribe, getAvailableUnits } from '../state/app-state.js';
import {
  getActiveCurriculum,
  getCurrentUnitId,
  getUnitDisplayName,
  getFriendlyLessonName,
  getUnitLessonIds
} from '../core/curriculum-loader.js';
import { getLocal, setLocal } from '../utils/storage.js';
import { escapeHtml } from '../utils/dom.js';
import { uz, en } from '../core/i18n.js';


// ============================================================================
// CONSTANTS
// ============================================================================

const STORAGE_KEY = 'classProfiles_v2';
const ACTIVE_CLASS_KEY = 'activeClassId_v2';
const LEGACY_KEY = 'classProfile_v1';
const AUTOSAVE_DEBOUNCE_MS = 1500;
const MAX_STUDENTS = 60;
const MAX_CLASSES = 20;

const ATTENDANCE_STATUS = /** @type {const} */ ({
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late',
  EXCUSED: 'excused',
});

const PROFICIENCY_LEVELS = ['Not Assessed', 'Beginner', 'Elementary', 'Pre-Intermediate'];

// ============================================================================
// DATA MODELS
// ============================================================================

/**
 * @typedef {Object} StudentRecord
 * @property {string} id
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} [nickname]
 * @property {number} [age]
 * @property {string} [gender]
 * @property {string} proficiency
 * @property {string} notes
 * @property {number} xp
 * @property {number} level
 * @property {number} streak
 * @property {Object<string, boolean>} completedLessons
 * @property {Object<string, number>} lessonScores
 * @property {Object<string, boolean>} completedUnits
 * @property {Object<string, string>} attendance
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @typedef {Object} ClassData
 * @property {string} id - Unique class ID
 * @property {string} className
 * @property {string} teacherName
 * @property {string} academicYear
 * @property {string} notes
 * @property {string} color - CSS color for the class card
 * @property {StudentRecord[]} students
 * @property {string} createdAt
 * @property {string} updatedAt
 */

// ============================================================================
// STATE
// ============================================================================

/** @type {ClassData[]} */
let allClasses = [];
/** @type {ClassData|null} */
let activeClass = null;
let panelEl = null;
let isOpen = false;
let activeStudentId = null;
/** @type {'hub'|'roster'|'analytics'|'settings'} */
let currentView = 'hub';
let saveTimer = null;
let _subscribed = false;

const CLASS_COLORS = [
  '#667eea', '#764ba2', '#f093fb', '#4facfe',
  '#43e97b', '#fa709a', '#fee140', '#30cfd0',
  '#a18cd1', '#fbc2eb', '#ff9a9e', '#fad0c4',
  '#ffecd2', '#fcb69f', '#a1c4fd', '#c2e9fb',
];

// ============================================================================
// ID GENERATION
// ============================================================================

function generateId(prefix = 'cls') {
  return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
}

// ============================================================================
// PERSISTENCE
// ============================================================================

function loadAllClasses() {
  const saved = getLocal(STORAGE_KEY, null);
  if (saved && Array.isArray(saved)) {
    allClasses = saved;
    allClasses.forEach(cls => {
      cls.id = cls.id || generateId();
      cls.color = cls.color || CLASS_COLORS[0];
      cls.students = cls.students || [];
      cls.students.forEach(ensureStudentFields);
    });
  } else {
    allClasses = [];
    migrateLegacyData();
  }

  const activeId = getLocal(ACTIVE_CLASS_KEY, null);
  activeClass = allClasses.find(c => c.id === activeId) || null;
}

function migrateLegacyData() {
  const legacy = getLocal(LEGACY_KEY, null);
  if (legacy && legacy.students) {
    /** @type {ClassData} */
    const migrated = {
      id: generateId(),
      className: legacy.className || en('classProfile.myFirstClass'),
      teacherName: legacy.teacherName || '',
      academicYear: legacy.academicYear || `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
      notes: legacy.notes || '',
      color: CLASS_COLORS[0],
      students: legacy.students || [],
      createdAt: legacy.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    migrated.students.forEach(ensureStudentFields);
    allClasses.push(migrated);
    activeClass = migrated;
    saveAll();
    console.log('✅ Migrated legacy class data → multi-classroom system');
  }
}

function ensureStudentFields(s) {
  s.firstName = s.firstName || en('classProfile.unknown');
  s.lastName = s.lastName || '';
  s.nickname = s.nickname || '';
  s.notes = s.notes || '';
  s.completedLessons = s.completedLessons || {};
  s.lessonScores = s.lessonScores || {};
  s.completedUnits = s.completedUnits || {};
  s.attendance = s.attendance || {};
  s.xp = s.xp ?? 0;
  s.level = s.level ?? 1;
  s.streak = s.streak ?? 0;
}

function saveAll() {
  if (activeClass) activeClass.updatedAt = new Date().toISOString();
  setLocal(STORAGE_KEY, allClasses);
  if (activeClass) {
    setLocal(ACTIVE_CLASS_KEY, activeClass.id);
  }
}

function debouncedSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveAll();
    showSaveIndicator();
  }, AUTOSAVE_DEBOUNCE_MS);
}

function showSaveIndicator() {
  const el = panelEl?.querySelector('.cp-save-indicator');
  if (!el) return;
  el.textContent = en('classProfile.saved');
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 2000);
}

// ============================================================================
// CLASS CRUD
// ============================================================================

function createNewClass(name, teacherName = '') {
  if (allClasses.length >= MAX_CLASSES) {
    alert(en('classProfile.maxClasses', { count: MAX_CLASSES }));
    return null;
  }

  /** @type {ClassData} */
  const cls = {
    id: generateId(),
    className: name.trim() || en('classProfile.newClassDefault'),
    teacherName: teacherName.trim(),
    academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
    notes: '',
    color: CLASS_COLORS[allClasses.length % CLASS_COLORS.length],
    students: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  allClasses.push(cls);
  saveAll();
  return cls;
}

function deleteClass(id) {
  const idx = allClasses.findIndex(c => c.id === id);
  if (idx === -1) return false;
  allClasses.splice(idx, 1);
  if (activeClass?.id === id) {
    activeClass = allClasses[0] || null;
    activeStudentId = null;
  }
  saveAll();
  return true;
}

function duplicateClass(id) {
  const original = allClasses.find(c => c.id === id);
  if (!original) return null;
  if (allClasses.length >= MAX_CLASSES) {
    alert(en('classProfile.maxClasses', { count: MAX_CLASSES }));
    return null;
  }
  const copy = JSON.parse(JSON.stringify(original));
  copy.id = generateId();
  copy.className = original.className + en('classProfile.copySuffix');
  copy.color = CLASS_COLORS[allClasses.length % CLASS_COLORS.length];
  copy.createdAt = new Date().toISOString();
  copy.updatedAt = new Date().toISOString();
  copy.students.forEach(s => { s.id = generateId('stu'); });
  allClasses.push(copy);
  saveAll();
  return copy;
}

function switchToClass(id) {
  const cls = allClasses.find(c => c.id === id);
  if (!cls) return;
  activeClass = cls;
  activeStudentId = null;
  setLocal(ACTIVE_CLASS_KEY, id);
}

// ============================================================================
// STUDENT CRUD
// ============================================================================

function createStudent(firstName, lastName) {
  if (!activeClass) return null;
  if (activeClass.students.length >= MAX_STUDENTS) {
    alert(en('classProfile.maxStudents', { count: MAX_STUDENTS }));
    return null;
  }

  /** @type {StudentRecord} */
  const student = {
    id: generateId('stu'),
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    nickname: '',
    age: null,
    gender: '',
    proficiency: 'Not Assessed',
    notes: '',
    xp: 0,
    level: 1,
    streak: 0,
    completedLessons: {},
    lessonScores: {},
    completedUnits: {},
    attendance: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  activeClass.students.push(student);
  debouncedSave();
  return student;
}

function updateStudent(id, updates) {
  if (!activeClass) return null;
  const student = activeClass.students.find(s => s.id === id);
  if (!student) return null;
  Object.assign(student, updates, { updatedAt: new Date().toISOString() });
  debouncedSave();
  return student;
}

function deleteStudent(id) {
  if (!activeClass) return false;
  const idx = activeClass.students.findIndex(s => s.id === id);
  if (idx === -1) return false;
  activeClass.students.splice(idx, 1);
  if (activeStudentId === id) activeStudentId = null;
  debouncedSave();
  return true;
}

function getStudent(id) {
  return activeClass?.students.find(s => s.id === id) || null;
}

// ============================================================================
// AUTO-PROGRESS SYNC
// ============================================================================

export function syncProgressToStudent(studentId) {
  const student = getStudent(studentId || activeStudentId);
  if (!student) return;

  const currentLessonId = AppState.navigation.lessonId;
  if (currentLessonId && AppState.progress.completedLessons.has(currentLessonId)) {
    student.completedLessons[currentLessonId] = true;
  }

  const currentUnitId = AppState.navigation.unitId;
  if (currentUnitId && AppState.progress.completedUnits.has(currentUnitId)) {
    student.completedUnits[currentUnitId] = true;
  }

  student.xp = Math.max(student.xp, AppState.session.xp);
  student.level = Math.max(student.level, AppState.session.level);
  student.streak = Math.max(student.streak, AppState.session.streak);

  if (currentLessonId && AppState.session.maxScore > 0) {
    const pct = Math.round((AppState.session.score / AppState.session.maxScore) * 100);
    if (!student.lessonScores[currentLessonId] || pct > student.lessonScores[currentLessonId]) {
      student.lessonScores[currentLessonId] = pct;
    }
  }

  student.updatedAt = new Date().toISOString();
  debouncedSave();
}

function markAttendance(studentId, status) {
  const student = getStudent(studentId);
  if (!student) return;
  const today = new Date().toISOString().split('T')[0];
  student.attendance[today] = status;
  debouncedSave();
}

// ============================================================================
// ANALYTICS HELPERS
// ============================================================================

function getClassAnalytics() {
  if (!activeClass) return null;
  const students = activeClass.students;
  if (students.length === 0) return null;

  const totalStudents = students.length;
  const avgLessons = students.reduce((sum, s) => sum + Object.keys(s.completedLessons).length, 0) / totalStudents;
  const avgXP = students.reduce((sum, s) => sum + (s.xp || 0), 0) / totalStudents;
  const avgLevel = students.reduce((sum, s) => sum + (s.level || 1), 0) / totalStudents;

  let totalScores = 0, scoreCount = 0;
  students.forEach(s => {
    Object.values(s.lessonScores).forEach(score => { totalScores += score; scoreCount++; });
  });
  const avgScore = scoreCount > 0 ? Math.round(totalScores / scoreCount) : 0;

  const profDist = {};
  students.forEach(s => { profDist[s.proficiency] = (profDist[s.proficiency] || 0) + 1; });

  const today = new Date().toISOString().split('T')[0];
  let presentToday = 0, absentToday = 0, unmarkedToday = 0;
  students.forEach(s => {
    const att = s.attendance[today];
    if (att === 'present' || att === 'late') presentToday++;
    else if (att === 'absent' || att === 'excused') absentToday++;
    else unmarkedToday++;
  });

  const topPerformers = [...students].sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 5);
  const struggling = students.filter(s => {
    const scores = Object.values(s.lessonScores);
    if (scores.length === 0) return Object.keys(s.completedLessons).length < 2;
    return scores.reduce((a, b) => a + b, 0) / scores.length < 50;
  }).slice(0, 5);

  return {
    totalStudents, avgLessons: Math.round(avgLessons * 10) / 10,
    avgXP: Math.round(avgXP), avgLevel: Math.round(avgLevel * 10) / 10,
    avgScore, profDist, presentToday, absentToday, unmarkedToday,
    topPerformers, struggling,
  };
}

function getStudentProgress(student) {
  const availableUnits = getAvailableUnits();
  const allLessons = [];
  availableUnits.forEach(unitId => {
    const lessonIds = getUnitLessonIds(unitId);
    if (lessonIds) lessonIds.forEach(lid => allLessons.push({ unitId, lessonId: lid }));
  });

  const totalLessons = allLessons.length || 1;
  const completedCount = Object.keys(student.completedLessons).length;
  const completionRate = Math.round((completedCount / totalLessons) * 100);
  const scores = Object.values(student.lessonScores);
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const attendanceDays = Object.entries(student.attendance);
  const presentDays = attendanceDays.filter(([_, v]) => v === 'present' || v === 'late').length;
  const attendanceRate = attendanceDays.length > 0 ? Math.round((presentDays / attendanceDays.length) * 100) : 100;

  return { completedCount, totalLessons, completionRate, avgScore, attendanceRate, presentDays, totalAttendanceDays: attendanceDays.length };
}

// ============================================================================
// RENDER: CLASSES HUB (All Classes page)
// ============================================================================

function renderClassesHub() {
  let html = `
    <div class="cp-hub-header">
      <h3 class="cp-hub-title">${en('classProfile.hubTitle')}</h3>
      <button class="cp-btn cp-btn-primary" id="cp-new-class-btn">${en('classProfile.newClassBtn')}</button>
    </div>
  `;

  if (allClasses.length === 0) {
    html += `
      <div class="cp-empty">
        <div class="cp-empty-icon">🏫</div>
        <div class="cp-empty-text">${en('classProfile.noClasses')}</div>
        <div class="cp-empty-hint">${en('classProfile.noClassesHint')}</div>
      </div>
    `;
  } else {
    html += `<div class="cp-class-grid">`;
    allClasses.forEach(cls => {
      const studentCount = cls.students.length;
      const scores = [];
      cls.students.forEach(s => Object.values(s.lessonScores).forEach(sc => scores.push(sc)));
      const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const totalLessons = cls.students.reduce((sum, s) => sum + Object.keys(s.completedLessons).length, 0);
      const isActive = activeClass?.id === cls.id;

      html += `
        <div class="cp-class-card ${isActive ? 'active' : ''}" data-class-id="${cls.id}">
          <div class="cp-class-card-accent" style="background: ${cls.color}"></div>
          <div class="cp-class-card-body">
            <div class="cp-class-card-top">
              <span class="cp-class-card-name">${escapeHtml(cls.className || en('classProfile.unnamedClass'))}</span>
              <div class="cp-class-card-actions">
                <button class="cp-icon-btn" data-action="duplicate" data-class-id="${cls.id}" title="${en('classProfile.duplicateClass')}">📋</button>
                <button class="cp-icon-btn danger" data-action="delete-class" data-class-id="${cls.id}" title="${en('classProfile.deleteClass')}">🗑</button>
              </div>
            </div>
            <div class="cp-class-card-teacher">${escapeHtml(cls.teacherName || en('classProfile.noTeacher'))}</div>
            <div class="cp-class-card-stats">
              <span class="cp-class-stat">👩‍🎓 ${en('classProfile.studentCount', { count: studentCount })}</span>
              <span class="cp-class-stat">📚 ${en('classProfile.lessonsCount', { count: totalLessons })}</span>
              <span class="cp-class-stat">📊 ${en('classProfile.avgScore', { score: avgScore })}</span>
            </div>
            <div class="cp-class-card-meta">
              <span>${escapeHtml(cls.academicYear)}</span>
              ${isActive ? `<span class="cp-active-badge">${en('classProfile.activeBadge')}</span>` : ''}
            </div>
          </div>
        </div>
      `;
    });
    html += `</div>`;
  }

  // New class modal (hidden by default)
  html += `
    <div class="cp-modal-backdrop db-hidden" id="cp-new-class-modal">
      <div class="cp-modal">
        <h3 class="cp-modal-title">${en('classProfile.createClassTitle')}</h3>
        <div class="cp-modal-field">
          <label>${en('classProfile.classNameLabel')}</label>
          <input class="cp-input" id="cp-nc-name" placeholder="${en('classProfile.classNamePlaceholder')}" maxlength="50" />
        </div>
        <div class="cp-modal-field">
          <label>${en('classProfile.teacherNameLabel')}</label>
          <input class="cp-input" id="cp-nc-teacher" placeholder="${en('classProfile.teacherNamePlaceholder')}" maxlength="50" />
        </div>
        <div class="cp-modal-actions">
          <button class="cp-btn cp-btn-ghost" id="cp-nc-cancel">${en('classProfile.cancelBtn')}</button>
          <button class="cp-btn cp-btn-primary" id="cp-nc-create">${en('classProfile.createClassBtn')}</button>
        </div>
      </div>
    </div>
  `;

  return html;
}

function attachHubListeners(container) {
  // New class → show modal
  container.querySelector('#cp-new-class-btn')?.addEventListener('click', () => {
    const modal = container.querySelector('#cp-new-class-modal');
    if (modal) {
      modal.classList.remove('db-hidden');
      setTimeout(() => container.querySelector('#cp-nc-name')?.focus(), 50);
    }
  });

  // Cancel modal
  container.querySelector('#cp-nc-cancel')?.addEventListener('click', () => {
    container.querySelector('#cp-new-class-modal').classList.add('db-hidden');
  });

  // Backdrop click
  container.querySelector('#cp-new-class-modal')?.addEventListener('click', (e) => {
    if (/** @type {HTMLElement} */(e.target).id === 'cp-new-class-modal') {
      /** @type {HTMLElement} */(e.target).classList.add('db-hidden');
    }
  });

  // Create class
  const doCreate = () => {
    const name = /** @type {HTMLInputElement} */ (container.querySelector('#cp-nc-name'))?.value?.trim();
    const teacher = /** @type {HTMLInputElement} */ (container.querySelector('#cp-nc-teacher'))?.value?.trim();
    if (!name) { container.querySelector('#cp-nc-name')?.focus(); return; }
    const newClass = createNewClass(name, teacher);
    if (newClass) {
      switchToClass(newClass.id);
      currentView = 'roster';
      renderView();
    }
  };
  container.querySelector('#cp-nc-create')?.addEventListener('click', doCreate);
  container.querySelector('#cp-nc-name')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') doCreate(); });
  container.querySelector('#cp-nc-teacher')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') doCreate(); });

  // Class card clicks → open that class
  container.querySelectorAll('.cp-class-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (/** @type {HTMLElement} */ (e.target).closest('.cp-icon-btn')) return;
      const id = /** @type {HTMLElement} */(card).dataset.classId;
      switchToClass(id);
      currentView = 'roster';
      renderView();
    });
  });

  // Action buttons (duplicate / delete)
  container.querySelectorAll('.cp-icon-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = /** @type {HTMLElement} */(btn).dataset.action;
      const classId = /** @type {HTMLElement} */(btn).dataset.classId;

      if (action === 'duplicate') {
        duplicateClass(classId);
        renderView();
      } else if (action === 'delete-class') {
        const cls = allClasses.find(c => c.id === classId);
        if (cls && confirm(en('classProfile.confirmDeleteClass', { name: cls.className, count: cls.students.length }))) {
          deleteClass(classId);
          renderView();
        }
      }
    });
  });
}

// ============================================================================
// RENDER: ROSTER TAB
// ============================================================================

function renderRosterTab() {
  if (!activeClass) return `<div class="cp-empty"><div class="cp-empty-text">${en('classProfile.noClassSelected')}</div></div>`;
  const today = new Date().toISOString().split('T')[0];

  let html = `
    <div class="cp-add-bar">
      <input class="cp-input" id="cp-add-first" type="text" placeholder="${en('classProfile.firstNamePlaceholder')}" maxlength="30" />
      <input class="cp-input" id="cp-add-last" type="text" placeholder="${en('classProfile.lastNamePlaceholder')}" maxlength="30" />
      <button class="cp-btn cp-btn-primary" id="cp-add-btn">${en('classProfile.addBtn')}</button>
    </div>
    <div class="cp-count-bar">
      <span class="cp-count">${en('classProfile.studentsLabel')} <strong>${activeClass.students.length}</strong> / ${MAX_STUDENTS}</span>
      <button class="cp-btn cp-btn-ghost cp-btn-sm" id="cp-sync-all-btn" title="${en('classProfile.syncProgressTitle')}">${en('classProfile.syncProgress')}</button>
    </div>
    <div class="cp-student-list">
  `;

  if (activeClass.students.length === 0) {
    html += `
      <div class="cp-empty">
        <div class="cp-empty-icon">👩‍🎓</div>
        <div class="cp-empty-text">${en('classProfile.noStudents')}</div>
        <div class="cp-empty-hint">${en('classProfile.noStudentsHint')}</div>
      </div>
    `;
  } else {
    activeClass.students.forEach(student => {
      const firstName = student.firstName || '';
      const lastName = student.lastName || '';
      const initials = (firstName[0] || '?') + (lastName[0] || '?');
      const progress = getStudentProgress(student);
      const todayAtt = student.attendance[today] || '';
      const avatarClass = student.gender === 'F' ? ' female' : '';
      const safeName = escapeHtml(firstName + ' ' + lastName);
      const safeNick = student.nickname ? ` (${escapeHtml(student.nickname)})` : '';

      html += `
        <div class="cp-student-card ${activeStudentId === student.id ? 'active' : ''}" data-id="${student.id}">
          <div class="cp-student-avatar${avatarClass}">${escapeHtml(initials.toUpperCase())}</div>
          <div class="cp-student-info">
            <div class="cp-student-name">${safeName}${safeNick}</div>
            <div class="cp-student-meta">${en('classProfile.studentMeta', { level: student.level, lessons: progress.completedCount, score: progress.avgScore })}</div>
          </div>
          <div class="cp-student-stats">
            <span class="cp-stat-pill xp">${en('classProfile.xpLabel', { xp: student.xp })}</span>
            <span class="cp-stat-pill level">${en('classProfile.levelLabel', { level: student.level })}</span>
          </div>
          <div class="cp-att-btns">
            <button class="cp-att-btn att-present ${todayAtt === 'present' ? 'active' : ''}" data-sid="${student.id}" data-att="present" title="${en('classProfile.attPresent')}">✓</button>
            <button class="cp-att-btn att-absent ${todayAtt === 'absent' ? 'active' : ''}" data-sid="${student.id}" data-att="absent" title="${en('classProfile.attAbsent')}">✗</button>
            <button class="cp-att-btn att-late ${todayAtt === 'late' ? 'active' : ''}" data-sid="${student.id}" data-att="late" title="${en('classProfile.attLate')}">⏱</button>
          </div>
        </div>
      `;
    });
  }

  html += `</div>`;

  if (activeStudentId) {
    const student = getStudent(activeStudentId);
    if (student) html += renderStudentDetail(student);
  }

  return html;
}

function renderStudentDetail(student) {
  const progress = getStudentProgress(student);

  return `
    <div class="cp-detail" id="cp-student-detail">
      <div class="cp-detail-header">
        <span class="cp-detail-name">📋 ${escapeHtml(student.firstName)} ${escapeHtml(student.lastName)}</span>
        <div class="cp-stat-badges">
          <button class="cp-btn cp-btn-ghost cp-btn-sm" id="cp-save-student" data-id="${student.id}">${en('classProfile.saveBtn')}</button>
          <button class="cp-btn cp-btn-danger cp-btn-sm" id="cp-delete-student" data-id="${student.id}">${en('classProfile.deleteBtn')}</button>
        </div>
      </div>

      <div class="cp-detail-grid">
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldFirstName')}</span>
          <input class="cp-field-value" id="cp-f-first" value="${escapeHtml(student.firstName)}" maxlength="30" />
        </div>
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldLastName')}</span>
          <input class="cp-field-value" id="cp-f-last" value="${escapeHtml(student.lastName)}" maxlength="30" />
        </div>
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldNickname')}</span>
          <input class="cp-field-value" id="cp-f-nick" value="${escapeHtml(student.nickname || '')}" maxlength="20" />
        </div>
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldAge')}</span>
          <input class="cp-field-value" id="cp-f-age" type="number" min="5" max="99" value="${student.age || ''}" />
        </div>
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldGender')}</span>
          <select class="cp-field-value" id="cp-f-gender">
            <option value="" ${student.gender === '' ? 'selected' : ''}>—</option>
            <option value="M" ${student.gender === 'M' ? 'selected' : ''}>${en('classProfile.genderMale')}</option>
            <option value="F" ${student.gender === 'F' ? 'selected' : ''}>${en('classProfile.genderFemale')}</option>
          </select>
        </div>
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldProficiency')}</span>
          <select class="cp-field-value" id="cp-f-prof">
            ${PROFICIENCY_LEVELS.map(p => `<option value="${p}" ${student.proficiency === p ? 'selected' : ''}>${en('classProfile.prof' + p.replace(/[^a-zA-Z]/g, '')) || p}</option>`).join('')}
          </select>
        </div>
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldXP')}</span>
          <input class="cp-field-value" id="cp-f-xp" type="number" min="0" value="${student.xp}" />
        </div>
        <div class="cp-field">
          <span class="cp-field-label">${en('classProfile.fieldLevel')}</span>
          <input class="cp-field-value" id="cp-f-level" type="number" min="1" max="20" value="${student.level}" />
        </div>
      </div>

      <div class="cp-field cp-field-spacing">
        <span class="cp-field-label">${en('classProfile.fieldNotes')}</span>
        <textarea class="cp-notes-area" id="cp-f-notes" placeholder="${en('classProfile.notesPlaceholder')}">${escapeHtml(student.notes || '')}</textarea>
      </div>

      <div class="cp-progress-section">
        <h4>${en('classProfile.progressOverview')}</h4>
        <div class="cp-progress-row">
          <span class="cp-progress-label">${en('classProfile.progressLessons')}</span>
          <div class="cp-progress-bar-wrap">
            <div class="cp-progress-bar-fill" style="width: ${progress.completionRate}%"></div>
          </div>
          <span class="cp-progress-value">${progress.completionRate}%</span>
        </div>
        <div class="cp-progress-row">
          <span class="cp-progress-label">${en('classProfile.progressAvgScore')}</span>
          <div class="cp-progress-bar-wrap">
            <div class="cp-progress-bar-fill green" style="width: ${progress.avgScore}%"></div>
          </div>
          <span class="cp-progress-value">${progress.avgScore}%</span>
        </div>
        <div class="cp-progress-row">
          <span class="cp-progress-label">${en('classProfile.progressAttendance')}</span>
          <div class="cp-progress-bar-wrap">
            <div class="cp-progress-bar-fill gold" style="width: ${progress.attendanceRate}%"></div>
          </div>
          <span class="cp-progress-value">${progress.attendanceRate}%</span>
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// RENDER: ANALYTICS TAB
// ============================================================================

function renderAnalyticsTab() {
  const analytics = getClassAnalytics();
  if (!analytics) {
    return `
      <div class="cp-empty">
        <div class="cp-empty-icon">📊</div>
        <div class="cp-empty-text">${en('classProfile.noData')}</div>
        <div class="cp-empty-hint">${en('classProfile.noDataHint')}</div>
      </div>
    `;
  }

  let html = `
    <div class="cp-analytics-grid">
      <div class="cp-analytics-card"><div class="cp-analytics-card-label">${en('classProfile.totalStudents')}</div><div class="cp-analytics-card-value purple">${analytics.totalStudents}</div></div>
      <div class="cp-analytics-card"><div class="cp-analytics-card-label">${en('classProfile.analyticsAvgScore')}</div><div class="cp-analytics-card-value green">${analytics.avgScore}%</div></div>
      <div class="cp-analytics-card"><div class="cp-analytics-card-label">${en('classProfile.analyticsAvgXP')}</div><div class="cp-analytics-card-value gold">${analytics.avgXP}</div></div>
      <div class="cp-analytics-card"><div class="cp-analytics-card-label">${en('classProfile.analyticsAvgLevel')}</div><div class="cp-analytics-card-value purple">${analytics.avgLevel}</div></div>
      <div class="cp-analytics-card"><div class="cp-analytics-card-label">${en('classProfile.analyticsAvgLessons')}</div><div class="cp-analytics-card-value green">${analytics.avgLessons}</div></div>
      <div class="cp-analytics-card"><div class="cp-analytics-card-label">${en('classProfile.analyticsTodayAtt')}</div><div class="cp-analytics-card-value ${analytics.unmarkedToday > 0 ? 'red' : 'green'}">${analytics.presentToday} / ${analytics.totalStudents}</div></div>
    </div>
  `;

  if (analytics.topPerformers.length > 0) {
    html += `<div class="cp-section-title">${en('classProfile.topPerformers')}</div><div class="cp-mini-list">`;
    analytics.topPerformers.forEach((s, i) => {
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '  ';
      html += `<div class="cp-mini-list-item"><span class="cp-mini-list-name">${medal} ${escapeHtml(s.firstName)} ${escapeHtml(s.lastName)}</span><span class="cp-mini-list-value text-warning">${en('classProfile.xpLabel', { xp: s.xp })}</span></div>`;
    });
    html += `</div>`;
  }

  if (analytics.struggling.length > 0) {
    html += `<div class="cp-section-title">${en('classProfile.needAttention')}</div><div class="cp-mini-list">`;
    analytics.struggling.forEach(s => {
      const scores = Object.values(s.lessonScores);
      const avg = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      html += `<div class="cp-mini-list-item"><span class="cp-mini-list-name">${escapeHtml(s.firstName)} ${escapeHtml(s.lastName)}</span><span class="cp-mini-list-value text-error">${en('classProfile.avgScore', { score: avg })}</span></div>`;
    });
    html += `</div>`;
  }

  html += `<div class="cp-section-title">${en('classProfile.proficiencyDist')}</div><div class="cp-mini-list">`;
  for (const [level, count] of Object.entries(analytics.profDist)) {
    html += `<div class="cp-mini-list-item"><span class="cp-mini-list-name">${en('classProfile.prof' + level.replace(/[^a-zA-Z]/g, '')) || escapeHtml(level)}</span><span class="cp-mini-list-value text-primary-color">${count}</span></div>`;
  }
  html += `</div>`;

  return html;
}

// ============================================================================
// RENDER: SETTINGS TAB
// ============================================================================

function renderSettingsTab() {
  if (!activeClass) return '';
  return `
    <div class="cp-settings-group">
      <h4>${en('classProfile.classInfo')}</h4>
      <div class="cp-settings-field">
        <label>${en('classProfile.classNameLabel')}</label>
        <input class="cp-input" id="cp-s-classname" value="${escapeHtml(activeClass.className)}" placeholder="${en('classProfile.classNamePlaceholder')}" />
      </div>
      <div class="cp-settings-field">
        <label>${en('classProfile.teacherNameLabel')}</label>
        <input class="cp-input" id="cp-s-teacher" value="${escapeHtml(activeClass.teacherName)}" placeholder="${en('classProfile.teacherNamePlaceholder')}" />
      </div>
      <div class="cp-settings-field">
        <label>${en('classProfile.academicYearLabel')}</label>
        <input class="cp-input" id="cp-s-year" value="${escapeHtml(activeClass.academicYear)}" placeholder="${en('classProfile.academicYearPlaceholder')}" />
      </div>
      <div class="cp-settings-field">
        <label>${en('classProfile.classColorLabel')}</label>
        <div class="cp-color-picker" id="cp-color-picker">
          ${CLASS_COLORS.map(c => `<button class="cp-color-swatch ${activeClass.color === c ? 'active' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
        </div>
      </div>
      <div class="cp-settings-field">
        <label>${en('classProfile.classNotesLabel')}</label>
        <textarea class="cp-notes-area" id="cp-s-notes" placeholder="${en('classProfile.classNotesPlaceholder')}">${escapeHtml(activeClass.notes || '')}</textarea>
      </div>
      <button class="cp-btn cp-btn-primary" id="cp-save-settings">${en('classProfile.saveClassInfo')}</button>
    </div>

    <div class="cp-settings-group">
      <h4>${en('classProfile.dataManagement')}</h4>
      <div class="cp-export-btns">
        <button class="cp-btn cp-btn-ghost" id="cp-export-json">${en('classProfile.exportJSON')}</button>
        <button class="cp-btn cp-btn-ghost" id="cp-export-csv">${en('classProfile.exportCSV')}</button>
        <button class="cp-btn cp-btn-danger" id="cp-clear-all">${en('classProfile.clearStudents')}</button>
      </div>
    </div>

    <div class="cp-settings-group">
      <h4>${en('classProfile.infoTitle')}</h4>
      <div class="text-meta text-muted">
        <div>${en('classProfile.infoStudents')} ${activeClass.students.length}</div>
        <div>${en('classProfile.infoCreated')} ${new Date(activeClass.createdAt).toLocaleDateString()}</div>
        <div>${en('classProfile.infoUpdated')} ${new Date(activeClass.updatedAt).toLocaleDateString()}</div>
        <div>${en('classProfile.infoAutosave')} ${en('classProfile.infoAutosaveInterval', { seconds: AUTOSAVE_DEBOUNCE_MS / 1000 })}</div>
        <div>${en('classProfile.infoTotalClasses')} ${allClasses.length} / ${MAX_CLASSES}</div>
      </div>
    </div>
  `;
}

// ============================================================================
// PANEL LIFECYCLE
// ============================================================================

function createPanelDOM() {
  if (panelEl) return;

  const overlay = document.createElement('div');
  overlay.className = 'cp-overlay';
  overlay.id = 'cp-overlay';
  overlay.addEventListener('click', () => closeClassProfile());

  const panel = document.createElement('div');
  panel.className = 'cp-panel';
  panel.id = 'cp-panel';

  panel.innerHTML = `
    <div class="cp-header">
      <div class="cp-header-left">
        <div class="cp-header-icon">🏫</div>
        <div>
          <div class="cp-header-title" id="cp-header-title">${en('classProfile.hubTitle')}</div>
          <div class="cp-header-subtitle" id="cp-header-subtitle">${en('classProfile.teacherDashboard')}</div>
        </div>
      </div>
      <span class="cp-save-indicator" id="cp-save-ind"></span>
      <button class="cp-close-btn" id="cp-close-btn">✕</button>
    </div>
    <div class="cp-nav-bar" id="cp-nav-bar"></div>
    <div class="cp-content" id="cp-content"></div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(panel);
  panelEl = panel;

  panel.querySelector('#cp-close-btn').addEventListener('click', closeClassProfile);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      if (currentView !== 'hub' && activeClass) {
        currentView = 'hub';
        activeStudentId = null;
        renderView();
      } else {
        closeClassProfile();
      }
    }
  });
}

function renderView() {
  if (!panelEl) return;
  const content = panelEl.querySelector('#cp-content');
  const navBar = /** @type {HTMLElement} */ (panelEl.querySelector('#cp-nav-bar'));
  const titleEl = panelEl.querySelector('#cp-header-title');
  const subtitleEl = panelEl.querySelector('#cp-header-subtitle');
  if (!content || !navBar) return;

  if (currentView === 'hub' || !activeClass) {
    // ── HUB VIEW ──
    titleEl.textContent = en('classProfile.hubTitle');
    subtitleEl.textContent = en('classProfile.hubSubtitle', { count: allClasses.length });
    navBar.innerHTML = '';
    navBar.style.display = 'none';
    content.innerHTML = renderClassesHub();
    attachHubListeners(content);
  } else {
    // ── CLASS DETAIL VIEW ──
    titleEl.textContent = activeClass.className || en('classProfile.classDetails');
    subtitleEl.textContent = en('classProfile.classSubtitle', { count: activeClass.students.length, year: activeClass.academicYear });
    navBar.style.display = 'flex';
    navBar.innerHTML = `
      <button class="cp-nav-back" id="cp-back-to-hub" title="${en('classProfile.backAllClasses')}">${en('classProfile.backAllClasses')}</button>
      <div class="cp-tabs-inline">
        <div class="cp-tab ${currentView === 'roster' ? 'active' : ''}" data-tab="roster">${en('classProfile.tabRoster')}</div>
        <div class="cp-tab ${currentView === 'analytics' ? 'active' : ''}" data-tab="analytics">${en('classProfile.tabAnalytics')}</div>
        <div class="cp-tab ${currentView === 'settings' ? 'active' : ''}" data-tab="settings">${en('classProfile.tabSettings')}</div>
      </div>
    `;

    navBar.querySelector('#cp-back-to-hub')?.addEventListener('click', () => {
      currentView = 'hub';
      activeStudentId = null;
      renderView();
    });

    navBar.querySelectorAll('.cp-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        currentView = /** @type {'roster'|'analytics'|'settings'} */ (/** @type {HTMLElement} */(tab).dataset.tab);
        activeStudentId = null;
        renderView();
      });
    });

    switch (currentView) {
      case 'roster':
        content.innerHTML = renderRosterTab();
        attachRosterListeners(content);
        break;
      case 'analytics':
        content.innerHTML = renderAnalyticsTab();
        break;
      case 'settings':
        content.innerHTML = renderSettingsTab();
        attachSettingsListeners(content);
        break;
    }
  }
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function attachRosterListeners(container) {
  const addBtn = container.querySelector('#cp-add-btn');
  const firstInput = /** @type {HTMLInputElement} */ (container.querySelector('#cp-add-first'));
  const lastInput = /** @type {HTMLInputElement} */ (container.querySelector('#cp-add-last'));

  if (addBtn) {
    const doAdd = () => {
      const first = firstInput?.value?.trim();
      const last = lastInput?.value?.trim();
      if (!first) { firstInput?.focus(); return; }
      if (!last) { lastInput?.focus(); return; }
      const newStudent = createStudent(first, last);
      if (newStudent) {
        activeStudentId = newStudent.id;
        renderView();
      }
    };
    addBtn.addEventListener('click', doAdd);
    [firstInput, lastInput].forEach(input => {
      if (input) input.addEventListener('keydown', (e) => { if (e.key === 'Enter') doAdd(); });
    });
  }

  container.querySelectorAll('.cp-student-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (/** @type {HTMLElement} */ (e.target).closest('.cp-att-btn')) return;
      const id = /** @type {HTMLElement} */(card).dataset.id;
      activeStudentId = activeStudentId === id ? null : id;
      renderView();
    });
  });

  container.querySelectorAll('.cp-att-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      markAttendance(/** @type {HTMLElement} */(btn).dataset.sid, /** @type {HTMLElement} */(btn).dataset.att);
      renderView();
    });
  });

  container.querySelector('#cp-sync-all-btn')?.addEventListener('click', () => {
    if (activeStudentId) {
      syncProgressToStudent(activeStudentId);
      renderView();
    } else {
      alert(en('classProfile.selectStudentFirst'));
    }
  });

  container.querySelector('#cp-save-student')?.addEventListener('click', function () {
    saveStudentFromForm(/** @type {HTMLElement} */(this).dataset.id);
  });

  container.querySelector('#cp-delete-student')?.addEventListener('click', function () {
    const id = /** @type {HTMLElement} */(this).dataset.id;
    const student = getStudent(id);
    if (student && confirm(en('classProfile.confirmDeleteStudent', { name: student.firstName + ' ' + student.lastName }))) {
      deleteStudent(id);
      renderView();
    }
  });

  const detailEl = container.querySelector('#cp-student-detail');
  if (detailEl) {
    detailEl.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('change', () => {
        const id = /** @type {HTMLElement} */(container.querySelector('#cp-save-student'))?.dataset?.id;
        if (id) saveStudentFromForm(id);
      });
    });
  }
}

function saveStudentFromForm(id) {
  const container = panelEl?.querySelector('#cp-content');
  if (!container) return;
  const getValue = (sel) => /** @type {HTMLInputElement} */ (container.querySelector(sel))?.value ?? '';

  updateStudent(id, {
    firstName: getValue('#cp-f-first').trim() || en('classProfile.unknown'),
    lastName: getValue('#cp-f-last').trim() || '',
    nickname: getValue('#cp-f-nick').trim(),
    age: parseInt(getValue('#cp-f-age')) || null,
    gender: getValue('#cp-f-gender'),
    proficiency: getValue('#cp-f-prof'),
    xp: parseInt(getValue('#cp-f-xp')) || 0,
    level: parseInt(getValue('#cp-f-level')) || 1,
    notes: getValue('#cp-f-notes'),
  });

  showSaveIndicator();
}

function attachSettingsListeners(container) {
  container.querySelector('#cp-save-settings')?.addEventListener('click', () => {
    activeClass.className = /** @type {HTMLInputElement} */ (container.querySelector('#cp-s-classname'))?.value || '';
    activeClass.teacherName = /** @type {HTMLInputElement} */ (container.querySelector('#cp-s-teacher'))?.value || '';
    activeClass.academicYear = /** @type {HTMLInputElement} */ (container.querySelector('#cp-s-year'))?.value || '';
    activeClass.notes = /** @type {HTMLTextAreaElement} */ (container.querySelector('#cp-s-notes'))?.value || '';
    saveAll();
    showSaveIndicator();
    renderView();
  });

  container.querySelectorAll('.cp-color-swatch').forEach(btn => {
    btn.addEventListener('click', () => {
      activeClass.color = /** @type {HTMLElement} */(btn).dataset.color;
      container.querySelectorAll('.cp-color-swatch').forEach(s => s.classList.toggle('active', s === btn));
      debouncedSave();
    });
  });

  container.querySelector('#cp-export-json')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(activeClass, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `class-${activeClass.className || 'export'}.json`);
  });

  container.querySelector('#cp-export-csv')?.addEventListener('click', () => {
    const blob = new Blob([exportCSV()], { type: 'text/csv' });
    downloadBlob(blob, `roster-${activeClass.className || 'export'}.csv`);
  });

  container.querySelector('#cp-clear-all')?.addEventListener('click', () => {
    if (confirm(en('classProfile.confirmClearStudents', { name: activeClass.className }))) {
      activeClass.students = [];
      activeStudentId = null;
      saveAll();
      currentView = 'roster';
      renderView();
    }
  });

  container.querySelectorAll('#cp-s-classname, #cp-s-teacher, #cp-s-year, #cp-s-notes').forEach(field => {
    field.addEventListener('input', () => {
      activeClass.className = /** @type {HTMLInputElement} */ (container.querySelector('#cp-s-classname'))?.value || '';
      activeClass.teacherName = /** @type {HTMLInputElement} */ (container.querySelector('#cp-s-teacher'))?.value || '';
      activeClass.academicYear = /** @type {HTMLInputElement} */ (container.querySelector('#cp-s-year'))?.value || '';
      activeClass.notes = /** @type {HTMLTextAreaElement} */ (container.querySelector('#cp-s-notes'))?.value || '';
      debouncedSave();
    });
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportCSV() {
  const headers = ['First Name', 'Last Name', 'Nickname', 'Age', 'Gender', 'Proficiency', 'XP', 'Level', 'Streak', 'Lessons Completed', 'Avg Score %', 'Notes'];
  const rows = (activeClass?.students || []).map(s => {
    const scores = Object.values(s.lessonScores);
    const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    return [
      s.firstName, s.lastName, s.nickname || '', s.age || '', s.gender || '',
      s.proficiency, s.xp, s.level, s.streak,
      Object.keys(s.completedLessons).length, avgScore,
      (s.notes || '').replace(/"/g, '""'),
    ].map(v => `"${v}"`).join(',');
  });
  return [headers.join(','), ...rows].join('\n');
}

// ============================================================================
// PUBLIC API
// ============================================================================

export function openClassProfile() {
  if (!AppState.modes.teacher) {
    console.warn('⚠️ Class Profile is only available in Teacher Mode');
    return;
  }

  if (!allClasses.length && !activeClass) loadAllClasses();
  createPanelDOM();

  isOpen = true;
  currentView = activeClass ? 'roster' : 'hub';
  document.body.classList.add('no-scrollbar');

  renderView();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.getElementById('cp-overlay')?.classList.add('open');
      panelEl?.classList.add('open');
    });
  });
}

export function closeClassProfile() {
  isOpen = false;
  document.body.classList.remove('no-scrollbar');
  if (activeClass) saveAll();
  document.getElementById('cp-overlay')?.classList.remove('open');
  panelEl?.classList.remove('open');
}

export function isClassProfileOpen() {
  return isOpen;
}

export function initClassProfile() {
  loadAllClasses();

  if (!_subscribed) {
    _subscribed = true;
    subscribe((path) => {
      if (!activeStudentId || !activeClass || !AppState.modes.teacher) return;
      if (path === 'progress.completedLessons' ||
        path === 'progress.completedUnits' ||
        path === 'session.xp' ||
        path === 'session.score') {
        syncProgressToStudent(activeStudentId);
      }
    });
  }

  console.log('✅ Class Profile initialized (multi-classroom v2)');
}

export function getClassData() {
  return activeClass;
}

export function getActiveStudentId() {
  return activeStudentId;
}

export function setActiveStudent(id) {
  activeStudentId = id;
}

// Window exports
if (typeof window !== 'undefined') {
  window.openClassProfile = openClassProfile;
  window.closeClassProfile = closeClassProfile;
}
