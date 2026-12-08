// @ts-nocheck
import { uz } from '../../core/i18n.js';
import { getText } from '../../utils/language.js';
import { playCorrectSound, playWrongSound } from '../../utils/audio.js';

// ═══════════════════════════════════════════════════════════════
// STAGE: PERSONALIZATION (Open-Ended Personal Response)
// flexibleCheck via regex patterns
// ═══════════════════════════════════════════════════════════════

export function renderPersonalizationStage(container, slide) {
  // §1.2 — Personalization: register max possible score
  if (typeof window.addMaxScore === 'function') window.addMaxScore(10);

  const uzPrompt = getText(slide, 'prompt') || '';
  const focusPattern = slide.focus_pattern || '';
  const acceptedPatterns = slide.accepted_patterns || [];
  const successMsg = getText(slide, 'success_msg') || uz('feedback.excellent');
  const failMsg = getText(slide, 'fail_msg') || uz('feedback.tryUsingTarget');

  container.innerHTML = `
    <div class="pers-layout">
      <div class="pers-label">
        ${uz('vcr.personalizationLabel')}
      </div>

      <!--Uzbek Prompt-->
      <div class="pers-prompt-box">
        <div class="pers-prompt-header">${uz('vcr.answerPersonally')}</div>
        <div class="pers-prompt-text">${uzPrompt}</div>
      </div>

      <!--Input Area-->
      <div class="pers-input-wrapper">
        <input type="text" id="personalization-input" class="pers-input" placeholder="${uz('vcr.typeAnswerEnglish')}" />
      </div>

      <!--Check Button-->
      <button id="personalization-check-btn" class="pers-check-btn">${uz('vcr.checkAnswer')}</button>

      <!--Feedback Area-->
      <div id="personalization-feedback" class="pers-feedback"></div>
    </div>
  `;

  const inputEl = document.getElementById('personalization-input');
  const checkBtn = document.getElementById('personalization-check-btn');
  const feedbackDiv = document.getElementById('personalization-feedback');

  const buildRegex = (pattern) => {
    if (!pattern) return null;
    try {
      if (pattern instanceof RegExp) return pattern;
      return new RegExp(pattern, 'i');
    } catch (e) {
      return null;
    }
  };

  /**
   * §3.2 — Enhanced personalization validation.
   * Priority: focusPattern regex → acceptedPatterns → token-based check
   * Token check: at least 50% of target tokens present + min 3 words + min length > 5
   */
  const flexibleCheck = (text) => {
    if (!text || !text.trim()) return false;
    const trimmed = text.trim();
    // 1) Focus pattern regex (highest priority)
    if (focusPattern) {
      const re = buildRegex(focusPattern);
      if (re && re.test(trimmed)) return true;
    }
    // 2) Accepted patterns array
    if (acceptedPatterns.length > 0) {
      const patternMatch = acceptedPatterns.some(pat => {
        const re = buildRegex(pat);
        return re && re.test(trimmed);
      });
      if (patternMatch) return true;
    }
    // 3) §3.2 — Token-based validation: student must use target vocabulary
    const words = trimmed.toLowerCase().split(/\s+/);
    if (words.length < 3) return false; // minimum 3 words for a sentence
    // Extract target tokens from the slide data
    const targetTokens = [];
    if (slide?.personalization?.en_target) {
      targetTokens.push(...slide.personalization.en_target.toLowerCase().split(/\s+/).filter(w => w.length > 2));
    }
    if (slide?.focus_word?.en) {
      targetTokens.push(slide.focus_word.en.toLowerCase());
    }
    if (targetTokens.length > 0) {
      const matchCount = targetTokens.filter(token => words.some(w => w.includes(token))).length;
      const matchRatio = matchCount / targetTokens.length;
      return matchRatio >= 0.5; // At least 50% of target tokens used
    }
    // 4) Fallback: any sentence longer than 5 chars
    return trimmed.length > 5;
  };

  if (checkBtn) {
    checkBtn.onclick = () => {
      const text = (inputEl?.value || '').trim();
      const ok = flexibleCheck(text);
      if (feedbackDiv) {
        if (ok) {
          playCorrectSound();
          if (inputEl) inputEl.classList.add('answer-correct');
          feedbackDiv.innerHTML = `<div class="vc-fb-success">— ${successMsg}</div>`;
          if (inputEl) { inputEl.classList.add('pers-input-correct'); inputEl.disabled = true; }
          checkBtn.style.display = 'none';
          // §1.2 — Personalization correct: award 10 points
          if (typeof window.awardPoints === 'function') window.awardPoints(10, 'Personalization target used', 'vocab');
          // §3.1 — Mark personalization complete (stage index 5)
          if (typeof window.markStageComplete === 'function') window.markStageComplete(5);
          // Update Complete button visibility (global UI sync)
          const btnComplete = document.getElementById('btn-complete');
          if (btnComplete) btnComplete.style.display = 'inline-flex';
        } else {
          playWrongSound();
          if (inputEl) inputEl.classList.add('answer-incorrect');
          feedbackDiv.innerHTML = `<div class="vc-fb-error">— ${failMsg}</div>`;
          if (inputEl) {
            inputEl.classList.add('pers-input-error');
            setTimeout(() => { inputEl.classList.remove('pers-input-error'); }, 2000);
          }
        }
      }
    };
  }

  if (inputEl) {
    inputEl.onkeypress = (e) => { if (e.key === 'Enter' && checkBtn) checkBtn.click(); };
  }
}
