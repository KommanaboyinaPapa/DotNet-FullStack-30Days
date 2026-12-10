import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F8FAFC] text-[#172554]">
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <Container className="relative z-10 py-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6366F1]">
              404 / NOT FOUND
            </span>
            <span className="rounded-full bg-[#EDE9FE] px-3 py-1 font-mono text-[11px] font-semibold text-[#172554]">
              {siteConfig.initials}
            </span>
          </div>

          <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight text-[#172554] sm:text-6xl">
            Page not found.
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#64748B]">
            The route you requested does not exist or has been moved. Return to the main
            portfolio to explore AI engineering projects, technical skills, and credentials.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#172554] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#6366F1]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Portfolio</span>
            </Link>
            <Link
              href="/#projects"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-5 text-sm font-semibold text-[#172554] transition-colors hover:border-[#6366F1] hover:text-[#6366F1]"
            >
              <span>View Selected Work</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
