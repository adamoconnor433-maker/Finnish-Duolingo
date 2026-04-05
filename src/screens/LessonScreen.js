/**
 * LessonScreen — SISU
 *
 * Orchestrates the full lesson flow:
 *   1. Step through exercises (intro → listen → build → translate → match)
 *   2. Track XP and answer quality in real-time
 *   3. Navigate to LessonComplete on finish
 *
 * Exercise sub-components are rendered inline for performance.
 * Each exercise type has distinct UX to keep variety high and fatigue low.
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useApp } from '../store/AppContext';
import { getLesson } from '../data/scenarios';
import { phrases, getPhrasesByIds } from '../data/phrases';
import { colors, spacing, radius, typography, shadow } from '../theme';

const { width } = Dimensions.get('window');

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function LessonProgressBar({ current, total, onClose }) {
  const pct = total > 0 ? current / total : 0;
  return (
    <View style={pb.container}>
      <TouchableOpacity onPress={onClose} style={pb.closeBtn} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
        <Text style={pb.closeIcon}>✕</Text>
      </TouchableOpacity>
      <View style={pb.track}>
        <Animated.View style={[pb.fill, { width: `${pct * 100}%` }]} />
      </View>
      <Text style={pb.counter}>{current}/{total}</Text>
    </View>
  );
}

const pb = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
  },
  closeBtn: { padding: 4 },
  closeIcon: { fontSize: 16, color: colors.textTertiary },
  track: {
    flex: 1,
    height: 8,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
  },
  counter: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
    fontWeight: typography.weight.medium,
    minWidth: 28,
    textAlign: 'right',
  },
});

// ─── Exercise: Intro (phrase card) ────────────────────────────────────────────

function IntroExercise({ phrase, onContinue }) {
  const [revealed, setReveal] = useState(false);

  return (
    <View style={ex.container}>
      <Text style={ex.typeLabel}>NEW PHRASE</Text>

      {/* Finnish */}
      <View style={ex.phraseCard}>
        <Text style={ex.finnish}>{phrase.finnish}</Text>
        <Text style={ex.phonetic}>{phrase.phonetic}</Text>
        <Text style={ex.pronunciation}>{phrase.pronunciation}</Text>
      </View>

      {/* Word breakdown */}
      {phrase.wordBreakdown && phrase.wordBreakdown.length > 1 && (
        <View style={ex.breakdownWrap}>
          {phrase.wordBreakdown.map((w, i) => (
            <View key={i} style={ex.breakdownItem}>
              <Text style={ex.breakdownWord}>{w.word}</Text>
              <Text style={ex.breakdownMeaning}>{w.meaning}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Reveal translation */}
      {!revealed ? (
        <TouchableOpacity style={ex.revealBtn} onPress={() => setReveal(true)}>
          <Text style={ex.revealBtnText}>Reveal meaning</Text>
        </TouchableOpacity>
      ) : (
        <View style={ex.revealedBlock}>
          <Text style={ex.translationLabel}>Meaning</Text>
          <Text style={ex.translation}>{phrase.english}</Text>
          {phrase.notes && (
            <Text style={ex.notes}>💡 {phrase.notes}</Text>
          )}
        </View>
      )}

      {revealed && (
        <TouchableOpacity style={ex.continueBtn} onPress={onContinue}>
          <Text style={ex.continueBtnText}>Got it →</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── Exercise: Listen & Select ────────────────────────────────────────────────

function ListenSelectExercise({ phrase, distractorIds, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const startTime = useRef(Date.now());

  // Build options: correct answer + 3 distractors, shuffled
  const options = React.useMemo(() => {
    const correctOpt = { id: phrase.id, text: phrase.english, isCorrect: true };
    const distractorOpts = distractorIds
      .map((id) => phrases[id])
      .filter(Boolean)
      .slice(0, 3)
      .map((p) => ({ id: p.id, text: p.english, isCorrect: false }));

    const all = [correctOpt, ...distractorOpts];
    // Fisher-Yates shuffle
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all;
  }, [phrase.id]);

  const handleSelect = (opt) => {
    if (confirmed) return;
    setSelected(opt.id);
    setConfirmed(true);
    const responseMs = Date.now() - startTime.current;
    const quality = opt.isCorrect ? 4 : 1;
    setTimeout(() => onAnswer(quality, responseMs, opt.isCorrect), 900);
  };

  const isCorrect = selected && options.find((o) => o.id === selected)?.isCorrect;

  return (
    <View style={ex.container}>
      <Text style={ex.typeLabel}>LISTEN & SELECT</Text>
      <Text style={ex.questionPrompt}>What does this mean?</Text>

      {/* "Audio" card */}
      <View style={ex.audioCard}>
        <Text style={ex.audioIcon}>🔊</Text>
        <Text style={ex.audioFinnish}>{phrase.finnish}</Text>
        <Text style={ex.audioPhonetic}>{phrase.phonetic}</Text>
      </View>

      {/* Options */}
      <View style={ex.optionsGrid}>
        {options.map((opt) => {
          const isSelected = selected === opt.id;
          const showCorrect = confirmed && opt.isCorrect;
          const showWrong = confirmed && isSelected && !opt.isCorrect;

          return (
            <TouchableOpacity
              key={opt.id}
              style={[
                ex.option,
                isSelected && ex.optionSelected,
                showCorrect && ex.optionCorrect,
                showWrong && ex.optionWrong,
              ]}
              onPress={() => handleSelect(opt)}
              activeOpacity={0.75}
            >
              <Text style={[
                ex.optionText,
                showCorrect && ex.optionTextCorrect,
                showWrong && ex.optionTextWrong,
              ]}>
                {opt.text}
              </Text>
              {showCorrect && <Text style={ex.optionCheckmark}>✓</Text>}
              {showWrong && <Text style={ex.optionX}>✗</Text>}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Feedback */}
      {confirmed && (
        <View style={[ex.feedback, isCorrect ? ex.feedbackCorrect : ex.feedbackWrong]}>
          <Text style={[ex.feedbackText, isCorrect ? ex.feedbackTextCorrect : ex.feedbackTextWrong]}>
            {isCorrect ? '✓ Correct!' : `✗ "${phrase.english}"`}
          </Text>
        </View>
      )}
    </View>
  );
}

// ─── Exercise: Build Sentence ──────────────────────────────────────────────────

function BuildSentenceExercise({ phrase, shuffledWords, correctOrder, onAnswer }) {
  const [placed, setPlaced] = useState([]);
  const [bank, setBank] = useState([...shuffledWords]);
  const [confirmed, setConfirmed] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const startTime = useRef(Date.now());

  const addWord = (word, index) => {
    if (confirmed) return;
    setPlaced((p) => [...p, word]);
    setBank((b) => b.filter((_, i) => i !== index));
  };

  const removeWord = (word, index) => {
    if (confirmed) return;
    setBank((b) => [...b, word]);
    setPlaced((p) => p.filter((_, i) => i !== index));
  };

  const checkAnswer = () => {
    const correct = JSON.stringify(placed) === JSON.stringify(correctOrder);
    setIsCorrect(correct);
    setConfirmed(true);
    const responseMs = Date.now() - startTime.current;
    const quality = correct ? 4 : 2;
    setTimeout(() => onAnswer(quality, responseMs, correct), 1000);
  };

  return (
    <View style={ex.container}>
      <Text style={ex.typeLabel}>BUILD THE SENTENCE</Text>
      <Text style={ex.questionPrompt}>{phrase.english}</Text>

      {/* Answer slots */}
      <View style={[ex.slotsArea, confirmed && (isCorrect ? ex.slotsCorrect : ex.slotsWrong)]}>
        {placed.length === 0
          ? <Text style={ex.slotsPlaceholder}>Tap words below to build the sentence</Text>
          : placed.map((w, i) => (
              <TouchableOpacity key={i} style={ex.placedWord} onPress={() => removeWord(w, i)}>
                <Text style={ex.placedWordText}>{w}</Text>
              </TouchableOpacity>
            ))
        }
      </View>

      {/* Word bank */}
      <View style={ex.wordBank}>
        {bank.map((w, i) => (
          <TouchableOpacity key={i} style={ex.bankWord} onPress={() => addWord(w, i)}>
            <Text style={ex.bankWordText}>{w}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Check button */}
      {!confirmed && placed.length > 0 && (
        <TouchableOpacity style={ex.continueBtn} onPress={checkAnswer}>
          <Text style={ex.continueBtnText}>Check →</Text>
        </TouchableOpacity>
      )}

      {confirmed && (
        <View style={[ex.feedback, isCorrect ? ex.feedbackCorrect : ex.feedbackWrong]}>
          <Text style={[ex.feedbackText, isCorrect ? ex.feedbackTextCorrect : ex.feedbackTextWrong]}>
            {isCorrect ? '✓ Perfect!' : `✗ Correct: "${correctOrder.join(' ')}"`}
          </Text>
        </View>
      )}
    </View>
  );
}

// ─── Exercise: Match Pairs ─────────────────────────────────────────────────────

function MatchPairsExercise({ phraseIds, onAnswer }) {
  const exercisePhrases = phraseIds.map((id) => phrases[id]).filter(Boolean);

  const [matched, setMatched] = useState([]);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [wrongPair, setWrongPair] = useState(null);
  const startTime = useRef(Date.now());

  const leftItems = exercisePhrases.map((p) => ({ id: p.id, text: p.finnish }));
  const rightItems = React.useMemo(() => {
    const arr = exercisePhrases.map((p) => ({ id: p.id, text: p.english }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);

  useEffect(() => {
    if (selectedLeft && selectedRight) {
      if (selectedLeft === selectedRight) {
        setMatched((m) => [...m, selectedLeft]);
        setSelectedLeft(null);
        setSelectedRight(null);

        if (matched.length + 1 === exercisePhrases.length) {
          const responseMs = Date.now() - startTime.current;
          setTimeout(() => onAnswer(4, responseMs, true), 600);
        }
      } else {
        setWrongPair({ left: selectedLeft, right: selectedRight });
        setTimeout(() => {
          setSelectedLeft(null);
          setSelectedRight(null);
          setWrongPair(null);
        }, 700);
      }
    }
  }, [selectedLeft, selectedRight]);

  const isMatched = (id) => matched.includes(id);

  return (
    <View style={ex.container}>
      <Text style={ex.typeLabel}>MATCH THE PAIRS</Text>
      <Text style={ex.questionPrompt}>Tap a Finnish word, then its meaning</Text>

      <View style={ex.matchGrid}>
        <View style={ex.matchCol}>
          {leftItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                ex.matchItem,
                selectedLeft === item.id && ex.matchItemSelected,
                isMatched(item.id) && ex.matchItemMatched,
                wrongPair?.left === item.id && ex.matchItemWrong,
              ]}
              onPress={() => !isMatched(item.id) && setSelectedLeft(item.id)}
              activeOpacity={0.8}
            >
              <Text style={[ex.matchItemText, isMatched(item.id) && ex.matchItemTextMatched]}>
                {item.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={ex.matchCol}>
          {rightItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                ex.matchItem,
                selectedRight === item.id && ex.matchItemSelected,
                isMatched(item.id) && ex.matchItemMatched,
                wrongPair?.right === item.id && ex.matchItemWrong,
              ]}
              onPress={() => !isMatched(item.id) && setSelectedRight(item.id)}
              activeOpacity={0.8}
            >
              <Text style={[ex.matchItemText, isMatched(item.id) && ex.matchItemTextMatched]}>
                {item.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Text style={ex.matchProgress}>
        {matched.length} / {exercisePhrases.length} matched
      </Text>
    </View>
  );
}

// ─── Exercise: Translate Type ──────────────────────────────────────────────────

function TranslateExercise({ phrase, onAnswer }) {
  const [revealed, setReveal] = useState(false);
  const startTime = useRef(Date.now());

  const handleKnew = () => {
    const responseMs = Date.now() - startTime.current;
    onAnswer(4, responseMs, true);
  };

  const handleDidntKnow = () => {
    const responseMs = Date.now() - startTime.current;
    onAnswer(2, responseMs, false);
  };

  return (
    <View style={ex.container}>
      <Text style={ex.typeLabel}>TRANSLATE</Text>
      <Text style={ex.questionPrompt}>What does this mean?</Text>

      <View style={ex.phraseCard}>
        <Text style={ex.finnish}>{phrase.finnish}</Text>
        <Text style={ex.phonetic}>{phrase.phonetic}</Text>
      </View>

      {!revealed ? (
        <TouchableOpacity style={ex.revealBtn} onPress={() => setReveal(true)}>
          <Text style={ex.revealBtnText}>Show answer</Text>
        </TouchableOpacity>
      ) : (
        <>
          <View style={ex.revealedBlock}>
            <Text style={ex.translation}>{phrase.english}</Text>
          </View>
          <Text style={ex.selfAssessPrompt}>Did you know it?</Text>
          <View style={ex.selfAssessRow}>
            <TouchableOpacity style={[ex.assessBtn, ex.assessBtnNo]} onPress={handleDidntKnow}>
              <Text style={ex.assessBtnNoText}>Not yet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[ex.assessBtn, ex.assessBtnYes]} onPress={handleKnew}>
              <Text style={ex.assessBtnYesText}>I knew it</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

// ─── Shared exercise styles ────────────────────────────────────────────────────

const ex = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.base,
    gap: spacing.base,
  },
  typeLabel: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  questionPrompt: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.text,
    letterSpacing: -0.3,
  },

  // Phrase card (intro / translate)
  phraseCard: {
    backgroundColor: colors.primaryPale,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    gap: spacing.xs,
    ...shadow.sm,
  },
  finnish: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  phonetic: {
    fontSize: typography.size.base,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  pronunciation: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    letterSpacing: 0.3,
    marginTop: spacing.xs,
  },

  // Breakdown
  breakdownWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  breakdownItem: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  breakdownWord: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    color: colors.text,
  },
  breakdownMeaning: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
  },

  // Reveal
  revealBtn: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    ...shadow.sm,
  },
  revealBtnText: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semibold,
    color: colors.textSecondary,
  },
  revealedBlock: {
    backgroundColor: colors.successLight,
    borderRadius: radius.lg,
    padding: spacing.base,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.successBorder,
    gap: spacing.xs,
  },
  translationLabel: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.success,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  translation: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.text,
    textAlign: 'center',
  },
  notes: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: typography.size.sm * 1.5,
    marginTop: spacing.xs,
  },

  // Continue button
  continueBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.base,
    alignItems: 'center',
    marginTop: 'auto',
    ...shadow.lg,
  },
  continueBtnText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textInverse,
    letterSpacing: 0.3,
  },

  // Audio card (listen select)
  audioCard: {
    backgroundColor: colors.primaryPale,
    borderRadius: radius.xl,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    gap: spacing.sm,
  },
  audioIcon: { fontSize: 36 },
  audioFinnish: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    textAlign: 'center',
  },
  audioPhonetic: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },

  // Options
  optionsGrid: {
    gap: spacing.sm,
  },
  option: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    borderWidth: 2,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...shadow.sm,
  },
  optionSelected: { borderColor: colors.primary, backgroundColor: colors.primaryPale },
  optionCorrect: { borderColor: colors.success, backgroundColor: colors.correctBg },
  optionWrong: { borderColor: colors.error, backgroundColor: colors.incorrectBg },
  optionText: {
    fontSize: typography.size.base,
    color: colors.text,
    fontWeight: typography.weight.medium,
    flex: 1,
  },
  optionTextCorrect: { color: colors.success, fontWeight: typography.weight.bold },
  optionTextWrong: { color: colors.error, fontWeight: typography.weight.bold },
  optionCheckmark: { fontSize: 18, color: colors.success },
  optionX: { fontSize: 18, color: colors.error },

  // Feedback banner
  feedback: {
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
  },
  feedbackCorrect: { backgroundColor: colors.correctBg },
  feedbackWrong: { backgroundColor: colors.incorrectBg },
  feedbackText: { fontSize: typography.size.base, fontWeight: typography.weight.bold },
  feedbackTextCorrect: { color: colors.correct },
  feedbackTextWrong: { color: colors.incorrect },

  // Sentence builder
  slotsArea: {
    minHeight: 64,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  slotsCorrect: { borderColor: colors.success, backgroundColor: colors.correctBg },
  slotsWrong: { borderColor: colors.error, backgroundColor: colors.incorrectBg },
  slotsPlaceholder: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  placedWord: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  placedWordText: {
    fontSize: typography.size.base,
    color: colors.textInverse,
    fontWeight: typography.weight.semibold,
  },
  wordBank: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  bankWord: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    ...shadow.sm,
  },
  bankWordText: {
    fontSize: typography.size.base,
    color: colors.text,
    fontWeight: typography.weight.medium,
  },

  // Match pairs
  matchGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    flex: 1,
  },
  matchCol: {
    flex: 1,
    gap: spacing.sm,
  },
  matchItem: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    ...shadow.sm,
  },
  matchItemSelected: { borderColor: colors.primary, backgroundColor: colors.primaryPale },
  matchItemMatched: { borderColor: colors.success, backgroundColor: colors.correctBg },
  matchItemWrong: { borderColor: colors.error, backgroundColor: colors.incorrectBg },
  matchItemText: {
    fontSize: typography.size.sm,
    color: colors.text,
    fontWeight: typography.weight.medium,
    textAlign: 'center',
  },
  matchItemTextMatched: { color: colors.success, fontWeight: typography.weight.bold },
  matchProgress: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    textAlign: 'center',
    fontWeight: typography.weight.medium,
  },

  // Self-assess (translate)
  selfAssessPrompt: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    textAlign: 'center',
    fontWeight: typography.weight.medium,
  },
  selfAssessRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  assessBtn: {
    flex: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.base,
    alignItems: 'center',
    borderWidth: 2,
    ...shadow.sm,
  },
  assessBtnNo: { borderColor: colors.error, backgroundColor: colors.errorLight },
  assessBtnYes: { borderColor: colors.success, backgroundColor: colors.successLight },
  assessBtnNoText: { fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.error },
  assessBtnYesText: { fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.success },
});

