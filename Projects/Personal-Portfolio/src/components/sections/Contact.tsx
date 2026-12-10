"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  CheckCircle2,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

export function Contact() {
  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    | { type: "success"; message: string }
    | { type: "error"; message: string }
    | null
  >(null);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const emailIsValid = useMemo(() => {
    if (!fromEmail.trim()) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fromEmail.trim());
  }, [fromEmail]);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!fromEmail.trim()) next.email = "Please enter your email.";
    else if (!emailIsValid) next.email = "Please enter a valid email address.";
    if (!message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("name", name.trim());
      fd.append("email", fromEmail.trim());
      if (subject.trim()) fd.append("subject", subject.trim());
      fd.append("message", message.trim());

      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });

      if (res.ok) {
        setStatus({
          type: "success",
          message:
            "Thank you! Your message has been sent successfully. I will get back to you soon.",
        });
        setName("");
        setFromEmail("");
        setSubject("");
        setMessage("");
        setErrors({});
        return;
      }

      setStatus({
        type: "error",
        message: `Could not send automatically. Please email me directly at ${siteConfig.email}.`,
      });
    } catch {
      setStatus({
        type: "error",
        message: `Network error occurred. Please email me directly at ${siteConfig.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
          >
            07 / CONTACT — LET&apos;S CONNECT
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.05 }}
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
          >
            Open to 2026/2027 engineering &amp; AI opportunities.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base leading-relaxed text-[#64748B]"
          >
            Reach out for AI engineering internships, full-stack software roles, or technical
            collaborations.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18, ease }}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-blue-300 hover:bg-white hover:shadow-xs"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="block truncate font-heading text-sm font-bold text-slate-900 hover:text-blue-700 transition"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => copyToClipboard(siteConfig.email, "email")}
                  className="shrink-0 rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:border-blue-300 hover:text-blue-700 transition"
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18, ease }}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-blue-300 hover:bg-white hover:shadow-xs"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-purple-700">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <a
                      href={`tel:+91${siteConfig.phoneRaw}`}
                      className="block font-heading text-sm font-bold text-slate-900 hover:text-blue-700 transition"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => copyToClipboard(siteConfig.phone, "phone")}
                  className="shrink-0 rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:border-blue-300 hover:text-blue-700 transition"
                  aria-label="Copy phone number"
                  title="Copy phone number"
                >
                  {copiedPhone ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* GitHub & Conditional LinkedIn */}
            <div className={`grid gap-3.5 ${siteConfig.linkedin ? "sm:grid-cols-2" : "grid-cols-1"}`}>
              <motion.a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.18, ease }}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-blue-300 hover:bg-white hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800">
                    <GithubIcon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      GitHub
                    </p>
                    <p className="font-heading text-sm font-bold text-slate-900 group-hover:text-blue-700 transition">
                      KommanaboyinaPapa
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-700 transition" />
              </motion.a>

              {siteConfig.linkedin ? (
                <motion.a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.18, ease }}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-blue-300 hover:bg-white hover:shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                      <LinkedinIcon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        LinkedIn
                      </p>
                      <p className="font-heading text-sm font-bold text-slate-900 group-hover:text-blue-700 transition">
                        View Profile
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-700 transition" />
                </motion.a>
              ) : null}
            </div>

            {/* Location Card */}
            <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-5 text-xs text-slate-700 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <MapPin className="h-4 w-4 text-blue-600" />
                <span>{siteConfig.location}</span>
              </div>
              <p className="leading-relaxed text-slate-600">
                {siteConfig.availability}. Available for technical interviews and team projects.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Working Formspree Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8 shadow-2xs">
              <div className="mb-6 flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Send a Message
                </span>
              </div>

              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or colleague name"
                      className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                        errors.name ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Your Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                        errors.email ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                    {errors.email ? (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship Opportunity / AI & Full-Stack Role"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, interview availability, or project inquiries..."
                    className={`w-full resize-none rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                      errors.message ? "border-red-400" : "border-slate-200"
                    }`}
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  ) : null}
                </div>

                <AnimatePresence mode="wait">
                  {status ? (
                    <motion.div
                      key={status.type}
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.28, ease }}
                      className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-xs font-medium ${
                        status.type === "success"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-red-200 bg-red-50 text-red-800"
                      }`}
                    >
                      {status.type === "success" ? (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 360, damping: 20 }}
                          className="shrink-0"
                        >
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                        </motion.span>
                      ) : null}
                      <span>{status.message}</span>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.16, ease }}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#172554] px-6 text-sm font-semibold text-white shadow-2xs transition-colors hover:bg-[#6366F1] disabled:cursor-not-allowed disabled:opacity-75"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
