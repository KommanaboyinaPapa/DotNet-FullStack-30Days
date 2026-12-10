"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Trophy, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

const achievements = [
  {
    title: "Chief Technical Ambassador",
    organization: "Seshadri Rao Gudlavalleru Engineering College",
    category: "Campus Leadership",
    description:
      "Representing technical initiatives at SRGEC, mentoring peers on full-stack development and applied AI practices, and fostering student engineering collaboration.",
    icon: Users,
  },
  {
    title: "Elevance Skills Elite Performer",
    organization: "Elevance Skills",
    category: "Internship Recognition",
    description:
      "Recognized as an Elite Performer during the Elevance Skills Full Stack Development internship for delivering multi-module React, Express, MySQL, and MongoDB applications.",
    icon: Award,
  },
  {
    title: "Participation in Three Hackathons",
    organization: "Inter-College & National Innovation Events",
    category: "Competitive Building",
    description:
      "Collaborated across three hackathons under tight deadlines to architect, prototype, and pitch full-stack and AI-driven technical solutions.",
    icon: Trophy,
  },
  {
    title: `${siteConfig.cgpa} CGPA Academic Excellence`,
    organization: "B.Tech AI & Data Science · SRGEC",
    category: "Academic Standing",
    description:
      "Maintaining a 9.09 CGPA in B.Tech Artificial Intelligence & Data Science alongside prior academic distinctions (97% Intermediate, 99% SSC).",
    icon: GraduationCap,
  },
];

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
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
            RECOGNITION — LEADERSHIP &amp; ACHIEVEMENTS
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.05 }}
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
          >
            Technical leadership, hackathons &amp; academic record.
          </motion.h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, ease, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                className="group rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs transition-colors hover:border-[#6366F1]/60 hover:shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EDE9FE] bg-[#EDE9FE]/70 text-[#6366F1] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#172554]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#6366F1] mt-0.5">
                      {item.organization}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
