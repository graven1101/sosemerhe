import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import BottomNavigation from './components/BottomNavigation';
import { useTheme } from '../context/ThemeContext';
import {
  dialNumber,
  smsNumber,
  useEmergency,
} from '../context/EmergencyContext';
import { Fonts, LAYOUT } from '../constants/theme';

function getContactPalette(tone, isPrimary, theme) {
  if (tone === 'blue') {
    return {
      cardBorder: theme.borderStrong,
      avatarBg: theme.secondarySurface,
      avatarText: theme.secondary,
      goBg: theme.surfaceChip,
      goBorder: theme.secondaryBorder,
      goText: theme.secondary,
    };
  }
  if (tone === 'coral') {
    return {
      cardBorder: theme.borderStrong,
      avatarBg: theme.coralSurface,
      avatarText: theme.coral,
      goBg: theme.surfaceChip,
      goBorder: theme.coralBorder,
      goText: theme.coral,
    };
  }
  return {
    cardBorder: isPrimary ? theme.accentBorder : theme.borderStrong,
    avatarBg: theme.accentSurface,
    avatarText: theme.accent,
    goBg: isPrimary ? theme.accent : theme.surfaceChip,
    goBorder: isPrimary ? theme.accent : theme.accentBorder,
    goText: isPrimary ? theme.accentInk : theme.accent,
  };
}

