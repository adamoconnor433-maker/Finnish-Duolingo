// SISU Design System — Nordic Minimalism
// Inspired by Finnish landscape: birch forests, frozen lakes, winter light

export const colors = {
  // Base
  background: '#F7F8FA',
  surface: '#FFFFFF',
  surfaceSubtle: '#F0F3F7',

  // Finnish blue palette — derived from the Finnish flag
  primary: '#1B5E8A',
  primaryMid: '#2471A3',
  primaryLight: '#3498DB',
  primaryPale: '#EBF5FB',
  primaryBorder: '#D0E8F5',

  // Text hierarchy
  text: '#1A1D23',
  textSecondary: '#4A5568',
  textTertiary: '#8A95A3',
  textInverse: '#FFFFFF',

  // Borders & dividers
  border: '#E2E8F0',
  borderLight: '#EDF2F7',

  // Semantic states
  success: '#27AE60',
  successLight: '#EAFAF1',
  successBorder: '#A9DFBF',

  error: '#C0392B',
  errorLight: '#FDEDEC',
  errorBorder: '#F1948A',

  warning: '#E67E22',
  warningLight: '#FEF9E7',

  // Exercise UI
  correct: '#27AE60',
  correctBg: '#EAFAF1',
  incorrect: '#C0392B',
  incorrectBg: '#FDEDEC',
  selected: '#1B5E8A',
  selectedBg: '#EBF5FB',
  neutral: '#E2E8F0',
  neutralBg: '#F7F8FA',

  // Confidence / gamification
  gold: '#F39C12',
  goldLight: '#FEF9E7',
  silver: '#95A5A6',

  // Tab bar
  tabActive: '#1B5E8A',
  tabInactive: '#8A95A3',
};

export const typography = {
  // Font families (system fonts — no custom font install needed)
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },

  // Scale — generous for readability
  size: {
    xs: 12,
    sm: 14,
    base: 16,
    md: 18,
    lg: 22,
    xl: 28,
    xxl: 36,
    display: 48,
  },

  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    heavy: '800',
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const radius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const shadow = {
  sm: {
    shadowColor: '#1A1D23',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#1A1D23',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#1B5E8A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
};

// Reusable text style presets
export const textStyles = {
  display: {
    fontSize: typography.size.display,
    fontWeight: typography.weight.heavy,
    color: colors.text,
    letterSpacing: -1.5,
  },
  h1: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.text,
    letterSpacing: -0.8,
  },
  h2: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.text,
    letterSpacing: -0.5,
  },
  h3: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  body: {
    fontSize: typography.size.base,
    fontWeight: typography.weight.regular,
    color: colors.textSecondary,
    lineHeight: typography.size.base * typography.lineHeight.normal,
  },
  caption: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.regular,
    color: colors.textTertiary,
  },
  label: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    color: colors.textSecondary,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
};

export default {
  colors,
  typography,
  spacing,
  radius,
  shadow,
  textStyles,
};
