/**
 * dialogue-tile.js - Tile 3: Lesson Dialogue
 * ============================================
 * Chat-style dialogue practice with full pedagogical feature set:
 * - EN-UZ 3-state toggle (Natural UZ / Mirror / EN) — RULE E11
 * - Contrastive Turns + Discovery Popup — MANDATORY after every dialogue
 * - G1: Vanishing Script (Full / Faded / Blind)
 * - G2: Thinking Pressure (800ms vanish + 2s timer for Stage 3.1 only)
 * - G3: Grammar Flood (dotted underline highlighting)
 * - G4: Mastery State (mastered lines lose Uzbek, get green accent)
 */

import {
  getTileContainer,
  clearTileContainer,
  createButton,
  getCurrentUnitId,
  getCurrentLessonId,
  awardPoints,
  addMaxScore
} from './tile-utils.js';
import { highlightGrammarTokens } from './dialogue-practice-tile.js';
import { STATES } from '../utils/constants.js';
import { transitionToTile, setState } from '../core/navigation.js';
import { uz, en } from '../core/i18n.js';
import { createInstructionBanner } from '../components/instruction-banner.js';
import { createDialogueSettingsPanel } from '../components/dialogue-settings-panel.js';
import { showCoachMark } from '../components/feature-coach-mark.js';
import { isFeatureUnlocked, FEATURE_IDS, addMistake } from '../state/app-state.js';
import { playCorrectSound, playWrongSound } from '../utils/audio.js';
import { escapeHtml } from '../utils/dom.js';

import {
  LANG_STATES,
  buildMirrorHtml,
  createGlobalMirrorToggle
} from '../utils/mirror-toggle.js';

import {
  renderChunk,
  markAsMastered,
  isMastered,
  getChunkDisplayMode
} from '../utils/language-display.js';

// ============================
// MASTERY PERSISTENCE (G4)
// ============================
const MASTERY_STORAGE_KEY = 'dialogue_mastery_state';

function getMasteryState() {
  try {
    return JSON.parse(localStorage.getItem(MASTERY_STORAGE_KEY) || '{}');
  } catch { return {}; }
}

function setLineMastered(dialogueId, lineIndex) {
  const state = getMasteryState();
  if (!state[dialogueId]) state[dialogueId] = {};
  state[dialogueId][lineIndex] = true;
  localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(state));
}

function isLineMastered(dialogueId, lineIndex) {
  const state = getMasteryState();
  return !!state[dialogueId]?.[lineIndex];
}

// ============================
// VANISHING SCRIPT STATE (G1)
// ============================
const VANISH_STORAGE_KEY = 'dialogue_vanish_mode';
const VANISH_MODES = ['full', 'faded', 'blind'];

function getVanishMode() {
  return localStorage.getItem(VANISH_STORAGE_KEY) || 'full';
}

function setVanishMode(mode) {
  localStorage.setItem(VANISH_STORAGE_KEY, mode);
}

// ============================
// CSS INJECTION — Phase 7.5: External CSS files
// ============================
let cssInjected = false;
function injectDialogueCSS() {
  if (cssInjected) return;
  cssInjected = true;

  // Load external stylesheet (Phase 7.5)
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'src/styles/dialogue.css';
  document.head.appendChild(link);
}

// ============================
// GRAMMAR FLOOD HELPER (G3)
// ============================
function applyGrammarFlood(text, grammarFocus) {
  if (!grammarFocus || !text) return text;

  // grammarFocus can be a string like "present_continuous" or array
  const focusTerms = Array.isArray(grammarFocus) ? grammarFocus : [grammarFocus];

  // Common grammar pattern keywords to highlight
  const patterns = [];
  focusTerms.forEach(focus => {
    const lower = focus.toLowerCase();
    if (lower.includes('continuous') || lower.includes('progressive')) {
      patterns.push(/\b(am|is|are)\b/gi);
      patterns.push(/\b(\w+ing)\b/gi);
    }
    if (lower.includes('plural')) {
      patterns.push(/\b(\w+s)\b/gi);
    }
    if (lower.includes('negative') || lower.includes('negation')) {
      patterns.push(/\b(don't|doesn't|isn't|aren't|not|no)\b/gi);
    }
    if (lower.includes('interrogative') || lower.includes('question')) {
      patterns.push(/\b(do|does|did|is|are|am|was|were|have|has|can|will|would|should)\b/gi);
    }
    if (lower.includes('possessive')) {
      patterns.push(/\b(my|your|his|her|its|our|their|mine|yours)\b/gi);
    }
    if (lower.includes('demonstrative')) {
      patterns.push(/\b(this|that|these|those)\b/gi);
    }
    if (lower.includes('exist') || lower.includes('there')) {
      patterns.push(/\b(there\s+(?:is|are|was|were))\b/gi);
      patterns.push(/\b(have|has)\b/gi);
    }
  });

  if (patterns.length === 0) return text;

  let result = text;
  patterns.forEach(pattern => {
    result = result.replace(pattern, '<span class="grammar-flood">$1</span>');
  });
  return result;
}

// ============================
// CONTRASTIVE TURN RENDERER
// ============================
function renderContrastiveTurns(contrastiveTurns, container) {
  if (!contrastiveTurns || contrastiveTurns.length === 0) return;

  contrastiveTurns.forEach(ct => {
    const ctSection = document.createElement('div');
    ctSection.className = 'contrastive-turn-section';

    // Header
    const ctHeader = document.createElement('div');
    ctHeader.className = 'ct-header';
    ctHeader.textContent = `\u{1F50D} ${ct.focus || uz('dialogue.noticeDifference')}`;
    ctSection.appendChild(ctHeader);

    // Speaker A (blue / Form A)
    if (ct.speaker_a) {
      const lineA = document.createElement('div');
      lineA.className = 'ct-line-a';
      lineA.innerHTML = `<strong class="dt-ct-speaker-a">${escapeHtml(ct.speaker_a.speaker || ct.speaker_a.name || 'A')}:</strong> <span class="discovery-blue">${escapeHtml(ct.speaker_a.text || ct.speaker_a.line || '')}</span>`;
      ctSection.appendChild(lineA);
    }

    // Speaker B (red / Form B)
    if (ct.speaker_b) {
      const lineB = document.createElement('div');
      lineB.className = 'ct-line-b';
      lineB.innerHTML = `<strong class="dt-ct-speaker-b">${escapeHtml(ct.speaker_b.speaker || ct.speaker_b.name || 'B')}:</strong> <span class="discovery-red">${escapeHtml(ct.speaker_b.text || ct.speaker_b.line || '')}</span>`;
      ctSection.appendChild(lineB);
    }

    // "Discover" button
    const discoverBtn = document.createElement('button');
    discoverBtn.className = 'ct-discover-btn';
    discoverBtn.textContent = uz('dialogue.discoverPattern');

    // §1.2 — Register max score for interactive discovery (10 pts per contrastive turn)
    addMaxScore(10);

    discoverBtn.addEventListener('click', () => {
      showDiscoveryPopup(ct);
      // Points now awarded INSIDE popup after interactive steps complete (§4.4)
    });

    ctSection.appendChild(discoverBtn);
    container.appendChild(ctSection);
  });
}

