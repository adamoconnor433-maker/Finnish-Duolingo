/**
 * HomeScreen — SISU
 *
 * Layout:
 *   - Greeting header (personalised, time-aware)
 *   - Daily summary strip (XP today, phrases mastered)
 *   - Review banner (if items due)
 *   - Scenario cards (scrollable, with progress)
 *   - "Things you can say" confidence showcase
 *
 * Design principle: calm confidence. One clear next action at a time.
 */

import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import { useApp } from '../store/AppContext';
import { colors, spacing, radius, typography, shadow } from '../theme';
import { getDueItems } from '../algorithms/sm2';
import { phrases } from '../data/phrases';

// ─── Greeting helper ─────────────────────────────────────────────────────────

function getGreeting(name) {
  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? 'Hyvää huomenta' :
    hour < 17 ? 'Hyvää päivää' :
    'Hyvää iltaa';
  return { finnish: timeGreeting, english: `Good ${hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'}, ${name}` };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ReviewBanner({ count, onPress }) {
  if (count === 0) return null;
  return (
    <TouchableOpacity style={styles.reviewBanner} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.reviewBannerLeft}>
        <Text style={styles.reviewBannerIcon}>🔄</Text>
        <View>
          <Text style={styles.reviewBannerTitle}>
            {count} phrase{count !== 1 ? 's' : ''} ready to review
          </Text>
          <Text style={styles.reviewBannerSub}>Keep your memory sharp</Text>
        </View>
      </View>
      <Text style={styles.reviewBannerArrow}>→</Text>
    </TouchableOpacity>
  );
}

