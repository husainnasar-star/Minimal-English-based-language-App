import { STATES } from '../utils/constants.js';
import { transitionToTile } from '../core/navigation.js';
import { en, uz } from '../core/i18n.js';

/**
 * Bridge Card Component
 * Implements Master Document L1998: BRIDGE CARDS
 * 3-step Recall -> Challenge -> Anchor flow.
 */

let container = null;
let currentData = null;
let currentState = 'intro'; // intro -> recall -> challenge -> anchor -> done

export function mount(data, extra) {
  currentData = data.bridge_card || extra?.bridge_card;
  
  if (!currentData || currentData.completed) {
    console.warn("⚠️ No Bridge Card Data found or already completed, skipping to Grammar Tool/Vocab...");
    if (data.grammar_tool) {
      transitionToTile(STATES.GRAMMAR_TOOL);
    } else {
      transitionToTile(STATES.VOCAB);
    }
    return;
  }

  container = document.createElement('div');
  container.className = "bridge-card-modal";
  document.body.appendChild(container);

  currentState = 'intro';
  
  render();
}

export function unmount() {
  if (container && container.parentNode) {
    container.parentNode.removeChild(container);
  }
  container = null;
  currentData = null;
}

function render() {
  if (!container) return;
  container.innerHTML = '';

  const card = document.createElement('div');
  card.className = "bc-card";
  
  // Close Button
  card.innerHTML += `
    <button class="bc-close-btn ac-tool-btn-reset" id="bc-close">
      <span class="material-symbols-outlined">close</span>
    </button>
  `;

  const contentArea = document.createElement('div');
  contentArea.className = "bc-content";
  
  switch (currentState) {
    case 'intro':
      renderIntro(contentArea);
      break;
    case 'recall':
      renderRecall(contentArea);
      break;
    case 'challenge':
      renderChallenge(contentArea);
      break;
    case 'anchor':
      renderAnchor(contentArea);
      break;
    case 'done':
      renderDone(contentArea);
      break;
  }

  card.appendChild(contentArea);
  container.appendChild(card);

  container.querySelector('#bc-close').addEventListener('click', () => {
    unmount();
    transitionToTile(STATES.HOME);
  });
}

function renderIntro(parent) {
  parent.innerHTML = `
    <div class="ac-tool-phase-centered">
      <div class="bc-badge">Bridge Card</div>
      
      <h1 class="ac-tool-title">
        Connect to unit ${currentData.unit}
      </h1>
      
      <div class="bc-info-box">
        <p>Before we start, let's review what you already know!</p>
      </div>

      <div class="bc-action-footer">
        <button id="bc-next" class="bc-btn-primary">
          <span>Boshlash</span>
          <span class="material-symbols-outlined">rocket_launch</span>
        </button>
      </div>
    </div>
  `;

  parent.querySelector('#bc-next').addEventListener('click', () => {
    currentState = 'recall';
    render();
  });
}

function renderRecall(parent) {
  const step = currentData.steps.find(s => s.phase === 'recall');
  
  parent.innerHTML = `
    <div class="ac-tool-phase">
      <div class="ac-tool-phase-header">
        <span>Step 1: Recall</span>
        <span>${step.chunk_from.unit} Review</span>
      </div>
      
      <h2 class="ac-tool-subtitle">${step.prompt}</h2>
      
      <div class="bc-input-wrapper">
        <input type="text" id="bc-input" class="bc-text-input" placeholder="Type here in English..." autocomplete="off">
        <div id="bc-feedback" class="bc-input-feedback bc-hidden"></div>
      </div>

      <div class="bc-hint-row">
        <button id="bc-hint-btn" class="bc-hint-btn">Yordam kerakmi?</button>
      </div>

      <div class="bc-action-footer">
        <button id="bc-check" class="bc-btn-check">Check</button>
        <button id="bc-next" class="bc-btn-success bc-hidden">
          Keyingi <span class="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  `;

  // Provide hint logic after 15 seconds or on manual click
  const hintBtn = parent.querySelector('#bc-hint-btn');
  let hintShown = false;
  
  const showHint = () => {
    if (hintShown) return;
    hintShown = true;
    hintBtn.textContent = `Hint: Format - "${step.chunk_from.chunk.substring(0, 3)}..."`;
    hintBtn.classList.add('dt-btn-disabled');
  };

  const timer = setTimeout(showHint, 15000);
  hintBtn.addEventListener('click', showHint);

  parent.querySelector('#bc-check').addEventListener('click', () => {
    clearTimeout(timer);
    const input = parent.querySelector('#bc-input').value.trim().toLowerCase();
    const expected = step.chunk_from.chunk.toLowerCase().replace(/[^a-z0-9 ]/g, '');
    const normalize = (str) => str.replace(/[^a-z0-9 ]/g, '');
    
    // Accept exact match or partial (if it contains key verbs/nouns)
    const normalizedInput = normalize(input);
    const isCorrect = normalizedInput === expected || (normalizedInput.length > 5 && expected.includes(normalizedInput));
    
    const feedback = parent.querySelector('#bc-feedback');
    const checkBtn = parent.querySelector('#bc-check');
    const nextBtn = parent.querySelector('#bc-next');

    feedback.classList.remove('bc-hidden');
    if (isCorrect) {
      feedback.className = "bc-input-feedback bc-feedback-correct";
      feedback.textContent = "Excellent recall!";
      parent.querySelector('#bc-input').classList.add('ac-input-success');
      parent.querySelector('#bc-input').disabled = true;
      checkBtn.classList.add('bc-hidden');
      nextBtn.classList.remove('bc-hidden');
    } else {
      feedback.className = "bc-input-feedback bc-feedback-wrong";
      feedback.textContent = `Not quite. The expected answer is: "${step.chunk_from.chunk}"`;
      parent.querySelector('#bc-input').classList.add('bc-input-error');
      
      // Auto move after wrong attempt to prevent blocking
      checkBtn.classList.add('bc-hidden');
      nextBtn.classList.remove('bc-hidden');
    }
  });

  parent.querySelector('#bc-next').addEventListener('click', () => {
    currentState = 'challenge';
    render();
  });
}

