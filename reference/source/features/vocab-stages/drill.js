// @ts-nocheck
import { uz } from '../../core/i18n.js';
import { getText } from '../../utils/language.js';
import { playCorrectSound, playWrongSound } from '../../utils/audio.js';
import { randomPraise } from '../../i18n/index.js';

// ═══════════════════════════════════════════════════════════════
// STAGE 2: DRILL — Active Recall (Word Bank / MCQ)
// ═══════════════════════════════════════════════════════════════

export function renderPracticeStage(container, slide) {
    // §1.2 — Drill (Act 3): register max possible score
    if (typeof window.addMaxScore === 'function') window.addMaxScore(8);

    const practice = slide.practice || {};
    const examples = practice.en_examples || [];

    if (examples.length === 0) {
        container.innerHTML = '<div class="drill-empty-state">' + uz('vcr.noPractice') + '</div>';
        return;
    }

    // Separate anchor (shown as reference) from drill items
    const anchor = examples.find(ex => ex.is_anchor === true);
    const drillItems = examples.filter(ex => !ex.is_anchor);

    if (drillItems.length === 0) {
        // Only anchor, nothing to drill — auto-complete
        container.innerHTML = '<div class="drill-empty-state">' + uz('vcr.noPractice') + '</div>';
        if (typeof window.awardPoints === 'function') window.awardPoints(8, 'Drill auto-complete (no items)', 'vocab');
        if (typeof window.markStageComplete === 'function') window.markStageComplete(3);
        return;
    }

    let currentDrillIdx = 0;
    let drillPointsAwarded = false;

    // Points per item (split 8 across items, minimum 1 each)
    const pointsPerItem = Math.max(1, Math.floor(8 / drillItems.length));

    container.innerHTML = `
    <div class="drill-container">
      ${anchor ? renderAnchorReference(anchor) : ''}
        <div class="drill-header">
          📝 ${uz('vcr.drillHeader')} — <span id="drill-progress-num">1</span> / ${drillItems.length}
        </div>
        <div id="drill-active-area" class="drill-active-area"></div>
      </div>
    `;

    renderDrillItem(currentDrillIdx);

    // ── Render one drill item ──────────────────────────────
    function renderDrillItem(idx) {
        const area = document.getElementById('drill-active-area');
        if (!area) return;

        // Safety check
        if (idx >= drillItems.length) return;

        const ex = drillItems[idx];
        const enSentence = (ex.sentence || '').trim();
        const nativeSentence = getText(ex, 'sentence') || '';
        const enWords = enSentence.replace(/[.!?,;:'"—–]/g, ' ').trim().split(/\s+/).filter(Boolean);

        // Update progress counter
        const progNum = document.getElementById('drill-progress-num');
        if (progNum) progNum.textContent = String(idx + 1);

        if (enWords.length < 4) {
            renderDrillMCQ(area, ex, enSentence, nativeSentence, idx);
        } else {
            renderDrillWordBank(area, ex, enSentence, nativeSentence, enWords, idx);
        }
    }

    // ── Word Bank builder (≥4 English words) ───────────────
    function renderDrillWordBank(area, ex, enSentence, nativeSentence, enWords, idx) {
        // Build word pool: correct words + 2 distractors
        const distractors = pickDistractorWords(drillItems, idx, 2, anchor);
        const allWords = [...enWords, ...distractors];
        const shuffled = allWords.sort(() => Math.random() - 0.5);

        let selectedWords = [];

        area.innerHTML = `
    <div class="drill-item-container">
          <div class="drill-uz-sentence">
            🇺🇿 ${nativeSentence || '...'}
          </div>
          <div class="drill-instruction">${uz('vcr.drillBuildSentence')}</div>

          <!--Answer slots-->
          <div id="drill-answer-${idx}" class="drill-answer-zone">
            <span class="drill-tap-hint">${uz('vcr.drillTapWords')}</span>
          </div>

          <!--Word bank-->
          <div id="drill-bank-${idx}" class="drill-bank-container">
            ${shuffled.map((w, i) => `
              <button class="drill-word-btn drill-bank-btn" data-word="${w}" data-src="${i}">${w}</button>
            `).join('')}
          </div>

          <!--Check button-->
          <button id="drill-check-${idx}" class="drill-check-btn dt-btn-disabled">${uz('vcr.drillCheck')}</button>

          <div id="drill-feedback-${idx}" class="drill-feedback-spacing"></div>
        </div>
    `;

        // Wire word bank buttons
        const bankEl = document.getElementById(`drill-bank-${idx}`);
        const answerEl = document.getElementById(`drill-answer-${idx}`);
        const checkBtn = document.getElementById(`drill-check-${idx}`);
        const feedbackEl = document.getElementById(`drill-feedback-${idx}`);

        if (bankEl) bankEl.querySelectorAll('.drill-word-btn').forEach(btn => {
            btn.onclick = () => {
                selectedWords.push({ text: btn.dataset.word, src: btn.dataset.src });
                btn.classList.add('dt-btn-disabled', 'drill-word-used');
                updateAnswerSlots();
            };
        });

        // Remove word from answer on tap
        window._drillRemoveWord = function (removeIdx) {
            const removed = selectedWords.splice(removeIdx, 1)[0];
            if (removed && bankEl) {
                const srcBtn = bankEl.querySelector(`.drill-word-btn[data-src="${removed.src}"]`);
                if (srcBtn) { srcBtn.classList.remove('dt-btn-disabled', 'drill-word-used'); }
            }
            updateAnswerSlots();
        };

        function updateAnswerSlots() {
            if (!answerEl) return;
            if (selectedWords.length === 0) {
                answerEl.innerHTML = `<span class="drill-tap-hint">${uz('vcr.drillTapWords')}</span>`;
            } else {
                answerEl.innerHTML = selectedWords.map((item, i) => `
    <span onclick="window._drillRemoveWord(${i})" class="drill-placed-word">${item.text}</span>
    `).join('');
            }
            // Enable check when at least enWords count selected
            if (checkBtn) {
                const ready = selectedWords.length >= enWords.length;
                checkBtn.classList.toggle('dt-btn-disabled', !ready);
            }
        }

        if (checkBtn) checkBtn.onclick = () => {
            const userAnswer = selectedWords.map(w => w.text).join(' ');
            const normalize = s => s.toLowerCase().replace(/[.!?,;:'"—–\s]+/g, ' ').trim();
            const isCorrect = normalize(userAnswer) === normalize(enSentence);

            checkBtn.classList.add('db-hidden');
            if (bankEl) bankEl.classList.add('dt-btn-disabled');

            if (isCorrect) {
                playCorrectSound();
                if (answerEl) answerEl.classList.add('answer-correct', 'drill-answer-correct');
                if (typeof window.awardPoints === 'function') window.awardPoints(pointsPerItem, 'Drill word bank correct', 'vocab');
                if (feedbackEl) feedbackEl.innerHTML = `
    <div class="vc-fb-success--sm">
              ✅ ${randomPraise('great')}
            </div>`;
                advanceAfterDelay();
            } else {
                playWrongSound();
                if (answerEl) answerEl.classList.add('answer-incorrect', 'drill-answer-incorrect');
                if (feedbackEl) feedbackEl.innerHTML = `
    <div class="vc-fb-error--sm">
              ❌ ${randomPraise('retry')} <br>
    <strong class="vc-correct-reveal">${enSentence}</strong>
  </div>`;
                advanceAfterDelay();
            }
        };
    }

    // ── MCQ fallback (<4 English words) ────────────────────
    function renderDrillMCQ(area, ex, enSentence, nativeSentence, idx) {
        // Build 4 options: 1 correct + 3 distractors from other examples
        const otherSentences = drillItems
            .filter((_, i) => i !== idx)
            .map(e => (e.sentence || '').trim())
            .filter(s => s && s !== enSentence);

        // If not enough from drillItems, also use anchor
        if (otherSentences.length < 3 && anchor) {
            const anchorEn = (anchor.sentence || '').trim();
            if (anchorEn && anchorEn !== enSentence && !otherSentences.includes(anchorEn)) {
                otherSentences.push(anchorEn);
            }
        }

        // Pad with simple generic distractors if still not enough
        const genericFallbacks = ['Yes, it is.', 'Thank you.', 'I don\'t know.', 'That is good.', 'Nice to meet you.'];
        while (otherSentences.length < 3) {
            const fb = genericFallbacks.shift();
            if (fb && fb !== enSentence && !otherSentences.includes(fb)) otherSentences.push(fb);
            else break;
        }

        const distractorPick = otherSentences.sort(() => Math.random() - 0.5).slice(0, 3);
        const options = [enSentence, ...distractorPick].sort(() => Math.random() - 0.5);

        area.innerHTML = `
    <div class="drill-item-container">
          <div class="drill-uz-sentence">
            🇺🇿 ${nativeSentence || '...'}
          </div>
          <div class="drill-instruction">${uz('vcr.drillPickTranslation')}</div>

          <div id="drill-mcq-${idx}" class="drill-mcq-container">
            ${options.map((opt, i) => `
              <button class="drill-mcq-opt" data-answer="${opt.replace(/"/g, '&quot;')}">${String.fromCharCode(65 + i)}) ${opt}</button>
            `).join('')}
          </div>

          <div id="drill-feedback-${idx}" class="drill-feedback-spacing"></div>
        </div>
    `;

        const mcqEl = document.getElementById(`drill-mcq-${idx}`);
        const feedbackEl = document.getElementById(`drill-feedback-${idx}`);

        if (mcqEl) mcqEl.querySelectorAll('.drill-mcq-opt').forEach(btn => {
            btn.onclick = () => {
                // Disable all buttons
                mcqEl.querySelectorAll('.drill-mcq-opt').forEach(b => {
                    b.classList.add('dt-btn-disabled');
                    if (b.dataset.answer === enSentence) {
                        b.classList.add('drill-mcq-reveal-correct');
                    }
                });

                const picked = btn.dataset.answer;
                const isCorrect = picked === enSentence;

                if (isCorrect) {
                    playCorrectSound();
                    btn.classList.add('answer-correct');
                    if (typeof window.awardPoints === 'function') window.awardPoints(pointsPerItem, 'Drill MCQ correct', 'vocab');
                    if (feedbackEl) feedbackEl.innerHTML = `
    <div class="vc-fb-success--sm">
                ✅ ${randomPraise('great')}
              </div>`;
                } else {
                    playWrongSound();
                    btn.classList.add('answer-incorrect', 'drill-mcq-incorrect');
                    if (feedbackEl) feedbackEl.innerHTML = `
    <div class="vc-fb-error--sm">
                ❌ ${randomPraise('retry')} <br>
    <strong class="vc-correct-reveal">${enSentence}</strong>
  </div>`;
                }
                advanceAfterDelay();
            };
        });
    }

    // ── Shared helpers ─────────────────────────────────────
    function advanceAfterDelay() {
        setTimeout(() => {
            currentDrillIdx++;
            if (currentDrillIdx < drillItems.length) {
                renderDrillItem(currentDrillIdx);
            } else {
                // All drill items complete
                if (!drillPointsAwarded) {
                    drillPointsAwarded = true;
                    if (typeof window.markStageComplete === 'function') window.markStageComplete(3);
                }
                const area = document.getElementById('drill-active-area');
                if (area) area.innerHTML = `
    <div class="drill-complete-container">
              <div class="drill-complete-icon">🎯</div>
              <div class="drill-complete-title">${randomPraise('excellent')}</div>
              <div class="drill-complete-subtitle">${uz('vcr.drillComplete')}</div>
            </div>`;
            }
        }, 1400);
    }

    function renderAnchorReference(anchorEx) {
        let sentence = anchorEx.sentence || '';
        if (anchorEx.focus_word && sentence.includes(anchorEx.focus_word)) {
            sentence = sentence.replace(
                new RegExp('\\b(' + anchorEx.focus_word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\b', 'gi'),
                '<span class="vc-chip-blue">$1</span>'
            );
        }
        const nativeText = getText(anchorEx, 'sentence') || '';
        return `
    <div class="drill-anchor-container">
    <div class="vc-stage-name-label">
            ⚓ ${uz('vcr.anchor')}${anchorEx.speaker ? ' — ' + anchorEx.speaker : ''}
          </div>
    <div class="drill-anchor-text">${sentence}</div>
          ${nativeText ? `<div class="drill-anchor-native">${nativeText}</div>` : ''}
        </div>`;
    }
}

function pickDistractorWords(items, skipIdx, count, anchor) {
    // Gather unique words from other examples
    const pool = new Set();
    items.forEach((item, i) => {
        if (i === skipIdx) return;
        const words = (item.sentence || '').replace(/[.!?,;:'"—–]/g, ' ').trim().split(/\s+/).filter(Boolean);
        words.forEach(w => pool.add(w));
    });
    // Also add from anchor if available
    if (anchor) {
        const aWords = (anchor.sentence || '').replace(/[.!?,;:'"—–]/g, ' ').trim().split(/\s+/).filter(Boolean);
        aWords.forEach(w => pool.add(w));
    }
    // Remove words already in the target sentence
    const targetWords = new Set(
        (items[skipIdx]?.sentence || '').replace(/[.!?,;:'"—–]/g, ' ').trim().split(/\s+/).filter(Boolean).map(w => w.toLowerCase())
    );
    const candidates = [...pool].filter(w => !targetWords.has(w.toLowerCase()));
    // Shuffle and pick
    return candidates.sort(() => Math.random() - 0.5).slice(0, count);
}
