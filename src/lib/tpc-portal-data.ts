import { opportunities } from "@/lib/student-portal-data";

export type TpcSectionId =
  | "companies"
  | "drives"
  | "applications"
  | "shortlists"
  | "announcements"
  | "experience-verification"
  | "recruiter-forms"
  | "compliance"
  | "reports";

export type TpcCompany = {
  id: string;
  name: string;
  sector: string;
  recruiterName: string;
  email: string;
  phone: string;
  status: "participating" | "prospective";
};

export type TpcPlacementDrive = {
  id: string;
  opportunityId: string;
  companyId: string;
  company: string;
  role: string;
  description: string;
  deadline: string;
  eligibleStudentCount: number;
  registeredApplicantCount: number;
  minCgpa: number;
  eligibleBranches: string[];
  recruitmentStage: string;
  status: "active" | "closed";
};

export type TpcApplicationStatus =
  "applied" | "assessment" | "interview" | "shortlisted" | "offered" | "not-selected";

export type TpcApplication = {
  id: string;
  driveId: string;
  studentId: string;
  studentName: string;
  department: string;
  year: string;
  cgpa: number;
  status: TpcApplicationStatus;
  submittedOn: string;
};

export type TpcRecruitmentRound = {
  id: string;
  driveId: string;
  name: string;
  scheduledOn: string;
  status: "scheduled" | "completed";
  resultsUpdated: boolean;
};

export type TpcAnnouncement = {
  id: string;
  title: string;
  body: string;
  audience: string;
  status: "draft" | "published";
  createdAt: string;
  publishedAt: string | null;
};

export type TpcInterviewExperience = {
  id: string;
  studentName: string;
  company: string;
  role: string;
  summary: string;
  submittedOn: string;
  status: "pending" | "verified" | "rejected";
};

export type TpcRecruiterForm = {
  id: string;
  companyId: string;
  company: string;
  recruiterName: string;
  email: string;
  submittedOn: string;
  status: "pending" | "approved" | "changes-requested";
};

export type TpcComplianceItem = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: "pending" | "complete";
};

export type TpcDeadline = {
  id: string;
  title: string;
  company: string;
  kind:
    | "Application deadline"
    | "Pre-placement talk"
    | "Assessment"
    | "Interview"
    | "Shortlist announcement";
  date: string;
  section: TpcSectionId;
};

export type TpcActivity = {
  id: string;
  title: string;
  detail: string;
  occurredAt: string;
  tint: "sage" | "pink" | "blue" | "yellow";
};

export type TpcTask = {
  id: string;
  title: string;
  detail: string;
  section: TpcSectionId;
  tint: "pink" | "blue" | "yellow" | "sage";
};

export type TpcDashboardData = {
  coordinator: {
    name: string;
    role: string;
    academicCycle: string;
    welcomeMessage: string;
  };
  studentSummary: {
    registeredStudents: number;
    placedStudents: number;
    shortlistedStudents: number;
    applicationsInProgress: number;
  };
  companies: TpcCompany[];
  drives: TpcPlacementDrive[];
  applications: TpcApplication[];
  rounds: TpcRecruitmentRound[];
  announcements: TpcAnnouncement[];
  interviewExperiences: TpcInterviewExperience[];
  recruiterForms: TpcRecruiterForm[];
  complianceItems: TpcComplianceItem[];
  placedStudentIds: string[];
  deadlines: TpcDeadline[];
  activities: TpcActivity[];
  tasks: TpcTask[];
};
export type TpcPortalState = TpcDashboardData;

