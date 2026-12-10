"use client";

import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 bg-[#172554] pt-16 pb-10 text-white">
      <Container>
        {/* Editorial Sign-off */}
        <div className="border-b border-white/15 pb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE9FE]/80">
            PORTFOLIO · {siteConfig.collegeShort} &apos;{siteConfig.graduation.slice(-2)}
          </p>
          <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            KOMMANABOYINA PAPA
          </p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            {siteConfig.degree} at {siteConfig.college} (CGPA {siteConfig.cgpa}). Building
            practical AI systems, RAG pipelines, and full-stack software.
          </p>
        </div>

        <div className="grid gap-10 border-b border-white/15 py-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 font-heading text-xs font-bold text-white">
                {siteConfig.initials}
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-white">
                  {siteConfig.headline}
                </p>
                <p className="text-xs text-slate-300">
                  {siteConfig.availability}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#EDE9FE]/80">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-300">
              <Link href="#top" className="hover:text-white transition">
                Home
              </Link>
              <Link href="#about" className="hover:text-white transition">
                About Me
              </Link>
              <Link href="#education" className="hover:text-white transition">
                Education
              </Link>
              <Link href="#skills" className="hover:text-white transition">
                Technical Skills
              </Link>
              <Link href="#experience" className="hover:text-white transition">
                Experience
              </Link>
              <Link href="#projects" className="hover:text-white transition">
                Featured Projects
              </Link>
              <Link href="#certificates" className="hover:text-white transition">
                Certifications
              </Link>
              <Link href="#contact" className="hover:text-white transition">
                Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#EDE9FE]/80">
              Connect
            </p>
            <div className="flex flex-col gap-2 text-xs">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition break-all"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#EDE9FE]" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={`tel:+91${siteConfig.phoneRaw}`}
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#EDE9FE]" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition"
              >
                <GithubIcon className="h-3.5 w-3.5 shrink-0 text-white" />
                <span>github.com/KommanaboyinaPapa</span>
              </a>
              {siteConfig.linkedin ? (
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 shrink-0 text-[#EDE9FE]" />
                  <span>LinkedIn Profile</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-300 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js, TypeScript,
            Tailwind CSS &amp; Framer Motion.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#6366F1] hover:border-[#6366F1]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
