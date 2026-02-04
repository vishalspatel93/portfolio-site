import { Section } from "./Section";
import { FadeInSection } from "./FadeInSection";
import { accomplishments } from "@/data/accomplishments";

const typeLabels: Record<string, string> = {
  education: "Education",
  certification: "Certification",
  award: "Award",
  other: "Other",
};

export function Accomplishments() {
  return (
    <Section id="accomplishments" contrast>
      <FadeInSection>
        <h2 className="font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
          Accomplishments
        </h2>
        <p className="mt-2 text-[var(--color-text-muted)]">
          Education, certifications, and notable outcomes.
        </p>
      </FadeInSection>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {accomplishments.map((item, i) => (
          <FadeInSection key={i} stagger={Math.min(i + 1, 4)}>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--color-accent)]/10 hover:ring-1 hover:ring-[var(--color-accent)]/20">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                {typeLabels[item.type] ?? item.type}
              </span>
              <h3 className="mt-2 font-heading text-lg font-semibold text-[var(--color-text)]">
                {item.title}
              </h3>
              {item.detail && (
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">{item.detail}</p>
              )}
              {item.year && (
                <p className="mt-2 text-xs text-[var(--color-text-muted)]">{item.year}</p>
              )}
            </div>
          </FadeInSection>
        ))}
      </div>
    </Section>
  );
}
