import React, { createContext, useContext, useState } from 'react';

export const colors = {
  dark: {
    background: '#0d141d',
    sosCanvas: '#080a0e',
    canvasDeep: '#0b1017',
    surface: '#111923',
    surfaceElevated: '#151f2b',
    surfaceChip: '#1c252f',
    border: '#1c252f',
    borderStrong: '#2b3540',
    text: '#f5f8fb',
    textSecondary: '#e6edf3',
    subtext: '#9baab8',
    muted: '#768594',

    accent: '#a8ff5a',
    accentInk: '#0b1017',
    accentSoft: 'rgba(168, 255, 90, 0.12)',
    accentSurface: '#16291a',
    readySurface: '#122117',
    accentBorder: 'rgba(168, 255, 90, 0.35)',

    sos: '#ff3b5c',
    sosBright: '#ff6b81',
    sosSoftText: '#ff9eb0',
    sosSurface: '#2a141b',
    sosSoft: 'rgba(255, 59, 92, 0.14)',
    sosCore: '#1a0e13',
    sosTrack: '#3b1d25',
    sosStopBg: '#1b151a',
    sosStopBorder: '#4a313a',
    sosBorder: 'rgba(255, 59, 92, 0.45)',

    secondary: '#7ac6ff',
    secondarySurface: '#172436',
    secondaryCallBg: '#1f2b3a',
    secondarySoft: 'rgba(122, 198, 255, 0.14)',
    secondaryBorder: 'rgba(122, 198, 255, 0.42)',

    coral: '#ff7b7b',
    coralSurface: '#29151c',
    coralBorder: 'rgba(255, 123, 123, 0.40)',

    amber: '#ffd93d',
    amberSurface: '#282212',
    amberBorder: 'rgba(255, 217, 61, 0.38)',

    switchTrackOff: '#2b3540',
    switchThumbOff: '#9baab8',
  },
  light: {
    background: '#f4f7f9',
    sosCanvas: '#0b0e14',
    canvasDeep: '#eaf0f4',
    surface: '#ffffff',
    surfaceElevated: '#ffffff',
    surfaceChip: '#edf2f6',
    border: '#dfe7ed',
    borderStrong: '#cbd6df',
    text: '#0f1722',
    textSecondary: '#1c2834',
    subtext: '#516270',
    muted: '#6c7c89',

    accent: '#2f8a12',
    accentInk: '#ffffff',
    accentSoft: 'rgba(47, 138, 18, 0.10)',
    accentSurface: '#e5f6de',
    readySurface: '#eaf8e4',
    accentBorder: 'rgba(47, 138, 18, 0.32)',

    sos: '#e62e4d',
    sosBright: '#e62e4d',
    sosSoftText: '#ff9eb0',
    sosSurface: '#ffe5ea',
    sosSoft: 'rgba(230, 46, 77, 0.12)',
    sosCore: '#1a0e13',
    sosTrack: '#3b1d25',
    sosStopBg: '#1b151a',
    sosStopBorder: '#4a313a',
    sosBorder: 'rgba(230, 46, 77, 0.38)',

    secondary: '#0284c7',
    secondarySurface: '#e0f2fe',
    secondaryCallBg: '#e0f2fe',
    secondarySoft: 'rgba(2, 132, 199, 0.12)',
    secondaryBorder: 'rgba(2, 132, 199, 0.35)',

    coral: '#dc2626',
    coralSurface: '#fee2e2',
    coralBorder: 'rgba(220, 38, 38, 0.32)',

    amber: '#b45309',
    amberSurface: '#fef3c7',
    amberBorder: 'rgba(180, 83, 9, 0.32)',

    switchTrackOff: '#cbd6df',
    switchThumbOff: '#ffffff',
  },
};

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const theme = isDarkMode ? colors.dark : colors.light;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
