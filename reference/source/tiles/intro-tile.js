/**
 * Intro Tile Module — "Mission Briefing"
 * ========================================
 * Tile 1: Mission objectives + warm-up micro-exercise + gated Start button.
 * §2.1 — Hands-on warm-up replaces passive metadata screen.
 * 
 * @module src/tiles/intro-tile
 */

import {
  getTileContainer,
  clearTileContainer,
  createTileTitle,
  appendChildren,
  resolveUIData,
  mergeMissingKeys,
  createButton,
  getStates,
  awardPoints,
  addMaxScore
} from './tile-utils.js';
import { transitionToTile, getCurrentLessonId } from '../core/navigation.js';
import { getActiveCurriculum, getMissionStageForLesson } from '../core/curriculum-loader.js';
import { uz, en } from '../core/i18n.js';
import { createInstructionBanner } from '../components/instruction-banner.js';

/**
 * Get warm-up items from the previous lesson's target vocabulary.
 * @returns {{ sentence: string, gap: string, options: string[] }[]}
 */
function getWarmUpItems() {
  try {
    const curriculum = getActiveCurriculum();
    if (!curriculum?.lessons) return [];

    const currentLessonId = getCurrentLessonId();
    const lessonIds = Object.keys(curriculum.lessons);
    const currentIdx = lessonIds.indexOf(currentLessonId);

    // No prior lesson → no warm-up (first lesson of first unit)
    if (currentIdx <= 0) return [];

    const prevLessonId = lessonIds[currentIdx - 1];
    const prevLesson = curriculum.lessons[prevLessonId];
    if (!prevLesson?.lesson_dialogue?.dialogues) return [];

    // Collect dialogues from previous lesson
    const items = [];
    const dialogues = prevLesson.lesson_dialogue.dialogues;
    for (const dlg of dialogues) {
      for (const turn of (dlg.turns || [])) {
        const text = turn.text || turn.text_en || '';
        const targets = (turn.target || []).filter(t => t.length > 1);
        if (text && targets.length > 0) {
          // Pick a target word as the gap
          const gapWord = targets[Math.floor(Math.random() * targets.length)];
          // Build MCQ: correct + 2 distractors from other targets
          const distractors = [];
          for (const d of dialogues) {
            for (const t of (d.turns || [])) {
              (t.target || []).forEach(w => {
                if (w.toLowerCase() !== gapWord.toLowerCase() && !distractors.includes(w) && w.length > 1) {
                  distractors.push(w);
                }
              });
            }
          }
          // Shuffle and take 2
          for (let j = distractors.length - 1; j > 0; j--) {
            const k = Math.floor(Math.random() * (j + 1));
            [distractors[j], distractors[k]] = [distractors[k], distractors[j]];
          }
          const options = [gapWord, ...distractors.slice(0, 2)];
          // Shuffle options
          for (let j = options.length - 1; j > 0; j--) {
            const k = Math.floor(Math.random() * (j + 1));
            [options[j], options[k]] = [options[k], options[j]];
          }

          const escaped = gapWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const gapSentence = text.replace(new RegExp('\\b' + escaped + '\\b', 'i'), '______');
          if (gapSentence !== text) {
            items.push({ sentence: gapSentence, gap: gapWord, options, original: text });
          }
        }
        if (items.length >= 2) break;
      }
      if (items.length >= 2) break;
    }
    return items;
  } catch (e) {
    console.warn('[Intro] Warm-up generation failed:', e);
    return [];
  }
}

/**
 * Render the Intro tile — "Mission Briefing" with warm-up
 * @param {Object} lesson - Lesson object
 */
