import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, ExternalLink, FolderGit2, Github } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { projectsData } from "../data/portfolioData";

export default function Projects() {
  const [linkNotice, setLinkNotice] = useState(null);

  const handleLinkClick = (e, url, projectName, linkType) => {
    if (!url) {
      e.preventDefault();
      setLinkNotice(
        `${projectName} ${linkType} link is not configured yet. Add it in src/data/portfolioData.js.`
      );
      setTimeout(() => setLinkNotice(null), 4000);
    }
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work and builds."
          description="Structured project showcase slots ready for live deployment URLs, GitHub repositories, and screenshots."
        />

        {linkNotice && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between rounded-xl border border-brand/30 bg-brand/10 px-4 py-3 text-sm text-brand-dark dark:text-brand-light"
          >
            <span>{linkNotice}</span>
            <button
              type="button"
              onClick={() => setLinkNotice(null)}
              className="ml-4 font-mono text-xs underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card shadow-card-light dark:shadow-card-dark hover:border-brand/40 dark:hover:border-brand/40 transition-colors"
            >
              {/* Image Placeholder */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-[#0b0b10]">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {project.name}
                  </h3>
                  <FolderGit2 className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
                </div>

                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                    Key Features
                  </p>
                  <ul className="space-y-1.5">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-brand" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-auto pt-5 border-t border-zinc-100 dark:border-white/[0.06] flex items-center gap-3">
                  {project.liveUrl || project.githubUrl ? (
                    <>
                      <a
                        href={project.liveUrl || "#projects"}
                        target={project.liveUrl ? "_blank" : undefined}
                        rel={project.liveUrl ? "noopener noreferrer" : undefined}
                        onClick={(e) =>
                          handleLinkClick(e, project.liveUrl, project.name, "Live")
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-brand-hover transition-colors"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      <a
                        href={project.githubUrl || "#projects"}
                        target={project.githubUrl ? "_blank" : undefined}
                        rel={project.githubUrl ? "noopener noreferrer" : undefined}
                        onClick={(e) =>
                          handleLinkClick(
                            e,
                            project.githubUrl,
                            project.name,
                            "GitHub Repository"
                          )
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub Repository</span>
                      </a>
                    </>
                  ) : (
                    <div className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-brand/30 bg-brand/10 px-3.5 py-2.5 text-xs font-semibold text-brand-dark dark:text-brand-light">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Under Process — Coming Soon</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
