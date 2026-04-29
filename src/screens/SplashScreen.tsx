/**
 * Splash Screen
 * Initial loading screen with app branding
 */

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { Colors, Spacing, Typography } from '../theme';
import { RootStackParamList } from '../types';

type SplashScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const { colorScheme } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const colors = Colors[colorScheme];

  useEffect(() => {
    // Simulate loading and check authentication
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigation.replace('Main');
      } else {
        navigation.replace('Login');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isAuthenticated, navigation]);

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <Text style={styles.logo}>🍽️</Text>
      <Text style={styles.title}>Restaurant QR Ordering</Text>
      <Text style={styles.subtitle}>Scan. Order. Enjoy.</Text>
      <ActivityIndicator
        size="large"
        color="#FFFFFF"
        style={styles.loader}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 80,
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.styles.h1,
    color: '#FFFFFF',
    fontWeight: Typography.fontWeight.bold,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.styles.h6,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  loader: {
    marginTop: Spacing.xl,
  },
});

export default SplashScreen;
