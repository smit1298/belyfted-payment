"use client";
import { createContext, useContext, useEffect, useState } from "react";

type ThemeContextType = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export default function AppThemeProvider({
  children
}: {
  children: React.ReactNode;
}) {
  // Determine initial theme ONCE — never rerun unnecessarily
  const getInitialTheme = (): "light" | "dark" => {
    if (typeof window === "undefined") return "light"; // avoid SSR mismatch
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return stored ?? (systemDark ? "dark" : "light");
  };

  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);

  // Apply theme only after mount — safe, no cascading loop
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext)!;
