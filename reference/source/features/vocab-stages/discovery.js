// @ts-nocheck
import { uz } from '../../core/i18n.js';
import { getText } from '../../utils/language.js';
import { playCorrectSound, playWrongSound } from '../../utils/audio.js';

// ═══════════════════════════════════════════════════════════════
// STAGE: DISCOVERY (Grammar Noticing — After Concept Check)
// ═══════════════════════════════════════════════════════════════

export function renderDiscoveryStage(container, slide) {
  // ── U07+ grammar pattern format (grammar_token, mini_rule, why_prompt) ──
  if (slide.grammar_token || slide.mini_rule) {
    return renderGrammarDiscovery(container, slide);
  }

  // §1.2 — Discovery MCQ: register max possible score
  if (typeof window.addMaxScore === 'function') window.addMaxScore(5);

  // ── Legacy format (sentence + highlight_tokens + MCQ options) ──
  const instruction = getText(slide, 'instruction') || uz('vcr.discoveryDefault') || uz('vcr.fallbackDiscovery');
  const sentence = slide.sentence || '';
  const highlightTokens = slide.highlight_tokens || [];
  const options = slide.options || [];
  const successMsg = getText(slide, 'success_msg') || uz('feedback.correct');
  const failMsg = getText(slide, 'fail_msg') || uz('feedback.tryAgain');

  // Build sentence HTML with highlighted tokens
  let sentenceHTML = sentence;
  highlightTokens.forEach(token => {
    if (!token) return;
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('\\b(' + escaped + ')\\b', 'gi');
    sentenceHTML = sentenceHTML.replace(re, '<span class="vc-chip-target--underline">$1</span>');
  });

  container.innerHTML = `
    <div class="vc-stage-layout">
      <div class="vc-stage-header">
        ${uz('vcr.discoveryLabel')}
      </div>

      <!-- Instruction -->
      <div class="discovery-instruction">${instruction}</div>

      <!-- Sentence with highlighted tokens -->
      ${sentence ? `
          <div class="discovery-sentence">"${sentenceHTML}"</div>
          ` : ''}

      <!-- Multiple choice options -->
      <div id="discovery-options" class="discovery-options-container">
        ${options.map(opt => `
              <button class="discovery-opt" data-value="${(opt.value || '').replace(/"/g, '&quot;')}" data-correct="${!!opt.correct}">${getText(opt, 'label') || opt.label || opt.value || ''}</button>
            `).join('')}
      </div>

      <!-- Feedback -->
      <div id="discovery-feedback" class="discovery-feedback-spacing"></div>
    </div>
  `;

  // Add click handlers
  container.querySelectorAll('.discovery-opt').forEach(btn => {
    btn.onclick = () => {
      const isCorrect = btn.dataset.correct === 'true';
      const feedbackDiv = document.getElementById('discovery-feedback');

      container.querySelectorAll('.discovery-opt').forEach(b => {
        b.classList.add('dt-btn-disabled');
        if (b.dataset.correct === 'true') {
          b.classList.add('discovery-reveal-correct');
        }
      });

      if (isCorrect) {
        btn.classList.add('discovery-correct', 'answer-correct');
        playCorrectSound();
        if (feedbackDiv) {
          feedbackDiv.innerHTML = `<div class="vc-fb-success">— ${successMsg}</div>`;
        }
        // §1.2 — Discovery MCQ correct: award 5 points
        if (typeof window.awardPoints === 'function') window.awardPoints(5, 'Discovery MCQ correct', 'vocab');
        // §3.1 — Mark discovery complete (stage index 2)
        if (typeof window.markStageComplete === 'function') window.markStageComplete(2);
      } else {
        btn.classList.add('discovery-incorrect', 'answer-incorrect');
        playWrongSound();
        if (feedbackDiv) {
          feedbackDiv.innerHTML = `<div class="vc-fb-error">— ${failMsg}</div>`;
        }
      }
    };
  });

  if (options.length === 0) {
    container.innerHTML += '<div class="discovery-empty">' + uz('vcr.noDiscovery') + '</div>';
    // §3.1 — No MCQ options → discovery auto-completes
    if (typeof window.markStageComplete === 'function') window.markStageComplete(2);
  }
}

// U07+ Grammar Discovery — pattern-based (no MCQ, shows grammar_token + rule)
function renderGrammarDiscovery(container, slide) {
  const token = slide.grammar_token || '';
  const formFocus = slide.form_focus || '';
  const whyPrompt = getText(slide, 'why_prompt') || '';
  const explanationUz = getText(slide, 'explanation') || slide.explanation_uz || '';
  const miniRule = getText(slide, 'mini_rule') || '';

  container.innerHTML = `
      <div class="discovery-grammar-container">
        <div class="discovery-grammar-header">
          ${uz('vcr.discoveryLabel')}
        </div>

        <!-- Grammar Token -->
        <div class="discovery-grammar-token">
          <div class="discovery-token-large">${token}</div>
          ${formFocus ? `<div class="discovery-token-focus">${formFocus.replace(/_/g, ' ')}</div>` : ''}
        </div>

        <!-- Why Prompt (Uzbek question) -->
        ${whyPrompt ? `
        <div class="discovery-grammar-why">❓ ${whyPrompt}</div>
        ` : ''}

        <!-- Reveal Button + Explanation -->
        <div id="grammar-reveal-area">
          <button id="grammar-reveal-btn" class="discovery-grammar-reveal">${uz('vcr.tapSeeRule')}</button>
        </div>

        <div id="grammar-explanation" class="discovery-explanation-box db-hidden">
          <!-- Mini Rule Card -->
          ${miniRule ? `
          <div class="discovery-grammar-minirule">
            <div class="discovery-rule-label">${uz('vcr.ruleLabel')}</div>
            <div class="discovery-rule-text">${miniRule}</div>
          </div>
          ` : ''}

          <!-- Explanation in Uzbek -->
          ${explanationUz ? `
          <div class="discovery-grammar-uz">${explanationUz}</div>
          ` : ''}
        </div>
      </div>
    `;

  // Reveal button handler
  const revealBtn = container.querySelector('#grammar-reveal-btn');
  const explanationDiv = container.querySelector('#grammar-explanation');
  if (revealBtn && explanationDiv) {
    revealBtn.onclick = () => {
      explanationDiv.classList.remove('db-hidden');
      revealBtn.classList.add('db-hidden');
      if (typeof window.markStageComplete === 'function') window.markStageComplete(2);
    };
  }
}
