/**
 * Colores de la app, tomados del front (pet-sys-front/src/index.css).
 * El front no tiene modo oscuro, así que light y dark usan la misma paleta.
 */

import '@/global.css';

import { Platform } from 'react-native';

const FrontColors = {
  text: '#27374D',
  background: '#DDE6ED',
  backgroundElement: '#FFFFFF',
  backgroundSelected: '#DDE6ED',
  textSecondary: '#526D82',
} as const;

export const Colors = {
  light: FrontColors,
  dark: FrontColors,
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Palette = {
  primary: '#27374D',
  primaryForeground: '#DDE6ED',
  secondary: '#526D82',
  muted: '#DDE6ED',
  border: '#9DB2BF',
  card: '#FFFFFF',
  destructive: '#C0392B',
} as const;

// Equivale a shadow-[0_6px_16px_rgba(39,55,77,0.10)] del front
export const CardShadow = {
  shadowColor: '#27374D',
  shadowOpacity: 0.1,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 6 },
  elevation: 3, // Android
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;