function renderChallenge(parent) {
  const step = currentData.steps.find(s => s.phase === 'challenge');
  const prevStep = currentData.steps.find(s => s.phase === 'recall');
  
  parent.innerHTML = `
    <div class="ac-tool-phase">
      <div class="ac-tool-phase-header">
        <span>Step 2: Challenge</span>
        <span>New Pattern</span>
      </div>
      
      <h2 class="ac-tool-subtitle">${step.prompt}</h2>
      
      <div class="bc-contrast-row">
        <!-- Old Pattern -->
        <div class="bc-contrast-old">
          <span class="bc-contrast-label">Old Pattern</span>
          <span class="bc-contrast-value">${prevStep.chunk_from.chunk}</span>
        </div>
        
        <span class="material-symbols-outlined bc-arrow-icon">arrow_forward</span>
        
        <!-- New Pattern Challenge -->
        <div class="bc-contrast-new">
          <span class="bc-contrast-label bc-contrast-label-new">New Challenge</span>
          <span class="bc-contrast-value">${step.contrast}</span>
        </div>
      </div>

      <div class="bc-mcq-block">
        <p class="bc-chunk-display">${step.chunk_new.chunk.replace(step.mcq_answer, "___")}</p>
        <div class="bc-options" id="bc-options">
          ${step.mcq_options.map((opt, i) => `
            <button class="bc-option-btn" data-val="${opt}">${opt}</button>
          `).join('')}
        </div>
      </div>

      <div id="bc-feedback" class="bc-feedback bc-hidden"></div>

      <div class="bc-action-footer bc-hidden" id="bc-next-container">
        <button id="bc-next" class="bc-btn-primary">
          Keyingi <span class="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  `;

  const options = parent.querySelectorAll('#bc-options button');
  const feedback = parent.querySelector('#bc-feedback');
  const nextContainer = parent.querySelector('#bc-next-container');
  let answered = false;

  options.forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const val = btn.dataset.val;
      
      if (val === step.mcq_answer) {
        btn.classList.add('bc-correct');
        feedback.innerHTML = `<span class="bc-feedback-correct">To'g'ri!</span> ${step.explanation || ''}`;
      } else {
        btn.classList.add('bc-wrong');
        feedback.innerHTML = `<span class="bc-feedback-wrong">Xato.</span> It's '${step.mcq_answer}'. ${step.explanation || ''}`;
        
        // Highlight correct
        options.forEach(o => {
          if (o.dataset.val === step.mcq_answer) {
            o.classList.add('bc-correct');
          }
        });
      }
      
      feedback.classList.remove('bc-hidden');
      nextContainer.classList.remove('bc-hidden');
    });
  });

  parent.querySelector('#bc-next').addEventListener('click', () => {
    currentState = 'anchor';
    render();
  });
}

function renderAnchor(parent) {
  const step = currentData.steps.find(s => s.phase === 'anchor');
  
  parent.innerHTML = `
    <div class="ac-tool-phase">
      <div class="ac-tool-phase-header">
        <span>Step 3: Anchor</span>
        <span>The Rule</span>
      </div>
      
      <h2 class="bc-prompt-box">
        ${step.prompt}
      </h2>
      
      <div class="bc-pairs-grid">
        ${step.pairs.map(pair => `
          <div class="bc-pair-card">
            <span class="bc-pair-key">${pair[0]}</span>
            <span class="bc-pair-value">${pair[1]}</span>
          </div>
        `).join('')}
      </div>

      <div class="bc-action-footer">
        <button id="bc-next" class="bc-btn-success">
          Yakunlash <span class="material-symbols-outlined">check_circle</span>
        </button>
      </div>
    </div>
  `;

  parent.querySelector('#bc-next').addEventListener('click', () => {
    currentState = 'done';
    render();
  });
}

function renderDone(parent) {
  // Mark as completed so it doesn't show again during the session
  currentData.completed = true;

  parent.innerHTML = `
    <div class="ac-tool-phase-centered">
      <div class="bc-done-icon">
        <span class="material-symbols-outlined">link</span>
      </div>
      <h1 class="ac-tool-title">Bridge Connected!</h1>
      <p class="bc-text-muted">You've successfully connected your knowledge to this new unit.</p>
      
      <button id="bc-finish" class="bc-btn-primary bc-btn-finish">
        Continue to Lesson
      </button>
    </div>
  `;

  parent.querySelector('#bc-finish').addEventListener('click', () => {
    unmount();
    // Route to Grammar Tool if present, otherwise Vocab
    // @ts-ignore
    const appData = window.currentAppData || /* fallback */ { lesson: {} };
    if (appData.lesson && appData.lesson.grammar_tool) {
      transitionToTile(STATES.GRAMMAR_TOOL);
    } else {
      transitionToTile(STATES.VOCAB);
    }
  });
}
