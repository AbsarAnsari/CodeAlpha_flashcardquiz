import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#19192B',
    background: '#F7F7FC',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EFEEFF',
    textSecondary: '#76768A',
    surface: '#FFFFFF',
    muted: '#76768A',
    primary: '#5B52E8',
    primarySoft: '#EFEEFF',
    border: '#E8E7F0',
    success: '#168A68',
    danger: '#D94D57',
  },
  dark: {
    text: '#F4F3FF',
    background: '#11111D',
    backgroundElement: '#1B1B2B',
    backgroundSelected: '#2D2A52',
    textSecondary: '#A6A5B9',
    surface: '#1B1B2B',
    muted: '#A6A5B9',
    primary: '#9A92FF',
    primarySoft: '#2D2A52',
    border: '#303044',
    success: '#57C7A3',
    danger: '#FF7C84',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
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
