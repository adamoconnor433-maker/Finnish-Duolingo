/**
 * ReviewScreen — SISU
 *
 * SRS-driven review session:
 *   - Show due items (SM-2 scheduled)
 *   - Alternate between exercise types to prevent fatigue
 *   - Self-assessment for recall quality (1–5)
 *   - Session summary on completion
 *
 * UX: Calm, focused. No timer pressure. Clear progress.
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { useApp } from '../store/AppContext';
import { getDueItems, getMasteryLevel, MASTERY_LABELS, MASTERY_COLORS } from '../algorithms/sm2';
import { phrases } from '../data/phrases';
import { colors, spacing, radius, typography, shadow } from '../theme';

const MAX_SESSION_SIZE = 20; // cap per session to prevent overwhelm

// ─── Review Card ──────────────────────────────────────────────────────────────

function ReviewCard({ phraseId, onRate }) {
  const phrase = phrases[phraseId];
  const [revealed, setReveal] = useState(false);
  const startTime = useRef(Date.now());
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setReveal(false);
    startTime.current = Date.now();
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  }, [phraseId]);

  if (!phrase) return null;

  const handleReveal = () => {
    setReveal(true);
  };

  const handleRate = (quality) => {
    const responseMs = Date.now() - startTime.current;
    onRate(quality, responseMs);
  };

  return (
    <Animated.View style={[rc.card, { opacity: fadeAnim }]}>
      {/* Finnish word */}
      <View style={rc.questionArea}>
        <Text style={rc.category}>{phrase.category.toUpperCase()}</Text>
        <Text style={rc.finnish}>{phrase.finnish}</Text>
        <Text style={rc.phonetic}>{phrase.phonetic}</Text>
        <Text style={rc.pronunciation}>{phrase.pronunciation}</Text>
      </View>

      <View style={rc.divider} />

      {!revealed ? (
        <TouchableOpacity style={rc.revealBtn} onPress={handleReveal} activeOpacity={0.8}>
          <Text style={rc.revealBtnText}>Show answer</Text>
        </TouchableOpacity>
      ) : (
        <View style={rc.answerArea}>
          {/* Answer */}
          <Text style={rc.english}>{phrase.english}</Text>

          {/* Word breakdown */}
          {phrase.wordBreakdown && phrase.wordBreakdown.length > 1 && (
            <View style={rc.breakdownRow}>
              {phrase.wordBreakdown.map((w, i) => (
                <View key={i} style={rc.breakdownChip}>
                  <Text style={rc.breakdownWord}>{w.word}</Text>
                  <Text style={rc.breakdownMeaning}>{w.meaning}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Self-assessment prompt */}
          <Text style={rc.ratePrompt}>How well did you know it?</Text>

          <View style={rc.rateRow}>
            <TouchableOpacity style={[rc.rateBtn, rc.rateBtnAgain]} onPress={() => handleRate(1)}>
              <Text style={rc.rateBtnLabel}>Again</Text>
              <Text style={rc.rateBtnSub}>Forgot</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[rc.rateBtn, rc.rateBtnHard]} onPress={() => handleRate(2)}>
              <Text style={rc.rateBtnLabel}>Hard</Text>
              <Text style={rc.rateBtnSub}>Difficult</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[rc.rateBtn, rc.rateBtnGood]} onPress={() => handleRate(4)}>
              <Text style={rc.rateBtnLabel}>Good</Text>
              <Text style={rc.rateBtnSub}>Recalled it</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[rc.rateBtn, rc.rateBtnEasy]} onPress={() => handleRate(5)}>
              <Text style={rc.rateBtnLabel}>Easy</Text>
              <Text style={rc.rateBtnSub}>Instant</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Animated.View>
  );
}

const rc = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadow.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  questionArea: {
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 180,
    justifyContent: 'center',
  },
  category: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: 1.2,
    opacity: 0.6,
  },
  finnish: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.text,
    letterSpacing: -0.8,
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
    letterSpacing: 0.5,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  revealBtn: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  revealBtnText: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semibold,
    color: colors.primary,
    letterSpacing: 0.2,
  },
  answerArea: {
    padding: spacing.base,
    gap: spacing.base,
  },
  english: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.text,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  breakdownRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  breakdownChip: {
    backgroundColor: colors.surfaceSubtle,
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
  ratePrompt: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    textAlign: 'center',
    fontWeight: typography.weight.medium,
  },
  rateRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  rateBtn: {
    flex: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderWidth: 2,
    gap: 1,
  },
  rateBtnAgain: { borderColor: colors.error, backgroundColor: colors.errorLight },
  rateBtnHard: { borderColor: colors.warning, backgroundColor: colors.warningLight },
  rateBtnGood: { borderColor: colors.primary, backgroundColor: colors.primaryPale },
  rateBtnEasy: { borderColor: colors.success, backgroundColor: colors.successLight },
  rateBtnLabel: { fontSize: typography.size.sm, fontWeight: typography.weight.bold, color: colors.text },
  rateBtnSub: { fontSize: typography.size.xs, color: colors.textTertiary },
});

