import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { EmergencyProvider } from '../context/EmergencyContext';
import { ensureWebFonts } from '../constants/theme';

function RootStack() {
  const { isDarkMode, theme } = useTheme();

  useEffect(() => {
    ensureWebFonts();
  }, []);

  return (
    <>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} backgroundColor={theme.background} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.background },
          animation: 'fade',
        }}
      />
    </>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <EmergencyProvider>
          <RootStack />
        </EmergencyProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
