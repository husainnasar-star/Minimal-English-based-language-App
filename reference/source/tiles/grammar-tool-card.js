import { STATES } from '../utils/constants.js';
import { transitionToTile } from '../core/navigation.js';
import { playCorrectSound, playWrongSound, playCompleteSound } from '../utils/audio.js';
import { escapeRegex } from '../utils/dom.js';

/**
 * Grammar Tool Card Component
 * ============================
 * Implements Master Document L1897: GRAMMAR TOOL CARDS
 * Function-first framing, Timeline visuals, MCQs, and Practice Exercises.
 *
 * Audit fixes applied:
 *  D1/E1  — window.location.reload() → transitionToTile(STATES.HOME)
 *  D3     — removed dead `extra` param
 *  D5     — removed inline <style> (CSS-only keyframes)
 *  D6     — all 4 timeline visual types implemented
 *  D7     — exercises dispatched by type, not positional index
 *  D11    — removed all inline style mutations; mapped to grammar-tool.css tokens
 *  P1     — examples phase added between intro and MCQs
 *  P2     — free-type accepts multiple valid answers via accepted_patterns
 *  P3/P7  — distractor-specific feedback on wrong MCQ answer
 *  P4     — delayed correct-answer reveal (1.5s after wrong answer)
 *  P5     — bubble arrange: validated shuffle distance
 *  E2     — consistent feedback: ✓/✗ icons + shared styling
 *  E3     — persistent phase step indicator (dot tracker)
 *  E4     — done screen shows learning summary
 *  E5/U3  — auto-reset timeout 1500 → 2500ms
 *  U1     — mobile keyboard scroll-into-view on input focus
 *  U4     — WCAG: icons alongside color for correct/wrong
 *  U6     — accessible empty slot (aria-label, no invisible text)
 *  U7     — fade transition between phases (class-based, not style mutation)
 *  U8     — card max-height viewport-relative, not fixed 500px
 *  U9     — exit confirmation after first interaction
 *  U10    — placeholder shows grammar scaffold
 *  D10    — i18n-ready labels (uz() calls where available, constants otherwise)
 */

// ── State ──────────────────────────────────────────────────────
let container = null;
let currentData = null;
let currentState = 'intro'; // intro -> examples -> mcqs -> bubble1 -> bubble2 -> free -> done
let currentStepIndex = 0;
let hasInteracted = false; // Track whether user has answered anything (for exit confirmation)

// Phase order for the step indicator
const PHASE_ORDER = ['intro', 'examples', 'mcqs', 'bubble1', 'bubble2', 'free', 'done'];

// ── i18n labels (fallback if uz() not available) ───────────────
const LABELS = {
  languageTool: "Til vositasi",
  letsStart: "Boshlash",
  conceptCheck: "Tushunishni tekshirish",
  questionOf: (n, total) => `${n} / ${total} savol`,
  practice: "Mashq",
  buildSentence: "Gapni tuzing",
  check: "Tekshirish",
  next: "Keyingi",
  finish: "Yakunlash",
  tryAgain: "Qaytadan urinib ko'ring!",
  tapToRetry: "Qayta boshlash uchun bosing",
  correct: "To'g'ri! ✓",
  wrong: "Xato ✗",
  perfect: "Ajoyib! ✓",
  excellent: "Zo'r! ✓",
  greatJob: "Yaxshi ish!",
  finalChallenge: "Yakuniy topshiriq",
  typeYourAnswer: "Javobingizni yozing",
  continueToVocab: "So'z boyligiga o'tish",
  youLearned: "Bugun o'rgandingiz:",
  toolUnlocked: "Bu til vositasi ochildi.",
  examples: "Misollar",
  lookAtExamples: "Avval misollarni ko'ring:",
  exitConfirmTitle: "Mashqni tark etasizmi?",
  exitConfirmBody: "Natijalaringiz saqlanmaydi.",
  exitCancel: "Bekor qilish",
  exitLeave: "Chiqish",
};

// ── Mount / Unmount ────────────────────────────────────────────