function dateOffset(days: number, hour = 12): string {
  const date = new Date();
  date.setUTCHours(hour, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString();
}

function dateOnlyOffset(days: number): string {
  return dateOffset(days).slice(0, 10);
}

const additionalCompanies: TpcCompany[] = [
  "Aster Health",
  "Blue Finch Retail",
  "Cedar Mobility",
  "Daybreak Foods",
  "Evergreen Energy",
  "Fable Learning",
  "Kiteworks",
].map((name, index) => ({
  id: `partner-${index + 1}`,
  name,
  sector:
    ["Healthcare", "Retail", "Mobility", "Food & Agriculture", "Energy", "Education", "Technology"][
      index
    ] ?? "Technology",
  recruiterName:
    ["Maya Rao", "Dev Shah", "Ira Menon", "Neil Thomas", "Sara Khan", "Aman Bose", "Tara Das"][
      index
    ] ?? "Placement Partner",
  email: `campus-hiring-${index + 1}@campusloop.example`,
  phone: `+91 90000 1000${index}`,
  status: "participating",
}));

const applicantCounts = [42, 36, 28, 39, 28];
const eligibleCounts = [86, 112, 38, 142, 96];
const driveStages = [
  "Applications open",
  "Application review",
  "Portfolio screening",
  "Applications open",
  "Online assessment",
];

const studentNames = [
  "Aarav Patil",
  "Aditi Shah",
  "Ananya Kulkarni",
  "Arjun Rao",
  "Diya Mehta",
  "Ishaan Desai",
  "Kavya Iyer",
  "Meera Nair",
  "Neel Joshi",
  "Nisha Kapoor",
  "Rohan Bhat",
  "Sana Khan",
  "Vihaan Patel",
  "Zoya Fernandes",
  "Kabir Sinha",
  "Tara Menon",
  "Dev Malhotra",
  "Ira Thomas",
  "Mihir Kulkarni",
  "Priya Reddy",
];
const departments = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Mathematics",
];
const progressingStatuses: TpcApplicationStatus[] = ["applied", "assessment", "interview"];

function createApplications(drives: TpcPlacementDrive[]): TpcApplication[] {
  let applicationIndex = 0;
  return drives.flatMap((drive) => {
    const applications: TpcApplication[] = [];
    for (
      let driveApplicantIndex = 0;
      driveApplicantIndex < drive.registeredApplicantCount;
      driveApplicantIndex += 1
    ) {
      const currentIndex = applicationIndex;
      const status =
        currentIndex < 86
          ? "shortlisted"
          : (progressingStatuses[(currentIndex - 86) % progressingStatuses.length] ?? "applied");
      applications.push({
        id: `application-${currentIndex + 1}`,
        driveId: drive.id,
        studentId: `student-${currentIndex + 1}`,
        studentName: studentNames[currentIndex % studentNames.length] ?? "CampusLoop Student",
        department: departments[currentIndex % departments.length] ?? "Computer Science",
        year: currentIndex % 3 === 0 ? "Final year · Class of 2027" : "Third year · Class of 2028",
        cgpa: Number((7 + ((currentIndex * 7) % 29) / 10).toFixed(1)),
        status,
        submittedOn: dateOffset(-1 - (currentIndex % 18)),
      });
      applicationIndex += 1;
    }
    return applications;
  });
}

