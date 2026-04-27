import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OrderCard } from '../components';
import apiService from '../services/api';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';
import { Order } from '../types';

const OrdersScreen: React.FC = () => {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const response = await apiService.getOrders('1');
    setOrders(response.data);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>My Orders</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OrderCard order={item} onPress={() => {}} />}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { ...Typography.styles.h3, fontWeight: Typography.fontWeight.bold, padding: Spacing.lg },
  list: { padding: Spacing.lg },
});

export default OrdersScreen;
