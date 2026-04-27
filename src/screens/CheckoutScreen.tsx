import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Input } from '../components';
import apiService from '../services/api';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';

const CheckoutScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { colorScheme } = useThemeStore();
  const { items, total, clearCart } = useCartStore();
  const colors = Colors[colorScheme];
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const order = await apiService.createOrder({
        items,
        total,
        paymentMethod,
        restaurantId: '1',
        tableNumber: 'T-12',
      } as any);
      clearCart();
      Alert.alert('Success', 'Order placed successfully!');
      navigation.navigate('OrderTracking', { orderId: order.data.id });
    } catch (error) {
      Alert.alert('Error', 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Checkout</Text>
        
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
          <Button title="💳 Credit Card" onPress={() => setPaymentMethod('card')} variant={paymentMethod === 'card' ? 'primary' : 'outline'} fullWidth />
          <Button title="💵 Cash" onPress={() => setPaymentMethod('cash')} variant={paymentMethod === 'cash' ? 'primary' : 'outline'} fullWidth style={{ marginTop: Spacing.sm }} />
        </Card>

        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Special Instructions</Text>
          <Input placeholder="Add any special requests..." multiline numberOfLines={3} />
        </Card>

        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Summary</Text>
          <Text style={[styles.total, { color: colors.primary }]}>Total: ${total.toFixed(2)}</Text>
        </Card>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card }]}>
        <Button title="Place Order" onPress={handlePlaceOrder} loading={loading} fullWidth />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.lg },
  title: { ...Typography.styles.h3, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.lg },
  section: { marginBottom: Spacing.lg },
  sectionTitle: { ...Typography.styles.h6, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.md },
  total: { ...Typography.styles.h4, fontWeight: Typography.fontWeight.bold },
  footer: { padding: Spacing.lg, borderTopWidth: 1, borderTopColor: '#E0E0E0' },
});

export default CheckoutScreen;
