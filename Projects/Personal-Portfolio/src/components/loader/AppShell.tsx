"use client";

import { MotionConfig } from "framer-motion";
import { BackToTop } from "@/components/nav/BackToTop";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <BackToTop />
    </MotionConfig>
  );
}
