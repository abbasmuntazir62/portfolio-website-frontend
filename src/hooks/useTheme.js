import { useEffect, useState } from "react";

const MODE_STORAGE_KEY = "portfolio-theme";
const PRESET_STORAGE_KEY = "portfolio-accent";

export const THEME_PRESETS = [
  {
    id: "cobalt",
    name: "Cobalt Blue",
    description: "Minimal electric blue & near-black",
    swatch: "#3b82f6",
  },
  {
    id: "violet",
    name: "Royal Violet",
    description: "Modern SaaS indigo-violet",
    swatch: "#8b5cf6",
  },
  {
    id: "emerald",
    name: "Emerald",
    description: "Clean developer mint & carbon",
    swatch: "#10b981",
  },
  {
    id: "amber",
    name: "Amber Gold",
    description: "Warm editorial dark charcoal",
    swatch: "#f59e0b",
  },
  {
    id: "crimson",
    name: "Crimson",
    description: "Bold creative rose & obsidian",
    swatch: "#f43f5e",
  },
];

const VALID_PRESETS = new Set(THEME_PRESETS.map((p) => p.id));

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return "dark";
  });

  const [preset, setPresetState] = useState(() => {
    if (typeof window === "undefined") return "cobalt";
    const saved = window.localStorage.getItem(PRESET_STORAGE_KEY);
    return saved && VALID_PRESETS.has(saved) ? saved : "cobalt";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem(MODE_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme-preset", preset);
    window.localStorage.setItem(PRESET_STORAGE_KEY, preset);
  }, [preset]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const setPreset = (id) => {
    if (VALID_PRESETS.has(id)) {
      setPresetState(id);
    }
  };

  return {
    theme,
    isDark: theme === "dark",
    toggleTheme,
    preset,
    setPreset,
    presets: THEME_PRESETS,
  };
}
