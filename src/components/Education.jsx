import { motion } from "framer-motion";
import { Calendar, GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { educationData } from "../data/portfolioData";

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic background."
          description="Formal computer science foundation and academic progression."
        />

        <div className="relative max-w-3xl">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-2 bottom-2 w-px bg-zinc-200 dark:bg-white/10"
          />

          <div className="space-y-8">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative pl-14"
              >
                {/* Timeline node */}
                <div className="absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-surface-card text-brand-dark dark:text-brand-light shadow-sm">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card p-6 shadow-card-light dark:shadow-card-dark">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand/20 bg-brand/10 px-2.5 py-1 font-mono text-xs font-medium text-brand-dark dark:text-brand-light">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.duration}
                    </span>

                    <span className="rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] px-3 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                    {edu.degree}
                  </h3>

                  {edu.field && (
                    <p className="mt-1 text-sm font-medium text-brand-dark dark:text-brand-light">
                      {edu.field}
                    </p>
                  )}

                  <p className="mt-2 text-base text-zinc-700 dark:text-zinc-300">
                    {edu.institution}
                  </p>

                  {edu.expectedGraduation && (
                    <p className="mt-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {edu.expectedGraduation}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
