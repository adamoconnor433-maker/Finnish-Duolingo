/**
 * OnboardingScreen — SISU
 *
 * 3-step onboarding:
 *   Step 1 — Brand introduction + mission
 *   Step 2 — The 3 core promises (brief, confident)
 *   Step 3 — Name entry + start
 *
 * Design: Nordic minimal, calm, aspirational. One focus per screen.
 * Micro-interaction: dots indicator, smooth slide transitions.
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { colors, spacing, radius, typography, shadow } from '../theme';

const { width } = Dimensions.get('window');
const TOTAL_STEPS = 3;

// ─── Onboarding Step Data ─────────────────────────────────────────────────────

const STEPS = [
  {
    id: 'brand',
    emoji: '🇫🇮',
    title: 'Sisu',
    subtitle: 'Finnish for grit. Determination. The will to begin.',
    body: 'You\'re about to learn real Finnish — the kind you\'d actually use in Helsinki, Tampere, or Lapland.\n\nNo nonsense. No paywalls. No confusion.',
    cta: 'I\'m ready',
  },
  {
    id: 'method',
    emoji: '🧠',
    title: 'Different by design',
    subtitle: 'Built on how memory actually works.',
    features: [
      { icon: '⚡', text: 'Learn phrases you can use today' },
      { icon: '🎯', text: 'Smart reviews — only what you need' },
      { icon: '💬', text: 'Real conversations, not textbook fluff' },
      { icon: '🔓', text: 'Free forever. Always.' },
    ],
    cta: 'That sounds right',
  },
  {
    id: 'name',
    emoji: '✦',
    title: 'What shall we call you?',
    subtitle: 'Just your first name. We\'ll use it to personalise your experience.',
    placeholder: 'Your name',
    cta: 'Start learning Finnish',
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const slideAnim = useRef(new Animated.Value(0)).current;

  const currentStep = STEPS[step];

  const goNext = () => {
    if (step === TOTAL_STEPS - 1) {
      completeOnboarding(name.trim() || 'Learner');
      return;
    }
    // Slide out current, slide in next
    Animated.timing(slideAnim, {
      toValue: -(step + 1) * width,
      duration: 320,
      useNativeDriver: true,
    }).start();
    setStep((s) => s + 1);
  };

  const canProceed = step < 2 || name.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.container, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg }]}>

        {/* Progress dots */}
        <View style={styles.dotsRow}>
          {STEPS.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === step && styles.dotActive,
                i < step && styles.dotDone,
              ]}
            />
          ))}
        </View>

        {/* Content */}
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Emoji / Icon */}
          <View style={styles.iconWrap}>
            <Text style={styles.emoji}>{currentStep.emoji}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{currentStep.title}</Text>
          <Text style={styles.subtitle}>{currentStep.subtitle}</Text>

          {/* Step-specific content */}
          {currentStep.body && (
            <Text style={styles.body}>{currentStep.body}</Text>
          )}

          {currentStep.features && (
            <View style={styles.featuresWrap}>
              {currentStep.features.map((f, i) => (
                <View key={i} style={styles.featureRow}>
                  <Text style={styles.featureIcon}>{f.icon}</Text>
                  <Text style={styles.featureText}>{f.text}</Text>
                </View>
              ))}
            </View>
          )}

          {step === 2 && (
            <View style={styles.inputWrap}>
              <TextInput
                style={styles.input}
                placeholder={currentStep.placeholder}
                placeholderTextColor={colors.textTertiary}
                value={name}
                onChangeText={setName}
                returnKeyType="done"
                onSubmitEditing={canProceed ? goNext : undefined}
                autoFocus
                maxLength={32}
              />
            </View>
          )}

          {/* Finnish word preview for step 1 */}
          {step === 0 && (
            <View style={styles.previewCard}>
              <Text style={styles.previewFinnish}>Hei!</Text>
              <Text style={styles.previewPhonetic}>[hey]</Text>
              <Text style={styles.previewEnglish}>Hi! — your first word.</Text>
            </View>
          )}
        </ScrollView>

        {/* CTA Button */}
        <TouchableOpacity
          style={[styles.cta, !canProceed && styles.ctaDisabled]}
          onPress={canProceed ? goNext : undefined}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaText}>{currentStep.cta}</Text>
        </TouchableOpacity>

        {/* Skip for steps 0-1 */}
        {step < 2 && (
          <TouchableOpacity style={styles.skip} onPress={goNext}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  dotDone: {
    backgroundColor: colors.primaryLight,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: radius.xl,
    backgroundColor: colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    ...shadow.md,
  },
  emoji: {
    fontSize: 48,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.text,
    textAlign: 'center',
    letterSpacing: -0.8,
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: typography.size.md * 1.5,
    marginBottom: spacing.lg,
    maxWidth: 300,
  },
  body: {
    fontSize: typography.size.base,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: typography.size.base * 1.7,
    maxWidth: 310,
    marginBottom: spacing.lg,
  },
  featuresWrap: {
    width: '100%',
    maxWidth: 340,
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    gap: spacing.base,
    ...shadow.sm,
  },
  featureIcon: {
    fontSize: 20,
  },
  featureText: {
    fontSize: typography.size.base,
    color: colors.text,
    fontWeight: typography.weight.medium,
    flex: 1,
  },
  inputWrap: {
    width: '100%',
    maxWidth: 340,
    marginTop: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primaryBorder,
    borderRadius: radius.lg,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.lg,
    fontSize: typography.size.lg,
    color: colors.text,
    textAlign: 'center',
    ...shadow.sm,
  },
  previewCard: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xxl,
    alignItems: 'center',
    ...shadow.md,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  previewFinnish: {
    fontSize: typography.size.display,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: -1,
  },
  previewPhonetic: {
    fontSize: typography.size.base,
    color: colors.textTertiary,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
  previewEnglish: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontWeight: typography.weight.medium,
  },
  cta: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.base + 2,
    alignItems: 'center',
    ...shadow.lg,
  },
  ctaDisabled: {
    backgroundColor: colors.border,
    ...shadow.sm,
  },
  ctaText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textInverse,
    letterSpacing: 0.3,
  },
  skip: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  skipText: {
    fontSize: typography.size.sm,
    color: colors.textTertiary,
  },
});
