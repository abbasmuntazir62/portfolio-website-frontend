import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Eye, X } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { certificationsData } from "../data/portfolioData";

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications & Achievements"
          title="Hackathons, debates, and verified participation."
          description="Milestones across collaborative engineering challenges and communication events."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {certificationsData.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card shadow-card-light dark:shadow-card-dark hover:border-brand/40 dark:hover:border-brand/40 transition-colors"
            >
              {/* Certificate Image Preview */}
              <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-[#0b0b10] p-2 flex items-center justify-center">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="h-full w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand/25 bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand-dark dark:text-brand-light">
                    <Award className="h-3.5 w-3.5" />
                    {cert.achievement}
                  </span>
                  {cert.category && (
                    <span className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-600 dark:text-zinc-300">
                      {cert.category}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  {cert.title}
                </h3>

                {cert.event && cert.event !== cert.title && (
                  <p className="mt-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    Event: {cert.event}
                  </p>
                )}

                <p className="mt-3 flex-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {cert.description}
                </p>

                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5 text-brand" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-surface-card shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-5 py-4">
                <div>
                  <h3
                    id="certificate-modal-title"
                    className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {selectedCert.achievement}
                    {selectedCert.category ? ` • ${selectedCert.category}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="bg-zinc-100 dark:bg-[#09090d] p-4 sm:p-6">
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} certificate preview`}
                  className="mx-auto max-h-[65vh] w-auto rounded-xl border border-zinc-200 dark:border-white/10 object-contain"
                />
              </div>

              <div className="px-5 py-4 border-t border-zinc-200 dark:border-white/10">
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  {selectedCert.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
