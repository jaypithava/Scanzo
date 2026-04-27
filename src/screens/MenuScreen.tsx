import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input, MenuItemCard } from '../components';
import apiService from '../services/api';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';
import { Category, MenuItem } from '../types';

const MenuScreen: React.FC = () => {
  const { colorScheme } = useThemeStore();
  const { addItem } = useCartStore();
  const colors = Colors[colorScheme];
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [categoriesRes, itemsRes] = await Promise.all([
      apiService.getCategories('1'),
      apiService.getMenuItems('1'),
    ]);
    setCategories(categoriesRes.data);
    setItems(itemsRes.data);
  };

  const filteredItems = items.filter(item => {
    const matchesCategory = !selectedCategory || item.categoryId === selectedCategory;
    const matchesSearch = !searchQuery || item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Menu</Text>
      <Input
        placeholder="Search dishes..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        containerStyle={styles.search}
      />
      <FlatList
        horizontal
        data={[{ id: 'all', name: 'All' }, ...categories]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.categoryChip, selectedCategory === item.id && { backgroundColor: colors.primary }]}
            onPress={() => setSelectedCategory(item.id === 'all' ? null : item.id)}
          >
            <Text style={[styles.categoryText, selectedCategory === item.id && { color: '#FFF' }]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
        style={styles.categories}
        showsHorizontalScrollIndicator={false}
      />
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuItemCard item={item} onPress={() => {}} onAddToCart={() => addItem(item)} />
        )}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { ...Typography.styles.h3, fontWeight: Typography.fontWeight.bold, padding: Spacing.lg },
  search: { paddingHorizontal: Spacing.lg },
  categories: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  categoryChip: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: 20, backgroundColor: '#E0E0E0', marginRight: Spacing.sm },
  categoryText: { ...Typography.styles.body2 },
  list: { padding: Spacing.lg },
});

export default MenuScreen;