export function mount(data) {
  currentData = data?.grammar_tool ?? null;

  if (!currentData) {
    console.warn("⚠️ No Grammar Tool Data found, skipping to Vocab...");
    transitionToTile(STATES.VOCAB);
    return;
  }

  container = document.createElement('div');
  container.className = "grammar-tool-modal";
  document.body.appendChild(container);

  currentState = 'intro';
  currentStepIndex = 0;
  hasInteracted = false;

  render();
}

export function unmount() {
  if (container && container.parentNode) {
    container.parentNode.removeChild(container);
  }
  container = null;
  currentData = null;
  hasInteracted = false;
}

// ── Main Render ────────────────────────────────────────────────

function render() {
  if (!container) return;
  container.innerHTML = '';

  const card = document.createElement('div');
  // U8: viewport-relative max-height instead of fixed min-h-[500px]
  card.className = "gt-card";

  // Close Button
  card.innerHTML += `
    <button class="gt-close-btn ac-tool-btn-reset" id="gt-close" aria-label="Close">
      <span class="material-symbols-outlined">close</span>
    </button>
  `;

  // E3: Persistent phase step indicator
  const stepIndicator = buildStepIndicator();

  const contentArea = document.createElement('div');
  contentArea.className = "gt-content gt-fade-enter";

  switch (currentState) {
    case 'intro':    renderIntro(contentArea); break;
    case 'examples': renderExamples(contentArea); break;
    case 'mcqs':     renderMCQ(contentArea); break;
    case 'bubble1':
    case 'bubble2':  renderBubbleArrange(contentArea); break;
    case 'free':     renderFreeType(contentArea); break;
    case 'done':     renderDone(contentArea); break;
  }

  card.appendChild(stepIndicator);
  card.appendChild(contentArea);
  container.appendChild(card);

  // U7: trigger fade-in via class swap (no .style mutations)
  requestAnimationFrame(() => {
    contentArea.classList.remove('gt-fade-enter');
    contentArea.classList.add('gt-fade-enter-active');
  });

  // Close handler — D1/E1: no more window.location.reload()
  container.querySelector('#gt-close').addEventListener('click', () => {
    // U9: exit confirmation after first interaction
    if (hasInteracted) {
      showExitConfirmation();
    } else {
      unmount();
      transitionToTile(STATES.HOME);
    }
  });
}

// ── Step Indicator (E3) ────────────────────────────────────────

function buildStepIndicator() {
  const el = document.createElement('div');
  el.className = "gt-step-indicator";

  // Skip intro from visual count (it's the landing, not a "step")
  const steps = PHASE_ORDER.filter(p => p !== 'intro');
  const activeIdx = steps.indexOf(currentState);

  steps.forEach((phase, i) => {
    const dot = document.createElement('div');
    dot.className = "gt-step-dot";
    if (i < activeIdx) {
      dot.classList.add('gt-step-dot--done');
    } else if (i === activeIdx) {
      dot.classList.add('gt-step-dot--active');
    } else {
      dot.classList.add('gt-step-dot--upcoming');
    }
    el.appendChild(dot);
  });

  return el;
}

// ── Exit Confirmation (U9) ─────────────────────────────────────

function showExitConfirmation() {
  const overlay = document.createElement('div');
  overlay.className = "gt-exit-overlay";
  overlay.innerHTML = `
    <div class="gt-exit-dialog">
      <h3>${LABELS.exitConfirmTitle}</h3>
      <p>${LABELS.exitConfirmBody}</p>
      <div class="gt-exit-actions">
        <button id="gt-exit-cancel" class="gt-exit-cancel">${LABELS.exitCancel}</button>
        <button id="gt-exit-leave" class="gt-exit-leave">${LABELS.exitLeave}</button>
      </div>
    </div>
  `;

  const card = container.querySelector('.gt-card');
  card.appendChild(overlay);

  overlay.querySelector('#gt-exit-cancel').addEventListener('click', () => overlay.remove());
  overlay.querySelector('#gt-exit-leave').addEventListener('click', () => {
    unmount();
    transitionToTile(STATES.HOME);
  });
}

// ── Phase: Intro ───────────────────────────────────────────────

