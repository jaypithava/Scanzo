/**
 * Theme Store
 * Global state management for theme (dark/light mode)
 */

import { create } from 'zustand';
import { ColorScheme } from '../types';

interface ThemeStore {
  colorScheme: ColorScheme;
  toggleTheme: () => void;
  setTheme: (scheme: ColorScheme) => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  colorScheme: 'light',

  toggleTheme: () => {
    set((state) => ({
      colorScheme: state.colorScheme === 'light' ? 'dark' : 'light',
    }));
  },

  setTheme: (scheme) => {
    set({ colorScheme: scheme });
  },
}));
