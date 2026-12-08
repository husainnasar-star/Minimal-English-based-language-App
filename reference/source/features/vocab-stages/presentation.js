// @ts-nocheck
import { uz } from '../../core/i18n.js';
import { getText, getTranslation } from '../../utils/language.js';
import { renderTrapExercise, renderScratchExercise } from '../vocab-exercises.js';
import { getUnlockedBubbles } from '../vocab-card-state.js';

// ═══════════════════════════════════════════════════════════════
// STAGE 1: PRESENTATION (Flip Card)
// ═══════════════════════════════════════════════════════════════

export function renderPresentationStage(container, slide, currentCard) {
  const pres = slide.presentation || {};
  const enCanonical = slide.reproduction?.en_canonical || pres.en_canonical || slide.production?.en_target || currentCard?.chunk || currentCard?.en || '';
  const polarQ = getText(pres, 'polar_question') || getText(pres, 'context') || '';
  const mirrorA = getText(pres, 'mirror_answer') || '';
  const hybridA = pres.hybrid_answer || mirrorA;

  container.innerHTML = `
      <div class="pres-layout">

        ${currentCard?.image ? `
        <img src="${currentCard.image}" alt="${currentCard.chunk || currentCard.en || ''}" class="pres-image" onerror="this.parentElement.classList.add('db-hidden')">
        ` : ''}

        ${currentCard?.headword ? `
        <div class="pres-headword">${currentCard.headword}</div>
        ` : ''}

        ${polarQ ? `
        <!-- Polarity Question (Uzbek) -->
        <div class="pres-polarity-q" id="vc-polarity-question" data-full-text="❓ ${polarQ}"></div>
        ` : ''}

        ${mirrorA ? `
        <!-- Mirror Answer (Uzbek correction) -->
        <div class="pres-mirror-answer">— ${mirrorA}</div>
        ` : ''}

        <!-- Flip Card: Hybrid — Full English -->
        <div class="vc-flip-container">
          <div class="vc-flip-card" id="flip-card" onclick="this.classList.toggle('flipped')">
            <div class="vc-flip-front">
              <div class="vc-flip-label pres-flip-label-front">${currentCard?.headword ? uz('vcr.usageChunk') || 'Usage Chunk' : uz('vcr.hybridBridge')}</div>
              <div class="vc-flip-text pres-flip-text-front">${renderHybridAnswer(hybridA)}</div>
              <div class="vc-flip-hint">${uz('vcr.tapToSeeEnglish')}</div>
            </div>
            <div class="vc-flip-back">
              <div class="vc-flip-label pres-flip-label-back">${uz('vcr.fullEnglish')}</div>
              <div class="vc-flip-text pres-flip-text-back">${enCanonical}</div>
              <div class="vc-flip-hint">${uz('vcr.tapToFlipBack')}</div>
            </div>
          </div>
        </div>

        ${renderSyntaxScaffold(slide)}
        ${renderGrammarTable(currentCard)}
        ${renderAudioButton(slide, currentCard)}
        ${renderDialogueViewer(currentCard)}
      </div>
    `;
}

