"use client";

import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  Download,
  Mail,
  ArrowRight,
  MapPin,
  GraduationCap,
  Code2,
  Cpu,
  Award,
} from "lucide-react";

import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { MOTION_EASE } from "@/components/motion/FadeIn";
import { Magnetic } from "@/components/motion/MagneticButton";

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: MOTION_EASE },
  },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(35);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });
  const cursorSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(99, 102, 241, 0.08), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#F8FAFC] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20"
    >
      {/* Subtle architectural dot grid + cursor-responsive ambient field */}
      <div
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />
      {!shouldReduceMotion ? (
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: cursorSpotlight }}
          aria-hidden="true"
        />
      ) : null}

      {/* Minimal soft lavender accent */}
      <div
        className="pointer-events-none absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-[#EDE9FE]/70 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Top Editorial Meta Row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6366F1]">
              00 / PORTFOLIO
            </span>
            <span className="text-slate-300">•</span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
              AI ENGINEER &amp; FULL STACK DEVELOPER
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 shadow-2xs">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!shouldReduceMotion ? (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              ) : null}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-[#172554]">
              {siteConfig.availability}
            </span>
          </div>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typography & CTAs */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Typeset Name */}
            <motion.p
              variants={heroItemVariants}
              className="font-heading text-xs font-bold uppercase tracking-[0.26em] text-[#6366F1] sm:text-sm"
            >
              KOMMANABOYINA PAPA
            </motion.p>

            {/* Main Editorial Headline */}
            <motion.h1
              variants={heroItemVariants}
              className="mt-3 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-[#172554] sm:text-5xl lg:text-[3.5rem]"
            >
              Building Intelligent Systems.
              <span className="mt-1 block text-[#6366F1]">
                Creating Real-World Impact.
              </span>
            </motion.h1>

            {/* Professional Identity */}
            <motion.div
              variants={heroItemVariants}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#EDE9FE] bg-[#EDE9FE]/65 px-3 py-1.5"
            >
              <Cpu className="h-3.5 w-3.5 text-[#6366F1]" />
              <span className="font-mono text-xs font-semibold tracking-wide text-[#172554]">
                AI Engineer | Full Stack Developer
              </span>
            </motion.div>

            {/* Animated Introduction */}
            <motion.p
              variants={heroItemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg"
            >
              {siteConfig.heroIntro}
            </motion.p>

            {/* Primary CTAs with Subtle Magnetic Interaction */}
            <motion.div
              variants={heroItemVariants}
              className="mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto"
            >
              <Magnetic className="w-full sm:w-auto">
                <Link
                  href="#projects"
                  className="group inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#172554] px-6 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#6366F1]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <a
                  href="/resume.pdf"
                  download="Papa_Kommanaboyina_Resume.pdf"
                  className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-[#172554] shadow-2xs transition-colors hover:border-[#6366F1] hover:text-[#6366F1]"
                >
                  <Download className="h-4 w-4 text-[#64748B]" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>

              <Magnetic strength={0.16} className="w-full sm:w-auto">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-[#172554] shadow-2xs transition-colors hover:border-[#172554]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </Magnetic>

              {siteConfig.linkedin ? (
                <Magnetic strength={0.16} className="w-full sm:w-auto">
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-[#172554] shadow-2xs transition-colors hover:border-[#6366F1] hover:text-[#6366F1]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </Magnetic>
              ) : null}

              <Magnetic strength={0.16} className="w-full sm:w-auto">
                <Link
                  href="#contact"
                  className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#6366F1]/25 bg-[#EDE9FE]/70 px-5 text-sm font-semibold text-[#172554] transition-colors hover:bg-[#EDE9FE]"
                >
                  <Mail className="h-4 w-4 text-[#6366F1]" />
                  <span>Contact</span>
                </Link>
              </Magnetic>
            </motion.div>

            {/* Verified Credential & Academic Summary Strip */}
            <motion.div
              variants={heroItemVariants}
              className="mt-9 w-full border-t border-slate-200/90 pt-5"
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-[#6366F1]" />
                  <span className="text-[#172554] font-semibold">
                    {siteConfig.collegeShort} · CGPA {siteConfig.cgpa}
                  </span>
                  <span>(2027)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-4 w-4 text-[#6366F1]" />
                  <span>Java, Spring Boot, Python &amp; React</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#6366F1]" />
                  <span>SAP Certified Backend Developer (ABAP)</span>
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Restrained Editorial Portrait Frame + Subtle AI Node Schematic */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: MOTION_EASE, delay: 0.12 }}
          >
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              {/* Subtle AI-inspired vector schematic behind frame */}
              <svg
                viewBox="0 0 360 360"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -right-8 h-48 w-48 text-[#6366F1]/25"
              >
                <circle cx="180" cy="180" r="120" stroke="currentColor" strokeDasharray="4 6" />
                <circle cx="180" cy="180" r="76" stroke="currentColor" strokeOpacity="0.6" />
                <line x1="60" y1="180" x2="300" y2="180" stroke="currentColor" strokeOpacity="0.4" />
                <line x1="180" y1="60" x2="180" y2="300" stroke="currentColor" strokeOpacity="0.4" />
                <motion.circle
                  cx="180"
                  cy="60"
                  r="4"
                  fill="#6366F1"
                  animate={shouldReduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="300"
                  cy="180"
                  r="4"
                  fill="#172554"
                  animate={shouldReduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                />
              </svg>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-3xl border border-slate-200 bg-white p-3.5 shadow-sm"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
                  <Image
                    src="/profile-photo.jpg"
                    alt="Kommanaboyina Papa portrait"
                    fill
                    priority
                    sizes="(min-width: 1024px) 440px, 90vw"
                    className="object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172554]/65 via-[#172554]/10 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                    <div>
                      <p className="font-heading text-sm font-bold tracking-wide">
                        KOMMANABOYINA PAPA
                      </p>
                      <p className="text-xs text-slate-200">
                        B.Tech AI &amp; Data Science (2023–2027)
                      </p>
                    </div>
                    <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/30 bg-[#172554]/70 px-2.5 py-1 text-[11px] font-medium text-white">
                      <MapPin className="h-3 w-3" />
                      <span>India</span>
                    </div>
                  </div>
                </div>

                {/* Restrained Architectural Footer inside Frame */}
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-left">
                  <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] px-3.5 py-2.5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Academic Record
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-bold text-[#172554]">
                      {siteConfig.cgpa} CGPA
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#EDE9FE] bg-[#EDE9FE]/45 px-3.5 py-2.5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Campus Role
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-bold text-[#172554]">
                      Chief Tech Ambassador
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: MOTION_EASE }}
          className="mt-12 flex justify-center lg:justify-start"
        >
          <Link
            href="#about"
            className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#64748B] transition-colors hover:text-[#172554]"
          >
            <span className="relative flex h-7 w-4 items-start justify-center rounded-full border border-slate-300 bg-white p-1 group-hover:border-[#6366F1]">
              <motion.span
                className="h-1.5 w-1 rounded-full bg-[#6366F1]"
                animate={shouldReduceMotion ? undefined : { y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            <span>Scroll to explore</span>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
