import React, { createContext, useContext, useEffect, useState } from "react";

type ThemeMode = "light" | "dark" | "sepia";

interface ThemeContextType {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  readingProgress: Record<string, number>;
  setReadingProgress: (articleId: string, progress: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [fontSize, setFontSize] = useState(16);
  const [readingProgress, setReadingProgressState] = useState<Record<string, number>>({});
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    try {
      // Clear potentially problematic localStorage data on first load
      try {
        localStorage.removeItem("readingProgress");
      } catch (e) {
        // Ignore if we can't access localStorage
      }

      const savedTheme = localStorage.getItem("theme") as ThemeMode | null;
      const savedFontSize = localStorage.getItem("fontSize");

      if (savedTheme && ["light", "dark", "sepia"].includes(savedTheme)) {
        setThemeState(savedTheme);
      }
      if (savedFontSize) {
        const size = parseInt(savedFontSize, 10);
        if (!isNaN(size) && size >= 14 && size <= 24) {
          setFontSize(size);
        }
      }
    } catch (error) {
      console.warn("Failed to load theme preferences from localStorage", error);
    }

    setMounted(true);
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (!mounted) return;

    const html = document.documentElement;

    // Remove all theme classes
    html.classList.remove("light", "dark", "sepia");

    // Apply current theme
    if (theme === "dark") {
      html.classList.add("dark");
    } else if (theme === "sepia") {
      html.classList.add("sepia");
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        html.classList.add("dark");
      }
    }

    // Save to localStorage
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const handleSetFontSize = (size: number) => {
    const clampedSize = Math.max(14, Math.min(24, size));
    setFontSize(clampedSize);
    localStorage.setItem("fontSize", clampedSize.toString());
    document.documentElement.style.fontSize = `${clampedSize}px`;
  };

  const handleSetReadingProgress = (articleId: string, progress: number) => {
    const updated = { ...readingProgress, [articleId]: progress };
    setReadingProgressState(updated);
    try {
      // Keep only the last 20 articles' progress to avoid localStorage size issues
      const recentArticles = Object.keys(updated).slice(-20);
      const limitedProgress = recentArticles.reduce((acc, key) => {
        acc[key] = updated[key];
        return acc;
      }, {} as Record<string, number>);
      localStorage.setItem("readingProgress", JSON.stringify(limitedProgress));
    } catch (error) {
      console.warn("Failed to save reading progress", error);
    }
  };

  // Apply font size to document
  useEffect(() => {
    if (mounted) {
      document.documentElement.style.fontSize = `${fontSize}px`;
    }
  }, [fontSize, mounted]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === "dark" || (theme === "sepia" && window.matchMedia("(prefers-color-scheme: dark)").matches),
        setTheme,
        fontSize,
        setFontSize: handleSetFontSize,
        readingProgress,
        setReadingProgress: handleSetReadingProgress,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
