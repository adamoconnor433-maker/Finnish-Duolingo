/**
 * ProfileScreen — SISU
 *
 * The "confidence map" — what the user can now do in Finnish.
 * Replaces streak-obsession with genuine capability milestones.
 *
 * Sections:
 *   - Summary stats (XP, phrases, mastered)
 *   - Confidence map: "Things you can now say" by category
 *   - Mastery distribution (visual bar chart)
 *   - Study streak (de-emphasised, shown as data not identity)
 *   - Settings (reset, about)
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '../store/AppContext';
import { phrases, phraseList } from '../data/phrases';
import { getMasteryLevel, MASTERY_LABELS, MASTERY_COLORS } from '../algorithms/sm2';
import { colors, spacing, radius, typography, shadow } from '../theme';

// ─── Mastery Distribution Chart ────────────────────────────────────────────────

function MasteryChart({ reviewItems }) {
  const counts = [0, 0, 0, 0, 0]; // 0=new,1=learning,2=familiar,3=strong,4=mastered
  Object.values(reviewItems).forEach((item) => {
    counts[getMasteryLevel(item)] += 1;
  });
  const total = Object.keys(reviewItems).length || 1;

  return (
    <View style={msc.container}>
      <Text style={msc.title}>Mastery breakdown</Text>
      {MASTERY_LABELS.map((label, i) => (
        <View key={i} style={msc.row}>
          <View style={[msc.dot, { backgroundColor: MASTERY_COLORS[i] }]} />
          <Text style={msc.label}>{label}</Text>
          <View style={msc.barTrack}>
            <View
              style={[
                msc.barFill,
                {
                  width: `${(counts[i] / total) * 100}%`,
                  backgroundColor: MASTERY_COLORS[i],
                },
              ]}
            />
          </View>
          <Text style={msc.count}>{counts[i]}</Text>
        </View>
      ))}
    </View>
  );
}

const msc = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.base,
    ...shadow.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.sm,
  },
  title: { fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 10, height: 10, borderRadius: radius.full },
  label: { fontSize: typography.size.sm, color: colors.textSecondary, fontWeight: typography.weight.medium, width: 68 },
  barTrack: { flex: 1, height: 8, backgroundColor: colors.borderLight, borderRadius: radius.full, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: radius.full, minWidth: 4 },
  count: { fontSize: typography.size.sm, color: colors.textTertiary, fontWeight: typography.weight.medium, width: 20, textAlign: 'right' },
});

// ─── Confidence Category Block ─────────────────────────────────────────────────

function ConfidenceCategoryBlock({ title, icon, phraseIds }) {
  const [expanded, setExpanded] = useState(false);
  if (phraseIds.length === 0) return null;

  const preview = phraseIds.slice(0, expanded ? phraseIds.length : 3);

  return (
    <View style={cc.block}>
      <TouchableOpacity style={cc.header} onPress={() => setExpanded((e) => !e)}>
        <Text style={cc.icon}>{icon}</Text>
        <Text style={cc.title}>{title}</Text>
        <View style={cc.badge}>
          <Text style={cc.badgeText}>{phraseIds.length}</Text>
        </View>
        <Text style={cc.chevron}>{expanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {preview.map((id) => {
        const phrase = phrases[id];
        if (!phrase) return null;
        return (
          <View key={id} style={cc.phraseRow}>
            <Text style={cc.phraseFinnish}>{phrase.finnish}</Text>
            <Text style={cc.phraseArrow}>→</Text>
            <Text style={cc.phraseEnglish}>{phrase.english}</Text>
          </View>
        );
      })}

      {!expanded && phraseIds.length > 3 && (
        <TouchableOpacity onPress={() => setExpanded(true)} style={cc.showMore}>
          <Text style={cc.showMoreText}>+{phraseIds.length - 3} more</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const cc = StyleSheet.create({
  block: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadow.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.base,
    gap: spacing.sm,
  },
  icon: { fontSize: 20 },
  title: { flex: 1, fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.text },
  badge: {
    backgroundColor: colors.primaryPale,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  badgeText: { fontSize: typography.size.xs, fontWeight: typography.weight.bold, color: colors.primary },
  chevron: { fontSize: typography.size.xs, color: colors.textTertiary },
  phraseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.base,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
    gap: spacing.sm,
  },
  phraseFinnish: { flex: 1, fontSize: typography.size.sm, fontWeight: typography.weight.bold, color: colors.primary },
  phraseArrow: { fontSize: typography.size.sm, color: colors.textTertiary },
  phraseEnglish: { flex: 1.5, fontSize: typography.size.sm, color: colors.textSecondary, textAlign: 'right' },
  showMore: { padding: spacing.sm, alignItems: 'center' },
  showMoreText: { fontSize: typography.size.sm, color: colors.primary, fontWeight: typography.weight.semibold },
});

// ─── XP Level helper ──────────────────────────────────────────────────────────

function getLevel(xp) {
  // Simple levelling: level = floor(sqrt(xp / 50)) + 1
  const level = Math.floor(Math.sqrt(xp / 50)) + 1;
  const currentThreshold = ((level - 1) ** 2) * 50;
  const nextThreshold = (level ** 2) * 50;
  const progress = (xp - currentThreshold) / (nextThreshold - currentThreshold);
  return { level, progress: Math.min(1, Math.max(0, progress)), nextThreshold };
}

// ─── Main ProfileScreen ────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { state, resetProgress } = useApp();

  const { level, progress, nextThreshold } = getLevel(state.xp);

  // Build confidence map: seen phrases grouped by category
  const seenPhraseIds = Object.keys(state.reviewItems);
  const byCategory = {};
  seenPhraseIds.forEach((id) => {
    const phrase = phrases[id];
    if (!phrase) return;
    if (!byCategory[phrase.category]) byCategory[phrase.category] = [];
    byCategory[phrase.category].push(id);
  });

  const categoryConfig = {
    greetings: { title: 'Greetings', icon: '👋' },
    introductions: { title: 'Introductions', icon: '🤝' },
    cafe: { title: 'At a Café', icon: '☕' },
    essentials: { title: 'Essential Phrases', icon: '🔑' },
  };

  const handleReset = () => {
    Alert.alert(
      'Reset all progress?',
      'This will erase all your lessons, XP, and review history. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetProgress },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.base, paddingBottom: insets.bottom + 80 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(state.userName || 'L').charAt(0).toUpperCase()}
          </Text>
        </View>
        <View>
          <Text style={styles.userName}>{state.userName || 'Learner'}</Text>
          <Text style={styles.userSub}>Finnish learner · Level {level}</Text>
        </View>
      </View>

      {/* XP Level bar */}
      <View style={styles.levelCard}>
        <View style={styles.levelHeader}>
          <Text style={styles.levelTitle}>Level {level}</Text>
          <Text style={styles.levelXp}>{state.xp} XP total</Text>
        </View>
        <View style={styles.levelTrack}>
          <View style={[styles.levelFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.levelNext}>{nextThreshold - state.xp} XP to Level {level + 1}</Text>
      </View>

      {/* Quick stats */}
      <View style={styles.statsGrid}>
        {[
          { value: state.completedLessonIds.length, label: 'Lessons done', color: colors.primary },
          { value: state.totalPhrasesSeen, label: 'Phrases seen', color: colors.primaryLight },
          { value: state.masteredPhraseIds.length, label: 'Mastered', color: colors.success },
          { value: state.currentStreak, label: 'Day streak', color: colors.gold },
        ].map((stat, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Mastery chart */}
      {Object.keys(state.reviewItems).length > 0 && (
        <MasteryChart reviewItems={state.reviewItems} />
      )}

      {/* Confidence map */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your Finnish toolkit</Text>
        <Text style={styles.sectionSub}>
          {seenPhraseIds.length === 0
            ? 'Complete a lesson to see what you can say'
            : `${seenPhraseIds.length} phrases you know`}
        </Text>
      </View>

      {Object.entries(byCategory).map(([cat, ids]) => {
        const config = categoryConfig[cat] || { title: cat, icon: '📝' };
        return (
          <ConfidenceCategoryBlock
            key={cat}
            title={config.title}
            icon={config.icon}
            phraseIds={ids}
          />
        );
      })}

      {seenPhraseIds.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🌱</Text>
          <Text style={styles.emptyTitle}>Your toolkit is empty</Text>
          <Text style={styles.emptyBody}>
            Complete your first lesson to start building your Finnish vocabulary.
          </Text>
        </View>
      )}

      {/* About & sustainability */}
      <View style={styles.aboutCard}>
        <Text style={styles.aboutTitle}>About Sisu</Text>
        <Text style={styles.aboutBody}>
          Sisu is 100% free, forever. No ads that harm your experience. No paywalls.{'\n\n'}
          If you find it valuable, consider supporting via the Open Collective or spreading the word.{'\n\n'}
          Built by language learners, for language learners.
        </Text>
        <View style={styles.aboutBadge}>
          <Text style={styles.aboutBadgeText}>🇫🇮 Free forever</Text>
        </View>
      </View>

      {/* Danger zone */}
      <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
        <Text style={styles.resetBtnText}>Reset all progress</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.base, gap: spacing.md },

  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.base, paddingBottom: spacing.xs },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.sm,
  },
  avatarText: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.textInverse },
  userName: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.text },
  userSub: { fontSize: typography.size.sm, color: colors.textTertiary, marginTop: 2 },

  levelCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.base,
    gap: spacing.sm,
    ...shadow.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  levelHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  levelTitle: { fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.text },
  levelXp: { fontSize: typography.size.sm, color: colors.textTertiary, fontWeight: typography.weight.medium },
  levelTrack: { height: 10, backgroundColor: colors.borderLight, borderRadius: radius.full, overflow: 'hidden' },
  levelFill: { height: '100%', backgroundColor: colors.primary, borderRadius: radius.full },
  levelNext: { fontSize: typography.size.xs, color: colors.textTertiary },

  statsGrid: { flexDirection: 'row', gap: spacing.sm },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    gap: 2,
    ...shadow.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  statValue: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, letterSpacing: -0.5 },
  statLabel: { fontSize: 10, color: colors.textTertiary, fontWeight: typography.weight.medium, textAlign: 'center' },

  sectionHeader: { marginTop: spacing.xs },
  sectionTitle: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.text },
  sectionSub: { fontSize: typography.size.sm, color: colors.textTertiary, marginTop: 2 },

  emptyState: { alignItems: 'center', padding: spacing.xl, gap: spacing.md },
  emptyIcon: { fontSize: 40 },
  emptyTitle: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.text },
  emptyBody: { fontSize: typography.size.base, color: colors.textSecondary, textAlign: 'center', lineHeight: typography.size.base * 1.6 },

  aboutCard: {
    backgroundColor: colors.primaryPale,
    borderRadius: radius.xl,
    padding: spacing.base,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    marginTop: spacing.xl,
  },
  aboutTitle: { fontSize: typography.size.base, fontWeight: typography.weight.bold, color: colors.primary },
  aboutBody: { fontSize: typography.size.sm, color: colors.textSecondary, lineHeight: typography.size.sm * 1.6 },
  aboutBadge: {
    backgroundColor: colors.successLight,
    borderRadius: radius.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.successBorder,
  },
  aboutBadgeText: { fontSize: typography.size.sm, color: colors.success, fontWeight: typography.weight.bold },

  resetBtn: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.base,
    marginBottom: spacing.xl,
  },
  resetBtnText: { fontSize: typography.size.sm, color: colors.error, fontWeight: typography.weight.medium },
});
