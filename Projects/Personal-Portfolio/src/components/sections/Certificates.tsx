"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ExternalLink,
  Sparkles,
  Layers,
  X,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SapLogo } from "@/components/icons/SapLogo";
import { siteConfig } from "@/lib/site";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issuerCategory: string;
  tagline: string;
  description: string;
  skills: string[];
  credentialUrl?: string;
  featured?: boolean;
  useSapLogo?: boolean;
  icon?: typeof Award;
};

const certificates: Certificate[] = [
  {
    id: "sap-abap",
    title: siteConfig.sapCertification.title,
    issuer: siteConfig.sapCertification.issuer,
    issuerCategory: "Enterprise Backend Certification",
    tagline:
      "SAP certification validating backend development capabilities in ABAP programming and enterprise data modeling.",
    description:
      "Recognized SAP certification covering ABAP backend engineering concepts including ABAP Dictionary, modular application development, object-oriented ABAP, and database processing.",
    skills: [
      "SAP ABAP",
      "ABAP Dictionary",
      "Object-Oriented ABAP",
      "Backend Logic",
      "Enterprise Data Modeling",
    ],
    credentialUrl: siteConfig.sapCertification.credentialUrl || undefined,
    featured: true,
    useSapLogo: true,
  },
  {
    id: "salesforce-ai",
    title: "Salesforce Certified AI Associate",
    issuer: "Salesforce",
    issuerCategory: "Cloud & AI Certification",
    tagline:
      "Foundational AI certification covering predictive & generative AI principles and responsible AI ethics in CRM ecosystems.",
    description:
      "Validates foundational expertise in artificial intelligence concepts, data quality for AI, responsible AI principles, and AI-driven CRM workflows within the Salesforce ecosystem.",
    skills: [
      "AI Fundamentals",
      "Responsible AI",
      "Data Quality",
      "CRM AI Workflows",
    ],
    icon: Sparkles,
  },
  {
    id: "nptel-iiot",
    title: "Industry 4.0 and Industrial Internet of Things",
    issuer: "NPTEL (IIT)",
    issuerCategory: "Academic & Systems Certification",
    tagline:
      "National certification examining connected industrial systems, smart sensors, cyber-physical architectures, and Industry 4.0.",
    description:
      "Completed through the NPTEL / IIT certification program covering Industrial Internet of Things architectures, sensor networks, cloud connectivity, and Industry 4.0 engineering principles.",
    skills: [
      "Industry 4.0",
      "Industrial IoT",
      "Connected Systems",
      "Cyber-Physical Architecture",
    ],
    icon: Layers,
  },
];

export function Certificates() {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="certificates"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
          >
            06 / CREDENTIALS — CERTIFICATIONS
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.05 }}
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
          >
            Verified industry &amp; academic credentials.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base leading-relaxed text-[#64748B]"
          >
            Recognized certifications validating backend development in SAP ABAP, applied AI
            foundations, and connected industrial systems.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {certificates.map((cert, idx) => {
            const Icon = cert.icon ?? Award;
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, ease, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col justify-between rounded-3xl border p-6 sm:p-7 shadow-2xs transition-colors hover:shadow-md ${
                  cert.featured
                    ? "border-[#6366F1]/40 bg-[#EDE9FE]/30 hover:border-[#6366F1]"
                    : "border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-[#6366F1]/60"
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    {cert.useSapLogo ? (
                      <div className="flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-2.5 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                        <SapLogo className="h-7 w-auto" />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#6366F1] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                    )}

                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold leading-snug text-[#172554]">
                    {cert.title}
                  </h3>

                  <div className="mt-1.5 flex items-center gap-2 text-xs">
                    <span className="font-bold text-[#6366F1]">{cert.issuer}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[#64748B]">{cert.issuerCategory}</span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#64748B]">
                    {cert.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#172554]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#172554] hover:text-[#6366F1] transition"
                  >
                    <span>Credential Preview</span>
                  </button>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#172554] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#6366F1]"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#172554] transition hover:border-[#6366F1] hover:text-[#6366F1]"
                    >
                      <span>View Details</span>
                      <CheckCircle2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>

      {/* Credential Details Modal */}
      <AnimatePresence>
        {activeCert ? (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} details`}
          >
            <div className="absolute inset-0 bg-[#172554]/45 backdrop-blur-[2px]" />

            <motion.div
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    Verified Credential
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#172554]">
                    {activeCert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[#6366F1]">
                    Issuing Organization: {activeCert.issuer}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setActiveCert(null)}
                  className="rounded-full border border-slate-200 p-1.5 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172554] transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="mb-1 font-mono text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-[#64748B]">
                    {activeCert.description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Skills Validated
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#172554]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {!activeCert.credentialUrl ? (
                  <p className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#64748B]">
                    External credential verification URL has not yet been attached to this
                    repository. Available upon request during technical interviews.
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
                {activeCert.credentialUrl ? (
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#6366F1] px-5 py-2 text-xs font-semibold text-white hover:bg-[#172554] transition"
                  >
                    <span>Open Official Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="rounded-full bg-[#172554] px-5 py-2 text-xs font-semibold text-white hover:bg-[#6366F1] transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
