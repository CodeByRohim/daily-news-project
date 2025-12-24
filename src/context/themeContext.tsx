"use client";

import { createContext, useEffect, useState } from "react";

interface ThemeContextType {
  isDarkMode: boolean;
  tooggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children  }: { children: React.ReactNode; }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);
  return (
    <ThemeContext.Provider value={{ isDarkMode, tooggleTheme: toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
