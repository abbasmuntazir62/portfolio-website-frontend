import { useMemo } from "react";
import { MotionConfig } from "framer-motion";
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

export default function App() {
  const { isDark, toggleTheme, preset, setPreset, presets } = useTheme();
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface-light text-zinc-900 dark:bg-surface-dark dark:text-zinc-100 transition-colors duration-300">
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1">
          <Hero />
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
      </div>
    </MotionConfig>
  );
}
