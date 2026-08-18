"use client";

import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext(undefined);
const STORAGE_KEY = "kitahub-language";

export const LANGUAGES = [
  { id: "pseudocode", label: "Pseudocode", icon: "📝" },
  { id: "javascript", label: "JavaScript", icon: "🟨" },
  { id: "python", label: "Python", icon: "🐍" },
  { id: "cpp", label: "C++", icon: "⚙️" },
  { id: "java", label: "Java", icon: "☕" },
];

const DEFAULT_LANGUAGE = "pseudocode";

function getStoredLanguage() {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(DEFAULT_LANGUAGE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getStoredLanguage();
    if (stored && LANGUAGES.some((l) => l.id === stored)) {
      setLanguageState(stored);
    }
    setMounted(true);
  }, []);

  const setLanguage = (id) => {
    setLanguageState(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return { language: DEFAULT_LANGUAGE, setLanguage: () => {}, mounted: false };
  }
  return ctx;
}
