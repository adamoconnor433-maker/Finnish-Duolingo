/**
 * LessonCompleteScreen — SISU
 *
 * The "win" moment. Shows:
 *   - XP earned
 *   - Accuracy
 *   - "You can now say…" recap of phrases mastered
 *   - Share card prompt (viral loop)
 *   - CTA: Continue / Back to lessons
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

import { phrases } from '../data/phrases';
import { colors, spacing, radius, typography, shadow } from '../theme';

export default function LessonCompleteScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();

  const {
    lessonId,
    xpEarned = 0,
    correctCount = 0,
    totalExercises = 1,
    phraseIds = [],
  } = route.params;

  const accuracy = totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 100;
  const earnedPhrases = phraseIds.map((id) => phrases[id]).filter(Boolean);

  // Animations
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const xpAnim = useRef(new Animated.Value(0)).current;
  const cardsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, tension: 80, friction: 6, useNativeDriver: true }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]),
      Animated.timing(xpAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(cardsAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Trophy / success icon */}
        <Animated.View
          style={[
            styles.trophy,
            { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
          ]}
        >
          <Text style={styles.trophyEmoji}>🏆</Text>
        </Animated.View>

        {/* Title */}
        <Animated.View style={{ opacity: opacityAnim }}>
          <Text style={styles.title}>Lesson complete!</Text>
          <Text style={styles.subtitle}>You're building something real.</Text>
        </Animated.View>

        {/* Stats row */}
        <Animated.View style={[styles.statsRow, { opacity: xpAnim }]}>
          <View style={styles.statBlock}>
            <Text style={[styles.statValue, { color: colors.gold }]}>+{xpEarned}</Text>
            <Text style={styles.statLabel}>XP earned</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBlock}>
            <Text style={[styles.statValue, { color: colors.success }]}>{accuracy}%</Text>
            <Text style={styles.statLabel}>accuracy</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBlock}>
            <Text style={[styles.statValue, { color: colors.primary }]}>{earnedPhrases.length}</Text>
            <Text style={styles.statLabel}>phrases added</Text>
          </View>
        </Animated.View>

        {/* You can now say… */}
        <Animated.View style={{ opacity: cardsAnim, width: '100%' }}>
          <Text style={styles.canSayTitle}>You can now say…</Text>

          {earnedPhrases.map((phrase) => (
            <View key={phrase.id} style={styles.phraseRow}>
              <View style={styles.phraseLeft}>
                <Text style={styles.phraseFinnish}>{phrase.finnish}</Text>
                <Text style={styles.phrasePhonetic}>{phrase.phonetic}</Text>
              </View>
              <Text style={styles.phraseArrow}>→</Text>
              <Text style={styles.phraseEnglish}>{phrase.english}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Share card teaser */}
        <View style={styles.shareCard}>
          <Text style={styles.shareEmoji}>🇫🇮</Text>
          <View style={styles.shareTextWrap}>
            <Text style={styles.shareTitle}>Share your progress</Text>
            <Text style={styles.shareBody}>
              "I just learned {earnedPhrases.length} Finnish phrases with Sisu!"
            </Text>
          </View>
          <Text style={styles.shareBtn}>Share</Text>
        </View>
      </ScrollView>

      {/* CTA buttons — fixed at bottom */}
      <View style={[styles.ctaWrap, { paddingBottom: insets.bottom + spacing.base }]}>
        <TouchableOpacity
          style={styles.ctaPrimary}
          onPress={() => navigation.navigate('MainTabs')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaPrimaryText}>Continue →</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.ctaSecondary}
          onPress={() => navigation.navigate('Review')}
        >
          <Text style={styles.ctaSecondaryText}>Practice what I learned</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: spacing.xxl,
  },

  trophy: {
    width: 100,
    height: 100,
    borderRadius: radius.full,
    backgroundColor: colors.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.lg,
  },
  trophyEmoji: { fontSize: 52 },

  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.text,
    textAlign: 'center',
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.base,
    width: '100%',
    ...shadow.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  statBlock: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, letterSpacing: -0.5 },
  statLabel: { fontSize: typography.size.xs, color: colors.textTertiary, fontWeight: typography.weight.medium },
  statDivider: { width: 1, backgroundColor: colors.border, marginVertical: spacing.xs },

  canSayTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
    alignSelf: 'flex-start',
  },
  phraseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
    ...shadow.sm,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  phraseLeft: { flex: 1 },
  phraseFinnish: { fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.primary },
  phrasePhonetic: { fontSize: typography.size.xs, color: colors.textTertiary, fontStyle: 'italic' },
  phraseArrow: { fontSize: typography.size.base, color: colors.textTertiary },
  phraseEnglish: { flex: 1, fontSize: typography.size.sm, color: colors.textSecondary, fontWeight: typography.weight.medium, textAlign: 'right' },

  shareCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryPale,
    borderRadius: radius.lg,
    padding: spacing.base,
    gap: spacing.md,
    width: '100%',
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadow.sm,
  },
  shareEmoji: { fontSize: 28 },
  shareTextWrap: { flex: 1 },
  shareTitle: { fontSize: typography.size.sm, fontWeight: typography.weight.bold, color: colors.primary },
  shareBody: { fontSize: typography.size.xs, color: colors.textSecondary, marginTop: 2 },
  shareBtn: { fontSize: typography.size.sm, fontWeight: typography.weight.bold, color: colors.primary, padding: spacing.sm },

  ctaWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: spacing.base,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  ctaPrimary: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.base,
    alignItems: 'center',
    ...shadow.lg,
  },
  ctaPrimaryText: { fontSize: typography.size.md, fontWeight: typography.weight.bold, color: colors.textInverse, letterSpacing: 0.3 },
  ctaSecondary: {
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  ctaSecondaryText: { fontSize: typography.size.sm, color: colors.textTertiary, fontWeight: typography.weight.medium },
});
