// @ts-nocheck
import { uz } from '../../core/i18n.js';
import { getText } from '../../utils/language.js';
import { playCorrectSound, playWrongSound } from '../../utils/audio.js';
import { randomPraise } from '../../i18n/index.js';
import { renderTrapExercise, renderScratchExercise } from '../vocab-exercises.js';

// ═══════════════════════════════════════════════════════════════
// STAGE 3: EXERCISE (Jumble with Chunk Preservation)
// ═══════════════════════════════════════════════════════════════

export function renderExerciseStage(container, slide) {
  // §1.2 — Concept Check (Act 2): register max possible score
  if (typeof window.addMaxScore === 'function') window.addMaxScore(10);

  const exercise = slide.practice?.exercise || {};
  const canonical = slide.reproduction?.en_canonical || slide.production?.en_target || '';

  // Determine exercise type label
  let exerciseLabel = uz('vcr.exercisePractice');
  if (exercise.type === 'jumble') exerciseLabel = uz('vcr.arrangeChunks');
  else if (exercise.type === 'function_sort') exerciseLabel = uz('vcr.conceptCheckEx');
  else if (exercise.type === 'trap') exerciseLabel = uz('vcr.spotError');
  else if (exercise.type === 'scratch') exerciseLabel = uz('vcr.revealWords');

  container.innerHTML = `
    <div class="vc-stage-layout">
        <div class="vc-stage-header">
          ${uz('vcr.exerciseLabel')} — ${exerciseLabel}
        </div>
        
        <div id="exercise-area" class="ex-area"></div>
      </div>
    `;

  const exerciseArea = document.getElementById('exercise-area');

  if (exercise.type === 'jumble' && Array.isArray(exercise.data)) {
    renderChunkJumbleExercise(exerciseArea, exercise.data, canonical);
  } else if (exercise.type === 'function_sort') {
    // NEW: Function Sort (Concept Check) exercise
    renderFunctionSortExercise(exerciseArea, exercise.data, getText(exercise, 'instruction') || exercise.instruction);
  } else if (exercise.type === 'trap') {
    renderTrapExercise(exerciseArea, exercise.data, () => { });
  } else if (exercise.type === 'scratch') {
    renderScratchExercise(exerciseArea, exercise.data, canonical, () => { });
  } else {
    exerciseArea.innerHTML = '<div class="ex-empty-msg">' + uz('vcr.noExercise') + '</div>';
  }
}

// ═══════════════════════════════════════════════════════════════
// FUNCTION SORT EXERCISE — Concept Check (Drag & Drop Categories)
// ═══════════════════════════════════════════════════════════════

function renderFunctionSortExercise(container, exerciseData, instruction) {
  if (!exerciseData) {
    container.innerHTML = '<div class="ex-empty-msg">' + uz('vcr.noExerciseData') + '</div>';
    return;
  }

  const sentence = exerciseData.sentence || '';
  const options = exerciseData.options || [];
  const successMsg = getText(exerciseData, 'success_msg') || uz('feedback.correct');
  const failMsg = getText(exerciseData, 'fail_msg') || uz('feedback.tryAgain');

  container.innerHTML = `
    <div class="vc-stage-layout">
        <!--Instruction-->
        <div class="ex-instruction">${instruction || uz('vcr.categorize')}</div>
        
        <!--Target Sentence-->
        <div class="ex-target-sentence">"${sentence}"</div>
        
        <!--Options -->
        <div id="function-sort-options" class="ex-options-container">
          ${options.map((opt, i) => `
            <button class="sort-option ex-sort-option" data-value="${opt.value}" data-correct="${opt.correct}">
              ${getText(opt, 'label') || opt.label}
            </button>
          `).join('')}
        </div>
        
        <!--Feedback -->
    <div id="sort-feedback" class="ex-feedback-area"></div>
      </div>
    `;

  // Add click handlers
  container.querySelectorAll('.sort-option').forEach(btn => {
    btn.onclick = () => {
      const isCorrect = btn.dataset.correct === 'true';
      const feedbackDiv = document.getElementById('sort-feedback');

      container.querySelectorAll('.sort-option').forEach(b => {
        b.classList.add('dt-btn-disabled');
        if (b.dataset.correct === 'true') {
          b.classList.add('ex-option-success-reveal');
        }
      });

      if (isCorrect) {
        btn.classList.add('ex-option-correct');
        btn.classList.add('answer-correct');
        playCorrectSound();
        feedbackDiv.innerHTML = `
          <div class="vc-fb-success">— ${successMsg}</div>
        `;
        // §1.2 — Concept Check correct: award 10 points
        if (typeof window.awardPoints === 'function') window.awardPoints(10, 'Concept Check correct', 'vocab');
        // §3.1 — Mark concept_check complete (stage index 1)
        if (typeof window.markStageComplete === 'function') window.markStageComplete(1);
      } else {
        btn.classList.add('ex-option-error');
        btn.classList.add('answer-incorrect');
        playWrongSound();
        feedbackDiv.innerHTML = `
          <div class="vc-fb-error">— ${failMsg}</div>
        `;
      }
    };
  });
}