export const tpcDashboardData: TpcDashboardData = {
  coordinator: {
    name: "Rhea Kulkarni",
    role: "Training & Placement Coordinator",
    academicCycle: "2026–27 placement cycle",
    welcomeMessage:
      "Keep every opportunity moving with clear timelines, thoughtful coordination, and one shared view of campus hiring.",
  },
  studentSummary: {
    registeredStudents: 248,
    placedStudents: 42,
    shortlistedStudents: 86,
    applicationsInProgress: applicantCounts.reduce((total, count) => total + count, 0),
  },
  companies: [
    ...opportunities.map((opportunity, index) => ({
      id: opportunity.id,
      name: opportunity.company,
      sector: opportunity.category,
      recruiterName:
        ["Maya Rao", "Dev Shah", "Ira Menon", "Neil Thomas", "Sara Khan"][index] ??
        "Recruitment Team",
      email: `campus-hiring-${index + 1}@${opportunity.id}.example`,
      phone: `+91 90000 2000${index}`,
      status: "participating" as const,
    })),
    ...additionalCompanies,
  ],
  drives: opportunities.map((opportunity, index) => ({
    id: `drive-${opportunity.id}`,
    opportunityId: opportunity.id,
    companyId: opportunity.id,
    company: opportunity.company,
    role: opportunity.role,
    description: opportunity.summary,
    deadline: dateOnlyOffset(3 + index * 3),
    eligibleStudentCount: eligibleCounts[index] ?? 0,
    registeredApplicantCount: applicantCounts[index] ?? 0,
    minCgpa: opportunity.minCgpa,
    eligibleBranches: opportunity.eligibleBranches,
    recruitmentStage: driveStages[index] ?? "Applications open",
    status: "active",
  })),
  applications: [],
  rounds: [],
  announcements: [],
  interviewExperiences: [],
  recruiterForms: [],
  complianceItems: [],
  placedStudentIds: Array.from({ length: 42 }, (_, index) => `placed-student-${index + 1}`),
  deadlines: [
    {
      id: "deadline-ppt-northstar",
      title: "Pre-placement talk",
      company: "Northstar Labs",
      kind: "Pre-placement talk",
      date: dateOnlyOffset(1),
      section: "drives",
    },
    {
      id: "deadline-assessment-cloudharbor",
      title: "Data Analyst online assessment",
      company: "Cloudharbor",
      kind: "Assessment",
      date: dateOnlyOffset(5),
      section: "drives",
    },
    {
      id: "deadline-interview-summit",
      title: "Business Analyst interview round",
      company: "Summit & Co.",
      kind: "Interview",
      date: dateOnlyOffset(8),
      section: "shortlists",
    },
    {
      id: "deadline-shortlist-meridian",
      title: "Associate Product Analyst shortlist",
      company: "Meridian Pay",
      kind: "Shortlist announcement",
      date: dateOnlyOffset(10),
      section: "shortlists",
    },
  ],
  activities: [
    {
      id: "activity-drive-published",
      title: "New drive published",
      detail: "Pixel & Paper opened Product Design Associate applications.",
      occurredAt: dateOffset(-1, 15),
      tint: "sage",
    },
    {
      id: "activity-students-registered",
      title: "Students registered",
      detail: "Cloudharbor’s assessment roster now includes 36 applicants.",
      occurredAt: dateOffset(0, 9),
      tint: "blue",
    },
    {
      id: "activity-shortlist-updated",
      title: "Shortlist updated",
      detail: "The Northstar Labs technical round list is ready to review.",
      occurredAt: dateOffset(-2, 12),
      tint: "pink",
    },
    {
      id: "activity-interview-round",
      title: "Interview round completed",
      detail: "Summit & Co. submitted interview feedback for the latest cohort.",
      occurredAt: dateOffset(-3, 10),
      tint: "yellow",
    },
    {
      id: "activity-announcement",
      title: "Announcement published",
      detail: "The 2026–27 placement orientation schedule was shared with students.",
      occurredAt: dateOffset(-4, 14),
      tint: "blue",
    },
  ],
  tasks: [
    {
      id: "task-verify-experiences",
      title: "Verify interview experiences",
      detail: "4 student submissions are waiting for review.",
      section: "experience-verification",
      tint: "pink",
    },
    {
      id: "task-recruiter-forms",
      title: "Review recruiter forms",
      detail: "2 company forms need placement-cell approval.",
      section: "recruiter-forms",
      tint: "blue",
    },
    {
      id: "task-announcement",
      title: "Publish placement announcement",
      detail: "Share the upcoming pre-placement talk schedule.",
      section: "announcements",
      tint: "yellow",
    },
    {
      id: "task-round-results",
      title: "Update recruitment round results",
      detail: "Northstar Labs has submitted a new shortlist.",
      section: "shortlists",
      tint: "sage",
    },
  ],
};

