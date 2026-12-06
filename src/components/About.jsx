import { motion } from "framer-motion";
import { GraduationCap, Layers, MapPin, Terminal } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { aboutData } from "../data/portfolioData";

const highlightIcons = [Layers, GraduationCap, Terminal, MapPin];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Building software with clarity, logic, and purpose."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5 text-base sm:text-[17px] text-zinc-600 dark:text-zinc-300 leading-relaxed"
          >
            {aboutData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          {/* Key Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card p-6 sm:p-7 shadow-card-light dark:shadow-card-dark">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400 mb-5">
                Quick Profile
              </h3>

              <div className="space-y-4">
                {aboutData.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length];
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3.5 rounded-xl border border-zinc-100 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] p-3.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-dark dark:text-brand-light">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