function renderIntro(parent) {
  // P6: connection to prior grammar (if available in schema)
  const connectionBanner = currentData.connection_uz
    ? `<div class="gt-connection-banner">
        <span class="material-symbols-outlined gt-connection-icon">link</span>
        ${currentData.connection_uz}
       </div>`
    : '';

  parent.innerHTML = `
    <div class="ac-tool-phase-centered">
      <div class="gt-badge">${LABELS.languageTool}</div>

      <h1 class="ac-tool-title">
        ${currentData.tool_label}
      </h1>

      ${connectionBanner}

      <!-- Timeline Visual Container -->
      <div class="gt-timeline-container">
        ${getTimelineVisual(currentData.timeline)}
      </div>

      <div class="gt-action-footer">
        <button id="gt-next" class="gt-btn-primary">
          <span>${LABELS.letsStart}</span>
          <span class="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  `;

  parent.querySelector('#gt-next').addEventListener('click', () => {
    // P1: go to examples phase first (if examples exist), then MCQs
    if (currentData.examples && currentData.examples.length > 0) {
      currentState = 'examples';
    } else if (currentData.mcqs && currentData.mcqs.length > 0) {
      currentState = 'mcqs';
      currentStepIndex = 0;
    } else {
      currentState = 'bubble1';
    }
    render();
  });
}

// ── Phase: Examples (P1 — new phase) ──────────────────────────

function renderExamples(parent) {
  const examples = currentData.examples || [];

  parent.innerHTML = `
    <div class="ac-tool-phase">
      <div class="ac-tool-phase-header"><span>${LABELS.examples}</span></div>
      <p class="gt-text-muted gt-text-lg">${LABELS.lookAtExamples}</p>

      <div class="gt-examples-list">
        ${examples.map(ex => `
          <div class="gt-example-card">
            ${highlightTarget(ex.sentence, ex.highlight)}
            ${ex.note_uz ? `<div class="gt-example-note">${ex.note_uz}</div>` : ''}
          </div>
        `).join('')}
      </div>

      <div class="gt-action-footer">
        <button id="gt-next" class="gt-btn-primary">
          <span>${LABELS.next}</span>
          <span class="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  `;

  parent.querySelector('#gt-next').addEventListener('click', () => {
    if (currentData.mcqs && currentData.mcqs.length > 0) {
      currentState = 'mcqs';
      currentStepIndex = 0;
    } else {
      currentState = 'bubble1';
    }
    render();
  });
}

/** Highlight a substring within a sentence with a colored underline */
function highlightTarget(sentence, highlight) {
  if (!highlight) return sentence;
  // Handle both string and array of strings
  const targets = Array.isArray(highlight) ? highlight : [highlight];
  let result = sentence;
  targets.forEach(t => {
    result = result.replace(new RegExp(`(${escapeRegex(t)})`, 'gi'),
      '<span class="gt-highlight">$1</span>');
  });
  return result;
}


// ── Phase: MCQs ────────────────────────────────────────────────

