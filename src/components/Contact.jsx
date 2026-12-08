import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import {
  contactFormOptions,
  contactInfo,
  getVerifiedWhatsAppLink,
} from "../data/portfolioData";
import {
  submitContactMessage,
  validateContactForm,
} from "../services/contactService";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  purpose: contactFormOptions.purposes[0],
  budget: contactFormOptions.budgets[0],
  message: "",
  website: "", // Honeypot
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null); // { type: "success" | "error", text: string }
  const [whatsappNotice, setWhatsappNotice] = useState(false);
  const formLoadedAtRef = useRef(Date.now());

  const verifiedWhatsAppUrl = getVerifiedWhatsAppLink();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitState(null);

    // Silently ignore automated honeypot submissions
    if (formData.website.trim()) {
      setSubmitState({
        type: "success",
        text: "Thank you! Your message has been received and I will respond shortly.",
      });
      setFormData(INITIAL_FORM);
      return;
    }

    const { errors, payload } = validateContactForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitContactMessage(payload, {
        website: formData.website,
        formLoadedAt: formLoadedAtRef.current,
      });

      setSubmitState({
        type: "success",
        text:
          result?.message ||
          "Thank you! Your message has been sent successfully and I will respond shortly.",
      });
      setFormData(INITIAL_FORM);
      setFieldErrors({});
      formLoadedAtRef.current = Date.now();
    } catch (err) {
      if (err?.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      }
      setSubmitState({
        type: "error",
        text:
          err?.message ||
          "Failed to submit your inquiry. You can also reach out directly via email.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Work Together"
          description="Have a project in mind, a job opportunity, or just want to connect? Feel free to reach out. I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct Contact & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card p-6 sm:p-7 shadow-card-light dark:shadow-card-dark space-y-5">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                Direct Channels
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-zinc-100 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] p-3.5 hover:border-brand/40 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-dark dark:text-brand-light">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Email</p>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 break-all">
                      {contactInfo.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:+91${contactInfo.mobileFromResume}`}
                  className="flex items-start gap-3.5 rounded-xl border border-zinc-100 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] p-3.5 hover:border-brand/40 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-dark dark:text-brand-light">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Mobile</p>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {contactInfo.displayPhone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-zinc-100 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-dark dark:text-brand-light">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Location</p>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {contactInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Contact Button — Enabled only when verified */}
              <div className="pt-2">
                {verifiedWhatsAppUrl ? (
                  <a
                    href={verifiedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => setWhatsappNotice((prev) => !prev)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp (Verification Required)</span>
                    </button>
                    {whatsappNotice && (
                      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        WhatsApp chat link is paused until the 10-digit international
                        number is verified in{" "}
                        <code className="font-mono text-zinc-700 dark:text-zinc-300">
                          src/data/portfolioData.js
                        </code>{" "}
                        (provided: {contactInfo.whatsapp.providedNumber}).
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-zinc-200 dark:border-white/10">
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                  Social Profiles
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={contactInfo.socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] py-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-brand/40 hover:text-brand-dark dark:hover:text-brand-light transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={contactInfo.socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] py-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-brand/40 hover:text-brand-dark dark:hover:text-brand-light transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={contactInfo.socials.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] py-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-brand/40 hover:text-brand-dark dark:hover:text-brand-light transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-card p-6 sm:p-8 shadow-card-light dark:shadow-card-dark space-y-5"
            >
              {/* Honeypot anti-spam field (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-[#09090d] px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-500">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                  >
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-[#09090d] px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="purpose"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                  >
                    Purpose of Contact <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="purpose"
                    name="purpose"
                    required
                    value={formData.purpose}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-[#09090d] px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  >
                    {contactFormOptions.purposes.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.purpose && (
                    <p className="mt-1.5 text-xs text-rose-500">
                      {fieldErrors.purpose}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                  >
                    Project Budget <span className="text-zinc-400">(Optional)</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-[#09090d] px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  >
                    {contactFormOptions.budgets.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2"
                >
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project scope, timeline, or how we can collaborate..."
                  className="w-full resize-y rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-[#09090d] px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.message}</p>
                )}
              </div>

              {submitState && (
                <div
                  role="alert"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    submitState.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {submitState.type === "success" ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  )}
                  <p>{submitState.text}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-hover transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
