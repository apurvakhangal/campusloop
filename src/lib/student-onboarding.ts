export type StudentOnboardingStep = 1 | 2 | 3 | 4 | 5;

export type StudentOnboardingDraft = {
  fullName: string;
  email: string;
  university: string;
  degree: string;
  branch: string;
  graduationYear: string;
  cgpa: string;
  cgpaScale: string;
  studentId: string;
  careerTracks: string[];
  targetTier: string;
  skills: string[];
  workMode: string;
  companyTypes: string[];
  prepFocus: string[];
  discoverable: boolean;
  step: StudentOnboardingStep;
};

export const studentCareerTracks: { name: string; detail: string; tint: string }[] = [
  { name: "Software Development", detail: "Engineering & systems", tint: "sage" },
  { name: "Data Science & Analytics", detail: "Intelligence & modelling", tint: "blue" },
  { name: "Artificial Intelligence & ML", detail: "Applied deep learning", tint: "neutral" },
  { name: "Product Management", detail: "Strategy & execution", tint: "pink" },
  { name: "UI/UX & Product Design", detail: "Design systems & user flows", tint: "lavender" },
  { name: "Quantitative Finance", detail: "High-frequency & risk", tint: "neutral" },
  { name: "Management Consulting", detail: "Advisory & commercial growth", tint: "yellow" },
  { name: "Cybersecurity & Cloud", detail: "Infrastructure resilience", tint: "blue" },
  { name: "Core Engineering", detail: "Hardware & fabrication", tint: "sage" },
  { name: "Other / Non-Tech Domains", detail: "Business leadership", tint: "pink" },
];

export const studentTargetTiers = [
  "Dream tier · 30+ LPA",
  "Target tier · 18–30 LPA",
  "Core / solid · 10–18 LPA",
  "Open to all opportunities",
];

export const studentTechnicalSkills = [
  "Data Structures & Algorithms",
  "C++",
  "Java & Spring Boot",
  "React / TypeScript",
  "PostgreSQL & SQL",
  "System Design Principles",
  "Applied Machine Learning",
  "AWS Cloud Infrastructure",
  "Docker & CI/CD Pipelines",
];

export const studentWorkModes = [
  { name: "Hybrid arrangement", detail: "A mix of in-office and remote work" },
  { name: "On-campus / physical hub", detail: "Mostly in-person at a company location" },
  { name: "Remote first", detail: "Distributed teams and remote work" },
  { name: "Open to relocation", detail: "Flexible on location" },
];

export const studentCompanyEcosystems = [
  { name: "High-growth tech startups", detail: "Early-stage teams and fast-moving work" },
  { name: "Tier-1 global tech & enterprise", detail: "Large-scale products and teams" },
  { name: "Quantitative trading & fintech", detail: "Finance, research, and engineering" },
  { name: "Product studios & design agencies", detail: "Product, design, and creative work" },
];

export const studentPreparationFocus = [
  "Aptitude & speed math",
  "DSA & LeetCode patterns",
  "System design rounds",
  "1-on-1 alumni mock interviews",
  "ATS resume line-item clinic",
];

const draftStorageKey = "campusloop.student-onboarding.demo";

export function createStudentOnboardingDraft(
  fullName: string,
  email: string,
): StudentOnboardingDraft {
  return {
    fullName,
    email,
    university: "",
    degree: "",
    branch: "",
    graduationYear: "",
    cgpa: "",
    cgpaScale: "10",
    studentId: "",
    careerTracks: [],
    targetTier: "",
    skills: [],
    workMode: "",
    companyTypes: [],
    prepFocus: [],
    discoverable: true,
    step: 1,
  };
}

export function readStudentOnboardingDraft(): StudentOnboardingDraft | undefined {
  if (typeof window === "undefined") return undefined;
  const rawDraft = window.sessionStorage.getItem(draftStorageKey);
  if (!rawDraft) return undefined;

  let draft: unknown;
  try {
    draft = JSON.parse(rawDraft);
  } catch (error) {
    console.error("The student onboarding draft in this browser tab is invalid.", error);
    window.sessionStorage.removeItem(draftStorageKey);
    return undefined;
  }
  if (!isStudentOnboardingDraft(draft)) {
    console.error("The student onboarding draft in this browser tab has an invalid shape.");
    window.sessionStorage.removeItem(draftStorageKey);
    return undefined;
  }
  return draft;
}

export function saveStudentOnboardingDraft(draft: StudentOnboardingDraft): void {
  window.sessionStorage.setItem(draftStorageKey, JSON.stringify(draft));
}

function isStudentOnboardingDraft(value: unknown): value is StudentOnboardingDraft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Partial<StudentOnboardingDraft>;
  return (
    typeof draft.fullName === "string" &&
    typeof draft.email === "string" &&
    typeof draft.university === "string" &&
    typeof draft.degree === "string" &&
    typeof draft.branch === "string" &&
    typeof draft.graduationYear === "string" &&
    typeof draft.cgpa === "string" &&
    typeof draft.cgpaScale === "string" &&
    typeof draft.studentId === "string" &&
    Array.isArray(draft.careerTracks) &&
    draft.careerTracks.every((item) => typeof item === "string") &&
    typeof draft.targetTier === "string" &&
    Array.isArray(draft.skills) &&
    draft.skills.every((item) => typeof item === "string") &&
    typeof draft.workMode === "string" &&
    Array.isArray(draft.companyTypes) &&
    draft.companyTypes.every((item) => typeof item === "string") &&
    Array.isArray(draft.prepFocus) &&
    draft.prepFocus.every((item) => typeof item === "string") &&
    typeof draft.discoverable === "boolean" &&
    typeof draft.step === "number" &&
    Number.isInteger(draft.step) &&
    draft.step >= 1 &&
    draft.step <= 5
  );
}