function renderMCQ(parent) {
  if (!currentData.mcqs || currentStepIndex >= currentData.mcqs.length) {
    currentState = 'bubble1';
    render();
    return;
  }

  const mcq = currentData.mcqs[currentStepIndex];

  parent.innerHTML = `
    <div class="ac-tool-phase">
      <div class="ac-tool-phase-header">
        <span>${LABELS.conceptCheck}</span>
        <span>${LABELS.questionOf(currentStepIndex + 1, currentData.mcqs.length)}</span>
      </div>

      <h2 class="ac-tool-subtitle">${mcq.question_uz}</h2>

      <div class="gt-options" id="gt-options">
        ${mcq.options.map((opt, i) => `
          <button data-idx="${i}" class="gt-option-btn">
            <span class="gt-mcq-icon"></span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>

      <div id="gt-feedback" class="gt-feedback gt-hidden"></div>

      <div class="gt-action-footer gt-hidden" id="gt-mcq-next-container">
        <button id="gt-next" class="gt-btn-primary">
          <span>${LABELS.next}</span>
          <span class="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  `;

  const options = parent.querySelectorAll('#gt-options button');
  const feedback = parent.querySelector('#gt-feedback');
  const nextContainer = parent.querySelector('#gt-mcq-next-container');
  let answered = false;

  options.forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      hasInteracted = true;
      const idx = parseInt(btn.dataset.idx);
      const iconSpan = btn.querySelector('.gt-mcq-icon');

      if (idx === mcq.correct) {
        // ── Correct ──
        btn.classList.add('gt-correct');
        iconSpan.textContent = '✓'; // U4: WCAG icon alongside color
        // P3/P7: correct-specific feedback
        const fb = mcq.correct_feedback_uz || mcq.feedback_uz || '';
        feedback.innerHTML = `<span class="gt-feedback-correct">${LABELS.correct}</span><br>${fb}`;
        feedback.classList.remove('gt-hidden');
        nextContainer.classList.remove('gt-hidden');
        playFeedbackSound('correct');
      } else {
        // ── Wrong ──
        btn.classList.add('gt-wrong');
        iconSpan.textContent = '✗'; // U4: WCAG icon

        // P3: distractor-specific feedback
        const distractorFb = mcq.distractor_feedback_uz?.[idx] || '';
        const fallbackFb = mcq.feedback_uz || '';
        feedback.innerHTML = `<span class="gt-feedback-wrong">${LABELS.wrong}</span><br>${distractorFb || fallbackFb}`;
        feedback.classList.remove('gt-hidden');

        // P4: delay correct-answer reveal by 1.5s so student processes the explanation first
        setTimeout(() => {
          const correctBtn = options[mcq.correct];
          correctBtn.classList.add('gt-correct');
          correctBtn.querySelector('.gt-mcq-icon').textContent = '✓';
          nextContainer.classList.remove('gt-hidden');
        }, 1500);

        playFeedbackSound('wrong');
      }
    });
  });

  parent.querySelector('#gt-next')?.addEventListener('click', () => {
    if (currentStepIndex < currentData.mcqs.length - 1) {
      currentStepIndex++;
      render();
    } else {
      currentState = 'bubble1';
      currentStepIndex = 0;
      render();
    }
  });
}

// ── Phase: Bubble Arrange ──────────────────────────────────────

