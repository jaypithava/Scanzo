/**
 * Category Card Component
 * Displays food category with image and item count
 */

import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { BorderRadius, Colors, Shadows, Spacing, Typography } from '../theme';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
  onPress: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onPress }) => {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.card, { backgroundColor: colors.card }, Shadows.md]}>
        {category.image ? (
          <Image source={{ uri: category.image }} style={styles.image} />
        ) : (
          <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
            <Text style={styles.icon}>{category.icon}</Text>
          </View>
        )}
        <View style={styles.overlay} />
        <View style={styles.content}>
          <Text style={styles.name}>{category.name}</Text>
          <Text style={styles.count}>{category.itemCount} items</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 160,
    marginRight: Spacing.md,
  },
  card: {
    height: 120,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  iconContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 48,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
  },
  name: {
    ...Typography.styles.h6,
    color: '#FFFFFF',
    fontWeight: Typography.fontWeight.bold,
  },
  count: {
    ...Typography.styles.caption,
    color: '#FFFFFF',
    marginTop: Spacing.xs,
  },
});