// Render grammar conjugation table if card has grammar_table or grammar_visual
export function renderGrammarTable(card) {
  const gt = card.grammar_table || card.grammar_visual ||
    card.slides?.[0]?.grammar_visual;
  if (!gt || typeof gt !== 'object') return '';

  const singular = gt.singular;
  const plural = gt.plural;
  const negative = gt.negative;
  const question = gt.question;

  let rows = '';
  if (singular) {
    rows += `<tr><td class="gt-cell gt-cell-subject">${(singular.subjects || []).join(', ')}</td><td class="gt-cell gt-cell-form-singular">${singular.form || ''}</td></tr>`;
  }
  if (plural) {
    rows += `<tr><td class="gt-cell gt-cell-subject">${(plural.subjects || []).join(', ')}</td><td class="gt-cell gt-cell-form-plural">${plural.form || ''}</td></tr>`;
  }
  if (negative && typeof negative === 'object' && !Array.isArray(negative)) {
    if (typeof negative.was === 'string' || typeof negative.were === 'string') {
      const negEntries = Object.entries(negative).map(([k, v]) => (typeof v === 'string' ? `${k} — ${v}` : '')).filter(Boolean).join('; ');
      rows += `<tr><td class="gt-cell gt-cell-negative">${uz('vcr.negative')}</td><td class="gt-cell">${negEntries}</td></tr>`;
    } else {
      const negEntries = Object.entries(negative).map(([k, v]) => `${k} — ${v}`).join(', ');
      rows += `<tr><td class="gt-cell gt-cell-negative">${uz('vcr.negative')}</td><td class="gt-cell">${negEntries}</td></tr>`;
    }
  }
  if (question) {
    rows += `<tr><td class="gt-cell gt-cell-question">${uz('vcr.questionForm')}</td><td class="gt-cell">${question.pattern || ''}</td></tr>`;
  }

  // U04 alternate shape
  if (!rows && typeof gt === 'object') {
    const knownKeys = ['singular', 'plural', 'negative', 'question'];
    Object.keys(gt).forEach(function (key) {
      if (knownKeys.indexOf(key) !== -1) return;
      const entry = gt[key];
      if (entry && typeof entry === 'object' && (entry.subjects || entry.full || entry.form)) {
        const subj = (entry.subjects || []).join(', ');
        const form = entry.full || entry.form || '';
        rows += `<tr><td class="gt-cell gt-cell-subject">${subj}</td><td class="gt-cell gt-cell-form">${form}</td></tr>`;
      }
    });
  }

  if (!rows) return '';

  return `
      <div class="gt-wrapper">
        <div class="gt-header">${uz('vcr.grammarRef')}</div>
        <table class="gt-table">
          ${rows}
        </table>
      </div>
    `;
}

// ═══════════════════════════════════════════════════════════════
// DIALOGUE VIEWER
// ═══════════════════════════════════════════════════════════════

export function renderDialogueViewer(card) {
  const data = getDialogueForCard(card);
  if (!data) return '';
  const { dialogue, ref } = data;

  // Get unlocked bubbles from state module
  const unlockedSet = new Set(getUnlockedBubbles());

  const linesHTML = dialogue.lines.map((line, idx) => {
    const unlockId = `${ref.dialogue_id}_${idx}`;
    const isUnlocked = unlockedSet.has(unlockId);
    const isTarget = idx === ref.line_index;
    const isLeft = idx % 2 === 0;

    return `
        <div class="dv-line ${isLeft ? 'dv-line-left' : 'dv-line-right'}">
          <div class="dv-speaker ${isLeft ? 'dv-speaker-left' : 'dv-speaker-right'}">${line.speaker}</div>
          <div class="dv-bubble ${isTarget ? 'dv-bubble-target' : 'dv-bubble-default'} ${!isUnlocked && !isTarget ? 'dv-bubble-locked' : ''}">
            <div class="dv-bubble-text ${isTarget ? 'dv-bubble-text-target' : ''}">${line.line}</div>
            ${isUnlocked || isTarget ? `<div class="dv-bubble-uz">${getText(line, 'line') || ''}</div>` : ''}
          </div>
          ${isTarget ? '<span class="dv-icon dv-icon-target">🎯</span>' : (isUnlocked ? '<span class="dv-icon dv-icon-unlocked">✅</span>' : '<span class="dv-icon dv-icon-locked">🔒</span>')}
        </div>
      `;
  }).join('');

  return `
      <div class="dv-section">
        <button id="dialogue-toggle-btn" class="dv-toggle-btn" onclick="(function(){
          var v = document.getElementById('dialogue-lines');
          var b = document.getElementById('dialogue-toggle-btn');
          if (v.classList.contains('db-hidden')) { v.classList.remove('db-hidden'); b.textContent = '💬 ${dialogue.title || uz('vcr.dialogueTitle')} \u2014 ${uz('vcr.dialogueHide')}'; }
          else { v.classList.add('db-hidden'); b.textContent = '💬 ${dialogue.title || uz('vcr.dialogueTitle')} \u2014 ${uz('vcr.dialogueShow')}'; }
        })()">💬 ${dialogue.title || uz('vcr.dialogueTitle')} \u2014 ${uz('vcr.dialogueShow')}</button>
        <div id="dialogue-lines" class="dv-lines-container db-hidden">
          <div class="dv-setting">
            ${dialogue.setting || ''} — <strong>${(dialogue.characters || []).join(' & ')}</strong>
          </div>
          ${linesHTML}
          <div class="dv-unlock-hint">${uz('vcr.unlockMore')}</div>
        </div>
      </div>
    `;
}

