"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Maximize2,
  CheckCircle2,
  Clock,
  X,
  Search,
  Sparkles,
  Plane,
  MessageSquare,
  Sprout,
  Vote,
  Play,
  FileText,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { MOTION_EASE, VIEWPORT_CONFIG } from "@/components/motion/FadeIn";

const ease = MOTION_EASE;

type ProjectCategory =
  | "All"
  | "AI & RAG Systems"
  | "Deep Learning & CV"
  | "Agentic AI & Java"
  | "Full-Stack Web"
  | "Java & Spring Boot";

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  techStack: string[];
  features: { text: string; upcoming?: boolean }[];
  github: string;
  githubLabel?: string;
  secondaryGithub?: { label: string; url: string };
  live?: string;
  demoVideo?: string;
  badge: string;
  flagship?: boolean;
};

const projects: Project[] = [
  {
    id: "ai-research-assistant",
    number: "01",
    title: "AI Research Knowledge Assistant",
    subtitle: "Enterprise RAG System",
    category: "AI & RAG Systems",
    badge: "Live on Vercel",
    flagship: true,
    description:
      "Grounded Retrieval-Augmented Generation platform allowing authenticated users to upload research documents, run hybrid FAISS + keyword search with CrossEncoder reranking, and receive streaming Gemini answers with verifiable page and chunk citations.",
    techStack: [
      "Python",
      "FastAPI",
      "FAISS",
      "Sentence Transformers",
      "Gemini",
      "React",
      "TypeScript",
      "JWT",
    ],
    features: [
      { text: "PDF, DOCX, and TXT document ingestion with page metadata retention" },
      { text: "Sentence-aware chunking (~300 chars) and 384-d all-MiniLM-L6-v2 embeddings" },
      { text: "FAISS IndexFlatL2 semantic search + keyword merge & CrossEncoder reranking" },
      { text: "Gemini-powered grounded generation with filename, page & chunk citations" },
      { text: "Server-sent streaming responses & conversational query rewriting" },
      { text: "Multi-document comparison, JWT + PBKDF2 auth & per-user document isolation" },
      { text: "Built-in 10-question retrieval evaluation & per-stage latency tracking" },
    ],
    github: "https://github.com/KommanaboyinaPapa/AI-Research-Knowledge-Assistant",
    live: "https://ai-research-knowledge-assistant-pi.vercel.app",
  },
  {
    id: "smart-sorting",
    number: "02",
    title: "Smart Sorting of Fruits & Vegetables",
    subtitle: "Transfer Learning Classification App",
    category: "Deep Learning & CV",
    badge: "32K+ Image Dataset",
    description:
      "Deep learning computer vision system built with MobileNetV2 transfer learning to classify fresh vs. rotten produce across 16 fruit and vegetable classes, served through a Flask image prediction interface.",
    techStack: ["Python", "TensorFlow", "Keras", "MobileNetV2", "OpenCV", "Flask", "Google Colab"],
    features: [
      { text: "Fresh and rotten classification across 16 fruit & vegetable categories" },
      { text: "Trained on 32,769 labeled images with ~95% classification accuracy" },
      { text: "Transfer learning architecture powered by lightweight MobileNetV2" },
      { text: "OpenCV image preprocessing pipeline & base64 upload preview" },
      { text: "Real-time Flask web interface for instant produce quality prediction" },
    ],
    github: "https://github.com/KommanaboyinaPapa/smart-sorting-fruits-and-vegtables",
    demoVideo: "https://drive.google.com/file/d/1A-O_NgSI2iOqLAraFPluFwMOFHc3JgtL/view?usp=sharing",
  },
  {
    id: "travel-booking",
    number: "03",
    title: "Travel Booking Platform",
    subtitle: "Full-Stack Reservation & Dynamic Pricing",
    category: "Full-Stack Web",
    badge: "Live on Vercel",
    description:
      "Full-stack travel reservation web application built with React, Node.js, Express, and MySQL covering hotel/flight search, seat & room maps, dynamic pricing with price freeze, cancellations/refunds, reviews, and recommendations.",
    techStack: [
      "React.js",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MySQL",
      "Aiven Cloud MySQL",
      "JWT",
    ],
    features: [
      { text: "Hotel & flight discovery with interactive seat map & room tier selection" },
      { text: "Booking cancellation rules & 3-step refund tracker (Pending → Processed → Completed)" },
      { text: "Verified user reviews, star ratings, replies, helpful votes & moderation flags" },
      { text: "Live flight status widget (On Time / Boarding / Delayed) with alert notifications" },
      { text: "Dynamic pricing engine (holiday/peak/weekend/demand), Price Freeze & price history graph" },
      { text: "Tag-based personalized recommendations with Helpful / Irrelevant feedback weighting" },
    ],
    github: "https://github.com/KommanaboyinaPapa/travel-booking-platform",
    live: "https://travel-booking-platform-taupe.vercel.app",
  },
  {
    id: "stackoverflow-clone",
    number: "04",
    title: "StackOverflow Clone",
    subtitle: "Full-Stack MERN Q&A & Community",
    category: "Full-Stack Web",
    badge: "Live on Vercel",
    description:
      "MERN developer Q&A and community platform supporting questions, voting, gamification points, device-aware OTP verification, multilingual support, social feeds, and Razorpay subscription plans.",
    techStack: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Nodemailer",
    ],
    features: [
      { text: "JWT authentication, bcrypt passwords, device OTP verification & login history" },
      { text: "Question & answer CRUD with tags, keyword search & newest/votes sorting" },
      { text: "Upvote/downvote scoring, points gamification & peer point transfers" },
      { text: "Daily-limited forgot-password recovery flow via email/OTP" },
      { text: "Community social feed (image/video posts, likes, comments & friend connections)" },
      { text: "Tiered subscription plans with daily question quotas & Razorpay checkout" },
    ],
    github: "https://github.com/KommanaboyinaPapa/stackoverflow-clone",
    live: "https://stackoverflow-clone-khaki-tau.vercel.app",
  },
  {
    id: "farmconnect-ai",
    number: "05",
    title: "FARMCONNECT AI",
    subtitle: "Paddy Price Transparency Prototype",
    category: "Agentic AI & Java",
    badge: "Spring Boot + LangGraph",
    description:
      "Bilingual English & Telugu farmer decision-support prototype combining Java 21 Spring Boot REST APIs, MySQL with Flyway migrations, and a FastAPI + LangGraph agent workflow to compare buyer paddy offers against simulated benchmarks.",
    techStack: ["React", "TypeScript", "Java 21", "Spring Boot", "MySQL", "FastAPI", "LangGraph", "Gemini"],
    features: [
      { text: "Buyer offer entry with itemized transport, loading & handling deductions" },
      { text: "Estimated net proceeds & comparison against stored benchmark records" },
      { text: "Bilingual English and Telugu interface for offer intelligence results" },
      { text: "Java Spring Boot backend + Python LangGraph evaluation service with reliability warnings" },
      { text: "Live external mandi price feed & verified alternative buyer discovery", upcoming: true },
      { text: "Telugu speech-to-text & text-to-speech voice interaction", upcoming: true },
    ],
    github: "https://github.com/KommanaboyinaPapa/FARMCONNECT-AI",
  },
  {
    id: "student-polling",
    number: "06",
    title: "Student Polling System",
    subtitle: "Role-Based Spring Boot Polling App",
    category: "Java & Spring Boot",
    badge: "Live Demo + Docker",
    description:
      "Full-stack campus polling application featuring a containerized Java 17 Spring Boot + Spring Data JPA + MySQL backend deployed on Render paired with a React + Vite frontend on Vercel.",
    techStack: ["Java 17", "Spring Boot", "Spring Data JPA", "MySQL", "React", "Vite", "Docker"],
    features: [
      { text: "Separate Student and Teacher registration & login workflows" },
      { text: "Teacher dashboard to create expiry-tracked polls, deactivate, or delete polls" },
      { text: "Student active-poll voting interface (YES / NO vote submission)" },
      { text: "Live poll results breakdown (total votes, YES/NO percentages & voter list)" },
      { text: "Multi-stage Maven + Eclipse Temurin Docker image deployed to Render & Vercel" },
    ],
    github: "https://github.com/KommanaboyinaPapa/StudentPollingProject",
    githubLabel: "Backend Repo",
    secondaryGithub: {
      label: "Frontend Repo",
      url: "https://github.com/KommanaboyinaPapa/Frontend",
    },
    live: "https://frontend-three-psi-84.vercel.app",
  },
];

