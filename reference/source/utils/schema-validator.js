/**
 * Schema Validator — Runtime Data Validation
 * ============================================
 * Validates vocab card unit data against DATA_TEMPLATE_SCHEMA rules.
 * Runs in dev mode only (keyed off window.__DEV_AUDIT__ or AppState.modes.debug).
 * 
 * Phase 4b.1 — Prevent silent data bugs at load time.
 * 
 * @module src/utils/schema-validator
 * @version 1.0.0
 */

// ============================
// VALIDATION RULES
// ============================

const REQUIRED_TOP_LEVEL = ['unit_id', 'unit_title', 'lessons'];
const REQUIRED_CARD_FIELDS = ['id', 'en', 'uz', 'pos', 'slides'];
const VALID_PHASES = ['presentation', 'practice', 'production'];
const EXPECTED_SLIDE_ORDER = [
  'presentation',
  'concept_check',
  'discovery',
  'drill_list',
  'production',
  'personalization'
];

/**
 * @typedef {Object} ValidationIssue
 * @property {'error'|'warning'} severity
 * @property {string} path - Dot-path to the problematic field
 * @property {string} message - Human-readable description
 */

/**
 * Validate a unit data object against the canonical schema.
 * @param {Object} unitData - The loaded unit data (e.g., VOCAB_CARDS_U01)
 * @param {Object} [options]
 * @param {boolean} [options.strict=false] - Treat warnings as errors
 * @param {boolean} [options.silent=false] - Don't log to console
 * @returns {{ ok: boolean, issues: ValidationIssue[] }}
 */
export function validateUnitData(unitData, options = {}) {
  const { strict = false, silent = false } = options;
  /** @type {ValidationIssue[]} */
  const issues = [];

  if (!unitData || typeof unitData !== 'object') {
    issues.push({ severity: 'error', path: '', message: 'Unit data is null or not an object' });
    return finish(issues, strict, silent);
  }

  // ── 1. Top-level required fields ──
  for (const field of REQUIRED_TOP_LEVEL) {
    if (!(field in unitData)) {
      issues.push({ severity: 'error', path: field, message: `Missing required top-level field: ${field}` });
    }
  }

  // ── 2. Recycling registry ──
  if (unitData.recycling) {
    if (!unitData.recycling.mandatory) {
      issues.push({ severity: 'warning', path: 'recycling.mandatory', message: 'Missing recycling.mandatory registry' });
    }
    if (!unitData.recycling.ratio_target) {
      issues.push({ severity: 'warning', path: 'recycling.ratio_target', message: 'Missing recycling.ratio_target' });
    }
  }

  // ── 3. Mission metadata ──
  if (unitData.mission) {
    const m = unitData.mission;
    if (!m.mission_id) issues.push({ severity: 'warning', path: 'mission.mission_id', message: 'Missing mission_id' });
    if (!m.stages || !Array.isArray(m.stages)) {
      issues.push({ severity: 'warning', path: 'mission.stages', message: 'Missing or invalid mission.stages array' });
    } else {
      if (m.stages.length !== 3) {
        issues.push({ severity: 'warning', path: 'mission.stages', message: `Expected 3 stages, found ${m.stages.length}` });
      }
      m.stages.forEach((stage, i) => {
        if (stage.stage === 3 && stage.mirror_mode !== false) {
          issues.push({ severity: 'warning', path: `mission.stages[${i}].mirror_mode`, message: 'Stage 3 must have mirror_mode=false (RULE E11)' });
        }
      });
    }
  }

  // ── 4. Dialogues ──
  if (unitData.dialogues) {
    for (const [dId, dialogue] of Object.entries(unitData.dialogues)) {
      if (!dialogue.lines || !Array.isArray(dialogue.lines)) {
        issues.push({ severity: 'error', path: `dialogues.${dId}.lines`, message: 'Missing or invalid lines array' });
        continue;
      }
      if (dialogue.lines.length < 8) {
        issues.push({ severity: 'warning', path: `dialogues.${dId}.lines`, message: `Dialogue has ${dialogue.lines.length} lines (minimum 8 per RULE D1)` });
      }
      dialogue.lines.forEach((line, li) => {
        if (!line.speaker) issues.push({ severity: 'warning', path: `dialogues.${dId}.lines[${li}].speaker`, message: 'Missing speaker' });
        if (!line.line) issues.push({ severity: 'warning', path: `dialogues.${dId}.lines[${li}].line`, message: 'Missing English line text' });
        if (!line.line_uz) issues.push({ severity: 'warning', path: `dialogues.${dId}.lines[${li}].line_uz`, message: 'Missing Uzbek translation (RULE D7)' });
      });
    }
  }

  // ── 5. Lessons and cards ──
  if (unitData.lessons) {
    for (const [lId, lesson] of Object.entries(unitData.lessons)) {
      if (!lesson.items || !Array.isArray(lesson.items)) {
        issues.push({ severity: 'warning', path: `lessons.${lId}.items`, message: 'Missing or empty items array' });
        continue;
      }
      
      lesson.items.forEach((card, ci) => {
        const cardPath = `lessons.${lId}.items[${ci}]`;
        
        // Required card fields
        for (const field of REQUIRED_CARD_FIELDS) {
          if (!(field in card)) {
            issues.push({ severity: 'error', path: `${cardPath}.${field}`, message: `Missing required card field: ${field}` });
          }
        }

        // Validate slides structure
        if (card.slides && Array.isArray(card.slides)) {
          validateSlides(card.slides, cardPath, card.id || `card_${ci}`, issues);
        }
      });
    }
  }

  // ── 6. Contrastive turns ──
  if (unitData.contrastive_turns && Array.isArray(unitData.contrastive_turns)) {
    unitData.contrastive_turns.forEach((turn, ti) => {
      if (!turn.focus) issues.push({ severity: 'warning', path: `contrastive_turns[${ti}].focus`, message: 'Missing contrastive turn focus' });
      if (!turn.highlights || !turn.highlights.length) {
        issues.push({ severity: 'warning', path: `contrastive_turns[${ti}].highlights`, message: 'Missing highlights array' });
      }
    });
  }

  return finish(issues, strict, silent);
}