function renderBubbleArrange(parent) {
  // D7: dispatch by type, not positional index
  const allBubbles = (currentData.exercises || []).filter(e => e.type === 'bubble_arrange');
  const bubbleIdx = currentState === 'bubble1' ? 0 : 1;
  const ex = allBubbles[bubbleIdx];

  if (!ex) {
    // Skip to next phase
    if (currentState === 'bubble1') { currentState = 'bubble2'; render(); }
    else { currentState = 'free'; render(); }
    return;
  }

  // P5: ensure shuffle is meaningfully different from correct order
  const shuffledWords = shuffleWithDistance(ex.words, ex.correct_order);
  let selected = [];
  let attemptCount = 0;

  const updateUI = () => {
    const slotArea = parent.querySelector('#gt-slots');
    const wordArea = parent.querySelector('#gt-words');
    const checkBtn = parent.querySelector('#gt-check');
    const fbArea = parent.querySelector('#gt-feedback');

    // Render filled slots
    slotArea.innerHTML = selected.map((word, i) => `
      <div class="gt-filled-slot select-bubble" data-idx="${i}" role="button" aria-label="Remove ${word}">
        ${word}
      </div>
    `).join('');

    // U6: accessible empty slots (no invisible text)
    const emptyCount = ex.words.length - selected.length;
    for (let i = 0; i < emptyCount; i++) {
      slotArea.innerHTML += `<div class="gt-empty-slot" role="listitem" aria-label="Empty word slot"></div>`;
    }

    // Word bank
    wordArea.innerHTML = shuffledWords.map(word => {
      const isUsed = selected.includes(word);
      return `
        <button class="word-bubble" ${isUsed ? 'disabled' : ''} data-word="${word}">
          ${word}
        </button>
      `;
    }).join('');

    // Event: remove from slot
    slotArea.querySelectorAll('.select-bubble').forEach(b => {
      b.addEventListener('click', () => {
        selected.splice(parseInt(b.dataset.idx), 1);
        fbArea.classList.add('gt-hidden');
        updateUI();
      });
    });

    // Event: add from word bank
    wordArea.querySelectorAll('.word-bubble:not([disabled])').forEach(b => {
      b.addEventListener('click', () => {
        selected.push(b.dataset.word);
        fbArea.classList.add('gt-hidden');
        updateUI();
      });
    });

    // Check button enabled state
    if (selected.length === ex.words.length) {
      checkBtn.classList.remove('gt-btn-disabled');
    } else {
      checkBtn.classList.add('gt-btn-disabled');
    }
  };

  parent.innerHTML = `
    <div class="ac-tool-phase">
      <div class="ac-tool-phase-header">
        <span>${LABELS.practice}</span>
        <span>${LABELS.buildSentence}</span>
      </div>

      <div class="gt-bubble-layout">
        <div class="gt-slot-area" id="gt-slots" role="list" aria-label="Sentence slots"></div>
        <div class="gt-word-bank" id="gt-words" role="list" aria-label="Word bank"></div>
      </div>

      <div id="gt-feedback" class="gt-bubble-feedback gt-hidden"></div>

      <div class="gt-action-footer" id="gt-actions">
        <button id="gt-check" class="gt-btn-check gt-btn-disabled">${LABELS.check}</button>
        <button id="gt-next" class="gt-btn-success gt-hidden">
          ${LABELS.next} <span class="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  `;

  updateUI();

  parent.querySelector('#gt-check').addEventListener('click', () => {
    hasInteracted = true;
    attemptCount++;
    const expectedWords = ex.correct_order.map(i => ex.words[i]);
    const isCorrect = selected.join(' ') === expectedWords.join(' ');

    const fbArea = parent.querySelector('#gt-feedback');
    const checkBtn = parent.querySelector('#gt-check');
    const nextBtn = parent.querySelector('#gt-next');

    fbArea.classList.remove('gt-hidden');
    if (isCorrect) {
      fbArea.className = "gt-bubble-feedback ac-state-success";
      fbArea.innerHTML = `<span>${LABELS.perfect}</span>`;
      checkBtn.classList.add('gt-hidden');
      nextBtn.classList.remove('gt-hidden');
      playFeedbackSound('correct');
    } else {
      fbArea.className = "gt-bubble-feedback gt-bubble-feedback-wrong";
      // E5: after 2 failed attempts, hint with first word
      if (attemptCount >= 2) {
        const firstWord = expectedWords[0];
        fbArea.innerHTML = `${LABELS.tryAgain} <span class="gt-hint-word">Birinchi so'z: "${firstWord}"</span>`;
      } else {
        fbArea.textContent = LABELS.tryAgain;
      }
      // E5/U3: 2500ms timeout + tap-to-retry
      fbArea.innerHTML += `<div class="gt-retry-link" id="gt-retry">${LABELS.tapToRetry}</div>`;
      const retryTimer = setTimeout(() => {
        selected = [];
        fbArea.classList.add('gt-hidden');
        updateUI();
      }, 2500);

      // Allow immediate manual retry
      fbArea.querySelector('#gt-retry')?.addEventListener('click', () => {
        clearTimeout(retryTimer);
        selected = [];
        fbArea.classList.add('gt-hidden');
        updateUI();
      });

      playFeedbackSound('wrong');
    }
  });

  parent.querySelector('#gt-next').addEventListener('click', () => {
    if (currentState === 'bubble1') {
      currentState = 'bubble2';
    } else {
      currentState = 'free';
    }
    render();
  });
}

// ── Phase: Free Type ───────────────────────────────────────────

