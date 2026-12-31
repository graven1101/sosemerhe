import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  Vibration,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Svg, { Circle } from 'react-native-svg';
import { dialNumber, smsNumber, useEmergency } from '../context/EmergencyContext';
import { Fonts, LAYOUT } from '../constants/theme';

const START_COUNT = 10;
const RING_SIZE = 236;
const STROKE_WIDTH = 10;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function EmergencySOS() {
  const router = useRouter();
  const { contacts, hapticEnabled, autoSmsEnabled } = useEmergency();
  const [count, setCount] = useState(START_COUNT);
  const [running, setRunning] = useState(true);
  const [dispatched, setDispatched] = useState(false);

  const intervalRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let loop;
    if (running && count > 0) {
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 520,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 0,
            duration: 480,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
    } else {
      pulseAnim.setValue(0);
    }
    return () => {
      if (loop) loop.stop();
    };
  }, [running, count, pulseAnim]);

  useEffect(() => {
    if (running) {
      if (hapticEnabled) {
        Vibration.vibrate(500);
      }
      intervalRef.current = setInterval(() => {
        setCount((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            Vibration.cancel();
            setRunning(false);
            setDispatched(true);
            dialNumber('911', 'Emergency Dispatch');
            return 0;
          }
          if (hapticEnabled) {
            Vibration.vibrate(500);
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(intervalRef.current);
      Vibration.cancel();
    };
  }, [running, hapticEnabled]);

  const navigateBackSafely = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home');
    }
  };

  const onStop = () => {
    setRunning(false);
    setDispatched(false);
    clearInterval(intervalRef.current);
    Vibration.cancel();
    setCount(START_COUNT);
    navigateBackSafely();
  };

  const onEmergencyCall = () => {
    clearInterval(intervalRef.current);
    Vibration.cancel();
    setRunning(false);
    setDispatched(true);
    dialNumber('911', 'Emergency Services');
  };

  const onAlertPrimaryContact = () => {
    const primary = contacts[0];
    if (primary) {
      smsNumber(
        primary.phone,
        'SOS EMERGENCY: Countdown triggered on my device. Please check my location or call immediately.'
      );
    }
  };

  const progress = count === 0 ? 1 : Math.max(0.08, count / START_COUNT);
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  const auraScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.96, 1.07],
  });
  const auraOpacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.1, 0.24],
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="light" backgroundColor="#080a0e" />

      <View style={styles.shell}>
        {/* Top bar */}
        <View style={styles.topRow}>
          <Pressable
            onPress={onStop}
            style={({ pressed }) => [styles.backChip, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Cancel SOS and go back"
          >
            <Feather name="chevron-left" size={18} color="#e6edf3" />
            <Text style={styles.backChipText}>HUB</Text>
          </Pressable>

          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveBadgeText}>
              {dispatched ? 'LINE ENGAGED' : '911 STANDBY'}
            </Text>
          </View>
        </View>

        {/* Header */}
        <View style={styles.headerBlock}>
          <Text style={styles.eyebrow}>
            {dispatched ? 'DISPATCH TRIGGERED' : 'SOS ACTIVATED'}
          </Text>
          <Text style={styles.title}>
            {dispatched ? 'Dialing · 911' : 'Hold On · Calling'}
          </Text>
        </View>

        {/* Pulsing Countdown Ring */}
        <View style={styles.ringStage}>
          <Animated.View
            style={[
              styles.outerAura,
              {
                opacity: auraOpacity,
                transform: [{ scale: auraScale }],
              },
            ]}
          />

          <View style={styles.svgWrap}>
            <Svg width={RING_SIZE} height={RING_SIZE}>
              <Circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RADIUS}
                stroke="#3b1d25"
                strokeWidth={STROKE_WIDTH}
                fill="none"
              />
              <Circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RADIUS}
                stroke="#ff3b5c"
                strokeWidth={STROKE_WIDTH}
                strokeLinecap="round"
                strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                strokeDashoffset={strokeDashoffset}
                fill="none"
                rotation="-90"
                origin={`${RING_SIZE / 2}, ${RING_SIZE / 2}`}
              />
            </Svg>

            <View style={styles.innerCore}>
              <Text style={styles.countText}>{count}</Text>
              <Text style={styles.secondsText}>
                {dispatched ? 'CALLING' : 'SECONDS'}
              </Text>
            </View>
          </View>
        </View>

        {/* Status telemetry */}
        <View style={styles.telemetryBlock}>
          <Text style={styles.telemetryText}>
            {hapticEnabled
              ? 'VIBRATION ACTIVE · 500ms PULSE'
              : 'SILENT MODE · VISUAL COUNTDOWN'}
          </Text>
          {autoSmsEnabled && contacts[0] ? (
            <Pressable onPress={onAlertPrimaryContact} style={styles.smsChip}>
              <Feather name="send" size={12} color="#a8ff5a" />
              <Text style={styles.smsChipText}>
                SMS ALERT READY · {contacts[0].label.toUpperCase()}
              </Text>
            </Pressable>
          ) : null}
        </View>

        {/* Primary & Secondary Actions */}
        <View style={styles.actions}>
          <Pressable
            onPress={onEmergencyCall}
            style={({ pressed }) => [
              styles.emergencyBtn,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Place Emergency Call immediately"
          >
            <Text style={styles.emergencyBtnText}>EMERGENCY CALL</Text>
          </Pressable>

          <Pressable
            onPress={onStop}
            style={({ pressed }) => [styles.stopBtn, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Stop SOS Countdown"
          >
            <Text style={styles.stopBtnText}>STOP COUNTDOWN</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#080a0e',
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: LAYOUT.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131720',
    borderWidth: 1,
    borderColor: '#262f3b',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  backChipText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
    color: '#e6edf3',
    marginLeft: 4,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a0e13',
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 92, 0.42)',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#ff3b5c',
    marginRight: 7,
  },
  liveBadgeText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.4,
    color: '#ff9eb0',
  },
  headerBlock: {
    alignItems: 'center',
    marginTop: 8,
  },
  eyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    letterSpacing: 2.4,
    color: '#ff6b81',
    marginBottom: 8,
  },
  title: {
    fontFamily: Fonts.sans,
    fontSize: 28,
    fontWeight: '800',
    color: '#f5f8fb',
    letterSpacing: -0.5,
  },
  ringStage: {
    width: 276,
    height: 276,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerAura: {
    position: 'absolute',
    width: 272,
    height: 272,
    borderRadius: 136,
    backgroundColor: '#ff3b5c',
  },
  svgWrap: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCore: {
    position: 'absolute',
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: '#1a0e13',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 59, 92, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff3b5c',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
  countText: {
    fontFamily: Fonts.sans,
    fontSize: 78,
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: 84,
  },
  secondsText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 2,
    color: '#ff9eb0',
    marginTop: 2,
  },
  telemetryBlock: {
    alignItems: 'center',
  },
  telemetryText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 1.2,
    color: '#9baab8',
  },
  smsChip: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#122117',
    borderWidth: 1,
    borderColor: 'rgba(168, 255, 90, 0.34)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  smsChipText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.1,
    color: '#a8ff5a',
    marginLeft: 6,
  },
  actions: {
    width: '100%',
  },
  emergencyBtn: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ff3b5c',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#ff3b5c',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.38,
    shadowRadius: 16,
    elevation: 8,
  },
  emergencyBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#ffffff',
  },
  stopBtn: {
    width: '100%',
    height: 52,
    borderRadius: 26,
    backgroundColor: '#1b151a',
    borderWidth: 1,
    borderColor: '#4a313a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#e6edf3',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
});
