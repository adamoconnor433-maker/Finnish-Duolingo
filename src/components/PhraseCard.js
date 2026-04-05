/**
 * PhraseCard — SISU
 *
 * Reusable card that displays a Finnish phrase with full detail.
 * Used in lesson intros, review previews, and "can say" showcases.
 *
 * Props:
 *   phrase      — Phrase object
 *   size        — 'sm' | 'md' | 'lg'
 *   showBreakdown — show word-by-word breakdown
 *   showNotes   — show grammar notes
 *   onPress     — optional tap handler
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, radius, typography, shadow } from '../theme';

export default function PhraseCard({
  phrase,
  size = 'md',
  showBreakdown = true,
  showNotes = false,
  onPress,
}) {
  if (!phrase) return null;

  const s = SIZES[size];
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      style={[styles.card, styles[`card_${size}`]]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.finnish, { fontSize: s.finnish }]}>{phrase.finnish}</Text>
      <Text style={[styles.phonetic, { fontSize: s.phonetic }]}>{phrase.phonetic}</Text>
      {size !== 'sm' && (
        <Text style={[styles.pronunciation, { fontSize: s.sm }]}>{phrase.pronunciation}</Text>
      )}
      <Text style={[styles.english, { fontSize: s.english }]}>{phrase.english}</Text>

      {showBreakdown && phrase.wordBreakdown && phrase.wordBreakdown.length > 1 && (
        <View style={styles.breakdown}>
          {phrase.wordBreakdown.map((w, i) => (
            <View key={i} style={styles.chip}>
              <Text style={styles.chipWord}>{w.word}</Text>
              <Text style={styles.chipMeaning}>{w.meaning}</Text>
            </View>
          ))}
        </View>
      )}

      {showNotes && phrase.notes && (
        <Text style={styles.notes}>💡 {phrase.notes}</Text>
      )}
    </Wrapper>
  );
}

const SIZES = {
  sm: { finnish: 18, phonetic: 12, english: 13, sm: 11 },
  md: { finnish: 26, phonetic: 14, english: 16, sm: 12 },
  lg: { finnish: 36, phonetic: 16, english: 18, sm: 13 },
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadow.md,
    gap: spacing.xs,
  },
  card_sm: { padding: spacing.md },
  card_md: { padding: spacing.xl },
  card_lg: { padding: spacing.xxl },

  finnish: {
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  phonetic: {
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  pronunciation: {
    color: colors.textTertiary,
    letterSpacing: 0.3,
  },
  english: {
    fontWeight: typography.weight.semibold,
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  breakdown: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  chip: {
    backgroundColor: colors.surfaceSubtle,
    borderRadius: radius.sm,
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipWord: { fontSize: 12, fontWeight: typography.weight.bold, color: colors.text },
  chipMeaning: { fontSize: 10, color: colors.textTertiary },
  notes: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: spacing.sm,
    maxWidth: 280,
  },
});
