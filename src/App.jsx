import { useMemo } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Info, X } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import SoftSkills from "./components/SoftSkills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { FloatingThemeBar } from "./components/ThemeSwitcher";
import { navLinks } from "./data/portfolioData";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";
import { useResumeDownload } from "./hooks/useResumeDownload";

export default function App() {
  const { isDark, toggleTheme, preset, setPreset, presets } = useTheme();
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);
  const { handleDownloadResume, isChecking, statusMessage, clearStatus } =
    useResumeDownload();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface-light text-zinc-900 dark:bg-surface-dark dark:text-zinc-100 transition-colors duration-300">
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onDownloadResume={handleDownloadResume}
          isDownloadingResume={isChecking}
        />

        <main className="flex-1">
          <Hero
            onDownloadResume={handleDownloadResume}
            isDownloadingResume={isChecking}
          />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <SoftSkills />
          <Contact />
        </main>

        <Footer />

        {/* Live Theme Switcher Bar for choosing palette & dark/light mode */}
        <FloatingThemeBar
          presets={presets}
          currentPreset={preset}
          onSelectPreset={setPreset}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        {/* Resume placeholder toast notification */}
        <AnimatePresence>
          {statusMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              role="status"
              className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-surface-card p-4 shadow-2xl"
            >
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 shrink-0 text-brand mt-0.5" />
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {statusMessage}
                </p>
                <button
                  type="button"
                  onClick={clearStatus}
                  aria-label="Close notification"
                  className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
