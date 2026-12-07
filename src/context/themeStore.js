import { createContext, useContext } from 'react';

export const ThemeContext = createContext({
  isDarkMode: true,
  toggleDarkMode: () => {},
  setDarkMode: () => {},
});

export const useTheme = () => useContext(ThemeContext);
