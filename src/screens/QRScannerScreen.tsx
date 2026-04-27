import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';

const QRScannerScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { colorScheme } = useThemeStore();
  const { setRestaurant } = useCartStore();
  const colors = Colors[colorScheme];

  const handleScan = () => {
    // Simulate QR scan
    setRestaurant('1', 'T-12');
    Alert.alert('Success', 'Table T-12 scanned successfully!', [
      { text: 'View Menu', onPress: () => navigation.navigate('Main') },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.close, { color: colors.text }]}>✕</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <View style={[styles.scanArea, { borderColor: colors.primary }]} />
        <Text style={[styles.title, { color: colors.text }]}>Scan QR Code</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Point your camera at the QR code on your table
        </Text>
        <TouchableOpacity onPress={handleScan} style={[styles.button, { backgroundColor: colors.primary }]}>
          <Text style={styles.buttonText}>Simulate Scan (Demo)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: Spacing.lg },
  close: { fontSize: 32 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.lg },
  scanArea: { width: 250, height: 250, borderWidth: 3, borderRadius: 20, marginBottom: Spacing.xl },
  title: { ...Typography.styles.h3, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.sm },
  subtitle: { ...Typography.styles.body1, textAlign: 'center', marginBottom: Spacing.xl },
  button: { paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderRadius: 25 },
  buttonText: { color: '#FFF', ...Typography.styles.button },
});

export default QRScannerScreen;