function showDiscoveryPopup(ct) {
  const overlay = document.createElement('div');
  overlay.className = 'discovery-popup-overlay';

  const popup = document.createElement('div');
  popup.className = 'discovery-popup';

  // ── Step indicator ──
  const stepIndicator = document.createElement('div');
  stepIndicator.className = 'discovery-step-indicator';
  const stepDots = [];
  for (let s = 0; s < 3; s++) {
    const dot = document.createElement('div');
    dot.className = `discovery-step-dot ${s === 0 ? 'dt-step-active' : 'dt-step-pending'}`;
    stepIndicator.appendChild(dot);
    stepDots.push(dot);
  }
  popup.appendChild(stepIndicator);

  function setActiveStep(stepIdx) {
    stepDots.forEach((d, i) => {
      d.className = `discovery-step-dot ${i === stepIdx ? 'dt-step-active' : i < stepIdx ? 'dt-step-done' : 'dt-step-pending'}`;
    });
  }

  // ── Container for step content (swapped out per step) ──
  const contentArea = document.createElement('div');
  popup.appendChild(contentArea);

  overlay.appendChild(popup);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);

  // =========================
  // STEP 1: Notice (existing)
  // =========================
  function renderStep1() {
    setActiveStep(0);
    contentArea.innerHTML = '';

    const title = document.createElement('h3');
    title.className = 'discovery-title';
    title.textContent = uz('dialogue.discoveryTitle');
    contentArea.appendChild(title);

    if (ct.focus) {
      const focusEl = document.createElement('p');
      focusEl.className = 'discovery-subtitle';
      focusEl.textContent = ct.focus;
      contentArea.appendChild(focusEl);
    }

    // Blue/Red highlights (same as before)
    if (ct.highlights && Array.isArray(ct.highlights)) {
      const highlightGrid = document.createElement('div');
      highlightGrid.className = 'discovery-highlight-grid';
      ct.highlights.forEach(h => {
        const blueBox = document.createElement('div');
        blueBox.className = 'discovery-blue-box';
        blueBox.innerHTML = `<div class="dt-form-label-blue">${uz('dialogue.formA')}</div><div class="discovery-blue dt-highlight-text">${renderHighlightText(h.blue || h.form_a || '', 'blue')}</div>`;
        const redBox = document.createElement('div');
        redBox.className = 'discovery-red-box';
        redBox.innerHTML = `<div class="dt-form-label-red">${uz('dialogue.formB')}</div><div class="discovery-red dt-highlight-text">${renderHighlightText(h.red || h.form_b || '', 'red')}</div>`;
        highlightGrid.appendChild(blueBox);
        highlightGrid.appendChild(redBox);
      });
      contentArea.appendChild(highlightGrid);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'discovery-next-btn';
    nextBtn.textContent = uz('buttons.next') + ' →';
    nextBtn.classList.add('tl-uz');
    nextBtn.dataset.translation = en('buttons.next') + ' →';
    nextBtn.addEventListener('click', renderStep2);
    contentArea.appendChild(nextBtn);
  }

  // =========================
  // STEP 2: Recognize (MCQ)
  // =========================
  function renderStep2() {
    setActiveStep(1);
    contentArea.innerHTML = '';

    const title = document.createElement('h3');
    title.textContent = '🤔 ' + uz('dialogue.whatChanged');
    title.classList.add('tl-uz', 'dt-discovery-step-title');
    title.dataset.translation = '🤔 ' + en('dialogue.whatChanged');
    contentArea.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'dt-discovery-step-subtitle';
    subtitle.textContent = uz('dialogue.tapChange');
    subtitle.classList.add('tl-uz');
    subtitle.dataset.translation = en('dialogue.tapChange');
    contentArea.appendChild(subtitle);

    // Build MCQ options from highlights + distractor
    const highlights = ct.highlights || [];
    const options = [];

    // Add real highlight pairs
    highlights.forEach((h, i) => {
      const blueText = typeof h.blue === 'object' ? h.blue.text : (h.blue || h.form_a || '');
      const redText = typeof h.red === 'object' ? h.red.text : (h.red || h.form_b || '');
      if (blueText && redText) {
        options.push({ label: `"${blueText}" → "${redText}"`, correct: true, idx: i });
      }
    });

    // Generate distractor(s) from sentence words that DIDN'T change
    const lineA = ct.speaker_a?.text || ct.speaker_a?.line || '';
    const lineB = ct.speaker_b?.text || ct.speaker_b?.line || '';
    const wordsA = lineA.split(/\s+/).filter(w => w.length > 1);
    const wordsB = lineB.split(/\s+/).filter(w => w.length > 1);
    const usedPairs = new Set(options.map(o => o.label));

    // Find common words (unchanged)
    const commonWords = wordsA.filter(w =>
      wordsB.some(wb => wb.toLowerCase().replace(/[^a-z]/g, '') === w.toLowerCase().replace(/[^a-z]/g, ''))
    );
    if (commonWords.length >= 2) {
      const d1 = commonWords[0].replace(/[^a-zA-Z]/g, '');
      const d2 = commonWords[Math.min(1, commonWords.length - 1)].replace(/[^a-zA-Z]/g, '');
      const distractorLabel = `"${d1}" → "${d2}" (same word)`;
      if (!usedPairs.has(distractorLabel)) {
        options.push({ label: distractorLabel, correct: false, idx: -1 });
      }
    } else {
      options.push({ label: '"the" → "a" (article change)', correct: false, idx: -1 });
    }

    // Shuffle options
    for (let j = options.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [options[j], options[k]] = [options[k], options[j]];
    }

    const feedback = document.createElement('div');
    feedback.className = 'dt-mcq-feedback';

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = opt.label;
      btn.className = 'dt-discovery-mcq-btn';
      btn.addEventListener('click', () => {
        // Disable all options
        contentArea.querySelectorAll('button').forEach(b => {
          b.classList.add('dt-btn-disabled');
        });
        if (opt.correct) {
          btn.classList.replace('dt-btn-disabled', 'dt-discovery-mcq-correct');
          feedback.textContent = '✅ ' + uz('feedback.correct').replace(' ✓', '');
          feedback.classList.remove('dt-feedback-error');
          feedback.classList.add('dt-feedback-success');
          playCorrectSound();
          setTimeout(renderStep3, 1000);
        } else {
          btn.classList.replace('dt-btn-disabled', 'dt-discovery-mcq-error');
          feedback.textContent = '❌ ' + uz('feedback.lookAtPairs');
          feedback.classList.remove('dt-feedback-success');
          feedback.classList.add('dt-feedback-error');
          playWrongSound();
          addMistake({ vocabId: ct.id || 'contrastive', stage: 'discovery-mcq', question: 'What changed? ' + (options.find(o => o.correct)?.label || ''), userAnswer: opt.label, correctAnswer: options.find(o => o.correct)?.label || '' });
          // Show correct answer after brief pause, then proceed
          setTimeout(() => {
            contentArea.querySelectorAll('button').forEach(b => {
              if (options.find(o => o.correct && o.label === b.textContent)) {
                b.classList.replace('dt-btn-disabled', 'dt-discovery-mcq-reveal');
              }
            });
          }, 800);
          setTimeout(renderStep3, 2000);
        }
      });
      contentArea.appendChild(btn);
    });

    contentArea.appendChild(feedback);
  }

  // =========================
  // STEP 3: Produce
  // =========================
  function renderStep3() {
    setActiveStep(2);
    contentArea.innerHTML = '';

    const title = document.createElement('h3');
    title.textContent = '✍️ ' + uz('dialogue.nowYouChange');
    title.classList.add('tl-uz', 'dt-discovery-step-title');
    title.dataset.translation = '✍️ ' + en('dialogue.nowYouChange');
    contentArea.appendChild(title);

    // Show Form A sentence as the prompt
    const lineA = ct.speaker_a?.text || ct.speaker_a?.line || '';
    const lineB = ct.speaker_b?.text || ct.speaker_b?.line || '';

    const promptEl = document.createElement('div');
    promptEl.className = 'dt-discovery-prompt-box';
    promptEl.innerHTML = `<strong>${uz('dialogue.formA')}:</strong> "${escapeHtml(lineA)}"`;
    contentArea.appendChild(promptEl);

    const instruction = document.createElement('p');
    instruction.className = 'dt-discovery-step-subtitle';
    instruction.textContent = uz('dialogue.typeFormB', { focus: ct.focus || 'contrast' });
    instruction.classList.add('tl-uz');
    instruction.dataset.translation = en('dialogue.typeFormB', { focus: ct.focus || 'contrast' });
    contentArea.appendChild(instruction);

    const inputEl = document.createElement('input');
    inputEl.type = 'text';
    inputEl.placeholder = uz('dialogue.typeHere');
    inputEl.className = 'dt-discovery-input';
    contentArea.appendChild(inputEl);

    const feedback = document.createElement('div');
    feedback.className = 'dt-mcq-feedback';
    contentArea.appendChild(feedback);

    const checkBtn = document.createElement('button');
    checkBtn.textContent = '✓ ' + uz('buttons.check');
    checkBtn.classList.add('tl-uz', 'dt-discovery-check-btn');
    checkBtn.dataset.translation = '✓ ' + en('buttons.check');
    contentArea.appendChild(checkBtn);

    function finishPopup(pointsAwarded) {
      // §1.2 — Contrastive Turn: award points after interactive completion
      if (pointsAwarded > 0) awardPoints(pointsAwarded, 'Contrastive Turn interactive discovery', 'dialogue');
      const doneBtn = document.createElement('button');
      doneBtn.textContent = uz('buttons.gotIt');
      doneBtn.classList.add('tl-uz', 'dt-discovery-done-btn');
      doneBtn.dataset.translation = en('buttons.gotIt');
      doneBtn.addEventListener('click', () => overlay.remove());
      checkBtn.replaceWith(doneBtn);
    }

    checkBtn.addEventListener('click', () => {
      const userAnswer = inputEl.value.trim();
      if (!userAnswer) {
        feedback.textContent = uz('dialogue.typeChanged');
        feedback.classList.remove('dt-feedback-success', 'dt-feedback-error');
        feedback.classList.add('dt-feedback-warn');
        return;
      }

      const similarity = typeof computeFuzzySimilarity === 'function' ? computeFuzzySimilarity(userAnswer, lineB) : 0;
      if (similarity >= 0.85) {
        feedback.textContent = `✅ ${uz('dialogue.greatMatch', { pct: Math.round(similarity * 100) })}`;
        feedback.classList.remove('dt-feedback-warn', 'dt-feedback-error');
        feedback.classList.add('dt-feedback-success');
        inputEl.classList.add('dt-input-success');
        inputEl.disabled = true;
        playCorrectSound();
        finishPopup(10);
      } else {
        feedback.innerHTML = `❌ ${uz('dialogue.notQuiteMatch', { pct: Math.round(similarity * 100) })}<br><small class="dt-feedback-expected">${uz('feedback.expected')}: "${escapeHtml(lineB)}"</small>`;
        feedback.classList.remove('dt-feedback-warn', 'dt-feedback-success');
        feedback.classList.add('dt-feedback-error');
        inputEl.classList.add('dt-input-error');
        playWrongSound();
        addMistake({ vocabId: ct.id || 'contrastive', stage: 'discovery-produce', question: 'Produce Form B for: ' + lineA, userAnswer: inputEl.value.trim(), correctAnswer: lineB });
        // Allow retry, but after 2 wrong attempts, give partial credit and close
        if (!checkBtn.dataset.attempts) checkBtn.dataset.attempts = '0';
        checkBtn.dataset.attempts = String(Number(checkBtn.dataset.attempts) + 1);
        if (Number(checkBtn.dataset.attempts) >= 2) {
          inputEl.disabled = true;
          finishPopup(3); // partial credit
        }
      }
    });

    inputEl.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') checkBtn.click(); });
    requestAnimationFrame(() => inputEl.focus());
  }

  // ── Start at Step 1 ──
  renderStep1();
}

/**
 * Render highlight text with marker-level coloring
 * Path 1: Has `marker` (e.g. { text: "has", marker: "s" }) → underline only the marker
 * Path 2: Object with `text` but no `marker` → wrap full text in color class
 * Path 3: Plain string → escape and return
 */
function renderHighlightText(textOrObj, color) {
  const cls = color === 'blue' ? 'discovery-blue' : 'discovery-red';
  if (typeof textOrObj === 'object' && textOrObj !== null && textOrObj.text) {
    const escaped = escapeHtml(textOrObj.text);
    if (textOrObj.marker) {
      // Marker-level precision: underline only the marker substring
      const markerEscaped = escapeHtml(textOrObj.marker);
      return escaped.replace(markerEscaped, `<span class="${cls} dt-marker-emph">${markerEscaped}</span>`);
    }
    // Full-word coloring: wrap entire text in color class
    return `<span class="${cls} dt-word-emph">${escaped}</span>`;
  }
  return typeof textOrObj === 'string' ? `<span class="${cls} dt-word-emph">${escapeHtml(textOrObj)}</span>` : '';
}

// escapeHtml — imported from ../utils/dom.js


// ============================
// MAIN RENDER FUNCTION
// ============================

/**
 * Render Tile 3 - Lesson Dialogue
 * Full pedagogical feature set: EN-UZ toggle, Contrastive Turns,
 * G1 Vanishing Script, G2 Thinking Pressure, G3 Grammar Flood, G4 Mastery State
 * @param {Object} lesson - Lesson data containing lesson_dialogue
 */
