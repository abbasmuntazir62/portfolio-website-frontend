import { motion } from "framer-motion";
import { Code2, Cpu, Database, Layout, Server, Wrench } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skillCategories } from "../data/portfolioData";

const iconMap = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core technologies and engineering stack."
          description="Languages, frameworks, databases, and tools I work with to build full stack web applications and solve algorithmic problems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.iconKey] || Code2;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card p-6 shadow-card-light dark:shadow-card-dark hover:border-brand/40 dark:hover:border-brand/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark dark:text-brand-light group-hover:bg-brand/15 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/90 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] px-3 py-1.5 text-sm transition-colors group-hover:border-zinc-300 dark:group-hover:border-white/15"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      <span className="font-medium text-zinc-800 dark:text-zinc-200">
                        {skill.name}
                      </span>
                      {skill.tag && (
                        <span className="hidden sm:inline font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                          {skill.tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
