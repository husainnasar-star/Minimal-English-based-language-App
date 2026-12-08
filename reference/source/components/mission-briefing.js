/**
 * mission-briefing.js - Gamified Pre-Dialogue Gateway
 * =====================================================
 * Shows a drag-and-drop exercise before entering dialogue tiles
 * to familiarize students with key phrases they'll encounter.
 * 
 * Design: Dark glassmorphism overlay matching Activity Context Card
 * Purpose: Prime students for success by pre-teaching key chunks
 * 
 * @module src/components/mission-briefing
 * @version 1.0.0
 */

import { shouldShowActivityCards, getLanguageDisplay, awardXP } from '../state/app-state.js';
import { uz, en } from '../core/i18n.js';
import { shuffleArray } from '../utils/array.js';


// ============================================================================
// MISSION BRIEFING LOGIC
// ============================================================================

/**
 * Extract chunked phrases from dialogue data
 * @param {Object} lesson - Lesson object with lesson_dialogue
 * @returns {Array} Array of exercise items with uz/en pairs
 */
function extractDialogueChunks(lesson) {
  const exercises = [];
  const dialogueData = lesson?.lesson_dialogue;

  if (!dialogueData?.dialogues) return exercises;

  // Get first 3-4 dialogue lines with text_chunks or target words
  for (const dialogue of dialogueData.dialogues) {
    if (!dialogue.turns) continue;

    for (const turn of dialogue.turns) {
      if (exercises.length >= 3) break; // Max 3 exercises

      // Prefer text_chunks if available
      if (turn.text_chunks && turn.text_chunks.length > 0) {
        exercises.push({
          type: 'reorder',
          speaker: turn.speaker,
          uz: turn.uz || turn.text_uz || '',
          en: turn.en || turn.text_en || '',
          chunks: turn.text_chunks.map(c => ({ en: c.en, uz: c.uz }))
        });
      } else if (turn.en && turn.uz) {
        // Create chunks from words
        const words = turn.en.split(/\s+/).filter(w => w.length > 0);
        if (words.length >= 3 && words.length <= 8) {
          exercises.push({
            type: 'reorder',
            speaker: turn.speaker,
            uz: turn.uz,
            en: turn.en,
            chunks: words.map(w => ({ en: w, uz: '' }))
          });
        }
      }
    }

    if (exercises.length >= 3) break;
  }

  return exercises;
}

/**
 * Shuffle array (Fisher-Yates)
 */
// shuffleArray — imported from ../utils/array.js

/**
 * Show Mission Briefing before dialogue
 * @param {Object} lesson - Lesson object
 * @returns {Promise} Resolves when complete or skipped
 */