const ContactCard = ({ item, index, theme }) => {
  const isPrimary = index === 0 && item.tone === 'lime';
  const palette = getContactPalette(item.tone, isPrimary, theme);

  return (
    <View
      style={[
        styles.contactCard,
        {
          backgroundColor: theme.surface,
          borderColor: palette.cardBorder,
        },
      ]}
    >
      <View style={styles.leftRow}>
        <View style={[styles.avatarCircle, { backgroundColor: palette.avatarBg }]}>
          <Text style={[styles.avatarCode, { color: palette.avatarText }]}>
            {item.code}
          </Text>
        </View>

        <View style={styles.infoWrap}>
          <Text style={[styles.contactTitle, { color: theme.text }]}>
            {item.label}
          </Text>
          <Text style={[styles.contactMeta, { color: theme.subtext }]}>
            {item.role} · {item.name}
          </Text>
        </View>
      </View>

      <View style={styles.rightActions}>
        <Pressable
          onPress={() =>
            smsNumber(
              item.phone,
              `SOS EMERGENCY: Alert sent to ${item.name}. Please respond immediately.`
            )
          }
          style={({ pressed }) => [
            styles.smsIconBtn,
            {
              backgroundColor: theme.canvasDeep,
              borderColor: theme.borderStrong,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Send emergency SMS to ${item.label}`}
        >
          <Feather name="message-square" size={14} color={theme.subtext} />
        </Pressable>

        <Pressable
          onPress={() => dialNumber(item.phone, item.label)}
          style={({ pressed }) => [
            styles.goCircle,
            {
              backgroundColor: palette.goBg,
              borderColor: palette.goBorder,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Call ${item.label}`}
        >
          <Text style={[styles.goText, { color: palette.goText }]}>GO</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default function ContactsScreen() {
  const { theme } = useTheme();
  const { contacts, addContact } = useEmergency();

  const [query, setQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('SMS + Auto-call');
  const [phone, setPhone] = useState('');
  const [tone, setTone] = useState('lime');

  const filteredContacts = contacts.filter((c) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      c.label.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q)
    );
  });

  const handleSave = () => {
    if (!label.trim() && !name.trim()) return;
    addContact({
      label: label.trim() || name.trim(),
      name: name.trim() || label.trim(),
      role: role.trim() || 'SMS + Auto-call',
      phone: phone.trim() || '+15552340911',
      tone,
    });
    setLabel('');
    setName('');
    setRole('SMS + Auto-call');
    setPhone('');
    setTone('lime');
    setModalVisible(false);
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
        keyboardShouldPersistTaps="handled"
      >
        {/* Header matching sos-2.svg Phone 1 */}
        <View style={styles.headerBlock}>
          <Text style={[styles.eyebrow, { color: theme.accent }]}>
            CONTACTS.JSX
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            Trusted Contacts
          </Text>
        </View>

        {/* Search Input */}
        <View
          style={[
            styles.searchBox,
            {
              backgroundColor: theme.canvasDeep,
              borderColor: theme.borderStrong,
            },
          ]}
        >
          <Feather name="search" size={16} color={theme.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search trusted responders..."
            placeholderTextColor={theme.muted}
            style={[styles.searchInput, { color: theme.text }]}
          />
          {query ? (
            <Pressable onPress={() => setQuery('')}>
              <Feather name="x" size={16} color={theme.muted} />
            </Pressable>
          ) : null}
        </View>

        {/* Contact Cards */}
        <View style={styles.listWrap}>
          {filteredContacts.map((item, idx) => (
            <ContactCard key={item.id} item={item} index={idx} theme={theme} />
          ))}
        </View>

        {/* Dashed + Add Emergency Contact Card matching sos-2.svg */}
        <Pressable
          onPress={() => setModalVisible(true)}
          style={({ pressed }) => [
            styles.addDashedCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.borderStrong,
              opacity: pressed ? 0.88 : 1,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add Emergency Contact"
        >
          <Text style={[styles.addTitle, { color: theme.textSecondary }]}>
            + Add Emergency Contact
          </Text>
          <Text style={[styles.addSub, { color: theme.muted }]}>
            Synced for quick SOS alerts
          </Text>
        </Pressable>
      </ScrollView>

      {/* Add Contact Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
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
              <View>
                <Text style={[styles.modalEyebrow, { color: theme.accent }]}>
                  NEW RESPONDER
                </Text>
                <Text style={[styles.modalTitle, { color: theme.text }]}>
                  Add Trusted Contact
                </Text>
              </View>
              <Pressable onPress={() => setModalVisible(false)}>
                <Feather name="x" size={20} color={theme.subtext} />
              </Pressable>
            </View>

            <Text style={[styles.fieldLabel, { color: theme.subtext }]}>
              CONTACT GROUP / ROLE TITLE
            </Text>
            <TextInput
              value={label}
              onChangeText={setLabel}
              placeholder="e.g. Primary Family"
              placeholderTextColor={theme.muted}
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
              FULL NAME
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Alex Rivera"
              placeholderTextColor={theme.muted}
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
              PHONE NUMBER
            </Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="+1 (555) 234-0911"
              placeholderTextColor={theme.muted}
              keyboardType="phone-pad"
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
              ALERT PRIORITY TONE
            </Text>
            <View style={styles.toneRow}>
              {[
                { key: 'lime', label: 'FAMILY', color: theme.accent },
                { key: 'blue', label: 'MEDICAL', color: theme.secondary },
                { key: 'coral', label: 'RESPONDER', color: theme.coral },
              ].map((opt) => {
                const selected = tone === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => setTone(opt.key)}
                    style={[
                      styles.toneChip,
                      {
                        backgroundColor: theme.canvasDeep,
                        borderColor: selected ? opt.color : theme.borderStrong,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.toneChipText,
                        { color: selected ? opt.color : theme.subtext },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={handleSave}
              style={({ pressed }) => [
                styles.saveBtn,
                {
                  backgroundColor: theme.accent,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
            >
              <Text style={[styles.saveBtnText, { color: theme.accentInk }]}>
                SAVE EMERGENCY CONTACT
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <BottomNavigation currentScreen="Contacts" />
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
  headerBlock: {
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 14,
    marginLeft: 10,
  },
  listWrap: {
    width: '100%',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 14,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarCode: {
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: '800',
  },
  infoWrap: {
    flex: 1,
  },
  contactTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  contactMeta: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 0.2,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smsIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  goCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  addDashedCard: {
    marginTop: 6,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 20,
    paddingVertical: 26,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  addSub: {
    fontFamily: Fonts.mono,
    fontSize: 11,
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
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  modalEyebrow: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.4,
    marginBottom: 4,
  },
  modalTitle: {
    fontFamily: Fonts.sans,
    fontSize: 20,
    fontWeight: '800',
  },
  fieldLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.2,
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
  toneRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 18,
  },
  toneChip: {
    flex: 1,
    height: 38,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 3,
  },
  toneChipText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  saveBtn: {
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
