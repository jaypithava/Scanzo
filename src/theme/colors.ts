/**
 * Color Palette
 * Premium color system with light and dark mode support
 */

export const Colors = {
  light: {
    // Primary Brand Colors
    primary: '#FF6B35',
    primaryDark: '#E85A2A',
    primaryLight: '#FF8C5F',
    
    // Secondary Colors
    secondary: '#4ECDC4',
    secondaryDark: '#3DB8AF',
    secondaryLight: '#6FD9D1',
    
    // Neutral Colors
    background: '#FFFFFF',
    surface: '#F8F9FA',
    card: '#FFFFFF',
    
    // Text Colors
    text: '#1A1A1A',
    textSecondary: '#6C757D',
    textTertiary: '#ADB5BD',
    
    // Semantic Colors
    success: '#28A745',
    warning: '#FFC107',
    error: '#DC3545',
    info: '#17A2B8',
    
    // UI Elements
    border: '#DEE2E6',
    divider: '#E9ECEF',
    shadow: 'rgba(0, 0, 0, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.5)',
    
    // Status Colors
    active: '#28A745',
    inactive: '#6C757D',
    pending: '#FFC107',
  },
  
  dark: {
    // Primary Brand Colors
    primary: '#FF6B35',
    primaryDark: '#E85A2A',
    primaryLight: '#FF8C5F',
    
    // Secondary Colors
    secondary: '#4ECDC4',
    secondaryDark: '#3DB8AF',
    secondaryLight: '#6FD9D1',
    
    // Neutral Colors
    background: '#121212',
    surface: '#1E1E1E',
    card: '#2C2C2C',
    
    // Text Colors
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textTertiary: '#808080',
    
    // Semantic Colors
    success: '#34C759',
    warning: '#FFD60A',
    error: '#FF453A',
    info: '#64D2FF',
    
    // UI Elements
    border: '#3A3A3C',
    divider: '#2C2C2E',
    shadow: 'rgba(0, 0, 0, 0.3)',
    overlay: 'rgba(0, 0, 0, 0.7)',
    
    // Status Colors
    active: '#34C759',
    inactive: '#808080',
    pending: '#FFD60A',
  },
};

export type ColorScheme = keyof typeof Colors;
export type ColorName = keyof typeof Colors.light;