// Chunk-preserving jumble exercise
function renderChunkJumbleExercise(container, chunks, correctAnswer) {
  // ── Pre-place the FIRST word of the correct answer as a locked hint ──
  const correctChunks = correctAnswer.split(/\s+/);
  const hintWord = correctChunks[0]; // First word is always pre-placed

  // Find the index of the hint word in the chunks array and remove it
  const hintIndex = chunks.indexOf(hintWord);
  const remainingChunks = [...chunks];
  if (hintIndex !== -1) {
    remainingChunks.splice(hintIndex, 1);
  }

  // Shuffle only the remaining chunks
  const shuffled = [...remainingChunks].sort(() => Math.random() - 0.5);
  let selectedChunks = [];

  container.innerHTML = `
    <div class="vc-stage-layout">
        <!--Instruction-->
        <div class="ex-jumble-instruction">📝 ${uz('vcr.jumbleInstruction')}</div>

        <!--Drop zone-->
        <div id="jumble-answer" class="ex-jumble-answer">
          <span class="jumble-hint-chip ex-hint-chip">${hintWord}</span>
        </div>
        
        <!--Chunk options-->
        <div id="jumble-options" class="ex-jumble-options">
          ${shuffled.map((chunk, i) => `
            <button class="jumble-chunk ex-jumble-chunk" data-chunk="${chunk}" data-index="${i}">${chunk}</button>
          `).join('')}
        </div>
        
        <!--Feedback -->
    <div id="jumble-feedback" class="ex-feedback-area"></div>
      </div>
    `;

  // Add click handlers
  container.querySelectorAll('.jumble-chunk').forEach(btn => {
    btn.onclick = () => {
      const chunk = btn.dataset.chunk;
      const idx = btn.dataset.index;
      selectedChunks.push({ text: chunk, srcIndex: idx });
      btn.classList.add('ex-jumble-chunk-used', 'dt-btn-disabled');

      updateJumbleAnswer();
    };
  });

  function updateJumbleAnswer() {
    const answerDiv = document.getElementById('jumble-answer');
    const feedbackDiv = document.getElementById('jumble-feedback');

    // Render: locked hint chip + user-selected chips
    answerDiv.innerHTML = `
      <span class="jumble-hint-chip ex-hint-chip">${hintWord}</span>
    ` + selectedChunks.map((item, i) => `
    <span class="ex-selected-chip" onclick="window.removeJumbleChunk(${i})">${item.text}</span>
    `).join('');

    // Check if complete (all remaining chunks placed)
    if (selectedChunks.length === remainingChunks.length) {
      const userAnswer = hintWord + ' ' + selectedChunks.map(c => c.text).join(' ');
      const isCorrect = userAnswer.toLowerCase().replace(/[.,!?]/g, '') ===
        correctAnswer.toLowerCase().replace(/[.,!?]/g, '');

      if (isCorrect) {
        playCorrectSound();
        answerDiv.classList.add('answer-correct', 'ac-input-success');
        feedbackDiv.innerHTML = `
          <div class="vc-fb-success">— ${randomPraise('great')}</div>
        `;
        // §1.2 — Drill (jumble) correct: award 10 points
        if (typeof window.awardPoints === 'function') window.awardPoints(10, 'Drill jumble correct', 'vocab');
      } else {
        playWrongSound();
        answerDiv.classList.add('answer-incorrect');
        feedbackDiv.innerHTML = `
          <div class="vc-fb-error">— ${randomPraise('retry')} <strong>${correctAnswer}</strong></div>
        `;
      }
    }
  }

  window.removeJumbleChunk = function (index) {
    const removed = selectedChunks.splice(index, 1)[0];

    // Re-enable the source button by matching data-index
    const srcBtn = container.querySelector(`.jumble-chunk[data-index="${removed.srcIndex}"]`);
    if (srcBtn) {
      srcBtn.classList.remove('ex-jumble-chunk-used', 'dt-btn-disabled');
    }

    updateJumbleAnswer();
  };
}