const seededDrives = tpcDashboardData.drives;
tpcDashboardData.applications = createApplications(seededDrives);
tpcDashboardData.rounds = seededDrives.map((drive, index) => ({
  id: `round-${index + 1}`,
  driveId: drive.id,
  name:
    [
      "Online assessment",
      "Technical interview",
      "Portfolio review",
      "Case discussion",
      "Product interview",
    ][index] ?? "Recruitment round",
  scheduledOn: dateOnlyOffset(2 + index * 2),
  status: index === 1 || index === 3 ? "completed" : "scheduled",
  resultsUpdated: index === 1,
}));
tpcDashboardData.announcements = [
  {
    id: "announcement-orientation",
    title: "Placement orientation schedule",
    body: "The 2026–27 placement orientation begins next week. Check the student portal for your group and session details.",
    audience: "All registered students",
    status: "published",
    createdAt: dateOffset(-4),
    publishedAt: dateOffset(-4),
  },
  {
    id: "announcement-ppt",
    title: "Northstar Labs pre-placement talk",
    body: "Join the Northstar Labs team for a conversation about the Software Engineer role and interview process.",
    audience: "Eligible students",
    status: "draft",
    createdAt: dateOffset(-1),
    publishedAt: null,
  },
];
tpcDashboardData.interviewExperiences = [
  {
    id: "experience-1",
    studentName: "Aditi Shah",
    company: "Northstar Labs",
    role: "Software Engineer",
    summary: "A practical technical interview with a focus on explaining trade-offs.",
    submittedOn: dateOffset(-1),
    status: "pending",
  },
  {
    id: "experience-2",
    studentName: "Rohan Desai",
    company: "Cloudharbor",
    role: "Data Analyst",
    summary: "The assessment combined SQL queries with a short data interpretation case.",
    submittedOn: dateOffset(-2),
    status: "pending",
  },
  {
    id: "experience-3",
    studentName: "Meera Nair",
    company: "Summit & Co.",
    role: "Business Analyst",
    summary: "A case round followed by a discussion about collaboration and client work.",
    submittedOn: dateOffset(-3),
    status: "pending",
  },
  {
    id: "experience-4",
    studentName: "Vihaan Patel",
    company: "Meridian Pay",
    role: "Associate Product Analyst",
    summary: "A product sense conversation and a small analytics exercise.",
    submittedOn: dateOffset(-4),
    status: "pending",
  },
  {
    id: "experience-5",
    studentName: "Diya Mehta",
    company: "Pixel & Paper",
    role: "Product Design Associate",
    summary: "A portfolio walkthrough with a collaborative design critique.",
    submittedOn: dateOffset(-6),
    status: "verified",
  },
];
tpcDashboardData.recruiterForms = [
  {
    id: "recruiter-form-northstar",
    companyId: "northstar-software-2027",
    company: "Northstar Labs",
    recruiterName: "Maya Rao",
    email: "campus-hiring@northstarlabs.example",
    submittedOn: dateOffset(-1),
    status: "pending",
  },
  {
    id: "recruiter-form-cloudharbor",
    companyId: "cloudharbor-data-2027",
    company: "Cloudharbor",
    recruiterName: "Dev Shah",
    email: "university@cloudharbor.example",
    submittedOn: dateOffset(-2),
    status: "pending",
  },
  {
    id: "recruiter-form-summit",
    companyId: "summit-consulting-2027",
    company: "Summit & Co.",
    recruiterName: "Ira Menon",
    email: "earlycareers@summit.example",
    submittedOn: dateOffset(-5),
    status: "approved",
  },
];
tpcDashboardData.complianceItems = [
  {
    id: "compliance-company-consent",
    title: "Company participation consent",
    description: "Confirm the participating company list and recruiter contact consent.",
    dueDate: dateOnlyOffset(3),
    status: "pending",
  },
  {
    id: "compliance-drive-disclosures",
    title: "Drive and compensation disclosures",
    description:
      "Verify role, location, compensation, and eligibility details for each live drive.",
    dueDate: dateOnlyOffset(5),
    status: "pending",
  },
  {
    id: "compliance-student-consent",
    title: "Student data-use acknowledgement",
    description: "Record student consent for sharing application details with recruiters.",
    dueDate: dateOnlyOffset(7),
    status: "complete",
  },
  {
    id: "compliance-accessibility",
    title: "Accessible assessment arrangements",
    description: "Confirm that assessment accommodations have a named point of contact.",
    dueDate: dateOnlyOffset(9),
    status: "pending",
  },
];

export function getTpcOverviewMetrics(data: TpcDashboardData) {
  const activeApplications = data.applications.filter(
    (application) => application.status !== "offered" && application.status !== "not-selected",
  );
  const shortlistedStudents = new Set(
    data.applications
      .filter((application) => application.status === "shortlisted")
      .map((application) => application.studentId),
  );
  const newPlacements = new Set(
    data.applications
      .filter((application) => application.status === "offered")
      .map((application) => application.studentId)
      .filter((studentId) => !data.placedStudentIds.includes(studentId)),
  );
  return {
    registeredStudents: data.studentSummary.registeredStudents,
    activeDrives: data.drives.filter((drive) => drive.status === "active").length,
    placedStudents: data.placedStudentIds.length + newPlacements.size,
    shortlistedStudents: shortlistedStudents.size,
    applicationsInProgress: activeApplications.length,
    participatingCompanies: data.companies.filter((company) => company.status === "participating")
      .length,
  };
}

