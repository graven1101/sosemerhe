import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { dialNumber } from '../context/EmergencyContext';
import { Fonts, LAYOUT } from '../constants/theme';

const SERVICES = [
  { code: 'PD', title: 'Call Police Dispatch', number: '911' },
  { code: 'MD', title: 'Call Ambulance / EMS', number: '911' },
  { code: 'FD', title: 'Call Fire Department', number: '911' },
];

export default function EmergencyScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: theme.background }]}
      edges={['top', 'bottom']}
    >
      <View style={styles.shell}>
        <Pressable
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace('/home')
          }
          style={[
            styles.backBtn,
            {
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.borderStrong,
            },
          ]}
        >
          <Feather name="chevron-left" size={18} color={theme.text} />
          <Text style={[styles.backText, { color: theme.textSecondary }]}>
            BACK
          </Text>
        </Pressable>

        <Text style={[styles.eyebrow, { color: theme.sosBright }]}>
          EMERGENCY.JSX · DIRECT DISPATCH
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>
          Emergency Services
        </Text>

        <View style={styles.list}>
          {SERVICES.map((svc) => (
            <Pressable
              key={svc.code}
              onPress={() => dialNumber(svc.number, svc.title)}
              style={({ pressed }) => [
                styles.serviceBtn,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.sosBorder,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
            >
              <View
                style={[
                  styles.codeCircle,
                  { backgroundColor: theme.sosSurface },
                ]}
              >
                <Text style={[styles.codeText, { color: theme.sos }]}>
                  {svc.code}
                </Text>
              </View>
              <View style={styles.serviceBody}>
                <Text style={[styles.serviceTitle, { color: theme.text }]}>
                  {svc.title}
                </Text>
                <Text style={[styles.serviceNum, { color: theme.subtext }]}>
                  DIRECT LINE · {svc.number}
                </Text>
              </View>
              <View style={[styles.callPill, { backgroundColor: theme.sos }]}>
                <Text style={styles.callPillText}>CALL</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  backBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 18,
  },
  backText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.2,
    marginLeft: 4,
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
    marginBottom: 20,
  },
  list: {
    width: '100%',
  },
  serviceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  codeCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  codeText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
  },
  serviceBody: {
    flex: 1,
  },
  serviceTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  serviceNum: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  callPill: {
    height: 34,
    borderRadius: 17,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callPillText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 1,
  },
});
