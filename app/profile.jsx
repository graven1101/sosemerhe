import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavigation from './components/BottomNavigation';
import { useTheme } from '../context/ThemeContext';
import {
  dialNumber,
  smsNumber,
  useEmergency,
} from '../context/EmergencyContext';
import { Fonts, LAYOUT } from '../constants/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const { isDarkMode, toggleDarkMode, theme } = useTheme();
  const {
    profile,
    updateProfile,
    contacts,
    pushEnabled,
    setPushEnabled,
    hapticEnabled,
    setHapticEnabled,
    autoSmsEnabled,
    setAutoSmsEnabled,
  } = useEmergency();

  const [editVisible, setEditVisible] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftPhone, setDraftPhone] = useState(profile.phone);
  const [draftBlood, setDraftBlood] = useState(profile.bloodType);
  const [draftAllergies, setDraftAllergies] = useState(profile.allergies);

  const openEditModal = () => {
    setDraftName(profile.name);
    setDraftPhone(profile.phone);
    setDraftBlood(profile.bloodType);
    setDraftAllergies(profile.allergies);
    setEditVisible(true);
  };

  const saveEdit = () => {
    updateProfile({
      name: draftName.trim() || profile.name,
      phone: draftPhone.trim() || profile.phone,
      bloodType: draftBlood.trim() || profile.bloodType,
      allergies: draftAllergies.trim() || profile.allergies,
    });
    setEditVisible(false);
  };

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
            <Text style={[styles.eyebrow, { color: theme.secondary }]}>
              PROFILE.JSX
            </Text>
            <Text style={[styles.title, { color: theme.text }]}>
              Responder ID
            </Text>
          </View>

          <Pressable
            onPress={openEditModal}
            style={({ pressed }) => [
              styles.editPill,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.accentBorder,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Feather name="edit-2" size={13} color={theme.accent} />
            <Text style={[styles.editPillText, { color: theme.accent }]}>
              EDIT ID
            </Text>
          </Pressable>
        </View>

        {/* Medical & ID Card matching sos-2.svg Phone 2 */}
        <View
          style={[
            styles.idCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.borderStrong,
            },
          ]}
        >
          <Text style={[styles.cardEyebrow, { color: theme.secondary }]}>
            PROFILE.JSX · MEDICAL ID
          </Text>

          <View style={styles.idHeroRow}>
            <View
              style={[
                styles.idCircle,
                {
                  backgroundColor: theme.surfaceChip,
                  borderColor: theme.accentBorder,
                },
              ]}
            >
              <Text style={[styles.idCircleText, { color: theme.accent }]}>
                ID
              </Text>
            </View>

            <View style={styles.idHeroText}>
              <Text style={[styles.idTitle, { color: theme.text }]}>
                Medical &amp; ID Card
              </Text>
              <Text style={[styles.idSub, { color: theme.muted }]}>
                Ready for responders · {profile.name}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.responderBadge,
              {
                backgroundColor: theme.readySurface,
                borderColor: theme.accentBorder,
              },
            ]}
          >
            <Feather name="award" size={13} color={theme.accent} />
            <Text style={[styles.responderBadgeText, { color: theme.accent }]}>
              {profile.badge.toUpperCase()}
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.kvRow}>
            <Text style={[styles.kvKey, { color: theme.subtext }]}>
              BLOOD TYPE · ALLERGIES
            </Text>
            <Text style={[styles.kvVal, { color: theme.textSecondary }]}>
              {profile.bloodType} · {profile.allergies}
            </Text>
          </View>

          <View style={styles.kvRow}>
            <Text style={[styles.kvKey, { color: theme.subtext }]}>
              NAVIGATION
            </Text>
            <Text style={[styles.kvVal, { color: theme.accent }]}>
              Expo Router
            </Text>
          </View>

          <View style={styles.kvRow}>
            <Text style={[styles.kvKey, { color: theme.subtext }]}>
              PLATFORM
            </Text>
            <Text style={[styles.kvVal, { color: theme.textSecondary }]}>
              Android · iOS
            </Text>
          </View>
        </View>

        {/* Contact Information */}
        <View
          style={[
            styles.panelCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.borderStrong,
            },
          ]}
        >
          <Text style={[styles.panelEyebrow, { color: theme.accent }]}>
            DISPATCH CONTACT DETAILS
          </Text>

          <View style={styles.infoRow}>
            <Feather name="mail" size={16} color={theme.subtext} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              {profile.email}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Feather name="phone" size={16} color={theme.subtext} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              {profile.phone}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Feather name="map-pin" size={16} color={theme.subtext} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              {profile.address}
            </Text>
          </View>
        </View>

        {/* Synced Emergency Contacts */}
        <View
          style={[
            styles.panelCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.borderStrong,
            },
          ]}
        >
          <View style={styles.panelHeaderRow}>
            <Text style={[styles.panelEyebrow, { color: theme.accent }]}>
              SYNCED SOS CONTACTS
            </Text>
            <Pressable onPress={() => router.push('/contacts')}>
              <Text style={[styles.manageLink, { color: theme.secondary }]}>
                MANAGE
              </Text>
            </Pressable>
          </View>

          {contacts.slice(0, 3).map((contact, idx) => (
            <View
              key={contact.id}
              style={[
                styles.contactRow,
                idx > 0 && {
                  borderTopWidth: 1,
                  borderTopColor: theme.border,
                },
              ]}
            >
              <View style={styles.contactLeft}>
                <View
                  style={[
                    styles.miniCode,
                    { backgroundColor: theme.surfaceChip },
                  ]}
                >
                  <Text style={[styles.miniCodeText, { color: theme.accent }]}>
                    {contact.code}
                  </Text>
                </View>
                <View>
                  <Text style={[styles.contactName, { color: theme.text }]}>
                    {contact.name}
                  </Text>
                  <Text style={[styles.contactRole, { color: theme.subtext }]}>
                    {contact.label} · {contact.role}
                  </Text>
                </View>
              </View>

              <View style={styles.contactBtnRow}>
                <Pressable
                  onPress={() => dialNumber(contact.phone, contact.name)}
                  style={[
                    styles.smallIconBtn,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                    },
                  ]}
                >
                  <Feather name="phone" size={14} color={theme.accent} />
                </Pressable>
                <Pressable
                  onPress={() => smsNumber(contact.phone)}
                  style={[
                    styles.smallIconBtn,
                    {
                      backgroundColor: theme.canvasDeep,
                      borderColor: theme.borderStrong,
                    },
                  ]}
                >
                  <Feather
                    name="message-circle"
                    size={14}
                    color={theme.secondary}
                  />
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        {/* App Settings */}
        <View
          style={[
            styles.panelCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.borderStrong,
            },
          ]}
        >
          <Text style={[styles.panelEyebrow, { color: theme.secondary }]}>
            SAFETY &amp; DEVICE PREFERENCES
          </Text>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Feather name="bell" size={16} color={theme.subtext} />
              <Text style={[styles.settingLabel, { color: theme.text }]}>
                Emergency Push Alerts
              </Text>
            </View>
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{
                false: theme.switchTrackOff,
                true: theme.accent,
              }}
              thumbColor={pushEnabled ? theme.accentInk : theme.switchThumbOff}
            />
          </View>

          <View
            style={[
              styles.settingRow,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}
          >
            <View style={styles.settingLeft}>
              <Feather name="activity" size={16} color={theme.subtext} />
              <Text style={[styles.settingLabel, { color: theme.text }]}>
                500ms Haptic SOS Pulse
              </Text>
            </View>
            <Switch
              value={hapticEnabled}
              onValueChange={setHapticEnabled}
              trackColor={{
                false: theme.switchTrackOff,
                true: theme.sos,
              }}
              thumbColor="#ffffff"
            />
          </View>

          <View
            style={[
              styles.settingRow,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}
          >
            <View style={styles.settingLeft}>
              <Feather name="send" size={16} color={theme.subtext} />
              <Text style={[styles.settingLabel, { color: theme.text }]}>
                Quick SMS Dispatch Chip
              </Text>
            </View>
            <Switch
              value={autoSmsEnabled}
              onValueChange={setAutoSmsEnabled}
              trackColor={{
                false: theme.switchTrackOff,
                true: theme.accent,
              }}
              thumbColor={
                autoSmsEnabled ? theme.accentInk : theme.switchThumbOff
              }
            />
          </View>

          <View
            style={[
              styles.settingRow,
              { borderTopWidth: 1, borderTopColor: theme.border },
            ]}
          >
            <View style={styles.settingLeft}>
              <Feather name="moon" size={16} color={theme.subtext} />
              <Text style={[styles.settingLabel, { color: theme.text }]}>
                Midnight Slate Dark Theme
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleDarkMode}
              trackColor={{
                false: theme.switchTrackOff,
                true: theme.accent,
              }}
              thumbColor={isDarkMode ? theme.accentInk : theme.switchThumbOff}
            />
          </View>
        </View>

        {/* Sign Out */}
        <Pressable
          onPress={() => router.replace('/')}
          style={({ pressed }) => [
            styles.signOutBtn,
            {
              backgroundColor: theme.surface,
              borderColor: theme.sosBorder,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Feather name="log-out" size={16} color={theme.sosBright} />
          <Text style={[styles.signOutText, { color: theme.sosBright }]}>
            LOCK &amp; RETURN TO SIGN-IN
          </Text>
        </Pressable>
      </ScrollView>

      {/* Edit Medical ID Modal */}
      <Modal
        visible={editVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: theme.surface,
                borderColor: theme.borderStrong,
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Update Medical &amp; ID Card
              </Text>
              <Pressable onPress={() => setEditVisible(false)}>
                <Feather name="x" size={20} color={theme.subtext} />
              </Pressable>
            </View>

            <Text style={[styles.fieldLabel, { color: theme.subtext }]}>
              RESPONDER / HOLDER NAME
            </Text>
            <TextInput
              value={draftName}
              onChangeText={setDraftName}
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
            />

            <Text style={[styles.fieldLabel, { color: theme.subtext }]}>
              EMERGENCY CALLBACK PHONE
            </Text>
            <TextInput
              value={draftPhone}
              onChangeText={setDraftPhone}
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
            />

            <Text style={[styles.fieldLabel, { color: theme.subtext }]}>
              BLOOD TYPE
            </Text>
            <TextInput
              value={draftBlood}
              onChangeText={setDraftBlood}
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
            />

            <Text style={[styles.fieldLabel, { color: theme.subtext }]}>
              ALLERGIES / MEDICAL NOTES
            </Text>
            <TextInput
              value={draftAllergies}
              onChangeText={setDraftAllergies}
              style={[
                styles.input,
                {
                  backgroundColor: theme.canvasDeep,
                  borderColor: theme.borderStrong,
                  color: theme.text,
                },
              ]}
            />

            <Pressable
              onPress={saveEdit}
              style={[styles.saveBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.saveBtnText, { color: theme.accentInk }]}>
                SAVE MEDICAL ID
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <BottomNavigation currentScreen="Profile" />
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
  editPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  editPillText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginLeft: 6,
  },
  idCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
  },
  cardEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.3,
    marginBottom: 14,
  },
  idHeroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  idCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  idCircleText: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '800',
  },
  idHeroText: {
    flex: 1,
  },
  idTitle: {
    fontFamily: Fonts.sans,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 3,
  },
  idSub: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  responderBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 16,
  },
  responderBadgeText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginLeft: 6,
  },
  divider: {
    height: 1,
    width: '100%',
    marginBottom: 14,
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  kvKey: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 0.6,
  },
  kvVal: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  panelCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },
  panelHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  panelEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.3,
    marginBottom: 12,
  },
  manageLink: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  },
  infoText: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    marginLeft: 12,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  miniCode: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  miniCodeText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  contactName: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  contactRole: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  contactBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  settingLabel: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 12,
  },
  signOutBtn: {
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  signOutText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginLeft: 8,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 10, 15, 0.78)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    borderRadius: 22,
    borderWidth: 1,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontFamily: Fonts.sans,
    fontSize: 19,
    fontWeight: '800',
  },
  fieldLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.2,
    marginTop: 8,
    marginBottom: 6,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
  saveBtn: {
    marginTop: 18,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
});