export function renderIntroTile(lesson) {
  const STATES = getStates();
  const tileContainer = getTileContainer();
  
  clearTileContainer();

  const r = resolveUIData(STATES.INTRO, lesson);
  mergeMissingKeys(r.missingKeys);

  // ── Instruction banner ──
  const banner = createInstructionBanner('intro');
  if (banner) tileContainer.appendChild(banner);

  // ── Mission Briefing Header ──
  const header = document.createElement('div');
  header.className = 'it-header';
  
  const missionIcon = document.createElement('div');
  missionIcon.textContent = '🎯';
  missionIcon.className = 'it-mission-icon';
  header.appendChild(missionIcon);

  const title = createTileTitle(uz('tiles.intro'));
  title.classList.add('tl-uz');
  title.dataset.translation = en('tiles.intro');
  header.appendChild(title);

  // Mission stage badge
  const currentLessonId = getCurrentLessonId();
  const missionStage = getMissionStageForLesson(currentLessonId);
  if (missionStage) {
    const stageEmoji = missionStage.stage === 1 ? '✅' : missionStage.stage === 2 ? '❌' : '❓';
    const stageBadge = document.createElement('div');
    stageBadge.className = 'it-stage-badge';
    stageBadge.textContent = `${stageEmoji} ${uz('dialogue.stageLabel', { stage: missionStage.stage, form: missionStage.form.charAt(0).toUpperCase() + missionStage.form.slice(1) })}`;
    stageBadge.classList.add('tl-uz');
    stageBadge.dataset.translation = `${stageEmoji} ${en('dialogue.stageLabel', { stage: missionStage.stage, form: missionStage.form.charAt(0).toUpperCase() + missionStage.form.slice(1) })}`;
    header.appendChild(stageBadge);
  }

  tileContainer.appendChild(header);

  // ── What You'll Learn (Objectives) ──
  const objectivesSection = document.createElement('div');
  objectivesSection.className = 'it-obj-box';
  
  const objTitle = document.createElement('div');
  objTitle.className = 'it-obj-title';
  objTitle.textContent = '📖 ' + uz('intro.objectivesTitle');
  objTitle.classList.add('tl-uz');
  objTitle.dataset.translation = en('intro.objectivesTitle');
  objectivesSection.appendChild(objTitle);

  // Function
  const fnItem = document.createElement('div');
  fnItem.className = 'it-obj-item';
  fnItem.textContent = '• ' + (r.data.function_uz || lesson?.function_en || uz('intro.notSet'));
  fnItem.classList.add('tl-uz');
  fnItem.dataset.translation = '• ' + (lesson?.function_en || en('intro.notSetLabel'));
  objectivesSection.appendChild(fnItem);

  // Grammar
  const grammarItems = Array.isArray(r.data.grammar_spine) ? r.data.grammar_spine : [];
  if (grammarItems.length > 0) {
    const gramItem = document.createElement('div');
    gramItem.className = 'it-obj-item';
    gramItem.textContent = '• ' + grammarItems.join(' • ');
    objectivesSection.appendChild(gramItem);
  }

  // Key vocab preview (show 3-4 target words)
  const curriculum = getActiveCurriculum();
  const currentLesson = curriculum?.lessons?.[currentLessonId];
  if (currentLesson?.lesson_dialogue?.dialogues) {
    const previewWords = new Set();
    for (const dlg of currentLesson.lesson_dialogue.dialogues) {
      for (const turn of (dlg.turns || [])) {
        (turn.target || []).forEach(w => { if (w.length > 1 && previewWords.size < 4) previewWords.add(w); });
      }
    }
    if (previewWords.size > 0) {
      const vocabPreview = document.createElement('div');
      vocabPreview.className = 'it-obj-item';
      vocabPreview.textContent = '• ' + uz('intro.keyWords') + [...previewWords].join(', ');
      vocabPreview.classList.add('tl-uz');
      vocabPreview.dataset.translation = '• ' + en('intro.keyWords') + [...previewWords].join(', ');
      objectivesSection.appendChild(vocabPreview);
    }
  }

  tileContainer.appendChild(objectivesSection);

  // ── Warm-Up Exercise (§2.1) ──
  const warmUpItems = getWarmUpItems();
  let warmUpCompleted = warmUpItems.length === 0; // No warm-up needed = auto-complete

  if (warmUpItems.length > 0) {
    addMaxScore(5 * warmUpItems.length);

    const warmUpSection = document.createElement('div');
    warmUpSection.className = 'it-wu-box';

    const wuTitle = document.createElement('div');
    wuTitle.className = 'it-wu-title';
    wuTitle.textContent = '🔄 ' + uz('intro.warmUpCheck');
    wuTitle.classList.add('tl-uz');
    wuTitle.dataset.translation = '🔄 ' + en('intro.warmUpCheck');
    warmUpSection.appendChild(wuTitle);

    const wuDesc = document.createElement('div');
    wuDesc.className = 'it-wu-desc';
    wuDesc.textContent = uz('intro.warmUpDesc');
    wuDesc.classList.add('tl-uz');
    wuDesc.dataset.translation = en('intro.warmUpDesc');
    warmUpSection.appendChild(wuDesc);

    let answeredCount = 0;

    warmUpItems.forEach((item, itemIdx) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'it-wu-item';

      // Gap sentence
      const sentenceEl = document.createElement('div');
      sentenceEl.className = 'it-wu-sentence';
      sentenceEl.innerHTML = item.sentence.replace('______', '<span class="wu-gap">______</span>');
      itemEl.appendChild(sentenceEl);

      // MCQ options
      const optionsRow = document.createElement('div');
      optionsRow.className = 'it-wu-options';
      
      item.options.forEach(opt => {
        const optBtn = document.createElement('button');
        optBtn.textContent = opt;
        optBtn.className = 'it-wu-btn';
        
        optBtn.addEventListener('click', () => {
          if (itemEl.dataset.answered) return;
          itemEl.dataset.answered = 'true';

          // Disable all buttons
          optionsRow.querySelectorAll('button').forEach(b => {
            b.classList.add('dt-btn-disabled');
          });

          const isCorrect = opt.toLowerCase() === item.gap.toLowerCase();
          if (isCorrect) {
            optBtn.classList.add('it-mcq-correct');
            const gapSpan = sentenceEl.querySelector('.wu-gap');
            if (gapSpan) { gapSpan.textContent = item.gap; gapSpan.classList.add('it-gap-correct'); }
            awardPoints(5, 'Warm-up correct', 'intro');
          } else {
            optBtn.classList.add('it-mcq-wrong');
            optBtn.classList.remove('dt-btn-disabled');
            // Reveal correct
            optionsRow.querySelectorAll('button').forEach(b => {
              if (b.textContent.toLowerCase() === item.gap.toLowerCase()) {
                b.classList.add('it-mcq-reveal-correct');
                b.classList.remove('dt-btn-disabled');
              }
            });
            const gapSpan = sentenceEl.querySelector('.wu-gap');
            if (gapSpan) { gapSpan.textContent = item.gap; gapSpan.classList.add('it-gap-wrong'); }
          }

          answeredCount++;
          if (answeredCount >= warmUpItems.length) {
            warmUpCompleted = true;
            // Unlock start button
            if (startBtn) {
              startBtn.disabled = false;
              startBtn.className = 'it-start-btn tl-uz';
              startBtn.innerHTML = '▶ ' + nextLabel;
            }
          }
        });

        optionsRow.appendChild(optBtn);
      });

      itemEl.appendChild(optionsRow);
      warmUpSection.appendChild(itemEl);
    });

    tileContainer.appendChild(warmUpSection);
  }

  // ── Start Mission Button (gated behind warm-up) ──
  // Routes to QUICK_RECALL, which owns the post-intro routing decision (§9.6).
  const nextLabel = uz('nav.nextVocab') || 'Boshlash →';

  const startBtn = createButton(
    (warmUpCompleted ? '▶ ' : '🔒 ') + nextLabel,
    () => {
      if (!warmUpCompleted) return;
      transitionToTile(STATES.QUICK_RECALL);
    }
  );
  startBtn.className = warmUpCompleted ? 'it-start-btn tl-uz' : 'it-start-btn it-btn-disabled tl-uz';
  if (!warmUpCompleted) startBtn.disabled = true;

  tileContainer.appendChild(startBtn);
}

// ============================
// BACKWARD COMPATIBILITY
// ============================
if (typeof window !== 'undefined') {
  window.renderIntroTile = renderIntroTile;
}
