import React, { createContext, useState, useEffect } from 'react';

// Создание контекста
export const ThemeContext = createContext();

// Провайдер контекста
export function ThemeProvider({ children }) {
  // Состояние темы
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  // Состояние отображения смайликов
  const [showEmojis, setShowEmojis] = useState(localStorage.getItem('showEmojis') === 'true');

  // Синхронизация темы с localStorage и <html data-theme>
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Синхронизация showEmojis с localStorage
  useEffect(() => {
    localStorage.setItem('showEmojis', showEmojis);
  }, [showEmojis]);

  // Возврат провайдера
  return (
    <ThemeContext.Provider value={{ theme, setTheme, showEmojis, setShowEmojis }}>
      {children}
    </ThemeContext.Provider>
  );
}
