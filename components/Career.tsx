import { Section } from "./Section";
import { FadeInSection } from "./FadeInSection";
import { experience } from "@/data/experience";

export function Career() {
  return (
    <Section id="career">
      <FadeInSection>
        <h2 className="font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
          Career & Experience
        </h2>
        <p className="mt-2 text-[var(--color-text-muted)]">
          Roles and responsibilities across Fortune 50 companies.
        </p>
      </FadeInSection>
      <ul className="mt-8 space-y-8">
        {experience.map((item, i) => (
          <li key={i} className="relative border-l-2 border-[var(--color-accent)]/30 pl-12 sm:pl-14">
            <FadeInSection stagger={Math.min(i, 4)}>
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-gradient-accent shadow-md ring-4 ring-[var(--color-bg)]" />
              <div className="pl-6 sm:pl-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <span className="text-sm text-[var(--color-text-muted)]">{item.period}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-[var(--color-accent)]">{item.company}</p>
                {item.description && (
                  <p className="mt-2 text-[var(--color-text-muted)]">{item.description}</p>
                )}
              </div>
            </FadeInSection>
          </li>
        ))}
      </ul>
    </Section>
  );
}
