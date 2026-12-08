/**
 * Array Utilities
 * ===============
 * Shared array helpers (shuffle, pick, etc.).
 *
 * @module src/utils/array
 */

// ============================
// FISHER-YATES SHUFFLE
// ============================

/**
 * Return a new array with elements in random order (Fisher-Yates).
 * Does NOT mutate the original array.
 *
 * @template T
 * @param {T[]} arr
 * @returns {T[]}
 */
export function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
