import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, CategoryCard, MenuItemCard } from '../components';
import apiService from '../services/api';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';
import { Category, MenuItem, RootStackParamList } from '../types';

type Props = { navigation: NativeStackNavigationProp<RootStackParamList> };

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { colorScheme } = useThemeStore();
  const { user } = useAuthStore();
  const { addItem, itemCount } = useCartStore();
  const colors = Colors[colorScheme];
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [categoriesRes, itemsRes] = await Promise.all([
        apiService.getCategories('1'),
        apiService.getMenuItems('1'),
      ]);
      setCategories(categoriesRes.data);
      setFeaturedItems(itemsRes.data.slice(0, 5));
    } catch (error) {
      console.error('Failed to load data', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>Hello,</Text>
            <Text style={[styles.name, { color: colors.text }]}>{user?.name || 'Guest'}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Cart' as any)}>
            <View style={[styles.cartButton, { backgroundColor: colors.primary }]}>
              <Text style={styles.cartIcon}>🛒</Text>
              {itemCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{itemCount}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* QR Scanner Button */}
        <Button
          title="📷 Scan QR Code to Order"
          onPress={() => navigation.navigate('QRScanner' as any)}
          size="large"
          fullWidth
          style={styles.scanButton}
        />

        {/* Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Categories</Text>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CategoryCard
                category={item}
                onPress={() => navigation.navigate('Menu' as any)}
              />
            )}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* Featured Items */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Dishes</Text>
          {featuredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onPress={() => navigation.navigate('MenuDetail' as any, { itemId: item.id })}
              onAddToCart={() => addItem(item)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: Spacing.lg },
  greeting: { ...Typography.styles.body1 },
  name: { ...Typography.styles.h4, fontWeight: Typography.fontWeight.bold },
  cartButton: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  cartIcon: { fontSize: 24 },
  cartBadge: { position: 'absolute', top: -5, right: -5, backgroundColor: '#FF3B30', borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  cartBadgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  scanButton: { marginHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  section: { padding: Spacing.lg },
  sectionTitle: { ...Typography.styles.h5, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.md },
});

export default HomeScreen;
