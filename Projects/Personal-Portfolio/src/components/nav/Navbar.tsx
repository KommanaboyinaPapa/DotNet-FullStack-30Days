"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ArrowUpRight, Menu, X, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";

type NavItem = { label: string; href: string };
const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const navItems: NavItem[] = useMemo(
    () => [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "Certifications", href: "#certificates" },
      { label: "GitHub", href: "#github" },
      { label: "Contact", href: "#contact" },
    ],
    [],
  );

  const mobileItems: NavItem[] = useMemo(
    () => [
      { label: "Home", href: "#top" },
      { label: "About", href: "#about" },
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "GitHub Showcase", href: "#github" },
      { label: "Certifications", href: "#certificates" },
      { label: "Leadership", href: "#achievements" },
      { label: "Contact", href: "#contact" },
    ],
    [],
  );

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#top");
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const ids = ["#top", ...navItems.map((i) => i.href)];
    const sections = ids
      .map((href) => document.querySelector(href))
      .filter(Boolean) as Element[];
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      {
        root: null,
        threshold: [0.15, 0.3, 0.5],
        rootMargin: "-20% 0px -60% 0px",
      },
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [navItems]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "border-b border-slate-200/90 bg-white/95 py-2.5 shadow-xs backdrop-blur-sm"
            : "border-b border-transparent bg-[#F8FAFC]/85 py-3.5 backdrop-blur-xs"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="#top"
              className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-xl"
              aria-label={siteConfig.name}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EDE9FE] bg-[#172554] font-heading text-xs font-bold text-white shadow-2xs transition-colors group-hover:bg-[#6366F1]">
                {siteConfig.initials}
              </span>
              <div className="flex flex-col">
                <span className="font-heading text-sm font-bold tracking-tight text-[#172554] group-hover:text-[#6366F1] transition-colors">
                  KOMMANABOYINA PAPA
                </span>
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                  AI &amp; Data Science &apos;{siteConfig.graduation.slice(-2)}
                </span>
              </div>
            </Link>

            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center">
              <div
                className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-1.5 py-1 shadow-2xs"
                onMouseLeave={() => setHovered(null)}
              >
                {navItems.map((item) => {
                  const isActive = active === item.href;
                  const isHovered = hovered === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onMouseEnter={() => setHovered(item.href)}
                      className="relative isolate rounded-full px-3 py-1.5 text-xs font-semibold text-[#64748B] transition-colors hover:text-[#172554] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="navActivePill"
                          className="absolute inset-0 z-0 rounded-full border border-[#6366F1]/25 bg-[#EDE9FE]/80"
                          transition={{ duration: 0.25, ease }}
                        />
                      ) : null}
                      <span className={`relative z-10 ${isActive ? "text-[#172554]" : ""}`}>
                        {item.label}
                      </span>
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{
                          scaleX: isHovered && !isActive ? 1 : 0,
                          opacity: isHovered && !isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.2, ease }}
                        className="absolute bottom-1 left-3 right-3 h-[2px] origin-left rounded-full bg-[#6366F1]"
                      />
                    </Link>
                  );
                })}
              </div>
            </nav>

            <div className="hidden sm:flex items-center gap-2">
              {siteConfig.linkedin ? (
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#172554] shadow-2xs transition hover:border-[#6366F1] hover:text-[#6366F1]"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              ) : null}

              <a
                href="/resume.pdf"
                download="Papa_Kommanaboyina_Resume.pdf"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-xs font-semibold text-[#172554] shadow-2xs transition hover:border-[#6366F1] hover:text-[#6366F1]"
              >
                <Download className="h-3.5 w-3.5 text-[#64748B]" />
                <span>Resume</span>
              </a>

              <Link
                href="#contact"
                className="inline-flex h-9 items-center justify-center gap-1 rounded-full bg-[#172554] px-4 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#6366F1]"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs hover:border-slate-300 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              className="absolute inset-0 bg-slate-900/35"
              onClick={() => setOpen(false)}
            />

            <motion.div
              className="absolute right-3 top-3 w-[min(94vw,360px)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.2, ease }}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700 border border-blue-200">
                    {siteConfig.initials}
                  </span>
                  <span className="font-heading text-sm font-bold text-slate-900">
                    Navigation
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2 space-y-0.5">
                {mobileItems.map((item, idx) => {
                  const isActive = active === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, ease, delay: 0.03 + idx * 0.02 }}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                          isActive
                            ? "bg-blue-50 text-blue-700 font-semibold"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                        onClick={() => setOpen(false)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="border-t border-slate-100 bg-slate-50 p-4 space-y-2.5">
                <a
                  href="/resume.pdf"
                  download="Papa_Kommanaboyina_Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition"
                  onClick={() => setOpen(false)}
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600 transition"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                  {siteConfig.linkedin ? (
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600 transition"
                      aria-label="LinkedIn Profile"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  ) : null}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600 transition"
                    aria-label="Email"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
