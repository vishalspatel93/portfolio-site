import { type ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  contrast?: boolean;
}

export function Section({ id, children, className = "", contrast }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-[var(--section-py)] transition-colors duration-300 ${contrast ? "bg-[var(--color-surface)]" : ""} ${className}`}
    >
      <div className="mx-auto max-w-[var(--max-content)] px-6 sm:px-8">
        {children}
      </div>
    </section>
  );
}