// ─── Session Complete ─────────────────────────────────────────────────────────

function SessionComplete({ reviewed, correct, onDone }) {
  const accuracy = reviewed > 0 ? Math.round((correct / reviewed) * 100) : 0;

  return (
    <View style={sc.container}>
      <Text style={sc.emoji}>✦</Text>
      <Text style={sc.title}>Session complete</Text>
      <Text style={sc.subtitle}>Your memory gets stronger every time you practice.</Text>

      <View style={sc.statsRow}>
        <View style={sc.stat}>
          <Text style={[sc.statValue, { color: colors.primary }]}>{reviewed}</Text>
          <Text style={sc.statLabel}>reviewed</Text>
        </View>
        <View style={sc.statDiv} />
        <View style={sc.stat}>
          <Text style={[sc.statValue, { color: colors.success }]}>{accuracy}%</Text>
          <Text style={sc.statLabel}>correct</Text>
        </View>
      </View>

      <TouchableOpacity style={sc.doneBtn} onPress={onDone}>
        <Text style={sc.doneBtnText}>Back to lessons →</Text>
      </TouchableOpacity>
    </View>
  );
}

const sc = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.lg },
  emoji: { fontSize: 52, color: colors.gold },
  title: { fontSize: typography.size.xxl, fontWeight: typography.weight.bold, color: colors.text, letterSpacing: -0.8, textAlign: 'center' },
  subtitle: { fontSize: typography.size.base, color: colors.textSecondary, textAlign: 'center', lineHeight: typography.size.base * 1.6 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    width: '100%',
    ...shadow.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontSize: typography.size.xxl, fontWeight: typography.weight.bold, letterSpacing: -0.8 },
  statLabel: { fontSize: typography.size.sm, color: colors.textTertiary, fontWeight: typography.weight.medium },
  statDiv: { width: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
  doneBtn: { backgroundColor: colors.primary, borderRadius: radius.lg, paddingVertical: spacing.base, paddingHorizontal: spacing.xxl, ...shadow.lg },
  doneBtnText: { fontSize: typography.size.md, fontWeight: typography.weight.bold, color: colors.textInverse },
});

// ─── Empty State ──────────────────────────────────────────────────────────────

function NoReviewsState({ onLearn }) {
  return (
    <View style={ns.container}>
      <Text style={ns.emoji}>🌿</Text>
      <Text style={ns.title}>All caught up</Text>
      <Text style={ns.body}>
        No reviews due right now.{'\n'}
        Your memory is in good shape.{'\n\n'}
        Come back tomorrow, or learn something new.
      </Text>
      <TouchableOpacity style={ns.btn} onPress={onLearn}>
        <Text style={ns.btnText}>Learn something new →</Text>
      </TouchableOpacity>
    </View>
  );
}

