import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Moon, Palette, Sun, X } from "lucide-react";

/**
 * Floating bottom-left live theme bar so you can quickly preview all
 * 5 accent themes + Dark/Light mode while scrolling any section.
 */
export function FloatingThemeBar({
  presets,
  currentPreset,
  onSelectPreset,
  isDark,
  onToggleTheme,
}) {
  const [expanded, setExpanded] = useState(true);

  if (!expanded) {
    return (
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-label="Open quick theme switcher"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/15 bg-white/90 dark:bg-surface-card/90 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 shadow-lg backdrop-blur-xl hover:border-brand/50 transition-colors"
      >
        <Palette className="h-3.5 w-3.5 text-brand" />
        <span>Themes</span>
      </button>
    );
  }

  return (
    <motion.aside
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      aria-label="Quick theme switcher"
      className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/15 bg-white/90 dark:bg-surface-card/90 px-3 py-2 shadow-xl backdrop-blur-xl"
    >
      <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 pl-1">
        Theme
      </span>

      <div className="flex items-center gap-1.5">
        {presets.map((item) => {
          const isSelected = item.id === currentPreset;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPreset(item.id)}
              title={item.name}
              aria-label={`Switch to ${item.name} theme`}
              aria-pressed={isSelected}
              className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-transform ${
                isSelected
                  ? "scale-110 ring-2 ring-zinc-900 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-surface-dark"
                  : "hover:scale-105 opacity-80 hover:opacity-100"
              }`}
              style={{ backgroundColor: item.swatch }}
            >
              {isSelected && <Check className="h-3 w-3 text-white drop-shadow" />}
            </button>
          );
        })}
      </div>

      <span className="h-4 w-px bg-zinc-200 dark:bg-white/10 mx-0.5" />

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
      >
        {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      </button>

      <button
        type="button"
        onClick={() => setExpanded(false)}
        aria-label="Minimize theme switcher"
        title="Minimize"
        className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </motion.aside>
  );
}
