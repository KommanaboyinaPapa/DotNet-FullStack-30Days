"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Layers,
  Database,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

type CategoryId =
  | "all"
  | "programming"
  | "aiml"
  | "frameworks"
  | "databases"
  | "tools";

type SkillCategory = {
  id: Exclude<CategoryId, "all">;
  title: string;
  subtitle: string;
  icon: typeof Code2;
  items: string[];
};

const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages for AI engineering, backend APIs, and systems logic",
    icon: Code2,
    items: ["Java", "Python", "JavaScript", "SQL", "C"],
  },
  {
    id: "aiml",
    title: "AI & Machine Learning",
    subtitle: "Retrieval-augmented generation, NLP, deep learning, and evaluation",
    icon: Cpu,
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "RAG",
      "Generative AI",
      "Embeddings",
      "Semantic Search",
      "Model Evaluation",
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    subtitle: "Full-stack web services, API backends, and ML/CV libraries",
    icon: Layers,
    items: [
      "Spring Boot",
      "FastAPI",
      "React.js",
      "Node.js",
      "Express.js",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "OpenCV",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational schema design, cloud-hosted MySQL, and document stores",
    icon: Database,
    items: ["MySQL", "MongoDB", "Aiven Cloud MySQL"],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Version control, containerization, API testing, and CI/CD pipelines",
    icon: Wrench,
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Maven",
      "Jenkins",
      "GitHub Actions",
    ],
  },
];

export function Skills() {
  const [selected, setSelected] = useState<CategoryId>("all");

  const visibleCategories =
    selected === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selected);

  return (
    <section id="skills" className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
          >
            03 / TECHNOLOGY — INTERACTIVE TECH STACK
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.05 }}
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
          >
            AI engineering, backend &amp; full-stack capabilities.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base leading-relaxed text-[#64748B]"
          >
            Filter by domain to inspect the languages, ML/RAG frameworks, databases, and
            engineering tools I build with.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelected("all")}
            className={`relative isolate rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              selected === "all"
                ? "text-white"
                : "border border-slate-200 bg-[#F8FAFC] text-[#64748B] hover:border-[#6366F1] hover:text-[#172554]"
            }`}
          >
            {selected === "all" ? (
              <motion.span
                layoutId="skillsFilterPill"
                transition={{ duration: 0.25, ease }}
                className="absolute inset-0 z-0 rounded-full bg-[#172554] shadow-2xs"
              />
            ) : null}
            <span className="relative z-10">All Categories</span>
          </motion.button>
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(cat.id)}
              className={`relative isolate rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                selected === cat.id
                  ? "text-white"
                  : "border border-slate-200 bg-[#F8FAFC] text-[#64748B] hover:border-[#6366F1] hover:text-[#172554]"
              }`}
            >
              {selected === cat.id ? (
                <motion.span
                  layoutId="skillsFilterPill"
                  transition={{ duration: 0.25, ease }}
                  className="absolute inset-0 z-0 rounded-full bg-[#172554] shadow-2xs"
                />
              ) : null}
              <span className="relative z-10">{cat.title}</span>
            </motion.button>
          ))}
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <motion.div
          layout
          className={`mt-10 grid gap-5 ${
            visibleCategories.length === 1
              ? "mx-auto max-w-2xl grid-cols-1"
              : "md:grid-cols-2 lg:grid-cols-6"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => {
              const Icon = cat.icon;
              const colSpanClass =
                visibleCategories.length === 1
                  ? ""
                  : idx < 2
                    ? "lg:col-span-3"
                    : "lg:col-span-2";
              const isHighlighted = cat.id === "aiml";

              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.4, ease, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className={`group flex flex-col rounded-3xl border p-6 shadow-2xs transition-colors hover:border-[#6366F1]/60 hover:shadow-sm ${colSpanClass} ${
                    isHighlighted
                      ? "border-[#6366F1]/25 bg-[#EDE9FE]/35"
                      : "border-slate-200 bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#6366F1] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#172554]">
                          {cat.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#64748B]">{cat.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                      {String(cat.items.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.15, ease }}
                        className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#172554] transition-colors hover:border-[#6366F1] hover:text-[#6366F1]"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
