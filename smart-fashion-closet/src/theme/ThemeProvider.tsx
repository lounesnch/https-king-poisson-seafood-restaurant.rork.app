import { createContext, useContext, ReactNode } from 'react';
import { Platform } from 'react-native';

type Theme = {
  colors: {
    primary: string;
    primarySoft: string;
    background: string;
    text: string;
    textMuted: string;
    link: string;
    border: string;
    placeholder: string;
  };
  typography: {
    regular: string;
    semiBold: string;
  };
};

const theme: Theme = {
  colors: {
    primary: '#F48FB1',
    primarySoft: '#FADADD',
    background: '#FFFFFF',
    text: '#2A2A2A',
    textMuted: '#7A7A7A',
    link: '#E573A7',
    border: '#F0C9D5',
    placeholder: '#CDA6B3',
  },
  typography: {
    regular: Platform.select({ default: 'Poppins_400Regular' }) ?? 'Poppins_400Regular',
    semiBold: Platform.select({ default: 'Poppins_600SemiBold' }) ?? 'Poppins_600SemiBold',
  },
};

const ThemeContext = createContext<Theme>(theme);

export function ThemeProvider({ children }: { children: ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

