/**
 * Fuzzy Match & Contraction Utilities
 * ====================================
 * Shared text-matching helpers for production, done-tile, and other stages.
 *
 * @module src/utils/fuzzy
 */

import { fuzzyCompare } from '../core/helpers.js';

// ============================
// CONTRACTION MAP
// ============================

/**
 * English contraction → expansion lookup.
 * Covers both curly and straight apostrophes.
 */
export const CONTRACTION_MAP = {
    "i'm": "i am", "i\u2019m": "i am",
    "don't": "do not", "don\u2019t": "do not",
    "doesn't": "does not", "doesn\u2019t": "does not",
    "didn't": "did not", "didn\u2019t": "did not",
    "isn't": "is not", "isn\u2019t": "is not",
    "aren't": "are not", "aren\u2019t": "are not",
    "wasn't": "was not", "wasn\u2019t": "was not",
    "weren't": "were not", "weren\u2019t": "were not",
    "won't": "will not", "won\u2019t": "will not",
    "can't": "cannot", "can\u2019t": "cannot",
    "couldn't": "could not", "couldn\u2019t": "could not",
    "shouldn't": "should not", "shouldn\u2019t": "should not",
    "wouldn't": "would not", "wouldn\u2019t": "would not",
    "haven't": "have not", "haven\u2019t": "have not",
    "hasn't": "has not", "hasn\u2019t": "has not",
    "it's": "it is", "it\u2019s": "it is",
    "that's": "that is", "that\u2019s": "that is",
    "there's": "there is", "there\u2019s": "there is",
    "he's": "he is", "he\u2019s": "he is",
    "she's": "she is", "she\u2019s": "she is",
    "let's": "let us", "let\u2019s": "let us",
    "we're": "we are", "we\u2019re": "we are",
    "they're": "they are", "they\u2019re": "they are",
    "you're": "you are", "you\u2019re": "you are",
    "i've": "i have", "i\u2019ve": "i have",
    "we've": "we have", "we\u2019ve": "we have",
    "they've": "they have", "they\u2019ve": "they have",
    "you've": "you have", "you\u2019ve": "you have",
    "i'll": "i will", "i\u2019ll": "i will",
    "we'll": "we will", "we\u2019ll": "we will",
    "they'll": "they will", "they\u2019ll": "they will",
    "you'll": "you will", "you\u2019ll": "you will",
    "he'll": "he will", "he\u2019ll": "he will",
    "she'll": "she will", "she\u2019ll": "she will",
};

// ============================
// EXPAND CONTRACTIONS
// ============================

/**
 * Replace English contractions with their full forms.
 * @param {string} str
 * @returns {string}
 */
export function expandContractions(str) {
    let result = str;
    for (const [short, long] of Object.entries(CONTRACTION_MAP)) {
        result = result.replace(new RegExp(short.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), long);
    }
    return result;
}

// ============================
// FUZZY MATCH
// ============================

/**
 * Fuzzy text match with contraction expansion and Levenshtein tolerance.
 * Normalizes punctuation, expands contractions, then delegates to fuzzyCompare.
 *
 * @param {string} userAnswer - Student input
 * @param {string} correctAnswer - Expected answer
 * @param {number} [tolerance=0.85] - Similarity threshold (0–1)
 * @returns {boolean}
 */
export function fuzzyMatch(userAnswer, correctAnswer, tolerance = 0.85) {
    const normUser = expandContractions(
        (userAnswer || '').trim().toLowerCase().replace(/[.,!?]/g, '')
    );
    const normCorrect = expandContractions(
        (correctAnswer || '').trim().toLowerCase().replace(/[.,!?]/g, '')
    );
    if (normUser === normCorrect) return true;
    if (!normUser || !normCorrect) return false;
    return fuzzyCompare(normUser, normCorrect, tolerance);
}
