import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components';
import apiService from '../services/api';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';
import { MenuItem } from '../types';

const MenuDetailScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const { itemId } = route.params;
  const { colorScheme } = useThemeStore();
  const { addItem } = useCartStore();
  const colors = Colors[colorScheme];
  const [item, setItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadItem();
  }, []);

  const loadItem = async () => {
    const response = await apiService.getMenuItem(itemId);
    setItem(response.data);
  };

  if (!item) return null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.content}>
          <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.price, { color: colors.primary }]}>${item.price.toFixed(2)}</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>{item.description}</Text>
          
          <View style={styles.badges}>
            {item.isVegetarian && <View style={styles.badge}><Text>🌱 Vegetarian</Text></View>}
            {item.isSpicy && <View style={styles.badge}><Text>🌶️ Spicy</Text></View>}
          </View>

          <View style={styles.quantityContainer}>
            <Text style={[styles.label, { color: colors.text }]}>Quantity</Text>
            <View style={styles.quantityControls}>
              <Button title="-" onPress={() => setQuantity(Math.max(1, quantity - 1))} />
              <Text style={[styles.quantity, { color: colors.text }]}>{quantity}</Text>
              <Button title="+" onPress={() => setQuantity(quantity + 1)} />
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={[styles.footer, { backgroundColor: colors.card }]}>
        <Button
          title={`Add to Cart - $${(item.price * quantity).toFixed(2)}`}
          onPress={() => {
            addItem(item, quantity);
            navigation.goBack();
          }}
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: 300 },
  content: { padding: Spacing.lg },
  name: { ...Typography.styles.h3, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.sm },
  price: { ...Typography.styles.h4, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.md },
  description: { ...Typography.styles.body1, marginBottom: Spacing.lg },
  badges: { flexDirection: 'row', marginBottom: Spacing.lg },
  badge: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, backgroundColor: '#F0F0F0', borderRadius: 20, marginRight: Spacing.sm },
  quantityContainer: { marginBottom: Spacing.lg },
  label: { ...Typography.styles.h6, marginBottom: Spacing.sm },
  quantityControls: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  quantity: { ...Typography.styles.h5, marginHorizontal: Spacing.lg },
  footer: { padding: Spacing.lg, borderTopWidth: 1, borderTopColor: '#E0E0E0' },
});

export default MenuDetailScreen;
