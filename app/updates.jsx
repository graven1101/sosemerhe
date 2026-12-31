import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavigation from './components/BottomNavigation';
import { useTheme } from '../context/ThemeContext';
import { useEmergency } from '../context/EmergencyContext';
import { Fonts, LAYOUT } from '../constants/theme';

function getAlertTone(level, theme) {
  const key = String(level || '').toLowerCase();
  if (key === 'urgent') {
    return {
      eyebrowColor: theme.sosBright,
      pillBg: theme.sosSurface,
      pillBorder: theme.sosBorder,
      pillText: theme.sosBright,
    };
  }
  if (key === 'advisory') {
    return {
      eyebrowColor: theme.amber,
      pillBg: theme.amberSurface,
      pillBorder: theme.amberBorder,
      pillText: theme.amber,
    };
  }
  if (key === 'resolved') {
    return {
      eyebrowColor: theme.accent,
      pillBg: theme.accentSurface,
      pillBorder: theme.accentBorder,
      pillText: theme.accent,
    };
  }
  return {
    eyebrowColor: theme.secondary,
    pillBg: theme.secondarySurface,
    pillBorder: theme.secondaryBorder,
    pillText: theme.secondary,
  };
}

const UpdateCard = ({ item, theme }) => {
  const palette = getAlertTone(item.level, theme);

  return (
    <View
      style={[
        styles.alertCard,
        {
          backgroundColor: theme.surface,
          borderColor: theme.borderStrong,
        },
      ]}
    >
      <View style={styles.alertTopRow}>
        <Text style={[styles.alertEyebrow, { color: palette.eyebrowColor }]}>
          {item.eyebrow}
        </Text>
        <View
          style={[
            styles.levelPill,
            {
              backgroundColor: palette.pillBg,
              borderColor: palette.pillBorder,
            },
          ]}
        >
          <Text style={[styles.levelPillText, { color: palette.pillText }]}>
            {item.level.toUpperCase()}
          </Text>
        </View>
      </View>

      <Text style={[styles.alertTitle, { color: theme.text }]}>
        {item.title}
      </Text>
      <Text style={[styles.alertDesc, { color: theme.subtext }]}>
        {item.desc}
      </Text>

      <View style={styles.alertFooter}>
        <View style={styles.locationRow}>
          <Feather name="map-pin" size={12} color={theme.muted} />
          <Text style={[styles.footerMeta, { color: theme.muted }]}>
            {item.location}
          </Text>
        </View>
        <Text style={[styles.footerMeta, { color: theme.muted }]}>
          {item.time}
        </Text>
      </View>
    </View>
  );
};

