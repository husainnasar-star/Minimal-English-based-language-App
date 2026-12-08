// @ts-nocheck
import { uz } from '../../core/i18n.js';
import { getText } from '../../utils/language.js';
import { playCorrectSound, playWrongSound } from '../../utils/audio.js';
import { randomPraise } from '../../i18n/index.js';
import { detectCommonErrors } from '../../core/helpers.js';
import { fuzzyMatch } from '../../utils/fuzzy.js';
import { triggerBubbleUnlock } from '../vocab-card-state.js';

// ═══════════════════════════════════════════════════════════════
// STAGE 4: PRODUCTION (Final Challenge with Trap Detection)
// ═══════════════════════════════════════════════════════════════

export function renderProductionStage(container, slide, currentCard) {
  // §1.2 — Production (Act 4): register max possible score
  if (typeof window.addMaxScore === 'function') window.addMaxScore(15);

  const prod = slide.production || currentCard?.production || {};
  const trap = prod.trap || null;
  const onSuccess = prod.on_success || null;
  const acceptedAnswers = prod.accepted_answers || [prod.en_target];
  const targetNormalized = (prod.en_target || '').toLowerCase().replace(/[.,!?]/g, '');

  let _productionAttempts = 0;

  // 1. Prepare Bubbles (Combine target words + decoy words from trap)
  const targetWords = (prod.en_target || '').replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
  let allBubbles = [...targetWords];
  
  if (trap && trap.trigger) {
    const trapWords = trap.trigger.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
    // Add words from trap that aren't in target (case-insensitive)
    for (const tw of trapWords) {
      if (!allBubbles.some(w => w.toLowerCase() === tw.toLowerCase())) {
        allBubbles.push(tw);
      }
    }
  }
  
  // Shuffle bubbles using the imported shuffleArray or local implementation
  const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);
  allBubbles = shuffleArray(allBubbles);

  container.innerHTML = `
    <div class="production-container">
      <div class="vc-stage-header">
        ${uz('vcr.productionLabel')}
      </div>
        
      <!--Uzbek Prompt-->
      <div class="production-prompt-box">
        <div class="production-prompt-label">Tarjima qiling (Translate):</div>
        <div class="production-prompt-text">${getText(prod, 'prompt') || ''}</div>
      </div>
      
      <!-- Bubble Dropzone -->
      <div id="bubble-dropzone" class="vc-bubble-dropzone prod-max-w">
        <span class="production-dropzone-hint" id="dropzone-placeholder">So'zlarni bu yerga joylashtiring...</span>
      </div>
      
      <!-- Bubble Bank -->
      <div id="bubble-bank" class="vc-bubble-bank prod-max-w prod-mb">
        ${allBubbles.map((word, idx) => `<div class="vc-bubble" data-word="${word.toLowerCase()}" data-id="b_${idx}">${word}</div>`).join('')}
      </div>
      
      <!--Check Button-->
      <button id="production-check-btn" class="production-check-btn">${uz('vcr.checkAnswer')}</button>
      
      <!--Feedback Area-->
      <div id="production-feedback" class="prod-max-w"></div>
      
      <!--Reveal Answer(hidden initially)-->
      <div id="production-reveal" class="production-reveal-box db-hidden">
        <div class="production-reveal-label">${uz('vcr.modelAnswer')}</div>
        <div class="production-reveal-text">${prod.en_target || ''}</div>
      </div>

      <!-- MCQ Trap Overlay -->
      <div id="trap-overlay" class="vc-trap-overlay">
        <div class="vc-trap-card">
          <div class="production-trap-header">
            \u26A0\uFE0F ${uz('vcr.trapDetected') || 'DIQQAT! KENG TARQALGAN XATO'}
          </div>
          <div class="production-trap-question" id="trap-question-text">
            Ingliz tilida qaysi biri to'g'ri?
          </div>
          
          <div id="trap-options-container"></div>
          
          <div id="trap-feedback" class="vc-mcq-feedback db-hidden"></div>
          
          <button id="trap-continue-btn" class="production-trap-continue db-hidden">Davom etish</button>
        </div>
      </div>
    </div>
  `;

  // Bubble Logic
  const bank = document.getElementById('bubble-bank');
  const dropzone = document.getElementById('bubble-dropzone');
  const placeholder = document.getElementById('dropzone-placeholder');
  const checkBtn = document.getElementById('production-check-btn');
  const feedbackDiv = document.getElementById('production-feedback');
  const revealDiv = document.getElementById('production-reveal');
  const overlay = document.getElementById('trap-overlay');

  let selectedWords = [];

  function updateDropzone() {
    if (selectedWords.length > 0) {
      placeholder.classList.add('db-hidden');
      dropzone.classList.add('has-content');
      dropzone.innerHTML = '';
      selectedWords.forEach((wordObj, i) => {
        const dropBubble = document.createElement('div');
        dropBubble.className = 'vc-dropzone-bubble';
        dropBubble.textContent = wordObj.text;
        dropBubble.onclick = () => {
          // Remove from dropzone
          selectedWords.splice(i, 1);
          // Restore to bank
          const bankBubble = document.querySelector(`.vc-bubble[data-id="${wordObj.id}"]`);
          if (bankBubble) bankBubble.classList.remove('selected');
          updateDropzone();
          dropzone.classList.remove('error', 'success');
        };
        dropzone.appendChild(dropBubble);
      });
    } else {
      placeholder.classList.remove('db-hidden');
      dropzone.classList.remove('has-content');
      dropzone.innerHTML = '';
      dropzone.appendChild(placeholder);
    }
  }

  // Bind Bank Bubbles
  const bankBubbles = document.querySelectorAll('.vc-bubble');
  bankBubbles.forEach(bubble => {
    bubble.onclick = () => {
      if (bubble.classList.contains('selected')) return;
      bubble.classList.add('selected');
      selectedWords.push({ text: bubble.textContent, id: bubble.dataset.id });
      updateDropzone();
      dropzone.classList.remove('error', 'success');
    };
  });

  /** §3.3 — Generate rich error feedback HTML using detectCommonErrors */
  const buildErrorFeedback = (userAnswer, correctAnswer) => {
    const _detect = typeof detectCommonErrors === 'function' ? detectCommonErrors : window.detectCommonErrors;
    const errors = _detect ? _detect(userAnswer, correctAnswer) : [];

    // Error type → human-readable hint
    const errorHints = {
      missing_article: uz('errorHint.missingArticle'),
      wrong_article: uz('errorHint.wrongArticle'),
      missing_preposition: uz('errorHint.missingPreposition'),
      possible_plural_error: uz('errorHint.pluralError'),
      word_order: uz('errorHint.wordOrder'),
    };

    let hintHTML = '';
    if (errors.length > 0) {
      hintHTML = errors.map(err => `<div class="production-error-hint">${errorHints[err] || ''}</div>`).join('');
    }

    const userWords = userAnswer.split(/\s+/);
    const correctWords = correctAnswer.toLowerCase().replace(/[.,!?]/g, '').split(/\s+/);
    let diffHTML = '';
    const maxLen = Math.max(userWords.length, correctWords.length);
    const userHighlighted = [];
    const correctHighlighted = [];
    for (let i = 0; i < maxLen; i++) {
      const uw = userWords[i] || '';
      const cw = correctWords[i] || '';
      if (uw.toLowerCase() !== cw.toLowerCase()) {
        userHighlighted.push(`<span class="vc-chip-diff-wrong">${uw || '___'}</span>`);
        correctHighlighted.push(`<span class="vc-chip-diff-correct">${cw || '___'}</span>`);
      } else {
        userHighlighted.push(uw);
        correctHighlighted.push(cw);
      }
    }
    diffHTML = `
      <div class="production-diff-container">
          <div class="production-diff-yours">${uz('feedback.yours')} ${userHighlighted.join(' ')}</div>
          <div class="production-diff-expected">${uz('feedback.expected')} ${correctHighlighted.join(' ')}</div>
      </div>
    `;

    return `<div class="vc-fb-warning">
    <strong class="production-warning-strong">${uz('feedback.almostThere')}</strong>
        ${diffHTML}
        ${hintHTML}
  <div class="production-warning-retry">${uz('feedback.tryAgainEncourage')}</div>
      </div>`;
  };

  function showTrapMCQ(trapObj) {
    overlay.classList.add('active');
    
    // We construct MCQ options: the correct answer vs the trap trigger
    const trapSentence = trapObj.trigger;
    const correctSentence = prod.en_target;
    
    // Shuffle options
    let options = [
      { text: trapSentence, is_correct: false, feedback: trapObj.message || "To'g'ri javobni tanlang." },
      { text: correctSentence, is_correct: true, feedback: "Ajoyib! Siz qoidani to'g'ri qo'lladingiz." }
    ];
    options = shuffleArray(options);
    
    const container = document.getElementById('trap-options-container');
    const trapFeedback = document.getElementById('trap-feedback');
    const continueBtn = document.getElementById('trap-continue-btn');
    
    container.innerHTML = options.map((opt, i) => `
      <button class="vc-mcq-option" data-correct="${opt.is_correct}" data-idx="${i}">
        ${opt.text}
      </button>
    `).join('');
    
    const optionBtns = container.querySelectorAll('.vc-mcq-option');
    optionBtns.forEach(btn => {
      btn.onclick = () => {
        // Disable all
        optionBtns.forEach(b => b.classList.add('disabled-element'));
        
        const isCorrect = btn.dataset.correct === 'true';
        const idx = parseInt(btn.dataset.idx);
        const opt = options[idx];
        
        if (isCorrect) {
          btn.classList.add('correct');
          playCorrectSound();
          trapFeedback.className = 'vc-mcq-feedback ac-state-success';
          trapFeedback.innerHTML = `<strong>\u2714\uFE0F To'g'ri!</strong> ${opt.feedback}`;
        } else {
          btn.classList.add('wrong');
          playWrongSound();
          trapFeedback.className = 'vc-mcq-feedback error';
          trapFeedback.innerHTML = `<strong>\u274C Xato.</strong> ${opt.feedback}`;
          
          // Show correct one as well
          const correctBtn = container.querySelector('.vc-mcq-option[data-correct="true"]');
          if (correctBtn) correctBtn.classList.add('correct');
        }
        
        trapFeedback.classList.remove('db-hidden');
        continueBtn.classList.remove('db-hidden');
      };
    });
    
    continueBtn.onclick = () => {
      overlay.classList.remove('active');
      // Reset dropzone so they can build it right
      selectedWords = [];
      bankBubbles.forEach(b => b.classList.remove('selected'));
      updateDropzone();
      feedbackDiv.innerHTML = `<div class="vc-fb-warning production-retry-msg">Keling qaytadan urinib ko'ramiz! To'g'ri variantni yig'ing.</div>`;
    };
  }

  checkBtn.onclick = () => {
    if (selectedWords.length === 0) return;
    
    const userAnswer = selectedWords.map(w => w.text).join(' ').toLowerCase();
    _productionAttempts++;

    // §3.4 — Check for Trap trigger (L1 Transfer)
    if (trap && trap.trigger) {
      const trapNormalized = trap.trigger.toLowerCase().replace(/[.,!?]/g, '');
      if (userAnswer.includes(trapNormalized) || userAnswer === trapNormalized) {
        dropzone.classList.add('error');
        showTrapMCQ(trap);
        return;
      }
    }

    // §3.5 — Fuzzy matching with contraction expansion
    const isCorrect = acceptedAnswers.some(ans => fuzzyMatch(userAnswer, ans)) || fuzzyMatch(userAnswer, targetNormalized);

    if (isCorrect) {
      dropzone.classList.add('success');
      playCorrectSound();
      feedbackDiv.innerHTML = `<div class="vc-fb-success">${randomPraise('excellent')}</div>`;
      checkBtn.classList.add('db-hidden');
      
      // Disable interaction
      bank.classList.add('db-hidden');
      const drpBubbles = document.querySelectorAll('.vc-dropzone-bubble');
      drpBubbles.forEach(b => b.classList.add('disabled-element'));

      // §1.2 — Production correct: award 15 points
      if (typeof window.awardPoints === 'function') window.awardPoints(15, 'Production correct', 'vocab');
      // §3.1 — Mark production complete (stage index 4)
      if (typeof window.markStageComplete === 'function') window.markStageComplete(4);

      // Trigger bubble unlock if configured
      if (onSuccess && onSuccess.unlock_bubble) {
        triggerBubbleUnlock(onSuccess.dialogue_id, onSuccess.line_index);

        const unlockNotice = document.createElement('div');
        unlockNotice.className = 'production-unlock-notice';
        unlockNotice.innerHTML = `
        <div class="production-unlock-title">${uz('vcr.dialogueUnlocked')}</div>
        <div class="production-unlock-desc">${currentCard?.dialogue_ref?.speaker || ''}: "${currentCard?.dialogue_ref?.bubble_text || ''}"</div>
      `;
        feedbackDiv.after(unlockNotice);
      }
    } else {
      // General error (not a specific L1 trap)
      dropzone.classList.add('error');
      setTimeout(() => dropzone.classList.remove('error'), 1000);
      
      playWrongSound();
      const bestMatch = prod.en_target || acceptedAnswers[0] || '';
      if (_productionAttempts < 2) {
        // First wrong attempt: show rich feedback, allow retry
        feedbackDiv.innerHTML = buildErrorFeedback(userAnswer, bestMatch);
      } else {
        // Second+ wrong attempt: show answer, allow advance
        feedbackDiv.innerHTML = `
          <div class="vc-fb-error">
              <strong>${uz('feedback.correctAnswerIs')}</strong>
              <div class="vc-correct-reveal">${bestMatch}</div>
          </div>
        `;
        revealDiv.classList.remove('db-hidden');
        if (typeof window.markStageComplete === 'function') window.markStageComplete(4);
      }
    }
  };
}
