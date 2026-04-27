import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components';
import apiService from '../services/api';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';
import { Order, OrderStatus } from '../types';

const OrderTrackingScreen: React.FC<{ route: any }> = ({ route }) => {
  const { orderId } = route.params;
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrder();
    const interval = setInterval(loadOrder, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadOrder = async () => {
    const response = await apiService.getOrder(orderId);
    setOrder(response.data);
  };

  if (!order) return null;

  const statuses = [
    { key: OrderStatus.PENDING, label: 'Order Placed', icon: '📝' },
    { key: OrderStatus.CONFIRMED, label: 'Confirmed', icon: '✅' },
    { key: OrderStatus.PREPARING, label: 'Preparing', icon: '👨‍🍳' },
    { key: OrderStatus.READY, label: 'Ready', icon: '🔔' },
    { key: OrderStatus.DELIVERED, label: 'Delivered', icon: '✨' },
  ];

  const currentIndex = statuses.findIndex(s => s.key === order.status);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Order Tracking</Text>
        <Text style={[styles.orderNumber, { color: colors.textSecondary }]}>{order.orderNumber}</Text>

        <Card style={styles.timeline}>
          {statuses.map((status, index) => (
            <View key={status.key} style={styles.timelineItem}>
              <View style={[styles.timelineIcon, { backgroundColor: index <= currentIndex ? colors.primary : colors.border }]}>
                <Text style={styles.icon}>{status.icon}</Text>
              </View>
              <View style={styles.timelineContent}>
                <Text style={[styles.statusLabel, { color: index <= currentIndex ? colors.text : colors.textSecondary }]}>
                  {status.label}
                </Text>
              </View>
              {index < statuses.length - 1 && (
                <View style={[styles.timelineLine, { backgroundColor: index < currentIndex ? colors.primary : colors.border }]} />
              )}
            </View>
          ))}
        </Card>

        <Card style={styles.details}>
          <Text style={[styles.detailsTitle, { color: colors.text }]}>Order Details</Text>
          {order.items.map((item) => (
            <View key={item.id} style={styles.item}>
              <Text style={[styles.itemName, { color: colors.text }]}>{item.quantity}x {item.menuItem.name}</Text>
              <Text style={[styles.itemPrice, { color: colors.textSecondary }]}>${(item.menuItem.price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>${order.total.toFixed(2)}</Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.lg },
  title: { ...Typography.styles.h3, fontWeight: Typography.fontWeight.bold },
  orderNumber: { ...Typography.styles.body2, marginBottom: Spacing.xl },
  timeline: { marginBottom: Spacing.lg },
  timelineItem: { position: 'relative', paddingLeft: 60, marginBottom: Spacing.lg },
  timelineIcon: { position: 'absolute', left: 0, width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  icon: { fontSize: 24 },
  timelineContent: {},
  statusLabel: { ...Typography.styles.body1, fontWeight: Typography.fontWeight.semiBold },
  timelineLine: { position: 'absolute', left: 24, top: 50, width: 2, height: 40 },
  details: {},
  detailsTitle: { ...Typography.styles.h6, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.md },
  item: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.sm },
  itemName: { ...Typography.styles.body1 },
  itemPrice: { ...Typography.styles.body1 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.md, paddingTop: Spacing.md, borderTopWidth: 1 },
  totalLabel: { ...Typography.styles.h6, fontWeight: Typography.fontWeight.bold },
  totalValue: { ...Typography.styles.h6, fontWeight: Typography.fontWeight.bold },
});

export default OrderTrackingScreen;
