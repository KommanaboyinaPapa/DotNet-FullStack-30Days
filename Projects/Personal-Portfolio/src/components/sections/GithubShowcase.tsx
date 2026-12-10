"use client";

import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, ArrowUpRight, Code2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { siteConfig } from "@/lib/site";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

const additionalRepositories = [
  {
    name: "Orders Tracking System Inside Restaurants",
    repoName: "Orders-Tracking-System-Inside-Restaurants",
    language: "TypeScript · Next.js",
    description:
      "Full-stack restaurant billing, customer, table, and kitchen order tracking application built with Next.js 15, TypeScript, and MongoDB.",
    url: "https://github.com/KommanaboyinaPapa/Orders-Tracking-System-Inside-Restaurants",
    live: "https://papaordertrackingsystem.vercel.app",
  },
  {
    name: "InsureSmart AI Analysis (Adaptation)",
    repoName: "smart_insure",
    language: "Python · Flask · Gemini",
    description:
      "Generative AI insurance analysis & policy recommendation app built with Flask, SQLite, Gemini AI, and Pytest (maintained adaptation attributed to Krishnakoushik123).",
    url: "https://github.com/KommanaboyinaPapa/smart_insure",
  },
  {
    name: "Student Academic & Career Portal",
    repoName: "StudentPortalSystem",
    language: "TypeScript · React · Recharts",
    description:
      "Responsive academic, placement, and competition portal featuring lazy-loaded routes, accessible keyboard navigation, and interactive charts.",
    url: "https://github.com/KommanaboyinaPapa/StudentPortalSystem",
  },
];

export function GithubShowcase() {
  return (
    <section id="github" className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, ease }}
              className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
            >
              OPEN SOURCE — GITHUB SHOWCASE
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, ease, delay: 0.05 }}
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
            >
              Additional repositories &amp; engineering code.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, ease, delay: 0.1 }}
              className="mt-3 text-sm sm:text-base leading-relaxed text-[#64748B]"
            >
              Public repositories from{" "}
              <span className="font-mono font-semibold text-[#172554]">
                github.com/KommanaboyinaPapa
              </span>{" "}
              covering full-stack web apps and applied AI prototypes.
            </motion.p>
          </div>

          <motion.a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18, ease }}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#172554] px-5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#6366F1]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>Explore All Repositories</span>
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {additionalRepositories.map((repo, idx) => (
            <motion.article
              key={repo.repoName}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, ease, delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-colors hover:border-[#6366F1]/60 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#172554] transition-transform duration-300 group-hover:scale-105">
                    <FolderGit2 className="h-4 w-4" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EDE9FE]/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#172554]">
                    <Code2 className="h-3 w-3 text-[#6366F1]" />
                    {repo.language}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-base font-bold text-[#172554]">
                  {repo.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#64748B]">
                  {repo.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172554] hover:text-[#6366F1] transition"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Repository</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                {repo.live ? (
                  <a
                    href={repo.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#EDE9FE] px-2.5 py-1 text-xs font-semibold text-[#172554] hover:bg-[#6366F1] hover:text-white transition"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
