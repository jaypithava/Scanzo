/**
 * Card Component
 * Reusable card container with shadow and styling
 */

import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { BorderRadius, Colors, Shadows, Spacing } from '../theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'filled';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'elevated',
}) => {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: BorderRadius.lg,
      padding: Spacing.md,
    };

    const variantStyles: Record<string, ViewStyle> = {
      elevated: {
        backgroundColor: colors.card,
        ...Shadows.md,
      },
      outlined: {
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
      },
      filled: {
        backgroundColor: colors.surface,
      },
    };

    return {
      ...baseStyle,
      ...variantStyles[variant],
    };
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={[getCardStyle(), style]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[getCardStyle(), style]}>{children}</View>;
};
