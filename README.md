# SOS Emergency

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?style=flat-square&logo=react&logoColor=0b1017)
![Expo](https://img.shields.io/badge/Expo-~54-000020?style=flat-square&logo=expo&logoColor=white)
![Expo Router](https://img.shields.io/badge/Expo_Router-~6.0-111923?style=flat-square&logo=expo&logoColor=a8ff5a)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=flat-square&logo=javascript&logoColor=0b1017)
![Mobile App](https://img.shields.io/badge/Mobile_App-2025-a8ff5a?style=flat-square&labelColor=0b1017)

An emergency response mobile application built with **React Native** and **Expo Router**, featuring a **10-second haptic SOS countdown trigger**, one-tap **emergency hotline directory**, **trusted responder contacts**, **real-time safety status advisories**, and a **responder Medical & ID card**.

Featured in the portfolio of [Raven Vincent Gutierrez — IT & Software Developer](https://graven1101.github.io/n/).

---

## Preview Showcase

### 10-Second Haptic SOS Countdown & Emergency Lines
![SOS Emergency — 10-second haptic SOS countdown and one-tap emergency hotlines](./docs/previews/sos-1.svg)

### Trusted Contacts, Safety Status & Medical ID Card
![SOS Emergency — Trusted contacts, safety status updates, and responder Medical & ID card](./docs/previews/sos-2.svg)

---

## Design System

SOS Emergency ships in the **Midnight Slate + Electric Lime + Emergency Crimson** dark-first design standard (with an in-app light/dark toggle in `app/profile.jsx`), engineered for high-contrast legibility during high-stress situations.

### Typography
- **Display / UI Sans:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`, `800`)
- **Monospace:** `DM Mono` (`400`, `500`) — used for status eyebrows (`SOS ACTIVATED`, `SYSTEM READY`, `ALERT FEED`), hotline dial numbers, countdown telemetry (`VIBRATION ACTIVE · 500ms PULSE`), and action pills (`CALL`, `GO`)

### Default Dark Theme Tokens
| Role | Value |
| --- | --- |
| Main surface (`background`) | `#0d141d` (`#080a0e` obsidian canvas on active SOS countdown) |
| Deep input / inset (`canvasDeep`) | `#0b1017` |
| Card surface (`surface`) | `#111923` (border `#2b3540`) |
| Floating dock / elevated (`surfaceElevated`) | `#151f2b` |
| Primary accent (`accent`) | `#a8ff5a` Electric Lime (ink `#0b1017`, ready banner `#122117`) |
| SOS / urgent (`sos`) | `#ff3b5c` Emergency Crimson (`#ff6b81` eyebrow, `#2a141b` badge fill) |
| Secondary accent (`secondary`) | `#7ac6ff` Sky Blue (`#ffd93d` Amber advisories · `#ff7b7b` Coral responder) |

---

## Key Features

- **Zero-Friction Entry & Responder Sign-In (`app/index.jsx`)** — Immediate distress bypass card (`10s SOS TRIGGER` and `HOTLINES` accessible without logging in) paired with the Responder & Safety Hub sign-in card.
- **Emergency Hub (`app/home.jsx`)** — Hero 10-second SOS countdown launcher, `SYSTEM READY` hotline availability strip, 1-tap quick tiles (`911 Call`, `Hotlines`, `Contacts`, `Med ID`), synced trusted contacts preview, active weather/safety advisory, and response protocol field tips.
- **10-Second Haptic SOS Countdown (`app/sosBOTTON.jsx`)** — Animated SVG circular progress ring with pulsing crimson aura, `500ms` hardware vibration feedback on each second (`Vibration.vibrate(500)`), automatic `911` dispatch when the timer completes, quick SMS alert chip for the primary family contact, immediate `EMERGENCY CALL` pill, and `STOP COUNTDOWN` cancellation.
- **One-Tap Emergency Lines (`app/hotlines.jsx`, `app/emergency.jsx`)** — Categorized directory for Police Emergency (`911`), Medical Emergency (`911`), Fire Department (`911`), Poison Control (`1-800-222-1222`), Coast Guard (`1-800-424-8802`), and 24/7 Crisis Support with direct `tel:` dialing via `Linking.openURL`.
- **Trusted Contacts Network (`app/contacts.jsx`)** — Priority cards for Primary Family (`EC`), Medical Contact (`MD`), and Barangay Desk (`BR`) with instant `GO` dialing, prefilled emergency `sms:` alerts, live search filtering, and a `+ Add Emergency Contact` modal.
- **Safety Status & Relief Centers (`app/updates.jsx`)** — `SYSTEM READY · All Hotlines Available` status banner, real-time community advisories (`Weather Advisory`, `Flash Flood Warning`, utility & shelter notices), and Evacuation Centers directory with live capacity indicators (`OPEN` / `FULL`).
- **Responder Medical & ID Card (`app/profile.jsx`)** — Editable responder Medical & ID Card (blood type, allergies, callback number, platform telemetry) plus switches for emergency push notifications, `500ms` haptic pulse, quick SMS dispatch, and Midnight Slate dark mode.
- **Floating Pill Navigation (`app/components/BottomNavigation.jsx`)** — Elevated rounded dock with Electric Lime active indicators across `Home`, `Lines`, `Contacts`, `Status`, and `ID`.

---

## Tech Stack

| Category | Packages / Versions |
| --- | --- |
| **Framework** | React Native `0.81.4`, React `19.1.0`, Expo `~54.0.13` |
| **Routing** | Expo Router `~6.0.12`, React Native Screens `~4.16.0`, Safe Area Context `~5.6.0` |
| **Language** | JavaScript (`ES2024` / JSX) |
| **UI, Icons & Haptics** | `react-native-svg` `^15.12.1`, `@expo/vector-icons` `^15.1.1`, React Native `Animated` & `Vibration`, `expo-linking` `~8.0.8` |

---

## Project Structure

```text
sosemerhe/
├── app/
│   ├── _layout.jsx                  # Root Stack wrapped in SafeArea, Theme & Emergency providers
│   ├── index.jsx                    # Responder sign-in & zero-friction instant SOS bypass
│   ├── home.jsx                     # Main Emergency Hub, quick actions & advisory summary
│   ├── sosBOTTON.jsx                # 10-second haptic SOS circular countdown ring & 911 trigger
│   ├── hotlines.jsx                 # One-tap Emergency Lines directory (tel: linking)
│   ├── contacts.jsx                 # Trusted Contacts network, SMS alerts & Add Contact modal
│   ├── updates.jsx                  # Safety Status banner, live Alert Feed & Evacuation Centers
│   ├── profile.jsx                  # Responder Medical & ID Card and device safety toggles
│   ├── emergency.jsx                # Direct emergency service dispatch view
│   └── components/
│       └── BottomNavigation.jsx     # Floating Midnight Slate pill navigation dock
├── constants/
│   └── theme.js                     # Plus Jakarta Sans & DM Mono font tokens and layout metrics
├── context/
│   ├── ThemeContext.jsx             # Midnight Slate dark & light color tokens
│   └── EmergencyContext.jsx         # Shared contacts, hotlines, advisories, profile & Linking helpers
├── assets/                          # App icon, adaptive icon, splash & web favicon
└── docs/
    └── previews/                    # Vector showcase previews (sos-1.svg, sos-2.svg)
```

---

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/graven1101/sosemerhe.git
   cd sosemerhe
   ```

2. **Install dependencies**

   Using **npm**:
   ```bash
   npm install
   ```

   Or using **bun**:
   ```bash
   bun install
   ```

3. **Start the Expo development server**

   ```bash
   npx expo start
   ```

4. **Run on a target platform**

   ```bash
   npm run android   # Android emulator or physical device via Expo Go
   npm run ios       # iOS simulator (macOS) or Expo Go
   npm run web       # Web browser preview
   ```

---

## Author

**Raven Vincent M. Gutierrez** — [@graven1101](https://github.com/graven1101) · [Raven Vincent Gutierrez — IT & Software Developer](https://graven1101.github.io/n/)
