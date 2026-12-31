import React, { createContext, useContext, useState } from 'react';
import { Linking, Platform, Alert } from 'react-native';

const INITIAL_HOTLINES = [
  {
    id: 'pd',
    code: 'PD',
    name: 'Police Emergency',
    number: '911',
    dial: '911',
    tone: 'sos',
    category: 'Immediate Dispatch',
  },
  {
    id: 'md',
    code: 'MD',
    name: 'Medical Emergency',
    number: '911',
    dial: '911',
    tone: 'sos',
    category: 'Ambulance & EMS',
  },
  {
    id: 'fd',
    code: 'FD',
    name: 'Fire Department',
    number: '911',
    dial: '911',
    tone: 'sos',
    category: 'Fire & Rescue',
  },
  {
    id: 'pc',
    code: 'PC',
    name: 'Poison Control',
    number: '1-800-222-1222',
    dial: '18002221222',
    tone: 'blue',
    category: 'Toxicology 24/7',
  },
  {
    id: 'cg',
    code: 'CG',
    name: 'Coast Guard',
    number: '1-800-424-8802',
    dial: '18004248802',
    tone: 'lime',
    category: 'Maritime Search',
  },
  {
    id: 'dv',
    code: 'DV',
    name: 'Crisis & Safety Line',
    number: '1-800-799-7233',
    dial: '18007997233',
    tone: 'amber',
    category: '24/7 Support',
  },
];

const INITIAL_CONTACTS = [
  {
    id: '1',
    code: 'EC',
    label: 'Primary Family',
    name: 'Sarah Johnson',
    role: 'SMS + Auto-call',
    relation: 'Spouse',
    phone: '+15552340101',
    tone: 'lime',
    featured: true,
  },
  {
    id: '2',
    code: 'MD',
    label: 'Medical Contact',
    name: 'Dr. David Smith',
    role: 'Priority alert',
    relation: 'Primary Physician',
    phone: '+15552340142',
    tone: 'blue',
    featured: true,
  },
  {
    id: '3',
    code: 'BR',
    label: 'Barangay Desk',
    name: 'Local Responder Unit',
    role: 'Local responder',
    relation: '24/7 Dispatch',
    phone: '+15552340911',
    tone: 'coral',
    featured: true,
  },
  {
    id: '4',
    code: 'FM',
    label: 'Secondary Family',
    name: 'Emily Chen',
    role: 'SMS backup alert',
    relation: 'Mother',
    phone: '+15552340198',
    tone: 'lime',
    featured: false,
  },
];

const INITIAL_UPDATES = [
  {
    id: 'u0',
    eyebrow: 'ALERT FEED',
    level: 'Advisory',
    time: 'Just now',
    title: 'Weather Advisory',
    desc: 'Keep backup hotlines accessible and ensure mobile battery remains above 40% during heavy rain.',
    location: 'Metro Response Grid',
  },
  {
    id: 'u1',
    eyebrow: 'URGENT DISPATCH',
    level: 'Urgent',
    time: '15 min ago',
    title: 'Flash Flood Warning Issued',
    desc: 'Heavy rainfall expected across low-lying zones. Avoid underpasses and monitor evacuation routes.',
    location: 'Central Valley',
  },
  {
    id: 'u2',
    eyebrow: 'UTILITY NOTICE',
    level: 'Info',
    time: '1 hour ago',
    title: 'Power Outage Affects West District',
    desc: 'Estimated restoration in 2–4 hours. Emergency cellular repeaters remain online.',
    location: 'West District',
  },
  {
    id: 'u3',
    eyebrow: 'ALL CLEAR',
    level: 'Resolved',
    time: 'Yesterday',
    title: 'Shelter-in-Place Advisory Lifted',
    desc: 'All clear given for residents in the East Sector. Normal transit routes restored.',
    location: 'East Sector',
  },
];

