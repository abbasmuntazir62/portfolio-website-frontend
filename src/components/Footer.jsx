import { ArrowUp, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { contactInfo, navLinks, personalInfo } from "../data/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-[#060608]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {personalInfo.fullName}
            </p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {personalInfo.professionalTitle} • {personalInfo.specialization}
            </p>
          </div>

          <nav aria-label="Footer quick links" className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={contactInfo.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-brand-dark dark:hover:text-brand-light hover:border-brand/40 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={contactInfo.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-brand-dark dark:hover:text-brand-light hover:border-brand/40 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={contactInfo.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-brand-dark dark:hover:text-brand-light hover:border-brand/40 transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-brand-dark dark:hover:text-brand-light hover:border-brand/40 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200/80 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {currentYear} {personalInfo.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-brand/40 hover:text-brand-dark dark:hover:text-brand-light transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
