"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Calendar,
  Building2,
  CheckCircle2,
  Cpu,
  Code2,
  Award,
  ExternalLink,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  type: string;
  recognition?: string;
  summary: string;
  bullets: string[];
  tech: string[];
  projects?: { label: string; url: string }[];
  icon: typeof Code2;
};

const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Development Intern",
    company: "Elevance Skills",
    period: "May 2026 – Present",
    type: "Full-Stack Engineering Internship",
    recognition: "Elite Performer",
    summary:
      "End-to-end full-stack web application development spanning frontend architecture, RESTful API design, relational and NoSQL database integration, authentication, and cloud deployment.",
    bullets: [
      "Engineered responsive React.js & JavaScript single-page frontends integrated with Node.js and Express.js backend services.",
      "Designed relational schemas in MySQL / Aiven Cloud MySQL and document models in MongoDB for Travel Booking Platform and StackOverflow Clone.",
      "Implemented JWT authentication, role-based middleware, CRUD operations, dynamic pricing, refund workflows, and Razorpay checkout flows.",
      "Verified application stability with automated Node.js test scripts and deployed live frontends and APIs to Vercel.",
    ],
    tech: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "Aiven Cloud MySQL",
      "MongoDB",
      "REST APIs",
      "JWT",
    ],
    projects: [
      {
        label: "Travel Booking Platform",
        url: "https://github.com/KommanaboyinaPapa/travel-booking-platform",
      },
      {
        label: "StackOverflow Clone",
        url: "https://github.com/KommanaboyinaPapa/stackoverflow-clone",
      },
    ],
    icon: Code2,
  },
  {
    role: "AI Intern",
    company: "Adverk",
    period: "August 2024 – October 2024",
    type: "Artificial Intelligence Internship",
    summary:
      "Completed foundational industry internship focused on applied Artificial Intelligence and Machine Learning workflows using Python.",
    bullets: [
      "Explored supervised machine learning pipelines, dataset preparation, and model evaluation techniques in Python.",
      "Practiced applying foundational AI and data science concepts to structured problem statements.",
    ],
    tech: ["Python", "Machine Learning", "Data Analysis", "AI Foundations"],
    icon: Cpu,
  },
];

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 62%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, ease }}
              className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
            >
              05 / EXPERIENCE — PROFESSIONAL TIMELINE
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, ease, delay: 0.05 }}
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
            >
              Internship experience in AI &amp; full-stack engineering.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="max-w-md text-sm leading-relaxed text-[#64748B]"
          >
            Hands-on engineering roles shipping full-stack web applications and practicing
            applied machine learning workflows.
          </motion.p>
        </div>

        {/* Distinctive Editorial Timeline */}
        <div ref={timelineRef} className="relative mx-auto mt-12 max-w-5xl pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-3 bottom-3 w-0.5 rounded-full bg-slate-200 sm:left-3.5"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-2.5 top-3 bottom-3 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#172554] via-[#6366F1] to-[#EDE9FE] sm:left-3.5"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <div key={`${exp.company}-${exp.role}`} className="relative">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.35, ease, delay: idx * 0.08 }}
                    className={`absolute -left-[23px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-white sm:-left-[31px] ${
                      idx === 0
                        ? "border-[#6366F1] ring-4 ring-[#EDE9FE]"
                        : "border-[#172554] ring-4 ring-[#F8FAFC]"
                    }`}
                  />

                  <motion.article
                    initial={{ opacity: 0, x: -10, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.5, ease, delay: idx * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="group rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs transition-colors hover:border-[#6366F1]/60 hover:shadow-sm"
                  >
                    <div className="grid gap-6 lg:grid-cols-12">
                      {/* Left Rail: Metadata */}
                      <div className="lg:col-span-4 lg:border-r lg:border-slate-100 lg:pr-6 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EDE9FE] bg-[#EDE9FE]/70 text-[#6366F1] transition-transform duration-300 group-hover:scale-105">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="inline-flex items-center gap-1.5 font-heading text-base font-bold text-[#172554]">
                              <Building2 className="h-4 w-4 text-[#6366F1]" />
                              {exp.company}
                            </p>
                            <p className="text-xs text-[#64748B]">{exp.type}</p>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 font-mono text-xs font-semibold text-[#172554]">
                          <Calendar className="h-3.5 w-3.5 text-[#6366F1]" />
                          <span>{exp.period}</span>
                        </div>

                        {exp.recognition ? (
                          <div>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-bold text-[#172554]">
                              <Award className="h-3.5 w-3.5 text-[#6366F1]" />
                              <span>{exp.recognition}</span>
                            </span>
                          </div>
                        ) : null}
                      </div>

                      {/* Right Rail: Role & Impact */}
                      <div className="lg:col-span-8 space-y-4">
                        <h3 className="font-heading text-xl font-bold text-[#172554] sm:text-2xl">
                          {exp.role}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#64748B]">{exp.summary}</p>

                        <ul className="grid gap-2.5 sm:grid-cols-2">
                          {exp.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#172554]/85"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.projects?.length ? (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                              Delivered:
                            </span>
                            {exp.projects.map((p) => (
                              <motion.a
                                key={p.label}
                                href={p.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-1 rounded-full bg-[#EDE9FE]/80 px-3 py-1 text-xs font-semibold text-[#172554] transition-colors hover:bg-[#6366F1] hover:text-white"
                              >
                                <span>{p.label}</span>
                                <ExternalLink className="h-3 w-3" />
                              </motion.a>
                            ))}
                          </div>
                        ) : null}

                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#172554]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
