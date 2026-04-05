/**
 * AppContext — Global State Management for SISU
 *
 * Manages:
 *  - User profile
 *  - Lesson completion
 *  - Spaced repetition review items
 *  - XP and confidence milestones
 *
 * Uses React Context + useReducer for predictable state updates.
 * AsyncStorage for persistence across sessions.
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createReviewItem, processReview, getDueItems } from '../algorithms/sm2';
import { allLessons, computeUnlockedScenarios } from '../data/scenarios';

// ─── Initial State ─────────────────────────────────────────────────────────────

const INITIAL_STATE = {
  // Onboarding
  hasOnboarded: false,
  userName: '',

  // Progress
  completedLessonIds: [],
  xp: 0,
  totalPhrasesSeen: 0,

  // SRS review items: { [phraseId]: ReviewItem }
  reviewItems: {},

  // Confidence milestones (phrases the user has mastered)
  masteredPhraseIds: [],

  // Daily stats
  lastActiveDate: null,
  todayXp: 0,
  currentStreak: 0, // kept internally but de-emphasised in UI

  // Scenario unlock state (derived, re-computed on load)
  unlockedScenarios: [],
};

// ─── Action Types ─────────────────────────────────────────────────────────────

export const ACTIONS = {
  LOAD_STATE: 'LOAD_STATE',
  COMPLETE_ONBOARDING: 'COMPLETE_ONBOARDING',
  COMPLETE_LESSON: 'COMPLETE_LESSON',
  REVIEW_PHRASE: 'REVIEW_PHRASE',
  ADD_XP: 'ADD_XP',
  RESET_PROGRESS: 'RESET_PROGRESS',
};

// ─── Reducer ─────────────────────────────────────────────────────────────────

function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.LOAD_STATE: {
      return { ...state, ...action.payload };
    }

    case ACTIONS.COMPLETE_ONBOARDING: {
      return {
        ...state,
        hasOnboarded: true,
        userName: action.payload.name || '',
      };
    }

    case ACTIONS.COMPLETE_LESSON: {
      const { lessonId, phraseIds, xpEarned } = action.payload;

      // Don't double-count
      if (state.completedLessonIds.includes(lessonId)) return state;

      // Initialise review items for each phrase seen
      const newReviewItems = { ...state.reviewItems };
      let newPhrasesSeen = state.totalPhrasesSeen;

      phraseIds.forEach((id) => {
        if (!newReviewItems[id]) {
          newReviewItems[id] = createReviewItem(id);
          newPhrasesSeen += 1;
        }
      });

      const newCompleted = [...state.completedLessonIds, lessonId];
      const newXp = state.xp + xpEarned;
      const today = new Date().toDateString();
      const todayXp = state.lastActiveDate === today ? state.todayXp + xpEarned : xpEarned;
      const streak = updateStreak(state.lastActiveDate, state.currentStreak);

      return {
        ...state,
        completedLessonIds: newCompleted,
        reviewItems: newReviewItems,
        xp: newXp,
        todayXp,
        totalPhrasesSeen: newPhrasesSeen,
        lastActiveDate: today,
        currentStreak: streak,
        unlockedScenarios: computeUnlockedScenarios(newCompleted),
      };
    }

    case ACTIONS.REVIEW_PHRASE: {
      const { phraseId, quality, responseMs } = action.payload;
      const existing = state.reviewItems[phraseId] || createReviewItem(phraseId);
      const updated = processReview(existing, quality, responseMs);

      // Mark as mastered if repetitions >= 4 and interval >= 14 days
      const isMastered = updated.repetitions >= 4 && updated.interval >= 14;
      const masteredIds = isMastered && !state.masteredPhraseIds.includes(phraseId)
        ? [...state.masteredPhraseIds, phraseId]
        : state.masteredPhraseIds;

      return {
        ...state,
        reviewItems: { ...state.reviewItems, [phraseId]: updated },
        masteredPhraseIds: masteredIds,
      };
    }

    case ACTIONS.ADD_XP: {
      const today = new Date().toDateString();
      const todayXp = state.lastActiveDate === today
        ? state.todayXp + action.payload.amount
        : action.payload.amount;
      return {
        ...state,
        xp: state.xp + action.payload.amount,
        todayXp,
        lastActiveDate: today,
      };
    }

    case ACTIONS.RESET_PROGRESS: {
      return { ...INITIAL_STATE };
    }

    default:
      return state;
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function updateStreak(lastActiveDate, currentStreak) {
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  if (lastActiveDate === today) return currentStreak;
  if (lastActiveDate === yesterday) return currentStreak + 1;
  return 1; // broken streak, restart
}

// ─── Context ─────────────────────────────────────────────────────────────────

const AppContext = createContext(null);
const STORAGE_KEY = '@sisu_state_v1';

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, {
    ...INITIAL_STATE,
    unlockedScenarios: computeUnlockedScenarios([]),
  });

  // Load persisted state on mount
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const saved = JSON.parse(raw);
          // Re-compute unlocked scenarios from saved completions
          saved.unlockedScenarios = computeUnlockedScenarios(
            saved.completedLessonIds || []
          );
          dispatch({ type: ACTIONS.LOAD_STATE, payload: saved });
        }
      })
      .catch(() => {
        // Fresh start — ignore storage errors silently
      });
  }, []);

  // Persist state on every change
  useEffect(() => {
    const { unlockedScenarios, ...persisted } = state; // don't persist derived field
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(persisted)).catch(() => {});
  }, [state]);

  // ── Convenience selectors ──────────────────────────────────────────────────

  const dueReviewCount = getDueItems(state.reviewItems).length;

  const canAccessLesson = (lesson) => {
    if (!lesson) return false;
    const scenario = state.unlockedScenarios.find((s) => s.id === lesson.scenarioId);
    if (!scenario?.unlocked) return false;
    // All previous lessons in scenario must be complete
    const scenarioLessons = allLessons.filter((l) => l.scenarioId === lesson.scenarioId);
    const lessonIndex = scenarioLessons.findIndex((l) => l.id === lesson.id);
    if (lessonIndex === 0) return true;
    return state.completedLessonIds.includes(scenarioLessons[lessonIndex - 1].id);
  };

  const getLessonStatus = (lessonId) => {
    if (state.completedLessonIds.includes(lessonId)) return 'completed';
    return 'available'; // simplified; canAccessLesson determines actual access
  };

  // ── Actions ────────────────────────────────────────────────────────────────

  const completeOnboarding = (name) => {
    dispatch({ type: ACTIONS.COMPLETE_ONBOARDING, payload: { name } });
  };

  const completeLesson = (lessonId, phraseIds, xpEarned) => {
    dispatch({ type: ACTIONS.COMPLETE_LESSON, payload: { lessonId, phraseIds, xpEarned } });
  };

  const reviewPhrase = (phraseId, quality, responseMs) => {
    dispatch({ type: ACTIONS.REVIEW_PHRASE, payload: { phraseId, quality, responseMs } });
  };

  const addXp = (amount) => {
    dispatch({ type: ACTIONS.ADD_XP, payload: { amount } });
  };

  const resetProgress = () => {
    dispatch({ type: ACTIONS.RESET_PROGRESS });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        // Selectors
        dueReviewCount,
        canAccessLesson,
        getLessonStatus,
        // Actions
        completeOnboarding,
        completeLesson,
        reviewPhrase,
        addXp,
        resetProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