const ns = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.lg },
  emoji: { fontSize: 52 },
  title: { fontSize: typography.size.xxl, fontWeight: typography.weight.bold, color: colors.text, letterSpacing: -0.8 },
  body: { fontSize: typography.size.base, color: colors.textSecondary, textAlign: 'center', lineHeight: typography.size.base * 1.7 },
  btn: { backgroundColor: colors.primary, borderRadius: radius.lg, paddingVertical: spacing.base, paddingHorizontal: spacing.xl, ...shadow.md },
  btnText: { fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.textInverse },
});

// ─── Main ReviewScreen ────────────────────────────────────────────────────────

export default function ReviewScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { state, reviewPhrase } = useApp();

  const sessionItems = useMemo(() => {
    const due = getDueItems(state.reviewItems);
    return due.slice(0, MAX_SESSION_SIZE);
  }, []);

  const [index, setIndex] = useState(0);
  const [reviewed, setReviewed] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const currentItem = sessionItems[index];

  if (sessionItems.length === 0) {
    return (
      <View style={[rs.root, { paddingTop: insets.top }]}>
        <View style={rs.header}>
          <Text style={rs.headerTitle}>Review</Text>
          <Text style={rs.headerSub}>Spaced repetition keeps your memory sharp</Text>
        </View>
        <NoReviewsState onLearn={() => navigation.navigate('Home')} />
      </View>
    );
  }

  if (done) {
    return (
      <View style={[rs.root, { paddingTop: insets.top }]}>
        <SessionComplete
          reviewed={reviewed}
          correct={correct}
          onDone={() => navigation.navigate('Home')}
        />
      </View>
    );
  }

  const handleRate = (quality, responseMs) => {
    reviewPhrase(currentItem.phraseId, quality, responseMs);
    setReviewed((r) => r + 1);
    if (quality >= 3) setCorrect((c) => c + 1);

    if (index + 1 >= sessionItems.length) {
      setDone(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const progressPct = index / sessionItems.length;

  return (
    <View style={[rs.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={rs.header}>
        <View style={rs.headerTop}>
          <Text style={rs.headerTitle}>Review</Text>
          <Text style={rs.counter}>{index + 1} / {sessionItems.length}</Text>
        </View>
        <View style={rs.progressTrack}>
          <View style={[rs.progressFill, { width: `${progressPct * 100}%` }]} />
        </View>
      </View>

      {/* Card */}
      <ScrollView
        contentContainerStyle={[
          rs.content,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ReviewCard
          phraseId={currentItem.phraseId}
          onRate={handleRate}
        />

        {/* Mastery indicator */}
        {(() => {
          const level = getMasteryLevel(currentItem);
          return (
            <View style={rs.masteryRow}>
              <View style={[rs.masteryDot, { backgroundColor: MASTERY_COLORS[level] }]} />
              <Text style={rs.masteryLabel}>{MASTERY_LABELS[level]}</Text>
              <Text style={rs.masteryInterval}>
                · next review in {currentItem.interval === 0 ? 'today' : `${currentItem.interval}d`}
              </Text>
            </View>
          );
        })()}
      </ScrollView>
    </View>
  );
}

const rs = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.text },
  headerSub: { fontSize: typography.size.sm, color: colors.textTertiary },
  counter: { fontSize: typography.size.sm, color: colors.textTertiary, fontWeight: typography.weight.medium },
  progressTrack: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
  },
  content: {
    padding: spacing.base,
    gap: spacing.md,
  },
  masteryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    justifyContent: 'center',
  },
  masteryDot: { width: 8, height: 8, borderRadius: radius.full },
  masteryLabel: { fontSize: typography.size.sm, color: colors.textSecondary, fontWeight: typography.weight.medium },
  masteryInterval: { fontSize: typography.size.sm, color: colors.textTertiary },
});