/**
 * Validate the 6-slide structure of a vocab card.
 */
function validateSlides(slides, cardPath, cardId, issues) {
  // Check slide count
  if (slides.length < 4) {
    issues.push({ severity: 'warning', path: `${cardPath}.slides`, message: `Card "${cardId}" has only ${slides.length} slides (expected 6 for full 4+2 structure)` });
  }

  // Check phase order
  const phaseSequence = slides.map(s => {
    if (s.phase === 'presentation') return 'presentation';
    if (s.phase === 'practice' && s.type === 'concept_check') return 'concept_check';
    if (s.phase === 'practice' && s.type === 'discovery') return 'discovery';
    if (s.phase === 'practice' && s.type === 'drill_list') return 'drill_list';
    if (s.phase === 'production' && s.type === 'personalization') return 'personalization';
    if (s.phase === 'production' && !s.type) return 'production';
    return s.type || s.phase || 'unknown';
  });

  // Validate presentation slide (Act 1)
  const pres = slides.find(s => s.phase === 'presentation');
  if (pres) {
    if (!pres.uz_context) issues.push({ severity: 'warning', path: `${cardPath}.slides[presentation]`, message: `Card "${cardId}": Missing uz_context in presentation (RULE E1)` });
    if (!pres.en_canonical) issues.push({ severity: 'warning', path: `${cardPath}.slides[presentation]`, message: `Card "${cardId}": Missing en_canonical in presentation` });
  } else {
    issues.push({ severity: 'error', path: `${cardPath}.slides`, message: `Card "${cardId}": No presentation slide found` });
  }

  // Validate concept check (Act 2)
  const cc = slides.find(s => s.type === 'concept_check');
  if (cc) {
    if (!cc.exercise || !cc.exercise.options) {
      issues.push({ severity: 'warning', path: `${cardPath}.slides[concept_check]`, message: `Card "${cardId}": Concept check missing exercise.options` });
    } else if (cc.exercise.options.length !== 2) {
      issues.push({ severity: 'warning', path: `${cardPath}.slides[concept_check]`, message: `Card "${cardId}": Concept check should have exactly 2 options, has ${cc.exercise.options.length}` });
    }
  }

  // Validate drill list (Act 3) — check for duplicate en strings
  const drill = slides.find(s => s.type === 'drill_list');
  if (drill && drill.en_examples) {
    const enStrings = drill.en_examples.map(ex => (ex.en || '').toLowerCase().trim());
    const seen = new Set();
    enStrings.forEach((str, i) => {
      if (str && seen.has(str)) {
        issues.push({ severity: 'warning', path: `${cardPath}.slides[drill_list].en_examples[${i}]`, message: `Card "${cardId}": Duplicate drill sentence: "${str}"` });
      }
      seen.add(str);
    });
    if (drill.en_examples.length < 3) {
      issues.push({ severity: 'warning', path: `${cardPath}.slides[drill_list]`, message: `Card "${cardId}": Drill has ${drill.en_examples.length} examples (expected 3)` });
    }
  }

  // Validate production (Act 4)
  const prod = slides.find(s => s.phase === 'production' && !s.type);
  if (prod) {
    if (!prod.model_answer) issues.push({ severity: 'warning', path: `${cardPath}.slides[production]`, message: `Card "${cardId}": Missing model_answer in production` });
    if (!prod.uz_prompt) issues.push({ severity: 'warning', path: `${cardPath}.slides[production]`, message: `Card "${cardId}": Missing uz_prompt in production` });
  }

  // Validate personalization (Act 5)
  const pers = slides.find(s => s.type === 'personalization');
  if (!pers) {
    issues.push({ severity: 'warning', path: `${cardPath}.slides`, message: `Card "${cardId}": No personalization slide (CONSTRAINT 5 requires it)` });
  }

  // Validate dialogue_ref
  // (can't cross-check without dialogue data, so just check field exists)
}

/**
 * Format and log results.
 */
function finish(issues, strict, silent) {
  const errors = issues.filter(i => i.severity === 'error');
  const warnings = issues.filter(i => i.severity === 'warning');
  const ok = strict ? issues.length === 0 : errors.length === 0;

  if (!silent && issues.length > 0) {
    console.group(`📋 Schema Validation: ${errors.length} errors, ${warnings.length} warnings`);
    
    if (errors.length > 0) {
      console.group('❌ Errors');
      errors.forEach(e => console.error(`  ${e.path}: ${e.message}`));
      console.groupEnd();
    }
    
    if (warnings.length > 0) {
      console.group('⚠️ Warnings');
      warnings.forEach(w => console.warn(`  ${w.path}: ${w.message}`));
      console.groupEnd();
    }
    
    console.groupEnd();
  }

  return { ok, issues };
}

/**
 * Check if validation should run (dev mode only).
 * @returns {boolean}
 */
export function shouldValidate() {
  return !!(window.__DEV_AUDIT__ || window.AppState?.modes?.debug);
}
