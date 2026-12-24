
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
    text: '#35271F',
    background: '#FAF7F0',
    backgroundElement: '#F0E8DC',
    backgroundSelected: '#E5D7C6',
    textSecondary: '#827366',
    accent: '#8B5E3C',
    accentSoft: '#EFE0D0',
    border: '#E6DBCE',
    card: '#FFFFFF',
    input: '#F2ECE3',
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