function StatPill({ value, label, color }) {
  return (
    <View style={[styles.statPill, { borderColor: color + '30' }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ScenarioCard({ scenario, onPress }) {
  const isLocked = !scenario.unlocked;
  const progressPct = scenario.progress || 0;

  return (
    <TouchableOpacity
      style={[styles.scenarioCard, isLocked && styles.scenarioCardLocked]}
      onPress={isLocked ? undefined : onPress}
      activeOpacity={isLocked ? 1 : 0.8}
    >
      {/* Header */}
      <View style={styles.scenarioCardHeader}>
        <View style={[styles.scenarioIconWrap, { backgroundColor: isLocked ? colors.border : scenario.color + '15' }]}>
          <Text style={[styles.scenarioIcon, isLocked && { opacity: 0.3 }]}>
            {isLocked ? '🔒' : scenario.icon}
          </Text>
        </View>
        <View style={styles.scenarioMeta}>
          <Text style={[styles.scenarioTitle, isLocked && styles.scenarioTitleLocked]}>
            {scenario.title}
          </Text>
          <Text style={styles.scenarioSubtitle}>{scenario.subtitle}</Text>
        </View>
        {scenario.completed && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedIcon}>✓</Text>
          </View>
        )}
      </View>

      {/* Description */}
      <Text style={[styles.scenarioDesc, isLocked && { opacity: 0.4 }]} numberOfLines={2}>
        {isLocked ? `Complete "${scenario.unlockAfter?.replace(/_/g, ' ')}" to unlock` : scenario.description}
      </Text>

      {/* Progress bar */}
      {!isLocked && (
        <View style={styles.progressWrap}>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPct * 100}%`, backgroundColor: scenario.color },
              ]}
            />
          </View>
          <Text style={styles.progressLabel}>
            {scenario.lessons.filter((l) => l).length} lessons
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

function CanSayCard({ phraseId }) {
  const phrase = phrases[phraseId];
  if (!phrase) return null;
  return (
    <View style={styles.canSayCard}>
      <Text style={styles.canSayFinnish}>{phrase.finnish}</Text>
      <Text style={styles.canSayEnglish}>{phrase.english}</Text>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { state, dueReviewCount } = useApp();

  const greeting = getGreeting(state.userName || 'Learner');
  const masteredCount = state.masteredPhraseIds.length;
  const totalSeen = state.totalPhrasesSeen;

  // Show "things you can say" — first 6 seen phrases
  const canSayIds = Object.keys(state.reviewItems).slice(0, 6);

  const handleScenarioPress = (scenario) => {
    // Navigate to first incomplete lesson in scenario
    const firstLesson = scenario.lessons.find(
      (l) => !state.completedLessonIds.includes(l.id)
    ) || scenario.lessons[0];

    navigation.navigate('Lesson', { lessonId: firstLesson.id });
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + 80 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Greeting */}
      <View style={styles.greetingWrap}>
        <Text style={styles.greetingFinnish}>{greeting.finnish}</Text>
        <Text style={styles.greetingEnglish}>{greeting.english}</Text>
      </View>

      {/* Stats row */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsRow}>
        <StatPill value={state.todayXp} label="XP today" color={colors.gold} />
        <StatPill value={totalSeen} label="phrases seen" color={colors.primary} />
        <StatPill value={masteredCount} label="mastered" color={colors.success} />
        <StatPill value={state.currentStreak} label="day streak" color={colors.error} />
      </ScrollView>

      {/* Review banner */}
      <ReviewBanner
        count={dueReviewCount}
        onPress={() => navigation.navigate('Review')}
      />

      {/* Scenarios */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Lessons</Text>
        <Text style={styles.sectionSub}>Choose a real-world scenario</Text>
      </View>

      {state.unlockedScenarios.map((scenario) => (
        <ScenarioCard
          key={scenario.id}
          scenario={scenario}
          onPress={() => handleScenarioPress(scenario)}
        />
      ))}

      {/* Things you can say */}
      {canSayIds.length > 0 && (
        <>
          <View style={[styles.sectionHeader, { marginTop: spacing.xl }]}>
            <Text style={styles.sectionTitle}>You can now say…</Text>
            <Text style={styles.sectionSub}>{canSayIds.length} phrases and counting</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.canSayScroll}>
            {canSayIds.map((id) => (
              <CanSayCard key={id} phraseId={id} />
            ))}
          </ScrollView>
        </>
      )}

      {/* Empty state for brand-new users */}
      {state.completedLessonIds.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>✦</Text>
          <Text style={styles.emptyTitle}>Start with Greetings</Text>
          <Text style={styles.emptyBody}>
            In 5 minutes you'll be able to greet anyone in Finnish. That's not a small thing.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.base,
    gap: spacing.md,
  },

  // Greeting
  greetingWrap: {
    marginBottom: spacing.xs,
  },
  greetingFinnish: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: -0.8,
  },
  greetingEnglish: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    marginTop: 2,
  },

  // Stats
  statsRow: {
    flexGrow: 0,
    marginHorizontal: -spacing.base,
    paddingHorizontal: spacing.base,
  },
  statPill: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    alignItems: 'center',
    borderWidth: 1.5,
    minWidth: 80,
    ...shadow.sm,
  },
  statValue: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
    marginTop: 2,
    fontWeight: typography.weight.medium,
  },

  // Review banner
  reviewBanner: {
    backgroundColor: colors.primaryPale,
    borderRadius: radius.lg,
    padding: spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadow.sm,
  },
  reviewBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  reviewBannerIcon: { fontSize: 22 },
  reviewBannerTitle: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semibold,
    color: colors.primary,
  },
  reviewBannerSub: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    marginTop: 1,
  },
  reviewBannerArrow: {
    fontSize: typography.size.lg,
    color: colors.primary,
    fontWeight: typography.weight.bold,
  },

  // Section
  sectionHeader: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.text,
    letterSpacing: -0.3,
  },
  sectionSub: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    marginTop: 2,
  },

  // Scenario card
  scenarioCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.base,
    ...shadow.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  scenarioCardLocked: {
    opacity: 0.75,
  },
  scenarioCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  scenarioIconWrap: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scenarioIcon: { fontSize: 26 },
  scenarioMeta: { flex: 1 },
  scenarioTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.text,
  },
  scenarioTitleLocked: {
    color: colors.textTertiary,
  },
  scenarioSubtitle: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
    marginTop: 1,
  },
  completedBadge: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    backgroundColor: colors.successLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedIcon: {
    fontSize: 14,
    color: colors.success,
    fontWeight: typography.weight.bold,
  },
  scenarioDesc: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.sm * 1.5,
  },
  progressWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: colors.borderLight,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.full,
    minWidth: 4,
  },
  progressLabel: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
    fontWeight: typography.weight.medium,
    minWidth: 50,
    textAlign: 'right',
  },

  // Can say
  canSayScroll: {
    flexGrow: 0,
    marginHorizontal: -spacing.base,
    paddingHorizontal: spacing.base,
  },
  canSayCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    marginRight: spacing.sm,
    alignItems: 'center',
    minWidth: 120,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadow.sm,
  },
  canSayFinnish: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.primary,
  },
  canSayEnglish: {
    fontSize: typography.size.xs,
    color: colors.textTertiary,
    marginTop: 2,
    textAlign: 'center',
  },

  // Empty state
  emptyState: {
    marginTop: spacing.xl,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyIcon: {
    fontSize: 32,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  emptyBody: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: typography.size.base * 1.6,
  },
});
