/**
 * Order Card Component
 * Displays order summary with status and details
 */

import { format } from 'date-fns';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { BorderRadius, Colors, Spacing, Typography } from '../theme';
import { Order, OrderStatus } from '../types';
import { Card } from './Card';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onPress }) => {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  const getStatusColor = (status: OrderStatus): string => {
    switch (status) {
      case OrderStatus.PENDING:
        return colors.warning;
      case OrderStatus.CONFIRMED:
      case OrderStatus.PREPARING:
        return colors.info;
      case OrderStatus.READY:
      case OrderStatus.DELIVERED:
        return colors.success;
      case OrderStatus.CANCELLED:
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusText = (status: OrderStatus): string => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.orderNumber, { color: colors.text }]}>
            {order.orderNumber}
          </Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>
            {format(new Date(order.createdAt), 'MMM dd, yyyy • hh:mm a')}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
            {getStatusText(order.status)}
          </Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.divider }]} />

      <View style={styles.details}>
        <Text style={[styles.restaurant, { color: colors.text }]}>
          {order.restaurantName}
        </Text>
        {order.tableNumber && (
          <Text style={[styles.table, { color: colors.textSecondary }]}>
            Table: {order.tableNumber}
          </Text>
        )}
      </View>

      <View style={styles.items}>
        <Text style={[styles.itemsText, { color: colors.textSecondary }]}>
          {order.items.length} item{order.items.length > 1 ? 's' : ''}
        </Text>
        <Text style={[styles.total, { color: colors.primary }]}>
          ${order.total.toFixed(2)}
        </Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  orderNumber: {
    ...Typography.styles.h6,
    fontWeight: Typography.fontWeight.bold,
  },
  date: {
    ...Typography.styles.caption,
    marginTop: Spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    ...Typography.styles.caption,
    fontWeight: Typography.fontWeight.semiBold,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  details: {
    marginBottom: Spacing.md,
  },
  restaurant: {
    ...Typography.styles.body1,
    fontWeight: Typography.fontWeight.medium,
  },
  table: {
    ...Typography.styles.body2,
    marginTop: Spacing.xs,
  },
  items: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemsText: {
    ...Typography.styles.body2,
  },
  total: {
    ...Typography.styles.h5,
    fontWeight: Typography.fontWeight.bold,
  },
});
