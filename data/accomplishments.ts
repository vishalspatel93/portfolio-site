export interface AccomplishmentItem {
  title: string;
  type: "education" | "certification" | "award" | "other";
  detail?: string;
  year?: string;
}

export const accomplishments: AccomplishmentItem[] = [
  {
    title: "MBA",
    type: "education",
    detail: "Graduate studies in business administration.",
    year: "—",
  },
  {
    title: "Fortune 50 Experience",
    type: "award",
    detail: "Multiple roles across Fortune 50 companies.",
    year: "—",
  },
  {
    title: "Professional Certifications",
    type: "certification",
    detail: "Industry and role-based certifications.",
    year: "—",
  },
];
