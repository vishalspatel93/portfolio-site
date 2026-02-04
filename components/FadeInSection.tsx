"use client";

import { useRef, useEffect, useState, type ReactNode } from "react";

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
  /** Stagger index for delayed animation (0–4) */
  stagger?: number;
  /** Root margin for intersection (e.g. "0px 0px -80px 0px" to trigger slightly before in view) */
  rootMargin?: string;
  /** Minimum fraction of element visible to trigger (0–1) */
  threshold?: number;
}

export function FadeInSection({
  children,
  className = "",
  stagger = 0,
  rootMargin = "0px 0px -60px 0px",
  threshold = 0.1,
}: FadeInSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setInView(true);
        });
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  const staggerClass = stagger > 0 ? `stagger-${stagger}` : "";

  return (
    <div
      ref={ref}
      className={`animate-in-view ${inView ? "in-view" : ""} ${staggerClass} ${className}`}
    >
      {children}
    </div>
  );
}
