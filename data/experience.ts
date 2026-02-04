export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description?: string;
}

export const experience: ExperienceItem[] = [
  {
    title: "Senior Analyst",
    company: "Fortune 50",
    period: "Present",
    description: "Driving analysis and insights for key business decisions.",
  },
  {
    title: "Senior Software Engineer",
    company: "Fortune 50",
    period: "—",
    description: "Designing and delivering scalable solutions.",
  },
  {
    title: "Solutions Architect",
    company: "Fortune 50",
    period: "—",
    description: "Architecting enterprise systems and integrations.",
  },
  {
    title: "Data Analyst",
    company: "Fortune 50",
    period: "—",
    description: "Data modeling, reporting, and analytics.",
  },
  {
    title: "IT Analyst",
    company: "Fortune 50",
    period: "—",
    description: "IT operations and support.",
  },
];
