/**
 * SM-2+ Spaced Repetition Algorithm
 *
 * Based on the original SuperMemo SM-2 algorithm with improvements:
 * - Response-time weighting (fast recall = higher quality)
 * - Minimum interval floor per repetition level
 * - Stability decay tracking for long-absent items
 *
 * Quality scale (0–5):
 *   5 — Perfect, immediate response
 *   4 — Correct, minor hesitation
 *   3 — Correct, significant effort
 *   2 — Incorrect, answer felt familiar
 *   1 — Incorrect, barely recognised
 *   0 — Total blackout
 */

const DEFAULT_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;
const MAX_EASE_FACTOR = 3.5;

// Minimum intervals (days) per repetition index
const MIN_INTERVALS = [1, 1, 3, 7, 14, 30];

/**
 * Create a fresh ReviewItem for a new phrase.
 */
export function createReviewItem(phraseId) {
  return {
    phraseId,
    easeFactor: DEFAULT_EASE_FACTOR,
    interval: 0,       // days until next review
    repetitions: 0,    // successful reviews in a row
    nextReview: Date.now(),
    lastReview: null,
    history: [],       // { quality, responseMs, reviewedAt }[]
    stability: 1.0,    // memory stability multiplier
  };
}

/**
 * Process a review answer and return updated ReviewItem.
 *
 * @param {Object} item        — current ReviewItem
 * @param {number} quality     — 0–5 answer quality
 * @param {number} responseMs  — how long the user took to answer (ms)
 * @returns {Object}           — updated ReviewItem
 */
export function processReview(item, quality, responseMs = 3000) {
  const qualityAdjusted = adjustQualityBySpeed(quality, responseMs);
  let { easeFactor, interval, repetitions, stability } = item;

  const passed = qualityAdjusted >= 3;

  if (!passed) {
    // Failed: reset repetition counter, short interval
    repetitions = 0;
    interval = 1;
    stability = Math.max(0.5, stability * 0.7);
  } else {
    // Passed: calculate next interval
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor * stability);
    }

    // Apply minimum interval floor
    const floor = MIN_INTERVALS[Math.min(repetitions, MIN_INTERVALS.length - 1)];
    interval = Math.max(floor, interval);

    repetitions += 1;
    stability = Math.min(2.0, stability * 1.05); // gradual stability growth
  }

  // Update ease factor (SM-2 formula)
  easeFactor =
    easeFactor + (0.1 - (5 - qualityAdjusted) * (0.08 + (5 - qualityAdjusted) * 0.02));
  easeFactor = Math.min(MAX_EASE_FACTOR, Math.max(MIN_EASE_FACTOR, easeFactor));

  const nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;

  return {
    ...item,
    easeFactor,
    interval,
    repetitions,
    stability,
    nextReview,
    lastReview: Date.now(),
    history: [
      ...item.history,
      { quality: qualityAdjusted, responseMs, reviewedAt: Date.now() },
    ],
  };
}

/**
 * Adjust quality score based on response time.
 * Fast correct answers are rewarded; slow ones are slightly penalised.
 */
function adjustQualityBySpeed(quality, responseMs) {
  if (quality < 3) return quality; // don't adjust failures

  // Thresholds (ms): fast < 2000, slow > 8000
  if (responseMs < 2000) return Math.min(5, quality + 0.5);
  if (responseMs > 8000) return Math.max(3, quality - 0.5);
  return quality;
}

/**
 * Get all items due for review now (or overdue).
 */
export function getDueItems(reviewItems) {
  const now = Date.now();
  return Object.values(reviewItems)
    .filter((item) => item.nextReview <= now)
    .sort((a, b) => a.nextReview - b.nextReview);
}

/**
 * Get items due in the next N days (for preview / planning).
 */
export function getUpcomingItems(reviewItems, days = 7) {
  const cutoff = Date.now() + days * 24 * 60 * 60 * 1000;
  return Object.values(reviewItems)
    .filter((item) => item.nextReview <= cutoff)
    .sort((a, b) => a.nextReview - b.nextReview);
}

/**
 * Compute overall retention score (0–100) from recent history.
 */
export function computeRetentionScore(reviewItems) {
  const allHistory = Object.values(reviewItems).flatMap((i) => i.history);
  if (allHistory.length === 0) return 0;

  // Weight recent entries more
  const recent = allHistory.slice(-50);
  const passed = recent.filter((h) => h.quality >= 3).length;
  return Math.round((passed / recent.length) * 100);
}

/**
 * Compute mastery level for a single phrase (0–4).
 *   0 = new/unseen
 *   1 = learning
 *   2 = familiar
 *   3 = strong
 *   4 = mastered
 */
export function getMasteryLevel(item) {
  if (!item || item.repetitions === 0) return 0;
  if (item.repetitions <= 1) return 1;
  if (item.repetitions <= 3) return 2;
  if (item.interval < 21) return 3;
  return 4;
}

export const MASTERY_LABELS = ['New', 'Learning', 'Familiar', 'Strong', 'Mastered'];
export const MASTERY_COLORS = ['#8A95A3', '#E67E22', '#F39C12', '#3498DB', '#27AE60'];