// Helper to get dialogue data
function getDialogueForCard(card) {
  const ref = card?.dialogue_ref;
  if (!ref || !ref.dialogue_id) return null;
  const unitPart = (card.id || '').match(/^V_(U\d+(?:_\d+)?)_/)?.[1];
  const unitKey = unitPart ? `VOCAB_CARDS_${unitPart}` : null;
  const unitData = unitKey ? window[unitKey] : null;
  const dialogue = unitData?.dialogues?.[ref.dialogue_id] || unitData?.getDialogue?.(ref.dialogue_id);
  if (!dialogue || !Array.isArray(dialogue.lines)) return null;
  return { dialogue, ref, unitKey };
}

// Highlight target word (escaped regex)
function highlightTargetWord(text, targetWord) {
  if (!text || !targetWord || typeof text !== 'string' || typeof targetWord !== 'string') return text;
  const escaped = targetWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('\\b(' + escaped + ')\\b', 'gi');
  return text.replace(re, '<span class="vc-chip-target">$1</span>');
}

export function renderDialogueTakeoverView(card) {
  const data = getDialogueForCard(card);
  if (!data) return '';
  const { dialogue, ref } = data;
  const targetWord = card.chunk || card.en || card.word || '';

  const unlockedSet = new Set(getUnlockedBubbles());

  const linesHTML = dialogue.lines.map((line, idx) => {
    const unlockId = `${ref.dialogue_id}_${idx}`;
    const isUnlocked = unlockedSet.has(unlockId);
    const isJustUnlocked = idx === ref.line_index;
    const isLeft = idx % 2 === 0;
    const lineText = isJustUnlocked && targetWord ? highlightTargetWord(line.line, targetWord) : (line.line || '');
    const lineUzText = getText(line, 'line');

    return `
        <div class="dto-line ${isLeft ? 'dto-line-left' : 'dto-line-right'}">
          <div class="dto-avatar ${isLeft ? 'dto-avatar-left' : 'dto-avatar-right'}">${(line.speaker || '?').charAt(0).toUpperCase()}</div>
          <div class="dto-bubble ${isJustUnlocked ? 'dto-bubble-unlocked' : 'dto-bubble-default'} ${!isUnlocked ? 'dto-bubble-locked' : ''}">
            ${isJustUnlocked ? '<div class="dto-unlocked-label">' + uz('vcr.justUnlocked') + '</div>' : ''}
            <div class="dto-bubble-text ${isJustUnlocked ? 'dto-bubble-text-bold' : ''}">${lineText}</div>
            ${(isUnlocked || isJustUnlocked) && lineUzText ? `<div class="dto-bubble-uz">${lineUzText}</div>` : ''}
          </div>
        </div>
      `;
  }).join('');

  return `
      <div class="dto-modal">
        <div class="dto-header">
          <button onclick="window.closeVocabModal()" class="dto-close-btn">&times;</button>
          <div class="dto-header-subtitle">${uz('vcr.inContext')}</div>
          <div class="dto-header-title">${dialogue.title || uz('vcr.dialogueTitle')}</div>
          ${(dialogue.setting || dialogue.characters?.length) ? `<div class="dto-header-meta">${dialogue.setting || ''}${dialogue.setting && dialogue.characters?.length ? ' • ' : ''}${(dialogue.characters || []).join(' & ')}</div>` : ''}
        </div>
        <div class="dto-body">
          ${linesHTML}
        </div>
        <div class="dto-footer">
          <button onclick="window.closeVocabModal()" class="dto-back-btn">${uz('buttons.back')}</button>
        </div>
      </div>
    `;
}

