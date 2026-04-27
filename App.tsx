/**
 * Scanzo - Restaurant QR Ordering App
 * Production-ready React Native starter kit
 * 
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useThemeStore } from './src/store/themeStore';

function App() {
  const systemColorScheme = useColorScheme();
  const { colorScheme, setTheme } = useThemeStore();

  useEffect(() => {
    // Sync with system theme on mount
    if (systemColorScheme) {
      setTheme(systemColorScheme);
    }
  }, [systemColorScheme]);

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default App;
