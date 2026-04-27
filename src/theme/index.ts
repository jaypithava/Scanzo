/**
 * Theme System
 * Central export for all theme-related utilities
 */

import { Colors, ColorScheme } from './colors';
import { BorderRadius, Shadows, Spacing } from './spacing';
import { Typography } from './typography';

export const Theme = {
  colors: Colors,
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
};

export { BorderRadius, Colors, Shadows, Spacing, Typography };
export type { ColorScheme };

export default Theme;
