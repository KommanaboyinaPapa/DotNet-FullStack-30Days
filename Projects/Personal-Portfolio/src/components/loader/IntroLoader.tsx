"use client";

import { AnimatePresence, motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function IntroLoader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-slate-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease } }}
          aria-label="Welcome loader"
        >
          {/* Subtle ambient glow in light theme */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-200/50 via-indigo-100/40 to-purple-200/50 blur-3xl" />
          </div>

          <motion.div
            className="relative mx-auto flex max-w-[90vw] flex-col items-center text-center"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease }}
          >
            {/* Monogram Badge */}
            <motion.div
              className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/80 bg-white shadow-lg shadow-blue-500/10"
              initial={{ scale: 0.8, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <span className="font-heading text-lg font-bold bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                KP
              </span>
            </motion.div>

            {/* Name */}
            <h1 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Kommanaboyina Papa
            </h1>

            {/* Subtitle */}
            <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-slate-500">
              AI &amp; Data Science • Full Stack Engineering
            </p>

            {/* Animated Loading Bar */}
            <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-slate-200/80">
              <motion.div
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{ duration: 0.95, ease: "easeInOut", repeat: Infinity }}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
