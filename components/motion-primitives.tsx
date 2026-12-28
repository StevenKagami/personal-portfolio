"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { type ReactNode, useRef } from "react";
import {
  DURATION,
  EASE_OUT,
  getWaveDelay,
  HERO_DELAY,
  SCROLL_SPRING,
  SCROLL_VIEWPORT,
} from "@/lib/motion";

type HeroRole = "lead" | "bio" | "ledger";

const HERO_CONFIG: Record<
  HeroRole,
  { delay: number; duration: number; y: number }
> = {
  lead: { delay: HERO_DELAY.lead, duration: DURATION.heroLead, y: 10 },
  bio: { delay: HERO_DELAY.bio, duration: DURATION.heroSupport, y: 8 },
  ledger: { delay: HERO_DELAY.ledger, duration: DURATION.heroLedger, y: 6 },
};

interface HeroBeatProps {
  role: HeroRole;
  className?: string;
  children: ReactNode;
}

/**
 * One beat of the monograph hero entrance.
 * Collapses delays and vertical travel under prefers-reduced-motion.
 */
export function HeroBeat({ role, className, children }: HeroBeatProps) {
  const shouldReduceMotion = useReducedMotion();
  const { delay, duration, y } = HERO_CONFIG[role];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  title: string;
  className?: string;
}

/**
 * Scroll-triggered editorial section heading with a drawing hairline rule.
 * Parent <section> stays static so there is strictly one entrance layer.
 */
export function SectionHeading({
  title,
  className = "mb-5",
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`pb-2.5 ${className} relative`}>
      <motion.h2
        className="m-display text-[18px] font-medium m-ink m-0"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{
          duration: shouldReduceMotion ? 0.18 : DURATION.row,
          ease: EASE_OUT,
        }}
      >
        {title}
      </motion.h2>
      <motion.span
        aria-hidden="true"
        className="section-rule-line"
        initial={
          shouldReduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0.4 }
        }
        whileInView={
          shouldReduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }
        }
        viewport={SCROLL_VIEWPORT}
        transition={{
          duration: shouldReduceMotion ? 0.18 : DURATION.rule,
          ease: EASE_OUT,
        }}
      />
    </div>
  );
}

interface ScrollRevealProps {
  index?: number;
  distance?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Single scroll-triggered reveal for an editorial entry or ledger row.
 * Uses shrinking non-uniform wave delays when indexed, never re-hiding on scroll up.
 */
export function ScrollReveal({
  index,
  distance = 10,
  className,
  children,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const delay = index === undefined ? 0.04 : getWaveDelay(index);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{
        duration: shouldReduceMotion ? 0.18 : DURATION.row,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ScrollTimelineProps {
  className?: string;
  children: ReactNode;
}

/**
 * Scroll-linked vertical spine for the Experience timeline.
 * Scrubs an inked hairline down the track using GPU-composited scaleY.
 */
export function ScrollTimeline({ className, children }: ScrollTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 58%"],
  });
  const spineProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <div ref={containerRef} className={className}>
      <motion.span
        aria-hidden="true"
        className="timeline-progress"
        style={{ scaleY: shouldReduceMotion ? 1 : spineProgress }}
      />
      {children}
    </div>
  );
}

interface ScrollTimelineItemProps {
  current?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Individual timeline entry synced to scroll entry once in view.
 */
export function ScrollTimelineItem({
  current,
  className,
  children,
}: ScrollTimelineItemProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{
        duration: shouldReduceMotion ? 0.18 : DURATION.section,
        ease: EASE_OUT,
      }}
    >
      <span
        className="tl-dot"
        data-current={current ? "true" : "false"}
      />
      {children}
    </motion.div>
  );
}
