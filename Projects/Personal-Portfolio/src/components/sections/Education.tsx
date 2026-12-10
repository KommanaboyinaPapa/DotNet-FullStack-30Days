"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

type EducationEntry = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
  current?: boolean;
};

const educationHistory: EducationEntry[] = [
  {
    degree: "B.Tech – Artificial Intelligence and Data Science",
    institution: "Seshadri Rao Gudlavalleru Engineering College",
    location: "Gudlavalleru, Andhra Pradesh",
    period: "2023 – 2027",
    scoreLabel: "CGPA",
    scoreValue: "9.09",
    details:
      "Core coursework in Machine Learning, Data Structures & Algorithms, DBMS, Operating Systems, and Full-Stack Software Engineering. Serving as Chief Technical Ambassador.",
    current: true,
  },
  {
    degree: "Intermediate Education (MPC)",
    institution: "Sri Gowthami Junior College",
    location: "Chirala, Andhra Pradesh",
    period: "2021 – 2023",
    scoreLabel: "Percentage",
    scoreValue: "97%",
    details:
      "Strong quantitative foundation in Mathematics, Physics, and Chemistry prior to engineering studies.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Sri Chaitanya Techno School",
    location: "Andhra Pradesh",
    period: "2021",
    scoreLabel: "Percentage",
    scoreValue: "99%",
    details: "Completed secondary schooling with academic distinction.",
  },
];

export function Education() {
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
    <section id="education" className="scroll-mt-20 bg-[#F8FAFC] py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
          >
            02 / EDUCATION — ACADEMIC FOUNDATION
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease: MOTION_EASE, delay: 0.05 }}
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
          >
            Consistent academic excellence from school to engineering.
          </motion.h2>
        </div>

        <div ref={timelineRef} className="relative mx-auto mt-12 max-w-4xl pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-3 bottom-3 w-0.5 rounded-full bg-slate-200 sm:left-3.5"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-2.5 top-3 bottom-3 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#172554] via-[#6366F1] to-[#EDE9FE] sm:left-3.5"
          />

          <div className="space-y-5">
            {educationHistory.map((item, idx) => (
              <div key={item.degree} className="relative">
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.35, ease: MOTION_EASE, delay: idx * 0.06 }}
                  className={`absolute -left-[23px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-white sm:-left-[31px] ${
                    item.current
                      ? "border-[#6366F1] ring-4 ring-[#EDE9FE]"
                      : "border-[#64748B] ring-4 ring-[#F8FAFC]"
                  }`}
                />

                <motion.div
                  initial={{ opacity: 0, x: -10, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.5, ease: MOTION_EASE, delay: idx * 0.07 }}
                  whileHover={{ y: -3 }}
                  className={`group rounded-2xl border bg-white p-6 shadow-2xs transition-colors hover:shadow-sm ${
                    item.current
                      ? "border-[#6366F1]/35 hover:border-[#6366F1]"
                      : "border-slate-200 hover:border-[#6366F1]/50"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                          item.current
                            ? "border-[#EDE9FE] bg-[#EDE9FE]/70 text-[#6366F1]"
                            : "border-slate-200 bg-[#F8FAFC] text-[#172554]"
                        }`}
                      >
                        {item.current ? (
                          <GraduationCap className="h-5 w-5" />
                        ) : (
                          <BookOpen className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-lg font-bold text-[#172554]">
                            {item.degree}
                          </h3>
                          {item.current ? (
                            <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#172554]">
                              Pursuing
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#172554]/85">
                          {item.institution} ·{" "}
                          <span className="font-normal text-[#64748B]">{item.location}</span>
                        </p>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#64748B]">
                          {item.details}
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 font-mono text-xs font-medium text-[#64748B]">
                        <Calendar className="h-3.5 w-3.5 text-[#64748B]" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#6366F1]/25 bg-[#EDE9FE]/70 px-3 py-1 font-mono text-xs font-bold text-[#172554]">
                        <Award className="h-3.5 w-3.5 text-[#6366F1]" />
                        {item.scoreLabel}: {item.scoreValue}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
