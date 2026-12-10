"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Server,
  GitBranch,
  Award,
  GraduationCap,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

const journeySteps = [
  {
    period: "2023 – 2027",
    title: "B.Tech AI & Data Science · SRGEC",
    detail: "Maintaining a 9.09 CGPA and serving as Chief Technical Ambassador.",
    active: true,
  },
  {
    period: "May 2026 – Present",
    title: "Full Stack Development Intern · Elevance Skills",
    detail: "Recognized as Elite Performer shipping React, Node.js, MySQL & MongoDB apps.",
    active: true,
  },
  {
    period: "Aug – Oct 2024",
    title: "AI Intern · Adverk",
    detail: "Applied supervised ML pipelines, dataset preparation, and model evaluation in Python.",
  },
  {
    period: "2021 – 2023",
    title: "Intermediate (MPC) · 97%",
    detail: "Strong quantitative foundation in Mathematics, Physics & Chemistry.",
  },
];

const focusAreas = [
  {
    title: "AI, Machine Learning & RAG Systems",
    description:
      "Designing grounded Retrieval-Augmented Generation pipelines (FAISS, Sentence Transformers, CrossEncoder reranking, Gemini) and transfer-learning computer vision systems (MobileNetV2).",
    icon: Cpu,
    tags: ["Python", "FastAPI", "FAISS", "TensorFlow", "Gemini"],
  },
  {
    title: "Full-Stack & Backend Engineering",
    description:
      "Building structured REST APIs and web applications with Java, Spring Boot, React.js, Node.js, and Express.js — backed by SAP Certified Backend Developer (ABAP) training.",
    icon: Server,
    tags: ["Java", "Spring Boot", "React.js", "Node.js", "MySQL", "MongoDB"],
  },
  {
    title: "Engineering Discipline",
    description:
      "Writing modular, verified code with automated test suites, Docker containerization, and clean GitHub workflows.",
    icon: GitBranch,
    tags: ["Docker", "Git & GitHub", "JWT Auth", "REST APIs"],
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-y border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        {/* Editorial Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, ease }}
              className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
            >
              01 / ABOUT — PERSONAL STORY
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, ease, delay: 0.05 }}
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
            >
              Engineering intelligent systems with architectural clarity.
            </motion.h2>
          </div>

          {/* Editorial Stat Callouts */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="flex items-center gap-6 shrink-0"
          >
            <div className="border-l-2 border-[#6366F1] pl-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                Academic Standing
              </p>
              <p className="mt-0.5 font-heading text-2xl font-bold text-[#172554]">
                {siteConfig.cgpa} <span className="text-sm font-semibold text-[#64748B]">CGPA</span>
              </p>
            </div>
            <div className="border-l-2 border-[#172554] pl-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                Enterprise Backend
              </p>
              <p className="mt-0.5 font-heading text-lg font-bold text-[#172554]">
                SAP ABAP Certified
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Narrative + Focus Areas */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, ease }}
              className="border-l-2 border-[#EDE9FE] pl-6 space-y-4"
            >
              <p className="text-base sm:text-lg leading-relaxed text-[#172554]">
                I am a B.Tech undergraduate in{" "}
                <span className="font-semibold">Artificial Intelligence and Data Science</span> at{" "}
                <span className="font-semibold">
                  {siteConfig.college} ({siteConfig.collegeShort})
                </span>{" "}
                (Class of {siteConfig.graduation}, CGPA {siteConfig.cgpa}).
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#64748B]">
                My work bridges applied AI/ML and Generative AI pipelines with dependable
                full-stack and backend systems — spanning{" "}
                <span className="font-semibold text-[#172554]">Java &amp; Spring Boot</span>,{" "}
                <span className="font-semibold text-[#172554]">Python &amp; FastAPI</span>, and{" "}
                <span className="font-semibold text-[#172554]">React.js</span>. Alongside my
                development skills, I hold the{" "}
                <span className="font-semibold text-[#6366F1]">
                  SAP Certified Backend Developer (ABAP)
                </span>{" "}
                credential.
              </p>
            </motion.div>

            {/* Editorial Focus List */}
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {focusAreas.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.45, ease, delay: idx * 0.06 }}
                    className="group py-5 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EDE9FE] bg-[#EDE9FE]/60 text-[#6366F1] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-base font-bold text-[#172554]">
                          {area.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                          {area.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {area.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#172554]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Personal Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#172554]">
                Personal Journey
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#172554]">
                <GraduationCap className="h-3.5 w-3.5 text-[#6366F1]" />
                2021 – 2027
              </span>
            </div>

            <div className="relative mt-6 space-y-6 pl-6">
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-1.5 bottom-1.5 w-px bg-slate-300"
              />
              {journeySteps.map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.4, ease, delay: 0.06 + idx * 0.06 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-1.5 h-3 w-3 rounded-full border-2 bg-white ${
                      step.active ? "border-[#6366F1]" : "border-[#64748B]"
                    }`}
                  />
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
                    {step.period}
                  </p>
                  <h4 className="mt-1 font-heading text-sm font-bold text-[#172554]">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#6366F1]" />
                <span className="text-xs font-semibold text-[#172554]">
                  {siteConfig.sapCertification.title}
                </span>
              </div>
              <a
                href={siteConfig.sapCertification.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-semibold text-[#6366F1] hover:underline"
              >
                Verify ↗
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
