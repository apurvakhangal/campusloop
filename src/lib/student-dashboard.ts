import { opportunities, type Opportunity } from "@/lib/student-portal-data";

const careerTrackKeywords: Record<string, string[]> = {
  "Software Development": ["software", "engineer", "engineering", "developer"],
  "Data Science & Analytics": ["data", "analytics", "analyst", "sql", "python"],
  "Artificial Intelligence & ML": ["artificial intelligence", "machine learning", "ml", "data"],
  "Product Management": ["product", "manager"],
  "UI/UX & Product Design": ["design", "product", "ux", "ui"],
  "Quantitative Finance": ["quantitative", "finance", "fintech"],
  "Management Consulting": ["consulting", "business analyst"],
  "Cybersecurity & Cloud": ["cybersecurity", "cloud", "engineering", "software"],
  "Core Engineering": ["engineering", "engineer", "hardware"],
  "Other / Non-Tech Domains": ["consulting", "business", "product", "design"],
};

function getOpportunityDeadlineDate(deadline: string): Date {
  return new Date(`${deadline}T00:00:00`);
}

export function formatOpportunityDeadline(deadline: string, includeYear = true): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    ...(includeYear ? { year: "numeric" } : {}),
  }).format(getOpportunityDeadlineDate(deadline));
}

export function formatDashboardDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function getNextOpportunityDeadline(
  today: Date,
  appliedOpportunityIds: string[],
): Opportunity | undefined {
  const startOfDay = new Date(today);
  startOfDay.setHours(0, 0, 0, 0);

  return opportunities
    .filter(
      (opportunity) =>
        getOpportunityDeadlineDate(opportunity.deadline) >= startOfDay &&
        !appliedOpportunityIds.includes(opportunity.id),
    )
    .sort(
      (left, right) =>
        getOpportunityDeadlineDate(left.deadline).getTime() -
        getOpportunityDeadlineDate(right.deadline).getTime(),
    )[0];
}

export function getRecommendedOpportunities(careerTracks: string[]): Opportunity[] {
  if (!careerTracks.length) return opportunities;

  const keywords = careerTracks.flatMap(
    (track) =>
      careerTrackKeywords[track] ??
      track
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2),
  );
  const matches = opportunities.filter((opportunity) => {
    const searchableText = [
      opportunity.company,
      opportunity.role,
      opportunity.category,
      opportunity.summary,
      ...opportunity.skills,
    ]
      .join(" ")
      .toLowerCase();
    return keywords.some((keyword) => searchableText.includes(keyword.toLowerCase()));
  });

  return matches.length ? matches : opportunities;
}
