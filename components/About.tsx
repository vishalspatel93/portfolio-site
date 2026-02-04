import { Section } from "./Section";
import { FadeInSection } from "./FadeInSection";

const ROLES = [
  "IT Analyst",
  "Data Analyst",
  "Solutions Architect",
  "Senior Software Engineer",
  "Senior Analyst",
];

export function About() {
  return (
    <Section id="about" contrast>
      <FadeInSection>
        <h2 className="font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
          About Me
        </h2>
        <p className="mt-4 max-w-2xl text-[var(--color-text-muted)] leading-relaxed">
          I am a business professional with several years of experience. I have
          worked for multiple Fortune 50 companies in a variety of roles.
        </p>
        <p className="mt-4 max-w-2xl text-[var(--color-text-muted)] leading-relaxed">
          My background spans:
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {ROLES.map((role) => (
            <li key={role}>
              <span className="inline-block rounded-full bg-[var(--color-accent)]/10 px-4 py-2 text-sm font-medium text-[var(--color-accent)] ring-1 ring-[var(--color-accent)]/20 transition-colors duration-300 hover:bg-[var(--color-accent)]/20 hover:ring-[var(--color-accent)]/30">
                {role}
              </span>
            </li>
          ))}
        </ul>
      </FadeInSection>
    </Section>
  );
}