export function renderLessonDialogueTile(lesson) {
  if (window.__DEV_AUDIT__) {
    console.group('[DIAG] renderLessonDialogueTile ENTRY');
    console.log('lesson.lesson_id:', lesson?.lesson_id);
    console.log('lesson.lesson_dialogue:', lesson?.lesson_dialogue ? 'EXISTS' : 'MISSING');
    if (!lesson?.lesson_dialogue) {
      console.error('lesson.lesson_dialogue is MISSING — will skip to Done!');
    }
    console.groupEnd();
  }

  injectDialogueCSS();

  const tileContainer = getTileContainer();
  clearTileContainer();

  const dialogueData = lesson.lesson_dialogue;

  // If no dialogue data, skip to next state
  if (!dialogueData || !dialogueData.dialogues || dialogueData.dialogues.length === 0) {
    console.error('%c[DIAG] ❌ SKIPPING TO DONE — no dialogue data!', 'background:red;color:white;font-weight:bold;padding:2px 8px;');
    setState(STATES.DONE);
    return;
  }

  // Get pedagogical context
  const lessonId = (typeof getCurrentLessonId === 'function' ? getCurrentLessonId() : null) || lesson.lesson_id || '';
  const missionStage = typeof window.getMissionStageForLesson === 'function'
    ? window.getMissionStageForLesson(lessonId) : null;
  const grammarFocus = typeof window.getGrammarFocus === 'function'
    ? window.getGrammarFocus() : '';
  const contrastiveTurns = typeof window.getContrastiveTurnsForLesson === 'function'
    ? window.getContrastiveTurnsForLesson(lessonId) : [];
  const mirrorEnabled = missionStage ? missionStage.mirror_enabled : true;
  const isMasteryStage = missionStage && missionStage.stage === 3 && missionStage.form === 'interrogative';

  if (window.__DEV_AUDIT__) {
    console.group('[DIAG] PEDAGOGICAL CONTEXT');
    console.log('lessonId:', lessonId, '| missionStage:', missionStage, '| grammarFocus:', grammarFocus);
    console.log('contrastiveTurns:', contrastiveTurns?.length, '| mirrorEnabled:', mirrorEnabled);
    console.groupEnd();
  }

  let currentVanishMode = getVanishMode();
  let currentLangState = 'uz'; // 'uz' | 'mirror' | 'en'  — RULE E11: default to L1

  const wrapper = document.createElement("div");
  wrapper.className = `lesson-dialogue-tile modern-dialogue dt-outer-wrapper dialogue-${currentVanishMode}`;

  // Progress bar removed — stub always returned null; real progress is in core/navigation.js

  // === HEADER SECTION ===
  const headerSection = document.createElement("div");
  headerSection.className = "dlg-header-section";

  const tileNumber = document.createElement("div");
  tileNumber.className = "dlg-tile-number tl-uz";
  tileNumber.textContent = uz('tiles.dialogue');
  tileNumber.dataset.translation = en('tiles.dialogue');
  headerSection.appendChild(tileNumber);

  // Instruction banner (inserted into wrapper, not tileContainer)
  const dlgBanner = createInstructionBanner('dialogue', { showPairWork: true });
  if (dlgBanner) wrapper.insertBefore(dlgBanner, headerSection.nextSibling || null);

  // Mission stage badge
  if (missionStage) {
    const stageBadge = document.createElement("div");
    const stageEmoji = missionStage.stage === 1 ? '\u2705' : missionStage.stage === 2 ? '\u274C' : '\u2753';
    stageBadge.textContent = `${stageEmoji} ${uz('dialogue.stageLabel', { stage: missionStage.stage, form: missionStage.form.charAt(0).toUpperCase() + missionStage.form.slice(1) })}`;
    stageBadge.className = "dlg-mission-badge";
    headerSection.appendChild(stageBadge);
  }

  // Animated icons
  const iconContainer = document.createElement("div");
  iconContainer.className = "dlg-icon-container";
  iconContainer.innerHTML = `<div class="dt-head-icon-main">\u{1F3A7}</div><div class="dt-head-icon-sub">\u{1F4AC}</div>`;
  headerSection.appendChild(iconContainer);

  // Title
  const title = document.createElement("h2");
  title.className = "dlg-title";
  title.textContent = dialogueData.title_en || uz('dialogue.fallbackTitle');
  headerSection.appendChild(title);

  if (dialogueData.title_uz) {
    const subtitleUz = document.createElement("div");
    subtitleUz.className = "dlg-subtitle tl-uz";
    subtitleUz.textContent = dialogueData.title_uz;
    headerSection.appendChild(subtitleUz);
  }

  wrapper.appendChild(headerSection);

  // === TOOLBAR: Collapsed Settings (Phase 4c.1 — H1 fix) ===
  // Language toggle stays visible; Mode + Vanishing Script behind ⚙️ gear
  let currentMode = "listen";

  // Check feature unlock state for progressive disclosure (Phase 4c.2)
  const vanishUnlocked = isFeatureUnlocked(FEATURE_IDS.VANISHING_SCRIPT);

  const { gear, panel, setVanishVisible, backdrop } = createDialogueSettingsPanel({
    currentMode,
    currentVanishMode,
    onModeChange: (mode) => {
      currentMode = mode;
      updateDialogueMode(mode);
    },
    onVanishChange: (mode) => {
      currentVanishMode = mode;
      setVanishMode(mode);
      wrapper.className = `lesson-dialogue-tile modern-dialogue dialogue-${mode}`;
    },
    vanishEnabled: vanishUnlocked
  });

  // ── Toolbar row: Language toggle + Gear ──
  const toolbarRow = document.createElement('div');
  toolbarRow.className = "dlg-toolbar-row";

  // === EN-UZ Toggle (RULE E11) — using shared mirror-toggle utility ===
  const langToggle = createGlobalMirrorToggle({
    initialState: currentLangState,
    mirrorEnabled,
    onChange: (newState) => {
      currentLangState = newState;
      updateLanguageDisplay();
    }
  });

  toolbarRow.appendChild(langToggle);
  toolbarRow.appendChild(gear);
  wrapper.appendChild(toolbarRow);
  wrapper.appendChild(panel);

  // Show coach mark for newly unlocked vanishing script (first time only)
  if (vanishUnlocked) {
    // Delay slightly so DOM is rendered
    setTimeout(() => showCoachMark(FEATURE_IDS.VANISHING_SCRIPT, gear, { position: 'below' }), 500);
  }

  // Instruction
  const instruction = document.createElement("div");
  instruction.className = "dlg-instruction-box tl-uz";
  instruction.id = "dialogue-instruction";
  instruction.textContent = uz('dialogue.listenGrammar');
  instruction.dataset.translation = en('dialogue.listenGrammar');
  wrapper.appendChild(instruction);

  function updateDialogueMode(mode) {
    const instr = document.getElementById("dialogue-instruction");
    if (!instr) return;
    if (mode === "listen") {
      instr.textContent = uz('dialogue.listenFirstInstruction');
      instr.dataset.translation = en('dialogue.listenFirstInstruction');
    } else if (mode === "read") {
      instr.textContent = uz('dialogue.readGrammar');
      instr.dataset.translation = en('dialogue.readGrammar');
    } else {
      instr.textContent = uz('dialogue.repeatLines');
      instr.dataset.translation = en('dialogue.repeatLines');
    }
  }

  // Track all turn elements for language updates
  const allTurnElements = [];

  // Helper function to play dialogue audio
  async function playDialogueAudio(audioId, fallbackText) {
    const CURRENT_UNIT_ID = typeof getCurrentUnitId === 'function' ? getCurrentUnitId() : 'U01';
    return new Promise((resolve) => {
      // Use absolute path for reliability
      const unitFolder = 'unit_' + CURRENT_UNIT_ID.toLowerCase().slice(1);
      const audioPath = `/audio_assets/${unitFolder}/lesson_dialogues/${audioId}.mp3`;
      if (window.__DEV_AUDIT__) console.log('Playing dialogue audio (helper):', audioPath);

      const audio = new Audio(audioPath);

      audio.addEventListener("ended", resolve);
      audio.addEventListener("error", (e) => {
        console.warn('Audio load failed:', audioPath, e);
        // Fallback: try relative path just in case
        const altPath = `./audio_assets/${unitFolder}/lesson_dialogues/${audioId}.mp3`;
        if (window.__DEV_AUDIT__) console.log('Trying fallback path:', altPath);

        const altAudio = new Audio(altPath);
        altAudio.addEventListener("ended", resolve);
        altAudio.addEventListener("error", () => {
          console.error('All audio paths failed. Using TTS fallback.');
          if (window.playExerciseAudio) {
            window.playExerciseAudio(fallbackText, "neutral_female_slow");
          }
          setTimeout(resolve, 1500);
        });
        altAudio.play().catch(() => setTimeout(resolve, 1500));
      });

      audio.play().catch((e) => {
        console.warn('Audio play failed:', e);
        if (window.playExerciseAudio) {
          window.playExerciseAudio(fallbackText, "neutral_female_slow");
        }
        setTimeout(resolve, 1500);
      });
    });
  }

  // === Language display update function (uses LANG_STATES constants) ===
  function updateLanguageDisplay() {
    allTurnElements.forEach(({ textEnEl, textUzEl, mirrorEl }) => {
      textEnEl.classList.toggle('db-hidden', currentLangState !== LANG_STATES.EN);
      textUzEl.classList.toggle('db-hidden', currentLangState !== LANG_STATES.UZ);
      mirrorEl.classList.toggle('db-hidden', currentLangState !== LANG_STATES.MIRROR);
    });
  }

  // === RENDER DIALOGUES ===
  // Phase 6.2: Track comprehension check completion across all dialogues
  let comprehensionGatesPending = 0;
  const comprehensionGatesResolved = { count: 0 };

  dialogueData.dialogues.forEach((dialogue, dialogueIdx) => {
    const dialogueSection = document.createElement("div");
    dialogueSection.className = "dialogue-section";

    // Context
    if (dialogue.context_uz || dialogue.context_en) {
      const context = document.createElement("div");
      context.className = "dialogue-context tl-uz";
      context.innerHTML = `<span class="dt-context-icon">\u{1F4CD}</span> ${escapeHtml(dialogue.context_uz || dialogue.context_en)}`;
      if (dialogue.context_en) context.dataset.translation = dialogue.context_en;
      dialogueSection.appendChild(context);
    }

    // Chat dialogue box
    const dialogueBox = document.createElement("div");
    dialogueBox.className = "dialogue-box chat-style";

    // ═══ LUXURIOUS Play All Button ═══
    const playAllBtn = document.createElement("button");
    playAllBtn.className = "dlg-play-all tl-uz";
    playAllBtn.innerHTML = `<span class="dlg-play-all-icon">▶</span><span class="dlg-play-all-waves"><span></span><span></span><span></span></span> <span data-label>${uz('buttons.playAll')}</span>`;
    playAllBtn.dataset.translation = en('buttons.playAll');

    let isPlayingAll = false;
    playAllBtn.addEventListener("click", async () => {
      if (isPlayingAll) {
        isPlayingAll = false;
        playAllBtn.classList.remove('is-playing');
        playAllBtn.querySelector('[data-label]').textContent = uz('buttons.playAll');
        dialogueBox.querySelectorAll(".dialogue-turn").forEach(t => {
          if (t instanceof HTMLElement) { t.classList.remove('dlg-active-turn'); }
        });
        return;
      }

      isPlayingAll = true;
      playAllBtn.classList.add('is-playing');
      playAllBtn.querySelector('[data-label]').textContent = uz('buttons.stop');

      const turns = dialogue.turns || [];
      for (let i = 0; i < turns.length && isPlayingAll; i++) {
        const turn = turns[i];
        dialogueBox.querySelectorAll(".dialogue-turn").forEach((t, idx) => {
          if (t instanceof HTMLElement) {
            if (idx === i) { t.classList.add('dlg-active-turn'); }
            else { t.classList.remove('dlg-active-turn'); }
          }
        });

        if (turn.audio_id) await playDialogueAudio(turn.audio_id, turn.text || turn.text_en || "");
        if (isPlayingAll && i < turns.length - 1) await new Promise(r => setTimeout(r, 800));
      }

      isPlayingAll = false;
      playAllBtn.classList.remove('is-playing');
      playAllBtn.querySelector('[data-label]').textContent = uz('buttons.playAll');
      dialogueBox.querySelectorAll(".dialogue-turn").forEach(t => {
        if (t instanceof HTMLElement) { t.classList.remove('dlg-active-turn'); }
      });
    });

    dialogueBox.appendChild(playAllBtn);

    // === RENDER TURNS ===
    // §4.1 — Build speaker identity map (first-seen = left, second = right)
    const speakerSet = new Set();
    if (dialogue.turns && Array.isArray(dialogue.turns)) {
      dialogue.turns.forEach(t => { if (t.speaker) speakerSet.add(t.speaker); });
    }
    const speakerList = [...speakerSet];
    // Speaker colors: use data attribute + CSS custom properties for theming
    const speakerColorClasses = ['dt-speaker-0', 'dt-speaker-1', 'dt-speaker-2', 'dt-speaker-3'];

    if (dialogue.turns && Array.isArray(dialogue.turns)) {
      dialogue.turns.forEach((turn, idx) => {
        const speakerIndex = speakerList.indexOf(turn.speaker);
        const isLeft = speakerIndex % 2 === 0;
        const colorIdx = Math.min(speakerIndex, speakerColorClasses.length - 1);
        const dialogueId = dialogue.id || `${lessonId}_D${String(dialogueIdx + 1).padStart(2, '0')}`;
        const mastered = isLineMastered(dialogueId, idx);

        const turnEl = document.createElement("div");
        turnEl.className = `dialogue-turn chat-bubble ${mastered ? 'mastered' : ''}`;
        turnEl.setAttribute('aria-label', `${turn.speaker || 'Speaker'}: ${turn.text || turn.text_en || ''}`);
        turnEl.setAttribute('role', 'listitem');
        turnEl.classList.add(isLeft ? 'dt-turn-left' : 'dt-turn-right', speakerColorClasses[colorIdx]);

        // Speaker row — gender-neutral initial avatar (§4.1)
        const speakerRow = document.createElement("div");
        speakerRow.className = "dlg-speaker-row";

        const avatar = document.createElement("div");
        avatar.textContent = (turn.speaker || '?').charAt(0).toUpperCase();
        avatar.className = `dialogue-avatar ${isLeft ? 'speaker-a' : 'speaker-b'}`;

        const speakerName = document.createElement("strong");
        speakerName.textContent = turn.speaker;
        speakerName.className = "dlg-speaker-name";

        // G4: Mastery badge
        const masteryBadge = document.createElement("span");
        masteryBadge.className = "mastery-badge";
        masteryBadge.textContent = "\u2705";
        if (mastered) masteryBadge.classList.add('badge-visible');

        speakerRow.appendChild(avatar);
        speakerRow.appendChild(speakerName);
        speakerRow.appendChild(masteryBadge);

        // ═══ LUXURIOUS Per-Line Audio Button ═══
        if (window.__DEV_AUDIT__) console.log('[Audio] Dialogue turn:', { speaker: turn.speaker, audio_id: turn.audio_id, hasText: !!(turn.text || turn.text_en) });
        if (turn.audio_id || turn.text || turn.text_en) {
          const audioBtn = document.createElement("button");
          audioBtn.className = "dlg-audio-btn";
          audioBtn.title = en('dialogue.audioTitle');
          audioBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="white"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8.5v7a4.49 4.49 0 0 0 2.5-3.5zM14 3.23v2.06a7.007 7.007 0 0 1 0 13.42v2.06A9.013 9.013 0 0 0 14 3.23z"/></svg><span class="dlg-audio-waves"><span></span><span></span><span></span><span></span><span></span></span>`;

          const CURRENT_UNIT_ID = getCurrentUnitId();
          const turnTextForAudio = turn.text || turn.text_en || '';

          audioBtn.addEventListener("click", (e) => {
            e.stopPropagation();

            // If this button is already playing, toggle pause
            if (audioBtn.classList.contains('is-playing')) {
              if (window.dialogueAudioPlayer) window.dialogueAudioPlayer.toggle();
              audioBtn.classList.remove('is-playing');
              return;
            }

            // Reset all other per-line buttons in this dialogue
            dialogueBox.querySelectorAll('.dlg-audio-btn').forEach(b => b.classList.remove('is-playing', 'is-loading'));

            audioBtn.classList.add('is-loading');
            const CURRENT_UNIT_ID = typeof getCurrentUnitId === 'function' ? getCurrentUnitId() : 'U01';
            const unitFolder = 'unit_' + CURRENT_UNIT_ID.toLowerCase().slice(1);

            // TTS-only fallback when no audio_id
            if (!turn.audio_id) {
              if (window.__DEV_AUDIT__) console.log('[Audio] No audio_id — using TTS for:', turnTextForAudio.substring(0, 50));
              audioBtn.classList.remove('is-loading');
              if (turnTextForAudio && window.speechSynthesis) {
                const u = new SpeechSynthesisUtterance(turnTextForAudio);
                u.lang = 'en-US';
                u.rate = 0.85;
                audioBtn.classList.add('is-playing');
                u.onend = () => { audioBtn.classList.remove('is-playing'); };
                window.speechSynthesis.speak(u);
              } else if (window.playExerciseAudio) {
                window.playExerciseAudio(turnTextForAudio, "neutral_female_slow");
              }
              return;
            }

            // Use absolute path /audio_assets/
            const audioPath = `/audio_assets/${unitFolder}/lesson_dialogues/${turn.audio_id}.mp3`;
            if (window.__DEV_AUDIT__) console.log('Playing button audio:', audioPath);

            if (window.dialogueAudioPlayer) {
              window.dialogueAudioPlayer.play(audioPath, audioBtn).then(() => {
                audioBtn.classList.remove('is-playing');
              }).catch((e) => {
                console.error('Button audio failed:', e);
                audioBtn.classList.remove('is-loading');
                // Fallback to TTS
                if (turnTextForAudio && window.speechSynthesis) {
                  const u = new SpeechSynthesisUtterance(turnTextForAudio);
                  u.lang = 'en-US';
                  u.rate = 0.85;
                  audioBtn.classList.add('is-playing');
                  audioBtn.classList.remove('is-loading');
                  u.onend = () => { audioBtn.classList.remove('is-playing'); };
                  window.speechSynthesis.speak(u);
                } else if (window.playExerciseAudio) {
                  window.playExerciseAudio(turnTextForAudio, "neutral_female_slow");
                }
              });
            } else {
              // Fallback to simple audio if player not found
              const audio = new Audio(audioPath);
              audio.onended = () => { audioBtn.classList.remove('is-playing', 'is-loading'); };
              audio.play().catch(e => {
                console.error('Simple audio failed, falling back to TTS:', e);
                audioBtn.classList.remove('is-playing', 'is-loading');
                if (turnTextForAudio && window.speechSynthesis) {
                  const u = new SpeechSynthesisUtterance(turnTextForAudio);
                  u.lang = 'en-US';
                  u.rate = 0.85;
                  audioBtn.classList.add('is-playing');
                  u.onend = () => { audioBtn.classList.remove('is-playing'); };
                  window.speechSynthesis.speak(u);
                }
              });
              audioBtn.classList.add('is-playing');
              audioBtn.classList.remove('is-loading');
            }
          });

          speakerRow.appendChild(audioBtn);
        }

        turnEl.appendChild(speakerRow);

        // === TEXT LAYERS (EN / UZ / MIRROR) ===
        const turnTextEn = turn.text || turn.text_en || '';
        const turnTextUz = turn.text_uz || '';

        // English text (with G3 Grammar Flood)
        const textEnEl = document.createElement("div");
        textEnEl.className = "turn-text-en dt-text-en";

        if (turn.text_chunks && Array.isArray(turn.text_chunks)) {
          // Chunk-level progressive L1→L2 display
          turn.text_chunks.forEach((chunk, ci) => {
            // Generate mastery key for this chunk (dialogue_id + line + chunk index)
            const chunkMasteryKey = turn.mastery_key ? `${turn.mastery_key}_c${ci}` : null;

            // Use progressive L1→L2 rendering
            const chunkSpan = renderChunk(chunk, {
              masteryKey: chunkMasteryKey,
              hoverable: true
            });

            // Add dialogue-specific styling
            chunkSpan.classList.add('dialogue-chunk-hoverable');
            textEnEl.appendChild(chunkSpan);
            if (ci < turn.text_chunks.length - 1) textEnEl.appendChild(document.createTextNode(" "));
          });
        } else {
          // Apply G3 grammar flood highlighting
          const highlighted = grammarFocus ? applyGrammarFlood(turnTextEn, grammarFocus) : highlightGrammarTokens(turnTextEn);
          textEnEl.innerHTML = highlighted;
        }

        // Style grammar tokens for dark background
        textEnEl.querySelectorAll('.hl-continuous, .hl-indicator, .grammar-flood').forEach(span => {
          if (span instanceof HTMLElement) {
            span.classList.add('dt-grammar-flood');
          }
        });

        turnEl.appendChild(textEnEl);

        // Uzbek text  
        const textUzEl = document.createElement("div");
        textUzEl.className = "turn-text-uz tl-uz dt-text-uz";
        textUzEl.textContent = turnTextUz;
        textUzEl.classList.add('db-hidden');
        turnEl.appendChild(textUzEl);

        // Mirror text (Uzbek words in English SVO order) — using shared buildMirrorHtml
        const mirrorEl = document.createElement("div");
        mirrorEl.className = "turn-text-mirror";
        mirrorEl.innerHTML = buildMirrorHtml({
          target: turn.target,
          syntax_scaffold: null,
          text_uz: turnTextUz,
          text_en: turnTextEn
        });
        mirrorEl.classList.add('dt-text-mirror');
        mirrorEl.classList.add('db-hidden');
        turnEl.appendChild(mirrorEl);

        // Track for language state updates
        allTurnElements.push({ textEnEl, textUzEl, mirrorEl, turn, turnEl, dialogueId, lineIndex: idx });

        // Grammar focus tags
        if (turn.grammar_focus && turn.grammar_focus.length > 0) {
          const grammarTags = document.createElement("div");
          grammarTags.className = "dt-grammar-tags";
          turn.grammar_focus.forEach(focus => {
            const tag = document.createElement("span");
            tag.textContent = "\u{1F4D0} " + focus;
            tag.className = "dt-grammar-tag";
            grammarTags.appendChild(tag);
          });
          turnEl.appendChild(grammarTags);
        }

        // G4: Click-to-master — gated behind reproduction (§4.3)
        // Student must type or arrange words to earn mastery badge.
        if (!mastered && turn.mastery_key) {
          // §1.2 — Line Mastery (G4): register max possible score
          addMaxScore(8);
          turnEl.classList.add('dt-turn-clickable');
          turnEl.addEventListener('click', (e) => {
            if (currentMode !== 'practice') return;
            // Prevent re-opening if overlay already exists
            if (turnEl.querySelector('.g4-mastery-overlay')) return;
            // Don't trigger on child button clicks (audio etc.)
            if (/** @type {Element} */ (e.target).closest?.('.dlg-audio-btn, .g2-option-btn, .g4-mastery-overlay')) return;

            const englishLine = (turn.text || turn.text_en || '').trim();
            const uzbekLine = (turn.text_uz || '').trim();
            if (!englishLine) return;

            injectG4CSS();

            // ── Build mastery challenge overlay ──
            const overlay = document.createElement('div');
            overlay.className = 'g4-mastery-overlay';
            overlay.addEventListener('click', (ev) => ev.stopPropagation()); // prevent bubbling

            const title = document.createElement('div');
            title.className = 'g4-title';
            title.textContent = '🎯 ' + uz('dialogue.masterLine');
            title.classList.add('tl-uz');
            title.dataset.translation = '🎯 ' + en('dialogue.masterLine');
            overlay.appendChild(title);

            // Uzbek hint
            if (uzbekLine) {
              const hintEl = document.createElement('div');
              hintEl.className = 'g4-hint';
              hintEl.textContent = uzbekLine;
              overlay.appendChild(hintEl);
            }

            // ── Tab switcher: Type / Arrange ──
            const tabRow = document.createElement('div');
            tabRow.className = 'g4-tabs';
            const typeTab = document.createElement('button');
            typeTab.className = 'g4-tab active';
            typeTab.textContent = '✏️ ' + uz('dialogue.tabType');
            typeTab.classList.add('tl-uz');
            typeTab.dataset.translation = '✏️ ' + en('dialogue.tabType');
            const arrangeTab = document.createElement('button');
            arrangeTab.className = 'g4-tab';
            arrangeTab.textContent = '🧩 ' + uz('dialogue.tabArrange');
            arrangeTab.classList.add('tl-uz');
            arrangeTab.dataset.translation = '🧩 ' + en('dialogue.tabArrange');
            tabRow.appendChild(typeTab);
            tabRow.appendChild(arrangeTab);
            overlay.appendChild(tabRow);

            // ── TYPE panel ──
            const typePanel = document.createElement('div');
            typePanel.className = 'g4-panel g4-type-panel';
            const inputEl = document.createElement('input');
            inputEl.type = 'text';
            inputEl.className = 'g4-input';
            inputEl.placeholder = uz('dialogue.typeLine');
            inputEl.autocomplete = 'off';
            inputEl.spellcheck = false;
            typePanel.appendChild(inputEl);
            overlay.appendChild(typePanel);

            // ── ARRANGE panel ──
            const arrangePanel = document.createElement('div');
            arrangePanel.className = 'g4-panel g4-arrange-panel';
            arrangePanel.classList.add('db-hidden');

            // Answer zone (where arranged words go)
            const answerZone = document.createElement('div');
            answerZone.className = 'g4-answer-zone';
            answerZone.dataset.placeholder = uz('dialogue.tapWordsOrder');
            arrangePanel.appendChild(answerZone);

            // Shuffled word chips
            const words = englishLine.replace(/[.,!?;:'"]/g, '').split(/\s+/).filter(Boolean);
            const shuffled = [...words].sort(() => Math.random() - 0.5);
            const chipRow = document.createElement('div');
            chipRow.className = 'g4-chip-row';
            shuffled.forEach(word => {
              const chip = document.createElement('button');
              chip.className = 'g4-chip';
              chip.textContent = word;
              chip.addEventListener('click', () => {
                // Move chip to answer zone
                chip.classList.add('used');
                chip.disabled = true;
                const placed = document.createElement('span');
                placed.className = 'g4-placed-word';
                placed.textContent = word;
                placed.addEventListener('click', () => {
                  // Remove from answer zone, return chip
                  placed.remove();
                  chip.classList.remove('used');
                  chip.disabled = false;
                });
                answerZone.appendChild(placed);
              });
              chipRow.appendChild(chip);
            });
            arrangePanel.appendChild(chipRow);
            overlay.appendChild(arrangePanel);

            // ── Tab switching logic ──
            typeTab.addEventListener('click', () => {
              typeTab.classList.add('active');
              arrangeTab.classList.remove('active');
              typePanel.classList.remove('db-hidden');
              arrangePanel.classList.add('db-hidden');
            });
            arrangeTab.addEventListener('click', () => {
              arrangeTab.classList.add('active');
              typeTab.classList.remove('active');
              arrangePanel.classList.remove('db-hidden');
              typePanel.classList.add('db-hidden');
            });

            // ── Feedback area ──
            const feedbackEl = document.createElement('div');
            feedbackEl.className = 'g4-feedback';
            overlay.appendChild(feedbackEl);

            // ── Action buttons ──
            const btnRow = document.createElement('div');
            btnRow.className = 'g4-btn-row';
            const checkBtn = document.createElement('button');
            checkBtn.className = 'g4-check-btn';
            checkBtn.textContent = '✓ ' + uz('buttons.check');
            checkBtn.classList.add('tl-uz');
            checkBtn.dataset.translation = '✓ ' + en('buttons.check');
            const cancelBtn = document.createElement('button');
            cancelBtn.className = 'g4-cancel-btn';
            cancelBtn.textContent = '✕';
            btnRow.appendChild(checkBtn);
            btnRow.appendChild(cancelBtn);
            overlay.appendChild(btnRow);

            cancelBtn.addEventListener('click', () => overlay.remove());

            // ── Check handler ──
            checkBtn.addEventListener('click', () => {
              const isTypeMode = typePanel.style.display !== 'none';
              let userAnswer = '';

              if (isTypeMode) {
                userAnswer = inputEl.value.trim();
              } else {
                // Collect words from answer zone
                userAnswer = [...answerZone.querySelectorAll('.g4-placed-word')]
                  .map(el => el.textContent.trim())
                  .join(' ');
              }

              if (!userAnswer) {
                feedbackEl.textContent = uz('dialogue.typeOrArrangeFirst');
                feedbackEl.className = 'g4-feedback g4-feedback-warn';
                return;
              }

              // Fuzzy match (normalized Levenshtein, 0.85 threshold)
              const similarity = computeFuzzySimilarity(userAnswer, englishLine);
              const passed = similarity >= 0.85;

              if (passed) {
                // ✅ MASTERY EARNED
                feedbackEl.textContent = '✅ ' + uz('dialogue.mastered');
                feedbackEl.className = 'g4-feedback g4-feedback-correct';
                playCorrectSound();
                awardPoints(8, 'Line mastery (G4) — reproduction verified', 'dialogue');
                setLineMastered(dialogueId, idx);

                if (Array.isArray(turn.text_chunks)) {
                  turn.text_chunks.forEach((_, ci) => {
                    const chunkKey = `${turn.mastery_key}_c${ci}`;
                    markAsMastered(chunkKey);
                  });
                }
                if (turn.mastery_key) markAsMastered(turn.mastery_key);

                turnEl.classList.add('mastered');
                masteryBadge.classList.add('badge-visible');
                textUzEl.classList.add('db-hidden');
                turnEl.classList.remove('dt-turn-clickable');

                turnEl.querySelectorAll('.dialogue-chunk').forEach(chunkEl => {
                  chunkEl.classList.add('lang-mode-l2');
                  chunkEl.classList.remove('lang-mode-hybrid', 'lang-mode-l1');
                  chunkEl.classList.add('chunk-just-unlocked');
                });

                setTimeout(() => overlay.remove(), 800);
              } else {
                // ❌ Not close enough
                feedbackEl.innerHTML = `❌ ${uz('dialogue.notQuiteMatch', { pct: Math.round(similarity * 100) })}<br><small>${uz('feedback.expected')}: "${englishLine}"</small>`;
                feedbackEl.className = 'g4-feedback g4-feedback-wrong';
                playWrongSound();
                addMistake({ vocabId: turn?.target?.[0] || dialogueId + '-turn' + idx, stage: 'g4-mastery', question: 'Reproduce: ' + englishLine, userAnswer: userAnswer, correctAnswer: englishLine });
              }
            });

            // Enter key submits in type mode
            inputEl.addEventListener('keydown', (ev) => {
              if (ev.key === 'Enter') checkBtn.click();
            });

            turnEl.appendChild(overlay);
            // Focus input after render
            requestAnimationFrame(() => inputEl.focus());
          });
        }

        dialogueBox.appendChild(turnEl);
      });
    }

    dialogueSection.appendChild(dialogueBox);

    // === CHUNK-LEVEL HOVER TRANSLATION SYSTEM ===
    let chunkTooltip = null;
    function getOrCreateChunkTooltip() {
      if (!chunkTooltip) {
        chunkTooltip = document.createElement("div");
        chunkTooltip.className = "chunk-translation-tooltip dt-chunk-tooltip";
        chunkTooltip.classList.add('db-hidden');
        document.body.appendChild(chunkTooltip);
      }
      return chunkTooltip;
    }

    dialogueBox.querySelectorAll('.dialogue-chunk-hoverable').forEach(span => {
      if (!(span instanceof HTMLElement)) return;
      span.addEventListener("mouseenter", () => {
        const uzbekText = span.dataset.uzbek;
        if (!uzbekText) return;
        const tooltip = getOrCreateChunkTooltip();
        tooltip.textContent = uzbekText;
        tooltip.classList.remove('db-hidden');
        span.classList.add('dt-chunk-hover');
        const rect = span.getBoundingClientRect();
        tooltip.style.left = rect.left + "px";
        tooltip.style.top = (rect.bottom + 8) + "px";
      });
      span.addEventListener("mouseleave", () => {
        const tooltip = getOrCreateChunkTooltip();
        tooltip.classList.add('db-hidden');
        span.classList.remove('dt-chunk-hover');
      });
      let _tooltipRaf = 0;
      span.addEventListener("mousemove", /** @param {MouseEvent} e */(e) => {
        if (_tooltipRaf) return;
        _tooltipRaf = requestAnimationFrame(() => {
          _tooltipRaf = 0;
          const tooltip = getOrCreateChunkTooltip();
          if (!tooltip.classList.contains('db-hidden')) {
            tooltip.style.left = e.clientX + "px";
            tooltip.style.top = (e.clientY + 20) + "px";
          }
        });
      });
    });

    // === CONTRASTIVE TURNS (after each dialogue) — MANDATORY ===
    const dialogueId = dialogue.id || `${lessonId}_D${String(dialogueIdx + 1).padStart(2, '0')}`;
    const dialogueContrastive = contrastiveTurns.filter(ct => {
      return ct.dialogue_id === dialogueId || (!ct.dialogue_id && dialogueIdx === 0);
    });

    if (dialogueContrastive.length > 0) {
      // §1.2 — Contrastive Turns: register max possible score (10 per turn)
      addMaxScore(10 * dialogueContrastive.length);
      renderContrastiveTurns(dialogueContrastive, dialogueSection);
    }

    // Uzbek translation section (collapsible)
    const uzSection = document.createElement("div");
    uzSection.className = "dialogue-uzbek-section dt-uz-section";

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = uz('dialogue.showUzTranslation');
    toggleBtn.dataset.translation = en('dialogue.showUzTranslation');
    toggleBtn.className = "toggle-translation-btn tl-uz dt-uz-toggle-btn";

    const uzContent = document.createElement("div");
    uzContent.className = "uzbek-translation-content dt-uz-content";
    uzContent.classList.add('db-hidden');

    if (dialogue.turns && Array.isArray(dialogue.turns)) {
      dialogue.turns.forEach((turn, idx) => {
        if (turn.text_uz) {
          const spkIdx = speakerList.indexOf(turn.speaker);
          const isLeftUz = spkIdx % 2 === 0;
          const turnUz = document.createElement("div");
          turnUz.className = isLeftUz ? "dt-uz-turn-left" : "dt-uz-turn-right";
          const speakerUz = document.createElement("strong");
          speakerUz.textContent = turn.speaker + ": ";
          speakerUz.className = isLeftUz ? "dt-uz-spk-left" : "dt-uz-spk-right";
          const textUz = document.createElement("span");
          textUz.textContent = turn.text_uz;
          textUz.classList.add("tl-uz");
          turnUz.appendChild(speakerUz);
          turnUz.appendChild(textUz);
          uzContent.appendChild(turnUz);
        }
      });
    }

    toggleBtn.addEventListener("click", () => {
      const isHidden = uzContent.classList.contains('db-hidden');
      uzContent.classList.toggle('db-hidden', !isHidden);
      toggleBtn.textContent = isHidden ? "\u{1F648} Tarjimani yashirish" : "\u{1F441}\u{FE0F} O\u2018zbek tarjimasini ko\u2018rish";
    });

    uzSection.appendChild(toggleBtn);
    uzSection.appendChild(uzContent);
    dialogueSection.appendChild(uzSection);

    // Comprehension check — GATED: must answer before Continue
    // Phase 6.2: Gate dialogue navigation behind comprehension check
    let comprehensionAnswered = false;

    const checkData = dialogue.comprehension_check || _autoGenerateComprehensionCheck(dialogue);
    if (checkData) {
      comprehensionGatesPending++;
      // §1.2 — Comprehension Check: register max possible score
      addMaxScore(10);

      const checkSection = document.createElement("div");
      checkSection.className = "comprehension-check";

      const checkTitle = document.createElement("div");
      checkTitle.textContent = "\u2753 " + (checkData.question_uz || checkData.question_en);
      checkTitle.className = "comp-check-title tl-uz";
      if (checkData.question_en) checkTitle.dataset.translation = checkData.question_en;
      checkSection.appendChild(checkTitle);

      const optionsContainer = document.createElement("div");
      optionsContainer.className = "dt-comp-options";

      checkData.options.forEach((option, optIdx) => {
        const optBtn = document.createElement("button");
        optBtn.textContent = option;
        optBtn.className = "comp-option-btn";

        optBtn.addEventListener("click", () => {
          optionsContainer.querySelectorAll("button").forEach(b => {
            if (b instanceof HTMLButtonElement) { b.disabled = true; b.classList.add('dt-btn-disabled'); }
          });
          comprehensionAnswered = true;
          if (optIdx === checkData.correct_index) {
            optBtn.classList.add('answer-correct', 'dt-comp-opt-correct');
            optBtn.textContent = "\u2705 " + option;
            playCorrectSound();
            // §1.2 — Comprehension Check correct: award 10 points
            awardPoints(10, 'Comprehension Check correct', 'dialogue');
          } else {
            optBtn.classList.add('answer-incorrect', 'dt-comp-opt-wrong');
            optBtn.textContent = "\u274C " + option;
            playWrongSound();
            addMistake({ vocabId: dialogueId + '-comprehension', stage: 'comprehension-check', question: checkData.question_en || checkData.question_uz, userAnswer: option, correctAnswer: checkData.options[checkData.correct_index] });
            const correctBtn = optionsContainer.querySelectorAll("button")[checkData.correct_index];
            if (correctBtn instanceof HTMLButtonElement) {
              correctBtn.classList.add('dt-comp-opt-correct');
              correctBtn.textContent = "\u2705 " + checkData.options[checkData.correct_index];
            }
          }
          // Unlock the Continue button if all comprehension checks answered
          comprehensionGatesResolved.count++;
          if (comprehensionGatesResolved.count >= comprehensionGatesPending) {
            const continueBtn = wrapper.querySelector('.dialogue-continue-btn');
            if (continueBtn instanceof HTMLButtonElement) {
              continueBtn.disabled = false;
              continueBtn.classList.remove('dt-btn-disabled');
            }
          }
        });
        optionsContainer.appendChild(optBtn);
      });

      checkSection.appendChild(optionsContainer);
      dialogueSection.appendChild(checkSection);
    } else {
      // No comprehension check possible — auto-pass
      comprehensionAnswered = true;
    }

    // Vocabulary highlight
    if (dialogue.vocabulary_highlight && dialogue.vocabulary_highlight.length > 0) {
      const vocabHighlight = document.createElement("div");
      vocabHighlight.className = "vocab-highlight-box";

      const vocabTitle = document.createElement("div");
      vocabTitle.textContent = uz('dialogue.keyVocab');
      vocabTitle.className = "vocab-highlight-title";
      vocabHighlight.appendChild(vocabTitle);

      const vocabTags = document.createElement("div");
      vocabTags.className = "dt-vocab-tags";
      dialogue.vocabulary_highlight.forEach(word => {
        const tag = document.createElement("span");
        tag.textContent = word;
        tag.className = "vocab-tag";
        vocabTags.appendChild(tag);
      });
      vocabHighlight.appendChild(vocabTags);
      dialogueSection.appendChild(vocabHighlight);
    }

    wrapper.appendChild(dialogueSection);

    // Separator
    if (dialogueIdx < dialogueData.dialogues.length - 1) {
      const separator = document.createElement("hr");
      separator.className = "dlg-separator";
      wrapper.appendChild(separator);
    }
  });

  // ═══════════════════════════════════════════════════════════════
  // G2: LINGUISTIC PRESSURE (Dialogue X.1 — Applies to ALL stages)
  // ═══════════════════════════════════════════════════════════════
  // Per Master Document: Every dialogue gets a Linguistic Pressure pass
  // (Dialogue 1.1, 2.1, 3.1) — text vanishes 800ms after audio,
  // 2s response deadline forces proceduralization.
  {
    const tpSection = document.createElement("div");
    tpSection.className = "tp-section";
    // Inline styles removed in favor of CSS class 'tp-section'

    // Subtle animated border glow
    const glowBorder = document.createElement("div");
    glowBorder.className = "tp-glow-border";
    tpSection.appendChild(glowBorder);

    // Header with icon
    const tpHeader = document.createElement("div");
    tpHeader.className = "dt-tp-header";

    const tpIcon = document.createElement("div");
    tpIcon.className = "tp-icon";
    tpIcon.innerHTML = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#f6ad55" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

    const tpTitleBlock = document.createElement("div");
    const tpLabel = document.createElement("div");
    tpLabel.textContent = uz('dialogue.pressureMode');
    tpLabel.className = "tp-label";
    const tpTitle = document.createElement("div");
    tpTitle.textContent = isMasteryStage ? uz('dialogue.masteryChallenge') : uz('dialogue.pressureReplay');
    tpTitle.className = "tp-title";
    tpTitleBlock.appendChild(tpLabel);
    tpTitleBlock.appendChild(tpTitle);
    tpHeader.appendChild(tpIcon);
    tpHeader.appendChild(tpTitleBlock);
    tpSection.appendChild(tpHeader);

    // Description
    const tpDesc = document.createElement("p");
    tpDesc.className = "tp-desc";
    tpDesc.innerHTML = uz('dialogue.pressureDesc');
    tpSection.appendChild(tpDesc);

    // Stats pills
    const tpStats = document.createElement("div");
    tpStats.className = "dt-tp-stats";

    const pill1 = document.createElement("div");
    pill1.className = "tp-stat-pill";
    pill1.innerHTML = `<span class="tp-stat-label">${uz('dialogue.vanish')}</span><br><span class="tp-stat-val tp-stat-vanish">800ms</span>`;

    const pill2 = document.createElement("div");
    pill2.className = "tp-stat-pill";
    pill2.innerHTML = `<span class="tp-stat-label">${uz('dialogue.deadline')}</span><br><span class="tp-stat-val tp-stat-deadline">2.0s</span>`;

    const pill3 = document.createElement("div");
    const turnCount = allTurnElements.length;
    pill3.className = "tp-stat-pill";
    pill3.innerHTML = `<span class="tp-stat-label">${uz('dialogue.linesLabel')}</span><br><span class="tp-stat-val tp-stat-lines">${turnCount}</span>`;

    tpStats.appendChild(pill1);
    tpStats.appendChild(pill2);
    tpStats.appendChild(pill3);
    tpSection.appendChild(tpStats);

    // Start button
    const startTPBtn = document.createElement("button");
    startTPBtn.className = "tp-start-btn";
    startTPBtn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="white"><path d="M8 5v14l11-7z"/></svg> ${uz('dialogue.startPressure')}`;
    // Hover styles moved to CSS

    startTPBtn.addEventListener("click", () => {
      // Scroll to top of dialogue
      wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => startThinkingPressure(allTurnElements), 600);
    });

    tpSection.appendChild(startTPBtn);
    wrapper.appendChild(tpSection);
  }

  // ═══════════════════════════════════════════════════════════════
  // Phase 6.3: LISTEN & TAP — Lightweight listening comprehension
  // Reuses existing dialogue audio and text. Optional but scored.
  // ═══════════════════════════════════════════════════════════════
  {
    const listenTurns = allTurnElements.filter(te => te.turn?.audio_id || te.turn?.text);
    if (listenTurns.length >= 3) {
      addMaxScore(5);

      const listenSection = document.createElement('div');
      listenSection.className = 'listen-challenge-section';
      // Inline styles removed in favor of CSS class 'listen-challenge-section'

      const listenHeader = document.createElement('div');
      listenHeader.className = 'listen-header';
      listenHeader.textContent = '🎧 ' + (uz('dialogue.listenChallenge') || 'Listen Challenge');
      listenSection.appendChild(listenHeader);

      const listenDesc = document.createElement('p');
      listenDesc.className = 'listen-desc';
      listenDesc.textContent = uz('dialogue.listenDesc') || 'Listen to the audio, then tap the sentence you heard.';
      listenSection.appendChild(listenDesc);

      // Pick a random target turn
      const shuffledListenTurns = [...listenTurns].sort(() => Math.random() - 0.5);
      const target = shuffledListenTurns[0];
      const distractorPool = shuffledListenTurns.filter(t => t !== target);
      const distractors = distractorPool.slice(0, 2).map(t => t.turn.text || t.turn.text_en);
      const correctText = target.turn.text || target.turn.text_en;

      // Play button
      const playBtn = document.createElement('button');
      playBtn.innerHTML = '🔊 ' + (uz('dialogue.playAudio') || 'Play');
      playBtn.className = 'listen-play-btn';
      playBtn.onclick = () => {
        const audioId = target.turn.audio_id;
        if (audioId) {
          playDialogueAudio(audioId, correctText);
        } else if (typeof window.speakText === 'function') {
          window.speakText(correctText, 'en-US');
        }
      };
      listenSection.appendChild(playBtn);

      // Options
      const options = [correctText, ...distractors].sort(() => Math.random() - 0.5);
      const optContainer = document.createElement('div');
      optContainer.className = 'dt-listen-opts';

      let listenAnswered = false;
      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.className = 'listen-option-btn';
        btn.onclick = () => {
          if (listenAnswered) return;
          listenAnswered = true;
          optContainer.querySelectorAll('button').forEach(b => {
            if (b instanceof HTMLButtonElement) { b.disabled = true; b.classList.add('dt-btn-disabled'); }
          });
          if (opt === correctText) {
            btn.classList.add('ac-input-success');
            btn.textContent = '✅ ' + opt;
            playCorrectSound();
            awardPoints(5, 'Listen Challenge correct', 'dialogue');
          } else {
            btn.classList.add('dt-listen-wrong');
            btn.textContent = '❌ ' + opt;
            playWrongSound();
            addMistake({ vocabId: 'listen-challenge', stage: 'listen-tap', question: 'Listen & identify', userAnswer: opt, correctAnswer: correctText });
            // Highlight correct
            optContainer.querySelectorAll('button').forEach(b => {
              if (b.textContent?.replace(/^[✅❌]\s*/, '') === correctText || b.textContent === correctText) {
                b.classList.add('ac-input-success');
              }
            });
          }
        };
        optContainer.appendChild(btn);
      });

      listenSection.appendChild(optContainer);
      wrapper.appendChild(listenSection);
    }
  }

  // === NAVIGATION BUTTONS ===
  const navContainer = document.createElement("div");
  navContainer.className = "dlg-nav-container";

  // Back button removed — stub always returned null; real back nav is in core/navigation.js

  // Re-practice button (post-dialogue cloze gap-fill)
  const repracticeBtn = createButton('🔄 ' + uz('repractice.title'), () => {
    renderDialogueRepractice(lesson, dialogueData, wrapper, tileContainer);
  });
  repracticeBtn.classList.add('tl-uz', 'dlg-repractice-btn');
  repracticeBtn.dataset.translation = en('repractice.title');
  // Inline style removed in favor of CSS class 'dlg-repractice-btn'
  navContainer.appendChild(repracticeBtn);

  const nextBtn = createButton(uz('nav.continue') + ' →', () => transitionToTile(STATES.DONE));
  nextBtn.classList.add('tl-uz', 'dialogue-continue-btn', 'dlg-next-btn');
  nextBtn.dataset.translation = en('nav.continue') + ' →';
  // Inline style removed in favor of CSS class 'dlg-next-btn'
  // Phase 6.2: Gate Continue behind comprehension check
  if (comprehensionGatesPending > 0 && comprehensionGatesResolved.count < comprehensionGatesPending) {
    /** @type {HTMLButtonElement} */ (nextBtn).disabled = true;
    nextBtn.classList.add('dt-btn-disabled');
    nextBtn.title = uz('dialogue.answerFirst') || 'Answer the comprehension check first';
  }
  navContainer.appendChild(nextBtn);

  wrapper.appendChild(navContainer);
  tileContainer.appendChild(wrapper);

  // Apply initial language state
  updateLanguageDisplay();

}


// ============================
// G2: THINKING PRESSURE ENGINE
// ============================
// Master Document G2: VANISHING_CUE_MS=800, RESPONSE_DEADLINE=2000
// "Student to initiate production" — word bank (not typing) for mobile.
// Timeout → retry (no penalty). Wrong → show correct, move on.

/**
 * Pick the best focus word for a turn's production gap.
 * Priority: grammar_focus words in text > target[] words > longest content word.
 */
function pickG2FocusWord(turn, fullText) {
  const textLower = fullText.toLowerCase();
  const wordInText = (w) => {
    const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('\\b' + escaped + '\\b', 'i').test(fullText);
  };

  // 1st priority: grammar_focus words that appear in the text
  if (turn.grammar_focus && Array.isArray(turn.grammar_focus)) {
    for (const gf of turn.grammar_focus) {
      // grammar_focus might be a phrase like "present_continuous" — skip those
      const clean = gf.replace(/_/g, ' ');
      if (clean.includes(' ')) continue;
      if (wordInText(clean)) return clean;
    }
  }

  // 2nd priority: target vocab words from this turn
  const targets = (turn.target || []).filter(w => w.length > 1 && wordInText(w));
  if (targets.length > 0) {
    // Prefer longer targets (more pedagogically valuable)
    targets.sort((a, b) => b.length - a.length);
    return targets[0];
  }

  // 3rd fallback: longest content word in the sentence
  const stopWords = new Set([
    'a', 'an', 'the', 'i', 'to', 'in', 'on', 'at', 'of', 'and', 'or',
    'but', 'for', 'is', 'am', 'are', 'was', 'were', 'it', 'do', 'so'
  ]);
  const words = fullText
    .split(/\s+/)
    .map(w => w.replace(/[^a-zA-Z']/g, ''))
    .filter(w => w.length > 2 && !stopWords.has(w.toLowerCase()));
  if (words.length > 0) {
    words.sort((a, b) => b.length - a.length);
    return words[0];
  }
  return null;
}

/**
 * Build a gap sentence: replace focusWord with a blank span.
 * Preserves original casing for surrounding context.
 */
function buildG2GapSentence(fullText, focusWord) {
  const escaped = focusWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp('\\b' + escaped + '\\b', 'i');
  return fullText.replace(regex, '<span class="g2-gap">______</span>');
}

/**
 * Generate 2 distractor words for the word bank.
 * Sources: other turns' target words → current sentence words → fallback pool.
 */
function pickG2Distractors(correct, allTargetWords, fullText) {
  const correctLower = correct.toLowerCase();
  const distractors = [];
  const used = new Set([correctLower]);

  // Pool 1: target words from other turns
  const targetPool = [...allTargetWords]
    .filter(w => !used.has(w.toLowerCase()) && w.length > 1)
    .sort(() => Math.random() - 0.5);

  for (const w of targetPool) {
    if (distractors.length >= 2) break;
    if (!used.has(w.toLowerCase())) {
      used.add(w.toLowerCase());
      distractors.push(w);
    }
  }

  // Pool 2: words from the current sentence
  if (distractors.length < 2) {
    const sentenceWords = fullText
      .split(/\s+/)
      .map(w => w.replace(/[^a-zA-Z']/g, ''))
      .filter(w => w.length > 1 && !used.has(w.toLowerCase()));
    for (const w of sentenceWords.sort(() => Math.random() - 0.5)) {
      if (distractors.length >= 2) break;
      if (!used.has(w.toLowerCase())) {
        used.add(w.toLowerCase());
        distractors.push(w);
      }
    }
  }

  // Pool 3: generic fallback
  const fallback = ['going', 'doing', 'making', 'having', 'getting', 'looking', 'very', 'some', 'here', 'there'];
  for (const w of fallback) {
    if (distractors.length >= 2) break;
    if (!used.has(w)) {
      used.add(w);
      distractors.push(w);
    }
  }

  return distractors;
}

// Phase 7.5: G2 CSS now in src/styles/dialogue.css — loaded by injectDialogueCSS()
let g2CSSInjected = false;
function injectG2CSS() {
  if (g2CSSInjected) return;
  g2CSSInjected = true;
  // CSS is in external file: src/styles/dialogue.css
}

async function startThinkingPressure(turnElements) {
  const VANISHING_CUE_MS = 800;
  const RESPONSE_DEADLINE = 2000;
  const MAX_RETRIES = 2; // Master Doc: "turn resets (no penalty, just retry)"

  injectG2CSS();

  // §1.2 — Thinking Pressure (G2): register max possible score (5 per line)
  addMaxScore(5 * turnElements.length);

  // Collect all target words across turns for distractor pool
  const allTargetWords = [];
  turnElements.forEach(({ turn }) => {
    (turn.target || []).forEach(w => {
      if (w && !allTargetWords.includes(w)) allTargetWords.push(w);
    });
  });

  // Dim all turns initially
  turnElements.forEach(({ turnEl }) => {
    turnEl.classList.add('dt-turn-dimmed');
  });

  for (let i = 0; i < turnElements.length; i++) {
    const { textEnEl, turnEl, turn } = turnElements[i];
    const fullText = turn.text || turn.text_en || '';

    // Pick focus word for this line
    const focusWord = pickG2FocusWord(turn, fullText);

    let attempts = 0;
    let lineCompleted = false;

    while (!lineCompleted && attempts <= MAX_RETRIES) {
      attempts++;

      // ── Scroll & highlight ──
      turnEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      turnEl.classList.remove('dt-turn-dimmed', 'dt-turn-completed');
      turnEl.classList.add('dt-turn-active');

      // Turn counter
      const counterOverlay = document.createElement('div');
      counterOverlay.className = 'dt-tp-counter';
      counterOverlay.textContent = `${i + 1}`;
      turnEl.appendChild(counterOverlay);

      // Ensure text is visible for this attempt
      textEnEl.classList.remove('dt-text-hidden');
      textEnEl.classList.add('dt-text-visible-no-transition');

      // Play audio if available
      if (turn.audio_id && window.dialogueAudioPlayer) {
        const unitFolder = 'unit_' + (typeof getCurrentUnitId === 'function' ? getCurrentUnitId() : 'U01').toLowerCase().slice(1);
        const audioPath = `/audio_assets/${unitFolder}/lesson_dialogues/${turn.audio_id}.mp3`;
        if (window.__DEV_AUDIT__) console.log('G2 Audio:', audioPath);
        try {
          window.dialogueAudioPlayer.play(audioPath, /** @type {HTMLButtonElement} */(turnEl.querySelector('.dlg-audio-btn') || document.createElement('button')));
        } catch (e) { console.warn('G2 audio error:', e); }
      }

      await new Promise(r => setTimeout(r, VANISHING_CUE_MS));
      textEnEl.classList.remove('dt-text-visible-no-transition');
      textEnEl.classList.add('dt-text-hidden');

      // ── Build word bank production UI ──
      if (focusWord) {
        const gapHtml = buildG2GapSentence(fullText, focusWord);
        const distractors = pickG2Distractors(focusWord, allTargetWords, fullText);
        // Shuffle options (Fisher-Yates)
        const options = [focusWord, ...distractors];
        for (let j = options.length - 1; j > 0; j--) {
          const k = Math.floor(Math.random() * (j + 1));
          [options[j], options[k]] = [options[k], options[j]];
        }

        const bankOverlay = document.createElement('div');
        bankOverlay.className = 'g2-bank-overlay';

        // Gap sentence
        const gapSentenceEl = document.createElement('div');
        gapSentenceEl.className = 'g2-gap-sentence';
        gapSentenceEl.innerHTML = gapHtml;
        bankOverlay.appendChild(gapSentenceEl);

        // Word bank options
        const optionsRow = document.createElement('div');
        optionsRow.className = 'g2-options';
        options.forEach(word => {
          const btn = document.createElement('button');
          btn.className = 'g2-option-btn';
          btn.textContent = word;
          optionsRow.appendChild(btn);
        });
        bankOverlay.appendChild(optionsRow);

        // Timer bar
        const timerBar = document.createElement('div');
        timerBar.className = 'g2-timer-bar';
        timerBar.style.setProperty('--g2-deadline', RESPONSE_DEADLINE + 'ms');
        bankOverlay.appendChild(timerBar);

        // Retry hint (show on retry attempts)
        if (attempts > 1) {
          const retryHint = document.createElement('div');
          retryHint.className = 'g2-retry-label';
          retryHint.textContent = `⏱ Try again (${attempts}/${MAX_RETRIES + 1})`;
          bankOverlay.appendChild(retryHint);
        }

        turnEl.appendChild(bankOverlay);

        // Start timer animation (on next frame so CSS transition triggers)
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            timerBar.classList.add('running');
            timerBar.style.width = '0';
          });
        });

        // ── Wait for student tap or timeout ──
        const result = await new Promise(resolve => {
          let resolved = false;
          const deadline = setTimeout(() => {
            if (!resolved) { resolved = true; resolve({ type: 'timeout' }); }
          }, RESPONSE_DEADLINE);

          optionsRow.querySelectorAll('.g2-option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              if (resolved) return;
              resolved = true;
              clearTimeout(deadline);
              const chosen = btn.textContent.trim();
              const isCorrect = chosen.toLowerCase() === focusWord.toLowerCase();
              resolve({ type: isCorrect ? 'correct' : 'wrong', btn, chosen });
            });
          });
        });

        const gapSpan = gapSentenceEl.querySelector('.g2-gap');

        if (result.type === 'correct') {
          // ✅ Correct — fill gap green, flash button, award points
          lineCompleted = true;
          result.btn.classList.add('chosen-correct');
          optionsRow.querySelectorAll('.g2-option-btn').forEach(b => b.classList.add('ac-state-disabled'));
          if (gapSpan) { gapSpan.textContent = focusWord; gapSpan.classList.add('filled-correct'); }
          playCorrectSound();
          awardPoints(5, 'G2 Thinking Pressure — correct production', 'dialogue');
          await new Promise(r => setTimeout(r, 800));

        } else if (result.type === 'wrong') {
          // ❌ Wrong — highlight correct, show answer, move on (no retry for wrong taps)
          lineCompleted = true;
          result.btn.classList.add('chosen-wrong');
          optionsRow.querySelectorAll('.g2-option-btn').forEach(b => {
            if (b.textContent.trim().toLowerCase() === focusWord.toLowerCase()) {
              b.classList.add('reveal-correct');
            }
            b.classList.add('disabled');
          });
          if (gapSpan) { gapSpan.textContent = focusWord; gapSpan.classList.add('filled-wrong'); }
          playWrongSound();
          addMistake({ vocabId: turn?.target?.[0] || 'g2-turn' + i, stage: 'g2-thinking-pressure', question: fullText, userAnswer: result.chosen, correctAnswer: focusWord });
          await new Promise(r => setTimeout(r, 1200));

        } else {
          // ⏱ Timeout — Master Doc: "turn resets (no penalty, just retry)"
          optionsRow.querySelectorAll('.g2-option-btn').forEach(b => b.classList.add('ac-state-disabled'));
          if (gapSpan) gapSpan.textContent = '⏱';
          await new Promise(r => setTimeout(r, 600));

          // If max retries exhausted, reveal answer and move on
          if (attempts > MAX_RETRIES) {
            lineCompleted = true;
            if (gapSpan) { gapSpan.textContent = focusWord; gapSpan.classList.add('filled-correct'); }
            await new Promise(r => setTimeout(r, 800));
          }
        }

        // Clean up overlay
        bankOverlay.remove();

      } else {
        // No suitable focus word — graceful degradation: passive vanish + reveal
        const timerBar = document.createElement('div');
        timerBar.className = 'g2-timer-bar';
        timerBar.style.setProperty('--g2-deadline', RESPONSE_DEADLINE + 'ms');
        turnEl.appendChild(timerBar);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          timerBar.classList.add('running');
          timerBar.style.width = '0';
        }));
        await new Promise(r => setTimeout(r, RESPONSE_DEADLINE));
        timerBar.remove();
        lineCompleted = true;
        // Still award points for passive line (graceful degradation)
        awardPoints(5, 'G2 passive line (no target words)', 'dialogue');
      }

      // Clean up counter
      counterOverlay.remove();
    }

    // ── Restore text after line is complete ──
    textEnEl.classList.remove('dt-text-hidden');
    textEnEl.classList.add('dt-text-restored');

    // Mark turn as completed — keep visible but subtle
    turnEl.classList.remove('dt-turn-active');
    turnEl.classList.add('dt-turn-completed');

    // Brief pause between turns
    await new Promise(r => setTimeout(r, 500));
  }

  // Restore all turns to full visibility at end
  turnElements.forEach(({ turnEl }) => {
    turnEl.classList.remove('dt-turn-dimmed', 'dt-turn-completed');
  });
}


// ============================
// G4: MASTERY REPRODUCTION HELPERS
// ============================

/**
 * Fuzzy similarity: normalized Levenshtein distance.
 * Returns 0.0–1.0 where 1.0 = exact match.
 */
function computeFuzzySimilarity(a, b) {
  const sa = a.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
  const sb = b.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
  if (sa === sb) return 1.0;
  const lenA = sa.length, lenB = sb.length;
  if (!lenA || !lenB) return 0;
  // Levenshtein DP
  const matrix = Array.from({ length: lenA + 1 }, (_, i) =>
    Array.from({ length: lenB + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= lenA; i++) {
    for (let j = 1; j <= lenB; j++) {
      const cost = sa[i - 1] === sb[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return 1 - matrix[lenA][lenB] / Math.max(lenA, lenB);
}

// Phase 7.5: G4 CSS now in src/styles/dialogue.css — loaded by injectDialogueCSS()
let g4CSSInjected = false;
function injectG4CSS() {
  if (g4CSSInjected) return;
  g4CSSInjected = true;
  // CSS is in external file: src/styles/dialogue.css
}


// ============================
// DIALOGUE RE-PRACTICE (Post-Dialogue Cloze System)
// ============================
// Research: Testing Effect (Roediger & Karpicke 2006), Desirable Difficulty (Bjork 1994)
// Progressive cloze removal: Stage 1 (easy) → Stage 2 (medium) → Stage 3 (hard)
// Savol (question) / Javob (answer) indicators for dialogue structure awareness

// Phase 7.5: Re-practice CSS now in src/styles/repractice.css
let repracticeCSSInjected = false;
function injectRepracticeCSS() {
  if (repracticeCSSInjected) return;
  repracticeCSSInjected = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'src/styles/repractice.css';
  document.head.appendChild(link);
}

/**
 * Render the dialogue re-practice cloze exercise.
 * Progressive difficulty: Stage 1 (1-2 gaps), Stage 2 (3-4 gaps), Stage 3 (keywords only)
 * Savol/Javob indicators on each turn
 *
 * @param {Object} lesson - Lesson data
 * @param {Object} dialogueData - The lesson_dialogue object
 * @param {HTMLElement} wrapper - The dialogue wrapper to replace
 * @param {HTMLElement} tileContainer - The tile container
 */
function renderDialogueRepractice(lesson, dialogueData, wrapper, tileContainer) {
  injectRepracticeCSS();

  // Get all dialogue turns — preserve target/grammar_focus for gap selection (§4.5)
  const allTurns = [];
  (dialogueData.dialogues || []).forEach(d => {
    (d.turns || []).forEach((t, idx) => {
      allTurns.push({
        speaker: t.speaker || (idx % 2 === 0 ? 'A' : 'B'),
        text: t.text || '',
        text_uz: t.text_uz || '',
        isQuestion: !!(t.text && t.text.trim().endsWith('?')),
        dialogueId: d.id || 'D1',
        target: t.target || [],
        grammar_focus: t.grammar_focus || [],
      });
    });
  });

  if (allTurns.length === 0) return;

  let currentStage = 1;
  const maxStage = 3;

  function renderStage(stage) {
    // Clear container
    const container = document.createElement('div');
    container.className = 'repractice-container';

    // Instruction banner for repractice
    const rpBanner = createInstructionBanner('repractice');
    if (rpBanner) container.appendChild(rpBanner);

    // Header
    const header = document.createElement('div');
    header.className = 'repractice-header';

    const titleEl = document.createElement('h2');
    titleEl.textContent = uz('repractice.title');
    titleEl.className = 'repractice-title tl-uz';
    titleEl.dataset.translation = en('repractice.title');
    header.appendChild(titleEl);

    const stageKey = `repractice.stage${stage}`;
    const stageBadge = document.createElement('span');
    stageBadge.className = `repractice-stage-badge repractice-stage-${stage}`;
    stageBadge.textContent = uz(stageKey);
    stageBadge.classList.add('tl-uz');
    stageBadge.dataset.translation = en(stageKey);
    header.appendChild(stageBadge);

    container.appendChild(header);

    // §4.5 — Pedagogical gap selection: grammar_focus → target vocab → content words
    // Deterministic: Stage 2 includes ALL Stage 1 gaps + more; Stage 3 = Stage 2 + more
    const wordBank = new Set();
    const stopWords = new Set(['the', 'a', 'an', 'i', 'is', 'am', 'are', 'in', 'on', 'at', 'to', 'and', 'or', 'but', 'for', 'of', 'do', 'no', 'so', 'it']);

    // Collect grammar focus words across all turns
    const grammarKeywords = new Set();
    allTurns.forEach(t => {
      (t.grammar_focus || []).forEach(gf => {
        // grammar_focus might be phrases like "present_continuous" — extract individual words where possible
        gf.replace(/_/g, ' ').split(/\s+/).forEach(w => { if (w.length > 1) grammarKeywords.add(w.toLowerCase()); });
      });
    });

    const turnsWithGaps = allTurns.map((turn, tIdx) => {
      const words = turn.text.split(/\s+/);
      const targetSet = new Set((turn.target || []).map(w => w.toLowerCase()));

      // Classify each word
      const classified = words.map((w, i) => {
        const clean = w.replace(/[.,!?;:'"]/g, '').toLowerCase();
        const isGrammarFocus = grammarKeywords.has(clean) || targetSet.has(clean);
        const isTargetVocab = targetSet.has(clean);
        const isContentWord = clean.length > 2 && !stopWords.has(clean);
        return { word: w, clean, i, isGrammarFocus, isTargetVocab, isContentWord };
      });

      // Stage 1: Only grammar focus / target words (1-2 per turn)
      const stage1Gaps = classified.filter(c => c.isGrammarFocus).map(c => c.i);
      const stage1 = stage1Gaps.slice(0, Math.max(1, Math.min(stage1Gaps.length, 2)));

      // Stage 2: Stage 1 gaps PLUS additional target/content words (up to 4)
      const stage2Extra = classified.filter(c => c.isContentWord && !stage1.includes(c.i)).map(c => c.i);
      const stage2 = [...stage1, ...stage2Extra.slice(0, Math.max(1, 4 - stage1.length))];

      // Stage 3: Stage 2 gaps PLUS all remaining content words (except first word)
      const stage3Extra = classified.filter(c => c.isContentWord && c.i !== 0 && !stage2.includes(c.i)).map(c => c.i);
      const stage3 = [...stage2, ...stage3Extra];

      let gaps;
      if (stage === 1) gaps = stage1.length > 0 ? stage1 : classified.filter(c => c.isContentWord).slice(0, 1).map(c => c.i);
      else if (stage === 2) gaps = stage2;
      else gaps = stage3;

      gaps.forEach(gi => { if (gi < words.length) wordBank.add(words[gi].replace(/[.,!?;:'"]/g, '')); });

      return { ...turn, words, gaps, tIdx };
    });

    // §4.5 — Smart distractors from lesson vocabulary (NOT hardcoded -ing words)
    // Pool: other words from the dialogue that aren't in gaps + grammar confusables
    const distractorPool = [];
    allTurns.forEach(turn => {
      turn.text.split(/\s+/).forEach(w => {
        const clean = w.replace(/[.,!?;:'"]/g, '');
        if (clean.length > 2 && !wordBank.has(clean) && !distractorPool.includes(clean)) {
          distractorPool.push(clean);
        }
      });
      (turn.target || []).forEach(w => {
        if (!wordBank.has(w) && !distractorPool.includes(w)) distractorPool.push(w);
      });
    });
    // Shuffle and add 3 distractors
    for (let j = distractorPool.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [distractorPool[j], distractorPool[k]] = [distractorPool[k], distractorPool[j]];
    }
    distractorPool.slice(0, 3).forEach(d => wordBank.add(d));

    // Word bank UI
    const bankEl = document.createElement('div');
    bankEl.className = 'repractice-word-bank';
    const bankWords = Array.from(wordBank).sort(() => Math.random() - 0.5);
    bankWords.forEach(word => {
      const chip = document.createElement('span');
      chip.className = 'repractice-word-chip';
      chip.textContent = word;
      chip.dataset.word = word.toLowerCase();
      chip.addEventListener('click', () => {
        // Find first empty gap and fill it
        const emptyGap = /** @type {HTMLElement|null} */ (container.querySelector('.repractice-gap:not(.filled)'));
        if (emptyGap) {
          emptyGap.textContent = word;
          emptyGap.dataset.userAnswer = word;
          emptyGap.classList.add('filled');
          chip.classList.add('used');
        }
      });
      bankEl.appendChild(chip);
    });
    container.appendChild(bankEl);

    // Render turns with gaps
    turnsWithGaps.forEach(turn => {
      const turnEl = document.createElement('div');
      turnEl.className = 'repractice-turn';

      // Role indicator with savol/javob tag
      const roleEl = document.createElement('div');
      roleEl.className = 'repractice-role';
      roleEl.innerHTML = `
        <span class="repractice-role-icon">${turn.speaker === 'A' || turn.speaker === 'Person A' ? '👤' : '👥'}</span>
        <span class="repractice-role-tag ${turn.isQuestion ? 'tag-savol' : 'tag-javob'}">
          ${turn.isQuestion ? uz('dialogue.savol') : uz('dialogue.javob')}
        </span>
      `;
      turnEl.appendChild(roleEl);

      // Text with gaps
      const textEl = document.createElement('div');
      textEl.className = 'repractice-text';

      turn.words.forEach((word, wIdx) => {
        if (turn.gaps.includes(wIdx)) {
          const gap = document.createElement('span');
          gap.className = 'repractice-gap';
          gap.contentEditable = 'true';
          gap.dataset.answer = word.replace(/[.,!?;:'"]/g, '');
          gap.dataset.punctuation = word.match(/[.,!?;:'"]+$/)?.[0] || '';
          gap.setAttribute('spellcheck', 'false');
          gap.addEventListener('input', () => {
            if (gap.textContent.trim()) {
              gap.dataset.userAnswer = gap.textContent.trim();
              gap.classList.add('filled');
            } else {
              gap.classList.remove('filled');
              delete gap.dataset.userAnswer;
            }
          });
          textEl.appendChild(gap);
          // Add punctuation after gap if any
          if (gap.dataset.punctuation) {
            textEl.appendChild(document.createTextNode(gap.dataset.punctuation + ' '));
          } else {
            textEl.appendChild(document.createTextNode(' '));
          }
        } else {
          textEl.appendChild(document.createTextNode(word + ' '));
        }
      });

      turnEl.appendChild(textEl);
      container.appendChild(turnEl);
    });

    // Feedback area
    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'repractice-feedback dt-feedback-hidden';
    container.appendChild(feedbackEl);

    // Navigation
    const navEl = document.createElement('div');
    navEl.className = 'repractice-nav';

    // Check button
    const checkBtn = createButton('✓ ' + uz('buttons.check'), () => {
      const gaps = container.querySelectorAll('.repractice-gap');
      let correct = 0;
      let total = gaps.length;

      // §1.2 — Re-practice Cloze: register max possible score (3 per gap)
      addMaxScore(3 * total);

      gaps.forEach(gapEl => {
        const gap = /** @type {HTMLElement} */ (gapEl);
        const answer = (gap.dataset.answer || '').toLowerCase();
        const userAnswer = (gap.dataset.userAnswer || gap.textContent || '').trim().toLowerCase();

        if (userAnswer === answer) {
          gap.classList.add('correct-gap');
          gap.classList.remove('wrong-gap');
          correct++;
        } else {
          gap.classList.add('wrong-gap');
          gap.classList.remove('correct-gap');
          // Show correct answer below
          if (!gap.dataset.correctionShown) {
            const correction = document.createElement('span');
            correction.textContent = ' → ' + gap.dataset.answer;
            correction.className = 'repractice-correction';
            gap.parentNode.insertBefore(correction, gap.nextSibling);
            gap.dataset.correctionShown = 'true';
          }
        }
      });

      feedbackEl.classList.remove('dt-feedback-hidden');
      // §1.2 — Re-practice Cloze: award 3 points per correct gap
      if (correct > 0) {
        awardPoints(3 * correct, `Re-practice Cloze ${correct}/${total} correct`, 'dialogue');
      }
      if (correct === total) {
        playCorrectSound();
        feedbackEl.textContent = uz('repractice.allCorrect');
        feedbackEl.className = 'repractice-feedback repractice-feedback-correct';
        // Award XP for perfect re-practice
        if (typeof window.StateActions?.awardXP === 'function') {
          window.StateActions.awardXP(15 * stage, `Re-practice Stage ${stage} perfect`);
        }
      } else {
        playWrongSound();
        feedbackEl.textContent = uz('repractice.someWrong', { count: total - correct });
        feedbackEl.className = 'repractice-feedback repractice-feedback-wrong';
      }

      // Show next stage button if passed
      if (correct >= Math.ceil(total * 0.7) && stage < maxStage) {
        const nextStageBtn = createButton('🔄 ' + uz('repractice.nextStage'), () => {
          currentStage = stage + 1;
          tileContainer.innerHTML = '';
          renderStage(currentStage);
        });
        nextStageBtn.classList.add('tl-uz', 'repractice-next-stage-btn');
        nextStageBtn.dataset.translation = en('repractice.nextStage');
        navEl.appendChild(nextStageBtn);
      }
    });
    checkBtn.classList.add('tl-uz');
    checkBtn.dataset.translation = en('buttons.check');
    navEl.appendChild(checkBtn);

    // Back to dialogue button
    const backDlgBtn = createButton(uz('buttons.back') + ' ← ' + uz('tiles.dialogue'), () => {
      tileContainer.innerHTML = '';
      renderLessonDialogueTile(lesson);
    });
    backDlgBtn.classList.add('tl-uz');
    backDlgBtn.dataset.translation = en('buttons.back') + ' ← ' + en('tiles.dialogue');
    navEl.appendChild(backDlgBtn);

    // Continue to next tile button
    const continueBtn = createButton(uz('nav.continue') + ' →', () => transitionToTile(STATES.DONE));
    continueBtn.classList.add('tl-uz', 'repractice-continue-btn');
    continueBtn.dataset.translation = en('nav.continue') + ' →';
    navEl.appendChild(continueBtn);

    container.appendChild(navEl);
    tileContainer.innerHTML = '';
    tileContainer.appendChild(container);
  }

  renderStage(currentStage);
}

/**
 * Phase 6.2: Auto-generate a comprehension check MCQ when dialogue data
 * doesn't include one. Picks a random turn and asks "What did [speaker] say?"
 * @param {Object} dialogue - Dialogue object with turns[]
 * @returns {Object|null} { question_uz, question_en, options[], correct_index }
 */
function _autoGenerateComprehensionCheck(dialogue) {
  try {
    const turns = dialogue?.turns;
    if (!turns || turns.length < 3) return null;

    // Pick a random non-trivial turn
    const candidates = turns.filter(t => t.text && t.text.split(/\s+/).length >= 3);
    if (candidates.length < 1) return null;
    const target = candidates[Math.floor(Math.random() * candidates.length)];
    const speaker = target.speaker || 'Speaker';

    // Build distractors from OTHER turns
    const others = candidates.filter(t => t !== target);
    const distractors = [];
    const shuffled = [...others].sort(() => Math.random() - 0.5);
    for (let i = 0; i < Math.min(2, shuffled.length); i++) {
      distractors.push(shuffled[i].text);
    }
    // If not enough distractors, fabricate one by modifying the correct answer
    while (distractors.length < 2) {
      const words = target.text.split(/\s+/);
      if (words.length > 2) {
        // Swap two words to create a plausible wrong answer
        const copy = [...words];
        const i1 = Math.floor(Math.random() * copy.length);
        const i2 = (i1 + 1) % copy.length;
        [copy[i1], copy[i2]] = [copy[i2], copy[i1]];
        distractors.push(copy.join(' '));
      } else {
        distractors.push('I don\'t know');
      }
    }

    // Shuffle options with correct answer
    const options = [target.text, ...distractors].sort(() => Math.random() - 0.5);
    const correct_index = options.indexOf(target.text);

    return {
      question_uz: `${speaker} nima dedi?`,
      question_en: `What did ${speaker} say?`,
      options,
      correct_index
    };
  } catch (e) {
    console.warn('_autoGenerateComprehensionCheck error:', e);
    return null;
  }
}


// Backward compatibility bridge
window.renderLessonDialogueTile = renderLessonDialogueTile;