export function getTpcDashboardData(data: TpcDashboardData): TpcDashboardData {
  const metrics = getTpcOverviewMetrics(data);
  const pendingExperiences = data.interviewExperiences.filter((item) => item.status === "pending");
  const pendingForms = data.recruiterForms.filter((form) => form.status === "pending");
  const draftAnnouncements = data.announcements.filter((item) => item.status === "draft");
  const roundsNeedingResults = data.rounds.filter(
    (round) => round.status === "completed" && !round.resultsUpdated,
  );
  const driveDeadlines: TpcDeadline[] = data.drives
    .filter((drive) => drive.status === "active")
    .map((drive) => ({
      id: `application-deadline-${drive.id}`,
      title: `${drive.role} applications close`,
      company: drive.company,
      kind: "Application deadline",
      date: drive.deadline,
      section: "drives",
    }));
  const roundDeadlines: TpcDeadline[] = data.rounds
    .filter((round) => round.status === "scheduled")
    .flatMap((round) => {
      const drive = data.drives.find((item) => item.id === round.driveId);
      return drive
        ? [
            {
              id: `round-deadline-${round.id}`,
              title: `${drive.role} · ${round.name}`,
              company: drive.company,
              kind: round.name.toLowerCase().includes("assessment") ? "Assessment" : "Interview",
              date: round.scheduledOn,
              section: "shortlists",
            } satisfies TpcDeadline,
          ]
        : [];
    });
  const today = dateOnlyOffset(0);
  const deadlines = [...data.deadlines, ...driveDeadlines, ...roundDeadlines].filter(
    (deadline) => deadline.date >= today,
  );
  const tasks: TpcTask[] = [];

  if (pendingExperiences.length) {
    tasks.push({
      id: "task-verify-experiences",
      title: "Verify interview experiences",
      detail: `${pendingExperiences.length} student submissions are waiting for review.`,
      section: "experience-verification",
      tint: "pink",
    });
  }
  if (pendingForms.length) {
    tasks.push({
      id: "task-recruiter-forms",
      title: "Review recruiter forms",
      detail: `${pendingForms.length} company forms need placement-cell approval.`,
      section: "recruiter-forms",
      tint: "blue",
    });
  }
  if (draftAnnouncements.length) {
    tasks.push({
      id: "task-announcement",
      title: "Publish placement announcement",
      detail: `${draftAnnouncements.length} announcement draft${draftAnnouncements.length === 1 ? "" : "s"} ready to share.`,
      section: "announcements",
      tint: "yellow",
    });
  }
  if (roundsNeedingResults.length) {
    tasks.push({
      id: "task-round-results",
      title: "Update recruitment round results",
      detail: `${roundsNeedingResults.length} completed round${roundsNeedingResults.length === 1 ? "" : "s"} need results.`,
      section: "shortlists",
      tint: "sage",
    });
  }

  return {
    ...data,
    studentSummary: {
      ...data.studentSummary,
      placedStudents: metrics.placedStudents,
      shortlistedStudents: metrics.shortlistedStudents,
      applicationsInProgress: metrics.applicationsInProgress,
    },
    drives: data.drives.map((drive) => ({
      ...drive,
      registeredApplicantCount: data.applications.filter(
        (application) => application.driveId === drive.id,
      ).length,
    })),
    deadlines,
    tasks,
  };
}

export function formatTpcDate(value: string): string {
  const date = new Date(`${value.slice(0, 10)}T12:00:00+05:30`);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function formatTpcActivityDate(value: string): string {
  const activityDate = new Date(value);
  const today = new Date();
  const dateKeyInIndia = (date: Date) => {
    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);
    const part = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((item) => item.type === type)?.value ?? "";
    return `${part("year")}-${part("month")}-${part("day")}`;
  };
  const todayInIndia = dateKeyInIndia(today);
  const activityDayInIndia = dateKeyInIndia(activityDate);

  if (activityDayInIndia === todayInIndia) return "Today";
  const yesterday = new Date(`${todayInIndia}T12:00:00+05:30`);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayInIndia = dateKeyInIndia(yesterday);
  if (activityDayInIndia === yesterdayInIndia) return "Yesterday";

  return formatTpcDate(activityDayInIndia);
}

export function getTpcCompanyInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}
