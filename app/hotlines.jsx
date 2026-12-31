import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import BottomNavigation from './components/BottomNavigation';
import { useTheme } from '../context/ThemeContext';
import { dialNumber, useEmergency } from '../context/EmergencyContext';
import { Fonts, LAYOUT } from '../constants/theme';

function getTonePalette(tone, theme) {
  switch (tone) {
    case 'sos':
      return {
        badgeBg: theme.sosSurface,
        badgeText: theme.sos,
        callBg: theme.sos,
        callBorder: theme.sos,
        callText: '#ffffff',
      };
    case 'blue':
      return {
        badgeBg: theme.surfaceChip,
        badgeText: theme.secondary,
        callBg: theme.secondaryCallBg,
        callBorder: theme.secondaryBorder,
        callText: theme.secondary,
      };
    case 'lime':
      return {
        badgeBg: theme.accentSurface,
        badgeText: theme.accent,
        callBg: theme.readySurface,
        callBorder: theme.accentBorder,
        callText: theme.accent,
      };
    default:
      return {
        badgeBg: theme.amberSurface,
        badgeText: theme.amber,
        callBg: theme.amberSurface,
        callBorder: theme.amberBorder,
        callText: theme.amber,
      };
  }
}

const HotlineItem = ({ item, theme }) => {
  const palette = getTonePalette(item.tone, theme);

  const handleCall = () => {
    dialNumber(item.dial || item.number, item.name);
  };

  return (
    <Pressable
      onPress={handleCall}
      style={({ pressed }) => [
        styles.hotlineCard,
        {
          backgroundColor: theme.surface,
          borderColor: theme.borderStrong,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Call ${item.name} at ${item.number}`}
    >
      <View style={styles.leftRow}>
        <View style={[styles.codeCircle, { backgroundColor: palette.badgeBg }]}>
          <Text style={[styles.codeText, { color: palette.badgeText }]}>
            {item.code}
          </Text>
        </View>

        <View style={styles.textBlock}>
          <Text style={[styles.hotlineName, { color: theme.text }]}>
            {item.name}
          </Text>
          <Text style={[styles.hotlineNumber, { color: theme.subtext }]}>
            {item.number}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={handleCall}
        style={({ pressed }) => [
          styles.callPill,
          {
            backgroundColor: palette.callBg,
            borderColor: palette.callBorder,
            opacity: pressed ? 0.84 : 1,
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Dial ${item.number}`}
      >
        <Text style={[styles.callPillText, { color: palette.callText }]}>
          CALL
        </Text>
      </Pressable>
    </Pressable>
  );
};

export default function HotlinesScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { hotlines } = useEmergency();

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header matching sos-1.svg Phone 2 */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.eyebrow, { color: theme.accent }]}>
              HOTLINES.JSX
            </Text>
            <Text style={[styles.title, { color: theme.text }]}>
              Emergency Lines
            </Text>
          </View>

          <Pressable
            onPress={() => router.push('/sosBOTTON')}
            style={({ pressed }) => [
              styles.sosMiniBtn,
              {
                backgroundColor: theme.sosSurface,
                borderColor: theme.sosBorder,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Trigger 10-second SOS countdown"
          >
            <View style={[styles.sosMiniDot, { backgroundColor: theme.sos }]} />
            <Text style={[styles.sosMiniText, { color: theme.sosBright }]}>
              SOS
            </Text>
          </Pressable>
        </View>

        {/* Status strip */}
        <View
          style={[
            styles.directStrip,
            {
              backgroundColor: theme.readySurface,
              borderColor: theme.accentBorder,
            },
          ]}
        >
          <Feather name="phone-outgoing" size={14} color={theme.accent} />
          <Text style={[styles.directStripText, { color: theme.subtext }]}>
            ONE-TAP DIRECT DIALING ·{' '}
            <Text style={{ color: theme.accent }}>TEL: LINKING READY</Text>
          </Text>
        </View>

        {/* Hotline Directory */}
        <View style={styles.listWrap}>
          {hotlines.map((hotline) => (
            <HotlineItem key={hotline.id} item={hotline} theme={theme} />
          ))}
        </View>
      </ScrollView>

      <BottomNavigation currentScreen="Hotlines" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 112,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  title: {
    fontFamily: Fonts.sans,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  sosMiniBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 4,
  },
  sosMiniDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 6,
  },
  sosMiniText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  directStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  directStripText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 0.6,
    marginLeft: 8,
  },
  listWrap: {
    width: '100%',
  },
  hotlineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 12,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  codeCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  codeText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  textBlock: {
    flex: 1,
  },
  hotlineName: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  hotlineNumber: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    letterSpacing: 0.4,
  },
  callPill: {
    minWidth: 66,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callPillText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
});
