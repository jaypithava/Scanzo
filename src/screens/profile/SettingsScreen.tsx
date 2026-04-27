import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../store/themeStore';
import { Colors, Spacing, Typography } from '../../theme';

const SettingsScreen: React.FC = () => {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Coming soon...</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg },
  title: { ...Typography.styles.h3, fontWeight: Typography.fontWeight.bold, marginBottom: Spacing.sm },
  subtitle: { ...Typography.styles.body1 },
});

export default SettingsScreen;