export async function showMissionBriefing(lesson) {
  // Check if should show
  if (!shouldShowActivityCards()) {
    return Promise.resolve();
  }

  // Teacher mode skips
  if (window.TEACHER_MODE || window.AppState?.modes?.teacher) {
    return Promise.resolve();
  }

  const exercises = extractDialogueChunks(lesson);

  // No exercises available
  if (exercises.length === 0) {
    console.log('[MissionBriefing] No dialogue chunks available, skipping');
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let currentExerciseIndex = 0;
    let placedChunks = [];
    let draggedChunk = null;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'mission-briefing-overlay';
    overlay.innerHTML = `
      <div class="mission-briefing-card">
        <button class="mission-skip-btn">${uz('missionBriefing.skip')}</button>
        
        <div class="mission-briefing-header">
          <div class="mission-briefing-icon">🎯</div>
          <h2 class="mission-briefing-title">${uz('missionBriefing.title')}</h2>
          <p class="mission-briefing-subtitle">${uz('missionBriefing.subtitle')}</p>
        </div>
        
        <div class="mission-progress-bar">
          <div class="mission-progress-fill" id="mission-progress"></div>
        </div>
        
        <div class="mission-exercise" id="mission-exercise-area">
          <!-- Exercise content rendered here -->
        </div>
        
        <div class="mission-feedback" id="mission-feedback"></div>
        
        <div class="mission-actions">
          <button class="mission-btn mission-btn-secondary" id="mission-hint-btn">💡 ${uz('missionBriefing.helpBtn')}</button>
          <button class="mission-btn mission-btn-primary" id="mission-check-btn" disabled>${uz('missionBriefing.checkBtn')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Animate in
    requestAnimationFrame(() => {
      overlay.classList.add('visible');
    });

    const exerciseArea = overlay.querySelector('#mission-exercise-area');
    const progressFill = /** @type {HTMLElement} */ (overlay.querySelector('#mission-progress'));
    const feedback = /** @type {HTMLElement} */ (overlay.querySelector('#mission-feedback'));
    const checkBtn = /** @type {HTMLButtonElement} */ (overlay.querySelector('#mission-check-btn'));
    const hintBtn = overlay.querySelector('#mission-hint-btn');
    const skipBtn = overlay.querySelector('.mission-skip-btn');

    // Skip handler
    skipBtn.addEventListener('click', () => {
      cleanup();
      resolve();
    });

    // Render current exercise
    function renderExercise() {
      const exercise = exercises[currentExerciseIndex];
      const langDisplay = getLanguageDisplay();
      const showUzbek = langDisplay === 'all-uz' || langDisplay === 'auto';

      placedChunks = [];
      updateCheckButton();

      // Shuffle chunks
      const shuffledChunks = shuffleArray(exercise.chunks);

      exerciseArea.innerHTML = `
        <div class="mission-instruction">
          ${showUzbek ? uz('missionBriefing.translateInstruction') : en('missionBriefing.arrangeInstruction')}
        </div>
        
        <div class="mission-phrase">
          <div class="mission-phrase-text">${exercise.uz || exercise.en}</div>
          ${exercise.speaker ? `<div class="mission-phrase-speaker">— ${exercise.speaker}</div>` : ''}
        </div>
        
        <div class="mission-drop-zone" id="mission-drop-zone">
          <span class="mission-drop-placeholder">${uz('missionBriefing.dropZone')}</span>
        </div>
        
        <div class="mission-chunk-pool" id="mission-chunk-pool">
          ${shuffledChunks.map((chunk, i) => `
            <div class="mission-chunk" draggable="true" data-index="${i}" data-en="${chunk.en}">
              ${chunk.en}
            </div>
          `).join('')}
        </div>
      `;

      // Update progress
      const progress = ((currentExerciseIndex) / exercises.length) * 100;
      progressFill.style.width = `${progress}%`;

      // Setup drag-and-drop
      setupDragAndDrop();

      // Hide feedback
      feedback.classList.remove('visible', 'success', 'error', 'hint');
    }

    function setupDragAndDrop() {
      const chunks = exerciseArea.querySelectorAll('.mission-chunk');
      const dropZone = exerciseArea.querySelector('#mission-drop-zone');
      const chunkPool = exerciseArea.querySelector('#mission-chunk-pool');

      chunks.forEach(chunk => {
        chunk.addEventListener('dragstart', (e) => {
          draggedChunk = chunk;
          chunk.classList.add('dragging');
          /** @type {DragEvent} */ (e).dataTransfer.effectAllowed = 'move';
        });

        chunk.addEventListener('dragend', () => {
          chunk.classList.remove('dragging');
          draggedChunk = null;
        });

        // Touch support
        chunk.addEventListener('click', () => {
          if (chunk.classList.contains('placed')) {
            // Remove from drop zone
            chunkPool.appendChild(chunk);
            chunk.classList.remove('placed');
            placedChunks = placedChunks.filter(c => c !== chunk);
          } else {
            // Add to drop zone
            const placeholder = dropZone.querySelector('.mission-drop-placeholder');
            if (placeholder) placeholder.remove();
            dropZone.appendChild(chunk);
            chunk.classList.add('placed');
            placedChunks.push(chunk);
          }
          updateCheckButton();
          dropZone.classList.remove('correct', 'incorrect');
        });
      });

      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
      });

      dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
      });

      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');

        if (draggedChunk && !draggedChunk.classList.contains('placed')) {
          const placeholder = dropZone.querySelector('.mission-drop-placeholder');
          if (placeholder) placeholder.remove();
          dropZone.appendChild(draggedChunk);
          draggedChunk.classList.add('placed');
          placedChunks.push(draggedChunk);
          updateCheckButton();
        }
      });

      // Click on drop zone to return chunks
      dropZone.addEventListener('click', (e) => {
        const target = /** @type {HTMLElement} */ (e.target);
        if (target.classList.contains('mission-chunk')) {
          chunkPool.appendChild(target);
          target.classList.remove('placed');
          placedChunks = placedChunks.filter(c => c !== target);
          updateCheckButton();

          if (placedChunks.length === 0) {
            dropZone.innerHTML = '<span class="mission-drop-placeholder">' + uz('missionBriefing.dropZone') + '</span>';
          }
          dropZone.classList.remove('correct', 'incorrect');
        }
      });
    }

    function updateCheckButton() {
      const exercise = exercises[currentExerciseIndex];
      checkBtn.disabled = placedChunks.length < exercise.chunks.length;
    }

    // Check answer
    checkBtn.addEventListener('click', () => {
      const exercise = exercises[currentExerciseIndex];
      const dropZone = exerciseArea.querySelector('#mission-drop-zone');

      // Get placed order
      const placedOrder = placedChunks.map(c => c.dataset.en);
      const correctOrder = exercise.chunks.map(c => c.en);

      // Compare
      const isCorrect = placedOrder.join(' ') === correctOrder.join(' ');

      if (isCorrect) {
        dropZone.classList.add('correct');
        dropZone.classList.remove('incorrect');
        placedChunks.forEach(c => c.classList.add('correct-placed'));

        feedback.textContent = uz('missionBriefing.correct');
        feedback.className = 'mission-feedback visible success';

        // Award XP
        awardXP(15, 'Mission Briefing: correct answer');

        // Show XP animation
        const xpEl = document.createElement('div');
        xpEl.className = 'mission-xp-reward';
        xpEl.textContent = uz('missionBriefing.xpReward');
        overlay.querySelector('.mission-briefing-card').appendChild(xpEl);
        setTimeout(() => xpEl.remove(), 1000);

        // Next exercise or complete
        setTimeout(() => {
          currentExerciseIndex++;
          if (currentExerciseIndex >= exercises.length) {
            // All complete!
            progressFill.style.width = '100%';
            feedback.textContent = uz('missionBriefing.complete');

            setTimeout(() => {
              cleanup();
              resolve();
            }, 1500);
          } else {
            renderExercise();
          }
        }, 1200);

        checkBtn.disabled = true;
      } else {
        dropZone.classList.add('incorrect');
        dropZone.classList.remove('correct');

        feedback.textContent = uz('missionBriefing.incorrect');
        feedback.className = 'mission-feedback visible error';

        // Allow retry
        setTimeout(() => {
          dropZone.classList.remove('incorrect');
          feedback.classList.remove('visible');
        }, 1500);
      }
    });

    // Hint handler
    hintBtn.addEventListener('click', () => {
      const exercise = exercises[currentExerciseIndex];
      const firstCorrect = exercise.chunks[0];

      feedback.textContent = uz('missionBriefing.hint').replace('{word}', firstCorrect.en);
      feedback.className = 'mission-feedback visible hint';

      setTimeout(() => {
        feedback.classList.remove('visible');
      }, 3000);
    });

    function cleanup() {
      overlay.classList.remove('visible');
      setTimeout(() => {
        overlay.remove();
      }, 300);
    }

    // Keyboard handler
    function handleKeydown(e) {
      if (e.key === 'Escape') {
        cleanup();
        resolve();
      } else if (e.key === 'Enter' && !checkBtn.disabled) {
        checkBtn.click();
      }
    }
    document.addEventListener('keydown', handleKeydown);

    // Clean up handler
    /** @type {any} */ (overlay)._cleanup = () => {
      document.removeEventListener('keydown', handleKeydown);
    };

    // Start!
    renderExercise();
  });
}

// Backward compatibility
window.showMissionBriefing = showMissionBriefing;