const INITIAL_CENTERS = [
  {
    id: 'c1',
    code: 'RH',
    name: 'Community Relief Hall',
    address: '123 Safe Haven Rd, Central City',
    distance: '2.5 mi',
    status: 'Open',
    note: 'High availability · Medical desk active',
  },
  {
    id: 'c2',
    code: 'RC',
    name: 'Red Cross Shelter',
    address: '456 Aid St, Northside',
    distance: '4.1 mi',
    status: 'Full',
    note: 'At capacity · Redirecting to South End',
  },
  {
    id: 'c3',
    code: 'MC',
    name: 'Municipal Sports Complex',
    address: '789 Stadium Ave, South End',
    distance: '5.8 mi',
    status: 'Open',
    note: 'Moderate availability · Generator backup',
  },
];

const INITIAL_PROFILE = {
  name: 'Sophia Rodriguez',
  badge: 'Certified First Responder',
  bloodType: 'O+',
  allergies: 'None Reported',
  medicalId: 'SOS-2025-8841',
  email: 'sophia.r@example.com',
  phone: '+1 (555) 123-4567',
  address: '123 Oak Avenue, Central City',
};

const EmergencyContext = createContext(undefined);

export function dialNumber(rawNumber, label = 'Emergency Line') {
  const cleaned = String(rawNumber || '911').replace(/[^0-9+]/g, '') || '911';
  const url = `tel:${cleaned}`;
  Linking.openURL(url).catch(() => {
    if (Platform.OS !== 'web') {
      Alert.alert('Dialing ' + label, `Number: ${rawNumber}`);
    }
  });
}

export function smsNumber(rawNumber, body = 'SOS EMERGENCY: I need immediate assistance.') {
  const cleaned = String(rawNumber || '').replace(/[^0-9+]/g, '');
  if (!cleaned) return;
  const separator = Platform.OS === 'ios' ? '&' : '?';
  const url = `sms:${cleaned}${separator}body=${encodeURIComponent(body)}`;
  Linking.openURL(url).catch(() => {
    if (Platform.OS !== 'web') {
      Alert.alert('SMS Alert Queued', `Recipient: ${rawNumber}`);
    }
  });
}

export const EmergencyProvider = ({ children }) => {
  const [hotlines] = useState(INITIAL_HOTLINES);
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [updates] = useState(INITIAL_UPDATES);
  const [centers] = useState(INITIAL_CENTERS);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [autoSmsEnabled, setAutoSmsEnabled] = useState(true);

  const addContact = ({ label, name, role, phone, tone = 'lime' }) => {
    const cleanLabel = (label || name || 'Contact').trim();
    const cleanName = (name || label || 'Responder').trim();
    const words = cleanLabel.split(/\s+/);
    const code =
      words.length >= 2
        ? (words[0][0] + words[1][0]).toUpperCase()
        : cleanLabel.slice(0, 2).toUpperCase();

    const newItem = {
      id: String(Date.now()),
      code,
      label: cleanLabel,
      name: cleanName,
      role: (role || 'SMS + Auto-call').trim(),
      relation: cleanName,
      phone: (phone || '+15550199911').trim(),
      tone,
      featured: true,
    };
    setContacts((prev) => [newItem, ...prev]);
  };

  const removeContact = (id) => {
    setContacts((prev) => prev.filter((item) => item.id !== id));
  };

  const updateProfile = (patch) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  return (
    <EmergencyContext.Provider
      value={{
        hotlines,
        contacts,
        updates,
        centers,
        profile,
        updateProfile,
        addContact,
        removeContact,
        pushEnabled,
        setPushEnabled,
        hapticEnabled,
        setHapticEnabled,
        autoSmsEnabled,
        setAutoSmsEnabled,
      }}
    >
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const ctx = useContext(EmergencyContext);
  if (!ctx) {
    throw new Error('useEmergency must be used within EmergencyProvider');
  }
  return ctx;
};