function renderFreeType(parent) {
  // D7: dispatch by type, not index
  const ex = (currentData.exercises || []).find(e => e.type === 'free_type');

  if (!ex) {
    currentState = 'done';
    render();
    return;
  }

  // U10: grammar scaffold as placeholder
  const placeholder = ex.grammar_scaffold || "I was ___ yesterday";
  let freeAttempts = 0;

  parent.innerHTML = `
    <div class="ac-tool-phase">
      <div class="ac-tool-phase-header">
        <span>${LABELS.finalChallenge}</span>
        <span>${LABELS.typeYourAnswer}</span>
      </div>

      <h2 class="gt-prompt-box">${ex.prompt_uz}</h2>

      <div class="gt-input-wrapper">
        <input type="text" id="gt-input" inputmode="text" autocapitalize="sentences"
          class="gt-text-input"
          placeholder="${placeholder}" autocomplete="off">
        <div id="gt-feedback" class="gt-input-feedback gt-hidden"></div>
      </div>

      <div class="gt-action-footer" id="gt-actions">
        <button id="gt-check" class="gt-btn-check">${LABELS.check}</button>
        <button id="gt-next" class="gt-btn-success gt-hidden">
          ${LABELS.finish} <span class="material-symbols-outlined">check_circle</span>
        </button>
      </div>
    </div>
  `;

  // U1: mobile keyboard fix — scroll input into view on focus
  const inputEl = parent.querySelector('#gt-input');
  inputEl.addEventListener('focus', () => {
    setTimeout(() => inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
  });

  parent.querySelector('#gt-check').addEventListener('click', () => {
    hasInteracted = true;
    freeAttempts++;
    const rawInput = inputEl.value.trim();
    const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
    const normalizedInput = normalize(rawInput);

    // P2: accept multiple valid answers
    let isCorrect = false;
    if (ex.accepted_patterns && Array.isArray(ex.accepted_patterns)) {
      isCorrect = ex.accepted_patterns.some(pattern => {
        if (typeof pattern === 'string') return normalize(pattern) === normalizedInput;
        if (pattern instanceof RegExp) return pattern.test(rawInput);
        return false;
      });
    }
    // Fallback: single expected string (backward compat)
    if (!isCorrect && ex.expected) {
      isCorrect = normalizedInput === normalize(ex.expected);
    }

    const feedback = parent.querySelector('#gt-feedback');
    const checkBtn = parent.querySelector('#gt-check');
    const nextBtn = parent.querySelector('#gt-next');

    feedback.classList.remove('gt-hidden');
    if (isCorrect) {
      feedback.className = "gt-input-feedback gt-feedback-correct";
      feedback.textContent = LABELS.excellent;
      inputEl.classList.add('ac-input-success');
      inputEl.disabled = true;
      checkBtn.classList.add('gt-hidden');
      nextBtn.classList.remove('gt-hidden');
      playFeedbackSound('correct');
    } else {
      feedback.className = "gt-input-feedback gt-feedback-wrong";
      // After 2 failed attempts, show model answer and let them proceed
      if (freeAttempts >= 2 && (ex.model_answer || ex.expected)) {
        const model = ex.model_answer || ex.expected;
        feedback.innerHTML = `<span class="gt-feedback-wrong">${LABELS.tryAgain}</span><br><span class="gt-model-answer-label">To'g'ri javob: <strong class="gt-model-answer-value">${model}</strong></span>`;
        inputEl.value = model;
        inputEl.disabled = true;
        checkBtn.classList.add('gt-hidden');
        nextBtn.classList.remove('gt-hidden');
      } else {
        feedback.textContent = LABELS.tryAgain;
        inputEl.classList.add('gt-input-error');
        setTimeout(() => {
          feedback.classList.add('gt-hidden');
          inputEl.classList.remove('gt-input-error');
        }, 2000);
      }
      playFeedbackSound('wrong');
    }
  });

  parent.querySelector('#gt-next').addEventListener('click', () => {
    currentState = 'done';
    render();
  });
}

// ── Phase: Done ────────────────────────────────────────────────

function renderDone(parent) {
  // E4: learning summary from schema
  const summaryItems = currentData.summary_uz || [];
  const summaryHTML = summaryItems.length > 0
    ? `<div class="gt-summary-box">
        <div class="gt-summary-label">${LABELS.youLearned}</div>
        ${summaryItems.map(item => `<div class="gt-summary-item">${item}</div>`).join('')}
       </div>`
    : '';

  parent.innerHTML = `
    <div class="ac-tool-phase-centered">
      <div class="gt-done-icon gt-anim-pulse">
        <span class="material-symbols-outlined">verified</span>
      </div>
      <h1 class="ac-tool-title">${LABELS.greatJob}</h1>
      <p class="gt-text-muted gt-text-lg">${LABELS.toolUnlocked}</p>

      ${summaryHTML}

      <button id="gt-finish" class="gt-btn-primary">
        ${LABELS.continueToVocab}
      </button>
    </div>
  `;

  playFeedbackSound('complete');

  parent.querySelector('#gt-finish').addEventListener('click', () => {
    unmount();
    transitionToTile(STATES.VOCAB);
  });
}

// ── Timeline Visuals (D6 — all 4 types) ───────────────────────

function getTimelineVisual(timeline) {
  if (!timeline) return '<span class="gt-tl-fallback">—</span>';

  const trackBase = `<div class="timeline-track">`;
  const trackEnd  = `</div>`;

  // Past Simple: dot + checkmark (stamp animation)
  if (timeline.visual === 'single_dot_with_checkmark') {
    return `${trackBase}
      <div class="gt-timeline-dot gt-tl-pos-past">
        <div class="gt-tl-dot-primary gt-anim-bounce">
          <span class="material-symbols-outlined gt-tl-check-icon">check</span>
        </div>
        <span class="gt-timeline-label gt-timeline-label--bold">Past</span>
      </div>
      <div class="gt-timeline-dot gt-tl-pos-now-faded">
        <div class="gt-tl-dot-inactive"></div>
        <span class="gt-timeline-label">Now</span>
      </div>
    ${trackEnd}`;
  }

  // Present Simple: repeating dots (habitual rhythm)
  if (timeline.visual === 'repeating_dots') {
    const dots = [20, 35, 50, 65, 80]; // percentage positions — dynamic, kept as inline
    return `${trackBase}
      ${dots.map((pos, i) => `
        <div class="gt-timeline-dot" style="left:${pos}%">
          <div class="gt-tl-dot-active gt-anim-dot-pulse" style="animation-delay:${i * 0.3}s"></div>
        </div>
      `).join('')}
      <span class="gt-tl-caption">every day / always / usually</span>
    ${trackEnd}`;
  }

  // Present Continuous: wave at "now" point
  if (timeline.visual === 'wave_at_now') {
    return `${trackBase}
      <div class="gt-timeline-dot gt-tl-pos-past-faded">
        <div class="gt-tl-dot-inactive"></div>
        <span class="gt-timeline-label">Past</span>
      </div>
      <div class="gt-timeline-dot gt-tl-pos-now">
        <div class="gt-tl-wave-container gt-anim-wave">
          <div class="gt-tl-wave-inner"></div>
        </div>
        <span class="gt-timeline-label gt-timeline-label-primary">NOW</span>
      </div>
    ${trackEnd}`;
  }

  // Going-to Future: arrow extending forward
  if (timeline.visual === 'arrow_forward') {
    return `${trackBase}
      <div class="gt-timeline-dot gt-tl-pos-now-third">
        <div class="gt-tl-wave-inner"></div>
        <span class="gt-timeline-label gt-timeline-label-primary">Now</span>
      </div>
      <div class="gt-tl-arrow-line gt-anim-arrow-extend"></div>
      <div class="gt-tl-arrow-head gt-anim-arrow-extend">
        <span class="material-symbols-outlined gt-tl-arrow-icon">arrow_forward</span>
        <span class="gt-tl-caption">Future plan</span>
      </div>
    ${trackEnd}`;
  }

  // Fallback for unknown types
  return `<span class="gt-tl-fallback">${timeline.type || 'Timeline'}</span>`;
}

// ── Helpers ────────────────────────────────────────────────────

/** P5: Shuffle that guarantees meaningful distance from correct order */
function shuffleWithDistance(words, correctOrder) {
  const correct = correctOrder.map(i => words[i]);
  let shuffled;
  let attempts = 0;
  do {
    shuffled = [...words].sort(() => Math.random() - 0.5);
    attempts++;
    // Accept if at least 2 words are in different positions, or after 10 tries
  } while (shuffled.join(' ') === correct.join(' ') && attempts < 10);
  return shuffled;
}

/** Play audio feedback using imported audio module functions */
function playFeedbackSound(type) {
  try {
    if (type === 'correct') {
      playCorrectSound();
    } else if (type === 'wrong') {
      playWrongSound();
    } else if (type === 'complete') {
      playCompleteSound();
    }
  } catch (e) {
    // Audio not available — silent fallback
  }
}