const CenterCard = ({ center, theme, onNavigateHotlines }) => {
  const isFull = center.status === 'Full';

  return (
    <View
      style={[
        styles.centerCard,
        {
          backgroundColor: theme.surface,
          borderColor: theme.borderStrong,
        },
      ]}
    >
      <View style={styles.centerHeader}>
        <View style={styles.centerLeft}>
          <View
            style={[
              styles.centerBadge,
              {
                backgroundColor: isFull ? theme.sosSurface : theme.accentSurface,
              },
            ]}
          >
            <Text
              style={[
                styles.centerBadgeText,
                { color: isFull ? theme.sosBright : theme.accent },
              ]}
            >
              {center.code}
            </Text>
          </View>
          <View style={styles.centerTitleWrap}>
            <Text style={[styles.centerName, { color: theme.text }]}>
              {center.name}
            </Text>
            <Text style={[styles.centerAddress, { color: theme.subtext }]}>
              {center.address}
            </Text>
          </View>
        </View>

        <Text style={[styles.distanceMono, { color: theme.secondary }]}>
          {center.distance}
        </Text>
      </View>

      <View
        style={[
          styles.centerBottom,
          { borderTopColor: theme.border },
        ]}
      >
        <View style={styles.statusGroup}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: isFull ? theme.sos : theme.accent },
            ]}
          />
          <Text
            style={[
              styles.statusLabel,
              { color: isFull ? theme.sosBright : theme.accent },
            ]}
          >
            {center.status.toUpperCase()}
          </Text>
          <Text style={[styles.centerNote, { color: theme.muted }]}>
            · {center.note}
          </Text>
        </View>

        <Pressable
          onPress={onNavigateHotlines}
          style={({ pressed }) => [
            styles.routeChip,
            {
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.borderStrong,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Text style={[styles.routeChipText, { color: theme.textSecondary }]}>
            LINES
          </Text>
          <Feather name="arrow-up-right" size={13} color={theme.accent} />
        </Pressable>
      </View>
    </View>
  );
};

export default function UpdatesScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { updates, centers } = useEmergency();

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
        {/* Header matching sos-2.svg Phone 2 */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.eyebrow, { color: theme.secondary }]}>
              UPDATES &amp; STATUS
            </Text>
            <Text style={[styles.title, { color: theme.text }]}>
              Safety Status
            </Text>
          </View>

          <Pressable
            onPress={() => router.push('/profile')}
            style={[
              styles.idShortcut,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.accentBorder,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Open Medical and ID Card"
          >
            <Text style={[styles.idShortcutText, { color: theme.accent }]}>
              ID
            </Text>
          </Pressable>
        </View>

        {/* System Ready Banner matching sos-2.svg */}
        <View
          style={[
            styles.readyBanner,
            {
              backgroundColor: theme.readySurface,
              borderColor: theme.accentBorder,
            },
          ]}
        >
          <View style={styles.readyEyebrowRow}>
            <View
              style={[styles.readyDot, { backgroundColor: theme.accent }]}
            />
            <Text style={[styles.readyEyebrow, { color: theme.accent }]}>
              SYSTEM READY
            </Text>
          </View>
          <Text style={[styles.readyHeadline, { color: theme.text }]}>
            All Hotlines Available
          </Text>
          <Text style={[styles.readySub, { color: theme.subtext }]}>
            Emergency routes configured
          </Text>
        </View>

        {/* Alert Feed */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionEyebrow, { color: theme.amber }]}>
            LIVE ADVISORIES
          </Text>
          <Text style={[styles.sectionCount, { color: theme.muted }]}>
            {updates.length} ACTIVE
          </Text>
        </View>

        {updates.map((item) => (
          <UpdateCard key={item.id} item={item} theme={theme} />
        ))}

        {/* Evacuation Centers */}
        <View style={[styles.sectionHeader, { marginTop: 10 }]}>
          <Text style={[styles.sectionEyebrow, { color: theme.secondary }]}>
            EVACUATION CENTERS
          </Text>
          <Text style={[styles.sectionCount, { color: theme.muted }]}>
            RELIEF SHELTERS
          </Text>
        </View>

        {centers.map((center) => (
          <CenterCard
            key={center.id}
            center={center}
            theme={theme}
            onNavigateHotlines={() => router.push('/hotlines')}
          />
        ))}
      </ScrollView>

      <BottomNavigation currentScreen="Updates" />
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
    alignItems: 'center',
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
  idShortcut: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  idShortcutText: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '800',
  },
  readyBanner: {
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 20,
  },
  readyEyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  readyDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    marginRight: 9,
  },
  readyEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  readyHeadline: {
    fontFamily: Fonts.sans,
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  readySub: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
  },
  sectionCount: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1,
  },
  alertCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  alertTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.3,
  },
  levelPill: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  levelPillText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  alertTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  alertDesc: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  alertFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerMeta: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    marginLeft: 5,
  },
  centerCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  centerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  centerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  centerBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  centerBadgeText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
  },
  centerTitleWrap: {
    flex: 1,
  },
  centerName: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  centerAddress: {
    fontFamily: Fonts.sans,
    fontSize: 12,
  },
  distanceMono: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  centerBottom: {
    borderTopWidth: 1,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 6,
  },
  statusLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  centerNote: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    marginLeft: 4,
    flexShrink: 1,
  },
  routeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  routeChipText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginRight: 4,
  },
});
