/**
 * @vitest-environment jsdom
 */
import { describe, it, expect } from 'vitest';
import { AppState, getNavigation } from '../state/app-state.js';
import { STATES } from '../utils/constants.js';

describe('AppState Initialization', () => {
    it('initializes without ReferenceError', () => {
        expect(AppState).toBeDefined();
        expect(getNavigation().tile).toBe(STATES.INTRO); // Should match 'intro' string
    });
});
