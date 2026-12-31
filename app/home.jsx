import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import BottomNavigation from './components/BottomNavigation';
import { useTheme } from '../context/ThemeContext';
import {
  dialNumber,
  smsNumber,
  useEmergency,
} from '../context/EmergencyContext';
import { Fonts, LAYOUT } from '../constants/theme';

const SAFETY_TIPS = [
  {
    id: 't1',
    code: '01',
    title: 'Stay Calm & Assess',
    description:
      'Take one steady breath, identify immediate hazards, and move to a secure position before dialing.',
  },
  {
    id: 't2',
    code: '02',
    title: 'Confirm Your Location',
    description:
      'Note nearby landmarks, floor level, or street intersections so dispatchers can route units rapidly.',
  },
  {
    id: 't3',
    code: '03',
    title: 'Keep Lines Open',
    description:
      'Stay connected with the operator and keep trusted contacts alerted via quick SMS.',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { contacts, updates, hotlines } = useEmergency();

  const featuredContacts = contacts.slice(0, 3);
  const topAlert = updates[0];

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
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <View style={styles.eyebrowRow}>
              <View
                style={[styles.pulseDot, { backgroundColor: theme.sos }]}
              />
              <Text style={[styles.eyebrow, { color: theme.sosBright }]}>
                EMERGENCY RESPONSE
              </Text>
            </View>
            <Text style={[styles.brandTitle, { color: theme.text }]}>
              SOS <Text style={{ color: theme.accent }}>Emergency.</Text>
            </Text>
          </View>

          <Pressable
            onPress={() => router.push('/updates')}
            style={({ pressed }) => [
              styles.bellBadge,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.borderStrong,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="View safety updates"
          >
            <Feather name="bell" size={18} color={theme.accent} />
            <View
              style={[styles.bellIndicator, { backgroundColor: theme.sos }]}
            />
          </Pressable>
        </View>

        {/* Primary SOS Trigger Hero */}
        <View
          style={[
            styles.sosHeroCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.sosBorder,
            },
          ]}
        >
          <View style={styles.sosHeroTop}>
            <View style={styles.sosHeroTextCol}>
              <Text style={[styles.heroMonoTag, { color: theme.sosBright }]}>
                SOSBOTTON.JSX · HAPTIC
              </Text>
              <Text style={[styles.heroTitle, { color: theme.text }]}>
                10-Second SOS Trigger
              </Text>
              <Text style={[styles.heroDesc, { color: theme.subtext }]}>
                Starts a 500ms haptic countdown before dialing 911 emergency
                dispatch.
              </Text>
            </View>

            <Pressable
              onPress={() => router.push('/sosBOTTON')}
              style={({ pressed }) => [
                styles.ringPreview,
                {
                  backgroundColor: theme.sosCore,
                  borderColor: theme.sos,
                  transform: [{ scale: pressed ? 0.96 : 1 }],
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Launch 10 second SOS countdown"
            >
              <Text style={styles.ringPreviewNum}>10</Text>
              <Text
                style={[styles.ringPreviewUnit, { color: theme.sosSoftText }]}
              >
                SEC
              </Text>
            </Pressable>
          </View>

          <View style={styles.heroBtnRow}>
            <Pressable
              onPress={() => router.push('/sosBOTTON')}
              style={({ pressed }) => [
                styles.sosPrimaryBtn,
                {
                  backgroundColor: theme.sos,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Activate SOS Countdown"
            >
              <Feather name="alert-circle" size={16} color="#ffffff" />
              <Text style={styles.sosPrimaryBtnText}>
                ACTIVATE SOS COUNTDOWN
              </Text>
            </Pressable>
          </View>
        </View>

        {/* System Ready Strip */}
        <Pressable
          onPress={() => router.push('/hotlines')}
          style={({ pressed }) => [
            styles.readyStrip,
            {
              backgroundColor: theme.readySurface,
              borderColor: theme.accentBorder,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <View style={styles.readyLeft}>
            <View
              style={[styles.readyDot, { backgroundColor: theme.accent }]}
            />
            <View>
              <Text style={[styles.readyMono, { color: theme.accent }]}>
                SYSTEM READY · {hotlines.length} LINES ONLINE
              </Text>
              <Text style={[styles.readyTitle, { color: theme.text }]}>
                All Hotlines Available
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.readyArrow,
              { backgroundColor: theme.accent },
            ]}
          >
            <Feather
              name="arrow-up-right"
              size={16}
              color={theme.accentInk}
            />
          </View>
        </Pressable>

        {/* Quick Actions Grid */}
        <View style={styles.quickRow}>
          {[
            {
              label: '911 CALL',
              icon: 'phone-call',
              tone: theme.sos,
              onPress: () => dialNumber('911', '911 Emergency'),
            },
            {
              label: 'HOTLINES',
              icon: 'radio',
              tone: theme.accent,
              onPress: () => router.push('/hotlines'),
            },
            {
              label: 'CONTACTS',
              icon: 'users',
              tone: theme.secondary,
              onPress: () => router.push('/contacts'),
            },
            {
              label: 'MED ID',
              icon: 'credit-card',
              tone: theme.amber,
              onPress: () => router.push('/profile'),
            },
          ].map((action) => (
            <Pressable
              key={action.label}
              onPress={action.onPress}
              style={({ pressed }) => [
                styles.quickTile,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.borderStrong,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Feather name={action.icon} size={18} color={action.tone} />
              <Text style={[styles.quickLabel, { color: theme.textSecondary }]}>
                {action.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Trusted Contacts Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionEyebrow, { color: theme.accent }]}>
            TRUSTED CONTACTS
          </Text>
          <Pressable onPress={() => router.push('/contacts')}>
            <Text style={[styles.sectionLink, { color: theme.secondary }]}>
              VIEW ALL
            </Text>
          </Pressable>
        </View>

        {featuredContacts.map((contact, idx) => {
          const isPrimary = idx === 0;
          return (
            <View
              key={contact.id}
              style={[
                styles.contactCard,
                {
                  backgroundColor: theme.surface,
                  borderColor: isPrimary
                    ? theme.accentBorder
                    : theme.borderStrong,
                },
              ]}
            >
              <View style={styles.contactLeft}>
                <View
                  style={[
                    styles.contactBadge,
                    {
                      backgroundColor:
                        contact.tone === 'blue'
                          ? theme.secondarySurface
                          : contact.tone === 'coral'
                          ? theme.coralSurface
                          : theme.accentSurface,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.contactBadgeText,
                      {
                        color:
                          contact.tone === 'blue'
                            ? theme.secondary
                            : contact.tone === 'coral'
                            ? theme.coral
                            : theme.accent,
                      },
                    ]}
                  >
                    {contact.code}
                  </Text>
                </View>

                <View style={styles.contactInfo}>
                  <Text style={[styles.contactName, { color: theme.text }]}>
                    {contact.label}
                  </Text>
                  <Text style={[styles.contactSub, { color: theme.subtext }]}>
                    {contact.name} · {contact.role}
                  </Text>
                </View>
              </View>

              <View style={styles.contactActions}>
                <Pressable
                  onPress={() => smsNumber(contact.phone)}
                  style={[
                    styles.msgBtn,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                    },
                  ]}
                  accessibilityLabel={`Message ${contact.name}`}
                >
                  <Feather
                    name="message-square"
                    size={14}
                    color={theme.subtext}
                  />
                </Pressable>

                <Pressable
                  onPress={() => dialNumber(contact.phone, contact.name)}
                  style={[
                    styles.goBtn,
                    {
                      backgroundColor: isPrimary
                        ? theme.accent
                        : theme.surfaceChip,
                      borderColor: isPrimary
                        ? theme.accent
                        : theme.borderStrong,
                    },
                  ]}
                  accessibilityLabel={`Call ${contact.name}`}
                >
                  <Text
                    style={[
                      styles.goBtnText,
                      {
                        color: isPrimary ? theme.accentInk : theme.accent,
                      },
                    ]}
                  >
                    GO
                  </Text>
                </Pressable>
              </View>
            </View>
          );
        })}

        {/* Active Advisory Preview */}
        {topAlert ? (
          <>
            <View style={[styles.sectionHeader, { marginTop: 10 }]}>
              <Text style={[styles.sectionEyebrow, { color: theme.amber }]}>
                ALERT FEED
              </Text>
              <Pressable onPress={() => router.push('/updates')}>
                <Text style={[styles.sectionLink, { color: theme.secondary }]}>
                  SAFETY STATUS
                </Text>
              </Pressable>
            </View>

            <Pressable
              onPress={() => router.push('/updates')}
              style={[
                styles.advisoryCard,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.borderStrong,
                },
              ]}
            >
              <View style={styles.advisoryTop}>
                <Text style={[styles.advisoryTag, { color: theme.amber }]}>
                  {topAlert.eyebrow}
                </Text>
                <Text style={[styles.advisoryTime, { color: theme.muted }]}>
                  {topAlert.time}
                </Text>
              </View>
              <Text style={[styles.advisoryTitle, { color: theme.text }]}>
                {topAlert.title}
              </Text>
              <Text style={[styles.advisoryDesc, { color: theme.subtext }]}>
                {topAlert.desc}
              </Text>
            </Pressable>
          </>
        ) : null}

        {/* Safety Protocol Tips */}
        <View style={[styles.sectionHeader, { marginTop: 10 }]}>
          <Text style={[styles.sectionEyebrow, { color: theme.secondary }]}>
            RESPONSE PROTOCOL
          </Text>
          <Text style={[styles.sectionLink, { color: theme.muted }]}>
            FIELD GUIDE
          </Text>
        </View>

        {SAFETY_TIPS.map((tip) => (
          <View
            key={tip.id}
            style={[
              styles.tipCard,
              {
                backgroundColor: theme.surface,
                borderColor: theme.borderStrong,
              },
            ]}
          >
            <Text style={[styles.tipCode, { color: theme.accent }]}>
              {tip.code}
            </Text>
            <View style={styles.tipBody}>
              <Text style={[styles.tipTitle, { color: theme.text }]}>
                {tip.title}
              </Text>
              <Text style={[styles.tipDesc, { color: theme.subtext }]}>
                {tip.description}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <BottomNavigation currentScreen="Home" />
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
    marginBottom: 18,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  pulseDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 7,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  brandTitle: {
    fontFamily: Fonts.sans,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  bellBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellIndicator: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  sosHeroCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
  },
  sosHeroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sosHeroTextCol: {
    flex: 1,
    marginRight: 14,
  },
  heroMonoTag: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.3,
    marginBottom: 6,
  },
  heroTitle: {
    fontFamily: Fonts.sans,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  heroDesc: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 18,
  },
  ringPreview: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff3b5c',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  ringPreviewNum: {
    fontFamily: Fonts.sans,
    fontSize: 26,
    fontWeight: '800',
    color: '#ffffff',
  },
  ringPreviewUnit: {
    fontFamily: Fonts.mono,
    fontSize: 9,
    letterSpacing: 1.4,
  },
  heroBtnRow: {
    width: '100%',
  },
  sosPrimaryBtn: {
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosPrimaryBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.6,
    color: '#ffffff',
    marginLeft: 8,
  },
  readyStrip: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  readyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  readyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  readyMono: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  readyTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
  },
  readyArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quickTile: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 3,
  },
  quickLabel: {
    fontFamily: Fonts.mono,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginTop: 7,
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
  sectionLink: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  contactBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactBadgeText: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '800',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  contactSub: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  contactActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  msgBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  goBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  advisoryCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  advisoryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  advisoryTag: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.3,
  },
  advisoryTime: {
    fontFamily: Fonts.mono,
    fontSize: 10,
  },
  advisoryTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 5,
  },
  advisoryDesc: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 18,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  tipCode: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    marginRight: 12,
    marginTop: 2,
  },
  tipBody: {
    flex: 1,
  },
  tipTitle: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  tipDesc: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 18,
  },
});
