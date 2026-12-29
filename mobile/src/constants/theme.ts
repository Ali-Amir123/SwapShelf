
import '@/global.css';
import { Platform } from 'react-native';

type ThemeColors = {
  text: string;
  background: string;
  backgroundElement: string;
  backgroundSelected: string;
  textSecondary: string;
  accent: string;
  accentSoft: string;
  border: string;
  card: string;
  input: string;
};

export const Colors: Record<'light' | 'dark', ThemeColors> = {
  
light: {
  text: '#4B3317',
  background: '#FAEFE5',
  backgroundElement: '#FFEEDC',
  backgroundSelected: '#F1E0CD',
  textSecondary: '#827565',
  accent: '#FDBF68',
  accentSoft: '#FFE3B5',
  border: '#D4C4B2',
  card: '#FFFFFF',
  input: '#FFFFFF',
},

  dark: {
    text: '#F5EDE3',
    background: '#211B17',
    backgroundElement: '#302720',
    backgroundSelected: '#49382C',
    textSecondary: '#B9A99A',
    accent: '#D6A477',
    accentSoft: '#49382C',
    border: '#493C32',
    card: '#2B231D',
    input: '#342A23',
  },
};

export type ThemeColor = keyof ThemeColors;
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

export const BottomTabInset =
  Platform.select({ ios: 50, android: 80 }) ?? 0;

export const MaxContentWidth = 800;