// ─── Main LessonScreen ────────────────────────────────────────────────────────

export default function LessonScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const { reviewPhrase, completeLesson, state } = useApp();

  const { lessonId } = route.params;
  const lesson = getLesson(lessonId);

  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  if (!lesson) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Lesson not found</Text>
      </View>
    );
  }

  const exercises = lesson.exercises;
  const currentExercise = exercises[exerciseIndex];
  const currentPhrase = currentExercise ? phrases[currentExercise.phraseId] : null;

  const fadeToNext = (callback) => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start(callback);
  };

  const handleContinue = () => {
    fadeToNext(() => {
      if (exerciseIndex + 1 >= exercises.length) {
        finishLesson();
      } else {
        setExerciseIndex((i) => i + 1);
      }
    });
  };

  const handleAnswer = (quality, responseMs, isCorrect) => {
    // Update SRS for this phrase
    if (currentExercise.phraseId) {
      reviewPhrase(currentExercise.phraseId, quality, responseMs);
    }
    const xp = isCorrect ? 5 : 2;
    setXpEarned((x) => x + xp);
    if (isCorrect) setCorrectCount((c) => c + 1);

    // Auto-advance after feedback
    setTimeout(handleContinue, 1100);
  };

  const finishLesson = () => {
    completeLesson(lesson.id, lesson.phraseIds, lesson.xp + xpEarned);
    navigation.replace('LessonComplete', {
      lessonId: lesson.id,
      xpEarned: lesson.xp + xpEarned,
      correctCount,
      totalExercises: exercises.filter((e) => e.type !== 'intro').length,
      phraseIds: lesson.phraseIds,
    });
  };

  const confirmClose = () => {
    Alert.alert(
      'Leave lesson?',
      'Your progress in this lesson will be lost.',
      [
        { text: 'Keep going', style: 'cancel' },
        { text: 'Leave', style: 'destructive', onPress: () => navigation.goBack() },
      ]
    );
  };

  return (
    <View style={[ls.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={ls.header}>
        <LessonProgressBar
          current={exerciseIndex}
          total={exercises.length}
          onClose={confirmClose}
        />
        <Text style={ls.lessonTitle}>{lesson.title}</Text>
      </View>

      {/* Exercise */}
      <Animated.View style={[ls.exerciseWrap, { opacity: fadeAnim }]}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          {currentPhrase && currentExercise.type === 'intro' && (
            <IntroExercise phrase={currentPhrase} onContinue={handleContinue} />
          )}

          {currentPhrase && currentExercise.type === 'listen_select' && (
            <ListenSelectExercise
              phrase={currentPhrase}
              distractorIds={currentExercise.distractors || []}
              onAnswer={handleAnswer}
            />
          )}

          {currentPhrase && currentExercise.type === 'build_sentence' && (
            <BuildSentenceExercise
              phrase={currentPhrase}
              shuffledWords={currentExercise.words || []}
              correctOrder={currentExercise.answer || []}
              onAnswer={handleAnswer}
            />
          )}

          {currentPhrase && currentExercise.type === 'translate_type' && (
            <TranslateExercise
              phrase={currentPhrase}
              onAnswer={handleAnswer}
            />
          )}

          {currentExercise?.type === 'match_pairs' && (
            <MatchPairsExercise
              phraseIds={currentExercise.phraseIds || lesson.phraseIds}
              onAnswer={handleAnswer}
            />
          )}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const ls = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    paddingBottom: spacing.xs,
  },
  lessonTitle: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    fontWeight: typography.weight.medium,
    textAlign: 'center',
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.xs,
  },
  exerciseWrap: {
    flex: 1,
  },
});
