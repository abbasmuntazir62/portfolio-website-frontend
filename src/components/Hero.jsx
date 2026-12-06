import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { contactInfo, personalInfo } from "../data/portfolioData";

export default function Hero({ onDownloadResume, isDownloadingResume }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-brand/10 dark:bg-brand/[0.08] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {personalInfo.availability.enabled && (
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 backdrop-blur-md mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>{personalInfo.availability.label}</span>
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
              Hi, I&apos;m {personalInfo.fullName}.
            </h1>

            <p className="mt-4 text-xl sm:text-2xl font-medium text-brand-dark dark:text-brand-light">
              {personalInfo.professionalTitle}
            </p>

            <p className="mt-2 font-mono text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {personalInfo.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {personalInfo.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-hover transition-all hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isDownloadingResume}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-white/[0.08] transition-all hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.05] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Row + Location */}
            <div className="mt-9 flex flex-wrap items-center gap-5 pt-6 border-t border-zinc-200/80 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <a
                  href={contactInfo.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 hover:border-brand/50 hover:text-brand-dark dark:hover:text-brand-light transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={contactInfo.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 hover:border-brand/50 hover:text-brand-dark dark:hover:text-brand-light transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={contactInfo.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 hover:border-brand/50 hover:text-brand-dark dark:hover:text-brand-light transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </div>

              <span className="hidden sm:inline-block h-4 w-px bg-zinc-200 dark:bg-white/10" />

              <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-brand" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Profile Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-brand/20 via-brand/10 to-transparent blur-xl opacity-70" />
              <div className="relative rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card p-3 shadow-card-light dark:shadow-card-dark">
                <div className="overflow-hidden rounded-2xl bg-zinc-100 dark:bg-[#0b0b10] aspect-square">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.profileImageAlt}
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {personalInfo.fullName}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {personalInfo.specialization}
                    </p>
                  </div>
                  <span className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                    CSE &apos;28
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
