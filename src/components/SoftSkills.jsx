import { motion } from "framer-motion";
import { Brain, Lightbulb, MessageSquare, Mic, Users } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { softSkillsData } from "../data/portfolioData";

const softSkillIcons = {
  mic: Mic,
  messageSquare: MessageSquare,
  brain: Brain,
  lightbulb: Lightbulb,
  users: Users,
};

export default function SoftSkills() {
  return (
    <section
      id="soft-skills"
      className="py-16 sm:py-20 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Soft Skills"
          title="Communication & analytical strengths."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {softSkillsData.map((skill, index) => {
            const Icon = softSkillIcons[skill.iconKey] || Lightbulb;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: index * 0.05 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card p-5 shadow-card-light dark:shadow-card-dark hover:border-brand/40 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand-dark dark:text-brand-light mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
