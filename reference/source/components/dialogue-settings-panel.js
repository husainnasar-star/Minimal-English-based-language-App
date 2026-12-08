/**
 * Dialogue Settings Panel
 * =======================
 * Collapsible settings panel for dialogue tile controls.
 * Replaces 3 visible toolbar rows with a single ⚙️ button
 * that opens a slide-out panel on mobile.
 * 
 * Phase 4c.1 — Reduce toolbar overload (H1)
 * 
 * @module src/components/dialogue-settings-panel
 * @version 1.0.0
 */

import { uz, en } from '../i18n/index.js';

/**
 * @typedef {Object} SettingsPanelConfig
 * @property {string} currentMode - 'listen' | 'read' | 'practice'
 * @property {string} currentVanishMode - 'full' | 'faded' | 'blind'
 * @property {Function} onModeChange - (mode: string) => void
 * @property {Function} onVanishChange - (mode: string) => void
 * @property {boolean} vanishEnabled - Whether vanishing script is unlocked
 */

/**
 * Create the collapsed settings gear button + slide-out panel.
 * @param {SettingsPanelConfig} config
 * @returns {{ gear: HTMLElement, panel: HTMLElement, setVanishVisible: Function, backdrop: HTMLElement }}
 */
export function createDialogueSettingsPanel(config) {
  const { currentMode, currentVanishMode, onModeChange, onVanishChange, vanishEnabled = true } = config;

  let activeMode = currentMode;
  let activeVanish = currentVanishMode;

  // ── Gear Button ──
  const gear = document.createElement('button');
  gear.className = 'dialogue-settings-gear dt-settings-gear';
  gear.setAttribute('aria-label', uz('dialogue.settingsAriaLabel'));
  gear.innerHTML = '⚙️';

  // ── Panel (slide-out bottom sheet on mobile) ──
  const panel = document.createElement('div');
  panel.className = 'dialogue-settings-panel dt-settings-panel';

  let isOpen = false;

  // ── Panel content ──
  const handle = document.createElement('div');
  handle.className = 'dt-settings-handle';

  const title = document.createElement('div');
  title.textContent = uz('dialogue.settings');
  title.className = 'dt-settings-title';

  // ── Mode Selector Section ──
  const modeSection = document.createElement('div');
  modeSection.className = 'dt-settings-section';

  const modeLabel = document.createElement('div');
  modeLabel.textContent = uz('dialogue.modeLabel');
  modeLabel.className = 'dt-settings-label';
  modeSection.appendChild(modeLabel);

  const modeRow = document.createElement('div');
  modeRow.className = 'dt-settings-row';

  const modes = [
    { id: 'listen', icon: '\u{1F442}', label: uz('dialogue.listen') },
    { id: 'read', icon: '\u{1F4D6}', label: uz('dialogue.read') },
    { id: 'practice', icon: '\u{1F3A4}', label: uz('dialogue.practice') }
  ];

  modes.forEach(mode => {
    const btn = document.createElement('button');
    btn.className = `settings-mode-btn dt-settings-btn ${mode.id === activeMode ? 'dt-settings-btn-active' : ''}`;
    btn.dataset.mode = mode.id;
    btn.innerHTML = `<span class="dialogue-settings-icon">${mode.icon}</span><span>${mode.label}</span>`;
    btn.addEventListener('click', () => {
      activeMode = mode.id;
      updateModeButtons();
      onModeChange(mode.id);
    });
    modeRow.appendChild(btn);
  });
  modeSection.appendChild(modeRow);

  // ── Vanishing Script Section ──
  const vanishSection = document.createElement('div');
  vanishSection.className = 'dt-settings-section' + (!vanishEnabled ? ' db-hidden' : '');

  const vanishLabel = document.createElement('div');
  vanishLabel.textContent = uz('dialogue.vanishLabel');
  vanishLabel.className = 'dt-settings-label';
  vanishSection.appendChild(vanishLabel);

  const vanishRow = document.createElement('div');
  vanishRow.className = 'dt-settings-row';

  const vanishModes = [
    { id: 'full', icon: '\u{1F441}\u{FE0F}', label: uz('dialogue.full') },
    { id: 'faded', icon: '\u{1F32B}\u{FE0F}', label: uz('dialogue.faded') },
    { id: 'blind', icon: '\u{1F648}', label: uz('dialogue.blind') }
  ];

  vanishModes.forEach(mode => {
    const btn = document.createElement('button');
    btn.className = `settings-vanish-btn dt-settings-btn ${mode.id === activeVanish ? 'dt-settings-btn-active' : ''}`;
    btn.dataset.vanish = mode.id;
    btn.innerHTML = `<span>${mode.icon}</span> ${mode.label}`;
    btn.addEventListener('click', () => {
      activeVanish = mode.id;
      updateVanishButtons();
      onVanishChange(mode.id);
    });
    vanishRow.appendChild(btn);
  });
  vanishSection.appendChild(vanishRow);

  // ── Assemble panel ──
  panel.appendChild(handle);
  panel.appendChild(title);
  panel.appendChild(modeSection);
  panel.appendChild(vanishSection);

  // ── Backdrop ──
  const backdrop = document.createElement('div');
  backdrop.className = 'dt-settings-backdrop db-hidden';

  function togglePanel() {
    isOpen = !isOpen;
    if (isOpen) {
      panel.classList.add('dt-settings-panel-open');
      backdrop.classList.remove('db-hidden');
      gear.classList.add('dt-settings-gear-open');
    } else {
      panel.classList.remove('dt-settings-panel-open');
      backdrop.classList.add('db-hidden');
      gear.classList.remove('dt-settings-gear-open');
    }
  }

  gear.addEventListener('click', togglePanel);
  backdrop.addEventListener('click', togglePanel);

  function updateModeButtons() {
    modeRow.querySelectorAll('.settings-mode-btn').forEach(/** @param {HTMLElement} btn */ btn => {
      const isActive = btn.dataset.mode === activeMode;
      if (isActive) btn.classList.add('dt-settings-btn-active');
      else btn.classList.remove('dt-settings-btn-active');
    });
  }

  function updateVanishButtons() {
    vanishRow.querySelectorAll('.settings-vanish-btn').forEach(/** @param {HTMLElement} btn */ btn => {
      const isActive = btn.dataset.vanish === activeVanish;
      if (isActive) btn.classList.add('dt-settings-btn-active');
      else btn.classList.remove('dt-settings-btn-active');
    });
  }

  /** @param {boolean} enabled */
  function setVanishVisible(enabled) {
    vanishSection.classList.toggle('db-hidden', !enabled);
  }

  // Append backdrop to body when panel is used
  document.body.appendChild(backdrop);

  return { gear, panel, setVanishVisible, backdrop };
}