// English Only Audio Player
function renderAudioButton(slide, currentCard) {
  let audioSrc = slide?.audio;
  if (audioSrc && audioSrc.startsWith('./')) {
    audioSrc = audioSrc.substring(1);
  }

  const enText = slide?.en_canonical
    || slide?.reproduction?.en_canonical
    || slide?.production?.en_target
    || currentCard?.chunk
    || currentCard?.en
    || '';

  if (!audioSrc && !enText) {
    return '';
  }

  const escapedEnText = enText.replace(/'/g, "\\'").replace(/"/g, '&quot;');
  const displayText = enText.length > 40 ? enText.substring(0, 37) + '…' : enText;

  const playSVG = `<svg class="vc-audio-icon" viewBox="0 0 24 24" width="22" height="22" fill="white"><path d="M8 5v14l11-7z"/></svg>`;

  return `
      <div class="vc-audio-player" onclick="window.__vcAudioPlay('${audioSrc || ''}','${escapedEnText}','en-US')">
        <button type="button" class="vc-audio-play-btn" title="${uz('vcr.listenInEnglish')}">
          ${playSVG}
        </button>
        <div class="vc-audio-info">
          <div class="vc-audio-label">${uz('vcr.listenEnglish')}</div>
          <div class="vc-audio-text">${displayText || uz('vcr.audioFallback')}</div>
        </div>
        <div class="vc-audio-waves">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
    `;
}

function renderHybridAnswer(text) {
  return text.replace(/\*\*(.+?)\*\*/g, '<span class="vc-chip-anchor">$1</span>');
}

function renderSyntaxScaffold(slide) {
  const scaffold = getText(slide, 'syntax_scaffold') || slide.syntax_scaffold || slide.presentation?.syntax_scaffold;
  if (!scaffold) return '';

  if (typeof scaffold === 'object' && scaffold.tokens) {
    const tokensHTML = scaffold.tokens.map(t => {
      const role = t.role || 'default';
      return `<span class="ss-token" data-role="${role}" title="${role.replace(/_/g, ' ')}">${t.word}</span>`;
    }).join(' ');

    return `
        <div class="ss-box">
          <div class="ss-label">${uz('vcr.syntaxScaffold')}</div>
          <div class="ss-tokens">${tokensHTML}</div>
          ${getText(scaffold, 'gloss') || scaffold.uz_gloss ? `<div class="ss-gloss">${getText(scaffold, 'gloss') || scaffold.uz_gloss}</div>` : ''}
        </div>
      `;
  }

  return `
      <div class="ss-box">
        <div class="ss-label">${uz('vcr.syntaxScaffold')}</div>
        <div class="ss-text">${renderHybridAnswer(scaffold)}</div>
      </div>
    `;
}

/**
 * Post-render animation for the Polarity Question.
 * Types out the text character by character to mimic speech/thought.
 */
export function animatePolarityQuestion() {
  const el = document.getElementById('vc-polarity-question');
  if (!el) return;

  const fullText = el.getAttribute('data-full-text') || '';
  if (!fullText) {
    el.style.opacity = '1';
    return;
  }

  el.textContent = '';
  el.style.opacity = '1';

  let i = 0;
  const speed = 30; // ms per char

  function type() {
    if (i < fullText.length) {
      el.textContent += fullText.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  // Small delay before typing starts to let modal transition finish
  setTimeout(type, 300);
}
