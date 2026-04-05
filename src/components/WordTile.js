/**
 * WordTile — SISU
 * Draggable/tappable word tile for sentence building exercises.
 */

import React, { useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { colors, spacing, radius, typography, shadow } from '../theme';

export default function WordTile({ word, onPress, variant = 'bank', disabled = false }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.94, useNativeDriver: true, speed: 50 }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 50 }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[styles.tile, styles[`tile_${variant}`], disabled && styles.tileDisabled]}
        onPress={disabled ? undefined : onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <Text style={[styles.text, styles[`text_${variant}`]]}>{word}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    ...shadow.sm,
  },
  tile_bank: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  tile_placed: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryLight,
    ...shadow.md,
  },
  tileDisabled: {
    opacity: 0.35,
  },
  text: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.semibold,
  },
  text_bank: { color: colors.text },
  text_placed: { color: colors.textInverse },
});
