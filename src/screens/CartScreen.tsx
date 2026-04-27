import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card } from '../components';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';

const CartScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { colorScheme } = useThemeStore();
  const { items, subtotal, tax, total, updateQuantity, removeItem } = useCartStore();
  const colors = Colors[colorScheme];

  if (items.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={[styles.emptyText, { color: colors.text }]}>Your cart is empty</Text>
          <Button title="Browse Menu" onPress={() => navigation.navigate('Main')} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.close, { color: colors.text }]}>✕</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Cart ({items.length})</Text>
        <View style={{ width: 32 }} />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.item}>
            <Image source={{ uri: item.menuItem.image }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={[styles.itemName, { color: colors.text }]}>{item.menuItem.name}</Text>
              <Text style={[styles.itemPrice, { color: colors.primary }]}>${item.menuItem.price.toFixed(2)}</Text>
              <View style={styles.quantityControls}>
                <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                  <Text style={styles.controlButton}>-</Text>
                </TouchableOpacity>
                <Text style={[styles.quantity, { color: colors.text }]}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                  <Text style={styles.controlButton}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity onPress={() => removeItem(item.id)}>
              <Text style={styles.remove}>🗑️</Text>
            </TouchableOpacity>
          </Card>
        )}
        contentContainerStyle={styles.list}
      />

      <View style={[styles.footer, { backgroundColor: colors.card }]}>
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Tax</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>${tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>${total.toFixed(2)}</Text>
          </View>
        </View>
        <Button title="Proceed to Checkout" onPress={() => navigation.navigate('Checkout')} fullWidth />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.lg },
  close: { fontSize: 32 },
  title: { ...Typography.styles.h4, fontWeight: Typography.fontWeight.bold },
  list: { padding: Spacing.lg },
  item: { flexDirection: 'row', marginBottom: Spacing.md, padding: Spacing.md },
  itemImage: { width: 80, height: 80, borderRadius: 8 },
  itemDetails: { flex: 1, marginLeft: Spacing.md },
  itemName: { ...Typography.styles.body1, fontWeight: Typography.fontWeight.semiBold },
  itemPrice: { ...Typography.styles.h6, marginTop: Spacing.xs },
  quantityControls: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.sm },
  controlButton: { fontSize: 24, paddingHorizontal: Spacing.md },
  quantity: { ...Typography.styles.body1, marginHorizontal: Spacing.sm },
  remove: { fontSize: 24 },
  footer: { padding: Spacing.lg, borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  summary: { marginBottom: Spacing.md },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.sm },
  summaryLabel: { ...Typography.styles.body1 },
  summaryValue: { ...Typography.styles.body1 },
  totalRow: { marginTop: Spacing.sm, paddingTop: Spacing.sm, borderTopWidth: 1, borderTopColor: '#E0E0E0' },
  totalLabel: { ...Typography.styles.h5, fontWeight: Typography.fontWeight.bold },
  totalValue: { ...Typography.styles.h5, fontWeight: Typography.fontWeight.bold },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyIcon: { fontSize: 64, marginBottom: Spacing.lg },
  emptyText: { ...Typography.styles.h5, marginBottom: Spacing.xl },
});

export default CartScreen;
