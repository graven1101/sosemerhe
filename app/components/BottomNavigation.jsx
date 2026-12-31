import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { Fonts, LAYOUT } from '../../constants/theme';

const NAV_ITEMS = [
  { key: 'Home', label: 'HOME', href: '/home', icon: 'home' },
  { key: 'Hotlines', label: 'LINES', href: '/hotlines', icon: 'phone-call' },
  { key: 'Contacts', label: 'CONTACTS', href: '/contacts', icon: 'users' },
  { key: 'Updates', label: 'STATUS', href: '/updates', icon: 'shield' },
  { key: 'Profile', label: 'ID', href: '/profile', icon: 'user' },
];

const BottomNavigation = ({ currentScreen }) => {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { bottom: Math.max(insets.bottom, 10) + 6 },
      ]}
    >
      <View
        style={[
          styles.dock,
          {
            backgroundColor: theme.surfaceElevated,
            borderColor: theme.borderStrong,
          },
        ]}
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            (currentScreen && currentScreen.toLowerCase() === item.key.toLowerCase()) ||
            pathname === item.href;

          return (
            <Pressable
              key={item.key}
              onPress={() => router.push(item.href)}
              style={styles.navItem}
              accessibilityRole="button"
              accessibilityLabel={item.key}
            >
              <View
                style={[
                  styles.iconWrap,
                  isActive && { backgroundColor: theme.accentSoft },
                ]}
              >
                <Feather
                  name={item.icon}
                  size={18}
                  color={isActive ? theme.accent : theme.muted}
                />
              </View>
              <Text
                style={[
                  styles.navLabel,
                  { color: isActive ? theme.accent : theme.muted },
                ]}
              >
                {item.label}
              </Text>
              <View
                style={[
                  styles.activeDot,
                  { backgroundColor: isActive ? theme.accent : 'transparent' },
                ]}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
    zIndex: 1000,
  },
  dock: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth - 32,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.38,
    shadowRadius: 20,
    elevation: 14,
  },
  navItem: {
    flex: 1,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 38,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLabel: {
    fontFamily: Fonts.mono,
    fontSize: 9,
    letterSpacing: 0.8,
    marginTop: 2,
  },
  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginTop: 3,
  },
});

export default BottomNavigation;