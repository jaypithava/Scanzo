/**
 * Menu Item Card Component
 * Displays menu item with image, details, and add to cart action
 */

import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { BorderRadius, Colors, Shadows, Spacing, Typography } from '../theme';
import { MenuItem } from '../types';
import { Card } from './Card';

interface MenuItemCardProps {
  item: MenuItem;
  onPress: () => void;
  onAddToCart?: () => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  onPress,
  onAddToCart,
}) => {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  return (
    <Card style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.badges}>
            {item.isVegetarian && <Text style={styles.badge}>🌱</Text>}
            {item.isSpicy && <Text style={styles.badge}>🌶️</Text>}
          </View>
        </View>
        
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
          {item.description}
        </Text>
        
        <View style={styles.footer}>
          <View>
            <Text style={[styles.price, { color: colors.primary }]}>
              ${item.price.toFixed(2)}
            </Text>
            <View style={styles.rating}>
              <Text style={styles.ratingText}>⭐ {item.rating}</Text>
              <Text style={[styles.reviewCount, { color: colors.textTertiary }]}>
                ({item.reviewCount})
              </Text>
            </View>
          </View>
          
          {onAddToCart && (
            <TouchableOpacity
              style={[styles.addButton, { backgroundColor: colors.primary }]}
              onPress={(e) => {
                e.stopPropagation();
                onAddToCart();
              }}
            >
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {!item.isAvailable && (
          <View style={[styles.unavailable, { backgroundColor: colors.overlay }]}>
            <Text style={styles.unavailableText}>Currently Unavailable</Text>
          </View>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  name: {
    ...Typography.styles.h5,
    flex: 1,
  },
  badges: {
    flexDirection: 'row',
    marginLeft: Spacing.sm,
  },
  badge: {
    fontSize: 16,
    marginLeft: Spacing.xs,
  },
  description: {
    ...Typography.styles.body2,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    ...Typography.styles.h4,
    fontWeight: Typography.fontWeight.bold,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  ratingText: {
    ...Typography.styles.caption,
    marginRight: Spacing.xs,
  },
  reviewCount: {
    ...Typography.styles.caption,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: Typography.fontWeight.bold,
  },
  unavailable: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.lg,
  },
  unavailableText: {
    color: '#FFFFFF',
    ...Typography.styles.h5,
    fontWeight: Typography.fontWeight.bold,
  },
});
