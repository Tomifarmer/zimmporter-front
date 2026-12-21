"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CHRISTMAS_THEME_STORAGE_KEY } from "@/lib/christmas";

interface ChristmasThemeContextValue {
  isChristmas: boolean;
  toggleChristmas: () => void;
}

const ChristmasThemeContext = createContext<ChristmasThemeContextValue>({
  isChristmas: false,
  toggleChristmas: () => {},
});

export function ChristmasThemeProvider({
  children,
  seasonalDefault = false,
}: {
  children: React.ReactNode;
  seasonalDefault?: boolean;
}) {
  const [isChristmas, setIsChristmas] = useState(seasonalDefault);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CHRISTMAS_THEME_STORAGE_KEY);
      if (stored === "on" || stored === "off") {
        setIsChristmas(stored === "on");
      }
    } catch {
      // Storage can be unavailable (private mode); keep the seasonal default.
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("christmas-theme", isChristmas);
  }, [isChristmas]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== CHRISTMAS_THEME_STORAGE_KEY) return;
      if (event.newValue === "on" || event.newValue === "off") {
        setIsChristmas(event.newValue === "on");
      } else if (event.newValue === null) {
        setIsChristmas(seasonalDefault);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [seasonalDefault]);

  const toggleChristmas = useCallback(() => {
    const next = !isChristmas;
    setIsChristmas(next);
    try {
      window.localStorage.setItem(CHRISTMAS_THEME_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Ignore storage errors; the toggle still applies for this session.
    }
  }, [isChristmas]);

  return (
    <ChristmasThemeContext.Provider value={{ isChristmas, toggleChristmas }}>
      {children}
    </ChristmasThemeContext.Provider>
  );
}

export function useChristmasTheme() {
  return useContext(ChristmasThemeContext);
}
