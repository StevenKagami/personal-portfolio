"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { DURATION, EASE_OUT } from "@/lib/motion";

interface RevealBoxProps {
  id: string;
  open: boolean;
  children: ReactNode;
}

/**
 * Mid-flight interruptible disclosure drawer powered by Motion.
 * Exits slightly faster than it enters, unmounts closed content cleanly,
 * and falls back to opacity-only under prefers-reduced-motion.
 */
export function RevealBox({ id, open, children }: RevealBoxProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id={id}
          key="reveal-content"
          initial={
            shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
          }
          animate={
            shouldReduceMotion
              ? {
                  opacity: 1,
                  transition: { duration: 0.12, ease: EASE_OUT },
                }
              : {
                  height: "auto",
                  opacity: 1,
                  transition: {
                    height: { duration: DURATION.enter, ease: EASE_OUT },
                    opacity: { duration: DURATION.ui, ease: EASE_OUT },
                  },
                }
          }
          exit={
            shouldReduceMotion
              ? {
                  opacity: 0,
                  transition: { duration: 0.1, ease: EASE_OUT },
                }
              : {
                  height: 0,
                  opacity: 0,
                  transition: {
                    height: { duration: DURATION.ui, ease: EASE_OUT },
                    opacity: { duration: DURATION.fast, ease: EASE_OUT },
                  },
                }
          }
          style={{ overflow: "hidden" }}
        >
          <div className="flow-root">{children}</div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
