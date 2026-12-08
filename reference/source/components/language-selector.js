/**
 * Language Selector Component
 * ===========================
 * Modal for selecting the native language.
 * Appears on first launch or via settings.
 */

import { LANGUAGES, LANGUAGE_META, setLanguage, getCurrentLanguage, hasLanguageSelection } from '../utils/language.js';
import { playClickSound } from '../utils/audio.js';

export function showLanguageSelector(force = false) {
  if (hasLanguageSelection() && !force) return;

  // Remove existing if any
  const existing = document.getElementById('language-selector-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'language-selector-overlay';
  overlay.className = 'ls-overlay';

  const container = document.createElement('div');
  container.className = 'ls-container';

  const title = document.createElement('h2');
  title.textContent = "Select Your Language";
  title.className = 'ls-title';

  const grid = document.createElement('div');
  grid.className = 'ls-grid';

  Object.values(LANGUAGES).forEach(lang => {
    const btn = document.createElement('button');
    const meta = LANGUAGE_META[lang];
    const isSelected = getCurrentLanguage() === lang && hasLanguageSelection();
    
    btn.innerHTML = `<span class="ls-flag-icon">${meta.flag}</span> <span class="ls-label-text">${meta.label}</span>`;
    btn.className = `ls-btn ${isSelected ? 'ls-selected' : ''}`;

    btn.onclick = () => {
      playClickSound();
      setLanguage(lang);
      
      // Animate selection
      btn.classList.add('ls-active');
      
      setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.remove();
            // Reload to apply changes cleanly across all components
            window.location.reload();
        }, 300);
      }, 200);
    };

    grid.appendChild(btn);
  });

  container.appendChild(title);
  container.appendChild(grid);
  overlay.appendChild(container);

  document.body.appendChild(overlay);


}
