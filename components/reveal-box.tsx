"use client";

import { useLayoutEffect, useRef } from "react";

interface RevealBoxProps {
  id: string;
  open: boolean;
  children: React.ReactNode;
}

export function RevealBox({ id, open, children }: RevealBoxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);
  const listenerRef = useRef<((event: TransitionEvent) => void) | null>(null);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      el.setAttribute("data-open", open ? "true" : "false");
      el.style.height = open ? "auto" : "0px";
      return;
    }

    if (listenerRef.current) {
      el.removeEventListener("transitionend", listenerRef.current);
      listenerRef.current = null;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      el.setAttribute("data-open", open ? "true" : "false");
      el.style.height = open ? "auto" : "0px";
      return;
    }

    const liveHeight = el.getBoundingClientRect().height;

    if (open) {
      el.style.height = `${liveHeight}px`;
      void el.offsetHeight;
      el.setAttribute("data-open", "true");
      el.style.height = `${el.scrollHeight}px`;

      const onEnd = (event: TransitionEvent) => {
        if (
          event.propertyName === "height" &&
          el.getAttribute("data-open") === "true"
        ) {
          el.style.height = "auto";
          el.removeEventListener("transitionend", onEnd);
          listenerRef.current = null;
        }
      };

      listenerRef.current = onEnd;
      el.addEventListener("transitionend", onEnd);
    } else {
      el.style.height = `${liveHeight}px`;
      void el.offsetHeight;
      el.setAttribute("data-open", "false");
      el.style.height = "0px";
    }

    return () => {
      if (listenerRef.current) {
        el.removeEventListener("transitionend", listenerRef.current);
        listenerRef.current = null;
      }
    };
  }, [open]);

  return (
    <div id={id} ref={containerRef} className="reveal-box" data-open="false">
      {children}
    </div>
  );
}
