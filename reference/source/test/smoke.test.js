/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { detectAvailableUnits } from '../core/curriculum-loader.js';

describe('Curriculum Loader Smoke Test', () => {
    beforeEach(() => {
        // Reset window Mocks
        vi.stubGlobal('location', { search: '' });
        window.VOCAB_CARDS_U01 = undefined;
        window.VOCAB_CARDS_U02 = undefined;
        window.UI_CONFIG = { SUPPORTED_UNITS: ['U01', 'U02'] };

        // Mock fetch
        global.fetch = vi.fn((url) => {
            // Mock 404 for all files by default
            return Promise.resolve({
                ok: false,
                headers: { get: () => null }
            });
        });
    });

    it('detects unit U01 when window.VOCAB_CARDS_U01 is present', async () => {
        // Simulate loaded U01
        window.VOCAB_CARDS_U01 = { id: 'U01' };

        const units = await detectAvailableUnits(true);
        expect(units).toContain('U01');
    });

    it('detects unit from fetch if window var is missing', async () => {
        // Simulate U02 being fetched successfully
        global.fetch = vi.fn((url) => {
            if (url.includes('unit_02_lessonpack.json')) {
                return Promise.resolve({
                    ok: true,
                    headers: { get: () => 'application/json' },
                    json: () => Promise.resolve({})
                });
            }
            return Promise.resolve({ ok: false, headers: { get: () => null } });
        });

        const units = await detectAvailableUnits(true);
        expect(units).toContain('U02');
    });

    it('ignores HTML responses (SPA fallback) during fetch', async () => {
        // Simulate SPA fallback (200 OK but text/html)
        global.fetch = vi.fn(() => Promise.resolve({
            ok: true,
            headers: { get: () => 'text/html; charset=utf-8' }
        }));

        const units = await detectAvailableUnits(true);
        expect(units).not.toContain('U02');
    });
});