const filterCategories: ProjectCategory[] = [
  "All",
  "AI & RAG Systems",
  "Deep Learning & CV",
  "Agentic AI & Java",
  "Full-Stack Web",
  "Java & Spring Boot",
];

function EnterpriseRagVisual() {
  const stages = [
    {
      step: "01",
      title: "Document Ingestion",
      detail: "PDF, DOCX & TXT parsing with page metadata & 300-char sentence chunking",
      icon: FileText,
    },
    {
      step: "02",
      title: "Hybrid Retrieval",
      detail: "384-d all-MiniLM-L6-v2 embeddings + FAISS IndexFlatL2 + keyword merge",
      icon: Search,
    },
    {
      step: "03",
      title: "CrossEncoder Reranking",
      detail: "Semantic relevance scoring to prioritize high-precision context passages",
      icon: Layers,
    },
    {
      step: "04",
      title: "Gemini Generation & Citations",
      detail: "Server-sent streaming answers grounded with filename, page & chunk citations",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#172554]">
          <Search className="h-3.5 w-3.5 text-[#6366F1]" />
          RAG Pipeline Architecture
        </span>
        <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#172554]">
          384-d FAISS · CrossEncoder
        </span>
      </div>

      <div className="my-5 grid gap-3 sm:grid-cols-2">
        {stages.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.step}
              className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs transition-colors group-hover:border-[#6366F1]/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#6366F1]">
                  STAGE {s.step}
                </span>
                <Icon className="h-3.5 w-3.5 text-[#64748B]" />
              </div>
              <p className="mt-1.5 font-heading text-xs font-bold text-[#172554]">
                {s.title}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
                {s.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[11px]">
        <span className="font-mono text-[#64748B]">
          JWT + PBKDF2 Isolation · Multi-Doc Compare
        </span>
        <span className="font-mono font-semibold text-[#172554]">
          10-Q Recall@K Eval
        </span>
      </div>
    </div>
  );
}

function ProjectVisualPreview({ project }: { project: Project }) {
  switch (project.id) {
    case "smart-sorting":
      return (
        <div className="flex h-full min-h-[220px] flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[#172554]">
              <Sparkles className="h-3.5 w-3.5 text-[#6366F1]" />
              MobileNetV2 Classifier
            </span>
            <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#172554]">
              ~95% Accuracy
            </span>
          </div>
          <div className="my-4 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#172554]">Dataset Scale</span>
              <span className="font-mono font-bold text-[#6366F1]">32,769 Images</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#172554]">Output Classes</span>
              <span className="font-mono text-[#64748B]">16 (8 Fresh / 8 Rotten)</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                Fresh Produce
              </span>
              <span className="rounded bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                Rotten Spoilage
              </span>
              <span className="rounded bg-[#F8FAFC] border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-[#64748B]">
                OpenCV + Flask
              </span>
            </div>
          </div>
          <p className="font-mono text-[11px] text-[#64748B]">
            Transfer learning pipeline with real-time Flask prediction UI
          </p>
        </div>
      );

    case "travel-booking":
      return (
        <div className="flex h-full min-h-[220px] flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[#172554]">
              <Plane className="h-3.5 w-3.5 text-[#6366F1]" />
              Booking &amp; Pricing Engine
            </span>
            <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#172554]">
              16 MySQL Tables
            </span>
          </div>
          <div className="my-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] font-bold uppercase text-[#6366F1]">
                Dynamic Pricing
              </p>
              <p className="mt-1 text-xs font-semibold text-[#172554]">30-Min Price Freeze</p>
              <p className="text-[10px] text-[#64748B]">Sparkline Price History</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] font-bold uppercase text-[#172554]">
                Lifecycle
              </p>
              <p className="mt-1 text-xs font-semibold text-[#172554]">Seat &amp; Room Maps</p>
              <p className="text-[10px] text-[#64748B]">Refund &amp; Live Status</p>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 flex items-center justify-between text-[11px] text-[#64748B]">
            <span className="font-mono">Aiven Cloud MySQL · REST APIs</span>
            <span className="font-semibold text-[#6366F1]">Recommendations</span>
          </div>
        </div>
      );

    case "stackoverflow-clone":
      return (
        <div className="flex h-full min-h-[220px] flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[#172554]">
              <MessageSquare className="h-3.5 w-3.5 text-[#6366F1]" />
              MERN Community Q&amp;A
            </span>
            <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#172554]">
              Razorpay + OTP
            </span>
          </div>
          <div className="my-4 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#172554]">Q&amp;A + Voting + Points</span>
              <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                Gamified
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#64748B]">
              <span>Social Feed &amp; Connections</span>
              <span className="font-mono text-[11px] text-[#172554]">MongoDB + JWT</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              <span className="rounded bg-[#F8FAFC] border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-[#172554]">
                Device Login OTP
              </span>
              <span className="rounded bg-[#F8FAFC] border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-[#172554]">
                Multi-Language
              </span>
              <span className="rounded bg-[#F8FAFC] border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-[#172554]">
                Quota Plans
              </span>
            </div>
          </div>
          <p className="font-mono text-[11px] text-[#64748B]">
            Full-stack MERN platform with email/OTP recovery &amp; subscriptions
          </p>
        </div>
      );

    case "farmconnect-ai":
      return (
        <div className="flex h-full min-h-[220px] flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[#172554]">
              <Sprout className="h-3.5 w-3.5 text-emerald-600" />
              Paddy Price Transparency
            </span>
            <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#172554]">
              EN / తెలుగు
            </span>
          </div>
          <div className="my-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] font-bold uppercase text-[#172554]">
                Core Service
              </p>
              <p className="mt-1 text-xs font-semibold text-[#172554]">Java 21 Spring Boot</p>
              <p className="text-[10px] text-[#64748B]">Flyway + MySQL 8</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] font-bold uppercase text-[#6366F1]">
                Agent Workflow
              </p>
              <p className="mt-1 text-xs font-semibold text-[#172554]">FastAPI + LangGraph</p>
              <p className="text-[10px] text-[#64748B]">Net Profit Calculator</p>
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 flex items-center justify-between text-[11px] text-amber-800">
            <span>Prototype · Simulated Benchmarks</span>
            <span className="font-semibold">Mandi Feed: Upcoming</span>
          </div>
        </div>
      );

    case "student-polling":
    default:
      return (
        <div className="flex h-full min-h-[220px] flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[#172554]">
              <Vote className="h-3.5 w-3.5 text-[#6366F1]" />
              Role-Based Polling API
            </span>
            <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#172554]">
              Spring Boot + Docker
            </span>
          </div>
          <div className="my-4 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#172554]">Teacher &amp; Student Roles</span>
              <span className="font-mono text-[11px] text-[#6366F1]">MySQL + JPA</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                <span>Live Poll Voting (YES / NO)</span>
                <span className="font-semibold text-[#172554]">Real-Time Tallies</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 flex">
                <div className="h-full w-3/4 bg-[#172554]" />
                <div className="h-full w-1/4 bg-[#6366F1]" />
              </div>
            </div>
          </div>
          <p className="font-mono text-[11px] text-[#64748B]">
            Multi-stage Dockerized backend on Render + React/Vite on Vercel
          </p>
        </div>
      );
  }
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const flagshipProject = filtered.find((p) => p.flagship);
  const standardProjects = filtered.filter((p) => !p.flagship);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, ease }}
              className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6366F1]"
            >
              04 / SELECTED WORK — FEATURED PROJECTS
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, ease, delay: 0.05 }}
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl"
            >
              Verified AI systems &amp; full-stack engineering.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="max-w-md text-sm leading-relaxed text-[#64748B]"
          >
            Selected from my public GitHub repositories across enterprise RAG, deep learning
            computer vision, Java Spring Boot services, and full-stack web platforms.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {filterCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(cat)}
                className={`relative isolate rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-slate-200 bg-[#F8FAFC] text-[#64748B] hover:border-[#6366F1] hover:text-[#172554]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ duration: 0.25, ease }}
                    className="absolute inset-0 z-0 rounded-full bg-[#172554] shadow-2xs"
                  />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Flagship Enterprise RAG Spotlight */}
        <AnimatePresence mode="popLayout">
          {flagshipProject ? (
            <motion.article
              key={flagshipProject.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, ease }}
              className="group mt-10 overflow-hidden rounded-3xl border border-[#6366F1]/30 bg-white p-6 sm:p-8 shadow-sm transition-colors hover:border-[#6366F1]"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6 overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-300 ease-out group-hover:scale-[1.015]">
                    <EnterpriseRagVisual />
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#6366F1]">
                        <span>{flagshipProject.number} / FLAGSHIP AI SYSTEM</span>
                      </span>
                      <span className="rounded-full bg-[#EDE9FE] px-3 py-1 font-mono text-[11px] font-semibold text-[#172554]">
                        {flagshipProject.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl font-bold text-[#172554] sm:text-3xl">
                      {flagshipProject.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#6366F1]">
                      {flagshipProject.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                      {flagshipProject.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {flagshipProject.features.slice(0, 4).map((feat) => (
                        <li
                          key={feat.text}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#172554]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]" />
                          <span>{feat.text}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {flagshipProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#172554]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {flagshipProject.live ? (
                        <a
                          href={flagshipProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#172554] px-5 text-xs font-semibold text-white transition hover:bg-[#6366F1] active:scale-[0.97]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}

                      <a
                        href={flagshipProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-[#172554] transition hover:border-[#172554] active:scale-[0.97]"
                      >
                        <GithubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedProject(flagshipProject)}
                      className="inline-flex h-9 items-center gap-1.5 text-xs font-semibold text-[#6366F1] hover:text-[#172554] transition-colors"
                    >
                      <span>Architecture Details</span>
                      <Maximize2 className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.article>
          ) : null}
        </AnimatePresence>

        {/* Alternating Editorial Showcase Rows for Projects 02–06 */}
        <motion.div layout className="mt-8 space-y-6">
          <AnimatePresence mode="popLayout">
            {standardProjects.map((project, idx) => {
              const reverseOnDesktop = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, ease, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs transition-colors hover:border-[#6366F1]/60 hover:shadow-sm"
                >
                  <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
                    {/* Visual Thumbnail Composition (alternates left/right) */}
                    <div
                      className={`lg:col-span-5 overflow-hidden rounded-2xl ${
                        reverseOnDesktop ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="transition-transform duration-300 ease-out group-hover:scale-[1.025]">
                        <ProjectVisualPreview project={project} />
                      </div>
                    </div>

                    {/* Text & Actions */}
                    <div
                      className={`lg:col-span-7 flex flex-col justify-between ${
                        reverseOnDesktop ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-bold text-[#6366F1]">
                              {project.number}
                            </span>
                            <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#172554]">
                              {project.category}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] font-medium text-[#64748B]">
                            {project.badge}
                          </span>
                        </div>

                        <h3 className="mt-3 font-heading text-xl font-bold text-[#172554] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-[#6366F1]">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                          {project.description}
                        </p>

                        <ul className="mt-4 grid gap-1.5 sm:grid-cols-2 border-t border-slate-100 pt-3.5">
                          {project.features.slice(0, 4).map((feat) => (
                            <li
                              key={feat.text}
                              className="flex items-start gap-2 text-xs text-[#64748B]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6366F1]" />
                              <span>{feat.text}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#172554]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <div className="flex flex-wrap items-center gap-2">
                          {project.live ? (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#172554] px-4 text-xs font-semibold text-white transition hover:bg-[#6366F1] active:scale-[0.97]"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : null}

                          {project.demoVideo ? (
                            <a
                              href={project.demoVideo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#6366F1] px-4 text-xs font-semibold text-white transition hover:bg-[#172554] active:scale-[0.97]"
                            >
                              <Play className="h-3 w-3" />
                              <span>Demo Video</span>
                            </a>
                          ) : null}

                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-[#172554] transition hover:border-[#172554] active:scale-[0.97]"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>{project.githubLabel ?? "GitHub"}</span>
                          </a>

                          {project.secondaryGithub ? (
                            <a
                              href={project.secondaryGithub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-[#172554] transition hover:border-[#172554] active:scale-[0.97]"
                            >
                              <GithubIcon className="h-3.5 w-3.5" />
                              <span>{project.secondaryGithub.label}</span>
                            </a>
                          ) : null}
                        </div>

                        <motion.button
                          type="button"
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex h-8 items-center gap-1.5 text-xs font-semibold text-[#6366F1] hover:text-[#172554] transition-colors"
                        >
                          <span>View Details</span>
                          <Maximize2 className="h-3.5 w-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} project details`}
          >
            <div className="absolute inset-0 bg-[#172554]/45 backdrop-blur-[2px]" />

            <motion.div
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 text-xs font-semibold text-[#172554]">
                    {selectedProject.category}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-[#172554]">
                    {selectedProject.title}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-[#6366F1]">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-slate-200 p-2 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172554] transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <p className="text-sm leading-relaxed text-[#64748B]">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Implemented &amp; Planned Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat.text}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFC] px-3.5 py-2.5 text-xs sm:text-sm text-[#172554]"
                      >
                        {feat.upcoming ? (
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        ) : (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]" />
                        )}
                        <span className="flex-1">{feat.text}</span>
                        {feat.upcoming ? (
                          <span className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700">
                            Upcoming
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Verified Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#172554]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                {selectedProject.live ? (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#172554] px-5 text-xs font-semibold text-white hover:bg-[#6366F1] transition"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}

                {selectedProject.demoVideo ? (
                  <a
                    href={selectedProject.demoVideo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#6366F1] px-5 text-xs font-semibold text-white hover:bg-[#172554] transition"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Watch Demo Video</span>
                  </a>
                ) : null}

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-[#172554] hover:border-[#172554] transition"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>{selectedProject.githubLabel ?? "GitHub Repository"}</span>
                </a>

                {selectedProject.secondaryGithub ? (
                  <a
                    href={selectedProject.secondaryGithub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-[#172554] hover:border-[#172554] transition"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>{selectedProject.secondaryGithub.label}</span>
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
