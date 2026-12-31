import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { Fonts, LAYOUT } from '../constants/theme';

export default function SignInScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: theme.background }]}
      edges={['top', 'bottom']}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand Hero matching portfolio standard */}
          <View style={styles.brandBlock}>
            <View
              style={[
                styles.logoBadge,
                {
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.accentBorder,
                },
              ]}
            >
              <Text style={[styles.logoText, { color: theme.text }]}>
                R<Text style={{ color: theme.accent }}>G</Text>
              </Text>
            </View>

            <View
              style={[
                styles.eyebrowPill,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.sosBorder,
                },
              ]}
            >
              <View style={[styles.redDot, { backgroundColor: theme.sos }]} />
              <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>
                EMERGENCY RESPONSE
              </Text>
            </View>

            <Text style={[styles.brandTitle, { color: theme.text }]}>
              SOS <Text style={{ color: theme.accent }}>Emergency.</Text>
            </Text>
            <Text style={[styles.brandSub, { color: theme.subtext }]}>
              10-second haptic SOS countdown with one-tap hotline dialing &amp;
              rapid alerts.
            </Text>
          </View>

          {/* Zero-Friction Instant SOS Bypass */}
          <View
            style={[
              styles.bypassCard,
              {
                backgroundColor: theme.sosCore,
                borderColor: theme.sosBorder,
              },
            ]}
          >
            <View style={styles.bypassHeader}>
              <Text style={[styles.bypassTag, { color: theme.sosBright }]}>
                IMMEDIATE DISTRESS ACCESS
              </Text>
              <Text style={[styles.bypassSub, { color: theme.sosSoftText }]}>
                NO SIGN-IN REQUIRED
              </Text>
            </View>

            <View style={styles.bypassButtons}>
              <Pressable
                onPress={() => router.push('/sosBOTTON')}
                style={({ pressed }) => [
                  styles.instantSosBtn,
                  {
                    backgroundColor: theme.sos,
                    opacity: pressed ? 0.88 : 1,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Trigger 10-second SOS immediately"
              >
                <Feather name="alert-circle" size={16} color="#ffffff" />
                <Text style={styles.instantSosText}>10s SOS TRIGGER</Text>
              </Pressable>

              <Pressable
                onPress={() => router.push('/hotlines')}
                style={({ pressed }) => [
                  styles.linesBtn,
                  {
                    backgroundColor: theme.surface,
                    borderColor: theme.borderStrong,
                    opacity: pressed ? 0.88 : 1,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Open Emergency Hotlines"
              >
                <Feather name="phone-call" size={15} color={theme.accent} />
                <Text
                  style={[styles.linesBtnText, { color: theme.textSecondary }]}
                >
                  HOTLINES
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Responder Hub Sign-In Card */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.surface,
                borderColor: theme.borderStrong,
              },
            ]}
          >
            <Text style={[styles.formTitle, { color: theme.text }]}>
              Responder &amp; Safety Hub
            </Text>
            <Text style={[styles.formSub, { color: theme.subtext }]}>
              Sign in to sync trusted contacts, medical ID, and local alerts.
            </Text>

            <Text style={[styles.label, { color: theme.subtext }]}>
              EMAIL ADDRESS
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="sophia.r@example.com"
              placeholderTextColor={theme.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={[styles.label, { color: theme.subtext }]}>
              PASSCODE
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
              placeholder="••••••••"
              placeholderTextColor={theme.muted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Pressable
              onPress={() => router.replace('/home')}
              style={({ pressed }) => [
                styles.primaryBtn,
                {
                  backgroundColor: theme.accent,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Continue to Emergency Hub"
            >
              <Text
                style={[styles.primaryBtnText, { color: theme.accentInk }]}
              >
                OPEN EMERGENCY HUB
              </Text>
              <Feather name="arrow-right" size={16} color={theme.accentInk} />
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 32,
  },
  brandBlock: {
    marginBottom: 20,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoText: {
    fontFamily: Fonts.sans,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },
  redDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 8,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.6,
  },
  brandTitle: {
    fontFamily: Fonts.sans,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 8,
  },
  brandSub: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 21,
  },
  bypassCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },
  bypassHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bypassTag: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  bypassSub: {
    fontFamily: Fonts.mono,
    fontSize: 9,
    letterSpacing: 1,
  },
  bypassButtons: {
    flexDirection: 'row',
  },
  instantSosBtn: {
    flex: 1.35,
    height: 46,
    borderRadius: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  instantSosText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#ffffff',
    marginLeft: 7,
  },
  linesBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linesBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginLeft: 7,
  },
  card: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 20,
  },
  formTitle: {
    fontFamily: Fonts.sans,
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 4,
  },
  formSub: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 16,
  },
  label: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.2,
    marginBottom: 6,
    marginTop: 6,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 14,
    fontFamily: Fonts.sans,
    fontSize: 14,
    marginBottom: 8,
  },
  primaryBtn: {
    marginTop: 12,
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginRight: 8,
  },
});
